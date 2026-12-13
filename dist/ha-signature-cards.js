/*! Signature Cards v6.32.0 | GPL-3.0-only */
var Vo={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},Dt=new Map;function je(e,t,n=0){let i=e.locale?.number_format,a=i==="system"?void 0:Vo[i]??e.locale?.language??e.language,r=i!=="none",o=[a,r,n,t].join("|"),s=Dt.get(o);return s||(s=new Intl.NumberFormat(a,{minimumFractionDigits:n,maximumFractionDigits:t,useGrouping:r,signDisplay:"negative"}),Dt.size>=48&&Dt.clear(),Dt.set(o,s)),s}function qn(e,t){let n=e.states?.[t]?.attributes,i=e.entities?.[t]?.display_precision??n?.display_precision??n?.suggested_display_precision;return Number.isInteger(i)&&i>=0&&i<=20?i:void 0}function Oe(e,t,n,i){let a=qn(e,n);if(a!=null)return je(e,a,a).format(t);let r=Math.min(20,String(t).split(/[eE]/)[0].split(".")[1]?.length??0);return je(e,i??20,i==null?r:0).format(t)}var Gi={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function te(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(Gi,i)?`var(--${i}-color, ${Gi[i]})`:globalThis.CSS?.supports("color",n)?n:t}function V(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Yi(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,a=>a+a).join("")),t.match(/../g).map(a=>Number.parseInt(a,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}var Xi=new WeakMap;function Ho(e){let t=Xi.get(e);if(t&&t.source.length===e.length&&t.source.every((a,r)=>a.value===e[r]?.value&&a.color===e[r]?.color))return t.stops;let n=[],i=[];for(let a of e){let r=a?.value,o=a?.color;n.push({value:r,color:o});let s=V(r),l=Yi(o);s!==null&&l&&i.push({at:s,rgb:l})}return i.sort((a,r)=>a.at-r.at),Xi.set(e,{source:n,stops:i}),i}function Ko(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=Ho(e.values);if(!n.length)return null;let i=V(t);if(i===null)return"var(--secondary-text-color, #888)";let a=o=>`rgb(${o.join(", ")})`,r=n[0];for(let o=1;o<n.length;o++){let s=n[o];if(i<=s.at){if(e.transition==="hard"||i<=r.at)return a(r.rgb);let l=(i-r.at)/(s.at-r.at);return a(r.rgb.map((c,d)=>Math.round(c+l*(s.rgb[d]-c))))}r=s}return a(r.rgb)}function Zi(e,t){let n=t==="compact"||t==="hue"&&e.mode==="animation",i=e.icon_opacity_unavailable,a=i===.4||i==="0.4",r=n&&e.value_style==="button"&&e.value_background===!1,o=n&&e.secondary_swatch_attribute==="color"&&e.secondary_swatch_empty_attribute==="empty";if(!a&&!r&&!o&&!(n&&Object.hasOwn(e,"icon_rgb_outline")))return e;let s={...e};return a&&(s.dim_unavailable_icon??=!0,delete s.icon_opacity_unavailable),r&&(s.value_style="button_flat",delete s.value_background),o&&(s.show_spool_color??=!0,delete s.secondary_swatch_attribute,delete s.secondary_swatch_empty_attribute),n&&delete s.icon_rgb_outline,s}function Ve(e,t,n,i){let a=n.states?.[i],r=t.color_thresholds,s=n.states?.[r?.entity||i]?.state,l=Ko(r,s),c=te(t.color),d=l||te(t.background||t.color);e.style.color=l||te(t.icon_color,c),e.style.backgroundColor=l&&r.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${d} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let g=!a||["unknown","unavailable"].includes(a.state),f=V(t.icon_opacity);i&&g&&(t.dim_unavailable_icon===!0?f=.4:t.dim_unavailable_icon==null&&(f=V(t.icon_opacity_unavailable)??f)),e.style.opacity=f===null?"":String(Math.max(0,Math.min(1,f)))}function Rt(e){let t=e?.attributes?.supported_color_modes;return Array.isArray(t)&&t.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function mt(e,t=!0){let n=e?.attributes?.rgb_color;return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!t||Rt(e))?n:void 0}function $n(e,t){let n=r=>r.reduce((o,s,l)=>{let c=s/255,d=c<=.04045?c/12.92:((c+.055)/1.055)**2.4;return o+d*[.2126,.7152,.0722][l]},0),i=n(e);return(t==null?[255,28]:[t?28:255]).some(r=>{let o=n(e.map(s=>s*.16+r*.84));return(Math.max(i,o)+.05)/(Math.min(i,o)+.05)<3.05})}function Vt(e,t,n,i){let a=t&&Yi(e.style.color),r=!!(a&&$n(a,n)),o=te(i,r?"var(--secondary-text-color,#5f6368)":"");e.style.stroke=o,e.style.strokeWidth=o?"1.5px":"",e.style.paintOrder=o?"stroke fill":"",e.toggleAttribute("data-low-contrast",r)}var Bn={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],schedule:["Planning","Schedule","Semaine de chauffage et détail des créneaux par jour.","Weekly heating schedule with daily time slots."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],gauge:["Jauge","Gauge","Mesure en lecture seule sur un cadran gradué.","Read-only measurement on a graduated dial."],details:["Détails","Details","Mesures et états en sections, avec des détails repliables.","Readings and states in sections, with collapsible details."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],printer:["Imprimante 3D","3D Printer","Caméra, progression, températures et filaments AMS.","Camera, progress, temperatures, and AMS filaments."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},Dn=e=>"signature-"+e.replaceAll("_","-"),Uo=new Map(Object.keys(Bn).map(e=>["custom:"+Dn(e),e])),et=e=>Uo.get(e?.type),Wn={thermostat:"climate",schedule:"schedule",cover:"cover",humidifier:"humidifier",printer:"sensor"},De=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),rt={temperature_entity:"room-temperature",humidity_entity:"room-humidity"};function Qi(e,t){if(e=Zi(e,t),t!=="room"||!Object.keys(rt).some(i=>Object.hasOwn(e,i)))return e;let n={...e,sub_buttons:[...e.sub_buttons??[]]};for(let[i,a]of Object.entries(rt))De(e[i])&&!n.sub_buttons.some(r=>String(r?.css_class??"").split(/\s+/).includes(a))&&n.sub_buttons.push({entity:e[i],css_class:a}),delete n[i];return n}function ea(e,t,n=[],i=[]){let a=t?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(De),o=c=>r.find(d=>d.startsWith(c+".")),s=c=>r.find(d=>a[d]?.attributes?.device_class===c),l=c=>c?{entity:c}:{};if(e==="printer")return l(r.find(c=>c.startsWith("sensor.")&&/_print_status$/.test(c)));if(Wn[e])return l(o(Wn[e]));switch(e){case"compact":return l(n.find(De)??o("sensor")??r[0]);case"gauge":return l(r.find(c=>{let d=a[c]?.state;return typeof d=="string"&&d.trim()&&Number.isFinite(Number(d))})??o("sensor")??r[0]);case"details":{let c=o("sensor")??r[0];return c?{sections:[{items:[{entity:c}]}]}:{}}case"square":case"panel":return l(o("sensor")??r[0]);case"room":{let c=[];for(let d of["temperature","humidity"]){let g=s(d);g&&c.push({entity:g,css_class:rt[d+"_entity"]})}return{sub_buttons:c}}case"activities":{let c=o("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(o("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=s("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(o("light"))}}function Jo(e){return e?.entity?De(e.entity):!!(e?.name&&e.tap_action)}function ta(e,t=et(e)){let n=et(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!De(e.entity))throw Error("Signature Cards: invalid entity.");let i=Wn[n];if(i&&e.entity&&!e.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="humidifier"&&e.light_entity&&(!De(e.light_entity)||!e.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(n==="printer"){for(let[a,r]of[["camera_entity",/^(camera|image)\.[a-z0-9_]+$/],["light_entity",/^light\.[a-z0-9_]+$/]])if(e[a]&&!r.test(e[a]))throw Error(`Signature Cards: invalid printer ${a}.`);if(e.ams_tray_entities!=null&&(!Array.isArray(e.ams_tray_entities)||!e.ams_tray_entities.every(De)))throw Error("Signature Cards: AMS trays must be a list of entities.")}if(["thermostat","cover"].includes(n)&&e.automation_entity&&!De(e.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(n==="schedule"&&e.climate_entity&&(!De(e.climate_entity)||!e.climate_entity.startsWith("climate.")))throw Error("Signature Cards: optional climate entity expected.");if(n==="thermostat"){if(e.schedule_entity&&(!De(e.schedule_entity)||!e.schedule_entity.startsWith("schedule.")))throw Error("Signature Cards: optional schedule entity expected.");if(e.mode_entity&&!De(e.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(e.climate_controls!=null&&typeof e.climate_controls!="boolean")throw Error("Signature Cards: climate controls must be a boolean.");if(e.mode_buttons!=null&&(!Array.isArray(e.mode_buttons)||e.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(n==="gauge"){let{min:a=0,max:r=100,information:o,badge:s}=e;if(!Number.isFinite(a)||!Number.isFinite(r)||r<=a||!Number.isFinite(r-a))throw Error("Signature Cards: gauge bounds must be finite numbers, with the maximum greater than the minimum.");if(o!=null&&(!Array.isArray(o)||o.length>3||o.some(l=>!De(l?.entity))))throw Error("Signature Cards: a gauge accepts up to three secondary readings with an entity.");if(s?.entity&&!De(s.entity))throw Error("Signature Cards: invalid gauge badge entity.")}if(["gauge","details","printer"].includes(n)&&e.sections!=null&&(!Array.isArray(e.sections)||e.sections.some(a=>!Array.isArray(a?.items)||a.collapsible&&!a.name||a.items.some(r=>!Jo(r)))))throw Error("Signature Cards: sections require reading entities or named actions.");if(e.range){let{entity:a,min:r,max:o,step:s=1,end_value:l}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,o,s].every(Number.isFinite)||s<=0||r>=o||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((o-r)/s)))throw Error("Signature Cards: invalid range control.")}if(n==="hue"&&e.mode==="scene_grid"&&e.items!=null&&(!Array.isArray(e.items)||e.items.some(a=>!/^scene\.[a-z0-9_]+$/.test(a?.entity))))throw Error("Signature Cards: each Hue grid item needs a scene entity.");if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(a=>!De(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function na(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(e)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:["gauge","details","printer"].includes(e)?{columns:12,rows:"auto",min_columns:4,min_rows:1}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:e==="panel"&&t.variant==="room_header"&&!t.entity?.startsWith("media_player.")?{columns:"full",rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.compact_mode==="metrics"||t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||e==="activities"||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var Go=/^[a-z0-9_]+\.[a-z0-9_]+$/,Xo=/^(entity|entity_id|entities|entity_ids|primary|secondary|value_secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,Yo={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},Zo={active:"mdi:exclamation",pending:"mdi:clock-outline"},Qo={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},Hn="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",Kn=new WeakMap,ia=new WeakMap,Rn=new WeakMap;function Jn(e){return typeof e=="string"&&Go.test(e)}function be(e){if(!e||typeof e!="object")return[];let t=Kn.get(e);if(t)return t;let n=new Set;function i(r){Jn(r)&&n.add(r)}function a(r,o){if(typeof r=="string"){if(Xo.test(o)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let s of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(r))for(let s of r)a(s,o);else if(r&&typeof r=="object")for(let[s,l]of Object.entries(r))if(s==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(s)||a(l,s)}return i(e.entity),a(e,""),t=Object.freeze([...n]),Kn.set(e,t),t}function Un(e,t){let n=e?.sensors?.[t];return Jn(n)?n:Yo[t]}function Nt(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function Ht(e,t){let n=e?.alert_manager,i=et(e),a=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),r=a?a.map(s=>Nt(n,s?.alert_manager)):[];(!a||i==="header")&&r.push(n);let o=new Set;for(let s of r)s!==!1&&(o.add(Un(s,"active")),o.add(Un(s,"pending")));return[...o]}var aa={records:new Map,truncated:!1};function es(e,t,n){let i=t.states?.[n],a=e.get(n);if(!i)return e.delete(n),aa;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return e.delete(n),aa;let o=i.attributes?.alerts_revision;if(o!=null&&a?.revision===o&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let g of l){if(typeof g?.id!="string"||!Jn(g.entity_id))continue;let[f,p]=g.id.split(":");if(!f||!p)continue;let x=f==="rule"?null:f,b={id:g.id,pack:x,rule:x?null:p},h=s.get(g.entity_id);h?h.push(b):s.set(g.entity_id,[b])}let c=Number(i.attributes?.alerts_omitted)>0,d={records:s,truncated:c};return e.set(n,{source:i,revision:o,count:r,index:d}),d}function Vn(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function ts(e,t,n,i){let a=Vn(n?.entities,t);if(a?.exclude===!0)return null;let r=null;for(let l of e){if(Array.isArray(a?.exclude)&&a.exclude.includes(l.pack??l.rule))continue;let c,d;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(a?.packs||{},l.pack))continue;c=Vn(n?.packs,l.pack),d=Vn(a?.packs,l.pack)}let g=[d,a,c,n];i==="pending"&&g.find(f=>f?.ignore_pending!=null)?.ignore_pending===!0||(!r||l.id<r.record.id)&&(r={record:l,policies:g})}if(!r)return null;let o=Qo[i],s=Zo[i];for(let l of r.policies.reverse()){o=te(l?.colors?.[i],o);let c=l?.icons?.[i];typeof c=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(c)&&(s=c)}return{id:r.record.id,entity:t,state:i,icon:s,color:o}}function Kt(e,t,n=be(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let a=e.connection||e,r=ia.get(a);r||ia.set(a,r=new Map);let o=!1;for(let s of["active","pending"]){let l=es(r,e,Un(i,s));o||=l.truncated;for(let c of n){let d=l.records.get(c);if(!d)continue;let g=ts(d,c,i,s);if(g)return{...g,truncated:o}}}return null}function xe(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=Kt(e,t,n);if(!i)return null;let a=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",r),o.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${Hn})`,o.style.boxShadow=`0 0 0 2px ${Hn}`,o.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function Me(e,t,n,i){let a=n?.alert_manager?.color_card===!0?Kt(t,n,i):null,r=Rn.get(e);if(!a){r&&e.style.backgroundColor===r.applied&&(e.style.backgroundColor=r.original),Rn.delete(e);return}let o=r&&e.style.backgroundColor===r.applied?r.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${Hn})`,Rn.set(e,{original:o,applied:e.style.backgroundColor})}function Gn(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(Kn.set(t,Object.freeze([...new Set([...be(e),...be(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>Gn(n,t.items?.[i])))}function Te(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":e.formatEntityAttributeValue?.(i,n)??String(a)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function Z(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function ot(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function ra(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return Z(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=e,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}var oa=new WeakMap;function We(e,t,n,i){let a=t.states?.[n],r=i.illustration||i.image,o=oa.get(e),s=[n,i.icon,!!a,a?.attributes?.icon,a?.attributes?.entity_picture,t.themes?.darkMode,typeof r=="object"?JSON.stringify(r):r];if(!o||s.some((c,d)=>c!==o.key[d])){let c=ns(t,n,i);return o?o.element.replaceWith(c):e.append(c),oa.set(e,{key:s,element:c}),c}let{element:l}=o;return l.localName==="ha-state-icon"&&(l.hass=t,l.stateObj=a),l}function ns(e,t,n){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=e?.themes?.darkMode,o=r==null?null:r?a.image_dark:a.image_light,s=e?.states?.[t]?.attributes.entity_picture,l=a.media_artwork===!0&&ot(s),c=l||ot(o)||ot(a.image)||!i&&!n.icon&&ot(s);if(!c)return ra(e,t,n);let d=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),g=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),f=r?a.index_dark??a.index:a.index,p=Number(f??0),x=!l&&(d>1||g>1);if(x&&(!Number.isInteger(p)||p<0||p>=g*d||f==="")){let y=document.createElement("span");return y.dataset.artwork="empty",y.setAttribute("aria-hidden","true"),y}let b=document.createElement("img");b.alt="",b.draggable=!1,b.decoding="async";let h=document.createElement("span");if(h.dataset.artwork=x?"atlas":"image",h.setAttribute("aria-hidden","true"),h.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",b.addEventListener("error",()=>h.replaceChildren(ra(e,t,n)),{once:!0}),x){let y=(w,_)=>_===1?0:Math.max(-50,Math.min(50,Number(w)||0));b.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(b.style,{width:d*100+"%",height:g*100+"%",left:-(p%d*100+y(a.offset_x,d))+"%",top:-(Math.floor(p/d)*100+y(r?a.offset_y_dark??a.offset_y:a.offset_y,g))+"%"})}else b.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return b.src=c,h.append(b),h}function ye(e,t,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===t?a:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var Xn=new WeakMap;function ae(e,t,n,i,a={}){let r=Xn.get(e);if(r){Object.assign(r,{hass:t,host:n,entityId:i,config:a});return}let o={hass:t,host:n,entityId:i,config:a};Xn.set(e,o);let s,l,c,d=!1,g=!1,f=h=>{let y=o.config[h+"_action"];return y&&y!=="none"&&y.action!=="none"},p=h=>{e.isConnected&&!e.disabled&&ye(o.hass,o.host,o.entityId,o.config[h+"_action"],e)},x=h=>{for(let y of h.composedPath()){if(y===e)break;if(y?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||Xn.has(y))return!0}return!1},b=()=>{clearTimeout(s),c=null};e.addEventListener("pointerdown",h=>{x(h)||h.button!==0||h.isPrimary===!1||(b(),g=d=!1,c=[h.clientX,h.clientY],f("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,d=!0,p("hold")},500)))}),e.addEventListener("pointermove",h=>{c&&Math.hypot(h.clientX-c[0],h.clientY-c[1])>8&&(g=!0,b())});for(let h of["pointercancel","pointerleave"])e.addEventListener(h,()=>{c&&(g=!0),b()});e.addEventListener("pointerup",b),e.addEventListener("contextmenu",h=>{!x(h)&&f("hold")&&h.preventDefault()}),e.addEventListener("click",h=>{if(!x(h)){if(h.stopPropagation(),d||g){d=g=!1;return}if(!f("double_tap")||h.detail===0){p("tap");return}l!=null?(clearTimeout(l),l=null,p("double_tap")):l=setTimeout(()=>{l=null,p("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",h=>{!x(h)&&!h.repeat&&(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),h.stopPropagation(),p("tap"))}))}var is=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function gt(e,t){return e.formatEntityStateToParts===t.formatEntityStateToParts&&e.formatEntityState===t.formatEntityState&&e.formatEntityAttributeValueToParts===t.formatEntityAttributeValueToParts&&e.formatEntityAttributeValue===t.formatEntityAttributeValue}function ke(e,t,n){let i=e.states?.[t],a=n?i?.attributes?.[n]:i?.state,o=V(a)!==null;if(o){let g=n?e.formatEntityAttributeValueToParts?.(i,n):e.formatEntityStateToParts?.(i);if(g){let f=g.map(b=>b.value).join(""),p=g.find(b=>b.type==="unit")?.value??"",x=p?g.filter(b=>b.type!=="unit").map(b=>b.value).join("").trim():f;return{text:f,value:x,unit:p,numeric:o}}}let s=o&&!n?String(i?.attributes?.unit_of_measurement??""):"";if(o&&!(n?e.formatEntityAttributeValue:e.formatEntityState)){let g=Oe(e,a,n?void 0:t);return{value:g,unit:s,text:s?`${g} ${s}`:g,numeric:o}}let l=String(Te(e,t,n)??"—"),c=s&&l.endsWith(s)?l.slice(0,-s.length).trimEnd():l,d=s&&!l.endsWith(s)?`${l} ${s}`:l;return{value:c,unit:s,text:d,numeric:o}}function tt(e,t,n){let i=ke(e,t,n.attribute);return n.numeric_only&&!i.numeric?"—":i.text}function Je(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let r=String(t);return is.test(r)?{text:ke(e,r).text,entity:r}:{text:r}}let i=t.entity||n;return{text:t.text==null?ke(e,i).text:String(t.text),entity:i}}function as(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let a=typeof i=="string"&&e.states?.[i];return a?[i,a.state]:[i]})}function Yn(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var rs=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function sa(e){return typeof e?.condition=="string"&&(!rs.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function la(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:d,...g}=e;return d.length&&(g.weekday=d),g}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:a,...r}=e,o=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=d=>({...r,entity_id:d,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(c)}:c(o)}function os(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function ss(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function Zn(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let a=t.condition??"state";if(sa(t))return i?i(t):ls(e.connection,t,n);if(["and","or","not"].includes(a)){if(!Array.isArray(t.conditions))return;let o=t.conditions.filter(l=>l?.enabled!==!1).map(l=>Zn(e,l,n,i));if(a==="and")return os(o);let s=ss(o);return a==="not"&&s!==void 0?!s:s}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(a==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(a==="location"){let o=e.user?.id,s=o&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(t.locations)&&t.locations.includes(s.state)}let r=t.entity??t.entity_id??n;if(a==="state"){if(typeof r!="string")return;let o=e.states?.[r],s=o&&t.attribute?o.attributes?.[t.attribute]:o?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=as(e,t.state??t.state_not).some(c=>s!=null&&c!=null&&String(s)===String(c));return t.state!=null?l:!l}if(a==="numeric_state"){if(t.above==null&&t.below==null)return;let o=t.below==null?1/0:Yn(e,t.below),s=t.above==null?-1/0:Yn(e,t.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=e.states?.[l],d=Yn(e,t.attribute?c?.attributes?.[t.attribute]:c?.state);return Number.isFinite(d)&&d>s&&d<o})}}function He(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(a=>Zn(e,a,n,i)===!0):typeof t=="object"&&Zn(e,t,n,i)===!0}var Qn=new WeakMap;function ls(e,t,n){return Qn.get(e)?.get(JSON.stringify(la(t,n)))?.result}function ca(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=Qn.get(t);i||Qn.set(t,i=new Map);let a=new Set;function r(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(f=>r(f,l));return}if(!sa(s)){r(s.conditions,l);return}let c=la(s,l),d=JSON.stringify(c);if(a.has(d))return;a.add(d);let g=i.get(d);g||(g={listeners:new Set},i.set(d,g),g.subscription=Promise.resolve().then(()=>t.subscribeMessage(f=>{let p=typeof f.result=="boolean"?f.result:void 0;if(g.result!==p){g.result=p;for(let x of g.listeners)x()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),g.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(d=>o(d,l));return}let c=s.entity||l;r(s.visibility,c)}for(let s of["sub_buttons","information","items"])o(e[s],e.entity);return()=>{for(let s of a){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function m(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function P(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function st(e,t,n,i=/\*\*([^*\n]+)\*\*/g){let a=String(t??"");if(!(e._secondaryText===a&&e._secondaryBold===n)){if(e._secondaryText=a,e._secondaryBold=n,!n||!a.includes("**")){e.textContent=a;return}e.replaceChildren(...a.split(i).map((r,o)=>{if(o%2===0)return document.createTextNode(r);let s=m("strong");return s.textContent=r,s}))}}function lt(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var ft=`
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
`,cs=e=>e;function ds(e,t=m("button","select-face")){let n=!t.firstChild,i=n?m("span","selector-icon",t):null,a=n?m("span","caption",t):null,r=Z("mdi:chevron-down");r.className="chevron",t.append(r),t.slot="trigger";let o=m("div","sub selector"),s=m("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(t);let l=m("select","selector-fallback",o),c=[],d,g,f,p=[],x;function b(y,w){l.disabled||y===f||!c.includes(y)||e(y,w)}s.addEventListener("wa-select",y=>b(y.detail?.item?.value,t)),l.addEventListener("change",()=>{let y=l.value;l.value=f,b(y,l)});function h({values:y,value:w,label:_,caption:S,glyph:k,disabled:z=!1,optionLabel:E=cs}){c=y;let u=JSON.stringify(c);if(u!==d||E!==g){for(let N of p)N.remove();p=c.map(N=>{let v=m("ha-dropdown-item");return v.setAttribute("value",N),P(v,E(N)),v}),s.append(...p),l.replaceChildren(...c.map(N=>new Option(E(N),N))),d=u,g=E}f=w,l.value=f;for(let N of p)N.toggleAttribute("selected",N.getAttribute("value")===f);l.disabled=t.disabled=z||!c.length,l.disabled&&s.open&&(s.open=!1),l.setAttribute("aria-label",_),t.setAttribute("aria-label",_),t.title=_,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(P(a,S),k!==x&&(i.replaceChildren(...k?[Z(k)]:[]),x=k),i.hidden=!k)}return{el:o,face:t,chevron:r,select:l,update:h}}function nt(e,t,n){let i,a=ds((r,o)=>{let{hass:s,id:l,domain:c,media:d}=i;ye(s,e,l,{action:"perform-action",perform_action:c+(d?".select_source":".select_option"),target:{entity_id:l},data:d?{source:r}:{option:r}},o)},t);return{...a,update(r,o,s,l=!1,c={}){let d=o?.split(".")[0],g=d==="media_player",f=r.states?.[o],p=f?.attributes?.[g?"source_list":"options"],x=Array.isArray(p)?p:[],b=(g?f?.attributes?.source:f?.state)??"",h=s||f?.attributes?.friendly_name||o||"—",y=n?x.includes(b)?n(b):"—":g?b:f&&Te(r,o);i={hass:r,id:o,domain:d,media:g},a.update({values:x,value:b,label:h,optionLabel:n,caption:c.show_state===!1?c.name:y||c.name||h,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(d)||["unknown","unavailable"].includes(f?.state)})}}}function Tt(e){return e==="playing"||e==="buffering"}function Ut(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(a),o=Math.min(i??1/0,n.media_position+(r?Math.max(0,t-a)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||o<i)}}function Ze(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var Pt=new Map,jt=new Set,ct,ei;function ti(){jt.size&&!document.hidden?ei??=setInterval(ua,1e3):(clearInterval(ei),ei=void 0)}function ua(){if(!document.hidden)for(let e of jt)Pt.get(e)?.()}function da(){ua(),ti()}function Jt(e,t){return ct||(ct=new IntersectionObserver((n,i)=>{if(i===ct){for(let{target:a,isIntersecting:r,intersectionRect:o}of n){let s=Pt.get(a);s&&(r&&o.width>0&&o.height>0?(jt.add(a),document.hidden||s()):jt.delete(a))}ti()}},{threshold:Number.EPSILON}),document.addEventListener("visibilitychange",da)),Pt.set(e,t),ct.observe(e),()=>{Pt.delete(e),jt.delete(e),ct.unobserve(e),Pt.size||(ct.disconnect(),ct=void 0,document.removeEventListener("visibilitychange",da)),ti()}}var us=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),ps={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Gt(e){let t=e.entity?.split(".")[0],n=ps[t]||(us.has(t)?"toggle":"none");return e.controls===!1?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":e.controls?e.controls===n?n:"none":n}function ii(e,t="°C"){if(!Xt(e))return null;let n=e.attributes;return ri(e,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(t==="°F"?1:.5))}function ms(e,t=!1,n="°C"){let i=e?.attributes||{},a=t?ii(e,n):ri(e,e?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function ai(e){let t=e?.attributes||{};return ri(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function ri(e,t,n,i,a){let[r,o,s,l]=[t,n,i,a].map(V);if([r,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(e?.state))return null;let c=d=>Math.min(s,Math.max(o,Number((r+d*l).toFixed(10))));return{value:r,min:o,max:s,step:l,down:c(-1),up:c(1)}}function Xt(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function It(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function ht(e,t){e.setAttribute("aria-label",t),e.title=t}function ni(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function Xe(e,t){return!!((e?.attributes?.supported_features||0)&t)}function Yt(e,t,n){let i=t.entity,a=i?.split(".")[0],r=Gt(t),o=[],s,l,c,d,g,f=()=>ye(s,n,i,{action:"more-info"}),p=(h,y={})=>ye(s,n,i,{action:"perform-action",perform_action:`${a}.${h}`,target:{entity_id:i},data:y}),x=(h,y=t)=>{t=y,s=h,l=s.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let w of o)w();e.hidden=![...e.children].some(w=>!w.hidden)};function b(h,y,w,_,S,k){let z=ni(e);return z.append(Z(h)),z.addEventListener("click",_),o.push(()=>{ht(z,It(s,y,w)),z.hidden=k?!k():!1,z.disabled=c||(S?!S():!1)}),z}if(r==="toggle"){let h=ni(e,"switch");h.setAttribute("role","switch"),h.addEventListener("click",()=>ye(s,n,i,{action:"toggle"})),o.push(()=>{ht(h,l?.attributes?.friendly_name||t.name||i),h.setAttribute("aria-checked",String(l?.state==="on")),h.disabled=c})}else if(["number","climate","humidity"].includes(r)){let S=function(E){if(d||!g||g[E]===g.value)return;d={before:g.value,timer:setTimeout(()=>{d=void 0,x(s)},5e3)};let u=g[E];x(s),p(`set_${w}`,{[w]:u})},h=r==="climate",y=r==="humidity",w=h?"temperature":y?"humidity":"value",_=()=>y?"%":h?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{g=y?ai(l):ms(l,h,_()),d&&d.before!==g?.value&&(clearTimeout(d.timer),d=void 0)});let k=()=>y?l?.attributes?.humidity!=null:!h||Xt(l);b("mdi:minus","Diminuer","Decrease",()=>S("down"),()=>g&&g.down!==g.value&&!d,k);let z=ni(e);z.addEventListener("click",f),o.push(()=>{z.hidden=!k();let E=g?.value;z.textContent=E==null?"—":!h&&!y?Oe(s,l.state,i)+(_()?" "+_():""):`${je(s,10).format(E)}${_()?` ${_()}`:""}`,ht(z,`${It(s,"Détails","Details")} · ${z.textContent}`)}),b("mdi:plus","Augmenter","Increase",()=>S("up"),()=>g&&g.up!==g.value&&!d,k)}else if(r==="cover"){let y=function(w){if(l?.attributes?.assumed_state)return!0;let _=V(l?.attributes?.current_position);return w?l?.state!=="opening"&&(_===null?l?.state!=="open":_<100):l?.state!=="closing"&&(_===null?l?.state!=="closed":_>0)},h=w=>Xe(l,w);b("mdi:chevron-up","Ouvrir","Open",()=>p("open_cover"),()=>y(!0),()=>h(1)),b("mdi:stop","Arrêter","Stop",()=>p("stop_cover"),null,()=>h(8)),b("mdi:chevron-down","Fermer","Close",()=>p("close_cover"),()=>y(!1),()=>h(2))}else if(r==="media"){let h=()=>Tt(l?.state),y=()=>["off","standby"].includes(l?.state),w=()=>y()?"turn_on":"turn_off";b("mdi:power","Marche / arrêt","Power",()=>p(w()),null,()=>!t.hide?.power_button&&Xe(l,y()?128:256)),b("mdi:skip-previous","Précédent","Previous",()=>p("media_previous_track"),()=>!y(),()=>!t.hide?.previous_button&&Xe(l,16)),b("mdi:skip-next","Suivant","Next",()=>p("media_next_track"),()=>!y(),()=>!t.hide?.next_button&&Xe(l,32));let _=()=>h()?Xe(l,1)?"media_pause":"media_stop":"media_play",S=b("mdi:play","Lecture","Play",()=>p(_()),()=>!y(),()=>!t.hide?.play_pause_button&&Xe(l,h()?4097:16384));o.push(()=>{let u=_(),N={media_pause:"pause",media_stop:"stop",media_play:"play"}[u];S.firstChild.icon=`mdi:${N}`;let v=u==="media_stop"?It(s,"Arrêter","Stop"):h()?"Pause":It(s,"Lecture","Play");ht(S,v)});let k=b("mdi:volume-high","Couper le son","Mute",()=>p("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!y(),()=>!t.hide?.volume_button&&Xe(l,8));o.push(()=>{let u=l?.attributes?.is_volume_muted===!0;k.firstChild.icon=u?"mdi:volume-off":"mdi:volume-high",k.setAttribute("aria-pressed",String(u)),u&&ht(k,It(s,"Rétablir le son","Unmute"))});let z=()=>!t.hide?.volume_button&&Xe(l,1024)&&!Xe(l,4);b("mdi:volume-minus","Baisser le volume","Volume down",()=>p("volume_down"),()=>!y(),z),b("mdi:volume-plus","Monter le volume","Volume up",()=>p("volume_up"),()=>!y(),z);let E=document.createElement("input");E.type="range",E.min="0",E.max="100",E.step="1",e.append(E),E.addEventListener("change",()=>{p("volume_set",{volume_level:Number(E.value)/100})===!1&&(E.value=String(Math.round((V(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let u=V(l?.attributes?.volume_level);E.hidden=t.hide?.volume_button===!0||!Xe(l,4),E.disabled=c||y()||u===null,E.matches(":active")||(E.value=String(Math.round((u??0)*100))),ht(E,"Volume"),E.setAttribute("aria-valuetext",`${E.value} %`)})}else if(r==="select"){let h=nt(n);e.append(h.el),o.push(()=>h.update(s,i,t.name,c,{...t,show_state:!0}))}return{update:x,dispose(){clearTimeout(d?.timer)}}}function pa(e,t,n){let{entity:i,min:a,max:r,step:o=1,end_value:s,unit:l=""}=t,c=m("div","range",e),d=m("output","range-value",c),g=m("input","range-input",c),f=m("span","range-error",c);f.hidden=!0,f.setAttribute("role","alert"),g.type="range",g.min=a,g.max=s==null?r:r+o,g.step=o;let p,x,b=!1,h;function y(z){let E=z==null?"—":z===s?s:[z,l].filter(u=>u!=="").join(" ");c.style.setProperty("--range-fill",(Number(g.value)-a)/(Number(g.max)-a)*100+"%"),P(d,E),g.setAttribute("aria-valuetext",E)}let w=i.split(".")[0],_=(z,E)=>w==="input_text"?z===E:Number(z)===V(E),S=()=>s!=null&&Number(g.value)>r?s:g.value;function k(z,E=t){t=E,c.style.setProperty("--range-accent",te(t.color,"")),p=z;let u=p.states?.[i],N=u?.state;if(x!==void 0&&_(x,N)&&(clearTimeout(h),x=void 0),g.disabled=!u||["unknown","unavailable"].includes(N)||x!==void 0,g.setAttribute("aria-label",t.label||u?.attributes?.friendly_name||i),x!==void 0||b)return;let v=N!=null&&N!==""&&Number.isFinite(Number(N));g.value=s!=null&&N===s?g.max:v?Math.min(Number(N),r):a,y(s!=null&&N===s||v?N:null)}g.addEventListener("input",()=>{b=!0,f.hidden=!0,y(S())});for(let z of["blur","pointercancel"])g.addEventListener(z,()=>{b=!1,k(p)});return g.addEventListener("change",()=>{b=!1;let z=S();if(_(z,p.states[i]?.state)){k(p);return}if(ye(p,n,i,{action:"perform-action",perform_action:w+".set_value",target:{entity_id:i},data:{value:w==="input_text"?z:Number(z)}},g)===!1){k(p);return}x=z,g.disabled=!0,h=setTimeout(()=>{x=void 0,P(f,(p.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),f.hidden=!1,k(p)},8e3)}),{update:k,dispose(){clearTimeout(h)}}}var $={fontFamily:'var(--signature-font-family, var(--ha-font-family-body, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif))',background:"var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",radius:"var(--signature-card-border-radius, 22px)",border:"1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color, #202124) 5%, transparent))",shadow:"var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / 3.5%)))",hoverOpacity:"var(--signature-card-hover-opacity, .03)"};var Zt=`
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
`;var Qt=new WeakMap,en={action:"more-info"},ga={action:"none"},gs=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function fs(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:r||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&gs.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function hs(e){let t=Math.round(e);return(t-e===.5&&t%2===1?t-1:t)+" %"}function bs(e,t,n=Gt(t)){let{fill:i,entity:a}=t;if(!i||i.enabled===!1||n!=="none"&&n!=="toggle")return null;let r=e.states?.[a],o=V(r?.state),s=i.reference_entity&&e.states?.[i.reference_entity],l=V(i.reference_entity?s?.state:i.max),d=(!i.reference_entity||(r?.attributes?.unit_of_measurement??"")===(s?.attributes?.unit_of_measurement??""))&&o!==null&&l>0?100*o/l:null,g=Number.isFinite(d),f=g?Math.min(100,Math.max(0,d)):null,p=o===null||o<=0?i.empty_color:void 0,x;if(i.show_percentage===!0&&t.secondary==null){let b=Math.max(0,V(i.min_percentage)??0);x=g&&d>=b?hs(d):""}return{width:f,text:x,emptyColor:p}}function xs(e,t){if(t.state==null)return ke(e,t.entity,t.attribute);let n=String(t.state),i=n.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);return{text:n,value:i?i[1].trim():n,unit:i?.[2]||"",numeric:V(n)!==null||!!i}}function ma(e,t,n,i,a=!1){e.hidden=!i.text,e.classList.toggle("action",!!i.entity),e.tabIndex=i.entity?0:-1,i.entity&&ae(e,t,n,i.entity,{tap_action:en}),st(e,i.text,a,/\*\*([^*]+)\*\*/g)}function ys(e,t,n,i,a,r){let o=n.entity||a.entity;if(n.type==="select"){let y=nt(i);e.append(y.el),y.el.dataset.pinIndex=String(r+1);let w=m("span","sub-detail",y.face);return(_,S)=>{y.el.dataset.classes=S.css_class||"",y.el.style.maxWidth=Number.isFinite(S.width)?S.width+"px":"",y.el.classList.toggle("flat",S.show_background===!1),y.face.classList.toggle("inline-subtitle",!!S.subtitle&&S.subtitle_position==="inline"),w.hidden=!S.subtitle,P(w,S.subtitle),y.el.hidden=!He(_,S.visibility,o),y.update(_,o,S.name,!1,S)}}let s=n.type==="mode_badge"&&a.show_icon!==!1,l=n.type==="switch",c=a.compact_mode==="metrics"&&!s&&!l&&!!n.entity&&n.show_state!==!1,d=m("button",s?"mode-badge":l?"switch":"sub",s?t:e);d.dataset.pinIndex=String(r+1);let g=!l&&!s&&n.show_icon!==!1?m("span","sub-icon",d):null,f=l?null:m("span",c?"measurement-label":"caption",d),p=c?m("span","measurement-reading",d):null,x=p&&m("span",null,p),b=p&&m("span","measurement-unit",p);d.classList.toggle("measurement",c);let h=!l&&!s&&n.subtitle!=null?m("span","sub-detail",d):null;return l&&d.setAttribute("role","switch"),(y,w)=>{if(d.hidden=!He(y,w.visibility,o),d.hidden)return;let _=y.states?.[o];d.dataset.classes=w.css_class||"",d.style.width=Number.isFinite(w.width)?w.width+"px":"",d.classList.toggle("flat",w.show_background===!1||w.color_thresholds?.background===!1),h&&(h.hidden=!w.subtitle,P(h,w.subtitle));let S=g&&w.show_icon!==!1&&!!(w.icon||w.image||w.illustration||w.show_icon===!0||!w.show_state&&!w.name);g&&(g.hidden=!S);let k=w.name??(w.show_name||s||c?_?.attributes?.friendly_name:"");s&&!w.name&&(k=_?.state==="on"?"Auto":_?.state==="off"?(y.language||"").startsWith("fr")?"Manuel":"Manual":"—");let z=w.show_state??(!S&&!k&&!l),E=w.show_name===!1?"":k,u;if(c){let L=ke(y,o,w.attribute),M=w.numeric_only&&!L.numeric;u=M?"—":L.text,P(f,E),f.hidden=!E,P(x,M?"—":L.value),P(b,L.unit),b.hidden=!L.unit||M}else u=z?tt(y,o,w):"";let N=[E,u].filter(Boolean).join(" "),v=String(N||k||_?.attributes?.friendly_name||o||"—"),j=V(w.opacity);if(d.style.opacity=j===null?"":String(Math.max(0,Math.min(1,j))),l?d.style.setProperty("--switch-accent",te(w.color,"")):d.style.color=te(w.color,""),d.style.backgroundColor=!l&&(s||w.show_background!==!1)?te(w.background,""):"",d.style.setProperty("--sub-border",te(w.border_color,"transparent")),d.setAttribute("aria-label",[v,w.subtitle].filter(Boolean).join(" · ")),d.title=v,f&&!c&&P(f,s?v.charAt(0):N),l&&(d.disabled=!_||["unknown","unavailable"].includes(_.state),d.setAttribute("aria-checked",String(_?.state==="on"||_?.state==="locked")),d.disabled)){let L=(y.language||"").startsWith("fr")?"Indisponible":"Unavailable";d.title=v+" · "+L,d.setAttribute("aria-label",d.title)}S&&(We(g,y,o,w),w.color||w.icon_color||w.color_thresholds?(Ve(g,{...w,show_background:!1},y,o),w.color_thresholds&&w.color_thresholds.background!==!1&&w.show_background!==!1&&(d.style.backgroundColor=`color-mix(in srgb, ${g.style.color} 16%, var(--surface))`)):g.hasAttribute("style")&&g.removeAttribute("style"));let A=l||s?{action:"toggle"}:o?en:ga;ae(d,y,i,o,{...w,tap_action:w.tap_action??A})}}function vs(e,t){return["compact_mode","controls","control_layout","sub_button_layout","sub_buttons_position","sub_button_columns","text_value_size","show_icon","commands_only","presence_indicators","value_style","value_background"].some(n=>e[n]!==t[n])?!0:(e.sub_buttons??[]).some((n,i)=>{let a=t.sub_buttons[i];return n?.type!==a?.type||n?.group_name!==a?.group_name||n?.show_state!==a?.show_state||n?.show_icon!==a?.show_icon})}function ws(e,t,n){let i=m("style");i.textContent=Zt;let a=m("ha-card"),r=t.compact_mode==="metrics";a.classList.toggle("compact-metrics",r),a.classList.toggle("commands-only",t.commands_only===!0),a.classList.toggle("presence-indicators",t.presence_indicators===!0),a.classList.toggle("controls-stacked",t.control_layout==="stacked"),a.classList.toggle("subs-below",t.sub_button_layout==="below"),a.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(a.classList.add("subs-columns"),a.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&a.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(i,a);let o=m("div","gauge",a),s=m("button","main",a),l=m("div","identity",a),c=m("span","icon-box",l),d=m(t.icon_actions?"button":"span","icon",c),g=m("span","words",l),f=m("span","name",g),p=m("button","secondary",g),x=t.tap_action?.action??t.tap_action??(t.entity?"more-info":"none");if(r&&["navigate","more-info"].includes(x)){let T=Z("mdi:chevron-right");T.className="compact-chevron",l.append(T)}let b=t.value_style==="button_flat",h=(t.value_style==="button"||b)&&!!t.entity,y=t.value_secondary!=null?m("div","value-stack",a):null,w=m(t.entity?"button":"span","value",y??a),_=m("span","reading",w),S=m("span","unit",w),k=y&&m("button","value-detail",y),z=m("div","subs",a),E=m("div","controls",a);t.sub_buttons_position==="end"&&a.append(z);let u=t.range&&pa(a,t.range,e.host);a.classList.toggle("has-range",!!u);let N=Yt(E,t,e.host),v=new Map;function j(T){if(!T)return z;if(!v.has(T)){let I=m("div","lane",z);I.dataset.group=T,v.set(T,I)}return v.get(T)}let A=(t.sub_buttons??[]).map((T,I)=>T&&ys(j(T.group_name),c,T,e.host,t,I)),L,M={root:e,config:t,rawConfig:n,card:a,update:F,dispose(){N.dispose(),u?.dispose()}};function F(T,I){M.config=I;let H=be(I),B=I.entity,W=T.states?.[B],ne=Gt(I),se=I.compact_mode==="value",G=I.name??W?.attributes?.friendly_name??B??"—",ce=!!B||[I.tap_action,I.hold_action,I.double_tap_action].some(Boolean),re=I.tap_action??(B?en:ga);s.hidden=!ce||I.presence_indicators===!0,s.setAttribute("aria-label",String(G)),ae(s,T,e.host,B,{...I,tap_action:re});let Y=bs(T,I,ne);a.style.setProperty("--accent",te(Y?.emptyColor||I.color)),a.dataset.controlKind=ne,a.classList.toggle("no-hover",I.hover===!1),a.classList.toggle("tinted",String(I.color_background).toLowerCase()==="true"),a.style.borderColor=te(I.border_color,"");let O=V(I.flat_button_padding);if(O!==null&&a.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,O))}px`),o.hidden=Y?.width==null,o.hidden||a.style.setProperty("--fill",`${Y.width}%`),f.hidden=I.show_name===!1,f.classList.toggle("two-lines",I.name_lines===2||!se),P(f,String(G)),w.hidden=!se||I.show_state===!1||["number","climate","humidity"].includes(ne)||!B&&I.state==null,y&&(y.hidden=w.hidden),!w.hidden){let X=xs(T,I);w.classList.toggle("button",h),w.classList.toggle("flat",b||I.value_background===!1),w.classList.toggle("textual",!X.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(X.value)),B&&(ae(w,T,e.host,B,{tap_action:en}),w.setAttribute("aria-label",`${G} · ${X.text}`)),P(_,X.value),P(S,X.unit),S.hidden=!X.unit,y&&ma(k,T,e.host,Je(T,I.value_secondary,B))}let R=Je(T,I.secondary,B);Y?.text!=null?R.text=Y.text:I.secondary==null&&!se&&I.show_state!==!1&&(B||I.state!=null)&&(R.text=ne==="media"&&W?.attributes?.media_title?[W.attributes.media_title,W.attributes.media_artist].filter(Boolean).join(" · "):String(I.state??ke(T,B,I.attribute).text)),p.classList.toggle("multiline",I.multiline===!0||se&&(I.secondary!=null||Y?.text!=null)&&I.multiline!==!1),ma(p,T,e.host,R,I.secondary_bold);let K=I.show_spool_color?"color":I.secondary_swatch_attribute,oe=I.show_spool_color?"empty":I.secondary_swatch_empty_attribute,ge=W?.attributes?.[K];if(I.show_spool_color!==!1&&K&&R.text&&!["unknown","unavailable"].includes(W?.state)&&W?.attributes?.[oe]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(ge)&&!(ge.length===9&&ge.endsWith("00"))){let X=m("span","secondary-swatch");X.style.backgroundColor=ge.slice(0,7),p.querySelector(".secondary-swatch")?.remove(),p.prepend(X)}else p.querySelector(".secondary-swatch")?.remove();l.hidden=!!I.commands_only||I.presence_indicators===!0,I.icon_actions&&(d.setAttribute("aria-label",I.icon_actions.label||G),ae(d,T,e.host,B,I.icon_actions)),We(d,T,B,I);let ue=I.icon_rgb&&mt(W),pe=ue?"rgb("+ue.join(", ")+")":Y?.emptyColor;Ve(d,pe?{...I,color:pe,icon_color:pe}:fs(I,W,ne),T,B),d.style.stroke=ue&&$n(ue)?"var(--primary-text-color)":"",d.style.strokeWidth=d.style.stroke?"1.5px":"",d.hidden=I.show_icon===!1,L?.remove(),L=xe(T,I,H),L?(c.append(L),c.style.minWidth=d.hidden?"16px":""):c.style.minWidth="",c.hidden=d.hidden&&!L,A.forEach((X,he)=>X?.(T,I.sub_buttons[he]));for(let X of v.values())X.hidden=![...X.children].some(he=>!he.hidden);z.hidden=![...z.children].some(X=>!X.hidden),u?.update(T,I.range),N.update(T,I),Me(a,T,I,H),I.commands_only&&lt(M,!z.hidden||e.host.editMode||e.host.preview)}return M}function tn(e,t,n,i=t){let a=Qt.get(e);if(!a||a.rawConfig!==i||a.card.parentNode!==e||a.config!==t&&vs(a.config,t)){let r=a?.ownsHidden;a?.dispose(),a=ws(e,t,i),a.ownsHidden=r,Qt.set(e,a),r&&!t.commands_only&&lt(a,!0)}a.update(n,t)}function nn(e){let t=Qt.get(e);t&&lt(t,!0),t?.dispose(),Qt.delete(e)}function it(e,{intervals:t=10,majorEvery:n=5,labels:i=!1}={}){let a=m("div","scale",e),r=m("div","ticks",a);r.setAttribute("aria-hidden","true");let o=m("div","graduations",r),s=Array.from({length:t+1},(c,d)=>{let g=m("span","mark",o);return g.style.setProperty("--mark",d/t*100+"%"),g.toggleAttribute("data-major",d%n===0),g});m("span","knob",r);let l=m("input","ruler",a);if(l.type="range",i){let c=m("div","ruler-labels",a);c.setAttribute("aria-hidden","true");for(let d=0;d<=t;d+=n)m("span","",c).textContent=String(d/t*100)}return{scale:a,input:l,setBounds(c,d,g){l.min=String(c),l.max=String(d),l.step=String(g)},paint(c,d,g){g||(l.value=String(c));let f=Number(l.min),p=Number(l.max),x=Math.min(1,Math.max(0,(c-f)/(p-f)));a.style.setProperty("--position",x*100+"%"),s.forEach((b,h)=>b.toggleAttribute("data-reached",h/t<=x)),l.setAttribute("aria-valuetext",d)}}}function an(e,t,n,i){let a=typeof i=="string"?i:i?.action,r=m("span","mode-badge",t),o=a&&a!=="none"?m("button","mode-toggle",e):null;return r.setAttribute("role","img"),o&&r.setAttribute("aria-hidden","true"),(s,l,c,d=!1)=>{let g=l.mode_badge,f=String(g?.state??s.states?.[l.automation_entity]?.state??"").trim().toLowerCase(),p=f==="on"||f==="auto",x=["off","manuel","manual"].includes(f);if(r.hidden=!p&&!x||d&&!g,o&&(o.hidden=r.hidden),r.hidden)return;let b=p?c?"Automatique":"Automatic":c?"Manuel":"Manual";if(r.dataset.auto=String(p),P(r,p?"A":"M"),r.setAttribute("aria-label",b),o){let h=c?"Basculer le mode":"Switch mode";o.setAttribute("aria-label",`${b} · ${h}`),o.title=o.getAttribute("aria-label"),ae(o,s,n,l.automation_entity||l.entity,{tap_action:i})}}}var _s=[["off","Off","Off","mdi:power"],["cool","Froid","Cool","mdi:snowflake"],["heat","Chaud","Heat","mdi:fire"]],ba=new Map([["auto",["Auto","Auto"]],["quiet",["Silencieuse","Quiet"]],["low",["Faible","Low"]],["medium",["Moyenne","Medium"]],["middle",["Moyenne","Medium"]],["high",["Forte","High"]]]),fa=new Map([...ba.keys()].map((e,t)=>[e,t])),ha=e=>fa.get(e.toLowerCase())??fa.size;function ks(e){return Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&t.trim()))].sort((t,n)=>ha(t)-ha(n)):[]}function xa(e,t,n){let i=m("div","climate-footer",e),a=m("div","hvac-modes",i);a.setAttribute("role","group");let r=_s.map(([j,A,L,M])=>{let F=m("button","hvac-mode-button",a);F.dataset.mode=j,F.append(Z(M));let T=m("span",null,F);return F.addEventListener("click",()=>N("hvac_mode",j,F)),{mode:j,fr:A,en:L,button:F,label:T}}),o=m("div","fan-footer",i);o.setAttribute("role","group");let s=m("span","fan-label",o);s.append(Z("mdi:fan"));let l=m("span",null,s),c=m("div","fan-stepper",o),d=m("button","fan-step",c);d.append(Z("mdi:minus"));let g=m("output","fan-level",c),f=m("span","fan-value",g),p=m("span","fan-bars",g);p.setAttribute("aria-hidden","true");let x=Array.from({length:3},()=>m("span",null,p)),b=m("button","fan-step",c);b.append(Z("mdi:plus"));let h,y,w,_,S,k,z,E=j=>j==="hvac_mode"?y?.state:y?.attributes?.fan_mode;function u(){clearTimeout(z),k=void 0}function N(j,A,L){let M=E(j);if(L.disabled||!A||A===M||k)return;k={key:j,previous:M},z=setTimeout(()=>{u(),v()},5e3),ye(h,t,n,{action:"perform-action",perform_action:`climate.set_${j}`,target:{entity_id:n},data:{[j]:A}},L)===!1&&u(),v()}function v(){let j=E("hvac_mode"),A=y?.attributes?.hvac_modes;a.setAttribute("aria-label",_?"Mode de la climatisation":"HVAC mode");for(let{mode:W,fr:ne,en:se,button:G,label:ce}of r)G.hidden=!Array.isArray(A)||!A.includes(W),G.disabled=!w||!!k||G.hidden,G.setAttribute("aria-pressed",String(j===W)),P(ce,_?ne:se);a.hidden=r.every(({button:W})=>W.hidden);let L=_?"Ventilation":"Fan speed",M=E("fan_mode"),F=S.indexOf(M),T=ba.get(String(M).toLowerCase()),I=S.filter(W=>W.toLowerCase()!=="auto"),H=Math.round((I.indexOf(M)+1)/Math.max(1,I.length)*x.length),B=!w||j==="off"||!!k;o.hidden=!S.length,o.setAttribute("aria-label",L),o.toggleAttribute("data-disabled",!w||j==="off"),P(l,L),P(f,w?T?.[_?0:1]??M??"—":"—"),x.forEach((W,ne)=>W.toggleAttribute("data-filled",w&&ne<H)),d.setAttribute("aria-label",_?"Réduire la ventilation":"Decrease fan speed"),b.setAttribute("aria-label",_?"Augmenter la ventilation":"Increase fan speed"),d.disabled=B||F<=0,b.disabled=B||F>=S.length-1,i.hidden=a.hidden&&o.hidden}return d.addEventListener("click",()=>N("fan_mode",S[S.indexOf(E("fan_mode"))-1],d)),b.addEventListener("click",()=>N("fan_mode",S[S.indexOf(E("fan_mode"))+1],b)),{update(j,A,L,M){h=j,y=A,w=L,_=M,S=ks(y?.attributes?.fan_modes),k&&(!w||E(k.key)!==k.previous)&&u(),v()},dispose:u}}var oi=135,bt=36;function rn(e){let t=m("div","scale dial-scale",e),n=m("div","ticks dial-ticks",t);n.setAttribute("aria-hidden","true");let i=Array.from({length:bt+1},(a,r)=>{let o=m("span","dial-mark",n);return o.style.setProperty("--dial-rotation",String(2*r/bt-1)),o.toggleAttribute("data-major",r%6===0),o});return{scale:t,ticks:n,paintDial(a){i.forEach((r,o)=>r.toggleAttribute("data-reached",a!==null&&o/bt<=a))}}}var on=`
.dial-scale { position:absolute; inset:0; height:auto; margin:0; z-index:1; border-radius:50% }
.dial-ticks { position:absolute; inset:0; pointer-events:none; direction:ltr }
.dial-ticks > .dial-mark,.dial-ticks > .dial-orbit {
  position:absolute; inset:0; transform:rotate(calc(var(--dial-rotation,0) * var(--dial-sweep,${oi}deg)));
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
`;var ya=(e,t)=>Math.max(-t,Math.min(t,e)),va=e=>Array.from({length:bt+1},(t,n)=>{let i=2*Math.PI*n/bt;return`${50+e*Math.cos(i)}% ${50+e*Math.sin(i)}%`}),zs=`polygon(evenodd,${[...va(50),...va(27.5)].join(",")})`;function wa(e,t){let n=m("div","dial-meter",e),i=m("div","dial-face",n),{scale:a,ticks:r,paintDial:o}=rn(i),s=m("span","dial-orbit",r);m("span","dial-knob",s);let l=m("input","ruler dial-input",a);l.type="range";let c=m("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=zs,c.addEventListener("click",x=>x.stopPropagation());let d;function g(){let x=d?.id;d=void 0,x!=null&&c.hasPointerCapture(x)&&c.releasePointerCapture(x)}function f(x){let b=i.getBoundingClientRect(),h=x.clientX-b.left-b.width/2,y=x.clientY-b.top-b.height/2;return{angle:Math.atan2(h,-y)*180/Math.PI,distance:Math.hypot(h,y)/(b.width/2)}}function p(){let x=Number(l.min),b=Number(l.max),{rotation:h,sweep:y}=d;l.valueAsNumber=x+(h+y)/(2*y)*(b-x),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",x=>{if(l.disabled||!x.isPrimary||x.button!==0)return;let{angle:b,distance:h}=f(x);if(h<.55||h>1.16)return;let y=Number.parseFloat(getComputedStyle(i).getPropertyValue("--dial-sweep"))||oi;Math.abs(b)>y+6||(x.preventDefault(),l.focus({preventScroll:!0}),c.setPointerCapture(x.pointerId),d={id:x.pointerId,angle:b,sweep:y,rotation:ya(b,y)},p())}),c.addEventListener("pointermove",x=>{if(l.disabled||d?.id!==x.pointerId)return;let{angle:b,distance:h}=f(x);if(h<.35)return;let y=(b-d.angle+540)%360-180;d.rotation=ya(d.rotation+y,d.sweep),d.angle=b,p()}),c.addEventListener("pointerup",x=>{d?.id===x.pointerId&&(g(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",g);for(let x of["pointercancel","lostpointercapture"])c.addEventListener(x,b=>{d?.id===b.pointerId&&(g(),t())});return{face:i,scale:a,input:l,setBounds(x,b,h){g(),l.min=String(x),l.max=String(b),l.step=String(h)},paint(x,b,h){h||(l.value=String(x));let y=Number(l.min),w=Number(l.max),_=Math.max(0,Math.min(1,(x-y)/(w-y)));s.style.setProperty("--dial-rotation",String(2*_-1)),o(_),l.setAttribute("aria-valuetext",b)}}}var si=`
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
`,xt=`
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
${si}
`;var yt="ha-card:is([data-dial], :has(> .climate-footer:not([hidden]))) .step",_a=xt+on+`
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
${yt} { position:relative; isolation:isolate; --mdc-icon-size:16px }
${yt}::before {
  content:""; position:absolute; inset:0 4px; z-index:-1;
  box-sizing:border-box; max-width:36px; height:32px; margin:auto;
  border-radius:var(--climate-control-radius,9px); background:var(--control-surface);
}
${yt}:active { background:transparent }
${yt}:active::before { background:color-mix(in srgb,var(--ink) 11%,var(--surface)) }
${yt} ha-icon { transform:none }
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
  ${yt}::before { border:1px solid ButtonText }
}
`;var qe=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],Ge={home:["Confort","Comfort"],idle:["Éco","Eco"],night:["Nuit","Night"],away:["Absent","Away"],humidite:["Humidité","Humidity"]},ka=Object.keys(Ge).map(e=>e==="humidite"?"temperature_humide":"temperature_"+e),Ye=86400;function ze(e){if(e==="23:59:59.999999")return Ye;let t=/^(\d{1,2}):([0-5]\d)(?::([0-5]\d)(?:\.\d+)?)?$/.exec(e);if(!t)return NaN;let n=Number(t[1])*3600+Number(t[2])*60+Number(t[3]||0);return n<=Ye?n:NaN}function Le(e){let t=n=>String(Math.floor(n)).padStart(2,"0");return t(e/3600)+":"+t(e%3600/60)+(e%60?":"+t(e%60):"")}function ln(e,t=new Date){let n=new Intl.DateTimeFormat("en-GB",{timeZone:e,weekday:"long",hourCycle:"h23",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(t),i=a=>n.find(r=>r.type===a).value;return{day:qe.indexOf(i("weekday").toLowerCase()),time:ze([i("hour"),i("minute"),i("second")].join(":"))}}function dt(e){let t=[],n=0;return e.forEach((i,a)=>{let r=ze(i.from),o=ze(i.to);if(!(r>=n&&o>r))throw Error("Invalid schedule");r>n&&t.push({start:n,end:r}),t.push({start:r,end:o,index:a,block:i}),n=o}),n<Ye&&t.push({start:n,end:Ye}),t}function za(e,t){let n=e[t.day].find(i=>i.start<=t.time&&t.time<i.end);for(let i=0;i<=7;i++){let a=(t.day+i)%7;for(let r of e[a])if(!(!i&&r.start<=t.time)&&(!!r.block!=!!n.block||r.block?.data?.target!==n.block?.data?.target))return{active:n,next:r,day:a,offset:i}}return{active:n}}function sn(e){if(!e||!qe.some(n=>Array.isArray(e[n])))throw Error("Missing week");let t={};for(let n of qe)t[n]=[...e[n]??[]].sort((i,a)=>ze(i.from)-ze(a.from)),dt(t[n]);return t}function Aa(e,t,n,i,a,r=!0){let o=e.slice(),s=o[t];if(s&&r){let c=o[t-1],d=o[t+1];c&&n!==ze(s.from)&&ze(c.to)===ze(s.from)&&(o[t-1]={...c,to:Le(n)}),d&&i!==ze(s.to)&&ze(d.from)===ze(s.to)&&(o[t+1]={...d,from:Le(i)})}let l={...s,from:s&&ze(s.from)===n?s.from:Le(n),to:s&&ze(s.to)===i?s.to:Le(i)};return a!==void 0&&(l.data={...s?.data,target:a}),s?o[t]=l:o.push(l),o.sort((c,d)=>ze(c.from)-ze(d.from)),dt(o),o}function cn(e,t){return e.user?.is_admin===!0&&e.states?.[t]?.attributes?.editable===!0}async function Sa(e,t){let[n,i]=await Promise.all([e.callWS({type:"config/entity_registry/get",entity_id:t}),e.callWS({type:"schedule/list"})]),a=i.find(r=>r.id&&r.id===n?.unique_id);if(!a||!a.name||n.entity_id!==t||n.platform!=="schedule"||!qe.every(r=>Array.isArray(a[r])))throw Error("Schedule not found");return{source:a,week:sn(a)}}async function Ca(e,t){if(cn(e,t))try{return await Sa(e,t)}catch{}let n=await e.callWS({type:"call_service",domain:"schedule",service:"get_schedule",target:{entity_id:t},return_response:!0});return{week:sn(n.response?.[t])}}async function Ea(e,t,n,i,a){if(!n||!cn(e,t))throw Error("Read only");let r=await Sa(e,t);if(!a())return;if(JSON.stringify(r.source)!==JSON.stringify(n))return{conflict:!0};let{name:o,icon:s}=r.source,l=await e.callWS({type:"schedule/update",schedule_id:n.id,name:o,...s?{icon:s}:{},...sn(i)});return{source:l,week:sn(l)}}var dn=new WeakMap,Ma=new Set(["unavailable","unknown"]),As=new Set(["heating","preheating"]);function Ss(e,t){let n=e.host,i=m("button","open-schedule",t);i.append(Z("mdi:calendar-clock")),i.setAttribute("aria-haspopup","dialog");let a,r,o,s,l;function c(){a?.close(),a?.remove(),a=r=void 0}function d(){r&&(r.preview=n.preview,r.editMode=n.editMode,r.hass=s)}return i.addEventListener("click",g=>{if(g.stopPropagation(),a)return;a=m("dialog","schedule-dialog",e),a.setAttribute("aria-label",i.title),r=m("signature-schedule",null,a),r.closeSchedule=c,r.setConfig({type:"custom:signature-schedule",entity:o.schedule_entity,climate_entity:o.entity,name:l,pin:o.pin,schedule_view:o.schedule_view,...Object.fromEntries(ka.map(p=>[p,o[p]]))}),d();let f=a;a.addEventListener("close",()=>{a===f&&c()}),a.addEventListener("click",p=>{if(p.stopPropagation(),p.target!==f)return;let x=f.getBoundingClientRect();(p.clientX<x.left||p.clientX>x.right||p.clientY<x.top||p.clientY>x.bottom)&&c()}),a.addEventListener("keydown",p=>p.stopPropagation()),a.showModal()}),{close:c,update(g,f,p,x){s&&s.user?.id!==g.user?.id&&c(),s=g,o=f,l=p,i.title=(x?"Ouvrir le planning":"Open schedule")+" · "+l,i.setAttribute("aria-label",i.title),d()}}}function Cs(e,t,n){let i=e.host,a=t.entity,r=m("style");r.textContent=_a;let o=m("ha-card","thermostat");e.replaceChildren(r,o);let s=m("div","heading-row",o),l=m("button","heading",s),c=m("span","icon-box",l),d=Z("mdi:radiator");m("span","icon",c).append(d);let g=an(s,c,i,t.mode_badge?.tap_action),f=t.schedule_entity?Ss(e,s):null,p=t.variant==="dial",x=p?m("div","dial-controls",o):o,b=p?wa(x,oe):null;o.toggleAttribute("data-dial",p);let h=m("span","name",l),y=p?x:m("div","controls",o),w=m("button","step decrease",y);w.append(Z("mdi:minus"));let _=m("div","readings",b?.face??y),S=m("output","setpoint",_),k=m("span","reading",S),z=m("span","unit",S),E=m("span","current",_),u=m("button","step increase",y);u.append(Z("mdi:plus"));let N=b??it(o),{scale:v,input:j}=N,A=t.climate_controls?xa(o,i,a):null,L,M,F,T,I,H,B,W,ne,se,G=t.mode_buttons??[],ce=G.length?m("div","mode-footer",o):null,re=ce&&m("div","mode-controls",ce);re?.setAttribute("role","group");let Y=G.map((ue,pe)=>{let X=m("button","mode-button",re);X.dataset.pinIndex=pe+1;let he=m("span",null,X);return X.addEventListener("click",()=>{X.disabled||X.hidden||X.getAttribute("aria-pressed")==="true"||ye(L,i,a,t.mode_buttons[pe].tap_action,X)}),{button:X,label:he}});function O(){let ue=se??W??F,pe=ue==null?"—":H(ue);P(k,pe),P(z,ue==null?"":T),S.setAttribute("aria-label",ue==null?"—":`${pe} ${T}`);let X=W!=null;w.disabled=!M||X||M.down===M.value,u.disabled=!M||X||M.up===M.value,v.hidden=!M||M.min===M.max,j.disabled=v.hidden||X,!v.hidden&&N.paint(ue,`${pe} ${T}`,se!=null)}function R(){clearTimeout(ne),W=void 0}function K(ue,pe){if(se=void 0,!M||W!=null||!Number.isFinite(ue)||ue===M.value||ue<M.min||ue>M.max){O();return}ye(L,i,a,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:a},data:{temperature:ue}},pe)!==!1&&(W=ue,ne=setTimeout(()=>{R(),O()},5e3)),O()}w.addEventListener("click",()=>K(M?.down,w)),u.addEventListener("click",()=>K(M?.up,u)),j.addEventListener("input",()=>{!M||W!=null||!Number.isFinite(j.valueAsNumber)||(se=j.valueAsNumber,O())}),j.addEventListener("change",()=>K(j.valueAsNumber,j));function oe(){se=void 0,O()}j.addEventListener("blur",oe),j.addEventListener("pointercancel",oe);function ge(ue,pe){L=ue,t=pe;let X=L.states?.[a],he=X?.attributes??{},Fe=!!X&&!Ma.has(X.state),q=(L.locale?.language||L.language||"en").startsWith("fr"),Q=T;T=L.config?.unit_system?.temperature||"°C",I=je(L,2).format,H=b&&T==="°C"?je(L,2,1).format:I;let ee=M;M=ii(X,T),!M||Q!==T||ee?.min!==M.min||ee?.max!==M.max||ee?.step!==M.step?(se=void 0,R(),M&&N.setBounds(M.min,M.max,M.step)):ee.value!==M.value&&R(),F=Fe&&Xt(X)?V(he.temperature):null;let me=String(t.name||he.friendly_name||a||"Thermostat");f?.update(L,t,me,q),P(h,me),l.disabled=!a,l.setAttribute("aria-label",me),ae(l,L,i,a,{...t,tap_action:t.tap_action??{action:"more-info"}}),j.setAttribute("aria-label",(q?"Consigne":"Setpoint")+" · "+me),w.setAttribute("aria-label",q?"Diminuer la consigne":"Decrease setpoint"),u.setAttribute("aria-label",q?"Augmenter la consigne":"Increase setpoint");let Se=!Fe||X.state==="off"?"off":As.has(he.hvac_action)?"heating":he.hvac_action==="cooling"?"cooling":"idle";o.dataset.state=Se,typeof L.themes?.darkMode=="boolean"&&(o.style.colorScheme=L.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",te(t.color,"")),d.style.color=te(t.icon_color,""),d.icon=t.icon||he.icon||(Se==="heating"?"mdi:fire":Se==="cooling"?"mdi:snowflake":"mdi:radiator");let Ne=Fe?V(he.current_temperature):null;if(E.hidden=Ne==null,Ne!=null){P(E,`${I(Ne)}°`);let Ce=q?"Température actuelle":"Current temperature";E.setAttribute("aria-label",`${Ce} · ${I(Ne)} ${T}`),E.title=E.getAttribute("aria-label")}if(A?.update(L,X,Fe,q),re){let Ce=L.states?.[t.mode_entity||t.automation_entity||a],$e=String(t.mode_state??Ce?.state??"").trim(),_e=$e!==""&&!Ma.has($e);re.setAttribute("aria-label",q?"Mode du thermostat":"Thermostat mode"),Y.forEach(({button:Be,label:U},ie)=>{let de=t.mode_buttons[ie],Pe=String(de.name??"").trim(),ve=String(de.state??"").trim(),Ae=de.tap_action?.action??de.tap_action;P(U,Pe),Be.hidden=!Pe||!ve||!Ae||Ae==="none",Be.disabled=!Fe||!_e,Be.setAttribute("aria-pressed",String(Fe&&_e&&ve===$e))}),ce.hidden=Y.every(({button:Be})=>Be.hidden)}g(L,t,q,!!ce&&!ce.hidden);let Ee=be(t);B?.remove(),B=xe(L,t,Ee),B&&c.append(B),Me(o,L,t,Ee),O()}return{rawConfig:n,isDial:p,card:o,update:ge,dispose(){f?.close(),R(),A?.dispose()}}}function La(e,t,n,i=t){let a=dn.get(e);(!a||a.rawConfig!==i||a.isDial!==(t.variant==="dial")||a.card.parentNode!==e)&&(a?.dispose(),a=Cs(e,t,i),dn.set(e,a)),a.update(n,t)}function Na(e){dn.get(e)?.dispose(),dn.delete(e)}function li(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,o=>o.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(a/2**(8*o))&255);let r=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let h=0;h<16;h++){let y=o+h*4;s[h]=i[y]<<24|i[y+1]<<16|i[y+2]<<8|i[y+3]}for(let h=16;h<64;h++){let y=s[h-15],w=s[h-2],_=r(y,7)^r(y,18)^y>>>3,S=r(w,17)^r(w,19)^w>>>10;s[h]=s[h-16]+_+s[h-7]+S>>>0}let[l,c,d,g,f,p,x,b]=n;for(let h=0;h<64;h++){let y=r(f,6)^r(f,11)^r(f,25),w=f&p^~f&x,_=b+y+w+t[h]+s[h]>>>0,S=r(l,2)^r(l,13)^r(l,22),k=l&c^l&d^c&d,z=S+k>>>0;b=x,x=p,p=f,f=g+_>>>0,g=d,d=c,c=l,l=_+z>>>0}[l,c,d,g,f,p,x,b].forEach((h,y)=>{n[y]=n[y]+h>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var Pa=Symbol("signature-reaction-dispatched"),ci=Symbol("signature-reaction-is-current"),ja=e=>/\{[\{%#]/.test(e);function Ta(e,t,n,i,a){let r=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,d=[],g=[],f=new Map,p=new Set,x=C=>{let q=Number(C);return Number.isFinite(q)&&q>0?Math.min(q,86400)*1e3:0},b=()=>r.location.pathname+r.location.search+r.location.hash,h=C=>C===!0||C===1||["true","on","yes","1"].includes(String(C).trim().toLowerCase()),y=C=>typeof C=="string"?C.trim()||null:Number.isFinite(C)?C:null,w=(C,q)=>!q||Object.entries(q).every(([Q,ee])=>ee&&typeof ee=="object"&&!Array.isArray(ee)?w(C?.[Q],ee):JSON.stringify(C?.[Q])===JSON.stringify(ee)),_={capture:!0,passive:!0},S=!1,k,z=o.now(),E=!1,u,N,v=!1,j=C=>{let q=C.host,Q=q.hass??C.hass,ee=q._config??C.config;return q.isConnected&&!q.editMode&&!q.preview&&Q?.connection===e&&Q?.user?.id===t&&!!Q?.user?.is_admin===C.admin&&ee?.reactions===C.options},A=()=>{if(N&&j(N))return N;N=void 0;for(let C of c)if(j(C)){N=C;break}return N},L=()=>!S&&!E&&e.connected!==!1&&!!A(),M=(C,q)=>{C.warning!==q&&(C.warning=q,i.console.warn("Signature Reactions [règle "+C.number+"]: "+q))},F=C=>{if(C)try{Promise.resolve(C()).catch(()=>{})}catch{}},T=C=>{l(C.delayTimer),C.delayTimer=void 0,C.generation++;for(let q of[...p])q.entry===C&&q.cancel()},I=(C,q,Q)=>{let ee=f.get(C);ee||(ee={active:!0,callbacks:new Set([Q])},f.set(C,ee),Promise.resolve(e.subscribeMessage(me=>{if(ee.active&&!S)for(let Se of ee.callbacks)Se(me)},q)).then(me=>{ee.active?ee.unsubscribe=me:F(me)}).catch(()=>{if(!(!ee.active||S))for(let me of d)me.subscription===C&&M(me,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),ee.callbacks.add(Q)},H=C=>{C.defaultPrevented||C.detail?.[Pa]?.()},B=(C,q,Q)=>{let ee=A();if(!L()||!ee||!C?.action||C.action==="none"||C.action==="navigate"&&!re(C.navigation_path))return;let me={action:"tap",config:{entity:ee.config.entity,tap_action:C}},Se=b();me[ci]=()=>L()&&j(ee)&&b()===Se&&(!Q||Q()),q&&(me[Pa]=q),ee.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:me}))},W=C=>typeof C=="string"?ja(C):C&&typeof C=="object"&&Object.values(C).some(W),ne=async(C,q,Q,ee)=>{if(!ee)return q;let me=!1,Se=C.data,Ne=async Ce=>Array.isArray(Ce)?Promise.all(Ce.map(Ne)):Ce&&typeof Ce=="object"?Object.fromEntries(await Promise.all(Object.entries(Ce).map(async([$e,_e])=>[$e,await Ne(_e)]))):typeof Ce!="string"||!ja(Ce)?Ce:new Promise($e=>{let _e={active:!0,entry:C};p.add(_e);let Be=U=>{_e.active&&(_e.active=!1,l(_e.timer),p.delete(_e),F(_e.unsubscribe),$e(U))};_e.cancel=()=>{me=!0,Be(void 0)},_e.timer=s(_e.cancel,1e4),Promise.resolve(e.subscribeMessage(U=>{U?.error||!L()||Q!==C.generation?_e.cancel():Be(U?.result)},{type:"render_template",template:Ce,variables:{event:{data:Se},user_id:t},report_errors:!0})).then(U=>{_e.active?_e.unsubscribe=U:F(U)}).catch(_e.cancel)}),Ee=await Ne(q);return me?(L()&&Q===C.generation&&M(C,"paramètre Jinja invalide ou indisponible ; action annulée."),null):Ee},se=()=>{u&&(l(u.timer),u=null)},G=()=>{for(let C of g)u&&(l(C.idleTimer),C.idleTimer=void 0),!C.idleTimer&&!C.idleFired&&!u&&!S&&(C.idleTimer=s(()=>{if(C.idleTimer=void 0,o.now()<z+C.idleAfter){G();return}L()&&(C.idleFired=!0,v=!0,O(C,{}))},Math.max(0,z+C.idleAfter-o.now())))},ce=()=>{let C=u;if(!(!C||!L())){if(se(),!C.expected||b()===C.expected){let q=C.entry.generation;B(C.action,void 0,()=>C.entry.generation===q)}z=o.now(),G()}},re=C=>{if(typeof C!="string"||!C||!/^(\/|\?|#)/.test(C)||C.startsWith("//"))return null;try{let q=new URL(C,r.location.href);return q.origin===r.location.origin?q.pathname+q.search+q.hash:null}catch{return null}},Y=async C=>{if(!L())return;let{rule:q}=C,Q=C.generation,ee=await ne(C,q.action,Q,C.actionTemplate),me=C.returnAfter||q.return_on_false,Se=me&&(q.return_mode==="action"||!!q.return_action),Ne=Se?await ne(C,q.return_action,Q,C.returnTemplate):null;if(!L()||Q!==C.generation||!ee||Se&&!Ne)return;let Ee=ee.action==="navigate"?re(ee.navigation_path):null;if(ee.action==="navigate"&&!Ee){M(C,"destination interne invalide.");return}let Ce=me?u?.entry===C?u.origin:b():void 0,$e=C.returnAfter,_e=()=>Q===C.generation;if(!me){B(ee,void 0,_e),z=o.now(),G();return}let Be=!1;B(ee,()=>{if(Be||!L()||Q!==C.generation)return;if(Be=!0,!Ee&&!Se){M(C,"le retour précédent nécessite une action de navigation.");return}let U=Se?Ne:{action:"navigate",navigation_path:Ce,navigation_replace:!0};se(),u={entry:C,origin:Ce,expected:Ee,action:U,deadline:$e?o.now()+$e:0},$e&&(u.timer=s(ce,$e)),z=o.now(),G()},_e)},O=(C,q)=>{if(!L())return;T(C),C.data=q;let Q=C.generation,ee=C.delay;ee?C.delayTimer=s(()=>{C.generation===Q&&Y(C)},ee):Y(C)},R=(C,q)=>{if(q?.error){T(C),C.seeded=!1,C.initial=!1,M(C,"template invalide ; aucune action exécutée.");return}let Q=C.onChange?y(q?.result):h(q?.result),ee=Q!==null&&Q!==!1,me=C.value,Se=C.seeded,Ne=C.initial!==!1;C.initial=!1,(ee||!C.onChange)&&(C.value=Q),C.seeded=!0,L()&&(ee&&(Se?Q!==me:Ne&&C.rule.fire_on_load===!0)&&O(C,{}),ee||(T(C),C.rule.return_on_false&&u?.entry===C&&ce()))},K=()=>{L()&&u?.expected&&b()!==u.expected&&(se(),z=o.now(),G())},oe=C=>{if(!(C.isTrusted===!1||!L())&&(z=o.now(),v)){v=!1;for(let q of g)q.idleFired=!1;G()}},ge=()=>{E=!0;for(let C of d)C.seeded=!1,C.initial=!1,T(C)},ue=()=>{E=!1;for(let C of d)C.seeded=!1;u?.deadline&&(l(u.timer),u.timer=s(ce,Math.max(0,u.deadline-o.now()))),z=o.now(),G()},pe=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],X={add(C){l(k),c.add(C),he&&C.host.addEventListener("hass-action",H),u?.deadline&&u.deadline<=o.now()&&(l(u.timer),u.timer=s(ce,0)),u||G()},remove(C,q){c.delete(C),he&&C.host.removeEventListener("hass-action",H),N===C&&(N=void 0),c.size||(l(k),q?X.dispose():k=s(()=>X.dispose(),2e4))},dispose(){if(!S){S=!0,l(k),se();for(let C of d)T(C),l(C.idleTimer);for(let C of f.values())C.active=!1,F(C.unsubscribe);for(let C of[...p])C.cancel();if(g.length)for(let C of pe)r.removeEventListener(C,oe,_);he&&(r.removeEventListener("location-changed",K),r.removeEventListener("popstate",K),r.removeEventListener("hashchange",K)),e.removeEventListener?.("disconnected",ge),e.removeEventListener?.("ready",ue);for(let C of c)C.host.removeEventListener("hass-action",H);c.clear(),N=void 0,a()}}};for(let C of n){let q=C.trigger==="idle"?x(C.seconds):0,Q={rule:C,number:d.length+1,generation:0,seeded:!1,onChange:C.on_change===!0,delay:x(C.delay),returnAfter:x(C.return_after),idleAfter:q,actionTemplate:W(C.action),returnTemplate:W(C.return_action)};d.push(Q),C.trigger==="idle"&&g.push(Q)}let he=d.some(C=>C.returnAfter||C.rule.return_on_false),Fe=!1;if(X.start=C=>{if(!(S||Fe)){if(C.hass.user?.id!==t){X.dispose();return}Fe=!0;for(let q of d)if(q.rule.trigger!=="idle"){if(q.rule.trigger==="template"){if(typeof q.rule.template!="string"||!q.rule.template.trim())continue;q.subscription="template:"+q.rule.template,I(q.subscription,{type:"render_template",template:q.rule.template,variables:{user_id:t},report_errors:!0},Q=>R(q,Q));continue}C.hass.user?.is_admin&&(q.subscription="event:"+q.rule.event_type,I(q.subscription,{type:"subscribe_events",event_type:q.rule.event_type},Q=>{L()&&A()?.hass.user?.is_admin&&w(Q?.data,q.rule.event_data)&&O(q,Q.data||{})}))}}},g.length)for(let C of pe)r.addEventListener(C,oe,_);return he&&(r.addEventListener("location-changed",K),r.addEventListener("popstate",K),r.addEventListener("hashchange",K)),e.addEventListener?.("disconnected",ge),e.addEventListener?.("ready",ue),X}var Ia=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=t.startsWith("fr"),o=r?"Code requis":"PIN required",s=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",d=document.createElement("dialog");d.className="signature-pin-dialog",d.setAttribute("aria-label",o),d.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(A=>'<button type="button" data-digit="'+A+'">'+A+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let g=d.querySelector("form"),f=d.querySelector("input"),p=d.querySelector(".signature-pin-error"),x=d.querySelector("[data-reveal]"),b=d.querySelector("[data-clear]"),h=[...d.querySelectorAll("[data-digit]")],y=d.querySelector('button[type="submit"]');d.querySelector("h2").textContent=o,f.setAttribute("aria-label",s),f.placeholder=s,d.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),b.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),x.setAttribute("aria-label",c),y.setAttribute("aria-label",l),f.inputMode="none",f.readOnly=!0;let w=!1,_=!1,S=!1,k=()=>/^[0-9]+$/.test(f.value),z=()=>{f.disabled=x.disabled=w||_,h.forEach(A=>{A.disabled=w||_}),b.disabled=w||_||!f.value,y.disabled=w||_||!k()},E=()=>{f.type="password",x.setAttribute("aria-pressed","false"),x.setAttribute("aria-label",c)},u=()=>{S||(S=!0,f.value="",E(),d.open&&d.close(),d.remove(),a())},N=A=>{!w&&!_&&!S&&(f.value+=A,z(),f.focus())};h.forEach(A=>A.addEventListener("click",()=>N(A.dataset.digit))),b.addEventListener("click",()=>{f.value="",z(),f.focus()}),f.addEventListener("input",z),x.addEventListener("click",()=>{let A=f.type==="password";f.type=A?"text":"password",x.setAttribute("aria-pressed",String(A)),x.setAttribute("aria-label",A?r?"Masquer le code":"Hide PIN":c),f.focus()}),d.addEventListener("keydown",A=>{if(A.key==="Escape"){A.preventDefault(),A.stopPropagation(),u();return}w||_||A.ctrlKey||A.metaKey||A.altKey||(/^[0-9]$/.test(A.key)?(A.preventDefault(),N(A.key)):["Backspace","Delete"].includes(A.key)?(A.preventDefault(),f.value=A.key==="Delete"?"":f.value.slice(0,-1),z()):A.key==="Enter"&&A.target===f&&(A.preventDefault(),y.disabled||g.requestSubmit()))}),d.querySelector("[data-close]").addEventListener("click",u);let v=A=>{let{left:L,right:M,top:F,bottom:T}=d.getBoundingClientRect();return A.target===d&&(A.clientX<L||A.clientX>M||A.clientY<F||A.clientY>T)},j=!1;d.addEventListener("pointerdown",A=>{j=v(A)}),d.addEventListener("pointercancel",()=>{j=!1}),d.addEventListener("click",A=>{let L=j&&v(A);j=!1,L&&(A.preventDefault(),A.stopPropagation(),u())}),d.addEventListener("cancel",A=>{A.preventDefault(),u()}),d.addEventListener("close",u),g.addEventListener("submit",async A=>{if(A.preventDefault(),S||w||_||!k()||!g.reportValidity())return;if(!n()){f.value="",p.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",p.hidden=!1,_=!0,z();return}w=!0,p.hidden=!0;let L=f.value;f.value="",E(),z();try{let M=await i(L);if(S)return;M?(p.textContent=M,p.hidden=!1):u()}catch{if(S)return;p.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",p.hidden=!1}finally{w=!1,S||(z(),f.focus())}}),z(),e.append(d);try{d.showModal(),f.focus()}catch{u()}return{dialog:d,dismiss:u}},di=`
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
`;var vt=new WeakMap,Fa=["hass-action","hass-more-info"];function Oa(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function ui(e,t){let n=0,i=!0;for(let a=t;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var Es=[...new Set([...di.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function Ms(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let r of Es)t.style.setProperty(r,n.getPropertyValue(r));let i=t.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=di,i.append(a),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function qa(e,t,n,i){let{host:a,options:r,user:o}=e,{index:s,available:l}=ui(a,t);if(!l)return;if(!Oa(r,o,s))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:c,wrapper:d}=Ms(a),g=e.hass.language||e.hass.locale?.language||"en",f=g.startsWith("fr"),p=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?li(String(r.code)):null),x={};return e.pending=x,new Promise((b,h)=>{let y=()=>{let S=ui(a,t);return vt.get(a)===e&&e.pending===x&&S.available&&S.index===s&&(!i||i())&&(!a.hass||a.hass.user?.id===o&&a.hass.connection===e.connection)};x.current=y;let _=Ia({root:c,lang:g,available:y,onDismiss:()=>{e.pending===x&&(e.pending=void 0),d.remove(),b()},onSubmit:S=>{if(typeof p!="string"||!/^[a-f0-9]{64}$/i.test(p))return f?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(li(S)!==p.toLowerCase())return f?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!y())return f?"Commande expirée.":"Action expired.";try{b(n())}catch(k){h(k)}}});x.dismiss=_.dismiss})}function $a(e,t,n){let i=vt.get(e);return i?qa(i,t??e,n):n()}function pi(e){let t=vt.get(e);if(t){vt.delete(e),t.pending?.dismiss();for(let n of Fa)e.removeEventListener(n,t.intercept,!0)}}function Wa(e,t,n){let i=t.pin,a=vt.get(e);if(a&&a.config===t&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(pi(e),!i||i.enabled===!1)return;let r=new WeakSet,o={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(r.delete(s))return;let l=s.composedPath()[0],{index:c}=ui(e,l);if(!Oa(i,o.user,c))return;s.preventDefault(),s.stopImmediatePropagation();let d=structuredClone(s.detail);if(d&&typeof d=="object")for(let g of Object.getOwnPropertySymbols(s.detail))d[g]=s.detail[g];qa(o,l,()=>{let g=new CustomEvent(s.type,{detail:d,bubbles:!0,composed:!0,cancelable:!0});r.add(g),l.dispatchEvent(g)},d?.[ci])},vt.set(e,o);for(let s of Fa)e.addEventListener(s,o.intercept,!0)}var Ba=`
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
.view-switch { display:grid; grid-template-columns:repeat(2,1fr); gap:3px; padding:3px; margin-bottom:9px; background:var(--control); border-radius:var(--radius) }
.view-switch button { min-height:34px; border-radius:calc(var(--radius) - 3px); color:var(--quiet) }
.view-switch [aria-pressed=true] { background:var(--surface); color:var(--ink); font-weight:var(--emphasis); box-shadow:var(--signature-control-box-shadow,0 1px 4px rgb(0 0 0 / .06)) }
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
.week-grid {
  display:grid; grid-template-columns:29px repeat(7,minmax(0,1fr)); gap:6px 4px;
  grid-template-rows:32px clamp(240px,42dvh,396px); direction:ltr;
  font-size:var(--signature-legend-font-size,11px); color:var(--quiet)
}
.week-grid::before { content:""; grid-area:1/1 }
.week-scale { grid-row:2; grid-column:1; position:relative }
.week-scale span { position:absolute; right:3px; transform:translateY(-50%); white-space:nowrap }
.week-day { grid-row:1; font-size:var(--small); border-radius:10px }
.week-day[data-today] { background:var(--control); color:var(--ink); font-weight:var(--emphasis) }
.week-column { grid-row:2; position:relative; isolation:isolate }
.week-column::after { content:""; position:absolute; inset:0; pointer-events:none; background:linear-gradient(to bottom,var(--line) 1px,transparent 1px) 0 0/100% 12.5%; opacity:.55 }
.week-slot {
  position:absolute; inset-inline:0; width:100%; overflow:hidden; container-type:size;
  display:grid; grid-template-columns:minmax(0,1fr); place-items:center; border-radius:6px; border-block:1px solid var(--surface);
  color:var(--ink); background:color-mix(in srgb,var(--tone) 32%,var(--surface));
  font-weight:var(--emphasis); white-space:nowrap;
}
.week-slot[data-tone=gap] { background:var(--control) }
.week-slot[aria-pressed=true] { box-shadow:inset 0 0 0 2px var(--tone); background:color-mix(in srgb,var(--tone) 50%,var(--surface)) }
.week-slot[data-tone=gap][aria-pressed=true] { --tone:var(--quiet); background:var(--control) }
.week-slot span { max-width:100%; overflow:hidden; text-overflow:ellipsis }
.week-slot span:only-child { font-size:clamp(10px,27cqi,var(--signature-legend-font-size,11px)) }
.week-short { display:none }
@container (width < 59px) {
  .week-value:has(+ .week-short) { display:none }
  .week-short { display:block }
}
@container (width < 34px) { .week-slot span { font-size:10px } }
@container (height < 17px) or (width < 28px) { .week-slot span { display:none } }
.week-now { position:absolute; width:100%; height:2px; margin-top:-1px; border-radius:2px; background:var(--ink); box-shadow:0 0 0 1px var(--surface); pointer-events:none }
.week-now[data-midpoint] { width:5px }
.week-now::before { content:""; position:absolute; left:-2px; top:-2px; width:6px; height:6px; border-radius:50%; background:var(--ink) }
.week-legend,.week-legend > span { display:flex; align-items:center; gap:5px }
.week-legend { flex-wrap:wrap; justify-content:center; gap:5px 13px; margin:16px 0 11px; font-size:var(--small); color:var(--quiet) }
.calendar:not([hidden]) ~ .detail { padding-top:9px }
.calendar:not([hidden]) ~ .detail .slot { background:var(--control); min-height:52px; border-radius:var(--radius) }
.hours strong { display:block; color:var(--ink); margin-bottom:2px }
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
  .view-switch button { min-height:38px }
  .slot,.check,.icon-button { min-height:var(--signature-control-touch-height,44px) }
}
@media (max-height:650px) {
  .summary { margin:7px 0; padding:6px 0 }
  .view-switch { margin-bottom:4px }
  .week-grid { grid-template-rows:32px clamp(200px,calc(100dvh - 350px),265px) }
  .week-legend { margin:10px 0 6px }
  .calendar:not([hidden]) ~ .detail { margin-top:5px; padding-top:5px }
}
@container (max-width:359px) {
  ha-card { padding:10px 8px }
  .header { gap:3px }
  .setpoint strong { font-size:var(--name-size) }
  .title .caption { display:none }
  .slot { gap:6px; padding-inline:6px }
  .week { --day:36px }
  .week-grid { column-gap:3px; grid-template-columns:25px repeat(7,minmax(0,1fr)) }
}
@container (max-width:270px) {
  .week-grid { column-gap:2px; grid-template-columns:23px repeat(7,minmax(0,1fr)) }
  .week-day { font-size:10px; white-space:nowrap; overflow:hidden }
  .header { flex-wrap:wrap }
  .title { flex-basis:50% }
  .slot { grid-template-columns:9px 1fr auto }
  .profile { grid-column:2; justify-self:start; text-align:start }
  .slot ha-icon { grid-column:3; grid-row:1/3 }
  .summary,.targets,.times { grid-template-columns:1fr; gap:8px }
  .next { border:0 }
  .edit-footer { flex-wrap:wrap }
}
`;function mi(e,t,n){let i=m("label","field",e);return P(m("span",null,i),n),m(t,null,i)}function un(e,t,n,i){let a=m("button",t,e);return P(a,n),a.onclick=i,a}function Da(e,t,n){let i=mi(e,"input",t);return i.type="time",i.step=n%60?1:60,i.value=Le(n%Ye),i.required=!0,i}function Ra(e,t,n=!1){let i=m("label","check",e),a=m("input",null,i);return a.type="checkbox",a.checked=n,P(m("span",null,i),t),a}function Ls(e,{row:t,blocks:n,t:i,describe:a,bounds:r}){let o=m("div","times",e),s=Da(o,i("Début","Start"),t.start),l=Da(o,i("Fin","End"),t.end),c=t.block?.data?.target,d=mi(e,"select",i("Profil","Profile")),g=typeof c=="string"&&Object.hasOwn(Ge,c);t.block&&c!==void 0&&!g&&typeof c!="number"&&d.add(new Option(String(c),"original"));for(let _ of Object.keys(Ge))d.add(new Option(a({data:{target:_}}),_));d.add(new Option(i("Température fixe","Fixed temperature"),"number")),d.add(new Option(i("Sans profil","No profile"),"none")),d.value=t.block?g?c:typeof c=="number"?"number":c===void 0?"none":"original":"home";let f=mi(e,"input",i("Température","Temperature")+" ("+r.unit+")");f.type="number",f.step="any",f.min=r.min,f.max=r.max,typeof c=="number"&&(f.value=c);let p=n[t.index-1],x=n[t.index+1],b=p&&ze(p.to)===t.start||x&&ze(x.from)===t.end?Ra(e,i("Ajuster les créneaux voisins","Adjust adjacent slots"),!0):null,h="edit",y=m("div","slot-actions",e);t.block&&(t.end-t.start>=120&&un(y,"split",i("Diviser","Split"),()=>{h="split";let _=Math.floor((t.start+t.end)/120)*60;s.value=Le(_),e.oninput()}),un(y,"delete",i("Supprimer","Delete"),()=>{h="delete",e.oninput()}));let w=m("div","pending-action",e);return()=>{let _=h==="edit";if(s.parentElement.hidden=h==="delete",s.previousElementSibling.textContent=h==="split"?i("Heure de séparation","Split time"):i("Début","Start"),l.parentElement.hidden=!_,y.hidden=!_,d.parentElement.hidden=!_,f.parentElement.hidden=!_||d.value!=="number",b&&(b.parentElement.hidden=!_),P(w,h==="delete"?i("Supprimer ce créneau ?","Delete this slot?"):h==="split"?i("Les deux créneaux garderont le même profil.","Both slots will keep the same profile."):l.value==="00:00"||l.value==="00:00:00"?i("Fin à minuit (24 h).","Ends at midnight (24:00)."):""),h==="delete")return n.filter((u,N)=>N!==t.index);let S=ze(s.value),k=ze(l.value==="00:00"||l.value==="00:00:00"?"24:00":l.value);if(h==="split"){if(!(t.start<S&&S<t.end))throw Error();let u=n.slice();return u.splice(t.index,1,{...t.block,to:Le(S)},{...t.block,from:Le(S)}),u}let z=d.value;if((z==="original"||z==="none")&&(z=void 0),z==="number"){if(!Number.isFinite(f.valueAsNumber)||!f.validity.valid)throw Error();z=f.valueAsNumber}let E=Aa(n,t.index,S,k,z,!!b?.checked);if(d.value==="none"&&c!==void 0){let u=E.find(N=>ze(N.from)===S);u.data={...u.data},delete u.data.target,Object.keys(u.data).length||delete u.data}return E}}function Va(e,{week:t,day:n,row:i,dayNames:a,t:r,describe:o,bounds:s,zone:l,preview:c,cancel:d,submit:g}){let f=m("div","editing",e),p=m("fieldset",null,f),x=t[qe[n]],b=i?i.block?Le(i.start)+" – "+Le(i.end):r("Nouveau créneau","New slot"):r("Copier la journée","Copy day");P(m("legend",null,p),a[n]+" · "+b);let h;if(i){let k=Ls(p,{row:i,blocks:x,t:r,describe:o,bounds:s});h=()=>({[qe[n]]:k()})}else{P(m("div","pending-action",p),r("Remplacer les jours sélectionnés","Replace the selected days"));let k=m("div","targets",p),z=qe.map((E,u)=>u!==n&&Ra(k,a[u]));h=()=>Object.fromEntries(qe.filter((E,u)=>z[u]?.checked).map(E=>[E,x]))}let y=m("div","validation",p);y.setAttribute("role","status");let w=m("div","edit-footer",p);un(w,"cancel",r("Annuler","Cancel"),d);let _=un(w,"save",r("Enregistrer","Save"),()=>{let k=S();!k||_.disabled||g(k,_,p,y)});function S(){try{let k=h(),z={...t,...k},E=ln(l),u=A=>dt(A[qe[E.day]]).find(L=>L.start<=E.time&&L.end>E.time).block,N=u(t),v=u(z),j=!!N!=!!v||N?.data?.target!==v?.data?.target;return P(y,j?r("Le créneau actif change. Le chauffage peut repasser en Auto.","The current slot changes. Heating may switch back to Auto."):""),c(z),_.disabled=!Object.keys(k).length||JSON.stringify(z)===JSON.stringify(t),z}catch{c(t),_.disabled=!0,P(y,r("Vérifie les horaires, les chevauchements et la température.","Check the times, overlapping slots and temperature."))}}return p.oninput=p.onchange=S,S(),f}var pn=e=>e/Ye*100+"%";function Ha(e,{dayNames:t,lang:n,t:i,describe:a,temperature:r,format:o,tone:s,openDay:l,select:c}){let d=m("div","week-grid",e),g=m("div","week-scale",d);for(let _=0;_<=24;_+=3){let S=m("span",null,g);S.style.top=pn(_*3600),P(S,_+" h")}let f=t.map((_,S)=>{let k=m("button","week-day",d);k.setAttribute("aria-label",_+" · "+i("Voir la journée","View day")),P(k,_.slice(0,3)),k.onclick=()=>l(S);let z=m("div","week-column",d);return{button:k,column:z}}),p=m("span","week-now"),x=m("div","week-legend",e),b={gap:i("Hors plage","Outside schedule"),fixed:i("Fixe","Fixed"),custom:i("Autre","Other"),...Object.fromEntries(Object.entries(Ge).map(([_,S])=>[_,S[n]]))},h={home:i("Conf.","Comf."),away:i("Abs.","Away"),humidite:"Hum."},y,w;return(_,S,k,z)=>{if(_!==y){y=_;let N=new Set;_.forEach((v,j)=>{let{column:A}=f[j];A.replaceChildren();for(let{start:L,end:M,block:F}of v){let T=s(F);N.add(T);let I=m("button","week-slot",A);if(I.dataset.tone=T,I.style.top=pn(L),I.style.height=pn(M-L),I.title=t[j]+" · "+Le(L)+" – "+Le(M)+" · "+a(F),I.setAttribute("aria-label",I.title),I.setAttribute("aria-pressed","false"),I.onclick=()=>c(j,L),!F)continue;let H=r(F),B=Number.isFinite(H)?o(H)+"°":a(F);P(m("span","week-value",I),B),!Number.isFinite(H)&&h[T]&&B!==h[T]&&P(m("span","week-short",I),h[T])}}),x.replaceChildren();for(let v of N){let j=m("span",null,x);m("span","dot",j).dataset.tone=v,j.append(b[v])}}f.forEach(({button:N},v)=>N.toggleAttribute("data-today",v===S.day)),p.parentNode!==f[S.day].column&&f[S.day].column.append(p),p.style.top=pn(S.time);let E=_[S.day].find(N=>N.start<=S.time&&S.time<N.end);p.toggleAttribute("data-midpoint",!!E.block&&Math.abs(S.time-(E.start+E.end)/2)<3600);let u=_[k].findIndex(N=>N.start<=z&&z<N.end);return w?.setAttribute("aria-pressed","false"),w=f[k].column.children[u],w.setAttribute("aria-pressed","true"),_[k][u]}}var mn=new WeakMap,Ns=[["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"],["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]],Ka=e=>e/Ye*100+"%",gi=e=>{let t=e?.data?.target;return e?typeof t=="number"?"fixed":Object.hasOwn(Ge,t)?t:"custom":"gap"},Ft=e=>!!e&&!["unknown","unavailable"].includes(e.state),Ua=e=>(e.locale?.language||e.language||"en").startsWith("fr")?0:1;function fi(e,t,n,i,a){let r=m("button","icon-button "+t,e);return r.append(Z("mdi:"+n)),r.setAttribute("aria-label",i),r.title=i,r.onclick=a,r}function Ps(e,t,n,i){let a=e.host,r=t.entity,o=Ua(i),s=(U,ie)=>o?ie:U,l=Ns[o],c=i.config?.time_zone,d=i.config?.unit_system?.temperature||"°C",g=je(i,2).format,f=U=>g(U)+" "+d,p=U=>{let ie=U.data?.target;if(typeof ie=="number")return ie;if(Object.hasOwn(Ge,ie))return t[ie==="humidite"?"temperature_humide":"temperature_"+ie]},x=U=>{if(!U)return s("Hors plage","Outside schedule");let ie=U.data?.target;if(typeof ie=="number")return f(ie);if(!Object.hasOwn(Ge,ie))return String(ie??s("Actif","Active"));let de=p(U);return Ge[ie][o]+(Number.isFinite(de)?" · "+f(de):"")},b,h,y,w,_,S,k,z,E,u,N,v,j=t.schedule_view==="week",A,L=m("style");P(L,Ba);let M=m("ha-card","schedule");e.replaceChildren(L,M);let F=m("div","header",M),T=Z("mdi:calendar-clock");m("span","icon",F).append(T);let I=m("div","title",F),H=m("div","name",I),B=m("div","caption",I),W=m("div","setpoint",F),ne=fi(F,"refresh","refresh",s("Actualiser","Refresh"),Ce);a.closeSchedule&&fi(F,"close","close",s("Fermer","Close"),a.closeSchedule);let se=m("div","summary",M),G=m("div","current",se),ce=m("div","next",se),re=m("div","notice",M);re.setAttribute("role","status");let Y=m("div","view-switch",M);Y.setAttribute("role","group"),Y.setAttribute("aria-label",s("Vue du planning","Schedule view"));let O=m("button","view-day",Y),R=m("button","view-week",Y);P(O,s("Jour","Day")),P(R,s("Semaine","Week")),O.onclick=()=>{j=!1,Ee()},R.onclick=()=>{j=!0,Ee()};let K=m("div","calendar",M),oe=m("div","week",M),ge=m("div","axis",oe);for(let U of[0,6,12,18,24])P(m("span",null,ge),U+" h");let ue=qe.map((U,ie)=>{let de=m("button","day",oe);de.setAttribute("aria-label",l[ie]),de.onclick=()=>X(ie),P(m("span","weekday",de),l[ie].slice(0,3));let Pe=m("span","track",de);return{button:de,track:Pe}}),pe=m("div","detail",M);function X(U){j=!1,y=U,w=void 0,Ee()}function he(U,ie){y=U,w=ie,Ee()}function Fe(U){b=U,h=U&&qe.map(ie=>dt(U.week[ie]))}function C(U){U.forEach((ie,de)=>{let{button:Pe,track:ve}=ue[de];Pe.setAttribute("aria-pressed",String(de===y)),Pe.disabled=!!_,Pe.toggleAttribute("data-today",de===N.day),ve.replaceChildren();for(let{start:Ae,end:Ue,block:Lt}of ie){let pt=m("span","segment",ve);pt.style.width=Ka(Ue-Ae),pt.dataset.tone=gi(Lt),pt.title=Le(Ae)+" – "+Le(Ue)+" · "+x(Lt)}de===N.day&&(m("span","marker",ve).style.left=Ka(N.time))})}function q(U){let{active:ie,next:de,day:Pe,offset:ve}=za(U,N);if(G.replaceChildren(),ce.replaceChildren(),P(m("span","caption",G),s("Prévu maintenant","Scheduled now")),P(m("strong",null,G),x(ie.block)),de){let Ae=Le(de.start),Ue=ve?(ve===1?s("Demain","Tomorrow"):l[Pe])+" · "+Ae:s("À ","At ")+Ae;P(m("span","caption",ce),Ue),P(m("strong",null,ce),x(de.block))}else P(m("span","caption",ce),s("Prochain changement","Next change")),P(m("strong",null,ce),s("Aucun","None"))}function Q(){return b?.source&&cn(i,r)&&!a.preview&&!a.editMode}function ee(U){pe.replaceChildren();let ie=m("div","bar",pe);P(m("strong",null,ie),l[y]),Q()?U.some(de=>de.block)&&fi(ie,"copy","content-copy",s("Copier la journée","Copy day"),()=>$e()):P(m("span","caption",ie),s("Lecture seule","Read only")),U.forEach(me)}function me(U){let{start:ie,end:de,block:Pe}=U,ve=m(Q()?"button":"div","slot",pe);ve.dataset.tone=gi(Pe),N.day===y&&ie<=N.time&&de>N.time&&ve.setAttribute("aria-current","time"),m("span","dot",ve);let Ae=m("span","hours",ve);j&&P(m("strong",null,Ae),l[y]),Ae.append(Le(ie)+" – "+Le(de)),P(m("span","profile",ve),x(Pe)),Q()&&(ve.append(Z(Pe?"mdi:pencil-outline":"mdi:plus")),ve.onclick=()=>$e(U))}function Se(){A??=Ha(K,{dayNames:l,lang:o,t:s,describe:x,temperature:p,format:g,tone:gi,openDay:X,select:he});let U=A(h,N,y,w??N.time);pe.replaceChildren(),me(U)}function Ne(U){Y.hidden=!U||!!_,O.setAttribute("aria-pressed",String(!j)),R.setAttribute("aria-pressed",String(j)),K.hidden=!U||!j||!!_,oe.hidden=!U||j&&!_,oe.toggleAttribute("data-editing",_==="slot"),pe.hidden=se.hidden=!U,ne.disabled=z||!!_}function Ee(){let U=!_&&w==null&&y===N?.day;N=ln(c);let ie=i.states?.[r],de=i.states?.[t.climate_entity];if(T.icon=t.icon||"mdi:calendar-clock",typeof i.themes?.darkMode=="boolean"&&(M.style.colorScheme=i.themes.darkMode?"dark":"light"),P(H,t.name||ie?.attributes?.friendly_name||r||s("Planning","Schedule")),P(B,s("Planning hebdomadaire","Weekly schedule")),W.hidden=!t.climate_entity,!W.hidden){let Ae=de?.attributes?.temperature,Ue=Ft(de)?de.state==="off"?s("Arrêt","Off"):Number.isFinite(Ae)?f(Ae):"—":"—";W.replaceChildren(),P(m("span","caption",W),s("Consigne","Setpoint")),P(m("strong",null,W),Ue)}let Pe=Ft(ie)&&!!b;if(Ne(Pe),P(re,r?Ft(ie)?u?s("Lecture impossible. Réessaie avec Actualiser.","Cannot read the schedule. Try refreshing."):b?"":s("Chargement…","Loading…"):s("Planning indisponible","Schedule unavailable"):s("Choisis une entité de planning.","Select a schedule entity.")),!Pe)return;(y==null||U)&&(y=N.day);let ve=[b,t,j,y,w,N.day,Math.floor(N.time/60),!!Q(),ie];if(!(v&&ve.every((Ae,Ue)=>Ae===v[Ue]))&&(v=ve,q(h),!_)){if(j)return Se();C(h),ee(h[y])}}async function Ce(){if(!(k||_||z||!Ft(i.states?.[r]))){z=!0,u=!1,Ee();try{Fe(await Ca(i,r))}catch{Fe(void 0),u=!0}finally{z=!1,k||Ee()}}}function $e(U){if(!Q()||S||z)return;_=U?"slot":"copy",v=void 0,Ne(!0),pe.replaceChildren();let ie=i.states?.[t.climate_entity]?.attributes,de={unit:d,min:ie?.min_temp??(d==="°F"?45:10),max:ie?.max_temp??(d==="°F"?95:35)};Va(pe,{week:b.week,day:y,row:U,dayNames:l,t:s,describe:x,bounds:de,zone:c,preview:ve=>C(qe.map(Ae=>dt(ve[Ae]))),cancel:()=>{_=!1,v=void 0,Ee()},submit:(ve,Ae,Ue,Lt)=>$a(a,Ae,async()=>{if(S||k||!Q()||!Ae.isConnected)return;S=Ue.disabled=!0;let pt=()=>!k&&Q()&&Ft(i.states?.[r])&&Ae.isConnected;try{let Ki=await Ea(i,r,b.source,ve,pt);if(!pt())return;if(Ki.conflict){P(Lt,s("Planning modifié ailleurs. Annule puis actualise avant de réessayer.","Schedule changed elsewhere. Cancel and refresh before retrying."));return}if(j&&U){let Ui=b.week[qe[y]],On=ve[qe[y]],Ji=U.block?On[U.index]:On.find(Ro=>!Ui.includes(Ro));w=Ji&&On.length>=Ui.length?ze(Ji.from):U.start}Fe(Ki),_=!1,Ee()}catch{k||P(Lt,s("Enregistrement impossible. Vérifie le planning et tes droits.","Could not save. Check the schedule and your permissions."))}finally{S=Ue.disabled=!1}})}).scrollIntoView({block:"nearest"})}function _e(){k||(document.hidden||Ee(),E=setTimeout(_e,6e4-Date.now()%6e4+25))}function Be(){document.hidden||(Ee(),Ce())}return document.addEventListener("visibilitychange",Be),_e(),Ce(),{rawConfig:n,lang:o,zone:c,unit:d,user:i.user,update(U,ie){let de=i.states?.[r];i=U,t!==ie&&(K.replaceChildren(),A=void 0),t=ie,_&&!Q()&&(_=!1,v=void 0),Ee(),de!==i.states?.[r]&&Ce()},dispose(){k=!0,clearTimeout(E),document.removeEventListener("visibilitychange",Be)}}}function Ja(e,t,n,i=t){let a=mn.get(e),r=Ua(n);!a||a.rawConfig!==i||a.lang!==r||a.zone!==n.config?.time_zone||a.unit!==(n.config?.unit_system?.temperature||"°C")||a.user?.id!==n.user?.id||a.user?.is_admin!==n.user?.is_admin?(a?.dispose(),mn.set(e,Ps(e,t,i,n))):a.update(n,t)}function Ga(e){mn.get(e)?.dispose(),mn.delete(e)}var Xa=xt+`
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
`;var gn=new WeakMap,js=1,Ts=2,Is=4,Fs=8,Os=new Set(["unavailable","unknown"]),hi={open_cover:{direction:"opening",state:"open",end:100,feature:js},close_cover:{direction:"closing",state:"closed",end:0,feature:Ts}};function qs(e){let t=e?.state??"unavailable",n=!!e&&!Os.has(t),i=e?.attributes,a=V(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,o=n?i?.supported_features??0:0;return{state:t,available:n,position:r,features:o,assumed:i?.assumed_state===!0,moving:t==="opening"||t==="closing",positionControl:r!=null&&!!(o&Is)}}function bi(e,t){return!(e.features&t.feature)&&!e.positionControl?!1:e.assumed?!0:e.moving?e.state!==t.direction:e.position==null?e.state!==t.state:e.position!==t.end}var $s={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function Ws(e){let t=m("div","illustrated-cover",e),n=m("div","window-frame",t),i=m("div","window-glass",n);i.setAttribute("aria-hidden","true"),m("span","window-bar",i),m("span","window-slats",i);let a=m("div","scale window-scale",n),r=m("input","window-ruler",a);return r.type="range",{frame:n,scale:a,input:r,setBounds(o,s,l){r.min=String(o),r.max=String(s),r.step=String(l)},paint(o,s,l){l||(r.value=String(o)),r.setAttribute("aria-valuetext",s)}}}function Bs(e,t,n){let i=e.host,a=t.entity,r=be(n),o=m("style");o.textContent=Xa;let s=m("ha-card","cover");e.replaceChildren(o,s);let l=m("div","heading-row",s),c=m("button","heading",l),d=m("span","icon-box",c),g=Z("mdi:window-shutter");m("span","icon",d).append(g);let f=an(l,d,i,t.mode_badge?.tap_action),p=m("span","words",c),x=m("span","name",p),b=m("span","subtitle",p),h=t.variant==="illustrated"?Ws(s):null;s.toggleAttribute("data-illustrated",!!h);let y=m("div","controls",s),w=m("button","step",y);w.append(Z("mdi:chevron-down"));let _=m("button","position",y),S=m("span","setpoint",_),k=m("span","reading",S),z=m("span","unit",S),E=Z("mdi:stop");E.classList.add("stop"),_.append(E);let u=m("button","step",y);u.append(Z("mdi:chevron-up"));let N=h??it(s),{scale:v,input:j}=N;N.setBounds(0,100,1);let A,L,M,F,T,I,H;function B(){let re=H??T?.position??L.position,Y=re!=null?`${re} %`:$s[L.state]?.[M?0:1]??"—";if(P(k,re??Y),P(z,re==null?"":"%"),S.toggleAttribute("data-text",re==null),s.toggleAttribute("data-open",re>0||L.moving||L.state==="open"),s.toggleAttribute("data-moving",L.moving),s.toggleAttribute("data-ruler",L.positionControl),h){let R=re??(L.state==="open"?100:L.state==="closed"?0:null);h.frame.toggleAttribute("data-position-known",R!=null),h.frame.style.setProperty("--opening",`${R??100}%`)}u.disabled=!!T||!bi(L,hi.open_cover),w.disabled=!!T||!bi(L,hi.close_cover);let O=L.moving&&!!(L.features&Fs);E.hidden=!O,_.disabled=!O||T?.service==="stop_cover",_.setAttribute("aria-label",O?`${M?"Arrêter":"Stop"} · ${Y}`:Y),v.hidden=!L.positionControl,j.disabled=v.hidden||!!T,v.hidden||N.paint(re,Y,H!=null)}function W(){clearTimeout(I),T=void 0}function ne(re,Y,O){H=void 0,ye(A,i,a,{action:"perform-action",perform_action:`cover.${re}`,target:{entity_id:a},...O==null?{}:{data:{position:O}}},Y)!==!1&&(W(),T={service:re,position:O,before:L},I=setTimeout(()=>{W(),B()},5e3)),B()}function se(re,Y){let O=hi[re];T||!bi(L,O)||(L.features&O.feature?ne(re,Y):ne("set_cover_position",Y,O.end))}w.addEventListener("click",()=>se("close_cover",w)),u.addEventListener("click",()=>se("open_cover",u)),_.addEventListener("click",()=>{_.disabled||ne("stop_cover",_)}),j.addEventListener("input",()=>{j.disabled||!Number.isInteger(j.valueAsNumber)||(H=j.valueAsNumber,B())}),j.addEventListener("change",()=>{let re=j.valueAsNumber;!j.disabled&&Number.isInteger(re)&&re>=0&&re<=100&&(re!==L.position||L.moving)?ne("set_cover_position",j,re):G()});function G(){H=void 0,B()}j.addEventListener("blur",G),j.addEventListener("pointercancel",G);function ce(re,Y){A=re;let O=A.states?.[a];if(L=qs(O),L.positionControl||(H=void 0),T){let{service:K,before:oe}=T;(!L.available||L.features!==oe.features||L.state!==oe.state||K!=="stop_cover"&&L.position!==oe.position)&&W()}M=(A.locale?.language||A.language||"").startsWith("fr");let R=String(Y.name||O?.attributes?.friendly_name||a||(M?"Volet":"Cover"));P(x,R),P(b,Y.subtitle),b.hidden=!Y.subtitle,c.disabled=!a,c.setAttribute("aria-label",[R,Y.subtitle].filter(Boolean).join(" · ")),ae(c,A,i,a,{...Y,tap_action:Y.tap_action??{action:"more-info"}}),j.setAttribute("aria-label",`Position · ${R}`),w.setAttribute("aria-label",M?"Fermer":"Close"),u.setAttribute("aria-label",M?"Ouvrir":"Open"),typeof A.themes?.darkMode=="boolean"&&(s.style.colorScheme=A.themes.darkMode?"dark":"light"),s.style.setProperty("--accent-override",te(Y.color,"")),g.style.color=te(Y.icon_color,""),g.icon=Y.icon||O?.attributes?.icon||(L.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),f(A,Y,M),F?.remove(),F=xe(A,Y,r),F&&d.append(F),Me(s,A,Y,r),B()}return{rawConfig:n,variant:t.variant,card:s,update:ce,dispose:W}}function Ya(e,t,n,i=t){let a=gn.get(e);(!a||a.rawConfig!==i||a.variant!==t.variant||a.card.parentNode!==e)&&(a?.dispose(),a=Bs(e,t,i),gn.set(e,a)),a.update(n,t)}function Za(e){gn.get(e)?.dispose(),gn.delete(e)}var Qa=xt+`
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
`;var hn=new WeakMap,yi={action:"more-info"},Ds={tap_action:{action:"toggle"},hold_action:yi},er=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],fn=e=>!!e&&!["unknown","unavailable"].includes(e.state),xi=e=>"#"+e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("");function tr(e){let t=m("button","switch",e);return t.setAttribute("role","switch"),(n,i,a,r,o)=>{t.disabled=!fn(r),t.setAttribute("aria-label",o),t.setAttribute("aria-checked",String(r?.state==="on")),ae(t,n,i,a,Ds)}}function Rs(e,t,n){let i=m("section","light",e),a=m("div","device-row",i),r=m("button","heading",a),o=Z("mdi:lightbulb-outline");m("span","icon",r).append(o);let s=m("span","name",r),l=m("div","palette",a),c=tr(a);l.setAttribute("role","group");let d,g,f=xi(er[2][2]);function p(h,y){!fn(g)||!Rt(g)||ye(d,t,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:h}},y)}let x=er.map(([h,y,w])=>{let _=m("button","swatch",l),S=xi(w);return _.style.setProperty("--swatch",S),_.addEventListener("click",()=>p(w,_)),{button:_,hex:S,fr:h,en:y}}),b=m("input","color-picker",m("label","swatch custom-color",l));return b.type="color",b.value=f,b.addEventListener("change",()=>{let h=b.value.slice(1).match(/../g).map(y=>Number.parseInt(y,16));p(h,b),b.value=f}),(h,y)=>{d=h;let w=g;g=d.states?.[n];let _=y?"Lumière":"Light",S=mt(g),k=S&&xi(S);g!==w&&k&&(f=k,b.value=k);let z=g?.state==="on";i.style.setProperty("--tone",z?k||"var(--yellow-color,#d89a43)":"var(--quiet)"),o.icon=z?"mdi:lightbulb-on":"mdi:lightbulb-outline",P(s,_),ae(r,d,t,n,{tap_action:yi}),c(d,t,n,g,_),l.hidden=!Rt(g),l.setAttribute("aria-label",y?"Couleurs de la lumière":"Light colors");for(let{button:E,hex:u,fr:N,en:v}of x)E.disabled=!fn(g),E.setAttribute("aria-label",y?N:v),E.setAttribute("aria-pressed",String(k===u));b.disabled=!fn(g),b.setAttribute("aria-label",y?"Choisir une autre couleur":"Choose another color")}}function Vs(e,t){let n=e.host,i=t.entity,a=be(t),r=m("style");r.textContent=Qa;let o=m("ha-card","humidifier");e.replaceChildren(r,o);let s=m("div","device-row",o),l=m("button","heading",s),c=m("span","icon-box",l),d=Z("mdi:air-humidifier");m("span","icon",c).append(d);let g=m("span","name",l),f=tr(s),p=m("output","setpoint",o),x=m("span","",p);P(m("span","unit",p),"%");let b=it(o),{scale:h,input:y}=b,w=m("div","bounds",o);w.setAttribute("aria-hidden","true");let _=m("span","",w),S=m("span","",w),k=t.light_entity&&Rs(o,n,t.light_entity),z,E,u,N,v,j,A,L=H=>`${j(H)} %`;function M(){let H=u??N??E?.value;p.hidden=H==null,H!=null&&P(x,j(H));let B=!!E&&E.min<E.max;h.hidden=w.hidden=!B,y.disabled=!B||N!=null,B&&(P(_,L(E.min)),P(S,L(E.max)),b.paint(H,L(H),u!=null))}function F(){clearTimeout(v),N=void 0}y.addEventListener("input",()=>{y.disabled||!Number.isFinite(y.valueAsNumber)||(u=y.valueAsNumber,M())}),y.addEventListener("change",()=>{let H=y.valueAsNumber;u=void 0,!y.disabled&&Number.isFinite(H)&&H!==E.value&&H>=E.min&&H<=E.max&&ye(z,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:H}},y)!==!1&&(N=H,v=setTimeout(()=>{F(),M()},5e3)),M()});let T=()=>{u=void 0,M()};y.addEventListener("blur",T),y.addEventListener("pointercancel",T);function I(H){z=H;let B=z.states?.[i],ne=(z.locale?.language||z.language||"en").startsWith("fr");j=je(z,2).format;let se=t.name||B?.attributes?.friendly_name||i||(ne?"Humidificateur":"Humidifier");P(g,se),l.disabled=!i,ae(l,z,n,i,{...t,tap_action:t.tap_action??yi}),f(z,n,i,B,se);let G=ne?"Consigne d’humidité":"Target humidity";p.setAttribute("aria-label",G),y.setAttribute("aria-label",G),d.icon=t.icon||B?.attributes?.icon||(B?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),o.toggleAttribute("data-on",B?.state==="on"),typeof z.themes?.darkMode=="boolean"&&(o.style.colorScheme=z.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",te(t.color,"")),d.style.color=te(t.icon_color,"");let ce=E;E=ai(B),!E||ce?.min!==E.min||ce?.max!==E.max||ce?.step!==E.step?(u=void 0,F(),E&&b.setBounds(E.min,E.max,E.step)):ce.value!==E.value&&F(),k?.(z,ne),A?.remove(),A=xe(z,t,a),A&&c.append(A),Me(o,z,t,a),M()}return{config:t,card:o,update:I,dispose:F}}function nr(e,t,n){let i=hn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Vs(e,t),hn.set(e,i)),i.update(n)}function ir(e){hn.get(e)?.dispose(),hn.delete(e)}var wt=`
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
`;function _t(e,t,n){if(!t.length)return[];let i=m("div","reading-sections",e);return t.map(a=>{let r=m(a.collapsible?"details":"section","reading-section",i),o=a.layout==="tile"&&!a.collapsible&&!!a.name;r.classList.toggle("section-tile",o),r.classList.toggle("section-inline",a.layout==="inline");let s=m(a.collapsible?"summary":"h3","section-title",r),l=m("span","section-caption",s);if(a.icon){let f=m("span","section-icon",l);f.append(Z(a.icon)),r.style.setProperty("--section-tone",te(a.color,"var(--quiet)")),r.classList.add("with-icon"),o&&r.prepend(f)}let c=m("span",null,l);a.collapsible?(s.classList.add("section-summary"),s.append(Z("mdi:chevron-right"))):s.hidden=!a.name;let d=m("div","section-items",r),g=a.items.map(f=>{let p=m(f.tap_action||f.entity&&n?"button":"div","section-reading",d),x=m("span","reading-dot",p);x.setAttribute("aria-hidden","true");let b=m("span","reading-name",p),h=m("span","reading-state",p);return f.tap_action&&!f.entity&&(p.classList.add("reading-action"),p.append(Z("mdi:chevron-right"))),{row:p,dot:x,name:b,value:h}});return{title:c,rows:g,defaultAction:n,tile:o}})}function Hs(e,t){if(t.state!=null)return t.state;if(!t.entity)return"";let n=e.states[t.entity],i=t.attribute?n?.attributes[t.attribute]:n?.state;if(i==null||["unknown","unavailable"].includes(i))return"—";let a=ke(e,t.entity,t.attribute);return!a.numeric||t.unit==null?a.text:[a.value,t.unit].filter(Boolean).join(" ")}function kt(e,t,n,i){e.forEach(({title:a,rows:r,defaultAction:o,tile:s},l)=>{let c=t.sections[l];P(a,c.name),r.forEach(({row:d,dot:g,name:f,value:p},x)=>{let b=c.items[x],h=n.states[b.entity],y=b.name??(b.state==null?h?.attributes.friendly_name??b.entity:""),w=Hs(n,b);P(f,y),f.hidden=s||!y,P(p,w),p.hidden=w==null||w==="",s&&d.localName==="button"&&d.setAttribute("aria-label",[y||c.name,w].filter(Boolean).join(" · ")),g.hidden=!b.color,b.color&&d.style.setProperty("--reading-tone",te(b.color,"var(--quiet)")),b.tap_action?ae(d,n,i,b.entity,b):b.entity&&o&&ae(d,n,i,b.entity,{...b,tap_action:o})})})}var ar=wt+`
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
`;var vi=new WeakMap,rr=new WeakMap,Ks=new Set(["pause","resume","stop"]),or=Object.freeze({}),ur=new Set(["unknown","unavailable","offline"]),sr={running:["Impression","Printing"],pause:["En pause","Paused"],prepare:["Préparation","Preparing"],slicing:["Tranchage","Slicing"],init:["Initialisation","Starting"],idle:["Au repos","Idle"],finish:["Terminée","Complete"],failed:["Échec","Failed"],canceled:["Arrêtée","Stopped"],offline:["Hors ligne","Offline"],unavailable:["Indisponible","Unavailable"],unknown:["Inconnu","Unknown"]},wi={printing:"running",paused:"pause",preparing:"prepare",completed:"finish",finished:"finish",cancelled:"canceled",stopped:"canceled",error:"failed"},Us=[["nozzle_entity","Buse","Nozzle","nozzle_target_entity"],["bed_entity","Plateau","Bed","bed_target_entity"],["chamber_entity","Enceinte","Chamber","chamber_target_entity"]],Js=[["finish","Fin","Finished"],["duration","Durée","Duration"],["weight","Filament prévu","Planned filament"]],_i=new Set(["running","prepare","slicing","init","pause"]),lr=/^(?:unknown|unavailable|empty|none|\?)$/i,Gs={s:1/60,min:1,h:60,d:1440},bn={action:"more-info"},Xs={tap_action:bn},Ys={action:"toggle"},zt=e=>!!e&&!ur.has(e.state),Ot=e=>!!e&&e!=="none"&&e.action!=="none";function Re(e,t=""){return m("button",("entity-info "+t).trim(),e)}function qt(e,t){let n=e?.[t];if(n?.platform!=="bambu_lab"||!n.device_id)return or;let i=rr.get(e);if(!i){i=new Map;for(let[a,r]of Object.entries(e)){let{device_id:o,platform:s,translation_key:l}=r;if(!o||s!=="bambu_lab")continue;let c=a.startsWith("button.")&&Ks.has(l),d=a.startsWith("image.")&&l==="cover_image";!c&&!d||(i.has(o)||i.set(o,{}),i.get(o)[l]??=a)}rr.set(e,i)}return i.get(n.device_id)??or}function ki(e,t){let n=V(e?.state),i=Gs[e?.attributes?.unit_of_measurement??"min"];return n===null||n<0||!Number.isFinite(i)?null:pr(Math.round(n*i),t)}function pr(e,t){let n=Math.floor(e/60),i=new Intl.NumberFormat(t),a=e%60;return[n&&i.format(n)+" h",(a||!n)&&i.format(a)+" min"].filter(Boolean).join(" ")}function mr(e,t,n){let i=e?.state;if(/^(?:[01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(i))return i;let a=Date.parse(i);if(!Number.isFinite(a))return null;let r=t.locale?.time_zone==="local"?void 0:t.config?.time_zone,o=t.locale?.time_format,s=o==="12"?!0:o==="24"?!1:void 0;return new Intl.DateTimeFormat(n,{hour:s===!1?"2-digit":"numeric",minute:"2-digit",timeZone:r,hour12:s}).format(a)}function cr(e){let t=e?.state;return/^\d{4}-\d{2}-\d{2}[T ]/.test(t)?Date.parse(t):NaN}function Zs(e){let t=e?.attributes;if(!zt(e))return{kind:"unavailable"};if(t?.empty===!0||e.state.toLowerCase()==="empty")return{kind:"empty"};let n=t?.color,i=/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(n)&&!(n.length===9&&n.endsWith("00"))?n.slice(0,7):null,a=[t?.name,e.state,t?.type].find(f=>typeof f=="string"&&f.trim()&&!lr.test(f.trim()))?.trim()??"?",r=typeof t?.color_name=="string"?t.color_name.trim():"",o=t?.unknown===!0?"?":r&&!lr.test(r)&&!a.toLowerCase().includes(r.toLowerCase())?a+" · "+r:a,s=V(t?.remain),l=t?.remain_enabled!==!1&&s!==null&&s>=0&&s<=100?s:null,c=V(t?.remaining_weight_g),d=V(t?.tray_weight),g=c!==null&&c>=0?c:l!==null&&d>0?d*(l/100):null;return{kind:"spool",material:o,color:i,active:t?.active===!0,percent:l,weight:g}}function Qs(e){let t=m("span","device-icon",e),n=Z("mdi:printer-3d");t.append(n);let i=Re(t,"model-preview"),a=m("img","",i);a.alt="",a.decoding="async",a.referrerPolicy="no-referrer";let r;function o(s){i.hidden=!s,n.hidden=s}return o(!1),a.addEventListener("load",()=>o(!!r)),a.addEventListener("error",()=>o(!1)),{icon:n,update(s,l,c,d){let g=zt(s)?ot(s.attributes?.entity_picture):null,f=g?new URL(g):null;f?.origin===location.origin&&f.pathname.startsWith("/api/image_proxy/")&&f.searchParams.set("state",s.state);let p=f?.href;r!==p&&(r=p,o(!1),r?a.src=r:a.removeAttribute("src"));let x=c?"Agrandir l’image du modèle":"Enlarge model image";i.title!==x&&(i.title=x,i.setAttribute("aria-label",x)),d(i,l)}}}function el(e,t,n){let i=m("div","camera-frame",t),a=m("button","camera",i),r=m("img","",a);r.alt="",r.decoding="async",r.referrerPolicy="no-referrer";let o=m("span","camera-empty",a);o.append(Z("mdi:video-off-outline"));let s=m("span","",o),l=m("div","camera-tools",i),c=m("span","camera-zoom",l);c.setAttribute("aria-hidden","true"),c.append(Z("mdi:arrow-expand"));let d=m("span","",c),g,f,p,x,b=!1,h=!1;function y(){P(s,!g||b?x?"Caméra indisponible":"Camera unavailable":x?"Chargement de la caméra…":"Loading camera…")}function w(){if(!g||!h||document.visibilityState==="hidden")return;let k=new URL(g);k.pathname.startsWith("/api/camera_proxy/")&&k.origin===location.origin&&k.searchParams.set("_",Date.now()),r.src=k.href}function _(){clearInterval(f),f=void 0}function S(){_(),w(),h&&g&&n.startsWith("camera.")&&(f=setInterval(w,1e4))}return r.addEventListener("load",()=>{r.hidden=!1,o.hidden=!0}),r.addEventListener("error",()=>{b=!0,r.hidden=!0,o.hidden=!1,y()}),r.hidden=!0,{tools:l,connect(){p||h||(globalThis.IntersectionObserver?(p=new IntersectionObserver(([k])=>{!p||h===k.isIntersecting||(h=k.isIntersecting,S())}),p.observe(a)):(h=!0,S()))},disconnect(){p?.disconnect(),p=void 0,h=!1,_()},update(k,z){x=z;let E=k.states?.[n],u=zt(E)?ot(E.attributes?.entity_picture):null;g!==u&&(g=u,b=!1,g||(r.removeAttribute("src"),r.hidden=!0,o.hidden=!1),S()),a.disabled=!E;let N=x?"Agrandir la caméra":"Enlarge camera";a.setAttribute("aria-label",N),P(d,x?"Agrandir":"Enlarge"),y(),ae(a,k,e,n,{tap_action:bn})}}}function tl(e,t){let n=m("section","ams",e),i=m("header","ams-header",n);m("h3","",i).append(Z("mdi:printer-3d-nozzle-outline"),"AMS");let r=Re(i,"humidity"),o=m("ul","spools",n),s=t.map((l,c)=>{let d=m("li","spool",o),g=Re(d,"spool-info"),f=m("span","spool-heading",g),p=m("span","swatch",f);p.setAttribute("aria-hidden","true"),P(m("span","slot",f),`A${c+1}`);let x=m("strong","material",f),b=m("span","spool-amounts",g),h=m("strong","spool-percent",b),y=m("span","spool-weight",b);return{id:l,row:d,button:g,swatch:p,material:x,amounts:b,percent:h,weight:y}});return{humidity:r,rows:s}}function dr(e,t,n,i,a,r=!1){let o=m("div",r?"layer":"temperature",e),s=Re(o,"label");s.tabIndex=-1;let l=m("div","measure-value",o),c=t?Re(l,"measured"):m("span","measured",l),d=m("span","",c),g=m("small","",c),f=n?Re(l,r?"total":"target"):null,p=f?m("small","",f):null;return{group:o,id:t,targetId:n,fr:i,en:a,layer:r,label:s,measured:c,main:d,unit:g,target:f,targetValue:p}}function nl(e,t){let n=m("style");n.textContent=ar;let i=m("div","printer");e.replaceChildren(n,i);let a=m("ha-card","printer-header",i),r=m("header","device",a),o=m("h2","",r),s=m("span","",o),l=Re(o,"status");l.setAttribute("aria-live","polite");let c=Re(r,"job"),d=Qs(a),g=m("div","summary-values",a),f=Re(g,"completion"),p=m("span","label",f),x=m("strong","",f),b=m("span","",x);P(m("small","",x)," %");let h=m("div","schedule",g),y=Re(h,"remaining"),w=m("span","label",y),_=m("strong","",y),S=Re(h,"eta"),k=t.layer_entity||t.total_layers_entity?dr(g,t.layer_entity,t.total_layers_entity,"Couche","Layer",!0):null,z=m("div","timings",a),E=Re(z,"stage"),u=Re(z,"elapsed"),N=m("div","print-result",a),v=Js.map(([W,ne,se])=>{let G=Re(N);return{key:W,fr:ne,en:se,row:G,label:m("span","label",G),value:m("strong","result-value",G)}}),j=t.camera_entity?el(e.host,i,t.camera_entity):null,A=m("ha-card","temperatures",i),L=m("h3","",A),M=m("div","measures",A),F=Us.filter(([W])=>t[W]).map(([W,ne,se,G])=>dr(M,t[W],t[G],ne,se));A.hidden=!F.length,k&&F.push(k);let T=t.ams_humidity_entity||t.ams_tray_entities?.length?tl(i,t.ams_tray_entities??[]):null,I=m("footer","controls",i),H=[["pause","mdi:pause","Pause","Pause"],["stop","mdi:stop","Arrêter","Stop"],["light","mdi:lightbulb-outline","Lumière","Light"]].map(([W,ne,se,G])=>{let ce=W==="light"&&j,re=m("button",`command ${W}`,ce?j.tools:I),Y=Z(ne);return re.append(Y),{key:W,button:re,icon:Y,label:m("span","",re),fr:se,en:G}}),B=t.sections?.length?_t(m("ha-card","",i),t.sections,bn):[];return{config:t,card:i,modelPreview:d,name:s,job:c,status:l,camera:j,sections:B,values:g,completion:f,progressLabel:p,percentage:b,remaining:y,remainingLabel:w,time:_,schedule:h,timings:z,eta:S,elapsed:u,stage:E,result:N,resultRows:v,readingsTitle:L,layer:k,rows:F,ams:T,controls:I,actions:H}}function il(e,t,n,i,a,r,o){if(r!=="finish"){e.result.hidden=!0;return}let s=n.states?.[t.end_time_entity],l=cr(s),c=cr(n.states?.[t.start_time_entity]),d=l<=Date.now(),g=Number.isFinite(l)&&!d?null:mr(s,n,i),f=d&&l>=c?Math.round((l-c)/6e4):null,p=ki(n.states?.[t.elapsed_time_entity],i),x=ke(n,t.filament_weight_entity),b={finish:[g,t.end_time_entity],duration:[p??(f===null?null:"≈ "+pr(f,i)),p===null?t.start_time_entity:t.elapsed_time_entity],weight:[x.numeric?x.text:null,t.filament_weight_entity]};for(let{key:h,fr:y,en:w,row:_,label:S,value:k}of e.resultRows){let[z,E]=b[h];_.hidden=z===null,P(S,a?y:w),P(k,z),o(_,E)}e.result.hidden=e.resultRows.every(({row:h})=>h.hidden)}function al(e,t,n,i,a,r,o){let s=!t.entity||r!=="idle"&&!ur.has(r),l=k=>n.states?.[t[k]],c=V(l("progress_entity")?.state),d=c===null?null:Math.max(0,Math.min(100,c)),g=ki(l("remaining_time_entity"),i),f=mr(l("end_time_entity"),n,i),p=ki(l("elapsed_time_entity"),i),x=!t.entity||_i.has(r),b=l("stage_entity"),h=s&&e.result.hidden;e.completion.hidden=!h||d===null,e.remaining.hidden=!h||g===null||!x,e.eta.hidden=!h||!f||!x||r==="pause",e.schedule.hidden=e.remaining.hidden&&e.eta.hidden,e.layer&&(e.layer.group.hidden=!s),e.values.hidden=e.completion.hidden&&e.schedule.hidden&&(!e.layer||e.layer.group.hidden),e.elapsed.hidden=!h||p===null;let y=zt(b)?Te(n,t.stage_entity):"",w=b?.state?.toLowerCase(),_=y===e.status.textContent||(wi[w]??w)===r;e.stage.hidden=!h||!x||!y||_,e.timings.hidden=e.elapsed.hidden&&e.stage.hidden,P(e.progressLabel,a?"Progression":"Progress"),P(e.remainingLabel,a?"Restant":"Remaining");let S="";d!==null&&(S=d===c?ke(n,t.progress_entity).value:Oe(n,d,t.progress_entity)),P(e.percentage,S),P(e.time,g),P(e.eta,(a?"Fin à ":"Ends at ")+(f??"")),P(e.elapsed,(a?"Écoulé ":"Elapsed ")+(p??"")),P(e.stage,y),o(e.completion,t.progress_entity),o(e.remaining,t.remaining_time_entity),o(e.eta,t.end_time_entity),o(e.elapsed,t.elapsed_time_entity),o(e.stage,t.stage_entity)}function rl(e,t,n,i,a,r){let o=n.states?.[t.light_entity],s=r==="pause",l=qt(n.entities,t.entity),c=p=>t[`${p}_action`]??(l[p]?{action:"perform-action",perform_action:"button.press",target:{entity_id:l[p]}}:void 0),d=c("pause"),g=c("resume"),f=c("stop");typeof f=="string"&&(f={action:f}),Ot(f)&&f.confirmation==null&&(f={...f,confirmation:{text:a?"Arrêter cette impression ?":"Stop this print?"}});for(let{key:p,button:x,icon:b,label:h,fr:y,en:w}of e.actions){let _=p==="pause",S=p==="light",k=_&&s?"resume":p,z=_?s?g:d:S?Ys:f;x.hidden=_?!Ot(d)&&!Ot(g):S?!t.light_entity:!Ot(f);let E=r==="running"||s||!_&&r==="prepare",u=t[`${k}_action`]==null&&l[k],N=u?n.states?.[u]?.state:void 0;if(x.disabled=S?!zt(o):!Ot(z)||!E||!!u&&(!N||N==="unavailable"),S){let v=o?.state==="on";x.setAttribute("aria-pressed",String(v)),x.setAttribute("aria-label",a?y:w),x.title=a?y:w,b.icon=v?"mdi:lightbulb-on":"mdi:lightbulb-outline"}_&&(b.icon=s?"mdi:play":"mdi:pause"),P(h,_&&s?a?"Reprendre":"Resume":a?y:w),ae(x,n,i,S?t.light_entity:t.entity,S?{tap_action:z,hold_action:bn}:{tap_action:z})}e.controls.hidden=e.actions.every(({button:p})=>p.hidden||p.parentElement!==e.controls)}function gr(e,t,n,i){let a=vi.get(e);(!a||a.config!==i)&&(a?.camera?.disconnect(),a=nl(e,i),vi.set(e,a));let r=n.locale?.language||n.language||"en",o=(n.language||r).startsWith("fr"),s=(p,x)=>{x&&ae(p,n,e.host,x,Xs)},l=n.states?.[t.entity]?.state?.toLowerCase()??"unavailable",c=Object.hasOwn(wi,l)?wi[l]:l,d=n.states?.[t.job_entity];P(a.name,t.name||(o?"Imprimante 3D":"3D printer"));let g=qt(n.entities,t.entity).cover_image;a.modelPreview.icon.icon=t.icon||"mdi:printer-3d",a.modelPreview.update(c==="idle"?void 0:n.states?.[g],g,o,s),a.job.hidden=!zt(d)||c==="idle",P(a.job,d?.state),a.card.dataset.status=c,a.status.hidden=!t.entity;let f=Object.hasOwn(sr,c)&&sr[c][o?0:1];P(a.status,f||Te(n,t.entity)),s(a.status,t.entity),s(a.job,t.job_entity),a.camera?.connect(),a.camera?.update(n,o),il(a,t,n,r,o,c,s),al(a,t,n,r,o,c,s),P(a.readingsTitle,o?"Températures":"Temperatures");for(let p of a.rows){let x=o?p.fr:p.en;P(p.label,x);let b=ke(n,p.id),h=b.numeric?b.value:"—",y=!p.layer&&b.unit?" "+b.unit:"";if(P(p.main,h),P(p.unit,y),p.id&&p.measured.setAttribute("aria-label",x+" "+h+y),s(p.label,p.id??p.targetId),s(p.measured,p.id),p.target){let w=ke(n,p.targetId),_=V(n.states?.[p.targetId]?.state),S=p.targetId===t.chamber_target_entity&&_===(w.unit==="°F"?32:0);if(p.target.hidden=!p.layer&&(!_i.has(c)||!w.numeric||S),!p.target.hidden){let k=p.layer?w.value:w.text,z=p.layer?o?"Nombre total de couches":"Total layers":x+" · "+(o?"Cible":"Target");P(p.targetValue," / "+k),p.target.setAttribute("aria-label",z+" "+k),p.layer||(p.target.title=(o?"Cible ":"Target ")+k),s(p.target,p.targetId)}}}if(a.ams){let p=ke(n,t.ams_humidity_entity);a.ams.humidity.hidden=!t.ams_humidity_entity||!p.numeric,P(a.ams.humidity,(o?"Humidité ":"Humidity ")+p.text),s(a.ams.humidity,t.ams_humidity_entity);let x=je(n,0);for(let b of a.ams.rows){let h=Zs(n.states?.[b.id]),y=h.active&&_i.has(c);b.row.dataset.kind=h.kind,b.row.toggleAttribute("data-active",!!y),b.swatch.style.setProperty("--spool",h.color??""),P(b.material,h.kind==="empty"?o?"Vide":"Empty":h.material||"—"),b.percent.hidden=h.percent==null,b.weight.hidden=h.weight==null,b.amounts.hidden=b.percent.hidden&&b.weight.hidden,b.percent.hidden||P(b.percent,x.format(h.percent)+" %"),b.weight.hidden||P(b.weight,"≈ "+x.format(h.weight)+" g"),s(b.button,b.id)}}rl(a,t,n,e.host,o,c),kt(a.sections,t,n,e.host)}function fr(e){vi.get(e)?.camera?.disconnect()}var ol=on+wt+`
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
`,hr=new WeakMap,zi=e=>e&&(e.action??e)!=="none";function br(e,t){if(zi(t))return m("button","measure-action",e)}function xr(e,t,n,i,a,r,o){e&&(e.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),ae(e,t,n,i,{tap_action:a}))}function sl(e,t){let n=m("style");n.textContent=ol;let i=m("ha-card");i.classList.toggle("side-sections",t.sections_position==="side"&&!!t.sections?.length),e.replaceChildren(n,i);let a=m("div","heading",i),r=[t.tap_action,t.hold_action,t.double_tap_action].some(zi),o=m(r?"button":"div","identity",a),s=m("span","icon",o),l=Z("mdi:gauge");s.append(l);let c=m("span",null,o),d=m("span","name",c),g=m("span","subtitle",c),f=m(zi(t.badge?.tap_action)?"button":"span","badge",a),p=m("div","gauge-area",i),x=m("div","gauge",p),b=br(p,t.value_tap_action),h=m("div","face",x),{paintDial:y}=rn(h),w=m("div","reading",h),_=m("span","label",w),S=m("div","number",w),k=m("span",null,S),z=m("span","unit",S),E=m("div","bounds",x),u=m("span",null,E),N=m("span",null,E),v=m("dl","measurements",i),j=(t.information??[]).map(L=>{let M=m("div",null,v),F=m("dt","measurement-name",M),T=m("dd","measurement-value",M);return{description:F,value:m("span",null,T),unit:m("span","unit",T),action:br(M,L.tap_action)}});v.hidden=!j.length;let A=_t(i,t.sections??[]);return{config:t,card:i,heading:a,identity:o,icon:s,glyph:l,name:d,subtitle:g,badge:f,gauge:x,paintDial:y,label:_,value:k,unit:z,lower:u,upper:N,gaugeAction:b,measurements:j,sections:A}}function yr(e,t,n){let i=ke(t,n.entity,n.attribute);P(e.value,i.numeric?i.value:"—");let a=i.numeric?n.unit??i.unit:"";return P(e.unit,a),a}function vr(e,t,n,i){let a=hr.get(e);(!a||a.config!==i)&&(a=sl(e,i),hr.set(e,a));let r=n.states[t.entity],o=r?.attributes.friendly_name??t.entity,s=(n.language||n.locale?.language||"").startsWith("fr"),l=t.name||o||(s?"Jauge":"Gauge"),c=t.label||o||l;a.card.style.setProperty("--tone",te(t.color)),a.glyph.icon=t.icon||r?.attributes.icon||"mdi:gauge",P(a.name,l),a.name.hidden=t.show_name===!1,P(a.subtitle,t.subtitle),a.subtitle.hidden=!t.subtitle,a.icon.querySelector(".signature-alert-badge")?.remove();let d=xe(n,t);d&&a.icon.append(d),a.icon.hidden=t.show_name===!1&&!d,a.identity.hidden=a.name.hidden&&a.subtitle.hidden&&a.icon.hidden,a.identity.localName==="button"&&ae(a.identity,n,e.host,t.entity,t);let g=t.badge,f=g?.name||(g?.entity?Te(n,g.entity):"");P(a.badge,f),a.badge.hidden=!f,a.heading.hidden=a.identity.hidden&&a.badge.hidden,a.badge.style.setProperty("--badge-tone",te(g?.color,"var(--quiet)")),a.badge.localName==="button"&&ae(a.badge,n,e.host,g.entity??t.entity,g);let{min:p=0,max:x=100}=t,b=t.attribute?r?.attributes[t.attribute]:r?.state,h=V(b),y=h===null?null:Math.max(0,Math.min(1,(h-p)/(x-p)));a.paintDial(y||null),P(a.label,c);let w=yr(a,n,t),_=[a.value.textContent,w].filter(Boolean).join(" ");xr(a.gaugeAction,n,e.host,t.entity,t.value_tap_action,c,_);let S=t.unit??(t.attribute?"":r?.attributes.unit_of_measurement??""),k=je(n,6),z=E=>[k.format(E),S].filter(Boolean).join(" ");if(P(a.lower,z(p)),P(a.upper,z(x)),h===null)for(let E of["role","aria-label","aria-valuemin","aria-valuemax","aria-valuenow","aria-valuetext"])a.gauge.removeAttribute(E);else a.gauge.setAttribute("role","meter"),a.gauge.setAttribute("aria-label",c),a.gauge.setAttribute("aria-valuemin",p),a.gauge.setAttribute("aria-valuemax",x),a.gauge.setAttribute("aria-valuenow",Math.max(p,Math.min(x,h))),a.gauge.setAttribute("aria-valuetext",_);a.measurements.forEach((E,u)=>{let N=t.information[u],v=N.name||n.states[N.entity]?.attributes.friendly_name||N.entity;P(E.description,v);let j=yr(E,n,N),A=[E.value.textContent,j].filter(Boolean).join(" ");xr(E.action,n,e.host,N.entity,N.tap_action,v,A)}),kt(a.sections,t,n,e.host)}var ll=wt+`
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
`,wr=new WeakMap,_r="mdi:format-list-bulleted";function cl(e,t){let n=m("style");n.textContent=ll;let i=m("ha-card");e.replaceChildren(n,i);let a=m("header","details-heading",i);a.hidden=t.show_name===!1,i.classList.toggle("headingless-details",a.hidden);let r=m("span","details-icon",a),o=Z(_r);r.append(o);let s=m("h2","details-name",a),l=_t(i,t.sections??[]);return{config:t,card:i,icon:r,glyph:o,name:s,sections:l}}function kr(e,t,n,i){let a=wr.get(e);(!a||a.config!==i)&&(a=cl(e,i),wr.set(e,a));let r=(n.language||n.locale?.language||"").startsWith("fr");P(a.name,t.name||(r?"Détails":"Details")),a.glyph.icon=t.icon||_r,a.card.style.setProperty("--tone",te(t.color)),a.icon.querySelector(".signature-alert-badge")?.remove();let o=xe(n,t);o&&a.icon.append(o),kt(a.sections,t,n,e.host)}var dl=`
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
`,zr=new WeakMap;function Ie(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function ul(e){let t=zr.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=dl;let i=Ie("ha-card","square"),a=Ie("button","surface"),r=Ie("div","body"),o=Ie("span","main-icon"),s=Ie("div","title"),l=Ie("button","value"),c=Ie("span","number"),d=Ie("span","unit");l.append(c,d);let g=Ie("button","secondary"),f=Ie("span","art");f.setAttribute("aria-hidden","true");let p=Ie("div","footer"),x=Ie("div","buttons"),b=Ie("span","alert");p.append(g,x),r.append(o,s,l,f,p),i.append(a,r,b),e.replaceChildren(n,i);let h={card:i,body:r,surface:a,icon:o,title:s,value:l,number:c,unit:d,secondary:g,art:f,buttons:x,alert:b,subViews:new Map};return zr.set(e,h),h}function pl(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:t.entity||e.entity,index:n}]:[])}function ml(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function gl(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function fl(e,t,n,i){let{buttons:a,card:r,subViews:o}=e,s=pl(n),l=s.filter(p=>He(i,p.visibility,p.entity)),c=new Set(l.map(p=>p.index));for(let[p,x]of o)c.has(p)||(x.element.remove(),o.delete(p));let d=null;for(let p of l){let x=o.get(p.index);if(!x){let N=Ie("button","sub"),v=Ie("span","sub-icon"),j=Ie("span","sub-label"),A=Ie("span","sub-alert");N.append(v,j,A),x={element:N,icon:v,label:j,badge:A},o.set(p.index,x)}let{element:b,icon:h,label:y,badge:w}=x;b.dataset.position=String(p.index+1),b.dataset.pinIndex=String(p.index+1),(b.previousElementSibling!==d||b.parentNode!==a)&&a.insertBefore(b,d?d.nextElementSibling:a.firstElementChild),d=b;let _=i.states?.[p.entity],S=p.type==="switch",k=p.name??_?.attributes?.friendly_name??p.entity??"",z=[];(p.show_name===!0||p.name&&p.show_name!==!1)&&z.push(k),(p.show_state||p.attribute)&&z.push(tt(i,p.entity,p));let E=z.join(" · ");P(y,E),y.hidden=!E||S,b.setAttribute("aria-label",[k,...z.filter(N=>N!==k)].filter(Boolean).join(" · ")),b.title=b.getAttribute("aria-label"),b.classList.toggle("switch",S),S?(b.setAttribute("role","switch"),b.setAttribute("aria-checked",["on","locked","open"].includes(_?.state)?"true":"false")):(b.removeAttribute("role"),b.removeAttribute("aria-checked")),h.hidden=p.show_icon===!1||S,h.hidden||We(h,i,p.entity,{icon:p.icon}),Ve(b,{...p,color:p.color??n.color},i,p.entity);let u=xe(i,n,p.entity?[p.entity]:[]);w.replaceChildren(...u?[u]:[]),ae(b,i,t.host,p.entity,gl(p))}a.toggleAttribute("hidden",l.length===0);let g=n.controls==="measure",f=ml(n,s);a.classList.toggle("measure",g),a.classList.toggle("corner",f),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",f&&l.length>0)}var Ar={tap_action:{action:"more-info"}};function Sr(e,t,n){let i=ul(e),{card:a,surface:r,icon:o,title:s,value:l,number:c,unit:d,secondary:g,art:f,alert:p}=i,x=t.entity,b=n.states?.[x],h=t.name??b?.attributes?.friendly_name??x??"",y=Je(n,t.secondary,x),w=y.text.trim()!=="",_=t.state==null?ke(n,x,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},S=_.unit,k=t.illustration||t.image,z=!1;if(k){let F=We(f,n,x,t);z=!!F&&(F.localName==="img"||!!F.querySelector("img"))}f.toggleAttribute("hidden",!z),o.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!k),o.hidden||(We(o,n,x,{icon:t.icon}),Ve(o,t,n,x)),a.classList.toggle("no-icon",o.hidden),a.classList.toggle("illustrated",z),a.classList.toggle("art-centered",z&&t.art_align==="center"),a.classList.toggle("card-action-only",t.card_only_action===!0);let E=V(t.progress_max);a.toggleAttribute("data-progress",E>0),E>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(V(b?.state)??0)*100/E))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",t.auto_height===!0);let u=t.auto_height===!0&&!z&&t.controls!=="measure",N=u&&!o.hidden&&t.icon_position==="bottom_right";a.classList.toggle("compact-header",u&&!N&&t.compact_header===!0),a.classList.toggle("icon-bottom-right",N),a.classList.toggle("value-right",t.value_alignment==="right"),a.classList.toggle("no-hover",t.hover===!1),a.classList.toggle("multiline",t.multiline===!0),a.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",t.center_value_without_secondary===!0&&!w&&!t.auto_height&&!z&&t.controls!=="measure"),a.style.setProperty("--dp-accent",te(t.color));let v=te(t.border_color,"");a.style.boxShadow=v?"inset 0 0 0 2px "+v:"",P(s,h),s.toggleAttribute("hidden",t.show_name===!1),s.title!==h&&(s.title=h),P(c,_.value),P(d,S),l.classList.toggle("textual",N&&!_.numeric),l.toggleAttribute("hidden",t.show_state===!1||_.value==="");let j=[_.value,S].filter(Boolean).join(" ");l.title!==j&&(l.title=j);let A=[h,j].filter(Boolean).join(" · ");l.ariaLabel!==A&&(l.ariaLabel=A),l.disabled=t.card_only_action===!0,ae(l,n,e.host,x,Ar),g.toggleAttribute("hidden",!w),st(g,y.text,t.secondary_bold===!0),g.title!==y.text&&(g.title=y.text),g.toggleAttribute("disabled",!y.entity||t.card_only_action===!0),g.style.pointerEvents=y.entity?"":"none",y.entity&&ae(g,n,e.host,y.entity,Ar),r.ariaLabel!==h&&(r.ariaLabel=h),ae(r,n,e.host,x,t),fl(i,e,t,n);let L=be(t),M=xe(n,t,L);p.classList.toggle("on-icon",!o.hidden),p.replaceChildren(...M?[M]:[]),Me(a,n,t,L)}var xn=new WeakMap,Ke={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},yn=new Set(["off","standby"]),Lr=new Set(["switch","light","input_boolean","fan","remote"]),Cr={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},hl=`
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
`;function vn(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function at(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function bl(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(Lr.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&at(t,Ke.volume)?"volume":["tv","projector"].includes(i)&&at(t,Ke.turn_on|Ke.turn_off)?"power":at(t,Ke.play|Ke.pause)?"play_pause":at(t,Ke.volume)?"volume":at(t,Ke.turn_on|Ke.turn_off)?"power":"none"}function Nr(e,t,n){if(!vn(t))return;let i=e.entity.split(".")[0],a=yn.has(t.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(Lr.has(i)||i==="media_player"&&at(t,Ke[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&at(t,Ke.volume))return"media_player.volume_set";if(n==="play_pause"){let r=Tt(t.state);if(at(t,r?Ke.pause:Ke.play))return r?"media_player.media_pause":"media_player.media_play"}}}function Pr(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!vn(t)||yn.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:Ut(t)}function xl(e,t,n,i,a=Pr(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return Je(e,t.secondary,t.entity).text;if(!vn(n))return Te(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!yn.has(n.state)&&r.media_title?a?r.media_title+" · "+Ze(a.position):r.media_title:Te(e,t.entity)}function jr(e){let{hass:t,item:n,entity:i,mode:a}=e.current,r=Pr(n,i,a);r?.ticking?e.stopPlayback??=Jt(e.el,()=>jr(e)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null);let o=xl(t,n,i,a,null),s=r?" · "+Ze(r.position):"";if(e.detail.classList.toggle("with-clock",!!r),e.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),d=" · "+Ze(c);e.clock.dataset.reserve!==d&&(e.clock.dataset.reserve=d)}P(e.detailLabel,o),P(e.clockValue,s);let l=[e.name.textContent,o+s].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}var Ai=e=>e==null||e==="none"||e.action==="none";function Er(e,t){let{current:n,host:i}=e,a=Nr(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:t/100}),ye(n.hass,i,n.item.entity,r,t==null?e.command:e.input)}function yl(e){let t=m("article","activity"),n=m("button","main"),i=m("span","art"),a=m("span","copy"),r=m("span","name"),o=m("span","detail"),s=m("span","detail-label",o),l=m("span","detail-clock",o),c=m("span","clock-value",l);a.append(r,o),n.append(i,a);let d=m("button","command"),g=Z("mdi:power");d.append(g);let f=m("label","volume"),p=m("input","level"),x=m("output","percentage");p.type="range",p.min=0,p.max=100,p.step=1,x.setAttribute("aria-hidden","true"),f.append(p,x),t.append(n,d,f);let b={el:t,host:e,main:n,art:i,name:r,detail:o,detailLabel:s,clock:l,clockValue:c,command:d,glyph:g,volume:f,input:p,output:x};d.addEventListener("click",()=>Er(b)),p.addEventListener("pointerdown",()=>{clearTimeout(b.reconcile),b.dragging=!0});for(let h of["pointerup","pointercancel","lostpointercapture","blur"])p.addEventListener(h,()=>{b.dragging=!1});return p.addEventListener("input",()=>{x.textContent=p.value+" %"}),p.addEventListener("change",()=>{Er(b,Number(p.value)),clearTimeout(b.reconcile),b.reconcile=setTimeout(()=>{!b.dragging&&b.el.isConnected&&b.serverLevel!=null&&(p.value=String(b.serverLevel),x.textContent=b.serverLevel+" %")},2e3)}),b}function vl(e,t,n,i,a){let r=e.current?.hass,o=e.policyParent!==n||e.policyItem!==t;if(!o&&r&&r.connection===i.connection&&gt(r,i)&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&e.ids.every(f=>r.states?.[f]===i.states?.[f])&&e.alertSensors.every(f=>r.states?.[f]===i.states?.[f]))return;let s=i.states?.[t.entity],l=bl(t,s);e.current={hass:i,item:t,entity:s,mode:l};let c=t.name??s?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",c),e.name.textContent=c,jr(e),e.main.disabled=t.tap_action!=null&&Ai(t.tap_action)&&Ai(t.hold_action)&&Ai(t.double_tap_action),ae(e.main,i,e.host,t.entity,t),We(e.art,i,t.entity,t),o&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:Nt(n.alert_manager,t.alert_manager)},e.alertSensors=Ht(e.policy),e.ids=be(t));let d=e.alertSensors.map(f=>i.states?.[f]);if(o||e.lang!==a||d.some((f,p)=>e.sources[p]!==f)){let f=xe(i,e.policy,e.ids);e.badge?.remove(),f&&e.art.append(f),e.badge=f,e.sources=d,e.lang=a,Me(e.el,i,e.policy,e.ids)}let g=Nr(t,s,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let f=Tt(s?.state),p=vn(s)&&!yn.has(s.state);e.glyph.icon=l==="power"?"mdi:power":f?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!g;let x=l==="power"?a[p?5:4]:a[f?7:6];e.command.title=x+" · "+c,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(p)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let f=s?.attributes?.volume_level,p=typeof f=="number"&&Number.isFinite(f),x=p?Math.round(Math.max(0,Math.min(1,f))*100):null;e.input.disabled=!g||!p,e.input.setAttribute("aria-label",a[8]+" · "+c);let b=x!==e.serverLevel;e.serverLevel=x,!e.dragging&&b&&(e.input.value=String(x??0),e.output.textContent=p?x+" %":"—")}}function Si(e){let{rail:t,prev:n,next:i}=e,a=t.scrollWidth>e.frame.clientWidth+1,r=Math.abs(t.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=t.scrollWidth-t.clientWidth-1}function Mr(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),o=t>0?r.find(s=>s>1):r.findLast(s=>s<-1);n.scrollBy({left:(o??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function wl(e){let t=document.createElement("style");t.textContent=hl;let n=m("div","carousel"),i=m("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=m("button","step"),r=m("button","step"),o=m("div","empty");a.append(Z("mdi:chevron-left")),r.append(Z("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,o),e.replaceChildren(t,n);let s={root:e,frame:n,rail:i,prev:a,next:r,empty:o,rows:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),s.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",s.onTab,!0),a.addEventListener("click",()=>Mr(s,-1)),r.addEventListener("click",()=>Mr(s,1)),i.addEventListener("scroll",()=>Si(s),{passive:!0}),s.observer=new ResizeObserver(()=>{s.navigationFrame=requestAnimationFrame(()=>Si(s))}),s.observer.observe(i),xn.set(e,s),s}function Tr(e){let t=xn.get(e);if(t){xn.delete(e),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0);for(let n of t.rows.values())clearTimeout(n.reconcile),n.stopPlayback?.();lt(t,!0)}}function Ir(e,t,n){let i=xn.get(e)??wl(e),a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=Cr[a]??Cr.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",t.name??r[0]);let o=new Map;for(let[c,d]of(t.items??[]).entries())typeof d?.entity=="string"&&He(n,d.visibility,d.entity)&&o.set(c,d);for(let[c,d]of i.rows)o.has(c)||(clearTimeout(d.reconcile),d.stopPlayback?.(),i.observer.unobserve(d.el),d.el.remove(),i.rows.delete(c));let s=null;for(let[c,d]of o){let g=i.rows.get(c);g||(g=yl(e.host),g.el.dataset.pinIndex=String(c+1),i.rows.set(c,g),i.observer.observe(g.el),i.rail.insertBefore(g.el,s?s.nextElementSibling:i.rail.firstElementChild)),vl(g,d,t,n,r),s=g.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=r[1];let l=!o.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;lt(i,!l),Si(i)}var _l=new Set(["color","icon_color","background","icon"]);function Fr(e,t,n){if(!e?.states||!n&&!e.entity)return null;let i=new Map;for(let[a,r]of Object.entries(e.states)){if(!r||typeof r!="object")continue;let o=Object.entries(r).filter(([s,l])=>_l.has(s)&&typeof l=="string");o.length&&i.set(a,Object.fromEntries(o))}return i.size?{entity:e.entity||n,path:t,states:i}:null}function Or(e,t){let n=!1;for(let i of e){let a=t.states[i.entity]?.state??"unknown",r=i.states.get(a);r!==i.selected&&(i.selected=r,n=!0)}return n}function qr(e,t){for(let{path:n,selected:i}of t)i&&Object.assign(n.reduce((a,r)=>a[r],e),i)}var $r=new WeakMap,wn=new WeakMap,kl=6e4,zl=1024,Al=new Set(["tap_action","hold_action","double_tap_action","pause_action","resume_action","stop_action","visibility","alert_manager","pin","reactions"]),Sl=e=>typeof e=="string"&&/{[{%#]/.test(e);function Br(e,t){let n=et(e)==="flow",i=[];function a(r,o,s){if(Sl(r))i.push({path:o,template:r,entity:s});else if(r&&typeof r=="object"){let l=n&&o.at(-2)==="slots"?r.primary:null,c=typeof l=="string"&&l.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],d=r.entity||c||s;if(t&&r.state_styles){let g=Fr(r.state_styles,o,d);g&&t.push(g)}for(let[g,f]of Object.entries(r))g!=="entity"&&g!=="state_styles"&&!Al.has(g)&&a(f,[...o,g],d)}}return a(e,[],e.entity),i}function Wr(e,t,n,i=""){let a=$r.get(e);a||$r.set(e,a=new Map);let r=JSON.stringify([t.template,t.entity||"",i]),o=a.get(r);if(!o){let s=wn.get(e)?.get(r);wn.get(e)?.delete(r),o={listeners:new Set,value:s?.expires>Date.now()?s.value:""},a.set(r,o);let l={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(l.variables={entity:t.entity,config:{entity:t.entity}}),o.subscription=Promise.resolve().then(()=>e.subscribeMessage(c=>{if(!o.listeners.size)return;o.received=!c.error;let d=c.error?"":c.result??"";if(d!==o.value){o.value=d;for(let g of o.listeners)g(d)}},l)).catch(()=>{})}return o.listeners.add(n),(o.received||o.value!=="")&&n(o.value),()=>{if(o.listeners.delete(n),!o.listeners.size){if(a.delete(r),o.received){let s=wn.get(e);s||wn.set(e,s=new Map),s.set(r,{value:o.value,expires:Date.now()+kl}),s.size>zl&&s.delete(s.keys().next().value)}o.subscription.then(s=>s?.()).catch(()=>{})}}}function Dr(e,t,n,i,a){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),o=[],s=[];for(let l of t){let c=l.path.slice(0,-1).reduce((x,b)=>x[b],r),d=l.path.at(-1),g=[...new Set(Array.from(l.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),x=>x[1]||x[2]))],f=["secondary","value_secondary"].includes(d)&&g.length===1;if(c[d]=f?{text:"",entity:g[0]}:"",!n?.subscribeMessage)continue;let p=x=>{(f?c[d].text:c[d])!==x&&(c[d]=f?{text:x,entity:g[0]}:x,i())};if(/\b(?:rounded|with_unit)\s*=\s*(?:true|True)\b/.test(l.template)){let x=be({entity:l.entity,template:l.template}),b,h,y=w=>{let _=JSON.stringify(x.map(S=>w?.[S]?.display_precision));b!==_&&(b=_,h?.(),h=Wr(n,l,p,_))};y(a),s.push(y),o.push(()=>h())}else o.push(Wr(n,l,p))}return{config:r,refreshPrecision:s.length?l=>s.forEach(c=>c(l)):void 0,dispose(){for(let l of o)l()}}}var Rr=`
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

`;var _n=new WeakMap,Ci=new WeakMap,Vr={action:"none"},Hr={action:"more-info"};function Cl(e,t,n,i){let a=Number(e??t);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):t}function El(e){return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0}function Ml(e,t){let n=new URL(t),i=o=>o.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[o,s]of e.entries()){let l=El(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return o;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=o)}return r}function Mi(e){return((et(e)==="navigation"?e.items:e.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?Hr:Vr)}))}function Ll(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function Ei(e){let{page:t,card:n}=e;if(!t)return;let i=0,a=e.floating?n.getBoundingClientRect().height:0;if(a){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=t.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,a+o+12-l)}let r=Ci.get(t);if(!r&&i){let o=m("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:o,bars:new Map},Ci.set(t,r)}if(r){if(i?r.bars.set(e,i):r.bars.delete(e),!r.bars.size){r.spacer.remove(),Ci.delete(t);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==t&&t.append(r.spacer)}}function Kr(e){if(!e.visible)return;let t=Ml(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let a=e.rows[i.index].control;n===t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function Nl(e){let t=()=>Kr(e),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,t);let{panel:i,page:a}=Ll(e.root.host);e.page=a;let r=()=>{if(i){let o=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",o.left+"px"),e.card.style.setProperty("--panel-width",o.width+"px")}Ei(e)};e.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,t);a&&window.removeEventListener("resize",r),e.floating=!1,Ei(e)},i&&(r(),e.observer=new ResizeObserver(r),e.observer.observe(i),a&&(e.observer.observe(e.card),window.addEventListener("resize",r)))}function Pl(e,t,n){let i=m("style");i.textContent=Rr;let a=t==="navigation",r=m("ha-card",a?"structure-nav":"structure-header"),o=m(a?"nav":"div",a?"":n,r),s={root:e,card:r,frame:o,rows:[],layout:t,variant:n};if(!a){let l=m(n==="section"?"h2":"h1","heading",o);s.heading=m("button","",l),s.headingArt=m("span","glyph",s.heading),s.headingText=m("span","label",s.heading),s.headingAlert=m("span","status",s.heading)}return s.group=m("div","group",o),a&&(s.empty=m("span","empty",o)),e.replaceChildren(i,r),_n.set(e,s),a&&Nl(s),s}function jl(e){let t=m("button","item",e.group),n=m("span","glyph",t),i=m("span","caption",t),a=m("span","status",t);return{control:t,art:n,caption:i,badge:a}}function Tl(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=nt(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function Ur(e,t,n,i){let a=t.states?.[n],r=i.icon??a?.attributes?.icon,o=i.show_icon!==!1&&!!(r||n);e.hidden=!o,o&&We(e,t,n,{icon:r})}function Jr(e,t,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&xe(t,{alert_manager:n},a);e.hidden=!r,!r&&e.firstChild&&e.replaceChildren(),r&&e.replaceChildren(r)}function Il(e,t,n,i,a){let{hass:r,root:o,config:s}=e,l=n.entity,c=r.states?.[l],d=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";Tl(e,t,d),t.item=n,t.control.dataset.pinIndex=String(a+1);let g=t.selector?.el||t.control;g.dataset.classes=n.css_class||"",n.feedback_color?g.style.setProperty("--feedback-color",te(n.feedback_color)):g.style.removeProperty("--feedback-color");for(let h of["start","end"]){let y=n["badge_"+h];y!==void 0&&String(y).trim()?g.setAttribute("data-badge-"+h,String(y).trim()):g.removeAttribute("data-badge-"+h),g.style.setProperty("--badge-"+h,te(n["badge_"+h+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let h=Date.parse(r.states?.[n.feedback_entity]?.state),y=h+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let w=Number.isFinite(h)&&h<=Date.now()&&y>0;g.toggleAttribute("data-feedback",w),w&&(t.feedbackTimer=setTimeout(()=>g.removeAttribute("data-feedback"),y))}else g.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let f=n.name??c?.attributes?.friendly_name??"",p=n.show_state||n.attribute||d?tt(r,l,n):"",x=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?f:"",p].filter(Boolean).join(" · ");P(t.caption,x),t.caption.hidden=!x;let b=[f||(i?n.tap_action?.navigation_path:l)||"",p].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",b),t.control.title=b,Ur(t.art,r,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),d&&t.selector.update(r,l,b),!i){Ve(t.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let h=n.color_thresholds?t.art.style.color:te(n.background||n.color,"");g.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:h?`color-mix(in srgb, ${h} 16%, var(--surface))`:"",g.style.opacity=n.opacity==null?"":String(Cl(n.opacity,1,0,1))}d||(ae(t.control,r,o.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),Jr(t.badge,r,Nt(s.alert_manager,n.alert_manager),l)}function Fl(e){let{hass:t,config:n,card:i}=e,a=e.layout==="navigation";e.itemsConfig!==n&&(e.items=Mi(n),e.itemsConfig=n);let r=e.items,o=[];for(r.forEach((s,l)=>{let c=e.rows[l]??(e.rows[l]=jl(e)),d=He(t,s.visibility,s.entity||n.entity);d&&Il(e,c,s,a,l),(c.selector?.el||c.control).hidden=!d,d&&o.push({...s,index:l})});e.rows.length>r.length;){let s=e.rows.pop();clearTimeout(s.feedbackTimer),(s.selector?.el||s.control).remove()}if(e.group.hidden=!o.length,e.visible=o,a){e.frame.setAttribute("aria-label",n.name||"Navigation");let s=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",s),i.hidden=!o.length&&!s,e.empty.hidden=!!o.length,!o.length&&s&&P(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let l=!s&&!i.hidden;e.floating!==l&&(e.floating=l,Ei(e)),Kr(e)}else{let s=n.entity,l=n.name??t.states?.[s]?.attributes?.friendly_name??s??"";P(e.headingText,String(l)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(l)),Ur(e.headingArt,t,s,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.dim_unavailable_icon||n.icon_opacity_unavailable!=null)&&Ve(e.headingArt,{...n,show_background:!1},t,s);let c=n.tap_action??(s?Hr:Vr);e.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,ae(e.heading,t,e.root.host,s,{...n,tap_action:c}),Jr(e.headingAlert,t,n.alert_manager,s)}}function Gr(e,t,n,i){let a=i==="header"&&t.variant==="section"?"section":"page",r=_n.get(e);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==e)&&(kn(e),r=Pl(e,i,a)),r.config=t,r.hass=n,Fl(r)}var Xr=(e,t,n)=>Gr(e,t,n,"header"),Yr=(e,t,n)=>Gr(e,t,n,"navigation");function kn(e){let t=_n.get(e);if(t){_n.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect()}}var zn=new Map,Li=36e5,Ol=24*Li;function $t(e,t,n=0){let i=zn.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},zn.size>=32&&zn.clear(),zn.set(t,i));let a=l=>{let c=i.formatter.formatToParts(l),d=g=>Number(c.find(f=>f.type===g).value);return Date.UTC(d("year"),d("month")-1,d("day"))},r=a(e)+n*Ol;if(i.dates.has(r))return i.dates.get(r);let o=(r-36*Li)/1e3,s=(r+36*Li)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);a(l*1e3)<r?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,s*1e3),s*1e3}var Zr=new WeakMap;function Qr(e,t,n,i=Date.now()){let a=[...new Set(t)].sort();if(!a.length||a.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let r;try{r=$t(i,n)}catch{return Promise.resolve(null)}let o=e.connection||e,s=Zr.get(o);s||Zr.set(o,s=new Map);let l=JSON.stringify([e.user?.id,n,r,a]),c=s.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;s.size>=128&&s.delete(s.keys().next().value);let d={at:i,pending:!0},g={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return d.promise=Promise.resolve().then(()=>e.callWS(g)).then(f=>{let p=new Map;for(let x of a){let b=null;for(let h of Array.isArray(f?.[x])?f[x]:[]){let y=new Date(h.start).getTime();y>=r&&y<i&&Number.isFinite(h.change)&&(b=(b??0)+h.change)}p.set(x,b)}return p}).catch(()=>null).finally(()=>{d.pending=!1}),s.set(l,d),d.promise}function Ni(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function At(e){if(!e)return null;let t=Ni(e.statistic_ids),n=Ni(e.subtract_statistic_ids??[]),i=Ni(e.part_statistic_ids??[]),a=e.operation??"sum",r=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(s=>t.includes(s))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(s=>!t.includes(s)):i.length))return null;let o=[...new Set([...t,...n,...i])];return o.length>16?null:{total:t,subtract:n,part:i,operation:a,ids:o,factor:e.negate===!0?-r:r}}function Pi(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((o,s)=>o+t.get(s),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let a=i*e.factor;return Number.isFinite(a)?a:null}var eo=`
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

`;var Wt=new WeakMap,no=/\*\*(.+?)\*\*/g,ut={action:"more-info"},Qe={action:"none"},ji=e=>e===!0||e==="true",ql=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),An=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Ct(e,t,n,i,a){let r=i?.tap_action??a;e.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,ae(e,t.hass,t.root.host,n,{...i,tap_action:r||Qe})}function io(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:ao(t)?t.entity:t.entity||e.entity,index:n+1}]:[])}function Et(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var $l=Object.keys(rt);function ao(e){return $l.find(t=>Et(e,rt[t]))}function Wl(e,t){let n=io(e),i=n.filter(g=>He(t,g.visibility,g.entity)),a=!!(e.illustration||e.image);function r(g){let f=rt[g],p=i.find(b=>Et(b,f)),x=p?.entity;return x&&p?.show_state!==!1?{...p,entity:x,label:"",cls:f}:null}let o=r("temperature_entity"),s=a?null:r("humidity_entity"),l=n.some(g=>Et(g,"room-temperature")),d=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:d?[d]:[o,s].filter(Boolean),buttons:i.filter(g=>!ao(g))}}function Bl(e,t){let n=[];if(e.show_state!==!1&&(e.entity||e.state!=null)){let i=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.title&&e.title!==i);n.push({...e,label:a?i:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[i,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||ji(a.enabled))&&He(t,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function Dl(e,t){let n=e.states[t.entity],i=n?.attributes||{},a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=t.state??(a&&(i.media_title||i.app_name)||Te(e,t.entity)),o=[a&&(i.media_artist||i.media_series_title),i.source,Je(e,t.secondary,t.entity).text],s=new Set([String(r).trim().toLowerCase()]),l=o.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let d=c.toLowerCase();return!c||s.has(d)?!1:(s.add(d),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function Rl(e){let t=m("style");t.textContent=eo;let n=m("ha-card"),i=m("button","surface",n),a=m("div","body",n),r=m("div","header",a),o=m("div","glyph",r),s=m("div","heading-text",r),l=m("div","name",s),c=m("span","subtitle",s),d=m("span","title-detail",r),g=m("div","metrics",a),f=m("button","detail",a),p=m("div","art",a),x=m("div","art-inner",p),b=m("button","art-trigger",p),h=m("div","badges",r),y=m("div","alert",a),w=m("div","footer",n),_=m("div","commands",w),S=m("div","native",w),k=m("div","progress",n),z=m("span","elapsed",k),E=m("progress","",k),u=m("span","total",k),N={root:e,card:n,surface:i,body:a,header:r,glyph:o,headingText:s,name:l,subtitle:c,titleDetail:d,metrics:g,detail:f,artwork:p,artInner:x,artButton:b,badges:h,alert:y,footer:w,commands:_,native:S,progress:k,elapsed:z,bar:E,total:u,rows:new Map,subs:new Map};return e.replaceChildren(t,n),Wt.set(e,N),N}function ro(e,t,n,i){let a=Wt.get(e);(!a||a.card.parentNode!==e)&&(Sn(e),a=Rl(e)),a.config=t,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!t.multiline),r.classList.toggle("no-hover",t.hover===!1),r.style.setProperty("--accent",te(t.color));let o=te(t.border_color,"");r.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";ji(t.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",s||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=be(t),c=xe(n,t,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),Me(r,n,t,l),Ct(a.surface,a,t.entity,t,An(t.entity)?ut:Qe),a.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),a}function oo(e,t,n,i){let{config:a,hass:r}=e;P(e.name,t),P(e.subtitle,i),e.subtitle.hidden=!i,e.headingText.classList.toggle("has-subtitle",!!i),e.headingText.classList.toggle("inline-subtitle",!!i&&a.subtitle_position==="inline"),P(e.titleDetail,a.title_detail??""),e.titleDetail.hidden=!a.title_detail,e.glyph.hidden=!n,n&&(We(e.glyph,r,a.entity,{icon:a.icon}),Ve(e.glyph,a,r,a.entity)),e.header.hidden=!t&&!i&&!n&&e.badges.hidden}function so(e,t,n){let{hass:i,config:a}=e;if(n){let s=We(e.artInner,i,a.entity,t);n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let r=V(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let o=n?e.body:e.header;return e.badges.parentNode!==o&&o.append(e.badges),!!n}function Vl(e){let t=m("div","metric"),n=m("div","label",t),i=m("button","value",t),a=m("span","metric-icon",i),r=e.cls==="room-temperature"?m("span","temperature-reading",i):i,o=m("span","number",r),s=m("span","unit",r),l=m("button","detail",t),c=m("div","inline-commands",t);return{el:t,label:n,value:i,glyph:a,number:o,unit:s,detail:l,inline:c}}function Hl(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function to(e,t,n){if(n===null)return{value:"—",unit:""};let[i,a]=t.statistic_ids??[],r=!a&&!t.subtract_statistic_ids?.length&&(t.operation??"sum")==="sum"&&(t.factor??1)===1;return{value:Oe(e,n,r?i:void 0,2),unit:t.unit||""}}function St(e,t,n,i){let{hass:a}=t,r;n.statistics?r=to(a,n.statistics,Pi(At(n.statistics),i)):r=n.state!=null?Hl(n.state,n.unit):ke(a,n.entity,n.attribute);let o=n.unit??r.unit,s=o;if(n.cls==="room-temperature"){let d=r.text??n.state;o&&(s=typeof d=="string"&&d.startsWith(r.value)&&d.endsWith(o)?d.slice(r.value.length):" "+o),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}P(e.number,r.value),P(e.unit,s),e.unit.hidden=!s;let l=n.tap_action??(An(n.entity)?ut:Qe);Ct(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(An(n.entity)?ut:Qe)},l),e.value.setAttribute("aria-label",[n.label,r.value,o].filter(Boolean).join(" "));let c=Je(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let d=to(a,n.secondary_statistics,Pi(At(n.secondary_statistics),e.secondaryValid?i:null));c.text=[d.value,d.unit].filter(Boolean).join(" ")}st(e.detail,c.text,t.config.secondary_bold,no),e.detail.hidden=!c.text,Ct(e.detail,t,c.entity||n.entity,{},c.entity?ut:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function Ti(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),P(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(Z(n.icon))),Ve(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,St(e,t,n,null);return}let a=At(n.statistics),r=At(n.secondary_statistics);if(!a){e.request=null,St(e,t,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...a.ids,...r?.ids||[]])];e.secondaryValid=!!r&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=e.secondaryValid?s:a.ids,c=Date.now(),d;try{d=$t(c,o)}catch{e.request=null,St(e,t,n,null);return}let g=JSON.stringify([i.user?.id,o,d,l]),f=i.connection||i;if((e.statisticsKey!==g||e.connection!==f)&&(e.statisticsKey=g,e.connection=f,e.changes=null,e.request=null),!t.statisticsVisible||document.hidden){St(e,t,n,e.changes);return}let p=Qr(i,l,o,c);e.request!==p&&(e.request=p,p.then(x=>{if(!(e.request!==p||!e.el.isConnected||Wt.get(t.root)!==t)){if($t(Date.now(),o)!==d){Ti(e,t,e.item);return}e.changes=x,St(e,t,e.item,x)}})),St(e,t,n,e.changes)}function Kl(e){let t=[...e.rows.values()].some(i=>At(i.item?.statistics));if(t===!!e.refreshStatistics)return;if(!t){lo(e);return}e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!(!e.statisticsVisible||document.hidden)){for(let i of e.rows.values())i.item.statistics&&Ti(i,e,i.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics);let n=new IntersectionObserver(i=>{if(e.statisticsObserver!==n)return;let{intersectionRect:a}=i.at(-1),r=a.width>0&&a.height>0;e.statisticsVisible!==r&&(e.statisticsVisible=r,e.refreshStatistics())},{threshold:Number.EPSILON});e.statisticsObserver=n,n.observe(e.card)}function lo(e){clearTimeout(e.statisticsTimer),e.statisticsObserver?.disconnect(),e.statisticsObserver=null,e.statisticsVisible=!1,e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function co(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function uo(e,t){let n=new Set;t.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let o=e.rows.get(r);o||e.rows.set(r,o=Vl(i)),co(e.metrics,o.el,a),Ti(o,e,i)});for(let[i,a]of e.rows)n.has(i)||(a.request=null,a.el.remove(),e.rows.delete(i));Kl(e),e.metrics.hidden=t.length===0}function Ul(e,t){let n=t.type==="select";if(n)return{...nt(e.root.host),selector:n};let i=m("button","sub"),a=m("span","glyph",i),r=m("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function Jl(e,t,n){let{hass:i}=t,a=e.el,r=i.states[n.entity],o=n.name??r?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",o||"Commande"),a.title=o,e.selector){e.update(i,n.entity,o,s,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!ql(r.state):ji(n.active),c=n.type==="badge"||Et(n,"room-status"),d=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",d),d==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let g=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&g.push(o),!c&&(n.show_state||n.attribute)&&g.push(tt(i,n.entity,n)),P(e.caption,g.join(" ")),e.caption.hidden=!g.length,e.glyph.hidden=n.show_icon===!1,We(e.glyph,i,n.entity,{icon:n.icon});let f=l&&r?.attributes?.rgb_color,p=Array.isArray(f)&&f.length===3&&f.every(Number.isFinite)?"rgb("+f.join(",")+")":void 0,x=n.color||p||(l?t.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",te(x)),Ve(e.glyph,{...n,color:x,show_background:!c&&n.show_background!==!1},i,n.entity);let b=t.card.classList.contains("room")&&n.entity?.startsWith("light.")&&r?.state==="on";Vt(e.glyph,b&&!!p,i.themes?.darkMode,n.icon_outline_color);let h=d==="switch"?{action:"toggle"}:An(n.entity)?ut:Qe;Ct(a,t,n.entity,n,h),s&&(a.disabled=!0),a.dataset.disabled=String(s),s&&ae(a,i,t.root.host,n.entity,{tap_action:Qe,hold_action:Qe,double_tap_action:Qe})}function po(e,t,n){let i=new Set,a=new Map;for(let r of t){let o=n(r,a);if(!o)continue;let s=r.index;i.add(s);let l=e.subs.get(s),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=Ul(e,r),e.subs.set(s,l));let d=a.get(o)||0;co(o,l.el,d),Jl(l,e,r),a.set(o,d+1)}for(let[r,o]of e.subs)i.has(r)||(o.el.remove(),e.subs.delete(r));return e.commands.hidden=!a.get(e.commands),e.badges.hidden=!a.get(e.badges),a}function mo(e,t){let n=e.config,i=t?JSON.stringify([n.entity,n.hide]):"";e.controlKey!==i&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=i,t&&(e.nativeControls=Yt(e.native,{entity:n.entity,controls:"media",hide:n.hide},e.root.host))),e.nativeControls?.update(e.hass),t||(e.native.hidden=!0)}function Ii(e,t){let n=e.config,a=t&&n.media_layout==="aligned"&&n.media_progress===!0&&e.mediaActive?Ut(e.hass.states[n.entity]):null,r=a?.duration!=null?a:null,o=t?null:V(n.progress?.value);e.progress.hidden=!r&&o===null,e.elapsed.hidden=e.total.hidden=!r,r?(P(e.elapsed,Ze(r.position)),P(e.total,Ze(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",Ze(r.position)+" / "+Ze(r.duration))):o!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,o)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=te(n.progress?.color,"var(--accent)"),r?.ticking?e.stopPlayback??=Jt(e.progress,()=>Ii(e,!0)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null)}function go(e,t,n){let i=ro(e,t,n,"room"),a=Wl(t,n),r=Math.max(1,Math.min(6,Math.round(V(t.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),so(i,t,a.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0,uo(i,a.metrics);let o=Je(n,t.secondary,t.entity);st(i.detail,o.text,t.secondary_bold,no),i.detail.hidden=!o.text,Ct(i.detail,i,o.entity,{},o.entity?ut:Qe);let s=t.room_measures_position==="header"&&!a.illustrated&&!o.text&&!a.metrics.some(g=>g.cls==="state");i.metrics.classList.toggle("in-header",s),i.header.classList.toggle("with-metrics",s);let l=po(i,a.buttons,g=>g.type==="badge"||Et(g,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let d=Math.max(0,c-(s?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(o.text?180:156)+d+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,oo(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!a.illustrated&&t.show_icon!==!1),mo(i,!1),Ii(i,!1)}function fo(e,t,n){let i=ro(e,t,n,"panel"),a=t.entity?.startsWith("media_player."),r=!a&&t.variant==="strip"?"strip":"classic";i.card.classList.add(r),i.card.classList.toggle("room-banner",!a&&t.variant==="room_header"),!a&&r==="classic"&&t.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=t,s;if(a){let p=["expanded","aligned"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(p);let x=Dl(n,t);i.mediaActive=x.active;let b=n.states[t.entity]?.attributes.entity_picture,h=p==="classic"||x.active;h?p==="expanded"&&(o={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}}):o={...t,icon:"mdi:speaker",illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!1}};let y=h&&o.illustration?.media_artwork===!0&&typeof b=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(b)&&!/[\x00-\x1f\x7f]/.test(b)?b:"";i.card.classList.toggle("art-tint",!!y),i.card.style.setProperty("--media-image",y?"url("+JSON.stringify(y)+")":"none"),s=[{entity:t.entity,state:x.title,secondary:x.detail,tap_action:t.value_tap_action,slot:1}]}else s=Bl(t,n);let l=!!(o.illustration||o.image);so(i,o,r!=="strip"&&l),i.artButton.hidden=!0,uo(i,s);let c=io(t).filter(p=>He(n,p.visibility,p.entity)),d=a&&c.find(p=>Et(p,"signature-media-open"));d&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=d.index,i.artButton.setAttribute("aria-label",d.name||"Détails"),Ct(i.artButton,i,d.entity,d,ut)):delete i.artButton.dataset.pinIndex,po(i,c,(p,x)=>p===d&&!i.artwork.hidden?null:p.type==="badge"?i.badges:(x.get(i.commands)||0)<3?i.commands:null);let g=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",f=!a&&r==="classic"&&t.variant!=="room_header"?t.subtitle:void 0;oo(i,t.title||(r==="classic"?g:""),!1,f),mo(i,a),Ii(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function Sn(e){let t=Wt.get(e);if(t){Wt.delete(e),lo(t);for(let n of t.rows.values())n.request=null;t.stopPlayback?.(),t.nativeControls?.dispose()}}function J(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function fe(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function D(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&J(i,"class",t),i}function Cn(e,t){let n=D("style");n.textContent=t;let i=D("ha-card");return e.replaceChildren(n,i),i}function En(e,t,n){let i=new Set(be(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let a=[...i],r=xe(t,n,a);r?(e.badge||(e.badge=D("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(r)):e.badge&&(e.badge.remove(),e.badge=void 0),Me(e.host,t,n,a)}var Mn=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en";var ho=`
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
`;var Ln=new WeakMap,Fi=e=>e&&!["unknown","unavailable"].includes(e.state);function Gl(e,t,n,i,a,r=a(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=e.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(t==="hourly"?c.date.getTime()>=o:a(c.date)>=r)).sort((c,d)=>c.date-d.date).slice(0,n),l=s.flatMap(c=>[V(c.temperature),V(c.templow)]).filter(c=>c!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function Xl(e){let t=Cn(e,ho),n=D("div","sw-canvas"),i=D("div","sw-clock"),a=D("time"),r=D("span");i.append(a,r),i.hidden=!0;let o=D("div","sw-current"),s=D("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=D("div"),c=D("div","sw-name"),d=D("div","sw-condition");l.append(c,d);let g=D("button","sw-current-temperature");g.type="button";let f=D("span"),p=D("span","sw-current-unit");g.append(f,p),o.append(s,l,g);let x=D("div","sw-current-metrics"),b=D("div","sw-toolbar"),h=D("div","sw-tabs");J(h,"role","group"),b.appendChild(h);let y=D("div","sw-forecast"),w=D("div","sw-status");J(w,"role","status");let _=D("div","sw-message"),S=D("ha-icon"),k=D("span");J(_,"role","status"),J(S,"aria-hidden","true"),_.append(S,k),_.hidden=!0;let z=D("div","sw-detail");J(z,"aria-live","polite");let E=D("span","sw-detail-title");z.appendChild(E),n.append(i,o,x,b,y,w,_,z),t.appendChild(n);let u={host:t,canvas:n,current:o,currentIcon:s,name:c,condition:d,temperature:g,temperatureValue:f,temperatureUnit:p,metrics:x,toolbar:b,tabs:h,forecast:y,status:w,detail:z,detailTitle:E,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};u.moreInfo=(j,A)=>{j.stopPropagation(),A&&ye(u.hass,e.host,A,{action:"more-info"},j.currentTarget)},g.addEventListener("click",j=>u.moreInfo(j,u.temperatureEntity)),u.stopSubscription=()=>{let j=u.subscription;j&&(j.active=!1,j.unsubscribe&&Promise.resolve(j.unsubscribe()).catch(()=>{}),u.subscription=null)},u.dispose=()=>{u.disposed=!0,u.stopSubscription(),u.connection?.removeEventListener?.("ready",u.retryForecast),clearTimeout(u.clockTimer),document.removeEventListener("visibilitychange",u.visibility),t.remove()},u.scheduleClock=()=>{if(clearTimeout(u.clockTimer),u.disposed||document.hidden)return;let j=u.layout==="strip"?6e4:36e5;u.clockTimer=setTimeout(()=>{u.render(!0),u.scheduleClock()},j-Date.now()%j+20)},u.visibility=()=>{document.hidden||u.render(!0),u.scheduleClock()},document.addEventListener("visibilitychange",u.visibility),u.retryForecast=()=>{u.phase!=="error"||u.disposed||(u.subscriptionKey=null,u.subscribe(),u.render())},u.subscribe=()=>{u.phase==="error"&&u.weather!==u.failedWeather&&(u.subscriptionKey=null);let j=[u.connection,u.entity,u.period,!!Fi(u.weather),u.types.includes(u.period)];if(u.subscriptionKey&&j.every((L,M)=>L===u.subscriptionKey[M]))return;if(u.stopSubscription(),u.subscriptionKey=j,u.phase=Fi(u.weather)?u.types.includes(u.period)?"loading":"unsupported":"unavailable",u.phase==="unavailable"?u.forecasts={}:u.phase==="unsupported"&&delete u.forecasts[u.period],u.phase!=="loading"||!u.connection?.subscribeMessage){u.phase==="loading"&&(u.phase="unavailable");return}let A=u.subscription={active:!0};u.connection.subscribeMessage(L=>{!A.active||u.disposed||(u.forecasts[u.period]=Array.isArray(L.forecast)?L.forecast:[],u.recordInputs=null,u.phase="ready",u.render(!0))},{type:"weather/subscribe_forecast",forecast_type:u.period,entity_id:u.entity}).then(L=>{A.active?A.unsubscribe=L:Promise.resolve(L()).catch(()=>{})}).catch(()=>{!A.active||u.disposed||(u.forecasts[u.period]=[],u.failedWeather=u.weather,u.phase="error",u.render(!0))})},u.readCurrent=j=>{let A=u.weather,L=Fi(A)?j==="condition"?A.state:A.attributes?.[j]:null,M={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[j],F=A?.attributes?.[M]??(j==="humidity"?"%":"");return{value:j==="condition"?L:V(L),unit:F,entity:u.entity}},u.date=(j,A)=>{let L="date|"+A;return u.formatters.has(L)||u.formatters.set(L,new Intl.DateTimeFormat(A==="key"?"en-CA":u.language,{timeZone:u.timeZone,...A==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:A==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(u.hass.locale?.time_format)?{hourCycle:u.hass.locale.time_format==="12"?"h12":"h23"}:{}}:A==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:A==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),u.formatters.get(L).format(j)},u.conditionName=j=>j?u.hass.localize?.("component.weather.entity_component._.state."+j)||u.labels.conditions[j]||j:u.labels.unavailable;let N={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};u.icon=(j,A)=>{J(j,"icon","mdi:"+(N[A]||"weather-cloudy")),j.style.color=["sunny","partlycloudy","clear-night"].includes(A)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(A)?"var(--sw-rain)":"var(--sw-cloud)"};let v={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return u.render=(j=!1)=>{if(u.disposed)return;let A=new Date,L=u.layout==="strip"&&u.options.message_entity?u.hass.states[u.options.message_entity]?.state?.trim():"",M=L&&L!=="unknown"&&L!=="unavailable"?L:"",F=[qn(u.hass,u.entity),M,u.optionsKey,u.weather,u.language,u.numberFormat,u.timeZone,u.hass.locale?.time_format,u.hass.config?.unit_system?.temperature,u.forecasts[u.period],u.period,u.phase,u.selected,Math.floor(A.getTime()/36e5)];if(!j&&u.inputs&&F.length===u.inputs.length&&F.every((O,R)=>O===u.inputs[R]))return;if(u.inputs=F,n.classList.toggle("message-slot",u.layout==="strip"&&!!u.options.message_entity),_.hidden=!M,fe(k,M),M){_.title=M;let R=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(M)?"mdi:cake-variant-outline":"mdi:message-text-outline";S.icon!==R&&(S.icon=R)}i.hidden=u.layout!=="strip",i.hidden||(fe(a,u.date(A,"hour")),a.dateTime=A.toISOString(),fe(r,u.date(A,"shortdate")));let T=u.layout!=="strip"&&(u.options.show_current??u.layout==="summary");if(u.current.hidden=!T,n.style.height=u.layout==="strip"&&Number.isFinite(u.options.strip_height)?u.options.strip_height+"px":"",J(n,"data-layout",u.layout),J(n,"aria-label",u.options.name||u.configName||u.labels.weather),T){let O=u.readCurrent("temperature"),R=u.readCurrent("condition");fe(u.name,u.options.name||u.configName||u.weather?.attributes?.friendly_name||u.labels.weather),fe(u.condition,u.conditionName(R.value)),u.icon(u.currentIcon,R.value),fe(u.temperatureValue,O.value===null?"—":Oe(u.hass,O.value,O.entity)),fe(u.temperatureUnit,O.value===null?"":O.unit),u.temperatureEntity=O.entity,J(u.temperature,"aria-label",u.labels.temperature+" · "+u.temperatureValue.textContent+" "+u.temperatureUnit.textContent)}let I=new Set(["humidity","wind_speed"]),H=[...I].join("|");Object.entries(u.metricNodes).forEach(([O,R])=>{R.el.hidden=!T||!I.has(O)});for(let O of I){let R=u.metricNodes[O];if(!R){let oe=D("button","sw-metric");oe.type="button";let ge=D("ha-icon");J(ge,"icon","mdi:"+v[O]),J(ge,"aria-hidden","true");let ue=D("span");oe.append(ge,ue),u.metrics.appendChild(oe),R=u.metricNodes[O]={el:oe,value:ue},oe.addEventListener("click",pe=>u.moreInfo(pe,R.entity))}let K=u.readCurrent(O);R.el.hidden=!T||K.value===null,R.entity=K.entity,fe(R.value,typeof K.value=="string"?K.value:(K.value===null?"—":Oe(u.hass,K.value,K.entity))+(K.value===null||!K.unit?"":" "+K.unit)),J(R.el,"aria-label",u.labels[O]+" · "+R.value.textContent),J(R.el,"title",u.labels[O]),u.metricOrder!==H&&u.metrics.appendChild(R.el)}u.metricOrder=H,u.metrics.hidden=!T||!Object.values(u.metricNodes).some(O=>!O.el.hidden);for(let[O,R]of Object.entries(u.tabNodes))R.hidden=u.layout!=="summary"||!u.types.includes(O);for(let O of u.types){if(!u.tabNodes[O]){let K=D("button","sw-tab");K.type="button",u.tabs.appendChild(K),u.tabNodes[O]=K,K.addEventListener("click",oe=>{oe.stopPropagation(),u.period!==O&&(u.period=O,u.selected=0,u.selectedDate=null,u.subscribe(),u.render(!0))})}let R=u.tabNodes[O];fe(R,u.labels[O]),J(R,"aria-pressed",u.period===O),R.hidden=u.layout!=="summary"}u.tabs.hidden=u.layout!=="summary"||u.types.length<2,u.toolbar.hidden=u.tabs.hidden,J(u.tabs,"aria-label",u.labels.forecast);let B=u.weather?.attributes?.temperature_unit||u.hass.config?.unit_system?.temperature||"",W=u.date(A,"key"),ne=M?Math.min(u.count,2):u.count,se=[u.forecasts[u.period],u.period,u.timeZone,ne,Math.floor(A.getTime()/36e5),["loading","ready"].includes(u.phase)];if(!u.recordInputs||se.some((O,R)=>O!==u.recordInputs[R])){let O=se[5]?u.forecasts[u.period]||[]:[];u.recordCache=Gl(O,u.period,ne,A,R=>u.date(R,"key"),W),u.recordInputs=se}let{records:G,minimum:ce,maximum:re}=u.recordCache;if(u.selectedDate){let O=G.findIndex(R=>R.datetime===u.selectedDate);u.selected=O<0?0:O}u.selected=Math.min(u.selected,Math.max(0,G.length-1)),u.selectedDate=G[u.selected]?.datetime||null,u.records=G;let Y=re-ce;if(G.forEach((O,R)=>{let K=u.entries[R];if(!K){let he=D("button","sw-entry");he.type="button";let Fe=D("span","sw-entry-label"),C=D("ha-icon","sw-entry-icon");J(C,"aria-hidden","true");let q=D("span","sw-high"),Q=D("span","sw-low"),ee=D("span","sw-range"),me=D("span","sw-range-fill"),Se=D("span","sw-range-point");J(ee,"aria-hidden","true"),ee.append(me,Se),he.append(Fe,C,q,Q,ee),u.forecast.appendChild(he),K=u.entries[R]={el:he,label:Fe,icon:C,high:q,low:Q,range:ee,fill:me,point:Se},he.addEventListener("click",Ne=>{Ne.stopPropagation(),u.selected=R,u.selectedDate=u.records[R]?.datetime,u.render(!0),u.layout==="strip"&&u.moreInfo(Ne,u.entity)})}let oe=V(O.temperature),ge=V(O.templow),ue=u.date(O.date,"key")===W?u.labels.today:u.date(O.date,"day"),pe=u.period==="hourly"?u.date(O.date,"hour"):ue+(u.period==="twice_daily"?`
`+(O.is_daytime===!1?u.labels.night:u.labels.day):"");fe(K.label,pe),u.icon(K.icon,O.condition),fe(K.high,oe===null?"—":Oe(u.hass,oe,u.entity)+"°"),fe(K.low,u.period==="hourly"?"":ge===null?"—":Oe(u.hass,ge,u.entity)+"°"),K.low.hidden=u.period==="hourly"&&u.layout!=="ranges",K.el.hidden=!1;let X=oe!==null&&ge!==null&&oe!==ge;K.fill.hidden=!X,K.point.hidden=X||oe===null,K.fill.style.left=(Math.min(oe??0,ge??0)-ce)/Y*100+"%",K.fill.style.width=Math.abs((oe??0)-(ge??0))/Y*100+"%",K.point.style.left=((oe??0)-ce)/Y*100+"%",J(K.el,"aria-pressed",R===u.selected),J(K.el,"aria-label",u.date(O.date,"full")+(u.period==="hourly"?" "+u.date(O.date,"hour"):u.period==="twice_daily"?" "+(O.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(O.condition)+" · "+u.labels.maximum+" "+K.high.textContent+(u.period==="hourly"?"":" · "+u.labels.minimum+" "+K.low.textContent)+" "+B)}),u.entries.slice(G.length).forEach(O=>{O.el.hidden=!0}),u.forecast.hidden=!G.length,u.status.hidden=!!G.length,fe(u.status,u.labels[u.phase]||u.labels.empty),u.detail.hidden=u.layout==="strip"||u.options.show_details===!1||!G.length,G.length){let O=G[u.selected];fe(u.detailTitle,(u.period==="hourly"?u.date(O.date,"hour"):u.date(O.date,"full"))+(u.period==="twice_daily"?" · "+(O.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(O.condition));let R={precipitation_probability:{icon:"water-outline",unit:"%",name:u.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:u.weather?.attributes?.precipitation_unit||"",name:u.labels.precipitation},wind_speed:{icon:"weather-windy",unit:u.weather?.attributes?.wind_speed_unit||"",name:u.labels.wind_speed}};for(let[K,oe]of Object.entries(R)){let ge=u.detailNodes[K];if(!ge){let pe=D("span","sw-detail-metric"),X=D("ha-icon"),he=D("span");J(X,"icon","mdi:"+oe.icon),J(X,"aria-hidden","true"),pe.append(X,he),z.appendChild(pe),ge=u.detailNodes[K]={el:pe,value:he}}let ue=V(O[K]);ge.el.hidden=ue===null,fe(ge.value,(ue===null?"—":Oe(u.hass,O[K]))+(ue===null||!oe.unit?"":" "+oe.unit)),J(ge.el,"aria-label",oe.name+" · "+ge.value.textContent),J(ge.el,"title",oe.name)}}},u}function bo(e){Ln.get(e)?.dispose(),Ln.delete(e)}function xo(e,t,n){let i=Ln.get(e),a=!i;i||(i=Xl(e),Ln.set(e,i));let r=i.layout;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,V(i.options.count)??(i.layout==="strip"?3:6))));let o=Mn(n),s=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[o,s,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=o,i.numberFormat=s,i.timeZone=l;let d=o.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let g=i.options.entity||t.entity,f=n.connection;(i.entity!==g||i.connection!==f)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=g,i.connection=f,i.period=null,f?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[g];let p=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,x])=>p&x).map(([x])=>x),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),En(i,n,t),(a||r!==i.layout)&&i.scheduleClock()}var yo=`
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

`;var Nn=new WeakMap;function Yl(e,t){let n=V(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function vo(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let a of e){let r=V(a.lu??a.lc),o=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:t(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function Zl(e,t,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:o=null,calmThreshold:s=0}){let l=vo(e?.[i],z=>Yl(z,r)),c=a?vo(e?.[a],V):[],d=Array(16).fill(0),g=Array.from({length:16},()=>Array(4).fill(0)),f=Array(16).fill(0),p=Array(16).fill(null),x=0,b=0,h=t,y=null,w=null,_=0,S=0;for(;h<n;){for(;x<l.length&&l[x].time<=h;)y=l[x++].value;for(;b<c.length&&c[b].time<=h;)w=c[b++].value;let z=Math.min(n,l[x]?.time??n,c[b]?.time??n),E=z-h;if(!a||w!==null&&w>=0){if(a&&w<=s)_+=E;else if(y!==null){let u=Math.round(y/22.5)%16;if(d[u]+=E,S+=E,a&&E>0&&(f[u]+=w*E,p[u]=Math.max(p[u]??w,w),o!==null)){let N=w*o;g[u][N<5?0:N<10?1:N<20?2:3]+=E}}}h=z}let k=S?d.indexOf(Math.max(...d)):null;return{bins:d,speedBins:g,speedTotals:f,speedMaxima:p,wind:S,calm:_,covered:S+_,dominant:k,start:t,end:n}}function Ql(e){let t=Cn(e,yo),n=D("div","swr-card"),i=D("div","swr-toolbar"),a=D("div","swr-tabs");J(a,"role","group"),i.append(a);let r=D("div","swr-chart"),o=D("svg","swr-svg",!0);J(o,"viewBox","0 0 320 320"),J(o,"role","group");for(let A of[39,79,118]){let L=D("circle","swr-grid",!0);J(L,"cx",160),J(L,"cy",160),J(L,"r",A),o.append(L)}let s=D("path","swr-grid",!0);J(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(A,L)=>{let M=D("path","swr-band swr-band-"+L,!0);return J(M,"aria-hidden",!0),o.append(M),M})),c=Array.from({length:16},()=>{let A=D("path","swr-sector",!0);return J(A,"role","button"),o.append(A),A}),d=[[160,22],[298,160],[160,298],[22,160]].map(([A,L])=>{let M=D("text","swr-cardinal",!0);return J(M,"x",A),J(M,"y",L),o.append(M),M}),g=D("div","swr-tooltip");J(g,"role","status"),g.hidden=!0,r.append(o,g);let f=D("div","swr-legend");J(f,"role","img");let p=["< 5","5–10","10–20","≥ 20"].map((A,L)=>{let M=D("div","swr-legend-item"),F=D("span","swr-swatch swr-band-"+L),T=D("span");return J(F,"aria-hidden",!0),fe(T,A),M.append(F,T),f.append(M),T}),x=D("div","swr-legend-unit");fe(x,"km/h"),f.append(x);let b=D("div","swr-status");J(b,"role","status");let h=D("div","swr-footer"),y=D("div"),w=D("div","swr-frequency"),_=D("div","swr-calm"),S=D("div","swr-label"),k=D("div","swr-value");y.append(S,k);let z=D("div","swr-label"),E=D("div","swr-value");w.append(z,E);let u=D("div","swr-label"),N=D("div","swr-value");_.append(u,N),h.append(y,w,_),n.append(i,r,f,b,h),t.append(n);let v={host:t,canvas:n,toolbar:i,tabs:a,chart:r,svg:o,sectors:c,bands:l,cardinals:d,tooltip:g,legend:f,legendLabels:p,status:b,footer:h,dominantLabel:S,dominantValue:k,frequencyLabel:z,frequencyValue:E,calm:_,calmLabel:u,calmValue:N,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};v.clearTimer=()=>{clearTimeout(v.timer),v.timer=null},v.active=()=>!v.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let j=v.active();return v.resize=new ResizeObserver(()=>{let A=v.active();j!==A&&(j=A,A?v.load():v.clearTimer())}),v.resize.observe(t),v.schedule=()=>{if(v.clearTimer(),v.active()&&v.directionEntity&&typeof v.hass.callWS=="function"){let A=v.cache.get(v.period),L=v.retryAt||(A?.loadedAt||Date.now())+v.refresh*1e3,M=v.inFlight?v.refresh*1e3:Math.max(1e3,L-Date.now());v.timer=setTimeout(()=>{v.active()&&v.load()},M)}},v.dispose=()=>{v.disposed=!0,v.generation++,v.clearTimer(),v.cache.clear(),v.resize.disconnect(),v.connection?.removeEventListener?.("ready",v.retryHistory),document.removeEventListener("visibilitychange",v.visibility),t.remove()},v.retryHistory=()=>{v.phase!=="error"||v.disposed||(v.retryAt=0,v.load())},v.visibility=()=>{document.hidden?v.clearTimer():v.active()&&v.load()},document.addEventListener("visibilitychange",v.visibility),n.addEventListener("click",A=>{A.stopPropagation()}),r.addEventListener("click",A=>{c.includes(A.target)||(v.selected=null,v.hovered=null,v.render())}),c.forEach((A,L)=>{let M=()=>{v.hovered=null,v.selected=v.selected===L?null:L,v.render()};A.addEventListener("pointerenter",F=>{F.pointerType!=="touch"&&(v.hovered=L,v.render())}),A.addEventListener("pointerleave",()=>{v.hovered=null,v.render()}),A.addEventListener("click",F=>{F.stopPropagation(),M()}),A.addEventListener("keydown",F=>{F.key==="Enter"||F.key===" "?(F.preventDefault(),F.stopPropagation(),M()):F.key==="Escape"&&(v.selected=null,v.hovered=null,v.render())})}),v.load=async()=>{if(v.clearTimer(),!v.active())return;if(!v.directionEntity||typeof v.hass.callWS!="function"){v.phase="configuration",v.render();return}let A=v.period,L=v.cache.get(A);if(L&&Date.now()-L.loadedAt<v.refresh*1e3){v.phase="ready",v.render(),v.schedule();return}if(v.retryAt>Date.now()){v.render(),v.schedule();return}if(v.inFlight){v.schedule();return}let M=++v.generation,F=Date.now(),T=F-A*36e5;v.inFlight=!0,v.phase=L?"ready":"loading",v.render();try{let I=await v.hass.callWS({type:"history/history_during_period",start_time:new Date(T).toISOString(),end_time:new Date(F).toISOString(),entity_ids:[...new Set([v.directionEntity,v.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(v.disposed||M!==v.generation)return;v.cache.set(A,{data:Zl(I,T,F,v),loadedAt:Date.now()}),v.retryAt=0,v.phase="ready"}catch{if(v.disposed||M!==v.generation)return;v.phase="error",v.retryAt=Date.now()+v.refresh*1e3}finally{!v.disposed&&M===v.generation&&(v.inFlight=!1,v.render(),v.schedule())}},v.format=A=>v.number.format(A),v.duration=(A,L=!1)=>{let M=Math.round(A/6e4);return M<60?v.format(M)+" min":v.format(Math.floor(M/60))+" h"+(M%60?" "+(L?v.format(M%60).padStart(2,v.format(0)):v.format(M%60)+" min"):"")},v.sectorPath=(A,L,M=6)=>{let F=(H,B)=>{let W=(B-90)*Math.PI/180;return[160+H*Math.cos(W),160+H*Math.sin(W)].map(ne=>ne.toFixed(2)).join(" ")},T=A*22.5-9.5,I=A*22.5+9.5;return"M "+F(M,T)+" L "+F(L,T)+" A "+L.toFixed(2)+" "+L.toFixed(2)+" 0 0 1 "+F(L,I)+" L "+F(M,I)+" A "+M.toFixed(2)+" "+M.toFixed(2)+" 0 0 0 "+F(M,T)+" Z"},v.render=()=>{if(v.disposed)return;let A=[v.phase,v.period,v.cache.get(v.period)?.loadedAt,v.selected,v.hovered,v.formatKey,v.inFlight,v.showPeriodButtons].join("|");if(v.renderKey===A)return;v.renderKey=A,i.hidden=!v.showPeriodButtons,fe(S,v.labels.dominant),fe(z,v.labels.frequency),fe(u,v.labels.calmShort),_.hidden=!v.speedEntity,J(h,"data-has-calm",!!v.speedEntity),J(a,"aria-label",v.labels.period),J(o,"aria-label",v.labels.rose),[1,24,168].forEach((H,B)=>{let W=v.tabNodes[B];W||(W=D("button","swr-tab"),W.type="button",a.append(W),v.tabNodes[B]=W,W.addEventListener("click",ne=>{ne.stopPropagation(),v.period!==H&&(v.period=H,v.selected=null,v.hovered=null,v.generation++,v.inFlight=!1,v.retryAt=0,v.load())})),fe(W,v.labels.tabs[B]),J(W,"aria-pressed",v.period===H)}),d.forEach((H,B)=>fe(H,v.labels.cardinals[B]));let L=v.cache.get(v.period),M=L?.data,F=v.phase==="ready"&&M?.wind>0;r.hidden=!F,b.hidden=F,g.hidden=!0;let T=F&&v.speedEntity&&v.speedFactor!==null;if(f.hidden=!T,J(o,"data-speed-bands",!!T),J(f,"aria-label",v.labels.speedBands),J(n,"aria-busy",!!v.inFlight),fe(b,v.phase==="ready"?M?.calm>0?v.labels.calm:v.labels.empty:v.labels[v.phase]||v.labels.loading),fe(k,F?v.labels.directions[M.dominant]:v.phase==="ready"&&M?.calm>0?v.labels.calmShort:"—"),fe(E,F?v.format(M.bins[M.dominant]/M.wind*100)+" %":"—"),fe(N,v.speedEntity&&v.phase==="ready"&&M?.covered>0?v.duration(M.calm,!0):"—"),J(h,"title",M&&v.phase==="ready"?v.labels.coverage+" "+v.duration(M.covered)+" / "+v.duration(M.end-M.start)+(v.speedEntity?" · "+v.labels.calmShort+" "+(M.covered>0?v.duration(M.calm):"—"):""):""),J(h,"aria-description",h.getAttribute("title")),!F)return;let I=v.formatKey+"|"+v.speedUnit+"|"+!!T;if(v.chartData!==M||v.chartKey!==I){v.chartData=M,v.chartKey=I;let H=Math.max(...M.bins);v.sectorDetails=c.map((B,W)=>{let ne=M.bins[W],se=ne/M.wind*100,G=v.labels.directions[W]+" · "+v.format(se)+" %",ce=v.speedEntity&&ne?`
`+v.labels.mean+" : "+v.format(M.speedTotals[W]/ne)+(v.speedUnit?" "+v.speedUnit:"")+`
`+v.labels.maximum+" : "+v.format(M.speedMaxima[W])+(v.speedUnit?" "+v.speedUnit:""):"",re=G+" · "+v.duration(ne)+ce,Y=0,O=R=>Math.sqrt(36+13888*R/H);return l[W].forEach((R,K)=>{let oe=T?M.speedBins[W][K]:0;J(R,"d",oe?v.sectorPath(W,O(Y+oe),O(Y)):""),Y+=oe}),J(B,"d",ne?v.sectorPath(W,Math.sqrt(36+13888*ne/H)):""),J(B,"tabindex",ne?0:-1),J(B,"aria-hidden",!ne),J(B,"aria-label",re),ce?G+`
`+v.labels.duration+" : "+v.duration(ne)+ce:re})}c.forEach((H,B)=>{J(H,"aria-pressed",v.selected===B),(v.hovered??v.selected)===B&&M.bins[B]&&(fe(g,v.sectorDetails[B]),g.hidden=!1)})},v}function wo(e){Nn.get(e)?.dispose(),Nn.delete(e)}function _o(e,t,n){let i=Nn.get(e);i||(i=Ql(e),Nn.set(e,i)),i.hass=n;let a=t,r=t.entity,o=a.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,d=a.show_period_buttons!==!1,g=[r,o,s].join("|"),f=i.connection!==n.connection;f&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==g||f)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=g,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!d&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=d;let p=Mn(n),x=p.toLowerCase().startsWith("fr"),b=n.locale?.number_format,h=p+"|"+b;i.formatKey!==h&&(i.number=je(n,1),i.formatKey=h),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let y=g+"|"+c;i.active()?i.loadKey!==y||!i.timer&&!i.inFlight?(i.loadKey=y,i.load()):i.render():i.clearTimer(),En(i,n,t)}var ko=`:host {display:block; min-width:0}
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
`;var Pn=[1,2,3,4,5,6],ec=0;function le(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Bt(e,t){e.textContent!==t&&(e.textContent=t)}function we(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&le(i,"class",t),i}var Oi=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function zo(e,t,n){let i=n/(Oi(e,t)||1);return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i]}function tc(e){let t=e[0],n=e.at(-1),i=`M${t.join(" ")}`;if(e.length===3){let a=e[1],r=Math.min(26,Oi(t,a)*.78,Oi(a,n)*.56),o=zo(a,t,r),s=zo(a,n,r);i+=` L${o.join(" ")} Q${a.join(" ")} ${s.join(" ")}`}return`${i} L${n.join(" ")}`}function nc(e,t){let n=we("g","sf-edge",!0),i=we("defs",void 0,!0),a=we("linearGradient",void 0,!0);le(a,"id",t+"-light");for(let[c,d]of[["0%","0"],["66%",".88"],["100%","1"]]){let g=we("stop","sf-reflection-color",!0);le(g,"offset",c),le(g,"stop-opacity",d),a.appendChild(g)}let r=we("mask",void 0,!0);le(r,"id",t+"-mask"),le(r,"maskUnits","userSpaceOnUse");for(let[c,d]of[["x",0],["y",0],["width","100%"],["height","100%"]])le(r,c,d);let o=we("path","sf-mask-stroke",!0);r.appendChild(o),i.append(a,r);let s=we("path","sf-line",!0),l=we("g","sf-reflections",!0);return le(l,"mask",`url(#${t}-mask)`),n.append(i,s,l),e.appendChild(n),{group:n,line:s,maskStroke:o,pulses:l,gradient:t+"-light",particles:[]}}function Ao(e){let t=we("style");t.textContent=ko;let n=we("ha-card"),i=we("div","sf-canvas");le(i,"role","group");let a=we("svg","sf-wires",!0);le(a,"aria-hidden",!0),i.append(a),n.append(i),e.replaceChildren(t,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o="signature-flow-"+ ++ec,s=f=>{f.key==="Tab"&&le(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",s,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",d=f=>{let p=(f.animation?.currentTime??0)%1e3/1e3;return f.motionDirection<0?1-p:p},g=(f,p)=>{f.animation.currentTime=Math.min((f.motionDirection<0?1-p:p)*1e3,999.9999)};r.updateMotion=f=>{let p=!!(f.direction&&!f.hidden&&f.length&&f.speed),x=r.motionPreference?.matches;if(!p||x){f.particles.forEach(k=>{le(k.flow,"display","none"),x?(k.animation?.cancel(),k.animation=null):k.animation&&k.animation.playState!=="paused"&&k.animation.pause()});return}if(!c||document.hidden){for(let{animation:k}of f.particles)k&&k.playState!=="paused"&&k.pause();return}let b=Math.min(24,Math.max(8,f.length*.6)),h=Math.min(f.demand,Math.max(1,Math.floor(f.length/(b+12)))),y=f.count!==h||f.spacedLength!==f.length,w=f.particles[0]?.animation?d(f.particles[0]):0;for(;f.particles.length<h;){let k=we("g","sf-flow",!0),z=we("rect","sf-reflection",!0);le(z,"fill",`url(#${f.gradient})`),le(z,"y",-2.7),le(z,"height",5.4),le(z,"rx",2.7),k.appendChild(z),k.style.setProperty("offset-path",f.motion),f.pulses.appendChild(k),f.particles.push({flow:k,reflection:z})}let _=f.direction<0?"reverse":"normal",S=f.speed/f.length;f.particles.forEach((k,z)=>{if(le(k.flow,"display",z<h?"inline":"none"),z>=h){k.animation&&k.animation.playState!=="paused"&&k.animation.pause();return}le(k.reflection,"width",b),le(k.reflection,"x",2.7-b);let E=y||!k.animation?(w+z/h)%1:d(k);k.animation?(k.motionDirection!==f.direction||y)&&(k.motionDirection!==f.direction&&k.animation.effect.updateTiming({direction:_}),k.motionDirection=f.direction,g(k,E)):(k.animation=k.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:_}),k.motionDirection=f.direction,k.rate=null,g(k,E)),k.rate!==S&&(k.animation.updatePlaybackRate(S),k.rate=S),k.animation.playState==="paused"&&k.animation.play()}),f.count=h,f.spacedLength=f.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=f=>{typeof requestAnimationFrame=="function"&&((f===void 0?Pn:[f]).forEach(p=>r.fitTargets.add(p)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let p=[...r.fitTargets].filter(h=>!r.nodes[h].el.hidden),x=p.map(h=>r.nodes[h]);r.fitTargets.clear(),x.forEach(h=>{h.number.style.fontSize=""});let b=x.map(h=>{let y=h.number.getBoundingClientRect().width,w=h.value.parentElement.getBoundingClientRect().width-h.unit.getBoundingClientRect().width-2;return y>w&&w>0?parseFloat(getComputedStyle(h.value).fontSize)*w/y:null});x.forEach((h,y)=>{b[y]!==null&&(h.number.style.fontSize=b[y]+"px")}),r.updateLeftConnections(p)})))},r.updateLeftConnections=(f=[1,2,3])=>{if(!r.center)return;let p=f.filter(w=>[1,2,3].includes(w)&&!r.edges[w].hidden&&(w===2||i.classList.contains("sf-narrow")));if(!p.length)return;let{x,y:b}=r.center,h=i.getBoundingClientRect().left;p.map(w=>{let _=r.nodes[w],S=w===2?b:r.center[w],k=(_.unit.textContent?_.unit:_.number).getBoundingClientRect().right,z=Math.min(x-10,k-h+12);return[w,w===2?[[z,b],[x,b]]:[[z,S],[x,S],[x,b]]]}).forEach(([w,_])=>r.route(w,_))},r.draw=()=>{let f=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",f);let p=i.getBoundingClientRect();if(!p.width||!p.height)return;let x=p.width-(f?8:0);i.classList.toggle("sf-narrow",x<460),i.classList.toggle("sf-small",x<352);let b=E=>{let u=r.nodes[E].el.getBoundingClientRect();return{left:u.left-p.left,right:u.right-p.left,top:u.top-p.top,bottom:u.bottom-p.top,cx:(u.left+u.right)/2-p.left,cy:(u.top+u.bottom)/2-p.top}},h=b(1),y=b(3),w=b(5),_=p.width/2,S=p.height*r.middlePosition/100;r.center={x:_,y:S,1:h.cy,3:y.cy},le(a,"viewBox","0 0 "+p.width+" "+p.height);let k=r.route=(E,u)=>{let N=r.edges[E],v=tc(u);if(N.line.getAttribute("d")===v)return;let j=N.length&&N.points?.length===u.length&&N.points.slice(1).every((F,T)=>F[0]===u[T+1][0]&&F[1]===u[T+1][1]),A=N.particles[0],L=j&&A?.animation?(1-d(A))*N.length:null;le(N.line,"d",v),le(N.maskStroke,"d",v);let M='path("'+v+'")';N.motion=M,N.particles.forEach(F=>F.flow.style.setProperty("offset-path",M)),N.length=N.line.getTotalLength(),N.points=u,L!==null&&N.length&&g(A,Math.max(0,Math.min(1,1-L/N.length))),r.updateMotion(N)},z=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!z&&k(1,[[_,h.bottom],[_,S]]),r.updateLeftConnections(),r.edges[5].hidden||k(5,[[_,S],[w.left,S]]),!r.edges[3].hidden&&!z&&k(3,[[_,y.top],[_,S]]);for(let E of[4,6]){if(r.edges[E].hidden)continue;let u=b(E);if(E===4){let N=r.nodes[E],v=Math.max(0,N.label.getBoundingClientRect().top-p.top-u.top),j=Math.max(N.number.getBoundingClientRect().bottom,N.unit.textContent.trim()?N.unit.getBoundingClientRect().bottom:-1/0,N.secondary.textContent.trim()?N.secondary.getBoundingClientRect().bottom:-1/0)-p.top,A=Math.max(0,u.bottom-j-v);k(E,[[u.cx,u.bottom-A],[u.cx,w.top-A]])}else k(E,[[u.cx,u.top],[u.cx,w.bottom]])}r.fitValues(),le(r.junction,"cx",_),le(r.junction,"cy",S)};for(let f of Pn){let p=we("div","sf-node sf-slot-"+f),x=we("span","sf-icon"),b=we("ha-icon");b.setAttribute("aria-hidden","true"),x.appendChild(b),x.appendChild(we("ha-ripple"));let h=we("span","sf-content"),y=we("span","sf-label"),w=we("span","sf-value"),_=we("span"),S=we("span","sf-unit");w.append(_,S);let k=we("span","sf-secondary");for(let z of[p,w,k])z.dataset.pinIndex=String(f);h.append(y,w,k),p.append(x,h),i.appendChild(p),r.nodes[f]={el:p,icon:b,label:y,value:w,number:_,unit:S,secondary:k,iconBox:x},r.edges[f]=nc(a,o+"-"+f)}return r.junction=we("circle","sf-junction",!0),le(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(f=>{let{intersectionRect:p}=f.at(-1),x=p.width>0&&p.height>0;c!==x&&(c=x,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",s,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(f=>f.particles.forEach(p=>p.animation?.cancel()))},r}var $i=(e,t,n)=>Math.min(n,Math.max(t,e)),jn=new WeakMap,Eo=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function ic(e,t){if(typeof e!="string")return;if(Eo.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function So(e,t,n,i,a){let r=n[i],o=ic(r,a),s=o&&e.states?.[o],l=typeof r=="string"&&Eo.test(r.trim()),c=i==="primary"?t.primary_unit:void 0,d,g="";if(l){let f=V(s?.state),p=f===null?null:V(f*(V(i==="primary"?t.primary_scale:1)??1));if(p!==null)d=p===f?ke(e,o).value:Oe(e,p,o),g=String(c??s.attributes?.unit_of_measurement??"");else{let x=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),b=(e.locale?.language||e.language||"").startsWith("fr");d=x?i==="primary"?"—":b?"Indisponible":"Unavailable":s.state}}else{let f=t[i];d=String((f&&typeof f=="object"?f.text:f)??"").trim(),d?g=String(c??""):i==="primary"&&(d="—")}return{entity:o,state:s,direct:l,value:d,unit:g}}function ac(e,t,n,i){let a=n.direct?n.state:void 0,r=V(a?.state),o=V(e.primary_scale)??1,s=r===null?null:V(r*o*(e.invert_flow===!0?-1:1)),l=String(e.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,V(e.deadband)??0),d=e.animate===!1||s===null||Math.abs(s)<=c?0:Math.sign(s),g=(S,k)=>V(e.animation?.[S])??V(t.animation?.[S])??k,f=$i(Math.floor(g("max_arrows",5)),1,12),p=Math.max(1,g("reference",1e4)),x=l==="kW"?1e3:l==="MW"?1e6:1,b=Math.min(1,Math.abs(s??0)*x/p),h=1+(f-1)*b,y=i===void 0||Math.abs(h-i)>.6?Math.round(h):i,w=Math.max(1,g("speed",24)),_=d?Math.round(w*(1+1.6*Math.sqrt(b))):w;return{direction:d,demand:$i(y,1,f),speed:_}}function qi(e,t,n,i,a,r){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:a[r+"tap_action"]??o,hold_action:a[r+"hold_action"]??o,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};ae(e,t,n,i,s);let l=Object.values(s).some(c=>(c?.action??c)!=="none");return le(e,"aria-disabled",!l),le(e,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function Co(e,t,n,i){let a=n.alert_manager?.show_badge===!1?null:Kt(t,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==r&&(e.badgeKey=r,e.badge?.remove(),e.badge=a&&xe(t,n,i),e.badge&&e.iconBox.append(e.badge))}function Mo(e,t,n,i=t){let a=jn.get(e);(!a||a.host.parentNode!==e)&&(Wi(e),a=Ao(e),jn.set(e,a));let r=a.hass,o=a.config===t&&a.original===i&&r&&r.language===n.language&&gt(r,n)&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=t,a.original=i,a.hass=n;let s=t.slots||{},l=b=>!!(s[b]&&s[b].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),d=l(1)||l(4),g=l(3)||l(6),f=d===g?50:d?75:25,p=$i(V(t.height)??310,280,600),x=!a.drawn||f!==a.middlePosition||p!==a.height;a.middlePosition=f,a.height=p,a.host.style.setProperty("--sf-full-height",p+"px"),le(a.host,"data-sf-rows",1+Number(d)+Number(g)),a.canvas.style.setProperty("--sf-middle-position",f+"%"),le(a.canvas,"aria-label",t.name||(c?"Flux":"Flows"));for(let b of Pn){let h=a.nodes[b],y=a.edges[b],w=s[b]||{},_=i.slots?.[b]||w,S=!l(b),k=S||[4,6].includes(b)&&!l(5);if((h.el.hidden!==S||y.hidden!==k)&&(x=!0),h.el.hidden=S,y.hidden=k,le(y.group,"display",k?"none":"inline"),S){y.wasHidden=!0,a.updateMotion(y);continue}if(o&&h.sourceIds&&h.sourceIds.every((T,I)=>n.states?.[T]===h.sourceStates[I])){Co(h,n,t,h.sourceIds);continue}let z=So(n,w,_,"primary",t.entity),E=So(n,w,_,"secondary",t.entity),u=E.value+(E.unit?" "+E.unit:""),N=String(w.name??z.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+b),v=te(w.color,"var(--secondary-text-color, #676767)"),j=w.icon||z.state?.attributes?.icon||"mdi:flash",A=ac(w,t,z,y.demand),L=y.wasHidden!==k||y.direction!==A.direction||y.speed!==A.speed||y.demand!==A.demand;Object.assign(y,A,{wasHidden:k}),h.el.style.getPropertyValue("--sf-color")!==v&&(h.el.style.setProperty("--sf-color",v),y.group.style.setProperty("--sf-color",v)),(h.number.textContent!==z.value||h.unit.textContent!==(z.unit?" "+z.unit:""))&&a.fitValues(b),b===4&&h.secondary.textContent!==u&&(x=!0),Bt(h.label,N),Bt(h.number,z.value),Bt(h.unit,z.unit?" "+z.unit:""),Bt(h.secondary,u),le(h.secondary,"title",u),le(h.icon,"icon",j),le(y.group,"data-direction",A.direction),L&&a.updateMotion(y);let M=[...new Set([z.entity,E.entity].filter(Boolean))];h.sourceIds=M,h.sourceStates=M.map(T=>n.states?.[T]),Co(h,n,t,M),le(h.el,"aria-label",[N,z.value+(z.unit?" "+z.unit:""),u].filter(Boolean).join(" · ")),le(h.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+N),qi(h.el,n,e.host,z.entity,w,""),qi(h.value,n,e.host,z.entity,w,"primary_");let F=qi(h.secondary,n,e.host,E.entity,w,"secondary_");h.secondary.classList.toggle("sf-detail",!!u&&F),u||le(h.secondary,"tabindex",-1)}Me(a.host,n,t,be(i)),le(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),x&&a.draw(),a.drawn=!0}function Wi(e){jn.get(e)?.dispose(),jn.delete(e)}var Mt=new WeakMap,Tn={action:"more-info"},Lo=Zt+si+`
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
`;function Bi(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function In(e){let t=Mt.get(e);t&&(Mt.delete(e),t.delegated&&nn(e))}function rc(e,t){let n=Mt.get(e);if(n&&n.kind===t)return n;In(e);let i=m("style");i.textContent=Lo;let a=m("ha-card","equipment "+t);return e.replaceChildren(i,a),n={kind:t,card:a,root:e},Mt.set(e,n),n}function oc(e,t,n){let i=be(t);e.badge??=m("span","badge-slot",e.card);let a=xe(n,t,i);e.badge.replaceChildren(...a?[a]:[]),Me(e.card,n,t,i)}function sc(e,t,n){let i=Mt.get(e);if(i?.kind!=="animation"&&(In(e),i={kind:"animation",delegated:!0,root:e},Mt.set(e,i)),i.raw!==t){i.raw=t;let a=[...t.sub_buttons??[]];!a.length&&t.entity?.startsWith("switch.")&&a.push({entity:t.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,o)=>{i.animations[o]&&(a[o]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...t,controls:!1,sub_buttons:a}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=jo(n,t)),tn(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=m("style","",e),i.style.textContent=Lo),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let o=e.querySelector('[data-pin-index="'+(r+1)+'"]');o&&(o.setAttribute("aria-checked",String(a==="hue-animation-stop")),o.disabled=a==="hue-animation-disabled")})}function No(e,t,n){let i=!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||e.entity?.startsWith("scene.")),a=!!e.selection_entity&&!!n?.states?.[e.selection_entity]&&n.states[e.selection_entity].state===(e.name??t?.attributes?.friendly_name)&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on");return{available:i,selected:a}}function lc(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function Po(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function jo(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return Te(e,n,i);let a=e.states?.[n],r=a?.attributes?.brightness;if(t.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let o=(e.language||e.locale?.language||"").startsWith("fr");return a.state==="off"?o?"Éteinte":"Off":Number.isFinite(r)?Po(a)+" %":o?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?Te(e,n):e.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function cc(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function To(e,t,n){let i=m("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let a=t==="light"?Z("mdi:lightbulb"):null;a&&i.append(a);let r=m("span","name",i),o=t==="light"?m("span","state",i):null;return{button:i,name:r,state:o,icon:a,mode:t}}function Io(e,t,n,i){let a=i.states?.[n.entity],{available:r,selected:o}=No(n,a,i),s=n.name??a?.attributes?.friendly_name??n.entity??"";P(e.name,s),e.button.disabled=!r,e.button.setAttribute("aria-label",s);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",lc(n.palette)),e.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:Tn;else{e.state.hidden=n.show_state===!1,P(e.state,jo(i,n));let c=mt(a,!1);e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let d=n.light_reading==="brightness"?a?.state==="on"?te(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=te(n.icon_color,c?"rgb("+c.join(",")+")":d),Vt(e.icon,!!c,i.themes?.darkMode),e.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:Tn}ae(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function dc(e,t,n,i){e.card.setAttribute("role","group"),e.card.setAttribute("aria-label",n.name??Bi(i,"Scènes","Scenes"));let a=n.items??[],r=e.rows??=[];for(;r.length>a.length;)r.pop().button.remove();a.forEach((o,s)=>{let l=r[s];if(!l){l=r[s]=To(e.card,"scene",s+1),l.button.className="scene-choice";let c=m("span","swatch");c.setAttribute("aria-hidden","true"),l.button.prepend(c)}Io(l,t,{selection_entity:n.selection_entity,selection_light:n.selection_light,tap_action:n.tap_action,double_tap_action:n.double_tap_action,hold_action:n.hold_action??Tn,...o},i)})}function uc(e,t,n){let i=m("div","brightness",e),a=m("div","brightness-header",i),r=m("button","preset-main",a),o=Z("mdi:lightbulb");m("span","icon",r).append(o);let s=m("span","name",r),l=m("output","",r),c=m("button","switch",a);c.setAttribute("role","switch"),c.dataset.pinIndex="2",i.classList.toggle("graduated",n);let d=n?it(i,{intervals:20,majorEvery:5,labels:!0}):null,g=d?.input??m("input","solid",i);g.type="range",g.min="0",g.max="100",g.step="1",g.dataset.pinIndex="1";function f(x,b=!1){let h=x==null?"—":x+" %";d?d.paint(x??0,h,b):(b||(g.value=String(x??0)),g.style.setProperty("--brightness",g.value+"%"),g.setAttribute("aria-valuetext",h)),P(l,h)}let p={wrap:i,button:r,name:s,out:l,input:g,icon:o,power:c,paint:f};return c.addEventListener("click",()=>{let x=p.config.entity,b=p.hass.states[x]?.state==="on";ye(p.hass,t,x,{action:"perform-action",perform_action:b?"light.turn_off":"light.turn_on",target:{entity_id:x}},c)}),g.addEventListener("pointerdown",()=>{p.dragging=!0}),g.addEventListener("pointercancel",()=>{p.dragging=!1,Di(p,t,p.config,p.hass)}),g.addEventListener("input",()=>{f(Number(g.value),!0)}),g.addEventListener("change",()=>{p.dragging=!1;let x=cc(p.config.entity,g.value);!g.disabled&&x&&ye(p.hass,t,p.config.entity,x,g)===!1&&Di(p,t,p.config,p.hass)}),g.addEventListener("pointerup",()=>{p.dragging=!1}),g.addEventListener("blur",()=>{p.dragging=!1}),p}function Di(e,t,n,i){e.hass=i,e.config=n;let a=i.states?.[n.entity],r=Po(a),{available:o}=No(n,a,i),s=a?.attributes?.supported_color_modes;e.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(c=>c==="onoff"||c==="unknown"),e.wrap.style.setProperty("--accent",te(n.color)),e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let l=n.name??a?.attributes?.friendly_name??n.entity??"";P(e.name,l),e.power.hidden=n.show_power_switch!==!0,e.power.hidden||(e.power.disabled=!n.entity?.startsWith("light.")||!["on","off"].includes(a?.state),e.power.setAttribute("aria-checked",String(a?.state==="on")),e.power.setAttribute("aria-label",Bi(i,"Marche/arrêt","Power")+" · "+(a?.attributes?.friendly_name||l))),(!e.dragging||e.input.disabled)&&e.paint(r),e.input.setAttribute("aria-label",Bi(i,"Luminosité","Brightness")+" · "+l),ae(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??Tn})}function Fo(e,t,n){let i=t.mode||"light";if(i==="animation"){sc(e,t,n);return}let a=i==="brightness"&&t.brightness_style==="graduated",r=rc(e,"hue-"+i+(a?" graduated-control":"")),o=e.host;i==="brightness"?(r.control??=uc(r.card,o,a),Di(r.control,o,t,n)):i==="scene_grid"?dc(r,o,t,n):(r.tile??=To(r.card,i==="scene"?"scene":"light"),Io(r.tile,o,t,n)),oc(r,t,n)}var Fn=new WeakMap,Oo=new WeakMap,qo=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function Ri(e){return Array.isArray(e)?e.map(Ri):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,Ri(e[t])])):e}function pc(e,t,n){let i=new Map;for(let a of Array.isArray(e.rules)?e.rules:[]){if(!a||a.enabled===!1||!qo(a.users,t)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:o,users:s,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let d=JSON.stringify(Ri(c));i.has(d)||i.set(d,c)}return i}function Vi(e,t){let n=Fn.get(e);n&&(Fn.delete(e),n.session?.remove(n,t))}function $o(e){Vi(e,!1)}function Wo(e,t,n){let i=t?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,o=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!a||!o||!qo(i.users,a)){Vi(e,!0);return}let s=Fn.get(e);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.options===i){s.config=t,s.hass=n;return}let l=pc(i,a,r),c=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.signature===c){Object.assign(s,{config:t,options:i,hass:n});return}Vi(e,!0);let d={host:e,hass:n,config:t,options:i,user:a,admin:r,connection:o,signature:c};if(Fn.set(e,d),!l.size)return;let g=Oo.get(o);g||Oo.set(o,g=new Map);let f=JSON.stringify([a,c]),p=g.get(f);if(!p){let x=e.ownerDocument?.defaultView||window;p=Ta(o,a,[...l.values()],x,()=>{g.get(f)===p&&g.delete(f)}),g.set(f,p)}d.session=p,p.add(d),p.start(d)}var mc={compact:tn,square:Sr,thermostat:La,cover:Ya,humidifier:nr,printer:gr,gauge:vr,details:kr,activities:Ir,room:go,panel:fo,header:Xr,navigation:Yr,weather:xo,wind_rose:_o,flow:Mo,hue:Fo,schedule:Ja},gc={compact:nn,thermostat:Na,cover:Za,humidifier:ir,printer:fr,activities:Tr,room:Sn,panel:Sn,header:kn,navigation:kn,weather:bo,wind_rose:wo,flow:Wi,hue:In,schedule:Ga},fc=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function hc(e,t){let n=["header","navigation"].includes(t)?Mi(e):void 0,i=new Set([...be(e),...Ht(e,n)]),a=new Set,r=!1;function o(s){if(!(!s||typeof s!="object")){s.condition==="location"&&(r=!0),s.condition==="screen"&&typeof s.media_query=="string"&&a.add(s.media_query);for(let[l,c]of Object.entries(s))["pin","reactions"].includes(l)||(fc(c)?i.add(c):typeof c=="object"&&o(c))}}return o(e),{ids:[...i],queries:a,location:r}}var Hi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static async getConfigElement(){return await import("./ha-signature-editor.js?v=6761b119163393de"),document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return ea(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;ta(t,n),t=Qi(t,n),this._stop(),this._config=t,this._styles=[],this._fields=Br(t,this._styles),this._watch=hc(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;if(t==="compact"&&this._config?.compact_mode==="metrics")return 2;if(t==="humidifier")return this._config?.light_entity?4:2;if(t==="hue"&&this._config?.mode==="scene_grid")return Math.max(1,Math.ceil((this._config.items?.length??0)/2));if(t==="printer"){let n=this._config??{},{pause:i,resume:a,stop:r}=qt(this._hass?.entities,n.entity);return 1+(n.camera_entity?4:0)+(n.progress_entity||n.remaining_time_entity||n.end_time_entity||n.layer_entity||n.total_layers_entity||n.stage_entity||n.filament_weight_entity?1:0)+(n.nozzle_entity||n.bed_entity||n.chamber_entity?2:0)+Math.ceil((n.ams_tray_entities?.length??0)/2)+(n.pause_action||n.resume_action||n.stop_action||!n.camera_entity&&n.light_entity||i||a||r?1:0)+(n.sections?.length??0)}return t==="thermostat"?(this._config?.variant==="dial"?4:2)+(this._config?.mode_buttons?.length?1:0):t==="gauge"?4+(this._config?.sections?.length??0):t==="schedule"?9:t==="details"?1+(this._config?.sections?.length??0):t==="cover"?this._config?.variant==="illustrated"?4:2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return na(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),$o(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],gc[this.constructor.kind]?.(this.shadowRoot),pi(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){this._stop(),this._connection=t.connection,this._templates=Dr(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()},t.entities),this._templateChanged=!0;let s=()=>{this._dirty=!0,this._schedule()};this._listeners.push(ca(this._config,t.connection,s));for(let l of this._watch.queries){let c=matchMedia(l);c.addEventListener("change",s),this._listeners.push(()=>c.removeEventListener("change",s))}}if(!r&&i?.entities!==t.entities&&this._templates.refreshPrecision?.(t.entities),Wa(this,this._config,t),Wo(this,this._config,t),!r&&!a&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&gt(i,t)&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(s=>t.states[s]===i.states[s])&&(n!=="printer"||Object.values(qt(t.entities,this._renderConfig?.entity)).every(s=>t.states[s]===i.states[s])))return;let o=Or(this._styles,t);(this._templateChanged||o)&&(this._templateChanged=!1,this._renderConfig=this._fields.length||this._styles.length?structuredClone(this._templates.config):this._config,qr(this._renderConfig,this._styles),this._fields.length&&Gn(this._config,this._renderConfig)),this._last=t,mc[n](this.shadowRoot,this._renderConfig,t,this._config)}},Bo=window.customCards??=[],Do=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,a]]of Object.entries(Bn)){let r=Dn(e);customElements.get(r)||customElements.define(r,class extends Hi{static kind=e}),Bo.some(o=>o.type===r)||Bo.push({type:r,get name(){return"Signature "+(Do()?t:n)},get description(){return Do()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
