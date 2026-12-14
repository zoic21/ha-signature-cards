/*! Signature Cards v6.34.1 | GPL-3.0-only */
var Ro={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},Wt=new Map;function Ne(e,t,n=0){let i=e.locale?.number_format,a=i==="system"?void 0:Ro[i]??e.locale?.language??e.language,r=i!=="none",s=[a,r,n,t].join("|"),o=Wt.get(s);return o||(o=new Intl.NumberFormat(a,{minimumFractionDigits:n,maximumFractionDigits:t,useGrouping:r,signDisplay:"negative"}),Wt.size>=48&&Wt.clear(),Wt.set(s,o)),o}function Tn(e,t){let n=e.states?.[t]?.attributes,i=e.entities?.[t]?.display_precision??n?.display_precision??n?.suggested_display_precision;return Number.isInteger(i)&&i>=0&&i<=20?i:void 0}function Te(e,t,n,i){let a=Tn(e,n);if(a!=null)return Ne(e,a,a).format(t);let r=Math.min(20,String(t).split(/[eE]/)[0].split(".")[1]?.length??0);return Ne(e,i??20,i==null?r:0).format(t)}var Ui={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function ie(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(Ui,i)?`var(--${i}-color, ${Ui[i]})`:globalThis.CSS?.supports("color",n)?n:t}function U(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Gi(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,a=>a+a).join("")),t.match(/../g).map(a=>Number.parseInt(a,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}var Ji=new WeakMap;function Vo(e){let t=Ji.get(e);if(t&&t.source.length===e.length&&t.source.every((a,r)=>a.value===e[r]?.value&&a.color===e[r]?.color))return t.stops;let n=[],i=[];for(let a of e){let r=a?.value,s=a?.color;n.push({value:r,color:s});let o=U(r),l=Gi(s);o!==null&&l&&i.push({at:o,rgb:l})}return i.sort((a,r)=>a.at-r.at),Ji.set(e,{source:n,stops:i}),i}function Ho(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=Vo(e.values);if(!n.length)return null;let i=U(t);if(i===null)return"var(--secondary-text-color, #888)";let a=s=>`rgb(${s.join(", ")})`,r=n[0];for(let s=1;s<n.length;s++){let o=n[s];if(i<=o.at){if(e.transition==="hard"||i<=r.at)return a(r.rgb);let l=(i-r.at)/(o.at-r.at);return a(r.rgb.map((c,d)=>Math.round(c+l*(o.rgb[d]-c))))}r=o}return a(r.rgb)}function Xi(e,t){let n=t==="compact"||t==="hue"&&e.mode==="animation",i=e.icon_opacity_unavailable,a=i===.4||i==="0.4",r=n&&e.value_style==="button"&&e.value_background===!1,s=n&&e.secondary_swatch_attribute==="color"&&e.secondary_swatch_empty_attribute==="empty";if(!a&&!r&&!s&&!(n&&Object.hasOwn(e,"icon_rgb_outline")))return e;let o={...e};return a&&(o.dim_unavailable_icon??=!0,delete o.icon_opacity_unavailable),r&&(o.value_style="button_flat",delete o.value_background),s&&(o.show_spool_color??=!0,delete o.secondary_swatch_attribute,delete o.secondary_swatch_empty_attribute),n&&delete o.icon_rgb_outline,o}function We(e,t,n,i){let a=n.states?.[i],r=t.color_thresholds,o=n.states?.[r?.entity||i]?.state,l=Ho(r,o),c=ie(t.color),d=l||ie(t.background||t.color);e.style.color=l||ie(t.icon_color,c),e.style.backgroundColor=l&&r.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${d} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let f=!a||["unknown","unavailable"].includes(a.state),g=U(t.icon_opacity);i&&f&&(t.dim_unavailable_icon===!0?g=.4:t.dim_unavailable_icon==null&&(g=U(t.icon_opacity_unavailable)??g)),e.style.opacity=g===null?"":String(Math.max(0,Math.min(1,g)))}function Dt(e){let t=e?.attributes?.supported_color_modes;return Array.isArray(t)&&t.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function dt(e,t=!0){let n=e?.attributes?.rgb_color;return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!t||Dt(e))?n:void 0}function Fn(e,t){let n=r=>r.reduce((s,o,l)=>{let c=o/255,d=c<=.04045?c/12.92:((c+.055)/1.055)**2.4;return s+d*[.2126,.7152,.0722][l]},0),i=n(e);return(t==null?[255,28]:[t?28:255]).some(r=>{let s=n(e.map(o=>o*.16+r*.84));return(Math.max(i,s)+.05)/(Math.min(i,s)+.05)<3.05})}function Bt(e,t,n,i){let a=t&&Gi(e.style.color),r=!!(a&&Fn(a,n)),s=ie(i,r?"var(--secondary-text-color,#5f6368)":"");e.style.stroke=s,e.style.strokeWidth=s?"1.5px":"",e.style.paintOrder=s?"stroke fill":"",e.toggleAttribute("data-low-contrast",r)}var On={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],schedule:["Planning","Schedule","Semaine de chauffage et détail des créneaux par jour.","Weekly heating schedule with daily time slots."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],gauge:["Jauge","Gauge","Mesure en lecture seule sur un cadran gradué.","Read-only measurement on a graduated dial."],details:["Détails","Details","Mesures et états en sections, avec des détails repliables.","Readings and states in sections, with collapsible details."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],printer:["Imprimante 3D","3D Printer","Caméra, progression, températures et filaments AMS.","Camera, progress, temperatures, and AMS filaments."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},qn=e=>"signature-"+e.replaceAll("_","-"),Ko=new Map(Object.keys(On).map(e=>["custom:"+qn(e),e])),Ye=e=>Ko.get(e?.type),In={thermostat:"climate",schedule:"schedule",cover:"cover",humidifier:"humidifier",printer:"sensor"},Ie=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),it={temperature_entity:"room-temperature",humidity_entity:"room-humidity"};function Yi(e,t){if(e=Xi(e,t),t!=="room"||!Object.keys(it).some(i=>Object.hasOwn(e,i)))return e;let n={...e,sub_buttons:[...e.sub_buttons??[]]};for(let[i,a]of Object.entries(it))Ie(e[i])&&!n.sub_buttons.some(r=>String(r?.css_class??"").split(/\s+/).includes(a))&&n.sub_buttons.push({entity:e[i],css_class:a}),delete n[i];return n}function Zi(e,t,n=[],i=[]){let a=t?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(Ie),s=c=>r.find(d=>d.startsWith(c+".")),o=c=>r.find(d=>a[d]?.attributes?.device_class===c),l=c=>c?{entity:c}:{};if(e==="printer")return l(r.find(c=>c.startsWith("sensor.")&&/_print_status$/.test(c)));if(In[e])return l(s(In[e]));switch(e){case"compact":return l(n.find(Ie)??s("sensor")??r[0]);case"gauge":return l(r.find(c=>{let d=a[c]?.state;return typeof d=="string"&&d.trim()&&Number.isFinite(Number(d))})??s("sensor")??r[0]);case"details":{let c=s("sensor")??r[0];return c?{sections:[{items:[{entity:c}]}]}:{}}case"square":case"panel":return l(s("sensor")??r[0]);case"room":{let c=[];for(let d of["temperature","humidity"]){let f=o(d);f&&c.push({entity:f,css_class:it[d+"_entity"]})}return{sub_buttons:c}}case"activities":{let c=s("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(s("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=o("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(s("light"))}}function Uo(e){return e?.entity?Ie(e.entity):!!(e?.name&&e.tap_action)}function Qi(e,t=Ye(e)){let n=Ye(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!Ie(e.entity))throw Error("Signature Cards: invalid entity.");let i=In[n];if(i&&e.entity&&!e.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="humidifier"&&e.light_entity&&(!Ie(e.light_entity)||!e.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(n==="printer"){for(let[a,r]of[["camera_entity",/^(camera|image)\.[a-z0-9_]+$/],["light_entity",/^light\.[a-z0-9_]+$/]])if(e[a]&&!r.test(e[a]))throw Error(`Signature Cards: invalid printer ${a}.`);if(e.ams_tray_entities!=null&&(!Array.isArray(e.ams_tray_entities)||!e.ams_tray_entities.every(Ie)))throw Error("Signature Cards: AMS trays must be a list of entities.")}if(["thermostat","cover"].includes(n)&&e.automation_entity&&!Ie(e.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(["schedule","thermostat"].includes(n)&&e.profiles_entity&&(!Ie(e.profiles_entity)||!e.profiles_entity.startsWith("input_text.")))throw Error("Signature Cards: optional input_text profiles entity expected.");if(n==="schedule"&&e.climate_entity&&(!Ie(e.climate_entity)||!e.climate_entity.startsWith("climate.")))throw Error("Signature Cards: optional climate entity expected.");if(n==="thermostat"){if(e.schedule_entity&&(!Ie(e.schedule_entity)||!e.schedule_entity.startsWith("schedule.")))throw Error("Signature Cards: optional schedule entity expected.");if(e.mode_entity&&!Ie(e.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(e.climate_controls!=null&&typeof e.climate_controls!="boolean")throw Error("Signature Cards: climate controls must be a boolean.");if(e.mode_buttons_position!=null&&!["footer","header"].includes(e.mode_buttons_position))throw Error("Signature Cards: mode buttons position must be header or footer.");if(e.mode_buttons!=null&&(!Array.isArray(e.mode_buttons)||e.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(n==="gauge"){let{min:a=0,max:r=100,information:s,badge:o}=e;if(!Number.isFinite(a)||!Number.isFinite(r)||r<=a||!Number.isFinite(r-a))throw Error("Signature Cards: gauge bounds must be finite numbers, with the maximum greater than the minimum.");if(s!=null&&(!Array.isArray(s)||s.length>3||s.some(l=>!Ie(l?.entity))))throw Error("Signature Cards: a gauge accepts up to three secondary readings with an entity.");if(o?.entity&&!Ie(o.entity))throw Error("Signature Cards: invalid gauge badge entity.")}if(["gauge","details","printer"].includes(n)&&e.sections!=null&&(!Array.isArray(e.sections)||e.sections.some(a=>!Array.isArray(a?.items)||a.collapsible&&!a.name||a.items.some(r=>!Uo(r)))))throw Error("Signature Cards: sections require reading entities or named actions.");if(e.range){let{entity:a,min:r,max:s,step:o=1,end_value:l}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,s,o].every(Number.isFinite)||o<=0||r>=s||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((s-r)/o)))throw Error("Signature Cards: invalid range control.")}if(n==="hue"&&e.mode==="scene_grid"&&e.items!=null&&(!Array.isArray(e.items)||e.items.some(a=>!/^scene\.[a-z0-9_]+$/.test(a?.entity))))throw Error("Signature Cards: each Hue grid item needs a scene entity.");if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(a=>!Ie(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function ea(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(e)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:["gauge","details","printer"].includes(e)?{columns:12,rows:"auto",min_columns:4,min_rows:1}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:e==="panel"&&t.variant==="room_header"&&!t.entity?.startsWith("media_player.")?{columns:"full",rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.compact_mode==="metrics"||t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||e==="activities"||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var Jo=/^[a-z0-9_]+\.[a-z0-9_]+$/,Go=/^(entity|entity_id|entities|entity_ids|primary|secondary|value_secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,Xo={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},Yo={active:"mdi:exclamation",pending:"mdi:clock-outline"},Zo={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},Dn="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",Bn=new WeakMap,ta=new WeakMap,$n=new WeakMap;function Vn(e){return typeof e=="string"&&Jo.test(e)}function ve(e){if(!e||typeof e!="object")return[];let t=Bn.get(e);if(t)return t;let n=new Set;function i(r){Vn(r)&&n.add(r)}function a(r,s){if(typeof r=="string"){if(Go.test(s)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let o of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(o[1]);for(let o of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(o[1])}}else if(Array.isArray(r))for(let o of r)a(o,s);else if(r&&typeof r=="object")for(let[o,l]of Object.entries(r))if(o==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(o)||a(l,o)}return i(e.entity),a(e,""),t=Object.freeze([...n]),Bn.set(e,t),t}function Rn(e,t){let n=e?.sensors?.[t];return Vn(n)?n:Xo[t]}function Et(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function Rt(e,t){let n=e?.alert_manager,i=Ye(e),a=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),r=a?a.map(o=>Et(n,o?.alert_manager)):[];(!a||i==="header")&&r.push(n);let s=new Set;for(let o of r)o!==!1&&(s.add(Rn(o,"active")),s.add(Rn(o,"pending")));return[...s]}var na={records:new Map,truncated:!1};function Qo(e,t,n){let i=t.states?.[n],a=e.get(n);if(!i)return e.delete(n),na;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return e.delete(n),na;let s=i.attributes?.alerts_revision;if(s!=null&&a?.revision===s&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let o=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let f of l){if(typeof f?.id!="string"||!Vn(f.entity_id))continue;let[g,p]=f.id.split(":");if(!g||!p)continue;let x=g==="rule"?null:g,b={id:f.id,pack:x,rule:x?null:p},h=o.get(f.entity_id);h?h.push(b):o.set(f.entity_id,[b])}let c=Number(i.attributes?.alerts_omitted)>0,d={records:o,truncated:c};return e.set(n,{source:i,revision:s,count:r,index:d}),d}function Wn(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function es(e,t,n,i){let a=Wn(n?.entities,t);if(a?.exclude===!0)return null;let r=null;for(let l of e){if(Array.isArray(a?.exclude)&&a.exclude.includes(l.pack??l.rule))continue;let c,d;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(a?.packs||{},l.pack))continue;c=Wn(n?.packs,l.pack),d=Wn(a?.packs,l.pack)}let f=[d,a,c,n];i==="pending"&&f.find(g=>g?.ignore_pending!=null)?.ignore_pending===!0||(!r||l.id<r.record.id)&&(r={record:l,policies:f})}if(!r)return null;let s=Zo[i],o=Yo[i];for(let l of r.policies.reverse()){s=ie(l?.colors?.[i],s);let c=l?.icons?.[i];typeof c=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(c)&&(o=c)}return{id:r.record.id,entity:t,state:i,icon:o,color:s}}function Vt(e,t,n=ve(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let a=e.connection||e,r=ta.get(a);r||ta.set(a,r=new Map);let s=!1;for(let o of["active","pending"]){let l=Qo(r,e,Rn(i,o));s||=l.truncated;for(let c of n){let d=l.records.get(c);if(!d)continue;let f=es(d,c,i,o);if(f)return{...f,truncated:s}}}return null}function we(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=Vt(e,t,n);if(!i)return null;let a=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",s=document.createElement("span");s.className="signature-alert-badge",s.setAttribute("data-am-state",i.state),s.setAttribute("role","img"),s.setAttribute("aria-label",r),s.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,s.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",s.style.background=`var(--signature-alert-badge-background, ${Dn})`,s.style.boxShadow=`0 0 0 2px ${Dn}`,s.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let o=document.createElement("ha-icon");return o.setAttribute("icon",i.icon),o.setAttribute("aria-hidden","true"),o.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",s.append(o),s}function Ee(e,t,n,i){let a=n?.alert_manager?.color_card===!0?Vt(t,n,i):null,r=$n.get(e);if(!a){r&&e.style.backgroundColor===r.applied&&(e.style.backgroundColor=r.original),$n.delete(e);return}let s=r&&e.style.backgroundColor===r.applied?r.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${Dn})`,$n.set(e,{original:s,applied:e.style.backgroundColor})}function Hn(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(Bn.set(t,Object.freeze([...new Set([...ve(e),...ve(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>Hn(n,t.items?.[i])))}function Pe(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":e.formatEntityAttributeValue?.(i,n)??String(a)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function J(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function at(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function ia(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return J(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=e,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}var aa=new WeakMap;function Oe(e,t,n,i){let a=t.states?.[n],r=i.illustration||i.image,s=aa.get(e),o=[n,i.icon,!!a,a?.attributes?.icon,a?.attributes?.entity_picture,t.themes?.darkMode,typeof r=="object"?JSON.stringify(r):r];if(!s||o.some((c,d)=>c!==s.key[d])){let c=ts(t,n,i);return s?s.element.replaceWith(c):e.append(c),aa.set(e,{key:o,element:c}),c}let{element:l}=s;return l.localName==="ha-state-icon"&&(l.hass=t,l.stateObj=a),l}function ts(e,t,n){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=e?.themes?.darkMode,s=r==null?null:r?a.image_dark:a.image_light,o=e?.states?.[t]?.attributes.entity_picture,l=a.media_artwork===!0&&at(o),c=l||at(s)||at(a.image)||!i&&!n.icon&&at(o);if(!c)return ia(e,t,n);let d=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),f=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),g=r?a.index_dark??a.index:a.index,p=Number(g??0),x=!l&&(d>1||f>1);if(x&&(!Number.isInteger(p)||p<0||p>=f*d||g==="")){let y=document.createElement("span");return y.dataset.artwork="empty",y.setAttribute("aria-hidden","true"),y}let b=document.createElement("img");b.alt="",b.draggable=!1,b.decoding="async";let h=document.createElement("span");if(h.dataset.artwork=x?"atlas":"image",h.setAttribute("aria-hidden","true"),h.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",b.addEventListener("error",()=>h.replaceChildren(ia(e,t,n)),{once:!0}),x){let y=(w,S)=>S===1?0:Math.max(-50,Math.min(50,Number(w)||0));b.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(b.style,{width:d*100+"%",height:f*100+"%",left:-(p%d*100+y(a.offset_x,d))+"%",top:-(Math.floor(p/d)*100+y(r?a.offset_y_dark??a.offset_y:a.offset_y,f))+"%"})}else b.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return b.src=c,h.append(b),h}function _e(e,t,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===t?a:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var Kn=new WeakMap;function se(e,t,n,i,a={}){let r=Kn.get(e);if(r){Object.assign(r,{hass:t,host:n,entityId:i,config:a});return}let s={hass:t,host:n,entityId:i,config:a};Kn.set(e,s);let o,l,c,d=!1,f=!1,g=h=>{let y=s.config[h+"_action"];return y&&y!=="none"&&y.action!=="none"},p=h=>{e.isConnected&&!e.disabled&&_e(s.hass,s.host,s.entityId,s.config[h+"_action"],e)},x=h=>{for(let y of h.composedPath()){if(y===e)break;if(y?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||Kn.has(y))return!0}return!1},b=()=>{clearTimeout(o),c=null};e.addEventListener("pointerdown",h=>{x(h)||h.button!==0||h.isPrimary===!1||(b(),f=d=!1,c=[h.clientX,h.clientY],g("hold")&&(o=setTimeout(()=>{clearTimeout(l),l=null,d=!0,p("hold")},500)))}),e.addEventListener("pointermove",h=>{c&&Math.hypot(h.clientX-c[0],h.clientY-c[1])>8&&(f=!0,b())});for(let h of["pointercancel","pointerleave"])e.addEventListener(h,()=>{c&&(f=!0),b()});e.addEventListener("pointerup",b),e.addEventListener("contextmenu",h=>{!x(h)&&g("hold")&&h.preventDefault()}),e.addEventListener("click",h=>{if(!x(h)){if(h.stopPropagation(),d||f){d=f=!1;return}if(!g("double_tap")||h.detail===0){p("tap");return}l!=null?(clearTimeout(l),l=null,p("double_tap")):l=setTimeout(()=>{l=null,p("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",h=>{!x(h)&&!h.repeat&&(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),h.stopPropagation(),p("tap"))}))}var ns=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function ut(e,t){return e.formatEntityStateToParts===t.formatEntityStateToParts&&e.formatEntityState===t.formatEntityState&&e.formatEntityAttributeValueToParts===t.formatEntityAttributeValueToParts&&e.formatEntityAttributeValue===t.formatEntityAttributeValue}function Ae(e,t,n){let i=e.states?.[t],a=n?i?.attributes?.[n]:i?.state,s=U(a)!==null;if(s){let f=n?e.formatEntityAttributeValueToParts?.(i,n):e.formatEntityStateToParts?.(i);if(f){let g=f.map(b=>b.value).join(""),p=f.find(b=>b.type==="unit")?.value??"",x=p?f.filter(b=>b.type!=="unit").map(b=>b.value).join("").trim():g;return{text:g,value:x,unit:p,numeric:s}}}let o=s&&!n?String(i?.attributes?.unit_of_measurement??""):"";if(s&&!(n?e.formatEntityAttributeValue:e.formatEntityState)){let f=Te(e,a,n?void 0:t);return{value:f,unit:o,text:o?`${f} ${o}`:f,numeric:s}}let l=String(Pe(e,t,n)??"—"),c=o&&l.endsWith(o)?l.slice(0,-o.length).trimEnd():l,d=o&&!l.endsWith(o)?`${l} ${o}`:l;return{value:c,unit:o,text:d,numeric:s}}function Ze(e,t,n){let i=Ae(e,t,n.attribute);return n.numeric_only&&!i.numeric?"—":i.text}function Re(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let r=String(t);return ns.test(r)?{text:Ae(e,r).text,entity:r}:{text:r}}let i=t.entity||n;return{text:t.text==null?Ae(e,i).text:String(t.text),entity:i}}function is(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let a=typeof i=="string"&&e.states?.[i];return a?[i,a.state]:[i]})}function Un(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var as=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function ra(e){return typeof e?.condition=="string"&&(!as.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function oa(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:d,...f}=e;return d.length&&(f.weekday=d),f}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:a,...r}=e,s=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=d=>({...r,entity_id:d,value_template:l});return Array.isArray(s)?{condition:"or",conditions:s.map(c)}:c(s)}function rs(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function os(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function Jn(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let a=t.condition??"state";if(ra(t))return i?i(t):ss(e.connection,t,n);if(["and","or","not"].includes(a)){if(!Array.isArray(t.conditions))return;let s=t.conditions.filter(l=>l?.enabled!==!1).map(l=>Jn(e,l,n,i));if(a==="and")return rs(s);let o=os(s);return a==="not"&&o!==void 0?!o:o}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(a==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(a==="location"){let s=e.user?.id,o=s&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===s);return!!o&&Array.isArray(t.locations)&&t.locations.includes(o.state)}let r=t.entity??t.entity_id??n;if(a==="state"){if(typeof r!="string")return;let s=e.states?.[r],o=s&&t.attribute?s.attributes?.[t.attribute]:s?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=is(e,t.state??t.state_not).some(c=>o!=null&&c!=null&&String(o)===String(c));return t.state!=null?l:!l}if(a==="numeric_state"){if(t.above==null&&t.below==null)return;let s=t.below==null?1/0:Un(e,t.below),o=t.above==null?-1/0:Un(e,t.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=e.states?.[l],d=Un(e,t.attribute?c?.attributes?.[t.attribute]:c?.state);return Number.isFinite(d)&&d>o&&d<s})}}function De(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(a=>Jn(e,a,n,i)===!0):typeof t=="object"&&Jn(e,t,n,i)===!0}var Gn=new WeakMap;function ss(e,t,n){return Gn.get(e)?.get(JSON.stringify(oa(t,n)))?.result}function sa(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=Gn.get(t);i||Gn.set(t,i=new Map);let a=new Set;function r(o,l){if(!o||typeof o!="object"||o.enabled===!1)return;if(Array.isArray(o)){o.forEach(g=>r(g,l));return}if(!ra(o)){r(o.conditions,l);return}let c=oa(o,l),d=JSON.stringify(c);if(a.has(d))return;a.add(d);let f=i.get(d);f||(f={listeners:new Set},i.set(d,f),f.subscription=Promise.resolve().then(()=>t.subscribeMessage(g=>{let p=typeof g.result=="boolean"?g.result:void 0;if(f.result!==p){f.result=p;for(let x of f.listeners)x()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),f.listeners.add(n)}function s(o,l){if(!o||typeof o!="object")return;if(Array.isArray(o)){o.forEach(d=>s(d,l));return}let c=o.entity||l;r(o.visibility,c)}for(let o of["sub_buttons","information","items"])s(e[o],e.entity);return()=>{for(let o of a){let l=i.get(o);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(o),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function m(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function L(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function rt(e,t,n,i=/\*\*([^*\n]+)\*\*/g){let a=String(t??"");if(!(e._secondaryText===a&&e._secondaryBold===n)){if(e._secondaryText=a,e._secondaryBold=n,!n||!a.includes("**")){e.textContent=a;return}e.replaceChildren(...a.split(i).map((r,s)=>{if(s%2===0)return document.createTextNode(r);let o=m("strong");return o.textContent=r,o}))}}function ot(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var pt=`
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
`,ls=e=>e;function cs(e,t=m("button","select-face")){let n=!t.firstChild,i=n?m("span","selector-icon",t):null,a=n?m("span","caption",t):null,r=J("mdi:chevron-down");r.className="chevron",t.append(r),t.slot="trigger";let s=m("div","sub selector"),o=m("ha-dropdown","selector-dropdown",s);o.setAttribute("placement","bottom-end"),o.append(t);let l=m("select","selector-fallback",s),c=[],d,f,g,p=[],x;function b(y,w){l.disabled||y===g||!c.includes(y)||e(y,w)}o.addEventListener("wa-select",y=>b(y.detail?.item?.value,t)),l.addEventListener("change",()=>{let y=l.value;l.value=g,b(y,l)});function h({values:y,value:w,label:S,caption:A,glyph:k,disabled:_=!1,optionLabel:E=ls}){c=y;let u=JSON.stringify(c);if(u!==d||E!==f){for(let P of p)P.remove();p=c.map(P=>{let v=m("ha-dropdown-item");return v.setAttribute("value",P),L(v,E(P)),v}),o.append(...p),l.replaceChildren(...c.map(P=>new Option(E(P),P))),d=u,f=E}g=w,l.value=g;for(let P of p)P.toggleAttribute("selected",P.getAttribute("value")===g);l.disabled=t.disabled=_||!c.length,l.disabled&&o.open&&(o.open=!1),l.setAttribute("aria-label",S),t.setAttribute("aria-label",S),t.title=S,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(L(a,A),k!==x&&(i.replaceChildren(...k?[J(k)]:[]),x=k),i.hidden=!k)}return{el:s,face:t,chevron:r,select:l,update:h}}function Qe(e,t,n){let i,a=cs((r,s)=>{let{hass:o,id:l,domain:c,media:d}=i;_e(o,e,l,{action:"perform-action",perform_action:c+(d?".select_source":".select_option"),target:{entity_id:l},data:d?{source:r}:{option:r}},s)},t);return{...a,update(r,s,o,l=!1,c={}){let d=s?.split(".")[0],f=d==="media_player",g=r.states?.[s],p=g?.attributes?.[f?"source_list":"options"],x=Array.isArray(p)?p:[],b=(f?g?.attributes?.source:g?.state)??"",h=o||g?.attributes?.friendly_name||s||"—",y=n?x.includes(b)?n(b):"—":f?b:g&&Pe(r,s);i={hass:r,id:s,domain:d,media:f},a.update({values:x,value:b,label:h,optionLabel:n,caption:c.show_state===!1?c.name:y||c.name||h,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(d)||["unknown","unavailable"].includes(g?.state)})}}}function Nt(e){return e==="playing"||e==="buffering"}function Ht(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(a),s=Math.min(i??1/0,n.media_position+(r?Math.max(0,t-a)/1e3:0));return{position:Math.floor(s),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||s<i)}}function Ue(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var Mt=new Map,Lt=new Set,st,Xn;function Yn(){Lt.size&&!document.hidden?Xn??=setInterval(ca,1e3):(clearInterval(Xn),Xn=void 0)}function ca(){if(!document.hidden)for(let e of Lt)Mt.get(e)?.()}function la(){ca(),Yn()}function Kt(e,t){return st||(st=new IntersectionObserver((n,i)=>{if(i===st){for(let{target:a,isIntersecting:r,intersectionRect:s}of n){let o=Mt.get(a);o&&(r&&s.width>0&&s.height>0?(Lt.add(a),document.hidden||o()):Lt.delete(a))}Yn()}},{threshold:Number.EPSILON}),document.addEventListener("visibilitychange",la)),Mt.set(e,t),st.observe(e),()=>{Mt.delete(e),Lt.delete(e),st.unobserve(e),Mt.size||(st.disconnect(),st=void 0,document.removeEventListener("visibilitychange",la)),Yn()}}var ds=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),us={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Ut(e){let t=e.entity?.split(".")[0],n=us[t]||(ds.has(t)?"toggle":"none");return e.controls===!1?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":e.controls?e.controls===n?n:"none":n}function Qn(e,t="°C"){if(!Jt(e))return null;let n=e.attributes;return ti(e,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(t==="°F"?1:.5))}function ps(e,t=!1,n="°C"){let i=e?.attributes||{},a=t?Qn(e,n):ti(e,e?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function ei(e){let t=e?.attributes||{};return ti(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function ti(e,t,n,i,a){let[r,s,o,l]=[t,n,i,a].map(U);if([r,s,o,l].includes(null)||l<=0||s>o||["unavailable","unknown"].includes(e?.state))return null;let c=d=>Math.min(o,Math.max(s,Number((r+d*l).toFixed(10))));return{value:r,min:s,max:o,step:l,down:c(-1),up:c(1)}}function Jt(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function Pt(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function mt(e,t){e.setAttribute("aria-label",t),e.title=t}function Zn(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function He(e,t){return!!((e?.attributes?.supported_features||0)&t)}function Gt(e,t,n){let i=t.entity,a=i?.split(".")[0],r=Ut(t),s=[],o,l,c,d,f,g=()=>_e(o,n,i,{action:"more-info"}),p=(h,y={})=>_e(o,n,i,{action:"perform-action",perform_action:`${a}.${h}`,target:{entity_id:i},data:y}),x=(h,y=t)=>{t=y,o=h,l=o.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let w of s)w();e.hidden=![...e.children].some(w=>!w.hidden)};function b(h,y,w,S,A,k){let _=Zn(e);return _.append(J(h)),_.addEventListener("click",S),s.push(()=>{mt(_,Pt(o,y,w)),_.hidden=k?!k():!1,_.disabled=c||(A?!A():!1)}),_}if(r==="toggle"){let h=Zn(e,"switch");h.setAttribute("role","switch"),h.addEventListener("click",()=>_e(o,n,i,{action:"toggle"})),s.push(()=>{mt(h,l?.attributes?.friendly_name||t.name||i),h.setAttribute("aria-checked",String(l?.state==="on")),h.disabled=c})}else if(["number","climate","humidity"].includes(r)){let A=function(E){if(d||!f||f[E]===f.value)return;d={before:f.value,timer:setTimeout(()=>{d=void 0,x(o)},5e3)};let u=f[E];x(o),p(`set_${w}`,{[w]:u})},h=r==="climate",y=r==="humidity",w=h?"temperature":y?"humidity":"value",S=()=>y?"%":h?o.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;s.push(()=>{f=y?ei(l):ps(l,h,S()),d&&d.before!==f?.value&&(clearTimeout(d.timer),d=void 0)});let k=()=>y?l?.attributes?.humidity!=null:!h||Jt(l);b("mdi:minus","Diminuer","Decrease",()=>A("down"),()=>f&&f.down!==f.value&&!d,k);let _=Zn(e);_.addEventListener("click",g),s.push(()=>{_.hidden=!k();let E=f?.value;_.textContent=E==null?"—":!h&&!y?Te(o,l.state,i)+(S()?" "+S():""):`${Ne(o,10).format(E)}${S()?` ${S()}`:""}`,mt(_,`${Pt(o,"Détails","Details")} · ${_.textContent}`)}),b("mdi:plus","Augmenter","Increase",()=>A("up"),()=>f&&f.up!==f.value&&!d,k)}else if(r==="cover"){let y=function(w){if(l?.attributes?.assumed_state)return!0;let S=U(l?.attributes?.current_position);return w?l?.state!=="opening"&&(S===null?l?.state!=="open":S<100):l?.state!=="closing"&&(S===null?l?.state!=="closed":S>0)},h=w=>He(l,w);b("mdi:chevron-up","Ouvrir","Open",()=>p("open_cover"),()=>y(!0),()=>h(1)),b("mdi:stop","Arrêter","Stop",()=>p("stop_cover"),null,()=>h(8)),b("mdi:chevron-down","Fermer","Close",()=>p("close_cover"),()=>y(!1),()=>h(2))}else if(r==="media"){let h=()=>Nt(l?.state),y=()=>["off","standby"].includes(l?.state),w=()=>y()?"turn_on":"turn_off";b("mdi:power","Marche / arrêt","Power",()=>p(w()),null,()=>!t.hide?.power_button&&He(l,y()?128:256)),b("mdi:skip-previous","Précédent","Previous",()=>p("media_previous_track"),()=>!y(),()=>!t.hide?.previous_button&&He(l,16)),b("mdi:skip-next","Suivant","Next",()=>p("media_next_track"),()=>!y(),()=>!t.hide?.next_button&&He(l,32));let S=()=>h()?He(l,1)?"media_pause":"media_stop":"media_play",A=b("mdi:play","Lecture","Play",()=>p(S()),()=>!y(),()=>!t.hide?.play_pause_button&&He(l,h()?4097:16384));s.push(()=>{let u=S(),P={media_pause:"pause",media_stop:"stop",media_play:"play"}[u];A.firstChild.icon=`mdi:${P}`;let v=u==="media_stop"?Pt(o,"Arrêter","Stop"):h()?"Pause":Pt(o,"Lecture","Play");mt(A,v)});let k=b("mdi:volume-high","Couper le son","Mute",()=>p("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!y(),()=>!t.hide?.volume_button&&He(l,8));s.push(()=>{let u=l?.attributes?.is_volume_muted===!0;k.firstChild.icon=u?"mdi:volume-off":"mdi:volume-high",k.setAttribute("aria-pressed",String(u)),u&&mt(k,Pt(o,"Rétablir le son","Unmute"))});let _=()=>!t.hide?.volume_button&&He(l,1024)&&!He(l,4);b("mdi:volume-minus","Baisser le volume","Volume down",()=>p("volume_down"),()=>!y(),_),b("mdi:volume-plus","Monter le volume","Volume up",()=>p("volume_up"),()=>!y(),_);let E=document.createElement("input");E.type="range",E.min="0",E.max="100",E.step="1",e.append(E),E.addEventListener("change",()=>{p("volume_set",{volume_level:Number(E.value)/100})===!1&&(E.value=String(Math.round((U(l?.attributes.volume_level)??0)*100)))}),s.push(()=>{let u=U(l?.attributes?.volume_level);E.hidden=t.hide?.volume_button===!0||!He(l,4),E.disabled=c||y()||u===null,E.matches(":active")||(E.value=String(Math.round((u??0)*100))),mt(E,"Volume"),E.setAttribute("aria-valuetext",`${E.value} %`)})}else if(r==="select"){let h=Qe(n);e.append(h.el),s.push(()=>h.update(o,i,t.name,c,{...t,show_state:!0}))}return{update:x,dispose(){clearTimeout(d?.timer)}}}function da(e,t,n){let{entity:i,min:a,max:r,step:s=1,end_value:o,unit:l=""}=t,c=m("div","range",e),d=m("output","range-value",c),f=m("input","range-input",c),g=m("span","range-error",c);g.hidden=!0,g.setAttribute("role","alert"),f.type="range",f.min=a,f.max=o==null?r:r+s,f.step=s;let p,x,b=!1,h;function y(_){let E=_==null?"—":_===o?o:[_,l].filter(u=>u!=="").join(" ");c.style.setProperty("--range-fill",(Number(f.value)-a)/(Number(f.max)-a)*100+"%"),L(d,E),f.setAttribute("aria-valuetext",E)}let w=i.split(".")[0],S=(_,E)=>w==="input_text"?_===E:Number(_)===U(E),A=()=>o!=null&&Number(f.value)>r?o:f.value;function k(_,E=t){t=E,c.style.setProperty("--range-accent",ie(t.color,"")),p=_;let u=p.states?.[i],P=u?.state;if(x!==void 0&&S(x,P)&&(clearTimeout(h),x=void 0),f.disabled=!u||["unknown","unavailable"].includes(P)||x!==void 0,f.setAttribute("aria-label",t.label||u?.attributes?.friendly_name||i),x!==void 0||b)return;let v=P!=null&&P!==""&&Number.isFinite(Number(P));f.value=o!=null&&P===o?f.max:v?Math.min(Number(P),r):a,y(o!=null&&P===o||v?P:null)}f.addEventListener("input",()=>{b=!0,g.hidden=!0,y(A())});for(let _ of["blur","pointercancel"])f.addEventListener(_,()=>{b=!1,k(p)});return f.addEventListener("change",()=>{b=!1;let _=A();if(S(_,p.states[i]?.state)){k(p);return}if(_e(p,n,i,{action:"perform-action",perform_action:w+".set_value",target:{entity_id:i},data:{value:w==="input_text"?_:Number(_)}},f)===!1){k(p);return}x=_,f.disabled=!0,h=setTimeout(()=>{x=void 0,L(g,(p.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),g.hidden=!1,k(p)},8e3)}),{update:k,dispose(){clearTimeout(h)}}}var $={fontFamily:'var(--signature-font-family, var(--ha-font-family-body, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif))',background:"var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",radius:"var(--signature-card-border-radius, 22px)",border:"1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color, #202124) 5%, transparent))",shadow:"var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / 3.5%)))",hoverOpacity:"var(--signature-card-hover-opacity, .03)"};var Xt=`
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
${pt}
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
`;var Yt=new WeakMap,Zt={action:"more-info"},pa={action:"none"},ms=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function fs(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:r||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&ms.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function gs(e){let t=Math.round(e);return(t-e===.5&&t%2===1?t-1:t)+" %"}function hs(e,t,n=Ut(t)){let{fill:i,entity:a}=t;if(!i||i.enabled===!1||n!=="none"&&n!=="toggle")return null;let r=e.states?.[a],s=U(r?.state),o=i.reference_entity&&e.states?.[i.reference_entity],l=U(i.reference_entity?o?.state:i.max),d=(!i.reference_entity||(r?.attributes?.unit_of_measurement??"")===(o?.attributes?.unit_of_measurement??""))&&s!==null&&l>0?100*s/l:null,f=Number.isFinite(d),g=f?Math.min(100,Math.max(0,d)):null,p=s===null||s<=0?i.empty_color:void 0,x;if(i.show_percentage===!0&&t.secondary==null){let b=Math.max(0,U(i.min_percentage)??0);x=f&&d>=b?gs(d):""}return{width:g,text:x,emptyColor:p}}function bs(e,t){if(t.state==null)return Ae(e,t.entity,t.attribute);let n=String(t.state),i=n.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);return{text:n,value:i?i[1].trim():n,unit:i?.[2]||"",numeric:U(n)!==null||!!i}}function ua(e,t,n,i,a=!1){e.hidden=!i.text,e.classList.toggle("action",!!i.entity),e.tabIndex=i.entity?0:-1,i.entity&&se(e,t,n,i.entity,{tap_action:Zt}),rt(e,i.text,a,/\*\*([^*]+)\*\*/g)}function xs(e,t,n,i,a,r){let s=n.entity||a.entity;if(n.type==="select"){let y=Qe(i);e.append(y.el),y.el.dataset.pinIndex=String(r+1);let w=m("span","sub-detail",y.face);return(S,A)=>{y.el.dataset.classes=A.css_class||"",y.el.style.maxWidth=Number.isFinite(A.width)?A.width+"px":"",y.el.classList.toggle("flat",A.show_background===!1),y.face.classList.toggle("inline-subtitle",!!A.subtitle&&A.subtitle_position==="inline"),w.hidden=!A.subtitle,L(w,A.subtitle),y.el.hidden=!De(S,A.visibility,s),y.update(S,s,A.name,!1,A)}}let o=n.type==="mode_badge"&&a.show_icon!==!1,l=n.type==="switch",c=a.compact_mode==="metrics"&&!o&&!l&&!!n.entity&&n.show_state!==!1,d=m("button",o?"mode-badge":l?"switch":"sub",o?t:e);d.dataset.pinIndex=String(r+1);let f=!l&&!o&&n.show_icon!==!1?m("span","sub-icon",d):null,g=l?null:m("span",c?"measurement-label":"caption",d),p=c?m("span","measurement-reading",d):null,x=p&&m("span",null,p),b=p&&m("span","measurement-unit",p);d.classList.toggle("measurement",c);let h=!l&&!o&&n.subtitle!=null?m("span","sub-detail",d):null;return l&&d.setAttribute("role","switch"),(y,w)=>{if(d.hidden=!De(y,w.visibility,s),d.hidden)return;let S=y.states?.[s];d.dataset.classes=w.css_class||"",d.style.width=Number.isFinite(w.width)?w.width+"px":"",d.classList.toggle("flat",w.show_background===!1||w.color_thresholds?.background===!1),h&&(h.hidden=!w.subtitle,L(h,w.subtitle));let A=f&&w.show_icon!==!1&&!!(w.icon||w.image||w.illustration||w.show_icon===!0||!w.show_state&&!w.name);f&&(f.hidden=!A);let k=w.name??(w.show_name||o||c?S?.attributes?.friendly_name:"");o&&!w.name&&(k=S?.state==="on"?"Auto":S?.state==="off"?(y.language||"").startsWith("fr")?"Manuel":"Manual":"—");let _=w.show_state??(!A&&!k&&!l),E=w.show_name===!1?"":k,u;if(c){let M=Ae(y,s,w.attribute),N=w.numeric_only&&!M.numeric;u=N?"—":M.text,L(g,E),g.hidden=!E,L(x,N?"—":M.value),L(b,M.unit),b.hidden=!M.unit||N}else u=_?Ze(y,s,w):"";let P=[E,u].filter(Boolean).join(" "),v=String(P||k||S?.attributes?.friendly_name||s||"—"),j=U(w.opacity);if(d.style.opacity=j===null?"":String(Math.max(0,Math.min(1,j))),l?d.style.setProperty("--switch-accent",ie(w.color,"")):d.style.color=ie(w.color,""),d.style.backgroundColor=!l&&(o||w.show_background!==!1)?ie(w.background,""):"",d.style.setProperty("--sub-border",ie(w.border_color,"transparent")),d.setAttribute("aria-label",[v,w.subtitle].filter(Boolean).join(" · ")),d.title=v,g&&!c&&L(g,o?v.charAt(0):P),l&&(d.disabled=!S||["unknown","unavailable"].includes(S.state),d.setAttribute("aria-checked",String(S?.state==="on"||S?.state==="locked")),d.disabled)){let M=(y.language||"").startsWith("fr")?"Indisponible":"Unavailable";d.title=v+" · "+M,d.setAttribute("aria-label",d.title)}A&&(Oe(f,y,s,w),w.color||w.icon_color||w.color_thresholds?(We(f,{...w,show_background:!1},y,s),w.color_thresholds&&w.color_thresholds.background!==!1&&w.show_background!==!1&&(d.style.backgroundColor=`color-mix(in srgb, ${f.style.color} 16%, var(--surface))`)):f.hasAttribute("style")&&f.removeAttribute("style"));let z=l||o?{action:"toggle"}:s?Zt:pa;se(d,y,i,s,{...w,tap_action:w.tap_action??z})}}function ys(e,t){return["compact_mode","controls","control_layout","sub_button_layout","sub_buttons_position","sub_button_columns","text_value_size","show_icon","commands_only","presence_indicators","value_style","value_background"].some(n=>e[n]!==t[n])?!0:(e.sub_buttons??[]).some((n,i)=>{let a=t.sub_buttons[i];return n?.type!==a?.type||n?.group_name!==a?.group_name||n?.show_state!==a?.show_state||n?.show_icon!==a?.show_icon})}function vs(e,t,n){let i=m("style");i.textContent=Xt;let a=m("ha-card"),r=t.compact_mode==="metrics";a.classList.toggle("compact-metrics",r),a.classList.toggle("commands-only",t.commands_only===!0),a.classList.toggle("presence-indicators",t.presence_indicators===!0),a.classList.toggle("controls-stacked",t.control_layout==="stacked"),a.classList.toggle("subs-below",t.sub_button_layout==="below"),a.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(a.classList.add("subs-columns"),a.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&a.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(i,a);let s=m("div","gauge",a),o=m("button","main",a),l=m("div","identity",a),c=m("span","icon-box",l),d=m(t.icon_actions?"button":"span","icon",c),f=m("span","words",l),g=m("span","name",f),p=m("button","secondary",f),x=t.tap_action?.action??t.tap_action??(t.entity?"more-info":"none");if(r&&["navigate","more-info"].includes(x)){let T=J("mdi:chevron-right");T.className="compact-chevron",l.append(T)}let b=t.value_style==="button_flat",h=(t.value_style==="button"||b)&&!!t.entity,y=t.value_secondary!=null?m("div","value-stack",a):null,w=m(t.entity?"button":"span","value",y??a),S=m("span","reading",w),A=m("span","unit",w),k=y&&m("button","value-detail",y),_=m("div","subs",a),E=m("div","controls",a);t.sub_buttons_position==="end"&&a.append(_);let u=t.range&&da(a,t.range,e.host);a.classList.toggle("has-range",!!u);let P=Gt(E,t,e.host),v=new Map;function j(T){if(!T)return _;if(!v.has(T)){let I=m("div","lane",_);I.dataset.group=T,v.set(T,I)}return v.get(T)}let z=(t.sub_buttons??[]).map((T,I)=>T&&xs(j(T.group_name),c,T,e.host,t,I)),M,N={root:e,config:t,rawConfig:n,card:a,update:F,dispose(){P.dispose(),u?.dispose()}};function F(T,I){N.config=I;let V=ve(I),W=I.entity,D=T.states?.[W],H=Ut(I),oe=I.compact_mode==="value",Z=I.name??D?.attributes?.friendly_name??W??"—",de=!!W||[I.tap_action,I.hold_action,I.double_tap_action].some(Boolean),le=I.tap_action??(W?Zt:pa);o.hidden=!de||I.presence_indicators===!0,o.setAttribute("aria-label",String(Z)),se(o,T,e.host,W,{...I,tap_action:le});let G=hs(T,I,H);a.style.setProperty("--accent",ie(G?.emptyColor||I.color)),a.dataset.controlKind=H,a.classList.toggle("no-hover",I.hover===!1),a.classList.toggle("tinted",String(I.color_background).toLowerCase()==="true"),a.style.borderColor=ie(I.border_color,"");let O=U(I.flat_button_padding);if(O!==null&&a.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,O))}px`),s.hidden=G?.width==null,s.hidden||a.style.setProperty("--fill",`${G.width}%`),g.hidden=I.show_name===!1,g.classList.toggle("two-lines",I.name_lines===2||!oe),L(g,String(Z)),w.hidden=!oe||I.show_state===!1||["number","climate","humidity"].includes(H)||!W&&I.state==null,y&&(y.hidden=w.hidden),!w.hidden){let X=bs(T,I);w.classList.toggle("button",h),w.classList.toggle("flat",b||I.value_background===!1),w.classList.toggle("textual",!X.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(X.value)),W&&(se(w,T,e.host,W,{tap_action:Zt}),w.setAttribute("aria-label",`${Z} · ${X.text}`)),L(S,X.value),L(A,X.unit),A.hidden=!X.unit,y&&ua(k,T,e.host,Re(T,I.value_secondary,W))}let K=Re(T,I.secondary,W);G?.text!=null?K.text=G.text:I.secondary==null&&!oe&&I.show_state!==!1&&(W||I.state!=null)&&(K.text=H==="media"&&D?.attributes?.media_title?[D.attributes.media_title,D.attributes.media_artist].filter(Boolean).join(" · "):String(I.state??Ae(T,W,I.attribute).text)),p.classList.toggle("multiline",I.multiline===!0||oe&&(I.secondary!=null||G?.text!=null)&&I.multiline!==!1),ua(p,T,e.host,K,I.secondary_bold);let B=I.show_spool_color?"color":I.secondary_swatch_attribute,Q=I.show_spool_color?"empty":I.secondary_swatch_empty_attribute,ge=D?.attributes?.[B];if(I.show_spool_color!==!1&&B&&K.text&&!["unknown","unavailable"].includes(D?.state)&&D?.attributes?.[Q]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(ge)&&!(ge.length===9&&ge.endsWith("00"))){let X=m("span","secondary-swatch");X.style.backgroundColor=ge.slice(0,7),p.querySelector(".secondary-swatch")?.remove(),p.prepend(X)}else p.querySelector(".secondary-swatch")?.remove();l.hidden=!!I.commands_only||I.presence_indicators===!0,I.icon_actions&&(d.setAttribute("aria-label",I.icon_actions.label||Z),se(d,T,e.host,W,I.icon_actions)),Oe(d,T,W,I);let ze=I.icon_rgb&&dt(D),Me=ze?"rgb("+ze.join(", ")+")":G?.emptyColor;We(d,Me?{...I,color:Me,icon_color:Me}:fs(I,D,H),T,W),d.style.stroke=ze&&Fn(ze)?"var(--primary-text-color)":"",d.style.strokeWidth=d.style.stroke?"1.5px":"",d.hidden=I.show_icon===!1,M?.remove(),M=we(T,I,V),M?(c.append(M),c.style.minWidth=d.hidden?"16px":""):c.style.minWidth="",c.hidden=d.hidden&&!M,z.forEach((X,be)=>X?.(T,I.sub_buttons[be]));for(let X of v.values())X.hidden=![...X.children].some(be=>!be.hidden);_.hidden=![..._.children].some(X=>!X.hidden),u?.update(T,I.range),P.update(T,I),Ee(a,T,I,V),I.commands_only&&ot(N,!_.hidden||e.host.editMode||e.host.preview)}return N}function Qt(e,t,n,i=t){let a=Yt.get(e);if(!a||a.rawConfig!==i||a.card.parentNode!==e||a.config!==t&&ys(a.config,t)){let r=a?.ownsHidden;a?.dispose(),a=vs(e,t,i),a.ownsHidden=r,Yt.set(e,a),r&&!t.commands_only&&ot(a,!0)}a.update(n,t)}function en(e){let t=Yt.get(e);t&&ot(t,!0),t?.dispose(),Yt.delete(e)}function et(e,{intervals:t=10,majorEvery:n=5,labels:i=!1}={}){let a=m("div","scale",e),r=m("div","ticks",a);r.setAttribute("aria-hidden","true");let s=m("div","graduations",r),o=Array.from({length:t+1},(c,d)=>{let f=m("span","mark",s);return f.style.setProperty("--mark",d/t*100+"%"),f.toggleAttribute("data-major",d%n===0),f});m("span","knob",r);let l=m("input","ruler",a);if(l.type="range",i){let c=m("div","ruler-labels",a);c.setAttribute("aria-hidden","true");for(let d=0;d<=t;d+=n)m("span","",c).textContent=String(d/t*100)}return{scale:a,input:l,setBounds(c,d,f){l.min=String(c),l.max=String(d),l.step=String(f)},paint(c,d,f){f||(l.value=String(c));let g=Number(l.min),p=Number(l.max),x=Math.min(1,Math.max(0,(c-g)/(p-g)));a.style.setProperty("--position",x*100+"%"),o.forEach((b,h)=>b.toggleAttribute("data-reached",h/t<=x)),l.setAttribute("aria-valuetext",d)}}}function tn(e,t,n,i){let a=typeof i=="string"?i:i?.action,r=m("span","mode-badge",t),s=a&&a!=="none"?m("button","mode-toggle",e):null;return r.setAttribute("role","img"),s&&r.setAttribute("aria-hidden","true"),(o,l,c,d=!1)=>{let f=l.mode_badge,g=String(f?.state??o.states?.[l.automation_entity]?.state??"").trim().toLowerCase(),p=g==="on"||g==="auto",x=["off","manuel","manual"].includes(g);if(r.hidden=!p&&!x||d&&!f,s&&(s.hidden=r.hidden),r.hidden)return;let b=p?c?"Automatique":"Automatic":c?"Manuel":"Manual";if(r.dataset.auto=String(p),L(r,p?"A":"M"),r.setAttribute("aria-label",b),s){let h=c?"Basculer le mode":"Switch mode";s.setAttribute("aria-label",`${b} · ${h}`),s.title=s.getAttribute("aria-label"),se(s,o,n,l.automation_entity||l.entity,{tap_action:i})}}}var ws=[["off","Off","Off","mdi:power"],["cool","Froid","Cool","mdi:snowflake"],["heat","Chaud","Heat","mdi:fire"]],ga=new Map([["auto",["Auto","Auto"]],["quiet",["Silencieuse","Quiet"]],["low",["Faible","Low"]],["medium",["Moyenne","Medium"]],["middle",["Moyenne","Medium"]],["high",["Forte","High"]]]),ma=new Map([...ga.keys()].map((e,t)=>[e,t])),fa=e=>ma.get(e.toLowerCase())??ma.size;function _s(e){return Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&t.trim()))].sort((t,n)=>fa(t)-fa(n)):[]}function ha(e,t,n){let i=m("div","climate-footer",e),a=m("div","hvac-modes",i);a.setAttribute("role","group");let r=ws.map(([j,z,M,N])=>{let F=m("button","hvac-mode-button",a);F.dataset.mode=j,F.append(J(N));let T=m("span",null,F);return F.addEventListener("click",()=>P("hvac_mode",j,F)),{mode:j,fr:z,en:M,button:F,label:T}}),s=m("div","fan-footer",i);s.setAttribute("role","group");let o=m("span","fan-label",s);o.append(J("mdi:fan"));let l=m("span",null,o),c=m("div","fan-stepper",s),d=m("button","fan-step",c);d.append(J("mdi:minus"));let f=m("output","fan-level",c),g=m("span","fan-value",f),p=m("span","fan-bars",f);p.setAttribute("aria-hidden","true");let x=Array.from({length:3},()=>m("span",null,p)),b=m("button","fan-step",c);b.append(J("mdi:plus"));let h,y,w,S,A,k,_,E=j=>j==="hvac_mode"?y?.state:y?.attributes?.fan_mode;function u(){clearTimeout(_),k=void 0}function P(j,z,M){let N=E(j);if(M.disabled||!z||z===N||k)return;k={key:j,previous:N},_=setTimeout(()=>{u(),v()},5e3),_e(h,t,n,{action:"perform-action",perform_action:`climate.set_${j}`,target:{entity_id:n},data:{[j]:z}},M)===!1&&u(),v()}function v(){let j=E("hvac_mode"),z=y?.attributes?.hvac_modes;a.setAttribute("aria-label",S?"Mode de la climatisation":"HVAC mode");for(let{mode:D,fr:H,en:oe,button:Z,label:de}of r)Z.hidden=!Array.isArray(z)||!z.includes(D),Z.disabled=!w||!!k||Z.hidden,Z.setAttribute("aria-pressed",String(j===D)),L(de,S?H:oe);a.hidden=r.every(({button:D})=>D.hidden);let M=S?"Ventilation":"Fan speed",N=E("fan_mode"),F=A.indexOf(N),T=ga.get(String(N).toLowerCase()),I=A.filter(D=>D.toLowerCase()!=="auto"),V=Math.round((I.indexOf(N)+1)/Math.max(1,I.length)*x.length),W=!w||j==="off"||!!k;s.hidden=!A.length,s.setAttribute("aria-label",M),s.toggleAttribute("data-disabled",!w||j==="off"),L(l,M),L(g,w?T?.[S?0:1]??N??"—":"—"),x.forEach((D,H)=>D.toggleAttribute("data-filled",w&&H<V)),d.setAttribute("aria-label",S?"Réduire la ventilation":"Decrease fan speed"),b.setAttribute("aria-label",S?"Augmenter la ventilation":"Increase fan speed"),d.disabled=W||F<=0,b.disabled=W||F>=A.length-1,i.hidden=a.hidden&&s.hidden}return d.addEventListener("click",()=>P("fan_mode",A[A.indexOf(E("fan_mode"))-1],d)),b.addEventListener("click",()=>P("fan_mode",A[A.indexOf(E("fan_mode"))+1],b)),{update(j,z,M,N){h=j,y=z,w=M,S=N,A=_s(y?.attributes?.fan_modes),k&&(!w||E(k.key)!==k.previous)&&u(),v()},dispose:u}}var ni=135,ft=36;function nn(e){let t=m("div","scale dial-scale",e),n=m("div","ticks dial-ticks",t);n.setAttribute("aria-hidden","true");let i=Array.from({length:ft+1},(a,r)=>{let s=m("span","dial-mark",n);return s.style.setProperty("--dial-rotation",String(2*r/ft-1)),s.toggleAttribute("data-major",r%6===0),s});return{scale:t,ticks:n,paintDial(a){i.forEach((r,s)=>r.toggleAttribute("data-reached",a!==null&&s/ft<=a))}}}var an=`
.dial-scale { position:absolute; inset:0; height:auto; margin:0; z-index:1; border-radius:50% }
.dial-ticks { position:absolute; inset:0; pointer-events:none; direction:ltr }
.dial-ticks > .dial-mark,.dial-ticks > .dial-orbit {
  position:absolute; inset:0; transform:rotate(calc(var(--dial-rotation,0) * var(--dial-sweep,${ni}deg)));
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
`;var ba=(e,t)=>Math.max(-t,Math.min(t,e)),xa=e=>Array.from({length:ft+1},(t,n)=>{let i=2*Math.PI*n/ft;return`${50+e*Math.cos(i)}% ${50+e*Math.sin(i)}%`}),ks=`polygon(evenodd,${[...xa(50),...xa(27.5)].join(",")})`;function ya(e,t){let n=m("div","dial-meter",e),i=m("div","dial-face",n),{scale:a,ticks:r,paintDial:s}=nn(i),o=m("span","dial-orbit",r);m("span","dial-knob",o);let l=m("input","ruler dial-input",a);l.type="range";let c=m("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=ks,c.addEventListener("click",x=>x.stopPropagation());let d;function f(){let x=d?.id;d=void 0,x!=null&&c.hasPointerCapture(x)&&c.releasePointerCapture(x)}function g(x){let b=i.getBoundingClientRect(),h=x.clientX-b.left-b.width/2,y=x.clientY-b.top-b.height/2;return{angle:Math.atan2(h,-y)*180/Math.PI,distance:Math.hypot(h,y)/(b.width/2)}}function p(){let x=Number(l.min),b=Number(l.max),{rotation:h,sweep:y}=d;l.valueAsNumber=x+(h+y)/(2*y)*(b-x),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",x=>{if(l.disabled||!x.isPrimary||x.button!==0)return;let{angle:b,distance:h}=g(x);if(h<.55||h>1.16)return;let y=Number.parseFloat(getComputedStyle(i).getPropertyValue("--dial-sweep"))||ni;Math.abs(b)>y+6||(x.preventDefault(),l.focus({preventScroll:!0}),c.setPointerCapture(x.pointerId),d={id:x.pointerId,angle:b,sweep:y,rotation:ba(b,y)},p())}),c.addEventListener("pointermove",x=>{if(l.disabled||d?.id!==x.pointerId)return;let{angle:b,distance:h}=g(x);if(h<.35)return;let y=(b-d.angle+540)%360-180;d.rotation=ba(d.rotation+y,d.sweep),d.angle=b,p()}),c.addEventListener("pointerup",x=>{d?.id===x.pointerId&&(f(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",f);for(let x of["pointercancel","lostpointercapture"])c.addEventListener(x,b=>{d?.id===b.pointerId&&(f(),t())});return{face:i,scale:a,input:l,setBounds(x,b,h){f(),l.min=String(x),l.max=String(b),l.step=String(h)},paint(x,b,h){h||(l.value=String(x));let y=Number(l.min),w=Number(l.max),S=Math.max(0,Math.min(1,(x-y)/(w-y)));o.style.setProperty("--dial-rotation",String(2*S-1)),s(S),l.setAttribute("aria-valuetext",b)}}}var ii=`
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
`,gt=`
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
${ii}
`;var ht="ha-card:is([data-dial], :has(> .climate-footer:not([hidden]))) .step",va=gt+an+`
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
${ht} { position:relative; isolation:isolate; --mdc-icon-size:16px }
${ht}::before {
  content:""; position:absolute; inset:0 4px; z-index:-1;
  box-sizing:border-box; max-width:36px; height:32px; margin:auto;
  border-radius:var(--climate-control-radius,9px); background:var(--control-surface);
}
${ht}:active { background:transparent }
${ht}:active::before { background:color-mix(in srgb,var(--ink) 11%,var(--surface)) }
${ht} ha-icon { transform:none }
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
.mode-heading {
  display:flex; flex-wrap:wrap; align-items:center; column-gap:6px; min-width:0;
  & .heading-row { flex:1 1 auto; align-self:stretch }
  & .mode-controls { min-width:0; margin-inline:auto 3px }
  & .mode-controls:has(.mode-button:nth-child(3)) { flex-basis:100% }
  & .mode-button span { padding-inline:10px; font-weight:var(--signature-font-weight-semibold,600) }
}
/* Match two Compact cards, including their responsive layout on narrow screens. */
ha-card:not([data-dial]):has(.mode-heading .mode-controls:not([hidden])):not(:has(.climate-footer:not([hidden]))) {
  min-height:152px; padding-block:7px 3px; row-gap:4px;
  @container (width > 360px) {
    min-height:120px; padding-block:5px 1px; row-gap:0;
    & .mode-controls::before { inset:2px 0 }
    & .mode-button { min-height:36px; padding:5px 3px }
    & :is(.controls,.step) { min-height:42px }
    & .scale { height:34px }
  }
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
  ${ht}::before { border:1px solid ButtonText }
}
`;var qe=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],Ke={home:["Confort","Comfort"],idle:["Éco","Eco"],night:["Nuit","Night"],away:["Absent","Away"],humidite:["Humidité","Humidity"]},wa=e=>e==="humidite"?"temperature_humide":"temperature_"+e,_a=Object.keys(Ke).map(wa),tt=86400;function ka(e){if(typeof e!="string")return null;if(!e.trim()||e==="unknown")return{};try{let t=JSON.parse(e);return t&&typeof t=="object"&&!Array.isArray(t)?t:null}catch{return null}}function za(e,t,n){let i=e?.[n];return typeof i=="number"&&i>=10&&i<=25&&Number.isInteger(i*2)?i:t[wa(n)]}function Ce(e){if(e==="23:59:59.999999")return tt;let t=/^(\d{1,2}):([0-5]\d)(?::([0-5]\d)(?:\.\d+)?)?$/.exec(e);if(!t)return NaN;let n=Number(t[1])*3600+Number(t[2])*60+Number(t[3]||0);return n<=tt?n:NaN}function Fe(e){let t=n=>String(Math.floor(n)).padStart(2,"0");return t(e/3600)+":"+t(e%3600/60)+(e%60?":"+t(e%60):"")}function on(e,t=new Date){let n=new Intl.DateTimeFormat("en-GB",{timeZone:e,weekday:"long",hourCycle:"h23",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(t),i=a=>n.find(r=>r.type===a).value;return{day:qe.indexOf(i("weekday").toLowerCase()),time:Ce([i("hour"),i("minute"),i("second")].join(":"))}}function lt(e){let t=[],n=0;return e.forEach((i,a)=>{let r=Ce(i.from),s=Ce(i.to);if(!(r>=n&&s>r))throw Error("Invalid schedule");r>n&&t.push({start:n,end:r}),t.push({start:r,end:s,index:a,block:i}),n=s}),n<tt&&t.push({start:n,end:tt}),t}function Sa(e,t){let n=e[t.day].find(i=>i.start<=t.time&&t.time<i.end);for(let i=0;i<=7;i++){let a=(t.day+i)%7;for(let r of e[a])if(!(!i&&r.start<=t.time)&&(!!r.block!=!!n.block||r.block?.data?.target!==n.block?.data?.target))return{active:n,next:r,day:a,offset:i}}return{active:n}}function rn(e){if(!e||!qe.some(n=>Array.isArray(e[n])))throw Error("Missing week");let t={};for(let n of qe)t[n]=[...e[n]??[]].sort((i,a)=>Ce(i.from)-Ce(a.from)),lt(t[n]);return t}var bt=e=>Number.isFinite(e)||typeof e=="string"&&e.trim()!=="";function Aa(e,t,n,i,a,{link:r=!0,keep:s=!1}={}){if(!bt(a))throw Error("Missing target");let o=e.slice(),l=o[t];if(s&&(!l||n<Ce(l.from)||i>Ce(l.to)))throw Error("Outside slot");if(l&&r&&!s){let d=o[t-1],f=o[t+1];d&&n!==Ce(l.from)&&Ce(d.to)===Ce(l.from)&&(o[t-1]={...d,to:Fe(n)}),f&&i!==Ce(l.to)&&Ce(f.from)===Ce(l.to)&&(o[t+1]={...f,from:Fe(i)})}let c={...l,from:l&&Ce(l.from)===n?l.from:Fe(n),to:l&&Ce(l.to)===i?l.to:Fe(i)};return c.data={...l?.data,target:a},l?o[t]=c:o.push(c),s&&n>Ce(l.from)&&o.push({...l,to:c.from}),s&&i<Ce(l.to)&&o.push({...l,from:c.to}),o.sort((d,f)=>Ce(d.from)-Ce(f.from)),lt(o),o}function sn(e,t){return e.user?.is_admin===!0&&e.states?.[t]?.attributes?.editable===!0}async function Ca(e,t){let[n,i]=await Promise.all([e.callWS({type:"config/entity_registry/get",entity_id:t}),e.callWS({type:"schedule/list"})]),a=i.find(r=>r.id&&r.id===n?.unique_id);if(!a||!a.name||n.entity_id!==t||n.platform!=="schedule"||!qe.every(r=>Array.isArray(a[r])))throw Error("Schedule not found");return{source:a,week:rn(a)}}async function Ea(e,t){if(sn(e,t))try{return await Ca(e,t)}catch{}let n=await e.callWS({type:"call_service",domain:"schedule",service:"get_schedule",target:{entity_id:t},return_response:!0});return{week:rn(n.response?.[t])}}async function Ma(e,t,n,i,a){if(!n||!sn(e,t))throw Error("Read only");let r=await Ca(e,t);if(!a())return;if(JSON.stringify(r.source)!==JSON.stringify(n))return{conflict:!0};let{name:s,icon:o}=r.source,l=await e.callWS({type:"schedule/update",schedule_id:n.id,name:s,...o?{icon:o}:{},...rn(i)});return{source:l,week:rn(l)}}var ln=new WeakMap,La=new Set(["unavailable","unknown"]),zs=new Set(["heating","preheating"]);function Ss(e,t){let n=e.host,i=m("button","open-schedule",t);i.append(J("mdi:calendar-clock")),i.setAttribute("aria-haspopup","dialog");let a,r,s,o,l;function c(){a?.close(),a?.remove(),a=r=void 0}function d(){r&&(r.preview=n.preview,r.editMode=n.editMode,r.hass=o)}return i.addEventListener("click",f=>{if(f.stopPropagation(),a)return;a=m("dialog","schedule-dialog",e),a.setAttribute("aria-label",i.title),r=m("signature-schedule",null,a),r.closeSchedule=c,r.setConfig({type:"custom:signature-schedule",entity:s.schedule_entity,climate_entity:s.entity,profiles_entity:s.profiles_entity,name:l,pin:s.pin,...Object.fromEntries(_a.map(p=>[p,s[p]]))}),d();let g=a;a.addEventListener("close",()=>{a===g&&c()}),a.addEventListener("click",p=>{if(p.stopPropagation(),p.target!==g)return;let x=g.getBoundingClientRect();(p.clientX<x.left||p.clientX>x.right||p.clientY<x.top||p.clientY>x.bottom)&&c()}),a.addEventListener("keydown",p=>p.stopPropagation()),a.showModal()}),{close:c,update(f,g,p,x){o&&o.user?.id!==f.user?.id&&c(),o=f,s=g,l=p,i.title=(x?"Ouvrir le planning":"Open schedule")+" · "+l,i.setAttribute("aria-label",i.title),d()}}}function As(e,t,n){let i=e.host,a=t.entity,r=m("style");r.textContent=va;let s=m("ha-card","thermostat");e.replaceChildren(r,s);let o=t.mode_buttons??[],l=o.length&&t.mode_buttons_position==="header"?m("div","mode-heading",s):null,c=m("div","heading-row",l??s),d=m("button","heading",c),f=m("span","icon-box",d),g=J("mdi:radiator");m("span","icon",f).append(g);let p=tn(c,f,i,t.mode_badge?.tap_action),x=t.schedule_entity?Ss(e,c):null,b=t.variant==="dial",h=b?m("div","dial-controls",s):s,y=b?ya(h,ze):null;s.toggleAttribute("data-dial",b);let w=m("span","name",d),S=b?h:m("div","controls",s),A=m("button","step decrease",S);A.append(J("mdi:minus"));let k=m("div","readings",y?.face??S),_=m("output","setpoint",k),E=m("span","reading",_),u=m("span","unit",_),P=m("span","current",k),v=m("button","step increase",S);v.append(J("mdi:plus"));let j=y??et(s),{scale:z,input:M}=j,N=t.climate_controls?ha(s,i,a):null,F,T,I,V,W,D,H,oe,Z,de,le=o.length&&!l?m("div","mode-footer",s):null,G=o.length?m("div","mode-controls",l??le):null,O=le??G;G?.setAttribute("role","group");let K=o.map((X,be)=>{let pe=m("button","mode-button",G);pe.dataset.pinIndex=be+1;let C=m("span",null,pe);return pe.addEventListener("click",()=>{pe.disabled||pe.hidden||pe.getAttribute("aria-pressed")==="true"||_e(F,i,a,t.mode_buttons[be].tap_action,pe)}),{button:pe,label:C}});function B(){let X=de??oe??I,be=X==null?"—":D(X);L(E,be),L(u,X==null?"":V),_.setAttribute("aria-label",X==null?"—":`${be} ${V}`);let pe=oe!=null;A.disabled=!T||pe||T.down===T.value,v.disabled=!T||pe||T.up===T.value,z.hidden=!T||T.min===T.max,M.disabled=z.hidden||pe,!z.hidden&&j.paint(X,`${be} ${V}`,de!=null)}function Q(){clearTimeout(Z),oe=void 0}function ge(X,be){if(de=void 0,!T||oe!=null||!Number.isFinite(X)||X===T.value||X<T.min||X>T.max){B();return}_e(F,i,a,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:a},data:{temperature:X}},be)!==!1&&(oe=X,Z=setTimeout(()=>{Q(),B()},5e3)),B()}A.addEventListener("click",()=>ge(T?.down,A)),v.addEventListener("click",()=>ge(T?.up,v)),M.addEventListener("input",()=>{!T||oe!=null||!Number.isFinite(M.valueAsNumber)||(de=M.valueAsNumber,B())}),M.addEventListener("change",()=>ge(M.valueAsNumber,M));function ze(){de=void 0,B()}M.addEventListener("blur",ze),M.addEventListener("pointercancel",ze);function Me(X,be){F=X,t=be;let pe=F.states?.[a],C=pe?.attributes??{},q=!!pe&&!La.has(pe.state),ee=(F.locale?.language||F.language||"en").startsWith("fr"),ye=V;V=F.config?.unit_system?.temperature||"°C",W=Ne(F,2).format,D=y&&V==="°C"?Ne(F,2,1).format:W;let Se=T;T=Qn(pe,V),!T||ye!==V||Se?.min!==T.min||Se?.max!==T.max||Se?.step!==T.step?(de=void 0,Q(),T&&j.setBounds(T.min,T.max,T.step)):Se.value!==T.value&&Q(),I=q&&Jt(pe)?U(C.temperature):null;let te=String(t.name||C.friendly_name||a||"Thermostat");x?.update(F,t,te,ee),L(w,te),d.disabled=!a,d.setAttribute("aria-label",te),se(d,F,i,a,{...t,tap_action:t.tap_action??{action:"more-info"}}),M.setAttribute("aria-label",(ee?"Consigne":"Setpoint")+" · "+te),A.setAttribute("aria-label",ee?"Diminuer la consigne":"Decrease setpoint"),v.setAttribute("aria-label",ee?"Augmenter la consigne":"Increase setpoint");let ae=!q||pe.state==="off"?"off":zs.has(C.hvac_action)?"heating":C.hvac_action==="cooling"?"cooling":"idle";s.dataset.state=ae,typeof F.themes?.darkMode=="boolean"&&(s.style.colorScheme=F.themes.darkMode?"dark":"light"),s.style.setProperty("--accent-override",ie(t.color,"")),g.style.color=ie(t.icon_color,""),g.icon=t.icon||C.icon||(ae==="heating"?"mdi:fire":ae==="cooling"?"mdi:snowflake":"mdi:radiator");let ne=q?U(C.current_temperature):null;if(P.hidden=ne==null,ne!=null){L(P,`${W(ne)}°`);let re=ee?"Température actuelle":"Current temperature";P.setAttribute("aria-label",`${re} · ${W(ne)} ${V}`),P.title=P.getAttribute("aria-label")}if(N?.update(F,pe,q,ee),G){let re=F.states?.[t.mode_entity||t.automation_entity||a],he=String(t.mode_state??re?.state??"").trim(),fe=he!==""&&!La.has(he);G.setAttribute("aria-label",ee?"Mode du thermostat":"Thermostat mode"),K.forEach(({button:Le,label:Xe},$t)=>{let Ve=t.mode_buttons[$t],Vi=String(Ve.name??"").trim(),Hi=String(Ve.state??"").trim(),Ki=Ve.tap_action?.action??Ve.tap_action;L(Xe,Vi),Le.hidden=!Vi||!Hi||!Ki||Ki==="none",Le.disabled=!q||!fe,Le.setAttribute("aria-pressed",String(q&&fe&&Hi===he))}),O.hidden=K.every(({button:Le})=>Le.hidden)}p(F,t,ee,!!O&&!O.hidden);let me=ve(t);H?.remove(),H=we(F,t,me),H&&f.append(H),Ee(s,F,t,me),B()}return{rawConfig:n,isDial:b,card:s,update:Me,dispose(){x?.close(),Q(),N?.dispose()}}}function Na(e,t,n,i=t){let a=ln.get(e);(!a||a.rawConfig!==i||a.isDial!==(t.variant==="dial")||a.card.parentNode!==e)&&(a?.dispose(),a=As(e,t,i),ln.set(e,a)),a.update(n,t)}function Pa(e){ln.get(e)?.dispose(),ln.delete(e)}function ai(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,s=>s.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let s=7;s>=0;s--)i.push(Math.floor(a/2**(8*s))&255);let r=(s,o)=>s>>>o|s<<32-o;for(let s=0;s<i.length;s+=64){let o=new Uint32Array(64);for(let h=0;h<16;h++){let y=s+h*4;o[h]=i[y]<<24|i[y+1]<<16|i[y+2]<<8|i[y+3]}for(let h=16;h<64;h++){let y=o[h-15],w=o[h-2],S=r(y,7)^r(y,18)^y>>>3,A=r(w,17)^r(w,19)^w>>>10;o[h]=o[h-16]+S+o[h-7]+A>>>0}let[l,c,d,f,g,p,x,b]=n;for(let h=0;h<64;h++){let y=r(g,6)^r(g,11)^r(g,25),w=g&p^~g&x,S=b+y+w+t[h]+o[h]>>>0,A=r(l,2)^r(l,13)^r(l,22),k=l&c^l&d^c&d,_=A+k>>>0;b=x,x=p,p=g,g=f+S>>>0,f=d,d=c,c=l,l=S+_>>>0}[l,c,d,f,g,p,x,b].forEach((h,y)=>{n[y]=n[y]+h>>>0})}return n.map(s=>s.toString(16).padStart(8,"0")).join("")}var ja=Symbol("signature-reaction-dispatched"),ri=Symbol("signature-reaction-is-current"),Ta=e=>/\{[\{%#]/.test(e);function Fa(e,t,n,i,a){let r=i,s=i.Date,o=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,d=[],f=[],g=new Map,p=new Set,x=C=>{let q=Number(C);return Number.isFinite(q)&&q>0?Math.min(q,86400)*1e3:0},b=()=>r.location.pathname+r.location.search+r.location.hash,h=C=>C===!0||C===1||["true","on","yes","1"].includes(String(C).trim().toLowerCase()),y=C=>typeof C=="string"?C.trim()||null:Number.isFinite(C)?C:null,w=(C,q)=>!q||Object.entries(q).every(([ce,ee])=>ee&&typeof ee=="object"&&!Array.isArray(ee)?w(C?.[ce],ee):JSON.stringify(C?.[ce])===JSON.stringify(ee)),S={capture:!0,passive:!0},A=!1,k,_=s.now(),E=!1,u,P,v=!1,j=C=>{let q=C.host,ce=q.hass??C.hass,ee=q._config??C.config;return q.isConnected&&!q.editMode&&!q.preview&&ce?.connection===e&&ce?.user?.id===t&&!!ce?.user?.is_admin===C.admin&&ee?.reactions===C.options},z=()=>{if(P&&j(P))return P;P=void 0;for(let C of c)if(j(C)){P=C;break}return P},M=()=>!A&&!E&&e.connected!==!1&&!!z(),N=(C,q)=>{C.warning!==q&&(C.warning=q,i.console.warn("Signature Reactions [règle "+C.number+"]: "+q))},F=C=>{if(C)try{Promise.resolve(C()).catch(()=>{})}catch{}},T=C=>{l(C.delayTimer),C.delayTimer=void 0,C.generation++;for(let q of[...p])q.entry===C&&q.cancel()},I=(C,q,ce)=>{let ee=g.get(C);ee||(ee={active:!0,callbacks:new Set([ce])},g.set(C,ee),Promise.resolve(e.subscribeMessage(ye=>{if(ee.active&&!A)for(let Se of ee.callbacks)Se(ye)},q)).then(ye=>{ee.active?ee.unsubscribe=ye:F(ye)}).catch(()=>{if(!(!ee.active||A))for(let ye of d)ye.subscription===C&&N(ye,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),ee.callbacks.add(ce)},V=C=>{C.defaultPrevented||C.detail?.[ja]?.()},W=(C,q,ce)=>{let ee=z();if(!M()||!ee||!C?.action||C.action==="none"||C.action==="navigate"&&!le(C.navigation_path))return;let ye={action:"tap",config:{entity:ee.config.entity,tap_action:C}},Se=b();ye[ri]=()=>M()&&j(ee)&&b()===Se&&(!ce||ce()),q&&(ye[ja]=q),ee.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:ye}))},D=C=>typeof C=="string"?Ta(C):C&&typeof C=="object"&&Object.values(C).some(D),H=async(C,q,ce,ee)=>{if(!ee)return q;let ye=!1,Se=C.data,te=async ne=>Array.isArray(ne)?Promise.all(ne.map(te)):ne&&typeof ne=="object"?Object.fromEntries(await Promise.all(Object.entries(ne).map(async([me,re])=>[me,await te(re)]))):typeof ne!="string"||!Ta(ne)?ne:new Promise(me=>{let re={active:!0,entry:C};p.add(re);let he=fe=>{re.active&&(re.active=!1,l(re.timer),p.delete(re),F(re.unsubscribe),me(fe))};re.cancel=()=>{ye=!0,he(void 0)},re.timer=o(re.cancel,1e4),Promise.resolve(e.subscribeMessage(fe=>{fe?.error||!M()||ce!==C.generation?re.cancel():he(fe?.result)},{type:"render_template",template:ne,variables:{event:{data:Se},user_id:t},report_errors:!0})).then(fe=>{re.active?re.unsubscribe=fe:F(fe)}).catch(re.cancel)}),ae=await te(q);return ye?(M()&&ce===C.generation&&N(C,"paramètre Jinja invalide ou indisponible ; action annulée."),null):ae},oe=()=>{u&&(l(u.timer),u=null)},Z=()=>{for(let C of f)u&&(l(C.idleTimer),C.idleTimer=void 0),!C.idleTimer&&!C.idleFired&&!u&&!A&&(C.idleTimer=o(()=>{if(C.idleTimer=void 0,s.now()<_+C.idleAfter){Z();return}M()&&(C.idleFired=!0,v=!0,O(C,{}))},Math.max(0,_+C.idleAfter-s.now())))},de=()=>{let C=u;if(!(!C||!M())){if(oe(),!C.expected||b()===C.expected){let q=C.entry.generation;W(C.action,void 0,()=>C.entry.generation===q)}_=s.now(),Z()}},le=C=>{if(typeof C!="string"||!C||!/^(\/|\?|#)/.test(C)||C.startsWith("//"))return null;try{let q=new URL(C,r.location.href);return q.origin===r.location.origin?q.pathname+q.search+q.hash:null}catch{return null}},G=async C=>{if(!M())return;let{rule:q}=C,ce=C.generation,ee=await H(C,q.action,ce,C.actionTemplate),ye=C.returnAfter||q.return_on_false,Se=ye&&(q.return_mode==="action"||!!q.return_action),te=Se?await H(C,q.return_action,ce,C.returnTemplate):null;if(!M()||ce!==C.generation||!ee||Se&&!te)return;let ae=ee.action==="navigate"?le(ee.navigation_path):null;if(ee.action==="navigate"&&!ae){N(C,"destination interne invalide.");return}let ne=ye?u?.entry===C?u.origin:b():void 0,me=C.returnAfter,re=()=>ce===C.generation;if(!ye){W(ee,void 0,re),_=s.now(),Z();return}let he=!1;W(ee,()=>{if(he||!M()||ce!==C.generation)return;if(he=!0,!ae&&!Se){N(C,"le retour précédent nécessite une action de navigation.");return}let fe=Se?te:{action:"navigate",navigation_path:ne,navigation_replace:!0};oe(),u={entry:C,origin:ne,expected:ae,action:fe,deadline:me?s.now()+me:0},me&&(u.timer=o(de,me)),_=s.now(),Z()},re)},O=(C,q)=>{if(!M())return;T(C),C.data=q;let ce=C.generation,ee=C.delay;ee?C.delayTimer=o(()=>{C.generation===ce&&G(C)},ee):G(C)},K=(C,q)=>{if(q?.error){T(C),C.seeded=!1,C.initial=!1,N(C,"template invalide ; aucune action exécutée.");return}let ce=C.onChange?y(q?.result):h(q?.result),ee=ce!==null&&ce!==!1,ye=C.value,Se=C.seeded,te=C.initial!==!1;C.initial=!1,(ee||!C.onChange)&&(C.value=ce),C.seeded=!0,M()&&(ee&&(Se?ce!==ye:te&&C.rule.fire_on_load===!0)&&O(C,{}),ee||(T(C),C.rule.return_on_false&&u?.entry===C&&de()))},B=()=>{M()&&u?.expected&&b()!==u.expected&&(oe(),_=s.now(),Z())},Q=C=>{if(!(C.isTrusted===!1||!M())&&(_=s.now(),v)){v=!1;for(let q of f)q.idleFired=!1;Z()}},ge=()=>{E=!0;for(let C of d)C.seeded=!1,C.initial=!1,T(C)},ze=()=>{E=!1;for(let C of d)C.seeded=!1;u?.deadline&&(l(u.timer),u.timer=o(de,Math.max(0,u.deadline-s.now()))),_=s.now(),Z()},Me=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],X={add(C){l(k),c.add(C),be&&C.host.addEventListener("hass-action",V),u?.deadline&&u.deadline<=s.now()&&(l(u.timer),u.timer=o(de,0)),u||Z()},remove(C,q){c.delete(C),be&&C.host.removeEventListener("hass-action",V),P===C&&(P=void 0),c.size||(l(k),q?X.dispose():k=o(()=>X.dispose(),2e4))},dispose(){if(!A){A=!0,l(k),oe();for(let C of d)T(C),l(C.idleTimer);for(let C of g.values())C.active=!1,F(C.unsubscribe);for(let C of[...p])C.cancel();if(f.length)for(let C of Me)r.removeEventListener(C,Q,S);be&&(r.removeEventListener("location-changed",B),r.removeEventListener("popstate",B),r.removeEventListener("hashchange",B)),e.removeEventListener?.("disconnected",ge),e.removeEventListener?.("ready",ze);for(let C of c)C.host.removeEventListener("hass-action",V);c.clear(),P=void 0,a()}}};for(let C of n){let q=C.trigger==="idle"?x(C.seconds):0,ce={rule:C,number:d.length+1,generation:0,seeded:!1,onChange:C.on_change===!0,delay:x(C.delay),returnAfter:x(C.return_after),idleAfter:q,actionTemplate:D(C.action),returnTemplate:D(C.return_action)};d.push(ce),C.trigger==="idle"&&f.push(ce)}let be=d.some(C=>C.returnAfter||C.rule.return_on_false),pe=!1;if(X.start=C=>{if(!(A||pe)){if(C.hass.user?.id!==t){X.dispose();return}pe=!0;for(let q of d)if(q.rule.trigger!=="idle"){if(q.rule.trigger==="template"){if(typeof q.rule.template!="string"||!q.rule.template.trim())continue;q.subscription="template:"+q.rule.template,I(q.subscription,{type:"render_template",template:q.rule.template,variables:{user_id:t},report_errors:!0},ce=>K(q,ce));continue}C.hass.user?.is_admin&&(q.subscription="event:"+q.rule.event_type,I(q.subscription,{type:"subscribe_events",event_type:q.rule.event_type},ce=>{M()&&z()?.hass.user?.is_admin&&w(ce?.data,q.rule.event_data)&&O(q,ce.data||{})}))}}},f.length)for(let C of Me)r.addEventListener(C,Q,S);return be&&(r.addEventListener("location-changed",B),r.addEventListener("popstate",B),r.addEventListener("hashchange",B)),e.addEventListener?.("disconnected",ge),e.addEventListener?.("ready",ze),X}var Ia=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=t.startsWith("fr"),s=r?"Code requis":"PIN required",o=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",d=document.createElement("dialog");d.className="signature-pin-dialog",d.setAttribute("aria-label",s),d.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(z=>'<button type="button" data-digit="'+z+'">'+z+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let f=d.querySelector("form"),g=d.querySelector("input"),p=d.querySelector(".signature-pin-error"),x=d.querySelector("[data-reveal]"),b=d.querySelector("[data-clear]"),h=[...d.querySelectorAll("[data-digit]")],y=d.querySelector('button[type="submit"]');d.querySelector("h2").textContent=s,g.setAttribute("aria-label",o),g.placeholder=o,d.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),b.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),x.setAttribute("aria-label",c),y.setAttribute("aria-label",l),g.inputMode="none",g.readOnly=!0;let w=!1,S=!1,A=!1,k=()=>/^[0-9]+$/.test(g.value),_=()=>{g.disabled=x.disabled=w||S,h.forEach(z=>{z.disabled=w||S}),b.disabled=w||S||!g.value,y.disabled=w||S||!k()},E=()=>{g.type="password",x.setAttribute("aria-pressed","false"),x.setAttribute("aria-label",c)},u=()=>{A||(A=!0,g.value="",E(),d.open&&d.close(),d.remove(),a())},P=z=>{!w&&!S&&!A&&(g.value+=z,_(),g.focus())};h.forEach(z=>z.addEventListener("click",()=>P(z.dataset.digit))),b.addEventListener("click",()=>{g.value="",_(),g.focus()}),g.addEventListener("input",_),x.addEventListener("click",()=>{let z=g.type==="password";g.type=z?"text":"password",x.setAttribute("aria-pressed",String(z)),x.setAttribute("aria-label",z?r?"Masquer le code":"Hide PIN":c),g.focus()}),d.addEventListener("keydown",z=>{if(z.key==="Escape"){z.preventDefault(),z.stopPropagation(),u();return}w||S||z.ctrlKey||z.metaKey||z.altKey||(/^[0-9]$/.test(z.key)?(z.preventDefault(),P(z.key)):["Backspace","Delete"].includes(z.key)?(z.preventDefault(),g.value=z.key==="Delete"?"":g.value.slice(0,-1),_()):z.key==="Enter"&&z.target===g&&(z.preventDefault(),y.disabled||f.requestSubmit()))}),d.querySelector("[data-close]").addEventListener("click",u);let v=z=>{let{left:M,right:N,top:F,bottom:T}=d.getBoundingClientRect();return z.target===d&&(z.clientX<M||z.clientX>N||z.clientY<F||z.clientY>T)},j=!1;d.addEventListener("pointerdown",z=>{j=v(z)}),d.addEventListener("pointercancel",()=>{j=!1}),d.addEventListener("click",z=>{let M=j&&v(z);j=!1,M&&(z.preventDefault(),z.stopPropagation(),u())}),d.addEventListener("cancel",z=>{z.preventDefault(),u()}),d.addEventListener("close",u),f.addEventListener("submit",async z=>{if(z.preventDefault(),A||w||S||!k()||!f.reportValidity())return;if(!n()){g.value="",p.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",p.hidden=!1,S=!0,_();return}w=!0,p.hidden=!0;let M=g.value;g.value="",E(),_();try{let N=await i(M);if(A)return;N?(p.textContent=N,p.hidden=!1):u()}catch{if(A)return;p.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",p.hidden=!1}finally{w=!1,A||(_(),g.focus())}}),_(),e.append(d);try{d.showModal(),g.focus()}catch{u()}return{dialog:d,dismiss:u}},oi=`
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
`;var xt=new WeakMap,Oa=["hass-action","hass-more-info"];function qa(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function si(e,t){let n=0,i=!0;for(let a=t;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var Cs=[...new Set([...oi.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function Es(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let r of Cs)t.style.setProperty(r,n.getPropertyValue(r));let i=t.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=oi,i.append(a),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function $a(e,t,n,i){let{host:a,options:r,user:s}=e,{index:o,available:l}=si(a,t);if(!l)return;if(!qa(r,s,o))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:c,wrapper:d}=Es(a),f=e.hass.language||e.hass.locale?.language||"en",g=f.startsWith("fr"),p=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?ai(String(r.code)):null),x={};return e.pending=x,new Promise((b,h)=>{let y=()=>{let A=si(a,t);return xt.get(a)===e&&e.pending===x&&A.available&&A.index===o&&(!i||i())&&(!a.hass||a.hass.user?.id===s&&a.hass.connection===e.connection)};x.current=y;let S=Ia({root:c,lang:f,available:y,onDismiss:()=>{e.pending===x&&(e.pending=void 0),d.remove(),b()},onSubmit:A=>{if(typeof p!="string"||!/^[a-f0-9]{64}$/i.test(p))return g?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(ai(A)!==p.toLowerCase())return g?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!y())return g?"Commande expirée.":"Action expired.";try{b(n())}catch(k){h(k)}}});x.dismiss=S.dismiss})}function li(e,t,n){let i=xt.get(e);return i?$a(i,t??e,n):n()}function ci(e){let t=xt.get(e);if(t){xt.delete(e),t.pending?.dismiss();for(let n of Oa)e.removeEventListener(n,t.intercept,!0)}}function Wa(e,t,n){let i=t.pin,a=xt.get(e);if(a&&a.config===t&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(ci(e),!i||i.enabled===!1)return;let r=new WeakSet,s={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};s.intercept=o=>{if(r.delete(o))return;let l=o.composedPath()[0],{index:c}=si(e,l);if(!qa(i,s.user,c))return;o.preventDefault(),o.stopImmediatePropagation();let d=structuredClone(o.detail);if(d&&typeof d=="object")for(let f of Object.getOwnPropertySymbols(o.detail))d[f]=o.detail[f];$a(s,l,()=>{let f=new CustomEvent(o.type,{detail:d,bubbles:!0,composed:!0,cancelable:!0});r.add(f),l.dispatchEvent(f)},d?.[ri])},xt.set(e,s);for(let o of Oa)e.addEventListener(o,s.intercept,!0)}var Da=`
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
`;function Je(e,t,n,i,a){let r=m("button",t,e);return a?(r.setAttribute("aria-label",n),r.title=n,r.append(J("mdi:"+a))):L(r,n),r.onclick=i,r}function di(e,t,n,i,a=!1){let r=m("div","time-field",e);L(m("span","caption",r),t);let s=m("div","digits",r);function o(f,g,p){s.childElementCount&&L(m("span",null,s),":");let x=m("select",null,s);x.setAttribute("aria-label",t+" · "+f);for(let b=0;b<g;b++)x.add(new Option(String(b).padStart(2,"0"),b));return x.value=p,x}let l=o(i("heures","hours"),a?25:24,Math.floor(n/3600)),c=o(i("minutes","minutes"),60,Math.floor(n%3600/60)),d=n%60?o(i("secondes","seconds"),60,n%60):null;return r.append(J("mdi:clock-outline")),r.onclick=f=>{if(!f.target.closest("select")){l.focus();try{l.showPicker?.()}catch{}}},()=>{for(let f of d?[c,d]:[c])f.disabled=l.value==="24",f.disabled&&(f.value=0);return Number(l.value)*3600+Number(c.value)*60+Number(d?.value||0)}}function ui(e,t,n=!1){let i=m("label","check",e),a=m("input",null,i);return a.type="checkbox",a.checked=n,L(m("span",null,i),t),a}function Ms(e,t){if(e===tt)return t("Journée entière","All day");if(e%60)return Fe(e);let n=e%3600/60;return e<3600?n+" min":Math.floor(e/3600)+" h"+(n?" "+String(n).padStart(2,"0"):"")}var pi={home:"home-outline",idle:"leaf",night:"weather-night",away:"door-open",humidite:"water-outline",fixed:"thermometer"};function Ba(e,t,n,i,a,r,s=!1){let o=s?" · "+t:"",l=m("div","adjust",e),c=Je(l,"decrease",a("Diminuer","Decrease")+o,()=>g(-1),"minus"),d=m("input",null,l);d.type="number",d.inputMode="decimal",d.step=s?i.step:"any",d.min=i.min,d.max=i.max,d.setAttribute("aria-label",t+" ("+i.unit+")"),d.value=n??"",L(m("span",null,l),i.unit);let f=Je(l,"increase",a("Augmenter","Increase")+o,()=>g(1),"plus");function g(p){let x=Number.isFinite(d.valueAsNumber)?d.valueAsNumber+p*i.step:i.min;d.value=Math.max(i.min,Math.min(i.max,Number(x.toFixed(3)))),r()}return()=>{let p=d.valueAsNumber;return c.disabled=p<=i.min,f.disabled=p>=i.max,d.validity.valid?p:NaN}}function mi(e,t,n){for(let i of e.querySelectorAll(".profile-temp")){let a=t(i.parentElement.dataset.tone);L(i,Number.isFinite(a)?n(a):""),i.hidden=!Number.isFinite(a)}}function Ls(e,{row:t,t:n,reading:i,temp:a,bounds:r},s){let o=t.block?.data?.target,l=typeof o=="string"&&Object.hasOwn(Ke,o),c=t.block?bt(o)?l?o:typeof o=="number"?"fixed":"custom":null:"home",d=c,f=n("Profil","Profile");L(m("strong","profile-heading",e),f);let g=m("div","profile-grid",e);g.setAttribute("role","group"),g.setAttribute("aria-label",f);let p=[];function x(_,E){let u=Je(g,"choice","",()=>{d=_,s()});u.dataset.tone=_,pi[_]&&u.append(J("mdi:"+pi[_])),L(m("span","choice-name",u),E);let P=J("mdi:check");return P.className="tick",u.append(P),p.push(u),u}for(let[_,E]of Object.entries(Ke)){let u=x(_,n(...E));m("strong","profile-temp",u)}mi(g,i,a);let b=x("fixed",n("Fixe","Fixed")),h=m("strong",null,b);c==="custom"&&x("custom",String(o));let y=m("div","fixed-value",e),w=n("Température fixe","Fixed temperature");L(m("span","caption",y),w);let S=[i(c),r.current,i("home")].find(_=>Number.isFinite(_)&&_>=r.min&&_<=r.max),A=Ba(y,w,typeof o=="number"?o:S,r,n,s);return{originalName:l?n(...Ke[o]):c==="fixed"?a(o):o,read(){for(let E of p)E.setAttribute("aria-pressed",String(E.dataset.tone===d));y.hidden=d!=="fixed";let _=A();if(L(h,Number.isFinite(_)?a(_):"—"),d==="fixed"){if(!Number.isFinite(_))throw Error();return _}return d==="custom"?o:d}}}function Ns(e,t,n){let{row:i,blocks:a,dayNames:r,day:s,t:o}=t,l=m("div","slot-heading",e);L(m("strong",null,l),r[s]);let c=m("span","caption",l),d=m("div","slot-actions",l),f=m("div","slot-editor",e),g=m("div","times",f),p=di(g,o("Début","Start"),i.start,o),x=di(g,o("Fin","End"),i.end,o,!0),b=Ls(f,t,n),h=a[i.index-1],y=a[i.index+1],w=h&&Ce(h.to)===i.start,S=y&&Ce(y.from)===i.end,A=w||S?ui(f,o("Ajuster les créneaux voisins","Adjust adjacent slots"),!0):null,k=ui(f,""),_=!1;k.oninput=()=>{_=!0};let E=m("div","confirm",e),u="edit",P;function v(j){if(u=j,f.hidden=d.hidden=u!=="edit",E.replaceChildren(),u==="split"){let z=Math.floor((i.start+i.end)/120)*60;P=di(E,o("Heure de séparation","Split time"),z,o),L(m("div","pending-action",E),o("Les deux créneaux garderont le même profil.","Both slots will keep the same profile."))}u==="delete"&&L(m("strong",null,E),o("Supprimer ce créneau ?","Delete this slot?")),n()}if(i.block){if(bt(i.block.data?.target)&&i.end-i.start>=120){let j=Je(d,"split",o("Diviser le créneau","Split slot"),()=>v("split"),"content-cut");L(m("span",null,j),o("Diviser","Split"))}Je(d,"delete",o("Supprimer le créneau","Delete slot"),()=>v("delete"),"trash-can-outline")}return{back:()=>u==="edit"?t.cancel():v("edit"),read(j){if(L(j,u==="delete"?o("Supprimer","Delete"):u==="split"?o("Diviser","Split"):o("Enregistrer","Save")),j.classList.toggle("danger",u==="delete"),u!=="edit"&&L(c,Fe(i.start)+" – "+Fe(i.end)),u==="delete")return a.filter((H,oe)=>oe!==i.index);if(u==="split"){let H=P();if(!(i.start<H&&H<i.end))throw Error();let oe=a.slice();return oe.splice(i.index,1,{...i.block,to:Fe(H)},{...i.block,from:Fe(H)}),oe}let z=p(),M=x();L(c,i.block?M>z?Ms(M-z,o):"—":o("Nouveau créneau","New slot"));let N=b.read(),F=z>i.start,T=M<i.end,V=i.block&&z>=i.start&&M<=i.end&&z<M&&(F||T)&&bt(i.block.data?.target)&&N!==i.block.data.target,W=w&&z!==i.start||S&&M!==i.end;if(k.parentElement.hidden=!V,V){_||(k.checked=!W||F&&T);let H=F&&T?o("avant et après","before and after"):F?o("avant","before"):o("après","after");L(k.nextElementSibling,o("Garder ","Keep ")+b.originalName+" "+H)}let D=V&&k.checked;return A&&(A.parentElement.hidden=D||!W),N===null?null:Aa(a,i.index,z,M,N,{link:!!A?.checked,keep:D})}}}function Ra(e,t){let{week:n,day:i,row:a,dayNames:r,t:s,zone:o,preview:l,cancel:c,submit:d}=t,f=m("div","editing",e),g=m("fieldset",null,f),p=n[qe[i]],x,b=c;if(a){g.setAttribute("aria-label",r[i]);let k=Ns(g,{...t,blocks:p},A);x=()=>({[qe[i]]:k.read(S)}),b=k.back}else{L(m("legend",null,g),r[i]+" · "+s("Copier la journée","Copy day")),L(m("div","pending-action",g),s("Remplacer les jours sélectionnés","Replace the selected days"));let k=m("div","targets",g),_=qe.map((E,u)=>u!==i&&ui(k,r[u]));x=()=>Object.fromEntries(qe.filter((E,u)=>_[u]?.checked).map(E=>[E,p]))}let h=t.actions??g,y=m("div","validation",h);y.setAttribute("role","status");let w=m("div","edit-footer",h);Je(w,"cancel",s("Annuler","Cancel"),b);let S=Je(w,"save",s("Enregistrer","Save"),()=>{let k=A();!k||S.disabled||d(k,S,g,y)});function A(){try{let k=x();if(Object.entries(k).some(([z,M])=>!M||M.some(N=>!bt(N.data?.target)&&!n[z].includes(N)))){l(n),S.disabled=!0,L(y,a?k[qe[i]]?s("Attribue un profil au créneau voisin avant de l’ajuster.","Assign a profile to the adjacent slot before adjusting it."):s("Choisis un profil ou une température fixe.","Choose a profile or a fixed temperature."):s("Attribue un profil à chaque créneau avant de copier la journée.","Assign a profile to each slot before copying the day."));return}let _={...n,...k},E=on(o),u=z=>lt(z[qe[E.day]]).find(M=>M.start<=E.time&&M.end>E.time).block,P=u(n),v=u(_),j=!!P!=!!v||P?.data?.target!==v?.data?.target;return L(y,j?s("Le créneau actif change. Le chauffage peut repasser en Auto.","The current slot changes. Heating may switch back to Auto."):""),l(_),S.disabled=!Object.keys(k).length||JSON.stringify(_)===JSON.stringify(n),_}catch{l(n),S.disabled=!0,L(y,s("Vérifie les horaires, les chevauchements et la température.","Check the times, overlapping slots and temperature."))}}return g.oninput=g.onchange=A,A(),f}function Va(e,{data:t,attributes:n,reading:i,t:a,actions:r,cancel:s,submit:o}){let l=m("div","editing",e),c=m("fieldset","profile-editor",l);L(m("legend",null,c),a("Températures des profils","Profile temperatures")),L(m("span","caption",c),a("Pour tous les créneaux de cette pièce.","For every slot in this room."));let d=Object.entries(Ke).map(([b,h])=>{let y=a(...h),w=m("div","profile-row",c);w.dataset.tone=b,w.append(J("mdi:"+pi[b])),L(m("strong",null,w),y);let S=Ba(w,y,i(b),{min:10,max:25,step:.5,unit:"°C"},a,x,!0);return[b,S]}),f=m("div","validation",r??c);f.setAttribute("role","status");let g=m("div","edit-footer",r??c);Je(g,"cancel",a("Annuler","Cancel"),s);let p=Je(g,"save",a("Enregistrer","Save"),()=>{let b=x();p.disabled||o(b,p,c,f)});function x(){let b=d.map(([S,A])=>[S,A()]),h=JSON.stringify({...t,...Object.fromEntries(b)}),y=[...h].length,w=b.some(([,S])=>!Number.isFinite(S))?a("Saisis cinq températures de 10 à 25 °C par pas de 0,5 °C.","Enter five temperatures from 10 to 25 °C in 0.5 °C steps."):y>(n?.max??255)||y<(n?.min??0)?a("Vérifie la longueur autorisée par l’assistant Texte.","Check the text helper length limits."):"";return L(f,w),p.disabled=!!w||b.every(([S,A])=>t[S]===A),h}return c.oninput=c.onchange=x,x(),l}var dn=new WeakMap,Ps=[["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"],["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]],Ha=e=>e/tt*100+"%",Ka=e=>{let t=e?.data?.target;return e?typeof t=="number"?"fixed":Object.hasOwn(Ke,t)?t:"custom":"gap"},jt=e=>!!e&&!["unknown","unavailable"].includes(e.state),Ua=e=>(e.locale?.language||e.language||"en").startsWith("fr")?0:1;function cn(e,t,n,i,a){let r=m("button","icon-button "+t,e);return r.append(J("mdi:"+n)),r.setAttribute("aria-label",i),r.title=i,r.onclick=a,r}function js(e,t,n,i){let a=e.host,r=t.entity,s=Ua(i),o=(te,ae)=>s?ae:te,l=Ps[s],c=i.config?.time_zone,d=i.config?.unit_system?.temperature||"°C",f=Ne(i,2).format,g=te=>f(te)+" "+d,p,x,b=te=>za(x,t,te),h=te=>{if(!te)return o("Hors plage","Outside schedule");let ae=te.data?.target;if(typeof ae=="number")return g(ae);if(!Object.hasOwn(Ke,ae))return String(ae??o("Actif","Active"));let ne=b(ae);return Ke[ae][s]+(Number.isFinite(ne)?" · "+g(ne):"")},y,w,S,A,k,_,E,u,P,v,j,z=m("style");L(z,Da);let M=m("ha-card","schedule");M.classList.toggle("modal",!!a.closeSchedule),e.replaceChildren(z,M);let N=m("div","header",M),F=J("mdi:calendar-clock");m("span","icon",N).append(F);let T=m("div","title",N),I=m("div","name",T),V=m("div","caption",T),W=m("div","setpoint",N),D=cn(N,"refresh","refresh",o("Actualiser","Refresh"),C);a.closeSchedule&&cn(N,"close","close",o("Fermer","Close"),a.closeSchedule);let H=a.closeSchedule?m("div","modal-body",M):M,oe=m("div","summary",H),Z=m("div","current",oe),de=m("div","next",oe),le=m("div","notice",H);le.setAttribute("role","status");let G=m("div","week",H),O=m("div","axis",G);for(let te of[0,6,12,18,24])L(m("span",null,O),te+" h");let K=qe.map((te,ae)=>{let ne=m("button","day",G);ne.setAttribute("aria-label",l[ae]),ne.onclick=()=>{S=ae,pe()},L(m("span","weekday",ne),l[ae].slice(0,3));let me=m("span","track",ne);return{button:ne,track:me}}),B=m("div","detail",H),Q=a.closeSchedule?m("fieldset","modal-actions",M):null;function ge(te){y=te,w=te&&qe.map(ae=>lt(te.week[ae]))}function ze(te){te.forEach((ae,ne)=>{let{button:me,track:re}=K[ne];me.setAttribute("aria-pressed",String(ne===S)),me.disabled=!!A,me.toggleAttribute("data-today",ne===v.day),re.replaceChildren();for(let{start:he,end:fe,block:Le}of ae){let Xe=m("span","segment",re);Xe.style.width=Ha(fe-he),Xe.dataset.tone=Ka(Le),Xe.title=Fe(he)+" – "+Fe(fe)+" · "+h(Le)}ne===v.day&&(m("span","marker",re).style.left=Ha(v.time))})}function Me(te){let{active:ae,next:ne,day:me,offset:re}=Sa(te,v);if(Z.replaceChildren(),de.replaceChildren(),L(m("span","caption",Z),o("Prévu maintenant","Scheduled now")),L(m("strong",null,Z),h(ae.block)),ne){let he=Fe(ne.start),fe=re?(re===1?o("Demain","Tomorrow"):l[me])+" · "+he:o("À ","At ")+he;L(m("span","caption",de),fe),L(m("strong",null,de),h(ne.block))}else L(m("span","caption",de),o("Prochain changement","Next change")),L(m("strong",null,de),o("Aucun","None"))}function X(){return y?.source&&sn(i,r)&&!a.preview&&!a.editMode}function be(te){Q?.childElementCount&&(Q.replaceChildren(),H.scrollTop=0),B.replaceChildren();let ae=m("div","bar",B);if(L(m("strong",null,ae),l[S]),X()){let ne=m("div","day-tools",ae);if(t.profiles_entity&&d==="°C"){let me=o("Profils","Profiles"),re=cn(ne,"profiles","tune-variant",me,()=>ce());L(m("span",null,re),me),re.disabled=!x}te.some(me=>me.block)&&cn(ne,"copy","content-copy",o("Copier la journée","Copy day"),()=>ee())}else L(m("span","caption",ae),o("Lecture seule","Read only"));for(let ne of te){let{start:me,end:re,block:he}=ne,fe=m(X()?"button":"div","slot",B);fe.dataset.tone=Ka(he),v.day===S&&me<=v.time&&re>v.time&&fe.setAttribute("aria-current","time"),m("span","dot",fe),L(m("span","hours",fe),Fe(me)+" – "+Fe(re)),L(m("span","profile",fe),h(he)),X()&&(fe.append(J(he?"mdi:pencil-outline":"mdi:plus")),fe.onclick=()=>ee(ne))}}function pe(){let te=!A&&S===v?.day;v=on(c);let ae=i.states?.[r],ne=i.states?.[t.climate_entity];if(F.icon=t.icon||"mdi:calendar-clock",typeof i.themes?.darkMode=="boolean"&&(M.style.colorScheme=i.themes.darkMode?"dark":"light"),L(I,t.name||ae?.attributes?.friendly_name||r||o("Planning","Schedule")),L(V,o("Planning hebdomadaire","Weekly schedule")),W.hidden=!t.climate_entity,!W.hidden){let fe=ne?.attributes?.temperature,Le=jt(ne)?ne.state==="off"?o("Arrêt","Off"):Number.isFinite(fe)?g(fe):"—":"—";W.replaceChildren(),L(m("span","caption",W),o("Consigne","Setpoint")),L(m("strong",null,W),Le)}let me=i.states?.[t.profiles_entity];p!==me&&(p=me,x=d==="°C"?ka(me?.state):null,A==="slot"&&mi(B,b,g));let re=jt(ae)&&!!y;if(G.toggleAttribute("data-editing",A==="slot"),G.hidden=!re||A==="profiles",B.hidden=oe.hidden=!re,Q&&(Q.hidden=!re),D.disabled=E||!!A,L(le,r?jt(ae)?P?o("Lecture impossible. Réessaie avec Actualiser.","Cannot read the schedule. Try refreshing."):y?t.profiles_entity&&!x?o("Profils indisponibles. Valeurs de secours affichées.","Profiles unavailable. Showing fallback values."):"":o("Chargement…","Loading…"):o("Planning indisponible","Schedule unavailable"):o("Choisis une entité de planning.","Select a schedule entity.")),!re)return;(S==null||te)&&(S=v.day);let he=[y,t,S,v.day,Math.floor(v.time/60),!!X(),ae,me];j&&he.every((fe,Le)=>fe===j[Le])||(j=he,Me(w),!A&&(ze(w),be(w[S])))}async function C(){if(!(_||A||E||!jt(i.states?.[r]))){E=!0,P=!1,pe();try{ge(await Ea(i,r))}catch{ge(void 0),P=!0}finally{E=!1,_||pe()}}}function q(){A=!1,j=void 0,pe()}function ce(){if(!X()||k||E||!x)return;let te=t.profiles_entity,{state:ae,attributes:ne}=p;A="profiles",B.replaceChildren(),pe();let me=Va(B,{data:x,attributes:ne,reading:b,t:o,actions:Q,cancel:q,submit:(re,he,fe,Le)=>li(a,he,async()=>{if(!(k||_||!X()||!he.isConnected)){if(t.profiles_entity!==te||i.states?.[te]?.state!==ae){L(Le,o("Profils modifiés ailleurs. Annule puis rouvre les profils.","Profiles changed elsewhere. Cancel and reopen profiles."));return}k=fe.disabled=!0,Q&&(Q.disabled=!0);try{await i.callService("input_text","set_value",{entity_id:te,value:re}),_||q()}catch{_||L(Le,o("Enregistrement impossible. Vérifie l’assistant Texte et tes droits.","Cannot save. Check the text helper and permissions."))}finally{k=fe.disabled=!1,Q&&(Q.disabled=!1)}}})});Q?H.scrollTop=0:me.scrollIntoView({block:"nearest"})}function ee(te){if(!X()||k||E)return;A=te?"slot":"copy",j=void 0,G.toggleAttribute("data-editing",!!te),D.disabled=!0,B.replaceChildren();let ae=i.states?.[t.climate_entity]?.attributes,ne={unit:d,min:ae?.min_temp??(d==="°F"?45:10),max:ae?.max_temp??(d==="°F"?95:35),step:ae?.target_temp_step>0?Number(ae.target_temp_step):d==="°F"?1:.5,current:ae?.temperature},me=Ra(B,{week:y.week,day:S,row:te,dayNames:l,t:o,reading:b,temp:g,bounds:ne,zone:c,actions:Q,preview:re=>ze(qe.map(he=>lt(re[he]))),cancel:q,submit:(re,he,fe,Le)=>li(a,he,async()=>{if(k||_||!X()||!he.isConnected)return;let Xe=Ve=>{k=fe.disabled=Ve,Q&&(Q.disabled=Ve)};Xe(!0);let $t=()=>!_&&X()&&jt(i.states?.[r])&&he.isConnected;try{let Ve=await Ma(i,r,y.source,re,$t);if(!$t())return;if(Ve.conflict){L(Le,o("Planning modifié ailleurs. Annule puis actualise avant de réessayer.","Schedule changed elsewhere. Cancel and refresh before retrying."));return}ge(Ve),A=!1,pe()}catch{_||L(Le,o("Enregistrement impossible. Vérifie le planning et tes droits.","Could not save. Check the schedule and your permissions."))}finally{Xe(!1)}})});Q?H.scrollTop=Math.max(0,H.scrollHeight-Math.max(H.clientHeight,B.offsetHeight)):me.scrollIntoView({block:"nearest"})}function ye(){_||(document.hidden||pe(),u=setTimeout(ye,6e4-Date.now()%6e4+25))}function Se(){document.hidden||(pe(),C())}return document.addEventListener("visibilitychange",Se),ye(),C(),{rawConfig:n,lang:s,zone:c,unit:d,user:i.user,update(te,ae){let ne=i.states?.[r];i=te,t=ae,A&&!X()&&(A=!1,j=void 0),pe(),ne!==i.states?.[r]&&C()},dispose(){_=!0,clearTimeout(u),document.removeEventListener("visibilitychange",Se)}}}function Ja(e,t,n,i=t){let a=dn.get(e),r=Ua(n);!a||a.rawConfig!==i||a.lang!==r||a.zone!==n.config?.time_zone||a.unit!==(n.config?.unit_system?.temperature||"°C")||a.user?.id!==n.user?.id||a.user?.is_admin!==n.user?.is_admin?(a?.dispose(),dn.set(e,js(e,t,i,n))):a.update(n,t)}function Ga(e){dn.get(e)?.dispose(),dn.delete(e)}var Xa=gt+`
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
`;var un=new WeakMap,Ts=1,Fs=2,Is=4,Os=8,qs=new Set(["unavailable","unknown"]),fi={open_cover:{direction:"opening",state:"open",end:100,feature:Ts},close_cover:{direction:"closing",state:"closed",end:0,feature:Fs}};function $s(e){let t=e?.state??"unavailable",n=!!e&&!qs.has(t),i=e?.attributes,a=U(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,s=n?i?.supported_features??0:0;return{state:t,available:n,position:r,features:s,assumed:i?.assumed_state===!0,moving:t==="opening"||t==="closing",positionControl:r!=null&&!!(s&Is)}}function gi(e,t){return!(e.features&t.feature)&&!e.positionControl?!1:e.assumed?!0:e.moving?e.state!==t.direction:e.position==null?e.state!==t.state:e.position!==t.end}var Ws={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function Ds(e){let t=m("div","illustrated-cover",e),n=m("div","window-frame",t),i=m("div","window-glass",n);i.setAttribute("aria-hidden","true"),m("span","window-bar",i),m("span","window-slats",i);let a=m("div","scale window-scale",n),r=m("input","window-ruler",a);return r.type="range",{frame:n,scale:a,input:r,setBounds(s,o,l){r.min=String(s),r.max=String(o),r.step=String(l)},paint(s,o,l){l||(r.value=String(s)),r.setAttribute("aria-valuetext",o)}}}function Bs(e,t,n){let i=e.host,a=t.entity,r=ve(n),s=m("style");s.textContent=Xa;let o=m("ha-card","cover");e.replaceChildren(s,o);let l=m("div","heading-row",o),c=m("button","heading",l),d=m("span","icon-box",c),f=J("mdi:window-shutter");m("span","icon",d).append(f);let g=tn(l,d,i,t.mode_badge?.tap_action),p=m("span","words",c),x=m("span","name",p),b=m("span","subtitle",p),h=t.variant==="illustrated"?Ds(o):null;o.toggleAttribute("data-illustrated",!!h);let y=m("div","controls",o),w=m("button","step",y);w.append(J("mdi:chevron-down"));let S=m("button","position",y),A=m("span","setpoint",S),k=m("span","reading",A),_=m("span","unit",A),E=J("mdi:stop");E.classList.add("stop"),S.append(E);let u=m("button","step",y);u.append(J("mdi:chevron-up"));let P=h??et(o),{scale:v,input:j}=P;P.setBounds(0,100,1);let z,M,N,F,T,I,V;function W(){let le=V??T?.position??M.position,G=le!=null?`${le} %`:Ws[M.state]?.[N?0:1]??"—";if(L(k,le??G),L(_,le==null?"":"%"),A.toggleAttribute("data-text",le==null),o.toggleAttribute("data-open",le>0||M.moving||M.state==="open"),o.toggleAttribute("data-moving",M.moving),o.toggleAttribute("data-ruler",M.positionControl),h){let K=le??(M.state==="open"?100:M.state==="closed"?0:null);h.frame.toggleAttribute("data-position-known",K!=null),h.frame.style.setProperty("--opening",`${K??100}%`)}u.disabled=!!T||!gi(M,fi.open_cover),w.disabled=!!T||!gi(M,fi.close_cover);let O=M.moving&&!!(M.features&Os);E.hidden=!O,S.disabled=!O||T?.service==="stop_cover",S.setAttribute("aria-label",O?`${N?"Arrêter":"Stop"} · ${G}`:G),v.hidden=!M.positionControl,j.disabled=v.hidden||!!T,v.hidden||P.paint(le,G,V!=null)}function D(){clearTimeout(I),T=void 0}function H(le,G,O){V=void 0,_e(z,i,a,{action:"perform-action",perform_action:`cover.${le}`,target:{entity_id:a},...O==null?{}:{data:{position:O}}},G)!==!1&&(D(),T={service:le,position:O,before:M},I=setTimeout(()=>{D(),W()},5e3)),W()}function oe(le,G){let O=fi[le];T||!gi(M,O)||(M.features&O.feature?H(le,G):H("set_cover_position",G,O.end))}w.addEventListener("click",()=>oe("close_cover",w)),u.addEventListener("click",()=>oe("open_cover",u)),S.addEventListener("click",()=>{S.disabled||H("stop_cover",S)}),j.addEventListener("input",()=>{j.disabled||!Number.isInteger(j.valueAsNumber)||(V=j.valueAsNumber,W())}),j.addEventListener("change",()=>{let le=j.valueAsNumber;!j.disabled&&Number.isInteger(le)&&le>=0&&le<=100&&(le!==M.position||M.moving)?H("set_cover_position",j,le):Z()});function Z(){V=void 0,W()}j.addEventListener("blur",Z),j.addEventListener("pointercancel",Z);function de(le,G){z=le;let O=z.states?.[a];if(M=$s(O),M.positionControl||(V=void 0),T){let{service:B,before:Q}=T;(!M.available||M.features!==Q.features||M.state!==Q.state||B!=="stop_cover"&&M.position!==Q.position)&&D()}N=(z.locale?.language||z.language||"").startsWith("fr");let K=String(G.name||O?.attributes?.friendly_name||a||(N?"Volet":"Cover"));L(x,K),L(b,G.subtitle),b.hidden=!G.subtitle,c.disabled=!a,c.setAttribute("aria-label",[K,G.subtitle].filter(Boolean).join(" · ")),se(c,z,i,a,{...G,tap_action:G.tap_action??{action:"more-info"}}),j.setAttribute("aria-label",`Position · ${K}`),w.setAttribute("aria-label",N?"Fermer":"Close"),u.setAttribute("aria-label",N?"Ouvrir":"Open"),typeof z.themes?.darkMode=="boolean"&&(o.style.colorScheme=z.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",ie(G.color,"")),f.style.color=ie(G.icon_color,""),f.icon=G.icon||O?.attributes?.icon||(M.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),g(z,G,N),F?.remove(),F=we(z,G,r),F&&d.append(F),Ee(o,z,G,r),W()}return{rawConfig:n,variant:t.variant,card:o,update:de,dispose:D}}function Ya(e,t,n,i=t){let a=un.get(e);(!a||a.rawConfig!==i||a.variant!==t.variant||a.card.parentNode!==e)&&(a?.dispose(),a=Bs(e,t,i),un.set(e,a)),a.update(n,t)}function Za(e){un.get(e)?.dispose(),un.delete(e)}var Qa=gt+`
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
`;var mn=new WeakMap,bi={action:"more-info"},Rs={tap_action:{action:"toggle"},hold_action:bi},er=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],pn=e=>!!e&&!["unknown","unavailable"].includes(e.state),hi=e=>"#"+e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("");function tr(e){let t=m("button","switch",e);return t.setAttribute("role","switch"),(n,i,a,r,s)=>{t.disabled=!pn(r),t.setAttribute("aria-label",s),t.setAttribute("aria-checked",String(r?.state==="on")),se(t,n,i,a,Rs)}}function Vs(e,t,n){let i=m("section","light",e),a=m("div","device-row",i),r=m("button","heading",a),s=J("mdi:lightbulb-outline");m("span","icon",r).append(s);let o=m("span","name",r),l=m("div","palette",a),c=tr(a);l.setAttribute("role","group");let d,f,g=hi(er[2][2]);function p(h,y){!pn(f)||!Dt(f)||_e(d,t,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:h}},y)}let x=er.map(([h,y,w])=>{let S=m("button","swatch",l),A=hi(w);return S.style.setProperty("--swatch",A),S.addEventListener("click",()=>p(w,S)),{button:S,hex:A,fr:h,en:y}}),b=m("input","color-picker",m("label","swatch custom-color",l));return b.type="color",b.value=g,b.addEventListener("change",()=>{let h=b.value.slice(1).match(/../g).map(y=>Number.parseInt(y,16));p(h,b),b.value=g}),(h,y)=>{d=h;let w=f;f=d.states?.[n];let S=y?"Lumière":"Light",A=dt(f),k=A&&hi(A);f!==w&&k&&(g=k,b.value=k);let _=f?.state==="on";i.style.setProperty("--tone",_?k||"var(--yellow-color,#d89a43)":"var(--quiet)"),s.icon=_?"mdi:lightbulb-on":"mdi:lightbulb-outline",L(o,S),se(r,d,t,n,{tap_action:bi}),c(d,t,n,f,S),l.hidden=!Dt(f),l.setAttribute("aria-label",y?"Couleurs de la lumière":"Light colors");for(let{button:E,hex:u,fr:P,en:v}of x)E.disabled=!pn(f),E.setAttribute("aria-label",y?P:v),E.setAttribute("aria-pressed",String(k===u));b.disabled=!pn(f),b.setAttribute("aria-label",y?"Choisir une autre couleur":"Choose another color")}}function Hs(e,t){let n=e.host,i=t.entity,a=ve(t),r=m("style");r.textContent=Qa;let s=m("ha-card","humidifier");e.replaceChildren(r,s);let o=m("div","device-row",s),l=m("button","heading",o),c=m("span","icon-box",l),d=J("mdi:air-humidifier");m("span","icon",c).append(d);let f=m("span","name",l),g=tr(o),p=m("output","setpoint",s),x=m("span","",p);L(m("span","unit",p),"%");let b=et(s),{scale:h,input:y}=b,w=m("div","bounds",s);w.setAttribute("aria-hidden","true");let S=m("span","",w),A=m("span","",w),k=t.light_entity&&Vs(s,n,t.light_entity),_,E,u,P,v,j,z,M=V=>`${j(V)} %`;function N(){let V=u??P??E?.value;p.hidden=V==null,V!=null&&L(x,j(V));let W=!!E&&E.min<E.max;h.hidden=w.hidden=!W,y.disabled=!W||P!=null,W&&(L(S,M(E.min)),L(A,M(E.max)),b.paint(V,M(V),u!=null))}function F(){clearTimeout(v),P=void 0}y.addEventListener("input",()=>{y.disabled||!Number.isFinite(y.valueAsNumber)||(u=y.valueAsNumber,N())}),y.addEventListener("change",()=>{let V=y.valueAsNumber;u=void 0,!y.disabled&&Number.isFinite(V)&&V!==E.value&&V>=E.min&&V<=E.max&&_e(_,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:V}},y)!==!1&&(P=V,v=setTimeout(()=>{F(),N()},5e3)),N()});let T=()=>{u=void 0,N()};y.addEventListener("blur",T),y.addEventListener("pointercancel",T);function I(V){_=V;let W=_.states?.[i],H=(_.locale?.language||_.language||"en").startsWith("fr");j=Ne(_,2).format;let oe=t.name||W?.attributes?.friendly_name||i||(H?"Humidificateur":"Humidifier");L(f,oe),l.disabled=!i,se(l,_,n,i,{...t,tap_action:t.tap_action??bi}),g(_,n,i,W,oe);let Z=H?"Consigne d’humidité":"Target humidity";p.setAttribute("aria-label",Z),y.setAttribute("aria-label",Z),d.icon=t.icon||W?.attributes?.icon||(W?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),s.toggleAttribute("data-on",W?.state==="on"),typeof _.themes?.darkMode=="boolean"&&(s.style.colorScheme=_.themes.darkMode?"dark":"light"),s.style.setProperty("--accent-override",ie(t.color,"")),d.style.color=ie(t.icon_color,"");let de=E;E=ei(W),!E||de?.min!==E.min||de?.max!==E.max||de?.step!==E.step?(u=void 0,F(),E&&b.setBounds(E.min,E.max,E.step)):de.value!==E.value&&F(),k?.(_,H),z?.remove(),z=we(_,t,a),z&&c.append(z),Ee(s,_,t,a),N()}return{config:t,card:s,update:I,dispose:F}}function nr(e,t,n){let i=mn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Hs(e,t),mn.set(e,i)),i.update(n)}function ir(e){mn.get(e)?.dispose(),mn.delete(e)}var yt=`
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
`;function vt(e,t,n){if(!t.length)return[];let i=m("div","reading-sections",e);return t.map(a=>{let r=m(a.collapsible?"details":"section","reading-section",i),s=a.layout==="tile"&&!a.collapsible&&!!a.name;r.classList.toggle("section-tile",s),r.classList.toggle("section-inline",a.layout==="inline");let o=m(a.collapsible?"summary":"h3","section-title",r),l=m("span","section-caption",o);if(a.icon){let g=m("span","section-icon",l);g.append(J(a.icon)),r.style.setProperty("--section-tone",ie(a.color,"var(--quiet)")),r.classList.add("with-icon"),s&&r.prepend(g)}let c=m("span",null,l);a.collapsible?(o.classList.add("section-summary"),o.append(J("mdi:chevron-right"))):o.hidden=!a.name;let d=m("div","section-items",r),f=a.items.map(g=>{let p=m(g.tap_action||g.entity&&n?"button":"div","section-reading",d),x=m("span","reading-dot",p);x.setAttribute("aria-hidden","true");let b=m("span","reading-name",p),h=m("span","reading-state",p);return g.tap_action&&!g.entity&&(p.classList.add("reading-action"),p.append(J("mdi:chevron-right"))),{row:p,dot:x,name:b,value:h}});return{title:c,rows:f,defaultAction:n,tile:s}})}function Ks(e,t){if(t.state!=null)return t.state;if(!t.entity)return"";let n=e.states[t.entity],i=t.attribute?n?.attributes[t.attribute]:n?.state;if(i==null||["unknown","unavailable"].includes(i))return"—";let a=Ae(e,t.entity,t.attribute);return!a.numeric||t.unit==null?a.text:[a.value,t.unit].filter(Boolean).join(" ")}function wt(e,t,n,i){e.forEach(({title:a,rows:r,defaultAction:s,tile:o},l)=>{let c=t.sections[l];L(a,c.name),r.forEach(({row:d,dot:f,name:g,value:p},x)=>{let b=c.items[x],h=n.states[b.entity],y=b.name??(b.state==null?h?.attributes.friendly_name??b.entity:""),w=Ks(n,b);L(g,y),g.hidden=o||!y,L(p,w),p.hidden=w==null||w==="",o&&d.localName==="button"&&d.setAttribute("aria-label",[y||c.name,w].filter(Boolean).join(" · ")),f.hidden=!b.color,b.color&&d.style.setProperty("--reading-tone",ie(b.color,"var(--quiet)")),b.tap_action?se(d,n,i,b.entity,b):b.entity&&s&&se(d,n,i,b.entity,{...b,tap_action:s})})})}var ar=yt+`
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
`;var xi=new WeakMap,rr=new WeakMap,Us=new Set(["pause","resume","stop"]),or=Object.freeze({}),ur=new Set(["unknown","unavailable","offline"]),sr={running:["Impression","Printing"],pause:["En pause","Paused"],prepare:["Préparation","Preparing"],slicing:["Tranchage","Slicing"],init:["Initialisation","Starting"],idle:["Au repos","Idle"],finish:["Terminée","Complete"],failed:["Échec","Failed"],canceled:["Arrêtée","Stopped"],offline:["Hors ligne","Offline"],unavailable:["Indisponible","Unavailable"],unknown:["Inconnu","Unknown"]},yi={printing:"running",paused:"pause",preparing:"prepare",completed:"finish",finished:"finish",cancelled:"canceled",stopped:"canceled",error:"failed"},Js=[["nozzle_entity","Buse","Nozzle","nozzle_target_entity"],["bed_entity","Plateau","Bed","bed_target_entity"],["chamber_entity","Enceinte","Chamber","chamber_target_entity"]],Gs=[["finish","Fin","Finished"],["duration","Durée","Duration"],["weight","Filament prévu","Planned filament"]],vi=new Set(["running","prepare","slicing","init","pause"]),lr=/^(?:unknown|unavailable|empty|none|\?)$/i,Xs={s:1/60,min:1,h:60,d:1440},fn={action:"more-info"},Ys={tap_action:fn},Zs={action:"toggle"},_t=e=>!!e&&!ur.has(e.state),Tt=e=>!!e&&e!=="none"&&e.action!=="none";function $e(e,t=""){return m("button",("entity-info "+t).trim(),e)}function Ft(e,t){let n=e?.[t];if(n?.platform!=="bambu_lab"||!n.device_id)return or;let i=rr.get(e);if(!i){i=new Map;for(let[a,r]of Object.entries(e)){let{device_id:s,platform:o,translation_key:l}=r;if(!s||o!=="bambu_lab")continue;let c=a.startsWith("button.")&&Us.has(l),d=a.startsWith("image.")&&l==="cover_image";!c&&!d||(i.has(s)||i.set(s,{}),i.get(s)[l]??=a)}rr.set(e,i)}return i.get(n.device_id)??or}function wi(e,t){let n=U(e?.state),i=Xs[e?.attributes?.unit_of_measurement??"min"];return n===null||n<0||!Number.isFinite(i)?null:pr(Math.round(n*i),t)}function pr(e,t){let n=Math.floor(e/60),i=new Intl.NumberFormat(t),a=e%60;return[n&&i.format(n)+" h",(a||!n)&&i.format(a)+" min"].filter(Boolean).join(" ")}function mr(e,t,n){let i=e?.state;if(/^(?:[01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(i))return i;let a=Date.parse(i);if(!Number.isFinite(a))return null;let r=t.locale?.time_zone==="local"?void 0:t.config?.time_zone,s=t.locale?.time_format,o=s==="12"?!0:s==="24"?!1:void 0;return new Intl.DateTimeFormat(n,{hour:o===!1?"2-digit":"numeric",minute:"2-digit",timeZone:r,hour12:o}).format(a)}function cr(e){let t=e?.state;return/^\d{4}-\d{2}-\d{2}[T ]/.test(t)?Date.parse(t):NaN}function Qs(e){let t=e?.attributes;if(!_t(e))return{kind:"unavailable"};if(t?.empty===!0||e.state.toLowerCase()==="empty")return{kind:"empty"};let n=t?.color,i=/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(n)&&!(n.length===9&&n.endsWith("00"))?n.slice(0,7):null,a=[t?.name,e.state,t?.type].find(g=>typeof g=="string"&&g.trim()&&!lr.test(g.trim()))?.trim()??"?",r=typeof t?.color_name=="string"?t.color_name.trim():"",s=t?.unknown===!0?"?":r&&!lr.test(r)&&!a.toLowerCase().includes(r.toLowerCase())?a+" · "+r:a,o=U(t?.remain),l=t?.remain_enabled!==!1&&o!==null&&o>=0&&o<=100?o:null,c=U(t?.remaining_weight_g),d=U(t?.tray_weight),f=c!==null&&c>=0?c:l!==null&&d>0?d*(l/100):null;return{kind:"spool",material:s,color:i,active:t?.active===!0,percent:l,weight:f}}function el(e){let t=m("span","device-icon",e),n=J("mdi:printer-3d");t.append(n);let i=$e(t,"model-preview"),a=m("img","",i);a.alt="",a.decoding="async",a.referrerPolicy="no-referrer";let r;function s(o){i.hidden=!o,n.hidden=o}return s(!1),a.addEventListener("load",()=>s(!!r)),a.addEventListener("error",()=>s(!1)),{icon:n,update(o,l,c,d){let f=_t(o)?at(o.attributes?.entity_picture):null,g=f?new URL(f):null;g?.origin===location.origin&&g.pathname.startsWith("/api/image_proxy/")&&g.searchParams.set("state",o.state);let p=g?.href;r!==p&&(r=p,s(!1),r?a.src=r:a.removeAttribute("src"));let x=c?"Agrandir l’image du modèle":"Enlarge model image";i.title!==x&&(i.title=x,i.setAttribute("aria-label",x)),d(i,l)}}}function tl(e,t,n){let i=m("div","camera-frame",t),a=m("button","camera",i),r=m("img","",a);r.alt="",r.decoding="async",r.referrerPolicy="no-referrer";let s=m("span","camera-empty",a);s.append(J("mdi:video-off-outline"));let o=m("span","",s),l=m("div","camera-tools",i),c=m("span","camera-zoom",l);c.setAttribute("aria-hidden","true"),c.append(J("mdi:arrow-expand"));let d=m("span","",c),f,g,p,x,b=!1,h=!1;function y(){L(o,!f||b?x?"Caméra indisponible":"Camera unavailable":x?"Chargement de la caméra…":"Loading camera…")}function w(){if(!f||!h||document.visibilityState==="hidden")return;let k=new URL(f);k.pathname.startsWith("/api/camera_proxy/")&&k.origin===location.origin&&k.searchParams.set("_",Date.now()),r.src=k.href}function S(){clearInterval(g),g=void 0}function A(){S(),w(),h&&f&&n.startsWith("camera.")&&(g=setInterval(w,1e4))}return r.addEventListener("load",()=>{r.hidden=!1,s.hidden=!0}),r.addEventListener("error",()=>{b=!0,r.hidden=!0,s.hidden=!1,y()}),r.hidden=!0,{tools:l,connect(){p||h||(globalThis.IntersectionObserver?(p=new IntersectionObserver(([k])=>{!p||h===k.isIntersecting||(h=k.isIntersecting,A())}),p.observe(a)):(h=!0,A()))},disconnect(){p?.disconnect(),p=void 0,h=!1,S()},update(k,_){x=_;let E=k.states?.[n],u=_t(E)?at(E.attributes?.entity_picture):null;f!==u&&(f=u,b=!1,f||(r.removeAttribute("src"),r.hidden=!0,s.hidden=!1),A()),a.disabled=!E;let P=x?"Agrandir la caméra":"Enlarge camera";a.setAttribute("aria-label",P),L(d,x?"Agrandir":"Enlarge"),y(),se(a,k,e,n,{tap_action:fn})}}}function nl(e,t){let n=m("section","ams",e),i=m("header","ams-header",n);m("h3","",i).append(J("mdi:printer-3d-nozzle-outline"),"AMS");let r=$e(i,"humidity"),s=m("ul","spools",n),o=t.map((l,c)=>{let d=m("li","spool",s),f=$e(d,"spool-info"),g=m("span","spool-heading",f),p=m("span","swatch",g);p.setAttribute("aria-hidden","true"),L(m("span","slot",g),`A${c+1}`);let x=m("strong","material",g),b=m("span","spool-amounts",f),h=m("strong","spool-percent",b),y=m("span","spool-weight",b);return{id:l,row:d,button:f,swatch:p,material:x,amounts:b,percent:h,weight:y}});return{humidity:r,rows:o}}function dr(e,t,n,i,a,r=!1){let s=m("div",r?"layer":"temperature",e),o=$e(s,"label");o.tabIndex=-1;let l=m("div","measure-value",s),c=t?$e(l,"measured"):m("span","measured",l),d=m("span","",c),f=m("small","",c),g=n?$e(l,r?"total":"target"):null,p=g?m("small","",g):null;return{group:s,id:t,targetId:n,fr:i,en:a,layer:r,label:o,measured:c,main:d,unit:f,target:g,targetValue:p}}function il(e,t){let n=m("style");n.textContent=ar;let i=m("div","printer");e.replaceChildren(n,i);let a=m("ha-card","printer-header",i),r=m("header","device",a),s=m("h2","",r),o=m("span","",s),l=$e(s,"status");l.setAttribute("aria-live","polite");let c=$e(r,"job"),d=el(a),f=m("div","summary-values",a),g=$e(f,"completion"),p=m("span","label",g),x=m("strong","",g),b=m("span","",x);L(m("small","",x)," %");let h=m("div","schedule",f),y=$e(h,"remaining"),w=m("span","label",y),S=m("strong","",y),A=$e(h,"eta"),k=t.layer_entity||t.total_layers_entity?dr(f,t.layer_entity,t.total_layers_entity,"Couche","Layer",!0):null,_=m("div","timings",a),E=$e(_,"stage"),u=$e(_,"elapsed"),P=m("div","print-result",a),v=Gs.map(([D,H,oe])=>{let Z=$e(P);return{key:D,fr:H,en:oe,row:Z,label:m("span","label",Z),value:m("strong","result-value",Z)}}),j=t.camera_entity?tl(e.host,i,t.camera_entity):null,z=m("ha-card","temperatures",i),M=m("h3","",z),N=m("div","measures",z),F=Js.filter(([D])=>t[D]).map(([D,H,oe,Z])=>dr(N,t[D],t[Z],H,oe));z.hidden=!F.length,k&&F.push(k);let T=t.ams_humidity_entity||t.ams_tray_entities?.length?nl(i,t.ams_tray_entities??[]):null,I=m("footer","controls",i),V=[["pause","mdi:pause","Pause","Pause"],["stop","mdi:stop","Arrêter","Stop"],["light","mdi:lightbulb-outline","Lumière","Light"]].map(([D,H,oe,Z])=>{let de=D==="light"&&j,le=m("button",`command ${D}`,de?j.tools:I),G=J(H);return le.append(G),{key:D,button:le,icon:G,label:m("span","",le),fr:oe,en:Z}}),W=t.sections?.length?vt(m("ha-card","",i),t.sections,fn):[];return{config:t,card:i,modelPreview:d,name:o,job:c,status:l,camera:j,sections:W,values:f,completion:g,progressLabel:p,percentage:b,remaining:y,remainingLabel:w,time:S,schedule:h,timings:_,eta:A,elapsed:u,stage:E,result:P,resultRows:v,readingsTitle:M,layer:k,rows:F,ams:T,controls:I,actions:V}}function al(e,t,n,i,a,r,s){if(r!=="finish"){e.result.hidden=!0;return}let o=n.states?.[t.end_time_entity],l=cr(o),c=cr(n.states?.[t.start_time_entity]),d=l<=Date.now(),f=Number.isFinite(l)&&!d?null:mr(o,n,i),g=d&&l>=c?Math.round((l-c)/6e4):null,p=wi(n.states?.[t.elapsed_time_entity],i),x=Ae(n,t.filament_weight_entity),b={finish:[f,t.end_time_entity],duration:[p??(g===null?null:"≈ "+pr(g,i)),p===null?t.start_time_entity:t.elapsed_time_entity],weight:[x.numeric?x.text:null,t.filament_weight_entity]};for(let{key:h,fr:y,en:w,row:S,label:A,value:k}of e.resultRows){let[_,E]=b[h];S.hidden=_===null,L(A,a?y:w),L(k,_),s(S,E)}e.result.hidden=e.resultRows.every(({row:h})=>h.hidden)}function rl(e,t,n,i,a,r,s){let o=!t.entity||r!=="idle"&&!ur.has(r),l=k=>n.states?.[t[k]],c=U(l("progress_entity")?.state),d=c===null?null:Math.max(0,Math.min(100,c)),f=wi(l("remaining_time_entity"),i),g=mr(l("end_time_entity"),n,i),p=wi(l("elapsed_time_entity"),i),x=!t.entity||vi.has(r),b=l("stage_entity"),h=o&&e.result.hidden;e.completion.hidden=!h||d===null,e.remaining.hidden=!h||f===null||!x,e.eta.hidden=!h||!g||!x||r==="pause",e.schedule.hidden=e.remaining.hidden&&e.eta.hidden,e.layer&&(e.layer.group.hidden=!o),e.values.hidden=e.completion.hidden&&e.schedule.hidden&&(!e.layer||e.layer.group.hidden),e.elapsed.hidden=!h||p===null;let y=_t(b)?Pe(n,t.stage_entity):"",w=b?.state?.toLowerCase(),S=y===e.status.textContent||(yi[w]??w)===r;e.stage.hidden=!h||!x||!y||S,e.timings.hidden=e.elapsed.hidden&&e.stage.hidden,L(e.progressLabel,a?"Progression":"Progress"),L(e.remainingLabel,a?"Restant":"Remaining");let A="";d!==null&&(A=d===c?Ae(n,t.progress_entity).value:Te(n,d,t.progress_entity)),L(e.percentage,A),L(e.time,f),L(e.eta,(a?"Fin à ":"Ends at ")+(g??"")),L(e.elapsed,(a?"Écoulé ":"Elapsed ")+(p??"")),L(e.stage,y),s(e.completion,t.progress_entity),s(e.remaining,t.remaining_time_entity),s(e.eta,t.end_time_entity),s(e.elapsed,t.elapsed_time_entity),s(e.stage,t.stage_entity)}function ol(e,t,n,i,a,r){let s=n.states?.[t.light_entity],o=r==="pause",l=Ft(n.entities,t.entity),c=p=>t[`${p}_action`]??(l[p]?{action:"perform-action",perform_action:"button.press",target:{entity_id:l[p]}}:void 0),d=c("pause"),f=c("resume"),g=c("stop");typeof g=="string"&&(g={action:g}),Tt(g)&&g.confirmation==null&&(g={...g,confirmation:{text:a?"Arrêter cette impression ?":"Stop this print?"}});for(let{key:p,button:x,icon:b,label:h,fr:y,en:w}of e.actions){let S=p==="pause",A=p==="light",k=S&&o?"resume":p,_=S?o?f:d:A?Zs:g;x.hidden=S?!Tt(d)&&!Tt(f):A?!t.light_entity:!Tt(g);let E=r==="running"||o||!S&&r==="prepare",u=t[`${k}_action`]==null&&l[k],P=u?n.states?.[u]?.state:void 0;if(x.disabled=A?!_t(s):!Tt(_)||!E||!!u&&(!P||P==="unavailable"),A){let v=s?.state==="on";x.setAttribute("aria-pressed",String(v)),x.setAttribute("aria-label",a?y:w),x.title=a?y:w,b.icon=v?"mdi:lightbulb-on":"mdi:lightbulb-outline"}S&&(b.icon=o?"mdi:play":"mdi:pause"),L(h,S&&o?a?"Reprendre":"Resume":a?y:w),se(x,n,i,A?t.light_entity:t.entity,A?{tap_action:_,hold_action:fn}:{tap_action:_})}e.controls.hidden=e.actions.every(({button:p})=>p.hidden||p.parentElement!==e.controls)}function fr(e,t,n,i){let a=xi.get(e);(!a||a.config!==i)&&(a?.camera?.disconnect(),a=il(e,i),xi.set(e,a));let r=n.locale?.language||n.language||"en",s=(n.language||r).startsWith("fr"),o=(p,x)=>{x&&se(p,n,e.host,x,Ys)},l=n.states?.[t.entity]?.state?.toLowerCase()??"unavailable",c=Object.hasOwn(yi,l)?yi[l]:l,d=n.states?.[t.job_entity];L(a.name,t.name||(s?"Imprimante 3D":"3D printer"));let f=Ft(n.entities,t.entity).cover_image;a.modelPreview.icon.icon=t.icon||"mdi:printer-3d",a.modelPreview.update(c==="idle"?void 0:n.states?.[f],f,s,o),a.job.hidden=!_t(d)||c==="idle",L(a.job,d?.state),a.card.dataset.status=c,a.status.hidden=!t.entity;let g=Object.hasOwn(sr,c)&&sr[c][s?0:1];L(a.status,g||Pe(n,t.entity)),o(a.status,t.entity),o(a.job,t.job_entity),a.camera?.connect(),a.camera?.update(n,s),al(a,t,n,r,s,c,o),rl(a,t,n,r,s,c,o),L(a.readingsTitle,s?"Températures":"Temperatures");for(let p of a.rows){let x=s?p.fr:p.en;L(p.label,x);let b=Ae(n,p.id),h=b.numeric?b.value:"—",y=!p.layer&&b.unit?" "+b.unit:"";if(L(p.main,h),L(p.unit,y),p.id&&p.measured.setAttribute("aria-label",x+" "+h+y),o(p.label,p.id??p.targetId),o(p.measured,p.id),p.target){let w=Ae(n,p.targetId),S=U(n.states?.[p.targetId]?.state),A=p.targetId===t.chamber_target_entity&&S===(w.unit==="°F"?32:0);if(p.target.hidden=!p.layer&&(!vi.has(c)||!w.numeric||A),!p.target.hidden){let k=p.layer?w.value:w.text,_=p.layer?s?"Nombre total de couches":"Total layers":x+" · "+(s?"Cible":"Target");L(p.targetValue," / "+k),p.target.setAttribute("aria-label",_+" "+k),p.layer||(p.target.title=(s?"Cible ":"Target ")+k),o(p.target,p.targetId)}}}if(a.ams){let p=Ae(n,t.ams_humidity_entity);a.ams.humidity.hidden=!t.ams_humidity_entity||!p.numeric,L(a.ams.humidity,(s?"Humidité ":"Humidity ")+p.text),o(a.ams.humidity,t.ams_humidity_entity);let x=Ne(n,0);for(let b of a.ams.rows){let h=Qs(n.states?.[b.id]),y=h.active&&vi.has(c);b.row.dataset.kind=h.kind,b.row.toggleAttribute("data-active",!!y),b.swatch.style.setProperty("--spool",h.color??""),L(b.material,h.kind==="empty"?s?"Vide":"Empty":h.material||"—"),b.percent.hidden=h.percent==null,b.weight.hidden=h.weight==null,b.amounts.hidden=b.percent.hidden&&b.weight.hidden,b.percent.hidden||L(b.percent,x.format(h.percent)+" %"),b.weight.hidden||L(b.weight,"≈ "+x.format(h.weight)+" g"),o(b.button,b.id)}}ol(a,t,n,e.host,s,c),wt(a.sections,t,n,e.host)}function gr(e){xi.get(e)?.camera?.disconnect()}var sl=an+yt+`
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
`,hr=new WeakMap,_i=e=>e&&(e.action??e)!=="none";function br(e,t){if(_i(t))return m("button","measure-action",e)}function xr(e,t,n,i,a,r,s){e&&(e.setAttribute("aria-label",[r,s].filter(Boolean).join(" · ")),se(e,t,n,i,{tap_action:a}))}function ll(e,t){let n=m("style");n.textContent=sl;let i=m("ha-card");i.classList.toggle("side-sections",t.sections_position==="side"&&!!t.sections?.length),e.replaceChildren(n,i);let a=m("div","heading",i),r=[t.tap_action,t.hold_action,t.double_tap_action].some(_i),s=m(r?"button":"div","identity",a),o=m("span","icon",s),l=J("mdi:gauge");o.append(l);let c=m("span",null,s),d=m("span","name",c),f=m("span","subtitle",c),g=m(_i(t.badge?.tap_action)?"button":"span","badge",a),p=m("div","gauge-area",i),x=m("div","gauge",p),b=br(p,t.value_tap_action),h=m("div","face",x),{paintDial:y}=nn(h),w=m("div","reading",h),S=m("span","label",w),A=m("div","number",w),k=m("span",null,A),_=m("span","unit",A),E=m("div","bounds",x),u=m("span",null,E),P=m("span",null,E),v=m("dl","measurements",i),j=(t.information??[]).map(M=>{let N=m("div",null,v),F=m("dt","measurement-name",N),T=m("dd","measurement-value",N);return{description:F,value:m("span",null,T),unit:m("span","unit",T),action:br(N,M.tap_action)}});v.hidden=!j.length;let z=vt(i,t.sections??[]);return{config:t,card:i,heading:a,identity:s,icon:o,glyph:l,name:d,subtitle:f,badge:g,gauge:x,paintDial:y,label:S,value:k,unit:_,lower:u,upper:P,gaugeAction:b,measurements:j,sections:z}}function yr(e,t,n){let i=Ae(t,n.entity,n.attribute);L(e.value,i.numeric?i.value:"—");let a=i.numeric?n.unit??i.unit:"";return L(e.unit,a),a}function vr(e,t,n,i){let a=hr.get(e);(!a||a.config!==i)&&(a=ll(e,i),hr.set(e,a));let r=n.states[t.entity],s=r?.attributes.friendly_name??t.entity,o=(n.language||n.locale?.language||"").startsWith("fr"),l=t.name||s||(o?"Jauge":"Gauge"),c=t.label||s||l;a.card.style.setProperty("--tone",ie(t.color)),a.glyph.icon=t.icon||r?.attributes.icon||"mdi:gauge",L(a.name,l),a.name.hidden=t.show_name===!1,L(a.subtitle,t.subtitle),a.subtitle.hidden=!t.subtitle,a.icon.querySelector(".signature-alert-badge")?.remove();let d=we(n,t);d&&a.icon.append(d),a.icon.hidden=t.show_name===!1&&!d,a.identity.hidden=a.name.hidden&&a.subtitle.hidden&&a.icon.hidden,a.identity.localName==="button"&&se(a.identity,n,e.host,t.entity,t);let f=t.badge,g=f?.name||(f?.entity?Pe(n,f.entity):"");L(a.badge,g),a.badge.hidden=!g,a.heading.hidden=a.identity.hidden&&a.badge.hidden,a.badge.style.setProperty("--badge-tone",ie(f?.color,"var(--quiet)")),a.badge.localName==="button"&&se(a.badge,n,e.host,f.entity??t.entity,f);let{min:p=0,max:x=100}=t,b=t.attribute?r?.attributes[t.attribute]:r?.state,h=U(b),y=h===null?null:Math.max(0,Math.min(1,(h-p)/(x-p)));a.paintDial(y||null),L(a.label,c);let w=yr(a,n,t),S=[a.value.textContent,w].filter(Boolean).join(" ");xr(a.gaugeAction,n,e.host,t.entity,t.value_tap_action,c,S);let A=t.unit??(t.attribute?"":r?.attributes.unit_of_measurement??""),k=Ne(n,6),_=E=>[k.format(E),A].filter(Boolean).join(" ");if(L(a.lower,_(p)),L(a.upper,_(x)),h===null)for(let E of["role","aria-label","aria-valuemin","aria-valuemax","aria-valuenow","aria-valuetext"])a.gauge.removeAttribute(E);else a.gauge.setAttribute("role","meter"),a.gauge.setAttribute("aria-label",c),a.gauge.setAttribute("aria-valuemin",p),a.gauge.setAttribute("aria-valuemax",x),a.gauge.setAttribute("aria-valuenow",Math.max(p,Math.min(x,h))),a.gauge.setAttribute("aria-valuetext",S);a.measurements.forEach((E,u)=>{let P=t.information[u],v=P.name||n.states[P.entity]?.attributes.friendly_name||P.entity;L(E.description,v);let j=yr(E,n,P),z=[E.value.textContent,j].filter(Boolean).join(" ");xr(E.action,n,e.host,P.entity,P.tap_action,v,z)}),wt(a.sections,t,n,e.host)}var cl=yt+`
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
`,wr=new WeakMap,_r="mdi:format-list-bulleted";function dl(e,t){let n=m("style");n.textContent=cl;let i=m("ha-card");e.replaceChildren(n,i);let a=m("header","details-heading",i);a.hidden=t.show_name===!1,i.classList.toggle("headingless-details",a.hidden);let r=m("span","details-icon",a),s=J(_r);r.append(s);let o=m("h2","details-name",a),l=vt(i,t.sections??[]);return{config:t,card:i,icon:r,glyph:s,name:o,sections:l}}function kr(e,t,n,i){let a=wr.get(e);(!a||a.config!==i)&&(a=dl(e,i),wr.set(e,a));let r=(n.language||n.locale?.language||"").startsWith("fr");L(a.name,t.name||(r?"Détails":"Details")),a.glyph.icon=t.icon||_r,a.card.style.setProperty("--tone",ie(t.color)),a.icon.querySelector(".signature-alert-badge")?.remove();let s=we(n,t);s&&a.icon.append(s),wt(a.sections,t,n,e.host)}var ul=`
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
`,zr=new WeakMap;function je(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function pl(e){let t=zr.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=ul;let i=je("ha-card","square"),a=je("button","surface"),r=je("div","body"),s=je("span","main-icon"),o=je("div","title"),l=je("button","value"),c=je("span","number"),d=je("span","unit");l.append(c,d);let f=je("button","secondary"),g=je("span","art");g.setAttribute("aria-hidden","true");let p=je("div","footer"),x=je("div","buttons"),b=je("span","alert");p.append(f,x),r.append(s,o,l,g,p),i.append(a,r,b),e.replaceChildren(n,i);let h={card:i,body:r,surface:a,icon:s,title:o,value:l,number:c,unit:d,secondary:f,art:g,buttons:x,alert:b,subViews:new Map};return zr.set(e,h),h}function ml(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:t.entity||e.entity,index:n}]:[])}function fl(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function gl(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function hl(e,t,n,i){let{buttons:a,card:r,subViews:s}=e,o=ml(n),l=o.filter(p=>De(i,p.visibility,p.entity)),c=new Set(l.map(p=>p.index));for(let[p,x]of s)c.has(p)||(x.element.remove(),s.delete(p));let d=null;for(let p of l){let x=s.get(p.index);if(!x){let P=je("button","sub"),v=je("span","sub-icon"),j=je("span","sub-label"),z=je("span","sub-alert");P.append(v,j,z),x={element:P,icon:v,label:j,badge:z},s.set(p.index,x)}let{element:b,icon:h,label:y,badge:w}=x;b.dataset.position=String(p.index+1),b.dataset.pinIndex=String(p.index+1),(b.previousElementSibling!==d||b.parentNode!==a)&&a.insertBefore(b,d?d.nextElementSibling:a.firstElementChild),d=b;let S=i.states?.[p.entity],A=p.type==="switch",k=p.name??S?.attributes?.friendly_name??p.entity??"",_=[];(p.show_name===!0||p.name&&p.show_name!==!1)&&_.push(k),(p.show_state||p.attribute)&&_.push(Ze(i,p.entity,p));let E=_.join(" · ");L(y,E),y.hidden=!E||A,b.setAttribute("aria-label",[k,..._.filter(P=>P!==k)].filter(Boolean).join(" · ")),b.title=b.getAttribute("aria-label"),b.classList.toggle("switch",A),A?(b.setAttribute("role","switch"),b.setAttribute("aria-checked",["on","locked","open"].includes(S?.state)?"true":"false")):(b.removeAttribute("role"),b.removeAttribute("aria-checked")),h.hidden=p.show_icon===!1||A,h.hidden||Oe(h,i,p.entity,{icon:p.icon}),We(b,{...p,color:p.color??n.color},i,p.entity);let u=we(i,n,p.entity?[p.entity]:[]);w.replaceChildren(...u?[u]:[]),se(b,i,t.host,p.entity,gl(p))}a.toggleAttribute("hidden",l.length===0);let f=n.controls==="measure",g=fl(n,o);a.classList.toggle("measure",f),a.classList.toggle("corner",g),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",g&&l.length>0)}var Sr={tap_action:{action:"more-info"}};function Ar(e,t,n){let i=pl(e),{card:a,surface:r,icon:s,title:o,value:l,number:c,unit:d,secondary:f,art:g,alert:p}=i,x=t.entity,b=n.states?.[x],h=t.name??b?.attributes?.friendly_name??x??"",y=Re(n,t.secondary,x),w=y.text.trim()!=="",S=t.state==null?Ae(n,x,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},A=S.unit,k=t.illustration||t.image,_=!1;if(k){let F=Oe(g,n,x,t);_=!!F&&(F.localName==="img"||!!F.querySelector("img"))}g.toggleAttribute("hidden",!_),s.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!k),s.hidden||(Oe(s,n,x,{icon:t.icon}),We(s,t,n,x)),a.classList.toggle("no-icon",s.hidden),a.classList.toggle("illustrated",_),a.classList.toggle("art-centered",_&&t.art_align==="center"),a.classList.toggle("card-action-only",t.card_only_action===!0);let E=U(t.progress_max);a.toggleAttribute("data-progress",E>0),E>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(U(b?.state)??0)*100/E))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",t.auto_height===!0);let u=t.auto_height===!0&&!_&&t.controls!=="measure",P=u&&!s.hidden&&t.icon_position==="bottom_right";a.classList.toggle("compact-header",u&&!P&&t.compact_header===!0),a.classList.toggle("icon-bottom-right",P),a.classList.toggle("value-right",t.value_alignment==="right"),a.classList.toggle("no-hover",t.hover===!1),a.classList.toggle("multiline",t.multiline===!0),a.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",t.center_value_without_secondary===!0&&!w&&!t.auto_height&&!_&&t.controls!=="measure"),a.style.setProperty("--dp-accent",ie(t.color));let v=ie(t.border_color,"");a.style.boxShadow=v?"inset 0 0 0 2px "+v:"",L(o,h),o.toggleAttribute("hidden",t.show_name===!1),o.title!==h&&(o.title=h),L(c,S.value),L(d,A),l.classList.toggle("textual",P&&!S.numeric),l.toggleAttribute("hidden",t.show_state===!1||S.value==="");let j=[S.value,A].filter(Boolean).join(" ");l.title!==j&&(l.title=j);let z=[h,j].filter(Boolean).join(" · ");l.ariaLabel!==z&&(l.ariaLabel=z),l.disabled=t.card_only_action===!0,se(l,n,e.host,x,Sr),f.toggleAttribute("hidden",!w),rt(f,y.text,t.secondary_bold===!0),f.title!==y.text&&(f.title=y.text),f.toggleAttribute("disabled",!y.entity||t.card_only_action===!0),f.style.pointerEvents=y.entity?"":"none",y.entity&&se(f,n,e.host,y.entity,Sr),r.ariaLabel!==h&&(r.ariaLabel=h),se(r,n,e.host,x,t),hl(i,e,t,n);let M=ve(t),N=we(n,t,M);p.classList.toggle("on-icon",!s.hidden),p.replaceChildren(...N?[N]:[]),Ee(a,n,t,M)}var gn=new WeakMap,Be={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},hn=new Set(["off","standby"]),Lr=new Set(["switch","light","input_boolean","fan","remote"]),Cr={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},bl=`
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
`;function bn(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function nt(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function xl(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(Lr.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&nt(t,Be.volume)?"volume":["tv","projector"].includes(i)&&nt(t,Be.turn_on|Be.turn_off)?"power":nt(t,Be.play|Be.pause)?"play_pause":nt(t,Be.volume)?"volume":nt(t,Be.turn_on|Be.turn_off)?"power":"none"}function Nr(e,t,n){if(!bn(t))return;let i=e.entity.split(".")[0],a=hn.has(t.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(Lr.has(i)||i==="media_player"&&nt(t,Be[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&nt(t,Be.volume))return"media_player.volume_set";if(n==="play_pause"){let r=Nt(t.state);if(nt(t,r?Be.pause:Be.play))return r?"media_player.media_pause":"media_player.media_play"}}}function Pr(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!bn(t)||hn.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:Ht(t)}function yl(e,t,n,i,a=Pr(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return Re(e,t.secondary,t.entity).text;if(!bn(n))return Pe(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!hn.has(n.state)&&r.media_title?a?r.media_title+" · "+Ue(a.position):r.media_title:Pe(e,t.entity)}function jr(e){let{hass:t,item:n,entity:i,mode:a}=e.current,r=Pr(n,i,a);r?.ticking?e.stopPlayback??=Kt(e.el,()=>jr(e)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null);let s=yl(t,n,i,a,null),o=r?" · "+Ue(r.position):"";if(e.detail.classList.toggle("with-clock",!!r),e.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),d=" · "+Ue(c);e.clock.dataset.reserve!==d&&(e.clock.dataset.reserve=d)}L(e.detailLabel,s),L(e.clockValue,o);let l=[e.name.textContent,s+o].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}var ki=e=>e==null||e==="none"||e.action==="none";function Er(e,t){let{current:n,host:i}=e,a=Nr(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:t/100}),_e(n.hass,i,n.item.entity,r,t==null?e.command:e.input)}function vl(e){let t=m("article","activity"),n=m("button","main"),i=m("span","art"),a=m("span","copy"),r=m("span","name"),s=m("span","detail"),o=m("span","detail-label",s),l=m("span","detail-clock",s),c=m("span","clock-value",l);a.append(r,s),n.append(i,a);let d=m("button","command"),f=J("mdi:power");d.append(f);let g=m("label","volume"),p=m("input","level"),x=m("output","percentage");p.type="range",p.min=0,p.max=100,p.step=1,x.setAttribute("aria-hidden","true"),g.append(p,x),t.append(n,d,g);let b={el:t,host:e,main:n,art:i,name:r,detail:s,detailLabel:o,clock:l,clockValue:c,command:d,glyph:f,volume:g,input:p,output:x};d.addEventListener("click",()=>Er(b)),p.addEventListener("pointerdown",()=>{clearTimeout(b.reconcile),b.dragging=!0});for(let h of["pointerup","pointercancel","lostpointercapture","blur"])p.addEventListener(h,()=>{b.dragging=!1});return p.addEventListener("input",()=>{x.textContent=p.value+" %"}),p.addEventListener("change",()=>{Er(b,Number(p.value)),clearTimeout(b.reconcile),b.reconcile=setTimeout(()=>{!b.dragging&&b.el.isConnected&&b.serverLevel!=null&&(p.value=String(b.serverLevel),x.textContent=b.serverLevel+" %")},2e3)}),b}function wl(e,t,n,i,a){let r=e.current?.hass,s=e.policyParent!==n||e.policyItem!==t;if(!s&&r&&r.connection===i.connection&&ut(r,i)&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&e.ids.every(g=>r.states?.[g]===i.states?.[g])&&e.alertSensors.every(g=>r.states?.[g]===i.states?.[g]))return;let o=i.states?.[t.entity],l=xl(t,o);e.current={hass:i,item:t,entity:o,mode:l};let c=t.name??o?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",c),e.name.textContent=c,jr(e),e.main.disabled=t.tap_action!=null&&ki(t.tap_action)&&ki(t.hold_action)&&ki(t.double_tap_action),se(e.main,i,e.host,t.entity,t),Oe(e.art,i,t.entity,t),s&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:Et(n.alert_manager,t.alert_manager)},e.alertSensors=Rt(e.policy),e.ids=ve(t));let d=e.alertSensors.map(g=>i.states?.[g]);if(s||e.lang!==a||d.some((g,p)=>e.sources[p]!==g)){let g=we(i,e.policy,e.ids);e.badge?.remove(),g&&e.art.append(g),e.badge=g,e.sources=d,e.lang=a,Ee(e.el,i,e.policy,e.ids)}let f=Nr(t,o,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let g=Nt(o?.state),p=bn(o)&&!hn.has(o.state);e.glyph.icon=l==="power"?"mdi:power":g?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!f;let x=l==="power"?a[p?5:4]:a[g?7:6];e.command.title=x+" · "+c,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(p)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let g=o?.attributes?.volume_level,p=typeof g=="number"&&Number.isFinite(g),x=p?Math.round(Math.max(0,Math.min(1,g))*100):null;e.input.disabled=!f||!p,e.input.setAttribute("aria-label",a[8]+" · "+c);let b=x!==e.serverLevel;e.serverLevel=x,!e.dragging&&b&&(e.input.value=String(x??0),e.output.textContent=p?x+" %":"—")}}function zi(e){let{rail:t,prev:n,next:i}=e,a=t.scrollWidth>e.frame.clientWidth+1,r=Math.abs(t.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=t.scrollWidth-t.clientWidth-1}function Mr(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,o=>{let l=o.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),s=t>0?r.find(o=>o>1):r.findLast(o=>o<-1);n.scrollBy({left:(s??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function _l(e){let t=document.createElement("style");t.textContent=bl;let n=m("div","carousel"),i=m("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=m("button","step"),r=m("button","step"),s=m("div","empty");a.append(J("mdi:chevron-left")),r.append(J("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,s),e.replaceChildren(t,n);let o={root:e,frame:n,rail:i,prev:a,next:r,empty:s,rows:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),o.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",o.onTab,!0),a.addEventListener("click",()=>Mr(o,-1)),r.addEventListener("click",()=>Mr(o,1)),i.addEventListener("scroll",()=>zi(o),{passive:!0}),o.observer=new ResizeObserver(()=>{o.navigationFrame=requestAnimationFrame(()=>zi(o))}),o.observer.observe(i),gn.set(e,o),o}function Tr(e){let t=gn.get(e);if(t){gn.delete(e),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0);for(let n of t.rows.values())clearTimeout(n.reconcile),n.stopPlayback?.();ot(t,!0)}}function Fr(e,t,n){let i=gn.get(e)??_l(e),a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=Cr[a]??Cr.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",t.name??r[0]);let s=new Map;for(let[c,d]of(t.items??[]).entries())typeof d?.entity=="string"&&De(n,d.visibility,d.entity)&&s.set(c,d);for(let[c,d]of i.rows)s.has(c)||(clearTimeout(d.reconcile),d.stopPlayback?.(),i.observer.unobserve(d.el),d.el.remove(),i.rows.delete(c));let o=null;for(let[c,d]of s){let f=i.rows.get(c);f||(f=vl(e.host),f.el.dataset.pinIndex=String(c+1),i.rows.set(c,f),i.observer.observe(f.el),i.rail.insertBefore(f.el,o?o.nextElementSibling:i.rail.firstElementChild)),wl(f,d,t,n,r),o=f.el}i.rail.hidden=!s.size,i.empty.hidden=!!s.size,i.empty.textContent=r[1];let l=!s.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;ot(i,!l),zi(i)}var kl=new Set(["color","icon_color","background","icon"]);function Ir(e,t,n){if(!e?.states||!n&&!e.entity)return null;let i=new Map;for(let[a,r]of Object.entries(e.states)){if(!r||typeof r!="object")continue;let s=Object.entries(r).filter(([o,l])=>kl.has(o)&&typeof l=="string");s.length&&i.set(a,Object.fromEntries(s))}return i.size?{entity:e.entity||n,path:t,states:i}:null}function Or(e,t){let n=!1;for(let i of e){let a=t.states[i.entity]?.state??"unknown",r=i.states.get(a);r!==i.selected&&(i.selected=r,n=!0)}return n}function qr(e,t){for(let{path:n,selected:i}of t)i&&Object.assign(n.reduce((a,r)=>a[r],e),i)}var $r=new WeakMap,xn=new WeakMap,zl=6e4,Sl=1024,Al=new Set(["tap_action","hold_action","double_tap_action","pause_action","resume_action","stop_action","visibility","alert_manager","pin","reactions"]),Cl=e=>typeof e=="string"&&/{[{%#]/.test(e);function Dr(e,t){let n=Ye(e)==="flow",i=[];function a(r,s,o){if(Cl(r))i.push({path:s,template:r,entity:o});else if(r&&typeof r=="object"){let l=n&&s.at(-2)==="slots"?r.primary:null,c=typeof l=="string"&&l.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],d=r.entity||c||o;if(t&&r.state_styles){let f=Ir(r.state_styles,s,d);f&&t.push(f)}for(let[f,g]of Object.entries(r))f!=="entity"&&f!=="state_styles"&&!Al.has(f)&&a(g,[...s,f],d)}}return a(e,[],e.entity),i}function Wr(e,t,n,i=""){let a=$r.get(e);a||$r.set(e,a=new Map);let r=JSON.stringify([t.template,t.entity||"",i]),s=a.get(r);if(!s){let o=xn.get(e)?.get(r);xn.get(e)?.delete(r),s={listeners:new Set,value:o?.expires>Date.now()?o.value:""},a.set(r,s);let l={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(l.variables={entity:t.entity,config:{entity:t.entity}}),s.subscription=Promise.resolve().then(()=>e.subscribeMessage(c=>{if(!s.listeners.size)return;s.received=!c.error;let d=c.error?"":c.result??"";if(d!==s.value){s.value=d;for(let f of s.listeners)f(d)}},l)).catch(()=>{})}return s.listeners.add(n),(s.received||s.value!=="")&&n(s.value),()=>{if(s.listeners.delete(n),!s.listeners.size){if(a.delete(r),s.received){let o=xn.get(e);o||xn.set(e,o=new Map),o.set(r,{value:s.value,expires:Date.now()+zl}),o.size>Sl&&o.delete(o.keys().next().value)}s.subscription.then(o=>o?.()).catch(()=>{})}}}function Br(e,t,n,i,a){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),s=[],o=[];for(let l of t){let c=l.path.slice(0,-1).reduce((x,b)=>x[b],r),d=l.path.at(-1),f=[...new Set(Array.from(l.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),x=>x[1]||x[2]))],g=["secondary","value_secondary"].includes(d)&&f.length===1;if(c[d]=g?{text:"",entity:f[0]}:"",!n?.subscribeMessage)continue;let p=x=>{(g?c[d].text:c[d])!==x&&(c[d]=g?{text:x,entity:f[0]}:x,i())};if(/\b(?:rounded|with_unit)\s*=\s*(?:true|True)\b/.test(l.template)){let x=ve({entity:l.entity,template:l.template}),b,h,y=w=>{let S=JSON.stringify(x.map(A=>w?.[A]?.display_precision));b!==S&&(b=S,h?.(),h=Wr(n,l,p,S))};y(a),o.push(y),s.push(()=>h())}else s.push(Wr(n,l,p))}return{config:r,refreshPrecision:o.length?l=>o.forEach(c=>c(l)):void 0,dispose(){for(let l of s)l()}}}var Rr=`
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
${pt}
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

`;var yn=new WeakMap,Si=new WeakMap,Vr={action:"none"},Hr={action:"more-info"};function El(e,t,n,i){let a=Number(e??t);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):t}function Ml(e){return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0}function Ll(e,t){let n=new URL(t),i=s=>s.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[s,o]of e.entries()){let l=Ml(o);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return s;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=s)}return r}function Ci(e){return((Ye(e)==="navigation"?e.items:e.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?Hr:Vr)}))}function Nl(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function Ai(e){let{page:t,card:n}=e;if(!t)return;let i=0,a=e.floating?n.getBoundingClientRect().height:0;if(a){let s=parseFloat(getComputedStyle(n).insetBlockEnd)||0,o=t.parentElement,l=o?.id==="view"&&parseFloat(getComputedStyle(o).paddingBlockEnd)||0;i=Math.max(0,a+s+12-l)}let r=Si.get(t);if(!r&&i){let s=m("div");s.setAttribute("aria-hidden","true"),s.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:s,bars:new Map},Si.set(t,r)}if(r){if(i?r.bars.set(e,i):r.bars.delete(e),!r.bars.size){r.spacer.remove(),Si.delete(t);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==t&&t.append(r.spacer)}}function Kr(e){if(!e.visible)return;let t=Ll(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let a=e.rows[i.index].control;n===t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function Pl(e){let t=()=>Kr(e),n=["location-changed","popstate","hashchange"];for(let s of n)window.addEventListener(s,t);let{panel:i,page:a}=Nl(e.root.host);e.page=a;let r=()=>{if(i){let s=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",s.left+"px"),e.card.style.setProperty("--panel-width",s.width+"px")}Ai(e)};e.stopRoutes=()=>{for(let s of n)window.removeEventListener(s,t);a&&window.removeEventListener("resize",r),e.floating=!1,Ai(e)},i&&(r(),e.observer=new ResizeObserver(r),e.observer.observe(i),a&&(e.observer.observe(e.card),window.addEventListener("resize",r)))}function jl(e,t,n){let i=m("style");i.textContent=Rr;let a=t==="navigation",r=m("ha-card",a?"structure-nav":"structure-header"),s=m(a?"nav":"div",a?"":n,r),o={root:e,card:r,frame:s,rows:[],layout:t,variant:n};if(!a){let l=m(n==="section"?"h2":"h1","heading",s);o.heading=m("button","",l),o.headingArt=m("span","glyph",o.heading),o.headingText=m("span","label",o.heading),o.headingAlert=m("span","status",o.heading)}return o.group=m("div","group",s),a&&(o.empty=m("span","empty",s)),e.replaceChildren(i,r),yn.set(e,o),a&&Pl(o),o}function Tl(e){let t=m("button","item",e.group),n=m("span","glyph",t),i=m("span","caption",t),a=m("span","status",t);return{control:t,art:n,caption:i,badge:a}}function Fl(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=Qe(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function Ur(e,t,n,i){let a=t.states?.[n],r=i.icon??a?.attributes?.icon,s=i.show_icon!==!1&&!!(r||n);e.hidden=!s,s&&Oe(e,t,n,{icon:r})}function Jr(e,t,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&we(t,{alert_manager:n},a);e.hidden=!r,!r&&e.firstChild&&e.replaceChildren(),r&&e.replaceChildren(r)}function Il(e,t,n,i,a){let{hass:r,root:s,config:o}=e,l=n.entity,c=r.states?.[l],d=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";Fl(e,t,d),t.item=n,t.control.dataset.pinIndex=String(a+1);let f=t.selector?.el||t.control;f.dataset.classes=n.css_class||"",n.feedback_color?f.style.setProperty("--feedback-color",ie(n.feedback_color)):f.style.removeProperty("--feedback-color");for(let h of["start","end"]){let y=n["badge_"+h];y!==void 0&&String(y).trim()?f.setAttribute("data-badge-"+h,String(y).trim()):f.removeAttribute("data-badge-"+h),f.style.setProperty("--badge-"+h,ie(n["badge_"+h+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let h=Date.parse(r.states?.[n.feedback_entity]?.state),y=h+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let w=Number.isFinite(h)&&h<=Date.now()&&y>0;f.toggleAttribute("data-feedback",w),w&&(t.feedbackTimer=setTimeout(()=>f.removeAttribute("data-feedback"),y))}else f.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let g=n.name??c?.attributes?.friendly_name??"",p=n.show_state||n.attribute||d?Ze(r,l,n):"",x=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?g:"",p].filter(Boolean).join(" · ");L(t.caption,x),t.caption.hidden=!x;let b=[g||(i?n.tap_action?.navigation_path:l)||"",p].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",b),t.control.title=b,Ur(t.art,r,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),d&&t.selector.update(r,l,b),!i){We(t.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let h=n.color_thresholds?t.art.style.color:ie(n.background||n.color,"");f.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:h?`color-mix(in srgb, ${h} 16%, var(--surface))`:"",f.style.opacity=n.opacity==null?"":String(El(n.opacity,1,0,1))}d||(se(t.control,r,s.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),Jr(t.badge,r,Et(o.alert_manager,n.alert_manager),l)}function Ol(e){let{hass:t,config:n,card:i}=e,a=e.layout==="navigation";e.itemsConfig!==n&&(e.items=Ci(n),e.itemsConfig=n);let r=e.items,s=[];for(r.forEach((o,l)=>{let c=e.rows[l]??(e.rows[l]=Tl(e)),d=De(t,o.visibility,o.entity||n.entity);d&&Il(e,c,o,a,l),(c.selector?.el||c.control).hidden=!d,d&&s.push({...o,index:l})});e.rows.length>r.length;){let o=e.rows.pop();clearTimeout(o.feedbackTimer),(o.selector?.el||o.control).remove()}if(e.group.hidden=!s.length,e.visible=s,a){e.frame.setAttribute("aria-label",n.name||"Navigation");let o=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",o),i.hidden=!s.length&&!o,e.empty.hidden=!!s.length,!s.length&&o&&L(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let l=!o&&!i.hidden;e.floating!==l&&(e.floating=l,Ai(e)),Kr(e)}else{let o=n.entity,l=n.name??t.states?.[o]?.attributes?.friendly_name??o??"";L(e.headingText,String(l)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(l)),Ur(e.headingArt,t,o,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.dim_unavailable_icon||n.icon_opacity_unavailable!=null)&&We(e.headingArt,{...n,show_background:!1},t,o);let c=n.tap_action??(o?Hr:Vr);e.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,se(e.heading,t,e.root.host,o,{...n,tap_action:c}),Jr(e.headingAlert,t,n.alert_manager,o)}}function Gr(e,t,n,i){let a=i==="header"&&t.variant==="section"?"section":"page",r=yn.get(e);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==e)&&(vn(e),r=jl(e,i,a)),r.config=t,r.hass=n,Ol(r)}var Xr=(e,t,n)=>Gr(e,t,n,"header"),Yr=(e,t,n)=>Gr(e,t,n,"navigation");function vn(e){let t=yn.get(e);if(t){yn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect()}}var wn=new Map,Ei=36e5,ql=24*Ei;function It(e,t,n=0){let i=wn.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},wn.size>=32&&wn.clear(),wn.set(t,i));let a=l=>{let c=i.formatter.formatToParts(l),d=f=>Number(c.find(g=>g.type===f).value);return Date.UTC(d("year"),d("month")-1,d("day"))},r=a(e)+n*ql;if(i.dates.has(r))return i.dates.get(r);let s=(r-36*Ei)/1e3,o=(r+36*Ei)/1e3;for(;s+1<o;){let l=Math.floor((s+o)/2);a(l*1e3)<r?s=l:o=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,o*1e3),o*1e3}var Zr=new WeakMap;function Qr(e,t,n,i=Date.now()){let a=[...new Set(t)].sort();if(!a.length||a.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let r;try{r=It(i,n)}catch{return Promise.resolve(null)}let s=e.connection||e,o=Zr.get(s);o||Zr.set(s,o=new Map);let l=JSON.stringify([e.user?.id,n,r,a]),c=o.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;o.size>=128&&o.delete(o.keys().next().value);let d={at:i,pending:!0},f={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return d.promise=Promise.resolve().then(()=>e.callWS(f)).then(g=>{let p=new Map;for(let x of a){let b=null;for(let h of Array.isArray(g?.[x])?g[x]:[]){let y=new Date(h.start).getTime();y>=r&&y<i&&Number.isFinite(h.change)&&(b=(b??0)+h.change)}p.set(x,b)}return p}).catch(()=>null).finally(()=>{d.pending=!1}),o.set(l,d),d.promise}function Mi(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function kt(e){if(!e)return null;let t=Mi(e.statistic_ids),n=Mi(e.subtract_statistic_ids??[]),i=Mi(e.part_statistic_ids??[]),a=e.operation??"sum",r=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(o=>t.includes(o))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(o=>!t.includes(o)):i.length))return null;let s=[...new Set([...t,...n,...i])];return s.length>16?null:{total:t,subtract:n,part:i,operation:a,ids:s,factor:e.negate===!0?-r:r}}function Li(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((s,o)=>s+t.get(o),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let a=i*e.factor;return Number.isFinite(a)?a:null}var eo=`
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
${pt}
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

`;var Ot=new WeakMap,no=/\*\*(.+?)\*\*/g,ct={action:"more-info"},Ge={action:"none"},Ni=e=>e===!0||e==="true",$l=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),_n=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function St(e,t,n,i,a){let r=i?.tap_action??a;e.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,se(e,t.hass,t.root.host,n,{...i,tap_action:r||Ge})}function io(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:ao(t)?t.entity:t.entity||e.entity,index:n+1}]:[])}function At(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var Wl=Object.keys(it);function ao(e){return Wl.find(t=>At(e,it[t]))}function Dl(e,t){let n=io(e),i=n.filter(f=>De(t,f.visibility,f.entity)),a=!!(e.illustration||e.image);function r(f){let g=it[f],p=i.find(b=>At(b,g)),x=p?.entity;return x&&p?.show_state!==!1?{...p,entity:x,label:"",cls:g}:null}let s=r("temperature_entity"),o=a?null:r("humidity_entity"),l=n.some(f=>At(f,"room-temperature")),d=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:d?[d]:[s,o].filter(Boolean),buttons:i.filter(f=>!ao(f))}}function Bl(e,t){let n=[];if(e.show_state!==!1&&(e.entity||e.state!=null)){let i=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.title&&e.title!==i);n.push({...e,label:a?i:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[i,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||Ni(a.enabled))&&De(t,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function Rl(e,t){let n=e.states[t.entity],i=n?.attributes||{},a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=t.state??(a&&(i.media_title||i.app_name)||Pe(e,t.entity)),s=[a&&(i.media_artist||i.media_series_title),i.source,Re(e,t.secondary,t.entity).text],o=new Set([String(r).trim().toLowerCase()]),l=s.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let d=c.toLowerCase();return!c||o.has(d)?!1:(o.add(d),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function Vl(e){let t=m("style");t.textContent=eo;let n=m("ha-card"),i=m("button","surface",n),a=m("div","body",n),r=m("div","header",a),s=m("div","glyph",r),o=m("div","heading-text",r),l=m("div","name",o),c=m("span","subtitle",o),d=m("span","title-detail",r),f=m("div","metrics",a),g=m("button","detail",a),p=m("div","art",a),x=m("div","art-inner",p),b=m("button","art-trigger",p),h=m("div","badges",r),y=m("div","alert",a),w=m("div","footer",n),S=m("div","commands",w),A=m("div","native",w),k=m("div","progress",n),_=m("span","elapsed",k),E=m("progress","",k),u=m("span","total",k),P={root:e,card:n,surface:i,body:a,header:r,glyph:s,headingText:o,name:l,subtitle:c,titleDetail:d,metrics:f,detail:g,artwork:p,artInner:x,artButton:b,badges:h,alert:y,footer:w,commands:S,native:A,progress:k,elapsed:_,bar:E,total:u,rows:new Map,subs:new Map};return e.replaceChildren(t,n),Ot.set(e,P),P}function ro(e,t,n,i){let a=Ot.get(e);(!a||a.card.parentNode!==e)&&(kn(e),a=Vl(e)),a.config=t,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!t.multiline),r.classList.toggle("no-hover",t.hover===!1),r.style.setProperty("--accent",ie(t.color));let s=ie(t.border_color,"");r.style.boxShadow=s?"inset 0 0 0 2px "+s:"";let o="";Ni(t.color_background)&&(o="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",o||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=ve(t),c=we(n,t,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),Ee(r,n,t,l),St(a.surface,a,t.entity,t,_n(t.entity)?ct:Ge),a.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),a}function oo(e,t,n,i){let{config:a,hass:r}=e;L(e.name,t),L(e.subtitle,i),e.subtitle.hidden=!i,e.headingText.classList.toggle("has-subtitle",!!i),e.headingText.classList.toggle("inline-subtitle",!!i&&a.subtitle_position==="inline"),L(e.titleDetail,a.title_detail??""),e.titleDetail.hidden=!a.title_detail,e.glyph.hidden=!n,n&&(Oe(e.glyph,r,a.entity,{icon:a.icon}),We(e.glyph,a,r,a.entity)),e.header.hidden=!t&&!i&&!n&&e.badges.hidden}function so(e,t,n){let{hass:i,config:a}=e;if(n){let o=Oe(e.artInner,i,a.entity,t);n=o?.dataset.artwork&&o.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let r=U(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let s=n?e.body:e.header;return e.badges.parentNode!==s&&s.append(e.badges),!!n}function Hl(e){let t=m("div","metric"),n=m("div","label",t),i=m("button","value",t),a=m("span","metric-icon",i),r=e.cls==="room-temperature"?m("span","temperature-reading",i):i,s=m("span","number",r),o=m("span","unit",r),l=m("button","detail",t),c=m("div","inline-commands",t);return{el:t,label:n,value:i,glyph:a,number:s,unit:o,detail:l,inline:c}}function Kl(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function to(e,t,n){if(n===null)return{value:"—",unit:""};let[i,a]=t.statistic_ids??[],r=!a&&!t.subtract_statistic_ids?.length&&(t.operation??"sum")==="sum"&&(t.factor??1)===1;return{value:Te(e,n,r?i:void 0,2),unit:t.unit||""}}function zt(e,t,n,i){let{hass:a}=t,r;n.statistics?r=to(a,n.statistics,Li(kt(n.statistics),i)):r=n.state!=null?Kl(n.state,n.unit):Ae(a,n.entity,n.attribute);let s=n.unit??r.unit,o=s;if(n.cls==="room-temperature"){let d=r.text??n.state;s&&(o=typeof d=="string"&&d.startsWith(r.value)&&d.endsWith(s)?d.slice(r.value.length):" "+s),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}L(e.number,r.value),L(e.unit,o),e.unit.hidden=!o;let l=n.tap_action??(_n(n.entity)?ct:Ge);St(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(_n(n.entity)?ct:Ge)},l),e.value.setAttribute("aria-label",[n.label,r.value,s].filter(Boolean).join(" "));let c=Re(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let d=to(a,n.secondary_statistics,Li(kt(n.secondary_statistics),e.secondaryValid?i:null));c.text=[d.value,d.unit].filter(Boolean).join(" ")}rt(e.detail,c.text,t.config.secondary_bold,no),e.detail.hidden=!c.text,St(e.detail,t,c.entity||n.entity,{},c.entity?ct:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function Pi(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),L(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(J(n.icon))),We(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,zt(e,t,n,null);return}let a=kt(n.statistics),r=kt(n.secondary_statistics);if(!a){e.request=null,zt(e,t,n,null);return}let s=n.statistics.time_zone||i.config?.time_zone||"UTC",o=[...new Set([...a.ids,...r?.ids||[]])];e.secondaryValid=!!r&&o.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===s);let l=e.secondaryValid?o:a.ids,c=Date.now(),d;try{d=It(c,s)}catch{e.request=null,zt(e,t,n,null);return}let f=JSON.stringify([i.user?.id,s,d,l]),g=i.connection||i;if((e.statisticsKey!==f||e.connection!==g)&&(e.statisticsKey=f,e.connection=g,e.changes=null,e.request=null),!t.statisticsVisible||document.hidden){zt(e,t,n,e.changes);return}let p=Qr(i,l,s,c);e.request!==p&&(e.request=p,p.then(x=>{if(!(e.request!==p||!e.el.isConnected||Ot.get(t.root)!==t)){if(It(Date.now(),s)!==d){Pi(e,t,e.item);return}e.changes=x,zt(e,t,e.item,x)}})),zt(e,t,n,e.changes)}function Ul(e){let t=[...e.rows.values()].some(i=>kt(i.item?.statistics));if(t===!!e.refreshStatistics)return;if(!t){lo(e);return}e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!(!e.statisticsVisible||document.hidden)){for(let i of e.rows.values())i.item.statistics&&Pi(i,e,i.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics);let n=new IntersectionObserver(i=>{if(e.statisticsObserver!==n)return;let{intersectionRect:a}=i.at(-1),r=a.width>0&&a.height>0;e.statisticsVisible!==r&&(e.statisticsVisible=r,e.refreshStatistics())},{threshold:Number.EPSILON});e.statisticsObserver=n,n.observe(e.card)}function lo(e){clearTimeout(e.statisticsTimer),e.statisticsObserver?.disconnect(),e.statisticsObserver=null,e.statisticsVisible=!1,e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function co(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function uo(e,t){let n=new Set;t.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let s=e.rows.get(r);s||e.rows.set(r,s=Hl(i)),co(e.metrics,s.el,a),Pi(s,e,i)});for(let[i,a]of e.rows)n.has(i)||(a.request=null,a.el.remove(),e.rows.delete(i));Ul(e),e.metrics.hidden=t.length===0}function Jl(e,t){let n=t.type==="select";if(n)return{...Qe(e.root.host),selector:n};let i=m("button","sub"),a=m("span","glyph",i),r=m("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function Gl(e,t,n){let{hass:i}=t,a=e.el,r=i.states[n.entity],s=n.name??r?.attributes.friendly_name??n.entity??"",o=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",s||"Commande"),a.title=s,e.selector){e.update(i,n.entity,s,o,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!$l(r.state):Ni(n.active),c=n.type==="badge"||At(n,"room-status"),d=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",d),d==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let f=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&f.push(s),!c&&(n.show_state||n.attribute)&&f.push(Ze(i,n.entity,n)),L(e.caption,f.join(" ")),e.caption.hidden=!f.length,e.glyph.hidden=n.show_icon===!1,Oe(e.glyph,i,n.entity,{icon:n.icon});let g=l&&r?.attributes?.rgb_color,p=Array.isArray(g)&&g.length===3&&g.every(Number.isFinite)?"rgb("+g.join(",")+")":void 0,x=n.color||p||(l?t.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",ie(x)),We(e.glyph,{...n,color:x,show_background:!c&&n.show_background!==!1},i,n.entity);let b=t.card.classList.contains("room")&&n.entity?.startsWith("light.")&&r?.state==="on";Bt(e.glyph,b&&!!p,i.themes?.darkMode,n.icon_outline_color);let h=d==="switch"?{action:"toggle"}:_n(n.entity)?ct:Ge;St(a,t,n.entity,n,h),o&&(a.disabled=!0),a.dataset.disabled=String(o),o&&se(a,i,t.root.host,n.entity,{tap_action:Ge,hold_action:Ge,double_tap_action:Ge})}function po(e,t,n){let i=new Set,a=new Map;for(let r of t){let s=n(r,a);if(!s)continue;let o=r.index;i.add(o);let l=e.subs.get(o),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=Jl(e,r),e.subs.set(o,l));let d=a.get(s)||0;co(s,l.el,d),Gl(l,e,r),a.set(s,d+1)}for(let[r,s]of e.subs)i.has(r)||(s.el.remove(),e.subs.delete(r));return e.commands.hidden=!a.get(e.commands),e.badges.hidden=!a.get(e.badges),a}function mo(e,t){let n=e.config,i=t?JSON.stringify([n.entity,n.hide]):"";e.controlKey!==i&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=i,t&&(e.nativeControls=Gt(e.native,{entity:n.entity,controls:"media",hide:n.hide},e.root.host))),e.nativeControls?.update(e.hass),t||(e.native.hidden=!0)}function ji(e,t){let n=e.config,a=t&&n.media_layout==="aligned"&&n.media_progress===!0&&e.mediaActive?Ht(e.hass.states[n.entity]):null,r=a?.duration!=null?a:null,s=t?null:U(n.progress?.value);e.progress.hidden=!r&&s===null,e.elapsed.hidden=e.total.hidden=!r,r?(L(e.elapsed,Ue(r.position)),L(e.total,Ue(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",Ue(r.position)+" / "+Ue(r.duration))):s!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,s)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=ie(n.progress?.color,"var(--accent)"),r?.ticking?e.stopPlayback??=Kt(e.progress,()=>ji(e,!0)):e.stopPlayback&&(e.stopPlayback(),e.stopPlayback=null)}function fo(e,t,n){let i=ro(e,t,n,"room"),a=Dl(t,n),r=Math.max(1,Math.min(6,Math.round(U(t.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),so(i,t,a.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0,uo(i,a.metrics);let s=Re(n,t.secondary,t.entity);rt(i.detail,s.text,t.secondary_bold,no),i.detail.hidden=!s.text,St(i.detail,i,s.entity,{},s.entity?ct:Ge);let o=t.room_measures_position==="header"&&!a.illustrated&&!s.text&&!a.metrics.some(f=>f.cls==="state");i.metrics.classList.toggle("in-header",o),i.header.classList.toggle("with-metrics",o);let l=po(i,a.buttons,f=>f.type==="badge"||At(f,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let d=Math.max(0,c-(o?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(s.text?180:156)+d+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,oo(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!a.illustrated&&t.show_icon!==!1),mo(i,!1),ji(i,!1)}function go(e,t,n){let i=ro(e,t,n,"panel"),a=t.entity?.startsWith("media_player."),r=!a&&t.variant==="strip"?"strip":"classic";i.card.classList.add(r),i.card.classList.toggle("room-banner",!a&&t.variant==="room_header"),!a&&r==="classic"&&t.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let s=t,o;if(a){let p=["expanded","aligned"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(p);let x=Rl(n,t);i.mediaActive=x.active;let b=n.states[t.entity]?.attributes.entity_picture,h=p==="classic"||x.active;h?p==="expanded"&&(s={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}}):s={...t,icon:"mdi:speaker",illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!1}};let y=h&&s.illustration?.media_artwork===!0&&typeof b=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(b)&&!/[\x00-\x1f\x7f]/.test(b)?b:"";i.card.classList.toggle("art-tint",!!y),i.card.style.setProperty("--media-image",y?"url("+JSON.stringify(y)+")":"none"),o=[{entity:t.entity,state:x.title,secondary:x.detail,tap_action:t.value_tap_action,slot:1}]}else o=Bl(t,n);let l=!!(s.illustration||s.image);so(i,s,r!=="strip"&&l),i.artButton.hidden=!0,uo(i,o);let c=io(t).filter(p=>De(n,p.visibility,p.entity)),d=a&&c.find(p=>At(p,"signature-media-open"));d&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=d.index,i.artButton.setAttribute("aria-label",d.name||"Détails"),St(i.artButton,i,d.entity,d,ct)):delete i.artButton.dataset.pinIndex,po(i,c,(p,x)=>p===d&&!i.artwork.hidden?null:p.type==="badge"?i.badges:(x.get(i.commands)||0)<3?i.commands:null);let f=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",g=!a&&r==="classic"&&t.variant!=="room_header"?t.subtitle:void 0;oo(i,t.title||(r==="classic"?f:""),!1,g),mo(i,a),ji(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function kn(e){let t=Ot.get(e);if(t){Ot.delete(e),lo(t);for(let n of t.rows.values())n.request=null;t.stopPlayback?.(),t.nativeControls?.dispose()}}function Y(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function xe(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function R(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&Y(i,"class",t),i}function zn(e,t){let n=R("style");n.textContent=t;let i=R("ha-card");return e.replaceChildren(n,i),i}function Sn(e,t,n){let i=new Set(ve(n));for(let s of Object.values(n.local||{})){let o=typeof s=="string"?s:s?.entity;o&&i.add(o)}let a=[...i],r=we(t,n,a);r?(e.badge||(e.badge=R("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(r)):e.badge&&(e.badge.remove(),e.badge=void 0),Ee(e.host,t,n,a)}var An=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en";var ho=`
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
`;var Cn=new WeakMap,Ti=e=>e&&!["unknown","unavailable"].includes(e.state);function Xl(e,t,n,i,a,r=a(i)){let s=Math.floor(i.getTime()/36e5)*36e5,o=e.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(t==="hourly"?c.date.getTime()>=s:a(c.date)>=r)).sort((c,d)=>c.date-d.date).slice(0,n),l=o.flatMap(c=>[U(c.temperature),U(c.templow)]).filter(c=>c!==null);return{records:o,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function Yl(e){let t=zn(e,ho),n=R("div","sw-canvas"),i=R("div","sw-clock"),a=R("time"),r=R("span");i.append(a,r),i.hidden=!0;let s=R("div","sw-current"),o=R("ha-icon","sw-current-icon");o.setAttribute("aria-hidden","true");let l=R("div"),c=R("div","sw-name"),d=R("div","sw-condition");l.append(c,d);let f=R("button","sw-current-temperature");f.type="button";let g=R("span"),p=R("span","sw-current-unit");f.append(g,p),s.append(o,l,f);let x=R("div","sw-current-metrics"),b=R("div","sw-toolbar"),h=R("div","sw-tabs");Y(h,"role","group"),b.appendChild(h);let y=R("div","sw-forecast"),w=R("div","sw-status");Y(w,"role","status");let S=R("div","sw-message"),A=R("ha-icon"),k=R("span");Y(S,"role","status"),Y(A,"aria-hidden","true"),S.append(A,k),S.hidden=!0;let _=R("div","sw-detail");Y(_,"aria-live","polite");let E=R("span","sw-detail-title");_.appendChild(E),n.append(i,s,x,b,y,w,S,_),t.appendChild(n);let u={host:t,canvas:n,current:s,currentIcon:o,name:c,condition:d,temperature:f,temperatureValue:g,temperatureUnit:p,metrics:x,toolbar:b,tabs:h,forecast:y,status:w,detail:_,detailTitle:E,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};u.moreInfo=(j,z)=>{j.stopPropagation(),z&&_e(u.hass,e.host,z,{action:"more-info"},j.currentTarget)},f.addEventListener("click",j=>u.moreInfo(j,u.temperatureEntity)),u.stopSubscription=()=>{let j=u.subscription;j&&(j.active=!1,j.unsubscribe&&Promise.resolve(j.unsubscribe()).catch(()=>{}),u.subscription=null)},u.dispose=()=>{u.disposed=!0,u.stopSubscription(),u.connection?.removeEventListener?.("ready",u.retryForecast),clearTimeout(u.clockTimer),document.removeEventListener("visibilitychange",u.visibility),t.remove()},u.scheduleClock=()=>{if(clearTimeout(u.clockTimer),u.disposed||document.hidden)return;let j=u.layout==="strip"?6e4:36e5;u.clockTimer=setTimeout(()=>{u.render(!0),u.scheduleClock()},j-Date.now()%j+20)},u.visibility=()=>{document.hidden||u.render(!0),u.scheduleClock()},document.addEventListener("visibilitychange",u.visibility),u.retryForecast=()=>{u.phase!=="error"||u.disposed||(u.subscriptionKey=null,u.subscribe(),u.render())},u.subscribe=()=>{u.phase==="error"&&u.weather!==u.failedWeather&&(u.subscriptionKey=null);let j=[u.connection,u.entity,u.period,!!Ti(u.weather),u.types.includes(u.period)];if(u.subscriptionKey&&j.every((M,N)=>M===u.subscriptionKey[N]))return;if(u.stopSubscription(),u.subscriptionKey=j,u.phase=Ti(u.weather)?u.types.includes(u.period)?"loading":"unsupported":"unavailable",u.phase==="unavailable"?u.forecasts={}:u.phase==="unsupported"&&delete u.forecasts[u.period],u.phase!=="loading"||!u.connection?.subscribeMessage){u.phase==="loading"&&(u.phase="unavailable");return}let z=u.subscription={active:!0};u.connection.subscribeMessage(M=>{!z.active||u.disposed||(u.forecasts[u.period]=Array.isArray(M.forecast)?M.forecast:[],u.recordInputs=null,u.phase="ready",u.render(!0))},{type:"weather/subscribe_forecast",forecast_type:u.period,entity_id:u.entity}).then(M=>{z.active?z.unsubscribe=M:Promise.resolve(M()).catch(()=>{})}).catch(()=>{!z.active||u.disposed||(u.forecasts[u.period]=[],u.failedWeather=u.weather,u.phase="error",u.render(!0))})},u.readCurrent=j=>{let z=u.weather,M=Ti(z)?j==="condition"?z.state:z.attributes?.[j]:null,N={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[j],F=z?.attributes?.[N]??(j==="humidity"?"%":"");return{value:j==="condition"?M:U(M),unit:F,entity:u.entity}},u.date=(j,z)=>{let M="date|"+z;return u.formatters.has(M)||u.formatters.set(M,new Intl.DateTimeFormat(z==="key"?"en-CA":u.language,{timeZone:u.timeZone,...z==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:z==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(u.hass.locale?.time_format)?{hourCycle:u.hass.locale.time_format==="12"?"h12":"h23"}:{}}:z==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:z==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),u.formatters.get(M).format(j)},u.conditionName=j=>j?u.hass.localize?.("component.weather.entity_component._.state."+j)||u.labels.conditions[j]||j:u.labels.unavailable;let P={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};u.icon=(j,z)=>{Y(j,"icon","mdi:"+(P[z]||"weather-cloudy")),j.style.color=["sunny","partlycloudy","clear-night"].includes(z)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(z)?"var(--sw-rain)":"var(--sw-cloud)"};let v={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return u.render=(j=!1)=>{if(u.disposed)return;let z=new Date,M=u.layout==="strip"&&u.options.message_entity?u.hass.states[u.options.message_entity]?.state?.trim():"",N=M&&M!=="unknown"&&M!=="unavailable"?M:"",F=[Tn(u.hass,u.entity),N,u.optionsKey,u.weather,u.language,u.numberFormat,u.timeZone,u.hass.locale?.time_format,u.hass.config?.unit_system?.temperature,u.forecasts[u.period],u.period,u.phase,u.selected,Math.floor(z.getTime()/36e5)];if(!j&&u.inputs&&F.length===u.inputs.length&&F.every((O,K)=>O===u.inputs[K]))return;if(u.inputs=F,n.classList.toggle("message-slot",u.layout==="strip"&&!!u.options.message_entity),S.hidden=!N,xe(k,N),N){S.title=N;let K=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(N)?"mdi:cake-variant-outline":"mdi:message-text-outline";A.icon!==K&&(A.icon=K)}i.hidden=u.layout!=="strip",i.hidden||(xe(a,u.date(z,"hour")),a.dateTime=z.toISOString(),xe(r,u.date(z,"shortdate")));let T=u.layout!=="strip"&&(u.options.show_current??u.layout==="summary");if(u.current.hidden=!T,n.style.height=u.layout==="strip"&&Number.isFinite(u.options.strip_height)?u.options.strip_height+"px":"",Y(n,"data-layout",u.layout),Y(n,"aria-label",u.options.name||u.configName||u.labels.weather),T){let O=u.readCurrent("temperature"),K=u.readCurrent("condition");xe(u.name,u.options.name||u.configName||u.weather?.attributes?.friendly_name||u.labels.weather),xe(u.condition,u.conditionName(K.value)),u.icon(u.currentIcon,K.value),xe(u.temperatureValue,O.value===null?"—":Te(u.hass,O.value,O.entity)),xe(u.temperatureUnit,O.value===null?"":O.unit),u.temperatureEntity=O.entity,Y(u.temperature,"aria-label",u.labels.temperature+" · "+u.temperatureValue.textContent+" "+u.temperatureUnit.textContent)}let I=new Set(["humidity","wind_speed"]),V=[...I].join("|");Object.entries(u.metricNodes).forEach(([O,K])=>{K.el.hidden=!T||!I.has(O)});for(let O of I){let K=u.metricNodes[O];if(!K){let Q=R("button","sw-metric");Q.type="button";let ge=R("ha-icon");Y(ge,"icon","mdi:"+v[O]),Y(ge,"aria-hidden","true");let ze=R("span");Q.append(ge,ze),u.metrics.appendChild(Q),K=u.metricNodes[O]={el:Q,value:ze},Q.addEventListener("click",Me=>u.moreInfo(Me,K.entity))}let B=u.readCurrent(O);K.el.hidden=!T||B.value===null,K.entity=B.entity,xe(K.value,typeof B.value=="string"?B.value:(B.value===null?"—":Te(u.hass,B.value,B.entity))+(B.value===null||!B.unit?"":" "+B.unit)),Y(K.el,"aria-label",u.labels[O]+" · "+K.value.textContent),Y(K.el,"title",u.labels[O]),u.metricOrder!==V&&u.metrics.appendChild(K.el)}u.metricOrder=V,u.metrics.hidden=!T||!Object.values(u.metricNodes).some(O=>!O.el.hidden);for(let[O,K]of Object.entries(u.tabNodes))K.hidden=u.layout!=="summary"||!u.types.includes(O);for(let O of u.types){if(!u.tabNodes[O]){let B=R("button","sw-tab");B.type="button",u.tabs.appendChild(B),u.tabNodes[O]=B,B.addEventListener("click",Q=>{Q.stopPropagation(),u.period!==O&&(u.period=O,u.selected=0,u.selectedDate=null,u.subscribe(),u.render(!0))})}let K=u.tabNodes[O];xe(K,u.labels[O]),Y(K,"aria-pressed",u.period===O),K.hidden=u.layout!=="summary"}u.tabs.hidden=u.layout!=="summary"||u.types.length<2,u.toolbar.hidden=u.tabs.hidden,Y(u.tabs,"aria-label",u.labels.forecast);let W=u.weather?.attributes?.temperature_unit||u.hass.config?.unit_system?.temperature||"",D=u.date(z,"key"),H=N?Math.min(u.count,2):u.count,oe=[u.forecasts[u.period],u.period,u.timeZone,H,Math.floor(z.getTime()/36e5),["loading","ready"].includes(u.phase)];if(!u.recordInputs||oe.some((O,K)=>O!==u.recordInputs[K])){let O=oe[5]?u.forecasts[u.period]||[]:[];u.recordCache=Xl(O,u.period,H,z,K=>u.date(K,"key"),D),u.recordInputs=oe}let{records:Z,minimum:de,maximum:le}=u.recordCache;if(u.selectedDate){let O=Z.findIndex(K=>K.datetime===u.selectedDate);u.selected=O<0?0:O}u.selected=Math.min(u.selected,Math.max(0,Z.length-1)),u.selectedDate=Z[u.selected]?.datetime||null,u.records=Z;let G=le-de;if(Z.forEach((O,K)=>{let B=u.entries[K];if(!B){let be=R("button","sw-entry");be.type="button";let pe=R("span","sw-entry-label"),C=R("ha-icon","sw-entry-icon");Y(C,"aria-hidden","true");let q=R("span","sw-high"),ce=R("span","sw-low"),ee=R("span","sw-range"),ye=R("span","sw-range-fill"),Se=R("span","sw-range-point");Y(ee,"aria-hidden","true"),ee.append(ye,Se),be.append(pe,C,q,ce,ee),u.forecast.appendChild(be),B=u.entries[K]={el:be,label:pe,icon:C,high:q,low:ce,range:ee,fill:ye,point:Se},be.addEventListener("click",te=>{te.stopPropagation(),u.selected=K,u.selectedDate=u.records[K]?.datetime,u.render(!0),u.layout==="strip"&&u.moreInfo(te,u.entity)})}let Q=U(O.temperature),ge=U(O.templow),ze=u.date(O.date,"key")===D?u.labels.today:u.date(O.date,"day"),Me=u.period==="hourly"?u.date(O.date,"hour"):ze+(u.period==="twice_daily"?`
`+(O.is_daytime===!1?u.labels.night:u.labels.day):"");xe(B.label,Me),u.icon(B.icon,O.condition),xe(B.high,Q===null?"—":Te(u.hass,Q,u.entity)+"°"),xe(B.low,u.period==="hourly"?"":ge===null?"—":Te(u.hass,ge,u.entity)+"°"),B.low.hidden=u.period==="hourly"&&u.layout!=="ranges",B.el.hidden=!1;let X=Q!==null&&ge!==null&&Q!==ge;B.fill.hidden=!X,B.point.hidden=X||Q===null,B.fill.style.left=(Math.min(Q??0,ge??0)-de)/G*100+"%",B.fill.style.width=Math.abs((Q??0)-(ge??0))/G*100+"%",B.point.style.left=((Q??0)-de)/G*100+"%",Y(B.el,"aria-pressed",K===u.selected),Y(B.el,"aria-label",u.date(O.date,"full")+(u.period==="hourly"?" "+u.date(O.date,"hour"):u.period==="twice_daily"?" "+(O.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(O.condition)+" · "+u.labels.maximum+" "+B.high.textContent+(u.period==="hourly"?"":" · "+u.labels.minimum+" "+B.low.textContent)+" "+W)}),u.entries.slice(Z.length).forEach(O=>{O.el.hidden=!0}),u.forecast.hidden=!Z.length,u.status.hidden=!!Z.length,xe(u.status,u.labels[u.phase]||u.labels.empty),u.detail.hidden=u.layout==="strip"||u.options.show_details===!1||!Z.length,Z.length){let O=Z[u.selected];xe(u.detailTitle,(u.period==="hourly"?u.date(O.date,"hour"):u.date(O.date,"full"))+(u.period==="twice_daily"?" · "+(O.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(O.condition));let K={precipitation_probability:{icon:"water-outline",unit:"%",name:u.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:u.weather?.attributes?.precipitation_unit||"",name:u.labels.precipitation},wind_speed:{icon:"weather-windy",unit:u.weather?.attributes?.wind_speed_unit||"",name:u.labels.wind_speed}};for(let[B,Q]of Object.entries(K)){let ge=u.detailNodes[B];if(!ge){let Me=R("span","sw-detail-metric"),X=R("ha-icon"),be=R("span");Y(X,"icon","mdi:"+Q.icon),Y(X,"aria-hidden","true"),Me.append(X,be),_.appendChild(Me),ge=u.detailNodes[B]={el:Me,value:be}}let ze=U(O[B]);ge.el.hidden=ze===null,xe(ge.value,(ze===null?"—":Te(u.hass,O[B]))+(ze===null||!Q.unit?"":" "+Q.unit)),Y(ge.el,"aria-label",Q.name+" · "+ge.value.textContent),Y(ge.el,"title",Q.name)}}},u}function bo(e){Cn.get(e)?.dispose(),Cn.delete(e)}function xo(e,t,n){let i=Cn.get(e),a=!i;i||(i=Yl(e),Cn.set(e,i));let r=i.layout;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,U(i.options.count)??(i.layout==="strip"?3:6))));let s=An(n),o=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[s,o,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=s,i.numberFormat=o,i.timeZone=l;let d=s.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let f=i.options.entity||t.entity,g=n.connection;(i.entity!==f||i.connection!==g)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=f,i.connection=g,i.period=null,g?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[f];let p=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,x])=>p&x).map(([x])=>x),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),Sn(i,n,t),(a||r!==i.layout)&&i.scheduleClock()}var yo=`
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

`;var En=new WeakMap;function Zl(e,t){let n=U(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function vo(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let a of e){let r=U(a.lu??a.lc),s=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(s)&&(n.length&&n[n.length-1].time>s&&(i=!1),n.push({time:s,value:t(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function Ql(e,t,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:s=null,calmThreshold:o=0}){let l=vo(e?.[i],_=>Zl(_,r)),c=a?vo(e?.[a],U):[],d=Array(16).fill(0),f=Array.from({length:16},()=>Array(4).fill(0)),g=Array(16).fill(0),p=Array(16).fill(null),x=0,b=0,h=t,y=null,w=null,S=0,A=0;for(;h<n;){for(;x<l.length&&l[x].time<=h;)y=l[x++].value;for(;b<c.length&&c[b].time<=h;)w=c[b++].value;let _=Math.min(n,l[x]?.time??n,c[b]?.time??n),E=_-h;if(!a||w!==null&&w>=0){if(a&&w<=o)S+=E;else if(y!==null){let u=Math.round(y/22.5)%16;if(d[u]+=E,A+=E,a&&E>0&&(g[u]+=w*E,p[u]=Math.max(p[u]??w,w),s!==null)){let P=w*s;f[u][P<5?0:P<10?1:P<20?2:3]+=E}}}h=_}let k=A?d.indexOf(Math.max(...d)):null;return{bins:d,speedBins:f,speedTotals:g,speedMaxima:p,wind:A,calm:S,covered:A+S,dominant:k,start:t,end:n}}function ec(e){let t=zn(e,yo),n=R("div","swr-card"),i=R("div","swr-toolbar"),a=R("div","swr-tabs");Y(a,"role","group"),i.append(a);let r=R("div","swr-chart"),s=R("svg","swr-svg",!0);Y(s,"viewBox","0 0 320 320"),Y(s,"role","group");for(let z of[39,79,118]){let M=R("circle","swr-grid",!0);Y(M,"cx",160),Y(M,"cy",160),Y(M,"r",z),s.append(M)}let o=R("path","swr-grid",!0);Y(o,"d","M 160 42 V 278 M 42 160 H 278"),s.append(o);let l=Array.from({length:16},()=>Array.from({length:4},(z,M)=>{let N=R("path","swr-band swr-band-"+M,!0);return Y(N,"aria-hidden",!0),s.append(N),N})),c=Array.from({length:16},()=>{let z=R("path","swr-sector",!0);return Y(z,"role","button"),s.append(z),z}),d=[[160,22],[298,160],[160,298],[22,160]].map(([z,M])=>{let N=R("text","swr-cardinal",!0);return Y(N,"x",z),Y(N,"y",M),s.append(N),N}),f=R("div","swr-tooltip");Y(f,"role","status"),f.hidden=!0,r.append(s,f);let g=R("div","swr-legend");Y(g,"role","img");let p=["< 5","5–10","10–20","≥ 20"].map((z,M)=>{let N=R("div","swr-legend-item"),F=R("span","swr-swatch swr-band-"+M),T=R("span");return Y(F,"aria-hidden",!0),xe(T,z),N.append(F,T),g.append(N),T}),x=R("div","swr-legend-unit");xe(x,"km/h"),g.append(x);let b=R("div","swr-status");Y(b,"role","status");let h=R("div","swr-footer"),y=R("div"),w=R("div","swr-frequency"),S=R("div","swr-calm"),A=R("div","swr-label"),k=R("div","swr-value");y.append(A,k);let _=R("div","swr-label"),E=R("div","swr-value");w.append(_,E);let u=R("div","swr-label"),P=R("div","swr-value");S.append(u,P),h.append(y,w,S),n.append(i,r,g,b,h),t.append(n);let v={host:t,canvas:n,toolbar:i,tabs:a,chart:r,svg:s,sectors:c,bands:l,cardinals:d,tooltip:f,legend:g,legendLabels:p,status:b,footer:h,dominantLabel:A,dominantValue:k,frequencyLabel:_,frequencyValue:E,calm:S,calmLabel:u,calmValue:P,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};v.clearTimer=()=>{clearTimeout(v.timer),v.timer=null},v.active=()=>!v.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let j=v.active();return v.resize=new ResizeObserver(()=>{let z=v.active();j!==z&&(j=z,z?v.load():v.clearTimer())}),v.resize.observe(t),v.schedule=()=>{if(v.clearTimer(),v.active()&&v.directionEntity&&typeof v.hass.callWS=="function"){let z=v.cache.get(v.period),M=v.retryAt||(z?.loadedAt||Date.now())+v.refresh*1e3,N=v.inFlight?v.refresh*1e3:Math.max(1e3,M-Date.now());v.timer=setTimeout(()=>{v.active()&&v.load()},N)}},v.dispose=()=>{v.disposed=!0,v.generation++,v.clearTimer(),v.cache.clear(),v.resize.disconnect(),v.connection?.removeEventListener?.("ready",v.retryHistory),document.removeEventListener("visibilitychange",v.visibility),t.remove()},v.retryHistory=()=>{v.phase!=="error"||v.disposed||(v.retryAt=0,v.load())},v.visibility=()=>{document.hidden?v.clearTimer():v.active()&&v.load()},document.addEventListener("visibilitychange",v.visibility),n.addEventListener("click",z=>{z.stopPropagation()}),r.addEventListener("click",z=>{c.includes(z.target)||(v.selected=null,v.hovered=null,v.render())}),c.forEach((z,M)=>{let N=()=>{v.hovered=null,v.selected=v.selected===M?null:M,v.render()};z.addEventListener("pointerenter",F=>{F.pointerType!=="touch"&&(v.hovered=M,v.render())}),z.addEventListener("pointerleave",()=>{v.hovered=null,v.render()}),z.addEventListener("click",F=>{F.stopPropagation(),N()}),z.addEventListener("keydown",F=>{F.key==="Enter"||F.key===" "?(F.preventDefault(),F.stopPropagation(),N()):F.key==="Escape"&&(v.selected=null,v.hovered=null,v.render())})}),v.load=async()=>{if(v.clearTimer(),!v.active())return;if(!v.directionEntity||typeof v.hass.callWS!="function"){v.phase="configuration",v.render();return}let z=v.period,M=v.cache.get(z);if(M&&Date.now()-M.loadedAt<v.refresh*1e3){v.phase="ready",v.render(),v.schedule();return}if(v.retryAt>Date.now()){v.render(),v.schedule();return}if(v.inFlight){v.schedule();return}let N=++v.generation,F=Date.now(),T=F-z*36e5;v.inFlight=!0,v.phase=M?"ready":"loading",v.render();try{let I=await v.hass.callWS({type:"history/history_during_period",start_time:new Date(T).toISOString(),end_time:new Date(F).toISOString(),entity_ids:[...new Set([v.directionEntity,v.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(v.disposed||N!==v.generation)return;v.cache.set(z,{data:Ql(I,T,F,v),loadedAt:Date.now()}),v.retryAt=0,v.phase="ready"}catch{if(v.disposed||N!==v.generation)return;v.phase="error",v.retryAt=Date.now()+v.refresh*1e3}finally{!v.disposed&&N===v.generation&&(v.inFlight=!1,v.render(),v.schedule())}},v.format=z=>v.number.format(z),v.duration=(z,M=!1)=>{let N=Math.round(z/6e4);return N<60?v.format(N)+" min":v.format(Math.floor(N/60))+" h"+(N%60?" "+(M?v.format(N%60).padStart(2,v.format(0)):v.format(N%60)+" min"):"")},v.sectorPath=(z,M,N=6)=>{let F=(V,W)=>{let D=(W-90)*Math.PI/180;return[160+V*Math.cos(D),160+V*Math.sin(D)].map(H=>H.toFixed(2)).join(" ")},T=z*22.5-9.5,I=z*22.5+9.5;return"M "+F(N,T)+" L "+F(M,T)+" A "+M.toFixed(2)+" "+M.toFixed(2)+" 0 0 1 "+F(M,I)+" L "+F(N,I)+" A "+N.toFixed(2)+" "+N.toFixed(2)+" 0 0 0 "+F(N,T)+" Z"},v.render=()=>{if(v.disposed)return;let z=[v.phase,v.period,v.cache.get(v.period)?.loadedAt,v.selected,v.hovered,v.formatKey,v.inFlight,v.showPeriodButtons].join("|");if(v.renderKey===z)return;v.renderKey=z,i.hidden=!v.showPeriodButtons,xe(A,v.labels.dominant),xe(_,v.labels.frequency),xe(u,v.labels.calmShort),S.hidden=!v.speedEntity,Y(h,"data-has-calm",!!v.speedEntity),Y(a,"aria-label",v.labels.period),Y(s,"aria-label",v.labels.rose),[1,24,168].forEach((V,W)=>{let D=v.tabNodes[W];D||(D=R("button","swr-tab"),D.type="button",a.append(D),v.tabNodes[W]=D,D.addEventListener("click",H=>{H.stopPropagation(),v.period!==V&&(v.period=V,v.selected=null,v.hovered=null,v.generation++,v.inFlight=!1,v.retryAt=0,v.load())})),xe(D,v.labels.tabs[W]),Y(D,"aria-pressed",v.period===V)}),d.forEach((V,W)=>xe(V,v.labels.cardinals[W]));let M=v.cache.get(v.period),N=M?.data,F=v.phase==="ready"&&N?.wind>0;r.hidden=!F,b.hidden=F,f.hidden=!0;let T=F&&v.speedEntity&&v.speedFactor!==null;if(g.hidden=!T,Y(s,"data-speed-bands",!!T),Y(g,"aria-label",v.labels.speedBands),Y(n,"aria-busy",!!v.inFlight),xe(b,v.phase==="ready"?N?.calm>0?v.labels.calm:v.labels.empty:v.labels[v.phase]||v.labels.loading),xe(k,F?v.labels.directions[N.dominant]:v.phase==="ready"&&N?.calm>0?v.labels.calmShort:"—"),xe(E,F?v.format(N.bins[N.dominant]/N.wind*100)+" %":"—"),xe(P,v.speedEntity&&v.phase==="ready"&&N?.covered>0?v.duration(N.calm,!0):"—"),Y(h,"title",N&&v.phase==="ready"?v.labels.coverage+" "+v.duration(N.covered)+" / "+v.duration(N.end-N.start)+(v.speedEntity?" · "+v.labels.calmShort+" "+(N.covered>0?v.duration(N.calm):"—"):""):""),Y(h,"aria-description",h.getAttribute("title")),!F)return;let I=v.formatKey+"|"+v.speedUnit+"|"+!!T;if(v.chartData!==N||v.chartKey!==I){v.chartData=N,v.chartKey=I;let V=Math.max(...N.bins);v.sectorDetails=c.map((W,D)=>{let H=N.bins[D],oe=H/N.wind*100,Z=v.labels.directions[D]+" · "+v.format(oe)+" %",de=v.speedEntity&&H?`
`+v.labels.mean+" : "+v.format(N.speedTotals[D]/H)+(v.speedUnit?" "+v.speedUnit:"")+`
`+v.labels.maximum+" : "+v.format(N.speedMaxima[D])+(v.speedUnit?" "+v.speedUnit:""):"",le=Z+" · "+v.duration(H)+de,G=0,O=K=>Math.sqrt(36+13888*K/V);return l[D].forEach((K,B)=>{let Q=T?N.speedBins[D][B]:0;Y(K,"d",Q?v.sectorPath(D,O(G+Q),O(G)):""),G+=Q}),Y(W,"d",H?v.sectorPath(D,Math.sqrt(36+13888*H/V)):""),Y(W,"tabindex",H?0:-1),Y(W,"aria-hidden",!H),Y(W,"aria-label",le),de?Z+`
`+v.labels.duration+" : "+v.duration(H)+de:le})}c.forEach((V,W)=>{Y(V,"aria-pressed",v.selected===W),(v.hovered??v.selected)===W&&N.bins[W]&&(xe(f,v.sectorDetails[W]),f.hidden=!1)})},v}function wo(e){En.get(e)?.dispose(),En.delete(e)}function _o(e,t,n){let i=En.get(e);i||(i=ec(e),En.set(e,i)),i.hass=n;let a=t,r=t.entity,s=a.speed_entity||null,o=String(n.states[s]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[o.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,d=a.show_period_buttons!==!1,f=[r,s,o].join("|"),g=i.connection!==n.connection;g&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==f||g)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=f,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=s,i.speedUnit=o,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!d&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=d;let p=An(n),x=p.toLowerCase().startsWith("fr"),b=n.locale?.number_format,h=p+"|"+b;i.formatKey!==h&&(i.number=Ne(n,1),i.formatKey=h),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let y=f+"|"+c;i.active()?i.loadKey!==y||!i.timer&&!i.inFlight?(i.loadKey=y,i.load()):i.render():i.clearTimer(),Sn(i,n,t)}var ko=`:host {display:block; min-width:0}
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
`;var Mn=[1,2,3,4,5,6],tc=0;function ue(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function qt(e,t){e.textContent!==t&&(e.textContent=t)}function ke(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&ue(i,"class",t),i}var Fi=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function zo(e,t,n){let i=n/(Fi(e,t)||1);return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i]}function nc(e){let t=e[0],n=e.at(-1),i=`M${t.join(" ")}`;if(e.length===3){let a=e[1],r=Math.min(26,Fi(t,a)*.78,Fi(a,n)*.56),s=zo(a,t,r),o=zo(a,n,r);i+=` L${s.join(" ")} Q${a.join(" ")} ${o.join(" ")}`}return`${i} L${n.join(" ")}`}function ic(e,t){let n=ke("g","sf-edge",!0),i=ke("defs",void 0,!0),a=ke("linearGradient",void 0,!0);ue(a,"id",t+"-light");for(let[c,d]of[["0%","0"],["66%",".88"],["100%","1"]]){let f=ke("stop","sf-reflection-color",!0);ue(f,"offset",c),ue(f,"stop-opacity",d),a.appendChild(f)}let r=ke("mask",void 0,!0);ue(r,"id",t+"-mask"),ue(r,"maskUnits","userSpaceOnUse");for(let[c,d]of[["x",0],["y",0],["width","100%"],["height","100%"]])ue(r,c,d);let s=ke("path","sf-mask-stroke",!0);r.appendChild(s),i.append(a,r);let o=ke("path","sf-line",!0),l=ke("g","sf-reflections",!0);return ue(l,"mask",`url(#${t}-mask)`),n.append(i,o,l),e.appendChild(n),{group:n,line:o,maskStroke:s,pulses:l,gradient:t+"-light",particles:[]}}function So(e){let t=ke("style");t.textContent=ko;let n=ke("ha-card"),i=ke("div","sf-canvas");ue(i,"role","group");let a=ke("svg","sf-wires",!0);ue(a,"aria-hidden",!0),i.append(a),n.append(i),e.replaceChildren(t,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},s="signature-flow-"+ ++tc,o=g=>{g.key==="Tab"&&ue(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",o,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",d=g=>{let p=(g.animation?.currentTime??0)%1e3/1e3;return g.motionDirection<0?1-p:p},f=(g,p)=>{g.animation.currentTime=Math.min((g.motionDirection<0?1-p:p)*1e3,999.9999)};r.updateMotion=g=>{let p=!!(g.direction&&!g.hidden&&g.length&&g.speed),x=r.motionPreference?.matches;if(!p||x){g.particles.forEach(k=>{ue(k.flow,"display","none"),x?(k.animation?.cancel(),k.animation=null):k.animation&&k.animation.playState!=="paused"&&k.animation.pause()});return}if(!c||document.hidden){for(let{animation:k}of g.particles)k&&k.playState!=="paused"&&k.pause();return}let b=Math.min(24,Math.max(8,g.length*.6)),h=Math.min(g.demand,Math.max(1,Math.floor(g.length/(b+12)))),y=g.count!==h||g.spacedLength!==g.length,w=g.particles[0]?.animation?d(g.particles[0]):0;for(;g.particles.length<h;){let k=ke("g","sf-flow",!0),_=ke("rect","sf-reflection",!0);ue(_,"fill",`url(#${g.gradient})`),ue(_,"y",-2.7),ue(_,"height",5.4),ue(_,"rx",2.7),k.appendChild(_),k.style.setProperty("offset-path",g.motion),g.pulses.appendChild(k),g.particles.push({flow:k,reflection:_})}let S=g.direction<0?"reverse":"normal",A=g.speed/g.length;g.particles.forEach((k,_)=>{if(ue(k.flow,"display",_<h?"inline":"none"),_>=h){k.animation&&k.animation.playState!=="paused"&&k.animation.pause();return}ue(k.reflection,"width",b),ue(k.reflection,"x",2.7-b);let E=y||!k.animation?(w+_/h)%1:d(k);k.animation?(k.motionDirection!==g.direction||y)&&(k.motionDirection!==g.direction&&k.animation.effect.updateTiming({direction:S}),k.motionDirection=g.direction,f(k,E)):(k.animation=k.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:S}),k.motionDirection=g.direction,k.rate=null,f(k,E)),k.rate!==A&&(k.animation.updatePlaybackRate(A),k.rate=A),k.animation.playState==="paused"&&k.animation.play()}),g.count=h,g.spacedLength=g.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=g=>{typeof requestAnimationFrame=="function"&&((g===void 0?Mn:[g]).forEach(p=>r.fitTargets.add(p)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let p=[...r.fitTargets].filter(h=>!r.nodes[h].el.hidden),x=p.map(h=>r.nodes[h]);r.fitTargets.clear(),x.forEach(h=>{h.number.style.fontSize=""});let b=x.map(h=>{let y=h.number.getBoundingClientRect().width,w=h.value.parentElement.getBoundingClientRect().width-h.unit.getBoundingClientRect().width-2;return y>w&&w>0?parseFloat(getComputedStyle(h.value).fontSize)*w/y:null});x.forEach((h,y)=>{b[y]!==null&&(h.number.style.fontSize=b[y]+"px")}),r.updateLeftConnections(p)})))},r.updateLeftConnections=(g=[1,2,3])=>{if(!r.center)return;let p=g.filter(w=>[1,2,3].includes(w)&&!r.edges[w].hidden&&(w===2||i.classList.contains("sf-narrow")));if(!p.length)return;let{x,y:b}=r.center,h=i.getBoundingClientRect().left;p.map(w=>{let S=r.nodes[w],A=w===2?b:r.center[w],k=(S.unit.textContent?S.unit:S.number).getBoundingClientRect().right,_=Math.min(x-10,k-h+12);return[w,w===2?[[_,b],[x,b]]:[[_,A],[x,A],[x,b]]]}).forEach(([w,S])=>r.route(w,S))},r.draw=()=>{let g=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",g);let p=i.getBoundingClientRect();if(!p.width||!p.height)return;let x=p.width-(g?8:0);i.classList.toggle("sf-narrow",x<460),i.classList.toggle("sf-small",x<352);let b=E=>{let u=r.nodes[E].el.getBoundingClientRect();return{left:u.left-p.left,right:u.right-p.left,top:u.top-p.top,bottom:u.bottom-p.top,cx:(u.left+u.right)/2-p.left,cy:(u.top+u.bottom)/2-p.top}},h=b(1),y=b(3),w=b(5),S=p.width/2,A=p.height*r.middlePosition/100;r.center={x:S,y:A,1:h.cy,3:y.cy},ue(a,"viewBox","0 0 "+p.width+" "+p.height);let k=r.route=(E,u)=>{let P=r.edges[E],v=nc(u);if(P.line.getAttribute("d")===v)return;let j=P.length&&P.points?.length===u.length&&P.points.slice(1).every((F,T)=>F[0]===u[T+1][0]&&F[1]===u[T+1][1]),z=P.particles[0],M=j&&z?.animation?(1-d(z))*P.length:null;ue(P.line,"d",v),ue(P.maskStroke,"d",v);let N='path("'+v+'")';P.motion=N,P.particles.forEach(F=>F.flow.style.setProperty("offset-path",N)),P.length=P.line.getTotalLength(),P.points=u,M!==null&&P.length&&f(z,Math.max(0,Math.min(1,1-M/P.length))),r.updateMotion(P)},_=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!_&&k(1,[[S,h.bottom],[S,A]]),r.updateLeftConnections(),r.edges[5].hidden||k(5,[[S,A],[w.left,A]]),!r.edges[3].hidden&&!_&&k(3,[[S,y.top],[S,A]]);for(let E of[4,6]){if(r.edges[E].hidden)continue;let u=b(E);if(E===4){let P=r.nodes[E],v=Math.max(0,P.label.getBoundingClientRect().top-p.top-u.top),j=Math.max(P.number.getBoundingClientRect().bottom,P.unit.textContent.trim()?P.unit.getBoundingClientRect().bottom:-1/0,P.secondary.textContent.trim()?P.secondary.getBoundingClientRect().bottom:-1/0)-p.top,z=Math.max(0,u.bottom-j-v);k(E,[[u.cx,u.bottom-z],[u.cx,w.top-z]])}else k(E,[[u.cx,u.top],[u.cx,w.bottom]])}r.fitValues(),ue(r.junction,"cx",S),ue(r.junction,"cy",A)};for(let g of Mn){let p=ke("div","sf-node sf-slot-"+g),x=ke("span","sf-icon"),b=ke("ha-icon");b.setAttribute("aria-hidden","true"),x.appendChild(b),x.appendChild(ke("ha-ripple"));let h=ke("span","sf-content"),y=ke("span","sf-label"),w=ke("span","sf-value"),S=ke("span"),A=ke("span","sf-unit");w.append(S,A);let k=ke("span","sf-secondary");for(let _ of[p,w,k])_.dataset.pinIndex=String(g);h.append(y,w,k),p.append(x,h),i.appendChild(p),r.nodes[g]={el:p,icon:b,label:y,value:w,number:S,unit:A,secondary:k,iconBox:x},r.edges[g]=ic(a,s+"-"+g)}return r.junction=ke("circle","sf-junction",!0),ue(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(g=>{let{intersectionRect:p}=g.at(-1),x=p.width>0&&p.height>0;c!==x&&(c=x,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",o,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(g=>g.particles.forEach(p=>p.animation?.cancel()))},r}var Oi=(e,t,n)=>Math.min(n,Math.max(t,e)),Ln=new WeakMap,Eo=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function ac(e,t){if(typeof e!="string")return;if(Eo.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function Ao(e,t,n,i,a){let r=n[i],s=ac(r,a),o=s&&e.states?.[s],l=typeof r=="string"&&Eo.test(r.trim()),c=i==="primary"?t.primary_unit:void 0,d,f="";if(l){let g=U(o?.state),p=g===null?null:U(g*(U(i==="primary"?t.primary_scale:1)??1));if(p!==null)d=p===g?Ae(e,s).value:Te(e,p,s),f=String(c??o.attributes?.unit_of_measurement??"");else{let x=!o||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(o.state),b=(e.locale?.language||e.language||"").startsWith("fr");d=x?i==="primary"?"—":b?"Indisponible":"Unavailable":o.state}}else{let g=t[i];d=String((g&&typeof g=="object"?g.text:g)??"").trim(),d?f=String(c??""):i==="primary"&&(d="—")}return{entity:s,state:o,direct:l,value:d,unit:f}}function rc(e,t,n,i){let a=n.direct?n.state:void 0,r=U(a?.state),s=U(e.primary_scale)??1,o=r===null?null:U(r*s*(e.invert_flow===!0?-1:1)),l=String(e.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,U(e.deadband)??0),d=e.animate===!1||o===null||Math.abs(o)<=c?0:Math.sign(o),f=(A,k)=>U(e.animation?.[A])??U(t.animation?.[A])??k,g=Oi(Math.floor(f("max_arrows",5)),1,12),p=Math.max(1,f("reference",1e4)),x=l==="kW"?1e3:l==="MW"?1e6:1,b=Math.min(1,Math.abs(o??0)*x/p),h=1+(g-1)*b,y=i===void 0||Math.abs(h-i)>.6?Math.round(h):i,w=Math.max(1,f("speed",24)),S=d?Math.round(w*(1+1.6*Math.sqrt(b))):w;return{direction:d,demand:Oi(y,1,g),speed:S}}function Ii(e,t,n,i,a,r){let s=i?{action:"more-info"}:{action:"none"},o={tap_action:a[r+"tap_action"]??s,hold_action:a[r+"hold_action"]??s,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};se(e,t,n,i,o);let l=Object.values(o).some(c=>(c?.action??c)!=="none");return ue(e,"aria-disabled",!l),ue(e,"tabindex",(o.tap_action.action??o.tap_action)==="none"?-1:0),l}function Co(e,t,n,i){let a=n.alert_manager?.show_badge===!1?null:Vt(t,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==r&&(e.badgeKey=r,e.badge?.remove(),e.badge=a&&we(t,n,i),e.badge&&e.iconBox.append(e.badge))}function Mo(e,t,n,i=t){let a=Ln.get(e);(!a||a.host.parentNode!==e)&&(qi(e),a=So(e),Ln.set(e,a));let r=a.hass,s=a.config===t&&a.original===i&&r&&r.language===n.language&&ut(r,n)&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=t,a.original=i,a.hass=n;let o=t.slots||{},l=b=>!!(o[b]&&o[b].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),d=l(1)||l(4),f=l(3)||l(6),g=d===f?50:d?75:25,p=Oi(U(t.height)??310,280,600),x=!a.drawn||g!==a.middlePosition||p!==a.height;a.middlePosition=g,a.height=p,a.host.style.setProperty("--sf-full-height",p+"px"),ue(a.host,"data-sf-rows",1+Number(d)+Number(f)),a.canvas.style.setProperty("--sf-middle-position",g+"%"),ue(a.canvas,"aria-label",t.name||(c?"Flux":"Flows"));for(let b of Mn){let h=a.nodes[b],y=a.edges[b],w=o[b]||{},S=i.slots?.[b]||w,A=!l(b),k=A||[4,6].includes(b)&&!l(5);if((h.el.hidden!==A||y.hidden!==k)&&(x=!0),h.el.hidden=A,y.hidden=k,ue(y.group,"display",k?"none":"inline"),A){y.wasHidden=!0,a.updateMotion(y);continue}if(s&&h.sourceIds&&h.sourceIds.every((T,I)=>n.states?.[T]===h.sourceStates[I])){Co(h,n,t,h.sourceIds);continue}let _=Ao(n,w,S,"primary",t.entity),E=Ao(n,w,S,"secondary",t.entity),u=E.value+(E.unit?" "+E.unit:""),P=String(w.name??_.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+b),v=ie(w.color,"var(--secondary-text-color, #676767)"),j=w.icon||_.state?.attributes?.icon||"mdi:flash",z=rc(w,t,_,y.demand),M=y.wasHidden!==k||y.direction!==z.direction||y.speed!==z.speed||y.demand!==z.demand;Object.assign(y,z,{wasHidden:k}),h.el.style.getPropertyValue("--sf-color")!==v&&(h.el.style.setProperty("--sf-color",v),y.group.style.setProperty("--sf-color",v)),(h.number.textContent!==_.value||h.unit.textContent!==(_.unit?" "+_.unit:""))&&a.fitValues(b),b===4&&h.secondary.textContent!==u&&(x=!0),qt(h.label,P),qt(h.number,_.value),qt(h.unit,_.unit?" "+_.unit:""),qt(h.secondary,u),ue(h.secondary,"title",u),ue(h.icon,"icon",j),ue(y.group,"data-direction",z.direction),M&&a.updateMotion(y);let N=[...new Set([_.entity,E.entity].filter(Boolean))];h.sourceIds=N,h.sourceStates=N.map(T=>n.states?.[T]),Co(h,n,t,N),ue(h.el,"aria-label",[P,_.value+(_.unit?" "+_.unit:""),u].filter(Boolean).join(" · ")),ue(h.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+P),Ii(h.el,n,e.host,_.entity,w,""),Ii(h.value,n,e.host,_.entity,w,"primary_");let F=Ii(h.secondary,n,e.host,E.entity,w,"secondary_");h.secondary.classList.toggle("sf-detail",!!u&&F),u||ue(h.secondary,"tabindex",-1)}Ee(a.host,n,t,ve(i)),ue(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),x&&a.draw(),a.drawn=!0}function qi(e){Ln.get(e)?.dispose(),Ln.delete(e)}var Ct=new WeakMap,Nn={action:"more-info"},Lo=Xt+ii+`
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
`;function $i(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function Pn(e){let t=Ct.get(e);t&&(Ct.delete(e),t.delegated&&en(e))}function oc(e,t){let n=Ct.get(e);if(n&&n.kind===t)return n;Pn(e);let i=m("style");i.textContent=Lo;let a=m("ha-card","equipment "+t);return e.replaceChildren(i,a),n={kind:t,card:a,root:e},Ct.set(e,n),n}function sc(e,t,n){let i=ve(t);e.badge??=m("span","badge-slot",e.card);let a=we(n,t,i);e.badge.replaceChildren(...a?[a]:[]),Ee(e.card,n,t,i)}function lc(e,t,n){let i=Ct.get(e);if(i?.kind!=="animation"&&(Pn(e),i={kind:"animation",delegated:!0,root:e},Ct.set(e,i)),i.raw!==t){i.raw=t;let a=[...t.sub_buttons??[]];!a.length&&t.entity?.startsWith("switch.")&&a.push({entity:t.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,s)=>{i.animations[s]&&(a[s]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...t,controls:!1,sub_buttons:a}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=jo(n,t)),Qt(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=m("style","",e),i.style.textContent=Lo),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let s=e.querySelector('[data-pin-index="'+(r+1)+'"]');s&&(s.setAttribute("aria-checked",String(a==="hue-animation-stop")),s.disabled=a==="hue-animation-disabled")})}function No(e,t,n){let i=!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||e.entity?.startsWith("scene.")),a=!!e.selection_entity&&!!n?.states?.[e.selection_entity]&&n.states[e.selection_entity].state===(e.name??t?.attributes?.friendly_name)&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on");return{available:i,selected:a}}function cc(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function Po(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function jo(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return Pe(e,n,i);let a=e.states?.[n],r=a?.attributes?.brightness;if(t.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let s=(e.language||e.locale?.language||"").startsWith("fr");return a.state==="off"?s?"Éteinte":"Off":Number.isFinite(r)?Po(a)+" %":s?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?Pe(e,n):e.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function dc(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function To(e,t,n){let i=m("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let a=t==="light"?J("mdi:lightbulb"):null;a&&i.append(a);let r=m("span","name",i),s=t==="light"?m("span","state",i):null;return{button:i,name:r,state:s,icon:a,mode:t}}function Fo(e,t,n,i){let a=i.states?.[n.entity],{available:r,selected:s}=No(n,a,i),o=n.name??a?.attributes?.friendly_name??n.entity??"";L(e.name,o),e.button.disabled=!r,e.button.setAttribute("aria-label",o);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",cc(n.palette)),e.button.setAttribute("aria-pressed",String(s)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:Nn;else{e.state.hidden=n.show_state===!1,L(e.state,jo(i,n));let c=dt(a,!1);e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let d=n.light_reading==="brightness"?a?.state==="on"?ie(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=ie(n.icon_color,c?"rgb("+c.join(",")+")":d),Bt(e.icon,!!c,i.themes?.darkMode),e.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:Nn}se(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function uc(e,t,n,i){e.card.setAttribute("role","group"),e.card.setAttribute("aria-label",n.name??$i(i,"Scènes","Scenes"));let a=n.items??[],r=e.rows??=[];for(;r.length>a.length;)r.pop().button.remove();a.forEach((s,o)=>{let l=r[o];if(!l){l=r[o]=To(e.card,"scene",o+1),l.button.className="scene-choice";let c=m("span","swatch");c.setAttribute("aria-hidden","true"),l.button.prepend(c)}Fo(l,t,{selection_entity:n.selection_entity,selection_light:n.selection_light,tap_action:n.tap_action,double_tap_action:n.double_tap_action,hold_action:n.hold_action??Nn,...s},i)})}function pc(e,t,n){let i=m("div","brightness",e),a=m("div","brightness-header",i),r=m("button","preset-main",a),s=J("mdi:lightbulb");m("span","icon",r).append(s);let o=m("span","name",r),l=m("output","",r),c=m("button","switch",a);c.setAttribute("role","switch"),c.dataset.pinIndex="2",i.classList.toggle("graduated",n);let d=n?et(i,{intervals:20,majorEvery:5,labels:!0}):null,f=d?.input??m("input","solid",i);f.type="range",f.min="0",f.max="100",f.step="1",f.dataset.pinIndex="1";function g(x,b=!1){let h=x==null?"—":x+" %";d?d.paint(x??0,h,b):(b||(f.value=String(x??0)),f.style.setProperty("--brightness",f.value+"%"),f.setAttribute("aria-valuetext",h)),L(l,h)}let p={wrap:i,button:r,name:o,out:l,input:f,icon:s,power:c,paint:g};return c.addEventListener("click",()=>{let x=p.config.entity,b=p.hass.states[x]?.state==="on";_e(p.hass,t,x,{action:"perform-action",perform_action:b?"light.turn_off":"light.turn_on",target:{entity_id:x}},c)}),f.addEventListener("pointerdown",()=>{p.dragging=!0}),f.addEventListener("pointercancel",()=>{p.dragging=!1,Wi(p,t,p.config,p.hass)}),f.addEventListener("input",()=>{g(Number(f.value),!0)}),f.addEventListener("change",()=>{p.dragging=!1;let x=dc(p.config.entity,f.value);!f.disabled&&x&&_e(p.hass,t,p.config.entity,x,f)===!1&&Wi(p,t,p.config,p.hass)}),f.addEventListener("pointerup",()=>{p.dragging=!1}),f.addEventListener("blur",()=>{p.dragging=!1}),p}function Wi(e,t,n,i){e.hass=i,e.config=n;let a=i.states?.[n.entity],r=Po(a),{available:s}=No(n,a,i),o=a?.attributes?.supported_color_modes;e.input.disabled=!s||!String(n.entity).startsWith("light.")||Array.isArray(o)&&o.length>0&&o.every(c=>c==="onoff"||c==="unknown"),e.wrap.style.setProperty("--accent",ie(n.color)),e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let l=n.name??a?.attributes?.friendly_name??n.entity??"";L(e.name,l),e.power.hidden=n.show_power_switch!==!0,e.power.hidden||(e.power.disabled=!n.entity?.startsWith("light.")||!["on","off"].includes(a?.state),e.power.setAttribute("aria-checked",String(a?.state==="on")),e.power.setAttribute("aria-label",$i(i,"Marche/arrêt","Power")+" · "+(a?.attributes?.friendly_name||l))),(!e.dragging||e.input.disabled)&&e.paint(r),e.input.setAttribute("aria-label",$i(i,"Luminosité","Brightness")+" · "+l),se(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??Nn})}function Io(e,t,n){let i=t.mode||"light";if(i==="animation"){lc(e,t,n);return}let a=i==="brightness"&&t.brightness_style==="graduated",r=oc(e,"hue-"+i+(a?" graduated-control":"")),s=e.host;i==="brightness"?(r.control??=pc(r.card,s,a),Wi(r.control,s,t,n)):i==="scene_grid"?uc(r,s,t,n):(r.tile??=To(r.card,i==="scene"?"scene":"light"),Fo(r.tile,s,t,n)),sc(r,t,n)}var jn=new WeakMap,Oo=new WeakMap,qo=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function Di(e){return Array.isArray(e)?e.map(Di):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,Di(e[t])])):e}function mc(e,t,n){let i=new Map;for(let a of Array.isArray(e.rules)?e.rules:[]){if(!a||a.enabled===!1||!qo(a.users,t)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:s,users:o,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let d=JSON.stringify(Di(c));i.has(d)||i.set(d,c)}return i}function Bi(e,t){let n=jn.get(e);n&&(jn.delete(e),n.session?.remove(n,t))}function $o(e){Bi(e,!1)}function Wo(e,t,n){let i=t?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,s=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!a||!s||!qo(i.users,a)){Bi(e,!0);return}let o=jn.get(e);if(o&&o.connection===s&&o.user===a&&o.admin===r&&o.options===i){o.config=t,o.hass=n;return}let l=mc(i,a,r),c=JSON.stringify([...l.keys()]);if(o&&o.connection===s&&o.user===a&&o.admin===r&&o.signature===c){Object.assign(o,{config:t,options:i,hass:n});return}Bi(e,!0);let d={host:e,hass:n,config:t,options:i,user:a,admin:r,connection:s,signature:c};if(jn.set(e,d),!l.size)return;let f=Oo.get(s);f||Oo.set(s,f=new Map);let g=JSON.stringify([a,c]),p=f.get(g);if(!p){let x=e.ownerDocument?.defaultView||window;p=Fa(s,a,[...l.values()],x,()=>{f.get(g)===p&&f.delete(g)}),f.set(g,p)}d.session=p,p.add(d),p.start(d)}var fc={compact:Qt,square:Ar,thermostat:Na,cover:Ya,humidifier:nr,printer:fr,gauge:vr,details:kr,activities:Fr,room:fo,panel:go,header:Xr,navigation:Yr,weather:xo,wind_rose:_o,flow:Mo,hue:Io,schedule:Ja},gc={compact:en,thermostat:Pa,cover:Za,humidifier:ir,printer:gr,activities:Tr,room:kn,panel:kn,header:vn,navigation:vn,weather:bo,wind_rose:wo,flow:qi,hue:Pn,schedule:Ga},hc=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function bc(e,t){let n=["header","navigation"].includes(t)?Ci(e):void 0,i=new Set([...ve(e),...Rt(e,n)]),a=new Set,r=!1;function s(o){if(!(!o||typeof o!="object")){o.condition==="location"&&(r=!0),o.condition==="screen"&&typeof o.media_query=="string"&&a.add(o.media_query);for(let[l,c]of Object.entries(o))["pin","reactions"].includes(l)||(hc(c)?i.add(c):typeof c=="object"&&s(c))}}return s(e),{ids:[...i],queries:a,location:r}}var Ri=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static async getConfigElement(){return await import("./ha-signature-editor.js?v=75ba5ef3ce9727b9"),document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return Zi(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;Qi(t,n),t=Yi(t,n),this._stop(),this._config=t,this._styles=[],this._fields=Dr(t,this._styles),this._watch=bc(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;if(t==="compact"&&this._config?.compact_mode==="metrics")return 2;if(t==="humidifier")return this._config?.light_entity?4:2;if(t==="hue"&&this._config?.mode==="scene_grid")return Math.max(1,Math.ceil((this._config.items?.length??0)/2));if(t==="printer"){let n=this._config??{},{pause:i,resume:a,stop:r}=Ft(this._hass?.entities,n.entity);return 1+(n.camera_entity?4:0)+(n.progress_entity||n.remaining_time_entity||n.end_time_entity||n.layer_entity||n.total_layers_entity||n.stage_entity||n.filament_weight_entity?1:0)+(n.nozzle_entity||n.bed_entity||n.chamber_entity?2:0)+Math.ceil((n.ams_tray_entities?.length??0)/2)+(n.pause_action||n.resume_action||n.stop_action||!n.camera_entity&&n.light_entity||i||a||r?1:0)+(n.sections?.length??0)}return t==="thermostat"?(this._config?.variant==="dial"?4:2)+(this._config?.mode_buttons?.length&&this._config.mode_buttons_position!=="header"?1:0):t==="gauge"?4+(this._config?.sections?.length??0):t==="schedule"?9:t==="details"?1+(this._config?.sections?.length??0):t==="cover"?this._config?.variant==="illustrated"?4:2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return ea(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),$o(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],gc[this.constructor.kind]?.(this.shadowRoot),ci(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){this._stop(),this._connection=t.connection,this._templates=Br(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()},t.entities),this._templateChanged=!0;let o=()=>{this._dirty=!0,this._schedule()};this._listeners.push(sa(this._config,t.connection,o));for(let l of this._watch.queries){let c=matchMedia(l);c.addEventListener("change",o),this._listeners.push(()=>c.removeEventListener("change",o))}}if(!r&&i?.entities!==t.entities&&this._templates.refreshPrecision?.(t.entities),Wa(this,this._config,t),Wo(this,this._config,t),!r&&!a&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&ut(i,t)&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(o=>t.states[o]===i.states[o])&&(n!=="printer"||Object.values(Ft(t.entities,this._renderConfig?.entity)).every(o=>t.states[o]===i.states[o])))return;let s=Or(this._styles,t);(this._templateChanged||s)&&(this._templateChanged=!1,this._renderConfig=this._fields.length||this._styles.length?structuredClone(this._templates.config):this._config,qr(this._renderConfig,this._styles),this._fields.length&&Hn(this._config,this._renderConfig)),this._last=t,fc[n](this.shadowRoot,this._renderConfig,t,this._config)}},Do=window.customCards??=[],Bo=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,a]]of Object.entries(On)){let r=qn(e);customElements.get(r)||customElements.define(r,class extends Ri{static kind=e}),Do.some(s=>s.type===r)||Do.push({type:r,get name(){return"Signature "+(Bo()?t:n)},get description(){return Bo()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
