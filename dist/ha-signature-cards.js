/*! Signature Cards v6.40.1 | GPL-3.0-only */
var is={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},Ut=new Map;function Ne(e,t,n=0){let i=e.locale?.number_format,a=i==="system"?void 0:is[i]??e.locale?.language??e.language,r=i!=="none",s=[a,r,n,t].join("|"),o=Ut.get(s);return o||(o=new Intl.NumberFormat(a,{minimumFractionDigits:n,maximumFractionDigits:t,useGrouping:r,signDisplay:"negative"}),Ut.size>=48&&Ut.clear(),Ut.set(s,o)),o}function Bn(e,t){let n=e.states?.[t]?.attributes,i=e.entities?.[t]?.display_precision??n?.display_precision??n?.suggested_display_precision;return Number.isInteger(i)&&i>=0&&i<=20?i:void 0}function je(e,t,n,i){let a=Bn(e,n);if(a!=null)return Ne(e,a,a).format(t);let r=Math.min(20,String(t).split(/[eE]/)[0].split(".")[1]?.length??0);return Ne(e,i??20,i==null?r:0).format(t)}var Yi={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function te(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(Yi,i)?`var(--${i}-color, ${Yi[i]})`:globalThis.CSS?.supports("color",n)?n:t}function V(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Qi(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,a=>a+a).join("")),t.match(/../g).map(a=>Number.parseInt(a,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}var Zi=new WeakMap;function as(e){let t=Zi.get(e);if(t&&t.source.length===e.length&&t.source.every((a,r)=>a.value===e[r]?.value&&a.color===e[r]?.color))return t.stops;let n=[],i=[];for(let a of e){let r=a?.value,s=a?.color;n.push({value:r,color:s});let o=V(r),l=Qi(s);o!==null&&l&&i.push({at:o,rgb:l})}return i.sort((a,r)=>a.at-r.at),Zi.set(e,{source:n,stops:i}),i}function rs(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=as(e.values);if(!n.length)return null;let i=V(t);if(i===null)return"var(--secondary-text-color, #888)";let a=s=>`rgb(${s.join(", ")})`,r=n[0];for(let s=1;s<n.length;s++){let o=n[s];if(i<=o.at){if(e.transition==="hard"||i<=r.at)return a(r.rgb);let l=(i-r.at)/(o.at-r.at);return a(r.rgb.map((c,d)=>Math.round(c+l*(o.rgb[d]-c))))}r=o}return a(r.rgb)}function ea(e,t){let n=t==="compact"||t==="hue"&&e.mode==="animation",i=e.icon_opacity_unavailable,a=i===.4||i==="0.4",r=n&&e.value_style==="button"&&e.value_background===!1,s=n&&e.secondary_swatch_attribute==="color"&&e.secondary_swatch_empty_attribute==="empty";if(!a&&!r&&!s&&!(n&&Object.hasOwn(e,"icon_rgb_outline")))return e;let o={...e};return a&&(o.dim_unavailable_icon??=!0,delete o.icon_opacity_unavailable),r&&(o.value_style="button_flat",delete o.value_background),s&&(o.show_spool_color??=!0,delete o.secondary_swatch_attribute,delete o.secondary_swatch_empty_attribute),n&&delete o.icon_rgb_outline,o}function We(e,t,n,i){let a=n.states?.[i],r=t.color_thresholds,o=n.states?.[r?.entity||i]?.state,l=rs(r,o),c=te(t.color),d=l||te(t.background||t.color);e.style.color=l||te(t.icon_color,c),e.style.backgroundColor=l&&r.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${d} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let f=!a||["unknown","unavailable"].includes(a.state),g=V(t.icon_opacity);i&&f&&(t.dim_unavailable_icon===!0?g=.4:t.dim_unavailable_icon==null&&(g=V(t.icon_opacity_unavailable)??g)),e.style.opacity=g===null?"":String(Math.max(0,Math.min(1,g)))}function ut(e){let t=e?.attributes?.supported_color_modes;return Array.isArray(t)&&t.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function pt(e,t=!0){let n=e?.attributes?.rgb_color;return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!t||ut(e))?n:void 0}function Rn(e,t){let n=r=>r.reduce((s,o,l)=>{let c=o/255,d=c<=.04045?c/12.92:((c+.055)/1.055)**2.4;return s+d*[.2126,.7152,.0722][l]},0),i=n(e);return(t==null?[255,28]:[t?28:255]).some(r=>{let s=n(e.map(o=>o*.16+r*.84));return(Math.max(i,s)+.05)/(Math.min(i,s)+.05)<3.05})}function Jt(e,t,n,i){let a=t&&Qi(e.style.color),r=!!(a&&Rn(a,n)),s=te(i,r?"var(--secondary-text-color,#5f6368)":"");e.style.stroke=s,e.style.strokeWidth=s?"1.5px":"",e.style.paintOrder=s?"stroke fill":"",e.toggleAttribute("data-low-contrast",r)}var Hn={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],schedule:["Planning","Schedule","Semaine de chauffage et détail des créneaux par jour.","Weekly heating schedule with daily time slots."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],gauge:["Jauge","Gauge","Mesure en lecture seule sur un cadran gradué.","Read-only measurement on a graduated dial."],details:["Détails","Details","Mesures et états en sections, avec des détails repliables.","Readings and states in sections, with collapsible details."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],printer:["Imprimante 3D","3D Printer","Caméra, progression, températures et filaments AMS.","Camera, progress, temperatures, and AMS filaments."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},Kn=e=>"signature-"+e.replaceAll("_","-"),os=new Map(Object.keys(Hn).map(e=>["custom:"+Kn(e),e])),Qe=e=>os.get(e?.type),Vn={thermostat:"climate",schedule:"schedule",cover:"cover",humidifier:"humidifier",printer:"sensor"},qe=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),at={temperature_entity:"room-temperature",humidity_entity:"room-humidity"};function ta(e,t){if(e=ea(e,t),t!=="room"||!Object.keys(at).some(i=>Object.hasOwn(e,i)))return e;let n={...e,sub_buttons:[...e.sub_buttons??[]]};for(let[i,a]of Object.entries(at))qe(e[i])&&!n.sub_buttons.some(r=>String(r?.css_class??"").split(/\s+/).includes(a))&&n.sub_buttons.push({entity:e[i],css_class:a}),delete n[i];return n}function na(e,t,n=[],i=[]){let a=t?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(qe),s=c=>r.find(d=>d.startsWith(c+".")),o=c=>r.find(d=>a[d]?.attributes?.device_class===c),l=c=>c?{entity:c}:{};if(e==="printer")return l(r.find(c=>c.startsWith("sensor.")&&/_print_status$/.test(c)));if(Vn[e])return l(s(Vn[e]));switch(e){case"compact":return l(n.find(qe)??s("sensor")??r[0]);case"gauge":return l(r.find(c=>{let d=a[c]?.state;return typeof d=="string"&&d.trim()&&Number.isFinite(Number(d))})??s("sensor")??r[0]);case"details":{let c=s("sensor")??r[0];return c?{sections:[{items:[{entity:c}]}]}:{}}case"square":case"panel":return l(s("sensor")??r[0]);case"room":{let c=[];for(let d of["temperature","humidity"]){let f=o(d);f&&c.push({entity:f,css_class:at[d+"_entity"]})}return{sub_buttons:c}}case"activities":{let c=s("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(s("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=o("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(s("light"))}}function ss(e){return e?.entity?qe(e.entity):!!(e?.name&&e.tap_action)}function ia(e,t=Qe(e)){let n=Qe(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!qe(e.entity))throw Error("Signature Cards: invalid entity.");let i=Vn[n];if(i&&e.entity&&!e.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="humidifier"&&e.light_entity&&(!qe(e.light_entity)||!e.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(n==="printer"){for(let[a,r]of[["camera_entity",/^(camera|image)\.[a-z0-9_]+$/],["light_entity",/^light\.[a-z0-9_]+$/]])if(e[a]&&!r.test(e[a]))throw Error(`Signature Cards: invalid printer ${a}.`);if(e.ams_tray_entities!=null&&(!Array.isArray(e.ams_tray_entities)||!e.ams_tray_entities.every(qe)))throw Error("Signature Cards: AMS trays must be a list of entities.")}if(["thermostat","cover"].includes(n)&&e.automation_entity&&!qe(e.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(["schedule","thermostat"].includes(n)&&e.profiles_entity&&(!qe(e.profiles_entity)||!e.profiles_entity.startsWith("input_text.")))throw Error("Signature Cards: optional input_text profiles entity expected.");if(n==="schedule"&&e.climate_entity&&(!qe(e.climate_entity)||!e.climate_entity.startsWith("climate.")))throw Error("Signature Cards: optional climate entity expected.");if(n==="thermostat"){if(e.schedule_entity&&(!qe(e.schedule_entity)||!e.schedule_entity.startsWith("schedule.")))throw Error("Signature Cards: optional schedule entity expected.");if(e.mode_entity&&!qe(e.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(e.climate_controls!=null&&typeof e.climate_controls!="boolean")throw Error("Signature Cards: climate controls must be a boolean.");if(e.mode_buttons!=null&&(!Array.isArray(e.mode_buttons)||e.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(n==="gauge"){let{min:a=0,max:r=100,information:s,badge:o}=e;if(!Number.isFinite(a)||!Number.isFinite(r)||r<=a||!Number.isFinite(r-a))throw Error("Signature Cards: gauge bounds must be finite numbers, with the maximum greater than the minimum.");if(s!=null&&(!Array.isArray(s)||s.length>3||s.some(l=>!qe(l?.entity))))throw Error("Signature Cards: a gauge accepts up to three secondary readings with an entity.");if(o?.entity&&!qe(o.entity))throw Error("Signature Cards: invalid gauge badge entity.")}if(["gauge","details","printer"].includes(n)&&e.sections!=null&&(!Array.isArray(e.sections)||e.sections.some(a=>!Array.isArray(a?.items)||a.collapsible&&!a.name||a.items.some(r=>!ss(r)))))throw Error("Signature Cards: sections require reading entities or named actions.");if(e.range){let{entity:a,min:r,max:s,step:o=1,end_value:l}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,s,o].every(Number.isFinite)||o<=0||r>=s||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((s-r)/o)))throw Error("Signature Cards: invalid range control.")}if(n==="hue"&&e.mode==="scene_grid"&&e.items!=null&&(!Array.isArray(e.items)||e.items.some(a=>!/^scene\.[a-z0-9_]+$/.test(a?.entity))))throw Error("Signature Cards: each Hue grid item needs a scene entity.");if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(a=>!qe(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function aa(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(e)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:["gauge","details","printer"].includes(e)?{columns:12,rows:"auto",min_columns:4,min_rows:1}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:e==="panel"&&t.variant==="room_header"&&!t.entity?.startsWith("media_player.")?{columns:"full",rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.compact_mode==="metrics"||t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||e==="activities"||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var ls=/^[a-z0-9_]+\.[a-z0-9_]+$/,cs=/^(entity|entity_id|entities|entity_ids|primary|secondary|value_secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,ds={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},ra={unavailable:{icon:"mdi:help-network-outline",color:"red"},connectivity:{icon:"mdi:lan-disconnect",color:"orange"},unifi:{icon:"mdi:router-wireless",color:"teal"},battery:{icon:"mdi:battery-low",color:"amber"},execution_errors:{icon:"mdi:script-text-outline",color:"purple"},flapping:{icon:"mdi:pulse",color:"pink"},update_available:{icon:"mdi:update",color:"blue"},coherence:{icon:"mdi:check-network-outline",color:"red"},rule:{icon:"mdi:format-list-checks",color:"red"},alert:{icon:"mdi:alert-circle",color:"red"}},us={icon:"mdi:clock-outline",color:"orange"},Jn="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",Gn=new WeakMap,oa=new WeakMap,Un=new WeakMap;function Yn(e){return typeof e=="string"&&ls.test(e)}function ve(e){if(!e||typeof e!="object")return[];let t=Gn.get(e);if(t)return t;let n=new Set;function i(r){Yn(r)&&n.add(r)}function a(r,s){if(typeof r=="string"){if(cs.test(s)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let o of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(o[1]);for(let o of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(o[1])}}else if(Array.isArray(r))for(let o of r)a(o,s);else if(r&&typeof r=="object")for(let[o,l]of Object.entries(r))if(o==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(o)||a(l,o)}return i(e.entity),a(e,""),t=Object.freeze([...n]),Gn.set(e,t),t}function Xn(e,t){let n=e?.sensors?.[t];return Yn(n)?n:ds[t]}function qt(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function Xt(e,t){let n=e?.alert_manager,i=Qe(e),a=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),r=a?a.map(o=>qt(n,o?.alert_manager)):[];(!a||i==="header")&&r.push(n);let s=new Set;for(let o of r)o!==!1&&(s.add(Xn(o,"active")),s.add(Xn(o,"pending")));return[...s]}var sa={records:new Map,truncated:!1};function ps(e,t,n){let i=t.states?.[n],a=e.get(n);if(!i)return e.delete(n),sa;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return e.delete(n),sa;let s=i.attributes?.alerts_revision;if(s!=null&&a?.revision===s&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let o=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let f of l){if(typeof f?.id!="string"||!Yn(f.entity_id))continue;let[g,p]=f.id.split(":");if(!g||!p)continue;let x=g==="rule"?null:g,b={id:f.id,pack:x,rule:x?null:p},h=o.get(f.entity_id);h?h.push(b):o.set(f.entity_id,[b])}let c=Number(i.attributes?.alerts_omitted)>0,d={records:o,truncated:c};return e.set(n,{source:i,revision:s,count:r,index:d}),d}function Gt(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function ms(e,t,n,i){let a=Gt(n?.entities,t);if(a?.exclude===!0)return null;let r=null;for(let c of e){if(Array.isArray(a?.exclude)&&a.exclude.includes(c.pack??c.rule))continue;let d,f;if(c.pack){if(!Object.hasOwn(n?.packs||{},c.pack)&&!Object.hasOwn(a?.packs||{},c.pack))continue;d=Gt(n?.packs,c.pack),f=Gt(a?.packs,c.pack)}let g=[f,a,d,n];i==="pending"&&g.find(p=>p?.ignore_pending!=null)?.ignore_pending===!0||(!r||c.id<r.record.id)&&(r={record:c,policies:g})}if(!r)return null;let s=i==="pending"?us:Gt(ra,r.record.pack??"rule")??ra.alert,o=s.icon,l=s.color==="red"?"var(--red-color, var(--error-color, #f44336))":te(s.color);for(let c of r.policies.reverse()){l=te(c?.colors?.[i],l);let d=c?.icons?.[i];typeof d=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(d)&&(o=d)}return{id:r.record.id,entity:t,state:i,icon:o,color:l}}function Yt(e,t,n=ve(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let a=e.connection||e,r=oa.get(a);r||oa.set(a,r=new Map);let s=!1;for(let o of["active","pending"]){let l=ps(r,e,Xn(i,o));s||=l.truncated;for(let c of n){let d=l.records.get(c);if(!d)continue;let f=ms(d,c,i,o);if(f)return{...f,truncated:s}}}return null}function we(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=Yt(e,t,n);if(!i)return null;let a=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",s=document.createElement("span");s.className="signature-alert-badge",s.setAttribute("data-am-state",i.state),s.setAttribute("role","img"),s.setAttribute("aria-label",r),s.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,s.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",s.style.background=`var(--signature-alert-badge-background, ${Jn})`,s.style.boxShadow=`0 0 0 2px ${Jn}`,s.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let o=document.createElement("ha-icon");return o.setAttribute("icon",i.icon),o.setAttribute("aria-hidden","true"),o.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",s.append(o),s}function Me(e,t,n,i){let a=n?.alert_manager?.color_card===!0?Yt(t,n,i):null,r=Un.get(e);if(!a){r&&e.style.backgroundColor===r.applied&&(e.style.backgroundColor=r.original),Un.delete(e);return}let s=r&&e.style.backgroundColor===r.applied?r.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${Jn})`,Un.set(e,{original:s,applied:e.style.backgroundColor})}function Zn(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(Gn.set(t,Object.freeze([...new Set([...ve(e),...ve(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>Zn(n,t.items?.[i])))}function Le(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":e.formatEntityAttributeValue?.(i,n)??String(a)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function H(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function rt(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function la(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return H(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=e,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}var ca=new WeakMap;function Fe(e,t,n,i){let a=t.states?.[n],r=i.illustration||i.image,s=ca.get(e),o=[n,i.icon,!!a,a?.attributes?.icon,a?.attributes?.entity_picture,t.themes?.darkMode,typeof r=="object"?JSON.stringify(r):r];if(!s||o.some((c,d)=>c!==s.key[d])){let c=fs(t,n,i);return s?s.element.replaceWith(c):e.append(c),ca.set(e,{key:o,element:c}),c}let{element:l}=s;return l.localName==="ha-state-icon"&&(l.hass=t,l.stateObj=a),l}function fs(e,t,n){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=e?.themes?.darkMode,s=r==null?null:r?a.image_dark:a.image_light,o=e?.states?.[t]?.attributes.entity_picture,l=a.media_artwork===!0&&rt(o),c=l||rt(s)||rt(a.image)||!i&&!n.icon&&rt(o);if(!c)return la(e,t,n);let d=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),f=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),g=r?a.index_dark??a.index:a.index,p=Number(g??0),x=!l&&(d>1||f>1);if(x&&(!Number.isInteger(p)||p<0||p>=f*d||g==="")){let v=document.createElement("span");return v.dataset.artwork="empty",v.setAttribute("aria-hidden","true"),v}let b=document.createElement("img");b.alt="",b.draggable=!1,b.decoding="async";let h=document.createElement("span");if(h.dataset.artwork=x?"atlas":"image",h.setAttribute("aria-hidden","true"),h.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",b.addEventListener("error",()=>h.replaceChildren(la(e,t,n)),{once:!0}),x){let v=(w,_)=>_===1?0:Math.max(-50,Math.min(50,Number(w)||0));b.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(b.style,{width:d*100+"%",height:f*100+"%",left:-(p%d*100+v(a.offset_x,d))+"%",top:-(Math.floor(p/d)*100+v(r?a.offset_y_dark??a.offset_y:a.offset_y,f))+"%"})}else b.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return b.src=c,h.append(b),h}function _e(e,t,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===t?a:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var Qn=new WeakMap;function se(e,t,n,i,a={}){let r=Qn.get(e);if(r){Object.assign(r,{hass:t,host:n,entityId:i,config:a});return}let s={hass:t,host:n,entityId:i,config:a};Qn.set(e,s);let o,l,c,d=!1,f=!1,g=h=>{let v=s.config[h+"_action"];return v&&v!=="none"&&v.action!=="none"},p=h=>{e.isConnected&&!e.disabled&&_e(s.hass,s.host,s.entityId,s.config[h+"_action"],e)},x=h=>{for(let v of h.composedPath()){if(v===e)break;if(v?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||Qn.has(v))return!0}return!1},b=()=>{clearTimeout(o),c=null};e.addEventListener("pointerdown",h=>{x(h)||h.button!==0||h.isPrimary===!1||(b(),f=d=!1,c=[h.clientX,h.clientY],g("hold")&&(o=setTimeout(()=>{clearTimeout(l),l=null,d=!0,p("hold")},500)))}),e.addEventListener("pointermove",h=>{c&&Math.hypot(h.clientX-c[0],h.clientY-c[1])>8&&(f=!0,b())});for(let h of["pointercancel","pointerleave"])e.addEventListener(h,()=>{c&&(f=!0),b()});e.addEventListener("pointerup",b),e.addEventListener("contextmenu",h=>{!x(h)&&g("hold")&&h.preventDefault()}),e.addEventListener("click",h=>{if(!x(h)){if(h.stopPropagation(),d||f){d=f=!1;return}if(!g("double_tap")||h.detail===0){p("tap");return}l!=null?(clearTimeout(l),l=null,p("double_tap")):l=setTimeout(()=>{l=null,p("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",h=>{!x(h)&&!h.repeat&&(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),h.stopPropagation(),p("tap"))}))}var gs=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function mt(e,t){return e.formatEntityStateToParts===t.formatEntityStateToParts&&e.formatEntityState===t.formatEntityState&&e.formatEntityAttributeValueToParts===t.formatEntityAttributeValueToParts&&e.formatEntityAttributeValue===t.formatEntityAttributeValue}function Se(e,t,n){let i=e.states?.[t],a=n?i?.attributes?.[n]:i?.state,s=V(a)!==null;if(s){let f=n?e.formatEntityAttributeValueToParts?.(i,n):e.formatEntityStateToParts?.(i);if(f){let g=f.map(b=>b.value).join(""),p=f.find(b=>b.type==="unit")?.value??"",x=p?f.filter(b=>b.type!=="unit").map(b=>b.value).join("").trim():g;return{text:g,value:x,unit:p,numeric:s}}}let o=s&&!n?String(i?.attributes?.unit_of_measurement??""):"";if(s&&!(n?e.formatEntityAttributeValue:e.formatEntityState)){let f=je(e,a,n?void 0:t);return{value:f,unit:o,text:o?`${f} ${o}`:f,numeric:s}}let l=String(Le(e,t,n)??"—"),c=o&&l.endsWith(o)?l.slice(0,-o.length).trimEnd():l,d=o&&!l.endsWith(o)?`${l} ${o}`:l;return{value:c,unit:o,text:d,numeric:s}}function et(e,t,n){let i=Se(e,t,n.attribute);return n.numeric_only&&!i.numeric?"—":i.text}function Ve(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let r=String(t);return gs.test(r)?{text:Se(e,r).text,entity:r}:{text:r}}let i=t.entity||n;return{text:t.text==null?Se(e,i).text:String(t.text),entity:i}}function hs(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let a=typeof i=="string"&&e.states?.[i];return a?[i,a.state]:[i]})}function ei(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var bs=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function da(e){return typeof e?.condition=="string"&&(!bs.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function ua(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:d,...f}=e;return d.length&&(f.weekday=d),f}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:a,...r}=e,s=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=d=>({...r,entity_id:d,value_template:l});return Array.isArray(s)?{condition:"or",conditions:s.map(c)}:c(s)}function xs(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function ys(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function ti(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let a=t.condition??"state";if(da(t))return i?i(t):vs(e.connection,t,n);if(["and","or","not"].includes(a)){if(!Array.isArray(t.conditions))return;let s=t.conditions.filter(l=>l?.enabled!==!1).map(l=>ti(e,l,n,i));if(a==="and")return xs(s);let o=ys(s);return a==="not"&&o!==void 0?!o:o}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(a==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(a==="location"){let s=e.user?.id,o=s&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===s);return!!o&&Array.isArray(t.locations)&&t.locations.includes(o.state)}let r=t.entity??t.entity_id??n;if(a==="state"){if(typeof r!="string")return;let s=e.states?.[r],o=s&&t.attribute?s.attributes?.[t.attribute]:s?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=hs(e,t.state??t.state_not).some(c=>o!=null&&c!=null&&String(o)===String(c));return t.state!=null?l:!l}if(a==="numeric_state"){if(t.above==null&&t.below==null)return;let s=t.below==null?1/0:ei(e,t.below),o=t.above==null?-1/0:ei(e,t.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=e.states?.[l],d=ei(e,t.attribute?c?.attributes?.[t.attribute]:c?.state);return Number.isFinite(d)&&d>o&&d<s})}}function De(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(a=>ti(e,a,n,i)===!0):typeof t=="object"&&ti(e,t,n,i)===!0}var ni=new WeakMap;function vs(e,t,n){return ni.get(e)?.get(JSON.stringify(ua(t,n)))?.result}function pa(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=ni.get(t);i||ni.set(t,i=new Map);let a=new Set;function r(o,l){if(!o||typeof o!="object"||o.enabled===!1)return;if(Array.isArray(o)){o.forEach(g=>r(g,l));return}if(!da(o)){r(o.conditions,l);return}let c=ua(o,l),d=JSON.stringify(c);if(a.has(d))return;a.add(d);let f=i.get(d);f||(f={listeners:new Set},i.set(d,f),f.subscription=Promise.resolve().then(()=>t.subscribeMessage(g=>{let p=typeof g.result=="boolean"?g.result:void 0;if(f.result!==p){f.result=p;for(let x of f.listeners)x()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),f.listeners.add(n)}function s(o,l){if(!o||typeof o!="object")return;if(Array.isArray(o)){o.forEach(d=>s(d,l));return}let c=o.entity||l;r(o.visibility,c)}for(let o of["sub_buttons","information","items"])s(e[o],e.entity);return()=>{for(let o of a){let l=i.get(o);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(o),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function m(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function N(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function ot(e,t,n,i=/\*\*([^*\n]+)\*\*/g){let a=String(t??"");if(!(e._secondaryText===a&&e._secondaryBold===n)){if(e._secondaryText=a,e._secondaryBold=n,!n||!a.includes("**")){e.textContent=a;return}e.replaceChildren(...a.split(i).map((r,s)=>{if(s%2===0)return document.createTextNode(r);let o=m("strong");return o.textContent=r,o}))}}function st(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var ft=`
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
`,ws=e=>e;function _s(e,t=m("button","select-face")){let n=!t.firstChild,i=n?m("span","selector-icon",t):null,a=n?m("span","caption",t):null,r=H("mdi:chevron-down");r.className="chevron",t.append(r),t.slot="trigger";let s=m("div","sub selector"),o=m("ha-dropdown","selector-dropdown",s);o.setAttribute("placement","bottom-end"),o.append(t);let l=m("select","selector-fallback",s),c=[],d,f,g,p=[],x;function b(v,w){l.disabled||v===g||!c.includes(v)||e(v,w)}o.addEventListener("wa-select",v=>b(v.detail?.item?.value,t)),l.addEventListener("change",()=>{let v=l.value;l.value=g,b(v,l)});function h({values:v,value:w,label:_,caption:S,glyph:k,disabled:A=!1,optionLabel:E=ws}){c=v;let u=JSON.stringify(c);if(u!==d||E!==f){for(let P of p)P.remove();p=c.map(P=>{let y=m("ha-dropdown-item");return y.setAttribute("value",P),N(y,E(P)),y}),o.append(...p),l.replaceChildren(...c.map(P=>new Option(E(P),P))),d=u,f=E}g=w,l.value=g;for(let P of p)P.toggleAttribute("selected",P.getAttribute("value")===g);l.disabled=t.disabled=A||!c.length,l.disabled&&o.open&&(o.open=!1),l.setAttribute("aria-label",_),t.setAttribute("aria-label",_),t.title=_,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(N(a,S),k!==x&&(i.replaceChildren(...k?[H(k)]:[]),x=k),i.hidden=!k)}return{el:s,face:t,chevron:r,select:l,update:h}}function tt(e,t,n){let i,a=_s((r,s)=>{let{hass:o,id:l,domain:c,media:d}=i;_e(o,e,l,{action:"perform-action",perform_action:c+(d?".select_source":".select_option"),target:{entity_id:l},data:d?{source:r}:{option:r}},s)},t);return{...a,update(r,s,o,l=!1,c={}){let d=s?.split(".")[0],f=d==="media_player",g=r.states?.[s],p=g?.attributes?.[f?"source_list":"options"],x=Array.isArray(p)?p:[],b=(f?g?.attributes?.source:g?.state)??"",h=o||g?.attributes?.friendly_name||s||"—",v=n?x.includes(b)?n(b):"—":f?b:g&&Le(r,s);i={hass:r,id:s,domain:d,media:f},a.update({values:x,value:b,label:h,optionLabel:n,caption:c.show_state===!1?c.name:v||c.name||h,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(d)||["unknown","unavailable"].includes(g?.state)})}}}function Be(e,{intervals:t=10,majorEvery:n=5,labels:i=!1,markColor:a}={}){let r=m("div","scale",e),s=m("div","ticks",r);s.setAttribute("aria-hidden","true");let o=m("div","graduations",s),l=i&&m("div","ruler-labels",r);l&&l.setAttribute("aria-hidden","true");let c=Array.from({length:t+1},(f,g)=>{let p=m("span","mark",o),x=g/t;p.style.setProperty("--mark",x*100+"%"),a&&(p.style.backgroundColor=a(x));let b=typeof i=="function"?i(g):g%n===0?x*100:null;if(p.toggleAttribute("data-major",b!=null),l&&b!=null){let h=m("span","",l);h.textContent=String(b),h.style.insetInlineStart=x*100+"%",x>0&&x<1&&Math.min(x,1-x)<.1&&(p.dataset.nearEdge=h.dataset.nearEdge="")}return p});m("span","knob",s);let d=m("input","ruler",r);return d.type="range",{scale:r,input:d,setBounds(f,g,p){d.min=String(f),d.max=String(g),d.step=String(p)},paint(f,g,p){p||(d.value=String(f));let x=Number(d.min),b=Number(d.max),h=Math.min(1,Math.max(0,(f-x)/(b-x)));r.style.setProperty("--position",h*100+"%"),a||c.forEach((v,w)=>v.toggleAttribute("data-reached",w/t<=h)),d.setAttribute("aria-valuetext",g)}}}function Zt(e,t,n){let i=!1,a=!1,r,s=()=>{i&&(i=!1,a=!1,t(r))};return e.addEventListener("pointerdown",()=>{i=!0,a=!1}),e.addEventListener("pointercancel",s),e.addEventListener("blur",s),e.addEventListener("pointerup",()=>{i=!1}),e.addEventListener("input",()=>{e.disabled||(i=!0,a=!0,t(e.valueAsNumber,!0))}),e.addEventListener("change",()=>{i=!1,!(e.disabled||!a)&&(a=!1,n(e.valueAsNumber)===!1&&t(r))}),(o,l,c)=>{r=o,e.disabled=l,e.setAttribute("aria-label",c),l&&(i=a=!1),i||t(o)}}function ma(e,t,n){let{powerButton:i,previous:a,play:r,next:s,mute:o,down:l,up:c}=t,d=m("div","media-keys",e),f=m("button","volume-toggle",d);f.type="button";let g=H("mdi:volume-high");f.append(g),r.classList.add("playback"),d.append(i,a,r,s);let p=m("div","media-volume graduated",e);p.id="media-volume",f.setAttribute("aria-controls",p.id);let x=H("mdi:volume-high");p.append(o,x,l,c);let b=Be(p,{intervals:12,majorEvery:3});b.setBounds(0,100,1);let h=m("output","",p),v=Zt(b.input,(A,E)=>{let u=A==null?"—":A+" %";b.paint(A??0,u,E),N(h,u)},A=>n("volume_set",{volume_level:A/100},b.input)),w=!1,_;function S(){let{active:A,slider:E,level:u,disabled:P,translate:y}=_;p.hidden=!A&&!w||!E&&l.hidden,f.setAttribute("aria-expanded",String(w)),f.title=w?y("Masquer le volume","Hide volume"):y("Afficher le volume","Show volume"),f.setAttribute("aria-label",f.title);let j=u==null?null:Math.max(0,Math.min(100,Math.round(u*100)));v(j,P||!E||u==null||p.hidden,"Volume")}f.addEventListener("click",()=>{w=!w,S()}),d.addEventListener("keydown",k),p.addEventListener("keydown",k);function k(A){A.key==="Escape"&&w&&(A.stopPropagation(),w=!1,S(),f.focus())}return{update(A){_=A;let{active:E,disabled:u,slider:P}=_,y=P||!l.hidden;!y&&!o.hidden&&o.parentNode!==d&&d.prepend(o),y&&o.parentNode!==p&&p.prepend(o),f.hidden=E||!y,f.disabled=u,(f.hidden||u)&&(w=!1),g.icon=!o.hidden&&o.getAttribute("aria-pressed")==="true"?"mdi:volume-off":"mdi:volume-high",x.hidden=!o.hidden||!P,b.scale.hidden=h.hidden=!P,d.hidden=![...d.children].some(j=>!j.hidden),S()}}}function Ot(e){return e==="playing"||e==="buffering"}function Qt(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(a),s=Math.min(i??1/0,n.media_position+(r?Math.max(0,t-a)/1e3:0));return{position:Math.floor(s),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||s<i)}}function Ge(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var Ft=new Map,It=new Set,lt,ii;function ai(){It.size&&!document.hidden?ii??=setInterval(ga,1e3):(clearInterval(ii),ii=void 0)}function ga(){if(!document.hidden)for(let e of It)Ft.get(e)?.()}function fa(){ga(),ai()}function en(e,t){return lt||(lt=new IntersectionObserver((n,i)=>{if(i===lt){for(let{target:a,isIntersecting:r,intersectionRect:s}of n){let o=Ft.get(a);o&&(r&&s.width>0&&s.height>0?(It.add(a),document.hidden||o()):It.delete(a))}ai()}},{threshold:Number.EPSILON}),document.addEventListener("visibilitychange",fa)),Ft.set(e,t),lt.observe(e),()=>{Ft.delete(e),It.delete(e),lt.unobserve(e),Ft.size||(lt.disconnect(),lt=void 0,document.removeEventListener("visibilitychange",fa)),ai()}}var ks=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),zs={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function $t(e){let t=e.entity?.split(".")[0],n=zs[t]||(ks.has(t)?"toggle":"none");return e.controls===!1?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":e.controls?e.controls===n?n:"none":n}function oi(e,t="°C"){if(!tn(e))return null;let n=e.attributes;return li(e,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(t==="°F"?1:.5))}function As(e,t=!1,n="°C"){let i=e?.attributes||{},a=t?oi(e,n):li(e,e?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function si(e){let t=e?.attributes||{};return li(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function li(e,t,n,i,a){let[r,s,o,l]=[t,n,i,a].map(V);if([r,s,o,l].includes(null)||l<=0||s>o||["unavailable","unknown"].includes(e?.state))return null;let c=d=>Math.min(o,Math.max(s,Number((r+d*l).toFixed(10))));return{value:r,min:s,max:o,step:l,down:c(-1),up:c(1)}}function tn(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function gt(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function ht(e,t){e.setAttribute("aria-label",t),e.title=t}function ri(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function Ue(e,t){return!!((e?.attributes?.supported_features||0)&t)}function nn(e,t,n){let i=t.entity,a=i?.split(".")[0],r=$t(t),s=[],o,l,c,d,f,g=()=>_e(o,n,i,{action:"more-info"}),p=(h,v={},w)=>_e(o,n,i,{action:"perform-action",perform_action:`${a}.${h}`,target:{entity_id:i},data:v},w),x=(h,v=t)=>{t=v,o=h,l=o.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let w of s)w();e.hidden=![...e.children].some(w=>!w.hidden)};function b(h,v,w,_,S,k){let A=ri(e);return A.append(H(h)),A.addEventListener("click",_),s.push(()=>{ht(A,gt(o,v,w)),A.hidden=k?!k():!1,A.disabled=c||(S?!S():!1)}),A}if(r==="toggle"){let h=ri(e,"switch");h.setAttribute("role","switch"),h.addEventListener("click",()=>_e(o,n,i,{action:"toggle"})),s.push(()=>{ht(h,l?.attributes?.friendly_name||t.name||i),h.setAttribute("aria-checked",String(l?.state==="on")),h.disabled=c})}else if(["number","climate","humidity"].includes(r)){let S=function(E){if(d||!f||f[E]===f.value)return;d={before:f.value,timer:setTimeout(()=>{d=void 0,x(o)},5e3)};let u=f[E];x(o),p(`set_${w}`,{[w]:u})},h=r==="climate",v=r==="humidity",w=h?"temperature":v?"humidity":"value",_=()=>v?"%":h?o.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;s.push(()=>{f=v?si(l):As(l,h,_()),d&&d.before!==f?.value&&(clearTimeout(d.timer),d=void 0)});let k=()=>v?l?.attributes?.humidity!=null:!h||tn(l);b("mdi:minus","Diminuer","Decrease",()=>S("down"),()=>f&&f.down!==f.value&&!d,k);let A=ri(e);A.addEventListener("click",g),s.push(()=>{A.hidden=!k();let E=f?.value;A.textContent=E==null?"—":!h&&!v?je(o,l.state,i)+(_()?" "+_():""):`${Ne(o,10).format(E)}${_()?` ${_()}`:""}`,ht(A,`${gt(o,"Détails","Details")} · ${A.textContent}`)}),b("mdi:plus","Augmenter","Increase",()=>S("up"),()=>f&&f.up!==f.value&&!d,k)}else if(r==="cover"){let v=function(w){if(l?.attributes?.assumed_state)return!0;let _=V(l?.attributes?.current_position);return w?l?.state!=="opening"&&(_===null?l?.state!=="open":_<100):l?.state!=="closing"&&(_===null?l?.state!=="closed":_>0)},h=w=>Ue(l,w);b("mdi:chevron-up","Ouvrir","Open",()=>p("open_cover"),()=>v(!0),()=>h(1)),b("mdi:stop","Arrêter","Stop",()=>p("stop_cover"),null,()=>h(8)),b("mdi:chevron-down","Fermer","Close",()=>p("close_cover"),()=>v(!1),()=>h(2))}else if(r==="media"){let h=()=>Ot(l?.state),v=()=>["off","standby"].includes(l?.state),w=()=>v()?"turn_on":"turn_off",_=b("mdi:power","Marche / arrêt","Power",()=>p(w()),null,()=>!t.hide?.power_button&&Ue(l,v()?128:256)),S=b("mdi:skip-previous","Précédent","Previous",()=>p("media_previous_track"),()=>!v(),()=>!t.hide?.previous_button&&Ue(l,16)),k=b("mdi:skip-next","Suivant","Next",()=>p("media_next_track"),()=>!v(),()=>!t.hide?.next_button&&Ue(l,32)),A=()=>h()?Ue(l,1)?"media_pause":"media_stop":"media_play",E=b("mdi:play","Lecture","Play",()=>p(A()),()=>!v(),()=>!t.hide?.play_pause_button&&Ue(l,h()?4097:16384));s.push(()=>{let z=A(),L={media_pause:"pause",media_stop:"stop",media_play:"play"}[z];E.firstChild.icon=`mdi:${L}`;let M=z==="media_stop"?gt(o,"Arrêter","Stop"):h()?"Pause":gt(o,"Lecture","Play");ht(E,M)});let u=b("mdi:volume-high","Couper le son","Mute",()=>p("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!v(),()=>!t.hide?.volume_button&&Ue(l,8));s.push(()=>{let z=l?.attributes?.is_volume_muted===!0;u.firstChild.icon=z?"mdi:volume-off":"mdi:volume-high",u.setAttribute("aria-pressed",String(z)),z&&ht(u,gt(o,"Rétablir le son","Unmute"))});let P=()=>!t.hide?.volume_button&&Ue(l,1024)&&!Ue(l,4),y=b("mdi:volume-minus","Baisser le volume","Volume down",()=>p("volume_down"),()=>!v(),P),j=b("mdi:volume-plus","Monter le volume","Volume up",()=>p("volume_up"),()=>!v(),P);if(t.adaptiveMedia){let z=ma(e,{powerButton:_,previous:S,play:E,next:k,mute:u,down:y,up:j},p);s.push(()=>z.update({active:t.mediaActive,disabled:c||v(),slider:!t.hide?.volume_button&&Ue(l,4),level:V(l?.attributes?.volume_level),translate:(L,M)=>gt(o,L,M)}))}else{let z=document.createElement("input");z.type="range",z.min="0",z.max="100",z.step="1",e.append(z),z.addEventListener("change",()=>{p("volume_set",{volume_level:Number(z.value)/100})===!1&&(z.value=String(Math.round((V(l?.attributes.volume_level)??0)*100)))}),s.push(()=>{let L=V(l?.attributes?.volume_level);z.hidden=t.hide?.volume_button===!0||!Ue(l,4),z.disabled=c||v()||L===null,z.matches(":active")||(z.value=String(Math.round((L??0)*100))),ht(z,"Volume"),z.setAttribute("aria-valuetext",`${z.value} %`)})}}else if(r==="select"){let h=tt(n);e.append(h.el),s.push(()=>h.update(o,i,t.name,c,{...t,show_state:!0}))}return{update:x,dispose(){clearTimeout(d?.timer)}}}function Ss(e,{min:t,max:n,step:i=1,end_value:a}){let r=a==null?n:n+i,s=(r-t)/i,o=Number.isInteger(s)&&s>0&&s<=40?s:20,l=(r-t)/o,c=Math.max(1,Math.round(o/4)),d=Math.round(t/l);return Be(e,{intervals:o,labels(f){return f===0?t:f===o?a??n:(f+d)%c?null:Number((t+f*l).toPrecision(12))}})}function ha(e,t,n){let{entity:i,min:a,max:r,step:s=1,end_value:o,unit:l=""}=t,c=m("div","range",e),d=m("output","range-value",c),f=t.graduated===!0?Ss(c,t):null;c.classList.toggle("graduated",!!f);let g=f?.input??m("input","range-input",c),p=m("span","range-error",c);p.hidden=!0,p.setAttribute("role","alert"),g.type="range",g.min=a,g.max=o==null?r:r+s,g.step=s;let x,b,h=!1,v;function w(E){let u=E==null?"—":E===o?o:[E,l].filter(P=>P!=="").join(" ");N(d,u),f?f.paint(g.valueAsNumber,u,!0):(c.style.setProperty("--range-fill",(Number(g.value)-a)/(Number(g.max)-a)*100+"%"),g.setAttribute("aria-valuetext",u))}let _=i.split(".")[0],S=(E,u)=>_==="input_text"?E===u:Number(E)===V(u),k=()=>o!=null&&Number(g.value)>r?o:g.value;function A(E,u=t){t=u,c.style.setProperty("--range-accent",te(t.color,"")),x=E;let P=x.states?.[i],y=P?.state;if(b!==void 0&&S(b,y)&&(clearTimeout(v),b=void 0),g.disabled=!P||["unknown","unavailable"].includes(y)||b!==void 0,g.setAttribute("aria-label",t.label||P?.attributes?.friendly_name||i),b!==void 0||h)return;let j=y!=null&&y!==""&&Number.isFinite(Number(y));g.value=o!=null&&y===o?g.max:j?Math.min(Number(y),r):a,w(o!=null&&y===o||j?y:null)}g.addEventListener("input",()=>{h=!0,p.hidden=!0,w(k())});for(let E of["blur","pointercancel"])g.addEventListener(E,()=>{h=!1,A(x)});return g.addEventListener("change",()=>{h=!1;let E=k();if(S(E,x.states[i]?.state)){A(x);return}if(_e(x,n,i,{action:"perform-action",perform_action:_+".set_value",target:{entity_id:i},data:{value:_==="input_text"?E:Number(E)}},g)===!1){A(x);return}b=E,g.disabled=!0,v=setTimeout(()=>{b=void 0,N(p,(x.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),p.hidden=!1,A(x)},8e3)}),{update:A,dispose(){clearTimeout(v)}}}var ci=135,an=36;function bt(e,t=an,n=6){let i=m("div","scale dial-scale",e),a=m("div","ticks dial-ticks",i);a.setAttribute("aria-hidden","true");let r=Array.from({length:t+1},(s,o)=>{let l=m("span","dial-mark",a);return l.style.setProperty("--dial-rotation",String(2*o/t-1)),l.toggleAttribute("data-major",o%n===0),l});return{scale:i,ticks:a,paintDial(s){r.forEach((o,l)=>o.toggleAttribute("data-reached",s!==null&&l/t<=s))}}}var xt=`
.dial-scale { position:absolute; inset:0; height:auto; margin:0; z-index:1; border-radius:50% }
.dial-ticks { position:absolute; inset:0; pointer-events:none; direction:ltr }
.dial-ticks > .dial-mark,.dial-ticks > .dial-orbit {
  position:absolute; inset:0; transform:rotate(calc(var(--dial-rotation,0) * var(--dial-sweep,${ci}deg)));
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
`;var di=[[0,"#f2edf8","#b28fce","#74608b","#fdfcff"],[1,"#e8dff3","#aa87c9","#71598a","#fbf9fd"],[4,"#d3bdeb","#956cbd","#694b89","#f8f4fc"],[10,"#a984cd","#8051aa","#663c88","#f3edf9"],[15,"#875bb0","#6c4293","#5d347f","#ede4f6"],[25,"#61348b","#542979","#512676","#e7dcf3"],[50,"#482267","#421f62","#401a5f","#dac7ee"],[100,"#2e1149","#2e104b","#30144a","#c8a9e3"]];function Cs(e){if(!(e>0))return null;let t=Math.min(100,e),n=di.findIndex(([o])=>o>=t),i=di[n-1],a=di[n],r=100*(t-i[0])/(a[0]-i[0]),s=o=>`color-mix(in srgb, ${i[o]}, ${a[o]} ${r}%)`;return{disc:s(1),marks:s(2),label:s(3),wash:s(4),symbol:t>=12?"#fff":t>=6?"#381557":"#664183"}}function yt(e){return e.fill?.dial===!0&&e.fill.enabled!==!1&&e.compact_mode!=="metrics"&&!e.range&&!e.commands_only&&!e.presence_indicators}function rn(e){return!e.type&&!e.group_name&&e.show_state===!0&&e.show_background===!1&&e.show_icon!==!0&&(!e.icon||e.show_icon===!1)}function ba(e,t,n){let i=bt(t,20,5);e.classList.add("compact-dial");let a;return(r,s)=>{if(e.classList.toggle("dark-dial",s===!0),r!=null&&(n.style.backgroundColor="var(--disc)",n.style.color="var(--symbol)"),a===r)return;a=r,i.paintDial(r>0?r/100:null);let o=Cs(r);e.style.setProperty("--dial-tint",o?Math.min(42,4+Math.sqrt(r)*4)+"%":"0%");for(let l of["disc","marks","label","wash","symbol"])o?e.style.setProperty("--"+l,o[l]):e.style.removeProperty("--"+l)}}var xa=xt+`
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
`;var D={fontFamily:'var(--signature-font-family, var(--ha-font-family-body, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif))',background:"var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",radius:"var(--signature-card-border-radius, 22px)",border:"1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color, #202124) 5%, transparent))",shadow:"var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / 3.5%)))",hoverOpacity:"var(--signature-card-hover-opacity, .03)"};var on=`
:host { display:block; min-width:0; container-type:inline-size; }
* { box-sizing:border-box; }
:host([hidden]),[hidden] { display:none !important; }
ha-card {
  --radius:${D.radius};
  --inner-radius:max(0px,calc(var(--radius) - 1px));
  --surface:${D.background};
  --command:var(--signature-control-background,color-mix(in srgb,var(--primary-text-color,#202124) 5%,var(--surface)));
  --pill:max(0px,calc(var(--radius) - 10px));
  display:flex; flex-wrap:wrap; align-items:center; gap:4px; position:relative; isolation:isolate;
  min-width:0; min-height:56px; padding:5px 9px; border-radius:var(--radius);
  background:var(--surface); color:var(--primary-text-color,#202124);
  border:${D.border};
  box-shadow:${D.shadow};
  font-family:${D.fontFamily};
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
@media (hover:hover) { .no-hover .main:hover { background:transparent; } ha-card:not(.no-hover) .main:hover { background:color-mix(in srgb,currentColor calc(${D.hoverOpacity}*100%),transparent); } }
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
`;var ya=`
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
`,vt=ya+`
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
`,wt=`
:host { display:block; min-width:0; height:100%; container-type:inline-size }
* { box-sizing:border-box }
:host([hidden]),[hidden] { display:none !important }
ha-card {
  --surface:${D.background};
  --ink:var(--primary-text-color,#202124);
  --quiet:var(--secondary-text-color,#59595d);
  --tone:var(--accent-override,var(--device-tone,var(--quiet)));
  display:grid; grid-template-rows:1fr auto auto; row-gap:2px; min-height:128px; height:100%;
  padding:7px 7px 1px; border-radius:${D.radius};
  background:var(--surface); color:var(--ink);
  border:${D.border};
  box-shadow:${D.shadow};
  font-family:${D.fontFamily};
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
${ya}
`;var sn=new WeakMap,ln={action:"more-info"},wa={action:"none"},Es=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function Ms(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:r||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&Es.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function Ls(e){let t=Math.round(e);return(t-e===.5&&t%2===1?t-1:t)+" %"}function Ns(e,t,n=$t(t)){let{fill:i,entity:a}=t;if(!i||i.enabled===!1||n!=="none"&&n!=="toggle")return null;let r=e.states?.[a],s=V(r?.state),o=i.reference_entity&&e.states?.[i.reference_entity],l=V(i.reference_entity?o?.state:i.max),d=(!i.reference_entity||(r?.attributes?.unit_of_measurement??"")===(o?.attributes?.unit_of_measurement??""))&&s!==null&&l>0?100*s/l:null,f=Number.isFinite(d),g=f?Math.min(100,Math.max(0,d)):null,p=s===null||s<=0?i.empty_color:void 0,x;if(i.show_percentage===!0&&t.secondary==null){let b=Math.max(0,V(i.min_percentage)??0);x=f&&d>=b?Ls(d):""}return{width:g,text:x,emptyColor:p}}function Ps(e,t){if(t.state==null)return Se(e,t.entity,t.attribute);let n=String(t.state),i=n.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);return{text:n,value:i?i[1].trim():n,unit:i?.[2]||"",numeric:V(n)!==null||!!i}}function va(e,t,n,i,a=!1){e.hidden=!i.text,e.classList.toggle("action",!!i.entity),e.tabIndex=i.entity?0:-1,i.entity&&se(e,t,n,i.entity,{tap_action:ln}),ot(e,i.text,a,/\*\*([^*]+)\*\*/g)}function js(e,t,n,i,a,r,s=!1){let o=n.entity||a.entity;if(n.type==="select"){let w=tt(i);e.append(w.el),w.el.dataset.pinIndex=String(r+1);let _=m("span","sub-detail",w.face);return(S,k)=>{w.el.dataset.classes=k.css_class||"",w.el.style.maxWidth=Number.isFinite(k.width)?k.width+"px":"",w.el.classList.toggle("flat",k.show_background===!1),w.face.classList.toggle("inline-subtitle",!!k.subtitle&&k.subtitle_position==="inline"),_.hidden=!k.subtitle,N(_,k.subtitle),w.el.hidden=!De(S,k.visibility,o),w.update(S,o,k.name,!1,k)}}let l=n.type==="mode_badge"&&a.show_icon!==!1,c=n.type==="switch",d=(a.compact_mode==="metrics"||s&&o===a.entity)&&!l&&!c&&!!n.entity&&n.show_state!==!1,f=m("button",l?"mode-badge":c?"switch":"sub",l?t:e);f.dataset.pinIndex=String(r+1);let g=!c&&!l&&n.show_icon!==!1?m("span","sub-icon",f):null,p=c?null:m("span",d?"measurement-label":"caption",f),x=d?m("span","measurement-reading",f):null,b=x&&m("span",null,x),h=x&&m("span","measurement-unit",x);f.classList.toggle("measurement",d);let v=!c&&!l&&n.subtitle!=null?m("span","sub-detail",f):null;return c&&f.setAttribute("role","switch"),(w,_)=>{if(f.hidden=!De(w,_.visibility,o),f.hidden)return;let S=w.states?.[o];f.dataset.classes=_.css_class||"",f.style.width=Number.isFinite(_.width)?_.width+"px":"",f.classList.toggle("flat",_.show_background===!1||_.color_thresholds?.background===!1),v&&(v.hidden=!_.subtitle,N(v,_.subtitle));let k=g&&_.show_icon!==!1&&!!(_.icon||_.image||_.illustration||_.show_icon===!0||!_.show_state&&!_.name);g&&(g.hidden=!k);let A=_.name??(_.show_name||l||d?S?.attributes?.friendly_name:"");l&&!_.name&&(A=S?.state==="on"?"Auto":S?.state==="off"?(w.language||"").startsWith("fr")?"Manuel":"Manual":"—");let E=_.show_state??(!k&&!A&&!c),u=_.show_name===!1?"":A,P;if(d){let M=Se(w,o,_.attribute),F=_.numeric_only&&!M.numeric;P=F?"—":M.text,N(p,u),p.hidden=!u,N(b,F?"—":M.value),N(h,M.unit),h.hidden=!M.unit||F}else P=E?et(w,o,_):"";let y=[u,P].filter(Boolean).join(" "),j=String(y||A||S?.attributes?.friendly_name||o||"—"),z=V(_.opacity);if(f.style.opacity=z===null?"":String(Math.max(0,Math.min(1,z))),c?f.style.setProperty("--switch-accent",te(_.color,"")):f.style.color=te(_.color,""),f.style.backgroundColor=!c&&(l||_.show_background!==!1)?te(_.background,""):"",f.style.setProperty("--sub-border",te(_.border_color,"transparent")),f.setAttribute("aria-label",[j,_.subtitle].filter(Boolean).join(" · ")),f.title=j,p&&!d&&N(p,l?j.charAt(0):y),c&&(f.disabled=!S||["unknown","unavailable"].includes(S.state),f.setAttribute("aria-checked",String(S?.state==="on"||S?.state==="locked")),f.disabled)){let M=(w.language||"").startsWith("fr")?"Indisponible":"Unavailable";f.title=j+" · "+M,f.setAttribute("aria-label",f.title)}k&&(Fe(g,w,o,_),_.color||_.icon_color||_.color_thresholds?(We(g,{..._,show_background:!1},w,o),_.color_thresholds&&_.color_thresholds.background!==!1&&_.show_background!==!1&&(f.style.backgroundColor=`color-mix(in srgb, ${g.style.color} 16%, var(--surface))`)):g.hasAttribute("style")&&g.removeAttribute("style"));let L=c||l?{action:"toggle"}:o?ln:wa;se(f,w,i,o,{..._,tap_action:_.tap_action??L})}}function Ts(e,t){return yt(e)!==yt(t)||yt(t)&&e.entity!==t.entity||["compact_mode","controls","control_layout","sub_button_layout","sub_buttons_position","sub_button_columns","text_value_size","show_icon","commands_only","presence_indicators","value_style","value_background"].some(n=>e[n]!==t[n])?!0:(e.sub_buttons??[]).some((n,i)=>{let a=t.sub_buttons[i];return yt(t)&&n&&a&&(rn(n)!==rn(a)||n.entity!==a.entity)?!0:n?.type!==a?.type||n?.group_name!==a?.group_name||n?.show_state!==a?.show_state||n?.show_icon!==a?.show_icon})}function qs(e,t,n){let i=m("style"),a=yt(t)&&["none","toggle"].includes($t(t));i.textContent=on+(a?xa:"")+(t.range?.graduated===!0?vt:"");let r=m("ha-card"),s=t.compact_mode==="metrics";r.classList.toggle("compact-metrics",s),r.classList.toggle("commands-only",t.commands_only===!0),r.classList.toggle("presence-indicators",t.presence_indicators===!0),r.classList.toggle("controls-stacked",t.control_layout==="stacked"),r.classList.toggle("subs-below",t.sub_button_layout==="below"),r.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(r.classList.add("subs-columns"),r.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&r.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(i,r);let o=m("div","gauge",r),l=m("button","main",r),c=m("div","identity",r),d=m("span","icon-box",c),f=m(t.icon_actions?"button":"span","icon",d),g=a&&ba(r,d,f),p=m("span","words",c),x=m("span","name",p),b=a?m("span","dial-details",p):p,h=m("button","secondary",b),v=t.tap_action?.action??t.tap_action??(t.entity?"more-info":"none");if(s&&["navigate","more-info"].includes(v)){let I=H("mdi:chevron-right");I.className="compact-chevron",c.append(I)}let w=t.value_style==="button_flat",_=(t.value_style==="button"||w)&&!!t.entity,S=t.value_secondary!=null?m("div","value-stack",r):null,k=m(t.entity?"button":"span","value",S??r),A=m("span","reading",k),E=m("span","unit",k),u=S&&m("button","value-detail",S),P=m("div","subs",r),y=m("div","controls",r);t.sub_buttons_position==="end"&&r.append(P);let j=t.range&&ha(r,t.range,e.host);r.classList.toggle("has-range",!!j);let z=nn(y,t,e.host),L=new Map;function M(I){if(!I)return P;if(!L.has(I)){let T=m("div","lane",P);T.dataset.group=I,L.set(I,T)}return L.get(I)}let F=(t.sub_buttons??[]).map((I,T)=>{if(!I)return;let K=a&&rn(I);return js(K?b:M(I.group_name),d,I,e.host,t,T,K)});a&&b.append(h);let $,ce={root:e,config:t,rawConfig:n,card:r,update:U,dispose(){z.dispose(),j?.dispose()}};function U(I,T){ce.config=T;let K=ve(T),Z=T.entity,Y=I.states?.[Z],de=$t(T),re=T.compact_mode==="value",G=T.name??Y?.attributes?.friendly_name??Z??"—",q=!!Z||[T.tap_action,T.hold_action,T.double_tap_action].some(Boolean),R=T.tap_action??(Z?ln:wa);l.hidden=!q||T.presence_indicators===!0,l.setAttribute("aria-label",String(G)),se(l,I,e.host,Z,{...T,tap_action:R});let W=Ns(I,T,de);r.style.setProperty("--accent",te(W?.emptyColor||T.color)),r.dataset.controlKind=de,r.classList.toggle("no-hover",T.hover===!1),r.classList.toggle("tinted",String(T.color_background).toLowerCase()==="true"),r.style.borderColor=te(T.border_color,"");let J=V(T.flat_button_padding);if(J!==null&&r.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,J))}px`),o.hidden=a||W?.width==null,o.hidden||r.style.setProperty("--fill",`${W.width}%`),x.hidden=T.show_name===!1,x.classList.toggle("two-lines",T.name_lines===2||!re),N(x,String(G)),k.hidden=!re||T.show_state===!1||["number","climate","humidity"].includes(de)||!Z&&T.state==null,S&&(S.hidden=k.hidden),!k.hidden){let C=Ps(I,T);k.classList.toggle("button",_),k.classList.toggle("flat",w||T.value_background===!1),k.classList.toggle("textual",!C.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(C.value)),Z&&(se(k,I,e.host,Z,{tap_action:ln}),k.setAttribute("aria-label",`${G} · ${C.text}`)),N(A,C.value),N(E,C.unit),E.hidden=!C.unit,S&&va(u,I,e.host,Ve(I,T.value_secondary,Z))}let ue=Ve(I,T.secondary,Z);W?.text!=null?ue.text=W.text:T.secondary==null&&!re&&T.show_state!==!1&&(Z||T.state!=null)&&(ue.text=de==="media"&&Y?.attributes?.media_title?[Y.attributes.media_title,Y.attributes.media_artist].filter(Boolean).join(" · "):String(T.state??Se(I,Z,T.attribute).text)),h.classList.toggle("multiline",T.multiline===!0||re&&(T.secondary!=null||W?.text!=null)&&T.multiline!==!1),a&&h.classList.toggle("percentage",W?.text!=null),va(h,I,e.host,ue,T.secondary_bold);let pe=T.show_spool_color?"color":T.secondary_swatch_attribute,ze=T.show_spool_color?"empty":T.secondary_swatch_empty_attribute,ne=Y?.attributes?.[pe];if(T.show_spool_color!==!1&&pe&&ue.text&&!["unknown","unavailable"].includes(Y?.state)&&Y?.attributes?.[ze]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(ne)&&!(ne.length===9&&ne.endsWith("00"))){let C=m("span","secondary-swatch");C.style.backgroundColor=ne.slice(0,7),h.querySelector(".secondary-swatch")?.remove(),h.prepend(C)}else h.querySelector(".secondary-swatch")?.remove();c.hidden=!!T.commands_only||T.presence_indicators===!0,T.icon_actions&&(f.setAttribute("aria-label",T.icon_actions.label||G),se(f,I,e.host,Z,T.icon_actions)),Fe(f,I,Z,T);let xe=T.icon_rgb&&pt(Y),ke=xe?"rgb("+xe.join(", ")+")":W?.emptyColor;We(f,ke?{...T,color:ke,icon_color:ke}:Ms(T,Y,de),I,Z),f.style.stroke=xe&&Rn(xe)?"var(--primary-text-color)":"",f.style.strokeWidth=f.style.stroke?"1.5px":"",a&&g(W?.width,I.themes?.darkMode),f.hidden=T.show_icon===!1,$?.remove(),$=we(I,T,K),$?(d.append($),d.style.minWidth=f.hidden?"16px":""):d.style.minWidth="",d.hidden=f.hidden&&!$,F.forEach((C,O)=>C?.(I,T.sub_buttons[O]));for(let C of L.values())C.hidden=![...C.children].some(O=>!O.hidden);P.hidden=![...P.children].some(C=>!C.hidden),j?.update(I,T.range),z.update(I,T),Me(r,I,T,K),T.commands_only&&st(ce,!P.hidden||e.host.editMode||e.host.preview)}return ce}function cn(e,t,n,i=t){let a=sn.get(e);if(!a||a.rawConfig!==i||a.card.parentNode!==e||a.config!==t&&Ts(a.config,t)){let r=a?.ownsHidden;a?.dispose(),a=qs(e,t,i),a.ownsHidden=r,sn.set(e,a),r&&!t.commands_only&&st(a,!0)}a.update(n,t)}function dn(e){let t=sn.get(e);t&&st(t,!0),t?.dispose(),sn.delete(e)}function un(e,t,n,i){let a=typeof i=="string"?i:i?.action,r=m("span","mode-badge",t),s=a&&a!=="none"?m("button","mode-toggle",e):null;return r.setAttribute("role","img"),s&&r.setAttribute("aria-hidden","true"),(o,l,c,d=!1)=>{let f=l.mode_badge,g=String(f?.state??o.states?.[l.automation_entity]?.state??"").trim().toLowerCase(),p=g==="on"||g==="auto",x=["off","manuel","manual"].includes(g);if(r.hidden=!p&&!x||d&&!f,s&&(s.hidden=r.hidden),r.hidden)return;let b=p?c?"Automatique":"Automatic":c?"Manuel":"Manual";if(r.dataset.auto=String(p),N(r,p?"A":"M"),r.setAttribute("aria-label",b),s){let h=c?"Basculer le mode":"Switch mode";s.setAttribute("aria-label",`${b} · ${h}`),s.title=s.getAttribute("aria-label"),se(s,o,n,l.automation_entity||l.entity,{tap_action:i})}}}var Fs=[["off","Off","Off","mdi:power"],["cool","Froid","Cool","mdi:snowflake"],["heat","Chaud","Heat","mdi:fire"]],za=new Map([["auto",["Auto","Auto"]],["quiet",["Silencieuse","Quiet"]],["low",["Faible","Low"]],["medium",["Moyenne","Medium"]],["middle",["Moyenne","Medium"]],["high",["Forte","High"]]]),_a=new Map([...za.keys()].map((e,t)=>[e,t])),ka=e=>_a.get(e.toLowerCase())??_a.size;function Is(e){return Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&t.trim()))].sort((t,n)=>ka(t)-ka(n)):[]}function Aa(e,t,n){let i=m("div","climate-footer",e),a=m("div","hvac-modes",i);a.setAttribute("role","group");let r=Fs.map(([j,z,L,M])=>{let F=m("button","hvac-mode-button",a);F.dataset.mode=j,F.append(H(M));let $=m("span",null,F);return F.addEventListener("click",()=>P("hvac_mode",j,F)),{mode:j,fr:z,en:L,button:F,label:$}}),s=m("div","fan-footer",i);s.setAttribute("role","group");let o=m("span","fan-label",s);o.append(H("mdi:fan"));let l=m("span",null,o),c=m("div","fan-stepper",s),d=m("button","fan-step",c);d.append(H("mdi:minus"));let f=m("output","fan-level",c),g=m("span","fan-value",f),p=m("span","fan-bars",f);p.setAttribute("aria-hidden","true");let x=Array.from({length:3},()=>m("span",null,p)),b=m("button","fan-step",c);b.append(H("mdi:plus"));let h,v,w,_,S,k,A,E=j=>j==="hvac_mode"?v?.state:v?.attributes?.fan_mode;function u(){clearTimeout(A),k=void 0}function P(j,z,L){let M=E(j);if(L.disabled||!z||z===M||k)return;k={key:j,previous:M},A=setTimeout(()=>{u(),y()},5e3),_e(h,t,n,{action:"perform-action",perform_action:`climate.set_${j}`,target:{entity_id:n},data:{[j]:z}},L)===!1&&u(),y()}function y(){let j=E("hvac_mode"),z=v?.attributes?.hvac_modes;a.setAttribute("aria-label",_?"Mode de la climatisation":"HVAC mode");for(let{mode:T,fr:K,en:Z,button:Y,label:de}of r)Y.hidden=!Array.isArray(z)||!z.includes(T),Y.disabled=!w||!!k||Y.hidden,Y.setAttribute("aria-pressed",String(j===T)),N(de,_?K:Z);a.hidden=r.every(({button:T})=>T.hidden);let L=_?"Ventilation":"Fan speed",M=E("fan_mode"),F=S.indexOf(M),$=za.get(String(M).toLowerCase()),ce=S.filter(T=>T.toLowerCase()!=="auto"),U=Math.round((ce.indexOf(M)+1)/Math.max(1,ce.length)*x.length),I=!w||j==="off"||!!k;s.hidden=!S.length,s.setAttribute("aria-label",L),s.toggleAttribute("data-disabled",!w||j==="off"),N(l,L),N(g,w?$?.[_?0:1]??M??"—":"—"),x.forEach((T,K)=>T.toggleAttribute("data-filled",w&&K<U)),d.setAttribute("aria-label",_?"Réduire la ventilation":"Decrease fan speed"),b.setAttribute("aria-label",_?"Augmenter la ventilation":"Increase fan speed"),d.disabled=I||F<=0,b.disabled=I||F>=S.length-1,i.hidden=a.hidden&&s.hidden}return d.addEventListener("click",()=>P("fan_mode",S[S.indexOf(E("fan_mode"))-1],d)),b.addEventListener("click",()=>P("fan_mode",S[S.indexOf(E("fan_mode"))+1],b)),{update(j,z,L,M){h=j,v=z,w=L,_=M,S=Is(v?.attributes?.fan_modes),k&&(!w||E(k.key)!==k.previous)&&u(),y()},dispose:u}}var Sa=(e,t)=>Math.max(-t,Math.min(t,e)),Ca=e=>Array.from({length:an+1},(t,n)=>{let i=2*Math.PI*n/an;return`${50+e*Math.cos(i)}% ${50+e*Math.sin(i)}%`}),Os=`polygon(evenodd,${[...Ca(50),...Ca(27.5)].join(",")})`;function Ea(e,t){let n=m("div","dial-meter",e),i=m("div","dial-face",n),{scale:a,ticks:r,paintDial:s}=bt(i),o=m("span","dial-orbit",r);m("span","dial-knob",o);let l=m("input","ruler dial-input",a);l.type="range";let c=m("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=Os,c.addEventListener("click",x=>x.stopPropagation());let d;function f(){let x=d?.id;d=void 0,x!=null&&c.hasPointerCapture(x)&&c.releasePointerCapture(x)}function g(x){let b=i.getBoundingClientRect(),h=x.clientX-b.left-b.width/2,v=x.clientY-b.top-b.height/2;return{angle:Math.atan2(h,-v)*180/Math.PI,distance:Math.hypot(h,v)/(b.width/2)}}function p(){let x=Number(l.min),b=Number(l.max),{rotation:h,sweep:v}=d;l.valueAsNumber=x+(h+v)/(2*v)*(b-x),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",x=>{if(l.disabled||!x.isPrimary||x.button!==0)return;let{angle:b,distance:h}=g(x);if(h<.55||h>1.16)return;let v=Number.parseFloat(getComputedStyle(i).getPropertyValue("--dial-sweep"))||ci;Math.abs(b)>v+6||(x.preventDefault(),l.focus({preventScroll:!0}),c.setPointerCapture(x.pointerId),d={id:x.pointerId,angle:b,sweep:v,rotation:Sa(b,v)},p())}),c.addEventListener("pointermove",x=>{if(l.disabled||d?.id!==x.pointerId)return;let{angle:b,distance:h}=g(x);if(h<.35)return;let v=(b-d.angle+540)%360-180;d.rotation=Sa(d.rotation+v,d.sweep),d.angle=b,p()}),c.addEventListener("pointerup",x=>{d?.id===x.pointerId&&(f(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",f);for(let x of["pointercancel","lostpointercapture"])c.addEventListener(x,b=>{d?.id===b.pointerId&&(f(),t())});return{face:i,scale:a,input:l,setBounds(x,b,h){f(),l.min=String(x),l.max=String(b),l.step=String(h)},paint(x,b,h){h||(l.value=String(x));let v=Number(l.min),w=Number(l.max),_=Math.max(0,Math.min(1,(x-v)/(w-v)));o.style.setProperty("--dial-rotation",String(2*_-1)),s(_),l.setAttribute("aria-valuetext",b)}}}var _t="ha-card:is([data-dial], :has(> .climate-footer:not([hidden]))) .step",Ma=wt+xt+`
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
${_t} { position:relative; isolation:isolate; --mdc-icon-size:16px }
${_t}::before {
  content:""; position:absolute; inset:0 4px; z-index:-1;
  box-sizing:border-box; max-width:36px; height:32px; margin:auto;
  border-radius:var(--climate-control-radius,9px); background:var(--control-surface);
}
${_t}:active { background:transparent }
${_t}:active::before { background:color-mix(in srgb,var(--ink) 11%,var(--surface)) }
${_t} ha-icon { transform:none }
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
  ${_t}::before { border:1px solid ButtonText }
}
`;var Ie=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],Je={home:["Confort","Comfort"],idle:["Éco","Eco"],night:["Nuit","Night"],away:["Absent","Away"],humidite:["Humidité","Humidity"]},La=e=>e==="humidite"?"temperature_humide":"temperature_"+e,Na=Object.keys(Je).map(La),nt=86400;function Pa(e){if(typeof e!="string")return null;if(!e.trim()||e==="unknown")return{};try{let t=JSON.parse(e);return t&&typeof t=="object"&&!Array.isArray(t)?t:null}catch{return null}}function ja(e,t,n){let i=e?.[n];return typeof i=="number"&&i>=10&&i<=25&&Number.isInteger(i*2)?i:t[La(n)]}function Ee(e){if(e==="23:59:59.999999")return nt;let t=/^(\d{1,2}):([0-5]\d)(?::([0-5]\d)(?:\.\d+)?)?$/.exec(e);if(!t)return NaN;let n=Number(t[1])*3600+Number(t[2])*60+Number(t[3]||0);return n<=nt?n:NaN}function Te(e){let t=n=>String(Math.floor(n)).padStart(2,"0");return t(e/3600)+":"+t(e%3600/60)+(e%60?":"+t(e%60):"")}function mn(e,t=new Date){let n=new Intl.DateTimeFormat("en-GB",{timeZone:e,weekday:"long",hourCycle:"h23",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(t),i=a=>n.find(r=>r.type===a).value;return{day:Ie.indexOf(i("weekday").toLowerCase()),time:Ee([i("hour"),i("minute"),i("second")].join(":"))}}function ct(e){let t=[],n=0;return e.forEach((i,a)=>{let r=Ee(i.from),s=Ee(i.to);if(!(r>=n&&s>r))throw Error("Invalid schedule");r>n&&t.push({start:n,end:r}),t.push({start:r,end:s,index:a,block:i}),n=s}),n<nt&&t.push({start:n,end:nt}),t}function Ta(e,t){let n=e[t.day].find(i=>i.start<=t.time&&t.time<i.end);for(let i=0;i<=7;i++){let a=(t.day+i)%7;for(let r of e[a])if(!(!i&&r.start<=t.time)&&(!!r.block!=!!n.block||r.block?.data?.target!==n.block?.data?.target))return{active:n,next:r,day:a,offset:i}}return{active:n}}function pn(e){if(!e||!Ie.some(n=>Array.isArray(e[n])))throw Error("Missing week");let t={};for(let n of Ie)t[n]=[...e[n]??[]].sort((i,a)=>Ee(i.from)-Ee(a.from)),ct(t[n]);return t}var kt=e=>Number.isFinite(e)||typeof e=="string"&&e.trim()!=="";function qa(e,t,n,i,a,{link:r=!0,keep:s=!1}={}){if(!kt(a))throw Error("Missing target");let o=e.slice(),l=o[t];if(s&&(!l||n<Ee(l.from)||i>Ee(l.to)))throw Error("Outside slot");if(l&&r&&!s){let d=o[t-1],f=o[t+1];d&&n!==Ee(l.from)&&Ee(d.to)===Ee(l.from)&&(o[t-1]={...d,to:Te(n)}),f&&i!==Ee(l.to)&&Ee(f.from)===Ee(l.to)&&(o[t+1]={...f,from:Te(i)})}let c={...l,from:l&&Ee(l.from)===n?l.from:Te(n),to:l&&Ee(l.to)===i?l.to:Te(i)};return c.data={...l?.data,target:a},l?o[t]=c:o.push(c),s&&n>Ee(l.from)&&o.push({...l,to:c.from}),s&&i<Ee(l.to)&&o.push({...l,from:c.to}),o.sort((d,f)=>Ee(d.from)-Ee(f.from)),ct(o),o}function fn(e,t){return e.user?.is_admin===!0&&e.states?.[t]?.attributes?.editable===!0}async function Fa(e,t){let[n,i]=await Promise.all([e.callWS({type:"config/entity_registry/get",entity_id:t}),e.callWS({type:"schedule/list"})]),a=i.find(r=>r.id&&r.id===n?.unique_id);if(!a||!a.name||n.entity_id!==t||n.platform!=="schedule"||!Ie.every(r=>Array.isArray(a[r])))throw Error("Schedule not found");return{source:a,week:pn(a)}}async function Ia(e,t){if(fn(e,t))try{return await Fa(e,t)}catch{}let n=await e.callWS({type:"call_service",domain:"schedule",service:"get_schedule",target:{entity_id:t},return_response:!0});return{week:pn(n.response?.[t])}}async function Oa(e,t,n,i,a){if(!n||!fn(e,t))throw Error("Read only");let r=await Fa(e,t);if(!a())return;if(JSON.stringify(r.source)!==JSON.stringify(n))return{conflict:!0};let{name:s,icon:o}=r.source,l=await e.callWS({type:"schedule/update",schedule_id:n.id,name:s,...o?{icon:o}:{},...pn(i)});return{source:l,week:pn(l)}}var gn=new WeakMap,$a=new Set(["unavailable","unknown"]),$s=new Set(["heating","preheating"]);function Ws(e,t){let n=e.host,i=m("button","open-schedule",t);i.append(H("mdi:calendar-clock")),i.setAttribute("aria-haspopup","dialog");let a,r,s,o,l;function c(){a?.close(),a?.remove(),a=r=void 0}function d(){r&&(r.preview=n.preview,r.editMode=n.editMode,r.hass=o)}return i.addEventListener("click",f=>{if(f.stopPropagation(),a)return;a=m("dialog","schedule-dialog",e),a.setAttribute("aria-label",i.title),r=m("signature-schedule",null,a),r.closeSchedule=c,r.setConfig({type:"custom:signature-schedule",entity:s.schedule_entity,climate_entity:s.entity,profiles_entity:s.profiles_entity,name:l,pin:s.pin,...Object.fromEntries(Na.map(p=>[p,s[p]]))}),d();let g=a;a.addEventListener("close",()=>{a===g&&c()}),a.addEventListener("click",p=>{if(p.stopPropagation(),p.target!==g)return;let x=g.getBoundingClientRect();(p.clientX<x.left||p.clientX>x.right||p.clientY<x.top||p.clientY>x.bottom)&&c()}),a.addEventListener("keydown",p=>p.stopPropagation()),a.showModal()}),{close:c,update(f,g,p,x){o&&o.user?.id!==f.user?.id&&c(),o=f,s=g,l=p,i.title=(x?"Ouvrir le planning":"Open schedule")+" · "+l,i.setAttribute("aria-label",i.title),d()}}}function Ds(e,t,n){let i=e.host,a=t.entity,r=m("style");r.textContent=Ma;let s=m("ha-card","thermostat");e.replaceChildren(r,s);let o=m("div","heading-row",s),l=m("button","heading",o),c=m("span","icon-box",l),d=H("mdi:radiator");m("span","icon",c).append(d);let f=un(o,c,i,t.mode_badge?.tap_action),g=t.schedule_entity?Ws(e,o):null,p=t.variant==="dial",x=p?m("div","dial-controls",s):s,b=p?Ea(x,J):null;s.toggleAttribute("data-dial",p);let h=m("span","name",l),v=p?x:m("div","controls",s),w=m("button","step decrease",v);w.append(H("mdi:minus"));let _=m("div","readings",b?.face??v),S=m("output","setpoint",_),k=m("span","reading",S),A=m("span","unit",S),E=m("span","current",_),u=m("button","step increase",v);u.append(H("mdi:plus"));let P=b??Be(s),{scale:y,input:j}=P,z=t.climate_controls?Aa(s,i,a):null,L,M,F,$,ce,U,I,T,K,Z,Y=t.mode_buttons??[],de=Y.length?m("div","mode-footer",s):null,re=de&&m("div","mode-controls",de);re?.setAttribute("role","group");let G=Y.map((pe,ze)=>{let ne=m("button","mode-button",re);ne.dataset.pinIndex=ze+1;let xe=m("span",null,ne);return ne.addEventListener("click",()=>{ne.disabled||ne.hidden||ne.getAttribute("aria-pressed")==="true"||_e(L,i,a,t.mode_buttons[ze].tap_action,ne)}),{button:ne,label:xe}});function q(){let pe=Z??T??F,ze=pe==null?"—":U(pe);N(k,ze),N(A,pe==null?"":$),S.setAttribute("aria-label",pe==null?"—":`${ze} ${$}`);let ne=T!=null;w.disabled=!M||ne||M.down===M.value,u.disabled=!M||ne||M.up===M.value,y.hidden=!M||M.min===M.max,j.disabled=y.hidden||ne,!y.hidden&&P.paint(pe,`${ze} ${$}`,Z!=null)}function R(){clearTimeout(K),T=void 0}function W(pe,ze){if(Z=void 0,!M||T!=null||!Number.isFinite(pe)||pe===M.value||pe<M.min||pe>M.max){q();return}_e(L,i,a,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:a},data:{temperature:pe}},ze)!==!1&&(T=pe,K=setTimeout(()=>{R(),q()},5e3)),q()}w.addEventListener("click",()=>W(M?.down,w)),u.addEventListener("click",()=>W(M?.up,u)),j.addEventListener("input",()=>{!M||T!=null||!Number.isFinite(j.valueAsNumber)||(Z=j.valueAsNumber,q())}),j.addEventListener("change",()=>W(j.valueAsNumber,j));function J(){Z=void 0,q()}j.addEventListener("blur",J),j.addEventListener("pointercancel",J);function ue(pe,ze){L=pe,t=ze;let ne=L.states?.[a],xe=ne?.attributes??{},ke=!!ne&&!$a.has(ne.state),O=(L.locale?.language||L.language||"en").startsWith("fr"),le=$;$=L.config?.unit_system?.temperature||"°C",ce=Ne(L,2).format,U=b&&$==="°C"?Ne(L,2,1).format:ce;let Q=M;M=oi(ne,$),!M||le!==$||Q?.min!==M.min||Q?.max!==M.max||Q?.step!==M.step?(Z=void 0,R(),M&&P.setBounds(M.min,M.max,M.step)):Q.value!==M.value&&R(),F=ke&&tn(ne)?V(xe.temperature):null;let be=String(t.name||xe.friendly_name||a||"Thermostat");g?.update(L,t,be,O),N(h,be),l.disabled=!a,l.setAttribute("aria-label",be),se(l,L,i,a,{...t,tap_action:t.tap_action??{action:"more-info"}}),j.setAttribute("aria-label",(O?"Consigne":"Setpoint")+" · "+be),w.setAttribute("aria-label",O?"Diminuer la consigne":"Decrease setpoint"),u.setAttribute("aria-label",O?"Augmenter la consigne":"Increase setpoint");let Ce=!ke||ne.state==="off"?"off":$s.has(xe.hvac_action)?"heating":xe.hvac_action==="cooling"?"cooling":"idle";s.dataset.state=Ce,typeof L.themes?.darkMode=="boolean"&&(s.style.colorScheme=L.themes.darkMode?"dark":"light"),s.style.setProperty("--accent-override",te(t.color,"")),d.style.color=te(t.icon_color,""),d.icon=t.icon||xe.icon||(Ce==="heating"?"mdi:fire":Ce==="cooling"?"mdi:snowflake":"mdi:radiator");let ee=ke?V(xe.current_temperature):null;if(E.hidden=ee==null,ee!=null){N(E,`${ce(ee)}°`);let ie=O?"Température actuelle":"Current temperature";E.setAttribute("aria-label",`${ie} · ${ce(ee)} ${$}`),E.title=E.getAttribute("aria-label")}if(z?.update(L,ne,ke,O),re){let ie=L.states?.[t.mode_entity||t.automation_entity||a],fe=String(t.mode_state??ie?.state??"").trim(),oe=fe!==""&&!$a.has(fe);re.setAttribute("aria-label",O?"Mode du thermostat":"Thermostat mode"),G.forEach(({button:he,label:ge},Oe)=>{let Ke=t.mode_buttons[Oe],Tt=String(Ke.name??"").trim(),Ze=String(Ke.state??"").trim(),Xi=Ke.tap_action?.action??Ke.tap_action;N(ge,Tt),he.hidden=!Tt||!Ze||!Xi||Xi==="none",he.disabled=!ke||!oe,he.setAttribute("aria-pressed",String(ke&&oe&&Ze===fe))}),de.hidden=G.every(({button:he})=>he.hidden)}f(L,t,O,!!de&&!de.hidden);let ae=ve(t);I?.remove(),I=we(L,t,ae),I&&c.append(I),Me(s,L,t,ae),q()}return{rawConfig:n,isDial:p,card:s,update:ue,dispose(){g?.close(),R(),z?.dispose()}}}function Wa(e,t,n,i=t){let a=gn.get(e);(!a||a.rawConfig!==i||a.isDial!==(t.variant==="dial")||a.card.parentNode!==e)&&(a?.dispose(),a=Ds(e,t,i),gn.set(e,a)),a.update(n,t)}function Da(e){gn.get(e)?.dispose(),gn.delete(e)}function ui(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,s=>s.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let s=7;s>=0;s--)i.push(Math.floor(a/2**(8*s))&255);let r=(s,o)=>s>>>o|s<<32-o;for(let s=0;s<i.length;s+=64){let o=new Uint32Array(64);for(let h=0;h<16;h++){let v=s+h*4;o[h]=i[v]<<24|i[v+1]<<16|i[v+2]<<8|i[v+3]}for(let h=16;h<64;h++){let v=o[h-15],w=o[h-2],_=r(v,7)^r(v,18)^v>>>3,S=r(w,17)^r(w,19)^w>>>10;o[h]=o[h-16]+_+o[h-7]+S>>>0}let[l,c,d,f,g,p,x,b]=n;for(let h=0;h<64;h++){let v=r(g,6)^r(g,11)^r(g,25),w=g&p^~g&x,_=b+v+w+t[h]+o[h]>>>0,S=r(l,2)^r(l,13)^r(l,22),k=l&c^l&d^c&d,A=S+k>>>0;b=x,x=p,p=g,g=f+_>>>0,f=d,d=c,c=l,l=_+A>>>0}[l,c,d,f,g,p,x,b].forEach((h,v)=>{n[v]=n[v]+h>>>0})}return n.map(s=>s.toString(16).padStart(8,"0")).join("")}var Ba=Symbol("signature-reaction-dispatched"),pi=Symbol("signature-reaction-is-current"),Ra=e=>/\{[\{%#]/.test(e);function Va(e,t,n,i,a){let r=i,s=i.Date,o=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,d=[],f=[],g=new Map,p=new Set,x=C=>{let O=Number(C);return Number.isFinite(O)&&O>0?Math.min(O,86400)*1e3:0},b=()=>r.location.pathname+r.location.search+r.location.hash,h=C=>C===!0||C===1||["true","on","yes","1"].includes(String(C).trim().toLowerCase()),v=C=>typeof C=="string"?C.trim()||null:Number.isFinite(C)?C:null,w=(C,O)=>!O||Object.entries(O).every(([le,Q])=>Q&&typeof Q=="object"&&!Array.isArray(Q)?w(C?.[le],Q):JSON.stringify(C?.[le])===JSON.stringify(Q)),_={capture:!0,passive:!0},S=!1,k,A=s.now(),E=!1,u,P,y=!1,j=C=>{let O=C.host,le=O.hass??C.hass,Q=O._config??C.config;return O.isConnected&&!O.editMode&&!O.preview&&le?.connection===e&&le?.user?.id===t&&!!le?.user?.is_admin===C.admin&&Q?.reactions===C.options},z=()=>{if(P&&j(P))return P;P=void 0;for(let C of c)if(j(C)){P=C;break}return P},L=()=>!S&&!E&&e.connected!==!1&&!!z(),M=(C,O)=>{C.warning!==O&&(C.warning=O,i.console.warn("Signature Reactions [règle "+C.number+"]: "+O))},F=C=>{if(C)try{Promise.resolve(C()).catch(()=>{})}catch{}},$=C=>{l(C.delayTimer),C.delayTimer=void 0,C.generation++;for(let O of[...p])O.entry===C&&O.cancel()},ce=(C,O,le)=>{let Q=g.get(C);Q||(Q={active:!0,callbacks:new Set([le])},g.set(C,Q),Promise.resolve(e.subscribeMessage(be=>{if(Q.active&&!S)for(let Ce of Q.callbacks)Ce(be)},O)).then(be=>{Q.active?Q.unsubscribe=be:F(be)}).catch(()=>{if(!(!Q.active||S))for(let be of d)be.subscription===C&&M(be,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),Q.callbacks.add(le)},U=C=>{C.defaultPrevented||C.detail?.[Ba]?.()},I=(C,O,le)=>{let Q=z();if(!L()||!Q||!C?.action||C.action==="none"||C.action==="navigate"&&!re(C.navigation_path))return;let be={action:"tap",config:{entity:Q.config.entity,tap_action:C}},Ce=b();be[pi]=()=>L()&&j(Q)&&b()===Ce&&(!le||le()),O&&(be[Ba]=O),Q.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:be}))},T=C=>typeof C=="string"?Ra(C):C&&typeof C=="object"&&Object.values(C).some(T),K=async(C,O,le,Q)=>{if(!Q)return O;let be=!1,Ce=C.data,ee=async ie=>Array.isArray(ie)?Promise.all(ie.map(ee)):ie&&typeof ie=="object"?Object.fromEntries(await Promise.all(Object.entries(ie).map(async([fe,oe])=>[fe,await ee(oe)]))):typeof ie!="string"||!Ra(ie)?ie:new Promise(fe=>{let oe={active:!0,entry:C};p.add(oe);let he=ge=>{oe.active&&(oe.active=!1,l(oe.timer),p.delete(oe),F(oe.unsubscribe),fe(ge))};oe.cancel=()=>{be=!0,he(void 0)},oe.timer=o(oe.cancel,1e4),Promise.resolve(e.subscribeMessage(ge=>{ge?.error||!L()||le!==C.generation?oe.cancel():he(ge?.result)},{type:"render_template",template:ie,variables:{event:{data:Ce},user_id:t},report_errors:!0})).then(ge=>{oe.active?oe.unsubscribe=ge:F(ge)}).catch(oe.cancel)}),ae=await ee(O);return be?(L()&&le===C.generation&&M(C,"paramètre Jinja invalide ou indisponible ; action annulée."),null):ae},Z=()=>{u&&(l(u.timer),u=null)},Y=()=>{for(let C of f)u&&(l(C.idleTimer),C.idleTimer=void 0),!C.idleTimer&&!C.idleFired&&!u&&!S&&(C.idleTimer=o(()=>{if(C.idleTimer=void 0,s.now()<A+C.idleAfter){Y();return}L()&&(C.idleFired=!0,y=!0,q(C,{}))},Math.max(0,A+C.idleAfter-s.now())))},de=()=>{let C=u;if(!(!C||!L())){if(Z(),!C.expected||b()===C.expected){let O=C.entry.generation;I(C.action,void 0,()=>C.entry.generation===O)}A=s.now(),Y()}},re=C=>{if(typeof C!="string"||!C||!/^(\/|\?|#)/.test(C)||C.startsWith("//"))return null;try{let O=new URL(C,r.location.href);return O.origin===r.location.origin?O.pathname+O.search+O.hash:null}catch{return null}},G=async C=>{if(!L())return;let{rule:O}=C,le=C.generation,Q=await K(C,O.action,le,C.actionTemplate),be=C.returnAfter||O.return_on_false,Ce=be&&(O.return_mode==="action"||!!O.return_action),ee=Ce?await K(C,O.return_action,le,C.returnTemplate):null;if(!L()||le!==C.generation||!Q||Ce&&!ee)return;let ae=Q.action==="navigate"?re(Q.navigation_path):null;if(Q.action==="navigate"&&!ae){M(C,"destination interne invalide.");return}let ie=be?u?.entry===C?u.origin:b():void 0,fe=C.returnAfter,oe=()=>le===C.generation;if(!be){I(Q,void 0,oe),A=s.now(),Y();return}let he=!1;I(Q,()=>{if(he||!L()||le!==C.generation)return;if(he=!0,!ae&&!Ce){M(C,"le retour précédent nécessite une action de navigation.");return}let ge=Ce?ee:{action:"navigate",navigation_path:ie,navigation_replace:!0};Z(),u={entry:C,origin:ie,expected:ae,action:ge,deadline:fe?s.now()+fe:0},fe&&(u.timer=o(de,fe)),A=s.now(),Y()},oe)},q=(C,O)=>{if(!L())return;$(C),C.data=O;let le=C.generation,Q=C.delay;Q?C.delayTimer=o(()=>{C.generation===le&&G(C)},Q):G(C)},R=(C,O)=>{if(O?.error){$(C),C.seeded=!1,C.initial=!1,M(C,"template invalide ; aucune action exécutée.");return}let le=C.onChange?v(O?.result):h(O?.result),Q=le!==null&&le!==!1,be=C.value,Ce=C.seeded,ee=C.initial!==!1;C.initial=!1,(Q||!C.onChange)&&(C.value=le),C.seeded=!0,L()&&(Q&&(Ce?le!==be:ee&&C.rule.fire_on_load===!0)&&q(C,{}),Q||($(C),C.rule.return_on_false&&u?.entry===C&&de()))},W=()=>{L()&&u?.expected&&b()!==u.expected&&(Z(),A=s.now(),Y())},J=C=>{if(!(C.isTrusted===!1||!L())&&(A=s.now(),y)){y=!1;for(let O of f)O.idleFired=!1;Y()}},ue=()=>{E=!0;for(let C of d)C.seeded=!1,C.initial=!1,$(C)},pe=()=>{E=!1;for(let C of d)C.seeded=!1;u?.deadline&&(l(u.timer),u.timer=o(de,Math.max(0,u.deadline-s.now()))),A=s.now(),Y()},ze=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],ne={add(C){l(k),c.add(C),xe&&C.host.addEventListener("hass-action",U),u?.deadline&&u.deadline<=s.now()&&(l(u.timer),u.timer=o(de,0)),u||Y()},remove(C,O){c.delete(C),xe&&C.host.removeEventListener("hass-action",U),P===C&&(P=void 0),c.size||(l(k),O?ne.dispose():k=o(()=>ne.dispose(),2e4))},dispose(){if(!S){S=!0,l(k),Z();for(let C of d)$(C),l(C.idleTimer);for(let C of g.values())C.active=!1,F(C.unsubscribe);for(let C of[...p])C.cancel();if(f.length)for(let C of ze)r.removeEventListener(C,J,_);xe&&(r.removeEventListener("location-changed",W),r.removeEventListener("popstate",W),r.removeEventListener("hashchange",W)),e.removeEventListener?.("disconnected",ue),e.removeEventListener?.("ready",pe);for(let C of c)C.host.removeEventListener("hass-action",U);c.clear(),P=void 0,a()}}};for(let C of n){let O=C.trigger==="idle"?x(C.seconds):0,le={rule:C,number:d.length+1,generation:0,seeded:!1,onChange:C.on_change===!0,delay:x(C.delay),returnAfter:x(C.return_after),idleAfter:O,actionTemplate:T(C.action),returnTemplate:T(C.return_action)};d.push(le),C.trigger==="idle"&&f.push(le)}let xe=d.some(C=>C.returnAfter||C.rule.return_on_false),ke=!1;if(ne.start=C=>{if(!(S||ke)){if(C.hass.user?.id!==t){ne.dispose();return}ke=!0;for(let O of d)if(O.rule.trigger!=="idle"){if(O.rule.trigger==="template"){if(typeof O.rule.template!="string"||!O.rule.template.trim())continue;O.subscription="template:"+O.rule.template,ce(O.subscription,{type:"render_template",template:O.rule.template,variables:{user_id:t},report_errors:!0},le=>R(O,le));continue}C.hass.user?.is_admin&&(O.subscription="event:"+O.rule.event_type,ce(O.subscription,{type:"subscribe_events",event_type:O.rule.event_type},le=>{L()&&z()?.hass.user?.is_admin&&w(le?.data,O.rule.event_data)&&q(O,le.data||{})}))}}},f.length)for(let C of ze)r.addEventListener(C,J,_);return xe&&(r.addEventListener("location-changed",W),r.addEventListener("popstate",W),r.addEventListener("hashchange",W)),e.addEventListener?.("disconnected",ue),e.addEventListener?.("ready",pe),ne}var Ha=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=t.startsWith("fr"),s=r?"Code requis":"PIN required",o=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",d=document.createElement("dialog");d.className="signature-pin-dialog",d.setAttribute("aria-label",s),d.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(z=>'<button type="button" data-digit="'+z+'">'+z+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let f=d.querySelector("form"),g=d.querySelector("input"),p=d.querySelector(".signature-pin-error"),x=d.querySelector("[data-reveal]"),b=d.querySelector("[data-clear]"),h=[...d.querySelectorAll("[data-digit]")],v=d.querySelector('button[type="submit"]');d.querySelector("h2").textContent=s,g.setAttribute("aria-label",o),g.placeholder=o,d.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),b.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),x.setAttribute("aria-label",c),v.setAttribute("aria-label",l),g.inputMode="none",g.readOnly=!0;let w=!1,_=!1,S=!1,k=()=>/^[0-9]+$/.test(g.value),A=()=>{g.disabled=x.disabled=w||_,h.forEach(z=>{z.disabled=w||_}),b.disabled=w||_||!g.value,v.disabled=w||_||!k()},E=()=>{g.type="password",x.setAttribute("aria-pressed","false"),x.setAttribute("aria-label",c)},u=()=>{S||(S=!0,g.value="",E(),d.open&&d.close(),d.remove(),a())},P=z=>{!w&&!_&&!S&&(g.value+=z,A(),g.focus())};h.forEach(z=>z.addEventListener("click",()=>P(z.dataset.digit))),b.addEventListener("click",()=>{g.value="",A(),g.focus()}),g.addEventListener("input",A),x.addEventListener("click",()=>{let z=g.type==="password";g.type=z?"text":"password",x.setAttribute("aria-pressed",String(z)),x.setAttribute("aria-label",z?r?"Masquer le code":"Hide PIN":c),g.focus()}),d.addEventListener("keydown",z=>{if(z.key==="Escape"){z.preventDefault(),z.stopPropagation(),u();return}w||_||z.ctrlKey||z.metaKey||z.altKey||(/^[0-9]$/.test(z.key)?(z.preventDefault(),P(z.key)):["Backspace","Delete"].includes(z.key)?(z.preventDefault(),g.value=z.key==="Delete"?"":g.value.slice(0,-1),A()):z.key==="Enter"&&z.target===g&&(z.preventDefault(),v.disabled||f.requestSubmit()))}),d.querySelector("[data-close]").addEventListener("click",u);let y=z=>{let{left:L,right:M,top:F,bottom:$}=d.getBoundingClientRect();return z.target===d&&(z.clientX<L||z.clientX>M||z.clientY<F||z.clientY>$)},j=!1;d.addEventListener("pointerdown",z=>{j=y(z)}),d.addEventListener("pointercancel",()=>{j=!1}),d.addEventListener("click",z=>{let L=j&&y(z);j=!1,L&&(z.preventDefault(),z.stopPropagation(),u())}),d.addEventListener("cancel",z=>{z.preventDefault(),u()}),d.addEventListener("close",u),f.addEventListener("submit",async z=>{if(z.preventDefault(),S||w||_||!k()||!f.reportValidity())return;if(!n()){g.value="",p.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",p.hidden=!1,_=!0,A();return}w=!0,p.hidden=!0;let L=g.value;g.value="",E(),A();try{let M=await i(L);if(S)return;M?(p.textContent=M,p.hidden=!1):u()}catch{if(S)return;p.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",p.hidden=!1}finally{w=!1,S||(A(),g.focus())}}),A(),e.append(d);try{d.showModal(),g.focus()}catch{u()}return{dialog:d,dismiss:u}},mi=`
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
`;var zt=new WeakMap,Ka=["hass-action","hass-more-info"];function Ua(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function fi(e,t){let n=0,i=!0;for(let a=t;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var Bs=[...new Set([...mi.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function Rs(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let r of Bs)t.style.setProperty(r,n.getPropertyValue(r));let i=t.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=mi,i.append(a),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function Ja(e,t,n,i){let{host:a,options:r,user:s}=e,{index:o,available:l}=fi(a,t);if(!l)return;if(!Ua(r,s,o))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:c,wrapper:d}=Rs(a),f=e.hass.language||e.hass.locale?.language||"en",g=f.startsWith("fr"),p=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?ui(String(r.code)):null),x={};return e.pending=x,new Promise((b,h)=>{let v=()=>{let S=fi(a,t);return zt.get(a)===e&&e.pending===x&&S.available&&S.index===o&&(!i||i())&&(!a.hass||a.hass.user?.id===s&&a.hass.connection===e.connection)};x.current=v;let _=Ha({root:c,lang:f,available:v,onDismiss:()=>{e.pending===x&&(e.pending=void 0),d.remove(),b()},onSubmit:S=>{if(typeof p!="string"||!/^[a-f0-9]{64}$/i.test(p))return g?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(ui(S)!==p.toLowerCase())return g?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!v())return g?"Commande expirée.":"Action expired.";try{b(n())}catch(k){h(k)}}});x.dismiss=_.dismiss})}function gi(e,t,n){let i=zt.get(e);return i?Ja(i,t??e,n):n()}function hi(e){let t=zt.get(e);if(t){zt.delete(e),t.pending?.dismiss();for(let n of Ka)e.removeEventListener(n,t.intercept,!0)}}function Ga(e,t,n){let i=t.pin,a=zt.get(e);if(a&&a.config===t&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(hi(e),!i||i.enabled===!1)return;let r=new WeakSet,s={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};s.intercept=o=>{if(r.delete(o))return;let l=o.composedPath()[0],{index:c}=fi(e,l);if(!Ua(i,s.user,c))return;o.preventDefault(),o.stopImmediatePropagation();let d=structuredClone(o.detail);if(d&&typeof d=="object")for(let f of Object.getOwnPropertySymbols(o.detail))d[f]=o.detail[f];Ja(s,l,()=>{let f=new CustomEvent(o.type,{detail:d,bubbles:!0,composed:!0,cancelable:!0});r.add(f),l.dispatchEvent(f)},d?.[pi])},zt.set(e,s);for(let o of Ka)e.addEventListener(o,s.intercept,!0)}var Xa=`
:host { display:block; min-width:0; container-type:inline-size }
:host([hidden]),[hidden] { display:none !important }
* { box-sizing:border-box }
ha-card {
  --surface:${D.background}; --ink:var(--primary-text-color,light-dark(#202124,#e8ebee));
  --quiet:var(--secondary-text-color,light-dark(#60636b,#acb5bf));
  --control:var(--signature-control-background,color-mix(in srgb,var(--ink) 5%,var(--surface)));
  --line:var(--signature-divider-color,color-mix(in srgb,var(--ink) 8%,transparent));
  --radius:var(--signature-control-border-radius,14px);
  --emphasis:var(--signature-font-weight-semibold,600);
  --small:var(--signature-caption-font-size,12px);
  --name-size:var(--signature-name-font-size,14px);
  display:block; padding:12px; min-width:0; overflow-wrap:anywhere; color:var(--ink); background:var(--surface);
  border:${D.border}; border-radius:${D.radius}; box-shadow:${D.shadow};
  font:var(--signature-font-weight-normal,400) var(--signature-secondary-font-size,13px)/1.3 ${D.fontFamily};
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
`;function Xe(e,t,n,i,a){let r=m("button",t,e);return a?(r.setAttribute("aria-label",n),r.title=n,r.append(H("mdi:"+a))):N(r,n),r.onclick=i,r}function bi(e,t,n,i,a=!1){let r=m("div","time-field",e);N(m("span","caption",r),t);let s=m("div","digits",r);function o(f,g,p){s.childElementCount&&N(m("span",null,s),":");let x=m("select",null,s);x.setAttribute("aria-label",t+" · "+f);for(let b=0;b<g;b++)x.add(new Option(String(b).padStart(2,"0"),b));return x.value=p,x}let l=o(i("heures","hours"),a?25:24,Math.floor(n/3600)),c=o(i("minutes","minutes"),60,Math.floor(n%3600/60)),d=n%60?o(i("secondes","seconds"),60,n%60):null;return r.append(H("mdi:clock-outline")),r.onclick=f=>{if(!f.target.closest("select")){l.focus();try{l.showPicker?.()}catch{}}},()=>{for(let f of d?[c,d]:[c])f.disabled=l.value==="24",f.disabled&&(f.value=0);return Number(l.value)*3600+Number(c.value)*60+Number(d?.value||0)}}function hn(e,t,n=!1){let i=m("label","check",e),a=m("input",null,i);return a.type="checkbox",a.checked=n,N(m("span",null,i),t),a}function Ya(e,t){if(e===nt)return t("Journée entière","All day");if(e%60)return Te(e);let n=e%3600/60;return e<3600?n+" min":Math.floor(e/3600)+" h"+(n?" "+String(n).padStart(2,"0"):"")}var xi={home:"home-outline",idle:"leaf",night:"weather-night",away:"door-open",humidite:"water-outline",fixed:"thermometer",vacances:"beach",avance_h:"clock-start"};function Za(e,t,n,i,a,r,s=!1){let o=s?" · "+t:"",l=m("div","adjust",e),c=Xe(l,"decrease",a("Diminuer","Decrease")+o,()=>g(-1),"minus"),d=m("input",null,l);d.type="number",d.inputMode="decimal",d.step=s?i.step:"any",d.min=i.min,d.max=i.max,d.setAttribute("aria-label",t+" ("+i.unit+")"),d.value=n??"",N(m("span",null,l),i.unit);let f=Xe(l,"increase",a("Augmenter","Increase")+o,()=>g(1),"plus");function g(p){let x=Number.isFinite(d.valueAsNumber)?d.valueAsNumber+p*i.step:i.min;d.value=Math.max(i.min,Math.min(i.max,Number(x.toFixed(3)))),r()}return()=>{let p=d.valueAsNumber;return c.disabled=p<=i.min,f.disabled=p>=i.max,d.validity.valid?p:NaN}}function yi(e,t,n){for(let i of e.querySelectorAll(".profile-temp")){let a=t(i.parentElement.dataset.tone);N(i,Number.isFinite(a)?n(a):""),i.hidden=!Number.isFinite(a)}}function Vs(e,{row:t,t:n,reading:i,temp:a,bounds:r},s){let o=t.block?.data?.target,l=typeof o=="string"&&Object.hasOwn(Je,o),c=t.block?kt(o)?l?o:typeof o=="number"?"fixed":"custom":null:"home",d=c,f=n("Profil","Profile");N(m("strong","profile-heading",e),f);let g=m("div","profile-grid",e);g.setAttribute("role","group"),g.setAttribute("aria-label",f);let p=[];function x(A,E){let u=Xe(g,"choice","",()=>{d=A,s()});u.dataset.tone=A,xi[A]&&u.append(H("mdi:"+xi[A])),N(m("span","choice-name",u),E);let P=H("mdi:check");return P.className="tick",u.append(P),p.push(u),u}for(let[A,E]of Object.entries(Je)){let u=x(A,n(...E));m("strong","profile-temp",u)}yi(g,i,a);let b=x("fixed",n("Fixe","Fixed")),h=m("strong",null,b);c==="custom"&&x("custom",String(o));let v=m("div","fixed-value",e),w=n("Température fixe","Fixed temperature");N(m("span","caption",v),w);let _=[i(c),r.current,i("home")].find(A=>Number.isFinite(A)&&A>=r.min&&A<=r.max),S=Za(v,w,typeof o=="number"?o:_,r,n,s);return{originalName:l?n(...Je[o]):c==="fixed"?a(o):o,read(){for(let E of p)E.setAttribute("aria-pressed",String(E.dataset.tone===d));v.hidden=d!=="fixed";let A=S();if(N(h,Number.isFinite(A)?a(A):"—"),d==="fixed"){if(!Number.isFinite(A))throw Error();return A}return d==="custom"?o:d}}}function Hs(e,t,n){let{row:i,blocks:a,dayNames:r,day:s,t:o}=t,l=m("div","slot-heading",e);N(m("strong",null,l),r[s]);let c=m("span","caption",l),d=m("div","slot-actions",l),f=m("div","slot-editor",e),g=m("div","times",f),p=bi(g,o("Début","Start"),i.start,o),x=bi(g,o("Fin","End"),i.end,o,!0),b=Vs(f,t,n),h=a[i.index-1],v=a[i.index+1],w=h&&Ee(h.to)===i.start,_=v&&Ee(v.from)===i.end,S=w||_?hn(f,o("Ajuster les créneaux voisins","Adjust adjacent slots"),!0):null,k=hn(f,""),A=!1;k.oninput=()=>{A=!0};let E=m("div","confirm",e),u="edit",P;function y(j){if(u=j,f.hidden=d.hidden=u!=="edit",E.replaceChildren(),u==="split"){let z=Math.floor((i.start+i.end)/120)*60;P=bi(E,o("Heure de séparation","Split time"),z,o),N(m("div","pending-action",E),o("Les deux créneaux garderont le même profil.","Both slots will keep the same profile."))}u==="delete"&&N(m("strong",null,E),o("Supprimer ce créneau ?","Delete this slot?")),n()}if(i.block){if(kt(i.block.data?.target)&&i.end-i.start>=120){let j=Xe(d,"split",o("Diviser le créneau","Split slot"),()=>y("split"),"content-cut");N(m("span",null,j),o("Diviser","Split"))}Xe(d,"delete",o("Supprimer le créneau","Delete slot"),()=>y("delete"),"trash-can-outline")}return{back:()=>u==="edit"?t.cancel():y("edit"),read(j){if(N(j,u==="delete"?o("Supprimer","Delete"):u==="split"?o("Diviser","Split"):o("Enregistrer","Save")),j.classList.toggle("danger",u==="delete"),u!=="edit"&&N(c,Te(i.start)+" – "+Te(i.end)),u==="delete")return a.filter((K,Z)=>Z!==i.index);if(u==="split"){let K=P();if(!(i.start<K&&K<i.end))throw Error();let Z=a.slice();return Z.splice(i.index,1,{...i.block,to:Te(K)},{...i.block,from:Te(K)}),Z}let z=p(),L=x();N(c,i.block?L>z?Ya(L-z,o):"—":o("Nouveau créneau","New slot"));let M=b.read(),F=z>i.start,$=L<i.end,U=i.block&&z>=i.start&&L<=i.end&&z<L&&(F||$)&&kt(i.block.data?.target)&&M!==i.block.data.target,I=w&&z!==i.start||_&&L!==i.end;if(k.parentElement.hidden=!U,U){A||(k.checked=!I||F&&$);let K=F&&$?o("avant et après","before and after"):F?o("avant","before"):o("après","after");N(k.nextElementSibling,o("Garder ","Keep ")+b.originalName+" "+K)}let T=U&&k.checked;return S&&(S.parentElement.hidden=T||!I),M===null?null:qa(a,i.index,z,L,M,{link:!!S?.checked,keep:T})}}}function Qa(e,t){let{week:n,day:i,row:a,dayNames:r,t:s,zone:o,preview:l,cancel:c,submit:d}=t,f=m("div","editing",e),g=m("fieldset",null,f),p=n[Ie[i]],x,b=c;if(a){g.setAttribute("aria-label",r[i]);let k=Hs(g,{...t,blocks:p},S);x=()=>({[Ie[i]]:k.read(_)}),b=k.back}else{N(m("legend",null,g),r[i]+" · "+s("Copier la journée","Copy day")),N(m("div","pending-action",g),s("Remplacer les jours sélectionnés","Replace the selected days"));let k=m("div","targets",g),A=Ie.map((E,u)=>u!==i&&hn(k,r[u]));x=()=>Object.fromEntries(Ie.filter((E,u)=>A[u]?.checked).map(E=>[E,p]))}let h=t.actions??g,v=m("div","validation",h);v.setAttribute("role","status");let w=m("div","edit-footer",h);Xe(w,"cancel",s("Annuler","Cancel"),b);let _=Xe(w,"save",s("Enregistrer","Save"),()=>{let k=S();!k||_.disabled||d(k,_,g,v)});function S(){try{let k=x();if(Object.entries(k).some(([z,L])=>!L||L.some(M=>!kt(M.data?.target)&&!n[z].includes(M)))){l(n),_.disabled=!0,N(v,a?k[Ie[i]]?s("Attribue un profil au créneau voisin avant de l’ajuster.","Assign a profile to the adjacent slot before adjusting it."):s("Choisis un profil ou une température fixe.","Choose a profile or a fixed temperature."):s("Attribue un profil à chaque créneau avant de copier la journée.","Assign a profile to each slot before copying the day."));return}let A={...n,...k},E=mn(o),u=z=>ct(z[Ie[E.day]]).find(L=>L.start<=E.time&&L.end>E.time).block,P=u(n),y=u(A),j=!!P!=!!y||P?.data?.target!==y?.data?.target;return N(v,j?s("Le créneau actif change. Le chauffage peut repasser en Auto.","The current slot changes. Heating may switch back to Auto."):""),l(A),_.disabled=!Object.keys(k).length||JSON.stringify(A)===JSON.stringify(n),A}catch{l(n),_.disabled=!0,N(v,s("Vérifie les horaires, les chevauchements et la température.","Check the times, overlapping slots and temperature."))}}return g.oninput=g.onchange=S,S(),f}function er(e,{data:t,attributes:n,reading:i,t:a,actions:r,cancel:s,submit:o}){let l=m("div","editing",e),c=m("fieldset","profile-editor",l);N(m("legend",null,c),a("Températures des profils","Profile temperatures")),N(m("span","caption",c),a("Pour tous les créneaux de cette pièce.","For every slot in this room."));let d={min:10,max:25,step:.5,unit:"°C"};function f(P,y,j,z,L=d){let M=m("div","profile-row",P);return M.dataset.tone=y,M.append(H("mdi:"+xi[y])),N(m("strong",null,M),j),Za(M,j,z,L,a,u,!0)}let g=Object.entries(Je).map(([P,y])=>[P,f(c,P,a(...y),i(P))]),p=i("vacances"),x=Number.isFinite(p),b=m("div","vacation",c),h=hn(b,a("Vacances","Vacation"),x),v=m("div","vacation-settings"),w=f(v,"vacances",a("Température","Temperature"),p??Math.min(17,i("away")??17)),_=f(v,"avance_h",a("Anticipation","Lead time"),Number.isFinite(t.avance_h)?t.avance_h:x?0:2,{min:0,max:24,step:.5,unit:"h"}),S=m("span","caption",v);h.onchange=()=>{h.checked?(b.append(v),v.scrollIntoView({block:"nearest"})):v.remove()},x&&b.append(v);let k=m("div","validation",r??c);k.setAttribute("role","status");let A=m("div","edit-footer",r??c);Xe(A,"cancel",a("Annuler","Cancel"),s);let E=Xe(A,"save",a("Enregistrer","Save"),()=>{let P=u();E.disabled||o(P,E,c,k)});function u(){let P=g.map(([M,F])=>[M,F()]),y={...t,...Object.fromEntries(P)};if(h.checked){y.vacances=w(),y.avance_h=_();let M=y.avance_h===24?"24 h":Ya(y.avance_h*3600,a);N(S,y.avance_h>0?a("Reprise du planning "+M+" avant le retour.","Schedule resumes "+M+" before your return."):a("Aucune anticipation.","No early restart."))}else x&&(delete y.vacances,delete y.avance_h);let j=JSON.stringify(y),z=[...j].length,L=P.some(([,M])=>!Number.isFinite(M))||h.checked&&!Number.isFinite(y.vacances)?a("Saisis des températures de 10 à 25 °C par pas de 0,5 °C.","Enter temperatures from 10 to 25 °C in 0.5 °C steps."):h.checked&&!Number.isFinite(y.avance_h)?a("Choisis de 0 à 24 h par pas de 30 min.","Choose 0 to 24 h in 30-minute steps."):z>(n?.max??255)||z<(n?.min??0)?a("Vérifie la longueur autorisée par l’assistant Texte.","Check the text helper length limits."):"";return N(k,L),E.disabled=!!L||j===JSON.stringify(t),j}return c.oninput=c.onchange=u,u(),l}var xn=new WeakMap,Ks=[["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"],["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]],tr=e=>e/nt*100+"%",nr=e=>{let t=e?.data?.target;return e?typeof t=="number"?"fixed":Object.hasOwn(Je,t)?t:"custom":"gap"},Wt=e=>!!e&&!["unknown","unavailable"].includes(e.state),ir=e=>(e.locale?.language||e.language||"en").startsWith("fr")?0:1;function bn(e,t,n,i,a){let r=m("button","icon-button "+t,e);return r.append(H("mdi:"+n)),r.setAttribute("aria-label",i),r.title=i,r.onclick=a,r}function Us(e,t,n,i){let a=e.host,r=t.entity,s=ir(i),o=(ee,ae)=>s?ae:ee,l=Ks[s],c=i.config?.time_zone,d=i.config?.unit_system?.temperature||"°C",f=Ne(i,2).format,g=ee=>f(ee)+" "+d,p,x,b=ee=>ja(x,t,ee),h=ee=>{if(!ee)return o("Hors plage","Outside schedule");let ae=ee.data?.target;if(typeof ae=="number")return g(ae);if(!Object.hasOwn(Je,ae))return String(ae??o("Actif","Active"));let ie=b(ae);return Je[ae][s]+(Number.isFinite(ie)?" · "+g(ie):"")},v,w,_,S,k,A,E,u,P,y,j,z=m("style");N(z,Xa);let L=m("ha-card","schedule");L.classList.toggle("modal",!!a.closeSchedule),e.replaceChildren(z,L);let M=m("div","header",L),F=H("mdi:calendar-clock");m("span","icon",M).append(F);let $=m("div","title",M),ce=m("div","name",$),U=m("div","caption",$),I=m("div","setpoint",M),T=bn(M,"refresh","refresh",o("Actualiser","Refresh"),C);a.closeSchedule&&bn(M,"close","close",o("Fermer","Close"),a.closeSchedule);let K=a.closeSchedule?m("div","modal-body",L):L,Z=m("div","summary",K),Y=m("div","current",Z),de=m("div","next",Z),re=m("div","notice",K);re.setAttribute("role","status");let G=m("div","week",K),q=m("div","axis",G);for(let ee of[0,6,12,18,24])N(m("span",null,q),ee+" h");let R=Ie.map((ee,ae)=>{let ie=m("button","day",G);ie.setAttribute("aria-label",l[ae]),ie.onclick=()=>{_=ae,ke()},N(m("span","weekday",ie),l[ae].slice(0,3));let fe=m("span","track",ie);return{button:ie,track:fe}}),W=m("div","detail",K),J=a.closeSchedule?m("fieldset","modal-actions",L):null;function ue(ee){v=ee,w=ee&&Ie.map(ae=>ct(ee.week[ae]))}function pe(ee){ee.forEach((ae,ie)=>{let{button:fe,track:oe}=R[ie];fe.setAttribute("aria-pressed",String(ie===_)),fe.disabled=!!S,fe.toggleAttribute("data-today",ie===y.day),oe.replaceChildren();for(let{start:he,end:ge,block:Oe}of ae){let Ke=m("span","segment",oe);Ke.style.width=tr(ge-he),Ke.dataset.tone=nr(Oe),Ke.title=Te(he)+" – "+Te(ge)+" · "+h(Oe)}ie===y.day&&(m("span","marker",oe).style.left=tr(y.time))})}function ze(ee){let{active:ae,next:ie,day:fe,offset:oe}=Ta(ee,y);if(Y.replaceChildren(),de.replaceChildren(),N(m("span","caption",Y),o("Prévu maintenant","Scheduled now")),N(m("strong",null,Y),h(ae.block)),ie){let he=Te(ie.start),ge=oe?(oe===1?o("Demain","Tomorrow"):l[fe])+" · "+he:o("À ","At ")+he;N(m("span","caption",de),ge),N(m("strong",null,de),h(ie.block))}else N(m("span","caption",de),o("Prochain changement","Next change")),N(m("strong",null,de),o("Aucun","None"))}function ne(){return v?.source&&fn(i,r)&&!a.preview&&!a.editMode}function xe(ee){J?.childElementCount&&(J.replaceChildren(),K.scrollTop=0),W.replaceChildren();let ae=m("div","bar",W);if(N(m("strong",null,ae),l[_]),ne()){let ie=m("div","day-tools",ae);if(t.profiles_entity&&d==="°C"){let fe=o("Profils","Profiles"),oe=bn(ie,"profiles","tune-variant",fe,()=>le());N(m("span",null,oe),fe),oe.disabled=!x}ee.some(fe=>fe.block)&&bn(ie,"copy","content-copy",o("Copier la journée","Copy day"),()=>Q())}else N(m("span","caption",ae),o("Lecture seule","Read only"));for(let ie of ee){let{start:fe,end:oe,block:he}=ie,ge=m(ne()?"button":"div","slot",W);ge.dataset.tone=nr(he),y.day===_&&fe<=y.time&&oe>y.time&&ge.setAttribute("aria-current","time"),m("span","dot",ge),N(m("span","hours",ge),Te(fe)+" – "+Te(oe)),N(m("span","profile",ge),h(he)),ne()&&(ge.append(H(he?"mdi:pencil-outline":"mdi:plus")),ge.onclick=()=>Q(ie))}}function ke(){let ee=!S&&_===y?.day;y=mn(c);let ae=i.states?.[r],ie=i.states?.[t.climate_entity];if(F.icon=t.icon||"mdi:calendar-clock",typeof i.themes?.darkMode=="boolean"&&(L.style.colorScheme=i.themes.darkMode?"dark":"light"),N(ce,t.name||ae?.attributes?.friendly_name||r||o("Planning","Schedule")),N(U,o("Planning hebdomadaire","Weekly schedule")),I.hidden=!t.climate_entity,!I.hidden){let ge=ie?.attributes?.temperature,Oe=Wt(ie)?ie.state==="off"?o("Arrêt","Off"):Number.isFinite(ge)?g(ge):"—":"—";I.replaceChildren(),N(m("span","caption",I),o("Consigne","Setpoint")),N(m("strong",null,I),Oe)}let fe=i.states?.[t.profiles_entity];p!==fe&&(p=fe,x=d==="°C"?Pa(fe?.state):null,S==="slot"&&yi(W,b,g));let oe=Wt(ae)&&!!v;if(G.toggleAttribute("data-editing",S==="slot"),G.hidden=!oe||S==="profiles",W.hidden=Z.hidden=!oe,J&&(J.hidden=!oe),T.disabled=E||!!S,N(re,r?Wt(ae)?P?o("Lecture impossible. Réessaie avec Actualiser.","Cannot read the schedule. Try refreshing."):v?t.profiles_entity&&!x?o("Profils indisponibles. Valeurs de secours affichées.","Profiles unavailable. Showing fallback values."):"":o("Chargement…","Loading…"):o("Planning indisponible","Schedule unavailable"):o("Choisis une entité de planning.","Select a schedule entity.")),!oe)return;(_==null||ee)&&(_=y.day);let he=[v,t,_,y.day,Math.floor(y.time/60),!!ne(),ae,fe];j&&he.every((ge,Oe)=>ge===j[Oe])||(j=he,ze(w),!S&&(pe(w),xe(w[_])))}async function C(){if(!(A||S||E||!Wt(i.states?.[r]))){E=!0,P=!1,ke();try{ue(await Ia(i,r))}catch{ue(void 0),P=!0}finally{E=!1,A||ke()}}}function O(){S=!1,j=void 0,ke()}function le(){if(!ne()||k||E||!x)return;let ee=t.profiles_entity,{state:ae,attributes:ie}=p;S="profiles",W.replaceChildren(),ke();let fe=er(W,{data:x,attributes:ie,reading:b,t:o,actions:J,cancel:O,submit:(oe,he,ge,Oe)=>gi(a,he,async()=>{if(!(k||A||!ne()||!he.isConnected)){if(t.profiles_entity!==ee||i.states?.[ee]?.state!==ae){N(Oe,o("Profils modifiés ailleurs. Annule puis rouvre les profils.","Profiles changed elsewhere. Cancel and reopen profiles."));return}k=ge.disabled=!0,J&&(J.disabled=!0);try{await i.callService("input_text","set_value",{entity_id:ee,value:oe}),A||O()}catch{A||N(Oe,o("Enregistrement impossible. Vérifie l’assistant Texte et tes droits.","Cannot save. Check the text helper and permissions."))}finally{k=ge.disabled=!1,J&&(J.disabled=!1)}}})});J?K.scrollTop=0:fe.scrollIntoView({block:"nearest"})}function Q(ee){if(!ne()||k||E)return;S=ee?"slot":"copy",j=void 0,G.toggleAttribute("data-editing",!!ee),T.disabled=!0,W.replaceChildren();let ae=i.states?.[t.climate_entity]?.attributes,ie={unit:d,min:ae?.min_temp??(d==="°F"?45:10),max:ae?.max_temp??(d==="°F"?95:35),step:ae?.target_temp_step>0?Number(ae.target_temp_step):d==="°F"?1:.5,current:ae?.temperature},fe=Qa(W,{week:v.week,day:_,row:ee,dayNames:l,t:o,reading:b,temp:g,bounds:ie,zone:c,actions:J,preview:oe=>pe(Ie.map(he=>ct(oe[he]))),cancel:O,submit:(oe,he,ge,Oe)=>gi(a,he,async()=>{if(k||A||!ne()||!he.isConnected)return;let Ke=Ze=>{k=ge.disabled=Ze,J&&(J.disabled=Ze)};Ke(!0);let Tt=()=>!A&&ne()&&Wt(i.states?.[r])&&he.isConnected;try{let Ze=await Oa(i,r,v.source,oe,Tt);if(!Tt())return;if(Ze.conflict){N(Oe,o("Planning modifié ailleurs. Annule puis actualise avant de réessayer.","Schedule changed elsewhere. Cancel and refresh before retrying."));return}ue(Ze),S=!1,ke()}catch{A||N(Oe,o("Enregistrement impossible. Vérifie le planning et tes droits.","Could not save. Check the schedule and your permissions."))}finally{Ke(!1)}})});J?K.scrollTop=Math.max(0,K.scrollHeight-Math.max(K.clientHeight,W.offsetHeight)):fe.scrollIntoView({block:"nearest"})}function be(){A||(document.hidden||ke(),u=setTimeout(be,6e4-Date.now()%6e4+25))}function Ce(){document.hidden||(ke(),C())}return document.addEventListener("visibilitychange",Ce),be(),C(),{rawConfig:n,lang:s,zone:c,unit:d,user:i.user,update(ee,ae){let ie=i.states?.[r];i=ee,t=ae,S&&!ne()&&(S=!1,j=void 0),ke(),ie!==i.states?.[r]&&C()},dispose(){A=!0,clearTimeout(u),document.removeEventListener("visibilitychange",Ce)}}}function ar(e,t,n,i=t){let a=xn.get(e),r=ir(n);!a||a.rawConfig!==i||a.lang!==r||a.zone!==n.config?.time_zone||a.unit!==(n.config?.unit_system?.temperature||"°C")||a.user?.id!==n.user?.id||a.user?.is_admin!==n.user?.is_admin?(a?.dispose(),xn.set(e,Us(e,t,i,n))):a.update(n,t)}function rr(e){xn.get(e)?.dispose(),xn.delete(e)}var or=wt+`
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
`;var yn=new WeakMap,Js=1,Gs=2,Xs=4,Ys=8,Zs=new Set(["unavailable","unknown"]),vi={open_cover:{direction:"opening",state:"open",end:100,feature:Js},close_cover:{direction:"closing",state:"closed",end:0,feature:Gs}};function Qs(e){let t=e?.state??"unavailable",n=!!e&&!Zs.has(t),i=e?.attributes,a=V(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,s=n?i?.supported_features??0:0;return{state:t,available:n,position:r,features:s,assumed:i?.assumed_state===!0,moving:t==="opening"||t==="closing",positionControl:r!=null&&!!(s&Xs)}}function wi(e,t){return!(e.features&t.feature)&&!e.positionControl?!1:e.assumed?!0:e.moving?e.state!==t.direction:e.position==null?e.state!==t.state:e.position!==t.end}var el={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function tl(e){let t=m("div","illustrated-cover",e),n=m("div","window-frame",t),i=m("div","window-glass",n);i.setAttribute("aria-hidden","true"),m("span","window-bar",i),m("span","window-slats",i);let a=m("div","scale window-scale",n),r=m("input","window-ruler",a);return r.type="range",{frame:n,scale:a,input:r,setBounds(s,o,l){r.min=String(s),r.max=String(o),r.step=String(l)},paint(s,o,l){l||(r.value=String(s)),r.setAttribute("aria-valuetext",o)}}}function nl(e,t,n){let i=e.host,a=t.entity,r=ve(n),s=m("style");s.textContent=or;let o=m("ha-card","cover");e.replaceChildren(s,o);let l=m("div","heading-row",o),c=m("button","heading",l),d=m("span","icon-box",c),f=H("mdi:window-shutter");m("span","icon",d).append(f);let g=un(l,d,i,t.mode_badge?.tap_action),p=m("span","words",c),x=m("span","name",p),b=m("span","subtitle",p),h=t.variant==="illustrated"?tl(o):null;o.toggleAttribute("data-illustrated",!!h);let v=m("div","controls",o),w=m("button","step",v);w.append(H("mdi:chevron-down"));let _=m("button","position",v),S=m("span","setpoint",_),k=m("span","reading",S),A=m("span","unit",S),E=H("mdi:stop");E.classList.add("stop"),_.append(E);let u=m("button","step",v);u.append(H("mdi:chevron-up"));let P=h??Be(o),{scale:y,input:j}=P;P.setBounds(0,100,1);let z,L,M,F,$,ce,U;function I(){let re=U??$?.position??L.position,G=re!=null?`${re} %`:el[L.state]?.[M?0:1]??"—";if(N(k,re??G),N(A,re==null?"":"%"),S.toggleAttribute("data-text",re==null),o.toggleAttribute("data-open",re>0||L.moving||L.state==="open"),o.toggleAttribute("data-moving",L.moving),o.toggleAttribute("data-ruler",L.positionControl),h){let R=re??(L.state==="open"?100:L.state==="closed"?0:null);h.frame.toggleAttribute("data-position-known",R!=null),h.frame.style.setProperty("--opening",`${R??100}%`)}u.disabled=!!$||!wi(L,vi.open_cover),w.disabled=!!$||!wi(L,vi.close_cover);let q=L.moving&&!!(L.features&Ys);E.hidden=!q,_.disabled=!q||$?.service==="stop_cover",_.setAttribute("aria-label",q?`${M?"Arrêter":"Stop"} · ${G}`:G),y.hidden=!L.positionControl,j.disabled=y.hidden||!!$,y.hidden||P.paint(re,G,U!=null)}function T(){clearTimeout(ce),$=void 0}function K(re,G,q){U=void 0,_e(z,i,a,{action:"perform-action",perform_action:`cover.${re}`,target:{entity_id:a},...q==null?{}:{data:{position:q}}},G)!==!1&&(T(),$={service:re,position:q,before:L},ce=setTimeout(()=>{T(),I()},5e3)),I()}function Z(re,G){let q=vi[re];$||!wi(L,q)||(L.features&q.feature?K(re,G):K("set_cover_position",G,q.end))}w.addEventListener("click",()=>Z("close_cover",w)),u.addEventListener("click",()=>Z("open_cover",u)),_.addEventListener("click",()=>{_.disabled||K("stop_cover",_)}),j.addEventListener("input",()=>{j.disabled||!Number.isInteger(j.valueAsNumber)||(U=j.valueAsNumber,I())}),j.addEventListener("change",()=>{let re=j.valueAsNumber;!j.disabled&&Number.isInteger(re)&&re>=0&&re<=100&&(re!==L.position||L.moving)?K("set_cover_position",j,re):Y()});function Y(){U=void 0,I()}j.addEventListener("blur",Y),j.addEventListener("pointercancel",Y);function de(re,G){z=re;let q=z.states?.[a];if(L=Qs(q),L.positionControl||(U=void 0),$){let{service:W,before:J}=$;(!L.available||L.features!==J.features||L.state!==J.state||W!=="stop_cover"&&L.position!==J.position)&&T()}M=(z.locale?.language||z.language||"").startsWith("fr");let R=String(G.name||q?.attributes?.friendly_name||a||(M?"Volet":"Cover"));N(x,R),N(b,G.subtitle),b.hidden=!G.subtitle,c.disabled=!a,c.setAttribute("aria-label",[R,G.subtitle].filter(Boolean).join(" · ")),se(c,z,i,a,{...G,tap_action:G.tap_action??{action:"more-info"}}),j.setAttribute("aria-label",`Position · ${R}`),w.setAttribute("aria-label",M?"Fermer":"Close"),u.setAttribute("aria-label",M?"Ouvrir":"Open"),typeof z.themes?.darkMode=="boolean"&&(o.style.colorScheme=z.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",te(G.color,"")),f.style.color=te(G.icon_color,""),f.icon=G.icon||q?.attributes?.icon||(L.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),g(z,G,M),F?.remove(),F=we(z,G,r),F&&d.append(F),Me(o,z,G,r),I()}return{rawConfig:n,variant:t.variant,card:o,update:de,dispose:T}}function sr(e,t,n,i=t){let a=yn.get(e);(!a||a.rawConfig!==i||a.variant!==t.variant||a.card.parentNode!==e)&&(a?.dispose(),a=nl(e,t,i),yn.set(e,a)),a.update(n,t)}function lr(e){yn.get(e)?.dispose(),yn.delete(e)}var cr=wt+`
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
`;var wn=new WeakMap,ki={action:"more-info"},il={tap_action:{action:"toggle"},hold_action:ki},dr=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],vn=e=>!!e&&!["unknown","unavailable"].includes(e.state),_i=e=>"#"+e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("");function ur(e){let t=m("button","switch",e);return t.setAttribute("role","switch"),(n,i,a,r,s)=>{t.disabled=!vn(r),t.setAttribute("aria-label",s),t.setAttribute("aria-checked",String(r?.state==="on")),se(t,n,i,a,il)}}function al(e,t,n){let i=m("section","light",e),a=m("div","device-row",i),r=m("button","heading",a),s=H("mdi:lightbulb-outline");m("span","icon",r).append(s);let o=m("span","name",r),l=m("div","palette",a),c=ur(a);l.setAttribute("role","group");let d,f,g=_i(dr[2][2]);function p(h,v){!vn(f)||!ut(f)||_e(d,t,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:h}},v)}let x=dr.map(([h,v,w])=>{let _=m("button","swatch",l),S=_i(w);return _.style.setProperty("--swatch",S),_.addEventListener("click",()=>p(w,_)),{button:_,hex:S,fr:h,en:v}}),b=m("input","color-picker",m("label","swatch custom-color",l));return b.type="color",b.value=g,b.addEventListener("change",()=>{let h=b.value.slice(1).match(/../g).map(v=>Number.parseInt(v,16));p(h,b),b.value=g}),(h,v)=>{d=h;let w=f;f=d.states?.[n];let _=v?"Lumière":"Light",S=pt(f),k=S&&_i(S);f!==w&&k&&(g=k,b.value=k);let A=f?.state==="on";i.style.setProperty("--tone",A?k||"var(--yellow-color,#d89a43)":"var(--quiet)"),s.icon=A?"mdi:lightbulb-on":"mdi:lightbulb-outline",N(o,_),se(r,d,t,n,{tap_action:ki}),c(d,t,n,f,_),l.hidden=!ut(f),l.setAttribute("aria-label",v?"Couleurs de la lumière":"Light colors");for(let{button:E,hex:u,fr:P,en:y}of x)E.disabled=!vn(f),E.setAttribute("aria-label",v?P:y),E.setAttribute("aria-pressed",String(k===u));b.disabled=!vn(f),b.setAttribute("aria-label",v?"Choisir une autre couleur":"Choose another color")}}function rl(e,t){let n=e.host,i=t.entity,a=ve(t),r=m("style");r.textContent=cr;let s=m("ha-card","humidifier");e.replaceChildren(r,s);let o=m("div","device-row",s),l=m("button","heading",o),c=m("span","icon-box",l),d=H("mdi:air-humidifier");m("span","icon",c).append(d);let f=m("span","name",l),g=ur(o),p=m("output","setpoint",s),x=m("span","",p);N(m("span","unit",p),"%");let b=Be(s),{scale:h,input:v}=b,w=m("div","bounds",s);w.setAttribute("aria-hidden","true");let _=m("span","",w),S=m("span","",w),k=t.light_entity&&al(s,n,t.light_entity),A,E,u,P,y,j,z,L=U=>`${j(U)} %`;function M(){let U=u??P??E?.value;p.hidden=U==null,U!=null&&N(x,j(U));let I=!!E&&E.min<E.max;h.hidden=w.hidden=!I,v.disabled=!I||P!=null,I&&(N(_,L(E.min)),N(S,L(E.max)),b.paint(U,L(U),u!=null))}function F(){clearTimeout(y),P=void 0}v.addEventListener("input",()=>{v.disabled||!Number.isFinite(v.valueAsNumber)||(u=v.valueAsNumber,M())}),v.addEventListener("change",()=>{let U=v.valueAsNumber;u=void 0,!v.disabled&&Number.isFinite(U)&&U!==E.value&&U>=E.min&&U<=E.max&&_e(A,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:U}},v)!==!1&&(P=U,y=setTimeout(()=>{F(),M()},5e3)),M()});let $=()=>{u=void 0,M()};v.addEventListener("blur",$),v.addEventListener("pointercancel",$);function ce(U){A=U;let I=A.states?.[i],K=(A.locale?.language||A.language||"en").startsWith("fr");j=Ne(A,2).format;let Z=t.name||I?.attributes?.friendly_name||i||(K?"Humidificateur":"Humidifier");N(f,Z),l.disabled=!i,se(l,A,n,i,{...t,tap_action:t.tap_action??ki}),g(A,n,i,I,Z);let Y=K?"Consigne d’humidité":"Target humidity";p.setAttribute("aria-label",Y),v.setAttribute("aria-label",Y),d.icon=t.icon||I?.attributes?.icon||(I?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),s.toggleAttribute("data-on",I?.state==="on"),typeof A.themes?.darkMode=="boolean"&&(s.style.colorScheme=A.themes.darkMode?"dark":"light"),s.style.setProperty("--accent-override",te(t.color,"")),d.style.color=te(t.icon_color,"");let de=E;E=si(I),!E||de?.min!==E.min||de?.max!==E.max||de?.step!==E.step?(u=void 0,F(),E&&b.setBounds(E.min,E.max,E.step)):de.value!==E.value&&F(),k?.(A,K),z?.remove(),z=we(A,t,a),z&&c.append(z),Me(s,A,t,a),M()}return{config:t,card:s,update:ce,dispose:F}}function pr(e,t,n){let i=wn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=rl(e,t),wn.set(e,i)),i.update(n)}function mr(e){wn.get(e)?.dispose(),wn.delete(e)}var At=`
:host { display:block; min-width:0 }
* { box-sizing:border-box }
:host([hidden]),[hidden] { display:none !important }
ha-card {
  --surface:${D.background};
  --ink:var(--primary-text-color,#202124);
  --quiet:var(--secondary-text-color,#59595d);
  --reading-section-gap:9px;
  display:grid; gap:var(--reading-section-gap); min-width:0; padding:13px;
  color:var(--ink); background:var(--surface);
  border:${D.border};
  border-radius:${D.radius};
  box-shadow:${D.shadow};
  font-family:${D.fontFamily};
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
`;function St(e,t,n){if(!t.length)return[];let i=m("div","reading-sections",e);return t.map(a=>{let r=m(a.collapsible?"details":"section","reading-section",i),s=a.layout==="tile"&&!a.collapsible&&!!a.name;r.classList.toggle("section-tile",s),r.classList.toggle("section-inline",a.layout==="inline");let o=m(a.collapsible?"summary":"h3","section-title",r),l=m("span","section-caption",o);if(a.icon){let g=m("span","section-icon",l);g.append(H(a.icon)),r.style.setProperty("--section-tone",te(a.color,"var(--quiet)")),r.classList.add("with-icon"),s&&r.prepend(g)}let c=m("span",null,l);a.collapsible?(o.classList.add("section-summary"),o.append(H("mdi:chevron-right"))):o.hidden=!a.name;let d=m("div","section-items",r),f=a.items.map(g=>{let p=m(g.tap_action||g.entity&&n?"button":"div","section-reading",d),x=m("span","reading-dot",p);x.setAttribute("aria-hidden","true");let b=m("span","reading-name",p),h=m("span","reading-state",p);return g.tap_action&&!g.entity&&(p.classList.add("reading-action"),p.append(H("mdi:chevron-right"))),{row:p,dot:x,name:b,value:h}});return{title:c,rows:f,defaultAction:n,tile:s}})}function ol(e,t){if(t.state!=null)return t.state;if(!t.entity)return"";let n=e.states[t.entity],i=t.attribute?n?.attributes[t.attribute]:n?.state;if(i==null||["unknown","unavailable"].includes(i))return"—";let a=Se(e,t.entity,t.attribute);return!a.numeric||t.unit==null?a.text:[a.value,t.unit].filter(Boolean).join(" ")}function Ct(e,t,n,i){e.forEach(({title:a,rows:r,defaultAction:s,tile:o},l)=>{let c=t.sections[l];N(a,c.name),r.forEach(({row:d,dot:f,name:g,value:p},x)=>{let b=c.items[x],h=n.states[b.entity],v=b.name??(b.state==null?h?.attributes.friendly_name??b.entity:""),w=ol(n,b);N(g,v),g.hidden=o||!v,N(p,w),p.hidden=w==null||w==="",o&&d.localName==="button"&&d.setAttribute("aria-label",[v||c.name,w].filter(Boolean).join(" · ")),f.hidden=!b.color,b.color&&d.style.setProperty("--reading-tone",te(b.color,"var(--quiet)")),b.tap_action?se(d,n,i,b.entity,b):b.entity&&s&&se(d,n,i,b.entity,{...b,tap_action:s})})})}var fr=At+`
.printer {
  --surface:${D.background};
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
  color:var(--ink); font-family:${D.fontFamily}; font-variant-numeric:tabular-nums; line-height:1.35;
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
  aspect-ratio:16 / 9; border-radius:${D.radius}; background:var(--control);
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
  display:grid; min-width:0; border:${D.border}; border-radius:${D.radius};
  background:var(--surface); box-shadow:${D.shadow}; font-size:var(--signature-caption-font-size,12px);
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
`;function Re(e,t,n){let i=document.createElementNS("http://www.w3.org/2000/svg",t);for(let[a,r]of Object.entries(n))i.setAttribute(a,r);return e.append(i),i}function gr(e,t){let n=Re(e,"svg",{class:"reel",viewBox:"0 0 100 100","aria-hidden":!0,focusable:!1}),i=Re(n,"defs",{});function a(w,_,S=!1){let k="ams-"+t+"-"+w,A=Re(i,"linearGradient",{id:k,x2:S?0:1,y2:S?1:0});for(let[E,u,P=1]of _)Re(A,"stop",{offset:E,"stop-color":u,"stop-opacity":P});return"url(#"+k+")"}let r=a("rim",[[0,"#9398a3"],[.22,"#f8f9fc"],[.6,"#e1e3e9"],[1,"#a5a9b5"]]),s=a("face",[[0,"#fafbff"],[.48,"#d7dae3"],[1,"#b8bdca"]],!0),o=a("shade",[[0,"#0a0c1a",.35],[.13,"white",.08],[.26,"white",.38],[.41,"white",0],[.74,"#121426",.1],[1,"#111324",.48]],!0),l=Re(i,"pattern",{id:"ams-turns-"+t,width:2.7,height:100,patternUnits:"userSpaceOnUse"});Re(l,"path",{d:"M1 0V100",stroke:"white","stroke-opacity":.32,"stroke-width":.7}),Re(l,"path",{d:"M2 0V100",stroke:"black","stroke-opacity":.12,"stroke-width":.6});let c=Re(n,"g",{transform:"rotate(6 50 50)"}),d=(w,_,S,k)=>Re(c,"ellipse",{cx:w,cy:49,rx:_,ry:S,fill:k});d(25,17,42,r),d(28,16,41,s);let f=14,g=38,p=w=>`M29 ${49-w}H72V${49+w}H29A${w*.38} ${w} 0 0 1 29 ${49-w}Z`;Re(c,"path",{d:p(f),fill:r});let x=Re(c,"g",{class:"winding"}),b=["currentColor","url(#ams-turns-"+t+")",o].map(w=>Re(x,"path",{fill:w}));Re(c,"path",{class:"unknown-winding",d:"M36 35V63H53V35Z",fill:"currentColor"}),d(71,18,42,r),d(75,17,41,s);for(let w of[29,33,37]){let _=d(75,w*.395,w,"none");_.setAttribute("stroke","#9096a8"),_.setAttribute("stroke-width","1.2"),_.setAttribute("stroke-dasharray","1.3 2.8"),_.setAttribute("opacity",".55")}d(75,8.5,20,r),d(75.5,7.2,17.5,"#737986"),d(77,5.7,16,o);let h,v;return({percent:w,color:_})=>{if(_!==v&&(n.style.color=_||"var(--quiet)",v=_),w!==h&&(h=w,x.setAttribute("visibility",w>0?"visible":"hidden"),w>0)){let S=Math.sqrt(f**2+(g**2-f**2)*w/100),k=p(S);for(let A of b)A.setAttribute("d",k)}}}var zi=new WeakMap,hr=new WeakMap,sl=new Set(["pause","resume","stop"]),br=Object.freeze({}),_r=new Set(["unknown","unavailable","offline"]),xr={running:["Impression","Printing"],pause:["En pause","Paused"],prepare:["Préparation","Preparing"],slicing:["Tranchage","Slicing"],init:["Initialisation","Starting"],idle:["Au repos","Idle"],finish:["Terminée","Complete"],failed:["Échec","Failed"],canceled:["Arrêtée","Stopped"],offline:["Hors ligne","Offline"],unavailable:["Indisponible","Unavailable"],unknown:["Inconnu","Unknown"]},Ai={printing:"running",paused:"pause",preparing:"prepare",completed:"finish",finished:"finish",cancelled:"canceled",stopped:"canceled",error:"failed"},ll=[["nozzle_entity","Buse","Nozzle","nozzle_target_entity","mdi:printer-3d-nozzle-outline"],["bed_entity","Plateau","Bed","bed_target_entity","mdi:radiator"],["chamber_entity","Enceinte","Chamber","chamber_target_entity","mdi:cube-outline"]],cl=[["finish","Fin","Finished"],["duration","Durée","Duration"],["weight","Filament prévu","Planned filament"]],Si=new Set(["running","prepare","slicing","init","pause"]),yr=/^(?:unknown|unavailable|empty|none|\?)$/i,dl={s:1/60,min:1,h:60,d:1440},_n={action:"more-info"},ul={tap_action:_n},pl={action:"toggle"},Et=e=>!!e&&!_r.has(e.state),Dt=e=>!!e&&e!=="none"&&e.action!=="none";function $e(e,t=""){return m("button",("entity-info "+t).trim(),e)}function Bt(e,t){let n=e?.[t];if(n?.platform!=="bambu_lab"||!n.device_id)return br;let i=hr.get(e);if(!i){i=new Map;for(let[a,r]of Object.entries(e)){let{device_id:s,platform:o,translation_key:l}=r;if(!s||o!=="bambu_lab")continue;let c=a.startsWith("button.")&&sl.has(l),d=a.startsWith("image.")&&l==="cover_image";!c&&!d||(i.has(s)||i.set(s,{}),i.get(s)[l]??=a)}hr.set(e,i)}return i.get(n.device_id)??br}function Ci(e,t){let n=V(e?.state),i=dl[e?.attributes?.unit_of_measurement??"min"];return n===null||n<0||!Number.isFinite(i)?null:kr(Math.round(n*i),t)}function kr(e,t){let n=Math.floor(e/60),i=new Intl.NumberFormat(t),a=e%60;return[n&&i.format(n)+" h",(a||!n)&&i.format(a)+" min"].filter(Boolean).join(" ")}function zr(e,t,n){let i=e?.state;if(/^(?:[01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(i))return i;let a=Date.parse(i);if(!Number.isFinite(a))return null;let r=t.locale?.time_zone==="local"?void 0:t.config?.time_zone,s=t.locale?.time_format,o=s==="12"?!0:s==="24"?!1:void 0;return new Intl.DateTimeFormat(n,{hour:o===!1?"2-digit":"numeric",minute:"2-digit",timeZone:r,hour12:o}).format(a)}function vr(e){let t=e?.state;return/^\d{4}-\d{2}-\d{2}[T ]/.test(t)?Date.parse(t):NaN}function ml(e){let t=String(e??"").trim(),n=t.split(/_\d+(?:[.,]\d+)?-\d+(?:[.,]\d+)?mm_/i);if(n.length!==2)return t;let[i,a]=n.map(s=>s.replaceAll("_"," ").trim()),r=a.split(" ")[0];return r&&i.toLowerCase().startsWith(r.toLowerCase()+" ")?a.replace(" - "," · "):t}function fl(e){let t=e?.attributes;if(!Et(e))return{kind:"unavailable"};if(t?.empty===!0||e.state.toLowerCase()==="empty")return{kind:"empty"};let n=t?.color,i=/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(n)&&!(n.length===9&&n.endsWith("00"))?n.slice(0,7):null,a=[t?.name,e.state,t?.type].find(g=>typeof g=="string"&&g.trim()&&!yr.test(g.trim()))?.trim()??"?",r=typeof t?.color_name=="string"?t.color_name.trim():"",s=t?.unknown===!0?"?":r&&!yr.test(r)&&!a.toLowerCase().includes(r.toLowerCase())?a+" · "+r:a,o=V(t?.remain),l=t?.remain_enabled!==!1&&o!==null&&o>=0&&o<=100?o:null,c=V(t?.remaining_weight_g),d=V(t?.tray_weight),f=c!==null&&c>=0?c:l!==null&&d>0?d*(l/100):null;return{kind:"spool",material:s,color:i,active:t?.active===!0,percent:l,weight:f}}function gl(e){let t=m("span","device-icon",e),n=H("mdi:printer-3d");t.append(n);let i=$e(t,"model-preview"),a=m("img","",i);a.alt="",a.decoding="async",a.referrerPolicy="no-referrer";let r;function s(o){i.hidden=!o,n.hidden=o}return s(!1),a.addEventListener("load",()=>s(!!r)),a.addEventListener("error",()=>s(!1)),{icon:n,update(o,l,c,d){let f=Et(o)?rt(o.attributes?.entity_picture):null,g=f?new URL(f):null;g?.origin===location.origin&&g.pathname.startsWith("/api/image_proxy/")&&g.searchParams.set("state",o.state);let p=g?.href;r!==p&&(r=p,s(!1),r?a.src=r:a.removeAttribute("src"));let x=c?"Agrandir l’image du modèle":"Enlarge model image";i.title!==x&&(i.title=x,i.setAttribute("aria-label",x)),d(i,l)}}}function hl(e,t,n){let i=m("div","camera-frame",t),a=m("button","camera",i),r=m("img","",a);r.alt="",r.decoding="async",r.referrerPolicy="no-referrer";let s=m("span","camera-empty",a);s.append(H("mdi:video-off-outline"));let o=m("span","",s),l=m("div","camera-tools",i),c=m("span","camera-zoom",l);c.setAttribute("aria-hidden","true"),c.append(H("mdi:arrow-expand"));let d=m("span","",c),f,g,p,x,b=!1,h=!1;function v(){N(o,!f||b?x?"Caméra indisponible":"Camera unavailable":x?"Chargement de la caméra…":"Loading camera…")}function w(){if(!f||!h||document.visibilityState==="hidden")return;let k=new URL(f);k.pathname.startsWith("/api/camera_proxy/")&&k.origin===location.origin&&k.searchParams.set("_",Date.now()),r.src=k.href}function _(){clearInterval(g),g=void 0}function S(){_(),w(),h&&f&&n.startsWith("camera.")&&(g=setInterval(w,1e4))}return r.addEventListener("load",()=>{r.hidden=!1,s.hidden=!0}),r.addEventListener("error",()=>{b=!0,r.hidden=!0,s.hidden=!1,v()}),r.hidden=!0,{tools:l,connect(){p||h||(globalThis.IntersectionObserver?(p=new IntersectionObserver(([k])=>{!p||h===k.isIntersecting||(h=k.isIntersecting,S())}),p.observe(a)):(h=!0,S()))},disconnect(){p?.disconnect(),p=void 0,h=!1,_()},update(k,A){x=A;let E=k.states?.[n],u=Et(E)?rt(E.attributes?.entity_picture):null;f!==u&&(f=u,b=!1,f||(r.removeAttribute("src"),r.hidden=!0,s.hidden=!1),S()),a.disabled=!E;let P=x?"Agrandir la caméra":"Enlarge camera";a.setAttribute("aria-label",P),N(d,x?"Agrandir":"Enlarge"),v(),se(a,k,e,n,{tap_action:_n})}}}function bl(e,t,n){let i=m(n?"ha-card":"section","ams",e),a=m("header","ams-header",i);m("h3","",a).append(H(n?"mdi:record-circle-outline":"mdi:printer-3d-nozzle-outline"),"AMS");let s=$e(a,"humidity");n&&s.append(H("mdi:water-outline"));let o=m("span","",s),l=m("ul","spools",i);n&&l.style.setProperty("--trays",Math.min(4,t.length));let c=t.map((d,f)=>{let g=m("li","spool",l),p=$e(g,"spool-info"),x=m("span","spool-heading",p),b=n?null:m("span","swatch",x);b?.setAttribute("aria-hidden","true"),N(m("span","slot",x),`A${f+1}`);let h=n?gr(x,f):null,v=m("strong","material",x),w=n?m("span","color-name",x):null,_=m("span","spool-amounts",p),S=m("strong","spool-percent",_),k=m("span","spool-weight",_);return{id:d,row:g,button:p,swatch:b,paintSpool:h,material:v,colorName:w,amounts:_,percent:S,weight:k}});return{humidity:s,humidityText:o,rows:c}}function wr(e,t,n,i,a,r=!1){let s=m("div",r?"layer":"temperature",e),o=$e(s,"label");o.tabIndex=-1;let l=m("div","measure-value",s),c=t?$e(l,"measured"):m("span","measured",l),d=m("span","",c),f=m("small","",c),g=n?$e(l,r?"total":"target"):null,p=g?m("small","",g):null;return{group:s,id:t,targetId:n,fr:i,en:a,layer:r,label:o,measured:c,main:d,unit:f,target:g,targetValue:p}}function xl(e,t){let n=t.variant==="combined",i=m("style");i.textContent=fr;let a=m("div",n?"printer combined":"printer");e.replaceChildren(i,a);let r=m("ha-card","printer-header",a),s=m("header","device",r),o=m("h2","",s),l=m("span","",o),c=n?m("span","print-badge",o):null,d=$e(c??o,"status");d.setAttribute("aria-live","polite");let f=$e(s,"job"),g=gl(r),p=n?m("progress","progress",r):null;p&&(p.max=100);let x=m("div","summary-values",r),b=$e(c??x,"completion"),h=m("span","label",b),v=m("strong","",b),w=m("span","",v);N(m("small","",v)," %");let _=m("div","schedule",x),S=$e(_,"remaining"),k=m("span","label",S),A=m("strong","",S),E=$e(_,"eta"),u=n?m("span","label",E):null,P=n?m("strong","",E):E,y=t.layer_entity||t.total_layers_entity?wr(x,t.layer_entity,t.total_layers_entity,"Couche","Layer",!0):null,j=m("div","timings",r),z=$e(j,"stage"),L=$e(j,"elapsed"),M=m("div","print-result",n?x:r),F=cl.map(([G,q,R])=>{let W=$e(M);return{key:G,fr:q,en:R,row:W,label:m("span","label",W),value:m("strong","result-value",W)}}),$=n?m("ha-card","camera-panel",a):a,ce=t.camera_entity?hl(e.host,$,t.camera_entity):null,U=m(n?"div":"ha-card","temperatures",$),I=n?null:m("h3","",U),T=m("div","measures",U),K=ll.filter(([G])=>t[G]).map(([G,q,R,W,J])=>{let ue=wr(T,t[G],t[W],q,R);if(n){let pe=m("span","temperature-heading");pe.append(H(J),ue.label),ue.group.prepend(pe)}return ue});U.hidden=!K.length,n&&($.hidden=!ce&&U.hidden),y&&K.push(y);let Z=t.ams_humidity_entity||t.ams_tray_entities?.length?bl(a,t.ams_tray_entities??[],n):null,Y=m("footer","controls",a),de=[["pause","mdi:pause","Pause","Pause"],["stop","mdi:stop","Arrêter","Stop"],["light","mdi:lightbulb-outline","Lumière","Light"]].map(([G,q,R,W])=>{let J=G==="light"&&ce,ue=m("button",`command ${G}`,J?ce.tools:Y),pe=H(q);return ue.append(pe),{key:G,button:ue,icon:pe,label:m("span","",ue),fr:R,en:W}}),re=t.sections?.length?St(m("ha-card","",a),t.sections,_n):[];return{config:t,card:a,modelPreview:g,name:l,job:f,status:d,camera:ce,sections:re,values:x,completion:b,progressLabel:h,percentage:w,remaining:S,combined:n,bar:p,etaLabel:u,etaValue:P,remainingLabel:k,time:A,schedule:_,timings:j,eta:E,elapsed:L,stage:z,result:M,resultRows:F,readingsTitle:I,layer:y,rows:K,ams:Z,controls:Y,actions:de}}function yl(e,t,n){let i=t.states?.[e.end_time_entity],a=vr(i),r=vr(t.states?.[e.start_time_entity]),s=a<=Date.now(),o=Number.isFinite(a)&&!s?null:zr(i,t,n),l=s&&a>=r?Math.round((a-r)/6e4):null,c=Ci(t.states?.[e.elapsed_time_entity],n);return{finish:[o,e.end_time_entity],duration:[c??(l===null?null:kr(l,n)),c===null?e.start_time_entity:e.elapsed_time_entity]}}function vl(e,t,n,i,a,r,s,o){if(r!=="finish"&&!(e.combined&&s)){e.result.hidden=!0;return}let l=Se(n,t.filament_weight_entity),c=r==="finish"?yl(t,n,i):{};c.weight=[l.numeric?l.text:null,t.filament_weight_entity];for(let{key:d,fr:f,en:g,row:p,label:x,value:b}of e.resultRows){let[h,v]=c[d]??[null];p.hidden=h===null,N(x,a?f:g),N(b,h),o(p,v)}e.result.hidden=e.resultRows.every(({row:d})=>d.hidden)}function wl(e,t,n,i,a,r,s){let o=!t.entity||r!=="idle"&&!_r.has(r),l=k=>n.states?.[t[k]],c=V(l("progress_entity")?.state),d=c===null?null:Math.max(0,Math.min(100,c)),f=Ci(l("remaining_time_entity"),i),g=zr(l("end_time_entity"),n,i),p=Ci(l("elapsed_time_entity"),i),x=!t.entity||Si.has(r),b=l("stage_entity");vl(e,t,n,i,a,r,x,s);let h=e.combined?x:o&&e.result.hidden;e.completion.hidden=!h||d===null,e.bar&&(e.bar.hidden=e.completion.hidden,e.bar.setAttribute("aria-label",a?"Progression":"Progress"),!e.bar.hidden&&e.bar.getAttribute("value")!==String(d)&&(e.bar.value=d)),e.remaining.hidden=!h||f===null||!x,e.eta.hidden=!h||!g||!x||r==="pause",e.schedule.hidden=e.remaining.hidden&&e.eta.hidden,e.layer&&(e.layer.group.hidden=!o),e.values.hidden=(e.combined?e.result.hidden:e.completion.hidden)&&e.schedule.hidden&&(!e.layer||e.layer.group.hidden),e.elapsed.hidden=!h||p===null;let v=Et(b)?Le(n,t.stage_entity):"",w=b?.state?.toLowerCase(),_=v===e.status.textContent||(Ai[w]??w)===r;e.stage.hidden=!h||!x||!v||_,e.timings.hidden=e.elapsed.hidden&&e.stage.hidden,N(e.progressLabel,a?"Progression":"Progress"),N(e.remainingLabel,a?e.combined?"Temps restant":"Restant":"Remaining");let S="";d!==null&&(S=d===c?Se(n,t.progress_entity).value:je(n,d,t.progress_entity)),N(e.percentage,S),N(e.time,f),e.etaLabel&&N(e.etaLabel,a?"Fin prévue":"ETA"),N(e.etaValue,e.combined?g:(a?"Fin à ":"Ends at ")+(g??"")),N(e.elapsed,(a?"Écoulé ":"Elapsed ")+(p??"")),N(e.stage,v),s(e.completion,t.progress_entity),s(e.remaining,t.remaining_time_entity),s(e.eta,t.end_time_entity),s(e.elapsed,t.elapsed_time_entity),s(e.stage,t.stage_entity)}function _l(e,t,n,i,a,r){let s=n.states?.[t.light_entity],o=r==="pause",l=Bt(n.entities,t.entity),c=p=>t[`${p}_action`]??(l[p]?{action:"perform-action",perform_action:"button.press",target:{entity_id:l[p]}}:void 0),d=c("pause"),f=c("resume"),g=c("stop");typeof g=="string"&&(g={action:g}),Dt(g)&&g.confirmation==null&&(g={...g,confirmation:{text:a?"Arrêter cette impression ?":"Stop this print?"}});for(let{key:p,button:x,icon:b,label:h,fr:v,en:w}of e.actions){let _=p==="pause",S=p==="light",k=_&&o?"resume":p,A=_?o?f:d:S?pl:g;x.hidden=_?!Dt(d)&&!Dt(f):S?!t.light_entity:!Dt(g);let E=r==="running"||o||!_&&r==="prepare";e.combined&&!S&&!E&&(x.hidden=!0);let u=t[`${k}_action`]==null&&l[k],P=u?n.states?.[u]?.state:void 0;if(x.disabled=S?!Et(s):!Dt(A)||!E||!!u&&(!P||P==="unavailable"),S){let y=s?.state==="on";x.setAttribute("aria-pressed",String(y)),x.setAttribute("aria-label",a?v:w),x.title=a?v:w,b.icon=y?"mdi:lightbulb-on":"mdi:lightbulb-outline"}_&&(b.icon=o?"mdi:play":"mdi:pause"),N(h,_&&o?a?"Reprendre":"Resume":a?v:w),se(x,n,i,S?t.light_entity:t.entity,S?{tap_action:A,hold_action:_n}:{tap_action:A})}e.controls.hidden=e.actions.every(({button:p})=>p.hidden||p.parentElement!==e.controls)}function Ar(e,t,n,i){let a=zi.get(e);(!a||a.config!==i)&&(a?.camera?.disconnect(),a=xl(e,i),zi.set(e,a));let r=n.locale?.language||n.language||"en",s=(n.language||r).startsWith("fr"),o=(p,x)=>{x&&se(p,n,e.host,x,ul)},l=n.states?.[t.entity]?.state?.toLowerCase()??"unavailable",c=Object.hasOwn(Ai,l)?Ai[l]:l,d=n.states?.[t.job_entity];N(a.name,t.name||(s?"Imprimante 3D":"3D printer"));let f=Bt(n.entities,t.entity).cover_image;a.modelPreview.icon.icon=t.icon||"mdi:printer-3d",a.modelPreview.update(c==="idle"?void 0:n.states?.[f],f,s,o),a.job.hidden=!Et(d)||c==="idle",N(a.job,a.combined?ml(d?.state):d?.state),a.combined&&(a.job.title=d?.state??""),a.card.dataset.status=c,a.status.hidden=!t.entity;let g=Object.hasOwn(xr,c)&&xr[c][s?0:1];N(a.status,a.combined&&c==="running"?s?"En cours":"Printing":g||Le(n,t.entity)),o(a.status,t.entity),o(a.job,t.job_entity),a.camera?.connect(),a.camera?.update(n,s),wl(a,t,n,r,s,c,o),a.readingsTitle&&N(a.readingsTitle,s?"Températures":"Temperatures");for(let p of a.rows){let x=a.combined&&p.layer?s?"Couches":"Layers":s?p.fr:p.en;N(p.label,x);let b=Se(n,p.id),h=b.numeric?b.value:"—",v=!p.layer&&b.unit?" "+b.unit:"";if(N(p.main,h),N(p.unit,v),p.id&&p.measured.setAttribute("aria-label",x+" "+h+v),o(p.label,p.id??p.targetId),o(p.measured,p.id),p.target){let w=Se(n,p.targetId),_=V(n.states?.[p.targetId]?.state),S=!p.layer&&_===(w.unit==="°F"?32:0),k=!Si.has(c)||S&&p.targetId===t.chamber_target_entity;p.target.hidden=!p.layer&&(!w.numeric||!a.combined&&k);let A=p.layer?w.value:w.text;if(a.combined&&!p.layer){S&&(A=s?"Arrêt":"Off");let E=w.numeric&&!S&&!!v&&b.unit===w.unit;p.group.toggleAttribute("data-shared-unit",E),p.group.toggleAttribute("data-long-values",E&&h.length+w.value.length>6)}if(!p.target.hidden){let E=p.layer?s?"Nombre total de couches":"Total layers":x+" · "+(s?"Cible":"Target");N(p.targetValue," / "+A),p.target.setAttribute("aria-label",E+" "+A),p.layer||(p.target.title=(s?"Cible ":"Target ")+A),o(p.target,p.targetId)}}}if(a.ams){let p=Se(n,t.ams_humidity_entity);a.ams.humidity.hidden=!t.ams_humidity_entity||!p.numeric,N(a.ams.humidityText,(s?"Humidité ":"Humidity ")+p.text),o(a.ams.humidity,t.ams_humidity_entity);let x=Ne(n,0);for(let b of a.ams.rows){let h=fl(n.states?.[b.id]),v=h.active&&Si.has(c);b.row.dataset.kind=h.kind,b.row.toggleAttribute("data-active",!!v);let w=h.kind==="empty"?s?"Vide":"Empty":h.material||"—";if(b.paintSpool){b.paintSpool(h);let[_,...S]=w.replace(/^Bambu(?: Lab)?\s+/i,"").split(" · ");N(b.material,_),N(b.colorName,S.join(" · ")),b.button.title=w,b.button.setAttribute("aria-current",v?"true":"false"),b.row.toggleAttribute("data-low",h.percent!=null&&h.percent<=5),b.row.toggleAttribute("data-unknown",h.kind==="spool"&&h.percent==null)}else b.swatch.style.setProperty("--spool",h.color??""),N(b.material,w);b.percent.hidden=h.percent==null,b.weight.hidden=h.weight==null,b.amounts.hidden=b.percent.hidden&&b.weight.hidden,b.percent.hidden||N(b.percent,x.format(h.percent)+" %"),b.weight.hidden||N(b.weight,x.format(h.weight)+" g"),o(b.button,b.id)}}_l(a,t,n,e.host,s,c),Ct(a.sections,t,n,e.host)}function Sr(e){zi.get(e)?.camera?.disconnect()}var kl=xt+At+`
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
`,Cr=new WeakMap,Ei=e=>e&&(e.action??e)!=="none";function Er(e,t){if(Ei(t))return m("button","measure-action",e)}function Mr(e,t,n,i,a,r,s){e&&(e.setAttribute("aria-label",[r,s].filter(Boolean).join(" · ")),se(e,t,n,i,{tap_action:a}))}function zl(e,t){let n=m("style");n.textContent=kl;let i=m("ha-card");i.classList.toggle("side-sections",t.sections_position==="side"&&!!t.sections?.length),e.replaceChildren(n,i);let a=m("div","heading",i),r=[t.tap_action,t.hold_action,t.double_tap_action].some(Ei),s=m(r?"button":"div","identity",a),o=m("span","icon",s),l=H("mdi:gauge");o.append(l);let c=m("span",null,s),d=m("span","name",c),f=m("span","subtitle",c),g=m(Ei(t.badge?.tap_action)?"button":"span","badge",a),p=m("div","gauge-area",i),x=m("div","gauge",p),b=Er(p,t.value_tap_action),h=m("div","face",x),{paintDial:v}=bt(h),w=m("div","reading",h),_=m("span","label",w),S=m("div","number",w),k=m("span",null,S),A=m("span","unit",S),E=m("div","bounds",x),u=m("span",null,E),P=m("span",null,E),y=m("dl","measurements",i),j=(t.information??[]).map(L=>{let M=m("div",null,y),F=m("dt","measurement-name",M),$=m("dd","measurement-value",M);return{description:F,value:m("span",null,$),unit:m("span","unit",$),action:Er(M,L.tap_action)}});y.hidden=!j.length;let z=St(i,t.sections??[]);return{config:t,card:i,heading:a,identity:s,icon:o,glyph:l,name:d,subtitle:f,badge:g,gauge:x,paintDial:v,label:_,value:k,unit:A,lower:u,upper:P,gaugeAction:b,measurements:j,sections:z}}function Lr(e,t,n){let i=Se(t,n.entity,n.attribute);N(e.value,i.numeric?i.value:"—");let a=i.numeric?n.unit??i.unit:"";return N(e.unit,a),a}function Nr(e,t,n,i){let a=Cr.get(e);(!a||a.config!==i)&&(a=zl(e,i),Cr.set(e,a));let r=n.states[t.entity],s=r?.attributes.friendly_name??t.entity,o=(n.language||n.locale?.language||"").startsWith("fr"),l=t.name||s||(o?"Jauge":"Gauge"),c=t.label||s||l;a.card.style.setProperty("--tone",te(t.color)),a.glyph.icon=t.icon||r?.attributes.icon||"mdi:gauge",N(a.name,l),a.name.hidden=t.show_name===!1,N(a.subtitle,t.subtitle),a.subtitle.hidden=!t.subtitle,a.icon.querySelector(".signature-alert-badge")?.remove();let d=we(n,t);d&&a.icon.append(d),a.icon.hidden=t.show_name===!1&&!d,a.identity.hidden=a.name.hidden&&a.subtitle.hidden&&a.icon.hidden,a.identity.localName==="button"&&se(a.identity,n,e.host,t.entity,t);let f=t.badge,g=f?.name||(f?.entity?Le(n,f.entity):"");N(a.badge,g),a.badge.hidden=!g,a.heading.hidden=a.identity.hidden&&a.badge.hidden,a.badge.style.setProperty("--badge-tone",te(f?.color,"var(--quiet)")),a.badge.localName==="button"&&se(a.badge,n,e.host,f.entity??t.entity,f);let{min:p=0,max:x=100}=t,b=t.attribute?r?.attributes[t.attribute]:r?.state,h=V(b),v=h===null?null:Math.max(0,Math.min(1,(h-p)/(x-p)));a.paintDial(v||null),N(a.label,c);let w=Lr(a,n,t),_=[a.value.textContent,w].filter(Boolean).join(" ");Mr(a.gaugeAction,n,e.host,t.entity,t.value_tap_action,c,_);let S=t.unit??(t.attribute?"":r?.attributes.unit_of_measurement??""),k=Ne(n,6),A=E=>[k.format(E),S].filter(Boolean).join(" ");if(N(a.lower,A(p)),N(a.upper,A(x)),h===null)for(let E of["role","aria-label","aria-valuemin","aria-valuemax","aria-valuenow","aria-valuetext"])a.gauge.removeAttribute(E);else a.gauge.setAttribute("role","meter"),a.gauge.setAttribute("aria-label",c),a.gauge.setAttribute("aria-valuemin",p),a.gauge.setAttribute("aria-valuemax",x),a.gauge.setAttribute("aria-valuenow",Math.max(p,Math.min(x,h))),a.gauge.setAttribute("aria-valuetext",_);a.measurements.forEach((E,u)=>{let P=t.information[u],y=P.name||n.states[P.entity]?.attributes.friendly_name||P.entity;N(E.description,y);let j=Lr(E,n,P),z=[E.value.textContent,j].filter(Boolean).join(" ");Mr(E.action,n,e.host,P.entity,P.tap_action,y,z)}),Ct(a.sections,t,n,e.host)}var Al=At+`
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
`,Pr=new WeakMap,jr="mdi:format-list-bulleted";function Sl(e,t){let n=m("style");n.textContent=Al;let i=m("ha-card");e.replaceChildren(n,i);let a=m("header","details-heading",i);a.hidden=t.show_name===!1,i.classList.toggle("headingless-details",a.hidden);let r=m("span","details-icon",a),s=H(jr);r.append(s);let o=m("h2","details-name",a),l=St(i,t.sections??[]);return{config:t,card:i,icon:r,glyph:s,name:o,sections:l}}function Tr(e,t,n,i){let a=Pr.get(e);(!a||a.config!==i)&&(a=Sl(e,i),Pr.set(e,a));let r=(n.language||n.locale?.language||"").startsWith("fr");N(a.name,t.name||(r?"Détails":"Details")),a.glyph.icon=t.icon||jr,a.card.style.setProperty("--tone",te(t.color)),a.icon.querySelector(".signature-alert-badge")?.remove();let s=we(n,t);s&&a.icon.append(s),Ct(a.sections,t,n,e.host)}var Cl=`
:host { display:block; min-width:0; height:100% }
* { box-sizing:border-box }
ha-card {
  --radius:${D.radius};
  --square-surface:${D.background};
  display:block; position:relative; isolation:isolate; height:100%; min-height:120px;
  background:var(--square-surface); color:var(--primary-text-color);
  border:${D.border};
  border-radius:var(--radius);
  box-shadow:${D.shadow};
  font-family:${D.fontFamily};
}
ha-card.tint { background:color-mix(in srgb,var(--dp-accent) 16%,var(--square-surface)) }
button { margin:0; padding:0; border:0; font:inherit; color:inherit; background:none; cursor:pointer; text-align:start; touch-action:manipulation }
button:focus-visible { outline:2px solid var(--primary-color,#03a9f4); outline-offset:-2px }
.surface { position:absolute; inset:0; width:100%; height:100%; border-radius:max(0px,calc(var(--radius) - 1px)) }
@media (hover:hover) { .square:not(.no-hover) .surface:hover { background:color-mix(in srgb,currentColor calc(${D.hoverOpacity} * 100%),transparent) } }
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
`,qr=new WeakMap;function Pe(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function El(e){let t=qr.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=Cl;let i=Pe("ha-card","square"),a=Pe("button","surface"),r=Pe("div","body"),s=Pe("span","main-icon"),o=Pe("div","title"),l=Pe("button","value"),c=Pe("span","number"),d=Pe("span","unit");l.append(c,d);let f=Pe("button","secondary"),g=Pe("span","art");g.setAttribute("aria-hidden","true");let p=Pe("div","footer"),x=Pe("div","buttons"),b=Pe("span","alert");p.append(f,x),r.append(s,o,l,g,p),i.append(a,r,b),e.replaceChildren(n,i);let h={card:i,body:r,surface:a,icon:s,title:o,value:l,number:c,unit:d,secondary:f,art:g,buttons:x,alert:b,subViews:new Map};return qr.set(e,h),h}function Ml(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:t.entity||e.entity,index:n}]:[])}function Ll(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function Nl(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function Pl(e,t,n,i){let{buttons:a,card:r,subViews:s}=e,o=Ml(n),l=o.filter(p=>De(i,p.visibility,p.entity)),c=new Set(l.map(p=>p.index));for(let[p,x]of s)c.has(p)||(x.element.remove(),s.delete(p));let d=null;for(let p of l){let x=s.get(p.index);if(!x){let P=Pe("button","sub"),y=Pe("span","sub-icon"),j=Pe("span","sub-label"),z=Pe("span","sub-alert");P.append(y,j,z),x={element:P,icon:y,label:j,badge:z},s.set(p.index,x)}let{element:b,icon:h,label:v,badge:w}=x;b.dataset.position=String(p.index+1),b.dataset.pinIndex=String(p.index+1),(b.previousElementSibling!==d||b.parentNode!==a)&&a.insertBefore(b,d?d.nextElementSibling:a.firstElementChild),d=b;let _=i.states?.[p.entity],S=p.type==="switch",k=p.name??_?.attributes?.friendly_name??p.entity??"",A=[];(p.show_name===!0||p.name&&p.show_name!==!1)&&A.push(k),(p.show_state||p.attribute)&&A.push(et(i,p.entity,p));let E=A.join(" · ");N(v,E),v.hidden=!E||S,b.setAttribute("aria-label",[k,...A.filter(P=>P!==k)].filter(Boolean).join(" · ")),b.title=b.getAttribute("aria-label"),b.classList.toggle("switch",S),S?(b.setAttribute("role","switch"),b.setAttribute("aria-checked",["on","locked","open"].includes(_?.state)?"true":"false")):(b.removeAttribute("role"),b.removeAttribute("aria-checked")),h.hidden=p.show_icon===!1||S,h.hidden||Fe(h,i,p.entity,{icon:p.icon}),We(b,{...p,color:p.color??n.color},i,p.entity);let u=we(i,n,p.entity?[p.entity]:[]);w.replaceChildren(...u?[u]:[]),se(b,i,t.host,p.entity,Nl(p))}a.toggleAttribute("hidden",l.length===0);let f=n.controls==="measure",g=Ll(n,o);a.classList.toggle("measure",f),a.classList.toggle("corner",g),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",g&&l.length>0)}var Fr={tap_action:{action:"more-info"}};function Ir(e,t,n){let i=El(e),{card:a,surface:r,icon:s,title:o,value:l,number:c,unit:d,secondary:f,art:g,alert:p}=i,x=t.entity,b=n.states?.[x],h=t.name??b?.attributes?.friendly_name??x??"",v=Ve(n,t.secondary,x),w=v.text.trim()!=="",_=t.state==null?Se(n,x,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},S=_.unit,k=t.illustration||t.image,A=!1;if(k){let F=Fe(g,n,x,t);A=!!F&&(F.localName==="img"||!!F.querySelector("img"))}g.toggleAttribute("hidden",!A),s.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!k),s.hidden||(Fe(s,n,x,{icon:t.icon}),We(s,t,n,x)),a.classList.toggle("no-icon",s.hidden),a.classList.toggle("illustrated",A),a.classList.toggle("art-centered",A&&t.art_align==="center"),a.classList.toggle("card-action-only",t.card_only_action===!0);let E=V(t.progress_max);a.toggleAttribute("data-progress",E>0),E>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(V(b?.state)??0)*100/E))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",t.auto_height===!0);let u=t.auto_height===!0&&!A&&t.controls!=="measure",P=u&&!s.hidden&&t.icon_position==="bottom_right";a.classList.toggle("compact-header",u&&!P&&t.compact_header===!0),a.classList.toggle("icon-bottom-right",P),a.classList.toggle("value-right",t.value_alignment==="right"),a.classList.toggle("no-hover",t.hover===!1),a.classList.toggle("multiline",t.multiline===!0),a.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",t.center_value_without_secondary===!0&&!w&&!t.auto_height&&!A&&t.controls!=="measure"),a.style.setProperty("--dp-accent",te(t.color));let y=te(t.border_color,"");a.style.boxShadow=y?"inset 0 0 0 2px "+y:"",N(o,h),o.toggleAttribute("hidden",t.show_name===!1),o.title!==h&&(o.title=h),N(c,_.value),N(d,S),l.classList.toggle("textual",P&&!_.numeric),l.toggleAttribute("hidden",t.show_state===!1||_.value==="");let j=[_.value,S].filter(Boolean).join(" ");l.title!==j&&(l.title=j);let z=[h,j].filter(Boolean).join(" · ");l.ariaLabel!==z&&(l.ariaLabel=z),l.disabled=t.card_only_action===!0,se(l,n,e.host,x,Fr),f.toggleAttribute("hidden",!w),ot(f,v.text,t.secondary_bold===!0),f.title!==v.text&&(f.title=v.text),f.toggleAttribute("disabled",!v.entity||t.card_only_action===!0),f.style.pointerEvents=v.entity?"":"none",v.entity&&se(f,n,e.host,v.entity,Fr),r.ariaLabel!==h&&(r.ariaLabel=h),se(r,n,e.host,x,t),Pl(i,e,t,n);let L=ve(t),M=we(n,t,L);p.classList.toggle("on-icon",!s.hidden),p.replaceChildren(...M?[M]:[]),Me(a,n,t,L)}var kn=new WeakMap,He={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},zn=new Set(["off","standby"]),Dr=new Set(["switch","light","input_boolean","fan","remote"]),Or={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},jl=`
:host {display:block;min-width:0;-webkit-tap-highlight-color:transparent}
:host([hidden]),[hidden] {display:none!important}
* {box-sizing:border-box}
.carousel {container-type:inline-size;display:flex;align-items:center;gap:3px;height:52px;color:var(--primary-text-color);font-family:${D.fontFamily}}
.rail {display:flex;gap:7px;min-width:0;flex:1;height:52px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;scroll-snap-type:x mandatory;overscroll-behavior-inline:contain}
.rail::-webkit-scrollbar {display:none}
.activity,.empty {height:52px;min-width:0;display:flex;gap:5px;align-items:center;padding:2px 6px;border-radius:${D.radius};background:${D.background};border:${D.border};box-shadow:${D.shadow};scroll-snap-align:start}
.rail>.activity {flex:0 0 auto;width:max-content;max-width:100%}
@media (hover:hover) {
  .activity:hover {
    --activity-hover-tint:color-mix(in srgb,currentColor calc(${D.hoverOpacity}*100%),transparent);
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
.rail {border-radius:${D.radius}}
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
`;function An(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function it(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function Tl(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(Dr.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&it(t,He.volume)?"volume":["tv","projector"].includes(i)&&it(t,He.turn_on|He.turn_off)?"power":it(t,He.play|He.pause)?"play_pause":it(t,He.volume)?"volume":it(t,He.turn_on|He.turn_off)?"power":"none"}function Br(e,t,n){if(!An(t))return;let i=e.entity.split(".")[0],a=zn.has(t.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(Dr.has(i)||i==="media_player"&&it(t,He[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&it(t,He.volume))return"media_player.volume_set";if(n==="play_pause"){let r=Ot(t.state);if(it(t,r?He.pause:He.play))return r?"media_player.media_pause":"media_player.media_play"}}}function Rr(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!An(t)||zn.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:Qt(t)}function ql(e,t,n,i,a=Rr(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return Ve(e,t.secondary,t.entity).text;if(!An(n))return Le(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!zn.has(n.state)&&r.media_title?a?r.media_title+" · "+Ge(a.position):r.media_title:Le(e,t.entity)}function Vr(e){let{hass:t,item:n,entity:i,mode:a}=e.current,r=Rr(n,i,a);r?.ticking?e.stopPlayback??=en(e.el,()=>Vr(e)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null);let s=ql(t,n,i,a,null),o=r?" · "+Ge(r.position):"";if(e.detail.classList.toggle("with-clock",!!r),e.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),d=" · "+Ge(c);e.clock.dataset.reserve!==d&&(e.clock.dataset.reserve=d)}N(e.detailLabel,s),N(e.clockValue,o);let l=[e.name.textContent,s+o].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}var Mi=e=>e==null||e==="none"||e.action==="none";function $r(e,t){let{current:n,host:i}=e,a=Br(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:t/100}),_e(n.hass,i,n.item.entity,r,t==null?e.command:e.input)}function Fl(e){let t=m("article","activity"),n=m("button","main"),i=m("span","art"),a=m("span","copy"),r=m("span","name"),s=m("span","detail"),o=m("span","detail-label",s),l=m("span","detail-clock",s),c=m("span","clock-value",l);a.append(r,s),n.append(i,a);let d=m("button","command"),f=H("mdi:power");d.append(f);let g=m("label","volume"),p=m("input","level"),x=m("output","percentage");p.type="range",p.min=0,p.max=100,p.step=1,x.setAttribute("aria-hidden","true"),g.append(p,x),t.append(n,d,g);let b={el:t,host:e,main:n,art:i,name:r,detail:s,detailLabel:o,clock:l,clockValue:c,command:d,glyph:f,volume:g,input:p,output:x};d.addEventListener("click",()=>$r(b)),p.addEventListener("pointerdown",()=>{clearTimeout(b.reconcile),b.dragging=!0});for(let h of["pointerup","pointercancel","lostpointercapture","blur"])p.addEventListener(h,()=>{b.dragging=!1});return p.addEventListener("input",()=>{x.textContent=p.value+" %"}),p.addEventListener("change",()=>{$r(b,Number(p.value)),clearTimeout(b.reconcile),b.reconcile=setTimeout(()=>{!b.dragging&&b.el.isConnected&&b.serverLevel!=null&&(p.value=String(b.serverLevel),x.textContent=b.serverLevel+" %")},2e3)}),b}function Il(e,t,n,i,a){let r=e.current?.hass,s=e.policyParent!==n||e.policyItem!==t;if(!s&&r&&r.connection===i.connection&&mt(r,i)&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&e.ids.every(g=>r.states?.[g]===i.states?.[g])&&e.alertSensors.every(g=>r.states?.[g]===i.states?.[g]))return;let o=i.states?.[t.entity],l=Tl(t,o);e.current={hass:i,item:t,entity:o,mode:l};let c=t.name??o?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",c),e.name.textContent=c,Vr(e),e.main.disabled=t.tap_action!=null&&Mi(t.tap_action)&&Mi(t.hold_action)&&Mi(t.double_tap_action),se(e.main,i,e.host,t.entity,t),Fe(e.art,i,t.entity,t),s&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:qt(n.alert_manager,t.alert_manager)},e.alertSensors=Xt(e.policy),e.ids=ve(t));let d=e.alertSensors.map(g=>i.states?.[g]);if(s||e.lang!==a||d.some((g,p)=>e.sources[p]!==g)){let g=we(i,e.policy,e.ids);e.badge?.remove(),g&&e.art.append(g),e.badge=g,e.sources=d,e.lang=a,Me(e.el,i,e.policy,e.ids)}let f=Br(t,o,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let g=Ot(o?.state),p=An(o)&&!zn.has(o.state);e.glyph.icon=l==="power"?"mdi:power":g?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!f;let x=l==="power"?a[p?5:4]:a[g?7:6];e.command.title=x+" · "+c,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(p)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let g=o?.attributes?.volume_level,p=typeof g=="number"&&Number.isFinite(g),x=p?Math.round(Math.max(0,Math.min(1,g))*100):null;e.input.disabled=!f||!p,e.input.setAttribute("aria-label",a[8]+" · "+c);let b=x!==e.serverLevel;e.serverLevel=x,!e.dragging&&b&&(e.input.value=String(x??0),e.output.textContent=p?x+" %":"—")}}function Li(e){let{rail:t,prev:n,next:i}=e,a=t.scrollWidth>e.frame.clientWidth+1,r=Math.abs(t.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=t.scrollWidth-t.clientWidth-1}function Wr(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,o=>{let l=o.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),s=t>0?r.find(o=>o>1):r.findLast(o=>o<-1);n.scrollBy({left:(s??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function Ol(e){let t=document.createElement("style");t.textContent=jl;let n=m("div","carousel"),i=m("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=m("button","step"),r=m("button","step"),s=m("div","empty");a.append(H("mdi:chevron-left")),r.append(H("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,s),e.replaceChildren(t,n);let o={root:e,frame:n,rail:i,prev:a,next:r,empty:s,rows:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),o.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",o.onTab,!0),a.addEventListener("click",()=>Wr(o,-1)),r.addEventListener("click",()=>Wr(o,1)),i.addEventListener("scroll",()=>Li(o),{passive:!0}),o.observer=new ResizeObserver(()=>{o.navigationFrame=requestAnimationFrame(()=>Li(o))}),o.observer.observe(i),kn.set(e,o),o}function Hr(e){let t=kn.get(e);if(t){kn.delete(e),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0);for(let n of t.rows.values())clearTimeout(n.reconcile),n.stopPlayback?.();st(t,!0)}}function Kr(e,t,n){let i=kn.get(e)??Ol(e),a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=Or[a]??Or.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",t.name??r[0]);let s=new Map;for(let[c,d]of(t.items??[]).entries())typeof d?.entity=="string"&&De(n,d.visibility,d.entity)&&s.set(c,d);for(let[c,d]of i.rows)s.has(c)||(clearTimeout(d.reconcile),d.stopPlayback?.(),i.observer.unobserve(d.el),d.el.remove(),i.rows.delete(c));let o=null;for(let[c,d]of s){let f=i.rows.get(c);f||(f=Fl(e.host),f.el.dataset.pinIndex=String(c+1),i.rows.set(c,f),i.observer.observe(f.el),i.rail.insertBefore(f.el,o?o.nextElementSibling:i.rail.firstElementChild)),Il(f,d,t,n,r),o=f.el}i.rail.hidden=!s.size,i.empty.hidden=!!s.size,i.empty.textContent=r[1];let l=!s.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;st(i,!l),Li(i)}var $l=new Set(["color","icon_color","background","icon"]);function Ur(e,t,n){if(!e?.states||!n&&!e.entity)return null;let i=new Map;for(let[a,r]of Object.entries(e.states)){if(!r||typeof r!="object")continue;let s=Object.entries(r).filter(([o,l])=>$l.has(o)&&typeof l=="string");s.length&&i.set(a,Object.fromEntries(s))}return i.size?{entity:e.entity||n,path:t,states:i}:null}function Jr(e,t){let n=!1;for(let i of e){let a=t.states[i.entity]?.state??"unknown",r=i.states.get(a);r!==i.selected&&(i.selected=r,n=!0)}return n}function Gr(e,t){for(let{path:n,selected:i}of t)i&&Object.assign(n.reduce((a,r)=>a[r],e),i)}var Xr=new WeakMap,Sn=new WeakMap,Wl=6e4,Dl=1024,Bl=new Set(["tap_action","hold_action","double_tap_action","pause_action","resume_action","stop_action","visibility","alert_manager","pin","reactions"]),Rl=e=>typeof e=="string"&&/{[{%#]/.test(e);function Zr(e,t){let n=Qe(e)==="flow",i=[];function a(r,s,o){if(Rl(r))i.push({path:s,template:r,entity:o});else if(r&&typeof r=="object"){let l=n&&s.at(-2)==="slots"?r.primary:null,c=typeof l=="string"&&l.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],d=r.entity||c||o;if(t&&r.state_styles){let f=Ur(r.state_styles,s,d);f&&t.push(f)}for(let[f,g]of Object.entries(r))f!=="entity"&&f!=="state_styles"&&!Bl.has(f)&&a(g,[...s,f],d)}}return a(e,[],e.entity),i}function Yr(e,t,n,i=""){let a=Xr.get(e);a||Xr.set(e,a=new Map);let r=JSON.stringify([t.template,t.entity||"",i]),s=a.get(r);if(!s){let o=Sn.get(e)?.get(r);Sn.get(e)?.delete(r),s={listeners:new Set,value:o?.expires>Date.now()?o.value:""},a.set(r,s);let l={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(l.variables={entity:t.entity,config:{entity:t.entity}}),s.subscription=Promise.resolve().then(()=>e.subscribeMessage(c=>{if(!s.listeners.size)return;s.received=!c.error;let d=c.error?"":c.result??"";if(d!==s.value){s.value=d;for(let f of s.listeners)f(d)}},l)).catch(()=>{})}return s.listeners.add(n),(s.received||s.value!=="")&&n(s.value),()=>{if(s.listeners.delete(n),!s.listeners.size){if(a.delete(r),s.received){let o=Sn.get(e);o||Sn.set(e,o=new Map),o.set(r,{value:s.value,expires:Date.now()+Wl}),o.size>Dl&&o.delete(o.keys().next().value)}s.subscription.then(o=>o?.()).catch(()=>{})}}}function Qr(e,t,n,i,a){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),s=[],o=[];for(let l of t){let c=l.path.slice(0,-1).reduce((x,b)=>x[b],r),d=l.path.at(-1),f=[...new Set(Array.from(l.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),x=>x[1]||x[2]))],g=["secondary","value_secondary"].includes(d)&&f.length===1;if(c[d]=g?{text:"",entity:f[0]}:"",!n?.subscribeMessage)continue;let p=x=>{(g?c[d].text:c[d])!==x&&(c[d]=g?{text:x,entity:f[0]}:x,i())};if(/\b(?:rounded|with_unit)\s*=\s*(?:true|True)\b/.test(l.template)){let x=ve({entity:l.entity,template:l.template}),b,h,v=w=>{let _=JSON.stringify(x.map(S=>w?.[S]?.display_precision));b!==_&&(b=_,h?.(),h=Yr(n,l,p,_))};v(a),o.push(v),s.push(()=>h())}else s.push(Yr(n,l,p))}return{config:r,refreshPrecision:o.length?l=>o.forEach(c=>c(l)):void 0,dispose(){for(let l of s)l()}}}var eo=`
:host {display:block;min-width:0}
*,*::before,*::after {box-sizing:border-box}
[hidden] {display:none!important}
ha-card {
  --surface:${D.background};
  display:block;color:var(--primary-text-color);background:none;border:0;box-shadow:none;
  font-family:${D.fontFamily};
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
  --radius:${D.radius};--rim:color-mix(in srgb,var(--surface) 90%,#fff);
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
.tile-buttons .item { height:48px;min-width:48px;border-radius:${D.radius} }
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

`;var Cn=new WeakMap,Ni=new WeakMap,to={action:"none"},no={action:"more-info"};function Vl(e,t,n,i){let a=Number(e??t);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):t}function Hl(e){return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0}function Kl(e,t){let n=new URL(t),i=s=>s.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[s,o]of e.entries()){let l=Hl(o);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return s;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=s)}return r}function ji(e){return((Qe(e)==="navigation"?e.items:e.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?no:to)}))}function Ul(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function Pi(e){let{page:t,card:n}=e;if(!t)return;let i=0,a=e.floating?n.getBoundingClientRect().height:0;if(a){let s=parseFloat(getComputedStyle(n).insetBlockEnd)||0,o=t.parentElement,l=o?.id==="view"&&parseFloat(getComputedStyle(o).paddingBlockEnd)||0;i=Math.max(0,a+s+12-l)}let r=Ni.get(t);if(!r&&i){let s=m("div");s.setAttribute("aria-hidden","true"),s.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:s,bars:new Map},Ni.set(t,r)}if(r){if(i?r.bars.set(e,i):r.bars.delete(e),!r.bars.size){r.spacer.remove(),Ni.delete(t);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==t&&t.append(r.spacer)}}function io(e){if(!e.visible)return;let t=Kl(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let a=e.rows[i.index].control;n===t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function Jl(e){let t=()=>io(e),n=["location-changed","popstate","hashchange"];for(let s of n)window.addEventListener(s,t);let{panel:i,page:a}=Ul(e.root.host);e.page=a;let r=()=>{if(i){let s=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",s.left+"px"),e.card.style.setProperty("--panel-width",s.width+"px")}Pi(e)};e.stopRoutes=()=>{for(let s of n)window.removeEventListener(s,t);a&&window.removeEventListener("resize",r),e.floating=!1,Pi(e)},i&&(r(),e.observer=new ResizeObserver(r),e.observer.observe(i),a&&(e.observer.observe(e.card),window.addEventListener("resize",r)))}function Gl(e,t,n){let i=m("style");i.textContent=eo;let a=t==="navigation",r=m("ha-card",a?"structure-nav":"structure-header"),s=m(a?"nav":"div",a?"":n,r),o={root:e,card:r,frame:s,rows:[],layout:t,variant:n};if(!a){let l=m(n==="section"?"h2":"h1","heading",s);o.heading=m("button","",l),o.headingArt=m("span","glyph",o.heading),o.headingText=m("span","label",o.heading),o.headingAlert=m("span","status",o.heading)}return o.group=m("div","group",s),a&&(o.empty=m("span","empty",s)),e.replaceChildren(i,r),Cn.set(e,o),a&&Jl(o),o}function Xl(e){let t=m("button","item",e.group),n=m("span","glyph",t),i=m("span","caption",t),a=m("span","status",t);return{control:t,art:n,caption:i,badge:a}}function Yl(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=tt(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function ao(e,t,n,i){let a=t.states?.[n],r=i.icon??a?.attributes?.icon,s=i.show_icon!==!1&&!!(r||n);e.hidden=!s,s&&Fe(e,t,n,{icon:r})}function ro(e,t,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&we(t,{alert_manager:n},a);e.hidden=!r,!r&&e.firstChild&&e.replaceChildren(),r&&e.replaceChildren(r)}function Zl(e,t,n,i,a){let{hass:r,root:s,config:o}=e,l=n.entity,c=r.states?.[l],d=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";Yl(e,t,d),t.item=n,t.control.dataset.pinIndex=String(a+1);let f=t.selector?.el||t.control;f.dataset.classes=n.css_class||"",n.feedback_color?f.style.setProperty("--feedback-color",te(n.feedback_color)):f.style.removeProperty("--feedback-color");for(let h of["start","end"]){let v=n["badge_"+h];v!==void 0&&String(v).trim()?f.setAttribute("data-badge-"+h,String(v).trim()):f.removeAttribute("data-badge-"+h),f.style.setProperty("--badge-"+h,te(n["badge_"+h+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let h=Date.parse(r.states?.[n.feedback_entity]?.state),v=h+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let w=Number.isFinite(h)&&h<=Date.now()&&v>0;f.toggleAttribute("data-feedback",w),w&&(t.feedbackTimer=setTimeout(()=>f.removeAttribute("data-feedback"),v))}else f.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let g=n.name??c?.attributes?.friendly_name??"",p=n.show_state||n.attribute||d?et(r,l,n):"",x=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?g:"",p].filter(Boolean).join(" · ");N(t.caption,x),t.caption.hidden=!x;let b=[g||(i?n.tap_action?.navigation_path:l)||"",p].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",b),t.control.title=b,ao(t.art,r,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),d&&t.selector.update(r,l,b),!i){We(t.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let h=n.color_thresholds?t.art.style.color:te(n.background||n.color,"");f.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:h?`color-mix(in srgb, ${h} 16%, var(--surface))`:"",f.style.opacity=n.opacity==null?"":String(Vl(n.opacity,1,0,1))}d||(se(t.control,r,s.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),ro(t.badge,r,qt(o.alert_manager,n.alert_manager),l)}function Ql(e){let{hass:t,config:n,card:i}=e,a=e.layout==="navigation";e.itemsConfig!==n&&(e.items=ji(n),e.itemsConfig=n);let r=e.items,s=[];for(r.forEach((o,l)=>{let c=e.rows[l]??(e.rows[l]=Xl(e)),d=De(t,o.visibility,o.entity||n.entity);d&&Zl(e,c,o,a,l),(c.selector?.el||c.control).hidden=!d,d&&s.push({...o,index:l})});e.rows.length>r.length;){let o=e.rows.pop();clearTimeout(o.feedbackTimer),(o.selector?.el||o.control).remove()}if(e.group.hidden=!s.length,e.visible=s,a){e.frame.setAttribute("aria-label",n.name||"Navigation");let o=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",o),i.hidden=!s.length&&!o,e.empty.hidden=!!s.length,!s.length&&o&&N(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let l=!o&&!i.hidden;e.floating!==l&&(e.floating=l,Pi(e)),io(e)}else{let o=n.entity,l=n.name??t.states?.[o]?.attributes?.friendly_name??o??"";N(e.headingText,String(l)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(l)),ao(e.headingArt,t,o,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.dim_unavailable_icon||n.icon_opacity_unavailable!=null)&&We(e.headingArt,{...n,show_background:!1},t,o);let c=n.tap_action??(o?no:to);e.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,se(e.heading,t,e.root.host,o,{...n,tap_action:c}),ro(e.headingAlert,t,n.alert_manager,o)}}function oo(e,t,n,i){let a=i==="header"&&t.variant==="section"?"section":"page",r=Cn.get(e);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==e)&&(En(e),r=Gl(e,i,a)),r.config=t,r.hass=n,Ql(r)}var so=(e,t,n)=>oo(e,t,n,"header"),lo=(e,t,n)=>oo(e,t,n,"navigation");function En(e){let t=Cn.get(e);if(t){Cn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect()}}var Mn=new Map,Ti=36e5,ec=24*Ti;function Rt(e,t,n=0){let i=Mn.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},Mn.size>=32&&Mn.clear(),Mn.set(t,i));let a=l=>{let c=i.formatter.formatToParts(l),d=f=>Number(c.find(g=>g.type===f).value);return Date.UTC(d("year"),d("month")-1,d("day"))},r=a(e)+n*ec;if(i.dates.has(r))return i.dates.get(r);let s=(r-36*Ti)/1e3,o=(r+36*Ti)/1e3;for(;s+1<o;){let l=Math.floor((s+o)/2);a(l*1e3)<r?s=l:o=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,o*1e3),o*1e3}var co=new WeakMap;function uo(e,t,n,i=Date.now()){let a=[...new Set(t)].sort();if(!a.length||a.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let r;try{r=Rt(i,n)}catch{return Promise.resolve(null)}let s=e.connection||e,o=co.get(s);o||co.set(s,o=new Map);let l=JSON.stringify([e.user?.id,n,r,a]),c=o.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;o.size>=128&&o.delete(o.keys().next().value);let d={at:i,pending:!0},f={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return d.promise=Promise.resolve().then(()=>e.callWS(f)).then(g=>{let p=new Map;for(let x of a){let b=null;for(let h of Array.isArray(g?.[x])?g[x]:[]){let v=new Date(h.start).getTime();v>=r&&v<i&&Number.isFinite(h.change)&&(b=(b??0)+h.change)}p.set(x,b)}return p}).catch(()=>null).finally(()=>{d.pending=!1}),o.set(l,d),d.promise}function qi(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function Mt(e){if(!e)return null;let t=qi(e.statistic_ids),n=qi(e.subtract_statistic_ids??[]),i=qi(e.part_statistic_ids??[]),a=e.operation??"sum",r=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(o=>t.includes(o))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(o=>!t.includes(o)):i.length))return null;let s=[...new Set([...t,...n,...i])];return s.length>16?null:{total:t,subtract:n,part:i,operation:a,ids:s,factor:e.negate===!0?-r:r}}function Fi(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((s,o)=>s+t.get(o),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let a=i*e.factor;return Number.isFinite(a)?a:null}var po=`
:host {display:block;min-width:0;container-type:inline-size}
* {box-sizing:border-box}
[hidden] {display:none!important}
ha-card {
  --radius:${D.radius};
  --surface:${D.background};
  --ink:var(--primary-text-color,#202124);
  --muted:var(--secondary-text-color,#72777c);
  --control-surface:var(--signature-control-background,color-mix(in srgb,var(--ink) 6%,var(--surface)));
  --art:var(--signature-illustration-size,80px);
  display:grid;position:relative;min-width:0;isolation:isolate;color:var(--ink);
  background:var(--surface);border:${D.border};
  border-radius:var(--radius);box-shadow:${D.shadow};
  font-family:${D.fontFamily};
}
button,select,input {font:inherit;color:inherit}
button {border:0;background:transparent;padding:0;cursor:pointer;touch-action:manipulation}
button:focus-visible,select:focus-visible,input:focus-visible {outline:2px solid var(--primary-color,#2196f3);outline-offset:-2px}
.surface {position:absolute;inset:0;border-radius:max(0px,calc(var(--radius) - 1px));width:100%;height:100%;z-index:0}
@media (hover:hover){ha-card:not(.no-hover) .surface:hover {background:color-mix(in srgb,var(--ink) calc(100% * ${D.hoverOpacity}),transparent)}}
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

`;var mo=()=>vt+`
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
`;var Vt=new WeakMap,go=/\*\*(.+?)\*\*/g,dt={action:"more-info"},Ye={action:"none"},Ii=e=>e===!0||e==="true",ho=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),Oi=e=>e==="tv"||e==="amplifier",Ln=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Nt(e,t,n,i,a){let r=i?.tap_action??a;e.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,se(e,t.hass,t.root.host,n,{...i,tap_action:r||Ye})}function bo(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:xo(t)?t.entity:t.entity||e.entity,index:n+1}]:[])}function Pt(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var tc=Object.keys(at);function xo(e){return tc.find(t=>Pt(e,at[t]))}function nc(e,t){let n=bo(e),i=n.filter(f=>De(t,f.visibility,f.entity)),a=!!(e.illustration||e.image);function r(f){let g=at[f],p=i.find(b=>Pt(b,g)),x=p?.entity;return x&&p?.show_state!==!1?{...p,entity:x,label:"",cls:g}:null}let s=r("temperature_entity"),o=a?null:r("humidity_entity"),l=n.some(f=>Pt(f,"room-temperature")),d=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:d?[d]:[s,o].filter(Boolean),buttons:i.filter(f=>!xo(f))}}function ic(e,t){let n=[];if(e.show_state!==!1&&(e.entity||e.state!=null)){let i=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.title&&e.title!==i);n.push({...e,label:a?i:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[i,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||Ii(a.enabled))&&De(t,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function ac(e,t){let n=e.states[t.entity],i=n?.attributes||{};if(Oi(t.media_layout)){let c=!!n&&(!ho(n.state)||t.media_layout==="amplifier"&&n.state==="idle"),d=t.media_layout==="tv"&&c&&(i.media_title||i.media_channel||i.app_name||Ve(e,t.secondary,t.entity).text),f=c&&(t.state||d||i.source);return{active:c,title:f||Le(e,t.entity),detail:""}}let a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=t.state??(a&&(i.media_title||i.app_name)||Le(e,t.entity)),s=[a&&(i.media_artist||i.media_series_title),a&&t.media_layout==="adaptive"&&i.media_album_name,i.source,Ve(e,t.secondary,t.entity).text],o=new Set([String(r).trim().toLowerCase()]),l=s.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let d=c.toLowerCase();return!c||o.has(d)?!1:(o.add(d),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function rc(e){let t=m("style");t.textContent=po;let n=m("ha-card"),i=m("button","surface",n),a=m("div","body",n),r=m("div","header",a),s=m("div","glyph",r),o=m("div","heading-text",r),l=m("div","name",o),c=m("span","subtitle",o),d=m("span","title-detail",r),f=m("div","metrics",a),g=m("button","detail",a),p=m("div","art",a),x=m("div","art-inner",p),b=m("button","art-trigger",p),h=m("div","badges",r),v=m("div","alert",a),w=m("div","footer",n),_=m("div","commands",w),S=m("div","native",w),k=m("div","progress",n),A=m("span","elapsed",k),E=m("progress","",k),u=m("span","total",k),P={root:e,style:t,card:n,surface:i,body:a,header:r,glyph:s,headingText:o,name:l,subtitle:c,titleDetail:d,metrics:f,detail:g,artwork:p,artInner:x,artButton:b,badges:h,alert:v,footer:w,commands:_,native:S,progress:k,elapsed:A,bar:E,total:u,rows:new Map,subs:new Map};return e.replaceChildren(t,n),Vt.set(e,P),P}function yo(e,t,n,i){let a=Vt.get(e);(!a||a.card.parentNode!==e)&&(Nn(e),a=rc(e)),a.config=t,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!t.multiline),r.classList.toggle("no-hover",t.hover===!1),r.style.setProperty("--accent",te(t.color));let s=te(t.border_color,"");r.style.boxShadow=s?"inset 0 0 0 2px "+s:"";let o="";Ii(t.color_background)&&(o="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",o||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=ve(t),c=we(n,t,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),Me(r,n,t,l),Nt(a.surface,a,t.entity,t,Ln(t.entity)?dt:Ye),a.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),a}function vo(e,t,n,i){let{config:a,hass:r}=e;N(e.name,t),N(e.subtitle,i),e.subtitle.hidden=!i,e.headingText.classList.toggle("has-subtitle",!!i),e.headingText.classList.toggle("inline-subtitle",!!i&&a.subtitle_position==="inline"),N(e.titleDetail,a.title_detail??""),e.titleDetail.hidden=!a.title_detail,e.glyph.hidden=!n,n&&(Fe(e.glyph,r,a.entity,{icon:a.icon}),We(e.glyph,a,r,a.entity)),e.header.hidden=!t&&!i&&!n&&e.badges.hidden}function wo(e,t,n){let{hass:i,config:a}=e;if(n){let o=Fe(e.artInner,i,a.entity,t);n=o?.dataset.artwork&&o.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let r=V(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let s=n?e.body:e.header;return e.badges.parentNode!==s&&s.append(e.badges),!!n}function oc(e){let t=m("div","metric"),n=m("div","label",t),i=m("button","value",t),a=m("span","metric-icon",i),r=e.cls==="room-temperature"?m("span","temperature-reading",i):i,s=m("span","number",r),o=m("span","unit",r),l=m("button","detail",t),c=m("div","inline-commands",t);return{el:t,label:n,value:i,glyph:a,number:s,unit:o,detail:l,inline:c}}function sc(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function fo(e,t,n){if(n===null)return{value:"—",unit:""};let[i,a]=t.statistic_ids??[],r=!a&&!t.subtract_statistic_ids?.length&&(t.operation??"sum")==="sum"&&(t.factor??1)===1;return{value:je(e,n,r?i:void 0,2),unit:t.unit||""}}function Lt(e,t,n,i){let{hass:a}=t,r;n.statistics?r=fo(a,n.statistics,Fi(Mt(n.statistics),i)):r=n.state!=null?sc(n.state,n.unit):Se(a,n.entity,n.attribute);let s=n.unit??r.unit,o=s;if(n.cls==="room-temperature"){let d=r.text??n.state;s&&(o=typeof d=="string"&&d.startsWith(r.value)&&d.endsWith(s)?d.slice(r.value.length):" "+s),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}N(e.number,r.value),N(e.unit,o),e.unit.hidden=!o;let l=n.tap_action??(Ln(n.entity)?dt:Ye);Nt(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(Ln(n.entity)?dt:Ye)},l),e.value.setAttribute("aria-label",[n.label,r.value,s].filter(Boolean).join(" "));let c=Ve(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let d=fo(a,n.secondary_statistics,Fi(Mt(n.secondary_statistics),e.secondaryValid?i:null));c.text=[d.value,d.unit].filter(Boolean).join(" ")}ot(e.detail,c.text,t.config.secondary_bold,go),e.detail.hidden=!c.text,Nt(e.detail,t,c.entity||n.entity,{},c.entity?dt:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function $i(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),N(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(H(n.icon))),We(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,Lt(e,t,n,null);return}let a=Mt(n.statistics),r=Mt(n.secondary_statistics);if(!a){e.request=null,Lt(e,t,n,null);return}let s=n.statistics.time_zone||i.config?.time_zone||"UTC",o=[...new Set([...a.ids,...r?.ids||[]])];e.secondaryValid=!!r&&o.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===s);let l=e.secondaryValid?o:a.ids,c=Date.now(),d;try{d=Rt(c,s)}catch{e.request=null,Lt(e,t,n,null);return}let f=JSON.stringify([i.user?.id,s,d,l]),g=i.connection||i;if((e.statisticsKey!==f||e.connection!==g)&&(e.statisticsKey=f,e.connection=g,e.changes=null,e.request=null),!t.statisticsVisible||document.hidden){Lt(e,t,n,e.changes);return}let p=uo(i,l,s,c);e.request!==p&&(e.request=p,p.then(x=>{if(!(e.request!==p||!e.el.isConnected||Vt.get(t.root)!==t)){if(Rt(Date.now(),s)!==d){$i(e,t,e.item);return}e.changes=x,Lt(e,t,e.item,x)}})),Lt(e,t,n,e.changes)}function lc(e){let t=[...e.rows.values()].some(i=>Mt(i.item?.statistics));if(t===!!e.refreshStatistics)return;if(!t){_o(e);return}e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!(!e.statisticsVisible||document.hidden)){for(let i of e.rows.values())i.item.statistics&&$i(i,e,i.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics);let n=new IntersectionObserver(i=>{if(e.statisticsObserver!==n)return;let{intersectionRect:a}=i.at(-1),r=a.width>0&&a.height>0;e.statisticsVisible!==r&&(e.statisticsVisible=r,e.refreshStatistics())},{threshold:Number.EPSILON});e.statisticsObserver=n,n.observe(e.card)}function _o(e){clearTimeout(e.statisticsTimer),e.statisticsObserver?.disconnect(),e.statisticsObserver=null,e.statisticsVisible=!1,e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function ko(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function zo(e,t){let n=new Set;t.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let s=e.rows.get(r);s||e.rows.set(r,s=oc(i)),ko(e.metrics,s.el,a),$i(s,e,i)});for(let[i,a]of e.rows)n.has(i)||(a.request=null,a.el.remove(),e.rows.delete(i));lc(e),e.metrics.hidden=t.length===0}function cc(e,t){let n=t.type==="select";if(n)return{...tt(e.root.host),selector:n};let i=m("button","sub"),a=m("span","glyph",i),r=m("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function dc(e,t,n){let{hass:i}=t,a=e.el,r=i.states[n.entity],s=n.name??r?.attributes.friendly_name??n.entity??"",o=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",s||"Commande"),a.title=s,e.selector){e.update(i,n.entity,s,o,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!ho(r.state):Ii(n.active),c=n.type==="badge"||Pt(n,"room-status"),d=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",d),d==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let f=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&f.push(s),!c&&(n.show_state||n.attribute)&&f.push(et(i,n.entity,n)),N(e.caption,f.join(" ")),e.caption.hidden=!f.length,e.glyph.hidden=n.show_icon===!1,Fe(e.glyph,i,n.entity,{icon:n.icon});let g=l&&r?.attributes?.rgb_color,p=Array.isArray(g)&&g.length===3&&g.every(Number.isFinite)?"rgb("+g.join(",")+")":void 0,x=n.color||p||(l?t.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",te(x)),We(e.glyph,{...n,color:x,show_background:!c&&n.show_background!==!1},i,n.entity);let b=t.card.classList.contains("room")&&n.entity?.startsWith("light.")&&r?.state==="on";Jt(e.glyph,b&&!!p,i.themes?.darkMode,n.icon_outline_color);let h=d==="switch"?{action:"toggle"}:Ln(n.entity)?dt:Ye;Nt(a,t,n.entity,n,h),o&&(a.disabled=!0),a.dataset.disabled=String(o),o&&se(a,i,t.root.host,n.entity,{tap_action:Ye,hold_action:Ye,double_tap_action:Ye})}function Ao(e,t,n){let i=new Set,a=new Map;for(let r of t){let s=n(r,a);if(!s)continue;let o=r.index;i.add(o);let l=e.subs.get(o),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=cc(e,r),e.subs.set(o,l));let d=a.get(s)||0;ko(s,l.el,d),dc(l,e,r),a.set(s,d+1)}for(let[r,s]of e.subs)i.has(r)||(s.el.remove(),e.subs.delete(r));return e.commands.hidden=!a.get(e.commands),e.badges.hidden=!a.get(e.badges),a}function So(e,t){let n=e.config,i=t&&(n.media_layout==="adaptive"||Oi(n.media_layout)),a=t?JSON.stringify([n.entity,n.hide,i]):"",r=n.hide;n.media_layout==="tv"&&(r={...r,volume_button:!0}),n.media_layout==="amplifier"&&(r={...r,previous_button:!0,play_pause_button:!0,next_button:!0,volume_button:!e.mediaActive||r?.volume_button});let s={entity:n.entity,controls:"media",hide:r,adaptiveMedia:i,mediaActive:e.mediaActive};e.controlKey!==a&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=a,i&&!e.hasMediaStyles&&(e.style.textContent+=mo(),e.hasMediaStyles=!0),t&&(e.nativeControls=nn(e.native,s,e.root.host))),e.nativeControls?.update(e.hass,s),t||(e.native.hidden=!0)}function Wi(e,t){let n=e.config,a=t&&["aligned","adaptive"].includes(n.media_layout)&&n.media_progress===!0&&e.mediaActive?Qt(e.hass.states[n.entity]):null,r=a?.duration!=null?a:null,s=t?null:V(n.progress?.value);e.progress.hidden=!r&&s===null,e.elapsed.hidden=e.total.hidden=!r,r?(N(e.elapsed,Ge(r.position)),N(e.total,Ge(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",Ge(r.position)+" / "+Ge(r.duration))):s!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,s)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=te(n.progress?.color,"var(--accent)"),r?.ticking?e.stopPlayback??=en(e.progress,()=>Wi(e,!0)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null)}function Co(e,t,n){let i=yo(e,t,n,"room"),a=nc(t,n),r=Math.max(1,Math.min(6,Math.round(V(t.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),wo(i,t,a.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0,zo(i,a.metrics);let s=Ve(n,t.secondary,t.entity);ot(i.detail,s.text,t.secondary_bold,go),i.detail.hidden=!s.text,Nt(i.detail,i,s.entity,{},s.entity?dt:Ye);let o=t.room_measures_position==="header"&&!a.illustrated&&!s.text&&!a.metrics.some(f=>f.cls==="state");i.metrics.classList.toggle("in-header",o),i.header.classList.toggle("with-metrics",o);let l=Ao(i,a.buttons,f=>f.type==="badge"||Pt(f,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let d=Math.max(0,c-(o?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(s.text?180:156)+d+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,vo(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!a.illustrated&&t.show_icon!==!1),So(i,!1),Wi(i,!1)}function Eo(e,t,n){let i=yo(e,t,n,"panel"),a=t.entity?.startsWith("media_player."),r=!a&&t.variant==="strip"?"strip":"classic";i.card.classList.add(r),i.card.classList.toggle("room-banner",!a&&t.variant==="room_header"),!a&&r==="classic"&&t.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let s=t,o;if(a){let p=Oi(t.media_layout),x=p||["expanded","aligned","adaptive"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(x),p&&i.card.classList.add("adaptive");let b=ac(n,t);i.mediaActive=b.active;let h=p||x==="adaptive"&&!b.active;i.card.classList.toggle("media-idle",h);let v=n.states[t.entity]?.attributes.entity_picture,w=x==="classic"||b.active&&x!=="amplifier";if(p||!w){let k=typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},A=p?t.icon||(x==="tv"?"mdi:television":"mdi:amplifier"):"mdi:speaker";s={...t,icon:A,illustration:{...k,media_artwork:w&&k?.media_artwork!==!1}}}else x==="expanded"&&(s={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}});let _=w&&s.illustration?.media_artwork===!0&&typeof v=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(v)&&!/[\x00-\x1f\x7f]/.test(v)?v:"";i.card.classList.toggle("art-tint",!!_&&x!=="adaptive"&&!p),i.card.style.setProperty("--media-image",_?"url("+JSON.stringify(_)+")":"none");let S=h?[b.title||Le(n,t.entity),b.detail].filter(Boolean).join(" · "):b.title;o=[{entity:t.entity,state:S,secondary:h?"":b.detail,tap_action:t.value_tap_action,slot:1}]}else o=ic(t,n);let l=!!(s.illustration||s.image);wo(i,s,r!=="strip"&&l),i.artButton.hidden=!0,zo(i,o);let c=bo(t).filter(p=>De(n,p.visibility,p.entity)),d=a&&c.find(p=>Pt(p,"signature-media-open"));d&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=d.index,i.artButton.setAttribute("aria-label",d.name||"Détails"),Nt(i.artButton,i,d.entity,d,dt)):delete i.artButton.dataset.pinIndex,Ao(i,c,(p,x)=>p===d&&!i.artwork.hidden?null:p.type==="badge"?i.badges:(x.get(i.commands)||0)<3?i.commands:null);let f=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",g=!a&&r==="classic"&&t.variant!=="room_header"?t.subtitle:void 0;vo(i,t.title||(r==="classic"?f:""),!1,g),a&&t.media_layout==="amplifier"&&t.media_short_name&&i.name.textContent?(i.shortName??=m("div","name short-name",i.headingText),N(i.shortName,t.media_short_name)):i.shortName&&(i.shortName.remove(),i.shortName=null),So(i,a),Wi(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function Nn(e){let t=Vt.get(e);if(t){Vt.delete(e),_o(t);for(let n of t.rows.values())n.request=null;t.stopPlayback?.(),t.nativeControls?.dispose()}}function X(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function ye(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function B(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&X(i,"class",t),i}function Pn(e,t){let n=B("style");n.textContent=t;let i=B("ha-card");return e.replaceChildren(n,i),i}function jn(e,t,n){let i=new Set(ve(n));for(let s of Object.values(n.local||{})){let o=typeof s=="string"?s:s?.entity;o&&i.add(o)}let a=[...i],r=we(t,n,a);r?(e.badge||(e.badge=B("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(r)):e.badge&&(e.badge.remove(),e.badge=void 0),Me(e.host,t,n,a)}var Tn=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en";var Mo=`
:host { display: block; min-width: 0; }
:host([hidden]) { display: none !important; }
ha-card {
  --sw-surface: ${D.background};
  --sw-divider: var(--signature-divider-color, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
  --sw-track: var(--signature-control-background, color-mix(in srgb, var(--primary-text-color) 5%, var(--sw-surface)));
  --sw-sun: var(--weather-icon-sun-color,#e7ad14);
  --sw-cloud: var(--weather-icon-cloud-back-color,#8c959d);
  --sw-rain: var(--weather-icon-rain-color,#269bbd);
  --sw-cool: var(--signature-weather-cool-color,#8bc3d2);
  --sw-warm: var(--signature-weather-warm-color,#e9ac70);
  font-family: ${D.fontFamily};
  box-sizing: border-box; position: relative; container-type: inline-size;
  display: block;
  height: auto;
  min-height: 0;
  padding: 0;
  border-radius: ${D.radius};
  border: ${D.border};
  box-shadow: ${D.shadow};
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
`;var qn=new WeakMap,Di=e=>e&&!["unknown","unavailable"].includes(e.state);function uc(e,t,n,i,a,r=a(i)){let s=Math.floor(i.getTime()/36e5)*36e5,o=e.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(t==="hourly"?c.date.getTime()>=s:a(c.date)>=r)).sort((c,d)=>c.date-d.date).slice(0,n),l=o.flatMap(c=>[V(c.temperature),V(c.templow)]).filter(c=>c!==null);return{records:o,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function pc(e){let t=Pn(e,Mo),n=B("div","sw-canvas"),i=B("div","sw-clock"),a=B("time"),r=B("span");i.append(a,r),i.hidden=!0;let s=B("div","sw-current"),o=B("ha-icon","sw-current-icon");o.setAttribute("aria-hidden","true");let l=B("div"),c=B("div","sw-name"),d=B("div","sw-condition");l.append(c,d);let f=B("button","sw-current-temperature");f.type="button";let g=B("span"),p=B("span","sw-current-unit");f.append(g,p),s.append(o,l,f);let x=B("div","sw-current-metrics"),b=B("div","sw-toolbar"),h=B("div","sw-tabs");X(h,"role","group"),b.appendChild(h);let v=B("div","sw-forecast"),w=B("div","sw-status");X(w,"role","status");let _=B("div","sw-message"),S=B("ha-icon"),k=B("span");X(_,"role","status"),X(S,"aria-hidden","true"),_.append(S,k),_.hidden=!0;let A=B("div","sw-detail");X(A,"aria-live","polite");let E=B("span","sw-detail-title");A.appendChild(E),n.append(i,s,x,b,v,w,_,A),t.appendChild(n);let u={host:t,canvas:n,current:s,currentIcon:o,name:c,condition:d,temperature:f,temperatureValue:g,temperatureUnit:p,metrics:x,toolbar:b,tabs:h,forecast:v,status:w,detail:A,detailTitle:E,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};u.moreInfo=(j,z)=>{j.stopPropagation(),z&&_e(u.hass,e.host,z,{action:"more-info"},j.currentTarget)},f.addEventListener("click",j=>u.moreInfo(j,u.temperatureEntity)),u.stopSubscription=()=>{let j=u.subscription;j&&(j.active=!1,j.unsubscribe&&Promise.resolve(j.unsubscribe()).catch(()=>{}),u.subscription=null)},u.dispose=()=>{u.disposed=!0,u.stopSubscription(),u.connection?.removeEventListener?.("ready",u.retryForecast),clearTimeout(u.clockTimer),document.removeEventListener("visibilitychange",u.visibility),t.remove()},u.scheduleClock=()=>{if(clearTimeout(u.clockTimer),u.disposed||document.hidden)return;let j=u.layout==="strip"?6e4:36e5;u.clockTimer=setTimeout(()=>{u.render(!0),u.scheduleClock()},j-Date.now()%j+20)},u.visibility=()=>{document.hidden||u.render(!0),u.scheduleClock()},document.addEventListener("visibilitychange",u.visibility),u.retryForecast=()=>{u.phase!=="error"||u.disposed||(u.subscriptionKey=null,u.subscribe(),u.render())},u.subscribe=()=>{u.phase==="error"&&u.weather!==u.failedWeather&&(u.subscriptionKey=null);let j=[u.connection,u.entity,u.period,!!Di(u.weather),u.types.includes(u.period)];if(u.subscriptionKey&&j.every((L,M)=>L===u.subscriptionKey[M]))return;if(u.stopSubscription(),u.subscriptionKey=j,u.phase=Di(u.weather)?u.types.includes(u.period)?"loading":"unsupported":"unavailable",u.phase==="unavailable"?u.forecasts={}:u.phase==="unsupported"&&delete u.forecasts[u.period],u.phase!=="loading"||!u.connection?.subscribeMessage){u.phase==="loading"&&(u.phase="unavailable");return}let z=u.subscription={active:!0};u.connection.subscribeMessage(L=>{!z.active||u.disposed||(u.forecasts[u.period]=Array.isArray(L.forecast)?L.forecast:[],u.recordInputs=null,u.phase="ready",u.render(!0))},{type:"weather/subscribe_forecast",forecast_type:u.period,entity_id:u.entity}).then(L=>{z.active?z.unsubscribe=L:Promise.resolve(L()).catch(()=>{})}).catch(()=>{!z.active||u.disposed||(u.forecasts[u.period]=[],u.failedWeather=u.weather,u.phase="error",u.render(!0))})},u.readCurrent=j=>{let z=u.weather,L=Di(z)?j==="condition"?z.state:z.attributes?.[j]:null,M={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[j],F=z?.attributes?.[M]??(j==="humidity"?"%":"");return{value:j==="condition"?L:V(L),unit:F,entity:u.entity}},u.date=(j,z)=>{let L="date|"+z;return u.formatters.has(L)||u.formatters.set(L,new Intl.DateTimeFormat(z==="key"?"en-CA":u.language,{timeZone:u.timeZone,...z==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:z==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(u.hass.locale?.time_format)?{hourCycle:u.hass.locale.time_format==="12"?"h12":"h23"}:{}}:z==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:z==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),u.formatters.get(L).format(j)},u.conditionName=j=>j?u.hass.localize?.("component.weather.entity_component._.state."+j)||u.labels.conditions[j]||j:u.labels.unavailable;let P={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};u.icon=(j,z)=>{X(j,"icon","mdi:"+(P[z]||"weather-cloudy")),j.style.color=["sunny","partlycloudy","clear-night"].includes(z)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(z)?"var(--sw-rain)":"var(--sw-cloud)"};let y={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return u.render=(j=!1)=>{if(u.disposed)return;let z=new Date,L=u.layout==="strip"&&u.options.message_entity?u.hass.states[u.options.message_entity]?.state?.trim():"",M=L&&L!=="unknown"&&L!=="unavailable"?L:"",F=[Bn(u.hass,u.entity),M,u.optionsKey,u.weather,u.language,u.numberFormat,u.timeZone,u.hass.locale?.time_format,u.hass.config?.unit_system?.temperature,u.forecasts[u.period],u.period,u.phase,u.selected,Math.floor(z.getTime()/36e5)];if(!j&&u.inputs&&F.length===u.inputs.length&&F.every((q,R)=>q===u.inputs[R]))return;if(u.inputs=F,n.classList.toggle("message-slot",u.layout==="strip"&&!!u.options.message_entity),_.hidden=!M,ye(k,M),M){_.title=M;let R=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(M)?"mdi:cake-variant-outline":"mdi:message-text-outline";S.icon!==R&&(S.icon=R)}i.hidden=u.layout!=="strip",i.hidden||(ye(a,u.date(z,"hour")),a.dateTime=z.toISOString(),ye(r,u.date(z,"shortdate")));let $=u.layout!=="strip"&&(u.options.show_current??u.layout==="summary");if(u.current.hidden=!$,n.style.height=u.layout==="strip"&&Number.isFinite(u.options.strip_height)?u.options.strip_height+"px":"",X(n,"data-layout",u.layout),X(n,"aria-label",u.options.name||u.configName||u.labels.weather),$){let q=u.readCurrent("temperature"),R=u.readCurrent("condition");ye(u.name,u.options.name||u.configName||u.weather?.attributes?.friendly_name||u.labels.weather),ye(u.condition,u.conditionName(R.value)),u.icon(u.currentIcon,R.value),ye(u.temperatureValue,q.value===null?"—":je(u.hass,q.value,q.entity)),ye(u.temperatureUnit,q.value===null?"":q.unit),u.temperatureEntity=q.entity,X(u.temperature,"aria-label",u.labels.temperature+" · "+u.temperatureValue.textContent+" "+u.temperatureUnit.textContent)}let ce=new Set(["humidity","wind_speed"]),U=[...ce].join("|");Object.entries(u.metricNodes).forEach(([q,R])=>{R.el.hidden=!$||!ce.has(q)});for(let q of ce){let R=u.metricNodes[q];if(!R){let J=B("button","sw-metric");J.type="button";let ue=B("ha-icon");X(ue,"icon","mdi:"+y[q]),X(ue,"aria-hidden","true");let pe=B("span");J.append(ue,pe),u.metrics.appendChild(J),R=u.metricNodes[q]={el:J,value:pe},J.addEventListener("click",ze=>u.moreInfo(ze,R.entity))}let W=u.readCurrent(q);R.el.hidden=!$||W.value===null,R.entity=W.entity,ye(R.value,typeof W.value=="string"?W.value:(W.value===null?"—":je(u.hass,W.value,W.entity))+(W.value===null||!W.unit?"":" "+W.unit)),X(R.el,"aria-label",u.labels[q]+" · "+R.value.textContent),X(R.el,"title",u.labels[q]),u.metricOrder!==U&&u.metrics.appendChild(R.el)}u.metricOrder=U,u.metrics.hidden=!$||!Object.values(u.metricNodes).some(q=>!q.el.hidden);for(let[q,R]of Object.entries(u.tabNodes))R.hidden=u.layout!=="summary"||!u.types.includes(q);for(let q of u.types){if(!u.tabNodes[q]){let W=B("button","sw-tab");W.type="button",u.tabs.appendChild(W),u.tabNodes[q]=W,W.addEventListener("click",J=>{J.stopPropagation(),u.period!==q&&(u.period=q,u.selected=0,u.selectedDate=null,u.subscribe(),u.render(!0))})}let R=u.tabNodes[q];ye(R,u.labels[q]),X(R,"aria-pressed",u.period===q),R.hidden=u.layout!=="summary"}u.tabs.hidden=u.layout!=="summary"||u.types.length<2,u.toolbar.hidden=u.tabs.hidden,X(u.tabs,"aria-label",u.labels.forecast);let I=u.weather?.attributes?.temperature_unit||u.hass.config?.unit_system?.temperature||"",T=u.date(z,"key"),K=M?Math.min(u.count,2):u.count,Z=[u.forecasts[u.period],u.period,u.timeZone,K,Math.floor(z.getTime()/36e5),["loading","ready"].includes(u.phase)];if(!u.recordInputs||Z.some((q,R)=>q!==u.recordInputs[R])){let q=Z[5]?u.forecasts[u.period]||[]:[];u.recordCache=uc(q,u.period,K,z,R=>u.date(R,"key"),T),u.recordInputs=Z}let{records:Y,minimum:de,maximum:re}=u.recordCache;if(u.selectedDate){let q=Y.findIndex(R=>R.datetime===u.selectedDate);u.selected=q<0?0:q}u.selected=Math.min(u.selected,Math.max(0,Y.length-1)),u.selectedDate=Y[u.selected]?.datetime||null,u.records=Y;let G=re-de;if(Y.forEach((q,R)=>{let W=u.entries[R];if(!W){let xe=B("button","sw-entry");xe.type="button";let ke=B("span","sw-entry-label"),C=B("ha-icon","sw-entry-icon");X(C,"aria-hidden","true");let O=B("span","sw-high"),le=B("span","sw-low"),Q=B("span","sw-range"),be=B("span","sw-range-fill"),Ce=B("span","sw-range-point");X(Q,"aria-hidden","true"),Q.append(be,Ce),xe.append(ke,C,O,le,Q),u.forecast.appendChild(xe),W=u.entries[R]={el:xe,label:ke,icon:C,high:O,low:le,range:Q,fill:be,point:Ce},xe.addEventListener("click",ee=>{ee.stopPropagation(),u.selected=R,u.selectedDate=u.records[R]?.datetime,u.render(!0),u.layout==="strip"&&u.moreInfo(ee,u.entity)})}let J=V(q.temperature),ue=V(q.templow),pe=u.date(q.date,"key")===T?u.labels.today:u.date(q.date,"day"),ze=u.period==="hourly"?u.date(q.date,"hour"):pe+(u.period==="twice_daily"?`
`+(q.is_daytime===!1?u.labels.night:u.labels.day):"");ye(W.label,ze),u.icon(W.icon,q.condition),ye(W.high,J===null?"—":je(u.hass,J,u.entity)+"°"),ye(W.low,u.period==="hourly"?"":ue===null?"—":je(u.hass,ue,u.entity)+"°"),W.low.hidden=u.period==="hourly"&&u.layout!=="ranges",W.el.hidden=!1;let ne=J!==null&&ue!==null&&J!==ue;W.fill.hidden=!ne,W.point.hidden=ne||J===null,W.fill.style.left=(Math.min(J??0,ue??0)-de)/G*100+"%",W.fill.style.width=Math.abs((J??0)-(ue??0))/G*100+"%",W.point.style.left=((J??0)-de)/G*100+"%",X(W.el,"aria-pressed",R===u.selected),X(W.el,"aria-label",u.date(q.date,"full")+(u.period==="hourly"?" "+u.date(q.date,"hour"):u.period==="twice_daily"?" "+(q.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(q.condition)+" · "+u.labels.maximum+" "+W.high.textContent+(u.period==="hourly"?"":" · "+u.labels.minimum+" "+W.low.textContent)+" "+I)}),u.entries.slice(Y.length).forEach(q=>{q.el.hidden=!0}),u.forecast.hidden=!Y.length,u.status.hidden=!!Y.length,ye(u.status,u.labels[u.phase]||u.labels.empty),u.detail.hidden=u.layout==="strip"||u.options.show_details===!1||!Y.length,Y.length){let q=Y[u.selected];ye(u.detailTitle,(u.period==="hourly"?u.date(q.date,"hour"):u.date(q.date,"full"))+(u.period==="twice_daily"?" · "+(q.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(q.condition));let R={precipitation_probability:{icon:"water-outline",unit:"%",name:u.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:u.weather?.attributes?.precipitation_unit||"",name:u.labels.precipitation},wind_speed:{icon:"weather-windy",unit:u.weather?.attributes?.wind_speed_unit||"",name:u.labels.wind_speed}};for(let[W,J]of Object.entries(R)){let ue=u.detailNodes[W];if(!ue){let ze=B("span","sw-detail-metric"),ne=B("ha-icon"),xe=B("span");X(ne,"icon","mdi:"+J.icon),X(ne,"aria-hidden","true"),ze.append(ne,xe),A.appendChild(ze),ue=u.detailNodes[W]={el:ze,value:xe}}let pe=V(q[W]);ue.el.hidden=pe===null,ye(ue.value,(pe===null?"—":je(u.hass,q[W]))+(pe===null||!J.unit?"":" "+J.unit)),X(ue.el,"aria-label",J.name+" · "+ue.value.textContent),X(ue.el,"title",J.name)}}},u}function Lo(e){qn.get(e)?.dispose(),qn.delete(e)}function No(e,t,n){let i=qn.get(e),a=!i;i||(i=pc(e),qn.set(e,i));let r=i.layout;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,V(i.options.count)??(i.layout==="strip"?3:6))));let s=Tn(n),o=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[s,o,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=s,i.numberFormat=o,i.timeZone=l;let d=s.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let f=i.options.entity||t.entity,g=n.connection;(i.entity!==f||i.connection!==g)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=f,i.connection=g,i.period=null,g?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[f];let p=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,x])=>p&x).map(([x])=>x),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),jn(i,n,t),(a||r!==i.layout)&&i.scheduleClock()}var Po=`
:host { display: block; min-width: 0; }
:host([hidden]) { display: none !important; }
ha-card {
  --swr-surface: ${D.background};
  --swr-accent: var(--signature-wind-rose-color,#4db6ac);
  --swr-divider: var(--signature-divider-color, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
  --swr-track: var(--signature-control-background, color-mix(in srgb, var(--primary-text-color) 5%, var(--swr-surface)));
  font-family: ${D.fontFamily};
  box-sizing: border-box; position: relative; container-type: inline-size;
  display: block;
  height: auto;
  min-height: 0;
  padding: 0;
  border-radius: ${D.radius};
  border: ${D.border};
  box-shadow: ${D.shadow};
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

`;var Fn=new WeakMap;function mc(e,t){let n=V(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function jo(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let a of e){let r=V(a.lu??a.lc),s=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(s)&&(n.length&&n[n.length-1].time>s&&(i=!1),n.push({time:s,value:t(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function fc(e,t,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:s=null,calmThreshold:o=0}){let l=jo(e?.[i],A=>mc(A,r)),c=a?jo(e?.[a],V):[],d=Array(16).fill(0),f=Array.from({length:16},()=>Array(4).fill(0)),g=Array(16).fill(0),p=Array(16).fill(null),x=0,b=0,h=t,v=null,w=null,_=0,S=0;for(;h<n;){for(;x<l.length&&l[x].time<=h;)v=l[x++].value;for(;b<c.length&&c[b].time<=h;)w=c[b++].value;let A=Math.min(n,l[x]?.time??n,c[b]?.time??n),E=A-h;if(!a||w!==null&&w>=0){if(a&&w<=o)_+=E;else if(v!==null){let u=Math.round(v/22.5)%16;if(d[u]+=E,S+=E,a&&E>0&&(g[u]+=w*E,p[u]=Math.max(p[u]??w,w),s!==null)){let P=w*s;f[u][P<5?0:P<10?1:P<20?2:3]+=E}}}h=A}let k=S?d.indexOf(Math.max(...d)):null;return{bins:d,speedBins:f,speedTotals:g,speedMaxima:p,wind:S,calm:_,covered:S+_,dominant:k,start:t,end:n}}function gc(e){let t=Pn(e,Po),n=B("div","swr-card"),i=B("div","swr-toolbar"),a=B("div","swr-tabs");X(a,"role","group"),i.append(a);let r=B("div","swr-chart"),s=B("svg","swr-svg",!0);X(s,"viewBox","0 0 320 320"),X(s,"role","group");for(let z of[39,79,118]){let L=B("circle","swr-grid",!0);X(L,"cx",160),X(L,"cy",160),X(L,"r",z),s.append(L)}let o=B("path","swr-grid",!0);X(o,"d","M 160 42 V 278 M 42 160 H 278"),s.append(o);let l=Array.from({length:16},()=>Array.from({length:4},(z,L)=>{let M=B("path","swr-band swr-band-"+L,!0);return X(M,"aria-hidden",!0),s.append(M),M})),c=Array.from({length:16},()=>{let z=B("path","swr-sector",!0);return X(z,"role","button"),s.append(z),z}),d=[[160,22],[298,160],[160,298],[22,160]].map(([z,L])=>{let M=B("text","swr-cardinal",!0);return X(M,"x",z),X(M,"y",L),s.append(M),M}),f=B("div","swr-tooltip");X(f,"role","status"),f.hidden=!0,r.append(s,f);let g=B("div","swr-legend");X(g,"role","img");let p=["< 5","5–10","10–20","≥ 20"].map((z,L)=>{let M=B("div","swr-legend-item"),F=B("span","swr-swatch swr-band-"+L),$=B("span");return X(F,"aria-hidden",!0),ye($,z),M.append(F,$),g.append(M),$}),x=B("div","swr-legend-unit");ye(x,"km/h"),g.append(x);let b=B("div","swr-status");X(b,"role","status");let h=B("div","swr-footer"),v=B("div"),w=B("div","swr-frequency"),_=B("div","swr-calm"),S=B("div","swr-label"),k=B("div","swr-value");v.append(S,k);let A=B("div","swr-label"),E=B("div","swr-value");w.append(A,E);let u=B("div","swr-label"),P=B("div","swr-value");_.append(u,P),h.append(v,w,_),n.append(i,r,g,b,h),t.append(n);let y={host:t,canvas:n,toolbar:i,tabs:a,chart:r,svg:s,sectors:c,bands:l,cardinals:d,tooltip:f,legend:g,legendLabels:p,status:b,footer:h,dominantLabel:S,dominantValue:k,frequencyLabel:A,frequencyValue:E,calm:_,calmLabel:u,calmValue:P,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};y.clearTimer=()=>{clearTimeout(y.timer),y.timer=null},y.active=()=>!y.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let j=y.active();return y.resize=new ResizeObserver(()=>{let z=y.active();j!==z&&(j=z,z?y.load():y.clearTimer())}),y.resize.observe(t),y.schedule=()=>{if(y.clearTimer(),y.active()&&y.directionEntity&&typeof y.hass.callWS=="function"){let z=y.cache.get(y.period),L=y.retryAt||(z?.loadedAt||Date.now())+y.refresh*1e3,M=y.inFlight?y.refresh*1e3:Math.max(1e3,L-Date.now());y.timer=setTimeout(()=>{y.active()&&y.load()},M)}},y.dispose=()=>{y.disposed=!0,y.generation++,y.clearTimer(),y.cache.clear(),y.resize.disconnect(),y.connection?.removeEventListener?.("ready",y.retryHistory),document.removeEventListener("visibilitychange",y.visibility),t.remove()},y.retryHistory=()=>{y.phase!=="error"||y.disposed||(y.retryAt=0,y.load())},y.visibility=()=>{document.hidden?y.clearTimer():y.active()&&y.load()},document.addEventListener("visibilitychange",y.visibility),n.addEventListener("click",z=>{z.stopPropagation()}),r.addEventListener("click",z=>{c.includes(z.target)||(y.selected=null,y.hovered=null,y.render())}),c.forEach((z,L)=>{let M=()=>{y.hovered=null,y.selected=y.selected===L?null:L,y.render()};z.addEventListener("pointerenter",F=>{F.pointerType!=="touch"&&(y.hovered=L,y.render())}),z.addEventListener("pointerleave",()=>{y.hovered=null,y.render()}),z.addEventListener("click",F=>{F.stopPropagation(),M()}),z.addEventListener("keydown",F=>{F.key==="Enter"||F.key===" "?(F.preventDefault(),F.stopPropagation(),M()):F.key==="Escape"&&(y.selected=null,y.hovered=null,y.render())})}),y.load=async()=>{if(y.clearTimer(),!y.active())return;if(!y.directionEntity||typeof y.hass.callWS!="function"){y.phase="configuration",y.render();return}let z=y.period,L=y.cache.get(z);if(L&&Date.now()-L.loadedAt<y.refresh*1e3){y.phase="ready",y.render(),y.schedule();return}if(y.retryAt>Date.now()){y.render(),y.schedule();return}if(y.inFlight){y.schedule();return}let M=++y.generation,F=Date.now(),$=F-z*36e5;y.inFlight=!0,y.phase=L?"ready":"loading",y.render();try{let ce=await y.hass.callWS({type:"history/history_during_period",start_time:new Date($).toISOString(),end_time:new Date(F).toISOString(),entity_ids:[...new Set([y.directionEntity,y.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(y.disposed||M!==y.generation)return;y.cache.set(z,{data:fc(ce,$,F,y),loadedAt:Date.now()}),y.retryAt=0,y.phase="ready"}catch{if(y.disposed||M!==y.generation)return;y.phase="error",y.retryAt=Date.now()+y.refresh*1e3}finally{!y.disposed&&M===y.generation&&(y.inFlight=!1,y.render(),y.schedule())}},y.format=z=>y.number.format(z),y.duration=(z,L=!1)=>{let M=Math.round(z/6e4);return M<60?y.format(M)+" min":y.format(Math.floor(M/60))+" h"+(M%60?" "+(L?y.format(M%60).padStart(2,y.format(0)):y.format(M%60)+" min"):"")},y.sectorPath=(z,L,M=6)=>{let F=(U,I)=>{let T=(I-90)*Math.PI/180;return[160+U*Math.cos(T),160+U*Math.sin(T)].map(K=>K.toFixed(2)).join(" ")},$=z*22.5-9.5,ce=z*22.5+9.5;return"M "+F(M,$)+" L "+F(L,$)+" A "+L.toFixed(2)+" "+L.toFixed(2)+" 0 0 1 "+F(L,ce)+" L "+F(M,ce)+" A "+M.toFixed(2)+" "+M.toFixed(2)+" 0 0 0 "+F(M,$)+" Z"},y.render=()=>{if(y.disposed)return;let z=[y.phase,y.period,y.cache.get(y.period)?.loadedAt,y.selected,y.hovered,y.formatKey,y.inFlight,y.showPeriodButtons].join("|");if(y.renderKey===z)return;y.renderKey=z,i.hidden=!y.showPeriodButtons,ye(S,y.labels.dominant),ye(A,y.labels.frequency),ye(u,y.labels.calmShort),_.hidden=!y.speedEntity,X(h,"data-has-calm",!!y.speedEntity),X(a,"aria-label",y.labels.period),X(s,"aria-label",y.labels.rose),[1,24,168].forEach((U,I)=>{let T=y.tabNodes[I];T||(T=B("button","swr-tab"),T.type="button",a.append(T),y.tabNodes[I]=T,T.addEventListener("click",K=>{K.stopPropagation(),y.period!==U&&(y.period=U,y.selected=null,y.hovered=null,y.generation++,y.inFlight=!1,y.retryAt=0,y.load())})),ye(T,y.labels.tabs[I]),X(T,"aria-pressed",y.period===U)}),d.forEach((U,I)=>ye(U,y.labels.cardinals[I]));let L=y.cache.get(y.period),M=L?.data,F=y.phase==="ready"&&M?.wind>0;r.hidden=!F,b.hidden=F,f.hidden=!0;let $=F&&y.speedEntity&&y.speedFactor!==null;if(g.hidden=!$,X(s,"data-speed-bands",!!$),X(g,"aria-label",y.labels.speedBands),X(n,"aria-busy",!!y.inFlight),ye(b,y.phase==="ready"?M?.calm>0?y.labels.calm:y.labels.empty:y.labels[y.phase]||y.labels.loading),ye(k,F?y.labels.directions[M.dominant]:y.phase==="ready"&&M?.calm>0?y.labels.calmShort:"—"),ye(E,F?y.format(M.bins[M.dominant]/M.wind*100)+" %":"—"),ye(P,y.speedEntity&&y.phase==="ready"&&M?.covered>0?y.duration(M.calm,!0):"—"),X(h,"title",M&&y.phase==="ready"?y.labels.coverage+" "+y.duration(M.covered)+" / "+y.duration(M.end-M.start)+(y.speedEntity?" · "+y.labels.calmShort+" "+(M.covered>0?y.duration(M.calm):"—"):""):""),X(h,"aria-description",h.getAttribute("title")),!F)return;let ce=y.formatKey+"|"+y.speedUnit+"|"+!!$;if(y.chartData!==M||y.chartKey!==ce){y.chartData=M,y.chartKey=ce;let U=Math.max(...M.bins);y.sectorDetails=c.map((I,T)=>{let K=M.bins[T],Z=K/M.wind*100,Y=y.labels.directions[T]+" · "+y.format(Z)+" %",de=y.speedEntity&&K?`
`+y.labels.mean+" : "+y.format(M.speedTotals[T]/K)+(y.speedUnit?" "+y.speedUnit:"")+`
`+y.labels.maximum+" : "+y.format(M.speedMaxima[T])+(y.speedUnit?" "+y.speedUnit:""):"",re=Y+" · "+y.duration(K)+de,G=0,q=R=>Math.sqrt(36+13888*R/U);return l[T].forEach((R,W)=>{let J=$?M.speedBins[T][W]:0;X(R,"d",J?y.sectorPath(T,q(G+J),q(G)):""),G+=J}),X(I,"d",K?y.sectorPath(T,Math.sqrt(36+13888*K/U)):""),X(I,"tabindex",K?0:-1),X(I,"aria-hidden",!K),X(I,"aria-label",re),de?Y+`
`+y.labels.duration+" : "+y.duration(K)+de:re})}c.forEach((U,I)=>{X(U,"aria-pressed",y.selected===I),(y.hovered??y.selected)===I&&M.bins[I]&&(ye(f,y.sectorDetails[I]),f.hidden=!1)})},y}function To(e){Fn.get(e)?.dispose(),Fn.delete(e)}function qo(e,t,n){let i=Fn.get(e);i||(i=gc(e),Fn.set(e,i)),i.hass=n;let a=t,r=t.entity,s=a.speed_entity||null,o=String(n.states[s]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[o.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,d=a.show_period_buttons!==!1,f=[r,s,o].join("|"),g=i.connection!==n.connection;g&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==f||g)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=f,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=s,i.speedUnit=o,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!d&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=d;let p=Tn(n),x=p.toLowerCase().startsWith("fr"),b=n.locale?.number_format,h=p+"|"+b;i.formatKey!==h&&(i.number=Ne(n,1),i.formatKey=h),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let v=f+"|"+c;i.active()?i.loadKey!==v||!i.timer&&!i.inFlight?(i.loadKey=v,i.load()):i.render():i.clearTimer(),jn(i,n,t)}var Fo=`:host {display:block; min-width:0}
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
  border-radius: ${D.radius} !important;
  border: ${D.border} !important;
  box-shadow: ${D.shadow};
  background: ${D.background};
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
  font-family: ${D.fontFamily};
  color:var(--primary-text-color);
  font-weight:var(--signature-font-weight-normal,400);
  --sf-surface: ${D.background};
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
`;var In=[1,2,3,4,5,6],hc=0;function me(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Ht(e,t){e.textContent!==t&&(e.textContent=t)}function Ae(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&me(i,"class",t),i}var Bi=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function Io(e,t,n){let i=n/(Bi(e,t)||1);return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i]}function bc(e){let t=e[0],n=e.at(-1),i=`M${t.join(" ")}`;if(e.length===3){let a=e[1],r=Math.min(26,Bi(t,a)*.78,Bi(a,n)*.56),s=Io(a,t,r),o=Io(a,n,r);i+=` L${s.join(" ")} Q${a.join(" ")} ${o.join(" ")}`}return`${i} L${n.join(" ")}`}function xc(e,t){let n=Ae("g","sf-edge",!0),i=Ae("defs",void 0,!0),a=Ae("linearGradient",void 0,!0);me(a,"id",t+"-light");for(let[c,d]of[["0%","0"],["66%",".88"],["100%","1"]]){let f=Ae("stop","sf-reflection-color",!0);me(f,"offset",c),me(f,"stop-opacity",d),a.appendChild(f)}let r=Ae("mask",void 0,!0);me(r,"id",t+"-mask"),me(r,"maskUnits","userSpaceOnUse");for(let[c,d]of[["x",0],["y",0],["width","100%"],["height","100%"]])me(r,c,d);let s=Ae("path","sf-mask-stroke",!0);r.appendChild(s),i.append(a,r);let o=Ae("path","sf-line",!0),l=Ae("g","sf-reflections",!0);return me(l,"mask",`url(#${t}-mask)`),n.append(i,o,l),e.appendChild(n),{group:n,line:o,maskStroke:s,pulses:l,gradient:t+"-light",particles:[]}}function Oo(e){let t=Ae("style");t.textContent=Fo;let n=Ae("ha-card"),i=Ae("div","sf-canvas");me(i,"role","group");let a=Ae("svg","sf-wires",!0);me(a,"aria-hidden",!0),i.append(a),n.append(i),e.replaceChildren(t,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},s="signature-flow-"+ ++hc,o=g=>{g.key==="Tab"&&me(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",o,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",d=g=>{let p=(g.animation?.currentTime??0)%1e3/1e3;return g.motionDirection<0?1-p:p},f=(g,p)=>{g.animation.currentTime=Math.min((g.motionDirection<0?1-p:p)*1e3,999.9999)};r.updateMotion=g=>{let p=!!(g.direction&&!g.hidden&&g.length&&g.speed),x=r.motionPreference?.matches;if(!p||x){g.particles.forEach(k=>{me(k.flow,"display","none"),x?(k.animation?.cancel(),k.animation=null):k.animation&&k.animation.playState!=="paused"&&k.animation.pause()});return}if(!c||document.hidden){for(let{animation:k}of g.particles)k&&k.playState!=="paused"&&k.pause();return}let b=Math.min(24,Math.max(8,g.length*.6)),h=Math.min(g.demand,Math.max(1,Math.floor(g.length/(b+12)))),v=g.count!==h||g.spacedLength!==g.length,w=g.particles[0]?.animation?d(g.particles[0]):0;for(;g.particles.length<h;){let k=Ae("g","sf-flow",!0),A=Ae("rect","sf-reflection",!0);me(A,"fill",`url(#${g.gradient})`),me(A,"y",-2.7),me(A,"height",5.4),me(A,"rx",2.7),k.appendChild(A),k.style.setProperty("offset-path",g.motion),g.pulses.appendChild(k),g.particles.push({flow:k,reflection:A})}let _=g.direction<0?"reverse":"normal",S=g.speed/g.length;g.particles.forEach((k,A)=>{if(me(k.flow,"display",A<h?"inline":"none"),A>=h){k.animation&&k.animation.playState!=="paused"&&k.animation.pause();return}me(k.reflection,"width",b),me(k.reflection,"x",2.7-b);let E=v||!k.animation?(w+A/h)%1:d(k);k.animation?(k.motionDirection!==g.direction||v)&&(k.motionDirection!==g.direction&&k.animation.effect.updateTiming({direction:_}),k.motionDirection=g.direction,f(k,E)):(k.animation=k.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:_}),k.motionDirection=g.direction,k.rate=null,f(k,E)),k.rate!==S&&(k.animation.updatePlaybackRate(S),k.rate=S),k.animation.playState==="paused"&&k.animation.play()}),g.count=h,g.spacedLength=g.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=g=>{typeof requestAnimationFrame=="function"&&((g===void 0?In:[g]).forEach(p=>r.fitTargets.add(p)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let p=[...r.fitTargets].filter(h=>!r.nodes[h].el.hidden),x=p.map(h=>r.nodes[h]);r.fitTargets.clear(),x.forEach(h=>{h.number.style.fontSize=""});let b=x.map(h=>{let v=h.number.getBoundingClientRect().width,w=h.value.parentElement.getBoundingClientRect().width-h.unit.getBoundingClientRect().width-2;return v>w&&w>0?parseFloat(getComputedStyle(h.value).fontSize)*w/v:null});x.forEach((h,v)=>{b[v]!==null&&(h.number.style.fontSize=b[v]+"px")}),r.updateLeftConnections(p)})))},r.updateLeftConnections=(g=[1,2,3])=>{if(!r.center)return;let p=g.filter(w=>[1,2,3].includes(w)&&!r.edges[w].hidden&&(w===2||i.classList.contains("sf-narrow")));if(!p.length)return;let{x,y:b}=r.center,h=i.getBoundingClientRect().left;p.map(w=>{let _=r.nodes[w],S=w===2?b:r.center[w],k=(_.unit.textContent?_.unit:_.number).getBoundingClientRect().right,A=Math.min(x-10,k-h+12);return[w,w===2?[[A,b],[x,b]]:[[A,S],[x,S],[x,b]]]}).forEach(([w,_])=>r.route(w,_))},r.draw=()=>{let g=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",g);let p=i.getBoundingClientRect();if(!p.width||!p.height)return;let x=p.width-(g?8:0);i.classList.toggle("sf-narrow",x<460),i.classList.toggle("sf-small",x<352);let b=E=>{let u=r.nodes[E].el.getBoundingClientRect();return{left:u.left-p.left,right:u.right-p.left,top:u.top-p.top,bottom:u.bottom-p.top,cx:(u.left+u.right)/2-p.left,cy:(u.top+u.bottom)/2-p.top}},h=b(1),v=b(3),w=b(5),_=p.width/2,S=p.height*r.middlePosition/100;r.center={x:_,y:S,1:h.cy,3:v.cy},me(a,"viewBox","0 0 "+p.width+" "+p.height);let k=r.route=(E,u)=>{let P=r.edges[E],y=bc(u);if(P.line.getAttribute("d")===y)return;let j=P.length&&P.points?.length===u.length&&P.points.slice(1).every((F,$)=>F[0]===u[$+1][0]&&F[1]===u[$+1][1]),z=P.particles[0],L=j&&z?.animation?(1-d(z))*P.length:null;me(P.line,"d",y),me(P.maskStroke,"d",y);let M='path("'+y+'")';P.motion=M,P.particles.forEach(F=>F.flow.style.setProperty("offset-path",M)),P.length=P.line.getTotalLength(),P.points=u,L!==null&&P.length&&f(z,Math.max(0,Math.min(1,1-L/P.length))),r.updateMotion(P)},A=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!A&&k(1,[[_,h.bottom],[_,S]]),r.updateLeftConnections(),r.edges[5].hidden||k(5,[[_,S],[w.left,S]]),!r.edges[3].hidden&&!A&&k(3,[[_,v.top],[_,S]]);for(let E of[4,6]){if(r.edges[E].hidden)continue;let u=b(E);if(E===4){let P=r.nodes[E],y=Math.max(0,P.label.getBoundingClientRect().top-p.top-u.top),j=Math.max(P.number.getBoundingClientRect().bottom,P.unit.textContent.trim()?P.unit.getBoundingClientRect().bottom:-1/0,P.secondary.textContent.trim()?P.secondary.getBoundingClientRect().bottom:-1/0)-p.top,z=Math.max(0,u.bottom-j-y);k(E,[[u.cx,u.bottom-z],[u.cx,w.top-z]])}else k(E,[[u.cx,u.top],[u.cx,w.bottom]])}r.fitValues(),me(r.junction,"cx",_),me(r.junction,"cy",S)};for(let g of In){let p=Ae("div","sf-node sf-slot-"+g),x=Ae("span","sf-icon"),b=Ae("ha-icon");b.setAttribute("aria-hidden","true"),x.appendChild(b),x.appendChild(Ae("ha-ripple"));let h=Ae("span","sf-content"),v=Ae("span","sf-label"),w=Ae("span","sf-value"),_=Ae("span"),S=Ae("span","sf-unit");w.append(_,S);let k=Ae("span","sf-secondary");for(let A of[p,w,k])A.dataset.pinIndex=String(g);h.append(v,w,k),p.append(x,h),i.appendChild(p),r.nodes[g]={el:p,icon:b,label:v,value:w,number:_,unit:S,secondary:k,iconBox:x},r.edges[g]=xc(a,s+"-"+g)}return r.junction=Ae("circle","sf-junction",!0),me(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(g=>{let{intersectionRect:p}=g.at(-1),x=p.width>0&&p.height>0;c!==x&&(c=x,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",o,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(g=>g.particles.forEach(p=>p.animation?.cancel()))},r}var Vi=(e,t,n)=>Math.min(n,Math.max(t,e)),On=new WeakMap,Do=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function yc(e,t){if(typeof e!="string")return;if(Do.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function $o(e,t,n,i,a){let r=n[i],s=yc(r,a),o=s&&e.states?.[s],l=typeof r=="string"&&Do.test(r.trim()),c=i==="primary"?t.primary_unit:void 0,d,f="";if(l){let g=V(o?.state),p=g===null?null:V(g*(V(i==="primary"?t.primary_scale:1)??1));if(p!==null)d=p===g?Se(e,s).value:je(e,p,s),f=String(c??o.attributes?.unit_of_measurement??"");else{let x=!o||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(o.state),b=(e.locale?.language||e.language||"").startsWith("fr");d=x?i==="primary"?"—":b?"Indisponible":"Unavailable":o.state}}else{let g=t[i];d=String((g&&typeof g=="object"?g.text:g)??"").trim(),d?f=String(c??""):i==="primary"&&(d="—")}return{entity:s,state:o,direct:l,value:d,unit:f}}function vc(e,t,n,i){let a=n.direct?n.state:void 0,r=V(a?.state),s=V(e.primary_scale)??1,o=r===null?null:V(r*s*(e.invert_flow===!0?-1:1)),l=String(e.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,V(e.deadband)??0),d=e.animate===!1||o===null||Math.abs(o)<=c?0:Math.sign(o),f=(S,k)=>V(e.animation?.[S])??V(t.animation?.[S])??k,g=Vi(Math.floor(f("max_arrows",5)),1,12),p=Math.max(1,f("reference",1e4)),x=l==="kW"?1e3:l==="MW"?1e6:1,b=Math.min(1,Math.abs(o??0)*x/p),h=1+(g-1)*b,v=i===void 0||Math.abs(h-i)>.6?Math.round(h):i,w=Math.max(1,f("speed",24)),_=d?Math.round(w*(1+1.6*Math.sqrt(b))):w;return{direction:d,demand:Vi(v,1,g),speed:_}}function Ri(e,t,n,i,a,r){let s=i?{action:"more-info"}:{action:"none"},o={tap_action:a[r+"tap_action"]??s,hold_action:a[r+"hold_action"]??s,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};se(e,t,n,i,o);let l=Object.values(o).some(c=>(c?.action??c)!=="none");return me(e,"aria-disabled",!l),me(e,"tabindex",(o.tap_action.action??o.tap_action)==="none"?-1:0),l}function Wo(e,t,n,i){let a=n.alert_manager?.show_badge===!1?null:Yt(t,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==r&&(e.badgeKey=r,e.badge?.remove(),e.badge=a&&we(t,n,i),e.badge&&e.iconBox.append(e.badge))}function Bo(e,t,n,i=t){let a=On.get(e);(!a||a.host.parentNode!==e)&&(Hi(e),a=Oo(e),On.set(e,a));let r=a.hass,s=a.config===t&&a.original===i&&r&&r.language===n.language&&mt(r,n)&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=t,a.original=i,a.hass=n;let o=t.slots||{},l=b=>!!(o[b]&&o[b].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),d=l(1)||l(4),f=l(3)||l(6),g=d===f?50:d?75:25,p=Vi(V(t.height)??310,280,600),x=!a.drawn||g!==a.middlePosition||p!==a.height;a.middlePosition=g,a.height=p,a.host.style.setProperty("--sf-full-height",p+"px"),me(a.host,"data-sf-rows",1+Number(d)+Number(f)),a.canvas.style.setProperty("--sf-middle-position",g+"%"),me(a.canvas,"aria-label",t.name||(c?"Flux":"Flows"));for(let b of In){let h=a.nodes[b],v=a.edges[b],w=o[b]||{},_=i.slots?.[b]||w,S=!l(b),k=S||[4,6].includes(b)&&!l(5);if((h.el.hidden!==S||v.hidden!==k)&&(x=!0),h.el.hidden=S,v.hidden=k,me(v.group,"display",k?"none":"inline"),S){v.wasHidden=!0,a.updateMotion(v);continue}if(s&&h.sourceIds&&h.sourceIds.every(($,ce)=>n.states?.[$]===h.sourceStates[ce])){Wo(h,n,t,h.sourceIds);continue}let A=$o(n,w,_,"primary",t.entity),E=$o(n,w,_,"secondary",t.entity),u=E.value+(E.unit?" "+E.unit:""),P=String(w.name??A.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+b),y=te(w.color,"var(--secondary-text-color, #676767)"),j=w.icon||A.state?.attributes?.icon||"mdi:flash",z=vc(w,t,A,v.demand),L=v.wasHidden!==k||v.direction!==z.direction||v.speed!==z.speed||v.demand!==z.demand;Object.assign(v,z,{wasHidden:k}),h.el.style.getPropertyValue("--sf-color")!==y&&(h.el.style.setProperty("--sf-color",y),v.group.style.setProperty("--sf-color",y)),(h.number.textContent!==A.value||h.unit.textContent!==(A.unit?" "+A.unit:""))&&a.fitValues(b),b===4&&h.secondary.textContent!==u&&(x=!0),Ht(h.label,P),Ht(h.number,A.value),Ht(h.unit,A.unit?" "+A.unit:""),Ht(h.secondary,u),me(h.secondary,"title",u),me(h.icon,"icon",j),me(v.group,"data-direction",z.direction),L&&a.updateMotion(v);let M=[...new Set([A.entity,E.entity].filter(Boolean))];h.sourceIds=M,h.sourceStates=M.map($=>n.states?.[$]),Wo(h,n,t,M),me(h.el,"aria-label",[P,A.value+(A.unit?" "+A.unit:""),u].filter(Boolean).join(" · ")),me(h.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+P),Ri(h.el,n,e.host,A.entity,w,""),Ri(h.value,n,e.host,A.entity,w,"primary_");let F=Ri(h.secondary,n,e.host,E.entity,w,"secondary_");h.secondary.classList.toggle("sf-detail",!!u&&F),u||me(h.secondary,"tabindex",-1)}Me(a.host,n,t,ve(i)),me(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),x&&a.draw(),a.drawn=!0}function Hi(e){On.get(e)?.dispose(),On.delete(e)}var jt=new WeakMap,$n={action:"more-info"},Ro=on+vt+`
:host([hidden]),[hidden]{display:none!important}
ha-card.equipment{display:block;position:relative;padding:0;min-height:0}
ha-card.hue-scene,ha-card.hue-brightness{border:0}
ha-card:is(.hue-scene,.hue-brightness)::after{content:'';position:absolute;inset:0;border:${D.border};border-radius:inherit;pointer-events:none}
.preset-main{width:100%;min-width:0;min-height:44px;text-align:start}
.name{white-space:normal;overflow-wrap:anywhere;font-weight:var(--signature-font-weight-semibold,600)}
.state{font-size:var(--signature-secondary-font-size,13px);color:var(--secondary-text-color);white-space:pre-line}
.hue-tile{width:100%;position:relative;display:grid;justify-items:center;align-content:center;overflow:hidden;border-radius:${D.radius};box-sizing:border-box}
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
`;function Kt(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function Wn(e){let t=jt.get(e);t&&(jt.delete(e),t.delegated&&dn(e))}function wc(e,t){let n=jt.get(e);if(n&&n.kind===t)return n;Wn(e);let i=m("style");i.textContent=Ro;let a=m("ha-card","equipment "+t);return e.replaceChildren(i,a),n={kind:t,card:a,root:e},jt.set(e,n),n}function _c(e,t,n){let i=ve(t);e.badge??=m("span","badge-slot",e.card);let a=we(n,t,i);e.badge.replaceChildren(...a?[a]:[]),Me(e.card,n,t,i)}function kc(e,t,n){let i=jt.get(e);if(i?.kind!=="animation"&&(Wn(e),i={kind:"animation",delegated:!0,root:e},jt.set(e,i)),i.raw!==t){i.raw=t;let a=[...t.sub_buttons??[]];!a.length&&t.entity?.startsWith("switch.")&&a.push({entity:t.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,s)=>{i.animations[s]&&(a[s]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...t,controls:!1,sub_buttons:a}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=Ko(n,t)),cn(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=m("style","",e),i.style.textContent=Ro),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let s=e.querySelector('[data-pin-index="'+(r+1)+'"]');s&&(s.setAttribute("aria-checked",String(a==="hue-animation-stop")),s.disabled=a==="hue-animation-disabled")})}function Vo(e,t,n){let i=!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||e.entity?.startsWith("scene.")),a=!!e.selection_entity&&!!n?.states?.[e.selection_entity]&&n.states[e.selection_entity].state===(e.name??t?.attributes?.friendly_name)&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on");return{available:i,selected:a}}function zc(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function Ho(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function Ko(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return Le(e,n,i);let a=e.states?.[n],r=a?.attributes?.brightness;if(t.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let s=(e.language||e.locale?.language||"").startsWith("fr");return a.state==="off"?s?"Éteinte":"Off":Number.isFinite(r)?Ho(a)+" %":s?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?Le(e,n):e.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function Ac(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function Uo(e,t,n){let i=m("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let a=t==="light"?H("mdi:lightbulb"):null;a&&i.append(a);let r=m("span","name",i),s=t==="light"?m("span","state",i):null;return{button:i,name:r,state:s,icon:a,mode:t}}function Jo(e,t,n,i){let a=i.states?.[n.entity],{available:r,selected:s}=Vo(n,a,i),o=n.name??a?.attributes?.friendly_name??n.entity??"";N(e.name,o),e.button.disabled=!r,e.button.setAttribute("aria-label",o);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",zc(n.palette)),e.button.setAttribute("aria-pressed",String(s)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:$n;else{e.state.hidden=n.show_state===!1,N(e.state,Ko(i,n));let c=pt(a,!1);e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let d=n.light_reading==="brightness"?a?.state==="on"?te(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=te(n.icon_color,c?"rgb("+c.join(",")+")":d),Jt(e.icon,!!c,i.themes?.darkMode),e.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:$n}se(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function Sc(e,t,n,i){e.card.setAttribute("role","group"),e.card.setAttribute("aria-label",n.name??Kt(i,"Scènes","Scenes"));let a=n.items??[],r=e.rows??=[];for(;r.length>a.length;)r.pop().button.remove();a.forEach((s,o)=>{let l=r[o];if(!l){l=r[o]=Uo(e.card,"scene",o+1),l.button.className="scene-choice";let c=m("span","swatch");c.setAttribute("aria-hidden","true"),l.button.prepend(c)}Jo(l,t,{selection_entity:n.selection_entity,selection_light:n.selection_light,tap_action:n.tap_action,double_tap_action:n.double_tap_action,hold_action:n.hold_action??$n,...s},i)})}function Go(e,t,n,i,a){return Zt(n,i,r=>{let s=e.config.entity,o=a(s,r);return o?_e(e.hass,t,s,o,n):!1})}function Ki(e,t){return e.mode==="brightness"&&e.brightness_style==="graduated"&&e.entity?.startsWith("light.")&&ut(t)}function Cc(e,t){let n=c=>`color-mix(in srgb,hsl(${c} 100% 50%) 90%,var(--ink))`,i=Be(e.wrap,{intervals:20,markColor:c=>n(c*360)}),{input:a,scale:r}=i;r.classList.add("hue-scale"),a.dataset.pinIndex="3",i.setBounds(0,360,1);function s(c,d){r.toggleAttribute("data-unset",c==null),r.style.setProperty("--tone",n(c??0)),i.paint(c??0,c==null?Kt(e.hass,"Aucune teinte","No hue"):c+"°",d)}let o=(c,d)=>({action:"perform-action",perform_action:"light.turn_on",target:{entity_id:c},data:{hs_color:[d,100]}}),l=Go(e,t,a,s,o);return a.addEventListener("pointerup",c=>{if(c.button!==0||a.disabled||!r.hasAttribute("data-unset"))return;let d=e.config.entity;_e(e.hass,t,d,o(d,0),a)!==!1&&s(0)}),(c,d)=>{let f=c.attributes.hs_color,p=c.state==="on"&&Number.isFinite(f?.[0])&&f[1]>0?Math.round(f[0]):null,x=p===0&&a.valueAsNumber===360?360:p;l(x,!["on","off"].includes(c.state),Kt(e.hass,"Teinte","Hue")+" · "+d)}}function Ec(e,t,n,i){let a=m("div","brightness",e),r=m("div","brightness-header",a),s=m("button","preset-main",r),o=H("mdi:lightbulb");m("span","icon",s).append(o);let l=m("span","name",s),c=m("output","",s),d=m("button","switch",r);d.setAttribute("role","switch"),d.dataset.pinIndex="2",a.classList.toggle("graduated",n);let f=n?Be(a,{intervals:20,majorEvery:5,labels:!0}):null,g=f?.input??m("input","solid",a);g.type="range",g.min="0",g.max="100",g.step="1",g.dataset.pinIndex="1";function p(b,h=!1){let v=b==null?"—":b+" %";f?f.paint(b??0,v,h):(h||(g.value=String(b??0)),g.style.setProperty("--brightness",g.value+"%"),g.setAttribute("aria-valuetext",v)),N(c,v)}let x={wrap:a,button:s,name:l,icon:o,power:d};return x.updateLevel=Go(x,t,g,p,Ac),i&&(x.updateHue=Cc(x,t)),d.addEventListener("click",()=>{let b=x.config.entity,h=x.hass.states[b]?.state==="on";_e(x.hass,t,b,{action:"perform-action",perform_action:h?"light.turn_off":"light.turn_on",target:{entity_id:b}},d)}),x}function Mc(e,t,n,i){e.hass=i,e.config=n;let a=i.states?.[n.entity],r=Ho(a),{available:s}=Vo(n,a,i),o=a?.attributes?.supported_color_modes,l=!s||!String(n.entity).startsWith("light.")||Array.isArray(o)&&o.length>0&&o.every(d=>d==="onoff"||d==="unknown");e.wrap.style.setProperty("--accent",te(n.color)),e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let c=n.name??a?.attributes?.friendly_name??n.entity??"";N(e.name,c),e.power.hidden=n.show_power_switch!==!0,e.power.hidden||(e.power.disabled=!n.entity?.startsWith("light.")||!["on","off"].includes(a?.state),e.power.setAttribute("aria-checked",String(a?.state==="on")),e.power.setAttribute("aria-label",Kt(i,"Marche/arrêt","Power")+" · "+(a?.attributes?.friendly_name||c))),e.updateLevel(r,l,Kt(i,"Luminosité","Brightness")+" · "+c),e.updateHue?.(a,c),se(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??$n})}function Xo(e,t,n){let i=t.mode||"light";if(i==="animation"){kc(e,t,n);return}let a=i==="brightness"&&t.brightness_style==="graduated",r=Ki(t,n.states?.[t.entity]),s=wc(e,"hue-"+i+(a?" graduated-control":"")+(r?" color-control":"")),o=e.host;i==="brightness"?(s.control??=Ec(s.card,o,a,r),Mc(s.control,o,t,n)):i==="scene_grid"?Sc(s,o,t,n):(s.tile??=Uo(s.card,i==="scene"?"scene":"light"),Jo(s.tile,o,t,n)),_c(s,t,n)}var Dn=new WeakMap,Yo=new WeakMap,Zo=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function Ui(e){return Array.isArray(e)?e.map(Ui):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,Ui(e[t])])):e}function Lc(e,t,n){let i=new Map;for(let a of Array.isArray(e.rules)?e.rules:[]){if(!a||a.enabled===!1||!Zo(a.users,t)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:s,users:o,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let d=JSON.stringify(Ui(c));i.has(d)||i.set(d,c)}return i}function Ji(e,t){let n=Dn.get(e);n&&(Dn.delete(e),n.session?.remove(n,t))}function Qo(e){Ji(e,!1)}function es(e,t,n){let i=t?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,s=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!a||!s||!Zo(i.users,a)){Ji(e,!0);return}let o=Dn.get(e);if(o&&o.connection===s&&o.user===a&&o.admin===r&&o.options===i){o.config=t,o.hass=n;return}let l=Lc(i,a,r),c=JSON.stringify([...l.keys()]);if(o&&o.connection===s&&o.user===a&&o.admin===r&&o.signature===c){Object.assign(o,{config:t,options:i,hass:n});return}Ji(e,!0);let d={host:e,hass:n,config:t,options:i,user:a,admin:r,connection:s,signature:c};if(Dn.set(e,d),!l.size)return;let f=Yo.get(s);f||Yo.set(s,f=new Map);let g=JSON.stringify([a,c]),p=f.get(g);if(!p){let x=e.ownerDocument?.defaultView||window;p=Va(s,a,[...l.values()],x,()=>{f.get(g)===p&&f.delete(g)}),f.set(g,p)}d.session=p,p.add(d),p.start(d)}var Nc={compact:cn,square:Ir,thermostat:Wa,cover:sr,humidifier:pr,printer:Ar,gauge:Nr,details:Tr,activities:Kr,room:Co,panel:Eo,header:so,navigation:lo,weather:No,wind_rose:qo,flow:Bo,hue:Xo,schedule:ar},Pc={compact:dn,thermostat:Da,cover:lr,humidifier:mr,printer:Sr,activities:Hr,room:Nn,panel:Nn,header:En,navigation:En,weather:Lo,wind_rose:To,flow:Hi,hue:Wn,schedule:rr},jc=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Tc(e,t){let n=["header","navigation"].includes(t)?ji(e):void 0,i=new Set([...ve(e),...Xt(e,n)]),a=new Set,r=!1;function s(o){if(!(!o||typeof o!="object")){o.condition==="location"&&(r=!0),o.condition==="screen"&&typeof o.media_query=="string"&&a.add(o.media_query);for(let[l,c]of Object.entries(o))["pin","reactions"].includes(l)||(jc(c)?i.add(c):typeof c=="object"&&s(c))}}return s(e),{ids:[...i],queries:a,location:r}}var Gi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static async getConfigElement(){return await import("./ha-signature-editor.js?v=3bb34095d82f7afc"),document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return na(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;ia(t,n),t=ta(t,n),this._stop(),this._config=t,this._styles=[],this._fields=Zr(t,this._styles),this._watch=Tc(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;if(t==="compact"&&this._config?.compact_mode==="metrics")return 2;if(t==="humidifier")return this._config?.light_entity?4:2;if(t==="hue"&&this._config?.mode==="scene_grid")return Math.max(1,Math.ceil((this._config.items?.length??0)/2));if(t==="hue"&&this._config?.mode==="brightness")return Ki(this._config,this._hass?.states?.[this._config.entity])?3:2;if(t==="printer"){let n=this._config??{},{pause:i,resume:a,stop:r}=Bt(this._hass?.entities,n.entity);return 1+(n.camera_entity?4:0)+(n.progress_entity||n.remaining_time_entity||n.end_time_entity||n.layer_entity||n.total_layers_entity||n.stage_entity||n.filament_weight_entity?1:0)+(n.nozzle_entity||n.bed_entity||n.chamber_entity?2:0)+(n.variant==="combined"?4*Math.ceil((n.ams_tray_entities?.length??0)/4):Math.ceil((n.ams_tray_entities?.length??0)/2))+(n.pause_action||n.resume_action||n.stop_action||!n.camera_entity&&n.light_entity||i||a||r?1:0)+(n.sections?.length??0)}return t==="thermostat"?(this._config?.variant==="dial"?4:2)+(this._config?.mode_buttons?.length?1:0):t==="gauge"?4+(this._config?.sections?.length??0):t==="schedule"?9:t==="details"?1+(this._config?.sections?.length??0):t==="cover"?this._config?.variant==="illustrated"?4:2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return aa(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),Qo(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],Pc[this.constructor.kind]?.(this.shadowRoot),hi(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){this._stop(),this._connection=t.connection,this._templates=Qr(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()},t.entities),this._templateChanged=!0;let o=()=>{this._dirty=!0,this._schedule()};this._listeners.push(pa(this._config,t.connection,o));for(let l of this._watch.queries){let c=matchMedia(l);c.addEventListener("change",o),this._listeners.push(()=>c.removeEventListener("change",o))}}if(!r&&i?.entities!==t.entities&&this._templates.refreshPrecision?.(t.entities),Ga(this,this._config,t),es(this,this._config,t),!r&&!a&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&mt(i,t)&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(o=>t.states[o]===i.states[o])&&(n!=="printer"||Object.values(Bt(t.entities,this._renderConfig?.entity)).every(o=>t.states[o]===i.states[o])))return;let s=Jr(this._styles,t);(this._templateChanged||s)&&(this._templateChanged=!1,this._renderConfig=this._fields.length||this._styles.length?structuredClone(this._templates.config):this._config,Gr(this._renderConfig,this._styles),this._fields.length&&Zn(this._config,this._renderConfig)),this._last=t,Nc[n](this.shadowRoot,this._renderConfig,t,this._config)}},ts=window.customCards??=[],ns=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,a]]of Object.entries(Hn)){let r=Kn(e);customElements.get(r)||customElements.define(r,class extends Gi{static kind=e}),ts.some(s=>s.type===r)||ts.push({type:r,get name(){return"Signature "+(ns()?t:n)},get description(){return ns()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
