/*! Signature Cards v6.30.1 | GPL-3.0-only */
var eo={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},Et=new Map;function Ce(e,t,n=0){let i=e.locale?.number_format,a=i==="system"?void 0:eo[i]??e.locale?.language??e.language,r=i!=="none",o=[a,r,n,t].join("|"),s=Et.get(o);return s||(s=new Intl.NumberFormat(a,{minimumFractionDigits:n,maximumFractionDigits:t,useGrouping:r,signDisplay:"negative"}),Et.size>=48&&Et.clear(),Et.set(o,s)),s}function bn(e,t){let n=e.states?.[t]?.attributes,i=e.entities?.[t]?.display_precision??n?.display_precision??n?.suggested_display_precision;return Number.isInteger(i)&&i>=0&&i<=20?i:void 0}function Se(e,t,n,i){let a=bn(e,n);if(a!=null)return Ce(e,a,a).format(t);let r=Math.min(20,String(t).split(/[eE]/)[0].split(".")[1]?.length??0);return Ce(e,i??20,i==null?r:0).format(t)}var Ci={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function X(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(Ci,i)?`var(--${i}-color, ${Ci[i]})`:globalThis.CSS?.supports("color",n)?n:t}function D(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Ei(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,a=>a+a).join("")),t.match(/../g).map(a=>Number.parseInt(a,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}function to(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=[];for(let o of e.values){let s=D(o?.value),l=Ei(o?.color);s!==null&&l&&n.push({at:s,rgb:l})}if(!n.length)return null;n.sort((o,s)=>o.at-s.at);let i=D(t);if(i===null)return"var(--secondary-text-color, #888)";let a=o=>`rgb(${o.join(", ")})`,r=n[0];for(let o of n.slice(1)){if(i<=o.at){if(e.transition==="hard"||i<=r.at)return a(r.rgb);let s=(i-r.at)/(o.at-r.at);return a(r.rgb.map((l,c)=>Math.round(l+s*(o.rgb[c]-l))))}r=o}return a(r.rgb)}function Mi(e,t){let n=t==="compact"||t==="hue"&&e.mode==="animation",i=e.icon_opacity_unavailable,a=i===.4||i==="0.4",r=n&&e.value_style==="button"&&e.value_background===!1,o=n&&e.secondary_swatch_attribute==="color"&&e.secondary_swatch_empty_attribute==="empty";if(!a&&!r&&!o&&!(n&&Object.hasOwn(e,"icon_rgb_outline")))return e;let s={...e};return a&&(s.dim_unavailable_icon??=!0,delete s.icon_opacity_unavailable),r&&(s.value_style="button_flat",delete s.value_background),o&&(s.show_spool_color??=!0,delete s.secondary_swatch_attribute,delete s.secondary_swatch_empty_attribute),n&&delete s.icon_rgb_outline,s}function Le(e,t,n,i){let a=n.states?.[i],r=t.color_thresholds,s=n.states?.[r?.entity||i]?.state,l=to(r,s),c=X(t.color),u=l||X(t.background||t.color);e.style.color=l||X(t.icon_color,c),e.style.backgroundColor=l&&r.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${u} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let m=!a||["unknown","unavailable"].includes(a.state),h=D(t.icon_opacity);i&&m&&(t.dim_unavailable_icon===!0?h=.4:t.dim_unavailable_icon==null&&(h=D(t.icon_opacity_unavailable)??h)),e.style.opacity=h===null?"":String(Math.max(0,Math.min(1,h)))}function Mt(e){let t=e?.attributes?.supported_color_modes;return Array.isArray(t)&&t.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function Qe(e,t=!0){let n=e?.attributes?.rgb_color;return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!t||Mt(e))?n:void 0}function xn(e,t){let n=r=>r.reduce((o,s,l)=>{let c=s/255,u=c<=.04045?c/12.92:((c+.055)/1.055)**2.4;return o+u*[.2126,.7152,.0722][l]},0),i=n(e);return(t==null?[255,28]:[t?28:255]).some(r=>{let o=n(e.map(s=>s*.16+r*.84));return(Math.max(i,o)+.05)/(Math.min(i,o)+.05)<3.05})}function Lt(e,t,n,i){let a=t&&Ei(e.style.color),r=!!(a&&xn(a,n)),o=X(i,r?"var(--secondary-text-color,#5f6368)":"");e.style.stroke=o,e.style.strokeWidth=o?"1.5px":"",e.style.paintOrder=o?"stroke fill":"",e.toggleAttribute("data-low-contrast",r)}var vn={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],gauge:["Jauge","Gauge","Mesure en lecture seule sur un cadran gradué.","Read-only measurement on a graduated dial."],details:["Détails","Details","Mesures et états en sections, avec des détails repliables.","Readings and states in sections, with collapsible details."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],printer:["Imprimante 3D","3D Printer","Caméra, progression, températures et filaments AMS.","Camera, progress, temperatures, and AMS filaments."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},wn=e=>"signature-"+e.replaceAll("_","-"),no=new Map(Object.keys(vn).map(e=>["custom:"+wn(e),e])),Re=e=>no.get(e?.type),yn={thermostat:"climate",cover:"cover",humidifier:"humidifier",printer:"sensor"},Pe=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),Je={temperature_entity:"room-temperature",humidity_entity:"room-humidity"};function Li(e,t){if(e=Mi(e,t),t!=="room"||!Object.keys(Je).some(i=>Object.hasOwn(e,i)))return e;let n={...e,sub_buttons:[...e.sub_buttons??[]]};for(let[i,a]of Object.entries(Je))Pe(e[i])&&!n.sub_buttons.some(r=>String(r?.css_class??"").split(/\s+/).includes(a))&&n.sub_buttons.push({entity:e[i],css_class:a}),delete n[i];return n}function Ni(e,t,n=[],i=[]){let a=t?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(Pe),o=c=>r.find(u=>u.startsWith(c+".")),s=c=>r.find(u=>a[u]?.attributes?.device_class===c),l=c=>c?{entity:c}:{};if(e==="printer")return l(r.find(c=>c.startsWith("sensor.")&&/_print_status$/.test(c)));if(yn[e])return l(o(yn[e]));switch(e){case"compact":return l(n.find(Pe)??o("sensor")??r[0]);case"gauge":return l(r.find(c=>{let u=a[c]?.state;return typeof u=="string"&&u.trim()&&Number.isFinite(Number(u))})??o("sensor")??r[0]);case"details":{let c=o("sensor")??r[0];return c?{sections:[{items:[{entity:c}]}]}:{}}case"square":case"panel":return l(o("sensor")??r[0]);case"room":{let c=[];for(let u of["temperature","humidity"]){let m=s(u);m&&c.push({entity:m,css_class:Je[u+"_entity"]})}return{sub_buttons:c}}case"activities":{let c=o("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(o("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=s("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(o("light"))}}function io(e){return e?.entity?Pe(e.entity):!!(e?.name&&e.tap_action)}function Pi(e,t=Re(e)){let n=Re(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!Pe(e.entity))throw Error("Signature Cards: invalid entity.");let i=yn[n];if(i&&e.entity&&!e.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="humidifier"&&e.light_entity&&(!Pe(e.light_entity)||!e.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(n==="printer"){for(let[a,r]of[["camera_entity",/^(camera|image)\.[a-z0-9_]+$/],["light_entity",/^light\.[a-z0-9_]+$/]])if(e[a]&&!r.test(e[a]))throw Error(`Signature Cards: invalid printer ${a}.`);if(e.ams_tray_entities!=null&&(!Array.isArray(e.ams_tray_entities)||!e.ams_tray_entities.every(Pe)))throw Error("Signature Cards: AMS trays must be a list of entities.")}if(["thermostat","cover"].includes(n)&&e.automation_entity&&!Pe(e.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(n==="thermostat"){if(e.mode_entity&&!Pe(e.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(e.climate_controls!=null&&typeof e.climate_controls!="boolean")throw Error("Signature Cards: climate controls must be a boolean.");if(e.mode_buttons!=null&&(!Array.isArray(e.mode_buttons)||e.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(n==="gauge"){let{min:a=0,max:r=100,information:o,badge:s}=e;if(!Number.isFinite(a)||!Number.isFinite(r)||r<=a||!Number.isFinite(r-a))throw Error("Signature Cards: gauge bounds must be finite numbers, with the maximum greater than the minimum.");if(o!=null&&(!Array.isArray(o)||o.length>3||o.some(l=>!Pe(l?.entity))))throw Error("Signature Cards: a gauge accepts up to three secondary readings with an entity.");if(s?.entity&&!Pe(s.entity))throw Error("Signature Cards: invalid gauge badge entity.")}if(["gauge","details","printer"].includes(n)&&e.sections!=null&&(!Array.isArray(e.sections)||e.sections.some(a=>!Array.isArray(a?.items)||a.collapsible&&!a.name||a.items.some(r=>!io(r)))))throw Error("Signature Cards: sections require reading entities or named actions.");if(e.range){let{entity:a,min:r,max:o,step:s=1,end_value:l}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,o,s].every(Number.isFinite)||s<=0||r>=o||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((o-r)/s)))throw Error("Signature Cards: invalid range control.")}if(n==="hue"&&e.mode==="scene_grid"&&e.items!=null&&(!Array.isArray(e.items)||e.items.some(a=>!/^scene\.[a-z0-9_]+$/.test(a?.entity))))throw Error("Signature Cards: each Hue grid item needs a scene entity.");if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(a=>!Pe(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function Ti(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(e)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:["gauge","details","printer"].includes(e)?{columns:12,rows:"auto",min_columns:4,min_rows:1}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:e==="panel"&&t.variant==="room_header"&&!t.entity?.startsWith("media_player.")?{columns:"full",rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.compact_mode==="metrics"||t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||e==="activities"||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var ao=/^[a-z0-9_]+\.[a-z0-9_]+$/,ro=/^(entity|entity_id|entities|entity_ids|primary|secondary|value_secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,oo={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},so={active:"mdi:exclamation",pending:"mdi:clock-outline"},lo={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},zn="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",An=new WeakMap,ji=new WeakMap,_n=new WeakMap;function Cn(e){return typeof e=="string"&&ao.test(e)}function de(e){if(!e||typeof e!="object")return[];let t=An.get(e);if(t)return t;let n=new Set;function i(r){Cn(r)&&n.add(r)}function a(r,o){if(typeof r=="string"){if(ro.test(o)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let s of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(r))for(let s of r)a(s,o);else if(r&&typeof r=="object")for(let[s,l]of Object.entries(r))if(s==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(s)||a(l,s)}return i(e.entity),a(e,""),t=Object.freeze([...n]),An.set(e,t),t}function Sn(e,t){let n=e?.sensors?.[t];return Cn(n)?n:oo[t]}function gt(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function Nt(e,t){let n=e?.alert_manager,i=Re(e),a=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),r=a?a.map(s=>gt(n,s?.alert_manager)):[];(!a||i==="header")&&r.push(n);let o=new Set;for(let s of r)s!==!1&&(o.add(Sn(s,"active")),o.add(Sn(s,"pending")));return[...o]}var Ii={records:new Map,truncated:!1};function co(e,t,n){let i=t.states?.[n],a=e.get(n);if(!i)return e.delete(n),Ii;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return e.delete(n),Ii;let o=i.attributes?.alerts_revision;if(o!=null&&a?.revision===o&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let m of l){if(typeof m?.id!="string"||!Cn(m.entity_id))continue;let[h,p]=m.id.split(":");if(!h||!p)continue;let x=h==="rule"?null:h,b={id:m.id,pack:x,rule:x?null:p},g=s.get(m.entity_id);g?g.push(b):s.set(m.entity_id,[b])}let c=Number(i.attributes?.alerts_omitted)>0,u={records:s,truncated:c};return e.set(n,{source:i,revision:o,count:r,index:u}),u}function kn(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function uo(e,t,n,i){let a=kn(n?.entities,t);if(a?.exclude===!0)return null;let r=null;for(let l of e){if(Array.isArray(a?.exclude)&&a.exclude.includes(l.pack??l.rule))continue;let c,u;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(a?.packs||{},l.pack))continue;c=kn(n?.packs,l.pack),u=kn(a?.packs,l.pack)}let m=[u,a,c,n];i==="pending"&&m.find(h=>h?.ignore_pending!=null)?.ignore_pending===!0||(!r||l.id<r.record.id)&&(r={record:l,policies:m})}if(!r)return null;let o=lo[i],s=so[i];for(let l of r.policies.reverse()){o=X(l?.colors?.[i],o);let c=l?.icons?.[i];typeof c=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(c)&&(s=c)}return{id:r.record.id,entity:t,state:i,icon:s,color:o}}function Pt(e,t,n=de(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let a=e.connection||e,r=ji.get(a);r||ji.set(a,r=new Map);let o=!1;for(let s of["active","pending"]){let l=co(r,e,Sn(i,s));o||=l.truncated;for(let c of n){let u=l.records.get(c);if(!u)continue;let m=uo(u,c,i,s);if(m)return{...m,truncated:o}}}return null}function ue(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=Pt(e,t,n);if(!i)return null;let a=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",r),o.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${zn})`,o.style.boxShadow=`0 0 0 2px ${zn}`,o.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function _e(e,t,n,i){let a=n?.alert_manager?.color_card===!0?Pt(t,n,i):null,r=_n.get(e);if(!a){r&&e.style.backgroundColor===r.applied&&(e.style.backgroundColor=r.original),_n.delete(e);return}let o=r&&e.style.backgroundColor===r.applied?r.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${zn})`,_n.set(e,{original:o,applied:e.style.backgroundColor})}function En(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(An.set(t,Object.freeze([...new Set([...de(e),...de(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>En(n,t.items?.[i])))}function ke(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":e.formatEntityAttributeValue?.(i,n)??String(a)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function Y(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function Ge(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function qi(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return Y(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=e,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}function qe(e,t,n={}){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=e?.themes?.darkMode,o=r==null?null:r?a.image_dark:a.image_light,s=e?.states?.[t]?.attributes.entity_picture,l=a.media_artwork===!0&&Ge(s),c=l||Ge(o)||Ge(a.image)||!i&&!n.icon&&Ge(s);if(!c)return qi(e,t,n);let u=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),m=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),h=r?a.index_dark??a.index:a.index,p=Number(h??0),x=!l&&(u>1||m>1);if(x&&(!Number.isInteger(p)||p<0||p>=m*u||h==="")){let v=document.createElement("span");return v.dataset.artwork="empty",v.setAttribute("aria-hidden","true"),v}let b=document.createElement("img");b.alt="",b.draggable=!1,b.decoding="async";let g=document.createElement("span");if(g.dataset.artwork=x?"atlas":"image",g.setAttribute("aria-hidden","true"),g.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",b.addEventListener("error",()=>g.replaceChildren(qi(e,t,n)),{once:!0}),x){let v=(w,_)=>_===1?0:Math.max(-50,Math.min(50,Number(w)||0));b.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(b.style,{width:u*100+"%",height:m*100+"%",left:-(p%u*100+v(a.offset_x,u))+"%",top:-(Math.floor(p/u)*100+v(r?a.offset_y_dark??a.offset_y:a.offset_y,m))+"%"})}else b.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return b.src=c,g.append(b),g}function ge(e,t,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===t?a:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var Mn=new WeakMap;function Q(e,t,n,i,a={}){let r=Mn.get(e);if(r){Object.assign(r,{hass:t,host:n,entityId:i,config:a});return}let o={hass:t,host:n,entityId:i,config:a};Mn.set(e,o);let s,l,c,u=!1,m=!1,h=g=>{let v=o.config[g+"_action"];return v&&v!=="none"&&v.action!=="none"},p=g=>{e.isConnected&&!e.disabled&&ge(o.hass,o.host,o.entityId,o.config[g+"_action"],e)},x=g=>{for(let v of g.composedPath()){if(v===e)break;if(v?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||Mn.has(v))return!0}return!1},b=()=>{clearTimeout(s),c=null};e.addEventListener("pointerdown",g=>{x(g)||g.button!==0||g.isPrimary===!1||(b(),m=u=!1,c=[g.clientX,g.clientY],h("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,u=!0,p("hold")},500)))}),e.addEventListener("pointermove",g=>{c&&Math.hypot(g.clientX-c[0],g.clientY-c[1])>8&&(m=!0,b())});for(let g of["pointercancel","pointerleave"])e.addEventListener(g,()=>{c&&(m=!0),b()});e.addEventListener("pointerup",b),e.addEventListener("contextmenu",g=>{!x(g)&&h("hold")&&g.preventDefault()}),e.addEventListener("click",g=>{if(!x(g)){if(g.stopPropagation(),u||m){u=m=!1;return}if(!h("double_tap")||g.detail===0){p("tap");return}l!=null?(clearTimeout(l),l=null,p("double_tap")):l=setTimeout(()=>{l=null,p("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",g=>{!x(g)&&!g.repeat&&(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),g.stopPropagation(),p("tap"))}))}var po=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function et(e,t){return e.formatEntityStateToParts===t.formatEntityStateToParts&&e.formatEntityState===t.formatEntityState&&e.formatEntityAttributeValueToParts===t.formatEntityAttributeValueToParts&&e.formatEntityAttributeValue===t.formatEntityAttributeValue}function ve(e,t,n){let i=e.states?.[t],a=n?i?.attributes?.[n]:i?.state,o=D(a)!==null;if(o){let m=n?e.formatEntityAttributeValueToParts?.(i,n):e.formatEntityStateToParts?.(i);if(m){let h=m.map(b=>b.value).join(""),p=m.find(b=>b.type==="unit")?.value??"",x=p?m.filter(b=>b.type!=="unit").map(b=>b.value).join("").trim():h;return{text:h,value:x,unit:p,numeric:o}}}let s=o&&!n?String(i?.attributes?.unit_of_measurement??""):"";if(o&&!(n?e.formatEntityAttributeValue:e.formatEntityState)){let m=Se(e,a,n?void 0:t);return{value:m,unit:s,text:s?`${m} ${s}`:m,numeric:o}}let l=String(ke(e,t,n)??"—"),c=s&&l.endsWith(s)?l.slice(0,-s.length).trimEnd():l,u=s&&!l.endsWith(s)?`${l} ${s}`:l;return{value:c,unit:s,text:u,numeric:o}}function De(e,t,n){let i=ve(e,t,n.attribute);return n.numeric_only&&!i.numeric?"—":i.text}function Fe(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let r=String(t);return po.test(r)?{text:ve(e,r).text,entity:r}:{text:r}}let i=t.entity||n;return{text:t.text==null?ve(e,i).text:String(t.text),entity:i}}function mo(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let a=typeof i=="string"&&e.states?.[i];return a?[i,a.state]:[i]})}function Ln(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var fo=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function Fi(e){return typeof e?.condition=="string"&&(!fo.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function $i(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:u,...m}=e;return u.length&&(m.weekday=u),m}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:a,...r}=e,o=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=u=>({...r,entity_id:u,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(c)}:c(o)}function go(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function ho(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function Nn(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let a=t.condition??"state";if(Fi(t))return i?i(t):bo(e.connection,t,n);if(["and","or","not"].includes(a)){if(!Array.isArray(t.conditions))return;let o=t.conditions.filter(l=>l?.enabled!==!1).map(l=>Nn(e,l,n,i));if(a==="and")return go(o);let s=ho(o);return a==="not"&&s!==void 0?!s:s}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(a==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(a==="location"){let o=e.user?.id,s=o&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(t.locations)&&t.locations.includes(s.state)}let r=t.entity??t.entity_id??n;if(a==="state"){if(typeof r!="string")return;let o=e.states?.[r],s=o&&t.attribute?o.attributes?.[t.attribute]:o?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=mo(e,t.state??t.state_not).some(c=>s!=null&&c!=null&&String(s)===String(c));return t.state!=null?l:!l}if(a==="numeric_state"){if(t.above==null&&t.below==null)return;let o=t.below==null?1/0:Ln(e,t.below),s=t.above==null?-1/0:Ln(e,t.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=e.states?.[l],u=Ln(e,t.attribute?c?.attributes?.[t.attribute]:c?.state);return Number.isFinite(u)&&u>s&&u<o})}}function Ne(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(a=>Nn(e,a,n,i)===!0):typeof t=="object"&&Nn(e,t,n,i)===!0}var Pn=new WeakMap;function bo(e,t,n){return Pn.get(e)?.get(JSON.stringify($i(t,n)))?.result}function Oi(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=Pn.get(t);i||Pn.set(t,i=new Map);let a=new Set;function r(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(h=>r(h,l));return}if(!Fi(s)){r(s.conditions,l);return}let c=$i(s,l),u=JSON.stringify(c);if(a.has(u))return;a.add(u);let m=i.get(u);m||(m={listeners:new Set},i.set(u,m),m.subscription=Promise.resolve().then(()=>t.subscribeMessage(h=>{let p=typeof h.result=="boolean"?h.result:void 0;if(m.result!==p){m.result=p;for(let x of m.listeners)x()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),m.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(u=>o(u,l));return}let c=s.entity||l;r(s.visibility,c)}for(let s of["sub_buttons","information","items"])o(e[s],e.entity);return()=>{for(let s of a){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function f(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function j(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function Xe(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var tt=`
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
`,xo=e=>e;function yo(e,t=f("button","select-face")){let n=!t.firstChild,i=n?f("span","selector-icon",t):null,a=n?f("span","caption",t):null,r=Y("mdi:chevron-down");r.className="chevron",t.append(r),t.slot="trigger";let o=f("div","sub selector"),s=f("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(t);let l=f("select","selector-fallback",o),c=[],u,m,h,p=[],x;function b(v,w){l.disabled||v===h||!c.includes(v)||e(v,w)}s.addEventListener("wa-select",v=>b(v.detail?.item?.value,t)),l.addEventListener("change",()=>{let v=l.value;l.value=h,b(v,l)});function g({values:v,value:w,label:_,caption:C,glyph:A,disabled:S=!1,optionLabel:M=xo}){c=v;let d=JSON.stringify(c);if(d!==u||M!==m){for(let N of p)N.remove();p=c.map(N=>{let y=f("ha-dropdown-item");return y.setAttribute("value",N),j(y,M(N)),y}),s.append(...p),l.replaceChildren(...c.map(N=>new Option(M(N),N))),u=d,m=M}h=w,l.value=h;for(let N of p)N.toggleAttribute("selected",N.getAttribute("value")===h);l.disabled=t.disabled=S||!c.length,l.disabled&&s.open&&(s.open=!1),l.setAttribute("aria-label",_),t.setAttribute("aria-label",_),t.title=_,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(j(a,C),A!==x&&(i.replaceChildren(...A?[Y(A)]:[]),x=A),i.hidden=!A)}return{el:o,face:t,chevron:r,select:l,update:g}}function Ve(e,t,n){let i,a=yo((r,o)=>{let{hass:s,id:l,domain:c,media:u}=i;ge(s,e,l,{action:"perform-action",perform_action:c+(u?".select_source":".select_option"),target:{entity_id:l},data:u?{source:r}:{option:r}},o)},t);return{...a,update(r,o,s,l=!1,c={}){let u=o?.split(".")[0],m=u==="media_player",h=r.states?.[o],p=h?.attributes?.[m?"source_list":"options"],x=Array.isArray(p)?p:[],b=(m?h?.attributes?.source:h?.state)??"",g=s||h?.attributes?.friendly_name||o||"—",v=n?x.includes(b)?n(b):"—":m?b:h&&ke(r,o);i={hass:r,id:o,domain:u,media:m},a.update({values:x,value:b,label:g,optionLabel:n,caption:c.show_state===!1?c.name:v||c.name||g,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(u)||["unknown","unavailable"].includes(h?.state)})}}}function xt(e){return e==="playing"||e==="buffering"}function Tt(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(a),o=Math.min(i??1/0,n.media_position+(r?Math.max(0,t-a)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||o<i)}}function We(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var ht=new Map,bt=new Set,Ye,Tn;function jn(){bt.size&&!document.hidden?Tn??=setInterval(Bi,1e3):(clearInterval(Tn),Tn=void 0)}function Bi(){if(!document.hidden)for(let e of bt)ht.get(e)?.()}function Wi(){Bi(),jn()}function jt(e,t){return Ye||(Ye=new IntersectionObserver((n,i)=>{if(i===Ye){for(let{target:a,isIntersecting:r,intersectionRect:o}of n){let s=ht.get(a);s&&(r&&o.width>0&&o.height>0?(bt.add(a),document.hidden||s()):bt.delete(a))}jn()}},{threshold:Number.EPSILON}),document.addEventListener("visibilitychange",Wi)),ht.set(e,t),Ye.observe(e),()=>{ht.delete(e),bt.delete(e),Ye.unobserve(e),ht.size||(Ye.disconnect(),Ye=void 0,document.removeEventListener("visibilitychange",Wi)),jn()}}var vo=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),wo={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function It(e){let t=e.entity?.split(".")[0],n=wo[t]||(vo.has(t)?"toggle":"none");return e.controls===!1?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":e.controls?e.controls===n?n:"none":n}function qn(e,t="°C"){if(!qt(e))return null;let n=e.attributes;return $n(e,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(t==="°F"?1:.5))}function _o(e,t=!1,n="°C"){let i=e?.attributes||{},a=t?qn(e,n):$n(e,e?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function Fn(e){let t=e?.attributes||{};return $n(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function $n(e,t,n,i,a){let[r,o,s,l]=[t,n,i,a].map(D);if([r,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(e?.state))return null;let c=u=>Math.min(s,Math.max(o,Number((r+u*l).toFixed(10))));return{value:r,min:o,max:s,step:l,down:c(-1),up:c(1)}}function qt(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function yt(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function nt(e,t){e.setAttribute("aria-label",t),e.title=t}function In(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function $e(e,t){return!!((e?.attributes?.supported_features||0)&t)}function Ft(e,t,n){let i=t.entity,a=i?.split(".")[0],r=It(t),o=[],s,l,c,u,m,h=()=>ge(s,n,i,{action:"more-info"}),p=(g,v={})=>ge(s,n,i,{action:"perform-action",perform_action:`${a}.${g}`,target:{entity_id:i},data:v}),x=(g,v=t)=>{t=v,s=g,l=s.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let w of o)w();e.hidden=![...e.children].some(w=>!w.hidden)};function b(g,v,w,_,C,A){let S=In(e);return S.append(Y(g)),S.addEventListener("click",_),o.push(()=>{nt(S,yt(s,v,w)),S.hidden=A?!A():!1,S.disabled=c||(C?!C():!1)}),S}if(r==="toggle"){let g=In(e,"switch");g.setAttribute("role","switch"),g.addEventListener("click",()=>ge(s,n,i,{action:"toggle"})),o.push(()=>{nt(g,l?.attributes?.friendly_name||t.name||i),g.setAttribute("aria-checked",String(l?.state==="on")),g.disabled=c})}else if(["number","climate","humidity"].includes(r)){let C=function(M){if(u||!m||m[M]===m.value)return;u={before:m.value,timer:setTimeout(()=>{u=void 0,x(s)},5e3)};let d=m[M];x(s),p(`set_${w}`,{[w]:d})},g=r==="climate",v=r==="humidity",w=g?"temperature":v?"humidity":"value",_=()=>v?"%":g?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{m=v?Fn(l):_o(l,g,_()),u&&u.before!==m?.value&&(clearTimeout(u.timer),u=void 0)});let A=()=>v?l?.attributes?.humidity!=null:!g||qt(l);b("mdi:minus","Diminuer","Decrease",()=>C("down"),()=>m&&m.down!==m.value&&!u,A);let S=In(e);S.addEventListener("click",h),o.push(()=>{S.hidden=!A();let M=m?.value;S.textContent=M==null?"—":!g&&!v?Se(s,l.state,i)+(_()?" "+_():""):`${Ce(s,10).format(M)}${_()?` ${_()}`:""}`,nt(S,`${yt(s,"Détails","Details")} · ${S.textContent}`)}),b("mdi:plus","Augmenter","Increase",()=>C("up"),()=>m&&m.up!==m.value&&!u,A)}else if(r==="cover"){let v=function(w){if(l?.attributes?.assumed_state)return!0;let _=D(l?.attributes?.current_position);return w?l?.state!=="opening"&&(_===null?l?.state!=="open":_<100):l?.state!=="closing"&&(_===null?l?.state!=="closed":_>0)},g=w=>$e(l,w);b("mdi:chevron-up","Ouvrir","Open",()=>p("open_cover"),()=>v(!0),()=>g(1)),b("mdi:stop","Arrêter","Stop",()=>p("stop_cover"),null,()=>g(8)),b("mdi:chevron-down","Fermer","Close",()=>p("close_cover"),()=>v(!1),()=>g(2))}else if(r==="media"){let g=()=>xt(l?.state),v=()=>["off","standby"].includes(l?.state),w=()=>v()?"turn_on":"turn_off";b("mdi:power","Marche / arrêt","Power",()=>p(w()),null,()=>!t.hide?.power_button&&$e(l,v()?128:256)),b("mdi:skip-previous","Précédent","Previous",()=>p("media_previous_track"),()=>!v(),()=>!t.hide?.previous_button&&$e(l,16)),b("mdi:skip-next","Suivant","Next",()=>p("media_next_track"),()=>!v(),()=>!t.hide?.next_button&&$e(l,32));let _=()=>g()?$e(l,1)?"media_pause":"media_stop":"media_play",C=b("mdi:play","Lecture","Play",()=>p(_()),()=>!v(),()=>!t.hide?.play_pause_button&&$e(l,g()?4097:16384));o.push(()=>{let d=_(),N={media_pause:"pause",media_stop:"stop",media_play:"play"}[d];C.firstChild.icon=`mdi:${N}`;let y=d==="media_stop"?yt(s,"Arrêter","Stop"):g()?"Pause":yt(s,"Lecture","Play");nt(C,y)});let A=b("mdi:volume-high","Couper le son","Mute",()=>p("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!v(),()=>!t.hide?.volume_button&&$e(l,8));o.push(()=>{let d=l?.attributes?.is_volume_muted===!0;A.firstChild.icon=d?"mdi:volume-off":"mdi:volume-high",A.setAttribute("aria-pressed",String(d)),d&&nt(A,yt(s,"Rétablir le son","Unmute"))});let S=()=>!t.hide?.volume_button&&$e(l,1024)&&!$e(l,4);b("mdi:volume-minus","Baisser le volume","Volume down",()=>p("volume_down"),()=>!v(),S),b("mdi:volume-plus","Monter le volume","Volume up",()=>p("volume_up"),()=>!v(),S);let M=document.createElement("input");M.type="range",M.min="0",M.max="100",M.step="1",e.append(M),M.addEventListener("change",()=>{p("volume_set",{volume_level:Number(M.value)/100})===!1&&(M.value=String(Math.round((D(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let d=D(l?.attributes?.volume_level);M.hidden=t.hide?.volume_button===!0||!$e(l,4),M.disabled=c||v()||d===null,M.matches(":active")||(M.value=String(Math.round((d??0)*100))),nt(M,"Volume"),M.setAttribute("aria-valuetext",`${M.value} %`)})}else if(r==="select"){let g=Ve(n);e.append(g.el),o.push(()=>g.update(s,i,t.name,c,{...t,show_state:!0}))}return{update:x,dispose(){clearTimeout(u?.timer)}}}function Ri(e,t,n){let{entity:i,min:a,max:r,step:o=1,end_value:s,unit:l=""}=t,c=f("div","range",e),u=f("output","range-value",c),m=f("input","range-input",c),h=f("span","range-error",c);h.hidden=!0,h.setAttribute("role","alert"),m.type="range",m.min=a,m.max=s==null?r:r+o,m.step=o;let p,x,b=!1,g;function v(S){let M=S==null?"—":S===s?s:[S,l].filter(d=>d!=="").join(" ");c.style.setProperty("--range-fill",(Number(m.value)-a)/(Number(m.max)-a)*100+"%"),j(u,M),m.setAttribute("aria-valuetext",M)}let w=i.split(".")[0],_=(S,M)=>w==="input_text"?S===M:Number(S)===D(M),C=()=>s!=null&&Number(m.value)>r?s:m.value;function A(S,M=t){t=M,c.style.setProperty("--range-accent",X(t.color,"")),p=S;let d=p.states?.[i],N=d?.state;if(x!==void 0&&_(x,N)&&(clearTimeout(g),x=void 0),m.disabled=!d||["unknown","unavailable"].includes(N)||x!==void 0,m.setAttribute("aria-label",t.label||d?.attributes?.friendly_name||i),x!==void 0||b)return;let y=N!=null&&N!==""&&Number.isFinite(Number(N));m.value=s!=null&&N===s?m.max:y?Math.min(Number(N),r):a,v(s!=null&&N===s||y?N:null)}m.addEventListener("input",()=>{b=!0,h.hidden=!0,v(C())});for(let S of["blur","pointercancel"])m.addEventListener(S,()=>{b=!1,A(p)});return m.addEventListener("change",()=>{b=!1;let S=C();if(_(S,p.states[i]?.state)){A(p);return}if(ge(p,n,i,{action:"perform-action",perform_action:w+".set_value",target:{entity_id:i},data:{value:w==="input_text"?S:Number(S)}},m)===!1){A(p);return}x=S,m.disabled=!0,g=setTimeout(()=>{x=void 0,j(h,(p.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),h.hidden=!1,A(p)},8e3)}),{update:A,dispose(){clearTimeout(g)}}}var $={fontFamily:'var(--signature-font-family, var(--ha-font-family-body, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif))',background:"var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",radius:"var(--signature-card-border-radius, 22px)",border:"1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color, #202124) 5%, transparent))",shadow:"var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / 3.5%)))",hoverOpacity:"var(--signature-card-hover-opacity, .03)"};var $t=`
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
${tt}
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
`;var Ot=new WeakMap,vt={action:"more-info"},Di={action:"none"},ko=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function zo(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:r||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&ko.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function Ao(e,t){let{fill:n,entity:i}=t;if(!n||n.enabled===!1||!["none","toggle"].includes(It(t)))return null;let a=e.states?.[i],r=D(a?.state),o=n.reference_entity&&e.states?.[n.reference_entity],s=D(n.reference_entity?o?.state:n.max);return n.reference_entity&&(a?.attributes?.unit_of_measurement??"")!==(o?.attributes?.unit_of_measurement??"")||r===null||s===null||s<=0?null:Math.min(100,Math.max(0,r/s*100))}function So(e,t){if(t.state==null)return ve(e,t.entity,t.attribute);let n=String(t.state),i=n.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);return{text:n,value:i?i[1].trim():n,unit:i?.[2]||"",numeric:D(n)!==null||!!i}}function Co(e,t,n){if(!n||!t.includes("**")){j(e,t);return}if(e.dataset.boldText===t&&e.querySelector("strong"))return;e.dataset.boldText=t;let i=t.split(/(\*\*[^*]+\*\*)/g);e.replaceChildren(...i.map(a=>{if(!a.startsWith("**")||!a.endsWith("**"))return document.createTextNode(a);let r=f("strong");return r.textContent=a.slice(2,-2),r}))}function Eo(e,t,n,i,a,r){let o=n.entity||a.entity;if(n.type==="select"){let w=Ve(i);e.append(w.el),w.el.dataset.pinIndex=String(r+1);let _=f("span","sub-detail",w.face);return(C,A)=>{w.el.dataset.classes=A.css_class||"",w.el.style.maxWidth=Number.isFinite(A.width)?A.width+"px":"",w.el.classList.toggle("flat",A.show_background===!1),w.face.classList.toggle("inline-subtitle",!!A.subtitle&&A.subtitle_position==="inline"),_.hidden=!A.subtitle,j(_,A.subtitle),w.el.hidden=!Ne(C,A.visibility,o),w.update(C,o,A.name,!1,A)}}let s=n.type==="mode_badge"&&a.show_icon!==!1,l=n.type==="switch",c=a.compact_mode==="metrics"&&!s&&!l&&!!n.entity&&n.show_state!==!1,u=f("button",s?"mode-badge":l?"switch":"sub",s?t:e);u.dataset.pinIndex=String(r+1);let m=!l&&!s&&n.show_icon!==!1?f("span","sub-icon",u):null,h=l?null:f("span",c?"measurement-label":"caption",u),p=c?f("span","measurement-reading",u):null,x=p&&f("span",null,p),b=p&&f("span","measurement-unit",p);u.classList.toggle("measurement",c);let g=!l&&!s&&n.subtitle!=null?f("span","sub-detail",u):null,v;return l&&u.setAttribute("role","switch"),(w,_)=>{if(u.hidden=!Ne(w,_.visibility,o),u.hidden)return;let C=w.states?.[o];u.dataset.classes=_.css_class||"",u.style.width=Number.isFinite(_.width)?_.width+"px":"",u.classList.toggle("flat",_.show_background===!1||_.color_thresholds?.background===!1),g&&(g.hidden=!_.subtitle,j(g,_.subtitle));let A=m&&_.show_icon!==!1&&!!(_.icon||_.image||_.illustration||_.show_icon===!0||!_.show_state&&!_.name);m&&(m.hidden=!A);let S=_.name??(_.show_name||s||c?C?.attributes?.friendly_name:"");s&&!_.name&&(S=C?.state==="on"?"Auto":C?.state==="off"?(w.language||"").startsWith("fr")?"Manuel":"Manual":"—");let M=_.show_state??(!A&&!S&&!l),d=_.show_name===!1?"":S,N;if(c){let L=ve(w,o,_.attribute),I=_.numeric_only&&!L.numeric;N=I?"—":L.text,j(h,d),h.hidden=!d,j(x,I?"—":L.value),j(b,L.unit),b.hidden=!L.unit||I}else N=M?De(w,o,_):"";let y=[d,N].filter(Boolean).join(" "),T=String(y||S||C?.attributes?.friendly_name||o||"—"),k=D(_.opacity);if(u.style.opacity=k===null?"":String(Math.max(0,Math.min(1,k))),l?u.style.setProperty("--switch-accent",X(_.color,"")):u.style.color=X(_.color,""),u.style.backgroundColor=!l&&(s||_.show_background!==!1)?X(_.background,""):"",u.style.setProperty("--sub-border",X(_.border_color,"transparent")),u.setAttribute("aria-label",[T,_.subtitle].filter(Boolean).join(" · ")),u.title=T,h&&!c&&j(h,s?T.charAt(0):y),l&&(u.disabled=!C||["unknown","unavailable"].includes(C.state),u.setAttribute("aria-checked",String(C?.state==="on"||C?.state==="locked")),u.disabled)){let L=(w.language||"").startsWith("fr")?"Indisponible":"Unavailable";u.title=T+" · "+L,u.setAttribute("aria-label",u.title)}if(A){let L=[_.image,_.illustration,w.themes?.darkMode,_.icon||C?.attributes?.icon,C?.attributes?.entity_picture,!!C];(!v||L.some((I,B)=>I!==v[B]))&&(m.replaceChildren(qe(w,o,_)),v=L),m.firstChild?.localName==="ha-state-icon"&&(m.firstChild.hass=w,m.firstChild.stateObj=C),_.color||_.icon_color||_.color_thresholds?(Le(m,{..._,show_background:!1},w,o),_.color_thresholds&&_.color_thresholds.background!==!1&&_.show_background!==!1&&(u.style.backgroundColor=`color-mix(in srgb, ${m.style.color} 16%, var(--surface))`)):m.hasAttribute("style")&&m.removeAttribute("style")}let E=l||s?{action:"toggle"}:o?vt:Di;Q(u,w,i,o,{..._,tap_action:_.tap_action??E})}}function Mo(e,t){return["compact_mode","controls","control_layout","sub_button_layout","sub_buttons_position","sub_button_columns","text_value_size","show_icon","commands_only","presence_indicators","value_style","value_background"].some(n=>e[n]!==t[n])?!0:(e.sub_buttons??[]).some((n,i)=>{let a=t.sub_buttons[i];return n?.type!==a?.type||n?.group_name!==a?.group_name||n?.show_state!==a?.show_state||n?.show_icon!==a?.show_icon})}function Lo(e,t,n){let i=f("style");i.textContent=$t;let a=f("ha-card"),r=t.compact_mode==="metrics";a.classList.toggle("compact-metrics",r),a.classList.toggle("commands-only",t.commands_only===!0),a.classList.toggle("presence-indicators",t.presence_indicators===!0),a.classList.toggle("controls-stacked",t.control_layout==="stacked"),a.classList.toggle("subs-below",t.sub_button_layout==="below"),a.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(a.classList.add("subs-columns"),a.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&a.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(i,a);let o=f("div","gauge",a),s=f("button","main",a),l=f("div","identity",a),c=f("span","icon-box",l),u=f(t.icon_actions?"button":"span","icon",c),m=f("span","words",l),h=f("span","name",m),p=f("button","secondary",m),x=t.tap_action?.action??t.tap_action??(t.entity?"more-info":"none");if(r&&["navigate","more-info"].includes(x)){let R=Y("mdi:chevron-right");R.className="compact-chevron",l.append(R)}let b=t.value_style==="button_flat",g=(t.value_style==="button"||b)&&!!t.entity,v=t.value_secondary!=null?f("div","value-stack",a):null,w=f(t.entity?"button":"span","value",v??a),_=f("span","reading",w),C=f("span","unit",w),A=v&&f("button","value-detail",v),S=f("div","subs",a),M=f("div","controls",a);t.sub_buttons_position==="end"&&a.append(S);let d=t.range&&Ri(a,t.range,e.host);a.classList.toggle("has-range",!!d);let N=Ft(M,t,e.host),y=new Map;function T(R){if(!R)return S;if(!y.has(R)){let P=f("div","lane",S);P.dataset.group=R,y.set(R,P)}return y.get(R)}let k=(t.sub_buttons??[]).map((R,P)=>R&&Eo(T(R.group_name),c,R,e.host,t,P)),E,L,I={root:e,config:t,rawConfig:n,card:a,update:B,dispose(){N.dispose(),d?.dispose()}};function B(R,P){I.config=P;let U=de(P),O=P.entity,K=R.states?.[O],le=It(P),G=P.compact_mode==="value",se=P.name??K?.attributes?.friendly_name??O??"—",ne=!!O||[P.tap_action,P.hold_action,P.double_tap_action].some(Boolean),ee=P.tap_action??(O?vt:Di);s.hidden=!ne||P.presence_indicators===!0,s.setAttribute("aria-label",String(se)),Q(s,R,e.host,O,{...P,tap_action:ee}),a.style.setProperty("--accent",X(P.color)),a.dataset.controlKind=le,a.classList.toggle("no-hover",P.hover===!1),a.classList.toggle("tinted",String(P.color_background).toLowerCase()==="true"),a.style.borderColor=X(P.border_color,"");let q=D(P.flat_button_padding);q!==null&&a.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,q))}px`);let V=Ao(R,P);if(o.hidden=V===null,V!==null&&a.style.setProperty("--fill",`${V}%`),h.hidden=P.show_name===!1,h.classList.toggle("two-lines",P.name_lines===2||!G),j(h,String(se)),w.hidden=!G||P.show_state===!1||["number","climate","humidity"].includes(le)||!O&&P.state==null,v&&(v.hidden=w.hidden),!w.hidden){let he=So(R,P);if(w.classList.toggle("button",g),w.classList.toggle("flat",b||P.value_background===!1),w.classList.toggle("textual",!he.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(he.value)),O&&(Q(w,R,e.host,O,{tap_action:vt}),w.setAttribute("aria-label",`${se} · ${he.text}`)),j(_,he.value),j(C,he.unit),C.hidden=!he.unit,v){let{text:z,entity:F}=Fe(R,P.value_secondary,O);A.hidden=!z,A.classList.toggle("action",!!F),A.tabIndex=F?0:-1,F&&Q(A,R,e.host,F,{tap_action:vt}),j(A,z)}}let H=Fe(R,P.secondary,O);P.secondary==null&&!G&&P.show_state!==!1&&(O||P.state!=null)&&(H.text=le==="media"&&K?.attributes?.media_title?[K.attributes.media_title,K.attributes.media_artist].filter(Boolean).join(" · "):String(P.state??ve(R,O,P.attribute).text)),p.hidden=!H.text,p.classList.toggle("multiline",P.multiline===!0||G&&P.secondary!=null&&P.multiline!==!1),p.classList.toggle("action",!!H.entity),p.tabIndex=H.entity?0:-1,H.entity&&Q(p,R,e.host,H.entity,{tap_action:vt}),Co(p,H.text,P.secondary_bold);let ae=P.show_spool_color?"color":P.secondary_swatch_attribute,ie=P.show_spool_color?"empty":P.secondary_swatch_empty_attribute,pe=K?.attributes?.[ae];if(P.show_spool_color!==!1&&ae&&H.text&&!["unknown","unavailable"].includes(K?.state)&&K?.attributes?.[ie]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(pe)&&!(pe.length===9&&pe.endsWith("00"))){let he=f("span","secondary-swatch");he.style.backgroundColor=pe.slice(0,7),p.querySelector(".secondary-swatch")?.remove(),p.prepend(he)}else p.querySelector(".secondary-swatch")?.remove();l.hidden=!!P.commands_only||P.presence_indicators===!0,P.icon_actions&&(u.setAttribute("aria-label",P.icon_actions.label||se),Q(u,R,e.host,O,P.icon_actions));let oe=[P.icon,P.image,P.illustration,!!K,K?.attributes?.entity_picture,K?.attributes?.icon,R.themes?.darkMode];(!E||oe.some((he,z)=>he!==E[z]))&&(u.replaceChildren(qe(R,O,P)),E=oe),u.firstChild?.localName==="ha-state-icon"&&(u.firstChild.hass=R,u.firstChild.stateObj=K);let fe=P.icon_rgb&&Qe(K),xe=fe?"rgb("+fe.join(", ")+")":void 0;Le(u,xe?{...P,color:xe,icon_color:xe}:zo(P,K,le),R,O),u.style.stroke=fe&&xn(fe)?"var(--primary-text-color)":"",u.style.strokeWidth=u.style.stroke?"1.5px":"",u.hidden=P.show_icon===!1,L?.remove(),L=ue(R,P,U),L?(c.append(L),c.style.minWidth=u.hidden?"16px":""):c.style.minWidth="",c.hidden=u.hidden&&!L,k.forEach((he,z)=>he?.(R,P.sub_buttons[z]));for(let he of y.values())he.hidden=![...he.children].some(z=>!z.hidden);S.hidden=![...S.children].some(he=>!he.hidden),d?.update(R,P.range),N.update(R,P),_e(a,R,P,U),P.commands_only&&Xe(I,!S.hidden||e.host.editMode||e.host.preview)}return I}function Wt(e,t,n,i=t){let a=Ot.get(e);if(!a||a.rawConfig!==i||a.card.parentNode!==e||a.config!==t&&Mo(a.config,t)){let r=a?.ownsHidden;a?.dispose(),a=Lo(e,t,i),a.ownsHidden=r,Ot.set(e,a),r&&!t.commands_only&&Xe(a,!0)}a.update(n,t)}function Bt(e){let t=Ot.get(e);t&&Xe(t,!0),t?.dispose(),Ot.delete(e)}function He(e,{intervals:t=10,majorEvery:n=5,labels:i=!1}={}){let a=f("div","scale",e),r=f("div","ticks",a);r.setAttribute("aria-hidden","true");let o=f("div","graduations",r),s=Array.from({length:t+1},(c,u)=>{let m=f("span","mark",o);return m.style.setProperty("--mark",u/t*100+"%"),m.toggleAttribute("data-major",u%n===0),m});f("span","knob",r);let l=f("input","ruler",a);if(l.type="range",i){let c=f("div","ruler-labels",a);c.setAttribute("aria-hidden","true");for(let u=0;u<=t;u+=n)f("span","",c).textContent=String(u/t*100)}return{scale:a,input:l,setBounds(c,u,m){l.min=String(c),l.max=String(u),l.step=String(m)},paint(c,u,m){m||(l.value=String(c));let h=Number(l.min),p=Number(l.max),x=Math.min(1,Math.max(0,(c-h)/(p-h)));a.style.setProperty("--position",x*100+"%"),s.forEach((b,g)=>b.toggleAttribute("data-reached",g/t<=x)),l.setAttribute("aria-valuetext",u)}}}function Rt(e,t,n,i){let a=typeof i=="string"?i:i?.action,r=f("span","mode-badge",t),o=a&&a!=="none"?f("button","mode-toggle",e):null;return r.setAttribute("role","img"),o&&r.setAttribute("aria-hidden","true"),(s,l,c,u=!1)=>{let m=l.mode_badge,h=String(m?.state??s.states?.[l.automation_entity]?.state??"").trim().toLowerCase(),p=h==="on"||h==="auto",x=["off","manuel","manual"].includes(h);if(r.hidden=!p&&!x||u&&!m,o&&(o.hidden=r.hidden),r.hidden)return;let b=p?c?"Automatique":"Automatic":c?"Manuel":"Manual";if(r.dataset.auto=String(p),j(r,p?"A":"M"),r.setAttribute("aria-label",b),o){let g=c?"Basculer le mode":"Switch mode";o.setAttribute("aria-label",`${b} · ${g}`),o.title=o.getAttribute("aria-label"),Q(o,s,n,l.automation_entity||l.entity,{tap_action:i})}}}var No=[["off","Off","Off","mdi:power"],["cool","Froid","Cool","mdi:snowflake"],["heat","Chaud","Heat","mdi:fire"]],Ki=new Map([["auto",["Auto","Auto"]],["quiet",["Silencieuse","Quiet"]],["low",["Faible","Low"]],["medium",["Moyenne","Medium"]],["middle",["Moyenne","Medium"]],["high",["Forte","High"]]]),Vi=new Map([...Ki.keys()].map((e,t)=>[e,t])),Hi=e=>Vi.get(e.toLowerCase())??Vi.size;function Po(e){return Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&t.trim()))].sort((t,n)=>Hi(t)-Hi(n)):[]}function Ui(e,t,n){let i=f("div","climate-footer",e),a=f("div","hvac-modes",i);a.setAttribute("role","group");let r=No.map(([T,k,E,L])=>{let I=f("button","hvac-mode-button",a);I.dataset.mode=T,I.append(Y(L));let B=f("span",null,I);return I.addEventListener("click",()=>N("hvac_mode",T,I)),{mode:T,fr:k,en:E,button:I,label:B}}),o=f("div","fan-footer",i);o.setAttribute("role","group");let s=f("span","fan-label",o);s.append(Y("mdi:fan"));let l=f("span",null,s),c=f("div","fan-stepper",o),u=f("button","fan-step",c);u.append(Y("mdi:minus"));let m=f("output","fan-level",c),h=f("span","fan-value",m),p=f("span","fan-bars",m);p.setAttribute("aria-hidden","true");let x=Array.from({length:3},()=>f("span",null,p)),b=f("button","fan-step",c);b.append(Y("mdi:plus"));let g,v,w,_,C,A,S,M=T=>T==="hvac_mode"?v?.state:v?.attributes?.fan_mode;function d(){clearTimeout(S),A=void 0}function N(T,k,E){let L=M(T);if(E.disabled||!k||k===L||A)return;A={key:T,previous:L},S=setTimeout(()=>{d(),y()},5e3),ge(g,t,n,{action:"perform-action",perform_action:`climate.set_${T}`,target:{entity_id:n},data:{[T]:k}},E)===!1&&d(),y()}function y(){let T=M("hvac_mode"),k=v?.attributes?.hvac_modes;a.setAttribute("aria-label",_?"Mode de la climatisation":"HVAC mode");for(let{mode:O,fr:K,en:le,button:G,label:se}of r)G.hidden=!Array.isArray(k)||!k.includes(O),G.disabled=!w||!!A||G.hidden,G.setAttribute("aria-pressed",String(T===O)),j(se,_?K:le);a.hidden=r.every(({button:O})=>O.hidden);let E=_?"Ventilation":"Fan speed",L=M("fan_mode"),I=C.indexOf(L),B=Ki.get(String(L).toLowerCase()),R=C.filter(O=>O.toLowerCase()!=="auto"),P=Math.round((R.indexOf(L)+1)/Math.max(1,R.length)*x.length),U=!w||T==="off"||!!A;o.hidden=!C.length,o.setAttribute("aria-label",E),o.toggleAttribute("data-disabled",!w||T==="off"),j(l,E),j(h,w?B?.[_?0:1]??L??"—":"—"),x.forEach((O,K)=>O.toggleAttribute("data-filled",w&&K<P)),u.setAttribute("aria-label",_?"Réduire la ventilation":"Decrease fan speed"),b.setAttribute("aria-label",_?"Augmenter la ventilation":"Increase fan speed"),u.disabled=U||I<=0,b.disabled=U||I>=C.length-1,i.hidden=a.hidden&&o.hidden}return u.addEventListener("click",()=>N("fan_mode",C[C.indexOf(M("fan_mode"))-1],u)),b.addEventListener("click",()=>N("fan_mode",C[C.indexOf(M("fan_mode"))+1],b)),{update(T,k,E,L){g=T,v=k,w=E,_=L,C=Po(v?.attributes?.fan_modes),A&&(!w||M(A.key)!==A.previous)&&d(),y()},dispose:d}}var On=135,it=36;function Dt(e){let t=f("div","scale dial-scale",e),n=f("div","ticks dial-ticks",t);n.setAttribute("aria-hidden","true");let i=Array.from({length:it+1},(a,r)=>{let o=f("span","dial-mark",n);return o.style.setProperty("--dial-rotation",String(2*r/it-1)),o.toggleAttribute("data-major",r%6===0),o});return{scale:t,ticks:n,paintDial(a){i.forEach((r,o)=>r.toggleAttribute("data-reached",a!==null&&o/it<=a))}}}var Vt=`
.dial-scale { position:absolute; inset:0; height:auto; margin:0; z-index:1; border-radius:50% }
.dial-ticks { position:absolute; inset:0; pointer-events:none; direction:ltr }
.dial-ticks > .dial-mark,.dial-ticks > .dial-orbit {
  position:absolute; inset:0; transform:rotate(calc(var(--dial-rotation,0) * var(--dial-sweep,${On}deg)));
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
`;var Ji=(e,t)=>Math.max(-t,Math.min(t,e)),Gi=e=>Array.from({length:it+1},(t,n)=>{let i=2*Math.PI*n/it;return`${50+e*Math.cos(i)}% ${50+e*Math.sin(i)}%`}),To=`polygon(evenodd,${[...Gi(50),...Gi(27.5)].join(",")})`;function Xi(e,t){let n=f("div","dial-meter",e),i=f("div","dial-face",n),{scale:a,ticks:r,paintDial:o}=Dt(i),s=f("span","dial-orbit",r);f("span","dial-knob",s);let l=f("input","ruler dial-input",a);l.type="range";let c=f("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=To,c.addEventListener("click",x=>x.stopPropagation());let u;function m(){let x=u?.id;u=void 0,x!=null&&c.hasPointerCapture(x)&&c.releasePointerCapture(x)}function h(x){let b=i.getBoundingClientRect(),g=x.clientX-b.left-b.width/2,v=x.clientY-b.top-b.height/2;return{angle:Math.atan2(g,-v)*180/Math.PI,distance:Math.hypot(g,v)/(b.width/2)}}function p(){let x=Number(l.min),b=Number(l.max),{rotation:g,sweep:v}=u;l.valueAsNumber=x+(g+v)/(2*v)*(b-x),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",x=>{if(l.disabled||!x.isPrimary||x.button!==0)return;let{angle:b,distance:g}=h(x);if(g<.55||g>1.16)return;let v=Number.parseFloat(getComputedStyle(i).getPropertyValue("--dial-sweep"))||On;Math.abs(b)>v+6||(x.preventDefault(),l.focus({preventScroll:!0}),c.setPointerCapture(x.pointerId),u={id:x.pointerId,angle:b,sweep:v,rotation:Ji(b,v)},p())}),c.addEventListener("pointermove",x=>{if(l.disabled||u?.id!==x.pointerId)return;let{angle:b,distance:g}=h(x);if(g<.35)return;let v=(b-u.angle+540)%360-180;u.rotation=Ji(u.rotation+v,u.sweep),u.angle=b,p()}),c.addEventListener("pointerup",x=>{u?.id===x.pointerId&&(m(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",m);for(let x of["pointercancel","lostpointercapture"])c.addEventListener(x,b=>{u?.id===b.pointerId&&(m(),t())});return{face:i,scale:a,input:l,setBounds(x,b,g){m(),l.min=String(x),l.max=String(b),l.step=String(g)},paint(x,b,g){g||(l.value=String(x));let v=Number(l.min),w=Number(l.max),_=Math.max(0,Math.min(1,(x-v)/(w-v)));s.style.setProperty("--dial-rotation",String(2*_-1)),o(_),l.setAttribute("aria-valuetext",b)}}}var Wn=`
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
`,at=`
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
${Wn}
`;var rt="ha-card:is([data-dial], :has(> .climate-footer:not([hidden]))) .step",Yi=at+Vt+`
ha-card {
  --heating-tone:light-dark(#a64239,#ec9382); --cooling-tone:light-dark(#26679d,#8fbfe4);
  --control-surface:color-mix(in srgb,var(--ink) 4%,var(--surface));
}
ha-card[data-state=heating] { --device-tone:var(--heating-tone) }
ha-card[data-state=cooling] { --device-tone:var(--cooling-tone) }
ha-card[data-state=idle] { --device-tone:light-dark(#267060,#75b9a7) }
.current { color:var(--quiet); font-size:var(--signature-caption-font-size,12px); font-weight:400; line-height:1; white-space:nowrap }
.step ha-icon { transform:translateY(-5px) }
${rt} { position:relative; isolation:isolate; --mdc-icon-size:16px }
${rt}::before {
  content:""; position:absolute; inset:0 4px; z-index:-1;
  box-sizing:border-box; max-width:36px; height:32px; margin:auto;
  border-radius:var(--climate-control-radius,9px); background:var(--control-surface);
}
${rt}:active { background:transparent }
${rt}:active::before { background:color-mix(in srgb,var(--ink) 11%,var(--surface)) }
${rt} ha-icon { transform:none }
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
  ${rt}::before { border:1px solid ButtonText }
}
`;var Ht=new WeakMap,Zi=new Set(["unavailable","unknown"]),jo=new Set(["heating","preheating"]);function Io(e,t,n){let i=e.host,a=t.entity,r=f("style");r.textContent=Yi;let o=f("ha-card","thermostat");e.replaceChildren(r,o);let s=f("div","heading-row",o),l=f("button","heading",s),c=f("span","icon-box",l),u=Y("mdi:radiator");f("span","icon",c).append(u);let m=Rt(s,c,i,t.mode_badge?.tap_action),h=t.variant==="dial",p=h?f("div","dial-controls",o):o,x=h?Xi(p,H):null;o.toggleAttribute("data-dial",h);let b=f("span","name",l),g=h?p:f("div","controls",o),v=f("button","step decrease",g);v.append(Y("mdi:minus"));let w=f("div","readings",x?.face??g),_=f("output","setpoint",w),C=f("span","reading",_),A=f("span","unit",_),S=f("span","current",w),M=f("button","step increase",g);M.append(Y("mdi:plus"));let d=x??He(o),{scale:N,input:y}=d,T=t.climate_controls?Ui(o,i,a):null,k,E,L,I,B,R,P,U,O,K,le=t.mode_buttons??[],G=le.length?f("div","mode-footer",o):null,se=G&&f("div","mode-controls",G);se?.setAttribute("role","group");let ne=le.map((ie,pe)=>{let oe=f("button","mode-button",se);oe.dataset.pinIndex=pe+1;let fe=f("span",null,oe);return oe.addEventListener("click",()=>{oe.disabled||oe.hidden||oe.getAttribute("aria-pressed")==="true"||ge(k,i,a,t.mode_buttons[pe].tap_action,oe)}),{button:oe,label:fe}});function ee(){let ie=K??U??L,pe=ie==null?"—":R(ie);j(C,pe),j(A,ie==null?"":I),_.setAttribute("aria-label",ie==null?"—":`${pe} ${I}`);let oe=U!=null;v.disabled=!E||oe||E.down===E.value,M.disabled=!E||oe||E.up===E.value,N.hidden=!E||E.min===E.max,y.disabled=N.hidden||oe,!N.hidden&&d.paint(ie,`${pe} ${I}`,K!=null)}function q(){clearTimeout(O),U=void 0}function V(ie,pe){if(K=void 0,!E||U!=null||!Number.isFinite(ie)||ie===E.value||ie<E.min||ie>E.max){ee();return}ge(k,i,a,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:a},data:{temperature:ie}},pe)!==!1&&(U=ie,O=setTimeout(()=>{q(),ee()},5e3)),ee()}v.addEventListener("click",()=>V(E?.down,v)),M.addEventListener("click",()=>V(E?.up,M)),y.addEventListener("input",()=>{!E||U!=null||!Number.isFinite(y.valueAsNumber)||(K=y.valueAsNumber,ee())}),y.addEventListener("change",()=>V(y.valueAsNumber,y));function H(){K=void 0,ee()}y.addEventListener("blur",H),y.addEventListener("pointercancel",H);function ae(ie,pe){k=ie,t=pe;let oe=k.states?.[a],fe=oe?.attributes??{},xe=!!oe&&!Zi.has(oe.state),z=(k.locale?.language||k.language||"en").startsWith("fr"),F=I;I=k.config?.unit_system?.temperature||"°C",B=Ce(k,2).format,R=x&&I==="°C"?Ce(k,2,1).format:B;let te=E;E=qn(oe,I),!E||F!==I||te?.min!==E.min||te?.max!==E.max||te?.step!==E.step?(K=void 0,q(),E&&d.setBounds(E.min,E.max,E.step)):te.value!==E.value&&q(),L=xe&&qt(oe)?D(fe.temperature):null;let Z=String(t.name||fe.friendly_name||a||"Thermostat");j(b,Z),l.disabled=!a,l.setAttribute("aria-label",Z),Q(l,k,i,a,{...t,tap_action:t.tap_action??{action:"more-info"}}),y.setAttribute("aria-label",(z?"Consigne":"Setpoint")+" · "+Z),v.setAttribute("aria-label",z?"Diminuer la consigne":"Decrease setpoint"),M.setAttribute("aria-label",z?"Augmenter la consigne":"Increase setpoint");let me=!xe||oe.state==="off"?"off":jo.has(fe.hvac_action)?"heating":fe.hvac_action==="cooling"?"cooling":"idle";o.dataset.state=me,typeof k.themes?.darkMode=="boolean"&&(o.style.colorScheme=k.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",X(t.color,"")),u.style.color=X(t.icon_color,""),u.icon=t.icon||fe.icon||(me==="heating"?"mdi:fire":me==="cooling"?"mdi:snowflake":"mdi:radiator");let we=xe?D(fe.current_temperature):null;if(S.hidden=we==null,we!=null){j(S,`${B(we)}°`);let Oe=z?"Température actuelle":"Current temperature";S.setAttribute("aria-label",`${Oe} · ${B(we)} ${I}`),S.title=S.getAttribute("aria-label")}if(T?.update(k,oe,xe,z),se){let Oe=k.states?.[t.mode_entity||t.automation_entity||a],Ae=String(t.mode_state??Oe?.state??"").trim(),je=Ae!==""&&!Zi.has(Ae);se.setAttribute("aria-label",z?"Mode du thermostat":"Thermostat mode"),ne.forEach(({button:ye,label:Ue},Ie)=>{let Ct=t.mode_buttons[Ie],zi=String(Ct.name??"").trim(),Ai=String(Ct.state??"").trim(),Si=Ct.tap_action?.action??Ct.tap_action;j(Ue,zi),ye.hidden=!zi||!Ai||!Si||Si==="none",ye.disabled=!xe||!je,ye.setAttribute("aria-pressed",String(xe&&je&&Ai===Ae))}),G.hidden=ne.every(({button:ye})=>ye.hidden)}m(k,t,z,!!G&&!G.hidden);let Ee=de(t);P?.remove(),P=ue(k,t,Ee),P&&c.append(P),_e(o,k,t,Ee),ee()}return{rawConfig:n,isDial:h,card:o,update:ae,dispose(){q(),T?.dispose()}}}function Qi(e,t,n,i=t){let a=Ht.get(e);(!a||a.rawConfig!==i||a.isDial!==(t.variant==="dial")||a.card.parentNode!==e)&&(a?.dispose(),a=Io(e,t,i),Ht.set(e,a)),a.update(n,t)}function ea(e){Ht.get(e)?.dispose(),Ht.delete(e)}var ta=at+`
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
`;var Kt=new WeakMap,qo=1,Fo=2,$o=4,Oo=8,Wo=new Set(["unavailable","unknown"]),Bn={open_cover:{direction:"opening",state:"open",end:100,feature:qo},close_cover:{direction:"closing",state:"closed",end:0,feature:Fo}};function Bo(e){let t=e?.state??"unavailable",n=!!e&&!Wo.has(t),i=e?.attributes,a=D(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,o=n?i?.supported_features??0:0;return{state:t,available:n,position:r,features:o,assumed:i?.assumed_state===!0,moving:t==="opening"||t==="closing",positionControl:r!=null&&!!(o&$o)}}function Rn(e,t){return!(e.features&t.feature)&&!e.positionControl?!1:e.assumed?!0:e.moving?e.state!==t.direction:e.position==null?e.state!==t.state:e.position!==t.end}var Ro={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function Do(e){let t=f("div","illustrated-cover",e),n=f("div","window-frame",t),i=f("div","window-glass",n);i.setAttribute("aria-hidden","true"),f("span","window-bar",i),f("span","window-slats",i);let a=f("div","scale window-scale",n),r=f("input","window-ruler",a);return r.type="range",{frame:n,scale:a,input:r,setBounds(o,s,l){r.min=String(o),r.max=String(s),r.step=String(l)},paint(o,s,l){l||(r.value=String(o)),r.setAttribute("aria-valuetext",s)}}}function Vo(e,t,n){let i=e.host,a=t.entity,r=de(n),o=f("style");o.textContent=ta;let s=f("ha-card","cover");e.replaceChildren(o,s);let l=f("div","heading-row",s),c=f("button","heading",l),u=f("span","icon-box",c),m=Y("mdi:window-shutter");f("span","icon",u).append(m);let h=Rt(l,u,i,t.mode_badge?.tap_action),p=f("span","words",c),x=f("span","name",p),b=f("span","subtitle",p),g=t.variant==="illustrated"?Do(s):null;s.toggleAttribute("data-illustrated",!!g);let v=f("div","controls",s),w=f("button","step",v);w.append(Y("mdi:chevron-down"));let _=f("button","position",v),C=f("span","setpoint",_),A=f("span","reading",C),S=f("span","unit",C),M=Y("mdi:stop");M.classList.add("stop"),_.append(M);let d=f("button","step",v);d.append(Y("mdi:chevron-up"));let N=g??He(s),{scale:y,input:T}=N;N.setBounds(0,100,1);let k,E,L,I,B,R,P;function U(){let ne=P??B?.position??E.position,ee=ne!=null?`${ne} %`:Ro[E.state]?.[L?0:1]??"—";if(j(A,ne??ee),j(S,ne==null?"":"%"),C.toggleAttribute("data-text",ne==null),s.toggleAttribute("data-open",ne>0||E.moving||E.state==="open"),s.toggleAttribute("data-moving",E.moving),s.toggleAttribute("data-ruler",E.positionControl),g){let V=ne??(E.state==="open"?100:E.state==="closed"?0:null);g.frame.toggleAttribute("data-position-known",V!=null),g.frame.style.setProperty("--opening",`${V??100}%`)}d.disabled=!!B||!Rn(E,Bn.open_cover),w.disabled=!!B||!Rn(E,Bn.close_cover);let q=E.moving&&!!(E.features&Oo);M.hidden=!q,_.disabled=!q||B?.service==="stop_cover",_.setAttribute("aria-label",q?`${L?"Arrêter":"Stop"} · ${ee}`:ee),y.hidden=!E.positionControl,T.disabled=y.hidden||!!B,y.hidden||N.paint(ne,ee,P!=null)}function O(){clearTimeout(R),B=void 0}function K(ne,ee,q){P=void 0,ge(k,i,a,{action:"perform-action",perform_action:`cover.${ne}`,target:{entity_id:a},...q==null?{}:{data:{position:q}}},ee)!==!1&&(O(),B={service:ne,position:q,before:E},R=setTimeout(()=>{O(),U()},5e3)),U()}function le(ne,ee){let q=Bn[ne];B||!Rn(E,q)||(E.features&q.feature?K(ne,ee):K("set_cover_position",ee,q.end))}w.addEventListener("click",()=>le("close_cover",w)),d.addEventListener("click",()=>le("open_cover",d)),_.addEventListener("click",()=>{_.disabled||K("stop_cover",_)}),T.addEventListener("input",()=>{T.disabled||!Number.isInteger(T.valueAsNumber)||(P=T.valueAsNumber,U())}),T.addEventListener("change",()=>{let ne=T.valueAsNumber;!T.disabled&&Number.isInteger(ne)&&ne>=0&&ne<=100&&(ne!==E.position||E.moving)?K("set_cover_position",T,ne):G()});function G(){P=void 0,U()}T.addEventListener("blur",G),T.addEventListener("pointercancel",G);function se(ne,ee){k=ne;let q=k.states?.[a];if(E=Bo(q),E.positionControl||(P=void 0),B){let{service:H,before:ae}=B;(!E.available||E.features!==ae.features||E.state!==ae.state||H!=="stop_cover"&&E.position!==ae.position)&&O()}L=(k.locale?.language||k.language||"").startsWith("fr");let V=String(ee.name||q?.attributes?.friendly_name||a||(L?"Volet":"Cover"));j(x,V),j(b,ee.subtitle),b.hidden=!ee.subtitle,c.disabled=!a,c.setAttribute("aria-label",[V,ee.subtitle].filter(Boolean).join(" · ")),Q(c,k,i,a,{...ee,tap_action:ee.tap_action??{action:"more-info"}}),T.setAttribute("aria-label",`Position · ${V}`),w.setAttribute("aria-label",L?"Fermer":"Close"),d.setAttribute("aria-label",L?"Ouvrir":"Open"),typeof k.themes?.darkMode=="boolean"&&(s.style.colorScheme=k.themes.darkMode?"dark":"light"),s.style.setProperty("--accent-override",X(ee.color,"")),m.style.color=X(ee.icon_color,""),m.icon=ee.icon||q?.attributes?.icon||(E.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),h(k,ee,L),I?.remove(),I=ue(k,ee,r),I&&u.append(I),_e(s,k,ee,r),U()}return{rawConfig:n,variant:t.variant,card:s,update:se,dispose:O}}function na(e,t,n,i=t){let a=Kt.get(e);(!a||a.rawConfig!==i||a.variant!==t.variant||a.card.parentNode!==e)&&(a?.dispose(),a=Vo(e,t,i),Kt.set(e,a)),a.update(n,t)}function ia(e){Kt.get(e)?.dispose(),Kt.delete(e)}var aa=at+`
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
`;var Jt=new WeakMap,Vn={action:"more-info"},Ho={tap_action:{action:"toggle"},hold_action:Vn},ra=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],Ut=e=>!!e&&!["unknown","unavailable"].includes(e.state),Dn=e=>"#"+e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("");function oa(e){let t=f("button","switch",e);return t.setAttribute("role","switch"),(n,i,a,r,o)=>{t.disabled=!Ut(r),t.setAttribute("aria-label",o),t.setAttribute("aria-checked",String(r?.state==="on")),Q(t,n,i,a,Ho)}}function Ko(e,t,n){let i=f("section","light",e),a=f("div","device-row",i),r=f("button","heading",a),o=Y("mdi:lightbulb-outline");f("span","icon",r).append(o);let s=f("span","name",r),l=f("div","palette",a),c=oa(a);l.setAttribute("role","group");let u,m,h=Dn(ra[2][2]);function p(g,v){!Ut(m)||!Mt(m)||ge(u,t,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:g}},v)}let x=ra.map(([g,v,w])=>{let _=f("button","swatch",l),C=Dn(w);return _.style.setProperty("--swatch",C),_.addEventListener("click",()=>p(w,_)),{button:_,hex:C,fr:g,en:v}}),b=f("input","color-picker",f("label","swatch custom-color",l));return b.type="color",b.value=h,b.addEventListener("change",()=>{let g=b.value.slice(1).match(/../g).map(v=>Number.parseInt(v,16));p(g,b),b.value=h}),(g,v)=>{u=g;let w=m;m=u.states?.[n];let _=v?"Lumière":"Light",C=Qe(m),A=C&&Dn(C);m!==w&&A&&(h=A,b.value=A);let S=m?.state==="on";i.style.setProperty("--tone",S?A||"var(--yellow-color,#d89a43)":"var(--quiet)"),o.icon=S?"mdi:lightbulb-on":"mdi:lightbulb-outline",j(s,_),Q(r,u,t,n,{tap_action:Vn}),c(u,t,n,m,_),l.hidden=!Mt(m),l.setAttribute("aria-label",v?"Couleurs de la lumière":"Light colors");for(let{button:M,hex:d,fr:N,en:y}of x)M.disabled=!Ut(m),M.setAttribute("aria-label",v?N:y),M.setAttribute("aria-pressed",String(A===d));b.disabled=!Ut(m),b.setAttribute("aria-label",v?"Choisir une autre couleur":"Choose another color")}}function Uo(e,t){let n=e.host,i=t.entity,a=de(t),r=f("style");r.textContent=aa;let o=f("ha-card","humidifier");e.replaceChildren(r,o);let s=f("div","device-row",o),l=f("button","heading",s),c=f("span","icon-box",l),u=Y("mdi:air-humidifier");f("span","icon",c).append(u);let m=f("span","name",l),h=oa(s),p=f("output","setpoint",o),x=f("span","",p);j(f("span","unit",p),"%");let b=He(o),{scale:g,input:v}=b,w=f("div","bounds",o);w.setAttribute("aria-hidden","true");let _=f("span","",w),C=f("span","",w),A=t.light_entity&&Ko(o,n,t.light_entity),S,M,d,N,y,T,k,E=P=>`${T(P)} %`;function L(){let P=d??N??M?.value;p.hidden=P==null,P!=null&&j(x,T(P));let U=!!M&&M.min<M.max;g.hidden=w.hidden=!U,v.disabled=!U||N!=null,U&&(j(_,E(M.min)),j(C,E(M.max)),b.paint(P,E(P),d!=null))}function I(){clearTimeout(y),N=void 0}v.addEventListener("input",()=>{v.disabled||!Number.isFinite(v.valueAsNumber)||(d=v.valueAsNumber,L())}),v.addEventListener("change",()=>{let P=v.valueAsNumber;d=void 0,!v.disabled&&Number.isFinite(P)&&P!==M.value&&P>=M.min&&P<=M.max&&ge(S,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:P}},v)!==!1&&(N=P,y=setTimeout(()=>{I(),L()},5e3)),L()});let B=()=>{d=void 0,L()};v.addEventListener("blur",B),v.addEventListener("pointercancel",B);function R(P){S=P;let U=S.states?.[i],K=(S.locale?.language||S.language||"en").startsWith("fr");T=Ce(S,2).format;let le=t.name||U?.attributes?.friendly_name||i||(K?"Humidificateur":"Humidifier");j(m,le),l.disabled=!i,Q(l,S,n,i,{...t,tap_action:t.tap_action??Vn}),h(S,n,i,U,le);let G=K?"Consigne d’humidité":"Target humidity";p.setAttribute("aria-label",G),v.setAttribute("aria-label",G),u.icon=t.icon||U?.attributes?.icon||(U?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),o.toggleAttribute("data-on",U?.state==="on"),typeof S.themes?.darkMode=="boolean"&&(o.style.colorScheme=S.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",X(t.color,"")),u.style.color=X(t.icon_color,"");let se=M;M=Fn(U),!M||se?.min!==M.min||se?.max!==M.max||se?.step!==M.step?(d=void 0,I(),M&&b.setBounds(M.min,M.max,M.step)):se.value!==M.value&&I(),A?.(S,K),k?.remove(),k=ue(S,t,a),k&&c.append(k),_e(o,S,t,a),L()}return{config:t,card:o,update:R,dispose:I}}function sa(e,t,n){let i=Jt.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Uo(e,t),Jt.set(e,i)),i.update(n)}function la(e){Jt.get(e)?.dispose(),Jt.delete(e)}var ot=`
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
`;function st(e,t,n){if(!t.length)return[];let i=f("div","reading-sections",e);return t.map(a=>{let r=f(a.collapsible?"details":"section","reading-section",i),o=a.layout==="tile"&&!a.collapsible&&!!a.name;r.classList.toggle("section-tile",o),r.classList.toggle("section-inline",a.layout==="inline");let s=f(a.collapsible?"summary":"h3","section-title",r),l=f("span","section-caption",s);if(a.icon){let h=f("span","section-icon",l);h.append(Y(a.icon)),r.style.setProperty("--section-tone",X(a.color,"var(--quiet)")),r.classList.add("with-icon"),o&&r.prepend(h)}let c=f("span",null,l);a.collapsible?(s.classList.add("section-summary"),s.append(Y("mdi:chevron-right"))):s.hidden=!a.name;let u=f("div","section-items",r),m=a.items.map(h=>{let p=f(h.tap_action||h.entity&&n?"button":"div","section-reading",u),x=f("span","reading-dot",p);x.setAttribute("aria-hidden","true");let b=f("span","reading-name",p),g=f("span","reading-state",p);return h.tap_action&&!h.entity&&(p.classList.add("reading-action"),p.append(Y("mdi:chevron-right"))),{row:p,dot:x,name:b,value:g}});return{title:c,rows:m,defaultAction:n,tile:o}})}function Jo(e,t){if(t.state!=null)return t.state;if(!t.entity)return"";let n=e.states[t.entity],i=t.attribute?n?.attributes[t.attribute]:n?.state;if(i==null||["unknown","unavailable"].includes(i))return"—";let a=ve(e,t.entity,t.attribute);return!a.numeric||t.unit==null?a.text:[a.value,t.unit].filter(Boolean).join(" ")}function lt(e,t,n,i){e.forEach(({title:a,rows:r,defaultAction:o,tile:s},l)=>{let c=t.sections[l];j(a,c.name),r.forEach(({row:u,dot:m,name:h,value:p},x)=>{let b=c.items[x],g=n.states[b.entity],v=b.name??(b.state==null?g?.attributes.friendly_name??b.entity:""),w=Jo(n,b);j(h,v),h.hidden=s||!v,j(p,w),p.hidden=w==null||w==="",s&&u.localName==="button"&&u.setAttribute("aria-label",[v||c.name,w].filter(Boolean).join(" · ")),m.hidden=!b.color,b.color&&u.style.setProperty("--reading-tone",X(b.color,"var(--quiet)")),b.tap_action?Q(u,n,i,b.entity,b):b.entity&&o&&Q(u,n,i,b.entity,{...b,tap_action:o})})})}var ca=ot+`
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
`;var Hn=new WeakMap,da=new WeakMap,Go=new Set(["pause","resume","stop"]),ua=Object.freeze({}),ha=new Set(["unknown","unavailable","offline"]),pa={running:["Impression","Printing"],pause:["En pause","Paused"],prepare:["Préparation","Preparing"],slicing:["Tranchage","Slicing"],init:["Initialisation","Starting"],idle:["Au repos","Idle"],finish:["Terminée","Complete"],failed:["Échec","Failed"],canceled:["Arrêtée","Stopped"],offline:["Hors ligne","Offline"],unavailable:["Indisponible","Unavailable"],unknown:["Inconnu","Unknown"]},Kn={printing:"running",paused:"pause",preparing:"prepare",completed:"finish",finished:"finish",cancelled:"canceled",stopped:"canceled",error:"failed"},Xo=[["nozzle_entity","Buse","Nozzle","nozzle_target_entity"],["bed_entity","Plateau","Bed","bed_target_entity"],["chamber_entity","Enceinte","Chamber","chamber_target_entity"]],Yo=[["finish","Fin","Finished"],["duration","Durée","Duration"],["weight","Filament prévu","Planned filament"]],Un=new Set(["running","prepare","slicing","init","pause"]),ma=/^(?:unknown|unavailable|empty|none|\?)$/i,Zo={s:1/60,min:1,h:60,d:1440},Gt={action:"more-info"},Qo={tap_action:Gt},es={action:"toggle"},ct=e=>!!e&&!ha.has(e.state),wt=e=>!!e&&e!=="none"&&e.action!=="none";function Me(e,t=""){return f("button",("entity-info "+t).trim(),e)}function _t(e,t){let n=e?.[t];if(n?.platform!=="bambu_lab"||!n.device_id)return ua;let i=da.get(e);if(!i){i=new Map;for(let[a,r]of Object.entries(e)){let{device_id:o,platform:s,translation_key:l}=r;if(!o||s!=="bambu_lab")continue;let c=a.startsWith("button.")&&Go.has(l),u=a.startsWith("image.")&&l==="cover_image";!c&&!u||(i.has(o)||i.set(o,{}),i.get(o)[l]??=a)}da.set(e,i)}return i.get(n.device_id)??ua}function Jn(e,t){let n=D(e?.state),i=Zo[e?.attributes?.unit_of_measurement??"min"];return n===null||n<0||!Number.isFinite(i)?null:ba(Math.round(n*i),t)}function ba(e,t){let n=Math.floor(e/60),i=new Intl.NumberFormat(t),a=e%60;return[n&&i.format(n)+" h",(a||!n)&&i.format(a)+" min"].filter(Boolean).join(" ")}function xa(e,t,n){let i=e?.state;if(/^(?:[01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(i))return i;let a=Date.parse(i);if(!Number.isFinite(a))return null;let r=t.locale?.time_zone==="local"?void 0:t.config?.time_zone,o=t.locale?.time_format,s=o==="12"?!0:o==="24"?!1:void 0;return new Intl.DateTimeFormat(n,{hour:s===!1?"2-digit":"numeric",minute:"2-digit",timeZone:r,hour12:s}).format(a)}function fa(e){let t=e?.state;return/^\d{4}-\d{2}-\d{2}[T ]/.test(t)?Date.parse(t):NaN}function ts(e){let t=e?.attributes;if(!ct(e))return{kind:"unavailable"};if(t?.empty===!0||e.state.toLowerCase()==="empty")return{kind:"empty"};let n=t?.color,i=/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(n)&&!(n.length===9&&n.endsWith("00"))?n.slice(0,7):null,a=[t?.name,e.state,t?.type].find(h=>typeof h=="string"&&h.trim()&&!ma.test(h.trim()))?.trim()??"?",r=typeof t?.color_name=="string"?t.color_name.trim():"",o=t?.unknown===!0?"?":r&&!ma.test(r)&&!a.toLowerCase().includes(r.toLowerCase())?a+" · "+r:a,s=D(t?.remain),l=t?.remain_enabled!==!1&&s!==null&&s>=0&&s<=100?s:null,c=D(t?.remaining_weight_g),u=D(t?.tray_weight),m=c!==null&&c>=0?c:l!==null&&u>0?u*(l/100):null;return{kind:"spool",material:o,color:i,active:t?.active===!0,percent:l,weight:m}}function ns(e){let t=f("span","device-icon",e),n=Y("mdi:printer-3d");t.append(n);let i=Me(t,"model-preview"),a=f("img","",i);a.alt="",a.decoding="async",a.referrerPolicy="no-referrer";let r;function o(s){i.hidden=!s,n.hidden=s}return o(!1),a.addEventListener("load",()=>o(!!r)),a.addEventListener("error",()=>o(!1)),{icon:n,update(s,l,c,u){let m=ct(s)?Ge(s.attributes?.entity_picture):null,h=m?new URL(m):null;h?.origin===location.origin&&h.pathname.startsWith("/api/image_proxy/")&&h.searchParams.set("state",s.state);let p=h?.href;r!==p&&(r=p,o(!1),r?a.src=r:a.removeAttribute("src"));let x=c?"Agrandir l’image du modèle":"Enlarge model image";i.title!==x&&(i.title=x,i.setAttribute("aria-label",x)),u(i,l)}}}function is(e,t,n){let i=f("div","camera-frame",t),a=f("button","camera",i),r=f("img","",a);r.alt="",r.decoding="async",r.referrerPolicy="no-referrer";let o=f("span","camera-empty",a);o.append(Y("mdi:video-off-outline"));let s=f("span","",o),l=f("div","camera-tools",i),c=f("span","camera-zoom",l);c.setAttribute("aria-hidden","true"),c.append(Y("mdi:arrow-expand"));let u=f("span","",c),m,h,p,x,b=!1,g=!1;function v(){j(s,!m||b?x?"Caméra indisponible":"Camera unavailable":x?"Chargement de la caméra…":"Loading camera…")}function w(){if(!m||!g||document.visibilityState==="hidden")return;let A=new URL(m);A.pathname.startsWith("/api/camera_proxy/")&&A.origin===location.origin&&A.searchParams.set("_",Date.now()),r.src=A.href}function _(){clearInterval(h),h=void 0}function C(){_(),w(),g&&m&&n.startsWith("camera.")&&(h=setInterval(w,1e4))}return r.addEventListener("load",()=>{r.hidden=!1,o.hidden=!0}),r.addEventListener("error",()=>{b=!0,r.hidden=!0,o.hidden=!1,v()}),r.hidden=!0,{tools:l,connect(){p||g||(globalThis.IntersectionObserver?(p=new IntersectionObserver(([A])=>{!p||g===A.isIntersecting||(g=A.isIntersecting,C())}),p.observe(a)):(g=!0,C()))},disconnect(){p?.disconnect(),p=void 0,g=!1,_()},update(A,S){x=S;let M=A.states?.[n],d=ct(M)?Ge(M.attributes?.entity_picture):null;m!==d&&(m=d,b=!1,m||(r.removeAttribute("src"),r.hidden=!0,o.hidden=!1),C()),a.disabled=!M;let N=x?"Agrandir la caméra":"Enlarge camera";a.setAttribute("aria-label",N),j(u,x?"Agrandir":"Enlarge"),v(),Q(a,A,e,n,{tap_action:Gt})}}}function as(e,t){let n=f("section","ams",e),i=f("header","ams-header",n);f("h3","",i).append(Y("mdi:printer-3d-nozzle-outline"),"AMS");let r=Me(i,"humidity"),o=f("ul","spools",n),s=t.map((l,c)=>{let u=f("li","spool",o),m=Me(u,"spool-info"),h=f("span","spool-heading",m),p=f("span","swatch",h);p.setAttribute("aria-hidden","true"),j(f("span","slot",h),`A${c+1}`);let x=f("strong","material",h),b=f("span","spool-amounts",m),g=f("strong","spool-percent",b),v=f("span","spool-weight",b);return{id:l,row:u,button:m,swatch:p,material:x,amounts:b,percent:g,weight:v}});return{humidity:r,rows:s}}function ga(e,t,n,i,a,r=!1){let o=f("div",r?"layer":"temperature",e),s=Me(o,"label");s.tabIndex=-1;let l=f("div","measure-value",o),c=t?Me(l,"measured"):f("span","measured",l),u=f("span","",c),m=f("small","",c),h=n?Me(l,r?"total":"target"):null,p=h?f("small","",h):null;return{group:o,id:t,targetId:n,fr:i,en:a,layer:r,label:s,measured:c,main:u,unit:m,target:h,targetValue:p}}function rs(e,t){let n=f("style");n.textContent=ca;let i=f("div","printer");e.replaceChildren(n,i);let a=f("ha-card","printer-header",i),r=f("header","device",a),o=f("h2","",r),s=f("span","",o),l=Me(o,"status");l.setAttribute("aria-live","polite");let c=Me(r,"job"),u=ns(a),m=f("div","summary-values",a),h=Me(m,"completion"),p=f("span","label",h),x=f("strong","",h),b=f("span","",x);j(f("small","",x)," %");let g=f("div","schedule",m),v=Me(g,"remaining"),w=f("span","label",v),_=f("strong","",v),C=Me(g,"eta"),A=t.layer_entity||t.total_layers_entity?ga(m,t.layer_entity,t.total_layers_entity,"Couche","Layer",!0):null,S=f("div","timings",a),M=Me(S,"stage"),d=Me(S,"elapsed"),N=f("div","print-result",a),y=Yo.map(([O,K,le])=>{let G=Me(N);return{key:O,fr:K,en:le,row:G,label:f("span","label",G),value:f("strong","result-value",G)}}),T=t.camera_entity?is(e.host,i,t.camera_entity):null,k=f("ha-card","temperatures",i),E=f("h3","",k),L=f("div","measures",k),I=Xo.filter(([O])=>t[O]).map(([O,K,le,G])=>ga(L,t[O],t[G],K,le));k.hidden=!I.length,A&&I.push(A);let B=t.ams_humidity_entity||t.ams_tray_entities?.length?as(i,t.ams_tray_entities??[]):null,R=f("footer","controls",i),P=[["pause","mdi:pause","Pause","Pause"],["stop","mdi:stop","Arrêter","Stop"],["light","mdi:lightbulb-outline","Lumière","Light"]].map(([O,K,le,G])=>{let se=O==="light"&&T,ne=f("button",`command ${O}`,se?T.tools:R),ee=Y(K);return ne.append(ee),{key:O,button:ne,icon:ee,label:f("span","",ne),fr:le,en:G}}),U=t.sections?.length?st(f("ha-card","",i),t.sections,Gt):[];return{config:t,card:i,modelPreview:u,name:s,job:c,status:l,camera:T,sections:U,values:m,completion:h,progressLabel:p,percentage:b,remaining:v,remainingLabel:w,time:_,schedule:g,timings:S,eta:C,elapsed:d,stage:M,result:N,resultRows:y,readingsTitle:E,layer:A,rows:I,ams:B,controls:R,actions:P}}function os(e,t,n,i,a,r,o){if(r!=="finish"){e.result.hidden=!0;return}let s=n.states?.[t.end_time_entity],l=fa(s),c=fa(n.states?.[t.start_time_entity]),u=l<=Date.now(),m=Number.isFinite(l)&&!u?null:xa(s,n,i),h=u&&l>=c?Math.round((l-c)/6e4):null,p=Jn(n.states?.[t.elapsed_time_entity],i),x=ve(n,t.filament_weight_entity),b={finish:[m,t.end_time_entity],duration:[p??(h===null?null:"≈ "+ba(h,i)),p===null?t.start_time_entity:t.elapsed_time_entity],weight:[x.numeric?x.text:null,t.filament_weight_entity]};for(let{key:g,fr:v,en:w,row:_,label:C,value:A}of e.resultRows){let[S,M]=b[g];_.hidden=S===null,j(C,a?v:w),j(A,S),o(_,M)}e.result.hidden=e.resultRows.every(({row:g})=>g.hidden)}function ss(e,t,n,i,a,r,o){let s=!t.entity||r!=="idle"&&!ha.has(r),l=A=>n.states?.[t[A]],c=D(l("progress_entity")?.state),u=c===null?null:Math.max(0,Math.min(100,c)),m=Jn(l("remaining_time_entity"),i),h=xa(l("end_time_entity"),n,i),p=Jn(l("elapsed_time_entity"),i),x=!t.entity||Un.has(r),b=l("stage_entity"),g=s&&e.result.hidden;e.completion.hidden=!g||u===null,e.remaining.hidden=!g||m===null||!x,e.eta.hidden=!g||!h||!x||r==="pause",e.schedule.hidden=e.remaining.hidden&&e.eta.hidden,e.layer&&(e.layer.group.hidden=!s),e.values.hidden=e.completion.hidden&&e.schedule.hidden&&(!e.layer||e.layer.group.hidden),e.elapsed.hidden=!g||p===null;let v=ct(b)?ke(n,t.stage_entity):"",w=b?.state?.toLowerCase(),_=v===e.status.textContent||(Kn[w]??w)===r;e.stage.hidden=!g||!x||!v||_,e.timings.hidden=e.elapsed.hidden&&e.stage.hidden,j(e.progressLabel,a?"Progression":"Progress"),j(e.remainingLabel,a?"Restant":"Remaining");let C="";u!==null&&(C=u===c?ve(n,t.progress_entity).value:Se(n,u,t.progress_entity)),j(e.percentage,C),j(e.time,m),j(e.eta,(a?"Fin à ":"Ends at ")+(h??"")),j(e.elapsed,(a?"Écoulé ":"Elapsed ")+(p??"")),j(e.stage,v),o(e.completion,t.progress_entity),o(e.remaining,t.remaining_time_entity),o(e.eta,t.end_time_entity),o(e.elapsed,t.elapsed_time_entity),o(e.stage,t.stage_entity)}function ls(e,t,n,i,a,r){let o=n.states?.[t.light_entity],s=r==="pause",l=_t(n.entities,t.entity),c=p=>t[`${p}_action`]??(l[p]?{action:"perform-action",perform_action:"button.press",target:{entity_id:l[p]}}:void 0),u=c("pause"),m=c("resume"),h=c("stop");typeof h=="string"&&(h={action:h}),wt(h)&&h.confirmation==null&&(h={...h,confirmation:{text:a?"Arrêter cette impression ?":"Stop this print?"}});for(let{key:p,button:x,icon:b,label:g,fr:v,en:w}of e.actions){let _=p==="pause",C=p==="light",A=_&&s?"resume":p,S=_?s?m:u:C?es:h;x.hidden=_?!wt(u)&&!wt(m):C?!t.light_entity:!wt(h);let M=r==="running"||s||!_&&r==="prepare",d=t[`${A}_action`]==null&&l[A],N=d?n.states?.[d]?.state:void 0;if(x.disabled=C?!ct(o):!wt(S)||!M||!!d&&(!N||N==="unavailable"),C){let y=o?.state==="on";x.setAttribute("aria-pressed",String(y)),x.setAttribute("aria-label",a?v:w),x.title=a?v:w,b.icon=y?"mdi:lightbulb-on":"mdi:lightbulb-outline"}_&&(b.icon=s?"mdi:play":"mdi:pause"),j(g,_&&s?a?"Reprendre":"Resume":a?v:w),Q(x,n,i,C?t.light_entity:t.entity,C?{tap_action:S,hold_action:Gt}:{tap_action:S})}e.controls.hidden=e.actions.every(({button:p})=>p.hidden||p.parentElement!==e.controls)}function ya(e,t,n,i){let a=Hn.get(e);(!a||a.config!==i)&&(a?.camera?.disconnect(),a=rs(e,i),Hn.set(e,a));let r=n.locale?.language||n.language||"en",o=(n.language||r).startsWith("fr"),s=(p,x)=>{x&&Q(p,n,e.host,x,Qo)},l=n.states?.[t.entity]?.state?.toLowerCase()??"unavailable",c=Object.hasOwn(Kn,l)?Kn[l]:l,u=n.states?.[t.job_entity];j(a.name,t.name||(o?"Imprimante 3D":"3D printer"));let m=_t(n.entities,t.entity).cover_image;a.modelPreview.icon.icon=t.icon||"mdi:printer-3d",a.modelPreview.update(c==="idle"?void 0:n.states?.[m],m,o,s),a.job.hidden=!ct(u)||c==="idle",j(a.job,u?.state),a.card.dataset.status=c,a.status.hidden=!t.entity;let h=Object.hasOwn(pa,c)&&pa[c][o?0:1];j(a.status,h||ke(n,t.entity)),s(a.status,t.entity),s(a.job,t.job_entity),a.camera?.connect(),a.camera?.update(n,o),os(a,t,n,r,o,c,s),ss(a,t,n,r,o,c,s),j(a.readingsTitle,o?"Températures":"Temperatures");for(let p of a.rows){let x=o?p.fr:p.en;j(p.label,x);let b=ve(n,p.id),g=b.numeric?b.value:"—",v=!p.layer&&b.unit?" "+b.unit:"";if(j(p.main,g),j(p.unit,v),p.id&&p.measured.setAttribute("aria-label",x+" "+g+v),s(p.label,p.id??p.targetId),s(p.measured,p.id),p.target){let w=ve(n,p.targetId),_=D(n.states?.[p.targetId]?.state),C=p.targetId===t.chamber_target_entity&&_===(w.unit==="°F"?32:0);if(p.target.hidden=!p.layer&&(!Un.has(c)||!w.numeric||C),!p.target.hidden){let A=p.layer?w.value:w.text,S=p.layer?o?"Nombre total de couches":"Total layers":x+" · "+(o?"Cible":"Target");j(p.targetValue," / "+A),p.target.setAttribute("aria-label",S+" "+A),p.layer||(p.target.title=(o?"Cible ":"Target ")+A),s(p.target,p.targetId)}}}if(a.ams){let p=ve(n,t.ams_humidity_entity);a.ams.humidity.hidden=!t.ams_humidity_entity||!p.numeric,j(a.ams.humidity,(o?"Humidité ":"Humidity ")+p.text),s(a.ams.humidity,t.ams_humidity_entity);let x=Ce(n,0);for(let b of a.ams.rows){let g=ts(n.states?.[b.id]),v=g.active&&Un.has(c);b.row.dataset.kind=g.kind,b.row.toggleAttribute("data-active",!!v),b.swatch.style.setProperty("--spool",g.color??""),j(b.material,g.kind==="empty"?o?"Vide":"Empty":g.material||"—"),b.percent.hidden=g.percent==null,b.weight.hidden=g.weight==null,b.amounts.hidden=b.percent.hidden&&b.weight.hidden,b.percent.hidden||j(b.percent,x.format(g.percent)+" %"),b.weight.hidden||j(b.weight,"≈ "+x.format(g.weight)+" g"),s(b.button,b.id)}}ls(a,t,n,e.host,o,c),lt(a.sections,t,n,e.host)}function va(e){Hn.get(e)?.camera?.disconnect()}var cs=Vt+ot+`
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
`,wa=new WeakMap,Gn=e=>e&&(e.action??e)!=="none";function _a(e,t){if(Gn(t))return f("button","measure-action",e)}function ka(e,t,n,i,a,r,o){e&&(e.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),Q(e,t,n,i,{tap_action:a}))}function ds(e,t){let n=f("style");n.textContent=cs;let i=f("ha-card");i.classList.toggle("side-sections",t.sections_position==="side"&&!!t.sections?.length),e.replaceChildren(n,i);let a=f("div","heading",i),r=[t.tap_action,t.hold_action,t.double_tap_action].some(Gn),o=f(r?"button":"div","identity",a),s=f("span","icon",o),l=Y("mdi:gauge");s.append(l);let c=f("span",null,o),u=f("span","name",c),m=f("span","subtitle",c),h=f(Gn(t.badge?.tap_action)?"button":"span","badge",a),p=f("div","gauge-area",i),x=f("div","gauge",p),b=_a(p,t.value_tap_action),g=f("div","face",x),{paintDial:v}=Dt(g),w=f("div","reading",g),_=f("span","label",w),C=f("div","number",w),A=f("span",null,C),S=f("span","unit",C),M=f("div","bounds",x),d=f("span",null,M),N=f("span",null,M),y=f("dl","measurements",i),T=(t.information??[]).map(E=>{let L=f("div",null,y),I=f("dt","measurement-name",L),B=f("dd","measurement-value",L);return{description:I,value:f("span",null,B),unit:f("span","unit",B),action:_a(L,E.tap_action)}});y.hidden=!T.length;let k=st(i,t.sections??[]);return{config:t,card:i,heading:a,identity:o,icon:s,glyph:l,name:u,subtitle:m,badge:h,gauge:x,paintDial:v,label:_,value:A,unit:S,lower:d,upper:N,gaugeAction:b,measurements:T,sections:k}}function za(e,t,n){let i=ve(t,n.entity,n.attribute);j(e.value,i.numeric?i.value:"—");let a=i.numeric?n.unit??i.unit:"";return j(e.unit,a),a}function Aa(e,t,n,i){let a=wa.get(e);(!a||a.config!==i)&&(a=ds(e,i),wa.set(e,a));let r=n.states[t.entity],o=r?.attributes.friendly_name??t.entity,s=(n.language||n.locale?.language||"").startsWith("fr"),l=t.name||o||(s?"Jauge":"Gauge"),c=t.label||o||l;a.card.style.setProperty("--tone",X(t.color)),a.glyph.icon=t.icon||r?.attributes.icon||"mdi:gauge",j(a.name,l),a.name.hidden=t.show_name===!1,j(a.subtitle,t.subtitle),a.subtitle.hidden=!t.subtitle,a.icon.querySelector(".signature-alert-badge")?.remove();let u=ue(n,t);u&&a.icon.append(u),a.icon.hidden=t.show_name===!1&&!u,a.identity.hidden=a.name.hidden&&a.subtitle.hidden&&a.icon.hidden,a.identity.localName==="button"&&Q(a.identity,n,e.host,t.entity,t);let m=t.badge,h=m?.name||(m?.entity?ke(n,m.entity):"");j(a.badge,h),a.badge.hidden=!h,a.heading.hidden=a.identity.hidden&&a.badge.hidden,a.badge.style.setProperty("--badge-tone",X(m?.color,"var(--quiet)")),a.badge.localName==="button"&&Q(a.badge,n,e.host,m.entity??t.entity,m);let{min:p=0,max:x=100}=t,b=t.attribute?r?.attributes[t.attribute]:r?.state,g=D(b),v=g===null?null:Math.max(0,Math.min(1,(g-p)/(x-p)));a.paintDial(v||null),j(a.label,c);let w=za(a,n,t),_=[a.value.textContent,w].filter(Boolean).join(" ");ka(a.gaugeAction,n,e.host,t.entity,t.value_tap_action,c,_);let C=t.unit??(t.attribute?"":r?.attributes.unit_of_measurement??""),A=Ce(n,6),S=M=>[A.format(M),C].filter(Boolean).join(" ");if(j(a.lower,S(p)),j(a.upper,S(x)),g===null)for(let M of["role","aria-label","aria-valuemin","aria-valuemax","aria-valuenow","aria-valuetext"])a.gauge.removeAttribute(M);else a.gauge.setAttribute("role","meter"),a.gauge.setAttribute("aria-label",c),a.gauge.setAttribute("aria-valuemin",p),a.gauge.setAttribute("aria-valuemax",x),a.gauge.setAttribute("aria-valuenow",Math.max(p,Math.min(x,g))),a.gauge.setAttribute("aria-valuetext",_);a.measurements.forEach((M,d)=>{let N=t.information[d],y=N.name||n.states[N.entity]?.attributes.friendly_name||N.entity;j(M.description,y);let T=za(M,n,N),k=[M.value.textContent,T].filter(Boolean).join(" ");ka(M.action,n,e.host,N.entity,N.tap_action,y,k)}),lt(a.sections,t,n,e.host)}var us=ot+`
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
`,Sa=new WeakMap,Ca="mdi:format-list-bulleted";function ps(e,t){let n=f("style");n.textContent=us;let i=f("ha-card");e.replaceChildren(n,i);let a=f("header","details-heading",i);a.hidden=t.show_name===!1,i.classList.toggle("headingless-details",a.hidden);let r=f("span","details-icon",a),o=Y(Ca);r.append(o);let s=f("h2","details-name",a),l=st(i,t.sections??[]);return{config:t,card:i,icon:r,glyph:o,name:s,sections:l}}function Ea(e,t,n,i){let a=Sa.get(e);(!a||a.config!==i)&&(a=ps(e,i),Sa.set(e,a));let r=(n.language||n.locale?.language||"").startsWith("fr");j(a.name,t.name||(r?"Détails":"Details")),a.glyph.icon=t.icon||Ca,a.card.style.setProperty("--tone",X(t.color)),a.icon.querySelector(".signature-alert-badge")?.remove();let o=ue(n,t);o&&a.icon.append(o),lt(a.sections,t,n,e.host)}var ms=`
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
`,Ma=new WeakMap;function ze(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function fs(e){let t=Ma.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=ms;let i=ze("ha-card","square"),a=ze("button","surface"),r=ze("div","body"),o=ze("span","main-icon"),s=ze("div","title"),l=ze("button","value"),c=ze("span","number"),u=ze("span","unit");l.append(c,u);let m=ze("button","secondary"),h=ze("span","art");h.setAttribute("aria-hidden","true");let p=ze("div","footer"),x=ze("div","buttons"),b=ze("span","alert");p.append(m,x),r.append(o,s,l,h,p),i.append(a,r,b),e.replaceChildren(n,i);let g={card:i,body:r,surface:a,icon:o,title:s,value:l,number:c,unit:u,secondary:m,art:h,buttons:x,alert:b,subViews:new Map};return Ma.set(e,g),g}function Xt(e,t){let n=t==null?"":String(t);e.textContent!==n&&(e.textContent=n)}function gs(e,t,n){if(e._signatureText===t&&e._signatureBold===n)return;e._signatureText=t,e._signatureBold=n;let a=(n?String(t).split(/(\*\*[^*\n]+\*\*)/g):[String(t)]).map((r,o)=>{if(o%2===0)return document.createTextNode(r);let s=document.createElement("strong");return s.textContent=r.slice(2,-2),s});e.replaceChildren(...a)}function Xn(e,t,n,i){let a=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,t.states?.[n]?.attributes?.entity_picture,t.states?.[n]?.attributes?.icon,!!t.states?.[n]]);e._signatureArt!==a&&(e.replaceChildren(qe(t,n,i)),e._signatureArt=a);let r=e.firstElementChild;return r?.localName==="ha-state-icon"&&(r.hass=t,r.stateObj=t.states?.[n]),r}function hs(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:t.entity||e.entity,index:n}]:[])}function bs(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function xs(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function ys(e,t,n,i){let{buttons:a,card:r,subViews:o}=e,s=hs(n),l=s.filter(p=>Ne(i,p.visibility,p.entity)),c=new Set(l.map(p=>p.index));for(let[p,x]of o)c.has(p)||(x.element.remove(),o.delete(p));let u=null;for(let p of l){let x=o.get(p.index);if(!x){let N=ze("button","sub"),y=ze("span","sub-icon"),T=ze("span","sub-label"),k=ze("span","sub-alert");N.append(y,T,k),x={element:N,icon:y,label:T,badge:k},o.set(p.index,x)}let{element:b,icon:g,label:v,badge:w}=x;b.dataset.position=String(p.index+1),b.dataset.pinIndex=String(p.index+1),(b.previousElementSibling!==u||b.parentNode!==a)&&a.insertBefore(b,u?u.nextElementSibling:a.firstElementChild),u=b;let _=i.states?.[p.entity],C=p.type==="switch",A=p.name??_?.attributes?.friendly_name??p.entity??"",S=[];(p.show_name===!0||p.name&&p.show_name!==!1)&&S.push(A),(p.show_state||p.attribute)&&S.push(De(i,p.entity,p));let M=S.join(" · ");Xt(v,M),v.hidden=!M||C,b.setAttribute("aria-label",[A,...S.filter(N=>N!==A)].filter(Boolean).join(" · ")),b.title=b.getAttribute("aria-label"),b.classList.toggle("switch",C),C?(b.setAttribute("role","switch"),b.setAttribute("aria-checked",["on","locked","open"].includes(_?.state)?"true":"false")):(b.removeAttribute("role"),b.removeAttribute("aria-checked")),g.hidden=p.show_icon===!1||C,g.hidden||Xn(g,i,p.entity,{icon:p.icon}),Le(b,{...p,color:p.color??n.color},i,p.entity);let d=ue(i,n,p.entity?[p.entity]:[]);w.replaceChildren(...d?[d]:[]),Q(b,i,t.host,p.entity,xs(p))}a.toggleAttribute("hidden",l.length===0);let m=n.controls==="measure",h=bs(n,s);a.classList.toggle("measure",m),a.classList.toggle("corner",h),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",h&&l.length>0)}var La={tap_action:{action:"more-info"}};function Na(e,t,n){let i=fs(e),{card:a,surface:r,icon:o,title:s,value:l,number:c,unit:u,secondary:m,art:h,alert:p}=i,x=t.entity,b=n.states?.[x],g=t.name??b?.attributes?.friendly_name??x??"",v=Fe(n,t.secondary,x),w=v.text.trim()!=="",_=t.state==null?ve(n,x,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},C=_.unit,A=t.illustration||t.image,S=!1;if(A){let I=Xn(h,n,x,t);S=!!I&&(I.localName==="img"||!!I.querySelector("img"))}h.toggleAttribute("hidden",!S),o.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!A),o.hidden||(Xn(o,n,x,{icon:t.icon}),Le(o,t,n,x)),a.classList.toggle("no-icon",o.hidden),a.classList.toggle("illustrated",S),a.classList.toggle("art-centered",S&&t.art_align==="center"),a.classList.toggle("card-action-only",t.card_only_action===!0);let M=D(t.progress_max);a.toggleAttribute("data-progress",M>0),M>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(D(b?.state)??0)*100/M))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",t.auto_height===!0);let d=t.auto_height===!0&&!S&&t.controls!=="measure",N=d&&!o.hidden&&t.icon_position==="bottom_right";a.classList.toggle("compact-header",d&&!N&&t.compact_header===!0),a.classList.toggle("icon-bottom-right",N),a.classList.toggle("value-right",t.value_alignment==="right"),a.classList.toggle("no-hover",t.hover===!1),a.classList.toggle("multiline",t.multiline===!0),a.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",t.center_value_without_secondary===!0&&!w&&!t.auto_height&&!S&&t.controls!=="measure"),a.style.setProperty("--dp-accent",X(t.color));let y=X(t.border_color,"");a.style.boxShadow=y?"inset 0 0 0 2px "+y:"",Xt(s,g),s.toggleAttribute("hidden",t.show_name===!1),s.title!==g&&(s.title=g),Xt(c,_.value),Xt(u,C),l.classList.toggle("textual",N&&!_.numeric),l.toggleAttribute("hidden",t.show_state===!1||_.value==="");let T=[_.value,C].filter(Boolean).join(" ");l.title!==T&&(l.title=T);let k=[g,T].filter(Boolean).join(" · ");l.ariaLabel!==k&&(l.ariaLabel=k),l.disabled=t.card_only_action===!0,Q(l,n,e.host,x,La),m.toggleAttribute("hidden",!w),gs(m,v.text,t.secondary_bold===!0),m.title!==v.text&&(m.title=v.text),m.toggleAttribute("disabled",!v.entity||t.card_only_action===!0),m.style.pointerEvents=v.entity?"":"none",v.entity&&Q(m,n,e.host,v.entity,La),r.ariaLabel!==g&&(r.ariaLabel=g),Q(r,n,e.host,x,t),ys(i,e,t,n);let E=de(t),L=ue(n,t,E);p.classList.toggle("on-icon",!o.hidden),p.replaceChildren(...L?[L]:[]),_e(a,n,t,E)}var Yt=new WeakMap,Te={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},Zt=new Set(["off","standby"]),Ia=new Set(["switch","light","input_boolean","fan","remote"]),Pa={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},vs=`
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
`;function Qt(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function Ke(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function ws(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(Ia.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&Ke(t,Te.volume)?"volume":["tv","projector"].includes(i)&&Ke(t,Te.turn_on|Te.turn_off)?"power":Ke(t,Te.play|Te.pause)?"play_pause":Ke(t,Te.volume)?"volume":Ke(t,Te.turn_on|Te.turn_off)?"power":"none"}function qa(e,t,n){if(!Qt(t))return;let i=e.entity.split(".")[0],a=Zt.has(t.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(Ia.has(i)||i==="media_player"&&Ke(t,Te[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&Ke(t,Te.volume))return"media_player.volume_set";if(n==="play_pause"){let r=xt(t.state);if(Ke(t,r?Te.pause:Te.play))return r?"media_player.media_pause":"media_player.media_play"}}}function Fa(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!Qt(t)||Zt.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:Tt(t)}function _s(e,t,n,i,a=Fa(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return Fe(e,t.secondary,t.entity).text;if(!Qt(n))return ke(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!Zt.has(n.state)&&r.media_title?a?r.media_title+" · "+We(a.position):r.media_title:ke(e,t.entity)}function $a(e){let{hass:t,item:n,entity:i,mode:a}=e.current,r=Fa(n,i,a);r?.ticking?e.stopPlayback??=jt(e.el,()=>$a(e)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null);let o=_s(t,n,i,a,null),s=r?" · "+We(r.position):"";if(e.detail.classList.toggle("with-clock",!!r),e.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),u=" · "+We(c);e.clock.dataset.reserve!==u&&(e.clock.dataset.reserve=u)}j(e.detailLabel,o),j(e.clockValue,s);let l=[e.name.textContent,o+s].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}var Yn=e=>e==null||e==="none"||e.action==="none";function Ta(e,t){let{current:n,host:i}=e,a=qa(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:t/100}),ge(n.hass,i,n.item.entity,r,t==null?e.command:e.input)}function ks(e){let t=f("article","activity"),n=f("button","main"),i=f("span","art"),a=f("span","copy"),r=f("span","name"),o=f("span","detail"),s=f("span","detail-label",o),l=f("span","detail-clock",o),c=f("span","clock-value",l);a.append(r,o),n.append(i,a);let u=f("button","command"),m=Y("mdi:power");u.append(m);let h=f("label","volume"),p=f("input","level"),x=f("output","percentage");p.type="range",p.min=0,p.max=100,p.step=1,x.setAttribute("aria-hidden","true"),h.append(p,x),t.append(n,u,h);let b={el:t,host:e,main:n,art:i,name:r,detail:o,detailLabel:s,clock:l,clockValue:c,command:u,glyph:m,volume:h,input:p,output:x};u.addEventListener("click",()=>Ta(b)),p.addEventListener("pointerdown",()=>{clearTimeout(b.reconcile),b.dragging=!0});for(let g of["pointerup","pointercancel","lostpointercapture","blur"])p.addEventListener(g,()=>{b.dragging=!1});return p.addEventListener("input",()=>{x.textContent=p.value+" %"}),p.addEventListener("change",()=>{Ta(b,Number(p.value)),clearTimeout(b.reconcile),b.reconcile=setTimeout(()=>{!b.dragging&&b.el.isConnected&&b.serverLevel!=null&&(p.value=String(b.serverLevel),x.textContent=b.serverLevel+" %")},2e3)}),b}function zs(e,t,n,i,a){let r=e.current?.hass,o=e.policyParent!==n||e.policyItem!==t;if(!o&&r&&r.connection===i.connection&&et(r,i)&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&e.ids.every(p=>r.states?.[p]===i.states?.[p])&&e.alertSensors.every(p=>r.states?.[p]===i.states?.[p]))return;let s=i.states?.[t.entity],l=ws(t,s);e.current={hass:i,item:t,entity:s,mode:l};let c=t.name??s?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",c),e.name.textContent=c,$a(e),e.main.disabled=t.tap_action!=null&&Yn(t.tap_action)&&Yn(t.hold_action)&&Yn(t.double_tap_action),Q(e.main,i,e.host,t.entity,t);let u=JSON.stringify([t.entity,t.illustration||t.image,t.icon,s?.attributes?.entity_picture,s?.attributes?.icon,i.themes?.darkMode,!!s]);if(e.artKey!==u){let p=qe(i,t.entity,t);e.artwork?e.artwork.replaceWith(p):e.art.append(p),e.artwork=p,e.artKey=u}else e.artwork.localName==="ha-state-icon"&&(e.artwork.hass=i,e.artwork.stateObj=s);o&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:gt(n.alert_manager,t.alert_manager)},e.alertSensors=Nt(e.policy),e.ids=de(t));let m=e.alertSensors.map(p=>i.states?.[p]);if(o||e.lang!==a||m.some((p,x)=>e.sources[x]!==p)){let p=ue(i,e.policy,e.ids);e.badge?.remove(),p&&e.art.append(p),e.badge=p,e.sources=m,e.lang=a,_e(e.el,i,e.policy,e.ids)}let h=qa(t,s,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let p=xt(s?.state),x=Qt(s)&&!Zt.has(s.state);e.glyph.icon=l==="power"?"mdi:power":p?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!h;let b=l==="power"?a[x?5:4]:a[p?7:6];e.command.title=b+" · "+c,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(x)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let p=s?.attributes?.volume_level,x=typeof p=="number"&&Number.isFinite(p),b=x?Math.round(Math.max(0,Math.min(1,p))*100):null;e.input.disabled=!h||!x,e.input.setAttribute("aria-label",a[8]+" · "+c);let g=b!==e.serverLevel;e.serverLevel=b,!e.dragging&&g&&(e.input.value=String(b??0),e.output.textContent=x?b+" %":"—")}}function Zn(e){let{rail:t,prev:n,next:i}=e,a=t.scrollWidth>e.frame.clientWidth+1,r=Math.abs(t.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=t.scrollWidth-t.clientWidth-1}function ja(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),o=t>0?r.find(s=>s>1):r.findLast(s=>s<-1);n.scrollBy({left:(o??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function As(e){let t=document.createElement("style");t.textContent=vs;let n=f("div","carousel"),i=f("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=f("button","step"),r=f("button","step"),o=f("div","empty");a.append(Y("mdi:chevron-left")),r.append(Y("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,o),e.replaceChildren(t,n);let s={root:e,frame:n,rail:i,prev:a,next:r,empty:o,rows:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),s.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",s.onTab,!0),a.addEventListener("click",()=>ja(s,-1)),r.addEventListener("click",()=>ja(s,1)),i.addEventListener("scroll",()=>Zn(s),{passive:!0}),s.observer=new ResizeObserver(()=>{s.navigationFrame=requestAnimationFrame(()=>Zn(s))}),s.observer.observe(i),Yt.set(e,s),s}function Oa(e){let t=Yt.get(e);if(t){Yt.delete(e),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0);for(let n of t.rows.values())clearTimeout(n.reconcile),n.stopPlayback?.();Xe(t,!0)}}function Wa(e,t,n){let i=Yt.get(e)??As(e),a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=Pa[a]??Pa.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",t.name??r[0]);let o=new Map;for(let[c,u]of(t.items??[]).entries())typeof u?.entity=="string"&&Ne(n,u.visibility,u.entity)&&o.set(c,u);for(let[c,u]of i.rows)o.has(c)||(clearTimeout(u.reconcile),u.stopPlayback?.(),i.observer.unobserve(u.el),u.el.remove(),i.rows.delete(c));let s=null;for(let[c,u]of o){let m=i.rows.get(c);m||(m=ks(e.host),m.el.dataset.pinIndex=String(c+1),i.rows.set(c,m),i.observer.observe(m.el),i.rail.insertBefore(m.el,s?s.nextElementSibling:i.rail.firstElementChild)),zs(m,u,t,n,r),s=m.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=r[1];let l=!o.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;Xe(i,!l),Zn(i)}var Ss=new Set(["color","icon_color","background","icon"]);function Ba(e,t,n){if(!e?.states||!n&&!e.entity)return null;let i=new Map;for(let[a,r]of Object.entries(e.states)){if(!r||typeof r!="object")continue;let o=Object.entries(r).filter(([s,l])=>Ss.has(s)&&typeof l=="string");o.length&&i.set(a,Object.fromEntries(o))}return i.size?{entity:e.entity||n,path:t,states:i}:null}function Ra(e,t){let n=!1;for(let i of e){let a=t.states[i.entity]?.state??"unknown",r=i.states.get(a);r!==i.selected&&(i.selected=r,n=!0)}return n}function Da(e,t){for(let{path:n,selected:i}of t)i&&Object.assign(n.reduce((a,r)=>a[r],e),i)}var Va=new WeakMap,en=new WeakMap,Cs=6e4,Es=1024,Ms=new Set(["tap_action","hold_action","double_tap_action","pause_action","resume_action","stop_action","visibility","alert_manager","pin","reactions"]),Ls=e=>typeof e=="string"&&/{[{%#]/.test(e);function Ka(e,t){let n=Re(e)==="flow",i=[];function a(r,o,s){if(Ls(r))i.push({path:o,template:r,entity:s});else if(r&&typeof r=="object"){let l=n&&o.at(-2)==="slots"?r.primary:null,c=typeof l=="string"&&l.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],u=r.entity||c||s;if(t&&r.state_styles){let m=Ba(r.state_styles,o,u);m&&t.push(m)}for(let[m,h]of Object.entries(r))m!=="entity"&&m!=="state_styles"&&!Ms.has(m)&&a(h,[...o,m],u)}}return a(e,[],e.entity),i}function Ha(e,t,n,i=""){let a=Va.get(e);a||Va.set(e,a=new Map);let r=JSON.stringify([t.template,t.entity||"",i]),o=a.get(r);if(!o){let s=en.get(e)?.get(r);en.get(e)?.delete(r),o={listeners:new Set,value:s?.expires>Date.now()?s.value:""},a.set(r,o);let l={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(l.variables={entity:t.entity,config:{entity:t.entity}}),o.subscription=Promise.resolve().then(()=>e.subscribeMessage(c=>{if(!o.listeners.size)return;o.received=!c.error;let u=c.error?"":c.result??"";if(u!==o.value){o.value=u;for(let m of o.listeners)m(u)}},l)).catch(()=>{})}return o.listeners.add(n),(o.received||o.value!=="")&&n(o.value),()=>{if(o.listeners.delete(n),!o.listeners.size){if(a.delete(r),o.received){let s=en.get(e);s||en.set(e,s=new Map),s.set(r,{value:o.value,expires:Date.now()+Cs}),s.size>Es&&s.delete(s.keys().next().value)}o.subscription.then(s=>s?.()).catch(()=>{})}}}function Ua(e,t,n,i,a){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),o=[],s=[];for(let l of t){let c=l.path.slice(0,-1).reduce((x,b)=>x[b],r),u=l.path.at(-1),m=[...new Set(Array.from(l.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),x=>x[1]||x[2]))],h=["secondary","value_secondary"].includes(u)&&m.length===1;if(c[u]=h?{text:"",entity:m[0]}:"",!n?.subscribeMessage)continue;let p=x=>{(h?c[u].text:c[u])!==x&&(c[u]=h?{text:x,entity:m[0]}:x,i())};if(/\b(?:rounded|with_unit)\s*=\s*(?:true|True)\b/.test(l.template)){let x=de({entity:l.entity,template:l.template}),b,g,v=w=>{let _=JSON.stringify(x.map(C=>w?.[C]?.display_precision));b!==_&&(b=_,g?.(),g=Ha(n,l,p,_))};v(a),s.push(v),o.push(()=>g())}else o.push(Ha(n,l,p))}return{config:r,refreshPrecision:s.length?l=>s.forEach(c=>c(l)):void 0,dispose(){for(let l of o)l()}}}var Ja=`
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
${tt}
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

`;var tn=new WeakMap,Qn=new WeakMap,Ga={action:"none"},Xa={action:"more-info"};function Ns(e,t,n,i){let a=Number(e??t);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):t}function Ps(e){return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0}function Ts(e,t){let n=new URL(t),i=o=>o.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[o,s]of e.entries()){let l=Ps(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return o;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=o)}return r}function ti(e){return((Re(e)==="navigation"?e.items:e.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?Xa:Ga)}))}function js(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function ei(e){let{page:t,card:n}=e;if(!t)return;let i=0,a=e.floating?n.getBoundingClientRect().height:0;if(a){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=t.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,a+o+12-l)}let r=Qn.get(t);if(!r&&i){let o=f("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:o,bars:new Map},Qn.set(t,r)}if(r){if(i?r.bars.set(e,i):r.bars.delete(e),!r.bars.size){r.spacer.remove(),Qn.delete(t);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==t&&t.append(r.spacer)}}function Ya(e){if(!e.visible)return;let t=Ts(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let a=e.rows[i.index].control;n===t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function Is(e){let t=()=>Ya(e),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,t);let{panel:i,page:a}=js(e.root.host);e.page=a;let r=()=>{if(i){let o=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",o.left+"px"),e.card.style.setProperty("--panel-width",o.width+"px")}ei(e)};e.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,t);a&&window.removeEventListener("resize",r),e.floating=!1,ei(e)},i&&(r(),e.observer=new ResizeObserver(r),e.observer.observe(i),a&&(e.observer.observe(e.card),window.addEventListener("resize",r)))}function qs(e,t,n){let i=f("style");i.textContent=Ja;let a=t==="navigation",r=f("ha-card",a?"structure-nav":"structure-header"),o=f(a?"nav":"div",a?"":n,r),s={root:e,card:r,frame:o,rows:[],layout:t,variant:n};if(!a){let l=f(n==="section"?"h2":"h1","heading",o);s.heading=f("button","",l),s.headingArt=f("span","glyph",s.heading),s.headingText=f("span","label",s.heading),s.headingAlert=f("span","status",s.heading)}return s.group=f("div","group",o),a&&(s.empty=f("span","empty",o)),e.replaceChildren(i,r),tn.set(e,s),a&&Is(s),s}function Fs(e){let t=f("button","item",e.group),n=f("span","glyph",t),i=f("span","caption",t),a=f("span","status",t);return{control:t,art:n,caption:i,badge:a}}function $s(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=Ve(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function Za(e,t,n,i){let a=t.states?.[n],r=i.icon??a?.attributes?.icon,o=i.show_icon!==!1&&!!(r||n);e.hidden=!o,o&&((e._icon!==r||e._entity!==n||!e.firstChild)&&(e._icon=r,e._entity=n,e.replaceChildren(r?Y(r):qe(t,n,{}))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=a))}function Qa(e,t,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&ue(t,{alert_manager:n},a);e.hidden=!r,!r&&e.firstChild&&e.replaceChildren(),r&&e.replaceChildren(r)}function Os(e,t,n,i,a){let{hass:r,root:o,config:s}=e,l=n.entity,c=r.states?.[l],u=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";$s(e,t,u),t.item=n,t.control.dataset.pinIndex=String(a+1);let m=t.selector?.el||t.control;m.dataset.classes=n.css_class||"",n.feedback_color?m.style.setProperty("--feedback-color",X(n.feedback_color)):m.style.removeProperty("--feedback-color");for(let g of["start","end"]){let v=n["badge_"+g];v!==void 0&&String(v).trim()?m.setAttribute("data-badge-"+g,String(v).trim()):m.removeAttribute("data-badge-"+g),m.style.setProperty("--badge-"+g,X(n["badge_"+g+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let g=Date.parse(r.states?.[n.feedback_entity]?.state),v=g+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let w=Number.isFinite(g)&&g<=Date.now()&&v>0;m.toggleAttribute("data-feedback",w),w&&(t.feedbackTimer=setTimeout(()=>m.removeAttribute("data-feedback"),v))}else m.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let h=n.name??c?.attributes?.friendly_name??"",p=n.show_state||n.attribute||u?De(r,l,n):"",x=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?h:"",p].filter(Boolean).join(" · ");j(t.caption,x),t.caption.hidden=!x;let b=[h||(i?n.tap_action?.navigation_path:l)||"",p].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",b),t.control.title=b,Za(t.art,r,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),u&&t.selector.update(r,l,b),!i){Le(t.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let g=n.color_thresholds?t.art.style.color:X(n.background||n.color,"");m.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:g?`color-mix(in srgb, ${g} 16%, var(--surface))`:"",m.style.opacity=n.opacity==null?"":String(Ns(n.opacity,1,0,1))}u||(Q(t.control,r,o.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),Qa(t.badge,r,gt(s.alert_manager,n.alert_manager),l)}function Ws(e){let{hass:t,config:n,card:i}=e,a=e.layout==="navigation";e.itemsConfig!==n&&(e.items=ti(n),e.itemsConfig=n);let r=e.items,o=[];for(r.forEach((s,l)=>{let c=e.rows[l]??(e.rows[l]=Fs(e)),u=Ne(t,s.visibility,s.entity||n.entity);u&&Os(e,c,s,a,l),(c.selector?.el||c.control).hidden=!u,u&&o.push({...s,index:l})});e.rows.length>r.length;){let s=e.rows.pop();clearTimeout(s.feedbackTimer),(s.selector?.el||s.control).remove()}if(e.group.hidden=!o.length,e.visible=o,a){e.frame.setAttribute("aria-label",n.name||"Navigation");let s=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",s),i.hidden=!o.length&&!s,e.empty.hidden=!!o.length,!o.length&&s&&j(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let l=!s&&!i.hidden;e.floating!==l&&(e.floating=l,ei(e)),Ya(e)}else{let s=n.entity,l=n.name??t.states?.[s]?.attributes?.friendly_name??s??"";j(e.headingText,String(l)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(l)),Za(e.headingArt,t,s,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.dim_unavailable_icon||n.icon_opacity_unavailable!=null)&&Le(e.headingArt,{...n,show_background:!1},t,s);let c=n.tap_action??(s?Xa:Ga);e.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,Q(e.heading,t,e.root.host,s,{...n,tap_action:c}),Qa(e.headingAlert,t,n.alert_manager,s)}}function er(e,t,n,i){let a=i==="header"&&t.variant==="section"?"section":"page",r=tn.get(e);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==e)&&(nn(e),r=qs(e,i,a)),r.config=t,r.hass=n,Ws(r)}var tr=(e,t,n)=>er(e,t,n,"header"),nr=(e,t,n)=>er(e,t,n,"navigation");function nn(e){let t=tn.get(e);if(t){tn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect()}}var an=new Map,ni=36e5,Bs=24*ni;function kt(e,t,n=0){let i=an.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},an.size>=32&&an.clear(),an.set(t,i));let a=l=>{let c=i.formatter.formatToParts(l),u=m=>Number(c.find(h=>h.type===m).value);return Date.UTC(u("year"),u("month")-1,u("day"))},r=a(e)+n*Bs;if(i.dates.has(r))return i.dates.get(r);let o=(r-36*ni)/1e3,s=(r+36*ni)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);a(l*1e3)<r?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,s*1e3),s*1e3}var ir=new WeakMap;function ar(e,t,n,i=Date.now()){let a=[...new Set(t)].sort();if(!a.length||a.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let r;try{r=kt(i,n)}catch{return Promise.resolve(null)}let o=e.connection||e,s=ir.get(o);s||ir.set(o,s=new Map);let l=JSON.stringify([e.user?.id,n,r,a]),c=s.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;s.size>=128&&s.delete(s.keys().next().value);let u={at:i,pending:!0},m={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return u.promise=Promise.resolve().then(()=>e.callWS(m)).then(h=>{let p=new Map;for(let x of a){let b=null;for(let g of Array.isArray(h?.[x])?h[x]:[]){let v=new Date(g.start).getTime();v>=r&&v<i&&Number.isFinite(g.change)&&(b=(b??0)+g.change)}p.set(x,b)}return p}).catch(()=>null).finally(()=>{u.pending=!1}),s.set(l,u),u.promise}function ii(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function dt(e){if(!e)return null;let t=ii(e.statistic_ids),n=ii(e.subtract_statistic_ids??[]),i=ii(e.part_statistic_ids??[]),a=e.operation??"sum",r=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(s=>t.includes(s))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(s=>!t.includes(s)):i.length))return null;let o=[...new Set([...t,...n,...i])];return o.length>16?null:{total:t,subtract:n,part:i,operation:a,ids:o,factor:e.negate===!0?-r:r}}function ai(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((o,s)=>o+t.get(s),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let a=i*e.factor;return Number.isFinite(a)?a:null}var rr=`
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
${tt}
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

`;var zt=new WeakMap,Ze={action:"more-info"},Be={action:"none"},ri=e=>e===!0||e==="true",Rs=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),rn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function sr(e,t,n){if(t=String(t??""),!(e._value===t&&e._bold===n)){if(e._value=t,e._bold=n,!n){j(e,t);return}e.replaceChildren(...t.split(/\*\*(.+?)\*\*/g).map((i,a)=>{if(!(a%2))return document.createTextNode(i);let r=f("strong");return r.textContent=i,r}))}}function pt(e,t,n,i,a){let r=i?.tap_action??a;e.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,Q(e,t.hass,t.root.host,n,{...i,tap_action:r||Be})}function lr(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:cr(t)?t.entity:t.entity||e.entity,index:n+1}]:[])}function mt(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var Ds=Object.keys(Je);function cr(e){return Ds.find(t=>mt(e,Je[t]))}function Vs(e,t){let n=lr(e),i=n.filter(m=>Ne(t,m.visibility,m.entity)),a=!!(e.illustration||e.image);function r(m){let h=Je[m],p=i.find(b=>mt(b,h)),x=p?.entity;return x&&p?.show_state!==!1?{...p,entity:x,label:"",cls:h}:null}let o=r("temperature_entity"),s=a?null:r("humidity_entity"),l=n.some(m=>mt(m,"room-temperature")),u=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:u?[u]:[o,s].filter(Boolean),buttons:i.filter(m=>!cr(m))}}function Hs(e,t){let n=[];if(e.show_state!==!1&&(e.entity||e.state!=null)){let i=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.title&&e.title!==i);n.push({...e,label:a?i:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[i,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||ri(a.enabled))&&Ne(t,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function Ks(e,t){let n=e.states[t.entity],i=n?.attributes||{},a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=t.state??(a&&(i.media_title||i.app_name)||ke(e,t.entity)),o=[a&&(i.media_artist||i.media_series_title),i.source,Fe(e,t.secondary,t.entity).text],s=new Set([String(r).trim().toLowerCase()]),l=o.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let u=c.toLowerCase();return!c||s.has(u)?!1:(s.add(u),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function oi(e,t,n,i){let a=t.states[n],r=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,a?.attributes?.icon,a?.attributes?.entity_picture]);r!==e._artKey&&(e._artKey=r,e.replaceChildren(qe(t,n,i))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=a)}function Us(e){let t=f("style");t.textContent=rr;let n=f("ha-card"),i=f("button","surface",n),a=f("div","body",n),r=f("div","header",a),o=f("div","glyph",r),s=f("div","heading-text",r),l=f("div","name",s),c=f("span","subtitle",s),u=f("span","title-detail",r),m=f("div","metrics",a),h=f("button","detail",a),p=f("div","art",a),x=f("div","art-inner",p),b=f("button","art-trigger",p),g=f("div","badges",r),v=f("div","alert",a),w=f("div","footer",n),_=f("div","commands",w),C=f("div","native",w),A=f("div","progress",n),S=f("span","elapsed",A),M=f("progress","",A),d=f("span","total",A),N={root:e,card:n,surface:i,body:a,header:r,glyph:o,headingText:s,name:l,subtitle:c,titleDetail:u,metrics:m,detail:h,artwork:p,artInner:x,artButton:b,badges:g,alert:v,footer:w,commands:_,native:C,progress:A,elapsed:S,bar:M,total:d,rows:new Map,subs:new Map};return e.replaceChildren(t,n),zt.set(e,N),N}function dr(e,t,n,i){let a=zt.get(e);(!a||a.card.parentNode!==e)&&(on(e),a=Us(e)),a.config=t,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!t.multiline),r.classList.toggle("no-hover",t.hover===!1),r.style.setProperty("--accent",X(t.color));let o=X(t.border_color,"");r.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";ri(t.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",s||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=de(t),c=ue(n,t,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),_e(r,n,t,l),pt(a.surface,a,t.entity,t,rn(t.entity)?Ze:Be),a.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),a}function ur(e,t,n,i){let{config:a,hass:r}=e;j(e.name,t),j(e.subtitle,i),e.subtitle.hidden=!i,e.headingText.classList.toggle("has-subtitle",!!i),e.headingText.classList.toggle("inline-subtitle",!!i&&a.subtitle_position==="inline"),j(e.titleDetail,a.title_detail??""),e.titleDetail.hidden=!a.title_detail,e.glyph.hidden=!n,n&&(oi(e.glyph,r,a.entity,{icon:a.icon}),Le(e.glyph,a,r,a.entity)),e.header.hidden=!t&&!i&&!n&&e.badges.hidden}function pr(e,t,n){let{hass:i,config:a}=e;if(n){oi(e.artInner,i,a.entity,t);let s=e.artInner.firstChild;n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let r=D(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let o=n?e.body:e.header;return e.badges.parentNode!==o&&o.append(e.badges),!!n}function Js(e){let t=f("div","metric"),n=f("div","label",t),i=f("button","value",t),a=f("span","metric-icon",i),r=e.cls==="room-temperature"?f("span","temperature-reading",i):i,o=f("span","number",r),s=f("span","unit",r),l=f("button","detail",t),c=f("div","inline-commands",t);return{el:t,label:n,value:i,glyph:a,number:o,unit:s,detail:l,inline:c}}function Gs(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function or(e,t,n){if(n===null)return{value:"—",unit:""};let[i,a]=t.statistic_ids??[],r=!a&&!t.subtract_statistic_ids?.length&&(t.operation??"sum")==="sum"&&(t.factor??1)===1;return{value:Se(e,n,r?i:void 0,2),unit:t.unit||""}}function ut(e,t,n,i){let{hass:a}=t,r;n.statistics?r=or(a,n.statistics,ai(dt(n.statistics),i)):r=n.state!=null?Gs(n.state,n.unit):ve(a,n.entity,n.attribute);let o=n.unit??r.unit,s=o;if(n.cls==="room-temperature"){let u=r.text??n.state;o&&(s=typeof u=="string"&&u.startsWith(r.value)&&u.endsWith(o)?u.slice(r.value.length):" "+o),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}j(e.number,r.value),j(e.unit,s),e.unit.hidden=!s;let l=n.tap_action??(rn(n.entity)?Ze:Be);pt(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(rn(n.entity)?Ze:Be)},l),e.value.setAttribute("aria-label",[n.label,r.value,o].filter(Boolean).join(" "));let c=Fe(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let u=or(a,n.secondary_statistics,ai(dt(n.secondary_statistics),e.secondaryValid?i:null));c.text=[u.value,u.unit].filter(Boolean).join(" ")}sr(e.detail,c.text,t.config.secondary_bold),e.detail.hidden=!c.text,pt(e.detail,t,c.entity||n.entity,{},c.entity?Ze:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function si(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),j(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(Y(n.icon))),Le(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,ut(e,t,n,null);return}let a=dt(n.statistics),r=dt(n.secondary_statistics);if(!a){e.request=null,ut(e,t,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...a.ids,...r?.ids||[]])];e.secondaryValid=!!r&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=e.secondaryValid?s:a.ids,c=Date.now(),u;try{u=kt(c,o)}catch{e.request=null,ut(e,t,n,null);return}let m=JSON.stringify([i.user?.id,o,u,l]),h=i.connection||i;if((e.statisticsKey!==m||e.connection!==h)&&(e.statisticsKey=m,e.connection=h,e.changes=null,e.request=null),!t.statisticsVisible||document.hidden){ut(e,t,n,e.changes);return}let p=ar(i,l,o,c);e.request!==p&&(e.request=p,p.then(x=>{if(!(e.request!==p||!e.el.isConnected||zt.get(t.root)!==t)){if(kt(Date.now(),o)!==u){si(e,t,e.item);return}e.changes=x,ut(e,t,e.item,x)}})),ut(e,t,n,e.changes)}function Xs(e){let t=[...e.rows.values()].some(i=>dt(i.item?.statistics));if(t===!!e.refreshStatistics)return;if(!t){mr(e);return}e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!(!e.statisticsVisible||document.hidden)){for(let i of e.rows.values())i.item.statistics&&si(i,e,i.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics);let n=new IntersectionObserver(i=>{if(e.statisticsObserver!==n)return;let{intersectionRect:a}=i.at(-1),r=a.width>0&&a.height>0;e.statisticsVisible!==r&&(e.statisticsVisible=r,e.refreshStatistics())},{threshold:Number.EPSILON});e.statisticsObserver=n,n.observe(e.card)}function mr(e){clearTimeout(e.statisticsTimer),e.statisticsObserver?.disconnect(),e.statisticsObserver=null,e.statisticsVisible=!1,e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function fr(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function gr(e,t){let n=new Set;t.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let o=e.rows.get(r);o||e.rows.set(r,o=Js(i)),fr(e.metrics,o.el,a),si(o,e,i)});for(let[i,a]of e.rows)n.has(i)||(a.request=null,a.el.remove(),e.rows.delete(i));Xs(e),e.metrics.hidden=t.length===0}function Ys(e,t){let n=t.type==="select";if(n)return{...Ve(e.root.host),selector:n};let i=f("button","sub"),a=f("span","glyph",i),r=f("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function Zs(e,t,n){let{hass:i}=t,a=e.el,r=i.states[n.entity],o=n.name??r?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",o||"Commande"),a.title=o,e.selector){e.update(i,n.entity,o,s,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!Rs(r.state):ri(n.active),c=n.type==="badge"||mt(n,"room-status"),u=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",u),u==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let m=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&m.push(o),!c&&(n.show_state||n.attribute)&&m.push(De(i,n.entity,n)),j(e.caption,m.join(" ")),e.caption.hidden=!m.length,e.glyph.hidden=n.show_icon===!1,oi(e.glyph,i,n.entity,{icon:n.icon});let h=l&&r?.attributes?.rgb_color,p=Array.isArray(h)&&h.length===3&&h.every(Number.isFinite)?"rgb("+h.join(",")+")":void 0,x=n.color||p||(l?t.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",X(x)),Le(e.glyph,{...n,color:x,show_background:!c&&n.show_background!==!1},i,n.entity);let b=t.card.classList.contains("room")&&n.entity?.startsWith("light.")&&r?.state==="on";Lt(e.glyph,b&&!!p,i.themes?.darkMode,n.icon_outline_color);let g=u==="switch"?{action:"toggle"}:rn(n.entity)?Ze:Be;pt(a,t,n.entity,n,g),s&&(a.disabled=!0),a.dataset.disabled=String(s),s&&Q(a,i,t.root.host,n.entity,{tap_action:Be,hold_action:Be,double_tap_action:Be})}function hr(e,t,n){let i=new Set,a=new Map;for(let r of t){let o=n(r,a);if(!o)continue;let s=r.index;i.add(s);let l=e.subs.get(s),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=Ys(e,r),e.subs.set(s,l));let u=a.get(o)||0;fr(o,l.el,u),Zs(l,e,r),a.set(o,u+1)}for(let[r,o]of e.subs)i.has(r)||(o.el.remove(),e.subs.delete(r));return e.commands.hidden=!a.get(e.commands),e.badges.hidden=!a.get(e.badges),a}function br(e,t){let n=e.config,i=t?JSON.stringify([n.entity,n.hide]):"";e.controlKey!==i&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=i,t&&(e.nativeControls=Ft(e.native,{entity:n.entity,controls:"media",hide:n.hide},e.root.host))),e.nativeControls?.update(e.hass),t||(e.native.hidden=!0)}function li(e,t){let n=e.config,a=t&&n.media_layout==="aligned"&&n.media_progress===!0&&e.mediaActive?Tt(e.hass.states[n.entity]):null,r=a?.duration!=null?a:null,o=t?null:D(n.progress?.value);e.progress.hidden=!r&&o===null,e.elapsed.hidden=e.total.hidden=!r,r?(j(e.elapsed,We(r.position)),j(e.total,We(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",We(r.position)+" / "+We(r.duration))):o!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,o)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=X(n.progress?.color,"var(--accent)"),r?.ticking?e.stopPlayback??=jt(e.progress,()=>li(e,!0)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null)}function xr(e,t,n){let i=dr(e,t,n,"room"),a=Vs(t,n),r=Math.max(1,Math.min(6,Math.round(D(t.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),pr(i,t,a.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0,gr(i,a.metrics);let o=Fe(n,t.secondary,t.entity);sr(i.detail,o.text,t.secondary_bold),i.detail.hidden=!o.text,pt(i.detail,i,o.entity,{},o.entity?Ze:Be);let s=t.room_measures_position==="header"&&!a.illustrated&&!o.text&&!a.metrics.some(m=>m.cls==="state");i.metrics.classList.toggle("in-header",s),i.header.classList.toggle("with-metrics",s);let l=hr(i,a.buttons,m=>m.type==="badge"||mt(m,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let u=Math.max(0,c-(s?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+u+"px)":(o.text?180:156)+u+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,ur(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!a.illustrated&&t.show_icon!==!1),br(i,!1),li(i,!1)}function yr(e,t,n){let i=dr(e,t,n,"panel"),a=t.entity?.startsWith("media_player."),r=!a&&t.variant==="strip"?"strip":"classic";i.card.classList.add(r),i.card.classList.toggle("room-banner",!a&&t.variant==="room_header"),!a&&r==="classic"&&t.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=t,s;if(a){let p=["expanded","aligned"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(p);let x=Ks(n,t);i.mediaActive=x.active;let b=n.states[t.entity]?.attributes.entity_picture,g=p==="classic"||x.active;g?p==="expanded"&&(o={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}}):o={...t,icon:"mdi:speaker",illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!1}};let v=g&&o.illustration?.media_artwork===!0&&typeof b=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(b)&&!/[\x00-\x1f\x7f]/.test(b)?b:"";i.card.classList.toggle("art-tint",!!v),i.card.style.setProperty("--media-image",v?"url("+JSON.stringify(v)+")":"none"),s=[{entity:t.entity,state:x.title,secondary:x.detail,tap_action:t.value_tap_action,slot:1}]}else s=Hs(t,n);let l=!!(o.illustration||o.image);pr(i,o,r!=="strip"&&l),i.artButton.hidden=!0,gr(i,s);let c=lr(t).filter(p=>Ne(n,p.visibility,p.entity)),u=a&&c.find(p=>mt(p,"signature-media-open"));u&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=u.index,i.artButton.setAttribute("aria-label",u.name||"Détails"),pt(i.artButton,i,u.entity,u,Ze)):delete i.artButton.dataset.pinIndex,hr(i,c,(p,x)=>p===u&&!i.artwork.hidden?null:p.type==="badge"?i.badges:(x.get(i.commands)||0)<3?i.commands:null);let m=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",h=!a&&r==="classic"&&t.variant!=="room_header"?t.subtitle:void 0;ur(i,t.title||(r==="classic"?m:""),!1,h),br(i,a),li(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function on(e){let t=zt.get(e);if(t){zt.delete(e),mr(t);for(let n of t.rows.values())n.request=null;t.stopPlayback?.(),t.nativeControls?.dispose()}}function J(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function ce(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function W(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&J(i,"class",t),i}function sn(e,t){let n=W("style");n.textContent=t;let i=W("ha-card");return e.replaceChildren(n,i),i}function ln(e,t,n){let i=new Set(de(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let a=[...i],r=ue(t,n,a);r?(e.badge||(e.badge=W("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(r)):e.badge&&(e.badge.remove(),e.badge=void 0),_e(e.host,t,n,a)}var cn=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en";var vr=`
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
`;var dn=new WeakMap,ci=e=>e&&!["unknown","unavailable"].includes(e.state);function Qs(e,t,n,i,a,r=a(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=e.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(t==="hourly"?c.date.getTime()>=o:a(c.date)>=r)).sort((c,u)=>c.date-u.date).slice(0,n),l=s.flatMap(c=>[D(c.temperature),D(c.templow)]).filter(c=>c!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function el(e){let t=sn(e,vr),n=W("div","sw-canvas"),i=W("div","sw-clock"),a=W("time"),r=W("span");i.append(a,r),i.hidden=!0;let o=W("div","sw-current"),s=W("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=W("div"),c=W("div","sw-name"),u=W("div","sw-condition");l.append(c,u);let m=W("button","sw-current-temperature");m.type="button";let h=W("span"),p=W("span","sw-current-unit");m.append(h,p),o.append(s,l,m);let x=W("div","sw-current-metrics"),b=W("div","sw-toolbar"),g=W("div","sw-tabs");J(g,"role","group"),b.appendChild(g);let v=W("div","sw-forecast"),w=W("div","sw-status");J(w,"role","status");let _=W("div","sw-message"),C=W("ha-icon"),A=W("span");J(_,"role","status"),J(C,"aria-hidden","true"),_.append(C,A),_.hidden=!0;let S=W("div","sw-detail");J(S,"aria-live","polite");let M=W("span","sw-detail-title");S.appendChild(M),n.append(i,o,x,b,v,w,_,S),t.appendChild(n);let d={host:t,canvas:n,current:o,currentIcon:s,name:c,condition:u,temperature:m,temperatureValue:h,temperatureUnit:p,metrics:x,toolbar:b,tabs:g,forecast:v,status:w,detail:S,detailTitle:M,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};d.moreInfo=(T,k)=>{T.stopPropagation(),k&&ge(d.hass,e.host,k,{action:"more-info"},T.currentTarget)},m.addEventListener("click",T=>d.moreInfo(T,d.temperatureEntity)),d.stopSubscription=()=>{let T=d.subscription;T&&(T.active=!1,T.unsubscribe&&Promise.resolve(T.unsubscribe()).catch(()=>{}),d.subscription=null)},d.dispose=()=>{d.disposed=!0,d.stopSubscription(),d.connection?.removeEventListener?.("ready",d.retryForecast),clearTimeout(d.clockTimer),document.removeEventListener("visibilitychange",d.visibility),t.remove()},d.scheduleClock=()=>{if(clearTimeout(d.clockTimer),d.disposed||document.hidden)return;let T=d.layout==="strip"?6e4:36e5;d.clockTimer=setTimeout(()=>{d.render(!0),d.scheduleClock()},T-Date.now()%T+20)},d.visibility=()=>{document.hidden||d.render(!0),d.scheduleClock()},document.addEventListener("visibilitychange",d.visibility),d.retryForecast=()=>{d.phase!=="error"||d.disposed||(d.subscriptionKey=null,d.subscribe(),d.render())},d.subscribe=()=>{d.phase==="error"&&d.weather!==d.failedWeather&&(d.subscriptionKey=null);let T=[d.connection,d.entity,d.period,!!ci(d.weather),d.types.includes(d.period)];if(d.subscriptionKey&&T.every((E,L)=>E===d.subscriptionKey[L]))return;if(d.stopSubscription(),d.subscriptionKey=T,d.phase=ci(d.weather)?d.types.includes(d.period)?"loading":"unsupported":"unavailable",d.phase==="unavailable"?d.forecasts={}:d.phase==="unsupported"&&delete d.forecasts[d.period],d.phase!=="loading"||!d.connection?.subscribeMessage){d.phase==="loading"&&(d.phase="unavailable");return}let k=d.subscription={active:!0};d.connection.subscribeMessage(E=>{!k.active||d.disposed||(d.forecasts[d.period]=Array.isArray(E.forecast)?E.forecast:[],d.recordInputs=null,d.phase="ready",d.render(!0))},{type:"weather/subscribe_forecast",forecast_type:d.period,entity_id:d.entity}).then(E=>{k.active?k.unsubscribe=E:Promise.resolve(E()).catch(()=>{})}).catch(()=>{!k.active||d.disposed||(d.forecasts[d.period]=[],d.failedWeather=d.weather,d.phase="error",d.render(!0))})},d.readCurrent=T=>{let k=d.weather,E=ci(k)?T==="condition"?k.state:k.attributes?.[T]:null,L={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[T],I=k?.attributes?.[L]??(T==="humidity"?"%":"");return{value:T==="condition"?E:D(E),unit:I,entity:d.entity}},d.date=(T,k)=>{let E="date|"+k;return d.formatters.has(E)||d.formatters.set(E,new Intl.DateTimeFormat(k==="key"?"en-CA":d.language,{timeZone:d.timeZone,...k==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:k==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(d.hass.locale?.time_format)?{hourCycle:d.hass.locale.time_format==="12"?"h12":"h23"}:{}}:k==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:k==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),d.formatters.get(E).format(T)},d.conditionName=T=>T?d.hass.localize?.("component.weather.entity_component._.state."+T)||d.labels.conditions[T]||T:d.labels.unavailable;let N={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};d.icon=(T,k)=>{J(T,"icon","mdi:"+(N[k]||"weather-cloudy")),T.style.color=["sunny","partlycloudy","clear-night"].includes(k)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(k)?"var(--sw-rain)":"var(--sw-cloud)"};let y={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return d.render=(T=!1)=>{if(d.disposed)return;let k=new Date,E=d.layout==="strip"&&d.options.message_entity?d.hass.states[d.options.message_entity]?.state?.trim():"",L=E&&E!=="unknown"&&E!=="unavailable"?E:"",I=[bn(d.hass,d.entity),L,d.optionsKey,d.weather,d.language,d.numberFormat,d.timeZone,d.hass.locale?.time_format,d.hass.config?.unit_system?.temperature,d.forecasts[d.period],d.period,d.phase,d.selected,Math.floor(k.getTime()/36e5)];if(!T&&d.inputs&&I.length===d.inputs.length&&I.every((q,V)=>q===d.inputs[V]))return;if(d.inputs=I,n.classList.toggle("message-slot",d.layout==="strip"&&!!d.options.message_entity),_.hidden=!L,ce(A,L),L){_.title=L;let V=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(L)?"mdi:cake-variant-outline":"mdi:message-text-outline";C.icon!==V&&(C.icon=V)}i.hidden=d.layout!=="strip",i.hidden||(ce(a,d.date(k,"hour")),a.dateTime=k.toISOString(),ce(r,d.date(k,"shortdate")));let B=d.layout!=="strip"&&(d.options.show_current??d.layout==="summary");if(d.current.hidden=!B,n.style.height=d.layout==="strip"&&Number.isFinite(d.options.strip_height)?d.options.strip_height+"px":"",J(n,"data-layout",d.layout),J(n,"aria-label",d.options.name||d.configName||d.labels.weather),B){let q=d.readCurrent("temperature"),V=d.readCurrent("condition");ce(d.name,d.options.name||d.configName||d.weather?.attributes?.friendly_name||d.labels.weather),ce(d.condition,d.conditionName(V.value)),d.icon(d.currentIcon,V.value),ce(d.temperatureValue,q.value===null?"—":Se(d.hass,q.value,q.entity)),ce(d.temperatureUnit,q.value===null?"":q.unit),d.temperatureEntity=q.entity,J(d.temperature,"aria-label",d.labels.temperature+" · "+d.temperatureValue.textContent+" "+d.temperatureUnit.textContent)}let R=new Set(["humidity","wind_speed"]),P=[...R].join("|");Object.entries(d.metricNodes).forEach(([q,V])=>{V.el.hidden=!B||!R.has(q)});for(let q of R){let V=d.metricNodes[q];if(!V){let ae=W("button","sw-metric");ae.type="button";let ie=W("ha-icon");J(ie,"icon","mdi:"+y[q]),J(ie,"aria-hidden","true");let pe=W("span");ae.append(ie,pe),d.metrics.appendChild(ae),V=d.metricNodes[q]={el:ae,value:pe},ae.addEventListener("click",oe=>d.moreInfo(oe,V.entity))}let H=d.readCurrent(q);V.el.hidden=!B||H.value===null,V.entity=H.entity,ce(V.value,typeof H.value=="string"?H.value:(H.value===null?"—":Se(d.hass,H.value,H.entity))+(H.value===null||!H.unit?"":" "+H.unit)),J(V.el,"aria-label",d.labels[q]+" · "+V.value.textContent),J(V.el,"title",d.labels[q]),d.metricOrder!==P&&d.metrics.appendChild(V.el)}d.metricOrder=P,d.metrics.hidden=!B||!Object.values(d.metricNodes).some(q=>!q.el.hidden);for(let[q,V]of Object.entries(d.tabNodes))V.hidden=d.layout!=="summary"||!d.types.includes(q);for(let q of d.types){if(!d.tabNodes[q]){let H=W("button","sw-tab");H.type="button",d.tabs.appendChild(H),d.tabNodes[q]=H,H.addEventListener("click",ae=>{ae.stopPropagation(),d.period!==q&&(d.period=q,d.selected=0,d.selectedDate=null,d.subscribe(),d.render(!0))})}let V=d.tabNodes[q];ce(V,d.labels[q]),J(V,"aria-pressed",d.period===q),V.hidden=d.layout!=="summary"}d.tabs.hidden=d.layout!=="summary"||d.types.length<2,d.toolbar.hidden=d.tabs.hidden,J(d.tabs,"aria-label",d.labels.forecast);let U=d.weather?.attributes?.temperature_unit||d.hass.config?.unit_system?.temperature||"",O=d.date(k,"key"),K=L?Math.min(d.count,2):d.count,le=[d.forecasts[d.period],d.period,d.timeZone,K,Math.floor(k.getTime()/36e5),["loading","ready"].includes(d.phase)];if(!d.recordInputs||le.some((q,V)=>q!==d.recordInputs[V])){let q=le[5]?d.forecasts[d.period]||[]:[];d.recordCache=Qs(q,d.period,K,k,V=>d.date(V,"key"),O),d.recordInputs=le}let{records:G,minimum:se,maximum:ne}=d.recordCache;if(d.selectedDate){let q=G.findIndex(V=>V.datetime===d.selectedDate);d.selected=q<0?0:q}d.selected=Math.min(d.selected,Math.max(0,G.length-1)),d.selectedDate=G[d.selected]?.datetime||null,d.records=G;let ee=ne-se;if(G.forEach((q,V)=>{let H=d.entries[V];if(!H){let xe=W("button","sw-entry");xe.type="button";let he=W("span","sw-entry-label"),z=W("ha-icon","sw-entry-icon");J(z,"aria-hidden","true");let F=W("span","sw-high"),te=W("span","sw-low"),Z=W("span","sw-range"),me=W("span","sw-range-fill"),we=W("span","sw-range-point");J(Z,"aria-hidden","true"),Z.append(me,we),xe.append(he,z,F,te,Z),d.forecast.appendChild(xe),H=d.entries[V]={el:xe,label:he,icon:z,high:F,low:te,range:Z,fill:me,point:we},xe.addEventListener("click",Ee=>{Ee.stopPropagation(),d.selected=V,d.selectedDate=d.records[V]?.datetime,d.render(!0),d.layout==="strip"&&d.moreInfo(Ee,d.entity)})}let ae=D(q.temperature),ie=D(q.templow),pe=d.date(q.date,"key")===O?d.labels.today:d.date(q.date,"day"),oe=d.period==="hourly"?d.date(q.date,"hour"):pe+(d.period==="twice_daily"?`
`+(q.is_daytime===!1?d.labels.night:d.labels.day):"");ce(H.label,oe),d.icon(H.icon,q.condition),ce(H.high,ae===null?"—":Se(d.hass,ae,d.entity)+"°"),ce(H.low,d.period==="hourly"?"":ie===null?"—":Se(d.hass,ie,d.entity)+"°"),H.low.hidden=d.period==="hourly"&&d.layout!=="ranges",H.el.hidden=!1;let fe=ae!==null&&ie!==null&&ae!==ie;H.fill.hidden=!fe,H.point.hidden=fe||ae===null,H.fill.style.left=(Math.min(ae??0,ie??0)-se)/ee*100+"%",H.fill.style.width=Math.abs((ae??0)-(ie??0))/ee*100+"%",H.point.style.left=((ae??0)-se)/ee*100+"%",J(H.el,"aria-pressed",V===d.selected),J(H.el,"aria-label",d.date(q.date,"full")+(d.period==="hourly"?" "+d.date(q.date,"hour"):d.period==="twice_daily"?" "+(q.is_daytime===!1?d.labels.night:d.labels.day):"")+" · "+d.conditionName(q.condition)+" · "+d.labels.maximum+" "+H.high.textContent+(d.period==="hourly"?"":" · "+d.labels.minimum+" "+H.low.textContent)+" "+U)}),d.entries.slice(G.length).forEach(q=>{q.el.hidden=!0}),d.forecast.hidden=!G.length,d.status.hidden=!!G.length,ce(d.status,d.labels[d.phase]||d.labels.empty),d.detail.hidden=d.layout==="strip"||d.options.show_details===!1||!G.length,G.length){let q=G[d.selected];ce(d.detailTitle,(d.period==="hourly"?d.date(q.date,"hour"):d.date(q.date,"full"))+(d.period==="twice_daily"?" · "+(q.is_daytime===!1?d.labels.night:d.labels.day):"")+" · "+d.conditionName(q.condition));let V={precipitation_probability:{icon:"water-outline",unit:"%",name:d.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:d.weather?.attributes?.precipitation_unit||"",name:d.labels.precipitation},wind_speed:{icon:"weather-windy",unit:d.weather?.attributes?.wind_speed_unit||"",name:d.labels.wind_speed}};for(let[H,ae]of Object.entries(V)){let ie=d.detailNodes[H];if(!ie){let oe=W("span","sw-detail-metric"),fe=W("ha-icon"),xe=W("span");J(fe,"icon","mdi:"+ae.icon),J(fe,"aria-hidden","true"),oe.append(fe,xe),S.appendChild(oe),ie=d.detailNodes[H]={el:oe,value:xe}}let pe=D(q[H]);ie.el.hidden=pe===null,ce(ie.value,(pe===null?"—":Se(d.hass,q[H]))+(pe===null||!ae.unit?"":" "+ae.unit)),J(ie.el,"aria-label",ae.name+" · "+ie.value.textContent),J(ie.el,"title",ae.name)}}},d}function wr(e){dn.get(e)?.dispose(),dn.delete(e)}function _r(e,t,n){let i=dn.get(e),a=!i;i||(i=el(e),dn.set(e,i));let r=i.layout;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,D(i.options.count)??(i.layout==="strip"?3:6))));let o=cn(n),s=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[o,s,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=o,i.numberFormat=s,i.timeZone=l;let u=o.toLowerCase().startsWith("fr");(!i.labels||i.french!==u)&&(i.french=u,i.labels=u?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let m=i.options.entity||t.entity,h=n.connection;(i.entity!==m||i.connection!==h)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=m,i.connection=h,i.period=null,h?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[m];let p=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,x])=>p&x).map(([x])=>x),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),ln(i,n,t),(a||r!==i.layout)&&i.scheduleClock()}var kr=`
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

`;var un=new WeakMap;function tl(e,t){let n=D(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function zr(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let a of e){let r=D(a.lu??a.lc),o=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:t(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function nl(e,t,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:o=null,calmThreshold:s=0}){let l=zr(e?.[i],S=>tl(S,r)),c=a?zr(e?.[a],D):[],u=Array(16).fill(0),m=Array.from({length:16},()=>Array(4).fill(0)),h=Array(16).fill(0),p=Array(16).fill(null),x=0,b=0,g=t,v=null,w=null,_=0,C=0;for(;g<n;){for(;x<l.length&&l[x].time<=g;)v=l[x++].value;for(;b<c.length&&c[b].time<=g;)w=c[b++].value;let S=Math.min(n,l[x]?.time??n,c[b]?.time??n),M=S-g;if(!a||w!==null&&w>=0){if(a&&w<=s)_+=M;else if(v!==null){let d=Math.round(v/22.5)%16;if(u[d]+=M,C+=M,a&&M>0&&(h[d]+=w*M,p[d]=Math.max(p[d]??w,w),o!==null)){let N=w*o;m[d][N<5?0:N<10?1:N<20?2:3]+=M}}}g=S}let A=C?u.indexOf(Math.max(...u)):null;return{bins:u,speedBins:m,speedTotals:h,speedMaxima:p,wind:C,calm:_,covered:C+_,dominant:A,start:t,end:n}}function il(e){let t=sn(e,kr),n=W("div","swr-card"),i=W("div","swr-toolbar"),a=W("div","swr-tabs");J(a,"role","group"),i.append(a);let r=W("div","swr-chart"),o=W("svg","swr-svg",!0);J(o,"viewBox","0 0 320 320"),J(o,"role","group");for(let k of[39,79,118]){let E=W("circle","swr-grid",!0);J(E,"cx",160),J(E,"cy",160),J(E,"r",k),o.append(E)}let s=W("path","swr-grid",!0);J(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(k,E)=>{let L=W("path","swr-band swr-band-"+E,!0);return J(L,"aria-hidden",!0),o.append(L),L})),c=Array.from({length:16},()=>{let k=W("path","swr-sector",!0);return J(k,"role","button"),o.append(k),k}),u=[[160,22],[298,160],[160,298],[22,160]].map(([k,E])=>{let L=W("text","swr-cardinal",!0);return J(L,"x",k),J(L,"y",E),o.append(L),L}),m=W("div","swr-tooltip");J(m,"role","status"),m.hidden=!0,r.append(o,m);let h=W("div","swr-legend");J(h,"role","img");let p=["< 5","5–10","10–20","≥ 20"].map((k,E)=>{let L=W("div","swr-legend-item"),I=W("span","swr-swatch swr-band-"+E),B=W("span");return J(I,"aria-hidden",!0),ce(B,k),L.append(I,B),h.append(L),B}),x=W("div","swr-legend-unit");ce(x,"km/h"),h.append(x);let b=W("div","swr-status");J(b,"role","status");let g=W("div","swr-footer"),v=W("div"),w=W("div","swr-frequency"),_=W("div","swr-calm"),C=W("div","swr-label"),A=W("div","swr-value");v.append(C,A);let S=W("div","swr-label"),M=W("div","swr-value");w.append(S,M);let d=W("div","swr-label"),N=W("div","swr-value");_.append(d,N),g.append(v,w,_),n.append(i,r,h,b,g),t.append(n);let y={host:t,canvas:n,toolbar:i,tabs:a,chart:r,svg:o,sectors:c,bands:l,cardinals:u,tooltip:m,legend:h,legendLabels:p,status:b,footer:g,dominantLabel:C,dominantValue:A,frequencyLabel:S,frequencyValue:M,calm:_,calmLabel:d,calmValue:N,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};y.clearTimer=()=>{clearTimeout(y.timer),y.timer=null},y.active=()=>!y.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let T=y.active();return y.resize=new ResizeObserver(()=>{let k=y.active();T!==k&&(T=k,k?y.load():y.clearTimer())}),y.resize.observe(t),y.schedule=()=>{if(y.clearTimer(),y.active()&&y.directionEntity&&typeof y.hass.callWS=="function"){let k=y.cache.get(y.period),E=y.retryAt||(k?.loadedAt||Date.now())+y.refresh*1e3,L=y.inFlight?y.refresh*1e3:Math.max(1e3,E-Date.now());y.timer=setTimeout(()=>{y.active()&&y.load()},L)}},y.dispose=()=>{y.disposed=!0,y.generation++,y.clearTimer(),y.cache.clear(),y.resize.disconnect(),y.connection?.removeEventListener?.("ready",y.retryHistory),document.removeEventListener("visibilitychange",y.visibility),t.remove()},y.retryHistory=()=>{y.phase!=="error"||y.disposed||(y.retryAt=0,y.load())},y.visibility=()=>{document.hidden?y.clearTimer():y.active()&&y.load()},document.addEventListener("visibilitychange",y.visibility),n.addEventListener("click",k=>{k.stopPropagation()}),r.addEventListener("click",k=>{c.includes(k.target)||(y.selected=null,y.hovered=null,y.render())}),c.forEach((k,E)=>{let L=()=>{y.hovered=null,y.selected=y.selected===E?null:E,y.render()};k.addEventListener("pointerenter",I=>{I.pointerType!=="touch"&&(y.hovered=E,y.render())}),k.addEventListener("pointerleave",()=>{y.hovered=null,y.render()}),k.addEventListener("click",I=>{I.stopPropagation(),L()}),k.addEventListener("keydown",I=>{I.key==="Enter"||I.key===" "?(I.preventDefault(),I.stopPropagation(),L()):I.key==="Escape"&&(y.selected=null,y.hovered=null,y.render())})}),y.load=async()=>{if(y.clearTimer(),!y.active())return;if(!y.directionEntity||typeof y.hass.callWS!="function"){y.phase="configuration",y.render();return}let k=y.period,E=y.cache.get(k);if(E&&Date.now()-E.loadedAt<y.refresh*1e3){y.phase="ready",y.render(),y.schedule();return}if(y.retryAt>Date.now()){y.render(),y.schedule();return}if(y.inFlight){y.schedule();return}let L=++y.generation,I=Date.now(),B=I-k*36e5;y.inFlight=!0,y.phase=E?"ready":"loading",y.render();try{let R=await y.hass.callWS({type:"history/history_during_period",start_time:new Date(B).toISOString(),end_time:new Date(I).toISOString(),entity_ids:[...new Set([y.directionEntity,y.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(y.disposed||L!==y.generation)return;y.cache.set(k,{data:nl(R,B,I,y),loadedAt:Date.now()}),y.retryAt=0,y.phase="ready"}catch{if(y.disposed||L!==y.generation)return;y.phase="error",y.retryAt=Date.now()+y.refresh*1e3}finally{!y.disposed&&L===y.generation&&(y.inFlight=!1,y.render(),y.schedule())}},y.format=k=>y.number.format(k),y.duration=(k,E=!1)=>{let L=Math.round(k/6e4);return L<60?y.format(L)+" min":y.format(Math.floor(L/60))+" h"+(L%60?" "+(E?y.format(L%60).padStart(2,y.format(0)):y.format(L%60)+" min"):"")},y.sectorPath=(k,E,L=6)=>{let I=(P,U)=>{let O=(U-90)*Math.PI/180;return[160+P*Math.cos(O),160+P*Math.sin(O)].map(K=>K.toFixed(2)).join(" ")},B=k*22.5-9.5,R=k*22.5+9.5;return"M "+I(L,B)+" L "+I(E,B)+" A "+E.toFixed(2)+" "+E.toFixed(2)+" 0 0 1 "+I(E,R)+" L "+I(L,R)+" A "+L.toFixed(2)+" "+L.toFixed(2)+" 0 0 0 "+I(L,B)+" Z"},y.render=()=>{if(y.disposed)return;let k=[y.phase,y.period,y.cache.get(y.period)?.loadedAt,y.selected,y.hovered,y.formatKey,y.inFlight,y.showPeriodButtons].join("|");if(y.renderKey===k)return;y.renderKey=k,i.hidden=!y.showPeriodButtons,ce(C,y.labels.dominant),ce(S,y.labels.frequency),ce(d,y.labels.calmShort),_.hidden=!y.speedEntity,J(g,"data-has-calm",!!y.speedEntity),J(a,"aria-label",y.labels.period),J(o,"aria-label",y.labels.rose),[1,24,168].forEach((P,U)=>{let O=y.tabNodes[U];O||(O=W("button","swr-tab"),O.type="button",a.append(O),y.tabNodes[U]=O,O.addEventListener("click",K=>{K.stopPropagation(),y.period!==P&&(y.period=P,y.selected=null,y.hovered=null,y.generation++,y.inFlight=!1,y.retryAt=0,y.load())})),ce(O,y.labels.tabs[U]),J(O,"aria-pressed",y.period===P)}),u.forEach((P,U)=>ce(P,y.labels.cardinals[U]));let E=y.cache.get(y.period),L=E?.data,I=y.phase==="ready"&&L?.wind>0;r.hidden=!I,b.hidden=I,m.hidden=!0;let B=I&&y.speedEntity&&y.speedFactor!==null;if(h.hidden=!B,J(o,"data-speed-bands",!!B),J(h,"aria-label",y.labels.speedBands),J(n,"aria-busy",!!y.inFlight),ce(b,y.phase==="ready"?L?.calm>0?y.labels.calm:y.labels.empty:y.labels[y.phase]||y.labels.loading),ce(A,I?y.labels.directions[L.dominant]:y.phase==="ready"&&L?.calm>0?y.labels.calmShort:"—"),ce(M,I?y.format(L.bins[L.dominant]/L.wind*100)+" %":"—"),ce(N,y.speedEntity&&y.phase==="ready"&&L?.covered>0?y.duration(L.calm,!0):"—"),J(g,"title",L&&y.phase==="ready"?y.labels.coverage+" "+y.duration(L.covered)+" / "+y.duration(L.end-L.start)+(y.speedEntity?" · "+y.labels.calmShort+" "+(L.covered>0?y.duration(L.calm):"—"):""):""),J(g,"aria-description",g.getAttribute("title")),!I)return;let R=y.formatKey+"|"+y.speedUnit+"|"+!!B;if(y.chartData!==L||y.chartKey!==R){y.chartData=L,y.chartKey=R;let P=Math.max(...L.bins);y.sectorDetails=c.map((U,O)=>{let K=L.bins[O],le=K/L.wind*100,G=y.labels.directions[O]+" · "+y.format(le)+" %",se=y.speedEntity&&K?`
`+y.labels.mean+" : "+y.format(L.speedTotals[O]/K)+(y.speedUnit?" "+y.speedUnit:"")+`
`+y.labels.maximum+" : "+y.format(L.speedMaxima[O])+(y.speedUnit?" "+y.speedUnit:""):"",ne=G+" · "+y.duration(K)+se,ee=0,q=V=>Math.sqrt(36+13888*V/P);return l[O].forEach((V,H)=>{let ae=B?L.speedBins[O][H]:0;J(V,"d",ae?y.sectorPath(O,q(ee+ae),q(ee)):""),ee+=ae}),J(U,"d",K?y.sectorPath(O,Math.sqrt(36+13888*K/P)):""),J(U,"tabindex",K?0:-1),J(U,"aria-hidden",!K),J(U,"aria-label",ne),se?G+`
`+y.labels.duration+" : "+y.duration(K)+se:ne})}c.forEach((P,U)=>{J(P,"aria-pressed",y.selected===U),(y.hovered??y.selected)===U&&L.bins[U]&&(ce(m,y.sectorDetails[U]),m.hidden=!1)})},y}function Ar(e){un.get(e)?.dispose(),un.delete(e)}function Sr(e,t,n){let i=un.get(e);i||(i=il(e),un.set(e,i)),i.hass=n;let a=t,r=t.entity,o=a.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,u=a.show_period_buttons!==!1,m=[r,o,s].join("|"),h=i.connection!==n.connection;h&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==m||h)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=m,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!u&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=u;let p=cn(n),x=p.toLowerCase().startsWith("fr"),b=n.locale?.number_format,g=p+"|"+b;i.formatKey!==g&&(i.number=Ce(n,1),i.formatKey=g),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let v=m+"|"+c;i.active()?i.loadKey!==v||!i.timer&&!i.inFlight?(i.loadKey=v,i.load()):i.render():i.clearTimer(),ln(i,n,t)}var Cr=`:host {display:block; min-width:0}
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
`;var pn=[1,2,3,4,5,6],al=0;function re(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function At(e,t){e.textContent!==t&&(e.textContent=t)}function be(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&re(i,"class",t),i}var di=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function Er(e,t,n){let i=n/(di(e,t)||1);return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i]}function rl(e){let t=e[0],n=e.at(-1),i=`M${t.join(" ")}`;if(e.length===3){let a=e[1],r=Math.min(26,di(t,a)*.78,di(a,n)*.56),o=Er(a,t,r),s=Er(a,n,r);i+=` L${o.join(" ")} Q${a.join(" ")} ${s.join(" ")}`}return`${i} L${n.join(" ")}`}function ol(e,t){let n=be("g","sf-edge",!0),i=be("defs",void 0,!0),a=be("linearGradient",void 0,!0);re(a,"id",t+"-light");for(let[c,u]of[["0%","0"],["66%",".88"],["100%","1"]]){let m=be("stop","sf-reflection-color",!0);re(m,"offset",c),re(m,"stop-opacity",u),a.appendChild(m)}let r=be("mask",void 0,!0);re(r,"id",t+"-mask"),re(r,"maskUnits","userSpaceOnUse");for(let[c,u]of[["x",0],["y",0],["width","100%"],["height","100%"]])re(r,c,u);let o=be("path","sf-mask-stroke",!0);r.appendChild(o),i.append(a,r);let s=be("path","sf-line",!0),l=be("g","sf-reflections",!0);return re(l,"mask",`url(#${t}-mask)`),n.append(i,s,l),e.appendChild(n),{group:n,line:s,maskStroke:o,pulses:l,gradient:t+"-light",particles:[]}}function Mr(e){let t=be("style");t.textContent=Cr;let n=be("ha-card"),i=be("div","sf-canvas");re(i,"role","group");let a=be("svg","sf-wires",!0);re(a,"aria-hidden",!0),i.append(a),n.append(i),e.replaceChildren(t,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o="signature-flow-"+ ++al,s=h=>{h.key==="Tab"&&re(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",s,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",u=h=>{let p=(h.animation?.currentTime??0)%1e3/1e3;return h.motionDirection<0?1-p:p},m=(h,p)=>{h.animation.currentTime=Math.min((h.motionDirection<0?1-p:p)*1e3,999.9999)};r.updateMotion=h=>{let p=!!(h.direction&&!h.hidden&&h.length&&h.speed),x=r.motionPreference?.matches;if(!p||x){h.particles.forEach(A=>{re(A.flow,"display","none"),x?(A.animation?.cancel(),A.animation=null):A.animation&&A.animation.playState!=="paused"&&A.animation.pause()});return}if(!c||document.hidden){for(let{animation:A}of h.particles)A&&A.playState!=="paused"&&A.pause();return}let b=Math.min(24,Math.max(8,h.length*.6)),g=Math.min(h.demand,Math.max(1,Math.floor(h.length/(b+12)))),v=h.count!==g||h.spacedLength!==h.length,w=h.particles[0]?.animation?u(h.particles[0]):0;for(;h.particles.length<g;){let A=be("g","sf-flow",!0),S=be("rect","sf-reflection",!0);re(S,"fill",`url(#${h.gradient})`),re(S,"y",-2.7),re(S,"height",5.4),re(S,"rx",2.7),A.appendChild(S),A.style.setProperty("offset-path",h.motion),h.pulses.appendChild(A),h.particles.push({flow:A,reflection:S})}let _=h.direction<0?"reverse":"normal",C=h.speed/h.length;h.particles.forEach((A,S)=>{if(re(A.flow,"display",S<g?"inline":"none"),S>=g){A.animation&&A.animation.playState!=="paused"&&A.animation.pause();return}re(A.reflection,"width",b),re(A.reflection,"x",2.7-b);let M=v||!A.animation?(w+S/g)%1:u(A);A.animation?(A.motionDirection!==h.direction||v)&&(A.motionDirection!==h.direction&&A.animation.effect.updateTiming({direction:_}),A.motionDirection=h.direction,m(A,M)):(A.animation=A.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:_}),A.motionDirection=h.direction,A.rate=null,m(A,M)),A.rate!==C&&(A.animation.updatePlaybackRate(C),A.rate=C),A.animation.playState==="paused"&&A.animation.play()}),h.count=g,h.spacedLength=h.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=h=>{typeof requestAnimationFrame=="function"&&((h===void 0?pn:[h]).forEach(p=>r.fitTargets.add(p)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let p=[...r.fitTargets].filter(g=>!r.nodes[g].el.hidden),x=p.map(g=>r.nodes[g]);r.fitTargets.clear(),x.forEach(g=>{g.number.style.fontSize=""});let b=x.map(g=>{let v=g.number.getBoundingClientRect().width,w=g.value.parentElement.getBoundingClientRect().width-g.unit.getBoundingClientRect().width-2;return v>w&&w>0?parseFloat(getComputedStyle(g.value).fontSize)*w/v:null});x.forEach((g,v)=>{b[v]!==null&&(g.number.style.fontSize=b[v]+"px")}),r.updateLeftConnections(p)})))},r.updateLeftConnections=(h=[1,2,3])=>{if(!r.center)return;let p=h.filter(w=>[1,2,3].includes(w)&&!r.edges[w].hidden&&(w===2||i.classList.contains("sf-narrow")));if(!p.length)return;let{x,y:b}=r.center,g=i.getBoundingClientRect().left;p.map(w=>{let _=r.nodes[w],C=w===2?b:r.center[w],A=(_.unit.textContent?_.unit:_.number).getBoundingClientRect().right,S=Math.min(x-10,A-g+12);return[w,w===2?[[S,b],[x,b]]:[[S,C],[x,C],[x,b]]]}).forEach(([w,_])=>r.route(w,_))},r.draw=()=>{let h=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",h);let p=i.getBoundingClientRect();if(!p.width||!p.height)return;let x=p.width-(h?8:0);i.classList.toggle("sf-narrow",x<460),i.classList.toggle("sf-small",x<352);let b=M=>{let d=r.nodes[M].el.getBoundingClientRect();return{left:d.left-p.left,right:d.right-p.left,top:d.top-p.top,bottom:d.bottom-p.top,cx:(d.left+d.right)/2-p.left,cy:(d.top+d.bottom)/2-p.top}},g=b(1),v=b(3),w=b(5),_=p.width/2,C=p.height*r.middlePosition/100;r.center={x:_,y:C,1:g.cy,3:v.cy},re(a,"viewBox","0 0 "+p.width+" "+p.height);let A=r.route=(M,d)=>{let N=r.edges[M],y=rl(d);if(N.line.getAttribute("d")===y)return;let T=N.length&&N.points?.length===d.length&&N.points.slice(1).every((I,B)=>I[0]===d[B+1][0]&&I[1]===d[B+1][1]),k=N.particles[0],E=T&&k?.animation?(1-u(k))*N.length:null;re(N.line,"d",y),re(N.maskStroke,"d",y);let L='path("'+y+'")';N.motion=L,N.particles.forEach(I=>I.flow.style.setProperty("offset-path",L)),N.length=N.line.getTotalLength(),N.points=d,E!==null&&N.length&&m(k,Math.max(0,Math.min(1,1-E/N.length))),r.updateMotion(N)},S=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!S&&A(1,[[_,g.bottom],[_,C]]),r.updateLeftConnections(),r.edges[5].hidden||A(5,[[_,C],[w.left,C]]),!r.edges[3].hidden&&!S&&A(3,[[_,v.top],[_,C]]);for(let M of[4,6]){if(r.edges[M].hidden)continue;let d=b(M);if(M===4){let N=r.nodes[M],y=Math.max(0,N.label.getBoundingClientRect().top-p.top-d.top),T=Math.max(N.number.getBoundingClientRect().bottom,N.unit.textContent.trim()?N.unit.getBoundingClientRect().bottom:-1/0,N.secondary.textContent.trim()?N.secondary.getBoundingClientRect().bottom:-1/0)-p.top,k=Math.max(0,d.bottom-T-y);A(M,[[d.cx,d.bottom-k],[d.cx,w.top-k]])}else A(M,[[d.cx,d.top],[d.cx,w.bottom]])}r.fitValues(),re(r.junction,"cx",_),re(r.junction,"cy",C)};for(let h of pn){let p=be("div","sf-node sf-slot-"+h),x=be("span","sf-icon"),b=be("ha-icon");b.setAttribute("aria-hidden","true"),x.appendChild(b),x.appendChild(be("ha-ripple"));let g=be("span","sf-content"),v=be("span","sf-label"),w=be("span","sf-value"),_=be("span"),C=be("span","sf-unit");w.append(_,C);let A=be("span","sf-secondary");for(let S of[p,w,A])S.dataset.pinIndex=String(h);g.append(v,w,A),p.append(x,g),i.appendChild(p),r.nodes[h]={el:p,icon:b,label:v,value:w,number:_,unit:C,secondary:A,iconBox:x},r.edges[h]=ol(a,o+"-"+h)}return r.junction=be("circle","sf-junction",!0),re(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(h=>{let{intersectionRect:p}=h.at(-1),x=p.width>0&&p.height>0;c!==x&&(c=x,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",s,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(h=>h.particles.forEach(p=>p.animation?.cancel()))},r}var pi=(e,t,n)=>Math.min(n,Math.max(t,e)),mn=new WeakMap,Pr=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function sl(e,t){if(typeof e!="string")return;if(Pr.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function Lr(e,t,n,i,a){let r=n[i],o=sl(r,a),s=o&&e.states?.[o],l=typeof r=="string"&&Pr.test(r.trim()),c=i==="primary"?t.primary_unit:void 0,u,m="";if(l){let h=D(s?.state),p=h===null?null:D(h*(D(i==="primary"?t.primary_scale:1)??1));if(p!==null)u=p===h?ve(e,o).value:Se(e,p,o),m=String(c??s.attributes?.unit_of_measurement??"");else{let x=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),b=(e.locale?.language||e.language||"").startsWith("fr");u=x?i==="primary"?"—":b?"Indisponible":"Unavailable":s.state}}else{let h=t[i];u=String((h&&typeof h=="object"?h.text:h)??"").trim(),u?m=String(c??""):i==="primary"&&(u="—")}return{entity:o,state:s,direct:l,value:u,unit:m}}function ll(e,t,n,i){let a=n.direct?n.state:void 0,r=D(a?.state),o=D(e.primary_scale)??1,s=r===null?null:D(r*o*(e.invert_flow===!0?-1:1)),l=String(e.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,D(e.deadband)??0),u=e.animate===!1||s===null||Math.abs(s)<=c?0:Math.sign(s),m=(C,A)=>D(e.animation?.[C])??D(t.animation?.[C])??A,h=pi(Math.floor(m("max_arrows",5)),1,12),p=Math.max(1,m("reference",1e4)),x=l==="kW"?1e3:l==="MW"?1e6:1,b=Math.min(1,Math.abs(s??0)*x/p),g=1+(h-1)*b,v=i===void 0||Math.abs(g-i)>.6?Math.round(g):i,w=Math.max(1,m("speed",24)),_=u?Math.round(w*(1+1.6*Math.sqrt(b))):w;return{direction:u,demand:pi(v,1,h),speed:_}}function ui(e,t,n,i,a,r){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:a[r+"tap_action"]??o,hold_action:a[r+"hold_action"]??o,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};Q(e,t,n,i,s);let l=Object.values(s).some(c=>(c?.action??c)!=="none");return re(e,"aria-disabled",!l),re(e,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function Nr(e,t,n,i){let a=n.alert_manager?.show_badge===!1?null:Pt(t,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==r&&(e.badgeKey=r,e.badge?.remove(),e.badge=a&&ue(t,n,i),e.badge&&e.iconBox.append(e.badge))}function Tr(e,t,n,i=t){let a=mn.get(e);(!a||a.host.parentNode!==e)&&(mi(e),a=Mr(e),mn.set(e,a));let r=a.hass,o=a.config===t&&a.original===i&&r&&r.language===n.language&&et(r,n)&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=t,a.original=i,a.hass=n;let s=t.slots||{},l=b=>!!(s[b]&&s[b].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),u=l(1)||l(4),m=l(3)||l(6),h=u===m?50:u?75:25,p=pi(D(t.height)??310,280,600),x=!a.drawn||h!==a.middlePosition||p!==a.height;a.middlePosition=h,a.height=p,a.host.style.setProperty("--sf-full-height",p+"px"),re(a.host,"data-sf-rows",1+Number(u)+Number(m)),a.canvas.style.setProperty("--sf-middle-position",h+"%"),re(a.canvas,"aria-label",t.name||(c?"Flux":"Flows"));for(let b of pn){let g=a.nodes[b],v=a.edges[b],w=s[b]||{},_=i.slots?.[b]||w,C=!l(b),A=C||[4,6].includes(b)&&!l(5);if((g.el.hidden!==C||v.hidden!==A)&&(x=!0),g.el.hidden=C,v.hidden=A,re(v.group,"display",A?"none":"inline"),C){v.wasHidden=!0,a.updateMotion(v);continue}if(o&&g.sourceIds&&g.sourceIds.every((B,R)=>n.states?.[B]===g.sourceStates[R])){Nr(g,n,t,g.sourceIds);continue}let S=Lr(n,w,_,"primary",t.entity),M=Lr(n,w,_,"secondary",t.entity),d=M.value+(M.unit?" "+M.unit:""),N=String(w.name??S.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+b),y=X(w.color,"var(--secondary-text-color, #676767)"),T=w.icon||S.state?.attributes?.icon||"mdi:flash",k=ll(w,t,S,v.demand),E=v.wasHidden!==A||v.direction!==k.direction||v.speed!==k.speed||v.demand!==k.demand;Object.assign(v,k,{wasHidden:A}),g.el.style.getPropertyValue("--sf-color")!==y&&(g.el.style.setProperty("--sf-color",y),v.group.style.setProperty("--sf-color",y)),(g.number.textContent!==S.value||g.unit.textContent!==(S.unit?" "+S.unit:""))&&a.fitValues(b),b===4&&g.secondary.textContent!==d&&(x=!0),At(g.label,N),At(g.number,S.value),At(g.unit,S.unit?" "+S.unit:""),At(g.secondary,d),re(g.secondary,"title",d),re(g.icon,"icon",T),re(v.group,"data-direction",k.direction),E&&a.updateMotion(v);let L=[...new Set([S.entity,M.entity].filter(Boolean))];g.sourceIds=L,g.sourceStates=L.map(B=>n.states?.[B]),Nr(g,n,t,L),re(g.el,"aria-label",[N,S.value+(S.unit?" "+S.unit:""),d].filter(Boolean).join(" · ")),re(g.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+N),ui(g.el,n,e.host,S.entity,w,""),ui(g.value,n,e.host,S.entity,w,"primary_");let I=ui(g.secondary,n,e.host,M.entity,w,"secondary_");g.secondary.classList.toggle("sf-detail",!!d&&I),d||re(g.secondary,"tabindex",-1)}_e(a.host,n,t,de(i)),re(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),x&&a.draw(),a.drawn=!0}function mi(e){mn.get(e)?.dispose(),mn.delete(e)}var ft=new WeakMap,fn={action:"more-info"},jr=$t+Wn+`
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
`;function fi(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function gn(e){let t=ft.get(e);t&&(ft.delete(e),t.delegated&&Bt(e))}function cl(e,t){let n=ft.get(e);if(n&&n.kind===t)return n;gn(e);let i=f("style");i.textContent=jr;let a=f("ha-card","equipment "+t);return e.replaceChildren(i,a),n={kind:t,card:a,root:e},ft.set(e,n),n}function dl(e,t,n){let i=de(t);e.badge??=f("span","badge-slot",e.card);let a=ue(n,t,i);e.badge.replaceChildren(...a?[a]:[]),_e(e.card,n,t,i)}function ul(e,t,n){let i=ft.get(e);if(i?.kind!=="animation"&&(gn(e),i={kind:"animation",delegated:!0,root:e},ft.set(e,i)),i.raw!==t){i.raw=t;let a=[...t.sub_buttons??[]];!a.length&&t.entity?.startsWith("switch.")&&a.push({entity:t.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,o)=>{i.animations[o]&&(a[o]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...t,controls:!1,sub_buttons:a}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=Fr(n,t)),Wt(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=f("style","",e),i.style.textContent=jr),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let o=e.querySelector('[data-pin-index="'+(r+1)+'"]');o&&(o.setAttribute("aria-checked",String(a==="hue-animation-stop")),o.disabled=a==="hue-animation-disabled")})}function Ir(e,t,n){let i=!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||e.entity?.startsWith("scene.")),a=!!e.selection_entity&&!!n?.states?.[e.selection_entity]&&n.states[e.selection_entity].state===(e.name??t?.attributes?.friendly_name)&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on");return{available:i,selected:a}}function pl(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function qr(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function Fr(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return ke(e,n,i);let a=e.states?.[n],r=a?.attributes?.brightness;if(t.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let o=(e.language||e.locale?.language||"").startsWith("fr");return a.state==="off"?o?"Éteinte":"Off":Number.isFinite(r)?qr(a)+" %":o?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?ke(e,n):e.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function ml(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function $r(e,t,n){let i=f("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let a=t==="light"?Y("mdi:lightbulb"):null;a&&i.append(a);let r=f("span","name",i),o=t==="light"?f("span","state",i):null;return{button:i,name:r,state:o,icon:a,mode:t}}function Or(e,t,n,i){let a=i.states?.[n.entity],{available:r,selected:o}=Ir(n,a,i),s=n.name??a?.attributes?.friendly_name??n.entity??"";j(e.name,s),e.button.disabled=!r,e.button.setAttribute("aria-label",s);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",pl(n.palette)),e.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:fn;else{e.state.hidden=n.show_state===!1,j(e.state,Fr(i,n));let c=Qe(a,!1);e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let u=n.light_reading==="brightness"?a?.state==="on"?X(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=X(n.icon_color,c?"rgb("+c.join(",")+")":u),Lt(e.icon,!!c,i.themes?.darkMode),e.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:fn}Q(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function fl(e,t,n,i){e.card.setAttribute("role","group"),e.card.setAttribute("aria-label",n.name??fi(i,"Scènes","Scenes"));let a=n.items??[],r=e.rows??=[];for(;r.length>a.length;)r.pop().button.remove();a.forEach((o,s)=>{let l=r[s];if(!l){l=r[s]=$r(e.card,"scene",s+1),l.button.className="scene-choice";let c=f("span","swatch");c.setAttribute("aria-hidden","true"),l.button.prepend(c)}Or(l,t,{selection_entity:n.selection_entity,selection_light:n.selection_light,tap_action:n.tap_action,double_tap_action:n.double_tap_action,hold_action:n.hold_action??fn,...o},i)})}function gl(e,t,n){let i=f("div","brightness",e),a=f("div","brightness-header",i),r=f("button","preset-main",a),o=Y("mdi:lightbulb");f("span","icon",r).append(o);let s=f("span","name",r),l=f("output","",r),c=f("button","switch",a);c.setAttribute("role","switch"),c.dataset.pinIndex="2",i.classList.toggle("graduated",n);let u=n?He(i,{intervals:20,majorEvery:5,labels:!0}):null,m=u?.input??f("input","solid",i);m.type="range",m.min="0",m.max="100",m.step="1",m.dataset.pinIndex="1";function h(x,b=!1){let g=x==null?"—":x+" %";u?u.paint(x??0,g,b):(b||(m.value=String(x??0)),m.style.setProperty("--brightness",m.value+"%"),m.setAttribute("aria-valuetext",g)),j(l,g)}let p={wrap:i,button:r,name:s,out:l,input:m,icon:o,power:c,paint:h};return c.addEventListener("click",()=>{let x=p.config.entity,b=p.hass.states[x]?.state==="on";ge(p.hass,t,x,{action:"perform-action",perform_action:b?"light.turn_off":"light.turn_on",target:{entity_id:x}},c)}),m.addEventListener("pointerdown",()=>{p.dragging=!0}),m.addEventListener("pointercancel",()=>{p.dragging=!1,gi(p,t,p.config,p.hass)}),m.addEventListener("input",()=>{h(Number(m.value),!0)}),m.addEventListener("change",()=>{p.dragging=!1;let x=ml(p.config.entity,m.value);!m.disabled&&x&&ge(p.hass,t,p.config.entity,x,m)===!1&&gi(p,t,p.config,p.hass)}),m.addEventListener("pointerup",()=>{p.dragging=!1}),m.addEventListener("blur",()=>{p.dragging=!1}),p}function gi(e,t,n,i){e.hass=i,e.config=n;let a=i.states?.[n.entity],r=qr(a),{available:o}=Ir(n,a,i),s=a?.attributes?.supported_color_modes;e.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(c=>c==="onoff"||c==="unknown"),e.wrap.style.setProperty("--accent",X(n.color)),e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let l=n.name??a?.attributes?.friendly_name??n.entity??"";j(e.name,l),e.power.hidden=n.show_power_switch!==!0,e.power.hidden||(e.power.disabled=!n.entity?.startsWith("light.")||!["on","off"].includes(a?.state),e.power.setAttribute("aria-checked",String(a?.state==="on")),e.power.setAttribute("aria-label",fi(i,"Marche/arrêt","Power")+" · "+(a?.attributes?.friendly_name||l))),(!e.dragging||e.input.disabled)&&e.paint(r),e.input.setAttribute("aria-label",fi(i,"Luminosité","Brightness")+" · "+l),Q(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??fn})}function Wr(e,t,n){let i=t.mode||"light";if(i==="animation"){ul(e,t,n);return}let a=i==="brightness"&&t.brightness_style==="graduated",r=cl(e,"hue-"+i+(a?" graduated-control":"")),o=e.host;i==="brightness"?(r.control??=gl(r.card,o,a),gi(r.control,o,t,n)):i==="scene_grid"?fl(r,o,t,n):(r.tile??=$r(r.card,i==="scene"?"scene":"light"),Or(r.tile,o,t,n)),dl(r,t,n)}function hi(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,o=>o.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(a/2**(8*o))&255);let r=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let g=0;g<16;g++){let v=o+g*4;s[g]=i[v]<<24|i[v+1]<<16|i[v+2]<<8|i[v+3]}for(let g=16;g<64;g++){let v=s[g-15],w=s[g-2],_=r(v,7)^r(v,18)^v>>>3,C=r(w,17)^r(w,19)^w>>>10;s[g]=s[g-16]+_+s[g-7]+C>>>0}let[l,c,u,m,h,p,x,b]=n;for(let g=0;g<64;g++){let v=r(h,6)^r(h,11)^r(h,25),w=h&p^~h&x,_=b+v+w+t[g]+s[g]>>>0,C=r(l,2)^r(l,13)^r(l,22),A=l&c^l&u^c&u,S=C+A>>>0;b=x,x=p,p=h,h=m+_>>>0,m=u,u=c,c=l,l=_+S>>>0}[l,c,u,m,h,p,x,b].forEach((g,v)=>{n[v]=n[v]+g>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var Br=Symbol("signature-reaction-dispatched"),bi=Symbol("signature-reaction-is-current"),Rr=e=>/\{[\{%#]/.test(e);function Dr(e,t,n,i,a){let r=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,u=[],m=[],h=new Map,p=new Set,x=z=>{let F=Number(z);return Number.isFinite(F)&&F>0?Math.min(F,86400)*1e3:0},b=()=>r.location.pathname+r.location.search+r.location.hash,g=z=>z===!0||z===1||["true","on","yes","1"].includes(String(z).trim().toLowerCase()),v=z=>typeof z=="string"?z.trim()||null:Number.isFinite(z)?z:null,w=(z,F)=>!F||Object.entries(F).every(([te,Z])=>Z&&typeof Z=="object"&&!Array.isArray(Z)?w(z?.[te],Z):JSON.stringify(z?.[te])===JSON.stringify(Z)),_={capture:!0,passive:!0},C=!1,A,S=o.now(),M=!1,d,N,y=!1,T=z=>{let F=z.host,te=F.hass??z.hass,Z=F._config??z.config;return F.isConnected&&!F.editMode&&!F.preview&&te?.connection===e&&te?.user?.id===t&&!!te?.user?.is_admin===z.admin&&Z?.reactions===z.options},k=()=>{if(N&&T(N))return N;N=void 0;for(let z of c)if(T(z)){N=z;break}return N},E=()=>!C&&!M&&e.connected!==!1&&!!k(),L=(z,F)=>{z.warning!==F&&(z.warning=F,i.console.warn("Signature Reactions [règle "+z.number+"]: "+F))},I=z=>{if(z)try{Promise.resolve(z()).catch(()=>{})}catch{}},B=z=>{l(z.delayTimer),z.delayTimer=void 0,z.generation++;for(let F of[...p])F.entry===z&&F.cancel()},R=(z,F,te)=>{let Z=h.get(z);Z||(Z={active:!0,callbacks:new Set([te])},h.set(z,Z),Promise.resolve(e.subscribeMessage(me=>{if(Z.active&&!C)for(let we of Z.callbacks)we(me)},F)).then(me=>{Z.active?Z.unsubscribe=me:I(me)}).catch(()=>{if(!(!Z.active||C))for(let me of u)me.subscription===z&&L(me,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),Z.callbacks.add(te)},P=z=>{z.defaultPrevented||z.detail?.[Br]?.()},U=(z,F,te)=>{let Z=k();if(!E()||!Z||!z?.action||z.action==="none"||z.action==="navigate"&&!ne(z.navigation_path))return;let me={action:"tap",config:{entity:Z.config.entity,tap_action:z}},we=b();me[bi]=()=>E()&&T(Z)&&b()===we&&(!te||te()),F&&(me[Br]=F),Z.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:me}))},O=z=>typeof z=="string"?Rr(z):z&&typeof z=="object"&&Object.values(z).some(O),K=async(z,F,te,Z)=>{if(!Z)return F;let me=!1,we=z.data,Ee=async Ae=>Array.isArray(Ae)?Promise.all(Ae.map(Ee)):Ae&&typeof Ae=="object"?Object.fromEntries(await Promise.all(Object.entries(Ae).map(async([je,ye])=>[je,await Ee(ye)]))):typeof Ae!="string"||!Rr(Ae)?Ae:new Promise(je=>{let ye={active:!0,entry:z};p.add(ye);let Ue=Ie=>{ye.active&&(ye.active=!1,l(ye.timer),p.delete(ye),I(ye.unsubscribe),je(Ie))};ye.cancel=()=>{me=!0,Ue(void 0)},ye.timer=s(ye.cancel,1e4),Promise.resolve(e.subscribeMessage(Ie=>{Ie?.error||!E()||te!==z.generation?ye.cancel():Ue(Ie?.result)},{type:"render_template",template:Ae,variables:{event:{data:we},user_id:t},report_errors:!0})).then(Ie=>{ye.active?ye.unsubscribe=Ie:I(Ie)}).catch(ye.cancel)}),Oe=await Ee(F);return me?(E()&&te===z.generation&&L(z,"paramètre Jinja invalide ou indisponible ; action annulée."),null):Oe},le=()=>{d&&(l(d.timer),d=null)},G=()=>{for(let z of m)d&&(l(z.idleTimer),z.idleTimer=void 0),!z.idleTimer&&!z.idleFired&&!d&&!C&&(z.idleTimer=s(()=>{if(z.idleTimer=void 0,o.now()<S+z.idleAfter){G();return}E()&&(z.idleFired=!0,y=!0,q(z,{}))},Math.max(0,S+z.idleAfter-o.now())))},se=()=>{let z=d;if(!(!z||!E())){if(le(),!z.expected||b()===z.expected){let F=z.entry.generation;U(z.action,void 0,()=>z.entry.generation===F)}S=o.now(),G()}},ne=z=>{if(typeof z!="string"||!z||!/^(\/|\?|#)/.test(z)||z.startsWith("//"))return null;try{let F=new URL(z,r.location.href);return F.origin===r.location.origin?F.pathname+F.search+F.hash:null}catch{return null}},ee=async z=>{if(!E())return;let{rule:F}=z,te=z.generation,Z=await K(z,F.action,te,z.actionTemplate),me=z.returnAfter||F.return_on_false,we=me&&(F.return_mode==="action"||!!F.return_action),Ee=we?await K(z,F.return_action,te,z.returnTemplate):null;if(!E()||te!==z.generation||!Z||we&&!Ee)return;let Oe=Z.action==="navigate"?ne(Z.navigation_path):null;if(Z.action==="navigate"&&!Oe){L(z,"destination interne invalide.");return}let Ae=me?d?.entry===z?d.origin:b():void 0,je=z.returnAfter,ye=()=>te===z.generation;if(!me){U(Z,void 0,ye),S=o.now(),G();return}let Ue=!1;U(Z,()=>{if(Ue||!E()||te!==z.generation)return;if(Ue=!0,!Oe&&!we){L(z,"le retour précédent nécessite une action de navigation.");return}let Ie=we?Ee:{action:"navigate",navigation_path:Ae,navigation_replace:!0};le(),d={entry:z,origin:Ae,expected:Oe,action:Ie,deadline:je?o.now()+je:0},je&&(d.timer=s(se,je)),S=o.now(),G()},ye)},q=(z,F)=>{if(!E())return;B(z),z.data=F;let te=z.generation,Z=z.delay;Z?z.delayTimer=s(()=>{z.generation===te&&ee(z)},Z):ee(z)},V=(z,F)=>{if(F?.error){B(z),z.seeded=!1,z.initial=!1,L(z,"template invalide ; aucune action exécutée.");return}let te=z.onChange?v(F?.result):g(F?.result),Z=te!==null&&te!==!1,me=z.value,we=z.seeded,Ee=z.initial!==!1;z.initial=!1,(Z||!z.onChange)&&(z.value=te),z.seeded=!0,E()&&(Z&&(we?te!==me:Ee&&z.rule.fire_on_load===!0)&&q(z,{}),Z||(B(z),z.rule.return_on_false&&d?.entry===z&&se()))},H=()=>{E()&&d?.expected&&b()!==d.expected&&(le(),S=o.now(),G())},ae=z=>{if(!(z.isTrusted===!1||!E())&&(S=o.now(),y)){y=!1;for(let F of m)F.idleFired=!1;G()}},ie=()=>{M=!0;for(let z of u)z.seeded=!1,z.initial=!1,B(z)},pe=()=>{M=!1;for(let z of u)z.seeded=!1;d?.deadline&&(l(d.timer),d.timer=s(se,Math.max(0,d.deadline-o.now()))),S=o.now(),G()},oe=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],fe={add(z){l(A),c.add(z),xe&&z.host.addEventListener("hass-action",P),d?.deadline&&d.deadline<=o.now()&&(l(d.timer),d.timer=s(se,0)),d||G()},remove(z,F){c.delete(z),xe&&z.host.removeEventListener("hass-action",P),N===z&&(N=void 0),c.size||(l(A),F?fe.dispose():A=s(()=>fe.dispose(),2e4))},dispose(){if(!C){C=!0,l(A),le();for(let z of u)B(z),l(z.idleTimer);for(let z of h.values())z.active=!1,I(z.unsubscribe);for(let z of[...p])z.cancel();if(m.length)for(let z of oe)r.removeEventListener(z,ae,_);xe&&(r.removeEventListener("location-changed",H),r.removeEventListener("popstate",H),r.removeEventListener("hashchange",H)),e.removeEventListener?.("disconnected",ie),e.removeEventListener?.("ready",pe);for(let z of c)z.host.removeEventListener("hass-action",P);c.clear(),N=void 0,a()}}};for(let z of n){let F=z.trigger==="idle"?x(z.seconds):0,te={rule:z,number:u.length+1,generation:0,seeded:!1,onChange:z.on_change===!0,delay:x(z.delay),returnAfter:x(z.return_after),idleAfter:F,actionTemplate:O(z.action),returnTemplate:O(z.return_action)};u.push(te),z.trigger==="idle"&&m.push(te)}let xe=u.some(z=>z.returnAfter||z.rule.return_on_false),he=!1;if(fe.start=z=>{if(!(C||he)){if(z.hass.user?.id!==t){fe.dispose();return}he=!0;for(let F of u)if(F.rule.trigger!=="idle"){if(F.rule.trigger==="template"){if(typeof F.rule.template!="string"||!F.rule.template.trim())continue;F.subscription="template:"+F.rule.template,R(F.subscription,{type:"render_template",template:F.rule.template,variables:{user_id:t},report_errors:!0},te=>V(F,te));continue}z.hass.user?.is_admin&&(F.subscription="event:"+F.rule.event_type,R(F.subscription,{type:"subscribe_events",event_type:F.rule.event_type},te=>{E()&&k()?.hass.user?.is_admin&&w(te?.data,F.rule.event_data)&&q(F,te.data||{})}))}}},m.length)for(let z of oe)r.addEventListener(z,ae,_);return xe&&(r.addEventListener("location-changed",H),r.addEventListener("popstate",H),r.addEventListener("hashchange",H)),e.addEventListener?.("disconnected",ie),e.addEventListener?.("ready",pe),fe}var Vr=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=t.startsWith("fr"),o=r?"Code requis":"PIN required",s=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",u=document.createElement("dialog");u.className="signature-pin-dialog",u.setAttribute("aria-label",o),u.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(k=>'<button type="button" data-digit="'+k+'">'+k+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let m=u.querySelector("form"),h=u.querySelector("input"),p=u.querySelector(".signature-pin-error"),x=u.querySelector("[data-reveal]"),b=u.querySelector("[data-clear]"),g=[...u.querySelectorAll("[data-digit]")],v=u.querySelector('button[type="submit"]');u.querySelector("h2").textContent=o,h.setAttribute("aria-label",s),h.placeholder=s,u.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),b.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),x.setAttribute("aria-label",c),v.setAttribute("aria-label",l),h.inputMode="none",h.readOnly=!0;let w=!1,_=!1,C=!1,A=()=>/^[0-9]+$/.test(h.value),S=()=>{h.disabled=x.disabled=w||_,g.forEach(k=>{k.disabled=w||_}),b.disabled=w||_||!h.value,v.disabled=w||_||!A()},M=()=>{h.type="password",x.setAttribute("aria-pressed","false"),x.setAttribute("aria-label",c)},d=()=>{C||(C=!0,h.value="",M(),u.open&&u.close(),u.remove(),a())},N=k=>{!w&&!_&&!C&&(h.value+=k,S(),h.focus())};g.forEach(k=>k.addEventListener("click",()=>N(k.dataset.digit))),b.addEventListener("click",()=>{h.value="",S(),h.focus()}),h.addEventListener("input",S),x.addEventListener("click",()=>{let k=h.type==="password";h.type=k?"text":"password",x.setAttribute("aria-pressed",String(k)),x.setAttribute("aria-label",k?r?"Masquer le code":"Hide PIN":c),h.focus()}),u.addEventListener("keydown",k=>{if(k.key==="Escape"){k.preventDefault(),k.stopPropagation(),d();return}w||_||k.ctrlKey||k.metaKey||k.altKey||(/^[0-9]$/.test(k.key)?(k.preventDefault(),N(k.key)):["Backspace","Delete"].includes(k.key)?(k.preventDefault(),h.value=k.key==="Delete"?"":h.value.slice(0,-1),S()):k.key==="Enter"&&k.target===h&&(k.preventDefault(),v.disabled||m.requestSubmit()))}),u.querySelector("[data-close]").addEventListener("click",d);let y=k=>{let{left:E,right:L,top:I,bottom:B}=u.getBoundingClientRect();return k.target===u&&(k.clientX<E||k.clientX>L||k.clientY<I||k.clientY>B)},T=!1;u.addEventListener("pointerdown",k=>{T=y(k)}),u.addEventListener("pointercancel",()=>{T=!1}),u.addEventListener("click",k=>{let E=T&&y(k);T=!1,E&&(k.preventDefault(),k.stopPropagation(),d())}),u.addEventListener("cancel",k=>{k.preventDefault(),d()}),u.addEventListener("close",d),m.addEventListener("submit",async k=>{if(k.preventDefault(),C||w||_||!A()||!m.reportValidity())return;if(!n()){h.value="",p.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",p.hidden=!1,_=!0,S();return}w=!0,p.hidden=!0;let E=h.value;h.value="",M(),S();try{let L=await i(E);if(C)return;L?(p.textContent=L,p.hidden=!1):d()}catch{if(C)return;p.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",p.hidden=!1}finally{w=!1,C||(S(),h.focus())}}),S(),e.append(u);try{u.showModal(),h.focus()}catch{d()}return{dialog:u,dismiss:d}},xi=`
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
`;var St=new WeakMap,Hr=["hass-action","hass-more-info"];function Kr(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function yi(e,t){let n=0,i=!0;for(let a=t;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var hl=[...new Set([...xi.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function bl(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let r of hl)t.style.setProperty(r,n.getPropertyValue(r));let i=t.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=xi,i.append(a),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function xl(e,t,n,i){let{host:a,options:r,user:o}=e,{index:s,available:l}=yi(a,t);if(!l)return;if(!Kr(r,o,s))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:c,wrapper:u}=bl(a),m=e.hass.language||e.hass.locale?.language||"en",h=m.startsWith("fr"),p=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?hi(String(r.code)):null),x={};return e.pending=x,new Promise((b,g)=>{let v=()=>{let C=yi(a,t);return St.get(a)===e&&e.pending===x&&C.available&&C.index===s&&(!i||i())&&(!a.hass||a.hass.user?.id===o&&a.hass.connection===e.connection)};x.current=v;let _=Vr({root:c,lang:m,available:v,onDismiss:()=>{e.pending===x&&(e.pending=void 0),u.remove(),b()},onSubmit:C=>{if(typeof p!="string"||!/^[a-f0-9]{64}$/i.test(p))return h?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(hi(C)!==p.toLowerCase())return h?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!v())return h?"Commande expirée.":"Action expired.";try{b(n())}catch(A){g(A)}}});x.dismiss=_.dismiss})}function vi(e){let t=St.get(e);if(t){St.delete(e),t.pending?.dismiss();for(let n of Hr)e.removeEventListener(n,t.intercept,!0)}}function Ur(e,t,n){let i=t.pin,a=St.get(e);if(a&&a.config===t&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(vi(e),!i||i.enabled===!1)return;let r=new WeakSet,o={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(r.delete(s))return;let l=s.composedPath()[0],{index:c}=yi(e,l);if(!Kr(i,o.user,c))return;s.preventDefault(),s.stopImmediatePropagation();let u=structuredClone(s.detail);if(u&&typeof u=="object")for(let m of Object.getOwnPropertySymbols(s.detail))u[m]=s.detail[m];xl(o,l,()=>{let m=new CustomEvent(s.type,{detail:u,bubbles:!0,composed:!0,cancelable:!0});r.add(m),l.dispatchEvent(m)},u?.[bi])},St.set(e,o);for(let s of Hr)e.addEventListener(s,o.intercept,!0)}var hn=new WeakMap,Jr=new WeakMap,Gr=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function wi(e){return Array.isArray(e)?e.map(wi):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,wi(e[t])])):e}function yl(e,t,n){let i=new Map;for(let a of Array.isArray(e.rules)?e.rules:[]){if(!a||a.enabled===!1||!Gr(a.users,t)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:o,users:s,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let u=JSON.stringify(wi(c));i.has(u)||i.set(u,c)}return i}function _i(e,t){let n=hn.get(e);n&&(hn.delete(e),n.session?.remove(n,t))}function Xr(e){_i(e,!1)}function Yr(e,t,n){let i=t?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,o=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!a||!o||!Gr(i.users,a)){_i(e,!0);return}let s=hn.get(e);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.options===i){s.config=t,s.hass=n;return}let l=yl(i,a,r),c=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.signature===c){Object.assign(s,{config:t,options:i,hass:n});return}_i(e,!0);let u={host:e,hass:n,config:t,options:i,user:a,admin:r,connection:o,signature:c};if(hn.set(e,u),!l.size)return;let m=Jr.get(o);m||Jr.set(o,m=new Map);let h=JSON.stringify([a,c]),p=m.get(h);if(!p){let x=e.ownerDocument?.defaultView||window;p=Dr(o,a,[...l.values()],x,()=>{m.get(h)===p&&m.delete(h)}),m.set(h,p)}u.session=p,p.add(u),p.start(u)}var vl={compact:Wt,square:Na,thermostat:Qi,cover:na,humidifier:sa,printer:ya,gauge:Aa,details:Ea,activities:Wa,room:xr,panel:yr,header:tr,navigation:nr,weather:_r,wind_rose:Sr,flow:Tr,hue:Wr},wl={compact:Bt,thermostat:ea,cover:ia,humidifier:la,printer:va,activities:Oa,room:on,panel:on,header:nn,navigation:nn,weather:wr,wind_rose:Ar,flow:mi,hue:gn},_l=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function kl(e,t){let n=["header","navigation"].includes(t)?ti(e):void 0,i=new Set([...de(e),...Nt(e,n)]),a=new Set,r=!1;function o(s){if(!(!s||typeof s!="object")){s.condition==="location"&&(r=!0),s.condition==="screen"&&typeof s.media_query=="string"&&a.add(s.media_query);for(let[l,c]of Object.entries(s))["pin","reactions"].includes(l)||(_l(c)?i.add(c):typeof c=="object"&&o(c))}}return o(e),{ids:[...i],queries:a,location:r}}var ki=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static async getConfigElement(){return await import("./ha-signature-editor.js?v=fab49e476d264114"),document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return Ni(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;Pi(t,n),t=Li(t,n),this._stop(),this._config=t,this._styles=[],this._fields=Ka(t,this._styles),this._watch=kl(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;if(t==="compact"&&this._config?.compact_mode==="metrics")return 2;if(t==="humidifier")return this._config?.light_entity?4:2;if(t==="hue"&&this._config?.mode==="scene_grid")return Math.max(1,Math.ceil((this._config.items?.length??0)/2));if(t==="printer"){let n=this._config??{},{pause:i,resume:a,stop:r}=_t(this._hass?.entities,n.entity);return 1+(n.camera_entity?4:0)+(n.progress_entity||n.remaining_time_entity||n.end_time_entity||n.layer_entity||n.total_layers_entity||n.stage_entity||n.filament_weight_entity?1:0)+(n.nozzle_entity||n.bed_entity||n.chamber_entity?2:0)+Math.ceil((n.ams_tray_entities?.length??0)/2)+(n.pause_action||n.resume_action||n.stop_action||!n.camera_entity&&n.light_entity||i||a||r?1:0)+(n.sections?.length??0)}return t==="thermostat"?(this._config?.variant==="dial"?4:2)+(this._config?.mode_buttons?.length?1:0):t==="gauge"?4+(this._config?.sections?.length??0):t==="details"?1+(this._config?.sections?.length??0):t==="cover"?this._config?.variant==="illustrated"?4:2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return Ti(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),Xr(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],wl[this.constructor.kind]?.(this.shadowRoot),vi(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){this._stop(),this._connection=t.connection,this._templates=Ua(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()},t.entities),this._templateChanged=!0;let s=()=>{this._dirty=!0,this._schedule()};this._listeners.push(Oi(this._config,t.connection,s));for(let l of this._watch.queries){let c=matchMedia(l);c.addEventListener("change",s),this._listeners.push(()=>c.removeEventListener("change",s))}}if(!r&&i?.entities!==t.entities&&this._templates.refreshPrecision?.(t.entities),Ur(this,this._config,t),Yr(this,this._config,t),!r&&!a&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&et(i,t)&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(s=>t.states[s]===i.states[s])&&(n!=="printer"||Object.values(_t(t.entities,this._renderConfig?.entity)).every(s=>t.states[s]===i.states[s])))return;let o=Ra(this._styles,t);(this._templateChanged||o)&&(this._templateChanged=!1,this._renderConfig=this._fields.length||this._styles.length?structuredClone(this._templates.config):this._config,Da(this._renderConfig,this._styles),this._fields.length&&En(this._config,this._renderConfig)),this._last=t,vl[n](this.shadowRoot,this._renderConfig,t,this._config)}},Zr=window.customCards??=[],Qr=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,a]]of Object.entries(vn)){let r=wn(e);customElements.get(r)||customElements.define(r,class extends ki{static kind=e}),Zr.some(o=>o.type===r)||Zr.push({type:r,get name(){return"Signature "+(Qr()?t:n)},get description(){return Qr()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
