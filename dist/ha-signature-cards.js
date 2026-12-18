/*! Signature Cards v6.38.1 | GPL-3.0-only */
var Jo={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},Vt=new Map;function Ne(e,t,n=0){let i=e.locale?.number_format,a=i==="system"?void 0:Jo[i]??e.locale?.language??e.language,r=i!=="none",s=[a,r,n,t].join("|"),o=Vt.get(s);return o||(o=new Intl.NumberFormat(a,{minimumFractionDigits:n,maximumFractionDigits:t,useGrouping:r,signDisplay:"negative"}),Vt.size>=48&&Vt.clear(),Vt.set(s,o)),o}function On(e,t){let n=e.states?.[t]?.attributes,i=e.entities?.[t]?.display_precision??n?.display_precision??n?.suggested_display_precision;return Number.isInteger(i)&&i>=0&&i<=20?i:void 0}function je(e,t,n,i){let a=On(e,n);if(a!=null)return Ne(e,a,a).format(t);let r=Math.min(20,String(t).split(/[eE]/)[0].split(".")[1]?.length??0);return Ne(e,i??20,i==null?r:0).format(t)}var Ui={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function ie(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(Ui,i)?`var(--${i}-color, ${Ui[i]})`:globalThis.CSS?.supports("color",n)?n:t}function H(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Gi(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,a=>a+a).join("")),t.match(/../g).map(a=>Number.parseInt(a,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}var Ji=new WeakMap;function Go(e){let t=Ji.get(e);if(t&&t.source.length===e.length&&t.source.every((a,r)=>a.value===e[r]?.value&&a.color===e[r]?.color))return t.stops;let n=[],i=[];for(let a of e){let r=a?.value,s=a?.color;n.push({value:r,color:s});let o=H(r),l=Gi(s);o!==null&&l&&i.push({at:o,rgb:l})}return i.sort((a,r)=>a.at-r.at),Ji.set(e,{source:n,stops:i}),i}function Xo(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=Go(e.values);if(!n.length)return null;let i=H(t);if(i===null)return"var(--secondary-text-color, #888)";let a=s=>`rgb(${s.join(", ")})`,r=n[0];for(let s=1;s<n.length;s++){let o=n[s];if(i<=o.at){if(e.transition==="hard"||i<=r.at)return a(r.rgb);let l=(i-r.at)/(o.at-r.at);return a(r.rgb.map((c,d)=>Math.round(c+l*(o.rgb[d]-c))))}r=o}return a(r.rgb)}function Xi(e,t){let n=t==="compact"||t==="hue"&&e.mode==="animation",i=e.icon_opacity_unavailable,a=i===.4||i==="0.4",r=n&&e.value_style==="button"&&e.value_background===!1,s=n&&e.secondary_swatch_attribute==="color"&&e.secondary_swatch_empty_attribute==="empty";if(!a&&!r&&!s&&!(n&&Object.hasOwn(e,"icon_rgb_outline")))return e;let o={...e};return a&&(o.dim_unavailable_icon??=!0,delete o.icon_opacity_unavailable),r&&(o.value_style="button_flat",delete o.value_background),s&&(o.show_spool_color??=!0,delete o.secondary_swatch_attribute,delete o.secondary_swatch_empty_attribute),n&&delete o.icon_rgb_outline,o}function We(e,t,n,i){let a=n.states?.[i],r=t.color_thresholds,o=n.states?.[r?.entity||i]?.state,l=Xo(r,o),c=ie(t.color),d=l||ie(t.background||t.color);e.style.color=l||ie(t.icon_color,c),e.style.backgroundColor=l&&r.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${d} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let f=!a||["unknown","unavailable"].includes(a.state),g=H(t.icon_opacity);i&&f&&(t.dim_unavailable_icon===!0?g=.4:t.dim_unavailable_icon==null&&(g=H(t.icon_opacity_unavailable)??g)),e.style.opacity=g===null?"":String(Math.max(0,Math.min(1,g)))}function ut(e){let t=e?.attributes?.supported_color_modes;return Array.isArray(t)&&t.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function pt(e,t=!0){let n=e?.attributes?.rgb_color;return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!t||ut(e))?n:void 0}function $n(e,t){let n=r=>r.reduce((s,o,l)=>{let c=o/255,d=c<=.04045?c/12.92:((c+.055)/1.055)**2.4;return s+d*[.2126,.7152,.0722][l]},0),i=n(e);return(t==null?[255,28]:[t?28:255]).some(r=>{let s=n(e.map(o=>o*.16+r*.84));return(Math.max(i,s)+.05)/(Math.min(i,s)+.05)<3.05})}function Ht(e,t,n,i){let a=t&&Gi(e.style.color),r=!!(a&&$n(a,n)),s=ie(i,r?"var(--secondary-text-color,#5f6368)":"");e.style.stroke=s,e.style.strokeWidth=s?"1.5px":"",e.style.paintOrder=s?"stroke fill":"",e.toggleAttribute("data-low-contrast",r)}var Bn={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],schedule:["Planning","Schedule","Semaine de chauffage et détail des créneaux par jour.","Weekly heating schedule with daily time slots."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],gauge:["Jauge","Gauge","Mesure en lecture seule sur un cadran gradué.","Read-only measurement on a graduated dial."],details:["Détails","Details","Mesures et états en sections, avec des détails repliables.","Readings and states in sections, with collapsible details."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],printer:["Imprimante 3D","3D Printer","Caméra, progression, températures et filaments AMS.","Camera, progress, temperatures, and AMS filaments."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},Dn=e=>"signature-"+e.replaceAll("_","-"),Yo=new Map(Object.keys(Bn).map(e=>["custom:"+Dn(e),e])),Qe=e=>Yo.get(e?.type),Wn={thermostat:"climate",schedule:"schedule",cover:"cover",humidifier:"humidifier",printer:"sensor"},qe=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),at={temperature_entity:"room-temperature",humidity_entity:"room-humidity"};function Yi(e,t){if(e=Xi(e,t),t!=="room"||!Object.keys(at).some(i=>Object.hasOwn(e,i)))return e;let n={...e,sub_buttons:[...e.sub_buttons??[]]};for(let[i,a]of Object.entries(at))qe(e[i])&&!n.sub_buttons.some(r=>String(r?.css_class??"").split(/\s+/).includes(a))&&n.sub_buttons.push({entity:e[i],css_class:a}),delete n[i];return n}function Zi(e,t,n=[],i=[]){let a=t?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(qe),s=c=>r.find(d=>d.startsWith(c+".")),o=c=>r.find(d=>a[d]?.attributes?.device_class===c),l=c=>c?{entity:c}:{};if(e==="printer")return l(r.find(c=>c.startsWith("sensor.")&&/_print_status$/.test(c)));if(Wn[e])return l(s(Wn[e]));switch(e){case"compact":return l(n.find(qe)??s("sensor")??r[0]);case"gauge":return l(r.find(c=>{let d=a[c]?.state;return typeof d=="string"&&d.trim()&&Number.isFinite(Number(d))})??s("sensor")??r[0]);case"details":{let c=s("sensor")??r[0];return c?{sections:[{items:[{entity:c}]}]}:{}}case"square":case"panel":return l(s("sensor")??r[0]);case"room":{let c=[];for(let d of["temperature","humidity"]){let f=o(d);f&&c.push({entity:f,css_class:at[d+"_entity"]})}return{sub_buttons:c}}case"activities":{let c=s("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(s("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=o("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(s("light"))}}function Zo(e){return e?.entity?qe(e.entity):!!(e?.name&&e.tap_action)}function Qi(e,t=Qe(e)){let n=Qe(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!qe(e.entity))throw Error("Signature Cards: invalid entity.");let i=Wn[n];if(i&&e.entity&&!e.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="humidifier"&&e.light_entity&&(!qe(e.light_entity)||!e.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(n==="printer"){for(let[a,r]of[["camera_entity",/^(camera|image)\.[a-z0-9_]+$/],["light_entity",/^light\.[a-z0-9_]+$/]])if(e[a]&&!r.test(e[a]))throw Error(`Signature Cards: invalid printer ${a}.`);if(e.ams_tray_entities!=null&&(!Array.isArray(e.ams_tray_entities)||!e.ams_tray_entities.every(qe)))throw Error("Signature Cards: AMS trays must be a list of entities.")}if(["thermostat","cover"].includes(n)&&e.automation_entity&&!qe(e.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(["schedule","thermostat"].includes(n)&&e.profiles_entity&&(!qe(e.profiles_entity)||!e.profiles_entity.startsWith("input_text.")))throw Error("Signature Cards: optional input_text profiles entity expected.");if(n==="schedule"&&e.climate_entity&&(!qe(e.climate_entity)||!e.climate_entity.startsWith("climate.")))throw Error("Signature Cards: optional climate entity expected.");if(n==="thermostat"){if(e.schedule_entity&&(!qe(e.schedule_entity)||!e.schedule_entity.startsWith("schedule.")))throw Error("Signature Cards: optional schedule entity expected.");if(e.mode_entity&&!qe(e.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(e.climate_controls!=null&&typeof e.climate_controls!="boolean")throw Error("Signature Cards: climate controls must be a boolean.");if(e.mode_buttons!=null&&(!Array.isArray(e.mode_buttons)||e.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(n==="gauge"){let{min:a=0,max:r=100,information:s,badge:o}=e;if(!Number.isFinite(a)||!Number.isFinite(r)||r<=a||!Number.isFinite(r-a))throw Error("Signature Cards: gauge bounds must be finite numbers, with the maximum greater than the minimum.");if(s!=null&&(!Array.isArray(s)||s.length>3||s.some(l=>!qe(l?.entity))))throw Error("Signature Cards: a gauge accepts up to three secondary readings with an entity.");if(o?.entity&&!qe(o.entity))throw Error("Signature Cards: invalid gauge badge entity.")}if(["gauge","details","printer"].includes(n)&&e.sections!=null&&(!Array.isArray(e.sections)||e.sections.some(a=>!Array.isArray(a?.items)||a.collapsible&&!a.name||a.items.some(r=>!Zo(r)))))throw Error("Signature Cards: sections require reading entities or named actions.");if(e.range){let{entity:a,min:r,max:s,step:o=1,end_value:l}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,s,o].every(Number.isFinite)||o<=0||r>=s||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((s-r)/o)))throw Error("Signature Cards: invalid range control.")}if(n==="hue"&&e.mode==="scene_grid"&&e.items!=null&&(!Array.isArray(e.items)||e.items.some(a=>!/^scene\.[a-z0-9_]+$/.test(a?.entity))))throw Error("Signature Cards: each Hue grid item needs a scene entity.");if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(a=>!qe(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function ea(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(e)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:["gauge","details","printer"].includes(e)?{columns:12,rows:"auto",min_columns:4,min_rows:1}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:e==="panel"&&t.variant==="room_header"&&!t.entity?.startsWith("media_player.")?{columns:"full",rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.compact_mode==="metrics"||t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||e==="activities"||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var Qo=/^[a-z0-9_]+\.[a-z0-9_]+$/,es=/^(entity|entity_id|entities|entity_ids|primary|secondary|value_secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,ts={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},ns={active:"mdi:exclamation",pending:"mdi:clock-outline"},is={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},Hn="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",Kn=new WeakMap,ta=new WeakMap,Rn=new WeakMap;function Jn(e){return typeof e=="string"&&Qo.test(e)}function ve(e){if(!e||typeof e!="object")return[];let t=Kn.get(e);if(t)return t;let n=new Set;function i(r){Jn(r)&&n.add(r)}function a(r,s){if(typeof r=="string"){if(es.test(s)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let o of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(o[1]);for(let o of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(o[1])}}else if(Array.isArray(r))for(let o of r)a(o,s);else if(r&&typeof r=="object")for(let[o,l]of Object.entries(r))if(o==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(o)||a(l,o)}return i(e.entity),a(e,""),t=Object.freeze([...n]),Kn.set(e,t),t}function Un(e,t){let n=e?.sensors?.[t];return Jn(n)?n:ts[t]}function jt(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function Kt(e,t){let n=e?.alert_manager,i=Qe(e),a=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),r=a?a.map(o=>jt(n,o?.alert_manager)):[];(!a||i==="header")&&r.push(n);let s=new Set;for(let o of r)o!==!1&&(s.add(Un(o,"active")),s.add(Un(o,"pending")));return[...s]}var na={records:new Map,truncated:!1};function as(e,t,n){let i=t.states?.[n],a=e.get(n);if(!i)return e.delete(n),na;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return e.delete(n),na;let s=i.attributes?.alerts_revision;if(s!=null&&a?.revision===s&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let o=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let f of l){if(typeof f?.id!="string"||!Jn(f.entity_id))continue;let[g,p]=f.id.split(":");if(!g||!p)continue;let x=g==="rule"?null:g,h={id:f.id,pack:x,rule:x?null:p},b=o.get(f.entity_id);b?b.push(h):o.set(f.entity_id,[h])}let c=Number(i.attributes?.alerts_omitted)>0,d={records:o,truncated:c};return e.set(n,{source:i,revision:s,count:r,index:d}),d}function Vn(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function rs(e,t,n,i){let a=Vn(n?.entities,t);if(a?.exclude===!0)return null;let r=null;for(let l of e){if(Array.isArray(a?.exclude)&&a.exclude.includes(l.pack??l.rule))continue;let c,d;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(a?.packs||{},l.pack))continue;c=Vn(n?.packs,l.pack),d=Vn(a?.packs,l.pack)}let f=[d,a,c,n];i==="pending"&&f.find(g=>g?.ignore_pending!=null)?.ignore_pending===!0||(!r||l.id<r.record.id)&&(r={record:l,policies:f})}if(!r)return null;let s=is[i],o=ns[i];for(let l of r.policies.reverse()){s=ie(l?.colors?.[i],s);let c=l?.icons?.[i];typeof c=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(c)&&(o=c)}return{id:r.record.id,entity:t,state:i,icon:o,color:s}}function Ut(e,t,n=ve(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let a=e.connection||e,r=ta.get(a);r||ta.set(a,r=new Map);let s=!1;for(let o of["active","pending"]){let l=as(r,e,Un(i,o));s||=l.truncated;for(let c of n){let d=l.records.get(c);if(!d)continue;let f=rs(d,c,i,o);if(f)return{...f,truncated:s}}}return null}function we(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=Ut(e,t,n);if(!i)return null;let a=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",s=document.createElement("span");s.className="signature-alert-badge",s.setAttribute("data-am-state",i.state),s.setAttribute("role","img"),s.setAttribute("aria-label",r),s.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,s.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",s.style.background=`var(--signature-alert-badge-background, ${Hn})`,s.style.boxShadow=`0 0 0 2px ${Hn}`,s.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let o=document.createElement("ha-icon");return o.setAttribute("icon",i.icon),o.setAttribute("aria-hidden","true"),o.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",s.append(o),s}function Me(e,t,n,i){let a=n?.alert_manager?.color_card===!0?Ut(t,n,i):null,r=Rn.get(e);if(!a){r&&e.style.backgroundColor===r.applied&&(e.style.backgroundColor=r.original),Rn.delete(e);return}let s=r&&e.style.backgroundColor===r.applied?r.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${Hn})`,Rn.set(e,{original:s,applied:e.style.backgroundColor})}function Gn(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(Kn.set(t,Object.freeze([...new Set([...ve(e),...ve(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>Gn(n,t.items?.[i])))}function Le(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":e.formatEntityAttributeValue?.(i,n)??String(a)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function K(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function rt(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function ia(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return K(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=e,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}var aa=new WeakMap;function Ie(e,t,n,i){let a=t.states?.[n],r=i.illustration||i.image,s=aa.get(e),o=[n,i.icon,!!a,a?.attributes?.icon,a?.attributes?.entity_picture,t.themes?.darkMode,typeof r=="object"?JSON.stringify(r):r];if(!s||o.some((c,d)=>c!==s.key[d])){let c=os(t,n,i);return s?s.element.replaceWith(c):e.append(c),aa.set(e,{key:o,element:c}),c}let{element:l}=s;return l.localName==="ha-state-icon"&&(l.hass=t,l.stateObj=a),l}function os(e,t,n){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=e?.themes?.darkMode,s=r==null?null:r?a.image_dark:a.image_light,o=e?.states?.[t]?.attributes.entity_picture,l=a.media_artwork===!0&&rt(o),c=l||rt(s)||rt(a.image)||!i&&!n.icon&&rt(o);if(!c)return ia(e,t,n);let d=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),f=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),g=r?a.index_dark??a.index:a.index,p=Number(g??0),x=!l&&(d>1||f>1);if(x&&(!Number.isInteger(p)||p<0||p>=f*d||g==="")){let y=document.createElement("span");return y.dataset.artwork="empty",y.setAttribute("aria-hidden","true"),y}let h=document.createElement("img");h.alt="",h.draggable=!1,h.decoding="async";let b=document.createElement("span");if(b.dataset.artwork=x?"atlas":"image",b.setAttribute("aria-hidden","true"),b.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",h.addEventListener("error",()=>b.replaceChildren(ia(e,t,n)),{once:!0}),x){let y=(w,_)=>_===1?0:Math.max(-50,Math.min(50,Number(w)||0));h.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(h.style,{width:d*100+"%",height:f*100+"%",left:-(p%d*100+y(a.offset_x,d))+"%",top:-(Math.floor(p/d)*100+y(r?a.offset_y_dark??a.offset_y:a.offset_y,f))+"%"})}else h.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return h.src=c,b.append(h),b}function ke(e,t,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===t?a:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var Xn=new WeakMap;function oe(e,t,n,i,a={}){let r=Xn.get(e);if(r){Object.assign(r,{hass:t,host:n,entityId:i,config:a});return}let s={hass:t,host:n,entityId:i,config:a};Xn.set(e,s);let o,l,c,d=!1,f=!1,g=b=>{let y=s.config[b+"_action"];return y&&y!=="none"&&y.action!=="none"},p=b=>{e.isConnected&&!e.disabled&&ke(s.hass,s.host,s.entityId,s.config[b+"_action"],e)},x=b=>{for(let y of b.composedPath()){if(y===e)break;if(y?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||Xn.has(y))return!0}return!1},h=()=>{clearTimeout(o),c=null};e.addEventListener("pointerdown",b=>{x(b)||b.button!==0||b.isPrimary===!1||(h(),f=d=!1,c=[b.clientX,b.clientY],g("hold")&&(o=setTimeout(()=>{clearTimeout(l),l=null,d=!0,p("hold")},500)))}),e.addEventListener("pointermove",b=>{c&&Math.hypot(b.clientX-c[0],b.clientY-c[1])>8&&(f=!0,h())});for(let b of["pointercancel","pointerleave"])e.addEventListener(b,()=>{c&&(f=!0),h()});e.addEventListener("pointerup",h),e.addEventListener("contextmenu",b=>{!x(b)&&g("hold")&&b.preventDefault()}),e.addEventListener("click",b=>{if(!x(b)){if(b.stopPropagation(),d||f){d=f=!1;return}if(!g("double_tap")||b.detail===0){p("tap");return}l!=null?(clearTimeout(l),l=null,p("double_tap")):l=setTimeout(()=>{l=null,p("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",b=>{!x(b)&&!b.repeat&&(b.key==="Enter"||b.key===" ")&&(b.preventDefault(),b.stopPropagation(),p("tap"))}))}var ss=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function mt(e,t){return e.formatEntityStateToParts===t.formatEntityStateToParts&&e.formatEntityState===t.formatEntityState&&e.formatEntityAttributeValueToParts===t.formatEntityAttributeValueToParts&&e.formatEntityAttributeValue===t.formatEntityAttributeValue}function Ae(e,t,n){let i=e.states?.[t],a=n?i?.attributes?.[n]:i?.state,s=H(a)!==null;if(s){let f=n?e.formatEntityAttributeValueToParts?.(i,n):e.formatEntityStateToParts?.(i);if(f){let g=f.map(h=>h.value).join(""),p=f.find(h=>h.type==="unit")?.value??"",x=p?f.filter(h=>h.type!=="unit").map(h=>h.value).join("").trim():g;return{text:g,value:x,unit:p,numeric:s}}}let o=s&&!n?String(i?.attributes?.unit_of_measurement??""):"";if(s&&!(n?e.formatEntityAttributeValue:e.formatEntityState)){let f=je(e,a,n?void 0:t);return{value:f,unit:o,text:o?`${f} ${o}`:f,numeric:s}}let l=String(Le(e,t,n)??"—"),c=o&&l.endsWith(o)?l.slice(0,-o.length).trimEnd():l,d=o&&!l.endsWith(o)?`${l} ${o}`:l;return{value:c,unit:o,text:d,numeric:s}}function et(e,t,n){let i=Ae(e,t,n.attribute);return n.numeric_only&&!i.numeric?"—":i.text}function Ke(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let r=String(t);return ss.test(r)?{text:Ae(e,r).text,entity:r}:{text:r}}let i=t.entity||n;return{text:t.text==null?Ae(e,i).text:String(t.text),entity:i}}function ls(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let a=typeof i=="string"&&e.states?.[i];return a?[i,a.state]:[i]})}function Yn(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var ds=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function ra(e){return typeof e?.condition=="string"&&(!ds.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function oa(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:d,...f}=e;return d.length&&(f.weekday=d),f}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:a,...r}=e,s=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=d=>({...r,entity_id:d,value_template:l});return Array.isArray(s)?{condition:"or",conditions:s.map(c)}:c(s)}function cs(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function us(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function Zn(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let a=t.condition??"state";if(ra(t))return i?i(t):ps(e.connection,t,n);if(["and","or","not"].includes(a)){if(!Array.isArray(t.conditions))return;let s=t.conditions.filter(l=>l?.enabled!==!1).map(l=>Zn(e,l,n,i));if(a==="and")return cs(s);let o=us(s);return a==="not"&&o!==void 0?!o:o}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(a==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(a==="location"){let s=e.user?.id,o=s&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===s);return!!o&&Array.isArray(t.locations)&&t.locations.includes(o.state)}let r=t.entity??t.entity_id??n;if(a==="state"){if(typeof r!="string")return;let s=e.states?.[r],o=s&&t.attribute?s.attributes?.[t.attribute]:s?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=ls(e,t.state??t.state_not).some(c=>o!=null&&c!=null&&String(o)===String(c));return t.state!=null?l:!l}if(a==="numeric_state"){if(t.above==null&&t.below==null)return;let s=t.below==null?1/0:Yn(e,t.below),o=t.above==null?-1/0:Yn(e,t.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=e.states?.[l],d=Yn(e,t.attribute?c?.attributes?.[t.attribute]:c?.state);return Number.isFinite(d)&&d>o&&d<s})}}function Be(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(a=>Zn(e,a,n,i)===!0):typeof t=="object"&&Zn(e,t,n,i)===!0}var Qn=new WeakMap;function ps(e,t,n){return Qn.get(e)?.get(JSON.stringify(oa(t,n)))?.result}function sa(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=Qn.get(t);i||Qn.set(t,i=new Map);let a=new Set;function r(o,l){if(!o||typeof o!="object"||o.enabled===!1)return;if(Array.isArray(o)){o.forEach(g=>r(g,l));return}if(!ra(o)){r(o.conditions,l);return}let c=oa(o,l),d=JSON.stringify(c);if(a.has(d))return;a.add(d);let f=i.get(d);f||(f={listeners:new Set},i.set(d,f),f.subscription=Promise.resolve().then(()=>t.subscribeMessage(g=>{let p=typeof g.result=="boolean"?g.result:void 0;if(f.result!==p){f.result=p;for(let x of f.listeners)x()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),f.listeners.add(n)}function s(o,l){if(!o||typeof o!="object")return;if(Array.isArray(o)){o.forEach(d=>s(d,l));return}let c=o.entity||l;r(o.visibility,c)}for(let o of["sub_buttons","information","items"])s(e[o],e.entity);return()=>{for(let o of a){let l=i.get(o);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(o),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function m(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function N(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function ot(e,t,n,i=/\*\*([^*\n]+)\*\*/g){let a=String(t??"");if(!(e._secondaryText===a&&e._secondaryBold===n)){if(e._secondaryText=a,e._secondaryBold=n,!n||!a.includes("**")){e.textContent=a;return}e.replaceChildren(...a.split(i).map((r,s)=>{if(s%2===0)return document.createTextNode(r);let o=m("strong");return o.textContent=r,o}))}}function st(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var gt=`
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
`,ms=e=>e;function gs(e,t=m("button","select-face")){let n=!t.firstChild,i=n?m("span","selector-icon",t):null,a=n?m("span","caption",t):null,r=K("mdi:chevron-down");r.className="chevron",t.append(r),t.slot="trigger";let s=m("div","sub selector"),o=m("ha-dropdown","selector-dropdown",s);o.setAttribute("placement","bottom-end"),o.append(t);let l=m("select","selector-fallback",s),c=[],d,f,g,p=[],x;function h(y,w){l.disabled||y===g||!c.includes(y)||e(y,w)}o.addEventListener("wa-select",y=>h(y.detail?.item?.value,t)),l.addEventListener("change",()=>{let y=l.value;l.value=g,h(y,l)});function b({values:y,value:w,label:_,caption:A,glyph:S,disabled:z=!1,optionLabel:C=ms}){c=y;let u=JSON.stringify(c);if(u!==d||C!==f){for(let P of p)P.remove();p=c.map(P=>{let v=m("ha-dropdown-item");return v.setAttribute("value",P),N(v,C(P)),v}),o.append(...p),l.replaceChildren(...c.map(P=>new Option(C(P),P))),d=u,f=C}g=w,l.value=g;for(let P of p)P.toggleAttribute("selected",P.getAttribute("value")===g);l.disabled=t.disabled=z||!c.length,l.disabled&&o.open&&(o.open=!1),l.setAttribute("aria-label",_),t.setAttribute("aria-label",_),t.title=_,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(N(a,A),S!==x&&(i.replaceChildren(...S?[K(S)]:[]),x=S),i.hidden=!S)}return{el:s,face:t,chevron:r,select:l,update:b}}function tt(e,t,n){let i,a=gs((r,s)=>{let{hass:o,id:l,domain:c,media:d}=i;ke(o,e,l,{action:"perform-action",perform_action:c+(d?".select_source":".select_option"),target:{entity_id:l},data:d?{source:r}:{option:r}},s)},t);return{...a,update(r,s,o,l=!1,c={}){let d=s?.split(".")[0],f=d==="media_player",g=r.states?.[s],p=g?.attributes?.[f?"source_list":"options"],x=Array.isArray(p)?p:[],h=(f?g?.attributes?.source:g?.state)??"",b=o||g?.attributes?.friendly_name||s||"—",y=n?x.includes(h)?n(h):"—":f?h:g&&Le(r,s);i={hass:r,id:s,domain:d,media:f},a.update({values:x,value:h,label:b,optionLabel:n,caption:c.show_state===!1?c.name:y||c.name||b,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(d)||["unknown","unavailable"].includes(g?.state)})}}}function De(e,{intervals:t=10,majorEvery:n=5,labels:i=!1,markColor:a}={}){let r=m("div","scale",e),s=m("div","ticks",r);s.setAttribute("aria-hidden","true");let o=m("div","graduations",s),l=i&&m("div","ruler-labels",r);l&&l.setAttribute("aria-hidden","true");let c=Array.from({length:t+1},(f,g)=>{let p=m("span","mark",o),x=g/t;p.style.setProperty("--mark",x*100+"%"),a&&(p.style.backgroundColor=a(x));let h=typeof i=="function"?i(g):g%n===0?x*100:null;if(p.toggleAttribute("data-major",h!=null),l&&h!=null){let b=m("span","",l);b.textContent=String(h),b.style.insetInlineStart=x*100+"%",x>0&&x<1&&Math.min(x,1-x)<.1&&(p.dataset.nearEdge=b.dataset.nearEdge="")}return p});m("span","knob",s);let d=m("input","ruler",r);return d.type="range",{scale:r,input:d,setBounds(f,g,p){d.min=String(f),d.max=String(g),d.step=String(p)},paint(f,g,p){p||(d.value=String(f));let x=Number(d.min),h=Number(d.max),b=Math.min(1,Math.max(0,(f-x)/(h-x)));r.style.setProperty("--position",b*100+"%"),a||c.forEach((y,w)=>y.toggleAttribute("data-reached",w/t<=b)),d.setAttribute("aria-valuetext",g)}}}function Jt(e,t,n){let i=!1,a=!1,r,s=()=>{i&&(i=!1,a=!1,t(r))};return e.addEventListener("pointerdown",()=>{i=!0,a=!1}),e.addEventListener("pointercancel",s),e.addEventListener("blur",s),e.addEventListener("pointerup",()=>{i=!1}),e.addEventListener("input",()=>{e.disabled||(i=!0,a=!0,t(e.valueAsNumber,!0))}),e.addEventListener("change",()=>{i=!1,!(e.disabled||!a)&&(a=!1,n(e.valueAsNumber)===!1&&t(r))}),(o,l,c)=>{r=o,e.disabled=l,e.setAttribute("aria-label",c),l&&(i=a=!1),i||t(o)}}function la(e,t,n){let{powerButton:i,previous:a,play:r,next:s,mute:o,down:l,up:c}=t,d=m("div","media-keys",e),f=m("button","volume-toggle",d);f.type="button";let g=K("mdi:volume-high");f.append(g),r.classList.add("playback"),d.append(i,a,r,s);let p=m("div","media-volume graduated",e);p.id="media-volume",f.setAttribute("aria-controls",p.id);let x=K("mdi:volume-high");p.append(o,x,l,c);let h=De(p,{intervals:12,majorEvery:3});h.setBounds(0,100,1);let b=m("output","",p),y=Jt(h.input,(z,C)=>{let u=z==null?"—":z+" %";h.paint(z??0,u,C),N(b,u)},z=>n("volume_set",{volume_level:z/100},h.input)),w=!1,_;function A(){let{active:z,slider:C,level:u,disabled:P,translate:v}=_;p.hidden=!z&&!w||!C&&l.hidden,f.setAttribute("aria-expanded",String(w)),f.title=w?v("Masquer le volume","Hide volume"):v("Afficher le volume","Show volume"),f.setAttribute("aria-label",f.title);let j=u==null?null:Math.max(0,Math.min(100,Math.round(u*100)));y(j,P||!C||u==null||p.hidden,"Volume")}f.addEventListener("click",()=>{w=!w,A()}),d.addEventListener("keydown",S),p.addEventListener("keydown",S);function S(z){z.key==="Escape"&&w&&(z.stopPropagation(),w=!1,A(),f.focus())}return{update(z){_=z;let{active:C,disabled:u,slider:P}=_,v=P||!l.hidden;!v&&!o.hidden&&o.parentNode!==d&&d.prepend(o),v&&o.parentNode!==p&&p.prepend(o),f.hidden=C||!v,f.disabled=u,(f.hidden||u)&&(w=!1),g.icon=!o.hidden&&o.getAttribute("aria-pressed")==="true"?"mdi:volume-off":"mdi:volume-high",x.hidden=!o.hidden||!P,h.scale.hidden=b.hidden=!P,d.hidden=![...d.children].some(j=>!j.hidden),A()}}}function It(e){return e==="playing"||e==="buffering"}function Gt(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(a),s=Math.min(i??1/0,n.media_position+(r?Math.max(0,t-a)/1e3:0));return{position:Math.floor(s),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||s<i)}}function Ge(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var Tt=new Map,qt=new Set,lt,ei;function ti(){qt.size&&!document.hidden?ei??=setInterval(ca,1e3):(clearInterval(ei),ei=void 0)}function ca(){if(!document.hidden)for(let e of qt)Tt.get(e)?.()}function da(){ca(),ti()}function Xt(e,t){return lt||(lt=new IntersectionObserver((n,i)=>{if(i===lt){for(let{target:a,isIntersecting:r,intersectionRect:s}of n){let o=Tt.get(a);o&&(r&&s.width>0&&s.height>0?(qt.add(a),document.hidden||o()):qt.delete(a))}ti()}},{threshold:Number.EPSILON}),document.addEventListener("visibilitychange",da)),Tt.set(e,t),lt.observe(e),()=>{Tt.delete(e),qt.delete(e),lt.unobserve(e),Tt.size||(lt.disconnect(),lt=void 0,document.removeEventListener("visibilitychange",da)),ti()}}var fs=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),hs={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Yt(e){let t=e.entity?.split(".")[0],n=hs[t]||(fs.has(t)?"toggle":"none");return e.controls===!1?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":e.controls?e.controls===n?n:"none":n}function ii(e,t="°C"){if(!Zt(e))return null;let n=e.attributes;return ri(e,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(t==="°F"?1:.5))}function bs(e,t=!1,n="°C"){let i=e?.attributes||{},a=t?ii(e,n):ri(e,e?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function ai(e){let t=e?.attributes||{};return ri(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function ri(e,t,n,i,a){let[r,s,o,l]=[t,n,i,a].map(H);if([r,s,o,l].includes(null)||l<=0||s>o||["unavailable","unknown"].includes(e?.state))return null;let c=d=>Math.min(o,Math.max(s,Number((r+d*l).toFixed(10))));return{value:r,min:s,max:o,step:l,down:c(-1),up:c(1)}}function Zt(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function ft(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function ht(e,t){e.setAttribute("aria-label",t),e.title=t}function ni(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function Ue(e,t){return!!((e?.attributes?.supported_features||0)&t)}function Qt(e,t,n){let i=t.entity,a=i?.split(".")[0],r=Yt(t),s=[],o,l,c,d,f,g=()=>ke(o,n,i,{action:"more-info"}),p=(b,y={},w)=>ke(o,n,i,{action:"perform-action",perform_action:`${a}.${b}`,target:{entity_id:i},data:y},w),x=(b,y=t)=>{t=y,o=b,l=o.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let w of s)w();e.hidden=![...e.children].some(w=>!w.hidden)};function h(b,y,w,_,A,S){let z=ni(e);return z.append(K(b)),z.addEventListener("click",_),s.push(()=>{ht(z,ft(o,y,w)),z.hidden=S?!S():!1,z.disabled=c||(A?!A():!1)}),z}if(r==="toggle"){let b=ni(e,"switch");b.setAttribute("role","switch"),b.addEventListener("click",()=>ke(o,n,i,{action:"toggle"})),s.push(()=>{ht(b,l?.attributes?.friendly_name||t.name||i),b.setAttribute("aria-checked",String(l?.state==="on")),b.disabled=c})}else if(["number","climate","humidity"].includes(r)){let A=function(C){if(d||!f||f[C]===f.value)return;d={before:f.value,timer:setTimeout(()=>{d=void 0,x(o)},5e3)};let u=f[C];x(o),p(`set_${w}`,{[w]:u})},b=r==="climate",y=r==="humidity",w=b?"temperature":y?"humidity":"value",_=()=>y?"%":b?o.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;s.push(()=>{f=y?ai(l):bs(l,b,_()),d&&d.before!==f?.value&&(clearTimeout(d.timer),d=void 0)});let S=()=>y?l?.attributes?.humidity!=null:!b||Zt(l);h("mdi:minus","Diminuer","Decrease",()=>A("down"),()=>f&&f.down!==f.value&&!d,S);let z=ni(e);z.addEventListener("click",g),s.push(()=>{z.hidden=!S();let C=f?.value;z.textContent=C==null?"—":!b&&!y?je(o,l.state,i)+(_()?" "+_():""):`${Ne(o,10).format(C)}${_()?` ${_()}`:""}`,ht(z,`${ft(o,"Détails","Details")} · ${z.textContent}`)}),h("mdi:plus","Augmenter","Increase",()=>A("up"),()=>f&&f.up!==f.value&&!d,S)}else if(r==="cover"){let y=function(w){if(l?.attributes?.assumed_state)return!0;let _=H(l?.attributes?.current_position);return w?l?.state!=="opening"&&(_===null?l?.state!=="open":_<100):l?.state!=="closing"&&(_===null?l?.state!=="closed":_>0)},b=w=>Ue(l,w);h("mdi:chevron-up","Ouvrir","Open",()=>p("open_cover"),()=>y(!0),()=>b(1)),h("mdi:stop","Arrêter","Stop",()=>p("stop_cover"),null,()=>b(8)),h("mdi:chevron-down","Fermer","Close",()=>p("close_cover"),()=>y(!1),()=>b(2))}else if(r==="media"){let b=()=>It(l?.state),y=()=>["off","standby"].includes(l?.state),w=()=>y()?"turn_on":"turn_off",_=h("mdi:power","Marche / arrêt","Power",()=>p(w()),null,()=>!t.hide?.power_button&&Ue(l,y()?128:256)),A=h("mdi:skip-previous","Précédent","Previous",()=>p("media_previous_track"),()=>!y(),()=>!t.hide?.previous_button&&Ue(l,16)),S=h("mdi:skip-next","Suivant","Next",()=>p("media_next_track"),()=>!y(),()=>!t.hide?.next_button&&Ue(l,32)),z=()=>b()?Ue(l,1)?"media_pause":"media_stop":"media_play",C=h("mdi:play","Lecture","Play",()=>p(z()),()=>!y(),()=>!t.hide?.play_pause_button&&Ue(l,b()?4097:16384));s.push(()=>{let k=z(),E={media_pause:"pause",media_stop:"stop",media_play:"play"}[k];C.firstChild.icon=`mdi:${E}`;let L=k==="media_stop"?ft(o,"Arrêter","Stop"):b()?"Pause":ft(o,"Lecture","Play");ht(C,L)});let u=h("mdi:volume-high","Couper le son","Mute",()=>p("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!y(),()=>!t.hide?.volume_button&&Ue(l,8));s.push(()=>{let k=l?.attributes?.is_volume_muted===!0;u.firstChild.icon=k?"mdi:volume-off":"mdi:volume-high",u.setAttribute("aria-pressed",String(k)),k&&ht(u,ft(o,"Rétablir le son","Unmute"))});let P=()=>!t.hide?.volume_button&&Ue(l,1024)&&!Ue(l,4),v=h("mdi:volume-minus","Baisser le volume","Volume down",()=>p("volume_down"),()=>!y(),P),j=h("mdi:volume-plus","Monter le volume","Volume up",()=>p("volume_up"),()=>!y(),P);if(t.adaptiveMedia){let k=la(e,{powerButton:_,previous:A,play:C,next:S,mute:u,down:v,up:j},p);s.push(()=>k.update({active:t.mediaActive,disabled:c||y(),slider:!t.hide?.volume_button&&Ue(l,4),level:H(l?.attributes?.volume_level),translate:(E,L)=>ft(o,E,L)}))}else{let k=document.createElement("input");k.type="range",k.min="0",k.max="100",k.step="1",e.append(k),k.addEventListener("change",()=>{p("volume_set",{volume_level:Number(k.value)/100})===!1&&(k.value=String(Math.round((H(l?.attributes.volume_level)??0)*100)))}),s.push(()=>{let E=H(l?.attributes?.volume_level);k.hidden=t.hide?.volume_button===!0||!Ue(l,4),k.disabled=c||y()||E===null,k.matches(":active")||(k.value=String(Math.round((E??0)*100))),ht(k,"Volume"),k.setAttribute("aria-valuetext",`${k.value} %`)})}}else if(r==="select"){let b=tt(n);e.append(b.el),s.push(()=>b.update(o,i,t.name,c,{...t,show_state:!0}))}return{update:x,dispose(){clearTimeout(d?.timer)}}}function xs(e,{min:t,max:n,step:i=1,end_value:a}){let r=a==null?n:n+i,s=(r-t)/i,o=Number.isInteger(s)&&s>0&&s<=40?s:20,l=(r-t)/o,c=Math.max(1,Math.round(o/4)),d=Math.round(t/l);return De(e,{intervals:o,labels(f){return f===0?t:f===o?a??n:(f+d)%c?null:Number((t+f*l).toPrecision(12))}})}function ua(e,t,n){let{entity:i,min:a,max:r,step:s=1,end_value:o,unit:l=""}=t,c=m("div","range",e),d=m("output","range-value",c),f=t.graduated===!0?xs(c,t):null;c.classList.toggle("graduated",!!f);let g=f?.input??m("input","range-input",c),p=m("span","range-error",c);p.hidden=!0,p.setAttribute("role","alert"),g.type="range",g.min=a,g.max=o==null?r:r+s,g.step=s;let x,h,b=!1,y;function w(C){let u=C==null?"—":C===o?o:[C,l].filter(P=>P!=="").join(" ");N(d,u),f?f.paint(g.valueAsNumber,u,!0):(c.style.setProperty("--range-fill",(Number(g.value)-a)/(Number(g.max)-a)*100+"%"),g.setAttribute("aria-valuetext",u))}let _=i.split(".")[0],A=(C,u)=>_==="input_text"?C===u:Number(C)===H(u),S=()=>o!=null&&Number(g.value)>r?o:g.value;function z(C,u=t){t=u,c.style.setProperty("--range-accent",ie(t.color,"")),x=C;let P=x.states?.[i],v=P?.state;if(h!==void 0&&A(h,v)&&(clearTimeout(y),h=void 0),g.disabled=!P||["unknown","unavailable"].includes(v)||h!==void 0,g.setAttribute("aria-label",t.label||P?.attributes?.friendly_name||i),h!==void 0||b)return;let j=v!=null&&v!==""&&Number.isFinite(Number(v));g.value=o!=null&&v===o?g.max:j?Math.min(Number(v),r):a,w(o!=null&&v===o||j?v:null)}g.addEventListener("input",()=>{b=!0,p.hidden=!0,w(S())});for(let C of["blur","pointercancel"])g.addEventListener(C,()=>{b=!1,z(x)});return g.addEventListener("change",()=>{b=!1;let C=S();if(A(C,x.states[i]?.state)){z(x);return}if(ke(x,n,i,{action:"perform-action",perform_action:_+".set_value",target:{entity_id:i},data:{value:_==="input_text"?C:Number(C)}},g)===!1){z(x);return}h=C,g.disabled=!0,y=setTimeout(()=>{h=void 0,N(p,(x.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),p.hidden=!1,z(x)},8e3)}),{update:z,dispose(){clearTimeout(y)}}}var $={fontFamily:'var(--signature-font-family, var(--ha-font-family-body, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif))',background:"var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",radius:"var(--signature-card-border-radius, 22px)",border:"1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color, #202124) 5%, transparent))",shadow:"var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / 3.5%)))",hoverOpacity:"var(--signature-card-hover-opacity, .03)"};var en=`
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
${gt}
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
`;var pa=`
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
`,bt=pa+`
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
${pa}
`;var tn=new WeakMap,nn={action:"more-info"},ga={action:"none"},ys=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function vs(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:r||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&ys.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function ws(e){let t=Math.round(e);return(t-e===.5&&t%2===1?t-1:t)+" %"}function _s(e,t,n=Yt(t)){let{fill:i,entity:a}=t;if(!i||i.enabled===!1||n!=="none"&&n!=="toggle")return null;let r=e.states?.[a],s=H(r?.state),o=i.reference_entity&&e.states?.[i.reference_entity],l=H(i.reference_entity?o?.state:i.max),d=(!i.reference_entity||(r?.attributes?.unit_of_measurement??"")===(o?.attributes?.unit_of_measurement??""))&&s!==null&&l>0?100*s/l:null,f=Number.isFinite(d),g=f?Math.min(100,Math.max(0,d)):null,p=s===null||s<=0?i.empty_color:void 0,x;if(i.show_percentage===!0&&t.secondary==null){let h=Math.max(0,H(i.min_percentage)??0);x=f&&d>=h?ws(d):""}return{width:g,text:x,emptyColor:p}}function ks(e,t){if(t.state==null)return Ae(e,t.entity,t.attribute);let n=String(t.state),i=n.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);return{text:n,value:i?i[1].trim():n,unit:i?.[2]||"",numeric:H(n)!==null||!!i}}function ma(e,t,n,i,a=!1){e.hidden=!i.text,e.classList.toggle("action",!!i.entity),e.tabIndex=i.entity?0:-1,i.entity&&oe(e,t,n,i.entity,{tap_action:nn}),ot(e,i.text,a,/\*\*([^*]+)\*\*/g)}function zs(e,t,n,i,a,r){let s=n.entity||a.entity;if(n.type==="select"){let y=tt(i);e.append(y.el),y.el.dataset.pinIndex=String(r+1);let w=m("span","sub-detail",y.face);return(_,A)=>{y.el.dataset.classes=A.css_class||"",y.el.style.maxWidth=Number.isFinite(A.width)?A.width+"px":"",y.el.classList.toggle("flat",A.show_background===!1),y.face.classList.toggle("inline-subtitle",!!A.subtitle&&A.subtitle_position==="inline"),w.hidden=!A.subtitle,N(w,A.subtitle),y.el.hidden=!Be(_,A.visibility,s),y.update(_,s,A.name,!1,A)}}let o=n.type==="mode_badge"&&a.show_icon!==!1,l=n.type==="switch",c=a.compact_mode==="metrics"&&!o&&!l&&!!n.entity&&n.show_state!==!1,d=m("button",o?"mode-badge":l?"switch":"sub",o?t:e);d.dataset.pinIndex=String(r+1);let f=!l&&!o&&n.show_icon!==!1?m("span","sub-icon",d):null,g=l?null:m("span",c?"measurement-label":"caption",d),p=c?m("span","measurement-reading",d):null,x=p&&m("span",null,p),h=p&&m("span","measurement-unit",p);d.classList.toggle("measurement",c);let b=!l&&!o&&n.subtitle!=null?m("span","sub-detail",d):null;return l&&d.setAttribute("role","switch"),(y,w)=>{if(d.hidden=!Be(y,w.visibility,s),d.hidden)return;let _=y.states?.[s];d.dataset.classes=w.css_class||"",d.style.width=Number.isFinite(w.width)?w.width+"px":"",d.classList.toggle("flat",w.show_background===!1||w.color_thresholds?.background===!1),b&&(b.hidden=!w.subtitle,N(b,w.subtitle));let A=f&&w.show_icon!==!1&&!!(w.icon||w.image||w.illustration||w.show_icon===!0||!w.show_state&&!w.name);f&&(f.hidden=!A);let S=w.name??(w.show_name||o||c?_?.attributes?.friendly_name:"");o&&!w.name&&(S=_?.state==="on"?"Auto":_?.state==="off"?(y.language||"").startsWith("fr")?"Manuel":"Manual":"—");let z=w.show_state??(!A&&!S&&!l),C=w.show_name===!1?"":S,u;if(c){let E=Ae(y,s,w.attribute),L=w.numeric_only&&!E.numeric;u=L?"—":E.text,N(g,C),g.hidden=!C,N(x,L?"—":E.value),N(h,E.unit),h.hidden=!E.unit||L}else u=z?et(y,s,w):"";let P=[C,u].filter(Boolean).join(" "),v=String(P||S||_?.attributes?.friendly_name||s||"—"),j=H(w.opacity);if(d.style.opacity=j===null?"":String(Math.max(0,Math.min(1,j))),l?d.style.setProperty("--switch-accent",ie(w.color,"")):d.style.color=ie(w.color,""),d.style.backgroundColor=!l&&(o||w.show_background!==!1)?ie(w.background,""):"",d.style.setProperty("--sub-border",ie(w.border_color,"transparent")),d.setAttribute("aria-label",[v,w.subtitle].filter(Boolean).join(" · ")),d.title=v,g&&!c&&N(g,o?v.charAt(0):P),l&&(d.disabled=!_||["unknown","unavailable"].includes(_.state),d.setAttribute("aria-checked",String(_?.state==="on"||_?.state==="locked")),d.disabled)){let E=(y.language||"").startsWith("fr")?"Indisponible":"Unavailable";d.title=v+" · "+E,d.setAttribute("aria-label",d.title)}A&&(Ie(f,y,s,w),w.color||w.icon_color||w.color_thresholds?(We(f,{...w,show_background:!1},y,s),w.color_thresholds&&w.color_thresholds.background!==!1&&w.show_background!==!1&&(d.style.backgroundColor=`color-mix(in srgb, ${f.style.color} 16%, var(--surface))`)):f.hasAttribute("style")&&f.removeAttribute("style"));let k=l||o?{action:"toggle"}:s?nn:ga;oe(d,y,i,s,{...w,tap_action:w.tap_action??k})}}function As(e,t){return["compact_mode","controls","control_layout","sub_button_layout","sub_buttons_position","sub_button_columns","text_value_size","show_icon","commands_only","presence_indicators","value_style","value_background"].some(n=>e[n]!==t[n])?!0:(e.sub_buttons??[]).some((n,i)=>{let a=t.sub_buttons[i];return n?.type!==a?.type||n?.group_name!==a?.group_name||n?.show_state!==a?.show_state||n?.show_icon!==a?.show_icon})}function Ss(e,t,n){let i=m("style");i.textContent=en+(t.range?.graduated===!0?bt:"");let a=m("ha-card"),r=t.compact_mode==="metrics";a.classList.toggle("compact-metrics",r),a.classList.toggle("commands-only",t.commands_only===!0),a.classList.toggle("presence-indicators",t.presence_indicators===!0),a.classList.toggle("controls-stacked",t.control_layout==="stacked"),a.classList.toggle("subs-below",t.sub_button_layout==="below"),a.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(a.classList.add("subs-columns"),a.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&a.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(i,a);let s=m("div","gauge",a),o=m("button","main",a),l=m("div","identity",a),c=m("span","icon-box",l),d=m(t.icon_actions?"button":"span","icon",c),f=m("span","words",l),g=m("span","name",f),p=m("button","secondary",f),x=t.tap_action?.action??t.tap_action??(t.entity?"more-info":"none");if(r&&["navigate","more-info"].includes(x)){let T=K("mdi:chevron-right");T.className="compact-chevron",l.append(T)}let h=t.value_style==="button_flat",b=(t.value_style==="button"||h)&&!!t.entity,y=t.value_secondary!=null?m("div","value-stack",a):null,w=m(t.entity?"button":"span","value",y??a),_=m("span","reading",w),A=m("span","unit",w),S=y&&m("button","value-detail",y),z=m("div","subs",a),C=m("div","controls",a);t.sub_buttons_position==="end"&&a.append(z);let u=t.range&&ua(a,t.range,e.host);a.classList.toggle("has-range",!!u);let P=Qt(C,t,e.host),v=new Map;function j(T){if(!T)return z;if(!v.has(T)){let q=m("div","lane",z);q.dataset.group=T,v.set(T,q)}return v.get(T)}let k=(t.sub_buttons??[]).map((T,q)=>T&&zs(j(T.group_name),c,T,e.host,t,q)),E,L={root:e,config:t,rawConfig:n,card:a,update:F,dispose(){P.dispose(),u?.dispose()}};function F(T,q){L.config=q;let U=ve(q),W=q.entity,V=T.states?.[W],J=Yt(q),de=q.compact_mode==="value",te=q.name??V?.attributes?.friendly_name??W??"—",me=!!W||[q.tap_action,q.hold_action,q.double_tap_action].some(Boolean),le=q.tap_action??(W?nn:ga);o.hidden=!me||q.presence_indicators===!0,o.setAttribute("aria-label",String(te)),oe(o,T,e.host,W,{...q,tap_action:le});let X=_s(T,q,J);a.style.setProperty("--accent",ie(X?.emptyColor||q.color)),a.dataset.controlKind=J,a.classList.toggle("no-hover",q.hover===!1),a.classList.toggle("tinted",String(q.color_background).toLowerCase()==="true"),a.style.borderColor=ie(q.border_color,"");let I=H(q.flat_button_padding);if(I!==null&&a.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,I))}px`),s.hidden=X?.width==null,s.hidden||a.style.setProperty("--fill",`${X.width}%`),g.hidden=q.show_name===!1,g.classList.toggle("two-lines",q.name_lines===2||!de),N(g,String(te)),w.hidden=!de||q.show_state===!1||["number","climate","humidity"].includes(J)||!W&&q.state==null,y&&(y.hidden=w.hidden),!w.hidden){let G=ks(T,q);w.classList.toggle("button",b),w.classList.toggle("flat",h||q.value_background===!1),w.classList.toggle("textual",!G.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(G.value)),W&&(oe(w,T,e.host,W,{tap_action:nn}),w.setAttribute("aria-label",`${te} · ${G.text}`)),N(_,G.value),N(A,G.unit),A.hidden=!G.unit,y&&ma(S,T,e.host,Ke(T,q.value_secondary,W))}let D=Ke(T,q.secondary,W);X?.text!=null?D.text=X.text:q.secondary==null&&!de&&q.show_state!==!1&&(W||q.state!=null)&&(D.text=J==="media"&&V?.attributes?.media_title?[V.attributes.media_title,V.attributes.media_artist].filter(Boolean).join(" · "):String(q.state??Ae(T,W,q.attribute).text)),p.classList.toggle("multiline",q.multiline===!0||de&&(q.secondary!=null||X?.text!=null)&&q.multiline!==!1),ma(p,T,e.host,D,q.secondary_bold);let B=q.show_spool_color?"color":q.secondary_swatch_attribute,Y=q.show_spool_color?"empty":q.secondary_swatch_empty_attribute,ue=V?.attributes?.[B];if(q.show_spool_color!==!1&&B&&D.text&&!["unknown","unavailable"].includes(V?.state)&&V?.attributes?.[Y]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(ue)&&!(ue.length===9&&ue.endsWith("00"))){let G=m("span","secondary-swatch");G.style.backgroundColor=ue.slice(0,7),p.querySelector(".secondary-swatch")?.remove(),p.prepend(G)}else p.querySelector(".secondary-swatch")?.remove();l.hidden=!!q.commands_only||q.presence_indicators===!0,q.icon_actions&&(d.setAttribute("aria-label",q.icon_actions.label||te),oe(d,T,e.host,W,q.icon_actions)),Ie(d,T,W,q);let ce=q.icon_rgb&&pt(V),_e=ce?"rgb("+ce.join(", ")+")":X?.emptyColor;We(d,_e?{...q,color:_e,icon_color:_e}:vs(q,V,J),T,W),d.style.stroke=ce&&$n(ce)?"var(--primary-text-color)":"",d.style.strokeWidth=d.style.stroke?"1.5px":"",d.hidden=q.show_icon===!1,E?.remove(),E=we(T,q,U),E?(c.append(E),c.style.minWidth=d.hidden?"16px":""):c.style.minWidth="",c.hidden=d.hidden&&!E,k.forEach((G,ye)=>G?.(T,q.sub_buttons[ye]));for(let G of v.values())G.hidden=![...G.children].some(ye=>!ye.hidden);z.hidden=![...z.children].some(G=>!G.hidden),u?.update(T,q.range),P.update(T,q),Me(a,T,q,U),q.commands_only&&st(L,!z.hidden||e.host.editMode||e.host.preview)}return L}function an(e,t,n,i=t){let a=tn.get(e);if(!a||a.rawConfig!==i||a.card.parentNode!==e||a.config!==t&&As(a.config,t)){let r=a?.ownsHidden;a?.dispose(),a=Ss(e,t,i),a.ownsHidden=r,tn.set(e,a),r&&!t.commands_only&&st(a,!0)}a.update(n,t)}function rn(e){let t=tn.get(e);t&&st(t,!0),t?.dispose(),tn.delete(e)}function on(e,t,n,i){let a=typeof i=="string"?i:i?.action,r=m("span","mode-badge",t),s=a&&a!=="none"?m("button","mode-toggle",e):null;return r.setAttribute("role","img"),s&&r.setAttribute("aria-hidden","true"),(o,l,c,d=!1)=>{let f=l.mode_badge,g=String(f?.state??o.states?.[l.automation_entity]?.state??"").trim().toLowerCase(),p=g==="on"||g==="auto",x=["off","manuel","manual"].includes(g);if(r.hidden=!p&&!x||d&&!f,s&&(s.hidden=r.hidden),r.hidden)return;let h=p?c?"Automatique":"Automatic":c?"Manuel":"Manual";if(r.dataset.auto=String(p),N(r,p?"A":"M"),r.setAttribute("aria-label",h),s){let b=c?"Basculer le mode":"Switch mode";s.setAttribute("aria-label",`${h} · ${b}`),s.title=s.getAttribute("aria-label"),oe(s,o,n,l.automation_entity||l.entity,{tap_action:i})}}}var Cs=[["off","Off","Off","mdi:power"],["cool","Froid","Cool","mdi:snowflake"],["heat","Chaud","Heat","mdi:fire"]],ba=new Map([["auto",["Auto","Auto"]],["quiet",["Silencieuse","Quiet"]],["low",["Faible","Low"]],["medium",["Moyenne","Medium"]],["middle",["Moyenne","Medium"]],["high",["Forte","High"]]]),fa=new Map([...ba.keys()].map((e,t)=>[e,t])),ha=e=>fa.get(e.toLowerCase())??fa.size;function Es(e){return Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&t.trim()))].sort((t,n)=>ha(t)-ha(n)):[]}function xa(e,t,n){let i=m("div","climate-footer",e),a=m("div","hvac-modes",i);a.setAttribute("role","group");let r=Cs.map(([j,k,E,L])=>{let F=m("button","hvac-mode-button",a);F.dataset.mode=j,F.append(K(L));let T=m("span",null,F);return F.addEventListener("click",()=>P("hvac_mode",j,F)),{mode:j,fr:k,en:E,button:F,label:T}}),s=m("div","fan-footer",i);s.setAttribute("role","group");let o=m("span","fan-label",s);o.append(K("mdi:fan"));let l=m("span",null,o),c=m("div","fan-stepper",s),d=m("button","fan-step",c);d.append(K("mdi:minus"));let f=m("output","fan-level",c),g=m("span","fan-value",f),p=m("span","fan-bars",f);p.setAttribute("aria-hidden","true");let x=Array.from({length:3},()=>m("span",null,p)),h=m("button","fan-step",c);h.append(K("mdi:plus"));let b,y,w,_,A,S,z,C=j=>j==="hvac_mode"?y?.state:y?.attributes?.fan_mode;function u(){clearTimeout(z),S=void 0}function P(j,k,E){let L=C(j);if(E.disabled||!k||k===L||S)return;S={key:j,previous:L},z=setTimeout(()=>{u(),v()},5e3),ke(b,t,n,{action:"perform-action",perform_action:`climate.set_${j}`,target:{entity_id:n},data:{[j]:k}},E)===!1&&u(),v()}function v(){let j=C("hvac_mode"),k=y?.attributes?.hvac_modes;a.setAttribute("aria-label",_?"Mode de la climatisation":"HVAC mode");for(let{mode:V,fr:J,en:de,button:te,label:me}of r)te.hidden=!Array.isArray(k)||!k.includes(V),te.disabled=!w||!!S||te.hidden,te.setAttribute("aria-pressed",String(j===V)),N(me,_?J:de);a.hidden=r.every(({button:V})=>V.hidden);let E=_?"Ventilation":"Fan speed",L=C("fan_mode"),F=A.indexOf(L),T=ba.get(String(L).toLowerCase()),q=A.filter(V=>V.toLowerCase()!=="auto"),U=Math.round((q.indexOf(L)+1)/Math.max(1,q.length)*x.length),W=!w||j==="off"||!!S;s.hidden=!A.length,s.setAttribute("aria-label",E),s.toggleAttribute("data-disabled",!w||j==="off"),N(l,E),N(g,w?T?.[_?0:1]??L??"—":"—"),x.forEach((V,J)=>V.toggleAttribute("data-filled",w&&J<U)),d.setAttribute("aria-label",_?"Réduire la ventilation":"Decrease fan speed"),h.setAttribute("aria-label",_?"Augmenter la ventilation":"Increase fan speed"),d.disabled=W||F<=0,h.disabled=W||F>=A.length-1,i.hidden=a.hidden&&s.hidden}return d.addEventListener("click",()=>P("fan_mode",A[A.indexOf(C("fan_mode"))-1],d)),h.addEventListener("click",()=>P("fan_mode",A[A.indexOf(C("fan_mode"))+1],h)),{update(j,k,E,L){b=j,y=k,w=E,_=L,A=Es(y?.attributes?.fan_modes),S&&(!w||C(S.key)!==S.previous)&&u(),v()},dispose:u}}var oi=135,yt=36;function sn(e){let t=m("div","scale dial-scale",e),n=m("div","ticks dial-ticks",t);n.setAttribute("aria-hidden","true");let i=Array.from({length:yt+1},(a,r)=>{let s=m("span","dial-mark",n);return s.style.setProperty("--dial-rotation",String(2*r/yt-1)),s.toggleAttribute("data-major",r%6===0),s});return{scale:t,ticks:n,paintDial(a){i.forEach((r,s)=>r.toggleAttribute("data-reached",a!==null&&s/yt<=a))}}}var ln=`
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
`;var ya=(e,t)=>Math.max(-t,Math.min(t,e)),va=e=>Array.from({length:yt+1},(t,n)=>{let i=2*Math.PI*n/yt;return`${50+e*Math.cos(i)}% ${50+e*Math.sin(i)}%`}),Ms=`polygon(evenodd,${[...va(50),...va(27.5)].join(",")})`;function wa(e,t){let n=m("div","dial-meter",e),i=m("div","dial-face",n),{scale:a,ticks:r,paintDial:s}=sn(i),o=m("span","dial-orbit",r);m("span","dial-knob",o);let l=m("input","ruler dial-input",a);l.type="range";let c=m("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=Ms,c.addEventListener("click",x=>x.stopPropagation());let d;function f(){let x=d?.id;d=void 0,x!=null&&c.hasPointerCapture(x)&&c.releasePointerCapture(x)}function g(x){let h=i.getBoundingClientRect(),b=x.clientX-h.left-h.width/2,y=x.clientY-h.top-h.height/2;return{angle:Math.atan2(b,-y)*180/Math.PI,distance:Math.hypot(b,y)/(h.width/2)}}function p(){let x=Number(l.min),h=Number(l.max),{rotation:b,sweep:y}=d;l.valueAsNumber=x+(b+y)/(2*y)*(h-x),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",x=>{if(l.disabled||!x.isPrimary||x.button!==0)return;let{angle:h,distance:b}=g(x);if(b<.55||b>1.16)return;let y=Number.parseFloat(getComputedStyle(i).getPropertyValue("--dial-sweep"))||oi;Math.abs(h)>y+6||(x.preventDefault(),l.focus({preventScroll:!0}),c.setPointerCapture(x.pointerId),d={id:x.pointerId,angle:h,sweep:y,rotation:ya(h,y)},p())}),c.addEventListener("pointermove",x=>{if(l.disabled||d?.id!==x.pointerId)return;let{angle:h,distance:b}=g(x);if(b<.35)return;let y=(h-d.angle+540)%360-180;d.rotation=ya(d.rotation+y,d.sweep),d.angle=h,p()}),c.addEventListener("pointerup",x=>{d?.id===x.pointerId&&(f(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",f);for(let x of["pointercancel","lostpointercapture"])c.addEventListener(x,h=>{d?.id===h.pointerId&&(f(),t())});return{face:i,scale:a,input:l,setBounds(x,h,b){f(),l.min=String(x),l.max=String(h),l.step=String(b)},paint(x,h,b){b||(l.value=String(x));let y=Number(l.min),w=Number(l.max),_=Math.max(0,Math.min(1,(x-y)/(w-y)));o.style.setProperty("--dial-rotation",String(2*_-1)),s(_),l.setAttribute("aria-valuetext",h)}}}var vt="ha-card:is([data-dial], :has(> .climate-footer:not([hidden]))) .step",_a=xt+ln+`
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
${vt} { position:relative; isolation:isolate; --mdc-icon-size:16px }
${vt}::before {
  content:""; position:absolute; inset:0 4px; z-index:-1;
  box-sizing:border-box; max-width:36px; height:32px; margin:auto;
  border-radius:var(--climate-control-radius,9px); background:var(--control-surface);
}
${vt}:active { background:transparent }
${vt}:active::before { background:color-mix(in srgb,var(--ink) 11%,var(--surface)) }
${vt} ha-icon { transform:none }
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
  ${vt}::before { border:1px solid ButtonText }
}
`;var Fe=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],Je={home:["Confort","Comfort"],idle:["Éco","Eco"],night:["Nuit","Night"],away:["Absent","Away"],humidite:["Humidité","Humidity"]},ka=e=>e==="humidite"?"temperature_humide":"temperature_"+e,za=Object.keys(Je).map(ka),nt=86400;function Aa(e){if(typeof e!="string")return null;if(!e.trim()||e==="unknown")return{};try{let t=JSON.parse(e);return t&&typeof t=="object"&&!Array.isArray(t)?t:null}catch{return null}}function Sa(e,t,n){let i=e?.[n];return typeof i=="number"&&i>=10&&i<=25&&Number.isInteger(i*2)?i:t[ka(n)]}function Ee(e){if(e==="23:59:59.999999")return nt;let t=/^(\d{1,2}):([0-5]\d)(?::([0-5]\d)(?:\.\d+)?)?$/.exec(e);if(!t)return NaN;let n=Number(t[1])*3600+Number(t[2])*60+Number(t[3]||0);return n<=nt?n:NaN}function Te(e){let t=n=>String(Math.floor(n)).padStart(2,"0");return t(e/3600)+":"+t(e%3600/60)+(e%60?":"+t(e%60):"")}function cn(e,t=new Date){let n=new Intl.DateTimeFormat("en-GB",{timeZone:e,weekday:"long",hourCycle:"h23",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(t),i=a=>n.find(r=>r.type===a).value;return{day:Fe.indexOf(i("weekday").toLowerCase()),time:Ee([i("hour"),i("minute"),i("second")].join(":"))}}function dt(e){let t=[],n=0;return e.forEach((i,a)=>{let r=Ee(i.from),s=Ee(i.to);if(!(r>=n&&s>r))throw Error("Invalid schedule");r>n&&t.push({start:n,end:r}),t.push({start:r,end:s,index:a,block:i}),n=s}),n<nt&&t.push({start:n,end:nt}),t}function Ca(e,t){let n=e[t.day].find(i=>i.start<=t.time&&t.time<i.end);for(let i=0;i<=7;i++){let a=(t.day+i)%7;for(let r of e[a])if(!(!i&&r.start<=t.time)&&(!!r.block!=!!n.block||r.block?.data?.target!==n.block?.data?.target))return{active:n,next:r,day:a,offset:i}}return{active:n}}function dn(e){if(!e||!Fe.some(n=>Array.isArray(e[n])))throw Error("Missing week");let t={};for(let n of Fe)t[n]=[...e[n]??[]].sort((i,a)=>Ee(i.from)-Ee(a.from)),dt(t[n]);return t}var wt=e=>Number.isFinite(e)||typeof e=="string"&&e.trim()!=="";function Ea(e,t,n,i,a,{link:r=!0,keep:s=!1}={}){if(!wt(a))throw Error("Missing target");let o=e.slice(),l=o[t];if(s&&(!l||n<Ee(l.from)||i>Ee(l.to)))throw Error("Outside slot");if(l&&r&&!s){let d=o[t-1],f=o[t+1];d&&n!==Ee(l.from)&&Ee(d.to)===Ee(l.from)&&(o[t-1]={...d,to:Te(n)}),f&&i!==Ee(l.to)&&Ee(f.from)===Ee(l.to)&&(o[t+1]={...f,from:Te(i)})}let c={...l,from:l&&Ee(l.from)===n?l.from:Te(n),to:l&&Ee(l.to)===i?l.to:Te(i)};return c.data={...l?.data,target:a},l?o[t]=c:o.push(c),s&&n>Ee(l.from)&&o.push({...l,to:c.from}),s&&i<Ee(l.to)&&o.push({...l,from:c.to}),o.sort((d,f)=>Ee(d.from)-Ee(f.from)),dt(o),o}function un(e,t){return e.user?.is_admin===!0&&e.states?.[t]?.attributes?.editable===!0}async function Ma(e,t){let[n,i]=await Promise.all([e.callWS({type:"config/entity_registry/get",entity_id:t}),e.callWS({type:"schedule/list"})]),a=i.find(r=>r.id&&r.id===n?.unique_id);if(!a||!a.name||n.entity_id!==t||n.platform!=="schedule"||!Fe.every(r=>Array.isArray(a[r])))throw Error("Schedule not found");return{source:a,week:dn(a)}}async function La(e,t){if(un(e,t))try{return await Ma(e,t)}catch{}let n=await e.callWS({type:"call_service",domain:"schedule",service:"get_schedule",target:{entity_id:t},return_response:!0});return{week:dn(n.response?.[t])}}async function Na(e,t,n,i,a){if(!n||!un(e,t))throw Error("Read only");let r=await Ma(e,t);if(!a())return;if(JSON.stringify(r.source)!==JSON.stringify(n))return{conflict:!0};let{name:s,icon:o}=r.source,l=await e.callWS({type:"schedule/update",schedule_id:n.id,name:s,...o?{icon:o}:{},...dn(i)});return{source:l,week:dn(l)}}var pn=new WeakMap,Pa=new Set(["unavailable","unknown"]),Ls=new Set(["heating","preheating"]);function Ns(e,t){let n=e.host,i=m("button","open-schedule",t);i.append(K("mdi:calendar-clock")),i.setAttribute("aria-haspopup","dialog");let a,r,s,o,l;function c(){a?.close(),a?.remove(),a=r=void 0}function d(){r&&(r.preview=n.preview,r.editMode=n.editMode,r.hass=o)}return i.addEventListener("click",f=>{if(f.stopPropagation(),a)return;a=m("dialog","schedule-dialog",e),a.setAttribute("aria-label",i.title),r=m("signature-schedule",null,a),r.closeSchedule=c,r.setConfig({type:"custom:signature-schedule",entity:s.schedule_entity,climate_entity:s.entity,profiles_entity:s.profiles_entity,name:l,pin:s.pin,...Object.fromEntries(za.map(p=>[p,s[p]]))}),d();let g=a;a.addEventListener("close",()=>{a===g&&c()}),a.addEventListener("click",p=>{if(p.stopPropagation(),p.target!==g)return;let x=g.getBoundingClientRect();(p.clientX<x.left||p.clientX>x.right||p.clientY<x.top||p.clientY>x.bottom)&&c()}),a.addEventListener("keydown",p=>p.stopPropagation()),a.showModal()}),{close:c,update(f,g,p,x){o&&o.user?.id!==f.user?.id&&c(),o=f,s=g,l=p,i.title=(x?"Ouvrir le planning":"Open schedule")+" · "+l,i.setAttribute("aria-label",i.title),d()}}}function Ps(e,t,n){let i=e.host,a=t.entity,r=m("style");r.textContent=_a;let s=m("ha-card","thermostat");e.replaceChildren(r,s);let o=m("div","heading-row",s),l=m("button","heading",o),c=m("span","icon-box",l),d=K("mdi:radiator");m("span","icon",c).append(d);let f=on(o,c,i,t.mode_badge?.tap_action),g=t.schedule_entity?Ns(e,o):null,p=t.variant==="dial",x=p?m("div","dial-controls",s):s,h=p?wa(x,Y):null;s.toggleAttribute("data-dial",p);let b=m("span","name",l),y=p?x:m("div","controls",s),w=m("button","step decrease",y);w.append(K("mdi:minus"));let _=m("div","readings",h?.face??y),A=m("output","setpoint",_),S=m("span","reading",A),z=m("span","unit",A),C=m("span","current",_),u=m("button","step increase",y);u.append(K("mdi:plus"));let P=h??De(s),{scale:v,input:j}=P,k=t.climate_controls?xa(s,i,a):null,E,L,F,T,q,U,W,V,J,de,te=t.mode_buttons??[],me=te.length?m("div","mode-footer",s):null,le=me&&m("div","mode-controls",me);le?.setAttribute("role","group");let X=te.map((ce,_e)=>{let G=m("button","mode-button",le);G.dataset.pinIndex=_e+1;let ye=m("span",null,G);return G.addEventListener("click",()=>{G.disabled||G.hidden||G.getAttribute("aria-pressed")==="true"||ke(E,i,a,t.mode_buttons[_e].tap_action,G)}),{button:G,label:ye}});function I(){let ce=de??V??F,_e=ce==null?"—":U(ce);N(S,_e),N(z,ce==null?"":T),A.setAttribute("aria-label",ce==null?"—":`${_e} ${T}`);let G=V!=null;w.disabled=!L||G||L.down===L.value,u.disabled=!L||G||L.up===L.value,v.hidden=!L||L.min===L.max,j.disabled=v.hidden||G,!v.hidden&&P.paint(ce,`${_e} ${T}`,de!=null)}function D(){clearTimeout(J),V=void 0}function B(ce,_e){if(de=void 0,!L||V!=null||!Number.isFinite(ce)||ce===L.value||ce<L.min||ce>L.max){I();return}ke(E,i,a,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:a},data:{temperature:ce}},_e)!==!1&&(V=ce,J=setTimeout(()=>{D(),I()},5e3)),I()}w.addEventListener("click",()=>B(L?.down,w)),u.addEventListener("click",()=>B(L?.up,u)),j.addEventListener("input",()=>{!L||V!=null||!Number.isFinite(j.valueAsNumber)||(de=j.valueAsNumber,I())}),j.addEventListener("change",()=>B(j.valueAsNumber,j));function Y(){de=void 0,I()}j.addEventListener("blur",Y),j.addEventListener("pointercancel",Y);function ue(ce,_e){E=ce,t=_e;let G=E.states?.[a],ye=G?.attributes??{},Se=!!G&&!Pa.has(G.state),O=(E.locale?.language||E.language||"en").startsWith("fr"),se=T;T=E.config?.unit_system?.temperature||"°C",q=Ne(E,2).format,U=h&&T==="°C"?Ne(E,2,1).format:q;let Q=L;L=ii(G,T),!L||se!==T||Q?.min!==L.min||Q?.max!==L.max||Q?.step!==L.step?(de=void 0,D(),L&&P.setBounds(L.min,L.max,L.step)):Q.value!==L.value&&D(),F=Se&&Zt(G)?H(ye.temperature):null;let be=String(t.name||ye.friendly_name||a||"Thermostat");g?.update(E,t,be,O),N(b,be),l.disabled=!a,l.setAttribute("aria-label",be),oe(l,E,i,a,{...t,tap_action:t.tap_action??{action:"more-info"}}),j.setAttribute("aria-label",(O?"Consigne":"Setpoint")+" · "+be),w.setAttribute("aria-label",O?"Diminuer la consigne":"Decrease setpoint"),u.setAttribute("aria-label",O?"Augmenter la consigne":"Increase setpoint");let Ce=!Se||G.state==="off"?"off":Ls.has(ye.hvac_action)?"heating":ye.hvac_action==="cooling"?"cooling":"idle";s.dataset.state=Ce,typeof E.themes?.darkMode=="boolean"&&(s.style.colorScheme=E.themes.darkMode?"dark":"light"),s.style.setProperty("--accent-override",ie(t.color,"")),d.style.color=ie(t.icon_color,""),d.icon=t.icon||ye.icon||(Ce==="heating"?"mdi:fire":Ce==="cooling"?"mdi:snowflake":"mdi:radiator");let ee=Se?H(ye.current_temperature):null;if(C.hidden=ee==null,ee!=null){N(C,`${q(ee)}°`);let ne=O?"Température actuelle":"Current temperature";C.setAttribute("aria-label",`${ne} · ${q(ee)} ${T}`),C.title=C.getAttribute("aria-label")}if(k?.update(E,G,Se,O),le){let ne=E.states?.[t.mode_entity||t.automation_entity||a],ge=String(t.mode_state??ne?.state??"").trim(),re=ge!==""&&!Pa.has(ge);le.setAttribute("aria-label",O?"Mode du thermostat":"Thermostat mode"),X.forEach(({button:he,label:fe},Oe)=>{let He=t.mode_buttons[Oe],Pt=String(He.name??"").trim(),Ze=String(He.state??"").trim(),Ki=He.tap_action?.action??He.tap_action;N(fe,Pt),he.hidden=!Pt||!Ze||!Ki||Ki==="none",he.disabled=!Se||!re,he.setAttribute("aria-pressed",String(Se&&re&&Ze===ge))}),me.hidden=X.every(({button:he})=>he.hidden)}f(E,t,O,!!me&&!me.hidden);let ae=ve(t);W?.remove(),W=we(E,t,ae),W&&c.append(W),Me(s,E,t,ae),I()}return{rawConfig:n,isDial:p,card:s,update:ue,dispose(){g?.close(),D(),k?.dispose()}}}function ja(e,t,n,i=t){let a=pn.get(e);(!a||a.rawConfig!==i||a.isDial!==(t.variant==="dial")||a.card.parentNode!==e)&&(a?.dispose(),a=Ps(e,t,i),pn.set(e,a)),a.update(n,t)}function Ta(e){pn.get(e)?.dispose(),pn.delete(e)}function si(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,s=>s.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let s=7;s>=0;s--)i.push(Math.floor(a/2**(8*s))&255);let r=(s,o)=>s>>>o|s<<32-o;for(let s=0;s<i.length;s+=64){let o=new Uint32Array(64);for(let b=0;b<16;b++){let y=s+b*4;o[b]=i[y]<<24|i[y+1]<<16|i[y+2]<<8|i[y+3]}for(let b=16;b<64;b++){let y=o[b-15],w=o[b-2],_=r(y,7)^r(y,18)^y>>>3,A=r(w,17)^r(w,19)^w>>>10;o[b]=o[b-16]+_+o[b-7]+A>>>0}let[l,c,d,f,g,p,x,h]=n;for(let b=0;b<64;b++){let y=r(g,6)^r(g,11)^r(g,25),w=g&p^~g&x,_=h+y+w+t[b]+o[b]>>>0,A=r(l,2)^r(l,13)^r(l,22),S=l&c^l&d^c&d,z=A+S>>>0;h=x,x=p,p=g,g=f+_>>>0,f=d,d=c,c=l,l=_+z>>>0}[l,c,d,f,g,p,x,h].forEach((b,y)=>{n[y]=n[y]+b>>>0})}return n.map(s=>s.toString(16).padStart(8,"0")).join("")}var qa=Symbol("signature-reaction-dispatched"),li=Symbol("signature-reaction-is-current"),Ia=e=>/\{[\{%#]/.test(e);function Fa(e,t,n,i,a){let r=i,s=i.Date,o=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,d=[],f=[],g=new Map,p=new Set,x=M=>{let O=Number(M);return Number.isFinite(O)&&O>0?Math.min(O,86400)*1e3:0},h=()=>r.location.pathname+r.location.search+r.location.hash,b=M=>M===!0||M===1||["true","on","yes","1"].includes(String(M).trim().toLowerCase()),y=M=>typeof M=="string"?M.trim()||null:Number.isFinite(M)?M:null,w=(M,O)=>!O||Object.entries(O).every(([se,Q])=>Q&&typeof Q=="object"&&!Array.isArray(Q)?w(M?.[se],Q):JSON.stringify(M?.[se])===JSON.stringify(Q)),_={capture:!0,passive:!0},A=!1,S,z=s.now(),C=!1,u,P,v=!1,j=M=>{let O=M.host,se=O.hass??M.hass,Q=O._config??M.config;return O.isConnected&&!O.editMode&&!O.preview&&se?.connection===e&&se?.user?.id===t&&!!se?.user?.is_admin===M.admin&&Q?.reactions===M.options},k=()=>{if(P&&j(P))return P;P=void 0;for(let M of c)if(j(M)){P=M;break}return P},E=()=>!A&&!C&&e.connected!==!1&&!!k(),L=(M,O)=>{M.warning!==O&&(M.warning=O,i.console.warn("Signature Reactions [règle "+M.number+"]: "+O))},F=M=>{if(M)try{Promise.resolve(M()).catch(()=>{})}catch{}},T=M=>{l(M.delayTimer),M.delayTimer=void 0,M.generation++;for(let O of[...p])O.entry===M&&O.cancel()},q=(M,O,se)=>{let Q=g.get(M);Q||(Q={active:!0,callbacks:new Set([se])},g.set(M,Q),Promise.resolve(e.subscribeMessage(be=>{if(Q.active&&!A)for(let Ce of Q.callbacks)Ce(be)},O)).then(be=>{Q.active?Q.unsubscribe=be:F(be)}).catch(()=>{if(!(!Q.active||A))for(let be of d)be.subscription===M&&L(be,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),Q.callbacks.add(se)},U=M=>{M.defaultPrevented||M.detail?.[qa]?.()},W=(M,O,se)=>{let Q=k();if(!E()||!Q||!M?.action||M.action==="none"||M.action==="navigate"&&!le(M.navigation_path))return;let be={action:"tap",config:{entity:Q.config.entity,tap_action:M}},Ce=h();be[li]=()=>E()&&j(Q)&&h()===Ce&&(!se||se()),O&&(be[qa]=O),Q.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:be}))},V=M=>typeof M=="string"?Ia(M):M&&typeof M=="object"&&Object.values(M).some(V),J=async(M,O,se,Q)=>{if(!Q)return O;let be=!1,Ce=M.data,ee=async ne=>Array.isArray(ne)?Promise.all(ne.map(ee)):ne&&typeof ne=="object"?Object.fromEntries(await Promise.all(Object.entries(ne).map(async([ge,re])=>[ge,await ee(re)]))):typeof ne!="string"||!Ia(ne)?ne:new Promise(ge=>{let re={active:!0,entry:M};p.add(re);let he=fe=>{re.active&&(re.active=!1,l(re.timer),p.delete(re),F(re.unsubscribe),ge(fe))};re.cancel=()=>{be=!0,he(void 0)},re.timer=o(re.cancel,1e4),Promise.resolve(e.subscribeMessage(fe=>{fe?.error||!E()||se!==M.generation?re.cancel():he(fe?.result)},{type:"render_template",template:ne,variables:{event:{data:Ce},user_id:t},report_errors:!0})).then(fe=>{re.active?re.unsubscribe=fe:F(fe)}).catch(re.cancel)}),ae=await ee(O);return be?(E()&&se===M.generation&&L(M,"paramètre Jinja invalide ou indisponible ; action annulée."),null):ae},de=()=>{u&&(l(u.timer),u=null)},te=()=>{for(let M of f)u&&(l(M.idleTimer),M.idleTimer=void 0),!M.idleTimer&&!M.idleFired&&!u&&!A&&(M.idleTimer=o(()=>{if(M.idleTimer=void 0,s.now()<z+M.idleAfter){te();return}E()&&(M.idleFired=!0,v=!0,I(M,{}))},Math.max(0,z+M.idleAfter-s.now())))},me=()=>{let M=u;if(!(!M||!E())){if(de(),!M.expected||h()===M.expected){let O=M.entry.generation;W(M.action,void 0,()=>M.entry.generation===O)}z=s.now(),te()}},le=M=>{if(typeof M!="string"||!M||!/^(\/|\?|#)/.test(M)||M.startsWith("//"))return null;try{let O=new URL(M,r.location.href);return O.origin===r.location.origin?O.pathname+O.search+O.hash:null}catch{return null}},X=async M=>{if(!E())return;let{rule:O}=M,se=M.generation,Q=await J(M,O.action,se,M.actionTemplate),be=M.returnAfter||O.return_on_false,Ce=be&&(O.return_mode==="action"||!!O.return_action),ee=Ce?await J(M,O.return_action,se,M.returnTemplate):null;if(!E()||se!==M.generation||!Q||Ce&&!ee)return;let ae=Q.action==="navigate"?le(Q.navigation_path):null;if(Q.action==="navigate"&&!ae){L(M,"destination interne invalide.");return}let ne=be?u?.entry===M?u.origin:h():void 0,ge=M.returnAfter,re=()=>se===M.generation;if(!be){W(Q,void 0,re),z=s.now(),te();return}let he=!1;W(Q,()=>{if(he||!E()||se!==M.generation)return;if(he=!0,!ae&&!Ce){L(M,"le retour précédent nécessite une action de navigation.");return}let fe=Ce?ee:{action:"navigate",navigation_path:ne,navigation_replace:!0};de(),u={entry:M,origin:ne,expected:ae,action:fe,deadline:ge?s.now()+ge:0},ge&&(u.timer=o(me,ge)),z=s.now(),te()},re)},I=(M,O)=>{if(!E())return;T(M),M.data=O;let se=M.generation,Q=M.delay;Q?M.delayTimer=o(()=>{M.generation===se&&X(M)},Q):X(M)},D=(M,O)=>{if(O?.error){T(M),M.seeded=!1,M.initial=!1,L(M,"template invalide ; aucune action exécutée.");return}let se=M.onChange?y(O?.result):b(O?.result),Q=se!==null&&se!==!1,be=M.value,Ce=M.seeded,ee=M.initial!==!1;M.initial=!1,(Q||!M.onChange)&&(M.value=se),M.seeded=!0,E()&&(Q&&(Ce?se!==be:ee&&M.rule.fire_on_load===!0)&&I(M,{}),Q||(T(M),M.rule.return_on_false&&u?.entry===M&&me()))},B=()=>{E()&&u?.expected&&h()!==u.expected&&(de(),z=s.now(),te())},Y=M=>{if(!(M.isTrusted===!1||!E())&&(z=s.now(),v)){v=!1;for(let O of f)O.idleFired=!1;te()}},ue=()=>{C=!0;for(let M of d)M.seeded=!1,M.initial=!1,T(M)},ce=()=>{C=!1;for(let M of d)M.seeded=!1;u?.deadline&&(l(u.timer),u.timer=o(me,Math.max(0,u.deadline-s.now()))),z=s.now(),te()},_e=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],G={add(M){l(S),c.add(M),ye&&M.host.addEventListener("hass-action",U),u?.deadline&&u.deadline<=s.now()&&(l(u.timer),u.timer=o(me,0)),u||te()},remove(M,O){c.delete(M),ye&&M.host.removeEventListener("hass-action",U),P===M&&(P=void 0),c.size||(l(S),O?G.dispose():S=o(()=>G.dispose(),2e4))},dispose(){if(!A){A=!0,l(S),de();for(let M of d)T(M),l(M.idleTimer);for(let M of g.values())M.active=!1,F(M.unsubscribe);for(let M of[...p])M.cancel();if(f.length)for(let M of _e)r.removeEventListener(M,Y,_);ye&&(r.removeEventListener("location-changed",B),r.removeEventListener("popstate",B),r.removeEventListener("hashchange",B)),e.removeEventListener?.("disconnected",ue),e.removeEventListener?.("ready",ce);for(let M of c)M.host.removeEventListener("hass-action",U);c.clear(),P=void 0,a()}}};for(let M of n){let O=M.trigger==="idle"?x(M.seconds):0,se={rule:M,number:d.length+1,generation:0,seeded:!1,onChange:M.on_change===!0,delay:x(M.delay),returnAfter:x(M.return_after),idleAfter:O,actionTemplate:V(M.action),returnTemplate:V(M.return_action)};d.push(se),M.trigger==="idle"&&f.push(se)}let ye=d.some(M=>M.returnAfter||M.rule.return_on_false),Se=!1;if(G.start=M=>{if(!(A||Se)){if(M.hass.user?.id!==t){G.dispose();return}Se=!0;for(let O of d)if(O.rule.trigger!=="idle"){if(O.rule.trigger==="template"){if(typeof O.rule.template!="string"||!O.rule.template.trim())continue;O.subscription="template:"+O.rule.template,q(O.subscription,{type:"render_template",template:O.rule.template,variables:{user_id:t},report_errors:!0},se=>D(O,se));continue}M.hass.user?.is_admin&&(O.subscription="event:"+O.rule.event_type,q(O.subscription,{type:"subscribe_events",event_type:O.rule.event_type},se=>{E()&&k()?.hass.user?.is_admin&&w(se?.data,O.rule.event_data)&&I(O,se.data||{})}))}}},f.length)for(let M of _e)r.addEventListener(M,Y,_);return ye&&(r.addEventListener("location-changed",B),r.addEventListener("popstate",B),r.addEventListener("hashchange",B)),e.addEventListener?.("disconnected",ue),e.addEventListener?.("ready",ce),G}var Oa=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=t.startsWith("fr"),s=r?"Code requis":"PIN required",o=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",d=document.createElement("dialog");d.className="signature-pin-dialog",d.setAttribute("aria-label",s),d.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(k=>'<button type="button" data-digit="'+k+'">'+k+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let f=d.querySelector("form"),g=d.querySelector("input"),p=d.querySelector(".signature-pin-error"),x=d.querySelector("[data-reveal]"),h=d.querySelector("[data-clear]"),b=[...d.querySelectorAll("[data-digit]")],y=d.querySelector('button[type="submit"]');d.querySelector("h2").textContent=s,g.setAttribute("aria-label",o),g.placeholder=o,d.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),h.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),x.setAttribute("aria-label",c),y.setAttribute("aria-label",l),g.inputMode="none",g.readOnly=!0;let w=!1,_=!1,A=!1,S=()=>/^[0-9]+$/.test(g.value),z=()=>{g.disabled=x.disabled=w||_,b.forEach(k=>{k.disabled=w||_}),h.disabled=w||_||!g.value,y.disabled=w||_||!S()},C=()=>{g.type="password",x.setAttribute("aria-pressed","false"),x.setAttribute("aria-label",c)},u=()=>{A||(A=!0,g.value="",C(),d.open&&d.close(),d.remove(),a())},P=k=>{!w&&!_&&!A&&(g.value+=k,z(),g.focus())};b.forEach(k=>k.addEventListener("click",()=>P(k.dataset.digit))),h.addEventListener("click",()=>{g.value="",z(),g.focus()}),g.addEventListener("input",z),x.addEventListener("click",()=>{let k=g.type==="password";g.type=k?"text":"password",x.setAttribute("aria-pressed",String(k)),x.setAttribute("aria-label",k?r?"Masquer le code":"Hide PIN":c),g.focus()}),d.addEventListener("keydown",k=>{if(k.key==="Escape"){k.preventDefault(),k.stopPropagation(),u();return}w||_||k.ctrlKey||k.metaKey||k.altKey||(/^[0-9]$/.test(k.key)?(k.preventDefault(),P(k.key)):["Backspace","Delete"].includes(k.key)?(k.preventDefault(),g.value=k.key==="Delete"?"":g.value.slice(0,-1),z()):k.key==="Enter"&&k.target===g&&(k.preventDefault(),y.disabled||f.requestSubmit()))}),d.querySelector("[data-close]").addEventListener("click",u);let v=k=>{let{left:E,right:L,top:F,bottom:T}=d.getBoundingClientRect();return k.target===d&&(k.clientX<E||k.clientX>L||k.clientY<F||k.clientY>T)},j=!1;d.addEventListener("pointerdown",k=>{j=v(k)}),d.addEventListener("pointercancel",()=>{j=!1}),d.addEventListener("click",k=>{let E=j&&v(k);j=!1,E&&(k.preventDefault(),k.stopPropagation(),u())}),d.addEventListener("cancel",k=>{k.preventDefault(),u()}),d.addEventListener("close",u),f.addEventListener("submit",async k=>{if(k.preventDefault(),A||w||_||!S()||!f.reportValidity())return;if(!n()){g.value="",p.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",p.hidden=!1,_=!0,z();return}w=!0,p.hidden=!0;let E=g.value;g.value="",C(),z();try{let L=await i(E);if(A)return;L?(p.textContent=L,p.hidden=!1):u()}catch{if(A)return;p.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",p.hidden=!1}finally{w=!1,A||(z(),g.focus())}}),z(),e.append(d);try{d.showModal(),g.focus()}catch{u()}return{dialog:d,dismiss:u}},di=`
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
`;var _t=new WeakMap,$a=["hass-action","hass-more-info"];function Wa(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function ci(e,t){let n=0,i=!0;for(let a=t;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var js=[...new Set([...di.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function Ts(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let r of js)t.style.setProperty(r,n.getPropertyValue(r));let i=t.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=di,i.append(a),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function Ba(e,t,n,i){let{host:a,options:r,user:s}=e,{index:o,available:l}=ci(a,t);if(!l)return;if(!Wa(r,s,o))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:c,wrapper:d}=Ts(a),f=e.hass.language||e.hass.locale?.language||"en",g=f.startsWith("fr"),p=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?si(String(r.code)):null),x={};return e.pending=x,new Promise((h,b)=>{let y=()=>{let A=ci(a,t);return _t.get(a)===e&&e.pending===x&&A.available&&A.index===o&&(!i||i())&&(!a.hass||a.hass.user?.id===s&&a.hass.connection===e.connection)};x.current=y;let _=Oa({root:c,lang:f,available:y,onDismiss:()=>{e.pending===x&&(e.pending=void 0),d.remove(),h()},onSubmit:A=>{if(typeof p!="string"||!/^[a-f0-9]{64}$/i.test(p))return g?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(si(A)!==p.toLowerCase())return g?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!y())return g?"Commande expirée.":"Action expired.";try{h(n())}catch(S){b(S)}}});x.dismiss=_.dismiss})}function ui(e,t,n){let i=_t.get(e);return i?Ba(i,t??e,n):n()}function pi(e){let t=_t.get(e);if(t){_t.delete(e),t.pending?.dismiss();for(let n of $a)e.removeEventListener(n,t.intercept,!0)}}function Da(e,t,n){let i=t.pin,a=_t.get(e);if(a&&a.config===t&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(pi(e),!i||i.enabled===!1)return;let r=new WeakSet,s={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};s.intercept=o=>{if(r.delete(o))return;let l=o.composedPath()[0],{index:c}=ci(e,l);if(!Wa(i,s.user,c))return;o.preventDefault(),o.stopImmediatePropagation();let d=structuredClone(o.detail);if(d&&typeof d=="object")for(let f of Object.getOwnPropertySymbols(o.detail))d[f]=o.detail[f];Ba(s,l,()=>{let f=new CustomEvent(o.type,{detail:d,bubbles:!0,composed:!0,cancelable:!0});r.add(f),l.dispatchEvent(f)},d?.[li])},_t.set(e,s);for(let o of $a)e.addEventListener(o,s.intercept,!0)}var Ra=`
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
`;function Xe(e,t,n,i,a){let r=m("button",t,e);return a?(r.setAttribute("aria-label",n),r.title=n,r.append(K("mdi:"+a))):N(r,n),r.onclick=i,r}function mi(e,t,n,i,a=!1){let r=m("div","time-field",e);N(m("span","caption",r),t);let s=m("div","digits",r);function o(f,g,p){s.childElementCount&&N(m("span",null,s),":");let x=m("select",null,s);x.setAttribute("aria-label",t+" · "+f);for(let h=0;h<g;h++)x.add(new Option(String(h).padStart(2,"0"),h));return x.value=p,x}let l=o(i("heures","hours"),a?25:24,Math.floor(n/3600)),c=o(i("minutes","minutes"),60,Math.floor(n%3600/60)),d=n%60?o(i("secondes","seconds"),60,n%60):null;return r.append(K("mdi:clock-outline")),r.onclick=f=>{if(!f.target.closest("select")){l.focus();try{l.showPicker?.()}catch{}}},()=>{for(let f of d?[c,d]:[c])f.disabled=l.value==="24",f.disabled&&(f.value=0);return Number(l.value)*3600+Number(c.value)*60+Number(d?.value||0)}}function gi(e,t,n=!1){let i=m("label","check",e),a=m("input",null,i);return a.type="checkbox",a.checked=n,N(m("span",null,i),t),a}function qs(e,t){if(e===nt)return t("Journée entière","All day");if(e%60)return Te(e);let n=e%3600/60;return e<3600?n+" min":Math.floor(e/3600)+" h"+(n?" "+String(n).padStart(2,"0"):"")}var fi={home:"home-outline",idle:"leaf",night:"weather-night",away:"door-open",humidite:"water-outline",fixed:"thermometer"};function Va(e,t,n,i,a,r,s=!1){let o=s?" · "+t:"",l=m("div","adjust",e),c=Xe(l,"decrease",a("Diminuer","Decrease")+o,()=>g(-1),"minus"),d=m("input",null,l);d.type="number",d.inputMode="decimal",d.step=s?i.step:"any",d.min=i.min,d.max=i.max,d.setAttribute("aria-label",t+" ("+i.unit+")"),d.value=n??"",N(m("span",null,l),i.unit);let f=Xe(l,"increase",a("Augmenter","Increase")+o,()=>g(1),"plus");function g(p){let x=Number.isFinite(d.valueAsNumber)?d.valueAsNumber+p*i.step:i.min;d.value=Math.max(i.min,Math.min(i.max,Number(x.toFixed(3)))),r()}return()=>{let p=d.valueAsNumber;return c.disabled=p<=i.min,f.disabled=p>=i.max,d.validity.valid?p:NaN}}function hi(e,t,n){for(let i of e.querySelectorAll(".profile-temp")){let a=t(i.parentElement.dataset.tone);N(i,Number.isFinite(a)?n(a):""),i.hidden=!Number.isFinite(a)}}function Is(e,{row:t,t:n,reading:i,temp:a,bounds:r},s){let o=t.block?.data?.target,l=typeof o=="string"&&Object.hasOwn(Je,o),c=t.block?wt(o)?l?o:typeof o=="number"?"fixed":"custom":null:"home",d=c,f=n("Profil","Profile");N(m("strong","profile-heading",e),f);let g=m("div","profile-grid",e);g.setAttribute("role","group"),g.setAttribute("aria-label",f);let p=[];function x(z,C){let u=Xe(g,"choice","",()=>{d=z,s()});u.dataset.tone=z,fi[z]&&u.append(K("mdi:"+fi[z])),N(m("span","choice-name",u),C);let P=K("mdi:check");return P.className="tick",u.append(P),p.push(u),u}for(let[z,C]of Object.entries(Je)){let u=x(z,n(...C));m("strong","profile-temp",u)}hi(g,i,a);let h=x("fixed",n("Fixe","Fixed")),b=m("strong",null,h);c==="custom"&&x("custom",String(o));let y=m("div","fixed-value",e),w=n("Température fixe","Fixed temperature");N(m("span","caption",y),w);let _=[i(c),r.current,i("home")].find(z=>Number.isFinite(z)&&z>=r.min&&z<=r.max),A=Va(y,w,typeof o=="number"?o:_,r,n,s);return{originalName:l?n(...Je[o]):c==="fixed"?a(o):o,read(){for(let C of p)C.setAttribute("aria-pressed",String(C.dataset.tone===d));y.hidden=d!=="fixed";let z=A();if(N(b,Number.isFinite(z)?a(z):"—"),d==="fixed"){if(!Number.isFinite(z))throw Error();return z}return d==="custom"?o:d}}}function Fs(e,t,n){let{row:i,blocks:a,dayNames:r,day:s,t:o}=t,l=m("div","slot-heading",e);N(m("strong",null,l),r[s]);let c=m("span","caption",l),d=m("div","slot-actions",l),f=m("div","slot-editor",e),g=m("div","times",f),p=mi(g,o("Début","Start"),i.start,o),x=mi(g,o("Fin","End"),i.end,o,!0),h=Is(f,t,n),b=a[i.index-1],y=a[i.index+1],w=b&&Ee(b.to)===i.start,_=y&&Ee(y.from)===i.end,A=w||_?gi(f,o("Ajuster les créneaux voisins","Adjust adjacent slots"),!0):null,S=gi(f,""),z=!1;S.oninput=()=>{z=!0};let C=m("div","confirm",e),u="edit",P;function v(j){if(u=j,f.hidden=d.hidden=u!=="edit",C.replaceChildren(),u==="split"){let k=Math.floor((i.start+i.end)/120)*60;P=mi(C,o("Heure de séparation","Split time"),k,o),N(m("div","pending-action",C),o("Les deux créneaux garderont le même profil.","Both slots will keep the same profile."))}u==="delete"&&N(m("strong",null,C),o("Supprimer ce créneau ?","Delete this slot?")),n()}if(i.block){if(wt(i.block.data?.target)&&i.end-i.start>=120){let j=Xe(d,"split",o("Diviser le créneau","Split slot"),()=>v("split"),"content-cut");N(m("span",null,j),o("Diviser","Split"))}Xe(d,"delete",o("Supprimer le créneau","Delete slot"),()=>v("delete"),"trash-can-outline")}return{back:()=>u==="edit"?t.cancel():v("edit"),read(j){if(N(j,u==="delete"?o("Supprimer","Delete"):u==="split"?o("Diviser","Split"):o("Enregistrer","Save")),j.classList.toggle("danger",u==="delete"),u!=="edit"&&N(c,Te(i.start)+" – "+Te(i.end)),u==="delete")return a.filter((J,de)=>de!==i.index);if(u==="split"){let J=P();if(!(i.start<J&&J<i.end))throw Error();let de=a.slice();return de.splice(i.index,1,{...i.block,to:Te(J)},{...i.block,from:Te(J)}),de}let k=p(),E=x();N(c,i.block?E>k?qs(E-k,o):"—":o("Nouveau créneau","New slot"));let L=h.read(),F=k>i.start,T=E<i.end,U=i.block&&k>=i.start&&E<=i.end&&k<E&&(F||T)&&wt(i.block.data?.target)&&L!==i.block.data.target,W=w&&k!==i.start||_&&E!==i.end;if(S.parentElement.hidden=!U,U){z||(S.checked=!W||F&&T);let J=F&&T?o("avant et après","before and after"):F?o("avant","before"):o("après","after");N(S.nextElementSibling,o("Garder ","Keep ")+h.originalName+" "+J)}let V=U&&S.checked;return A&&(A.parentElement.hidden=V||!W),L===null?null:Ea(a,i.index,k,E,L,{link:!!A?.checked,keep:V})}}}function Ha(e,t){let{week:n,day:i,row:a,dayNames:r,t:s,zone:o,preview:l,cancel:c,submit:d}=t,f=m("div","editing",e),g=m("fieldset",null,f),p=n[Fe[i]],x,h=c;if(a){g.setAttribute("aria-label",r[i]);let S=Fs(g,{...t,blocks:p},A);x=()=>({[Fe[i]]:S.read(_)}),h=S.back}else{N(m("legend",null,g),r[i]+" · "+s("Copier la journée","Copy day")),N(m("div","pending-action",g),s("Remplacer les jours sélectionnés","Replace the selected days"));let S=m("div","targets",g),z=Fe.map((C,u)=>u!==i&&gi(S,r[u]));x=()=>Object.fromEntries(Fe.filter((C,u)=>z[u]?.checked).map(C=>[C,p]))}let b=t.actions??g,y=m("div","validation",b);y.setAttribute("role","status");let w=m("div","edit-footer",b);Xe(w,"cancel",s("Annuler","Cancel"),h);let _=Xe(w,"save",s("Enregistrer","Save"),()=>{let S=A();!S||_.disabled||d(S,_,g,y)});function A(){try{let S=x();if(Object.entries(S).some(([k,E])=>!E||E.some(L=>!wt(L.data?.target)&&!n[k].includes(L)))){l(n),_.disabled=!0,N(y,a?S[Fe[i]]?s("Attribue un profil au créneau voisin avant de l’ajuster.","Assign a profile to the adjacent slot before adjusting it."):s("Choisis un profil ou une température fixe.","Choose a profile or a fixed temperature."):s("Attribue un profil à chaque créneau avant de copier la journée.","Assign a profile to each slot before copying the day."));return}let z={...n,...S},C=cn(o),u=k=>dt(k[Fe[C.day]]).find(E=>E.start<=C.time&&E.end>C.time).block,P=u(n),v=u(z),j=!!P!=!!v||P?.data?.target!==v?.data?.target;return N(y,j?s("Le créneau actif change. Le chauffage peut repasser en Auto.","The current slot changes. Heating may switch back to Auto."):""),l(z),_.disabled=!Object.keys(S).length||JSON.stringify(z)===JSON.stringify(n),z}catch{l(n),_.disabled=!0,N(y,s("Vérifie les horaires, les chevauchements et la température.","Check the times, overlapping slots and temperature."))}}return g.oninput=g.onchange=A,A(),f}function Ka(e,{data:t,attributes:n,reading:i,t:a,actions:r,cancel:s,submit:o}){let l=m("div","editing",e),c=m("fieldset","profile-editor",l);N(m("legend",null,c),a("Températures des profils","Profile temperatures")),N(m("span","caption",c),a("Pour tous les créneaux de cette pièce.","For every slot in this room."));let d=Object.entries(Je).map(([h,b])=>{let y=a(...b),w=m("div","profile-row",c);w.dataset.tone=h,w.append(K("mdi:"+fi[h])),N(m("strong",null,w),y);let _=Va(w,y,i(h),{min:10,max:25,step:.5,unit:"°C"},a,x,!0);return[h,_]}),f=m("div","validation",r??c);f.setAttribute("role","status");let g=m("div","edit-footer",r??c);Xe(g,"cancel",a("Annuler","Cancel"),s);let p=Xe(g,"save",a("Enregistrer","Save"),()=>{let h=x();p.disabled||o(h,p,c,f)});function x(){let h=d.map(([_,A])=>[_,A()]),b=JSON.stringify({...t,...Object.fromEntries(h)}),y=[...b].length,w=h.some(([,_])=>!Number.isFinite(_))?a("Saisis cinq températures de 10 à 25 °C par pas de 0,5 °C.","Enter five temperatures from 10 to 25 °C in 0.5 °C steps."):y>(n?.max??255)||y<(n?.min??0)?a("Vérifie la longueur autorisée par l’assistant Texte.","Check the text helper length limits."):"";return N(f,w),p.disabled=!!w||h.every(([_,A])=>t[_]===A),b}return c.oninput=c.onchange=x,x(),l}var gn=new WeakMap,Os=[["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"],["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]],Ua=e=>e/nt*100+"%",Ja=e=>{let t=e?.data?.target;return e?typeof t=="number"?"fixed":Object.hasOwn(Je,t)?t:"custom":"gap"},Ft=e=>!!e&&!["unknown","unavailable"].includes(e.state),Ga=e=>(e.locale?.language||e.language||"en").startsWith("fr")?0:1;function mn(e,t,n,i,a){let r=m("button","icon-button "+t,e);return r.append(K("mdi:"+n)),r.setAttribute("aria-label",i),r.title=i,r.onclick=a,r}function $s(e,t,n,i){let a=e.host,r=t.entity,s=Ga(i),o=(ee,ae)=>s?ae:ee,l=Os[s],c=i.config?.time_zone,d=i.config?.unit_system?.temperature||"°C",f=Ne(i,2).format,g=ee=>f(ee)+" "+d,p,x,h=ee=>Sa(x,t,ee),b=ee=>{if(!ee)return o("Hors plage","Outside schedule");let ae=ee.data?.target;if(typeof ae=="number")return g(ae);if(!Object.hasOwn(Je,ae))return String(ae??o("Actif","Active"));let ne=h(ae);return Je[ae][s]+(Number.isFinite(ne)?" · "+g(ne):"")},y,w,_,A,S,z,C,u,P,v,j,k=m("style");N(k,Ra);let E=m("ha-card","schedule");E.classList.toggle("modal",!!a.closeSchedule),e.replaceChildren(k,E);let L=m("div","header",E),F=K("mdi:calendar-clock");m("span","icon",L).append(F);let T=m("div","title",L),q=m("div","name",T),U=m("div","caption",T),W=m("div","setpoint",L),V=mn(L,"refresh","refresh",o("Actualiser","Refresh"),M);a.closeSchedule&&mn(L,"close","close",o("Fermer","Close"),a.closeSchedule);let J=a.closeSchedule?m("div","modal-body",E):E,de=m("div","summary",J),te=m("div","current",de),me=m("div","next",de),le=m("div","notice",J);le.setAttribute("role","status");let X=m("div","week",J),I=m("div","axis",X);for(let ee of[0,6,12,18,24])N(m("span",null,I),ee+" h");let D=Fe.map((ee,ae)=>{let ne=m("button","day",X);ne.setAttribute("aria-label",l[ae]),ne.onclick=()=>{_=ae,Se()},N(m("span","weekday",ne),l[ae].slice(0,3));let ge=m("span","track",ne);return{button:ne,track:ge}}),B=m("div","detail",J),Y=a.closeSchedule?m("fieldset","modal-actions",E):null;function ue(ee){y=ee,w=ee&&Fe.map(ae=>dt(ee.week[ae]))}function ce(ee){ee.forEach((ae,ne)=>{let{button:ge,track:re}=D[ne];ge.setAttribute("aria-pressed",String(ne===_)),ge.disabled=!!A,ge.toggleAttribute("data-today",ne===v.day),re.replaceChildren();for(let{start:he,end:fe,block:Oe}of ae){let He=m("span","segment",re);He.style.width=Ua(fe-he),He.dataset.tone=Ja(Oe),He.title=Te(he)+" – "+Te(fe)+" · "+b(Oe)}ne===v.day&&(m("span","marker",re).style.left=Ua(v.time))})}function _e(ee){let{active:ae,next:ne,day:ge,offset:re}=Ca(ee,v);if(te.replaceChildren(),me.replaceChildren(),N(m("span","caption",te),o("Prévu maintenant","Scheduled now")),N(m("strong",null,te),b(ae.block)),ne){let he=Te(ne.start),fe=re?(re===1?o("Demain","Tomorrow"):l[ge])+" · "+he:o("À ","At ")+he;N(m("span","caption",me),fe),N(m("strong",null,me),b(ne.block))}else N(m("span","caption",me),o("Prochain changement","Next change")),N(m("strong",null,me),o("Aucun","None"))}function G(){return y?.source&&un(i,r)&&!a.preview&&!a.editMode}function ye(ee){Y?.childElementCount&&(Y.replaceChildren(),J.scrollTop=0),B.replaceChildren();let ae=m("div","bar",B);if(N(m("strong",null,ae),l[_]),G()){let ne=m("div","day-tools",ae);if(t.profiles_entity&&d==="°C"){let ge=o("Profils","Profiles"),re=mn(ne,"profiles","tune-variant",ge,()=>se());N(m("span",null,re),ge),re.disabled=!x}ee.some(ge=>ge.block)&&mn(ne,"copy","content-copy",o("Copier la journée","Copy day"),()=>Q())}else N(m("span","caption",ae),o("Lecture seule","Read only"));for(let ne of ee){let{start:ge,end:re,block:he}=ne,fe=m(G()?"button":"div","slot",B);fe.dataset.tone=Ja(he),v.day===_&&ge<=v.time&&re>v.time&&fe.setAttribute("aria-current","time"),m("span","dot",fe),N(m("span","hours",fe),Te(ge)+" – "+Te(re)),N(m("span","profile",fe),b(he)),G()&&(fe.append(K(he?"mdi:pencil-outline":"mdi:plus")),fe.onclick=()=>Q(ne))}}function Se(){let ee=!A&&_===v?.day;v=cn(c);let ae=i.states?.[r],ne=i.states?.[t.climate_entity];if(F.icon=t.icon||"mdi:calendar-clock",typeof i.themes?.darkMode=="boolean"&&(E.style.colorScheme=i.themes.darkMode?"dark":"light"),N(q,t.name||ae?.attributes?.friendly_name||r||o("Planning","Schedule")),N(U,o("Planning hebdomadaire","Weekly schedule")),W.hidden=!t.climate_entity,!W.hidden){let fe=ne?.attributes?.temperature,Oe=Ft(ne)?ne.state==="off"?o("Arrêt","Off"):Number.isFinite(fe)?g(fe):"—":"—";W.replaceChildren(),N(m("span","caption",W),o("Consigne","Setpoint")),N(m("strong",null,W),Oe)}let ge=i.states?.[t.profiles_entity];p!==ge&&(p=ge,x=d==="°C"?Aa(ge?.state):null,A==="slot"&&hi(B,h,g));let re=Ft(ae)&&!!y;if(X.toggleAttribute("data-editing",A==="slot"),X.hidden=!re||A==="profiles",B.hidden=de.hidden=!re,Y&&(Y.hidden=!re),V.disabled=C||!!A,N(le,r?Ft(ae)?P?o("Lecture impossible. Réessaie avec Actualiser.","Cannot read the schedule. Try refreshing."):y?t.profiles_entity&&!x?o("Profils indisponibles. Valeurs de secours affichées.","Profiles unavailable. Showing fallback values."):"":o("Chargement…","Loading…"):o("Planning indisponible","Schedule unavailable"):o("Choisis une entité de planning.","Select a schedule entity.")),!re)return;(_==null||ee)&&(_=v.day);let he=[y,t,_,v.day,Math.floor(v.time/60),!!G(),ae,ge];j&&he.every((fe,Oe)=>fe===j[Oe])||(j=he,_e(w),!A&&(ce(w),ye(w[_])))}async function M(){if(!(z||A||C||!Ft(i.states?.[r]))){C=!0,P=!1,Se();try{ue(await La(i,r))}catch{ue(void 0),P=!0}finally{C=!1,z||Se()}}}function O(){A=!1,j=void 0,Se()}function se(){if(!G()||S||C||!x)return;let ee=t.profiles_entity,{state:ae,attributes:ne}=p;A="profiles",B.replaceChildren(),Se();let ge=Ka(B,{data:x,attributes:ne,reading:h,t:o,actions:Y,cancel:O,submit:(re,he,fe,Oe)=>ui(a,he,async()=>{if(!(S||z||!G()||!he.isConnected)){if(t.profiles_entity!==ee||i.states?.[ee]?.state!==ae){N(Oe,o("Profils modifiés ailleurs. Annule puis rouvre les profils.","Profiles changed elsewhere. Cancel and reopen profiles."));return}S=fe.disabled=!0,Y&&(Y.disabled=!0);try{await i.callService("input_text","set_value",{entity_id:ee,value:re}),z||O()}catch{z||N(Oe,o("Enregistrement impossible. Vérifie l’assistant Texte et tes droits.","Cannot save. Check the text helper and permissions."))}finally{S=fe.disabled=!1,Y&&(Y.disabled=!1)}}})});Y?J.scrollTop=0:ge.scrollIntoView({block:"nearest"})}function Q(ee){if(!G()||S||C)return;A=ee?"slot":"copy",j=void 0,X.toggleAttribute("data-editing",!!ee),V.disabled=!0,B.replaceChildren();let ae=i.states?.[t.climate_entity]?.attributes,ne={unit:d,min:ae?.min_temp??(d==="°F"?45:10),max:ae?.max_temp??(d==="°F"?95:35),step:ae?.target_temp_step>0?Number(ae.target_temp_step):d==="°F"?1:.5,current:ae?.temperature},ge=Ha(B,{week:y.week,day:_,row:ee,dayNames:l,t:o,reading:h,temp:g,bounds:ne,zone:c,actions:Y,preview:re=>ce(Fe.map(he=>dt(re[he]))),cancel:O,submit:(re,he,fe,Oe)=>ui(a,he,async()=>{if(S||z||!G()||!he.isConnected)return;let He=Ze=>{S=fe.disabled=Ze,Y&&(Y.disabled=Ze)};He(!0);let Pt=()=>!z&&G()&&Ft(i.states?.[r])&&he.isConnected;try{let Ze=await Na(i,r,y.source,re,Pt);if(!Pt())return;if(Ze.conflict){N(Oe,o("Planning modifié ailleurs. Annule puis actualise avant de réessayer.","Schedule changed elsewhere. Cancel and refresh before retrying."));return}ue(Ze),A=!1,Se()}catch{z||N(Oe,o("Enregistrement impossible. Vérifie le planning et tes droits.","Could not save. Check the schedule and your permissions."))}finally{He(!1)}})});Y?J.scrollTop=Math.max(0,J.scrollHeight-Math.max(J.clientHeight,B.offsetHeight)):ge.scrollIntoView({block:"nearest"})}function be(){z||(document.hidden||Se(),u=setTimeout(be,6e4-Date.now()%6e4+25))}function Ce(){document.hidden||(Se(),M())}return document.addEventListener("visibilitychange",Ce),be(),M(),{rawConfig:n,lang:s,zone:c,unit:d,user:i.user,update(ee,ae){let ne=i.states?.[r];i=ee,t=ae,A&&!G()&&(A=!1,j=void 0),Se(),ne!==i.states?.[r]&&M()},dispose(){z=!0,clearTimeout(u),document.removeEventListener("visibilitychange",Ce)}}}function Xa(e,t,n,i=t){let a=gn.get(e),r=Ga(n);!a||a.rawConfig!==i||a.lang!==r||a.zone!==n.config?.time_zone||a.unit!==(n.config?.unit_system?.temperature||"°C")||a.user?.id!==n.user?.id||a.user?.is_admin!==n.user?.is_admin?(a?.dispose(),gn.set(e,$s(e,t,i,n))):a.update(n,t)}function Ya(e){gn.get(e)?.dispose(),gn.delete(e)}var Za=xt+`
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
`;var fn=new WeakMap,Ws=1,Bs=2,Ds=4,Rs=8,Vs=new Set(["unavailable","unknown"]),bi={open_cover:{direction:"opening",state:"open",end:100,feature:Ws},close_cover:{direction:"closing",state:"closed",end:0,feature:Bs}};function Hs(e){let t=e?.state??"unavailable",n=!!e&&!Vs.has(t),i=e?.attributes,a=H(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,s=n?i?.supported_features??0:0;return{state:t,available:n,position:r,features:s,assumed:i?.assumed_state===!0,moving:t==="opening"||t==="closing",positionControl:r!=null&&!!(s&Ds)}}function xi(e,t){return!(e.features&t.feature)&&!e.positionControl?!1:e.assumed?!0:e.moving?e.state!==t.direction:e.position==null?e.state!==t.state:e.position!==t.end}var Ks={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function Us(e){let t=m("div","illustrated-cover",e),n=m("div","window-frame",t),i=m("div","window-glass",n);i.setAttribute("aria-hidden","true"),m("span","window-bar",i),m("span","window-slats",i);let a=m("div","scale window-scale",n),r=m("input","window-ruler",a);return r.type="range",{frame:n,scale:a,input:r,setBounds(s,o,l){r.min=String(s),r.max=String(o),r.step=String(l)},paint(s,o,l){l||(r.value=String(s)),r.setAttribute("aria-valuetext",o)}}}function Js(e,t,n){let i=e.host,a=t.entity,r=ve(n),s=m("style");s.textContent=Za;let o=m("ha-card","cover");e.replaceChildren(s,o);let l=m("div","heading-row",o),c=m("button","heading",l),d=m("span","icon-box",c),f=K("mdi:window-shutter");m("span","icon",d).append(f);let g=on(l,d,i,t.mode_badge?.tap_action),p=m("span","words",c),x=m("span","name",p),h=m("span","subtitle",p),b=t.variant==="illustrated"?Us(o):null;o.toggleAttribute("data-illustrated",!!b);let y=m("div","controls",o),w=m("button","step",y);w.append(K("mdi:chevron-down"));let _=m("button","position",y),A=m("span","setpoint",_),S=m("span","reading",A),z=m("span","unit",A),C=K("mdi:stop");C.classList.add("stop"),_.append(C);let u=m("button","step",y);u.append(K("mdi:chevron-up"));let P=b??De(o),{scale:v,input:j}=P;P.setBounds(0,100,1);let k,E,L,F,T,q,U;function W(){let le=U??T?.position??E.position,X=le!=null?`${le} %`:Ks[E.state]?.[L?0:1]??"—";if(N(S,le??X),N(z,le==null?"":"%"),A.toggleAttribute("data-text",le==null),o.toggleAttribute("data-open",le>0||E.moving||E.state==="open"),o.toggleAttribute("data-moving",E.moving),o.toggleAttribute("data-ruler",E.positionControl),b){let D=le??(E.state==="open"?100:E.state==="closed"?0:null);b.frame.toggleAttribute("data-position-known",D!=null),b.frame.style.setProperty("--opening",`${D??100}%`)}u.disabled=!!T||!xi(E,bi.open_cover),w.disabled=!!T||!xi(E,bi.close_cover);let I=E.moving&&!!(E.features&Rs);C.hidden=!I,_.disabled=!I||T?.service==="stop_cover",_.setAttribute("aria-label",I?`${L?"Arrêter":"Stop"} · ${X}`:X),v.hidden=!E.positionControl,j.disabled=v.hidden||!!T,v.hidden||P.paint(le,X,U!=null)}function V(){clearTimeout(q),T=void 0}function J(le,X,I){U=void 0,ke(k,i,a,{action:"perform-action",perform_action:`cover.${le}`,target:{entity_id:a},...I==null?{}:{data:{position:I}}},X)!==!1&&(V(),T={service:le,position:I,before:E},q=setTimeout(()=>{V(),W()},5e3)),W()}function de(le,X){let I=bi[le];T||!xi(E,I)||(E.features&I.feature?J(le,X):J("set_cover_position",X,I.end))}w.addEventListener("click",()=>de("close_cover",w)),u.addEventListener("click",()=>de("open_cover",u)),_.addEventListener("click",()=>{_.disabled||J("stop_cover",_)}),j.addEventListener("input",()=>{j.disabled||!Number.isInteger(j.valueAsNumber)||(U=j.valueAsNumber,W())}),j.addEventListener("change",()=>{let le=j.valueAsNumber;!j.disabled&&Number.isInteger(le)&&le>=0&&le<=100&&(le!==E.position||E.moving)?J("set_cover_position",j,le):te()});function te(){U=void 0,W()}j.addEventListener("blur",te),j.addEventListener("pointercancel",te);function me(le,X){k=le;let I=k.states?.[a];if(E=Hs(I),E.positionControl||(U=void 0),T){let{service:B,before:Y}=T;(!E.available||E.features!==Y.features||E.state!==Y.state||B!=="stop_cover"&&E.position!==Y.position)&&V()}L=(k.locale?.language||k.language||"").startsWith("fr");let D=String(X.name||I?.attributes?.friendly_name||a||(L?"Volet":"Cover"));N(x,D),N(h,X.subtitle),h.hidden=!X.subtitle,c.disabled=!a,c.setAttribute("aria-label",[D,X.subtitle].filter(Boolean).join(" · ")),oe(c,k,i,a,{...X,tap_action:X.tap_action??{action:"more-info"}}),j.setAttribute("aria-label",`Position · ${D}`),w.setAttribute("aria-label",L?"Fermer":"Close"),u.setAttribute("aria-label",L?"Ouvrir":"Open"),typeof k.themes?.darkMode=="boolean"&&(o.style.colorScheme=k.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",ie(X.color,"")),f.style.color=ie(X.icon_color,""),f.icon=X.icon||I?.attributes?.icon||(E.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),g(k,X,L),F?.remove(),F=we(k,X,r),F&&d.append(F),Me(o,k,X,r),W()}return{rawConfig:n,variant:t.variant,card:o,update:me,dispose:V}}function Qa(e,t,n,i=t){let a=fn.get(e);(!a||a.rawConfig!==i||a.variant!==t.variant||a.card.parentNode!==e)&&(a?.dispose(),a=Js(e,t,i),fn.set(e,a)),a.update(n,t)}function er(e){fn.get(e)?.dispose(),fn.delete(e)}var tr=xt+`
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
`;var bn=new WeakMap,vi={action:"more-info"},Gs={tap_action:{action:"toggle"},hold_action:vi},nr=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],hn=e=>!!e&&!["unknown","unavailable"].includes(e.state),yi=e=>"#"+e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("");function ir(e){let t=m("button","switch",e);return t.setAttribute("role","switch"),(n,i,a,r,s)=>{t.disabled=!hn(r),t.setAttribute("aria-label",s),t.setAttribute("aria-checked",String(r?.state==="on")),oe(t,n,i,a,Gs)}}function Xs(e,t,n){let i=m("section","light",e),a=m("div","device-row",i),r=m("button","heading",a),s=K("mdi:lightbulb-outline");m("span","icon",r).append(s);let o=m("span","name",r),l=m("div","palette",a),c=ir(a);l.setAttribute("role","group");let d,f,g=yi(nr[2][2]);function p(b,y){!hn(f)||!ut(f)||ke(d,t,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:b}},y)}let x=nr.map(([b,y,w])=>{let _=m("button","swatch",l),A=yi(w);return _.style.setProperty("--swatch",A),_.addEventListener("click",()=>p(w,_)),{button:_,hex:A,fr:b,en:y}}),h=m("input","color-picker",m("label","swatch custom-color",l));return h.type="color",h.value=g,h.addEventListener("change",()=>{let b=h.value.slice(1).match(/../g).map(y=>Number.parseInt(y,16));p(b,h),h.value=g}),(b,y)=>{d=b;let w=f;f=d.states?.[n];let _=y?"Lumière":"Light",A=pt(f),S=A&&yi(A);f!==w&&S&&(g=S,h.value=S);let z=f?.state==="on";i.style.setProperty("--tone",z?S||"var(--yellow-color,#d89a43)":"var(--quiet)"),s.icon=z?"mdi:lightbulb-on":"mdi:lightbulb-outline",N(o,_),oe(r,d,t,n,{tap_action:vi}),c(d,t,n,f,_),l.hidden=!ut(f),l.setAttribute("aria-label",y?"Couleurs de la lumière":"Light colors");for(let{button:C,hex:u,fr:P,en:v}of x)C.disabled=!hn(f),C.setAttribute("aria-label",y?P:v),C.setAttribute("aria-pressed",String(S===u));h.disabled=!hn(f),h.setAttribute("aria-label",y?"Choisir une autre couleur":"Choose another color")}}function Ys(e,t){let n=e.host,i=t.entity,a=ve(t),r=m("style");r.textContent=tr;let s=m("ha-card","humidifier");e.replaceChildren(r,s);let o=m("div","device-row",s),l=m("button","heading",o),c=m("span","icon-box",l),d=K("mdi:air-humidifier");m("span","icon",c).append(d);let f=m("span","name",l),g=ir(o),p=m("output","setpoint",s),x=m("span","",p);N(m("span","unit",p),"%");let h=De(s),{scale:b,input:y}=h,w=m("div","bounds",s);w.setAttribute("aria-hidden","true");let _=m("span","",w),A=m("span","",w),S=t.light_entity&&Xs(s,n,t.light_entity),z,C,u,P,v,j,k,E=U=>`${j(U)} %`;function L(){let U=u??P??C?.value;p.hidden=U==null,U!=null&&N(x,j(U));let W=!!C&&C.min<C.max;b.hidden=w.hidden=!W,y.disabled=!W||P!=null,W&&(N(_,E(C.min)),N(A,E(C.max)),h.paint(U,E(U),u!=null))}function F(){clearTimeout(v),P=void 0}y.addEventListener("input",()=>{y.disabled||!Number.isFinite(y.valueAsNumber)||(u=y.valueAsNumber,L())}),y.addEventListener("change",()=>{let U=y.valueAsNumber;u=void 0,!y.disabled&&Number.isFinite(U)&&U!==C.value&&U>=C.min&&U<=C.max&&ke(z,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:U}},y)!==!1&&(P=U,v=setTimeout(()=>{F(),L()},5e3)),L()});let T=()=>{u=void 0,L()};y.addEventListener("blur",T),y.addEventListener("pointercancel",T);function q(U){z=U;let W=z.states?.[i],J=(z.locale?.language||z.language||"en").startsWith("fr");j=Ne(z,2).format;let de=t.name||W?.attributes?.friendly_name||i||(J?"Humidificateur":"Humidifier");N(f,de),l.disabled=!i,oe(l,z,n,i,{...t,tap_action:t.tap_action??vi}),g(z,n,i,W,de);let te=J?"Consigne d’humidité":"Target humidity";p.setAttribute("aria-label",te),y.setAttribute("aria-label",te),d.icon=t.icon||W?.attributes?.icon||(W?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),s.toggleAttribute("data-on",W?.state==="on"),typeof z.themes?.darkMode=="boolean"&&(s.style.colorScheme=z.themes.darkMode?"dark":"light"),s.style.setProperty("--accent-override",ie(t.color,"")),d.style.color=ie(t.icon_color,"");let me=C;C=ai(W),!C||me?.min!==C.min||me?.max!==C.max||me?.step!==C.step?(u=void 0,F(),C&&h.setBounds(C.min,C.max,C.step)):me.value!==C.value&&F(),S?.(z,J),k?.remove(),k=we(z,t,a),k&&c.append(k),Me(s,z,t,a),L()}return{config:t,card:s,update:q,dispose:F}}function ar(e,t,n){let i=bn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Ys(e,t),bn.set(e,i)),i.update(n)}function rr(e){bn.get(e)?.dispose(),bn.delete(e)}var kt=`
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
`;function zt(e,t,n){if(!t.length)return[];let i=m("div","reading-sections",e);return t.map(a=>{let r=m(a.collapsible?"details":"section","reading-section",i),s=a.layout==="tile"&&!a.collapsible&&!!a.name;r.classList.toggle("section-tile",s),r.classList.toggle("section-inline",a.layout==="inline");let o=m(a.collapsible?"summary":"h3","section-title",r),l=m("span","section-caption",o);if(a.icon){let g=m("span","section-icon",l);g.append(K(a.icon)),r.style.setProperty("--section-tone",ie(a.color,"var(--quiet)")),r.classList.add("with-icon"),s&&r.prepend(g)}let c=m("span",null,l);a.collapsible?(o.classList.add("section-summary"),o.append(K("mdi:chevron-right"))):o.hidden=!a.name;let d=m("div","section-items",r),f=a.items.map(g=>{let p=m(g.tap_action||g.entity&&n?"button":"div","section-reading",d),x=m("span","reading-dot",p);x.setAttribute("aria-hidden","true");let h=m("span","reading-name",p),b=m("span","reading-state",p);return g.tap_action&&!g.entity&&(p.classList.add("reading-action"),p.append(K("mdi:chevron-right"))),{row:p,dot:x,name:h,value:b}});return{title:c,rows:f,defaultAction:n,tile:s}})}function Zs(e,t){if(t.state!=null)return t.state;if(!t.entity)return"";let n=e.states[t.entity],i=t.attribute?n?.attributes[t.attribute]:n?.state;if(i==null||["unknown","unavailable"].includes(i))return"—";let a=Ae(e,t.entity,t.attribute);return!a.numeric||t.unit==null?a.text:[a.value,t.unit].filter(Boolean).join(" ")}function At(e,t,n,i){e.forEach(({title:a,rows:r,defaultAction:s,tile:o},l)=>{let c=t.sections[l];N(a,c.name),r.forEach(({row:d,dot:f,name:g,value:p},x)=>{let h=c.items[x],b=n.states[h.entity],y=h.name??(h.state==null?b?.attributes.friendly_name??h.entity:""),w=Zs(n,h);N(g,y),g.hidden=o||!y,N(p,w),p.hidden=w==null||w==="",o&&d.localName==="button"&&d.setAttribute("aria-label",[y||c.name,w].filter(Boolean).join(" · ")),f.hidden=!h.color,h.color&&d.style.setProperty("--reading-tone",ie(h.color,"var(--quiet)")),h.tap_action?oe(d,n,i,h.entity,h):h.entity&&s&&oe(d,n,i,h.entity,{...h,tap_action:s})})})}var or=kt+`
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
`;function Re(e,t,n){let i=document.createElementNS("http://www.w3.org/2000/svg",t);for(let[a,r]of Object.entries(n))i.setAttribute(a,r);return e.append(i),i}function sr(e,t){let n=Re(e,"svg",{class:"reel",viewBox:"0 0 100 100","aria-hidden":!0,focusable:!1}),i=Re(n,"defs",{});function a(w,_,A=!1){let S="ams-"+t+"-"+w,z=Re(i,"linearGradient",{id:S,x2:A?0:1,y2:A?1:0});for(let[C,u,P=1]of _)Re(z,"stop",{offset:C,"stop-color":u,"stop-opacity":P});return"url(#"+S+")"}let r=a("rim",[[0,"#9398a3"],[.22,"#f8f9fc"],[.6,"#e1e3e9"],[1,"#a5a9b5"]]),s=a("face",[[0,"#fafbff"],[.48,"#d7dae3"],[1,"#b8bdca"]],!0),o=a("shade",[[0,"#0a0c1a",.35],[.13,"white",.08],[.26,"white",.38],[.41,"white",0],[.74,"#121426",.1],[1,"#111324",.48]],!0),l=Re(i,"pattern",{id:"ams-turns-"+t,width:2.7,height:100,patternUnits:"userSpaceOnUse"});Re(l,"path",{d:"M1 0V100",stroke:"white","stroke-opacity":.32,"stroke-width":.7}),Re(l,"path",{d:"M2 0V100",stroke:"black","stroke-opacity":.12,"stroke-width":.6});let c=Re(n,"g",{transform:"rotate(6 50 50)"}),d=(w,_,A,S)=>Re(c,"ellipse",{cx:w,cy:49,rx:_,ry:A,fill:S});d(25,17,42,r),d(28,16,41,s);let f=14,g=38,p=w=>`M29 ${49-w}H72V${49+w}H29A${w*.38} ${w} 0 0 1 29 ${49-w}Z`;Re(c,"path",{d:p(f),fill:r});let x=Re(c,"g",{class:"winding"}),h=["currentColor","url(#ams-turns-"+t+")",o].map(w=>Re(x,"path",{fill:w}));Re(c,"path",{class:"unknown-winding",d:"M36 35V63H53V35Z",fill:"currentColor"}),d(71,18,42,r),d(75,17,41,s);for(let w of[29,33,37]){let _=d(75,w*.395,w,"none");_.setAttribute("stroke","#9096a8"),_.setAttribute("stroke-width","1.2"),_.setAttribute("stroke-dasharray","1.3 2.8"),_.setAttribute("opacity",".55")}d(75,8.5,20,r),d(75.5,7.2,17.5,"#737986"),d(77,5.7,16,o);let b,y;return({percent:w,color:_})=>{if(_!==y&&(n.style.color=_||"var(--quiet)",y=_),w!==b&&(b=w,x.setAttribute("visibility",w>0?"visible":"hidden"),w>0)){let A=Math.sqrt(f**2+(g**2-f**2)*w/100),S=p(A);for(let z of h)z.setAttribute("d",S)}}}var wi=new WeakMap,lr=new WeakMap,Qs=new Set(["pause","resume","stop"]),dr=Object.freeze({}),gr=new Set(["unknown","unavailable","offline"]),cr={running:["Impression","Printing"],pause:["En pause","Paused"],prepare:["Préparation","Preparing"],slicing:["Tranchage","Slicing"],init:["Initialisation","Starting"],idle:["Au repos","Idle"],finish:["Terminée","Complete"],failed:["Échec","Failed"],canceled:["Arrêtée","Stopped"],offline:["Hors ligne","Offline"],unavailable:["Indisponible","Unavailable"],unknown:["Inconnu","Unknown"]},_i={printing:"running",paused:"pause",preparing:"prepare",completed:"finish",finished:"finish",cancelled:"canceled",stopped:"canceled",error:"failed"},el=[["nozzle_entity","Buse","Nozzle","nozzle_target_entity","mdi:printer-3d-nozzle-outline"],["bed_entity","Plateau","Bed","bed_target_entity","mdi:radiator"],["chamber_entity","Enceinte","Chamber","chamber_target_entity","mdi:cube-outline"]],tl=[["finish","Fin","Finished"],["duration","Durée","Duration"],["weight","Filament prévu","Planned filament"]],ki=new Set(["running","prepare","slicing","init","pause"]),ur=/^(?:unknown|unavailable|empty|none|\?)$/i,nl={s:1/60,min:1,h:60,d:1440},xn={action:"more-info"},il={tap_action:xn},al={action:"toggle"},St=e=>!!e&&!gr.has(e.state),Ot=e=>!!e&&e!=="none"&&e.action!=="none";function $e(e,t=""){return m("button",("entity-info "+t).trim(),e)}function $t(e,t){let n=e?.[t];if(n?.platform!=="bambu_lab"||!n.device_id)return dr;let i=lr.get(e);if(!i){i=new Map;for(let[a,r]of Object.entries(e)){let{device_id:s,platform:o,translation_key:l}=r;if(!s||o!=="bambu_lab")continue;let c=a.startsWith("button.")&&Qs.has(l),d=a.startsWith("image.")&&l==="cover_image";!c&&!d||(i.has(s)||i.set(s,{}),i.get(s)[l]??=a)}lr.set(e,i)}return i.get(n.device_id)??dr}function zi(e,t){let n=H(e?.state),i=nl[e?.attributes?.unit_of_measurement??"min"];return n===null||n<0||!Number.isFinite(i)?null:fr(Math.round(n*i),t)}function fr(e,t){let n=Math.floor(e/60),i=new Intl.NumberFormat(t),a=e%60;return[n&&i.format(n)+" h",(a||!n)&&i.format(a)+" min"].filter(Boolean).join(" ")}function hr(e,t,n){let i=e?.state;if(/^(?:[01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(i))return i;let a=Date.parse(i);if(!Number.isFinite(a))return null;let r=t.locale?.time_zone==="local"?void 0:t.config?.time_zone,s=t.locale?.time_format,o=s==="12"?!0:s==="24"?!1:void 0;return new Intl.DateTimeFormat(n,{hour:o===!1?"2-digit":"numeric",minute:"2-digit",timeZone:r,hour12:o}).format(a)}function pr(e){let t=e?.state;return/^\d{4}-\d{2}-\d{2}[T ]/.test(t)?Date.parse(t):NaN}function rl(e){let t=String(e??"").trim(),n=t.split(/_\d+(?:[.,]\d+)?-\d+(?:[.,]\d+)?mm_/i);if(n.length!==2)return t;let[i,a]=n.map(s=>s.replaceAll("_"," ").trim()),r=a.split(" ")[0];return r&&i.toLowerCase().startsWith(r.toLowerCase()+" ")?a.replace(" - "," · "):t}function ol(e){let t=e?.attributes;if(!St(e))return{kind:"unavailable"};if(t?.empty===!0||e.state.toLowerCase()==="empty")return{kind:"empty"};let n=t?.color,i=/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(n)&&!(n.length===9&&n.endsWith("00"))?n.slice(0,7):null,a=[t?.name,e.state,t?.type].find(g=>typeof g=="string"&&g.trim()&&!ur.test(g.trim()))?.trim()??"?",r=typeof t?.color_name=="string"?t.color_name.trim():"",s=t?.unknown===!0?"?":r&&!ur.test(r)&&!a.toLowerCase().includes(r.toLowerCase())?a+" · "+r:a,o=H(t?.remain),l=t?.remain_enabled!==!1&&o!==null&&o>=0&&o<=100?o:null,c=H(t?.remaining_weight_g),d=H(t?.tray_weight),f=c!==null&&c>=0?c:l!==null&&d>0?d*(l/100):null;return{kind:"spool",material:s,color:i,active:t?.active===!0,percent:l,weight:f}}function sl(e){let t=m("span","device-icon",e),n=K("mdi:printer-3d");t.append(n);let i=$e(t,"model-preview"),a=m("img","",i);a.alt="",a.decoding="async",a.referrerPolicy="no-referrer";let r;function s(o){i.hidden=!o,n.hidden=o}return s(!1),a.addEventListener("load",()=>s(!!r)),a.addEventListener("error",()=>s(!1)),{icon:n,update(o,l,c,d){let f=St(o)?rt(o.attributes?.entity_picture):null,g=f?new URL(f):null;g?.origin===location.origin&&g.pathname.startsWith("/api/image_proxy/")&&g.searchParams.set("state",o.state);let p=g?.href;r!==p&&(r=p,s(!1),r?a.src=r:a.removeAttribute("src"));let x=c?"Agrandir l’image du modèle":"Enlarge model image";i.title!==x&&(i.title=x,i.setAttribute("aria-label",x)),d(i,l)}}}function ll(e,t,n){let i=m("div","camera-frame",t),a=m("button","camera",i),r=m("img","",a);r.alt="",r.decoding="async",r.referrerPolicy="no-referrer";let s=m("span","camera-empty",a);s.append(K("mdi:video-off-outline"));let o=m("span","",s),l=m("div","camera-tools",i),c=m("span","camera-zoom",l);c.setAttribute("aria-hidden","true"),c.append(K("mdi:arrow-expand"));let d=m("span","",c),f,g,p,x,h=!1,b=!1;function y(){N(o,!f||h?x?"Caméra indisponible":"Camera unavailable":x?"Chargement de la caméra…":"Loading camera…")}function w(){if(!f||!b||document.visibilityState==="hidden")return;let S=new URL(f);S.pathname.startsWith("/api/camera_proxy/")&&S.origin===location.origin&&S.searchParams.set("_",Date.now()),r.src=S.href}function _(){clearInterval(g),g=void 0}function A(){_(),w(),b&&f&&n.startsWith("camera.")&&(g=setInterval(w,1e4))}return r.addEventListener("load",()=>{r.hidden=!1,s.hidden=!0}),r.addEventListener("error",()=>{h=!0,r.hidden=!0,s.hidden=!1,y()}),r.hidden=!0,{tools:l,connect(){p||b||(globalThis.IntersectionObserver?(p=new IntersectionObserver(([S])=>{!p||b===S.isIntersecting||(b=S.isIntersecting,A())}),p.observe(a)):(b=!0,A()))},disconnect(){p?.disconnect(),p=void 0,b=!1,_()},update(S,z){x=z;let C=S.states?.[n],u=St(C)?rt(C.attributes?.entity_picture):null;f!==u&&(f=u,h=!1,f||(r.removeAttribute("src"),r.hidden=!0,s.hidden=!1),A()),a.disabled=!C;let P=x?"Agrandir la caméra":"Enlarge camera";a.setAttribute("aria-label",P),N(d,x?"Agrandir":"Enlarge"),y(),oe(a,S,e,n,{tap_action:xn})}}}function dl(e,t,n){let i=m(n?"ha-card":"section","ams",e),a=m("header","ams-header",i);m("h3","",a).append(K(n?"mdi:record-circle-outline":"mdi:printer-3d-nozzle-outline"),"AMS");let s=$e(a,"humidity");n&&s.append(K("mdi:water-outline"));let o=m("span","",s),l=m("ul","spools",i);n&&l.style.setProperty("--trays",Math.min(4,t.length));let c=t.map((d,f)=>{let g=m("li","spool",l),p=$e(g,"spool-info"),x=m("span","spool-heading",p),h=n?null:m("span","swatch",x);h?.setAttribute("aria-hidden","true"),N(m("span","slot",x),`A${f+1}`);let b=n?sr(x,f):null,y=m("strong","material",x),w=n?m("span","color-name",x):null,_=m("span","spool-amounts",p),A=m("strong","spool-percent",_),S=m("span","spool-weight",_);return{id:d,row:g,button:p,swatch:h,paintSpool:b,material:y,colorName:w,amounts:_,percent:A,weight:S}});return{humidity:s,humidityText:o,rows:c}}function mr(e,t,n,i,a,r=!1){let s=m("div",r?"layer":"temperature",e),o=$e(s,"label");o.tabIndex=-1;let l=m("div","measure-value",s),c=t?$e(l,"measured"):m("span","measured",l),d=m("span","",c),f=m("small","",c),g=n?$e(l,r?"total":"target"):null,p=g?m("small","",g):null;return{group:s,id:t,targetId:n,fr:i,en:a,layer:r,label:o,measured:c,main:d,unit:f,target:g,targetValue:p}}function cl(e,t){let n=t.variant==="combined",i=m("style");i.textContent=or;let a=m("div",n?"printer combined":"printer");e.replaceChildren(i,a);let r=m("ha-card","printer-header",a),s=m("header","device",r),o=m("h2","",s),l=m("span","",o),c=n?m("span","print-badge",o):null,d=$e(c??o,"status");d.setAttribute("aria-live","polite");let f=$e(s,"job"),g=sl(r),p=n?m("progress","progress",r):null;p&&(p.max=100);let x=m("div","summary-values",r),h=$e(c??x,"completion"),b=m("span","label",h),y=m("strong","",h),w=m("span","",y);N(m("small","",y)," %");let _=m("div","schedule",x),A=$e(_,"remaining"),S=m("span","label",A),z=m("strong","",A),C=$e(_,"eta"),u=n?m("span","label",C):null,P=n?m("strong","",C):C,v=t.layer_entity||t.total_layers_entity?mr(x,t.layer_entity,t.total_layers_entity,"Couche","Layer",!0):null,j=m("div","timings",r),k=$e(j,"stage"),E=$e(j,"elapsed"),L=m("div","print-result",n?x:r),F=tl.map(([X,I,D])=>{let B=$e(L);return{key:X,fr:I,en:D,row:B,label:m("span","label",B),value:m("strong","result-value",B)}}),T=n?m("ha-card","camera-panel",a):a,q=t.camera_entity?ll(e.host,T,t.camera_entity):null,U=m(n?"div":"ha-card","temperatures",T),W=n?null:m("h3","",U),V=m("div","measures",U),J=el.filter(([X])=>t[X]).map(([X,I,D,B,Y])=>{let ue=mr(V,t[X],t[B],I,D);if(n){let ce=m("span","temperature-heading");ce.append(K(Y),ue.label),ue.group.prepend(ce)}return ue});U.hidden=!J.length,n&&(T.hidden=!q&&U.hidden),v&&J.push(v);let de=t.ams_humidity_entity||t.ams_tray_entities?.length?dl(a,t.ams_tray_entities??[],n):null,te=m("footer","controls",a),me=[["pause","mdi:pause","Pause","Pause"],["stop","mdi:stop","Arrêter","Stop"],["light","mdi:lightbulb-outline","Lumière","Light"]].map(([X,I,D,B])=>{let Y=X==="light"&&q,ue=m("button",`command ${X}`,Y?q.tools:te),ce=K(I);return ue.append(ce),{key:X,button:ue,icon:ce,label:m("span","",ue),fr:D,en:B}}),le=t.sections?.length?zt(m("ha-card","",a),t.sections,xn):[];return{config:t,card:a,modelPreview:g,name:l,job:f,status:d,camera:q,sections:le,values:x,completion:h,progressLabel:b,percentage:w,remaining:A,combined:n,bar:p,etaLabel:u,etaValue:P,remainingLabel:S,time:z,schedule:_,timings:j,eta:C,elapsed:E,stage:k,result:L,resultRows:F,readingsTitle:W,layer:v,rows:J,ams:de,controls:te,actions:me}}function ul(e,t,n){let i=t.states?.[e.end_time_entity],a=pr(i),r=pr(t.states?.[e.start_time_entity]),s=a<=Date.now(),o=Number.isFinite(a)&&!s?null:hr(i,t,n),l=s&&a>=r?Math.round((a-r)/6e4):null,c=zi(t.states?.[e.elapsed_time_entity],n);return{finish:[o,e.end_time_entity],duration:[c??(l===null?null:fr(l,n)),c===null?e.start_time_entity:e.elapsed_time_entity]}}function pl(e,t,n,i,a,r,s,o){if(r!=="finish"&&!(e.combined&&s)){e.result.hidden=!0;return}let l=Ae(n,t.filament_weight_entity),c=r==="finish"?ul(t,n,i):{};c.weight=[l.numeric?l.text:null,t.filament_weight_entity];for(let{key:d,fr:f,en:g,row:p,label:x,value:h}of e.resultRows){let[b,y]=c[d]??[null];p.hidden=b===null,N(x,a?f:g),N(h,b),o(p,y)}e.result.hidden=e.resultRows.every(({row:d})=>d.hidden)}function ml(e,t,n,i,a,r,s){let o=!t.entity||r!=="idle"&&!gr.has(r),l=S=>n.states?.[t[S]],c=H(l("progress_entity")?.state),d=c===null?null:Math.max(0,Math.min(100,c)),f=zi(l("remaining_time_entity"),i),g=hr(l("end_time_entity"),n,i),p=zi(l("elapsed_time_entity"),i),x=!t.entity||ki.has(r),h=l("stage_entity");pl(e,t,n,i,a,r,x,s);let b=e.combined?x:o&&e.result.hidden;e.completion.hidden=!b||d===null,e.bar&&(e.bar.hidden=e.completion.hidden,e.bar.setAttribute("aria-label",a?"Progression":"Progress"),!e.bar.hidden&&e.bar.getAttribute("value")!==String(d)&&(e.bar.value=d)),e.remaining.hidden=!b||f===null||!x,e.eta.hidden=!b||!g||!x||r==="pause",e.schedule.hidden=e.remaining.hidden&&e.eta.hidden,e.layer&&(e.layer.group.hidden=!o),e.values.hidden=(e.combined?e.result.hidden:e.completion.hidden)&&e.schedule.hidden&&(!e.layer||e.layer.group.hidden),e.elapsed.hidden=!b||p===null;let y=St(h)?Le(n,t.stage_entity):"",w=h?.state?.toLowerCase(),_=y===e.status.textContent||(_i[w]??w)===r;e.stage.hidden=!b||!x||!y||_,e.timings.hidden=e.elapsed.hidden&&e.stage.hidden,N(e.progressLabel,a?"Progression":"Progress"),N(e.remainingLabel,a?e.combined?"Temps restant":"Restant":"Remaining");let A="";d!==null&&(A=d===c?Ae(n,t.progress_entity).value:je(n,d,t.progress_entity)),N(e.percentage,A),N(e.time,f),e.etaLabel&&N(e.etaLabel,a?"Fin prévue":"ETA"),N(e.etaValue,e.combined?g:(a?"Fin à ":"Ends at ")+(g??"")),N(e.elapsed,(a?"Écoulé ":"Elapsed ")+(p??"")),N(e.stage,y),s(e.completion,t.progress_entity),s(e.remaining,t.remaining_time_entity),s(e.eta,t.end_time_entity),s(e.elapsed,t.elapsed_time_entity),s(e.stage,t.stage_entity)}function gl(e,t,n,i,a,r){let s=n.states?.[t.light_entity],o=r==="pause",l=$t(n.entities,t.entity),c=p=>t[`${p}_action`]??(l[p]?{action:"perform-action",perform_action:"button.press",target:{entity_id:l[p]}}:void 0),d=c("pause"),f=c("resume"),g=c("stop");typeof g=="string"&&(g={action:g}),Ot(g)&&g.confirmation==null&&(g={...g,confirmation:{text:a?"Arrêter cette impression ?":"Stop this print?"}});for(let{key:p,button:x,icon:h,label:b,fr:y,en:w}of e.actions){let _=p==="pause",A=p==="light",S=_&&o?"resume":p,z=_?o?f:d:A?al:g;x.hidden=_?!Ot(d)&&!Ot(f):A?!t.light_entity:!Ot(g);let C=r==="running"||o||!_&&r==="prepare";e.combined&&!A&&!C&&(x.hidden=!0);let u=t[`${S}_action`]==null&&l[S],P=u?n.states?.[u]?.state:void 0;if(x.disabled=A?!St(s):!Ot(z)||!C||!!u&&(!P||P==="unavailable"),A){let v=s?.state==="on";x.setAttribute("aria-pressed",String(v)),x.setAttribute("aria-label",a?y:w),x.title=a?y:w,h.icon=v?"mdi:lightbulb-on":"mdi:lightbulb-outline"}_&&(h.icon=o?"mdi:play":"mdi:pause"),N(b,_&&o?a?"Reprendre":"Resume":a?y:w),oe(x,n,i,A?t.light_entity:t.entity,A?{tap_action:z,hold_action:xn}:{tap_action:z})}e.controls.hidden=e.actions.every(({button:p})=>p.hidden||p.parentElement!==e.controls)}function br(e,t,n,i){let a=wi.get(e);(!a||a.config!==i)&&(a?.camera?.disconnect(),a=cl(e,i),wi.set(e,a));let r=n.locale?.language||n.language||"en",s=(n.language||r).startsWith("fr"),o=(p,x)=>{x&&oe(p,n,e.host,x,il)},l=n.states?.[t.entity]?.state?.toLowerCase()??"unavailable",c=Object.hasOwn(_i,l)?_i[l]:l,d=n.states?.[t.job_entity];N(a.name,t.name||(s?"Imprimante 3D":"3D printer"));let f=$t(n.entities,t.entity).cover_image;a.modelPreview.icon.icon=t.icon||"mdi:printer-3d",a.modelPreview.update(c==="idle"?void 0:n.states?.[f],f,s,o),a.job.hidden=!St(d)||c==="idle",N(a.job,a.combined?rl(d?.state):d?.state),a.combined&&(a.job.title=d?.state??""),a.card.dataset.status=c,a.status.hidden=!t.entity;let g=Object.hasOwn(cr,c)&&cr[c][s?0:1];N(a.status,a.combined&&c==="running"?s?"En cours":"Printing":g||Le(n,t.entity)),o(a.status,t.entity),o(a.job,t.job_entity),a.camera?.connect(),a.camera?.update(n,s),ml(a,t,n,r,s,c,o),a.readingsTitle&&N(a.readingsTitle,s?"Températures":"Temperatures");for(let p of a.rows){let x=a.combined&&p.layer?s?"Couches":"Layers":s?p.fr:p.en;N(p.label,x);let h=Ae(n,p.id),b=h.numeric?h.value:"—",y=!p.layer&&h.unit?" "+h.unit:"";if(N(p.main,b),N(p.unit,y),p.id&&p.measured.setAttribute("aria-label",x+" "+b+y),o(p.label,p.id??p.targetId),o(p.measured,p.id),p.target){let w=Ae(n,p.targetId),_=H(n.states?.[p.targetId]?.state),A=!p.layer&&_===(w.unit==="°F"?32:0),S=!ki.has(c)||A&&p.targetId===t.chamber_target_entity;p.target.hidden=!p.layer&&(!w.numeric||!a.combined&&S);let z=p.layer?w.value:w.text;if(a.combined&&!p.layer){A&&(z=s?"Arrêt":"Off");let C=w.numeric&&!A&&!!y&&h.unit===w.unit;p.group.toggleAttribute("data-shared-unit",C),p.group.toggleAttribute("data-long-values",C&&b.length+w.value.length>6)}if(!p.target.hidden){let C=p.layer?s?"Nombre total de couches":"Total layers":x+" · "+(s?"Cible":"Target");N(p.targetValue," / "+z),p.target.setAttribute("aria-label",C+" "+z),p.layer||(p.target.title=(s?"Cible ":"Target ")+z),o(p.target,p.targetId)}}}if(a.ams){let p=Ae(n,t.ams_humidity_entity);a.ams.humidity.hidden=!t.ams_humidity_entity||!p.numeric,N(a.ams.humidityText,(s?"Humidité ":"Humidity ")+p.text),o(a.ams.humidity,t.ams_humidity_entity);let x=Ne(n,0);for(let h of a.ams.rows){let b=ol(n.states?.[h.id]),y=b.active&&ki.has(c);h.row.dataset.kind=b.kind,h.row.toggleAttribute("data-active",!!y);let w=b.kind==="empty"?s?"Vide":"Empty":b.material||"—";if(h.paintSpool){h.paintSpool(b);let[_,...A]=w.replace(/^Bambu(?: Lab)?\s+/i,"").split(" · ");N(h.material,_),N(h.colorName,A.join(" · ")),h.button.title=w,h.button.setAttribute("aria-current",y?"true":"false"),h.row.toggleAttribute("data-low",b.percent!=null&&b.percent<=5),h.row.toggleAttribute("data-unknown",b.kind==="spool"&&b.percent==null)}else h.swatch.style.setProperty("--spool",b.color??""),N(h.material,w);h.percent.hidden=b.percent==null,h.weight.hidden=b.weight==null,h.amounts.hidden=h.percent.hidden&&h.weight.hidden,h.percent.hidden||N(h.percent,x.format(b.percent)+" %"),h.weight.hidden||N(h.weight,x.format(b.weight)+" g"),o(h.button,h.id)}}gl(a,t,n,e.host,s,c),At(a.sections,t,n,e.host)}function xr(e){wi.get(e)?.camera?.disconnect()}var fl=ln+kt+`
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
`,yr=new WeakMap,Ai=e=>e&&(e.action??e)!=="none";function vr(e,t){if(Ai(t))return m("button","measure-action",e)}function wr(e,t,n,i,a,r,s){e&&(e.setAttribute("aria-label",[r,s].filter(Boolean).join(" · ")),oe(e,t,n,i,{tap_action:a}))}function hl(e,t){let n=m("style");n.textContent=fl;let i=m("ha-card");i.classList.toggle("side-sections",t.sections_position==="side"&&!!t.sections?.length),e.replaceChildren(n,i);let a=m("div","heading",i),r=[t.tap_action,t.hold_action,t.double_tap_action].some(Ai),s=m(r?"button":"div","identity",a),o=m("span","icon",s),l=K("mdi:gauge");o.append(l);let c=m("span",null,s),d=m("span","name",c),f=m("span","subtitle",c),g=m(Ai(t.badge?.tap_action)?"button":"span","badge",a),p=m("div","gauge-area",i),x=m("div","gauge",p),h=vr(p,t.value_tap_action),b=m("div","face",x),{paintDial:y}=sn(b),w=m("div","reading",b),_=m("span","label",w),A=m("div","number",w),S=m("span",null,A),z=m("span","unit",A),C=m("div","bounds",x),u=m("span",null,C),P=m("span",null,C),v=m("dl","measurements",i),j=(t.information??[]).map(E=>{let L=m("div",null,v),F=m("dt","measurement-name",L),T=m("dd","measurement-value",L);return{description:F,value:m("span",null,T),unit:m("span","unit",T),action:vr(L,E.tap_action)}});v.hidden=!j.length;let k=zt(i,t.sections??[]);return{config:t,card:i,heading:a,identity:s,icon:o,glyph:l,name:d,subtitle:f,badge:g,gauge:x,paintDial:y,label:_,value:S,unit:z,lower:u,upper:P,gaugeAction:h,measurements:j,sections:k}}function _r(e,t,n){let i=Ae(t,n.entity,n.attribute);N(e.value,i.numeric?i.value:"—");let a=i.numeric?n.unit??i.unit:"";return N(e.unit,a),a}function kr(e,t,n,i){let a=yr.get(e);(!a||a.config!==i)&&(a=hl(e,i),yr.set(e,a));let r=n.states[t.entity],s=r?.attributes.friendly_name??t.entity,o=(n.language||n.locale?.language||"").startsWith("fr"),l=t.name||s||(o?"Jauge":"Gauge"),c=t.label||s||l;a.card.style.setProperty("--tone",ie(t.color)),a.glyph.icon=t.icon||r?.attributes.icon||"mdi:gauge",N(a.name,l),a.name.hidden=t.show_name===!1,N(a.subtitle,t.subtitle),a.subtitle.hidden=!t.subtitle,a.icon.querySelector(".signature-alert-badge")?.remove();let d=we(n,t);d&&a.icon.append(d),a.icon.hidden=t.show_name===!1&&!d,a.identity.hidden=a.name.hidden&&a.subtitle.hidden&&a.icon.hidden,a.identity.localName==="button"&&oe(a.identity,n,e.host,t.entity,t);let f=t.badge,g=f?.name||(f?.entity?Le(n,f.entity):"");N(a.badge,g),a.badge.hidden=!g,a.heading.hidden=a.identity.hidden&&a.badge.hidden,a.badge.style.setProperty("--badge-tone",ie(f?.color,"var(--quiet)")),a.badge.localName==="button"&&oe(a.badge,n,e.host,f.entity??t.entity,f);let{min:p=0,max:x=100}=t,h=t.attribute?r?.attributes[t.attribute]:r?.state,b=H(h),y=b===null?null:Math.max(0,Math.min(1,(b-p)/(x-p)));a.paintDial(y||null),N(a.label,c);let w=_r(a,n,t),_=[a.value.textContent,w].filter(Boolean).join(" ");wr(a.gaugeAction,n,e.host,t.entity,t.value_tap_action,c,_);let A=t.unit??(t.attribute?"":r?.attributes.unit_of_measurement??""),S=Ne(n,6),z=C=>[S.format(C),A].filter(Boolean).join(" ");if(N(a.lower,z(p)),N(a.upper,z(x)),b===null)for(let C of["role","aria-label","aria-valuemin","aria-valuemax","aria-valuenow","aria-valuetext"])a.gauge.removeAttribute(C);else a.gauge.setAttribute("role","meter"),a.gauge.setAttribute("aria-label",c),a.gauge.setAttribute("aria-valuemin",p),a.gauge.setAttribute("aria-valuemax",x),a.gauge.setAttribute("aria-valuenow",Math.max(p,Math.min(x,b))),a.gauge.setAttribute("aria-valuetext",_);a.measurements.forEach((C,u)=>{let P=t.information[u],v=P.name||n.states[P.entity]?.attributes.friendly_name||P.entity;N(C.description,v);let j=_r(C,n,P),k=[C.value.textContent,j].filter(Boolean).join(" ");wr(C.action,n,e.host,P.entity,P.tap_action,v,k)}),At(a.sections,t,n,e.host)}var bl=kt+`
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
`,zr=new WeakMap,Ar="mdi:format-list-bulleted";function xl(e,t){let n=m("style");n.textContent=bl;let i=m("ha-card");e.replaceChildren(n,i);let a=m("header","details-heading",i);a.hidden=t.show_name===!1,i.classList.toggle("headingless-details",a.hidden);let r=m("span","details-icon",a),s=K(Ar);r.append(s);let o=m("h2","details-name",a),l=zt(i,t.sections??[]);return{config:t,card:i,icon:r,glyph:s,name:o,sections:l}}function Sr(e,t,n,i){let a=zr.get(e);(!a||a.config!==i)&&(a=xl(e,i),zr.set(e,a));let r=(n.language||n.locale?.language||"").startsWith("fr");N(a.name,t.name||(r?"Détails":"Details")),a.glyph.icon=t.icon||Ar,a.card.style.setProperty("--tone",ie(t.color)),a.icon.querySelector(".signature-alert-badge")?.remove();let s=we(n,t);s&&a.icon.append(s),At(a.sections,t,n,e.host)}var yl=`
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
`,Cr=new WeakMap;function Pe(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function vl(e){let t=Cr.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=yl;let i=Pe("ha-card","square"),a=Pe("button","surface"),r=Pe("div","body"),s=Pe("span","main-icon"),o=Pe("div","title"),l=Pe("button","value"),c=Pe("span","number"),d=Pe("span","unit");l.append(c,d);let f=Pe("button","secondary"),g=Pe("span","art");g.setAttribute("aria-hidden","true");let p=Pe("div","footer"),x=Pe("div","buttons"),h=Pe("span","alert");p.append(f,x),r.append(s,o,l,g,p),i.append(a,r,h),e.replaceChildren(n,i);let b={card:i,body:r,surface:a,icon:s,title:o,value:l,number:c,unit:d,secondary:f,art:g,buttons:x,alert:h,subViews:new Map};return Cr.set(e,b),b}function wl(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:t.entity||e.entity,index:n}]:[])}function _l(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function kl(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function zl(e,t,n,i){let{buttons:a,card:r,subViews:s}=e,o=wl(n),l=o.filter(p=>Be(i,p.visibility,p.entity)),c=new Set(l.map(p=>p.index));for(let[p,x]of s)c.has(p)||(x.element.remove(),s.delete(p));let d=null;for(let p of l){let x=s.get(p.index);if(!x){let P=Pe("button","sub"),v=Pe("span","sub-icon"),j=Pe("span","sub-label"),k=Pe("span","sub-alert");P.append(v,j,k),x={element:P,icon:v,label:j,badge:k},s.set(p.index,x)}let{element:h,icon:b,label:y,badge:w}=x;h.dataset.position=String(p.index+1),h.dataset.pinIndex=String(p.index+1),(h.previousElementSibling!==d||h.parentNode!==a)&&a.insertBefore(h,d?d.nextElementSibling:a.firstElementChild),d=h;let _=i.states?.[p.entity],A=p.type==="switch",S=p.name??_?.attributes?.friendly_name??p.entity??"",z=[];(p.show_name===!0||p.name&&p.show_name!==!1)&&z.push(S),(p.show_state||p.attribute)&&z.push(et(i,p.entity,p));let C=z.join(" · ");N(y,C),y.hidden=!C||A,h.setAttribute("aria-label",[S,...z.filter(P=>P!==S)].filter(Boolean).join(" · ")),h.title=h.getAttribute("aria-label"),h.classList.toggle("switch",A),A?(h.setAttribute("role","switch"),h.setAttribute("aria-checked",["on","locked","open"].includes(_?.state)?"true":"false")):(h.removeAttribute("role"),h.removeAttribute("aria-checked")),b.hidden=p.show_icon===!1||A,b.hidden||Ie(b,i,p.entity,{icon:p.icon}),We(h,{...p,color:p.color??n.color},i,p.entity);let u=we(i,n,p.entity?[p.entity]:[]);w.replaceChildren(...u?[u]:[]),oe(h,i,t.host,p.entity,kl(p))}a.toggleAttribute("hidden",l.length===0);let f=n.controls==="measure",g=_l(n,o);a.classList.toggle("measure",f),a.classList.toggle("corner",g),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",g&&l.length>0)}var Er={tap_action:{action:"more-info"}};function Mr(e,t,n){let i=vl(e),{card:a,surface:r,icon:s,title:o,value:l,number:c,unit:d,secondary:f,art:g,alert:p}=i,x=t.entity,h=n.states?.[x],b=t.name??h?.attributes?.friendly_name??x??"",y=Ke(n,t.secondary,x),w=y.text.trim()!=="",_=t.state==null?Ae(n,x,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},A=_.unit,S=t.illustration||t.image,z=!1;if(S){let F=Ie(g,n,x,t);z=!!F&&(F.localName==="img"||!!F.querySelector("img"))}g.toggleAttribute("hidden",!z),s.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!S),s.hidden||(Ie(s,n,x,{icon:t.icon}),We(s,t,n,x)),a.classList.toggle("no-icon",s.hidden),a.classList.toggle("illustrated",z),a.classList.toggle("art-centered",z&&t.art_align==="center"),a.classList.toggle("card-action-only",t.card_only_action===!0);let C=H(t.progress_max);a.toggleAttribute("data-progress",C>0),C>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(H(h?.state)??0)*100/C))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",t.auto_height===!0);let u=t.auto_height===!0&&!z&&t.controls!=="measure",P=u&&!s.hidden&&t.icon_position==="bottom_right";a.classList.toggle("compact-header",u&&!P&&t.compact_header===!0),a.classList.toggle("icon-bottom-right",P),a.classList.toggle("value-right",t.value_alignment==="right"),a.classList.toggle("no-hover",t.hover===!1),a.classList.toggle("multiline",t.multiline===!0),a.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",t.center_value_without_secondary===!0&&!w&&!t.auto_height&&!z&&t.controls!=="measure"),a.style.setProperty("--dp-accent",ie(t.color));let v=ie(t.border_color,"");a.style.boxShadow=v?"inset 0 0 0 2px "+v:"",N(o,b),o.toggleAttribute("hidden",t.show_name===!1),o.title!==b&&(o.title=b),N(c,_.value),N(d,A),l.classList.toggle("textual",P&&!_.numeric),l.toggleAttribute("hidden",t.show_state===!1||_.value==="");let j=[_.value,A].filter(Boolean).join(" ");l.title!==j&&(l.title=j);let k=[b,j].filter(Boolean).join(" · ");l.ariaLabel!==k&&(l.ariaLabel=k),l.disabled=t.card_only_action===!0,oe(l,n,e.host,x,Er),f.toggleAttribute("hidden",!w),ot(f,y.text,t.secondary_bold===!0),f.title!==y.text&&(f.title=y.text),f.toggleAttribute("disabled",!y.entity||t.card_only_action===!0),f.style.pointerEvents=y.entity?"":"none",y.entity&&oe(f,n,e.host,y.entity,Er),r.ariaLabel!==b&&(r.ariaLabel=b),oe(r,n,e.host,x,t),zl(i,e,t,n);let E=ve(t),L=we(n,t,E);p.classList.toggle("on-icon",!s.hidden),p.replaceChildren(...L?[L]:[]),Me(a,n,t,E)}var yn=new WeakMap,Ve={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},vn=new Set(["off","standby"]),jr=new Set(["switch","light","input_boolean","fan","remote"]),Lr={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},Al=`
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
`;function wn(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function it(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function Sl(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(jr.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&it(t,Ve.volume)?"volume":["tv","projector"].includes(i)&&it(t,Ve.turn_on|Ve.turn_off)?"power":it(t,Ve.play|Ve.pause)?"play_pause":it(t,Ve.volume)?"volume":it(t,Ve.turn_on|Ve.turn_off)?"power":"none"}function Tr(e,t,n){if(!wn(t))return;let i=e.entity.split(".")[0],a=vn.has(t.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(jr.has(i)||i==="media_player"&&it(t,Ve[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&it(t,Ve.volume))return"media_player.volume_set";if(n==="play_pause"){let r=It(t.state);if(it(t,r?Ve.pause:Ve.play))return r?"media_player.media_pause":"media_player.media_play"}}}function qr(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!wn(t)||vn.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:Gt(t)}function Cl(e,t,n,i,a=qr(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return Ke(e,t.secondary,t.entity).text;if(!wn(n))return Le(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!vn.has(n.state)&&r.media_title?a?r.media_title+" · "+Ge(a.position):r.media_title:Le(e,t.entity)}function Ir(e){let{hass:t,item:n,entity:i,mode:a}=e.current,r=qr(n,i,a);r?.ticking?e.stopPlayback??=Xt(e.el,()=>Ir(e)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null);let s=Cl(t,n,i,a,null),o=r?" · "+Ge(r.position):"";if(e.detail.classList.toggle("with-clock",!!r),e.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),d=" · "+Ge(c);e.clock.dataset.reserve!==d&&(e.clock.dataset.reserve=d)}N(e.detailLabel,s),N(e.clockValue,o);let l=[e.name.textContent,s+o].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}var Si=e=>e==null||e==="none"||e.action==="none";function Nr(e,t){let{current:n,host:i}=e,a=Tr(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:t/100}),ke(n.hass,i,n.item.entity,r,t==null?e.command:e.input)}function El(e){let t=m("article","activity"),n=m("button","main"),i=m("span","art"),a=m("span","copy"),r=m("span","name"),s=m("span","detail"),o=m("span","detail-label",s),l=m("span","detail-clock",s),c=m("span","clock-value",l);a.append(r,s),n.append(i,a);let d=m("button","command"),f=K("mdi:power");d.append(f);let g=m("label","volume"),p=m("input","level"),x=m("output","percentage");p.type="range",p.min=0,p.max=100,p.step=1,x.setAttribute("aria-hidden","true"),g.append(p,x),t.append(n,d,g);let h={el:t,host:e,main:n,art:i,name:r,detail:s,detailLabel:o,clock:l,clockValue:c,command:d,glyph:f,volume:g,input:p,output:x};d.addEventListener("click",()=>Nr(h)),p.addEventListener("pointerdown",()=>{clearTimeout(h.reconcile),h.dragging=!0});for(let b of["pointerup","pointercancel","lostpointercapture","blur"])p.addEventListener(b,()=>{h.dragging=!1});return p.addEventListener("input",()=>{x.textContent=p.value+" %"}),p.addEventListener("change",()=>{Nr(h,Number(p.value)),clearTimeout(h.reconcile),h.reconcile=setTimeout(()=>{!h.dragging&&h.el.isConnected&&h.serverLevel!=null&&(p.value=String(h.serverLevel),x.textContent=h.serverLevel+" %")},2e3)}),h}function Ml(e,t,n,i,a){let r=e.current?.hass,s=e.policyParent!==n||e.policyItem!==t;if(!s&&r&&r.connection===i.connection&&mt(r,i)&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&e.ids.every(g=>r.states?.[g]===i.states?.[g])&&e.alertSensors.every(g=>r.states?.[g]===i.states?.[g]))return;let o=i.states?.[t.entity],l=Sl(t,o);e.current={hass:i,item:t,entity:o,mode:l};let c=t.name??o?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",c),e.name.textContent=c,Ir(e),e.main.disabled=t.tap_action!=null&&Si(t.tap_action)&&Si(t.hold_action)&&Si(t.double_tap_action),oe(e.main,i,e.host,t.entity,t),Ie(e.art,i,t.entity,t),s&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:jt(n.alert_manager,t.alert_manager)},e.alertSensors=Kt(e.policy),e.ids=ve(t));let d=e.alertSensors.map(g=>i.states?.[g]);if(s||e.lang!==a||d.some((g,p)=>e.sources[p]!==g)){let g=we(i,e.policy,e.ids);e.badge?.remove(),g&&e.art.append(g),e.badge=g,e.sources=d,e.lang=a,Me(e.el,i,e.policy,e.ids)}let f=Tr(t,o,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let g=It(o?.state),p=wn(o)&&!vn.has(o.state);e.glyph.icon=l==="power"?"mdi:power":g?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!f;let x=l==="power"?a[p?5:4]:a[g?7:6];e.command.title=x+" · "+c,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(p)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let g=o?.attributes?.volume_level,p=typeof g=="number"&&Number.isFinite(g),x=p?Math.round(Math.max(0,Math.min(1,g))*100):null;e.input.disabled=!f||!p,e.input.setAttribute("aria-label",a[8]+" · "+c);let h=x!==e.serverLevel;e.serverLevel=x,!e.dragging&&h&&(e.input.value=String(x??0),e.output.textContent=p?x+" %":"—")}}function Ci(e){let{rail:t,prev:n,next:i}=e,a=t.scrollWidth>e.frame.clientWidth+1,r=Math.abs(t.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=t.scrollWidth-t.clientWidth-1}function Pr(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,o=>{let l=o.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),s=t>0?r.find(o=>o>1):r.findLast(o=>o<-1);n.scrollBy({left:(s??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function Ll(e){let t=document.createElement("style");t.textContent=Al;let n=m("div","carousel"),i=m("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=m("button","step"),r=m("button","step"),s=m("div","empty");a.append(K("mdi:chevron-left")),r.append(K("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,s),e.replaceChildren(t,n);let o={root:e,frame:n,rail:i,prev:a,next:r,empty:s,rows:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),o.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",o.onTab,!0),a.addEventListener("click",()=>Pr(o,-1)),r.addEventListener("click",()=>Pr(o,1)),i.addEventListener("scroll",()=>Ci(o),{passive:!0}),o.observer=new ResizeObserver(()=>{o.navigationFrame=requestAnimationFrame(()=>Ci(o))}),o.observer.observe(i),yn.set(e,o),o}function Fr(e){let t=yn.get(e);if(t){yn.delete(e),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0);for(let n of t.rows.values())clearTimeout(n.reconcile),n.stopPlayback?.();st(t,!0)}}function Or(e,t,n){let i=yn.get(e)??Ll(e),a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=Lr[a]??Lr.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",t.name??r[0]);let s=new Map;for(let[c,d]of(t.items??[]).entries())typeof d?.entity=="string"&&Be(n,d.visibility,d.entity)&&s.set(c,d);for(let[c,d]of i.rows)s.has(c)||(clearTimeout(d.reconcile),d.stopPlayback?.(),i.observer.unobserve(d.el),d.el.remove(),i.rows.delete(c));let o=null;for(let[c,d]of s){let f=i.rows.get(c);f||(f=El(e.host),f.el.dataset.pinIndex=String(c+1),i.rows.set(c,f),i.observer.observe(f.el),i.rail.insertBefore(f.el,o?o.nextElementSibling:i.rail.firstElementChild)),Ml(f,d,t,n,r),o=f.el}i.rail.hidden=!s.size,i.empty.hidden=!!s.size,i.empty.textContent=r[1];let l=!s.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;st(i,!l),Ci(i)}var Nl=new Set(["color","icon_color","background","icon"]);function $r(e,t,n){if(!e?.states||!n&&!e.entity)return null;let i=new Map;for(let[a,r]of Object.entries(e.states)){if(!r||typeof r!="object")continue;let s=Object.entries(r).filter(([o,l])=>Nl.has(o)&&typeof l=="string");s.length&&i.set(a,Object.fromEntries(s))}return i.size?{entity:e.entity||n,path:t,states:i}:null}function Wr(e,t){let n=!1;for(let i of e){let a=t.states[i.entity]?.state??"unknown",r=i.states.get(a);r!==i.selected&&(i.selected=r,n=!0)}return n}function Br(e,t){for(let{path:n,selected:i}of t)i&&Object.assign(n.reduce((a,r)=>a[r],e),i)}var Dr=new WeakMap,_n=new WeakMap,Pl=6e4,jl=1024,Tl=new Set(["tap_action","hold_action","double_tap_action","pause_action","resume_action","stop_action","visibility","alert_manager","pin","reactions"]),ql=e=>typeof e=="string"&&/{[{%#]/.test(e);function Vr(e,t){let n=Qe(e)==="flow",i=[];function a(r,s,o){if(ql(r))i.push({path:s,template:r,entity:o});else if(r&&typeof r=="object"){let l=n&&s.at(-2)==="slots"?r.primary:null,c=typeof l=="string"&&l.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],d=r.entity||c||o;if(t&&r.state_styles){let f=$r(r.state_styles,s,d);f&&t.push(f)}for(let[f,g]of Object.entries(r))f!=="entity"&&f!=="state_styles"&&!Tl.has(f)&&a(g,[...s,f],d)}}return a(e,[],e.entity),i}function Rr(e,t,n,i=""){let a=Dr.get(e);a||Dr.set(e,a=new Map);let r=JSON.stringify([t.template,t.entity||"",i]),s=a.get(r);if(!s){let o=_n.get(e)?.get(r);_n.get(e)?.delete(r),s={listeners:new Set,value:o?.expires>Date.now()?o.value:""},a.set(r,s);let l={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(l.variables={entity:t.entity,config:{entity:t.entity}}),s.subscription=Promise.resolve().then(()=>e.subscribeMessage(c=>{if(!s.listeners.size)return;s.received=!c.error;let d=c.error?"":c.result??"";if(d!==s.value){s.value=d;for(let f of s.listeners)f(d)}},l)).catch(()=>{})}return s.listeners.add(n),(s.received||s.value!=="")&&n(s.value),()=>{if(s.listeners.delete(n),!s.listeners.size){if(a.delete(r),s.received){let o=_n.get(e);o||_n.set(e,o=new Map),o.set(r,{value:s.value,expires:Date.now()+Pl}),o.size>jl&&o.delete(o.keys().next().value)}s.subscription.then(o=>o?.()).catch(()=>{})}}}function Hr(e,t,n,i,a){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),s=[],o=[];for(let l of t){let c=l.path.slice(0,-1).reduce((x,h)=>x[h],r),d=l.path.at(-1),f=[...new Set(Array.from(l.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),x=>x[1]||x[2]))],g=["secondary","value_secondary"].includes(d)&&f.length===1;if(c[d]=g?{text:"",entity:f[0]}:"",!n?.subscribeMessage)continue;let p=x=>{(g?c[d].text:c[d])!==x&&(c[d]=g?{text:x,entity:f[0]}:x,i())};if(/\b(?:rounded|with_unit)\s*=\s*(?:true|True)\b/.test(l.template)){let x=ve({entity:l.entity,template:l.template}),h,b,y=w=>{let _=JSON.stringify(x.map(A=>w?.[A]?.display_precision));h!==_&&(h=_,b?.(),b=Rr(n,l,p,_))};y(a),o.push(y),s.push(()=>b())}else s.push(Rr(n,l,p))}return{config:r,refreshPrecision:o.length?l=>o.forEach(c=>c(l)):void 0,dispose(){for(let l of s)l()}}}var Kr=`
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
${gt}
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

`;var kn=new WeakMap,Ei=new WeakMap,Ur={action:"none"},Jr={action:"more-info"};function Il(e,t,n,i){let a=Number(e??t);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):t}function Fl(e){return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0}function Ol(e,t){let n=new URL(t),i=s=>s.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[s,o]of e.entries()){let l=Fl(o);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return s;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=s)}return r}function Li(e){return((Qe(e)==="navigation"?e.items:e.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?Jr:Ur)}))}function $l(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function Mi(e){let{page:t,card:n}=e;if(!t)return;let i=0,a=e.floating?n.getBoundingClientRect().height:0;if(a){let s=parseFloat(getComputedStyle(n).insetBlockEnd)||0,o=t.parentElement,l=o?.id==="view"&&parseFloat(getComputedStyle(o).paddingBlockEnd)||0;i=Math.max(0,a+s+12-l)}let r=Ei.get(t);if(!r&&i){let s=m("div");s.setAttribute("aria-hidden","true"),s.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:s,bars:new Map},Ei.set(t,r)}if(r){if(i?r.bars.set(e,i):r.bars.delete(e),!r.bars.size){r.spacer.remove(),Ei.delete(t);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==t&&t.append(r.spacer)}}function Gr(e){if(!e.visible)return;let t=Ol(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let a=e.rows[i.index].control;n===t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function Wl(e){let t=()=>Gr(e),n=["location-changed","popstate","hashchange"];for(let s of n)window.addEventListener(s,t);let{panel:i,page:a}=$l(e.root.host);e.page=a;let r=()=>{if(i){let s=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",s.left+"px"),e.card.style.setProperty("--panel-width",s.width+"px")}Mi(e)};e.stopRoutes=()=>{for(let s of n)window.removeEventListener(s,t);a&&window.removeEventListener("resize",r),e.floating=!1,Mi(e)},i&&(r(),e.observer=new ResizeObserver(r),e.observer.observe(i),a&&(e.observer.observe(e.card),window.addEventListener("resize",r)))}function Bl(e,t,n){let i=m("style");i.textContent=Kr;let a=t==="navigation",r=m("ha-card",a?"structure-nav":"structure-header"),s=m(a?"nav":"div",a?"":n,r),o={root:e,card:r,frame:s,rows:[],layout:t,variant:n};if(!a){let l=m(n==="section"?"h2":"h1","heading",s);o.heading=m("button","",l),o.headingArt=m("span","glyph",o.heading),o.headingText=m("span","label",o.heading),o.headingAlert=m("span","status",o.heading)}return o.group=m("div","group",s),a&&(o.empty=m("span","empty",s)),e.replaceChildren(i,r),kn.set(e,o),a&&Wl(o),o}function Dl(e){let t=m("button","item",e.group),n=m("span","glyph",t),i=m("span","caption",t),a=m("span","status",t);return{control:t,art:n,caption:i,badge:a}}function Rl(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=tt(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function Xr(e,t,n,i){let a=t.states?.[n],r=i.icon??a?.attributes?.icon,s=i.show_icon!==!1&&!!(r||n);e.hidden=!s,s&&Ie(e,t,n,{icon:r})}function Yr(e,t,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&we(t,{alert_manager:n},a);e.hidden=!r,!r&&e.firstChild&&e.replaceChildren(),r&&e.replaceChildren(r)}function Vl(e,t,n,i,a){let{hass:r,root:s,config:o}=e,l=n.entity,c=r.states?.[l],d=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";Rl(e,t,d),t.item=n,t.control.dataset.pinIndex=String(a+1);let f=t.selector?.el||t.control;f.dataset.classes=n.css_class||"",n.feedback_color?f.style.setProperty("--feedback-color",ie(n.feedback_color)):f.style.removeProperty("--feedback-color");for(let b of["start","end"]){let y=n["badge_"+b];y!==void 0&&String(y).trim()?f.setAttribute("data-badge-"+b,String(y).trim()):f.removeAttribute("data-badge-"+b),f.style.setProperty("--badge-"+b,ie(n["badge_"+b+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let b=Date.parse(r.states?.[n.feedback_entity]?.state),y=b+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let w=Number.isFinite(b)&&b<=Date.now()&&y>0;f.toggleAttribute("data-feedback",w),w&&(t.feedbackTimer=setTimeout(()=>f.removeAttribute("data-feedback"),y))}else f.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let g=n.name??c?.attributes?.friendly_name??"",p=n.show_state||n.attribute||d?et(r,l,n):"",x=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?g:"",p].filter(Boolean).join(" · ");N(t.caption,x),t.caption.hidden=!x;let h=[g||(i?n.tap_action?.navigation_path:l)||"",p].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",h),t.control.title=h,Xr(t.art,r,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),d&&t.selector.update(r,l,h),!i){We(t.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let b=n.color_thresholds?t.art.style.color:ie(n.background||n.color,"");f.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:b?`color-mix(in srgb, ${b} 16%, var(--surface))`:"",f.style.opacity=n.opacity==null?"":String(Il(n.opacity,1,0,1))}d||(oe(t.control,r,s.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),Yr(t.badge,r,jt(o.alert_manager,n.alert_manager),l)}function Hl(e){let{hass:t,config:n,card:i}=e,a=e.layout==="navigation";e.itemsConfig!==n&&(e.items=Li(n),e.itemsConfig=n);let r=e.items,s=[];for(r.forEach((o,l)=>{let c=e.rows[l]??(e.rows[l]=Dl(e)),d=Be(t,o.visibility,o.entity||n.entity);d&&Vl(e,c,o,a,l),(c.selector?.el||c.control).hidden=!d,d&&s.push({...o,index:l})});e.rows.length>r.length;){let o=e.rows.pop();clearTimeout(o.feedbackTimer),(o.selector?.el||o.control).remove()}if(e.group.hidden=!s.length,e.visible=s,a){e.frame.setAttribute("aria-label",n.name||"Navigation");let o=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",o),i.hidden=!s.length&&!o,e.empty.hidden=!!s.length,!s.length&&o&&N(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let l=!o&&!i.hidden;e.floating!==l&&(e.floating=l,Mi(e)),Gr(e)}else{let o=n.entity,l=n.name??t.states?.[o]?.attributes?.friendly_name??o??"";N(e.headingText,String(l)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(l)),Xr(e.headingArt,t,o,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.dim_unavailable_icon||n.icon_opacity_unavailable!=null)&&We(e.headingArt,{...n,show_background:!1},t,o);let c=n.tap_action??(o?Jr:Ur);e.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,oe(e.heading,t,e.root.host,o,{...n,tap_action:c}),Yr(e.headingAlert,t,n.alert_manager,o)}}function Zr(e,t,n,i){let a=i==="header"&&t.variant==="section"?"section":"page",r=kn.get(e);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==e)&&(zn(e),r=Bl(e,i,a)),r.config=t,r.hass=n,Hl(r)}var Qr=(e,t,n)=>Zr(e,t,n,"header"),eo=(e,t,n)=>Zr(e,t,n,"navigation");function zn(e){let t=kn.get(e);if(t){kn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect()}}var An=new Map,Ni=36e5,Kl=24*Ni;function Wt(e,t,n=0){let i=An.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},An.size>=32&&An.clear(),An.set(t,i));let a=l=>{let c=i.formatter.formatToParts(l),d=f=>Number(c.find(g=>g.type===f).value);return Date.UTC(d("year"),d("month")-1,d("day"))},r=a(e)+n*Kl;if(i.dates.has(r))return i.dates.get(r);let s=(r-36*Ni)/1e3,o=(r+36*Ni)/1e3;for(;s+1<o;){let l=Math.floor((s+o)/2);a(l*1e3)<r?s=l:o=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,o*1e3),o*1e3}var to=new WeakMap;function no(e,t,n,i=Date.now()){let a=[...new Set(t)].sort();if(!a.length||a.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let r;try{r=Wt(i,n)}catch{return Promise.resolve(null)}let s=e.connection||e,o=to.get(s);o||to.set(s,o=new Map);let l=JSON.stringify([e.user?.id,n,r,a]),c=o.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;o.size>=128&&o.delete(o.keys().next().value);let d={at:i,pending:!0},f={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return d.promise=Promise.resolve().then(()=>e.callWS(f)).then(g=>{let p=new Map;for(let x of a){let h=null;for(let b of Array.isArray(g?.[x])?g[x]:[]){let y=new Date(b.start).getTime();y>=r&&y<i&&Number.isFinite(b.change)&&(h=(h??0)+b.change)}p.set(x,h)}return p}).catch(()=>null).finally(()=>{d.pending=!1}),o.set(l,d),d.promise}function Pi(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function Ct(e){if(!e)return null;let t=Pi(e.statistic_ids),n=Pi(e.subtract_statistic_ids??[]),i=Pi(e.part_statistic_ids??[]),a=e.operation??"sum",r=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(o=>t.includes(o))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(o=>!t.includes(o)):i.length))return null;let s=[...new Set([...t,...n,...i])];return s.length>16?null:{total:t,subtract:n,part:i,operation:a,ids:s,factor:e.negate===!0?-r:r}}function ji(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((s,o)=>s+t.get(o),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let a=i*e.factor;return Number.isFinite(a)?a:null}var io=`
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
${gt}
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

`;var ao=()=>bt+`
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
  .media-idle .name {font-size:clamp(12px,15cqw,14px)}
}
.media-idle .metric .number {font-size:var(--signature-secondary-font-size,13px);line-height:1.25;letter-spacing:-.16px;color:var(--muted);font-weight:400}
.media-idle .media-keys {grid-area:1/2}
.media-idle .media-volume {grid-area:2/1/3/-1;margin-top:4px;gap:7px}
.media-idle .media-volume .scale {--knob:26px}
.media-idle .media-volume output {margin:0}
.panel.media.adaptive.media-idle:has(.media-volume:not([hidden])) {padding-bottom:4px}
@container(max-width:365px) {
  .panel.media.adaptive {--art:50px;--key:34px;--space:3px;padding-inline:9px}
  .media-idle .metric .number {font-size:12px}
  .adaptive:not(.media-idle) .media-volume output {display:none}
}
@container(max-width:332px) {
  .panel.media.adaptive {--key:32px}
  .panel.media.adaptive.media-idle {column-gap:4px}
  .media-idle .metric .number {font-size:11.5px;letter-spacing:-.32px}
  .media-volume>ha-icon,.media-volume button:first-child {width:27px}
}
@container(max-width:295px) {
  .panel.media.adaptive {--key:30px;--space:2px;padding-inline:7px}
  .panel.media.adaptive.media-idle {--art:35px;padding-inline-start:7px}
  .media-idle .body.has-art {grid-template-columns:35px minmax(0,1fr);column-gap:6px}
}
`;var Bt=new WeakMap,oo=/\*\*(.+?)\*\*/g,ct={action:"more-info"},Ye={action:"none"},Ti=e=>e===!0||e==="true",Ul=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),Sn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Mt(e,t,n,i,a){let r=i?.tap_action??a;e.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,oe(e,t.hass,t.root.host,n,{...i,tap_action:r||Ye})}function so(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:lo(t)?t.entity:t.entity||e.entity,index:n+1}]:[])}function Lt(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var Jl=Object.keys(at);function lo(e){return Jl.find(t=>Lt(e,at[t]))}function Gl(e,t){let n=so(e),i=n.filter(f=>Be(t,f.visibility,f.entity)),a=!!(e.illustration||e.image);function r(f){let g=at[f],p=i.find(h=>Lt(h,g)),x=p?.entity;return x&&p?.show_state!==!1?{...p,entity:x,label:"",cls:g}:null}let s=r("temperature_entity"),o=a?null:r("humidity_entity"),l=n.some(f=>Lt(f,"room-temperature")),d=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:d?[d]:[s,o].filter(Boolean),buttons:i.filter(f=>!lo(f))}}function Xl(e,t){let n=[];if(e.show_state!==!1&&(e.entity||e.state!=null)){let i=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.title&&e.title!==i);n.push({...e,label:a?i:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[i,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||Ti(a.enabled))&&Be(t,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function Yl(e,t){let n=e.states[t.entity],i=n?.attributes||{},a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=t.state??(a&&(i.media_title||i.app_name)||Le(e,t.entity)),s=[a&&(i.media_artist||i.media_series_title),a&&t.media_layout==="adaptive"&&i.media_album_name,i.source,Ke(e,t.secondary,t.entity).text],o=new Set([String(r).trim().toLowerCase()]),l=s.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let d=c.toLowerCase();return!c||o.has(d)?!1:(o.add(d),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function Zl(e){let t=m("style");t.textContent=io;let n=m("ha-card"),i=m("button","surface",n),a=m("div","body",n),r=m("div","header",a),s=m("div","glyph",r),o=m("div","heading-text",r),l=m("div","name",o),c=m("span","subtitle",o),d=m("span","title-detail",r),f=m("div","metrics",a),g=m("button","detail",a),p=m("div","art",a),x=m("div","art-inner",p),h=m("button","art-trigger",p),b=m("div","badges",r),y=m("div","alert",a),w=m("div","footer",n),_=m("div","commands",w),A=m("div","native",w),S=m("div","progress",n),z=m("span","elapsed",S),C=m("progress","",S),u=m("span","total",S),P={root:e,style:t,card:n,surface:i,body:a,header:r,glyph:s,headingText:o,name:l,subtitle:c,titleDetail:d,metrics:f,detail:g,artwork:p,artInner:x,artButton:h,badges:b,alert:y,footer:w,commands:_,native:A,progress:S,elapsed:z,bar:C,total:u,rows:new Map,subs:new Map};return e.replaceChildren(t,n),Bt.set(e,P),P}function co(e,t,n,i){let a=Bt.get(e);(!a||a.card.parentNode!==e)&&(Cn(e),a=Zl(e)),a.config=t,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!t.multiline),r.classList.toggle("no-hover",t.hover===!1),r.style.setProperty("--accent",ie(t.color));let s=ie(t.border_color,"");r.style.boxShadow=s?"inset 0 0 0 2px "+s:"";let o="";Ti(t.color_background)&&(o="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",o||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=ve(t),c=we(n,t,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),Me(r,n,t,l),Mt(a.surface,a,t.entity,t,Sn(t.entity)?ct:Ye),a.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),a}function uo(e,t,n,i){let{config:a,hass:r}=e;N(e.name,t),N(e.subtitle,i),e.subtitle.hidden=!i,e.headingText.classList.toggle("has-subtitle",!!i),e.headingText.classList.toggle("inline-subtitle",!!i&&a.subtitle_position==="inline"),N(e.titleDetail,a.title_detail??""),e.titleDetail.hidden=!a.title_detail,e.glyph.hidden=!n,n&&(Ie(e.glyph,r,a.entity,{icon:a.icon}),We(e.glyph,a,r,a.entity)),e.header.hidden=!t&&!i&&!n&&e.badges.hidden}function po(e,t,n){let{hass:i,config:a}=e;if(n){let o=Ie(e.artInner,i,a.entity,t);n=o?.dataset.artwork&&o.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let r=H(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let s=n?e.body:e.header;return e.badges.parentNode!==s&&s.append(e.badges),!!n}function Ql(e){let t=m("div","metric"),n=m("div","label",t),i=m("button","value",t),a=m("span","metric-icon",i),r=e.cls==="room-temperature"?m("span","temperature-reading",i):i,s=m("span","number",r),o=m("span","unit",r),l=m("button","detail",t),c=m("div","inline-commands",t);return{el:t,label:n,value:i,glyph:a,number:s,unit:o,detail:l,inline:c}}function ed(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function ro(e,t,n){if(n===null)return{value:"—",unit:""};let[i,a]=t.statistic_ids??[],r=!a&&!t.subtract_statistic_ids?.length&&(t.operation??"sum")==="sum"&&(t.factor??1)===1;return{value:je(e,n,r?i:void 0,2),unit:t.unit||""}}function Et(e,t,n,i){let{hass:a}=t,r;n.statistics?r=ro(a,n.statistics,ji(Ct(n.statistics),i)):r=n.state!=null?ed(n.state,n.unit):Ae(a,n.entity,n.attribute);let s=n.unit??r.unit,o=s;if(n.cls==="room-temperature"){let d=r.text??n.state;s&&(o=typeof d=="string"&&d.startsWith(r.value)&&d.endsWith(s)?d.slice(r.value.length):" "+s),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}N(e.number,r.value),N(e.unit,o),e.unit.hidden=!o;let l=n.tap_action??(Sn(n.entity)?ct:Ye);Mt(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(Sn(n.entity)?ct:Ye)},l),e.value.setAttribute("aria-label",[n.label,r.value,s].filter(Boolean).join(" "));let c=Ke(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let d=ro(a,n.secondary_statistics,ji(Ct(n.secondary_statistics),e.secondaryValid?i:null));c.text=[d.value,d.unit].filter(Boolean).join(" ")}ot(e.detail,c.text,t.config.secondary_bold,oo),e.detail.hidden=!c.text,Mt(e.detail,t,c.entity||n.entity,{},c.entity?ct:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function qi(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),N(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(K(n.icon))),We(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,Et(e,t,n,null);return}let a=Ct(n.statistics),r=Ct(n.secondary_statistics);if(!a){e.request=null,Et(e,t,n,null);return}let s=n.statistics.time_zone||i.config?.time_zone||"UTC",o=[...new Set([...a.ids,...r?.ids||[]])];e.secondaryValid=!!r&&o.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===s);let l=e.secondaryValid?o:a.ids,c=Date.now(),d;try{d=Wt(c,s)}catch{e.request=null,Et(e,t,n,null);return}let f=JSON.stringify([i.user?.id,s,d,l]),g=i.connection||i;if((e.statisticsKey!==f||e.connection!==g)&&(e.statisticsKey=f,e.connection=g,e.changes=null,e.request=null),!t.statisticsVisible||document.hidden){Et(e,t,n,e.changes);return}let p=no(i,l,s,c);e.request!==p&&(e.request=p,p.then(x=>{if(!(e.request!==p||!e.el.isConnected||Bt.get(t.root)!==t)){if(Wt(Date.now(),s)!==d){qi(e,t,e.item);return}e.changes=x,Et(e,t,e.item,x)}})),Et(e,t,n,e.changes)}function td(e){let t=[...e.rows.values()].some(i=>Ct(i.item?.statistics));if(t===!!e.refreshStatistics)return;if(!t){mo(e);return}e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!(!e.statisticsVisible||document.hidden)){for(let i of e.rows.values())i.item.statistics&&qi(i,e,i.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics);let n=new IntersectionObserver(i=>{if(e.statisticsObserver!==n)return;let{intersectionRect:a}=i.at(-1),r=a.width>0&&a.height>0;e.statisticsVisible!==r&&(e.statisticsVisible=r,e.refreshStatistics())},{threshold:Number.EPSILON});e.statisticsObserver=n,n.observe(e.card)}function mo(e){clearTimeout(e.statisticsTimer),e.statisticsObserver?.disconnect(),e.statisticsObserver=null,e.statisticsVisible=!1,e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function go(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function fo(e,t){let n=new Set;t.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let s=e.rows.get(r);s||e.rows.set(r,s=Ql(i)),go(e.metrics,s.el,a),qi(s,e,i)});for(let[i,a]of e.rows)n.has(i)||(a.request=null,a.el.remove(),e.rows.delete(i));td(e),e.metrics.hidden=t.length===0}function nd(e,t){let n=t.type==="select";if(n)return{...tt(e.root.host),selector:n};let i=m("button","sub"),a=m("span","glyph",i),r=m("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function id(e,t,n){let{hass:i}=t,a=e.el,r=i.states[n.entity],s=n.name??r?.attributes.friendly_name??n.entity??"",o=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",s||"Commande"),a.title=s,e.selector){e.update(i,n.entity,s,o,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!Ul(r.state):Ti(n.active),c=n.type==="badge"||Lt(n,"room-status"),d=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",d),d==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let f=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&f.push(s),!c&&(n.show_state||n.attribute)&&f.push(et(i,n.entity,n)),N(e.caption,f.join(" ")),e.caption.hidden=!f.length,e.glyph.hidden=n.show_icon===!1,Ie(e.glyph,i,n.entity,{icon:n.icon});let g=l&&r?.attributes?.rgb_color,p=Array.isArray(g)&&g.length===3&&g.every(Number.isFinite)?"rgb("+g.join(",")+")":void 0,x=n.color||p||(l?t.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",ie(x)),We(e.glyph,{...n,color:x,show_background:!c&&n.show_background!==!1},i,n.entity);let h=t.card.classList.contains("room")&&n.entity?.startsWith("light.")&&r?.state==="on";Ht(e.glyph,h&&!!p,i.themes?.darkMode,n.icon_outline_color);let b=d==="switch"?{action:"toggle"}:Sn(n.entity)?ct:Ye;Mt(a,t,n.entity,n,b),o&&(a.disabled=!0),a.dataset.disabled=String(o),o&&oe(a,i,t.root.host,n.entity,{tap_action:Ye,hold_action:Ye,double_tap_action:Ye})}function ho(e,t,n){let i=new Set,a=new Map;for(let r of t){let s=n(r,a);if(!s)continue;let o=r.index;i.add(o);let l=e.subs.get(o),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=nd(e,r),e.subs.set(o,l));let d=a.get(s)||0;go(s,l.el,d),id(l,e,r),a.set(s,d+1)}for(let[r,s]of e.subs)i.has(r)||(s.el.remove(),e.subs.delete(r));return e.commands.hidden=!a.get(e.commands),e.badges.hidden=!a.get(e.badges),a}function bo(e,t){let n=e.config,i=t&&n.media_layout==="adaptive",a=t?JSON.stringify([n.entity,n.hide,i]):"",r={entity:n.entity,controls:"media",hide:n.hide,adaptiveMedia:i,mediaActive:e.mediaActive};e.controlKey!==a&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=a,i&&!e.hasMediaStyles&&(e.style.textContent+=ao(),e.hasMediaStyles=!0),t&&(e.nativeControls=Qt(e.native,r,e.root.host))),e.nativeControls?.update(e.hass,r),t||(e.native.hidden=!0)}function Ii(e,t){let n=e.config,a=t&&["aligned","adaptive"].includes(n.media_layout)&&n.media_progress===!0&&e.mediaActive?Gt(e.hass.states[n.entity]):null,r=a?.duration!=null?a:null,s=t?null:H(n.progress?.value);e.progress.hidden=!r&&s===null,e.elapsed.hidden=e.total.hidden=!r,r?(N(e.elapsed,Ge(r.position)),N(e.total,Ge(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",Ge(r.position)+" / "+Ge(r.duration))):s!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,s)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=ie(n.progress?.color,"var(--accent)"),r?.ticking?e.stopPlayback??=Xt(e.progress,()=>Ii(e,!0)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null)}function xo(e,t,n){let i=co(e,t,n,"room"),a=Gl(t,n),r=Math.max(1,Math.min(6,Math.round(H(t.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),po(i,t,a.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0,fo(i,a.metrics);let s=Ke(n,t.secondary,t.entity);ot(i.detail,s.text,t.secondary_bold,oo),i.detail.hidden=!s.text,Mt(i.detail,i,s.entity,{},s.entity?ct:Ye);let o=t.room_measures_position==="header"&&!a.illustrated&&!s.text&&!a.metrics.some(f=>f.cls==="state");i.metrics.classList.toggle("in-header",o),i.header.classList.toggle("with-metrics",o);let l=ho(i,a.buttons,f=>f.type==="badge"||Lt(f,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let d=Math.max(0,c-(o?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(s.text?180:156)+d+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,uo(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!a.illustrated&&t.show_icon!==!1),bo(i,!1),Ii(i,!1)}function yo(e,t,n){let i=co(e,t,n,"panel"),a=t.entity?.startsWith("media_player."),r=!a&&t.variant==="strip"?"strip":"classic";i.card.classList.add(r),i.card.classList.toggle("room-banner",!a&&t.variant==="room_header"),!a&&r==="classic"&&t.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let s=t,o;if(a){let p=["expanded","aligned","adaptive"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(p);let x=Yl(n,t);i.mediaActive=x.active;let h=p==="adaptive"&&!x.active;i.card.classList.toggle("media-idle",h);let b=n.states[t.entity]?.attributes.entity_picture,y=p==="classic"||x.active;y?p==="expanded"&&(s={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}}):s={...t,icon:"mdi:speaker",illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!1}};let w=y&&s.illustration?.media_artwork===!0&&typeof b=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(b)&&!/[\x00-\x1f\x7f]/.test(b)?b:"";i.card.classList.toggle("art-tint",!!w&&p!=="adaptive"),i.card.style.setProperty("--media-image",w?"url("+JSON.stringify(w)+")":"none");let _=h?[x.title||Le(n,t.entity),x.detail].filter(Boolean).join(" · "):x.title;o=[{entity:t.entity,state:_,secondary:h?"":x.detail,tap_action:t.value_tap_action,slot:1}]}else o=Xl(t,n);let l=!!(s.illustration||s.image);po(i,s,r!=="strip"&&l),i.artButton.hidden=!0,fo(i,o);let c=so(t).filter(p=>Be(n,p.visibility,p.entity)),d=a&&c.find(p=>Lt(p,"signature-media-open"));d&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=d.index,i.artButton.setAttribute("aria-label",d.name||"Détails"),Mt(i.artButton,i,d.entity,d,ct)):delete i.artButton.dataset.pinIndex,ho(i,c,(p,x)=>p===d&&!i.artwork.hidden?null:p.type==="badge"?i.badges:(x.get(i.commands)||0)<3?i.commands:null);let f=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",g=!a&&r==="classic"&&t.variant!=="room_header"?t.subtitle:void 0;uo(i,t.title||(r==="classic"?f:""),!1,g),bo(i,a),Ii(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function Cn(e){let t=Bt.get(e);if(t){Bt.delete(e),mo(t);for(let n of t.rows.values())n.request=null;t.stopPlayback?.(),t.nativeControls?.dispose()}}function Z(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function xe(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function R(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&Z(i,"class",t),i}function En(e,t){let n=R("style");n.textContent=t;let i=R("ha-card");return e.replaceChildren(n,i),i}function Mn(e,t,n){let i=new Set(ve(n));for(let s of Object.values(n.local||{})){let o=typeof s=="string"?s:s?.entity;o&&i.add(o)}let a=[...i],r=we(t,n,a);r?(e.badge||(e.badge=R("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(r)):e.badge&&(e.badge.remove(),e.badge=void 0),Me(e.host,t,n,a)}var Ln=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en";var vo=`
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
`;var Nn=new WeakMap,Fi=e=>e&&!["unknown","unavailable"].includes(e.state);function ad(e,t,n,i,a,r=a(i)){let s=Math.floor(i.getTime()/36e5)*36e5,o=e.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(t==="hourly"?c.date.getTime()>=s:a(c.date)>=r)).sort((c,d)=>c.date-d.date).slice(0,n),l=o.flatMap(c=>[H(c.temperature),H(c.templow)]).filter(c=>c!==null);return{records:o,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function rd(e){let t=En(e,vo),n=R("div","sw-canvas"),i=R("div","sw-clock"),a=R("time"),r=R("span");i.append(a,r),i.hidden=!0;let s=R("div","sw-current"),o=R("ha-icon","sw-current-icon");o.setAttribute("aria-hidden","true");let l=R("div"),c=R("div","sw-name"),d=R("div","sw-condition");l.append(c,d);let f=R("button","sw-current-temperature");f.type="button";let g=R("span"),p=R("span","sw-current-unit");f.append(g,p),s.append(o,l,f);let x=R("div","sw-current-metrics"),h=R("div","sw-toolbar"),b=R("div","sw-tabs");Z(b,"role","group"),h.appendChild(b);let y=R("div","sw-forecast"),w=R("div","sw-status");Z(w,"role","status");let _=R("div","sw-message"),A=R("ha-icon"),S=R("span");Z(_,"role","status"),Z(A,"aria-hidden","true"),_.append(A,S),_.hidden=!0;let z=R("div","sw-detail");Z(z,"aria-live","polite");let C=R("span","sw-detail-title");z.appendChild(C),n.append(i,s,x,h,y,w,_,z),t.appendChild(n);let u={host:t,canvas:n,current:s,currentIcon:o,name:c,condition:d,temperature:f,temperatureValue:g,temperatureUnit:p,metrics:x,toolbar:h,tabs:b,forecast:y,status:w,detail:z,detailTitle:C,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};u.moreInfo=(j,k)=>{j.stopPropagation(),k&&ke(u.hass,e.host,k,{action:"more-info"},j.currentTarget)},f.addEventListener("click",j=>u.moreInfo(j,u.temperatureEntity)),u.stopSubscription=()=>{let j=u.subscription;j&&(j.active=!1,j.unsubscribe&&Promise.resolve(j.unsubscribe()).catch(()=>{}),u.subscription=null)},u.dispose=()=>{u.disposed=!0,u.stopSubscription(),u.connection?.removeEventListener?.("ready",u.retryForecast),clearTimeout(u.clockTimer),document.removeEventListener("visibilitychange",u.visibility),t.remove()},u.scheduleClock=()=>{if(clearTimeout(u.clockTimer),u.disposed||document.hidden)return;let j=u.layout==="strip"?6e4:36e5;u.clockTimer=setTimeout(()=>{u.render(!0),u.scheduleClock()},j-Date.now()%j+20)},u.visibility=()=>{document.hidden||u.render(!0),u.scheduleClock()},document.addEventListener("visibilitychange",u.visibility),u.retryForecast=()=>{u.phase!=="error"||u.disposed||(u.subscriptionKey=null,u.subscribe(),u.render())},u.subscribe=()=>{u.phase==="error"&&u.weather!==u.failedWeather&&(u.subscriptionKey=null);let j=[u.connection,u.entity,u.period,!!Fi(u.weather),u.types.includes(u.period)];if(u.subscriptionKey&&j.every((E,L)=>E===u.subscriptionKey[L]))return;if(u.stopSubscription(),u.subscriptionKey=j,u.phase=Fi(u.weather)?u.types.includes(u.period)?"loading":"unsupported":"unavailable",u.phase==="unavailable"?u.forecasts={}:u.phase==="unsupported"&&delete u.forecasts[u.period],u.phase!=="loading"||!u.connection?.subscribeMessage){u.phase==="loading"&&(u.phase="unavailable");return}let k=u.subscription={active:!0};u.connection.subscribeMessage(E=>{!k.active||u.disposed||(u.forecasts[u.period]=Array.isArray(E.forecast)?E.forecast:[],u.recordInputs=null,u.phase="ready",u.render(!0))},{type:"weather/subscribe_forecast",forecast_type:u.period,entity_id:u.entity}).then(E=>{k.active?k.unsubscribe=E:Promise.resolve(E()).catch(()=>{})}).catch(()=>{!k.active||u.disposed||(u.forecasts[u.period]=[],u.failedWeather=u.weather,u.phase="error",u.render(!0))})},u.readCurrent=j=>{let k=u.weather,E=Fi(k)?j==="condition"?k.state:k.attributes?.[j]:null,L={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[j],F=k?.attributes?.[L]??(j==="humidity"?"%":"");return{value:j==="condition"?E:H(E),unit:F,entity:u.entity}},u.date=(j,k)=>{let E="date|"+k;return u.formatters.has(E)||u.formatters.set(E,new Intl.DateTimeFormat(k==="key"?"en-CA":u.language,{timeZone:u.timeZone,...k==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:k==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(u.hass.locale?.time_format)?{hourCycle:u.hass.locale.time_format==="12"?"h12":"h23"}:{}}:k==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:k==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),u.formatters.get(E).format(j)},u.conditionName=j=>j?u.hass.localize?.("component.weather.entity_component._.state."+j)||u.labels.conditions[j]||j:u.labels.unavailable;let P={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};u.icon=(j,k)=>{Z(j,"icon","mdi:"+(P[k]||"weather-cloudy")),j.style.color=["sunny","partlycloudy","clear-night"].includes(k)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(k)?"var(--sw-rain)":"var(--sw-cloud)"};let v={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return u.render=(j=!1)=>{if(u.disposed)return;let k=new Date,E=u.layout==="strip"&&u.options.message_entity?u.hass.states[u.options.message_entity]?.state?.trim():"",L=E&&E!=="unknown"&&E!=="unavailable"?E:"",F=[On(u.hass,u.entity),L,u.optionsKey,u.weather,u.language,u.numberFormat,u.timeZone,u.hass.locale?.time_format,u.hass.config?.unit_system?.temperature,u.forecasts[u.period],u.period,u.phase,u.selected,Math.floor(k.getTime()/36e5)];if(!j&&u.inputs&&F.length===u.inputs.length&&F.every((I,D)=>I===u.inputs[D]))return;if(u.inputs=F,n.classList.toggle("message-slot",u.layout==="strip"&&!!u.options.message_entity),_.hidden=!L,xe(S,L),L){_.title=L;let D=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(L)?"mdi:cake-variant-outline":"mdi:message-text-outline";A.icon!==D&&(A.icon=D)}i.hidden=u.layout!=="strip",i.hidden||(xe(a,u.date(k,"hour")),a.dateTime=k.toISOString(),xe(r,u.date(k,"shortdate")));let T=u.layout!=="strip"&&(u.options.show_current??u.layout==="summary");if(u.current.hidden=!T,n.style.height=u.layout==="strip"&&Number.isFinite(u.options.strip_height)?u.options.strip_height+"px":"",Z(n,"data-layout",u.layout),Z(n,"aria-label",u.options.name||u.configName||u.labels.weather),T){let I=u.readCurrent("temperature"),D=u.readCurrent("condition");xe(u.name,u.options.name||u.configName||u.weather?.attributes?.friendly_name||u.labels.weather),xe(u.condition,u.conditionName(D.value)),u.icon(u.currentIcon,D.value),xe(u.temperatureValue,I.value===null?"—":je(u.hass,I.value,I.entity)),xe(u.temperatureUnit,I.value===null?"":I.unit),u.temperatureEntity=I.entity,Z(u.temperature,"aria-label",u.labels.temperature+" · "+u.temperatureValue.textContent+" "+u.temperatureUnit.textContent)}let q=new Set(["humidity","wind_speed"]),U=[...q].join("|");Object.entries(u.metricNodes).forEach(([I,D])=>{D.el.hidden=!T||!q.has(I)});for(let I of q){let D=u.metricNodes[I];if(!D){let Y=R("button","sw-metric");Y.type="button";let ue=R("ha-icon");Z(ue,"icon","mdi:"+v[I]),Z(ue,"aria-hidden","true");let ce=R("span");Y.append(ue,ce),u.metrics.appendChild(Y),D=u.metricNodes[I]={el:Y,value:ce},Y.addEventListener("click",_e=>u.moreInfo(_e,D.entity))}let B=u.readCurrent(I);D.el.hidden=!T||B.value===null,D.entity=B.entity,xe(D.value,typeof B.value=="string"?B.value:(B.value===null?"—":je(u.hass,B.value,B.entity))+(B.value===null||!B.unit?"":" "+B.unit)),Z(D.el,"aria-label",u.labels[I]+" · "+D.value.textContent),Z(D.el,"title",u.labels[I]),u.metricOrder!==U&&u.metrics.appendChild(D.el)}u.metricOrder=U,u.metrics.hidden=!T||!Object.values(u.metricNodes).some(I=>!I.el.hidden);for(let[I,D]of Object.entries(u.tabNodes))D.hidden=u.layout!=="summary"||!u.types.includes(I);for(let I of u.types){if(!u.tabNodes[I]){let B=R("button","sw-tab");B.type="button",u.tabs.appendChild(B),u.tabNodes[I]=B,B.addEventListener("click",Y=>{Y.stopPropagation(),u.period!==I&&(u.period=I,u.selected=0,u.selectedDate=null,u.subscribe(),u.render(!0))})}let D=u.tabNodes[I];xe(D,u.labels[I]),Z(D,"aria-pressed",u.period===I),D.hidden=u.layout!=="summary"}u.tabs.hidden=u.layout!=="summary"||u.types.length<2,u.toolbar.hidden=u.tabs.hidden,Z(u.tabs,"aria-label",u.labels.forecast);let W=u.weather?.attributes?.temperature_unit||u.hass.config?.unit_system?.temperature||"",V=u.date(k,"key"),J=L?Math.min(u.count,2):u.count,de=[u.forecasts[u.period],u.period,u.timeZone,J,Math.floor(k.getTime()/36e5),["loading","ready"].includes(u.phase)];if(!u.recordInputs||de.some((I,D)=>I!==u.recordInputs[D])){let I=de[5]?u.forecasts[u.period]||[]:[];u.recordCache=ad(I,u.period,J,k,D=>u.date(D,"key"),V),u.recordInputs=de}let{records:te,minimum:me,maximum:le}=u.recordCache;if(u.selectedDate){let I=te.findIndex(D=>D.datetime===u.selectedDate);u.selected=I<0?0:I}u.selected=Math.min(u.selected,Math.max(0,te.length-1)),u.selectedDate=te[u.selected]?.datetime||null,u.records=te;let X=le-me;if(te.forEach((I,D)=>{let B=u.entries[D];if(!B){let ye=R("button","sw-entry");ye.type="button";let Se=R("span","sw-entry-label"),M=R("ha-icon","sw-entry-icon");Z(M,"aria-hidden","true");let O=R("span","sw-high"),se=R("span","sw-low"),Q=R("span","sw-range"),be=R("span","sw-range-fill"),Ce=R("span","sw-range-point");Z(Q,"aria-hidden","true"),Q.append(be,Ce),ye.append(Se,M,O,se,Q),u.forecast.appendChild(ye),B=u.entries[D]={el:ye,label:Se,icon:M,high:O,low:se,range:Q,fill:be,point:Ce},ye.addEventListener("click",ee=>{ee.stopPropagation(),u.selected=D,u.selectedDate=u.records[D]?.datetime,u.render(!0),u.layout==="strip"&&u.moreInfo(ee,u.entity)})}let Y=H(I.temperature),ue=H(I.templow),ce=u.date(I.date,"key")===V?u.labels.today:u.date(I.date,"day"),_e=u.period==="hourly"?u.date(I.date,"hour"):ce+(u.period==="twice_daily"?`
`+(I.is_daytime===!1?u.labels.night:u.labels.day):"");xe(B.label,_e),u.icon(B.icon,I.condition),xe(B.high,Y===null?"—":je(u.hass,Y,u.entity)+"°"),xe(B.low,u.period==="hourly"?"":ue===null?"—":je(u.hass,ue,u.entity)+"°"),B.low.hidden=u.period==="hourly"&&u.layout!=="ranges",B.el.hidden=!1;let G=Y!==null&&ue!==null&&Y!==ue;B.fill.hidden=!G,B.point.hidden=G||Y===null,B.fill.style.left=(Math.min(Y??0,ue??0)-me)/X*100+"%",B.fill.style.width=Math.abs((Y??0)-(ue??0))/X*100+"%",B.point.style.left=((Y??0)-me)/X*100+"%",Z(B.el,"aria-pressed",D===u.selected),Z(B.el,"aria-label",u.date(I.date,"full")+(u.period==="hourly"?" "+u.date(I.date,"hour"):u.period==="twice_daily"?" "+(I.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(I.condition)+" · "+u.labels.maximum+" "+B.high.textContent+(u.period==="hourly"?"":" · "+u.labels.minimum+" "+B.low.textContent)+" "+W)}),u.entries.slice(te.length).forEach(I=>{I.el.hidden=!0}),u.forecast.hidden=!te.length,u.status.hidden=!!te.length,xe(u.status,u.labels[u.phase]||u.labels.empty),u.detail.hidden=u.layout==="strip"||u.options.show_details===!1||!te.length,te.length){let I=te[u.selected];xe(u.detailTitle,(u.period==="hourly"?u.date(I.date,"hour"):u.date(I.date,"full"))+(u.period==="twice_daily"?" · "+(I.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(I.condition));let D={precipitation_probability:{icon:"water-outline",unit:"%",name:u.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:u.weather?.attributes?.precipitation_unit||"",name:u.labels.precipitation},wind_speed:{icon:"weather-windy",unit:u.weather?.attributes?.wind_speed_unit||"",name:u.labels.wind_speed}};for(let[B,Y]of Object.entries(D)){let ue=u.detailNodes[B];if(!ue){let _e=R("span","sw-detail-metric"),G=R("ha-icon"),ye=R("span");Z(G,"icon","mdi:"+Y.icon),Z(G,"aria-hidden","true"),_e.append(G,ye),z.appendChild(_e),ue=u.detailNodes[B]={el:_e,value:ye}}let ce=H(I[B]);ue.el.hidden=ce===null,xe(ue.value,(ce===null?"—":je(u.hass,I[B]))+(ce===null||!Y.unit?"":" "+Y.unit)),Z(ue.el,"aria-label",Y.name+" · "+ue.value.textContent),Z(ue.el,"title",Y.name)}}},u}function wo(e){Nn.get(e)?.dispose(),Nn.delete(e)}function _o(e,t,n){let i=Nn.get(e),a=!i;i||(i=rd(e),Nn.set(e,i));let r=i.layout;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,H(i.options.count)??(i.layout==="strip"?3:6))));let s=Ln(n),o=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[s,o,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=s,i.numberFormat=o,i.timeZone=l;let d=s.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let f=i.options.entity||t.entity,g=n.connection;(i.entity!==f||i.connection!==g)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=f,i.connection=g,i.period=null,g?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[f];let p=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,x])=>p&x).map(([x])=>x),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),Mn(i,n,t),(a||r!==i.layout)&&i.scheduleClock()}var ko=`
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

`;var Pn=new WeakMap;function od(e,t){let n=H(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function zo(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let a of e){let r=H(a.lu??a.lc),s=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(s)&&(n.length&&n[n.length-1].time>s&&(i=!1),n.push({time:s,value:t(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function sd(e,t,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:s=null,calmThreshold:o=0}){let l=zo(e?.[i],z=>od(z,r)),c=a?zo(e?.[a],H):[],d=Array(16).fill(0),f=Array.from({length:16},()=>Array(4).fill(0)),g=Array(16).fill(0),p=Array(16).fill(null),x=0,h=0,b=t,y=null,w=null,_=0,A=0;for(;b<n;){for(;x<l.length&&l[x].time<=b;)y=l[x++].value;for(;h<c.length&&c[h].time<=b;)w=c[h++].value;let z=Math.min(n,l[x]?.time??n,c[h]?.time??n),C=z-b;if(!a||w!==null&&w>=0){if(a&&w<=o)_+=C;else if(y!==null){let u=Math.round(y/22.5)%16;if(d[u]+=C,A+=C,a&&C>0&&(g[u]+=w*C,p[u]=Math.max(p[u]??w,w),s!==null)){let P=w*s;f[u][P<5?0:P<10?1:P<20?2:3]+=C}}}b=z}let S=A?d.indexOf(Math.max(...d)):null;return{bins:d,speedBins:f,speedTotals:g,speedMaxima:p,wind:A,calm:_,covered:A+_,dominant:S,start:t,end:n}}function ld(e){let t=En(e,ko),n=R("div","swr-card"),i=R("div","swr-toolbar"),a=R("div","swr-tabs");Z(a,"role","group"),i.append(a);let r=R("div","swr-chart"),s=R("svg","swr-svg",!0);Z(s,"viewBox","0 0 320 320"),Z(s,"role","group");for(let k of[39,79,118]){let E=R("circle","swr-grid",!0);Z(E,"cx",160),Z(E,"cy",160),Z(E,"r",k),s.append(E)}let o=R("path","swr-grid",!0);Z(o,"d","M 160 42 V 278 M 42 160 H 278"),s.append(o);let l=Array.from({length:16},()=>Array.from({length:4},(k,E)=>{let L=R("path","swr-band swr-band-"+E,!0);return Z(L,"aria-hidden",!0),s.append(L),L})),c=Array.from({length:16},()=>{let k=R("path","swr-sector",!0);return Z(k,"role","button"),s.append(k),k}),d=[[160,22],[298,160],[160,298],[22,160]].map(([k,E])=>{let L=R("text","swr-cardinal",!0);return Z(L,"x",k),Z(L,"y",E),s.append(L),L}),f=R("div","swr-tooltip");Z(f,"role","status"),f.hidden=!0,r.append(s,f);let g=R("div","swr-legend");Z(g,"role","img");let p=["< 5","5–10","10–20","≥ 20"].map((k,E)=>{let L=R("div","swr-legend-item"),F=R("span","swr-swatch swr-band-"+E),T=R("span");return Z(F,"aria-hidden",!0),xe(T,k),L.append(F,T),g.append(L),T}),x=R("div","swr-legend-unit");xe(x,"km/h"),g.append(x);let h=R("div","swr-status");Z(h,"role","status");let b=R("div","swr-footer"),y=R("div"),w=R("div","swr-frequency"),_=R("div","swr-calm"),A=R("div","swr-label"),S=R("div","swr-value");y.append(A,S);let z=R("div","swr-label"),C=R("div","swr-value");w.append(z,C);let u=R("div","swr-label"),P=R("div","swr-value");_.append(u,P),b.append(y,w,_),n.append(i,r,g,h,b),t.append(n);let v={host:t,canvas:n,toolbar:i,tabs:a,chart:r,svg:s,sectors:c,bands:l,cardinals:d,tooltip:f,legend:g,legendLabels:p,status:h,footer:b,dominantLabel:A,dominantValue:S,frequencyLabel:z,frequencyValue:C,calm:_,calmLabel:u,calmValue:P,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};v.clearTimer=()=>{clearTimeout(v.timer),v.timer=null},v.active=()=>!v.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let j=v.active();return v.resize=new ResizeObserver(()=>{let k=v.active();j!==k&&(j=k,k?v.load():v.clearTimer())}),v.resize.observe(t),v.schedule=()=>{if(v.clearTimer(),v.active()&&v.directionEntity&&typeof v.hass.callWS=="function"){let k=v.cache.get(v.period),E=v.retryAt||(k?.loadedAt||Date.now())+v.refresh*1e3,L=v.inFlight?v.refresh*1e3:Math.max(1e3,E-Date.now());v.timer=setTimeout(()=>{v.active()&&v.load()},L)}},v.dispose=()=>{v.disposed=!0,v.generation++,v.clearTimer(),v.cache.clear(),v.resize.disconnect(),v.connection?.removeEventListener?.("ready",v.retryHistory),document.removeEventListener("visibilitychange",v.visibility),t.remove()},v.retryHistory=()=>{v.phase!=="error"||v.disposed||(v.retryAt=0,v.load())},v.visibility=()=>{document.hidden?v.clearTimer():v.active()&&v.load()},document.addEventListener("visibilitychange",v.visibility),n.addEventListener("click",k=>{k.stopPropagation()}),r.addEventListener("click",k=>{c.includes(k.target)||(v.selected=null,v.hovered=null,v.render())}),c.forEach((k,E)=>{let L=()=>{v.hovered=null,v.selected=v.selected===E?null:E,v.render()};k.addEventListener("pointerenter",F=>{F.pointerType!=="touch"&&(v.hovered=E,v.render())}),k.addEventListener("pointerleave",()=>{v.hovered=null,v.render()}),k.addEventListener("click",F=>{F.stopPropagation(),L()}),k.addEventListener("keydown",F=>{F.key==="Enter"||F.key===" "?(F.preventDefault(),F.stopPropagation(),L()):F.key==="Escape"&&(v.selected=null,v.hovered=null,v.render())})}),v.load=async()=>{if(v.clearTimer(),!v.active())return;if(!v.directionEntity||typeof v.hass.callWS!="function"){v.phase="configuration",v.render();return}let k=v.period,E=v.cache.get(k);if(E&&Date.now()-E.loadedAt<v.refresh*1e3){v.phase="ready",v.render(),v.schedule();return}if(v.retryAt>Date.now()){v.render(),v.schedule();return}if(v.inFlight){v.schedule();return}let L=++v.generation,F=Date.now(),T=F-k*36e5;v.inFlight=!0,v.phase=E?"ready":"loading",v.render();try{let q=await v.hass.callWS({type:"history/history_during_period",start_time:new Date(T).toISOString(),end_time:new Date(F).toISOString(),entity_ids:[...new Set([v.directionEntity,v.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(v.disposed||L!==v.generation)return;v.cache.set(k,{data:sd(q,T,F,v),loadedAt:Date.now()}),v.retryAt=0,v.phase="ready"}catch{if(v.disposed||L!==v.generation)return;v.phase="error",v.retryAt=Date.now()+v.refresh*1e3}finally{!v.disposed&&L===v.generation&&(v.inFlight=!1,v.render(),v.schedule())}},v.format=k=>v.number.format(k),v.duration=(k,E=!1)=>{let L=Math.round(k/6e4);return L<60?v.format(L)+" min":v.format(Math.floor(L/60))+" h"+(L%60?" "+(E?v.format(L%60).padStart(2,v.format(0)):v.format(L%60)+" min"):"")},v.sectorPath=(k,E,L=6)=>{let F=(U,W)=>{let V=(W-90)*Math.PI/180;return[160+U*Math.cos(V),160+U*Math.sin(V)].map(J=>J.toFixed(2)).join(" ")},T=k*22.5-9.5,q=k*22.5+9.5;return"M "+F(L,T)+" L "+F(E,T)+" A "+E.toFixed(2)+" "+E.toFixed(2)+" 0 0 1 "+F(E,q)+" L "+F(L,q)+" A "+L.toFixed(2)+" "+L.toFixed(2)+" 0 0 0 "+F(L,T)+" Z"},v.render=()=>{if(v.disposed)return;let k=[v.phase,v.period,v.cache.get(v.period)?.loadedAt,v.selected,v.hovered,v.formatKey,v.inFlight,v.showPeriodButtons].join("|");if(v.renderKey===k)return;v.renderKey=k,i.hidden=!v.showPeriodButtons,xe(A,v.labels.dominant),xe(z,v.labels.frequency),xe(u,v.labels.calmShort),_.hidden=!v.speedEntity,Z(b,"data-has-calm",!!v.speedEntity),Z(a,"aria-label",v.labels.period),Z(s,"aria-label",v.labels.rose),[1,24,168].forEach((U,W)=>{let V=v.tabNodes[W];V||(V=R("button","swr-tab"),V.type="button",a.append(V),v.tabNodes[W]=V,V.addEventListener("click",J=>{J.stopPropagation(),v.period!==U&&(v.period=U,v.selected=null,v.hovered=null,v.generation++,v.inFlight=!1,v.retryAt=0,v.load())})),xe(V,v.labels.tabs[W]),Z(V,"aria-pressed",v.period===U)}),d.forEach((U,W)=>xe(U,v.labels.cardinals[W]));let E=v.cache.get(v.period),L=E?.data,F=v.phase==="ready"&&L?.wind>0;r.hidden=!F,h.hidden=F,f.hidden=!0;let T=F&&v.speedEntity&&v.speedFactor!==null;if(g.hidden=!T,Z(s,"data-speed-bands",!!T),Z(g,"aria-label",v.labels.speedBands),Z(n,"aria-busy",!!v.inFlight),xe(h,v.phase==="ready"?L?.calm>0?v.labels.calm:v.labels.empty:v.labels[v.phase]||v.labels.loading),xe(S,F?v.labels.directions[L.dominant]:v.phase==="ready"&&L?.calm>0?v.labels.calmShort:"—"),xe(C,F?v.format(L.bins[L.dominant]/L.wind*100)+" %":"—"),xe(P,v.speedEntity&&v.phase==="ready"&&L?.covered>0?v.duration(L.calm,!0):"—"),Z(b,"title",L&&v.phase==="ready"?v.labels.coverage+" "+v.duration(L.covered)+" / "+v.duration(L.end-L.start)+(v.speedEntity?" · "+v.labels.calmShort+" "+(L.covered>0?v.duration(L.calm):"—"):""):""),Z(b,"aria-description",b.getAttribute("title")),!F)return;let q=v.formatKey+"|"+v.speedUnit+"|"+!!T;if(v.chartData!==L||v.chartKey!==q){v.chartData=L,v.chartKey=q;let U=Math.max(...L.bins);v.sectorDetails=c.map((W,V)=>{let J=L.bins[V],de=J/L.wind*100,te=v.labels.directions[V]+" · "+v.format(de)+" %",me=v.speedEntity&&J?`
`+v.labels.mean+" : "+v.format(L.speedTotals[V]/J)+(v.speedUnit?" "+v.speedUnit:"")+`
`+v.labels.maximum+" : "+v.format(L.speedMaxima[V])+(v.speedUnit?" "+v.speedUnit:""):"",le=te+" · "+v.duration(J)+me,X=0,I=D=>Math.sqrt(36+13888*D/U);return l[V].forEach((D,B)=>{let Y=T?L.speedBins[V][B]:0;Z(D,"d",Y?v.sectorPath(V,I(X+Y),I(X)):""),X+=Y}),Z(W,"d",J?v.sectorPath(V,Math.sqrt(36+13888*J/U)):""),Z(W,"tabindex",J?0:-1),Z(W,"aria-hidden",!J),Z(W,"aria-label",le),me?te+`
`+v.labels.duration+" : "+v.duration(J)+me:le})}c.forEach((U,W)=>{Z(U,"aria-pressed",v.selected===W),(v.hovered??v.selected)===W&&L.bins[W]&&(xe(f,v.sectorDetails[W]),f.hidden=!1)})},v}function Ao(e){Pn.get(e)?.dispose(),Pn.delete(e)}function So(e,t,n){let i=Pn.get(e);i||(i=ld(e),Pn.set(e,i)),i.hass=n;let a=t,r=t.entity,s=a.speed_entity||null,o=String(n.states[s]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[o.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,d=a.show_period_buttons!==!1,f=[r,s,o].join("|"),g=i.connection!==n.connection;g&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==f||g)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=f,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=s,i.speedUnit=o,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!d&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=d;let p=Ln(n),x=p.toLowerCase().startsWith("fr"),h=n.locale?.number_format,b=p+"|"+h;i.formatKey!==b&&(i.number=Ne(n,1),i.formatKey=b),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let y=f+"|"+c;i.active()?i.loadKey!==y||!i.timer&&!i.inFlight?(i.loadKey=y,i.load()):i.render():i.clearTimer(),Mn(i,n,t)}var Co=`:host {display:block; min-width:0}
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
`;var jn=[1,2,3,4,5,6],dd=0;function pe(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Dt(e,t){e.textContent!==t&&(e.textContent=t)}function ze(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&pe(i,"class",t),i}var Oi=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function Eo(e,t,n){let i=n/(Oi(e,t)||1);return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i]}function cd(e){let t=e[0],n=e.at(-1),i=`M${t.join(" ")}`;if(e.length===3){let a=e[1],r=Math.min(26,Oi(t,a)*.78,Oi(a,n)*.56),s=Eo(a,t,r),o=Eo(a,n,r);i+=` L${s.join(" ")} Q${a.join(" ")} ${o.join(" ")}`}return`${i} L${n.join(" ")}`}function ud(e,t){let n=ze("g","sf-edge",!0),i=ze("defs",void 0,!0),a=ze("linearGradient",void 0,!0);pe(a,"id",t+"-light");for(let[c,d]of[["0%","0"],["66%",".88"],["100%","1"]]){let f=ze("stop","sf-reflection-color",!0);pe(f,"offset",c),pe(f,"stop-opacity",d),a.appendChild(f)}let r=ze("mask",void 0,!0);pe(r,"id",t+"-mask"),pe(r,"maskUnits","userSpaceOnUse");for(let[c,d]of[["x",0],["y",0],["width","100%"],["height","100%"]])pe(r,c,d);let s=ze("path","sf-mask-stroke",!0);r.appendChild(s),i.append(a,r);let o=ze("path","sf-line",!0),l=ze("g","sf-reflections",!0);return pe(l,"mask",`url(#${t}-mask)`),n.append(i,o,l),e.appendChild(n),{group:n,line:o,maskStroke:s,pulses:l,gradient:t+"-light",particles:[]}}function Mo(e){let t=ze("style");t.textContent=Co;let n=ze("ha-card"),i=ze("div","sf-canvas");pe(i,"role","group");let a=ze("svg","sf-wires",!0);pe(a,"aria-hidden",!0),i.append(a),n.append(i),e.replaceChildren(t,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},s="signature-flow-"+ ++dd,o=g=>{g.key==="Tab"&&pe(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",o,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",d=g=>{let p=(g.animation?.currentTime??0)%1e3/1e3;return g.motionDirection<0?1-p:p},f=(g,p)=>{g.animation.currentTime=Math.min((g.motionDirection<0?1-p:p)*1e3,999.9999)};r.updateMotion=g=>{let p=!!(g.direction&&!g.hidden&&g.length&&g.speed),x=r.motionPreference?.matches;if(!p||x){g.particles.forEach(S=>{pe(S.flow,"display","none"),x?(S.animation?.cancel(),S.animation=null):S.animation&&S.animation.playState!=="paused"&&S.animation.pause()});return}if(!c||document.hidden){for(let{animation:S}of g.particles)S&&S.playState!=="paused"&&S.pause();return}let h=Math.min(24,Math.max(8,g.length*.6)),b=Math.min(g.demand,Math.max(1,Math.floor(g.length/(h+12)))),y=g.count!==b||g.spacedLength!==g.length,w=g.particles[0]?.animation?d(g.particles[0]):0;for(;g.particles.length<b;){let S=ze("g","sf-flow",!0),z=ze("rect","sf-reflection",!0);pe(z,"fill",`url(#${g.gradient})`),pe(z,"y",-2.7),pe(z,"height",5.4),pe(z,"rx",2.7),S.appendChild(z),S.style.setProperty("offset-path",g.motion),g.pulses.appendChild(S),g.particles.push({flow:S,reflection:z})}let _=g.direction<0?"reverse":"normal",A=g.speed/g.length;g.particles.forEach((S,z)=>{if(pe(S.flow,"display",z<b?"inline":"none"),z>=b){S.animation&&S.animation.playState!=="paused"&&S.animation.pause();return}pe(S.reflection,"width",h),pe(S.reflection,"x",2.7-h);let C=y||!S.animation?(w+z/b)%1:d(S);S.animation?(S.motionDirection!==g.direction||y)&&(S.motionDirection!==g.direction&&S.animation.effect.updateTiming({direction:_}),S.motionDirection=g.direction,f(S,C)):(S.animation=S.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:_}),S.motionDirection=g.direction,S.rate=null,f(S,C)),S.rate!==A&&(S.animation.updatePlaybackRate(A),S.rate=A),S.animation.playState==="paused"&&S.animation.play()}),g.count=b,g.spacedLength=g.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=g=>{typeof requestAnimationFrame=="function"&&((g===void 0?jn:[g]).forEach(p=>r.fitTargets.add(p)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let p=[...r.fitTargets].filter(b=>!r.nodes[b].el.hidden),x=p.map(b=>r.nodes[b]);r.fitTargets.clear(),x.forEach(b=>{b.number.style.fontSize=""});let h=x.map(b=>{let y=b.number.getBoundingClientRect().width,w=b.value.parentElement.getBoundingClientRect().width-b.unit.getBoundingClientRect().width-2;return y>w&&w>0?parseFloat(getComputedStyle(b.value).fontSize)*w/y:null});x.forEach((b,y)=>{h[y]!==null&&(b.number.style.fontSize=h[y]+"px")}),r.updateLeftConnections(p)})))},r.updateLeftConnections=(g=[1,2,3])=>{if(!r.center)return;let p=g.filter(w=>[1,2,3].includes(w)&&!r.edges[w].hidden&&(w===2||i.classList.contains("sf-narrow")));if(!p.length)return;let{x,y:h}=r.center,b=i.getBoundingClientRect().left;p.map(w=>{let _=r.nodes[w],A=w===2?h:r.center[w],S=(_.unit.textContent?_.unit:_.number).getBoundingClientRect().right,z=Math.min(x-10,S-b+12);return[w,w===2?[[z,h],[x,h]]:[[z,A],[x,A],[x,h]]]}).forEach(([w,_])=>r.route(w,_))},r.draw=()=>{let g=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",g);let p=i.getBoundingClientRect();if(!p.width||!p.height)return;let x=p.width-(g?8:0);i.classList.toggle("sf-narrow",x<460),i.classList.toggle("sf-small",x<352);let h=C=>{let u=r.nodes[C].el.getBoundingClientRect();return{left:u.left-p.left,right:u.right-p.left,top:u.top-p.top,bottom:u.bottom-p.top,cx:(u.left+u.right)/2-p.left,cy:(u.top+u.bottom)/2-p.top}},b=h(1),y=h(3),w=h(5),_=p.width/2,A=p.height*r.middlePosition/100;r.center={x:_,y:A,1:b.cy,3:y.cy},pe(a,"viewBox","0 0 "+p.width+" "+p.height);let S=r.route=(C,u)=>{let P=r.edges[C],v=cd(u);if(P.line.getAttribute("d")===v)return;let j=P.length&&P.points?.length===u.length&&P.points.slice(1).every((F,T)=>F[0]===u[T+1][0]&&F[1]===u[T+1][1]),k=P.particles[0],E=j&&k?.animation?(1-d(k))*P.length:null;pe(P.line,"d",v),pe(P.maskStroke,"d",v);let L='path("'+v+'")';P.motion=L,P.particles.forEach(F=>F.flow.style.setProperty("offset-path",L)),P.length=P.line.getTotalLength(),P.points=u,E!==null&&P.length&&f(k,Math.max(0,Math.min(1,1-E/P.length))),r.updateMotion(P)},z=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!z&&S(1,[[_,b.bottom],[_,A]]),r.updateLeftConnections(),r.edges[5].hidden||S(5,[[_,A],[w.left,A]]),!r.edges[3].hidden&&!z&&S(3,[[_,y.top],[_,A]]);for(let C of[4,6]){if(r.edges[C].hidden)continue;let u=h(C);if(C===4){let P=r.nodes[C],v=Math.max(0,P.label.getBoundingClientRect().top-p.top-u.top),j=Math.max(P.number.getBoundingClientRect().bottom,P.unit.textContent.trim()?P.unit.getBoundingClientRect().bottom:-1/0,P.secondary.textContent.trim()?P.secondary.getBoundingClientRect().bottom:-1/0)-p.top,k=Math.max(0,u.bottom-j-v);S(C,[[u.cx,u.bottom-k],[u.cx,w.top-k]])}else S(C,[[u.cx,u.top],[u.cx,w.bottom]])}r.fitValues(),pe(r.junction,"cx",_),pe(r.junction,"cy",A)};for(let g of jn){let p=ze("div","sf-node sf-slot-"+g),x=ze("span","sf-icon"),h=ze("ha-icon");h.setAttribute("aria-hidden","true"),x.appendChild(h),x.appendChild(ze("ha-ripple"));let b=ze("span","sf-content"),y=ze("span","sf-label"),w=ze("span","sf-value"),_=ze("span"),A=ze("span","sf-unit");w.append(_,A);let S=ze("span","sf-secondary");for(let z of[p,w,S])z.dataset.pinIndex=String(g);b.append(y,w,S),p.append(x,b),i.appendChild(p),r.nodes[g]={el:p,icon:h,label:y,value:w,number:_,unit:A,secondary:S,iconBox:x},r.edges[g]=ud(a,s+"-"+g)}return r.junction=ze("circle","sf-junction",!0),pe(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(g=>{let{intersectionRect:p}=g.at(-1),x=p.width>0&&p.height>0;c!==x&&(c=x,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",o,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(g=>g.particles.forEach(p=>p.animation?.cancel()))},r}var Wi=(e,t,n)=>Math.min(n,Math.max(t,e)),Tn=new WeakMap,Po=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function pd(e,t){if(typeof e!="string")return;if(Po.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function Lo(e,t,n,i,a){let r=n[i],s=pd(r,a),o=s&&e.states?.[s],l=typeof r=="string"&&Po.test(r.trim()),c=i==="primary"?t.primary_unit:void 0,d,f="";if(l){let g=H(o?.state),p=g===null?null:H(g*(H(i==="primary"?t.primary_scale:1)??1));if(p!==null)d=p===g?Ae(e,s).value:je(e,p,s),f=String(c??o.attributes?.unit_of_measurement??"");else{let x=!o||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(o.state),h=(e.locale?.language||e.language||"").startsWith("fr");d=x?i==="primary"?"—":h?"Indisponible":"Unavailable":o.state}}else{let g=t[i];d=String((g&&typeof g=="object"?g.text:g)??"").trim(),d?f=String(c??""):i==="primary"&&(d="—")}return{entity:s,state:o,direct:l,value:d,unit:f}}function md(e,t,n,i){let a=n.direct?n.state:void 0,r=H(a?.state),s=H(e.primary_scale)??1,o=r===null?null:H(r*s*(e.invert_flow===!0?-1:1)),l=String(e.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,H(e.deadband)??0),d=e.animate===!1||o===null||Math.abs(o)<=c?0:Math.sign(o),f=(A,S)=>H(e.animation?.[A])??H(t.animation?.[A])??S,g=Wi(Math.floor(f("max_arrows",5)),1,12),p=Math.max(1,f("reference",1e4)),x=l==="kW"?1e3:l==="MW"?1e6:1,h=Math.min(1,Math.abs(o??0)*x/p),b=1+(g-1)*h,y=i===void 0||Math.abs(b-i)>.6?Math.round(b):i,w=Math.max(1,f("speed",24)),_=d?Math.round(w*(1+1.6*Math.sqrt(h))):w;return{direction:d,demand:Wi(y,1,g),speed:_}}function $i(e,t,n,i,a,r){let s=i?{action:"more-info"}:{action:"none"},o={tap_action:a[r+"tap_action"]??s,hold_action:a[r+"hold_action"]??s,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};oe(e,t,n,i,o);let l=Object.values(o).some(c=>(c?.action??c)!=="none");return pe(e,"aria-disabled",!l),pe(e,"tabindex",(o.tap_action.action??o.tap_action)==="none"?-1:0),l}function No(e,t,n,i){let a=n.alert_manager?.show_badge===!1?null:Ut(t,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==r&&(e.badgeKey=r,e.badge?.remove(),e.badge=a&&we(t,n,i),e.badge&&e.iconBox.append(e.badge))}function jo(e,t,n,i=t){let a=Tn.get(e);(!a||a.host.parentNode!==e)&&(Bi(e),a=Mo(e),Tn.set(e,a));let r=a.hass,s=a.config===t&&a.original===i&&r&&r.language===n.language&&mt(r,n)&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=t,a.original=i,a.hass=n;let o=t.slots||{},l=h=>!!(o[h]&&o[h].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),d=l(1)||l(4),f=l(3)||l(6),g=d===f?50:d?75:25,p=Wi(H(t.height)??310,280,600),x=!a.drawn||g!==a.middlePosition||p!==a.height;a.middlePosition=g,a.height=p,a.host.style.setProperty("--sf-full-height",p+"px"),pe(a.host,"data-sf-rows",1+Number(d)+Number(f)),a.canvas.style.setProperty("--sf-middle-position",g+"%"),pe(a.canvas,"aria-label",t.name||(c?"Flux":"Flows"));for(let h of jn){let b=a.nodes[h],y=a.edges[h],w=o[h]||{},_=i.slots?.[h]||w,A=!l(h),S=A||[4,6].includes(h)&&!l(5);if((b.el.hidden!==A||y.hidden!==S)&&(x=!0),b.el.hidden=A,y.hidden=S,pe(y.group,"display",S?"none":"inline"),A){y.wasHidden=!0,a.updateMotion(y);continue}if(s&&b.sourceIds&&b.sourceIds.every((T,q)=>n.states?.[T]===b.sourceStates[q])){No(b,n,t,b.sourceIds);continue}let z=Lo(n,w,_,"primary",t.entity),C=Lo(n,w,_,"secondary",t.entity),u=C.value+(C.unit?" "+C.unit:""),P=String(w.name??z.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+h),v=ie(w.color,"var(--secondary-text-color, #676767)"),j=w.icon||z.state?.attributes?.icon||"mdi:flash",k=md(w,t,z,y.demand),E=y.wasHidden!==S||y.direction!==k.direction||y.speed!==k.speed||y.demand!==k.demand;Object.assign(y,k,{wasHidden:S}),b.el.style.getPropertyValue("--sf-color")!==v&&(b.el.style.setProperty("--sf-color",v),y.group.style.setProperty("--sf-color",v)),(b.number.textContent!==z.value||b.unit.textContent!==(z.unit?" "+z.unit:""))&&a.fitValues(h),h===4&&b.secondary.textContent!==u&&(x=!0),Dt(b.label,P),Dt(b.number,z.value),Dt(b.unit,z.unit?" "+z.unit:""),Dt(b.secondary,u),pe(b.secondary,"title",u),pe(b.icon,"icon",j),pe(y.group,"data-direction",k.direction),E&&a.updateMotion(y);let L=[...new Set([z.entity,C.entity].filter(Boolean))];b.sourceIds=L,b.sourceStates=L.map(T=>n.states?.[T]),No(b,n,t,L),pe(b.el,"aria-label",[P,z.value+(z.unit?" "+z.unit:""),u].filter(Boolean).join(" · ")),pe(b.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+P),$i(b.el,n,e.host,z.entity,w,""),$i(b.value,n,e.host,z.entity,w,"primary_");let F=$i(b.secondary,n,e.host,C.entity,w,"secondary_");b.secondary.classList.toggle("sf-detail",!!u&&F),u||pe(b.secondary,"tabindex",-1)}Me(a.host,n,t,ve(i)),pe(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),x&&a.draw(),a.drawn=!0}function Bi(e){Tn.get(e)?.dispose(),Tn.delete(e)}var Nt=new WeakMap,qn={action:"more-info"},To=en+bt+`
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
.color-control .graduated{padding-block-end:5px}
.graduated .hue-scale{margin:10px 0 0}
.hue-scale[data-unset] .knob{border-color:var(--secondary-text-color,#777);background:var(--surface)}
.group{padding:10px;display:grid;gap:8px;container-type:inline-size}
`;function Rt(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function In(e){let t=Nt.get(e);t&&(Nt.delete(e),t.delegated&&rn(e))}function gd(e,t){let n=Nt.get(e);if(n&&n.kind===t)return n;In(e);let i=m("style");i.textContent=To;let a=m("ha-card","equipment "+t);return e.replaceChildren(i,a),n={kind:t,card:a,root:e},Nt.set(e,n),n}function fd(e,t,n){let i=ve(t);e.badge??=m("span","badge-slot",e.card);let a=we(n,t,i);e.badge.replaceChildren(...a?[a]:[]),Me(e.card,n,t,i)}function hd(e,t,n){let i=Nt.get(e);if(i?.kind!=="animation"&&(In(e),i={kind:"animation",delegated:!0,root:e},Nt.set(e,i)),i.raw!==t){i.raw=t;let a=[...t.sub_buttons??[]];!a.length&&t.entity?.startsWith("switch.")&&a.push({entity:t.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,s)=>{i.animations[s]&&(a[s]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...t,controls:!1,sub_buttons:a}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=Fo(n,t)),an(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=m("style","",e),i.style.textContent=To),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let s=e.querySelector('[data-pin-index="'+(r+1)+'"]');s&&(s.setAttribute("aria-checked",String(a==="hue-animation-stop")),s.disabled=a==="hue-animation-disabled")})}function qo(e,t,n){let i=!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||e.entity?.startsWith("scene.")),a=!!e.selection_entity&&!!n?.states?.[e.selection_entity]&&n.states[e.selection_entity].state===(e.name??t?.attributes?.friendly_name)&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on");return{available:i,selected:a}}function bd(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function Io(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function Fo(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return Le(e,n,i);let a=e.states?.[n],r=a?.attributes?.brightness;if(t.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let s=(e.language||e.locale?.language||"").startsWith("fr");return a.state==="off"?s?"Éteinte":"Off":Number.isFinite(r)?Io(a)+" %":s?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?Le(e,n):e.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function xd(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function Oo(e,t,n){let i=m("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let a=t==="light"?K("mdi:lightbulb"):null;a&&i.append(a);let r=m("span","name",i),s=t==="light"?m("span","state",i):null;return{button:i,name:r,state:s,icon:a,mode:t}}function $o(e,t,n,i){let a=i.states?.[n.entity],{available:r,selected:s}=qo(n,a,i),o=n.name??a?.attributes?.friendly_name??n.entity??"";N(e.name,o),e.button.disabled=!r,e.button.setAttribute("aria-label",o);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",bd(n.palette)),e.button.setAttribute("aria-pressed",String(s)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:qn;else{e.state.hidden=n.show_state===!1,N(e.state,Fo(i,n));let c=pt(a,!1);e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let d=n.light_reading==="brightness"?a?.state==="on"?ie(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=ie(n.icon_color,c?"rgb("+c.join(",")+")":d),Ht(e.icon,!!c,i.themes?.darkMode),e.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:qn}oe(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function yd(e,t,n,i){e.card.setAttribute("role","group"),e.card.setAttribute("aria-label",n.name??Rt(i,"Scènes","Scenes"));let a=n.items??[],r=e.rows??=[];for(;r.length>a.length;)r.pop().button.remove();a.forEach((s,o)=>{let l=r[o];if(!l){l=r[o]=Oo(e.card,"scene",o+1),l.button.className="scene-choice";let c=m("span","swatch");c.setAttribute("aria-hidden","true"),l.button.prepend(c)}$o(l,t,{selection_entity:n.selection_entity,selection_light:n.selection_light,tap_action:n.tap_action,double_tap_action:n.double_tap_action,hold_action:n.hold_action??qn,...s},i)})}function Wo(e,t,n,i,a){return Jt(n,i,r=>{let s=e.config.entity,o=a(s,r);return o?ke(e.hass,t,s,o,n):!1})}function Di(e,t){return e.mode==="brightness"&&e.brightness_style==="graduated"&&e.entity?.startsWith("light.")&&ut(t)}function vd(e,t){let n=c=>`color-mix(in srgb,hsl(${c} 100% 50%) 90%,var(--ink))`,i=De(e.wrap,{intervals:20,markColor:c=>n(c*360)}),{input:a,scale:r}=i;r.classList.add("hue-scale"),a.dataset.pinIndex="3",i.setBounds(0,360,1);function s(c,d){r.toggleAttribute("data-unset",c==null),r.style.setProperty("--tone",n(c??0)),i.paint(c??0,c==null?Rt(e.hass,"Aucune teinte","No hue"):c+"°",d)}let o=(c,d)=>({action:"perform-action",perform_action:"light.turn_on",target:{entity_id:c},data:{hs_color:[d,100]}}),l=Wo(e,t,a,s,o);return a.addEventListener("pointerup",c=>{if(c.button!==0||a.disabled||!r.hasAttribute("data-unset"))return;let d=e.config.entity;ke(e.hass,t,d,o(d,0),a)!==!1&&s(0)}),(c,d)=>{let f=c.attributes.hs_color,p=c.state==="on"&&Number.isFinite(f?.[0])&&f[1]>0?Math.round(f[0]):null,x=p===0&&a.valueAsNumber===360?360:p;l(x,!["on","off"].includes(c.state),Rt(e.hass,"Teinte","Hue")+" · "+d)}}function wd(e,t,n,i){let a=m("div","brightness",e),r=m("div","brightness-header",a),s=m("button","preset-main",r),o=K("mdi:lightbulb");m("span","icon",s).append(o);let l=m("span","name",s),c=m("output","",s),d=m("button","switch",r);d.setAttribute("role","switch"),d.dataset.pinIndex="2",a.classList.toggle("graduated",n);let f=n?De(a,{intervals:20,majorEvery:5,labels:!0}):null,g=f?.input??m("input","solid",a);g.type="range",g.min="0",g.max="100",g.step="1",g.dataset.pinIndex="1";function p(h,b=!1){let y=h==null?"—":h+" %";f?f.paint(h??0,y,b):(b||(g.value=String(h??0)),g.style.setProperty("--brightness",g.value+"%"),g.setAttribute("aria-valuetext",y)),N(c,y)}let x={wrap:a,button:s,name:l,icon:o,power:d};return x.updateLevel=Wo(x,t,g,p,xd),i&&(x.updateHue=vd(x,t)),d.addEventListener("click",()=>{let h=x.config.entity,b=x.hass.states[h]?.state==="on";ke(x.hass,t,h,{action:"perform-action",perform_action:b?"light.turn_off":"light.turn_on",target:{entity_id:h}},d)}),x}function _d(e,t,n,i){e.hass=i,e.config=n;let a=i.states?.[n.entity],r=Io(a),{available:s}=qo(n,a,i),o=a?.attributes?.supported_color_modes,l=!s||!String(n.entity).startsWith("light.")||Array.isArray(o)&&o.length>0&&o.every(d=>d==="onoff"||d==="unknown");e.wrap.style.setProperty("--accent",ie(n.color)),e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let c=n.name??a?.attributes?.friendly_name??n.entity??"";N(e.name,c),e.power.hidden=n.show_power_switch!==!0,e.power.hidden||(e.power.disabled=!n.entity?.startsWith("light.")||!["on","off"].includes(a?.state),e.power.setAttribute("aria-checked",String(a?.state==="on")),e.power.setAttribute("aria-label",Rt(i,"Marche/arrêt","Power")+" · "+(a?.attributes?.friendly_name||c))),e.updateLevel(r,l,Rt(i,"Luminosité","Brightness")+" · "+c),e.updateHue?.(a,c),oe(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??qn})}function Bo(e,t,n){let i=t.mode||"light";if(i==="animation"){hd(e,t,n);return}let a=i==="brightness"&&t.brightness_style==="graduated",r=Di(t,n.states?.[t.entity]),s=gd(e,"hue-"+i+(a?" graduated-control":"")+(r?" color-control":"")),o=e.host;i==="brightness"?(s.control??=wd(s.card,o,a,r),_d(s.control,o,t,n)):i==="scene_grid"?yd(s,o,t,n):(s.tile??=Oo(s.card,i==="scene"?"scene":"light"),$o(s.tile,o,t,n)),fd(s,t,n)}var Fn=new WeakMap,Do=new WeakMap,Ro=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function Ri(e){return Array.isArray(e)?e.map(Ri):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,Ri(e[t])])):e}function kd(e,t,n){let i=new Map;for(let a of Array.isArray(e.rules)?e.rules:[]){if(!a||a.enabled===!1||!Ro(a.users,t)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:s,users:o,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let d=JSON.stringify(Ri(c));i.has(d)||i.set(d,c)}return i}function Vi(e,t){let n=Fn.get(e);n&&(Fn.delete(e),n.session?.remove(n,t))}function Vo(e){Vi(e,!1)}function Ho(e,t,n){let i=t?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,s=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!a||!s||!Ro(i.users,a)){Vi(e,!0);return}let o=Fn.get(e);if(o&&o.connection===s&&o.user===a&&o.admin===r&&o.options===i){o.config=t,o.hass=n;return}let l=kd(i,a,r),c=JSON.stringify([...l.keys()]);if(o&&o.connection===s&&o.user===a&&o.admin===r&&o.signature===c){Object.assign(o,{config:t,options:i,hass:n});return}Vi(e,!0);let d={host:e,hass:n,config:t,options:i,user:a,admin:r,connection:s,signature:c};if(Fn.set(e,d),!l.size)return;let f=Do.get(s);f||Do.set(s,f=new Map);let g=JSON.stringify([a,c]),p=f.get(g);if(!p){let x=e.ownerDocument?.defaultView||window;p=Fa(s,a,[...l.values()],x,()=>{f.get(g)===p&&f.delete(g)}),f.set(g,p)}d.session=p,p.add(d),p.start(d)}var zd={compact:an,square:Mr,thermostat:ja,cover:Qa,humidifier:ar,printer:br,gauge:kr,details:Sr,activities:Or,room:xo,panel:yo,header:Qr,navigation:eo,weather:_o,wind_rose:So,flow:jo,hue:Bo,schedule:Xa},Ad={compact:rn,thermostat:Ta,cover:er,humidifier:rr,printer:xr,activities:Fr,room:Cn,panel:Cn,header:zn,navigation:zn,weather:wo,wind_rose:Ao,flow:Bi,hue:In,schedule:Ya},Sd=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Cd(e,t){let n=["header","navigation"].includes(t)?Li(e):void 0,i=new Set([...ve(e),...Kt(e,n)]),a=new Set,r=!1;function s(o){if(!(!o||typeof o!="object")){o.condition==="location"&&(r=!0),o.condition==="screen"&&typeof o.media_query=="string"&&a.add(o.media_query);for(let[l,c]of Object.entries(o))["pin","reactions"].includes(l)||(Sd(c)?i.add(c):typeof c=="object"&&s(c))}}return s(e),{ids:[...i],queries:a,location:r}}var Hi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static async getConfigElement(){return await import("./ha-signature-editor.js?v=adc8b1a3b803ad0c"),document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return Zi(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;Qi(t,n),t=Yi(t,n),this._stop(),this._config=t,this._styles=[],this._fields=Vr(t,this._styles),this._watch=Cd(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;if(t==="compact"&&this._config?.compact_mode==="metrics")return 2;if(t==="humidifier")return this._config?.light_entity?4:2;if(t==="hue"&&this._config?.mode==="scene_grid")return Math.max(1,Math.ceil((this._config.items?.length??0)/2));if(t==="hue"&&this._config?.mode==="brightness")return Di(this._config,this._hass?.states?.[this._config.entity])?3:2;if(t==="printer"){let n=this._config??{},{pause:i,resume:a,stop:r}=$t(this._hass?.entities,n.entity);return 1+(n.camera_entity?4:0)+(n.progress_entity||n.remaining_time_entity||n.end_time_entity||n.layer_entity||n.total_layers_entity||n.stage_entity||n.filament_weight_entity?1:0)+(n.nozzle_entity||n.bed_entity||n.chamber_entity?2:0)+(n.variant==="combined"?4*Math.ceil((n.ams_tray_entities?.length??0)/4):Math.ceil((n.ams_tray_entities?.length??0)/2))+(n.pause_action||n.resume_action||n.stop_action||!n.camera_entity&&n.light_entity||i||a||r?1:0)+(n.sections?.length??0)}return t==="thermostat"?(this._config?.variant==="dial"?4:2)+(this._config?.mode_buttons?.length?1:0):t==="gauge"?4+(this._config?.sections?.length??0):t==="schedule"?9:t==="details"?1+(this._config?.sections?.length??0):t==="cover"?this._config?.variant==="illustrated"?4:2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return ea(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),Vo(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],Ad[this.constructor.kind]?.(this.shadowRoot),pi(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){this._stop(),this._connection=t.connection,this._templates=Hr(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()},t.entities),this._templateChanged=!0;let o=()=>{this._dirty=!0,this._schedule()};this._listeners.push(sa(this._config,t.connection,o));for(let l of this._watch.queries){let c=matchMedia(l);c.addEventListener("change",o),this._listeners.push(()=>c.removeEventListener("change",o))}}if(!r&&i?.entities!==t.entities&&this._templates.refreshPrecision?.(t.entities),Da(this,this._config,t),Ho(this,this._config,t),!r&&!a&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&mt(i,t)&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(o=>t.states[o]===i.states[o])&&(n!=="printer"||Object.values($t(t.entities,this._renderConfig?.entity)).every(o=>t.states[o]===i.states[o])))return;let s=Wr(this._styles,t);(this._templateChanged||s)&&(this._templateChanged=!1,this._renderConfig=this._fields.length||this._styles.length?structuredClone(this._templates.config):this._config,Br(this._renderConfig,this._styles),this._fields.length&&Gn(this._config,this._renderConfig)),this._last=t,zd[n](this.shadowRoot,this._renderConfig,t,this._config)}},Ko=window.customCards??=[],Uo=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,a]]of Object.entries(Bn)){let r=Dn(e);customElements.get(r)||customElements.define(r,class extends Hi{static kind=e}),Ko.some(s=>s.type===r)||Ko.push({type:r,get name(){return"Signature "+(Uo()?t:n)},get description(){return Uo()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
