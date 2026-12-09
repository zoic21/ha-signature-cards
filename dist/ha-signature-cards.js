/*! Signature Cards v6.7.0 | GPL-3.0-only */
function ho(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let a=typeof i=="string"&&e.states?.[i];return a?[i,a.state]:[i]})}function jn(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var fo=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function rt(e){return typeof e?.condition=="string"&&(!fo.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function ot(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:u,...h}=e;return u.length&&(h.weekday=u),h}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:a,...r}=e,o=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=u=>({...r,entity_id:u,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(c)}:c(o)}function go(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function bo(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function In(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let a=t.condition??"state";if(rt(t))return i?i(t):yo(e.connection,t,n);if(["and","or","not"].includes(a)){if(!Array.isArray(t.conditions))return;let o=t.conditions.filter(l=>l?.enabled!==!1).map(l=>In(e,l,n,i));if(a==="and")return go(o);let s=bo(o);return a==="not"&&s!==void 0?!s:s}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(a==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(a==="location"){let o=e.user?.id,s=o&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(t.locations)&&t.locations.includes(s.state)}let r=t.entity??t.entity_id??n;if(a==="state"){if(typeof r!="string")return;let o=e.states?.[r],s=o&&t.attribute?o.attributes?.[t.attribute]:o?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=ho(e,t.state??t.state_not).some(c=>s!=null&&c!=null&&String(s)===String(c));return t.state!=null?l:!l}if(a==="numeric_state"){if(t.above==null&&t.below==null)return;let o=t.below==null?1/0:jn(e,t.below),s=t.above==null?-1/0:jn(e,t.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=e.states?.[l],u=jn(e,t.attribute?c?.attributes?.[t.attribute]:c?.state);return Number.isFinite(u)&&u>s&&u<o})}}function Le(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(a=>In(e,a,n,i)===!0):typeof t=="object"&&In(e,t,n,i)===!0}var Fn=new WeakMap;function yo(e,t,n){return Fn.get(e)?.get(JSON.stringify(ot(t,n)))?.result}function Hi(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=Fn.get(t);i||Fn.set(t,i=new Map);let a=new Set;function r(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(m=>r(m,l));return}if(!rt(s)){r(s.conditions,l);return}let c=ot(s,l),u=JSON.stringify(c);if(a.has(u))return;a.add(u);let h=i.get(u);h||(h={listeners:new Set},i.set(u,h),h.subscription=Promise.resolve().then(()=>t.subscribeMessage(m=>{if(!(typeof m.result!="boolean"||h.result===m.result)){h.result=m.result;for(let p of h.listeners)p()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),h.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(u=>o(u,l));return}let c=s.entity||l;r(s.visibility,c)}for(let s of["sub_buttons","information"])o(e[s],e.entity);return()=>{for(let s of a){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function w(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function R(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function Ze(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var Bn={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},On=e=>"signature-"+e.replaceAll("_","-"),xo=new Map(Object.keys(Bn).map(e=>["custom:"+On(e),e])),ke=e=>xo.get(e?.type),kt={thermostat:"climate",cover:"cover",humidifier:"humidifier"},Qe=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Ki(e,t,n=[],i=[]){let a=t?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(Qe),o=c=>r.find(u=>u.startsWith(c+".")),s=c=>r.find(u=>a[u]?.attributes?.device_class===c),l=(c,u="entity")=>c?{[u]:c}:{};if(kt[e])return l(o(kt[e]));switch(e){case"compact":return l(n.find(Qe)??o("sensor")??r[0]);case"square":case"panel":return l(o("sensor")??r[0]);case"room":return{...l(s("temperature"),"temperature_entity"),...l(s("humidity"),"humidity_entity")};case"activities":{let c=o("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(o("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=s("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(o("light"))}}function qt(e,t=ke(e)){let n=ke(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!Qe(e.entity))throw Error("Signature Cards: invalid entity.");let i=kt[n];if(i&&e.entity&&!e.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="humidifier"&&e.light_entity&&(!Qe(e.light_entity)||!e.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(["thermostat","cover"].includes(n)&&e.automation_entity&&!Qe(e.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(n==="thermostat"){if(e.mode_entity&&!Qe(e.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(e.mode_buttons!=null&&(!Array.isArray(e.mode_buttons)||e.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(e.range){let{entity:a,min:r,max:o,step:s=1,end_value:l}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,o,s].every(Number.isFinite)||s<=0||r>=o||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((o-r)/s)))throw Error("Signature Cards: invalid range control.")}if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(a=>!Qe(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function Ui(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(e)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||e==="activities"||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var Ji={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function U(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(Ji,i)?`var(--${i}-color, ${Ji[i]})`:globalThis.CSS?.supports("color",n)?n:t}function q(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function vo(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,a=>a+a).join("")),t.match(/../g).map(a=>Number.parseInt(a,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}function wo(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=[];for(let o of e.values){let s=q(o?.value),l=vo(o?.color);s!==null&&l&&n.push({at:s,rgb:l})}if(!n.length)return null;n.sort((o,s)=>o.at-s.at);let i=q(t);if(i===null)return"var(--secondary-text-color, #888)";let a=o=>`rgb(${o.join(", ")})`,r=n[0];for(let o of n.slice(1)){if(i<=o.at){if(e.transition==="hard"||i<=r.at)return a(r.rgb);let s=(i-r.at)/(o.at-r.at);return a(r.rgb.map((l,c)=>Math.round(l+s*(o.rgb[c]-l))))}r=o}return a(r.rgb)}function Ne(e,t,n,i){let a=n.states?.[i],r=t.color_thresholds,s=n.states?.[r?.entity||i]?.state,l=wo(r,s),c=U(t.color),u=l||U(t.background||t.color);e.style.color=l||U(t.icon_color,c),e.style.backgroundColor=l&&r.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${u} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let h=!a||["unknown","unavailable"].includes(a.state),m=q(t.icon_opacity);i&&h&&(m=q(t.icon_opacity_unavailable)??m),e.style.opacity=m===null?"":String(Math.max(0,Math.min(1,m)))}function Dt(e){let t=e?.attributes?.supported_color_modes;return Array.isArray(t)&&t.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function st(e,t=!0){let n=e?.attributes?.rgb_color;return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!t||Dt(e))?n:void 0}function Gi(e){let t=i=>i.reduce((a,r,o)=>{let s=r/255,l=s<=.04045?s/12.92:((s+.055)/1.055)**2.4;return a+l*[.2126,.7152,.0722][o]},0),n=t(e);return[255,28].some(i=>{let a=t(e.map(r=>r*.16+i*.84));return(Math.max(n,a)+.05)/(Math.min(n,a)+.05)<3.05})}var _o=/^[a-z0-9_]+\.[a-z0-9_]+$/,ko=/^(entity|entity_id|entities|entity_ids|primary|secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,Ao={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},So={active:"mdi:exclamation",pending:"mdi:clock-outline"},Co={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},Dn="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",Wn=new WeakMap,Xi=new WeakMap,Rn=new WeakMap;function $n(e){return typeof e=="string"&&_o.test(e)}function ue(e){if(!e||typeof e!="object")return[];let t=Wn.get(e);if(t)return t;let n=new Set;function i(r){$n(r)&&n.add(r)}function a(r,o){if(typeof r=="string"){if(ko.test(o)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let s of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(r))for(let s of r)a(s,o);else if(r&&typeof r=="object")for(let[s,l]of Object.entries(r))if(s==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(s)||a(l,s)}return i(e.entity),a(e,""),t=Object.freeze([...n]),Wn.set(e,t),t}function Vn(e,t){let n=e?.sensors?.[t];return $n(n)?n:Ao[t]}function At(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function Wt(e,t){let n=e?.alert_manager,i=ke(e),a=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),r=a?a.map(s=>At(n,s?.alert_manager)):[];(!a||i==="header")&&r.push(n);let o=new Set;for(let s of r)s!==!1&&(o.add(Vn(s,"active")),o.add(Vn(s,"pending")));return[...o]}var Yi={records:new Map,truncated:!1};function Eo(e,t,n){let i=t.states?.[n],a=e.get(n);if(!i)return e.delete(n),Yi;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return e.delete(n),Yi;let o=i.attributes?.alerts_revision;if(o!=null&&a?.revision===o&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let h of l){if(typeof h?.id!="string"||!$n(h.entity_id))continue;let[m,p]=h.id.split(":");if(!m||!p)continue;let x=m==="rule"?null:m,g={id:h.id,pack:x,rule:x?null:p},f=s.get(h.entity_id);f?f.push(g):s.set(h.entity_id,[g])}let c=Number(i.attributes?.alerts_omitted)>0,u={records:s,truncated:c};return e.set(n,{source:i,revision:o,count:r,index:u}),u}function qn(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function zo(e,t,n,i){let a=qn(n?.entities,t);if(a?.exclude===!0)return null;let r=null;for(let l of e){if(Array.isArray(a?.exclude)&&a.exclude.includes(l.pack??l.rule))continue;let c,u;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(a?.packs||{},l.pack))continue;c=qn(n?.packs,l.pack),u=qn(a?.packs,l.pack)}let h=[u,a,c,n];i==="pending"&&h.find(m=>m?.ignore_pending!=null)?.ignore_pending===!0||(!r||l.id<r.record.id)&&(r={record:l,policies:h})}if(!r)return null;let o=Co[i],s=So[i];for(let l of r.policies.reverse()){o=U(l?.colors?.[i],o);let c=l?.icons?.[i];typeof c=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(c)&&(s=c)}return{id:r.record.id,entity:t,state:i,icon:s,color:o}}function Vt(e,t,n=ue(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let a=e.connection||e,r=Xi.get(a);r||Xi.set(a,r=new Map);let o=!1;for(let s of["active","pending"]){let l=Eo(r,e,Vn(i,s));o||=l.truncated;for(let c of n){let u=l.records.get(c);if(!u)continue;let h=zo(u,c,i,s);if(h)return{...h,truncated:o}}}return null}function me(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=Vt(e,t,n);if(!i)return null;let a=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",r),o.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${Dn})`,o.style.boxShadow=`0 0 0 2px ${Dn}`,o.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function xe(e,t,n,i){let a=n?.alert_manager?.color_card===!0?Vt(t,n,i):null,r=Rn.get(e);if(!a){r&&e.style.backgroundColor===r.applied&&(e.style.backgroundColor=r.original),Rn.delete(e);return}let o=r&&e.style.backgroundColor===r.applied?r.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${Dn})`,Rn.set(e,{original:o,applied:e.style.backgroundColor})}function Hn(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(Wn.set(t,Object.freeze([...new Set([...ue(e),...ue(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>Hn(n,t.items?.[i])))}function Pe(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":e.formatEntityAttributeValue?.(i,n)??String(a)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function oe(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function $t(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function Zi(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return oe(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=e,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}function Ie(e,t,n={}){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=e?.themes?.darkMode,o=r==null?null:r?a.image_dark:a.image_light,s=e?.states?.[t]?.attributes.entity_picture,l=a.media_artwork===!0&&$t(s),c=l||$t(o)||$t(a.image)||!i&&!n.icon&&$t(s);if(!c)return Zi(e,t,n);let u=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),h=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),m=r?a.index_dark??a.index:a.index,p=Number(m??0),x=!l&&(u>1||h>1);if(x&&(!Number.isInteger(p)||p<0||p>=h*u||m==="")){let y=document.createElement("span");return y.dataset.artwork="empty",y.setAttribute("aria-hidden","true"),y}let g=document.createElement("img");g.alt="",g.draggable=!1,g.decoding="async";let f=document.createElement("span");if(f.dataset.artwork=x?"atlas":"image",f.setAttribute("aria-hidden","true"),f.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",g.addEventListener("error",()=>f.replaceChildren(Zi(e,t,n)),{once:!0}),x){let y=(_,S)=>S===1?0:Math.max(-50,Math.min(50,Number(_)||0));g.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(g.style,{width:u*100+"%",height:h*100+"%",left:-(p%u*100+y(a.offset_x,u))+"%",top:-(Math.floor(p/u)*100+y(r?a.offset_y_dark??a.offset_y:a.offset_y,h))+"%"})}else g.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return g.src=c,f.append(g),f}function be(e,t,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===t?a:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var Kn=new WeakMap;function ne(e,t,n,i,a={}){let r=Kn.get(e);if(r){Object.assign(r,{hass:t,host:n,entityId:i,config:a});return}let o={hass:t,host:n,entityId:i,config:a};Kn.set(e,o);let s,l,c,u=!1,h=!1,m=f=>{let y=o.config[f+"_action"];return y&&y!=="none"&&y.action!=="none"},p=f=>{e.isConnected&&be(o.hass,o.host,o.entityId,o.config[f+"_action"],e)},x=f=>{for(let y of f.composedPath()){if(y===e)break;if(y?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||Kn.has(y))return!0}return!1},g=()=>{clearTimeout(s),c=null};e.addEventListener("pointerdown",f=>{x(f)||f.button!==0||f.isPrimary===!1||(g(),h=u=!1,c=[f.clientX,f.clientY],m("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,u=!0,p("hold")},500)))}),e.addEventListener("pointermove",f=>{c&&Math.hypot(f.clientX-c[0],f.clientY-c[1])>8&&(h=!0,g())});for(let f of["pointercancel","pointerleave"])e.addEventListener(f,()=>{c&&(h=!0),g()});e.addEventListener("pointerup",g),e.addEventListener("contextmenu",f=>{!x(f)&&m("hold")&&f.preventDefault()}),e.addEventListener("click",f=>{if(!x(f)){if(f.stopPropagation(),u||h){u=h=!1;return}if(!m("double_tap")||f.detail===0){p("tap");return}l!=null?(clearTimeout(l),l=null,p("double_tap")):l=setTimeout(()=>{l=null,p("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",f=>{!x(f)&&!f.repeat&&(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),f.stopPropagation(),p("tap"))}))}var lt=`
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
`,Mo=e=>e;function Lo(e,t=w("button","select-face")){let n=!t.firstChild,i=n?w("span","selector-icon",t):null,a=n?w("span","caption",t):null,r=oe("mdi:chevron-down");r.className="chevron",t.append(r),t.slot="trigger";let o=w("div","sub selector"),s=w("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(t);let l=w("select","selector-fallback",o),c=[],u,h,m,p=[],x;function g(y,_){l.disabled||y===m||!c.includes(y)||e(y,_)}s.addEventListener("wa-select",y=>g(y.detail?.item?.value,t)),l.addEventListener("change",()=>{let y=l.value;l.value=m,g(y,l)});function f({values:y,value:_,label:S,caption:M,glyph:C,disabled:A=!1,optionLabel:z=Mo}){c=y;let d=JSON.stringify(c);if(d!==u||z!==h){for(let N of p)N.remove();p=c.map(N=>{let b=w("ha-dropdown-item");return b.setAttribute("value",N),R(b,z(N)),b}),s.append(...p),l.replaceChildren(...c.map(N=>new Option(z(N),N))),u=d,h=z}m=_,l.value=m;for(let N of p)N.toggleAttribute("selected",N.getAttribute("value")===m);l.disabled=t.disabled=A||!c.length,l.disabled&&s.open&&(s.open=!1),l.setAttribute("aria-label",S),t.setAttribute("aria-label",S),t.title=S,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(R(a,M),C!==x&&(i.replaceChildren(...C?[oe(C)]:[]),x=C),i.hidden=!C)}return{el:o,face:t,chevron:r,select:l,update:f}}function $e(e,t,n){let i,a=Lo((r,o)=>{let{hass:s,id:l,domain:c,media:u}=i;be(s,e,l,{action:"perform-action",perform_action:c+(u?".select_source":".select_option"),target:{entity_id:l},data:u?{source:r}:{option:r}},o)},t);return{...a,update(r,o,s,l=!1,c={}){let u=o?.split(".")[0],h=u==="media_player",m=r.states?.[o],p=m?.attributes?.[h?"source_list":"options"],x=Array.isArray(p)?p:[],g=(h?m?.attributes?.source:m?.state)??"",f=s||m?.attributes?.friendly_name||o||"—",y=n?x.includes(g)?n(g):"—":h?g:m&&Pe(r,o);i={hass:r,id:o,domain:u,media:h},a.update({values:x,value:g,label:f,optionLabel:n,caption:c.show_state===!1?c.name:y||c.name||f,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(u)||["unknown","unavailable"].includes(m?.state)})}}}var No=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function qe(e,t,n,i,a=!1){let r=e.states?.[t],o=n?r?.attributes?.[n]:r?.state,s=q(o),l=s!==null,c=l&&!n?String(r?.attributes?.unit_of_measurement??""):"";if(l&&Number.isInteger(i)&&i>=0&&i<=6){let p=new Intl.NumberFormat(e.locale?.language||e.language,{maximumFractionDigits:i,minimumFractionDigits:a?i:0}).format(s);return{value:p,unit:c,text:c?`${p} ${c}`:p,numeric:l}}let u=String(Pe(e,t,n)??"—"),h=c&&u.endsWith(c)?u.slice(0,-c.length).trimEnd():u,m=c&&!u.endsWith(c)?`${u} ${c}`:u;return{value:h,unit:c,text:m,numeric:l}}function He(e,t,n){let i=qe(e,t,n.attribute,n.precision,n.fixed_precision);return n.numeric_only&&!i.numeric?"—":i.text}function Be(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let r=String(t);return No.test(r)?{text:qe(e,r).text,entity:r}:{text:r}}let i=t.entity||n;return{text:t.text==null?qe(e,i).text:String(t.text),entity:i}}var To=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),Po={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Ht(e){let t=e.entity?.split(".")[0],n=Po[t]||(To.has(t)?"toggle":"none");return e.controls===!1?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":e.controls?e.controls===n?n:"none":n}function Jn(e,t="°C"){if(!Kt(e))return null;let n=e.attributes;return Xn(e,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(t==="°F"?1:.5))}function jo(e,t=!1,n="°C"){let i=e?.attributes||{},a=t?Jn(e,n):Xn(e,e?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function Gn(e){let t=e?.attributes||{};return Xn(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function Xn(e,t,n,i,a){let[r,o,s,l]=[t,n,i,a].map(q);if([r,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(e?.state))return null;let c=u=>Math.min(s,Math.max(o,Number((r+u*l).toFixed(10))));return{value:r,min:o,max:s,step:l,down:c(-1),up:c(1)}}function Kt(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function St(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function ct(e,t){e.setAttribute("aria-label",t),e.title=t}function Un(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function Oe(e,t){return!!((e?.attributes?.supported_features||0)&t)}function Ut(e,t,n){let i=t.entity,a=i?.split(".")[0],r=Ht(t),o=[],s,l,c,u,h,m=()=>be(s,n,i,{action:"more-info"}),p=(f,y={})=>be(s,n,i,{action:"perform-action",perform_action:`${a}.${f}`,target:{entity_id:i},data:y}),x=f=>{s=f,l=s.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let y of o)y();e.hidden=![...e.children].some(y=>!y.hidden)};function g(f,y,_,S,M,C){let A=Un(e);return A.append(oe(f)),A.addEventListener("click",S),o.push(()=>{ct(A,St(s,y,_)),A.hidden=C?!C():!1,A.disabled=c||(M?!M():!1)}),A}if(r==="toggle"){let f=Un(e,"switch");f.setAttribute("role","switch"),f.addEventListener("click",()=>be(s,n,i,{action:"toggle"})),o.push(()=>{ct(f,l?.attributes?.friendly_name||t.name||i),f.setAttribute("aria-checked",String(l?.state==="on")),f.disabled=c})}else if(["number","climate","humidity"].includes(r)){let M=function(z){if(u||!h||h[z]===h.value)return;u={before:h.value,timer:setTimeout(()=>{u=void 0,x(s)},5e3)};let d=h[z];x(s),p(`set_${_}`,{[_]:d})},f=r==="climate",y=r==="humidity",_=f?"temperature":y?"humidity":"value",S=()=>y?"%":f?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{h=y?Gn(l):jo(l,f,S()),u&&u.before!==h?.value&&(clearTimeout(u.timer),u=void 0)});let C=()=>y?l?.attributes?.humidity!=null:!f||Kt(l);g("mdi:minus","Diminuer","Decrease",()=>M("down"),()=>h&&h.down!==h.value&&!u,C);let A=Un(e);A.addEventListener("click",m),o.push(()=>{A.hidden=!C();let z=h?.value;A.textContent=z==null?"—":`${new Intl.NumberFormat(s.locale?.language||s.language,{maximumFractionDigits:10}).format(z)}${S()?` ${S()}`:""}`,ct(A,`${St(s,"Détails","Details")} · ${A.textContent}`)}),g("mdi:plus","Augmenter","Increase",()=>M("up"),()=>h&&h.up!==h.value&&!u,C)}else if(r==="cover"){let y=function(_){if(l?.attributes?.assumed_state)return!0;let S=q(l?.attributes?.current_position);return _?l?.state!=="opening"&&(S===null?l?.state!=="open":S<100):l?.state!=="closing"&&(S===null?l?.state!=="closed":S>0)},f=_=>Oe(l,_);g("mdi:chevron-up","Ouvrir","Open",()=>p("open_cover"),()=>y(!0),()=>f(1)),g("mdi:stop","Arrêter","Stop",()=>p("stop_cover"),null,()=>f(8)),g("mdi:chevron-down","Fermer","Close",()=>p("close_cover"),()=>y(!1),()=>f(2))}else if(r==="media"){let f=()=>l?.state==="playing",y=()=>["off","standby"].includes(l?.state),_=t.hide||{},S=()=>y()?"turn_on":"turn_off";g("mdi:power","Marche / arrêt","Power",()=>p(S()),null,()=>!_.power_button&&Oe(l,y()?128:256)),g("mdi:skip-previous","Précédent","Previous",()=>p("media_previous_track"),()=>!y(),()=>!_.previous_button&&Oe(l,16)),g("mdi:skip-next","Suivant","Next",()=>p("media_next_track"),()=>!y(),()=>!_.next_button&&Oe(l,32));let M=()=>f()?Oe(l,1)?"media_pause":"media_stop":"media_play",C=g("mdi:play","Lecture","Play",()=>p(M()),()=>!y(),()=>!_.play_pause_button&&Oe(l,f()?4097:16384));o.push(()=>{let N=M(),b={media_pause:"pause",media_stop:"stop",media_play:"play"}[N];C.firstChild.icon=`mdi:${b}`;let T=N==="media_stop"?St(s,"Arrêter","Stop"):f()?"Pause":St(s,"Lecture","Play");ct(C,T)});let A=g("mdi:volume-high","Couper le son","Mute",()=>p("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!y(),()=>!_.volume_button&&Oe(l,8));o.push(()=>{let N=l?.attributes?.is_volume_muted===!0;A.firstChild.icon=N?"mdi:volume-off":"mdi:volume-high",A.setAttribute("aria-pressed",String(N)),N&&ct(A,St(s,"Rétablir le son","Unmute"))});let z=()=>!_.volume_button&&Oe(l,1024)&&!Oe(l,4);g("mdi:volume-minus","Baisser le volume","Volume down",()=>p("volume_down"),()=>!y(),z),g("mdi:volume-plus","Monter le volume","Volume up",()=>p("volume_up"),()=>!y(),z);let d=document.createElement("input");d.type="range",d.min="0",d.max="100",d.step="1",e.append(d),d.addEventListener("change",()=>{p("volume_set",{volume_level:Number(d.value)/100})===!1&&(d.value=String(Math.round((q(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let N=q(l?.attributes?.volume_level);d.hidden=_.volume_button===!0||!Oe(l,4),d.disabled=c||y()||N===null,d.matches(":active")||(d.value=String(Math.round((N??0)*100))),ct(d,"Volume"),d.setAttribute("aria-valuetext",`${d.value} %`)})}else if(r==="select"){let f=$e(n);e.append(f.el),o.push(()=>f.update(s,i,t.name,c,{...t,show_state:!0}))}return{update:x,dispose(){clearTimeout(u?.timer)}}}function Qi(e,t,n){let{entity:i,min:a,max:r,step:o=1,end_value:s,unit:l=""}=t,c=w("div","range",e),u=U(t.color,"");u&&c.style.setProperty("--range-accent",u);let h=w("output","range-value",c),m=w("input","range-input",c),p=w("span","range-error",c);p.hidden=!0,p.setAttribute("role","alert"),m.type="range",m.min=a,m.max=s==null?r:r+o,m.step=o;let x,g,f=!1,y;function _(C){let A=C==null?"—":C===s?s:[C,l].filter(z=>z!=="").join(" ");c.style.setProperty("--range-fill",(Number(m.value)-a)/(Number(m.max)-a)*100+"%"),R(h,A),m.setAttribute("aria-valuetext",A)}let S=()=>s!=null&&Number(m.value)>r?s:m.value;function M(C){x=C;let A=x.states?.[i],z=A?.state;if(g!==void 0&&z===g&&(clearTimeout(y),g=void 0),m.disabled=!A||["unknown","unavailable"].includes(z)||g!==void 0,m.setAttribute("aria-label",t.label||A?.attributes?.friendly_name||i),g!==void 0||f)return;let d=z!=null&&z!==""&&Number.isFinite(Number(z));m.value=s!=null&&z===s?m.max:d?Math.min(Number(z),r):a,_(s!=null&&z===s||d?z:null)}m.addEventListener("input",()=>{f=!0,p.hidden=!0,_(S())});for(let C of["blur","pointercancel"])m.addEventListener(C,()=>{f=!1,M(x)});return m.addEventListener("change",()=>{f=!1;let C=S();if(C===x.states[i]?.state){M(x);return}let A=i.split(".")[0];if(be(x,n,i,{action:"perform-action",perform_action:A+".set_value",target:{entity_id:i},data:{value:A==="input_text"?C:Number(C)}},m)===!1){M(x);return}g=C,m.disabled=!0,y=setTimeout(()=>{g=void 0,R(p,(x.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),p.hidden=!1,M(x)},8e3)}),{update:M,dispose(){clearTimeout(y)}}}var Jt=`
:host { display:block; min-width:0; container-type:inline-size; }
* { box-sizing:border-box; }
:host([hidden]),[hidden] { display:none !important; }
ha-card {
  --radius:var(--signature-card-border-radius,22px);
  --inner-radius:max(0px,calc(var(--radius) - 1px));
  --surface:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));
  --command:var(--signature-control-background,color-mix(in srgb,var(--primary-text-color,#202124) 5%,var(--surface)));
  --pill:max(0px,calc(var(--radius) - 10px));
  display:flex; flex-wrap:wrap; align-items:center; gap:4px; position:relative; isolation:isolate;
  min-width:0; min-height:56px; padding:5px 9px; border-radius:var(--radius);
  background:var(--surface); color:var(--primary-text-color,#202124);
  border:1px solid var(--signature-card-border-color,color-mix(in srgb,currentColor 5%,transparent));
  box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0 / 6%)));
  font-family:var(--signature-font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif);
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
@media (hover:hover) { .no-hover .main:hover { background:transparent; } ha-card:not(.no-hover) .main:hover { background:color-mix(in srgb,currentColor calc(var(--signature-card-hover-opacity,.03)*100%),transparent); } }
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
${lt}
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
.subs-columns .sub { min-height:44px;padding-inline:2px }
.controls-stacked[data-control-kind=number]:has(.subs[hidden]) { display:grid;grid-template-columns:minmax(0,1fr);align-content:space-between;min-height:84px;padding:10px 10px 6px }
.controls-stacked[data-control-kind=number] .controls { display:grid;grid-template-columns:minmax(26px,1fr) max-content minmax(26px,1fr);width:100%;margin:0 }
.controls-stacked[data-control-kind=number] .control:nth-child(2) { font-size:clamp(14px,11cqi,var(--signature-compact-value-font-size,20px)) }
@container (max-width: 154px) { .controls-stacked[data-control-kind=number]:has(.subs[hidden]) { padding-inline:5px } }
@container (max-width: 360px) {
  .subs-responsive .identity { flex-basis:100% }
  .subs-responsive .subs { flex:1 0 100%;margin-inline:0;justify-content:flex-start }
}


.sub { border:1px solid var(--sub-border,transparent) }
.sub:has(.sub-detail),.select-face:has(.sub-detail) { flex-direction:column;gap:2px;white-space:normal }
.sub-detail { color:var(--secondary-text-color);font-size:var(--signature-caption-font-size,12px);line-height:1.15 }
.subs-columns .select-face,.subs-columns .selector-dropdown { width:100%;height:100% }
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
.has-range .lane:first-child:not([hidden]) { display:flex;justify-content:flex-end }
.has-range .range-input::-webkit-slider-runnable-track { height:6px;border-radius:6px;background:linear-gradient(to right,currentColor var(--range-fill),var(--divider-color) var(--range-fill)) }
.has-range .range-input::-webkit-slider-thumb { appearance:none;width:20px;height:20px;margin-top:-7px;border-radius:50%;background:var(--signature-switch-thumb-color,#fff);box-shadow:0 1px 5px #0003 }
.has-range .range-input::-moz-range-track { height:6px;border-radius:6px;background:var(--divider-color) }
.has-range .range-input::-moz-range-progress { height:6px;border-radius:6px;background:currentColor }
.has-range .range-input::-moz-range-thumb { width:20px;height:20px;border:0;border-radius:50%;background:var(--signature-switch-thumb-color,#fff);box-shadow:0 1px 5px #0003 }
`;var Xt=new WeakMap,Gt={action:"more-info"},ea={action:"none"},Io=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function Fo(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:r||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&Io.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function Bo(e,t){let{fill:n,entity:i}=t;if(!n||n.enabled===!1||!["none","toggle"].includes(Ht(t)))return null;let a=e.states?.[i],r=q(a?.state),o=n.reference_entity&&e.states?.[n.reference_entity],s=q(n.reference_entity?o?.state:n.max);return n.reference_entity&&(a?.attributes?.unit_of_measurement??"")!==(o?.attributes?.unit_of_measurement??"")||r===null||s===null||s<=0?null:Math.min(100,Math.max(0,r/s*100))}function Oo(e,t,n){if(!n||!t.includes("**")){R(e,t);return}if(e.dataset.boldText===t&&e.querySelector("strong"))return;e.dataset.boldText=t;let i=t.split(/(\*\*[^*]+\*\*)/g);e.replaceChildren(...i.map(a=>{if(!a.startsWith("**")||!a.endsWith("**"))return document.createTextNode(a);let r=w("strong");return r.textContent=a.slice(2,-2),r}))}function Ro(e,t,n,i,a,r){let o=n.entity||a.entity;if(n.type==="select"){let x=$e(i);return e.append(x.el),x.el.dataset.pinIndex=String(r+1),x.el.dataset.classes=n.css_class||"",Number.isFinite(n.width)&&(x.el.style.maxWidth=n.width+"px"),x.el.classList.toggle("flat",n.show_background===!1),n.subtitle&&R(w("span","sub-detail",x.face),n.subtitle),g=>{x.el.hidden=!Le(g,n.visibility,o),x.update(g,o,n.name,!1,n)}}let s=n.type==="mode_badge"&&a.show_icon!==!1,l=n.type==="switch",c=w("button",s?"mode-badge":l?"switch":"sub",s?t:e);c.dataset.classes=n.css_class||"",c.dataset.pinIndex=String(r+1),Number.isFinite(n.width)&&(c.style.width=n.width+"px");let u=!l&&!s&&n.show_icon!==!1&&(n.icon||n.image||n.illustration||n.show_icon===!0||!n.show_state&&!n.name)?w("span","sub-icon",c):null,h=l?null:w("span","caption",c),m=!l&&!s&&n.subtitle?w("span","sub-detail",c):null;m&&R(m,n.subtitle);let p;return c.classList.toggle("flat",!!n&&(n.show_background===!1||n.color_thresholds?.background===!1)),l&&c.setAttribute("role","switch"),x=>{if(c.hidden=!Le(x,n.visibility,o),c.hidden)return;let g=x.states?.[o],f=n.name??(n.show_name||s?g?.attributes?.friendly_name:"");s&&!n.name&&(f=g?.state==="on"?"Auto":g?.state==="off"?(x.language||"").startsWith("fr")?"Manuel":"Manual":"—");let y=n.show_state??(!u&&!f&&!l),_=[n.show_name===!1?"":f,y?He(x,o,n):""].filter(Boolean).join(" "),S=String(_||f||g?.attributes?.friendly_name||o||"—"),M=q(n.opacity);if(c.style.opacity=M===null?"":String(Math.max(0,Math.min(1,M))),l&&n.color&&c.style.setProperty("--switch-accent",U(n.color,"var(--accent)")),!l&&!s&&n.color&&(c.style.color=U(n.color,"")),!s&&!l&&n.show_background!==!1&&n.background&&(c.style.backgroundColor=U(n.background,"")),c.style.setProperty("--sub-border",U(n.border_color,"transparent")),c.setAttribute("aria-label",[S,n.subtitle].filter(Boolean).join(" · ")),c.title=S,h&&R(h,s?S.charAt(0):_),l&&c.setAttribute("aria-checked",String(g?.state==="on"||g?.state==="locked")),u){let A=[n.image,n.illustration,x.themes?.darkMode,n.icon||g?.attributes?.icon,g?.attributes?.entity_picture,!!g];(!p||A.some((z,d)=>z!==p[d]))&&(u.replaceChildren(Ie(x,o,n)),p=A),u.firstChild?.localName==="ha-state-icon"&&(u.firstChild.hass=x,u.firstChild.stateObj=g),(n.color||n.icon_color||n.color_thresholds)&&(Ne(u,{...n,show_background:!1},x,o),n.color_thresholds&&n.color_thresholds.background!==!1&&n.show_background!==!1&&(c.style.backgroundColor=`color-mix(in srgb, ${u.style.color} 16%, var(--surface))`))}s&&n.background&&(c.style.backgroundColor=U(n.background,"")),s&&n.color&&(c.style.color=U(n.color,""));let C=l||s?{action:"toggle"}:o?Gt:ea;ne(c,x,i,o,{...n,tap_action:n.tap_action??C})}}function qo(e,t){let n=w("style");n.textContent=Jt;let i=w("ha-card");i.classList.toggle("commands-only",t.commands_only===!0),i.classList.toggle("presence-indicators",t.presence_indicators===!0),i.classList.toggle("controls-stacked",t.control_layout==="stacked"),i.classList.toggle("subs-below",t.sub_button_layout==="below"),i.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(i.classList.add("subs-columns"),i.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&i.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(n,i);let a=w("div","gauge",i),r=w("button","main",i),o=w("div","identity",i),s=w("span","icon-box",o),l=w(t.icon_actions?"button":"span","icon",s),c=w("span","words",o),u=w("span","name",c),h=w("button","secondary",c),m=t.value_style==="button"&&!!t.entity,p=w(t.entity?"button":"span","value",i),x=w("span","reading",p),g=w("span","unit",p),f=w("div","subs",i),y=w("div","controls",i);t.sub_buttons_position==="end"&&i.append(f);let _=t.range&&Qi(i,t.range,e.host);i.classList.toggle("has-range",!!_);let S=Ut(y,t,e.host),M=(t.sub_buttons??[]).filter(Boolean),C=new Map;function A(L){if(!L)return f;if(!C.has(L)){let E=w("div","lane",f);E.dataset.group=L,C.set(L,E)}return C.get(L)}let z=M.map((L,E)=>Ro(A(L.group_name),s,L,e.host,t,E)),d=ue(t),N,b,T={root:e,config:t,card:i,update:v,dispose(){S.dispose(),_?.dispose()}};function v(L){let E=t.entity,P=L.states?.[E],D=Ht(t),ee=t.compact_mode==="value",Z=t.name??P?.attributes?.friendly_name??E??"—",H=!!E||[t.tap_action,t.hold_action,t.double_tap_action].some(Boolean),$=t.tap_action??(E?Gt:ea);r.hidden=!H||t.presence_indicators===!0,r.setAttribute("aria-label",String(Z)),ne(r,L,e.host,E,{...t,tap_action:$}),i.style.setProperty("--accent",U(t.color)),i.dataset.controlKind=D,i.classList.toggle("no-hover",t.hover===!1),i.classList.toggle("tinted",String(t.color_background).toLowerCase()==="true"),i.style.borderColor=U(t.border_color,"");let ie=q(t.flat_button_padding);ie!==null&&i.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,ie))}px`);let he=Bo(L,t);a.hidden=he===null,he!==null&&i.style.setProperty("--fill",`${he}%`),u.hidden=t.show_name===!1,u.classList.toggle("two-lines",t.name_lines===2||!ee),R(u,String(Z));let O=qe(L,E,t.attribute,t.precision);if(t.state!=null){let B=String(t.state),G=B.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);O={text:B,value:G?G[1].trim():B,unit:G?.[2]||"",numeric:q(B)!==null||!!G}}p.hidden=!ee||t.show_state===!1||["number","climate","humidity"].includes(D)||!E&&t.state==null,p.classList.toggle("button",m),p.classList.toggle("flat",t.value_background===!1),p.classList.toggle("textual",!O.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(O.value)),E&&(ne(p,L,e.host,E,{tap_action:Gt}),p.setAttribute("aria-label",`${Z} · ${O.text}`)),R(x,O.value),R(g,O.unit),g.hidden=!O.unit;let X=Be(L,t.secondary,E);t.secondary==null&&!ee&&t.show_state!==!1&&(E||t.state!=null)&&(X.text=D==="media"&&P?.attributes?.media_title?[P.attributes.media_title,P.attributes.media_artist].filter(Boolean).join(" · "):O.text),h.hidden=!X.text,h.classList.toggle("multiline",t.multiline===!0||ee&&t.secondary!=null&&t.multiline!==!1),h.classList.toggle("action",!!X.entity),h.tabIndex=X.entity?0:-1,X.entity&&ne(h,L,e.host,X.entity,{tap_action:Gt}),Oo(h,X.text,t.secondary_bold);let te=P?.attributes?.[t.secondary_swatch_attribute];if(t.secondary_swatch_attribute&&X.text&&!["unknown","unavailable"].includes(P?.state)&&P?.attributes?.[t.secondary_swatch_empty_attribute]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(te)&&!(te.length===9&&te.endsWith("00"))){let B=w("span","secondary-swatch");B.style.backgroundColor=te.slice(0,7),h.querySelector(".secondary-swatch")?.remove(),h.prepend(B)}else h.querySelector(".secondary-swatch")?.remove();o.hidden=!!t.commands_only||t.presence_indicators===!0,t.icon_actions&&(l.setAttribute("aria-label",t.icon_actions.label||Z),ne(l,L,e.host,E,t.icon_actions));let fe=[!!P,P?.attributes?.entity_picture,P?.attributes?.icon,L.themes?.darkMode];(!N||fe.some((B,G)=>B!==N[G]))&&(l.replaceChildren(Ie(L,E,t)),N=fe),l.firstChild?.localName==="ha-state-icon"&&(l.firstChild.hass=L,l.firstChild.stateObj=P);let j=t.icon_rgb&&st(P),V=j?"rgb("+j.join(", ")+")":void 0;Ne(l,V?{...t,color:V,icon_color:V}:Fo(t,P,D),L,E),l.style.stroke=t.icon_rgb_outline&&j&&Gi(j)?"var(--primary-text-color)":"",l.style.strokeWidth=l.style.stroke?"1.5px":"",l.hidden=t.show_icon===!1,b?.remove(),b=me(L,t,d),b?(s.append(b),s.style.minWidth=l.hidden?"16px":""):s.style.minWidth="",s.hidden=l.hidden&&!b;for(let B of z)B(L);for(let B of C.values())B.hidden=![...B.children].some(G=>!G.hidden);f.hidden=![...f.children].some(B=>!B.hidden),_?.update(L),S.update(L),xe(i,L,t,d),t.commands_only&&Ze(T,!f.hidden||e.host.editMode||e.host.preview)}return T}function Yt(e,t,n){let i=Xt.get(e);if(!i||i.config!==t||i.card.parentNode!==e){let a=i?.ownsHidden;i?.dispose(),i=qo(e,t),i.ownsHidden=a,Xt.set(e,i),a&&!t.commands_only&&Ze(i,!0)}i.update(n)}function Zt(e){let t=Xt.get(e);t&&Ze(t,!0),t?.dispose(),Xt.delete(e)}var Qt=10;function dt(e){let t=w("div","scale",e),n=w("div","ticks",t);n.setAttribute("aria-hidden","true");let i=Array.from({length:Qt+1},(r,o)=>{let s=w("span","mark",n);return s.style.setProperty("--mark",o/Qt*100+"%"),s.toggleAttribute("data-major",o%(Qt/2)===0),s});w("span","knob",n);let a=w("input","ruler",t);return a.type="range",{scale:t,input:a,setBounds(r,o,s){a.min=String(r),a.max=String(o),a.step=String(s)},paint(r,o,s){s||(a.value=String(r));let l=Number(a.min),c=Number(a.max),u=Math.min(1,Math.max(0,(r-l)/(c-l)));t.style.setProperty("--position",u*100+"%"),i.forEach((h,m)=>h.toggleAttribute("data-reached",m/Qt<=u)),a.setAttribute("aria-valuetext",o)}}}function en(e,t,n,i){let a=i.mode_badge,r=a?.tap_action,o=typeof r=="string"?r:r?.action,s=w("span","mode-badge",t),l=o&&o!=="none"?w("button","mode-toggle",e):null;return s.setAttribute("role","img"),l&&s.setAttribute("aria-hidden","true"),(c,u,h=!1)=>{let m=String(a?.state??c.states?.[i.automation_entity]?.state??"").trim().toLowerCase(),p=m==="on"||m==="auto",x=["off","manuel","manual"].includes(m);if(s.hidden=!p&&!x||h&&!a,l&&(l.hidden=s.hidden),s.hidden)return;let g=p?u?"Automatique":"Automatic":u?"Manuel":"Manual";if(s.dataset.auto=String(p),R(s,p?"A":"M"),s.setAttribute("aria-label",g),l){let f=u?"Basculer le mode":"Switch mode";l.setAttribute("aria-label",`${g} · ${f}`),l.title=l.getAttribute("aria-label"),ne(l,c,n,i.automation_entity||i.entity,{tap_action:r})}}}var ut=135,Ct=36,ta=e=>Math.max(-ut,Math.min(ut,e)),na=e=>Array.from({length:Ct+1},(t,n)=>{let i=2*Math.PI*n/Ct;return`${50+e*Math.cos(i)}% ${50+e*Math.sin(i)}%`}),Do=`polygon(evenodd,${[...na(50),...na(27.5)].join(",")})`;function ia(e,t){let n=w("div","dial-meter",e),i=w("div","dial-face",n),a=w("div","scale dial-scale",i),r=w("div","ticks dial-ticks",a);r.setAttribute("aria-hidden","true");let o=Array.from({length:Ct+1},(y,_)=>{let S=w("span","dial-mark",r);return S.style.setProperty("--tick-angle",(2*_/Ct-1)*ut+"deg"),S.toggleAttribute("data-major",_%6===0),S}),s=w("span","dial-orbit",r);w("span","dial-knob",s);let l=w("input","ruler dial-input",a);l.type="range";let c=w("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=Do;let u=w("div","dial-bounds",n);u.setAttribute("aria-hidden","true");let h=w("span",null,u),m=w("span",null,u),p;function x(){let y=p?.id;p=void 0,y!=null&&c.hasPointerCapture(y)&&c.releasePointerCapture(y)}function g(y){let _=i.getBoundingClientRect(),S=y.clientX-_.left-_.width/2,M=y.clientY-_.top-_.height/2;return{angle:Math.atan2(S,-M)*180/Math.PI,distance:Math.hypot(S,M)/(_.width/2)}}function f(y){let _=Number(l.min),S=Number(l.max);l.valueAsNumber=_+(y+ut)/(2*ut)*(S-_),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",y=>{if(l.disabled||!y.isPrimary||y.button!==0)return;y.preventDefault();let{angle:_,distance:S}=g(y);S<.55||S>1.16||(l.focus({preventScroll:!0}),c.setPointerCapture(y.pointerId),p={id:y.pointerId,angle:_,rotation:ta(_)},f(p.rotation))}),c.addEventListener("pointermove",y=>{if(l.disabled||p?.id!==y.pointerId)return;let{angle:_,distance:S}=g(y);if(S<.35)return;let M=(_-p.angle+540)%360-180;p.rotation=ta(p.rotation+M),p.angle=_,f(p.rotation)}),c.addEventListener("pointerup",y=>{p?.id===y.pointerId&&(x(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",x);for(let y of["pointercancel","lostpointercapture"])c.addEventListener(y,_=>{p?.id===_.pointerId&&(x(),t())});return{face:i,scale:a,input:l,setBounds(y,_,S){x(),l.min=String(y),l.max=String(_),l.step=String(S)},setLabels(y,_){R(h,y),R(m,_)},paint(y,_,S){S||(l.value=String(y));let M=Number(l.min),C=Number(l.max),A=Math.max(0,Math.min(1,(y-M)/(C-M)));a.style.setProperty("--dial-angle",(2*A-1)*ut+"deg"),o.forEach((z,d)=>z.toggleAttribute("data-reached",d/Ct<=A)),l.setAttribute("aria-valuetext",_)}}}var pt=`
:host { display:block; min-width:0; height:100%; container-type:inline-size }
* { box-sizing:border-box }
:host([hidden]),[hidden] { display:none !important }
ha-card {
  --surface:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));
  --ink:var(--primary-text-color,#202124);
  --quiet:var(--secondary-text-color,#59595d);
  --tone:var(--accent-override,var(--device-tone,var(--quiet)));
  display:grid; grid-template-rows:1fr auto auto; row-gap:2px; min-height:128px; height:100%;
  padding:7px 7px 1px; border-radius:var(--signature-card-border-radius,22px);
  background:var(--surface); color:var(--ink);
  border:1px solid var(--signature-card-border-color,color-mix(in srgb,var(--ink) 5%,transparent));
  box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0 / 6%)));
  font-family:var(--signature-font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif);
  font-variant-numeric:tabular-nums;
}
button,input { font:inherit; color:inherit }
button { min-width:0; border:0; background:transparent; padding:0; cursor:pointer }
button:disabled { opacity:.42; cursor:default }
button:focus-visible,.scale:has(input:focus-visible) { outline:2px solid var(--primary-color,#2196f3); outline-offset:-2px; border-radius:8px }
.heading-row { display:grid; position:relative; min-width:0 }
.heading { display:flex; align-items:center; gap:7px; padding-inline:3px; min-height:25px; text-align:start }
.name { min-width:0; white-space:normal; overflow-wrap:anywhere; line-height:1.15; font-size:var(--signature-name-font-size,13px); font-weight:var(--signature-font-weight-semibold,600) }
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
.scale { --knob:20px; position:relative; height:44px; margin-inline:5px }
.ticks { position:absolute; inset:0 calc(var(--knob) / 2); pointer-events:none; direction:ltr }
.ticks > * { position:absolute; top:50%; transform:translate(-50%,-50%) }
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
`;var aa=pt+`
ha-card[data-state=heating] { --device-tone:light-dark(#a64239,#ec9382) }
ha-card[data-state=cooling] { --device-tone:light-dark(#26679d,#8fbfe4) }
ha-card[data-state=idle] { --device-tone:light-dark(#267060,#75b9a7) }
.current { color:var(--quiet); font-size:var(--signature-caption-font-size,11px); font-weight:400; line-height:1; white-space:nowrap }
.step ha-icon { transform:translateY(-5px) }
ha-card:has(.mode-footer) { grid-template-rows:1fr auto auto auto; padding-bottom:7px }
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
  --dial-surface:color-mix(in srgb,var(--ink) 4%,var(--surface));
  --dial-tick:color-mix(in srgb,var(--ink) 22%,var(--surface));
  grid-template-rows:minmax(44px,1fr) auto auto; padding:6px 10px 9px;
}
ha-card[data-dial]:has(.mode-footer) { grid-template-rows:minmax(44px,1fr) auto auto auto }
[data-dial] .heading { min-height:44px; padding-inline:5px; gap:9px }
[data-dial] .icon { width:30px; height:30px; --mdc-icon-size:16px }
[data-dial] .mode-toggle { width:44px; height:44px }
.dial-heading { display:grid; min-width:0; gap:3px }
.dial-activity { color:var(--quiet); font-size:var(--signature-caption-font-size,11px) }
.dial-meter { width:min(100%,150px); margin:4px auto 0 }
.dial-face { position:relative; isolation:isolate; aspect-ratio:1 }
.dial-face .readings {
  position:absolute; inset:17%; align-content:center; justify-items:center; gap:4px;
  border:1px solid color-mix(in srgb,var(--ink) 10%,var(--surface));
  border-radius:50%; background:var(--dial-surface); pointer-events:none;
}
.dial-face .setpoint { font-size:clamp(16px,16cqi,28px); letter-spacing:-.05em }
.dial-face .unit { font-size:.45em; vertical-align:baseline }
.dial-face .current { font-size:var(--signature-caption-font-size,12px) }
.dial-scale { position:absolute; inset:0; height:auto; margin:0; z-index:1; border-radius:50% }
.dial-scale:has(input:focus-visible) { border-radius:50% }
.dial-input { pointer-events:none }
.dial-hit { position:absolute; inset:0; touch-action:none; cursor:pointer }
.dial-scale:has(input:disabled) .dial-hit { pointer-events:none }
.dial-ticks { inset:0 }
.dial-ticks > .dial-mark,.dial-ticks > .dial-orbit { inset:0; transform:rotate(var(--tick-angle,var(--dial-angle))) }
.dial-mark::before {
  content:""; position:absolute; left:50%; top:8px; transform:translateX(-50%);
  width:2px; height:6px; border-radius:2px; background:var(--dial-tick);
}
.dial-mark[data-major]::before { top:6px; height:9px }
.dial-mark[data-reached]::before { background:var(--tone) }
.dial-knob {
  position:absolute; left:50%; top:1px; transform:translateX(-50%);
  width:19px; height:19px; border:1.5px solid var(--tone); border-radius:50%;
  background:radial-gradient(circle,var(--tone) 0 2.4px,var(--surface) 3.1px);
  box-shadow:0 0 0 3px var(--surface),0 2px 6px rgb(0 0 0 / 19%);
}
.dial-bounds {
  display:flex; justify-content:space-between; gap:5px; width:64%; margin:-9px auto 0;
  color:var(--quiet); font-size:var(--signature-caption-font-size,11px); white-space:nowrap; line-height:1.2;
}
.dial-meter:has(.dial-scale[hidden]) .dial-bounds { visibility:hidden }
[data-dial] .controls { grid-template-columns:repeat(2,44px); justify-content:center; margin-top:4px }
[data-dial] .step {
  position:relative; isolation:isolate; min-width:44px; --mdc-icon-size:16px;
}
[data-dial] .step::before {
  content:""; position:absolute; inset:6px 0; z-index:-1;
  border-radius:10px 0 0 10px; background:var(--dial-surface);
}
[data-dial] .step + .step::before {
  border-inline-start:1px solid color-mix(in srgb,var(--ink) 10%,var(--surface)); border-radius:0 10px 10px 0;
}
[data-dial] .step:active { background:transparent }
[data-dial] .step:active::before { background:color-mix(in srgb,var(--ink) 11%,var(--surface)) }
[data-dial] .step ha-icon { transform:none }
@container (max-width:120px) {
  ha-card[data-dial] { padding-inline:6px }
  [data-dial] .heading { padding-inline:1px; gap:7px }
  [data-dial] .icon { width:25px; height:25px }
  [data-dial] .mode-toggle { width:32px }
}
@media(forced-colors:active) {
  .mode-button[aria-pressed=true] span { border:1px solid ButtonText }
  .dial-ticks { display:block; forced-color-adjust:none }
  .dial-scale .dial-input { opacity:0 }
  .dial-mark::before { background:GrayText }
  .dial-mark[data-reached]::before { background:Highlight }
  .dial-knob { border-color:Highlight; background:Canvas; box-shadow:none }
  [data-dial] .step::before { border:1px solid ButtonText }
}
`;var tn=new WeakMap,ra=new Set(["unavailable","unknown"]),Wo=new Set(["heating","preheating"]),Vo={heating:["En chauffe","Heating"],cooling:["Refroidit","Cooling"],idle:["En veille","Idle"],off:["Éteint","Off"],unavailable:["Indisponible","Unavailable"]};function $o(e,t){let n=e.host,i=t.entity,a=ue(t),r=w("style");r.textContent=aa;let o=w("ha-card","thermostat");e.replaceChildren(r,o);let s=w("div","heading-row",o),l=w("button","heading",s),c=w("span","icon-box",l),u=oe("mdi:radiator");w("span","icon",c).append(u);let h=en(s,c,n,t),m=t.variant==="dial"?ia(o,B):null;o.toggleAttribute("data-dial",!!m);let p=m?w("span","dial-heading",l):l,x=w("span","name",p),g=m?w("span","dial-activity",p):null,f=w("div","controls",o),y=w("button","step",f);y.append(oe("mdi:minus"));let _=w("div","readings",m?.face??f),S=w("output","setpoint",_),M=w("span","reading",S),C=w("span","unit",S),A=w("span","current",_),z=w("button","step",f);z.append(oe("mdi:plus"));let d=m??dt(o),{scale:N,input:b}=d,T,v,L,E,P,D,ee,Z,H,$,ie=(t.mode_buttons??[]).flatMap(({name:Y,state:ce,tap_action:re},ge)=>{let ae=String(Y??"").trim(),Ce=String(ce??"").trim(),k=typeof re=="string"?re:re?.action;return!ae||!Ce||!k||k==="none"?[]:[{label:ae,state:Ce,action:re,index:ge}]}),he=ie.length?w("div","mode-footer",o):null,O=he&&w("div","mode-controls",he);O?.setAttribute("role","group");let X=ie.map(({label:Y,state:ce,action:re,index:ge})=>{let ae=w("button","mode-button",O);return ae.dataset.pinIndex=ge+1,R(w("span",null,ae),Y),ae.addEventListener("click",()=>{ae.disabled||ae.getAttribute("aria-pressed")==="true"||be(T,n,i,re,ae)}),{button:ae,state:ce}}),te;function fe(){let Y=$??Z??L,ce=Y==null?"—":D(Y);R(M,ce),R(C,Y==null?"":E),S.setAttribute("aria-label",Y==null?"—":`${ce} ${E}`);let re=Z!=null;y.disabled=!v||re||v.down===v.value,z.disabled=!v||re||v.up===v.value,N.hidden=!v||v.min===v.max,b.disabled=N.hidden||re,!N.hidden&&d.paint(Y,`${ce} ${E}`,$!=null)}function j(){clearTimeout(H),Z=void 0}function V(Y,ce){if($=void 0,!v||Z!=null||!Number.isFinite(Y)||Y===v.value||Y<v.min||Y>v.max){fe();return}be(T,n,i,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:i},data:{temperature:Y}},ce)!==!1&&(Z=Y,H=setTimeout(()=>{j(),fe()},5e3)),fe()}y.addEventListener("click",()=>V(v?.down,y)),z.addEventListener("click",()=>V(v?.up,z)),b.addEventListener("input",()=>{!v||Z!=null||!Number.isFinite(b.valueAsNumber)||($=b.valueAsNumber,fe())}),b.addEventListener("change",()=>V(b.valueAsNumber,b));function B(){$=void 0,fe()}b.addEventListener("blur",B),b.addEventListener("pointercancel",B);function G(Y){T=Y;let ce=T.states?.[i],re=ce?.attributes??{},ge=!!ce&&!ra.has(ce.state),ae=T.locale?.language||T.language||"en",Ce=ae.startsWith("fr"),k=E;E=T.config?.unit_system?.temperature||"°C",(!P||te!==ae||E!==k)&&(P=new Intl.NumberFormat(ae,{maximumFractionDigits:2}).format,D=m&&E==="°C"?new Intl.NumberFormat(ae,{minimumFractionDigits:1,maximumFractionDigits:2}).format:P,te=ae);let I=v;v=Jn(ce,E),!v||k!==E||I?.min!==v.min||I?.max!==v.max||I?.step!==v.step?($=void 0,j(),v&&d.setBounds(v.min,v.max,v.step)):I.value!==v.value&&j(),m&&v&&m.setLabels(`${P(v.min)}°`,`${P(v.max)}°`),L=ge&&Kt(ce)?q(re.temperature):null;let J=String(t.name||re.friendly_name||i||"Thermostat");R(x,J),l.disabled=!i,l.setAttribute("aria-label",J),ne(l,T,n,i,{...t,tap_action:t.tap_action??{action:"more-info"}}),b.setAttribute("aria-label",(Ce?"Consigne":"Setpoint")+" · "+J),y.setAttribute("aria-label",Ce?"Diminuer la consigne":"Decrease setpoint"),z.setAttribute("aria-label",Ce?"Augmenter la consigne":"Increase setpoint");let K=!ge||ce.state==="off"?"off":Wo.has(re.hvac_action)?"heating":re.hvac_action==="cooling"?"cooling":"idle";o.dataset.state=K,g&&R(g,Vo[ge?K:"unavailable"][Ce?0:1]),typeof T.themes?.darkMode=="boolean"&&(o.style.colorScheme=T.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",U(t.color,"")),u.style.color=U(t.icon_color,""),u.icon=t.icon||re.icon||(K==="heating"?"mdi:fire":K==="cooling"?"mdi:snowflake":"mdi:radiator");let de=ge?q(re.current_temperature):null;if(A.hidden=de==null,de!=null){R(A,`${P(de)}°`);let ve=Ce?"Température actuelle":"Current temperature";A.setAttribute("aria-label",`${ve} · ${P(de)} ${E}`),A.title=A.getAttribute("aria-label")}if(h(T,Ce,!!O),O){let ve=T.states?.[t.mode_entity||t.automation_entity||i],Ee=String(t.mode_state??ve?.state??"").trim(),Ve=Ee!==""&&!ra.has(Ee);O.setAttribute("aria-label",Ce?"Mode du thermostat":"Thermostat mode");for(let{button:ze,state:Fe}of X)ze.disabled=!ge||!Ve,ze.setAttribute("aria-pressed",String(ge&&Ve&&Fe===Ee))}ee?.remove(),ee=me(T,t,a),ee&&c.append(ee),xe(o,T,t,a),fe()}return{config:t,card:o,update:G,dispose:j}}function oa(e,t,n){let i=tn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=$o(e,t),tn.set(e,i)),i.update(n)}function sa(e){tn.get(e)?.dispose(),tn.delete(e)}var la=pt+`
ha-card[data-open] { --device-tone:light-dark(#2d6597,#87b7e5) }
ha-card[data-moving] .setpoint { color:var(--tone) }
ha-card:not([data-ruler]) { grid-template-rows:1fr auto; min-height:76px; padding:6px 6px 3px }
.heading { min-height:28px; padding-inline:2px }
.words { display:grid; gap:1px; min-width:0 }
.subtitle {
  color:var(--quiet); font-size:var(--signature-caption-font-size,11px);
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
`;var nn=new WeakMap,Ho=1,Ko=2,Uo=4,Jo=8,Go=new Set(["unavailable","unknown"]),Yn={open_cover:{direction:"opening",state:"open",end:100,feature:Ho},close_cover:{direction:"closing",state:"closed",end:0,feature:Ko}};function Xo(e){let t=e?.state??"unavailable",n=!!e&&!Go.has(t),i=e?.attributes,a=q(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,o=n?i?.supported_features??0:0;return{state:t,available:n,position:r,features:o,assumed:i?.assumed_state===!0,moving:t==="opening"||t==="closing",positionControl:r!=null&&!!(o&Uo)}}function Zn(e,t){return!(e.features&t.feature)&&!e.positionControl?!1:e.assumed?!0:e.moving?e.state!==t.direction:e.position==null?e.state!==t.state:e.position!==t.end}var Yo={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function Zo(e,t){let n=e.host,i=t.entity,a=ue(t),r=w("style");r.textContent=la;let o=w("ha-card","cover");e.replaceChildren(r,o);let s=w("div","heading-row",o),l=w("button","heading",s),c=w("span","icon-box",l),u=oe("mdi:window-shutter");w("span","icon",c).append(u);let h=en(s,c,n,t),m=w("span","words",l),p=w("span","name",m),x=w("span","subtitle",m),g=w("div","controls",o),f=w("button","step",g);f.append(oe("mdi:chevron-down"));let y=w("button","position",g),_=w("span","setpoint",y),S=w("span","reading",_),M=w("span","unit",_),C=oe("mdi:stop");C.classList.add("stop"),y.append(C);let A=w("button","step",g);A.append(oe("mdi:chevron-up"));let z=dt(o),{scale:d,input:N}=z;z.setBounds(0,100,1);let b,T,v,L,E,P,D;function ee(){let O=D??E?.position??T.position,X=O!=null?`${O} %`:Yo[T.state]?.[v?0:1]??"—";R(S,O??X),R(M,O==null?"":"%"),_.toggleAttribute("data-text",O==null),o.toggleAttribute("data-open",O>0||T.moving||T.state==="open"),o.toggleAttribute("data-moving",T.moving),o.toggleAttribute("data-ruler",T.positionControl),A.disabled=!!E||!Zn(T,Yn.open_cover),f.disabled=!!E||!Zn(T,Yn.close_cover);let te=T.moving&&!!(T.features&Jo);C.hidden=!te,y.disabled=!te||E?.service==="stop_cover",y.setAttribute("aria-label",te?`${v?"Arrêter":"Stop"} · ${X}`:X),d.hidden=!T.positionControl,N.disabled=d.hidden||!!E,d.hidden||z.paint(O,X,D!=null)}function Z(){clearTimeout(P),E=void 0}function H(O,X,te){D=void 0,be(b,n,i,{action:"perform-action",perform_action:`cover.${O}`,target:{entity_id:i},...te==null?{}:{data:{position:te}}},X)!==!1&&(Z(),E={service:O,position:te,before:T},P=setTimeout(()=>{Z(),ee()},5e3)),ee()}function $(O,X){let te=Yn[O];E||!Zn(T,te)||(T.features&te.feature?H(O,X):H("set_cover_position",X,te.end))}f.addEventListener("click",()=>$("close_cover",f)),A.addEventListener("click",()=>$("open_cover",A)),y.addEventListener("click",()=>{y.disabled||H("stop_cover",y)}),N.addEventListener("input",()=>{N.disabled||!Number.isInteger(N.valueAsNumber)||(D=N.valueAsNumber,ee())}),N.addEventListener("change",()=>{let O=N.valueAsNumber;!N.disabled&&Number.isInteger(O)&&O>=0&&O<=100&&(O!==T.position||T.moving)?H("set_cover_position",N,O):ie()});function ie(){D=void 0,ee()}N.addEventListener("blur",ie),N.addEventListener("pointercancel",ie);function he(O){b=O;let X=b.states?.[i];if(T=Xo(X),T.positionControl||(D=void 0),E){let{service:fe,before:j}=E;(!T.available||T.features!==j.features||T.state!==j.state||fe!=="stop_cover"&&T.position!==j.position)&&Z()}v=(b.locale?.language||b.language||"").startsWith("fr");let te=String(t.name||X?.attributes?.friendly_name||i||(v?"Volet":"Cover"));R(p,te),R(x,t.subtitle),x.hidden=!t.subtitle,l.disabled=!i,l.setAttribute("aria-label",[te,t.subtitle].filter(Boolean).join(" · ")),ne(l,b,n,i,{...t,tap_action:t.tap_action??{action:"more-info"}}),N.setAttribute("aria-label",`Position · ${te}`),f.setAttribute("aria-label",v?"Fermer":"Close"),A.setAttribute("aria-label",v?"Ouvrir":"Open"),typeof b.themes?.darkMode=="boolean"&&(o.style.colorScheme=b.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",U(t.color,"")),u.style.color=U(t.icon_color,""),u.icon=t.icon||X?.attributes?.icon||(T.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),h(b,v),L?.remove(),L=me(b,t,a),L&&c.append(L),xe(o,b,t,a),ee()}return{config:t,card:o,update:he,dispose:Z}}function ca(e,t,n){let i=nn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Zo(e,t),nn.set(e,i)),i.update(n)}function da(e){nn.get(e)?.dispose(),nn.delete(e)}var ua=pt+`
.humidifier { grid-template-rows:none; align-content:start; min-height:0; padding:6px 10px 8px }
.humidifier[data-on] { --device-tone:light-dark(#267060,#79c8bb) }
.device-row { display:flex; align-items:center; justify-content:space-between; gap:8px; min-width:0 }
.heading { min-height:44px; flex:1; min-width:0 }
.icon { width:32px; height:32px; --mdc-icon-size:18px }
.setpoint { text-align:center; font-size:clamp(20px,12cqi,28px) }
.bounds { display:flex; justify-content:space-between; margin-inline:15px; color:var(--quiet);
  font-size:var(--signature-caption-font-size,11px); direction:ltr }
.switch { width:50px; height:44px; flex:none; display:grid; place-items:center }
.switch::before,.switch::after { content:''; grid-area:1/1 }
.switch::before { width:42px; height:24px; border-radius:20px; background:color-mix(in srgb,var(--ink) 24%,var(--surface)) }
.switch::after { width:18px; height:18px; border-radius:50%; transform:translateX(-9px);
  background:var(--signature-switch-thumb-color,#fff); box-shadow:0 1px 3px #0003 }
.switch[aria-checked=true]::before { background:var(--tone) }
.switch[aria-checked=true]::after { transform:translateX(9px) }
.light { margin-top:5px; padding-top:3px; border-top:1px solid var(--signature-card-border-color,color-mix(in srgb,var(--ink) 9%,transparent)) }
.palette { display:flex; flex-wrap:wrap; margin-inline:2px }
.swatch { display:grid; position:relative; flex:0 0 44px; width:44px; height:44px; place-items:center; border-radius:9px }
.swatch::before { content:''; width:18px; height:18px; border-radius:50%; background:var(--swatch); pointer-events:none;
  box-shadow:0 0 0 1px color-mix(in srgb,var(--ink) 16%,var(--surface)) }
.swatch[aria-pressed=true]::before { outline:2px solid var(--swatch); outline-offset:3px }
.custom-color { --swatch:conic-gradient(#84bfb6,#a0a9ef,#c7a6dd,#e1ae79,#84bfb6) }
.color-picker { position:absolute; inset:0; width:100%; height:100%; margin:0; opacity:0 }
.custom-color:has(:focus-visible) { outline:2px solid var(--primary-color,#2196f3); outline-offset:-2px }
.custom-color:has(:disabled) { opacity:.42 }
`;var rn=new WeakMap,ei={action:"more-info"},Qo={tap_action:{action:"toggle"},hold_action:ei},pa=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],an=e=>!!e&&!["unknown","unavailable"].includes(e.state),Qn=e=>"#"+e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("");function ma(e){let t=w("button","switch",e);return t.setAttribute("role","switch"),(n,i,a,r,o)=>{t.disabled=!an(r),t.setAttribute("aria-label",o),t.setAttribute("aria-checked",String(r?.state==="on")),ne(t,n,i,a,Qo)}}function es(e,t,n){let i=w("section","light",e),a=w("div","device-row",i),r=w("button","heading",a),o=oe("mdi:lightbulb-outline");w("span","icon",r).append(o);let s=w("span","name",r),l=ma(a),c=w("div","palette",i);c.setAttribute("role","group");let u,h,m=Qn(pa[2][2]);function p(f,y){!an(h)||!Dt(h)||be(u,t,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:f}},y)}let x=pa.map(([f,y,_])=>{let S=w("button","swatch",c),M=Qn(_);return S.style.setProperty("--swatch",M),S.addEventListener("click",()=>p(_,S)),{button:S,hex:M,fr:f,en:y}}),g=w("input","color-picker",w("label","swatch custom-color",c));return g.type="color",g.value=m,g.addEventListener("change",()=>{let f=g.value.slice(1).match(/../g).map(y=>Number.parseInt(y,16));p(f,g),g.value=m}),(f,y)=>{u=f;let _=h;h=u.states?.[n];let S=y?"Lumière":"Light",M=st(h),C=M&&Qn(M);h!==_&&C&&(m=C,g.value=C);let A=h?.state==="on";i.style.setProperty("--tone",A?C||"var(--yellow-color,#d89a43)":"var(--quiet)"),o.icon=A?"mdi:lightbulb-on":"mdi:lightbulb-outline",R(s,S),ne(r,u,t,n,{tap_action:ei}),l(u,t,n,h,S),c.hidden=!Dt(h),c.setAttribute("aria-label",y?"Couleurs de la lumière":"Light colors");for(let{button:z,hex:d,fr:N,en:b}of x)z.disabled=!an(h),z.setAttribute("aria-label",y?N:b),z.setAttribute("aria-pressed",String(C===d));g.disabled=!an(h),g.setAttribute("aria-label",y?"Choisir une autre couleur":"Choose another color")}}function ts(e,t){let n=e.host,i=t.entity,a=ue(t),r=w("style");r.textContent=ua;let o=w("ha-card","humidifier");e.replaceChildren(r,o);let s=w("div","device-row",o),l=w("button","heading",s),c=w("span","icon-box",l),u=oe("mdi:air-humidifier");w("span","icon",c).append(u);let h=w("span","name",l),m=ma(s),p=w("output","setpoint",o),x=w("span","",p);R(w("span","unit",p),"%");let g=dt(o),{scale:f,input:y}=g,_=w("div","bounds",o);_.setAttribute("aria-hidden","true");let S=w("span","",_),M=w("span","",_),C=t.light_entity&&es(o,n,t.light_entity),A,z,d,N,b,T,v,L,E=H=>`${T(H)} %`;function P(){let H=d??N??z?.value;p.hidden=H==null,H!=null&&R(x,T(H));let $=!!z&&z.min<z.max;f.hidden=_.hidden=!$,y.disabled=!$||N!=null,$&&(R(S,E(z.min)),R(M,E(z.max)),g.paint(H,E(H),d!=null))}function D(){clearTimeout(b),N=void 0}y.addEventListener("input",()=>{y.disabled||!Number.isFinite(y.valueAsNumber)||(d=y.valueAsNumber,P())}),y.addEventListener("change",()=>{let H=y.valueAsNumber;d=void 0,!y.disabled&&Number.isFinite(H)&&H!==z.value&&H>=z.min&&H<=z.max&&be(A,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:H}},y)!==!1&&(N=H,b=setTimeout(()=>{D(),P()},5e3)),P()});let ee=()=>{d=void 0,P()};y.addEventListener("blur",ee),y.addEventListener("pointercancel",ee);function Z(H){A=H;let $=A.states?.[i],ie=A.locale?.language||A.language||"en",he=ie.startsWith("fr");v!==ie&&(v=ie,T=new Intl.NumberFormat(v,{maximumFractionDigits:2}).format);let O=t.name||$?.attributes?.friendly_name||i||(he?"Humidificateur":"Humidifier");R(h,O),l.disabled=!i,ne(l,A,n,i,{...t,tap_action:t.tap_action??ei}),m(A,n,i,$,O);let X=he?"Consigne d’humidité":"Target humidity";p.setAttribute("aria-label",X),y.setAttribute("aria-label",X),u.icon=t.icon||$?.attributes?.icon||($?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),o.toggleAttribute("data-on",$?.state==="on"),typeof A.themes?.darkMode=="boolean"&&(o.style.colorScheme=A.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",U(t.color,"")),u.style.color=U(t.icon_color,"");let te=z;z=Gn($),!z||te?.min!==z.min||te?.max!==z.max||te?.step!==z.step?(d=void 0,D(),z&&g.setBounds(z.min,z.max,z.step)):te.value!==z.value&&D(),C?.(A,he),L?.remove(),L=me(A,t,a),L&&c.append(L),xe(o,A,t,a),P()}return{config:t,card:o,update:Z,dispose:D}}function ha(e,t,n){let i=rn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=ts(e,t),rn.set(e,i)),i.update(n)}function fa(e){rn.get(e)?.dispose(),rn.delete(e)}var ns=`
:host { display:block; min-width:0; height:100% }
* { box-sizing:border-box }
ha-card {
  --radius:var(--signature-card-border-radius,22px);
  --square-surface:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));
  display:block; position:relative; isolation:isolate; height:100%; min-height:120px;
  background:var(--square-surface); color:var(--primary-text-color);
  border:1px solid var(--signature-card-border-color,color-mix(in srgb,var(--primary-text-color) 5%,transparent));
  border-radius:var(--radius);
  box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0 / .035)));
  font-family:var(--signature-font-family,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif);
}
ha-card.tint { background:color-mix(in srgb,var(--dp-accent) 16%,var(--square-surface)) }
button { margin:0; padding:0; border:0; font:inherit; color:inherit; background:none; cursor:pointer; text-align:start; touch-action:manipulation }
button:focus-visible { outline:2px solid var(--primary-color,#03a9f4); outline-offset:-2px }
.surface { position:absolute; inset:0; width:100%; height:100%; border-radius:max(0px,calc(var(--radius) - 1px)) }
@media (hover:hover) { .square:not(.no-hover) .surface:hover { background:color-mix(in srgb,currentColor calc(var(--signature-card-hover-opacity,.04) * 100%),transparent) } }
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
.auto .body { position:relative; inset:auto; padding:9px; grid-template-rows:36px auto auto }
.auto.no-icon .body { padding-inline:11px }
.auto .body:has(.secondary[hidden]):has(.buttons[hidden]) { grid-template-rows:36px auto }
[hidden] { display:none!important }
`,ga=new WeakMap;function Ae(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function is(e){let t=ga.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=ns;let i=Ae("ha-card","square"),a=Ae("button","surface"),r=Ae("div","body"),o=Ae("span","main-icon"),s=Ae("div","title"),l=Ae("button","value"),c=Ae("span","number"),u=Ae("span","unit");l.append(c,u);let h=Ae("button","secondary"),m=Ae("span","art");m.setAttribute("aria-hidden","true");let p=Ae("div","footer"),x=Ae("div","buttons"),g=Ae("span","alert");p.append(h,x),r.append(o,s,l,m,p),i.append(a,r,g),e.replaceChildren(n,i);let f={card:i,body:r,surface:a,icon:o,title:s,value:l,number:c,unit:u,secondary:h,art:m,buttons:x,alert:g,subViews:new Map};return ga.set(e,f),f}function on(e,t){let n=t==null?"":String(t);e.textContent!==n&&(e.textContent=n)}function as(e,t,n){if(e._signatureText===t&&e._signatureBold===n)return;e._signatureText=t,e._signatureBold=n;let a=(n?String(t).split(/(\*\*[^*\n]+\*\*)/g):[String(t)]).map((r,o)=>{if(o%2===0)return document.createTextNode(r);let s=document.createElement("strong");return s.textContent=r.slice(2,-2),s});e.replaceChildren(...a)}function ti(e,t,n,i){let a=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,t.states?.[n]?.attributes?.entity_picture,t.states?.[n]?.attributes?.icon,!!t.states?.[n]]);e._signatureArt!==a&&(e.replaceChildren(Ie(t,n,i)),e._signatureArt=a);let r=e.firstElementChild;return r?.localName==="ha-state-icon"&&(r.hass=t,r.stateObj=t.states?.[n]),r}function rs(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:t.entity||e.entity,index:n}]:[])}function os(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function ss(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function ls(e,t,n,i){let{buttons:a,card:r,subViews:o}=e,s=rs(n),l=s.filter(p=>Le(i,p.visibility,p.entity)),c=new Set(l.map(p=>p.index));for(let[p,x]of o)c.has(p)||(x.element.remove(),o.delete(p));let u=null;for(let p of l){let x=o.get(p.index);if(!x){let N=Ae("button","sub"),b=Ae("span","sub-icon"),T=Ae("span","sub-label"),v=Ae("span","sub-alert");N.append(b,T,v),x={element:N,icon:b,label:T,badge:v},o.set(p.index,x)}let{element:g,icon:f,label:y,badge:_}=x;g.dataset.position=String(p.index+1),g.dataset.pinIndex=String(p.index+1),(g.previousElementSibling!==u||g.parentNode!==a)&&a.insertBefore(g,u?u.nextElementSibling:a.firstElementChild),u=g;let S=i.states?.[p.entity],M=p.type==="switch",C=p.name??S?.attributes?.friendly_name??p.entity??"",A=[];(p.show_name===!0||p.name&&p.show_name!==!1)&&A.push(C),(p.show_state||p.attribute)&&A.push(He(i,p.entity,p));let z=A.join(" · ");on(y,z),y.hidden=!z||M,g.setAttribute("aria-label",[C,...A.filter(N=>N!==C)].filter(Boolean).join(" · ")),g.title=g.getAttribute("aria-label"),g.classList.toggle("switch",M),M?(g.setAttribute("role","switch"),g.setAttribute("aria-checked",["on","locked","open"].includes(S?.state)?"true":"false")):(g.removeAttribute("role"),g.removeAttribute("aria-checked")),f.hidden=p.show_icon===!1||M,f.hidden||ti(f,i,p.entity,{icon:p.icon}),Ne(g,{...p,color:p.color??n.color},i,p.entity);let d=me(i,n,p.entity?[p.entity]:[]);_.replaceChildren(...d?[d]:[]),ne(g,i,t.host,p.entity,ss(p))}a.toggleAttribute("hidden",l.length===0);let h=n.controls==="measure",m=os(n,s);a.classList.toggle("measure",h),a.classList.toggle("corner",m),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",m&&l.length>0)}var ba={tap_action:{action:"more-info"}};function ya(e,t,n){let i=is(e),{card:a,surface:r,icon:o,title:s,value:l,number:c,unit:u,secondary:h,art:m,alert:p}=i,x=t.entity,g=n.states?.[x],f=t.name??g?.attributes?.friendly_name??x??"",y=Be(n,t.secondary,x),_=y.text.trim()!=="",S=t.state==null?qe(n,x,t.attribute,t.precision):{value:String(t.state),unit:"",text:String(t.state)},M=S.unit,C=t.illustration||t.image,A=!1;if(C){let L=ti(m,n,x,t);A=!!L&&(L.localName==="img"||!!L.querySelector("img"))}m.toggleAttribute("hidden",!A),o.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!C),o.hidden||(ti(o,n,x,{icon:t.icon}),Ne(o,t,n,x)),a.classList.toggle("no-icon",o.hidden),a.classList.toggle("illustrated",A),a.classList.toggle("art-centered",A&&t.art_align==="center"),a.classList.toggle("card-action-only",t.card_only_action===!0);let z=q(t.progress_max);a.toggleAttribute("data-progress",z>0),z>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(q(g?.state)??0)*100/z))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",t.auto_height===!0),a.classList.toggle("no-hover",t.hover===!1),a.classList.toggle("multiline",t.multiline===!0),a.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",t.center_value_without_secondary===!0&&!_&&!t.auto_height&&!A&&t.controls!=="measure"),a.style.setProperty("--dp-accent",U(t.color));let d=U(t.border_color,"");a.style.boxShadow=d?"inset 0 0 0 2px "+d:"",on(s,f),s.toggleAttribute("hidden",t.show_name===!1),s.title!==f&&(s.title=f),on(c,S.value),on(u,M),l.toggleAttribute("hidden",t.show_state===!1||S.value==="");let N=[S.value,M].filter(Boolean).join(" ");l.title!==N&&(l.title=N);let b=[f,N].filter(Boolean).join(" · ");l.ariaLabel!==b&&(l.ariaLabel=b),l.disabled=t.card_only_action===!0,ne(l,n,e.host,x,ba),h.toggleAttribute("hidden",!_),as(h,y.text,t.secondary_bold===!0),h.title!==y.text&&(h.title=y.text),h.toggleAttribute("disabled",!y.entity||t.card_only_action===!0),h.style.pointerEvents=y.entity?"":"none",y.entity&&ne(h,n,e.host,y.entity,ba),r.ariaLabel!==f&&(r.ariaLabel=f),ne(r,n,e.host,x,t),ls(i,e,t,n);let T=ue(t),v=me(n,t,T);p.classList.toggle("on-icon",!o.hidden),p.replaceChildren(...v?[v]:[]),xe(a,n,t,T)}function sn(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(a),o=Math.min(i??1/0,n.media_position+(r?Math.max(0,t-a)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||o<i)}}function De(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var Et=new WeakMap,je={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},ln=new Set(["off","standby"]),_a=new Set(["switch","light","input_boolean","fan","remote"]),xa={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},cs=`
:host {display:block;min-width:0;-webkit-tap-highlight-color:transparent}
:host([hidden]),[hidden] {display:none!important}
* {box-sizing:border-box}
.carousel {container-type:inline-size;display:flex;align-items:center;gap:3px;height:52px;color:var(--primary-text-color);font-family:var(--signature-font-family,var(--ha-font-family-body,inherit))}
.rail {display:flex;gap:7px;min-width:0;flex:1;height:52px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;scroll-snap-type:x mandatory;overscroll-behavior-inline:contain}
.rail::-webkit-scrollbar {display:none}
.activity,.empty {height:52px;min-width:0;display:flex;gap:5px;align-items:center;padding:2px 6px;border-radius:var(--signature-card-border-radius,22px);background:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));border:1px solid var(--signature-card-border-color,color-mix(in srgb,var(--primary-text-color) 5%,transparent));box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0/.035)));scroll-snap-align:start}
.rail>.activity {flex:0 0 auto;width:max-content;max-width:100%}
@media (hover:hover) {
  .activity:hover {
    --activity-hover-tint:color-mix(in srgb,currentColor calc(var(--signature-card-hover-opacity,.03)*100%),transparent);
    background-image:linear-gradient(var(--activity-hover-tint),var(--activity-hover-tint));
  }
}
.empty {width:100%;padding-inline:14px;color:var(--secondary-text-color);font-size:13px}
button,input {font:inherit;color:inherit}
button {border:0;cursor:pointer;background:transparent;padding:0}
button,input,.rail {outline:none}
button:disabled,input:disabled {opacity:.42;cursor:default}
.carousel:not([data-pointer]) :is(button,input,.rail):focus-visible {
  outline:2px solid color-mix(in srgb,var(--primary-text-color) 38%,transparent);outline-offset:-2px
}
.rail {border-radius:var(--signature-card-border-radius,22px)}
/* A dedicated artwork column keeps image pixels out of the intrinsic tile width. */
.main {--art-size:clamp(28px,5.3cqi,45px);flex:0 1 auto;min-width:0;min-height:44px;display:grid;grid-template-columns:var(--art-size) minmax(0,max-content);align-items:center;gap:6px;border-radius:12px;text-align:start}
.main:disabled {opacity:1;pointer-events:none}
.art {height:34px;position:relative;display:grid;grid-template:minmax(0,1fr) / minmax(0,1fr);place-items:center}
.copy {display:grid;align-content:center;min-width:0;gap:1px}
.name,.detail {display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.2}
.name {font-size:13px;font-weight:650}
.detail {font-size:11px;color:var(--secondary-text-color)}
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
.volume output {min-width:26px;text-align:end;font-size:11px;font-variant-numeric:tabular-nums}
.step {--mdc-icon-size:20px}
:host(:dir(rtl)) .step ha-icon {transform:scaleX(-1)}
@media(pointer:coarse){.step {display:none}}
`;function cn(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function Ke(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function ds(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(_a.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&Ke(t,je.volume)?"volume":["tv","projector"].includes(i)&&Ke(t,je.turn_on|je.turn_off)?"power":Ke(t,je.play|je.pause)?"play_pause":Ke(t,je.volume)?"volume":Ke(t,je.turn_on|je.turn_off)?"power":"none"}function ka(e,t,n){if(!cn(t))return;let i=e.entity.split(".")[0],a=ln.has(t.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(_a.has(i)||i==="media_player"&&Ke(t,je[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&Ke(t,je.volume))return"media_player.volume_set";if(n==="play_pause"){let r=t.state==="playing"||t.state==="buffering";if(Ke(t,r?je.pause:je.play))return r?"media_player.media_pause":"media_player.media_play"}}}function Aa(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!cn(t)||ln.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:sn(t)}function us(e,t,n,i,a=Aa(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return Be(e,t.secondary,t.entity).text;if(!cn(n))return Pe(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!ln.has(n.state)&&r.media_title?a?r.media_title+" · "+De(a.position):r.media_title:Pe(e,t.entity)}function Sa(e){let{hass:t,item:n,entity:i,mode:a}=e.current,r=Aa(n,i,a);e.ticking=!!r?.ticking;let o=us(t,n,i,a,null),s=r?" · "+De(r.position):"";if(e.detail.classList.toggle("with-clock",!!r),e.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),u=" · "+De(c);e.clock.dataset.reserve!==u&&(e.clock.dataset.reserve=u)}R(e.detailLabel,o),R(e.clockValue,s);let l=[e.name.textContent,o+s].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}function Ca(e){let t=!document.hidden&&Array.from(e.rows.values()).some(n=>n.ticking);t&&!e.clock?e.clock=setInterval(e.tick,1e3):!t&&e.clock&&(clearInterval(e.clock),e.clock=void 0)}var ni=e=>e==null||e==="none"||e.action==="none";function va(e,t){let{current:n,host:i}=e,a=ka(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:t/100}),be(n.hass,i,n.item.entity,r,t==null?e.command:e.input)}function ps(e){let t=w("article","activity"),n=w("button","main"),i=w("span","art"),a=w("span","copy"),r=w("span","name"),o=w("span","detail"),s=w("span","detail-label",o),l=w("span","detail-clock",o),c=w("span","clock-value",l);a.append(r,o),n.append(i,a);let u=w("button","command"),h=oe("mdi:power");u.append(h);let m=w("label","volume"),p=w("input","level"),x=w("output","percentage");p.type="range",p.min=0,p.max=100,p.step=1,x.setAttribute("aria-hidden","true"),m.append(p,x),t.append(n,u,m);let g={el:t,host:e,main:n,art:i,name:r,detail:o,detailLabel:s,clock:l,clockValue:c,command:u,glyph:h,volume:m,input:p,output:x};u.addEventListener("click",()=>va(g)),p.addEventListener("pointerdown",()=>{clearTimeout(g.reconcile),g.dragging=!0});for(let f of["pointerup","pointercancel","lostpointercapture","blur"])p.addEventListener(f,()=>{g.dragging=!1});return p.addEventListener("input",()=>{x.textContent=p.value+" %"}),p.addEventListener("change",()=>{va(g,Number(p.value)),clearTimeout(g.reconcile),g.reconcile=setTimeout(()=>{!g.dragging&&g.el.isConnected&&g.serverLevel!=null&&(p.value=String(g.serverLevel),x.textContent=g.serverLevel+" %")},2e3)}),g}function ms(e,t,n,i,a){let r=e.current?.hass,o=e.policyParent!==n||e.policyItem!==t;if(!o&&r&&r.connection===i.connection&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&e.ids.every(p=>r.states?.[p]===i.states?.[p])&&e.alertSensors.every(p=>r.states?.[p]===i.states?.[p]))return;let s=i.states?.[t.entity],l=ds(t,s);e.current={hass:i,item:t,entity:s,mode:l};let c=t.name??s?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",c),e.name.textContent=c,Sa(e),e.main.disabled=t.tap_action!=null&&ni(t.tap_action)&&ni(t.hold_action)&&ni(t.double_tap_action),ne(e.main,i,e.host,t.entity,t);let u=JSON.stringify([t.entity,t.illustration||t.image,t.icon,s?.attributes?.entity_picture,s?.attributes?.icon,i.themes?.darkMode,!!s]);if(e.artKey!==u){let p=Ie(i,t.entity,t);e.artwork?e.artwork.replaceWith(p):e.art.append(p),e.artwork=p,e.artKey=u}else e.artwork.localName==="ha-state-icon"&&(e.artwork.hass=i,e.artwork.stateObj=s);o&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:At(n.alert_manager,t.alert_manager)},e.alertSensors=Wt(e.policy),e.ids=ue(t));let h=e.alertSensors.map(p=>i.states?.[p]);if(o||e.lang!==a||h.some((p,x)=>e.sources[x]!==p)){let p=me(i,e.policy,e.ids);e.badge?.remove(),p&&e.art.append(p),e.badge=p,e.sources=h,e.lang=a,xe(e.el,i,e.policy,e.ids)}let m=ka(t,s,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let p=["playing","buffering"].includes(s?.state),x=cn(s)&&!ln.has(s.state);e.glyph.icon=l==="power"?"mdi:power":p?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!m;let g=l==="power"?a[x?5:4]:a[p?7:6];e.command.title=g+" · "+c,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(x)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let p=s?.attributes?.volume_level,x=typeof p=="number"&&Number.isFinite(p),g=x?Math.round(Math.max(0,Math.min(1,p))*100):null;e.input.disabled=!m||!x,e.input.setAttribute("aria-label",a[8]+" · "+c);let f=g!==e.serverLevel;e.serverLevel=g,!e.dragging&&f&&(e.input.value=String(g??0),e.output.textContent=x?g+" %":"—")}}function ii(e){let{rail:t,prev:n,next:i}=e,a=t.scrollWidth>e.frame.clientWidth+1,r=Math.abs(t.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=t.scrollWidth-t.clientWidth-1}function wa(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),o=t>0?r.find(s=>s>1):r.findLast(s=>s<-1);n.scrollBy({left:(o??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function hs(e){let t=document.createElement("style");t.textContent=cs;let n=w("div","carousel"),i=w("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=w("button","step"),r=w("button","step"),o=w("div","empty");a.append(oe("mdi:chevron-left")),r.append(oe("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,o),e.replaceChildren(t,n);let s={root:e,frame:n,rail:i,prev:a,next:r,empty:o,rows:new Map,subscriptions:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),s.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",s.onTab,!0),a.addEventListener("click",()=>wa(s,-1)),r.addEventListener("click",()=>wa(s,1)),i.addEventListener("scroll",()=>ii(s),{passive:!0}),s.tick=()=>{if(!document.hidden)for(let l of s.rows.values())l.ticking&&Sa(l);Ca(s)},document.addEventListener("visibilitychange",s.tick),s.observer=new ResizeObserver(()=>{s.navigationFrame=requestAnimationFrame(()=>ii(s))}),s.observer.observe(i),Et.set(e,s),s}function Ea(e){for(let t of e.subscriptions.values())t.disposed=!0,t.stop?.();e.subscriptions.clear()}function fs(e,t,n){if(e.config===t&&e.connection===n.connection)return;e.connection!==n.connection&&Ea(e);let i=new Map;e.itemRules=new WeakMap,e.config=t,e.connection=n.connection;function a(){e.refreshPending||(e.refreshPending=!0,queueMicrotask(()=>{e.refreshPending=!1,Et.get(e.root)===e&&ai(e.root,e.config,e.hass)}))}function r(o,s,l){if(!o||o.enabled===!1)return;let c=o.condition==="screen"&&typeof o.media_query=="string",u=rt(o)&&n.connection?.subscribeMessage;if(!c&&!u){Array.isArray(o.conditions)&&o.conditions.forEach(g=>r(g,s,l));return}let h=c?o:ot(o,s.entity),m=JSON.stringify(h),p=i.get(m)??e.subscriptions.get(m),x=p??{};if(i.set(m,x),l.set(o,x),!p)if(c){let g=matchMedia(o.media_query);g.addEventListener("change",a),x.stop=()=>g.removeEventListener("change",a)}else n.connection.subscribeMessage(g=>{if(x.disposed)return;let f=typeof g.result=="boolean"?g.result:void 0;x.result!==f&&(x.result=f,a())},{type:"subscribe_condition",condition:h}).then(g=>{if(x.disposed)return g();x.stop=g}).catch(()=>{})}for(let o of t.items??[])if(Array.isArray(o?.visibility)){let s=new Map;e.itemRules.set(o,s),o.visibility.forEach(l=>r(l,o,s))}for(let[o,s]of e.subscriptions)i.has(o)||(s.disposed=!0,s.stop?.());e.subscriptions=i}function za(e){let t=Et.get(e);if(t){Et.delete(e),Ea(t),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0),document.removeEventListener("visibilitychange",t.tick),clearInterval(t.clock);for(let n of t.rows.values())clearTimeout(n.reconcile);Ze(t,!0)}}function ai(e,t,n){let i=Et.get(e)??hs(e);i.hass=n,fs(i,t,n);let a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=xa[a]??xa.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",t.name??r[0]);let o=new Map;for(let[c,u]of(t.items??[]).entries())typeof u?.entity=="string"&&Le(n,u.visibility,u.entity,h=>i.itemRules.get(u)?.get(h)?.result)&&o.set(c,u);for(let[c,u]of i.rows)o.has(c)||(clearTimeout(u.reconcile),i.observer.unobserve(u.el),u.el.remove(),i.rows.delete(c));let s=null;for(let[c,u]of o){let h=i.rows.get(c);h||(h=ps(e.host),h.el.dataset.pinIndex=String(c+1),i.rows.set(c,h),i.observer.observe(h.el),i.rail.insertBefore(h.el,s?s.nextElementSibling:i.rail.firstElementChild)),ms(h,u,t,n,r),s=h.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=r[1];let l=!o.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;Ze(i,!l),ii(i),Ca(i)}var Ma=new WeakMap,dn=new WeakMap,gs=6e4,bs=1024,ys=new Set(["tap_action","hold_action","double_tap_action","visibility","alert_manager","pin","reactions"]),xs=e=>typeof e=="string"&&/{[{%#]/.test(e);function La(e){let t=ke(e)==="flow",n=[];function i(a,r,o){if(xs(a))n.push({path:r,template:a,entity:o});else if(a&&typeof a=="object"){let s=t&&r.at(-2)==="slots"?a.primary:null,l=typeof s=="string"&&s.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],c=a.entity||l||o;for(let[u,h]of Object.entries(a))u!=="entity"&&!ys.has(u)&&i(h,[...r,u],c)}}return i(e,[],e.entity),n}function vs(e,t,n){let i=Ma.get(e);i||Ma.set(e,i=new Map);let a=JSON.stringify([t.template,t.entity||""]),r=i.get(a);if(!r){let o=dn.get(e)?.get(a);dn.get(e)?.delete(a),r={listeners:new Set,value:o?.expires>Date.now()?o.value:""},i.set(a,r);let s={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(s.variables={entity:t.entity,config:{entity:t.entity}}),r.subscription=Promise.resolve().then(()=>e.subscribeMessage(l=>{if(!r.listeners.size)return;r.received=!l.error;let c=l.error?"":l.result??"";if(c!==r.value){r.value=c;for(let u of r.listeners)u(c)}},s)).catch(()=>{})}return r.listeners.add(n),n(r.value),()=>{if(r.listeners.delete(n),!r.listeners.size){if(i.delete(a),r.received){let o=dn.get(e);o||dn.set(e,o=new Map),o.set(a,{value:r.value,expires:Date.now()+gs}),o.size>bs&&o.delete(o.keys().next().value)}r.subscription.then(o=>o?.()).catch(()=>{})}}}function Na(e,t,n,i){if(!t.length)return{config:e,dispose(){}};let a=structuredClone(e),r=[];for(let o of t){let s=o.path.slice(0,-1).reduce((h,m)=>h[m],a),l=o.path.at(-1),c=[...new Set(Array.from(o.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),h=>h[1]||h[2]))],u=l==="secondary"&&c.length===1;s[l]=u?{text:"",entity:c[0]}:"",n?.subscribeMessage&&r.push(vs(n,o,h=>{(u?s[l].text:s[l])!==h&&(s[l]=u?{text:h,entity:c[0]}:h,i())}))}return{config:a,dispose(){for(let o of r)o()}}}var un=new Map,ri=36e5,ws=24*ri;function zt(e,t,n=0){let i=un.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},un.size>=32&&un.clear(),un.set(t,i));let a=l=>{let c=i.formatter.formatToParts(l),u=h=>Number(c.find(m=>m.type===h).value);return Date.UTC(u("year"),u("month")-1,u("day"))},r=a(e)+n*ws;if(i.dates.has(r))return i.dates.get(r);let o=(r-36*ri)/1e3,s=(r+36*ri)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);a(l*1e3)<r?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,s*1e3),s*1e3}var Ta=new WeakMap;function Pa(e,t,n,i=Date.now()){let a=[...new Set(t)].sort();if(!a.length||a.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let r;try{r=zt(i,n)}catch{return Promise.resolve(null)}let o=e.connection||e,s=Ta.get(o);s||Ta.set(o,s=new Map);let l=JSON.stringify([e.user?.id,n,r,a]),c=s.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;s.size>=128&&s.delete(s.keys().next().value);let u={at:i,pending:!0},h={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return u.promise=Promise.resolve().then(()=>e.callWS(h)).then(m=>{let p=new Map;for(let x of a){let g=null;for(let f of Array.isArray(m?.[x])?m[x]:[]){let y=new Date(f.start).getTime();y>=r&&y<i&&Number.isFinite(f.change)&&(g=(g??0)+f.change)}p.set(x,g)}return p}).catch(()=>null).finally(()=>{u.pending=!1}),s.set(l,u),u.promise}function oi(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function mt(e){if(!e)return null;let t=oi(e.statistic_ids),n=oi(e.subtract_statistic_ids??[]),i=oi(e.part_statistic_ids??[]),a=e.operation??"sum",r=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(s=>t.includes(s))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(s=>!t.includes(s)):i.length))return null;let o=[...new Set([...t,...n,...i])];return o.length>16?null:{total:t,subtract:n,part:i,operation:a,ids:o,factor:e.negate===!0?-r:r}}function si(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((o,s)=>o+t.get(s),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let a=i*e.factor;return Number.isFinite(a)?a:null}var ja=`
:host {display:block;min-width:0;container-type:inline-size}
* {box-sizing:border-box}
[hidden] {display:none!important}
ha-card {
  --radius:var(--signature-card-border-radius,22px);
  --surface:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));
  --ink:var(--primary-text-color,#202124);
  --muted:var(--secondary-text-color,#72777c);
  --control-surface:var(--signature-control-background,color-mix(in srgb,var(--ink) 6%,var(--surface)));
  --art:var(--signature-illustration-size,80px);
  display:grid;position:relative;min-width:0;isolation:isolate;color:var(--ink);
  background:var(--surface);border:1px solid var(--signature-card-border-color,color-mix(in srgb,var(--ink) 5%,transparent));
  border-radius:var(--radius);box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0/.035)));
  font-family:var(--signature-font-family,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif);
}
button,select,input {font:inherit;color:inherit}
button {border:0;background:transparent;padding:0;cursor:pointer;touch-action:manipulation}
button:focus-visible,select:focus-visible,input:focus-visible {outline:2px solid var(--primary-color,#2196f3);outline-offset:-2px}
.surface {position:absolute;inset:0;border-radius:max(0px,calc(var(--radius) - 1px));width:100%;height:100%;z-index:0}
@media (hover:hover){ha-card:not(.no-hover) .surface:hover {background:color-mix(in srgb,var(--ink) calc(100% * var(--signature-card-hover-opacity,.03)),transparent)}}
.body,.footer,.progress {position:relative;pointer-events:none;min-width:0}
.body button,.body select,.body input,.footer button,.footer input,.footer select {pointer-events:auto}
.body {display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto 1fr auto;align-content:center;align-items:center;gap:3px 8px}
.header {display:flex;align-items:center;gap:6px;min-width:0;grid-column:1;grid-row:1}
.glyph {width:36px;height:36px;border-radius:12px;display:grid;place-items:center;flex:none;--mdc-icon-size:22px}
.name,.label,.detail,.number,.caption {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.name {font-size:var(--signature-name-font-size,14px);font-weight:600;line-height:1.2}
.metrics {display:flex;align-items:center;min-width:0;gap:8px;grid-column:1;grid-row:2}
.metric {min-width:0;flex:1}
.label {font-size:13px;font-weight:500;line-height:16px}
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
.sub,.native button,.native select {position:relative;display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:30px;min-height:30px;border-radius:12px;font-size:12px;font-weight:500;background:var(--control-surface)}
.sub .glyph {--mdc-icon-size:18px;width:28px;height:28px;background:transparent}
.sub .caption {max-width:100%;line-height:1.1}
.sub.command {min-height:44px;min-width:44px;flex-direction:column;gap:1px}
.sub:disabled,.native button:disabled,.native input:disabled {opacity:.55;cursor:default}
.sub.active {background:color-mix(in srgb,var(--accent) 15%,var(--surface))}
.sub.flat {background:transparent}
${lt}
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
.panel.classic:not(.media):has(.commands .command) {
  --art-width:calc(var(--art) * var(--art-ratio,1));
  grid-template-rows:minmax(min-content,1fr) auto;gap:0;padding:7px 11px;
  & .body {grid-template-rows:16px minmax(0,1fr) auto;row-gap:0}
  &.large-title .body {grid-template-rows:auto minmax(0,1fr) auto}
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
.panel.heading {min-height:100px;padding:8px 18px}
.heading .body {grid-template-rows:minmax(32px,max-content) auto auto;gap:0 8px;align-content:center}
.heading .name {font-size:calc(var(--signature-name-font-size,14px) + 12px);letter-spacing:-.2px;white-space:normal;overflow-wrap:anywhere}
.heading .body:has(.header[hidden]) .label {line-height:20px}
.heading .value {min-height:44px;align-items:center;gap:4px;font-weight:400;color:var(--muted)}
.heading .number {font-size:calc(var(--signature-secondary-font-size,13px) + 3px)}
.heading .value ha-icon {--mdc-icon-size:14px}
.heading .number,.heading .unit {line-height:1.15}
.heading .badges {background:none;padding:0;height:44px}
.heading .body.has-art>.badges {top:-8px;right:-12px}
.heading .body.has-art>.badges.with-alert {right:20px}
.heading .badges .sub,.heading .badges .sub .glyph {width:44px;max-width:44px;height:44px;--mdc-icon-size:18px}
@container(min-width:521px) and (max-width:760px) {
  .panel.heading {min-height:114px;--art:var(--signature-panel-heading-illustration-size,96px)}
  .heading .body {grid-template-rows:minmax(32px,max-content) minmax(44px,1fr) auto;align-content:stretch}
  .heading .metrics {align-self:end}
}
@container(min-width:761px) {
  .heading .metric {display:flex;align-items:center;gap:8px}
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
  .panel.heading {padding-inline:12px;min-height:98px}
  .heading .body {grid-template-rows:minmax(28px,max-content) minmax(44px,1fr) auto;align-content:stretch}
  .heading .metrics {align-self:end}
  .heading .name {font-size:calc(var(--signature-name-font-size,14px) + 8px)}
  .panel.heading:has(.metrics[hidden]) {min-height:100px}
  .panel.strip {padding-block:13px}
  .panel.strip .metrics {display:grid;gap:4px}
  .strip .metric {grid-template-columns:minmax(0,1fr) auto;grid-template-rows:16px minmax(36px,max-content);gap:4px}
  .strip .label,.strip .value {grid-column:1}
  .strip .detail {grid-row:1;grid-column:2;justify-self:end}
  .strip .inline-commands {grid-row:2}
}
@container(max-width:300px){.room:not(.illustrated),.panel:not(.expanded){--art:min(var(--signature-illustration-size,80px),25cqw)}.metrics{gap:4px}}
.heading .body:has(.metrics[hidden]) {grid-template-rows:1fr}
.heading .body:has(.metrics[hidden]) .art {grid-row:1}

.title-detail { margin-inline-start:auto;white-space:nowrap;color:var(--secondary-text-color);font-size:var(--signature-caption-font-size,12px) }
ha-card.panel.muted { min-height:0;padding:0 0 9px;background:transparent!important;border:0;box-shadow:none }
.panel.muted.heading .body { grid-template-rows:auto auto;row-gap:8px }
.panel.muted.heading .name { font-size:var(--signature-name-font-size,14px) }
.panel.muted.heading .metric { display:flex;flex-direction:column;align-items:flex-start;gap:2px }
.panel.muted.heading .value { order:-1;min-height:0;color:var(--primary-text-color);white-space:nowrap }
.panel.muted.heading .number { font-size:var(--signature-value-unit-font-size,16px);font-weight:var(--signature-font-weight-semibold,600) }
.panel.muted.heading :is(.unit,.label) { color:var(--secondary-text-color);font-size:var(--signature-caption-font-size,12px) }
.panel.muted.heading .label { white-space:normal }

`;var Mt=new WeakMap,et={action:"more-info"},We={action:"none"},li=e=>e===!0||e==="true",_s=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),pn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Fa(e,t,n){if(t=String(t??""),!(e._value===t&&e._bold===n)){if(e._value=t,e._bold=n,!n){R(e,t);return}e.replaceChildren(...t.split(/\*\*(.+?)\*\*/g).map((i,a)=>{if(!(a%2))return document.createTextNode(i);let r=w("strong");return r.textContent=i,r}))}}function ft(e,t,n,i,a){let r=i?.tap_action??a;e.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,ne(e,t.hass,t.root.host,n,{...i,tap_action:r||We})}function Lt(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:gt(t)?t.entity:t.entity||e.entity,index:n+1}]:[])}function tt(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var mn={temperature_entity:"room-temperature",humidity_entity:"room-humidity"},ks=Object.keys(mn);function gt(e){return ks.find(t=>tt(e,mn[t]))}function Ba(e,t){return Lt(e).find(n=>tt(n,mn[t]))?.entity}function As(e,t){let n=Lt(e),i=n.filter(h=>Le(t,h.visibility,h.entity)),a=!!(e.illustration||e.image);function r(h){let m=mn[h],p=i.find(g=>tt(g,m)),x=p?.entity;return x&&p?.show_state!==!1?{...p,entity:x,label:"",cls:m}:null}let o=r("temperature_entity"),s=a?null:r("humidity_entity"),l=n.some(h=>tt(h,"room-temperature")),u=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:u?[u]:[o,s].filter(Boolean),buttons:i.filter(h=>!gt(h))}}function Ss(e,t){let n=[];if(e.show_state!==!1&&(e.entity||e.state!=null)){let i=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.variant==="heading"&&!e.title||e.title&&e.title!==i);n.push({...e,label:a?i:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[i,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||li(a.enabled))&&Le(t,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function Oa(e,t){let n=e.states[t.entity],i=n?.attributes||{},a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=t.state??(a&&(i.media_title||i.app_name)||Pe(e,t.entity)),o=[a&&(i.media_artist||i.media_series_title),i.source,Be(e,t.secondary,t.entity).text],s=new Set([String(r).trim().toLowerCase()]),l=o.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let u=c.toLowerCase();return!c||s.has(u)?!1:(s.add(u),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function ci(e,t,n,i){let a=t.states[n],r=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,a?.attributes?.icon,a?.attributes?.entity_picture]);r!==e._artKey&&(e._artKey=r,e.replaceChildren(Ie(t,n,i))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=a)}function Cs(e){let t=w("style");t.textContent=ja;let n=w("ha-card"),i=w("button","surface",n),a=w("div","body",n),r=w("div","header",a),o=w("div","glyph",r),s=w("div","name",r),l=w("span","title-detail",r),c=w("div","metrics",a),u=w("button","detail",a),h=w("div","art",a),m=w("div","art-inner",h),p=w("button","art-trigger",h),x=w("div","badges",r),g=w("div","alert",a),f=w("div","footer",n),y=w("div","commands",f),_=w("div","native",f),S=w("div","progress",n),M=w("span","elapsed",S),C=w("progress","",S),A=w("span","total",S),z={root:e,card:n,surface:i,body:a,header:r,glyph:o,name:s,titleDetail:l,metrics:c,detail:u,artwork:h,artInner:m,artButton:p,badges:x,alert:g,footer:f,commands:y,native:_,progress:S,elapsed:M,bar:C,total:A,rows:new Map,subs:new Map};return e.replaceChildren(t,n),Mt.set(e,z),z}function Ra(e,t,n,i){let a=Mt.get(e);(!a||a.card.parentNode!==e)&&(hn(e),a=Cs(e)),a.config=t,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!t.multiline),r.classList.toggle("no-hover",t.hover===!1),r.style.setProperty("--accent",U(t.color));let o=U(t.border_color,"");r.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";li(t.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",s||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=ue(t),c=me(n,t,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),xe(r,n,t,l),ft(a.surface,a,t.entity,t,pn(t.entity)?et:We),a.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),a}function qa(e,t,n){let{config:i,hass:a}=e;R(e.name,t),R(e.titleDetail,i.title_detail??""),e.titleDetail.hidden=!i.title_detail,e.glyph.hidden=!n,n&&(ci(e.glyph,a,i.entity,{icon:i.icon}),Ne(e.glyph,i,a,i.entity)),e.header.hidden=!t&&!n&&e.badges.hidden}function Da(e,t,n){let{hass:i,config:a}=e;if(n){ci(e.artInner,i,a.entity,t);let s=e.artInner.firstChild;n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let r=q(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let o=n?e.body:e.header;return e.badges.parentNode!==o&&o.append(e.badges),!!n}function Es(e){let t=w("div","metric"),n=w("div","label",t),i=w("button","value",t),a=w("span","metric-icon",i),r=e.cls==="room-temperature"?w("span","temperature-reading",i):i,o=w("span","number",r),s=w("span","unit",r),l=w("button","detail",t),c=w("div","inline-commands",t);return{el:t,label:n,value:i,glyph:a,number:o,unit:s,detail:l,inline:c}}function zs(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function Ia(e,t,n){let i=Math.max(0,Math.min(6,Math.trunc(q(t.decimals)??2)));return{value:n===null?"—":new Intl.NumberFormat(e.locale?.language||e.language,{minimumFractionDigits:i,maximumFractionDigits:i}).format(n),unit:n===null?"":t.unit||""}}function ht(e,t,n,i){let{hass:a}=t,r;n.statistics?r=Ia(a,n.statistics,si(mt(n.statistics),i)):r=n.state!=null?zs(n.state,n.unit):qe(a,n.entity,n.attribute,n.precision);let o=n.unit??r.unit,s=o;if(n.cls==="room-temperature"){let u=r.text??n.state;o&&(s=typeof u=="string"&&u.startsWith(r.value)&&u.endsWith(o)?u.slice(r.value.length):" "+o),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}R(e.number,r.value),R(e.unit,s),e.unit.hidden=!s;let l=n.tap_action??(pn(n.entity)?et:We);ft(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(pn(n.entity)?et:We)},l),e.value.setAttribute("aria-label",[n.label,r.value,o].filter(Boolean).join(" "));let c=Be(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let u=Ia(a,n.secondary_statistics,si(mt(n.secondary_statistics),e.secondaryValid?i:null));c.text=[u.value,u.unit].filter(Boolean).join(" ")}Fa(e.detail,c.text,t.config.secondary_bold),e.detail.hidden=!c.text,ft(e.detail,t,c.entity||n.entity,{},c.entity?et:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function di(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),R(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(oe(n.icon))),Ne(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,ht(e,t,n,null);return}let a=mt(n.statistics),r=mt(n.secondary_statistics);if(!a){e.request=null,ht(e,t,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...a.ids,...r?.ids||[]])];e.secondaryValid=!!r&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=e.secondaryValid?s:a.ids,c=Date.now(),u;try{u=zt(c,o)}catch{e.request=null,ht(e,t,n,null);return}let h=JSON.stringify([i.user?.id,o,u,l]),m=i.connection||i;if((e.statisticsKey!==h||e.connection!==m)&&(e.statisticsKey=h,e.connection=m,e.changes=null),document.hidden){ht(e,t,n,e.changes);return}let p=Pa(i,l,o,c);e.request!==p&&(e.request=p,p.then(x=>{if(!(e.request!==p||!e.el.isConnected||Mt.get(t.root)!==t)){if(zt(Date.now(),o)!==u){di(e,t,e.item);return}e.changes=x,ht(e,t,e.item,x)}})),ht(e,t,n,e.changes)}function Ms(e){let t=[...e.rows.values()].some(n=>mt(n.item?.statistics));t!==!!e.refreshStatistics&&(t?(e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!document.hidden){for(let n of e.rows.values())n.item.statistics&&di(n,e,n.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics),document.hidden||(e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10))):Wa(e))}function Wa(e){clearTimeout(e.statisticsTimer),e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function Va(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function $a(e,t){let n=new Set;t.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let o=e.rows.get(r);o||e.rows.set(r,o=Es(i)),Va(e.metrics,o.el,a),di(o,e,i)});for(let[i,a]of e.rows)n.has(i)||(a.request=null,a.el.remove(),e.rows.delete(i));Ms(e),e.metrics.hidden=t.length===0}function Ls(e,t){let n=t.type==="select";if(n)return{...$e(e.root.host),selector:n};let i=w("button","sub"),a=w("span","glyph",i),r=w("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function Ns(e,t,n){let{hass:i}=t,a=e.el,r=i.states[n.entity],o=n.name??r?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",o||"Commande"),a.title=o,e.selector){e.update(i,n.entity,o,s,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!_s(r.state):li(n.active),c=n.type==="badge"||tt(n,"room-status"),u=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",u),u==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let h=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&h.push(o),!c&&(n.show_state||n.attribute)&&h.push(He(i,n.entity,n)),R(e.caption,h.join(" ")),e.caption.hidden=!h.length,e.glyph.hidden=n.show_icon===!1,ci(e.glyph,i,n.entity,{icon:n.icon});let m=l&&r?.attributes?.rgb_color,p=Array.isArray(m)&&m.length===3&&m.every(Number.isFinite)?"rgb("+m.join(",")+")":void 0,x=n.color||p||(l?t.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",U(x)),Ne(e.glyph,{...n,color:x,show_background:!c&&n.show_background!==!1},i,n.entity);let g=U(n.icon_outline_color,"");e.glyph.style.webkitTextStroke=g?"1.5px "+g:"";let f=u==="switch"?{action:"toggle"}:pn(n.entity)?et:We;ft(a,t,n.entity,n,f),s&&(a.disabled=!0),a.dataset.disabled=String(s),s&&ne(a,i,t.root.host,n.entity,{tap_action:We,hold_action:We,double_tap_action:We})}function Ha(e,t,n){let i=new Set,a=new Map;for(let r of t){let o=n(r,a);if(!o)continue;let s=r.index;i.add(s);let l=e.subs.get(s),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=Ls(e,r),e.subs.set(s,l));let u=a.get(o)||0;Va(o,l.el,u),Ns(l,e,r),a.set(o,u+1)}for(let[r,o]of e.subs)i.has(r)||(o.el.remove(),e.subs.delete(r));return e.commands.hidden=!a.get(e.commands),e.badges.hidden=!a.get(e.badges),a}function Ka(e,t){let n=e.config,i=t?JSON.stringify([n.entity,n.hide]):"";e.controlKey!==i&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=i,t&&(e.nativeControls=Ut(e.native,{entity:n.entity,controls:"media",hide:n.hide},e.root.host))),e.nativeControls?.update(e.hass),t||(e.native.hidden=!0)}function ui(e,t){let n=e.config,a=t&&n.media_layout==="aligned"&&n.media_progress===!0&&Oa(e.hass,n).active?sn(e.hass.states[n.entity]):null,r=a?.duration!=null?a:null,o=t?null:q(n.progress?.value);e.progress.hidden=!r&&o===null,e.elapsed.hidden=e.total.hidden=!r,r?(R(e.elapsed,De(r.position)),R(e.total,De(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",De(r.position)+" / "+De(r.duration))):o!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,o)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=U(n.progress?.color,"var(--accent)"),r?.ticking&&!e.tick?e.tick=setInterval(()=>{e.root.host.isConnected?ui(e,!0):(clearInterval(e.tick),e.tick=null)},1e3):!r?.ticking&&e.tick&&(clearInterval(e.tick),e.tick=null)}function Ua(e,t,n){let i=Ra(e,t,n,"room"),a=As(t,n),r=Math.max(1,Math.min(6,Math.round(q(t.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),Da(i,t,a.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0,$a(i,a.metrics);let o=Be(n,t.secondary,t.entity);Fa(i.detail,o.text,t.secondary_bold),i.detail.hidden=!o.text,ft(i.detail,i,o.entity,{},o.entity?et:We);let s=t.room_measures_position==="header"&&!a.illustrated&&!o.text&&!a.metrics.some(h=>h.cls==="state");i.metrics.classList.toggle("in-header",s),i.header.classList.toggle("with-metrics",s);let l=Ha(i,a.buttons,h=>h.type==="badge"||tt(h,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let u=Math.max(0,c-(s?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+u+"px)":(o.text?180:156)+u+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,qa(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!a.illustrated&&t.show_icon!==!1),Ka(i,!1),ui(i,!1)}function Ja(e,t,n){let i=Ra(e,t,n,"panel"),a=t.entity?.startsWith("media_player."),r=!a&&["heading","strip"].includes(t.variant)?t.variant:"classic";i.card.classList.add(r),!a&&r==="classic"&&t.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=t,s;if(a){let p=["expanded","aligned"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(p);let x=Oa(n,t),g=n.states[t.entity]?.attributes.entity_picture,f=p==="classic"||x.active;f?p==="expanded"&&(o={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}}):o={...t,icon:"mdi:speaker",illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!1}};let y=f&&o.illustration?.media_artwork===!0&&typeof g=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(g)&&!/[\x00-\x1f\x7f]/.test(g)?g:"";i.card.classList.toggle("art-tint",!!y),i.card.style.setProperty("--media-image",y?"url("+JSON.stringify(y)+")":"none"),s=[{entity:t.entity,state:x.title,secondary:x.detail,tap_action:t.value_tap_action,slot:1}]}else s=Ss(t,n);let l=!!(o.illustration||o.image);Da(i,o,r!=="strip"&&l),i.artButton.hidden=!0,$a(i,s);let c=Lt(t).filter(p=>Le(n,p.visibility,p.entity)),u=a&&c.find(p=>tt(p,"signature-media-open"));u&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=u.index,i.artButton.setAttribute("aria-label",u.name||"Détails"),ft(i.artButton,i,u.entity,u,et)):delete i.artButton.dataset.pinIndex,Ha(i,c,(p,x)=>p===u&&!i.artwork.hidden?null:p.type==="badge"?i.badges:(x.get(i.commands)||0)<3?i.commands:null);let h=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",m=r==="classic"||r==="heading"&&!s.some(p=>p.primary);qa(i,t.title||(m?h:""),!1),Ka(i,a),ui(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function hn(e){let t=Mt.get(e);if(t){Mt.delete(e),Wa(t);for(let n of t.rows.values())n.request=null;clearInterval(t.tick),t.nativeControls?.dispose()}}var Ga=new WeakMap;function Ue(e,t){Ga.set(e,t),JSON.stringify(e.data)!==JSON.stringify(t)&&(e.data=structuredClone(t))}function bt(e){return Ga.get(e)??{}}var ye=(e,t,n={text:{}})=>({fr:e,en:t,selector:n}),_e=(e,t)=>ye(e,t,{boolean:{}}),Me=(e,t,n,i,a=1)=>ye(e,t,{number:{mode:"box",...n==null?{}:{min:n},...i==null?{}:{max:i},step:a}}),Nt=(e,t)=>ye(e,t,{object:{}}),Tt=(e,t)=>ye(e,t,{entity:{}}),nt=(e,t)=>ye(e,t,{text:{multiline:!0}}),Je=(e,t,n)=>({fr:e,en:t,options:n}),Ya={show_name:_e("Afficher le nom","Show name"),show_icon:_e("Afficher l’icône","Show icon"),show_background:_e("Afficher le fond","Show background"),hover:_e("Effet au survol","Hover effect"),state:nt("Valeur personnalisée ou Jinja","Custom value or Jinja"),precision:Me("Décimales","Decimal places",0,6),fixed_precision:_e("Garder les zéros après la virgule","Keep trailing zeros"),numeric_only:_e("Afficher un tiret si la valeur est indisponible","Use a dash for unavailable readings"),icon_color:ye("Couleur de l’icône","Icon color"),background:ye("Couleur du fond","Background color"),border_color:ye("Couleur de bordure","Border color"),icon_opacity:Me("Opacité de l’icône","Icon opacity",0,1,.05),icon_opacity_unavailable:Me("Opacité si indisponible","Unavailable opacity",0,1,.05),opacity:Me("Opacité","Opacity",0,1,.05),color_background:_e("Teinter le fond","Tint the background"),multiline:_e("Texte sur plusieurs lignes","Wrap text"),secondary_bold:_e("Autoriser le gras dans le texte secondaire","Allow bold secondary text"),value_background:_e("Afficher le fond de la valeur","Show value background"),name_lines:Me("Lignes du nom","Name lines",1,2),flat_button_padding:Me("Marge des commandes sans fond (px)","Flat control padding (px)",0,8),subtitle:nt("Libellé secondaire","Subtitle"),presence_indicators:_e("Afficher les avatars et leur point de présence","Show avatars and presence indicators"),commands_only:_e("Afficher uniquement les commandes","Show commands only"),sub_button_columns:Me("Colonnes de commandes","Control columns",1,12),sub_button_layout:Je("Disposition des boutons","Button layout",[["inline","En ligne","Inline"],["below","Sous la valeur","Below"],["responsive","Sous la valeur sur petit écran","Below on narrow screens"]]),control_layout:Je("Disposition des commandes intégrées","Built-in control layout",[["inline","En ligne","Inline"],["stacked","Sous le titre","Below the title"]]),sub_buttons_position:Je("Ordre des commandes","Control order",[["start","Avant les commandes intégrées","Before built-in controls"],["end","Après les commandes intégrées","After built-in controls"]]),art_align:Je("Cadrage de l’illustration","Artwork alignment",[["default","Par défaut","Default"],["center","Centrée","Centered"]]),card_only_action:_e("Utiliser l’action de la carte entière","Use only the card action"),progress_max:Me("Maximum de la progression","Progress maximum",.01,null,"any"),icon_rgb:_e("Reprendre la couleur de la lumière","Use the light color"),icon_rgb_outline:_e("Contour pour les couleurs peu contrastées","Outline low-contrast colors"),text_value_size:Me("Taille de la valeur textuelle (px)","Text value size (px)",10,32),secondary_swatch_attribute:ye("Attribut de couleur du texte secondaire","Secondary color attribute"),secondary_swatch_empty_attribute:ye("Attribut signalant l’absence de couleur","Attribute signaling that the color is absent"),title:ye("Titre","Title"),title_detail:ye("Texte à côté du titre","Text next to title"),title_size:Je("Taille du titre","Title size",[["standard","Standard","Standard"],["large","Grand adaptatif","Large adaptive"]]),light_entity:ye("Lumière (facultative)","Light (optional)",{entity:{filter:[{domain:"light"}]}}),mode_entity:Tt("Entité indiquant le mode actif","Entity indicating the active mode"),mode_state:nt("État du mode calculé en Jinja (facultatif)","Mode state computed with Jinja (optional)"),muted:_e("Masquer le fond du panneau","Hide panel background"),metric_icon:ye("Icône de la valeur","Reading icon",{icon:{}}),value_tap_action:ye("Appui sur la valeur","Value tap",{ui_action:{}}),header_buttons:Je("Style des boutons","Button style",[["standard","Pastilles","Pills"],["tiles","Tuiles","Tiles"]]),feedback_entity:Tt("Horodatage du retour visuel","Feedback timestamp"),feedback_seconds:Me("Durée du retour visuel (s)","Feedback duration (s)",1),feedback_color:ye("Couleur du retour visuel","Feedback color"),badge_start:nt("Compteur à gauche","Badge at start"),badge_end:nt("Compteur à droite","Badge at end"),badge_start_color:ye("Couleur du compteur à gauche","Start badge color"),badge_end_color:ye("Couleur du compteur à droite","End badge color"),group_name:ye("Groupe de commandes","Control group"),width:Me("Largeur (px)","Width (px)",1),active:nt("État actif ou Jinja","Active state or Jinja"),disabled:nt("Désactivation ou Jinja","Disabled state or Jinja"),selection_entity:Tt("Entité indiquant la scène active","Active scene entity"),selection_light:Tt("Lumière associée","Associated light"),light_reading:Je("Valeur de la lumière","Light reading",[["default","État de la lumière","Light state"],["brightness","Luminosité en %","Brightness percentage"]]),enabled:_e("Activer","Enabled"),range:Nt("Curseur","Slider"),fill:Nt("Remplissage proportionnel","Proportional fill"),color_thresholds:Nt("Seuils de couleur","Color thresholds"),icon_actions:Nt("Actions de l’icône","Icon actions"),hide:Nt("Commandes multimédias masquées","Hidden media controls"),min:Me("Minimum","Minimum",null,null,"any"),max:Me("Maximum","Maximum",null,null,"any"),step:Me("Pas","Step",1e-6,null,"any"),unit:ye("Unité","Unit"),label:ye("Libellé accessible","Accessible label"),end_value:ye("Libellé du dernier cran","Final step label"),reference_entity:Tt("Entité de référence","Reference entity"),value:Me("Valeur","Value",null,null,"any"),transition:Je("Transition","Transition",[["smooth","Progressive","Smooth"],["hard","Par paliers","Stepped"]]),threshold_background:_e("Teinter le fond","Tint the background")},pi=["show_icon","color","icon_color","icon_opacity","icon_opacity_unavailable"],Xa=["show_name","show_state","state","image_url","hover"],Ts=["attribute","precision","color_thresholds"],fn=["secondary_entity","secondary_text"];function Za(e,t){switch(e){case"compact":return[...Xa,...pi,...Ts,...fn,"icon_rgb","icon_rgb_outline","color_background","name_lines","multiline","secondary_bold","value_background","text_value_size","secondary_swatch_attribute","secondary_swatch_empty_attribute"];case"square":return[...Xa,...pi,"color_thresholds",...fn,"art_align","card_only_action","progress_max"];case"thermostat":case"cover":case"humidifier":return["color","icon_color"];case"room":return["image_url","border_color",...!t.illustration&&!t.image?pi:["color"]];case"panel":return t.entity?.startsWith("media_player.")?["show_name","image_url","title","color","icon_color","icon_opacity","hover",...fn,"hide"]:["show_name","show_state","state","image_url","hover","color","icon_color","icon_opacity","precision","color_thresholds","title",...["heading","strip"].includes(t.variant)?[]:["title_size"],"title_detail","metric_icon","muted",...fn];case"header":return["show_icon","color","icon_color","icon_opacity","header_buttons"];case"hue":return t.mode==="scene"?[]:t.mode==="brightness"?["color"]:t.mode==="animation"?["show_state","show_icon","color","icon_color"]:["show_state","color","icon_color"];default:return[]}}var Ge=`
  :host {
    display: block;
    min-width: 0;
    color: var(--primary-text-color);
  }
  ha-form, section, signature-data-editor {
    display: block;
    margin-block: 0 12px;
  }
  h3 {
    margin: 0 0 6px;
    font-size: .9rem;
    font-weight: 600;
  }
  details {
    min-width: 0;
    margin: 0;
    border-block-end: 1px solid var(--divider-color);
  }
  summary {
    display: flex;
    align-items: center;
    gap: 8px;
    box-sizing: border-box;
    min-height: 44px;
    padding-block: 8px;
    list-style: none;
    overflow-wrap: anywhere;
    cursor: pointer;
  }
  summary::-webkit-details-marker { display: none; }
  summary::after {
    content: "";
    flex: none;
    width: 7px;
    height: 7px;
    margin-inline: auto 5px;
    border-inline-end: 2px solid currentColor;
    border-block-end: 2px solid currentColor;
    color: var(--secondary-text-color);
    transform: translateY(-2px) rotate(45deg);
  }
  details[open] > summary::after { transform: translateY(2px) rotate(225deg); }
  summary ha-icon {
    --mdc-icon-size: 18px;
    flex: none;
    color: var(--secondary-text-color);
  }
  .editor-options {
    margin-block-start: 14px;
    border-block-start: 1px solid var(--divider-color);
  }
  .editor-options > details > summary { font-weight: 600; }
  details[open] { padding-block-end: 8px; }
  details > details { margin-inline-start: 10px; }
  details > details:last-child { border-block-end: 0; }
  section > details:first-of-type { border-block-start: 1px solid var(--divider-color); }
  section > button { margin-block-start: 8px; }
  .tools {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 4px;
    margin-block: 6px;
  }
  button {
    min-height: 44px;
    padding: 5px 12px;
    border: 0;
    border-radius: 9px;
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
    font: inherit;
    cursor: pointer;
  }
  button:disabled { opacity: .42; cursor: default; }
  button:focus-visible, summary:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: -2px;
  }
  button ha-icon { --mdc-icon-size: 18px; }
`;var er={path:["Destination (vue ou #popup)","Destination (view or #popup)"],variant:["Style","Style"],room_control_columns:["Colonnes de commandes","Control columns"],temperature_entity:["Température","Temperature"],humidity_entity:["Humidité","Humidity"],media_layout:["Lecteur média","Media layout"],information:["Informations","Readings"],media_progress:["Progression de lecture","Playback progress"],mode:["Mode éclairage","Light mode"],palette:["Palette","Palette"],pin:["Protection par code PIN","PIN protection"],reactions:["Réactions","Reactions"],links:["Destinations","Destinations"],addLink:["Ajouter une destination","Add destination"],newLink:["Nouvelle destination","New destination"]},Qa=(e,t,n)=>[e,t,n],gn=(...e)=>e.map(t=>Array.isArray(t)?Qa(...t):Qa(t,t,t)),tr={media_layout:gn(["classic","Classique","Classic"],["aligned","Aligné","Aligned"],["expanded","Étendu","Expanded"]),mode:gn(["light","Lumière","Light"],["brightness","Luminosité","Brightness"],["scene","Scène","Scene"],["animation","Animation","Animation"])};function nr(e,t){switch(e){case"room":return["room_control_columns"];case"panel":return t.entity?.startsWith("media_player.")?t.media_layout==="aligned"?["media_layout","media_progress"]:["media_layout"]:[["variant",gn(["classic","Classique","Classic"],["heading","Titre","Heading"],["strip","Bandeau","Strip"])],"information"];case"header":return[["variant",gn(["page","Page","Page"],["section","Section","Section"])]];case"hue":return["mode",...t.mode==="scene"?["palette","selection_entity","selection_light"]:t.mode==="light"?["light_reading"]:[]];default:return[]}}function yt(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,o=>o.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(a/2**(8*o))&255);let r=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let f=0;f<16;f++){let y=o+f*4;s[f]=i[y]<<24|i[y+1]<<16|i[y+2]<<8|i[y+3]}for(let f=16;f<64;f++){let y=s[f-15],_=s[f-2],S=r(y,7)^r(y,18)^y>>>3,M=r(_,17)^r(_,19)^_>>>10;s[f]=s[f-16]+S+s[f-7]+M>>>0}let[l,c,u,h,m,p,x,g]=n;for(let f=0;f<64;f++){let y=r(m,6)^r(m,11)^r(m,25),_=m&p^~m&x,S=g+y+_+t[f]+s[f]>>>0,M=r(l,2)^r(l,13)^r(l,22),C=l&c^l&u^c&u,A=M+C>>>0;g=x,x=p,p=m,m=h+S>>>0,h=u,u=c,c=l,l=S+A>>>0}[l,c,u,h,m,p,x,g].forEach((f,y)=>{n[y]=n[y]+f>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var Ps={en:{enabled:"Protect actions with a PIN",scope:"Protected actions",card:"Whole card",buttons:"Sub-buttons only",sub_buttons:"Sub-buttons (empty for all)",users:"Home Assistant accounts (empty for everyone)",code:"New PIN",save:"Save PIN",replace:"Replace PIN",present:"A PIN is configured.",missing:"Set a PIN to allow protected actions.",invalid:"Use digits only.",button:"Sub-button"},fr:{enabled:"Protéger les actions par un PIN",scope:"Actions à protéger",card:"Toute la carte",buttons:"Sous-boutons uniquement",sub_buttons:"Sous-boutons (vide pour tous)",users:"Comptes Home Assistant (vide pour tout le monde)",code:"Nouveau code PIN",save:"Enregistrer le code",replace:"Remplacer le code",present:"Un code PIN est défini.",missing:"Définissez un code pour autoriser les actions protégées.",invalid:"Utilisez uniquement des chiffres.",button:"Sous-bouton"}};function js(e,t){let n={...e&&typeof e=="object"?e:{},...t};return!n.code_hash&&/^[0-9]+$/.test(String(n.code??""))&&(n.code_hash=yt(String(n.code))),delete n.code,delete n.new_code,n}function ir(e,t){let n=new Map(e.map(i=>[i.value,i]));for(let i of t)n.has(i)||n.set(i,{value:i,label:i});return[...n.values()]}var ar=e=>Array.isArray(e)?e.map(String):[],mi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._input&&this._value?.code_hash!==t?.code_hash&&(this._input.value=""),this._value=t,this._render()}set cardConfig(t){this._cardConfig=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}disconnectedCallback(){this._input&&(this._input.value="")}_build(){let t=document.createElement("ha-form");t.computeLabel=c=>c.label,t.addEventListener("value-changed",c=>{if(c.stopPropagation(),c.target!==t)return;let u={},h=bt(t);for(let m of t.schema){let p=m.name,x=c.detail.value[p]??(m.selector.select?.multiple?[]:h[p]);JSON.stringify(x)!==JSON.stringify(h[p])&&(u[p]=x)}Object.keys(u).length&&this._emit(u)}),this._form=t;let n=document.createElement("label"),i=document.createElement("span"),a=document.createElement("input");a.type="password",a.autocomplete="new-password",a.inputMode="numeric",a.addEventListener("input",()=>this._updateCode()),n.append(i,a);let r=document.createElement("button");r.type="button",r.addEventListener("click",()=>{if(!/^[0-9]+$/.test(a.value))return;let c=yt(a.value);a.value="",this._emit({code_hash:c})});let o=document.createElement("span");o.setAttribute("role","status");let s=document.createElement("div");s.append(n,r,o);let l=document.createElement("style");l.textContent=Ge+`
      div { display: flex; flex-wrap: wrap; align-items: end; gap: 8px; }
      div[hidden] { display: none; }
      label { display: grid; flex: 1 1 140px; min-width: 0; gap: 4px; }
      input {
        box-sizing: border-box;
        width: 100%;
        min-height: 44px;
        padding: 4px 12px;
        border: 1px solid var(--divider-color);
        border-radius: 9px;
        color: var(--primary-text-color);
        background: var(--secondary-background-color);
        font: inherit;
      }
      span[role=status] { flex-basis: 100%; color: var(--secondary-text-color); font-size: .875em; }
    `,this.shadowRoot.append(l,t,s),Object.assign(this,{_controls:s,_input:a,_inputLabel:i,_save:r,_status:o})}_emit(t){this._value=js(this._value,t),this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._value},bubbles:!0,composed:!0}))}_loadUsers(){let t=this._hass,n=t.user?.id;if(this._connection===t.connection&&this._user===n&&this._admin===t.user?.is_admin||(this._connection=t.connection,this._user=n,this._admin=t.user?.is_admin,this._users=[],!this._admin||!t.callWS))return;let i=t.connection;t.callWS({type:"config/auth/list"}).then(a=>{this._connection!==i||this._user!==n||!this._admin||(this._users=a.filter(r=>r.is_active!==!1&&!r.system_generated).map(r=>({value:r.id,label:r.name||r.id})),this._render())}).catch(()=>{})}_updateCode(){let t=!!(this._value?.code_hash||this._value?.code!=null),n=this._input.value;this._save.disabled=!/^[0-9]+$/.test(n),this._save.textContent=t?this._words.replace:this._words.save,this._status.textContent=n&&this._save.disabled?this._words.invalid:t?this._words.present:this._words.missing}_render(){if(!this.isConnected||!this._hass)return;this._form||this._build();let t=this._form,n=this._value||{},i=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",a=this._words=Ps[i],r=!!this._value&&n.enabled!==!1,o=[{name:"enabled",label:a.enabled,selector:{boolean:{}}}],s={enabled:r};if(r){this._loadUsers();let c=n.scope==="sub_buttons"?"sub_buttons":"card";if(o.push({name:"scope",label:a.scope,selector:{select:{options:[{value:"card",label:a.card},{value:"sub_buttons",label:a.buttons}]}}}),s.scope=c,c==="sub_buttons"){let m=this._cardConfig||{},p=m.type==="custom:signature-thermostat"?m.mode_buttons:m.sub_buttons??m.items,g=(Array.isArray(p)?p:[...p?.main||[],...p?.bottom||[]]).flatMap(f=>f?.buttons??f?.group??[f]).map((f,y)=>{let _=typeof f=="string"?f:f?.entity,S=f?.name||this._hass.states?.[_]?.attributes?.friendly_name||_||a.button;return{value:String(y+1),label:y+1+" · "+S}});s.sub_buttons=ar(n.sub_buttons),o.push({name:"sub_buttons",label:a.sub_buttons,selector:{select:{multiple:!0,custom_value:!0,options:ir(g,s.sub_buttons)}}})}let u=this._hass.user,h=this._users?.length?this._users:u?.id?[{value:u.id,label:u.name||u.id}]:[];s.users=ar(n.users),o.push({name:"users",label:a.users,selector:{select:{multiple:!0,custom_value:!0,options:ir(h,s.users)}}})}let l=JSON.stringify(o);l!==this._signature&&(this._signature=l,t.schema=o),Ue(t,s),t.hass=this._hass,this._controls.hidden=!r,r||(this._input.value=""),this._inputLabel.textContent=a.code,this._updateCode()}};customElements.get("signature-pin-editor")||customElements.define("signature-pin-editor",mi);var Is={en:{enabled:"Enable reactions",rule_enabled:"Enable rule",users:"Home Assistant accounts (empty for everyone)",name:"Rule name",trigger:"Trigger",template:"Jinja template",event:"Home Assistant event (administrators)",idle:"Inactivity",event_type:"Event type",event_data:"Event data filter",seconds:"Seconds without interaction",action:"Action",on_change:"Trigger on every change of value",fire_on_load:"Trigger on the first active result",delay:"Delay before the action",return_after:"Return after",return_on_false:"Return when the template becomes inactive",return_mode:"Return destination",previous:"Previous page",custom:"Custom action",return_action:"Return action",add:"Add a rule",remove:"Remove",up:"Move up",down:"Move down",rule:"Rule"},fr:{enabled:"Activer les réactions",rule_enabled:"Activer la règle",users:"Comptes Home Assistant (vide pour tout le monde)",name:"Nom de la règle",trigger:"Déclencheur",template:"Expression Jinja",event:"Événement Home Assistant (administrateurs)",idle:"Inactivité",event_type:"Nom de l’événement",event_data:"Filtre des données de l’événement",seconds:"Secondes sans interaction",action:"Action",on_change:"Déclencher à chaque nouvelle valeur",fire_on_load:"Déclencher dès le premier résultat actif",delay:"Délai avant l’action",return_after:"Revenir après",return_on_false:"Revenir lorsque le template devient inactif",return_mode:"Destination du retour",previous:"Page précédente",custom:"Action personnalisée",return_action:"Action de retour",add:"Ajouter une règle",remove:"Supprimer",up:"Monter",down:"Descendre",rule:"Règle"}},gi=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function Se(e,t,n){return{name:e,label:t,selector:n}}var rr=e=>({select:{options:e}}),or={ui_action:{default_action:"none"}},hi=e=>({number:{min:e,max:86400,mode:"box",unit_of_measurement:"s"}});function dr(e,t,n){let i=new Map(t.map(a=>[a.value,a]));for(let a of Array.isArray(n)?n:[])i.has(a)||i.set(a,{value:a,label:a});return Se("users",e.users,{select:{multiple:!0,custom_value:!0,options:[...i.values()]}})}function Fs(e,t,n){let i=[Se("enabled",t.rule_enabled,{boolean:{}}),Se("name",t.name,{text:{}}),dr(t,n,e.users),Se("trigger",t.trigger,rr(["template","event","idle"].map(a=>({value:a,label:t[a]}))))];return e.trigger==="template"&&i.push(Se("template",t.template,{template:{}}),Se("on_change",t.on_change,{boolean:{}}),Se("fire_on_load",t.fire_on_load,{boolean:{}})),e.trigger==="event"&&i.push(Se("event_type",t.event_type,{text:{}}),Se("event_data",t.event_data,{object:{}})),e.trigger==="idle"&&i.push(Se("seconds",t.seconds,hi(1))),i.push(Se("action",t.action,or),Se("delay",t.delay,hi(0)),Se("return_after",t.return_after,hi(0))),e.trigger==="template"&&i.push(Se("return_on_false",t.return_on_false,{boolean:{}})),(Number(e.return_after)>0||e.return_on_false||e.return_action||e.return_mode==="action")&&(i.push(Se("return_mode",t.return_mode,rr([{value:"previous",label:t.previous},{value:"action",label:t.custom}]))),ur(e)==="action"&&i.push(Se("return_action",t.return_action,or))),i}function ur(e){return e.return_mode==="previous"?"previous":e.return_mode==="action"||e.return_action?"action":"previous"}function sr(e,t,n,i){gi(e.schema,n)||(e.schema=n);let a={};for(let{name:r}of n)i[r]!==void 0&&(a[r]=i[r]);Ue(e,a),e.hass=t}function lr(e){let t=document.createElement("ha-form");return t.computeLabel=n=>n.label,t.addEventListener("value-changed",n=>{if(n.stopPropagation(),n.target!==t||!n.detail?.value)return;let i={},a=bt(t);for(let{name:r}of t.schema){let o=n.detail.value[r];gi(o,a[r])||(i[r]=o)}Object.keys(i).length&&e(i)}),t}function cr(e,t){let n={...e};for(let[i,a]of Object.entries(t))a===void 0||a===""||a===null?delete n[i]:n[i]=a;return n}var fi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._accounts=[]}set value(t){this._value=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}_emit(t){gi(this._value,t)||(this._value=t,this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t},bubbles:!0,composed:!0})))}_rules(){return Array.isArray(this._value?.rules)?this._value.rules:[]}_updateRules(t){this._emit({...this._value,rules:t})}_build(){let t=document.createElement("style");t.textContent=Ge,this._global=lr(n=>this._emit(cr(this._value,n))),this._list=document.createElement("div"),this._add=document.createElement("button"),this._add.type="button",this._add.addEventListener("click",()=>{this._updateRules([...this._rules(),{trigger:"template",template:"{{ false }}",action:{action:"none"}}]),this._rows.at(-1).row.open=!0}),this.shadowRoot.append(t,this._global,this._list,this._add)}_createRow(){let t=document.createElement("details"),n=document.createElement("summary"),i={row:t,summary:n};i.form=lr(r=>{let o=[...this._rules()],s=this._rows.indexOf(i);s<0||(o[s]=cr(o[s],r),this._updateRules(o))});let a=document.createElement("div");a.className="tools";for(let r of["up","down","remove"]){let o=document.createElement("button");o.type="button",o.addEventListener("click",()=>{let s=[...this._rules()],l=this._rows.indexOf(i);if(l<0)return;let c=l+(r==="up"?-1:1);r==="remove"?s.splice(l,1):c>=0&&c<s.length&&([s[l],s[c]]=[s[c],s[l]]),this._updateRules(s),r!=="remove"&&(i.row.open=!1,this._rows[c].row.open=!0,this._rows[c].summary.focus())}),a.append(o),i[r]=o}t.append(n,i.form,a),this._list.append(t),this._rows.push(i)}_loadAccounts(){let{user:t,connection:n,callWS:i}=this._hass;this._identity===t?.id&&this._admin===t?.is_admin&&this._connection===n||(Object.assign(this,{_identity:t?.id,_admin:t?.is_admin,_connection:n}),this._accounts=t?.id?[{value:t.id,label:t.name||t.id}]:[],!(!t?.is_admin||!i)&&this._hass.callWS({type:"config/auth/list"}).then(a=>{this._identity!==t.id||this._connection!==n||!this._admin||(this._accounts=a.filter(r=>r.is_active!==!1&&!r.system_generated).map(r=>({value:r.id,label:r.name||r.id})),this._render())}).catch(()=>{}))}_render(){if(!this.isConnected||!this._hass)return;this._global||this._build();let t=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=Is[t],i=!!this._value&&this._value.enabled!==!1,a=[Se("enabled",n.enabled,{boolean:{}})];if(i&&(this._loadAccounts(),a.push(dr(n,this._accounts,this._value.users))),sr(this._global,this._hass,a,{...this._value,enabled:i}),this._list.hidden=this._add.hidden=!i,this._add.textContent=n.add,!i)return;let r=this._rules();for(;this._rows.length<r.length;)this._createRow();for(;this._rows.length>r.length;)this._rows.pop().row.remove();r.forEach((o,s)=>{let l=o||{},c=this._rows[s];c.summary.textContent=l.name||n.rule+" "+(s+1)+(l.trigger?" · "+(n[l.trigger]||l.trigger):"");for(let u of["up","down","remove"])c[u].textContent=n[u];c.up.disabled=s===0,c.down.disabled=s===r.length-1,sr(c.form,this._hass,Fs(l,n,this._accounts),{...l,enabled:l.enabled!==!1,return_mode:ur(l)})})}};customElements.get("signature-reactions-editor")||customElements.define("signature-reactions-editor",fi);var pr=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),xi=e=>!!(e&&typeof e=="object"&&!Array.isArray(e)),yn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),Bs=(e,t)=>Object.hasOwn(e??{},t),bi=e=>e==null||e==="",vi={text:{}},wi={entity:{}},jt={boolean:{}},yi={ui_action:{}},it=(e,t,n=1)=>({number:{mode:"box",...e==null?{}:{min:e},...t==null?{}:{max:t},step:n}}),bn=(e,t=!1)=>({choices:e,multiple:t}),se=(e,t,n,i=vi,a={})=>({name:e,fr:t,en:n,selector:i,...a});function xt(e,t,n,i,a){return{id:e,fr:t,en:n,scope:i,fields:a}}var Pt=[],Os=[["Haut gauche","Top left"],["Milieu gauche","Middle left"],["Bas gauche","Bottom left"],["Haut droite","Top right"],["Milieu droite","Middle right"],["Bas droite","Bottom right"]],mr=[se("enabled","Afficher cet emplacement","Show this slot",jt,{kind:"slot_enabled"}),se("primary_entity","Entité principale","Primary entity",wi,{key:"primary",kind:"entity_src"}),se("secondary_entity","Entité secondaire","Secondary entity",wi,{key:"secondary",kind:"entity_src"})],hr=[se("name","Nom","Name"),se("icon","Icône","Icon",{icon:{}}),se("color","Couleur","Color"),se("primary_unit","Unité principale","Primary unit"),se("primary_precision","Décimales de la valeur principale","Primary decimals",it(0,6))],fr=[se("primary_text","Valeur principale en texte ou modèle","Primary text or template",vi,{key:"primary",kind:"text_src"}),se("secondary_text","Valeur secondaire en texte ou modèle","Secondary text or template",vi,{key:"secondary",kind:"text_src"}),se("invert_flow","Inverser le sens du flux","Reverse flow direction",jt,{fallback:!1}),se("animate","Animer les reflets","Animate reflections",jt,{fallback:!0}),se("deadband","Seuil minimal d’animation","Animation deadband",it(0,null,"any")),se("tap_action","Appui sur le bloc","Slot tap action",yi),se("primary_tap_action","Appui sur la valeur principale","Primary tap action",yi),se("secondary_tap_action","Appui sur la valeur secondaire","Secondary tap action",yi)];function Rs(e){switch(e){case"flow":return[xt("appearance","","",Pt,[se("height","Hauteur à trois rangées (px)","Three-row height (px)",it(280,600))]),...Os.map(([t,n],i)=>xt("slot"+(i+1),i+1+" · "+t,i+1+" · "+n,["slots",String(i+1)],[...mr,...hr,...fr]))];case"weather":return[xt("main","","",Pt,[se("presentation","Présentation météo","Forecast display",bn([["strip","Bandeau tablette","Tablet strip"],["ribbon","Ruban de prévisions","Forecast ribbon"],["ranges","Plages de température","Temperature ranges"],["summary","Synthèse","Summary"]]),{fallback:"strip"}),se("forecast_type","Période","Forecast type",bn([["auto","Automatique","Automatic"],["daily","Jours","Daily"],["hourly","Heures","Hourly"],["twice_daily","Jour et nuit","Day and night"]]),{auto:"auto"}),se("message_entity","Entité du message (facultatif)","Message entity (optional)",{entity:{domain:["input_text","text","sensor"]}},{when:t=>(t.presentation??"strip")==="strip"})]),xt("appearance","","",Pt,[se("count","Nombre de prévisions","Number of forecasts",it(1,12)),se("precision","Décimales des prévisions","Forecast decimals",it(0,1)),se("strip_height","Hauteur du bandeau (px)","Strip height (px)",it(40,140),{when:t=>(t.presentation??"strip")==="strip"}),se("show_current","Conditions actuelles","Current conditions",bn([["auto","Automatique","Automatic"],["yes","Afficher","Show"],["no","Masquer","Hide"]]),{kind:"tri",when:t=>(t.presentation??"strip")!=="strip"}),se("show_details","Afficher le détail sélectionné","Show selected forecast detail",jt,{fallback:!0,when:t=>(t.presentation??"strip")!=="strip"})])];case"wind_rose":return[xt("main","","",Pt,[se("speed_entity","Entité de vitesse du vent","Wind speed entity",wi),se("hours","Période initiale","Initial period",bn([["1","1 heure","1 hour"],["24","1 jour","1 day"],["168","1 semaine","1 week"]]),{kind:"numeric_choice",fallback:24})]),xt("appearance","","",Pt,[se("show_period_buttons","Afficher les boutons de période","Show period buttons",jt,{fallback:!0}),se("max_size","Diamètre maximal (px)","Maximum diameter (px)",it(120,720))])];default:return[]}}function gr(e,t){return t.reduce((n,i)=>n?.[i],e)}function br(e,t){return gr(e,t)??{}}function yr(e,t,n){if(!t.length)return n;let[i,...a]=t,r=yr(e?.[i],a,n),o=Array.isArray(e)||typeof i=="number"?[...Array.isArray(e)?e:[]]:{...e};return r===void 0&&!Array.isArray(o)?delete o[i]:o[i]=r,o}function qs(e,t,n){let i=e[t.key??t.name];switch(t.kind){case"slot_enabled":return n&&i!==!1;case"tri":return i===void 0?"auto":i?"yes":"no";case"entity_src":return yn(i)?i:void 0;case"text_src":return yn(i)?void 0:i;case"numeric_choice":return String(i??t.fallback);default:return i??t.auto??t.fallback}}function xr(e,t){let n={},i=br(e,t.scope);for(let a of t.fields){if(a.when&&!a.when(e))continue;let r=qs(i,a,gr(e,t.scope)!=null);r!==void 0&&(n[a.name]=r)}return n}function Ds(e,t,n){let i=xr(e,t),a={...br(e,t.scope)},r=!1;for(let s of t.fields){if(s.when&&!s.when(e))continue;let l=s.key??s.name,c=n[s.name];if(pr(i[s.name],c)||!Bs(n,s.name)&&(s.fallback!==void 0||s.auto||["tri","slot_enabled"].includes(s.kind)))continue;let u=c;s.kind==="tri"?u=c==="yes"?!0:c==="no"?!1:void 0:s.kind==="numeric_choice"?u=bi(c)?void 0:Number(c):s.auto&&c===s.auto&&(u=void 0),s.kind==="entity_src"&&!yn(u)&&(u=void 0),!(s.kind==="text_src"&&bi(u)&&yn(a[l]))&&(bi(u)?delete a[l]:a[l]=u,r=!0)}if(!r)return e;xi(a)&&!Object.keys(a).length&&(a=void 0);let o=yr(e,t.scope,a);return t.scope.length&&xi(o[t.scope[0]])&&!Object.keys(o[t.scope[0]]).length&&delete o[t.scope[0]],pr(e,o)?e:o}function Ws(e,t){let n=e.selector;return n.choices&&(n={select:{mode:"dropdown",multiple:n.multiple,options:n.choices.map(([i,a,r])=>({value:i,label:t==="fr"?a:r}))}}),{name:e.name,label:e[t],selector:n}}var _i=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._value=t,this.render()}get value(){return this._value}set hass(t){this._hass=t,this.render()}connectedCallback(){this.render()}render(){if(!this.isConnected||!this._hass||!this._value)return;let t=(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=ke(this._value);if(this.layout!==n||this.language!==t){this.layout=n,this.language=t,this.groups=[];let i=document.createElement("style");i.textContent=Ge,this.shadowRoot.replaceChildren(i);let a=this.hasAttribute("appearance"),r=Rs(n).filter(o=>o.id==="appearance"===a);if(n==="flow"&&!a){let o=document.createElement("section"),s=document.createElement("h3");s.textContent=t==="fr"?"Emplacements":"Slots",o.append(s),this.shadowRoot.append(o);for(let l of r){let c=this.addDetails(o,l[t]);this.addForm({...l,fields:mr},c);let u=this.addDetails(c,t==="fr"?"Apparence":"Appearance");this.addForm({...l,fields:hr},u);let h=this.addDetails(c,t==="fr"?"Options avancées":"Advanced options");this.addForm({...l,fields:fr},h)}}else for(let o of r)this.addForm(o,this.shadowRoot)}for(let i of this.groups)this.refreshSection(i)}addDetails(t,n){let i=document.createElement("details"),a=document.createElement("summary");return a.textContent=n,i.append(a),t.append(i),i}addForm(t,n){let i=n.localName==="details"?n:void 0,a={sec:t,parent:n,details:i};i?.addEventListener("toggle",()=>this.refreshSection(a)),this.groups.push(a)}refreshSection(t){let{sec:n,parent:i,details:a}=t;if(a&&!a.open)return;if(!t.form){let c=document.createElement("ha-form");c.computeLabel=u=>u.label,c.addEventListener("value-changed",u=>{if(u.target!==c||(u.stopPropagation(),!xi(u.detail?.value)))return;let h=Ds(this._value,n,u.detail.value);h!==this._value&&(this._value=h,this.render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:h},bubbles:!0,composed:!0})))}),i.append(c),t.form=c}let r=t.form,o=n.fields.filter(c=>!c.when||c.when(this._value)),s=o.map(c=>c.name).join("|");s!==t.schemaKey&&(r.schema=o.map(c=>Ws(c,this.language)),t.schemaKey=s);let l=xr(this._value,n);r.hass=this._hass,Ue(r,l)}};customElements.get("signature-data-editor")||customElements.define("signature-data-editor",_i);var Ye=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),at=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),vn=e=>typeof e=="string"&&/\{[{%#]/.test(e);function ki(e,t,n){return typeof e.name=="string"&&e.name.trim()&&!vn(e.name)?e.name:t.states?.[e.entity]?.attributes.friendly_name||e.entity||n}var wn=e=>typeof e=="string"&&/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(e),wr=["off","idle","standby","unknown","unavailable"],Vs=[{condition:"state",state_not:wr}];function Ei(e){return e?.length?Ye(e,Vs)?"active":Ye(e,[{condition:"state",state:"on"}])?"on":Ye(e,[{condition:"state",state:"playing"}])?"playing":"custom":"always"}function _r(e){return e.illustration!==void 0?"illustration":"image"}function _n(e,t){switch(t){case"alert_badge":return e.alert_manager!==!1&&e.alert_manager?.show_badge!==!1;case"image_url":{let n=e[_r(e)];return at(n)?n.image:n}case"secondary_text":return at(e.secondary)?e.secondary.text:wn(e.secondary)?void 0:e.secondary;case"secondary_entity":return wn(e.secondary)?e.secondary:e.secondary?.entity;case"destination_mode":return e.tap_action&&e.tap_action.action!=="navigate"?"action":"navigate";case"path":return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0;case"temperature_entity":case"humidity_entity":return Ba(e,t);case"show_state":return e.show_state??(gt(e)?!0:void 0);case"variant":{let n=ke(e);return n==="thermostat"?e.variant==="dial"?"dial":"ruler":e.variant??(n==="header"?"page":"classic")}case"media_layout":return e.media_layout??"classic";case"mode":return e.mode??"light";case"threshold_background":return e.background!==!1;case"transition":return e.transition??"smooth";case"header_buttons":case"title_size":return e[t]??"standard";case"control_layout":case"sub_button_layout":return e[t]??"inline";case"art_align":case"light_reading":return e[t]??"default";case"visibility_preset":return Ei(e.visibility);case"square_mode":return e.controls==="measure"?"measure":"default";case"controls":return e.controls===!1?"none":e.controls??"auto";case"type":case"compact_mode":return e[t]??"default";case"value_style":return e[t]??"text";case"control":return e[t]??"auto";default:return e[t]}}function Te(e,t,n){n==null||n===""?delete e[t]:e[t]=n}function $s(e,t,n){if(Ye(_n(e,t),n))return e;let i={...e};switch(t){case"alert_badge":{n===!0&&e.alert_manager===!1?delete i.alert_manager:i.alert_manager={...at(e.alert_manager)?e.alert_manager:{},show_badge:n};break}case"image_url":{let a=_r(e);at(e[a])?(i[a]={...e[a]},Te(i[a],"image",n)):Te(i,a,n);break}case"destination_mode":n==="action"?i.tap_action={action:"more-info"}:delete i.tap_action;break;case"path":n?i.tap_action={...e.tap_action,action:"navigate",navigation_path:n}:delete i.tap_action;break;case"secondary_entity":case"secondary_text":{if(!at(e.secondary)&&t==="secondary_text"&&!wn(e.secondary))Te(i,"secondary",n);else{let a=at(e.secondary)?{...e.secondary}:{};wn(e.secondary)?a.entity=e.secondary:e.secondary!=null&&!at(e.secondary)&&(a.text=e.secondary),Te(a,t.slice(10),n),Object.keys(a).length?i.secondary=a:delete i.secondary}break}case"temperature_entity":case"humidity_entity":{let a=e.sub_buttons??[],r=a.findIndex(s=>gt(s)===t),o=r<0?{css_class:t==="temperature_entity"?"room-temperature":"room-humidity"}:{...a[r]};Te(o,"entity",n),i.sub_buttons=[...a],r>=0?i.sub_buttons[r]=o:n&&i.sub_buttons.push(o);break}case"threshold_background":Te(i,"background",n===!1?!1:void 0);break;case"title_size":Te(i,t,n==="large"?n:void 0);break;case"controls":Te(i,t,n==="auto"?void 0:n==="none"?!1:n);break;case"square_mode":Te(i,"controls",n==="measure"?"measure":void 0);break;case"visibility_preset":n==="always"?delete i.visibility:n==="active"?i.visibility=[{condition:"state",state_not:[...wr]}]:(n==="on"||n==="playing")&&(i.visibility=[{condition:"state",state:n}]);break;default:Te(i,t,n)}return i}var Xe={...er,destination_mode:["Comportement du bouton","Button behavior"],presentation:["Présentation","Presentation"],entity:["Entité","Entity"],automation_entity:["Entité du mode automatique","Automatic mode entity"],name:["Nom","Name"],icon:["Icône","Icon"],alert_badge:["Afficher le badge d’alerte","Show alert badge"],hide_empty:["Masquer le carrousel vide","Hide empty carousel"],secondary_text:["Texte secondaire personnalisé","Custom secondary text"],secondary_entity:["Entité secondaire","Secondary entity"],image_url:["URL de l’illustration","Artwork URL"],compact_mode:["Disposition","Arrangement"],controls:["Commandes","Controls"],value_style:["Style de la valeur","Value style"],square_mode:["Disposition","Arrangement"],auto_height:["Hauteur automatique","Automatic height"],color:["Couleur","Color"],control:["Bouton dans la tuile","Inline button"],activity_visibility:["Visibilité","Visibility"],attribute:["Attribut (facultatif)","Attribute (optional)"],visibility_preset:["Afficher cette activité","Show this activity"],type:["Type de sous-bouton","Sub-button type"],show_state:["Afficher l’état","Show state"],tap_action:["Appui","Tap"],hold_action:["Appui long","Hold"],double_tap_action:["Double appui","Double tap"],actions:["Actions","Actions"],appearance:["Apparence","Appearance"],advanced:["Options avancées","Advanced options"],measurements:["Mesures","Measurements"],items:["Activités","Activities"],sub_buttons:["Sous-boutons","Sub-buttons"],addItem:["Ajouter une activité","Add activity"],addSub:["Ajouter un sous-bouton","Add sub-button"],newItem:["Nouvelle activité","New activity"],newSub:["Nouveau sous-bouton","New sub-button"],remove:["Supprimer","Remove"],up:["Monter","Move up"],down:["Descendre","Move down"],mode_buttons:["Boutons de mode","Mode buttons"],addMode:["Ajouter un mode","Add mode"],newMode:["Nouveau mode","New mode"],mode_value:["État correspondant à ce mode","State matching this mode"],mode_badge:["Badge Auto / Manuel","Auto / Manual badge"],state:["État","State"]},Hs={thermostat:["Thermostat","Thermostat"],cover:["Volet","Cover"],humidifier:["Humidificateur","Humidifier"],weather:["Entité météo","Weather entity"],wind_rose:["Entité de direction du vent","Wind direction entity"]},kr={...tr,destination_mode:[["navigate","Ouvrir une destination","Open a destination"],["action","Exécuter une action","Perform an action"]],controls:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["toggle","Interrupteur","Switch"],["number","Nombre","Number"],["cover","Volet","Cover"],["climate","Thermostat","Thermostat"],["humidity","Consigne d’humidité","Target humidity"],["media","Lecteur multimédia","Media player"],["select","Liste","Select"]],compact_mode:[["default","Standard","Standard"],["value","Valeur en grand","Large value"]],value_style:[["text","Texte","Text"],["button","Bouton","Button"]],square_mode:[["default","Standard","Standard"],["measure","Mesure","Measurement"]],control:[["auto","Automatique","Automatic"],["none","Aucune","None"],["power","Marche / arrêt","Power"],["play_pause","Lecture / pause","Play / pause"],["volume","Volume","Volume"]],visibility_preset:[["always","Toujours","Always"],["active","Quand elle est active","When active"],["on","Quand elle est allumée","When on"],["playing","Pendant la lecture","While playing"]],type:[["default","Standard","Standard"],["switch","Interrupteur","Switch"]]};function Ai(e,t,n){let i=Ya[e],a=n??kr[e]??i?.options,r;return a?r={select:{mode:"dropdown",options:a.map(([o,s,l])=>({value:o,label:t?l:s}))}}:i?.selector?r=i.selector:e==="text"?r={text:{multiline:!0}}:e==="path"?r={navigation:{}}:e==="entity"||e.endsWith("_entity")?r={entity:{}}:e==="room_control_columns"?r={number:{mode:"box",min:1,max:6,step:1}}:["information","palette"].includes(e)?r={object:{}}:e==="icon"?r={icon:{}}:["alert_badge","hide_empty","auto_height","show_state","media_progress"].includes(e)?r={boolean:{}}:e.endsWith("_action")?r={ui_action:{}}:r={text:{}},{name:e,label:Xe[e]?.[t]??(t?i?.en:i?.fr)??e,selector:r}}var Si=e=>typeof e=="string"?{entity:e}:e||{},vt=["tap_action","hold_action","double_tap_action"],Ks=new Set(["show_background","hover","value_background","enabled"]);function vr(e,t){let n=_n(e,t);if(n!==void 0)return n;let i=ke(e);return t==="show_name"?i?!0:!!e.name:t==="show_icon"?i==="square"?!(e.illustration||e.image):void 0:t==="show_state"&&["compact","square","panel"].includes(i)||Ks.has(t)?!0:void 0}var xn;function Us(){return customElements.get("ha-form")?Promise.resolve():(xn||(xn=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement(),!customElements.get("ha-form"))throw new Error("Home Assistant form unavailable")})().finally(()=>{xn=void 0})),xn)}var Ci;function Js(){return customElements.get("ha-card-conditions-editor")?Promise.resolve():(Ci??=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"conditional",conditions:[],card:{type:"markdown",content:""}})).constructor.getConfigElement(),!customElements.get("ha-card-conditions-editor"))throw new Error("Conditions editor unavailable")})().finally(()=>{Ci=void 0}),Ci)}var zi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._forms=[]}setConfig(t){Ye(this._config,t)||(this._draft=void 0,this._rangeDraft=void 0),this._config=t,this._render()}set hass(t){let n=(t?.language||t?.locale?.language||"en").startsWith("fr")?0:1;if(this._hass=t,n!==this._language&&(this._structure=void 0),this._language=n,!this._structure)this._render();else{for(let{form:i}of this._forms)i.hass=t;this._custom?.forEach(({element:i})=>{i.hass=t}),this._conditionEditors?.forEach(({editor:i})=>{i.hass=t})}}connectedCallback(){this._loadError=!1,this._render()}_loadForm(){this._loading||this._loadError||(this._loading=!0,Us().then(()=>{this._loading=!1,this._render()},()=>{if(this._loading=!1,this._loadError=!0,!this.isConnected)return;let t=document.createElement("p");t.setAttribute("role","alert"),t.textContent=this._language?"The Home Assistant form could not be loaded.":"Le formulaire Home Assistant n’a pas pu être chargé.",this.shadowRoot.replaceChildren(t),this._button(this.shadowRoot,this._language?"Retry":"Réessayer",()=>{this._loadError=!1,this._render()})}))}_emit(t){Ye(this._config,t)||(this._config=t,this._render(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0})))}_details(t,n,i,a){let r=document.createElement("details");r.dataset.key=i,r.open=this._open.has(i);let o=document.createElement("summary");if(a){let s=document.createElement("ha-icon");s.icon=a,s.setAttribute("aria-hidden","true"),o.append(s)}return o.append(n),r.append(o),t.append(r),r}_form(t,n,i,a,r={}){let o=document.createElement("ha-form");o.hass=this._hass,o.schema=n.map(c=>Array.isArray(c)?Ai(c[0],this._language,c[1]):Ai(c,this._language));let s=i(),l=kt[ke(s)];for(let c of o.schema)c.name==="entity"&&l&&(c.selector={entity:{filter:[{domain:l}]}}),c.selector.icon&&vn(s[c.name])&&(c.selector={text:{multiline:!0}});o.computeLabel=c=>r[c.name]??c.label,o.addEventListener("value-changed",c=>{if(c.stopPropagation(),c.target!==o||!c.detail?.value)return;let u=i(),h=u;for(let{name:m}of o.schema){let p=vr(u,m),x=c.detail.value[m];x===void 0&&(p===void 0||!Object.hasOwn(bt(o),m))||p==null&&(x===""||x===!1)||Ye(p,x)||(h=$s(h,m,x))}h!==u&&a(h)}),this._forms.push({form:o,read:i}),t.append(o)}_nested(t,n,i,a,r,o){let s=this._details(t,Ai(n,this._language).label,i+n),l=()=>a()[n]||{},c=u=>{let h={...a()};Te(h,n,Object.keys(u).length?u:void 0),r(h)};if(n==="range"){let u=()=>this._rangeDraft??l();this._form(s,o,u,h=>{let m=!!h.entity;try{qt({...a(),range:h})}catch{m=!1}m?(this._rangeDraft=void 0,c(h)):(this._rangeDraft=h,this._render())}),this._button(s,Xe.remove[this._language],()=>{this._rangeDraft=void 0,c({}),this._render()})}else this._form(s,o,l,c);return{group:s,get:l,update:c}}_thresholds(t,n,i,a){let{group:r,get:o,update:s}=this._nested(t,"color_thresholds",n,i,a,["enabled","entity","transition","threshold_background"]),l=()=>Array.isArray(o().values)?o().values:[],c=u=>{this._structure=void 0,s({...o(),values:u})};for(let[u,h]of l().entries()){let m=this._details(r,String(h.value??u+1),n+"threshold"+u);this._form(m,["value","color"],()=>l()[u],p=>s({...o(),values:l().map((x,g)=>g===u?p:x)})),this._button(m,Xe.remove[this._language],()=>c(l().filter((p,x)=>x!==u)),{icon:"mdi:delete-outline"})}this._button(r,this._language?"Add threshold":"Ajouter un seuil",()=>{let u=l().length;c([...l(),{}]);let h=this.shadowRoot.querySelector('details[data-key="'+n+"threshold"+u+'"]');h&&(h.open=!0)})}_button(t,n,i,{icon:a,disabled:r}={}){let o=document.createElement("button");if(o.type="button",o.disabled=!!r,o.title=n,a){o.setAttribute("aria-label",n);let s=document.createElement("ha-icon");s.icon=a,o.append(s)}else o.textContent=n;o.addEventListener("click",i),t.append(o)}_roomMeasurements(t,n,i,a){let r=l=>Xe[l][this._language],o=document.createElement("section"),s=document.createElement("h3");s.textContent=r("measurements"),o.append(s),t.append(o);for(let l of["temperature_entity","humidity_entity"]){let c=document.createElement("div");o.append(c),this._form(c,[l],n,i);let u=[...a].filter(([,m])=>m===l);if(!u.length)continue;let h=this._details(c,r(l)+" · "+r("appearance"),l);for(let[m]of u){let p=()=>Si(this._config.sub_buttons[m]),x=p(),g=u.length===1?h:this._details(h,ki(x,this._hass,r(l)),l+m),f=y=>{let _=[...this._config.sub_buttons];_[m]=y,i({...this._config,sub_buttons:_})};this._form(g,["show_state","icon"],p,f),this._form(this._details(g,r("actions"),l+m+"actions"),vt,p,f)}}}_visibility(t,n,i,a,r=!1){let o=this._details(t,Xe.activity_visibility[this._language],n+"visibility");r&&Ei(i().visibility)!=="custom"&&this._form(o,["visibility_preset"],i,a);let s=!1,l=async()=>{if(!o.open||s)return;s=!0;try{await Js()}catch{if(o.isConnected){let u=document.createElement("p");u.textContent=this._language?"The conditions editor is unavailable.":"L’éditeur de conditions est indisponible.",o.append(u)}return}if(!o.isConnected)return;let c=document.createElement("ha-card-conditions-editor");c.addEventListener("value-changed",u=>{if(u.target!==c||!Array.isArray(u.detail?.value))return;u.stopPropagation();let h={...i()},m=h.visibility,p=[...u.detail.value];for(let[x,g]of(Array.isArray(m)?m:[m]).entries())g?.condition==="template"&&p.splice(x,0,g);Te(h,"visibility",p.length?p:void 0),a(h)}),o.append(c),this._conditionEditors.push({editor:c,read:i}),this._refreshConditions()};o.addEventListener("toggle",l),l()}_refreshConditions(){for(let{editor:t,read:n}of this._conditionEditors??[]){t.hass=this._hass;let i=n().visibility??n().conditions,a=(Array.isArray(i)?i:i?[i]:[]).filter(r=>r?.condition!=="template");Ye(t.conditions,a)||(t.conditions=structuredClone(a))}}_list(t,n,i){let a=n==="items"&&ke(this._config)==="navigation",r=n==="items"&&!a,o=n==="mode_buttons",s=this._config[n]||[];if(!Array.isArray(s))return;let l=m=>Xe[m][this._language],c=o?this._details(t,l(n),n):document.createElement("section");if(o)this._form(c,["mode_entity","mode_state"],()=>this._config,m=>this._emit(m));else{let m=document.createElement("h3");m.textContent=l(a?"links":n),c.append(m),t.append(c)}let u=r&&this._draft,h=Array.from({length:s.length+ +!!u},(m,p)=>p).filter(m=>!i.has(m));for(let[m,p]of h.entries()){let x=p>=s.length,g=()=>Si(x?this._draft:this._config[n]?.[p]),f=g(),y=l(o?"newMode":a?"newLink":r?"newItem":"newSub"),_=this._details(c,ki(f,this._hass,y),n+p);_.firstElementChild.dataset.row=String(p),x&&(_.open=!0);let S=A=>{if(r&&!A.entity){x&&(this._draft=A,this._render());return}let z=[...this._config[n]||[]];z[p]=A,x&&(this._draft=void 0),this._emit({...this._config,[n]:z})};if(o)this._form(_,["name","state","tap_action"],g,S,{state:l("mode_value")});else{let A=ke(this._config),z={compact:[["switch","Interrupteur","Switch"],["mode_badge","Badge de mode","Mode badge"],["select","Liste","Select"]],square:[["switch","Interrupteur","Switch"],["badge","Badge","Badge"]],header:[["metric","Mesure","Reading"],["select","Liste","Select"]],room:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]],panel:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]]},d=a?["destination_mode",..._n(f,"destination_mode")==="navigate"?["path"]:[],"entity"]:r?["entity","control"]:["entity",["type",[kr.type[0],...z[A]||[]]],"show_state"];this._form(_,d,g,S);let N=this._details(_,l("appearance"),n+p+"appearance");(a||r)&&this._form(N,r?["name","icon","image_url","secondary_text"]:["name","icon"],g,S),r&&this._visibility(_,n+p,g,S,!0),!a&&!r&&(this._form(N,["name","icon","show_name","show_icon","show_background","color","icon_color","background",...["compact","header"].includes(A)?["opacity"]:[],"attribute","precision","fixed_precision","numeric_only",...A==="header"?["badge_start","badge_end","badge_start_color","badge_end_color","feedback_entity","feedback_seconds","feedback_color"]:[],...A==="compact"?["group_name","image_url","width","subtitle","border_color"]:[],...A==="panel"?["active","disabled"]:[]],g,S),this._thresholds(N,n+p,g,S),this._visibility(_,n+p,g,S)),this._form(this._details(_,l("actions"),n+p+"actions"),a&&_n(f,"destination_mode")==="navigate"?vt.slice(1):vt,g,S)}let M=document.createElement("div");M.className="tools",_.append(M);let C=A=>{if(x){this._draft=void 0,this._render();return}let z=[...this._config[n]];if(A){let d=h[m+A];[z[p],z[d]]=[z[d],z[p]]}else z.splice(p,1);this._structure=void 0,this._emit({...this._config,[n]:z})};x||(this._button(M,l("up"),()=>C(-1),{icon:"mdi:arrow-up",disabled:m===0}),this._button(M,l("down"),()=>C(1),{icon:"mdi:arrow-down",disabled:m===h.length-1})),this._button(M,l("remove"),()=>C(0),{icon:"mdi:delete-outline"})}this._button(c,l(o?"addMode":a?"addLink":r?"addItem":"addSub"),()=>{if(r)this._draft={},this._render();else{let m=[...this._config[n]||[],{}];this._emit({...this._config,[n]:m});let p=this.shadowRoot.querySelector('summary[data-row="'+(m.length-1)+'"]');p&&(p.parentElement.open=!0,p.focus())}},{disabled:!!u})}_component(t,n,i){let a=document.createElement(n);return a.addEventListener("value-changed",r=>{if(r.target!==a)return;if(r.stopPropagation(),!i){this._emit(r.detail.value);return}let o={...this._config};Te(o,i,r.detail.value),this._emit(o)}),this._custom.push({element:a,option:i}),t.append(a),a}_render(){if(!this._config||!this._hass||!this.isConnected)return;if(!customElements.get("ha-form")){this._loadForm();return}let t=this._config,n=ke(t),i=n==="activities",a=n==="navigation",r=n==="thermostat",o=r?"mode_buttons":i||a?"items":"sub_buttons",s=["weather","wind_rose","flow"].includes(n);i||(this._draft=void 0);let l=t[o],c=new Map;if(n==="room"&&Array.isArray(l))for(let y of Lt(t)){let _=gt(y);_&&c.set(y.index-1,_)}let u=y=>i&&Ei(y?.visibility)==="custom",h=Za(n,t),m=["compact","header","panel","thermostat","cover","humidifier"].includes(n)||t.pin!=null,p=["header","navigation"].includes(n)||t.reactions!=null,x=JSON.stringify([this._language,n,t.mode,h,m,p,n==="header"&&!!t.entity,t.media_layout,t.entity?.startsWith("media_player."),t.color_thresholds?.values?.length,vn(t.icon),Array.isArray(l)?l.map((y,_)=>[u(y),a&&!!y?.tap_action&&y.tap_action.action!=="navigate",vn(y?.icon),y?.color_thresholds?.values?.length,c.get(_)]):typeof l,this._draft&&u(this._draft)]),g=()=>this._config,f=y=>this._emit(y);if(this._structure!==x){this._open=new Set([...this.shadowRoot.querySelectorAll("details[open]")].map(v=>v.dataset.key)),this._structure=x,this._forms=[],this._custom=[],this._conditionEditors=[];let y=document.createElement("style");y.textContent=Ge;let _=document.createElement("div");this.shadowRoot.replaceChildren(y,_);let S=v=>Xe[v][this._language],M=[];!i&&!a&&n!=="flow"&&(n!=="header"||t.entity)&&M.push("entity"),n==="header"&&M.push("name"),(n==="thermostat"||n==="cover")&&M.push("automation_entity"),r&&M.push(["variant",[["ruler","Réglette","Ruler"],["dial","Cadran circulaire","Circular dial"]]]),n==="humidifier"&&M.push("light_entity"),n==="compact"&&M.push("compact_mode","controls"),n==="square"&&M.push("square_mode");let C=nr(n,t);n!=="room"&&M.push(...C),M.length&&this._form(_,M,g,f,{entity:Hs[n]?.[this._language]}),n==="room"&&this._roomMeasurements(_,g,f,c),s&&this._component(_,"signature-data-editor"),!s&&!["thermostat","cover","humidifier"].includes(n)&&(n!=="hue"||t.mode==="animation")&&this._list(_,o,c);let z=document.createElement("div");z.className="editor-options",_.append(z),r&&this._list(z,o,c);let d=this._details(z,S("appearance"),"appearance","mdi:palette-outline"),N=n==="header"?[]:["name"];!s&&!i&&!a&&!(n==="hue"&&t.mode==="scene")&&N.push("icon"),n==="cover"&&N.push("subtitle");let b=[...N,...h.filter(v=>v!=="color_thresholds")];n==="room"&&b.push(...C),n==="compact"&&b.push("value_style"),n==="square"&&b.push("auto_height"),this._form(d,b,g,f,{name:this._language?"Display name (optional)":"Nom affiché (facultatif)"}),h.includes("color_thresholds")&&this._thresholds(d,n,g,f),s&&this._component(d,"signature-data-editor").setAttribute("appearance","");let T=this._details(z,S("advanced"),"advanced","mdi:tune-variant");if(this._form(T,i?["hide_empty","alert_badge"]:["alert_badge"],g,f),!i&&!a&&this._form(this._details(T,S("actions"),"actions"),n==="panel"?[...vt,"value_tap_action"]:vt,g,f),(n==="thermostat"||n==="cover")&&this._nested(T,"mode_badge",n,g,f,["state","tap_action"]),n==="compact"){let v=this._details(T,S("controls"),"compact-controls");this._form(v,["commands_only","presence_indicators","control_layout","sub_button_layout","sub_button_columns","sub_buttons_position","flat_button_padding"],g,f),this._nested(v,"range",n,g,f,["entity","min","max","step","unit","label","end_value","color"]),this._nested(v,"fill",n,g,f,["enabled","reference_entity","max"]),this._nested(v,"icon_actions",n,g,f,["label",...vt])}for(let v of[...m?["pin"]:[],...p?["reactions"]:[]]){let L=this._details(T,S(v),v),E=()=>{!L.open||L.children.length>1||(this._component(L,"signature-"+v+"-editor",v),this._refreshCustom())};L.addEventListener("toggle",E),E()}}for(let{form:y,read:_}of this._forms){let S={},M=_();for(let{name:C}of y.schema){let A=vr(M,C);A!==void 0&&(S[C]=A)}Ue(y,S)}this._refreshCustom(),this._refreshConditions();for(let y of this.shadowRoot.querySelectorAll("summary[data-row]")){let _=Si(l?.[Number(y.dataset.row)]||this._draft);y.textContent=ki(_,this._hass,Xe[r?"newMode":a?"newLink":i?"newItem":"newSub"][this._language]),y.title=y.textContent}}_refreshCustom(){this._custom?.forEach(({element:t,option:n})=>{t.hass=this._hass,n&&(t.cardConfig=this._config),t.value=n?this._config[n]:this._config})}};customElements.get("signature-card-editor")||customElements.define("signature-card-editor",zi);var Ar=`
:host {display:block;min-width:0}
*,*::before,*::after {box-sizing:border-box}
[hidden] {display:none!important}
ha-card {
  --surface:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));
  display:block;color:var(--primary-text-color);background:none;border:0;box-shadow:none;
  font-family:var(--signature-font-family,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif);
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
${lt}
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
  --radius:var(--signature-card-border-radius,22px);--rim:color-mix(in srgb,var(--surface) 90%,#fff);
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
.tile-buttons .item { height:48px;min-width:48px;border-radius:var(--signature-card-border-radius,22px) }
.tile-buttons .item:has(>.caption[hidden]):not(.select-item) { width:48px;padding:0 }
.tile-buttons .item:has(>.caption[hidden]):not(.select-item)>.glyph { width:100%;height:100%;border-radius:inherit }
.tile-buttons .item[data-badge-start]::before,.tile-buttons .item[data-badge-end]::after {
  position:absolute;bottom:0;min-width:17px;height:17px;padding:0 3px;border-radius:9px;color:var(--primary-text-color);
  border:1px solid var(--badge-color);background:var(--surface);font:600 10px/15px sans-serif;text-align:center;pointer-events:none
}
.tile-buttons .item[data-badge-start]::before { content:attr(data-badge-start);inset-inline-start:0;--badge-color:var(--badge-start) }
.tile-buttons .item[data-badge-end]::after { content:attr(data-badge-end);inset-inline-end:0;--badge-color:var(--badge-end) }
@container(max-width:600px){
  .page.tile-buttons .group {display:flex;justify-content:flex-start;gap:clamp(2px,2cqw,6px)}
  .page.tile-buttons .group>.item {flex:0 0 auto;min-width:0}
  .page.tile-buttons .item:has(>.caption[hidden]):not(.select-item) {width:clamp(34px,12cqw,44px);height:clamp(34px,12cqw,44px)}
  .page.tile-buttons .group>.select-item {flex:1 0 auto;min-width:68px}
}

`;var kn=new WeakMap,Mi=new WeakMap,Sr={action:"none"},Cr={action:"more-info"};function Gs(e,t,n,i){let a=Number(e??t);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):t}function Xs(e){return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0}function Ys(e,t){let n=new URL(t),i=o=>o.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[o,s]of e.entries()){let l=Xs(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return o;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=o)}return r}function Ni(e){return((ke(e)==="navigation"?e.items:e.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?Cr:Sr)}))}function Zs(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function Li(e){let{page:t,card:n}=e;if(!t)return;let i=0,a=e.floating?n.getBoundingClientRect().height:0;if(a){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=t.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,a+o+12-l)}let r=Mi.get(t);if(!r&&i){let o=w("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:o,bars:new Map},Mi.set(t,r)}if(r){if(i?r.bars.set(e,i):r.bars.delete(e),!r.bars.size){r.spacer.remove(),Mi.delete(t);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==t&&t.append(r.spacer)}}function Er(e){if(!e.visible)return;let t=Ys(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let a=e.rows[i.index].control;n===t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function Qs(e){let t=()=>Er(e),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,t);let{panel:i,page:a}=Zs(e.root.host);e.page=a;let r=()=>{if(i){let o=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",o.left+"px"),e.card.style.setProperty("--panel-width",o.width+"px")}Li(e)};e.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,t);a&&window.removeEventListener("resize",r),e.floating=!1,Li(e)},i&&(r(),e.observer=new ResizeObserver(r),e.observer.observe(i),a&&(e.observer.observe(e.card),window.addEventListener("resize",r)))}function el(e,t,n){let i=w("style");i.textContent=Ar;let a=t==="navigation",r=w("ha-card",a?"structure-nav":"structure-header"),o=w(a?"nav":"div",a?"":n,r),s={root:e,card:r,frame:o,rows:[],rules:new Map,layout:t,variant:n};if(!a){let l=w(n==="section"?"h2":"h1","heading",o);s.heading=w("button","",l),s.headingArt=w("span","glyph",s.heading),s.headingText=w("span","label",s.heading),s.headingAlert=w("span","status",s.heading)}return s.group=w("div","group",o),a&&(s.empty=w("span","empty",o)),e.replaceChildren(i,r),kn.set(e,s),a&&Qs(s),s}function tl(e){let t=w("button","item",e.group),n=w("span","glyph",t),i=w("span","caption",t),a=w("span","status",t);return{control:t,art:n,caption:i,badge:a}}function nl(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=$e(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function zr(e,t,n,i){let a=t.states?.[n],r=i.icon??a?.attributes?.icon,o=i.show_icon!==!1&&!!(r||n);e.hidden=!o,o&&((e._icon!==r||e._entity!==n||!e.firstChild)&&(e._icon=r,e._entity=n,e.replaceChildren(r?oe(r):Ie(t,n,{}))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=a))}function Mr(e,t,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&me(t,{alert_manager:n},a);e.hidden=!r,!r&&e.firstChild&&e.replaceChildren(),r&&e.replaceChildren(r)}function il(e,t,n,i,a){let{hass:r,root:o,config:s}=e,l=n.entity,c=r.states?.[l],u=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";nl(e,t,u),t.item=n,t.control.dataset.pinIndex=String(a+1);let h=t.selector?.el||t.control;h.dataset.classes=n.css_class||"",n.feedback_color?h.style.setProperty("--feedback-color",U(n.feedback_color)):h.style.removeProperty("--feedback-color");for(let f of["start","end"]){let y=n["badge_"+f];y!==void 0&&String(y).trim()?h.setAttribute("data-badge-"+f,String(y).trim()):h.removeAttribute("data-badge-"+f),h.style.setProperty("--badge-"+f,U(n["badge_"+f+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let f=Date.parse(r.states?.[n.feedback_entity]?.state),y=f+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let _=Number.isFinite(f)&&f<=Date.now()&&y>0;h.toggleAttribute("data-feedback",_),_&&(t.feedbackTimer=setTimeout(()=>h.removeAttribute("data-feedback"),y))}else h.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let m=n.name??c?.attributes?.friendly_name??"",p=n.show_state||n.attribute||u?He(r,l,n):"",x=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?m:"",p].filter(Boolean).join(" · ");R(t.caption,x),t.caption.hidden=!x;let g=[m||(i?n.tap_action?.navigation_path:l)||"",p].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",g),t.control.title=g,zr(t.art,r,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),u&&t.selector.update(r,l,g),!i){Ne(t.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let f=n.color_thresholds?t.art.style.color:U(n.background||n.color,"");h.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:f?`color-mix(in srgb, ${f} 16%, var(--surface))`:"",h.style.opacity=n.opacity==null?"":String(Gs(n.opacity,1,0,1))}u||(ne(t.control,r,o.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),Mr(t.badge,r,At(s.alert_manager,n.alert_manager),l)}function al(e,t){if(e.connection!==e.hass.connection){for(let r of e.rules.values())r.release();e.rules.clear(),e.connection=e.hass.connection}let n=new Map;function i(r,o){if(!r||r.enabled===!1)return;if(!rt(r)){if(Array.isArray(r.conditions))for(let u of r.conditions)i(u,o);return}let s=ot(r,o),l=JSON.stringify(s);if(n.set(r,l),e.rules.has(l)||!e.connection?.subscribeMessage)return;let c={active:!0,release(){this.active=!1,this.stop?.()}};e.rules.set(l,c),Promise.resolve(e.connection.subscribeMessage(u=>{!c.active||u.result===c.result||(c.result=u.result,queueMicrotask(()=>{c.active&&e.root.host.isConnected&&Lr(e)}))},{type:"subscribe_condition",condition:s})).then(u=>{c.active?c.stop=u:u()}).catch(()=>{})}for(let r of t)if(Array.isArray(r.visibility))for(let o of r.visibility)i(o,r.entity);let a=new Set(n.values());for(let[r,o]of e.rules)a.has(r)||(o.release(),e.rules.delete(r));return n}function Lr(e){let{hass:t,config:n,card:i}=e,a=e.layout==="navigation";e.itemsConfig!==n&&(e.items=Ni(n),e.itemsConfig=n);let r=e.items,o=al(e,r),s=[];for(r.forEach((l,c)=>{let u=e.rows[c]??(e.rows[c]=tl(e)),h=Le(t,l.visibility,l.entity,m=>e.rules.get(o.get(m))?.result);h&&il(e,u,l,a,c),(u.selector?.el||u.control).hidden=!h,h&&s.push({...l,index:c})});e.rows.length>r.length;){let l=e.rows.pop();clearTimeout(l.feedbackTimer),(l.selector?.el||l.control).remove()}if(e.group.hidden=!s.length,e.visible=s,a){e.frame.setAttribute("aria-label",n.name||"Navigation");let l=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",l),i.hidden=!s.length&&!l,e.empty.hidden=!!s.length,!s.length&&l&&R(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let c=!l&&!i.hidden;e.floating!==c&&(e.floating=c,Li(e)),Er(e)}else{let l=n.entity,c=n.name??t.states?.[l]?.attributes?.friendly_name??l??"";R(e.headingText,String(c)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(c)),zr(e.headingArt,t,l,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.icon_opacity_unavailable!=null)&&Ne(e.headingArt,{...n,show_background:!1},t,l);let u=n.tap_action??(l?Cr:Sr);e.heading.disabled=u.action==="none"&&!n.hold_action&&!n.double_tap_action,ne(e.heading,t,e.root.host,l,{...n,tap_action:u}),Mr(e.headingAlert,t,n.alert_manager,l)}}function Nr(e,t,n,i){let a=i==="header"&&t.variant==="section"?"section":"page",r=kn.get(e);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==e)&&(An(e),r=el(e,i,a)),r.config=t,r.hass=n,Lr(r)}var Tr=(e,t,n)=>Nr(e,t,n,"header"),Pr=(e,t,n)=>Nr(e,t,n,"navigation");function An(e){let t=kn.get(e);if(t){kn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect();for(let n of t.rules.values())n.release()}}function W(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function le(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function F(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&W(i,"class",t),i}function Sn(e,t){let n=F("style");n.textContent=t;let i=F("ha-card");return e.replaceChildren(n,i),i}function Cn(e,t,n){let i=new Set(ue(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let a=[...i],r=me(t,n,a);r?(e.badge||(e.badge=F("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(r)):e.badge&&(e.badge.remove(),e.badge=void 0),xe(e.host,t,n,a)}var It=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en",rl={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"};function En(e,t){let n=e.locale?.number_format,i=n==="system"?void 0:rl[n]??It(e);return new Intl.NumberFormat(i,{...t,useGrouping:n!=="none"})}var jr=`
:host { display: block; min-width: 0; }
:host([hidden]) { display: none !important; }
ha-card {
  --sw-surface: var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)));
  --sw-divider: var(--signature-divider-color, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
  --sw-track: var(--signature-control-background, color-mix(in srgb, var(--primary-text-color) 5%, var(--sw-surface)));
  --sw-sun: var(--weather-icon-sun-color,#e7ad14);
  --sw-cloud: var(--weather-icon-cloud-back-color,#8c959d);
  --sw-rain: var(--weather-icon-rain-color,#269bbd);
  --sw-cool: var(--signature-weather-cool-color,#8bc3d2);
  --sw-warm: var(--signature-weather-warm-color,#e9ac70);
  font-family: var(--signature-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
  box-sizing: border-box; position: relative; container-type: inline-size;
  display: block;
  height: auto;
  min-height: 0;
  padding: 0;
  border-radius: var(--signature-card-border-radius, 22px);
  border: 1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color) 5%, transparent));
  box-shadow: var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / .035)));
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
.sw-entry[aria-pressed="true"]::after {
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
.sw-canvas[data-layout="ranges"] .sw-entry::after {
  display: none;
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
.sw-canvas[data-layout="strip"] .sw-entry[aria-pressed="true"]::after { bottom: 3px; }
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
`;var zn=new WeakMap,Ti=e=>e&&!["unknown","unavailable"].includes(e.state);function ol(e,t,n,i,a,r=a(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=e.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(t==="hourly"?c.date.getTime()>=o:a(c.date)>=r)).sort((c,u)=>c.date-u.date).slice(0,n),l=s.flatMap(c=>[q(c.temperature),q(c.templow)]).filter(c=>c!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function sl(e){let t=Sn(e,jr),n=F("div","sw-canvas"),i=F("div","sw-clock"),a=F("time"),r=F("span");i.append(a,r),i.hidden=!0;let o=F("div","sw-current"),s=F("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=F("div"),c=F("div","sw-name"),u=F("div","sw-condition");l.append(c,u);let h=F("button","sw-current-temperature");h.type="button";let m=F("span"),p=F("span","sw-current-unit");h.append(m,p),o.append(s,l,h);let x=F("div","sw-current-metrics"),g=F("div","sw-toolbar"),f=F("div","sw-tabs");W(f,"role","group"),g.appendChild(f);let y=F("div","sw-forecast"),_=F("div","sw-status");W(_,"role","status");let S=F("div","sw-message"),M=F("ha-icon"),C=F("span");W(S,"role","status"),W(M,"aria-hidden","true"),S.append(M,C),S.hidden=!0;let A=F("div","sw-detail");W(A,"aria-live","polite");let z=F("span","sw-detail-title");A.appendChild(z),n.append(i,o,x,g,y,_,S,A),t.appendChild(n);let d={host:t,canvas:n,current:o,currentIcon:s,name:c,condition:u,temperature:h,temperatureValue:m,temperatureUnit:p,metrics:x,toolbar:g,tabs:f,forecast:y,status:_,detail:A,detailTitle:z,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};d.moreInfo=(T,v)=>{T.stopPropagation(),v&&be(d.hass,e.host,v,{action:"more-info"},T.currentTarget)},h.addEventListener("click",T=>d.moreInfo(T,d.temperatureEntity)),d.stopSubscription=()=>{let T=d.subscription;T&&(T.active=!1,T.unsubscribe&&Promise.resolve(T.unsubscribe()).catch(()=>{}),d.subscription=null)},d.dispose=()=>{d.disposed=!0,d.stopSubscription(),d.connection?.removeEventListener?.("ready",d.retryForecast),clearTimeout(d.clockTimer),document.removeEventListener("visibilitychange",d.visibility),t.remove()},d.scheduleClock=()=>{if(clearTimeout(d.clockTimer),d.disposed||document.hidden)return;let T=d.layout==="strip"?6e4:36e5;d.clockTimer=setTimeout(()=>{d.render(!0),d.scheduleClock()},T-Date.now()%T+20)},d.visibility=()=>{document.hidden||d.render(!0),d.scheduleClock()},document.addEventListener("visibilitychange",d.visibility),d.retryForecast=()=>{d.phase!=="error"||d.disposed||(d.subscriptionKey=null,d.subscribe(),d.render())},d.subscribe=()=>{d.phase==="error"&&d.weather!==d.failedWeather&&(d.subscriptionKey=null);let T=[d.connection,d.entity,d.period,!!Ti(d.weather),d.types.includes(d.period)];if(d.subscriptionKey&&T.every((L,E)=>L===d.subscriptionKey[E]))return;if(d.stopSubscription(),d.subscriptionKey=T,d.phase=Ti(d.weather)?d.types.includes(d.period)?"loading":"unsupported":"unavailable",d.phase==="unavailable"?d.forecasts={}:d.phase==="unsupported"&&delete d.forecasts[d.period],d.phase!=="loading"||!d.connection?.subscribeMessage){d.phase==="loading"&&(d.phase="unavailable");return}let v=d.subscription={active:!0};d.connection.subscribeMessage(L=>{!v.active||d.disposed||(d.forecasts[d.period]=Array.isArray(L.forecast)?L.forecast:[],d.recordInputs=null,d.phase="ready",d.render(!0))},{type:"weather/subscribe_forecast",forecast_type:d.period,entity_id:d.entity}).then(L=>{v.active?v.unsubscribe=L:Promise.resolve(L()).catch(()=>{})}).catch(()=>{!v.active||d.disposed||(d.forecasts[d.period]=[],d.failedWeather=d.weather,d.phase="error",d.render(!0))})},d.readCurrent=T=>{let v=d.weather,L=Ti(v)?T==="condition"?v.state:v.attributes?.[T]:null,E={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[T],P=v?.attributes?.[E]??(T==="humidity"?"%":"");return{value:T==="condition"?L:q(L),unit:P,entity:d.entity}},d.format=(T,v=0)=>{if(T===null)return"—";v=Math.floor(Math.max(0,Math.min(2,q(v)??0)));let L="number|"+v;return d.formatters.has(L)||d.formatters.set(L,En(d.hass,{minimumFractionDigits:v,maximumFractionDigits:v})),d.formatters.get(L).format(Object.is(T,-0)?0:T)},d.date=(T,v)=>{let L="date|"+v;return d.formatters.has(L)||d.formatters.set(L,new Intl.DateTimeFormat(v==="key"?"en-CA":d.language,{timeZone:d.timeZone,...v==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:v==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(d.hass.locale?.time_format)?{hourCycle:d.hass.locale.time_format==="12"?"h12":"h23"}:{}}:v==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:v==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),d.formatters.get(L).format(T)},d.conditionName=T=>T?d.hass.localize?.("component.weather.entity_component._.state."+T)||d.labels.conditions[T]||T:d.labels.unavailable;let N={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};d.icon=(T,v)=>{W(T,"icon","mdi:"+(N[v]||"weather-cloudy")),T.style.color=["sunny","partlycloudy","clear-night"].includes(v)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(v)?"var(--sw-rain)":"var(--sw-cloud)"};let b={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return d.render=(T=!1)=>{if(d.disposed)return;let v=new Date,L=d.layout==="strip"&&d.options.message_entity?d.hass.states[d.options.message_entity]?.state?.trim():"",E=L&&L!=="unknown"&&L!=="unavailable"?L:"",P=[E,d.optionsKey,d.weather,d.language,d.numberFormat,d.timeZone,d.hass.locale?.time_format,d.hass.config?.unit_system?.temperature,d.forecasts[d.period],d.period,d.phase,d.selected,Math.floor(v.getTime()/36e5)];if(!T&&d.inputs&&P.length===d.inputs.length&&P.every((j,V)=>j===d.inputs[V]))return;if(d.inputs=P,n.classList.toggle("message-slot",d.layout==="strip"&&!!d.options.message_entity),S.hidden=!E,le(C,E),E){S.title=E;let V=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(E)?"mdi:cake-variant-outline":"mdi:message-text-outline";M.icon!==V&&(M.icon=V)}i.hidden=d.layout!=="strip",i.hidden||(le(a,d.date(v,"hour")),a.dateTime=v.toISOString(),le(r,d.date(v,"shortdate")));let D=d.layout!=="strip"&&(d.options.show_current??d.layout==="summary");if(d.current.hidden=!D,n.style.height=d.layout==="strip"&&Number.isFinite(d.options.strip_height)?d.options.strip_height+"px":"",W(n,"data-layout",d.layout),W(n,"aria-label",d.options.name||d.configName||d.labels.weather),D){let j=d.readCurrent("temperature"),V=d.readCurrent("condition");le(d.name,d.options.name||d.configName||d.weather?.attributes?.friendly_name||d.labels.weather),le(d.condition,d.conditionName(V.value)),d.icon(d.currentIcon,V.value),le(d.temperatureValue,d.format(j.value,1)),le(d.temperatureUnit,j.value===null?"":j.unit),d.temperatureEntity=j.entity,W(d.temperature,"aria-label",d.labels.temperature+" · "+d.temperatureValue.textContent+" "+d.temperatureUnit.textContent)}let ee=new Set(["humidity","wind_speed"]),Z=[...ee].join("|");Object.entries(d.metricNodes).forEach(([j,V])=>{V.el.hidden=!D||!ee.has(j)});for(let j of ee){let V=d.metricNodes[j];if(!V){let G=F("button","sw-metric");G.type="button";let Y=F("ha-icon");W(Y,"icon","mdi:"+b[j]),W(Y,"aria-hidden","true");let ce=F("span");G.append(Y,ce),d.metrics.appendChild(G),V=d.metricNodes[j]={el:G,value:ce},G.addEventListener("click",re=>d.moreInfo(re,V.entity))}let B=d.readCurrent(j);V.el.hidden=!D||B.value===null,V.entity=B.entity,le(V.value,typeof B.value=="string"?B.value:d.format(B.value,0)+(B.value===null||!B.unit?"":" "+B.unit)),W(V.el,"aria-label",d.labels[j]+" · "+V.value.textContent),W(V.el,"title",d.labels[j]),d.metricOrder!==Z&&d.metrics.appendChild(V.el)}d.metricOrder=Z,d.metrics.hidden=!D||!Object.values(d.metricNodes).some(j=>!j.el.hidden);for(let[j,V]of Object.entries(d.tabNodes))V.hidden=d.layout!=="summary"||!d.types.includes(j);for(let j of d.types){if(!d.tabNodes[j]){let B=F("button","sw-tab");B.type="button",d.tabs.appendChild(B),d.tabNodes[j]=B,B.addEventListener("click",G=>{G.stopPropagation(),d.period!==j&&(d.period=j,d.selected=0,d.selectedDate=null,d.subscribe(),d.render(!0))})}let V=d.tabNodes[j];le(V,d.labels[j]),W(V,"aria-pressed",d.period===j),V.hidden=d.layout!=="summary"}d.tabs.hidden=d.layout!=="summary"||d.types.length<2,d.toolbar.hidden=d.tabs.hidden,W(d.tabs,"aria-label",d.labels.forecast);let H=d.weather?.attributes?.temperature_unit||d.hass.config?.unit_system?.temperature||"",$=d.date(v,"key"),ie=E?Math.min(d.count,2):d.count,he=[d.forecasts[d.period],d.period,d.timeZone,ie,Math.floor(v.getTime()/36e5),["loading","ready"].includes(d.phase)];if(!d.recordInputs||he.some((j,V)=>j!==d.recordInputs[V])){let j=he[5]?d.forecasts[d.period]||[]:[];d.recordCache=ol(j,d.period,ie,v,V=>d.date(V,"key"),$),d.recordInputs=he}let{records:O,minimum:X,maximum:te}=d.recordCache;if(d.selectedDate){let j=O.findIndex(V=>V.datetime===d.selectedDate);d.selected=j<0?0:j}d.selected=Math.min(d.selected,Math.max(0,O.length-1)),d.selectedDate=O[d.selected]?.datetime||null,d.records=O;let fe=te-X;if(O.forEach((j,V)=>{let B=d.entries[V];if(!B){let ae=F("button","sw-entry");ae.type="button";let Ce=F("span","sw-entry-label"),k=F("ha-icon","sw-entry-icon");W(k,"aria-hidden","true");let I=F("span","sw-high"),J=F("span","sw-low"),K=F("span","sw-range"),de=F("span","sw-range-fill"),ve=F("span","sw-range-point");W(K,"aria-hidden","true"),K.append(de,ve),ae.append(Ce,k,I,J,K),d.forecast.appendChild(ae),B=d.entries[V]={el:ae,label:Ce,icon:k,high:I,low:J,range:K,fill:de,point:ve},ae.addEventListener("click",Ee=>{Ee.stopPropagation(),d.selected=V,d.selectedDate=d.records[V]?.datetime,d.render(!0),d.layout==="strip"&&d.moreInfo(Ee,d.entity)})}let G=q(j.temperature),Y=q(j.templow),ce=d.date(j.date,"key")===$?d.labels.today:d.date(j.date,"day"),re=d.period==="hourly"?d.date(j.date,"hour"):ce+(d.period==="twice_daily"?`
`+(j.is_daytime===!1?d.labels.night:d.labels.day):"");le(B.label,re),d.icon(B.icon,j.condition),le(B.high,d.format(G,d.precision)+(G===null?"":"°")),le(B.low,d.period==="hourly"?"":d.format(Y,d.precision)+(Y===null?"":"°")),B.low.hidden=d.period==="hourly"&&d.layout!=="ranges",B.el.hidden=!1;let ge=G!==null&&Y!==null&&G!==Y;B.fill.hidden=!ge,B.point.hidden=ge||G===null,B.fill.style.left=(Math.min(G??0,Y??0)-X)/fe*100+"%",B.fill.style.width=Math.abs((G??0)-(Y??0))/fe*100+"%",B.point.style.left=((G??0)-X)/fe*100+"%",W(B.el,"aria-pressed",V===d.selected),W(B.el,"aria-label",d.date(j.date,"full")+(d.period==="hourly"?" "+d.date(j.date,"hour"):d.period==="twice_daily"?" "+(j.is_daytime===!1?d.labels.night:d.labels.day):"")+" · "+d.conditionName(j.condition)+" · "+d.labels.maximum+" "+B.high.textContent+(d.period==="hourly"?"":" · "+d.labels.minimum+" "+B.low.textContent)+" "+H)}),d.entries.slice(O.length).forEach(j=>{j.el.hidden=!0}),d.forecast.hidden=!O.length,d.status.hidden=!!O.length,le(d.status,d.labels[d.phase]||d.labels.empty),d.detail.hidden=d.layout==="strip"||d.options.show_details===!1||!O.length,O.length){let j=O[d.selected];le(d.detailTitle,(d.period==="hourly"?d.date(j.date,"hour"):d.date(j.date,"full"))+(d.period==="twice_daily"?" · "+(j.is_daytime===!1?d.labels.night:d.labels.day):"")+" · "+d.conditionName(j.condition));let V={precipitation_probability:{icon:"water-outline",unit:"%",name:d.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:d.weather?.attributes?.precipitation_unit||"",name:d.labels.precipitation,precision:1},wind_speed:{icon:"weather-windy",unit:d.weather?.attributes?.wind_speed_unit||"",name:d.labels.wind_speed}};for(let[B,G]of Object.entries(V)){let Y=d.detailNodes[B];if(!Y){let re=F("span","sw-detail-metric"),ge=F("ha-icon"),ae=F("span");W(ge,"icon","mdi:"+G.icon),W(ge,"aria-hidden","true"),re.append(ge,ae),A.appendChild(re),Y=d.detailNodes[B]={el:re,value:ae}}let ce=q(j[B]);Y.el.hidden=ce===null,le(Y.value,d.format(ce,G.precision)+(ce===null||!G.unit?"":" "+G.unit)),W(Y.el,"aria-label",G.name+" · "+Y.value.textContent),W(Y.el,"title",G.name)}}},d}function Ir(e){zn.get(e)?.dispose(),zn.delete(e)}function Fr(e,t,n){let i=zn.get(e),a=!i;i||(i=sl(e),zn.set(e,i));let r=i.layout;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,q(i.options.count)??(i.layout==="strip"?3:6)))),i.precision=Math.floor(Math.max(0,Math.min(1,q(i.options.precision)??0)));let o=It(n),s=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[o,s,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=o,i.numberFormat=s,i.timeZone=l;let u=o.toLowerCase().startsWith("fr");(!i.labels||i.french!==u)&&(i.french=u,i.labels=u?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let h=i.options.entity||t.entity,m=n.connection;(i.entity!==h||i.connection!==m)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=h,i.connection=m,i.period=null,m?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[h];let p=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,x])=>p&x).map(([x])=>x),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),Cn(i,n,t),(a||r!==i.layout)&&i.scheduleClock()}var Br=`
:host { display: block; min-width: 0; }
:host([hidden]) { display: none !important; }
ha-card {
  --swr-surface: var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)));
  --swr-accent: var(--signature-wind-rose-color,#4db6ac);
  --swr-divider: var(--signature-divider-color, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
  --swr-track: var(--signature-control-background, color-mix(in srgb, var(--primary-text-color) 5%, var(--swr-surface)));
  font-family: var(--signature-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
  box-sizing: border-box; position: relative; container-type: inline-size;
  display: block;
  height: auto;
  min-height: 0;
  padding: 0;
  border-radius: var(--signature-card-border-radius, 22px);
  border: 1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color) 5%, transparent));
  box-shadow: var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / .035)));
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

`;var Mn=new WeakMap;function ll(e,t){let n=q(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function Or(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let a of e){let r=q(a.lu??a.lc),o=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:t(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function cl(e,t,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:o=null,calmThreshold:s=0}){let l=Or(e?.[i],A=>ll(A,r)),c=a?Or(e?.[a],q):[],u=Array(16).fill(0),h=Array.from({length:16},()=>Array(4).fill(0)),m=Array(16).fill(0),p=Array(16).fill(null),x=0,g=0,f=t,y=null,_=null,S=0,M=0;for(;f<n;){for(;x<l.length&&l[x].time<=f;)y=l[x++].value;for(;g<c.length&&c[g].time<=f;)_=c[g++].value;let A=Math.min(n,l[x]?.time??n,c[g]?.time??n),z=A-f;if(!a||_!==null&&_>=0){if(a&&_<=s)S+=z;else if(y!==null){let d=Math.round(y/22.5)%16;if(u[d]+=z,M+=z,a&&z>0&&(m[d]+=_*z,p[d]=Math.max(p[d]??_,_),o!==null)){let N=_*o;h[d][N<5?0:N<10?1:N<20?2:3]+=z}}}f=A}let C=M?u.indexOf(Math.max(...u)):null;return{bins:u,speedBins:h,speedTotals:m,speedMaxima:p,wind:M,calm:S,covered:M+S,dominant:C,start:t,end:n}}function dl(e){let t=Sn(e,Br),n=F("div","swr-card"),i=F("div","swr-toolbar"),a=F("div","swr-tabs");W(a,"role","group"),i.append(a);let r=F("div","swr-chart"),o=F("svg","swr-svg",!0);W(o,"viewBox","0 0 320 320"),W(o,"role","group");for(let v of[39,79,118]){let L=F("circle","swr-grid",!0);W(L,"cx",160),W(L,"cy",160),W(L,"r",v),o.append(L)}let s=F("path","swr-grid",!0);W(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(v,L)=>{let E=F("path","swr-band swr-band-"+L,!0);return W(E,"aria-hidden",!0),o.append(E),E})),c=Array.from({length:16},()=>{let v=F("path","swr-sector",!0);return W(v,"role","button"),o.append(v),v}),u=[[160,22],[298,160],[160,298],[22,160]].map(([v,L])=>{let E=F("text","swr-cardinal",!0);return W(E,"x",v),W(E,"y",L),o.append(E),E}),h=F("div","swr-tooltip");W(h,"role","status"),h.hidden=!0,r.append(o,h);let m=F("div","swr-legend");W(m,"role","img");let p=["< 5","5–10","10–20","≥ 20"].map((v,L)=>{let E=F("div","swr-legend-item"),P=F("span","swr-swatch swr-band-"+L),D=F("span");return W(P,"aria-hidden",!0),le(D,v),E.append(P,D),m.append(E),D}),x=F("div","swr-legend-unit");le(x,"km/h"),m.append(x);let g=F("div","swr-status");W(g,"role","status");let f=F("div","swr-footer"),y=F("div"),_=F("div","swr-frequency"),S=F("div","swr-calm"),M=F("div","swr-label"),C=F("div","swr-value");y.append(M,C);let A=F("div","swr-label"),z=F("div","swr-value");_.append(A,z);let d=F("div","swr-label"),N=F("div","swr-value");S.append(d,N),f.append(y,_,S),n.append(i,r,m,g,f),t.append(n);let b={host:t,canvas:n,toolbar:i,tabs:a,chart:r,svg:o,sectors:c,bands:l,cardinals:u,tooltip:h,legend:m,legendLabels:p,status:g,footer:f,dominantLabel:M,dominantValue:C,frequencyLabel:A,frequencyValue:z,calm:S,calmLabel:d,calmValue:N,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};b.clearTimer=()=>{clearTimeout(b.timer),b.timer=null},b.active=()=>!b.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let T=b.active();return b.resize=new ResizeObserver(()=>{let v=b.active();T!==v&&(T=v,v?b.load():b.clearTimer())}),b.resize.observe(t),b.schedule=()=>{if(b.clearTimer(),b.active()&&b.directionEntity&&typeof b.hass.callWS=="function"){let v=b.cache.get(b.period),L=b.retryAt||(v?.loadedAt||Date.now())+b.refresh*1e3,E=b.inFlight?b.refresh*1e3:Math.max(1e3,L-Date.now());b.timer=setTimeout(()=>{b.active()&&b.load()},E)}},b.dispose=()=>{b.disposed=!0,b.generation++,b.clearTimer(),b.cache.clear(),b.resize.disconnect(),b.connection?.removeEventListener?.("ready",b.retryHistory),document.removeEventListener("visibilitychange",b.visibility),t.remove()},b.retryHistory=()=>{b.phase!=="error"||b.disposed||(b.retryAt=0,b.load())},b.visibility=()=>{document.hidden?b.clearTimer():b.active()&&b.load()},document.addEventListener("visibilitychange",b.visibility),n.addEventListener("click",v=>{v.stopPropagation()}),r.addEventListener("click",v=>{c.includes(v.target)||(b.selected=null,b.hovered=null,b.render())}),c.forEach((v,L)=>{let E=()=>{b.hovered=null,b.selected=b.selected===L?null:L,b.render()};v.addEventListener("pointerenter",P=>{P.pointerType!=="touch"&&(b.hovered=L,b.render())}),v.addEventListener("pointerleave",()=>{b.hovered=null,b.render()}),v.addEventListener("click",P=>{P.stopPropagation(),E()}),v.addEventListener("keydown",P=>{P.key==="Enter"||P.key===" "?(P.preventDefault(),P.stopPropagation(),E()):P.key==="Escape"&&(b.selected=null,b.hovered=null,b.render())})}),b.load=async()=>{if(b.clearTimer(),!b.active())return;if(!b.directionEntity||typeof b.hass.callWS!="function"){b.phase="configuration",b.render();return}let v=b.period,L=b.cache.get(v);if(L&&Date.now()-L.loadedAt<b.refresh*1e3){b.phase="ready",b.render(),b.schedule();return}if(b.retryAt>Date.now()){b.render(),b.schedule();return}if(b.inFlight){b.schedule();return}let E=++b.generation,P=Date.now(),D=P-v*36e5;b.inFlight=!0,b.phase=L?"ready":"loading",b.render();try{let ee=await b.hass.callWS({type:"history/history_during_period",start_time:new Date(D).toISOString(),end_time:new Date(P).toISOString(),entity_ids:[...new Set([b.directionEntity,b.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(b.disposed||E!==b.generation)return;b.cache.set(v,{data:cl(ee,D,P,b),loadedAt:Date.now()}),b.retryAt=0,b.phase="ready"}catch{if(b.disposed||E!==b.generation)return;b.phase="error",b.retryAt=Date.now()+b.refresh*1e3}finally{!b.disposed&&E===b.generation&&(b.inFlight=!1,b.render(),b.schedule())}},b.format=v=>b.number.format(v),b.duration=(v,L=!1)=>{let E=Math.round(v/6e4);return E<60?b.format(E)+" min":b.format(Math.floor(E/60))+" h"+(E%60?" "+(L?b.format(E%60).padStart(2,b.format(0)):b.format(E%60)+" min"):"")},b.sectorPath=(v,L,E=6)=>{let P=(Z,H)=>{let $=(H-90)*Math.PI/180;return[160+Z*Math.cos($),160+Z*Math.sin($)].map(ie=>ie.toFixed(2)).join(" ")},D=v*22.5-9.5,ee=v*22.5+9.5;return"M "+P(E,D)+" L "+P(L,D)+" A "+L.toFixed(2)+" "+L.toFixed(2)+" 0 0 1 "+P(L,ee)+" L "+P(E,ee)+" A "+E.toFixed(2)+" "+E.toFixed(2)+" 0 0 0 "+P(E,D)+" Z"},b.render=()=>{if(b.disposed)return;let v=[b.phase,b.period,b.cache.get(b.period)?.loadedAt,b.selected,b.hovered,b.formatKey,b.inFlight,b.showPeriodButtons].join("|");if(b.renderKey===v)return;b.renderKey=v,i.hidden=!b.showPeriodButtons,le(M,b.labels.dominant),le(A,b.labels.frequency),le(d,b.labels.calmShort),S.hidden=!b.speedEntity,W(f,"data-has-calm",!!b.speedEntity),W(a,"aria-label",b.labels.period),W(o,"aria-label",b.labels.rose),[1,24,168].forEach((Z,H)=>{let $=b.tabNodes[H];$||($=F("button","swr-tab"),$.type="button",a.append($),b.tabNodes[H]=$,$.addEventListener("click",ie=>{ie.stopPropagation(),b.period!==Z&&(b.period=Z,b.selected=null,b.hovered=null,b.generation++,b.inFlight=!1,b.retryAt=0,b.load())})),le($,b.labels.tabs[H]),W($,"aria-pressed",b.period===Z)}),u.forEach((Z,H)=>le(Z,b.labels.cardinals[H]));let L=b.cache.get(b.period),E=L?.data,P=b.phase==="ready"&&E?.wind>0;r.hidden=!P,g.hidden=P,h.hidden=!0;let D=P&&b.speedEntity&&b.speedFactor!==null;if(m.hidden=!D,W(o,"data-speed-bands",!!D),W(m,"aria-label",b.labels.speedBands),W(n,"aria-busy",!!b.inFlight),le(g,b.phase==="ready"?E?.calm>0?b.labels.calm:b.labels.empty:b.labels[b.phase]||b.labels.loading),le(C,P?b.labels.directions[E.dominant]:b.phase==="ready"&&E?.calm>0?b.labels.calmShort:"—"),le(z,P?b.format(E.bins[E.dominant]/E.wind*100)+" %":"—"),le(N,b.speedEntity&&b.phase==="ready"&&E?.covered>0?b.duration(E.calm,!0):"—"),W(f,"title",E&&b.phase==="ready"?b.labels.coverage+" "+b.duration(E.covered)+" / "+b.duration(E.end-E.start)+(b.speedEntity?" · "+b.labels.calmShort+" "+(E.covered>0?b.duration(E.calm):"—"):""):""),W(f,"aria-description",f.getAttribute("title")),!P)return;let ee=b.formatKey+"|"+b.speedUnit+"|"+!!D;if(b.chartData!==E||b.chartKey!==ee){b.chartData=E,b.chartKey=ee;let Z=Math.max(...E.bins);b.sectorDetails=c.map((H,$)=>{let ie=E.bins[$],he=ie/E.wind*100,O=b.labels.directions[$]+" · "+b.format(he)+" %",X=b.speedEntity&&ie?`
`+b.labels.mean+" : "+b.format(E.speedTotals[$]/ie)+(b.speedUnit?" "+b.speedUnit:"")+`
`+b.labels.maximum+" : "+b.format(E.speedMaxima[$])+(b.speedUnit?" "+b.speedUnit:""):"",te=O+" · "+b.duration(ie)+X,fe=0,j=V=>Math.sqrt(36+13888*V/Z);return l[$].forEach((V,B)=>{let G=D?E.speedBins[$][B]:0;W(V,"d",G?b.sectorPath($,j(fe+G),j(fe)):""),fe+=G}),W(H,"d",ie?b.sectorPath($,Math.sqrt(36+13888*ie/Z)):""),W(H,"tabindex",ie?0:-1),W(H,"aria-hidden",!ie),W(H,"aria-label",te),X?O+`
`+b.labels.duration+" : "+b.duration(ie)+X:te})}c.forEach((Z,H)=>{W(Z,"aria-pressed",b.selected===H),(b.hovered??b.selected)===H&&E.bins[H]&&(le(h,b.sectorDetails[H]),h.hidden=!1)})},b}function Rr(e){Mn.get(e)?.dispose(),Mn.delete(e)}function qr(e,t,n){let i=Mn.get(e);i||(i=dl(e),Mn.set(e,i)),i.hass=n;let a=t,r=t.entity,o=a.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,u=a.show_period_buttons!==!1,h=[r,o,s].join("|"),m=i.connection!==n.connection;m&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==h||m)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=h,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!u&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=u;let p=It(n),x=p.toLowerCase().startsWith("fr"),g=n.locale?.number_format,f=p+"|"+g;i.formatKey!==f&&(i.number=En(n,{maximumFractionDigits:1}),i.formatKey=f),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let y=h+"|"+c;i.active()?i.loadKey!==y||!i.timer&&!i.inFlight?(i.loadKey=y,i.load()):i.render():i.clearTimer(),Cn(i,n,t)}var ul={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},Ft=new Map,Bt=(e,t,n)=>Math.min(n,Math.max(t,e));function Dr(e,t,n){let i=Math.floor(Bt(q(n)??0,0,6)),a=e.locale?.number_format,r=a==="system"?void 0:ul[a]??e.locale?.language??e.language,o=JSON.stringify([r,a,i]);return Ft.has(o)||(Ft.size>=48&&Ft.clear(),Ft.set(o,new Intl.NumberFormat(r,{useGrouping:a!=="none",minimumFractionDigits:i,maximumFractionDigits:i}))),Ft.get(o).format(Object.is(t,-0)?0:t)}var Wr=`:host {display:block; min-width:0}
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
  border-radius: var(--signature-card-border-radius, 22px) !important;
border: 1px solid var(--signature-card-border-color, color-mix(in srgb, var(--primary-text-color) 5%, transparent)) !important;
box-shadow: var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 2px 10px rgb(0 0 0 / .035)));
  background: var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)));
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
  font-family: var(--signature-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
  color:var(--primary-text-color);
  font-weight:var(--signature-font-weight-normal,400);
  --sf-surface: var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)));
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
`;var Ln=[1,2,3,4,5,6],pl=0;function Q(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Ot(e,t){e.textContent!==t&&(e.textContent=t)}function pe(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&Q(i,"class",t),i}var Pi=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function Vr(e,t,n){let i=n/(Pi(e,t)||1);return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i]}function ml(e){let t=e[0],n=e.at(-1),i=`M${t.join(" ")}`;if(e.length===3){let a=e[1],r=Math.min(26,Pi(t,a)*.78,Pi(a,n)*.56),o=Vr(a,t,r),s=Vr(a,n,r);i+=` L${o.join(" ")} Q${a.join(" ")} ${s.join(" ")}`}return`${i} L${n.join(" ")}`}function hl(e,t){let n=pe("g","sf-edge",!0),i=pe("defs",void 0,!0),a=pe("linearGradient",void 0,!0);Q(a,"id",t+"-light");for(let[c,u]of[["0%","0"],["66%",".88"],["100%","1"]]){let h=pe("stop","sf-reflection-color",!0);Q(h,"offset",c),Q(h,"stop-opacity",u),a.appendChild(h)}let r=pe("mask",void 0,!0);Q(r,"id",t+"-mask"),Q(r,"maskUnits","userSpaceOnUse");for(let[c,u]of[["x",0],["y",0],["width","100%"],["height","100%"]])Q(r,c,u);let o=pe("path","sf-mask-stroke",!0);r.appendChild(o),i.append(a,r);let s=pe("path","sf-line",!0),l=pe("g","sf-reflections",!0);return Q(l,"mask",`url(#${t}-mask)`),n.append(i,s,l),e.appendChild(n),{group:n,line:s,maskStroke:o,pulses:l,gradient:t+"-light",particles:[]}}function $r(e){let t=pe("style");t.textContent=Wr;let n=pe("ha-card"),i=pe("div","sf-canvas");Q(i,"role","group");let a=pe("svg","sf-wires",!0);Q(a,"aria-hidden",!0),i.append(a),n.append(i),e.replaceChildren(t,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o="signature-flow-"+ ++pl,s=m=>{m.key==="Tab"&&Q(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",s,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",u=m=>{let p=(m.animation?.currentTime??0)%1e3/1e3;return m.motionDirection<0?1-p:p},h=(m,p)=>{m.animation.currentTime=Math.min((m.motionDirection<0?1-p:p)*1e3,999.9999)};r.updateMotion=m=>{let p=!!(m.direction&&!m.hidden&&m.length&&m.speed),x=r.motionPreference?.matches;if(!p||x){m.particles.forEach(C=>{Q(C.flow,"display","none"),x?(C.animation?.cancel(),C.animation=null):C.animation&&C.animation.playState!=="paused"&&C.animation.pause()});return}if(!c||document.hidden){for(let{animation:C}of m.particles)C&&C.playState!=="paused"&&C.pause();return}let g=Math.min(24,Math.max(8,m.length*.6)),f=Math.min(m.demand,Math.max(1,Math.floor(m.length/(g+12)))),y=m.count!==f||m.spacedLength!==m.length,_=m.particles[0]?.animation?u(m.particles[0]):0;for(;m.particles.length<f;){let C=pe("g","sf-flow",!0),A=pe("rect","sf-reflection",!0);Q(A,"fill",`url(#${m.gradient})`),Q(A,"y",-2.7),Q(A,"height",5.4),Q(A,"rx",2.7),C.appendChild(A),C.style.setProperty("offset-path",m.motion),m.pulses.appendChild(C),m.particles.push({flow:C,reflection:A})}let S=m.direction<0?"reverse":"normal",M=m.speed/m.length;m.particles.forEach((C,A)=>{if(Q(C.flow,"display",A<f?"inline":"none"),A>=f){C.animation&&C.animation.playState!=="paused"&&C.animation.pause();return}Q(C.reflection,"width",g),Q(C.reflection,"x",2.7-g);let z=y||!C.animation?(_+A/f)%1:u(C);C.animation?(C.motionDirection!==m.direction||y)&&(C.motionDirection!==m.direction&&C.animation.effect.updateTiming({direction:S}),C.motionDirection=m.direction,h(C,z)):(C.animation=C.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:S}),C.motionDirection=m.direction,C.rate=null,h(C,z)),C.rate!==M&&(C.animation.updatePlaybackRate(M),C.rate=M),C.animation.playState==="paused"&&C.animation.play()}),m.count=f,m.spacedLength=m.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=m=>{typeof requestAnimationFrame=="function"&&((m===void 0?Ln:[m]).forEach(p=>r.fitTargets.add(p)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let p=[...r.fitTargets].filter(f=>!r.nodes[f].el.hidden),x=p.map(f=>r.nodes[f]);r.fitTargets.clear(),x.forEach(f=>{f.number.style.fontSize=""});let g=x.map(f=>{let y=f.number.getBoundingClientRect().width,_=f.value.parentElement.getBoundingClientRect().width-f.unit.getBoundingClientRect().width-2;return y>_&&_>0?parseFloat(getComputedStyle(f.value).fontSize)*_/y:null});x.forEach((f,y)=>{g[y]!==null&&(f.number.style.fontSize=g[y]+"px")}),r.updateLeftConnections(p)})))},r.updateLeftConnections=(m=[1,2,3])=>{if(!r.center)return;let p=m.filter(_=>[1,2,3].includes(_)&&!r.edges[_].hidden&&(_===2||i.classList.contains("sf-narrow")));if(!p.length)return;let{x,y:g}=r.center,f=i.getBoundingClientRect().left;p.map(_=>{let S=r.nodes[_],M=_===2?g:r.center[_],C=(S.unit.textContent?S.unit:S.number).getBoundingClientRect().right,A=Math.min(x-10,C-f+12);return[_,_===2?[[A,g],[x,g]]:[[A,M],[x,M],[x,g]]]}).forEach(([_,S])=>r.route(_,S))},r.draw=()=>{let m=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",m);let p=i.getBoundingClientRect();if(!p.width||!p.height)return;let x=p.width-(m?8:0);i.classList.toggle("sf-narrow",x<460),i.classList.toggle("sf-small",x<352);let g=z=>{let d=r.nodes[z].el.getBoundingClientRect();return{left:d.left-p.left,right:d.right-p.left,top:d.top-p.top,bottom:d.bottom-p.top,cx:(d.left+d.right)/2-p.left,cy:(d.top+d.bottom)/2-p.top}},f=g(1),y=g(3),_=g(5),S=p.width/2,M=p.height*r.middlePosition/100;r.center={x:S,y:M,1:f.cy,3:y.cy},Q(a,"viewBox","0 0 "+p.width+" "+p.height);let C=r.route=(z,d)=>{let N=r.edges[z],b=ml(d);if(N.line.getAttribute("d")===b)return;let T=N.length&&N.points?.length===d.length&&N.points.slice(1).every((P,D)=>P[0]===d[D+1][0]&&P[1]===d[D+1][1]),v=N.particles[0],L=T&&v?.animation?(1-u(v))*N.length:null;Q(N.line,"d",b),Q(N.maskStroke,"d",b);let E='path("'+b+'")';N.motion=E,N.particles.forEach(P=>P.flow.style.setProperty("offset-path",E)),N.length=N.line.getTotalLength(),N.points=d,L!==null&&N.length&&h(v,Math.max(0,Math.min(1,1-L/N.length))),r.updateMotion(N)},A=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!A&&C(1,[[S,f.bottom],[S,M]]),r.updateLeftConnections(),r.edges[5].hidden||C(5,[[S,M],[_.left,M]]),!r.edges[3].hidden&&!A&&C(3,[[S,y.top],[S,M]]);for(let z of[4,6]){if(r.edges[z].hidden)continue;let d=g(z);if(z===4){let N=r.nodes[z],b=Math.max(0,N.label.getBoundingClientRect().top-p.top-d.top),T=Math.max(N.number.getBoundingClientRect().bottom,N.unit.textContent.trim()?N.unit.getBoundingClientRect().bottom:-1/0,N.secondary.textContent.trim()?N.secondary.getBoundingClientRect().bottom:-1/0)-p.top,v=Math.max(0,d.bottom-T-b);C(z,[[d.cx,d.bottom-v],[d.cx,_.top-v]])}else C(z,[[d.cx,d.top],[d.cx,_.bottom]])}r.fitValues(),Q(r.junction,"cx",S),Q(r.junction,"cy",M)};for(let m of Ln){let p=pe("div","sf-node sf-slot-"+m),x=pe("span","sf-icon"),g=pe("ha-icon");g.setAttribute("aria-hidden","true"),x.appendChild(g),x.appendChild(pe("ha-ripple"));let f=pe("span","sf-content"),y=pe("span","sf-label"),_=pe("span","sf-value"),S=pe("span"),M=pe("span","sf-unit");_.append(S,M);let C=pe("span","sf-secondary");for(let A of[p,_,C])A.dataset.pinIndex=String(m);f.append(y,_,C),p.append(x,f),i.appendChild(p),r.nodes[m]={el:p,icon:g,label:y,value:_,number:S,unit:M,secondary:C,iconBox:x},r.edges[m]=hl(a,o+"-"+m)}return r.junction=pe("circle","sf-junction",!0),Q(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(m=>{let{intersectionRect:p}=m.at(-1),x=p.width>0&&p.height>0;c!==x&&(c=x,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",s,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(m=>m.particles.forEach(p=>p.animation?.cancel()))},r}var Nn=new WeakMap,Ur=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function fl(e,t){if(typeof e!="string")return;if(Ur.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function Hr(e,t,n,i,a){let r=n[i],o=fl(r,a),s=o&&e.states?.[o],l=typeof r=="string"&&Ur.test(r.trim()),c=i==="primary"?t.primary_unit:void 0,u,h="";if(l){let m=q(s?.state),p=m===null?null:q(m*(q(i==="primary"?t.primary_scale:1)??1));if(p!==null){let x=(i==="primary"?t.primary_precision:void 0)??e.entities?.[o]?.display_precision??s.attributes?.suggested_display_precision??s.attributes?.display_precision;u=Dr(e,p,x),h=String(c??s.attributes?.unit_of_measurement??"")}else{let x=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),g=(e.locale?.language||e.language||"").startsWith("fr");u=x?i==="primary"?"—":g?"Indisponible":"Unavailable":s.state}}else{let m=t[i];u=String((m&&typeof m=="object"?m.text:m)??"").trim(),u?h=String(c??""):i==="primary"&&(u="—")}return{entity:o,state:s,direct:l,value:u,unit:h}}function gl(e,t,n,i){let a=n.direct?n.state:void 0,r=q(a?.state),o=q(e.primary_scale)??1,s=r===null?null:q(r*o*(e.invert_flow===!0?-1:1)),l=String(e.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,q(e.deadband)??0),u=e.animate===!1||s===null||Math.abs(s)<=c?0:Math.sign(s),h=(M,C)=>q(e.animation?.[M])??q(t.animation?.[M])??C,m=Bt(Math.floor(h("max_arrows",5)),1,12),p=Math.max(1,h("reference",1e4)),x=l==="kW"?1e3:l==="MW"?1e6:1,g=Math.min(1,Math.abs(s??0)*x/p),f=1+(m-1)*g,y=i===void 0||Math.abs(f-i)>.6?Math.round(f):i,_=Math.max(1,h("speed",24)),S=u?Math.round(_*(1+1.6*Math.sqrt(g))):_;return{direction:u,demand:Bt(y,1,m),speed:S}}function ji(e,t,n,i,a,r){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:a[r+"tap_action"]??o,hold_action:a[r+"hold_action"]??o,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};ne(e,t,n,i,s);let l=Object.values(s).some(c=>(c?.action??c)!=="none");return Q(e,"aria-disabled",!l),Q(e,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function Kr(e,t,n,i){let a=n.alert_manager?.show_badge===!1?null:Vt(t,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==r&&(e.badgeKey=r,e.badge?.remove(),e.badge=a&&me(t,n,i),e.badge&&e.iconBox.append(e.badge))}function Jr(e,t,n,i=t){let a=Nn.get(e);(!a||a.host.parentNode!==e)&&(Ii(e),a=$r(e),Nn.set(e,a));let r=a.hass,o=a.config===t&&a.original===i&&r&&r.language===n.language&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=t,a.original=i,a.hass=n;let s=t.slots||{},l=g=>!!(s[g]&&s[g].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),u=l(1)||l(4),h=l(3)||l(6),m=u===h?50:u?75:25,p=Bt(q(t.height)??310,280,600),x=!a.drawn||m!==a.middlePosition||p!==a.height;a.middlePosition=m,a.height=p,a.host.style.setProperty("--sf-full-height",p+"px"),Q(a.host,"data-sf-rows",1+Number(u)+Number(h)),a.canvas.style.setProperty("--sf-middle-position",m+"%"),Q(a.canvas,"aria-label",t.name||(c?"Flux":"Flows"));for(let g of Ln){let f=a.nodes[g],y=a.edges[g],_=s[g]||{},S=i.slots?.[g]||_,M=!l(g),C=M||[4,6].includes(g)&&!l(5);if((f.el.hidden!==M||y.hidden!==C)&&(x=!0),f.el.hidden=M,y.hidden=C,Q(y.group,"display",C?"none":"inline"),M){y.wasHidden=!0,a.updateMotion(y);continue}if(o&&f.sourceIds&&f.sourceIds.every((D,ee)=>n.states?.[D]===f.sourceStates[ee])){Kr(f,n,t,f.sourceIds);continue}let A=Hr(n,_,S,"primary",t.entity),z=Hr(n,_,S,"secondary",t.entity),d=z.value+(z.unit?" "+z.unit:""),N=String(_.name??A.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+g),b=U(_.color,"var(--secondary-text-color, #676767)"),T=_.icon||A.state?.attributes?.icon||"mdi:flash",v=gl(_,t,A,y.demand),L=y.wasHidden!==C||y.direction!==v.direction||y.speed!==v.speed||y.demand!==v.demand;Object.assign(y,v,{wasHidden:C}),f.el.style.getPropertyValue("--sf-color")!==b&&(f.el.style.setProperty("--sf-color",b),y.group.style.setProperty("--sf-color",b)),(f.number.textContent!==A.value||f.unit.textContent!==(A.unit?" "+A.unit:""))&&a.fitValues(g),g===4&&f.secondary.textContent!==d&&(x=!0),Ot(f.label,N),Ot(f.number,A.value),Ot(f.unit,A.unit?" "+A.unit:""),Ot(f.secondary,d),Q(f.secondary,"title",d),Q(f.icon,"icon",T),Q(y.group,"data-direction",v.direction),L&&a.updateMotion(y);let E=[...new Set([A.entity,z.entity].filter(Boolean))];f.sourceIds=E,f.sourceStates=E.map(D=>n.states?.[D]),Kr(f,n,t,E),Q(f.el,"aria-label",[N,A.value+(A.unit?" "+A.unit:""),d].filter(Boolean).join(" · ")),Q(f.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+N),ji(f.el,n,e.host,A.entity,_,""),ji(f.value,n,e.host,A.entity,_,"primary_");let P=ji(f.secondary,n,e.host,z.entity,_,"secondary_");f.secondary.classList.toggle("sf-detail",!!d&&P),d||Q(f.secondary,"tabindex",-1)}xe(a.host,n,t,ue(i)),Q(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),x&&a.draw(),a.drawn=!0}function Ii(e){Nn.get(e)?.dispose(),Nn.delete(e)}var wt=new WeakMap,Fi={action:"more-info"},Gr=Jt+`
:host([hidden]),[hidden]{display:none!important}
ha-card.equipment{display:block;position:relative;padding:0;min-height:0}
ha-card.hue-scene,ha-card.hue-brightness{border:0}
ha-card:is(.hue-scene,.hue-brightness)::after{content:'';position:absolute;inset:0;border:1px solid var(--signature-card-border-color,color-mix(in srgb,currentColor 5%,transparent));border-radius:inherit;pointer-events:none}
.preset-main{width:100%;min-width:0;min-height:44px;text-align:start}
.name{white-space:normal;overflow-wrap:anywhere;font-weight:var(--signature-font-weight-semibold,600)}
.state{font-size:var(--signature-secondary-font-size,13px);color:var(--secondary-text-color);white-space:pre-line}
.hue-tile{width:100%;position:relative;display:grid;justify-items:center;align-content:center;overflow:hidden;border-radius:var(--signature-card-border-radius,22px);box-sizing:border-box}
.hue-tile.light{min-height:88px;aspect-ratio:1;padding:4px;gap:2px;text-align:center}
.hue-tile.light ha-icon{--mdc-icon-size:22px}
.hue-tile .name{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.hue-tile.scene{height:112px;align-content:end;background-image:var(--palette);background-color:var(--surface);text-align:start}
.scene .name{width:100%;box-sizing:border-box;min-height:38px;padding:4px 8px;background:var(--surface);font-size:var(--signature-secondary-font-size,13px)}
.scene[aria-pressed=true]::after{content:'✓';position:absolute;inset-block-start:8px;inset-inline-end:8px;width:24px;height:24px;display:grid;place-items:center;border-radius:50%;background:#000b;color:#fff}
.badge-slot{position:absolute;inset-block-start:2px;inset-inline-start:2px;pointer-events:none}
.brightness{--track-color:color-mix(in srgb,var(--accent) 16%,var(--surface));display:grid;align-content:start;height:104px;padding:0 10px 10px;gap:2px}
.brightness .preset-main{min-height:56px;display:flex;align-items:center;gap:10px}
.brightness .icon{background:var(--track-color);flex:none}
.brightness output{margin-inline-start:auto;display:grid;place-items:center;align-self:start;margin-block-start:1px;width:44px;height:36px;border-radius:var(--pill);background:var(--command);font-size:var(--signature-caption-font-size,12px)}
.brightness input{appearance:none;display:block;width:100%;height:36px;margin:0;padding:0;border:0;border-radius:var(--signature-control-border-radius,14px);background:linear-gradient(to right,var(--accent) var(--brightness),var(--track-color) var(--brightness));cursor:pointer}
.brightness input:dir(rtl){background:linear-gradient(to left,var(--accent) var(--brightness),var(--track-color) var(--brightness))}
.brightness input::-webkit-slider-thumb{appearance:none;width:4px;height:24px;border:0;border-radius:4px;background:var(--primary-text-color)}
.brightness input::-moz-range-thumb{width:4px;height:24px;border:0;border-radius:4px;background:var(--primary-text-color)}
@media(forced-colors:active){.brightness input,.brightness input::-webkit-slider-thumb{appearance:auto}}
.group{padding:10px;display:grid;gap:8px;container-type:inline-size}
`;function bl(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function Tn(e){let t=wt.get(e);t&&(wt.delete(e),t.delegated&&Zt(e))}function yl(e,t){let n=wt.get(e);if(n&&n.kind===t)return n;Tn(e);let i=w("style");i.textContent=Gr;let a=w("ha-card","equipment "+t);return e.replaceChildren(i,a),n={kind:t,card:a,root:e},wt.set(e,n),n}function xl(e,t,n){let i=ue(t);e.badge??=w("span","badge-slot",e.card);let a=me(n,t,i);e.badge.replaceChildren(...a?[a]:[]),xe(e.card,n,t,i)}function vl(e,t,n){let i=wt.get(e);if(i?.kind!=="animation"&&(Tn(e),i={kind:"animation",delegated:!0,root:e},wt.set(e,i)),i.raw!==t){i.raw=t;let a=[...t.sub_buttons??[]];!a.length&&t.entity?.startsWith("switch.")&&a.push({entity:t.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,o)=>{i.animations[o]&&(a[o]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...t,controls:!1,sub_buttons:a}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=Zr(n,t)),Yt(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=w("style","",e),i.style.textContent=Gr),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let o=e.querySelector('[data-pin-index="'+(r+1)+'"]');o&&(o.setAttribute("aria-checked",String(a==="hue-animation-stop")),o.disabled=a==="hue-animation-disabled")})}function Xr(e,t,n){let i=!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||e.entity?.startsWith("scene.")),a=!!e.selection_entity&&n?.states?.[e.selection_entity]?.state===e.name&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on");return{available:i,selected:a}}function wl(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function Yr(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function Zr(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return Pe(e,n,i);let a=e.states?.[n],r=a?.attributes?.brightness;if(t.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let o=(e.language||e.locale?.language||"").startsWith("fr");return a.state==="off"?o?"Éteinte":"Off":Number.isFinite(r)?Yr(a)+" %":o?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?Pe(e,n):e.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function _l(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function kl(e,t,n){let i=w("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let a=t==="light"?oe("mdi:lightbulb"):null;a&&i.append(a);let r=w("span","name",i),o=t==="light"?w("span","state",i):null;return{button:i,name:r,state:o,icon:a,mode:t}}function Al(e,t,n,i){let a=i.states?.[n.entity],{available:r,selected:o}=Xr(n,a,i),s=n.name??a?.attributes?.friendly_name??n.entity??"";R(e.name,s),e.button.disabled=!r,e.button.setAttribute("aria-label",s);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",wl(n.palette)),e.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:Fi;else{e.state.hidden=n.show_state===!1,R(e.state,Zr(i,n));let c=st(a,!1);e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let u=n.light_reading==="brightness"?a?.state==="on"?U(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=U(n.icon_color,c?"rgb("+c.join(",")+")":u),e.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:Fi}ne(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function Sl(e,t){let n=w("div","brightness",e),i=w("button","preset-main",n),a=oe("mdi:lightbulb");w("span","icon",i).append(a);let r=w("span","name",i),o=w("output","",i),s=w("input","",n);s.type="range",s.min="0",s.max="100",s.step="1",s.dataset.pinIndex="1";let l={wrap:n,button:i,name:r,out:o,input:s,icon:a};return s.addEventListener("pointerdown",()=>{l.dragging=!0}),s.addEventListener("pointercancel",()=>{l.dragging=!1,Bi(l,t,l.config,l.hass)}),s.addEventListener("input",()=>{s.style.setProperty("--brightness",s.value+"%"),R(o,s.value+" %")}),s.addEventListener("change",()=>{l.dragging=!1;let c=_l(l.config.entity,s.value);!s.disabled&&c&&be(l.hass,t,l.config.entity,c,s)===!1&&Bi(l,t,l.config,l.hass)}),s.addEventListener("pointerup",()=>{l.dragging=!1}),s.addEventListener("blur",()=>{l.dragging=!1}),l}function Bi(e,t,n,i){e.hass=i,e.config=n;let a=i.states?.[n.entity],r=Yr(a),{available:o}=Xr(n,a,i),s=a?.attributes?.supported_color_modes;e.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(c=>c==="onoff"||c==="unknown"),e.wrap.style.setProperty("--accent",U(n.color)),e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let l=n.name??a?.attributes?.friendly_name??n.entity??"";R(e.name,l),e.dragging||(e.input.value=String(r??0),e.input.style.setProperty("--brightness",e.input.value+"%"),R(e.out,r==null?"—":r+" %")),e.input.setAttribute("aria-label",bl(i,"Luminosité","Brightness")+" · "+l),ne(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??Fi})}function Qr(e,t,n){let i=t.mode||"light";if(i==="animation"){vl(e,t,n);return}let a=yl(e,"hue-"+i),r=e.host;i==="brightness"?(a.control??=Sl(a.card,r),Bi(a.control,r,t,n)):(a.tile??=kl(a.card,i==="scene"?"scene":"light"),Al(a.tile,r,t,n)),xl(a,t,n)}var eo=Symbol("signature-reaction-dispatched"),Oi=Symbol("signature-reaction-is-current"),to=e=>/\{[\{%#]/.test(e);function no(e,t,n,i,a){let r=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,u=[],h=[],m=new Map,p=new Set,x=k=>{let I=Number(k);return Number.isFinite(I)&&I>0?Math.min(I,86400)*1e3:0},g=()=>r.location.pathname+r.location.search+r.location.hash,f=k=>k===!0||k===1||["true","on","yes","1"].includes(String(k).trim().toLowerCase()),y=k=>typeof k=="string"?k.trim()||null:Number.isFinite(k)?k:null,_=(k,I)=>!I||Object.entries(I).every(([J,K])=>K&&typeof K=="object"&&!Array.isArray(K)?_(k?.[J],K):JSON.stringify(k?.[J])===JSON.stringify(K)),S={capture:!0,passive:!0},M=!1,C,A=o.now(),z=!1,d,N,b=!1,T=k=>{let I=k.host,J=I.hass??k.hass,K=I._config??k.config;return I.isConnected&&!I.editMode&&!I.preview&&J?.connection===e&&J?.user?.id===t&&!!J?.user?.is_admin===k.admin&&K?.reactions===k.options},v=()=>{if(N&&T(N))return N;N=void 0;for(let k of c)if(T(k)){N=k;break}return N},L=()=>!M&&!z&&e.connected!==!1&&!!v(),E=(k,I)=>{k.warning!==I&&(k.warning=I,i.console.warn("Signature Reactions [règle "+k.number+"]: "+I))},P=k=>{if(k)try{Promise.resolve(k()).catch(()=>{})}catch{}},D=k=>{l(k.delayTimer),k.delayTimer=void 0,k.generation++;for(let I of[...p])I.entry===k&&I.cancel()},ee=(k,I,J)=>{let K=m.get(k);K||(K={active:!0,callbacks:new Set([J])},m.set(k,K),Promise.resolve(e.subscribeMessage(de=>{if(K.active&&!M)for(let ve of K.callbacks)ve(de)},I)).then(de=>{K.active?K.unsubscribe=de:P(de)}).catch(()=>{if(!(!K.active||M))for(let de of u)de.subscription===k&&E(de,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),K.callbacks.add(J)},Z=k=>{k.defaultPrevented||k.detail?.[eo]?.()},H=(k,I,J)=>{let K=v();if(!L()||!K||!k?.action||k.action==="none"||k.action==="navigate"&&!te(k.navigation_path))return;let de={action:"tap",config:{entity:K.config.entity,tap_action:k}},ve=g();de[Oi]=()=>L()&&T(K)&&g()===ve&&(!J||J()),I&&(de[eo]=I),K.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:de}))},$=k=>typeof k=="string"?to(k):k&&typeof k=="object"&&Object.values(k).some($),ie=async(k,I,J,K)=>{if(!K)return I;let de=!1,ve=k.data,Ee=async ze=>Array.isArray(ze)?Promise.all(ze.map(Ee)):ze&&typeof ze=="object"?Object.fromEntries(await Promise.all(Object.entries(ze).map(async([Fe,we])=>[Fe,await Ee(we)]))):typeof ze!="string"||!to(ze)?ze:new Promise(Fe=>{let we={active:!0,entry:k};p.add(we);let _t=Re=>{we.active&&(we.active=!1,l(we.timer),p.delete(we),P(we.unsubscribe),Fe(Re))};we.cancel=()=>{de=!0,_t(void 0)},we.timer=s(we.cancel,1e4),Promise.resolve(e.subscribeMessage(Re=>{Re?.error||!L()||J!==k.generation?we.cancel():_t(Re?.result)},{type:"render_template",template:ze,variables:{event:{data:ve},user_id:t},report_errors:!0})).then(Re=>{we.active?we.unsubscribe=Re:P(Re)}).catch(we.cancel)}),Ve=await Ee(I);return de?(L()&&J===k.generation&&E(k,"paramètre Jinja invalide ou indisponible ; action annulée."),null):Ve},he=()=>{d&&(l(d.timer),d=null)},O=()=>{for(let k of h)d&&(l(k.idleTimer),k.idleTimer=void 0),!k.idleTimer&&!k.idleFired&&!d&&!M&&(k.idleTimer=s(()=>{if(k.idleTimer=void 0,o.now()<A+k.idleAfter){O();return}L()&&(k.idleFired=!0,b=!0,j(k,{}))},Math.max(0,A+k.idleAfter-o.now())))},X=()=>{let k=d;if(!(!k||!L())){if(he(),!k.expected||g()===k.expected){let I=k.entry.generation;H(k.action,void 0,()=>k.entry.generation===I)}A=o.now(),O()}},te=k=>{if(typeof k!="string"||!k||!/^(\/|\?|#)/.test(k)||k.startsWith("//"))return null;try{let I=new URL(k,r.location.href);return I.origin===r.location.origin?I.pathname+I.search+I.hash:null}catch{return null}},fe=async k=>{if(!L())return;let{rule:I}=k,J=k.generation,K=await ie(k,I.action,J,k.actionTemplate),de=k.returnAfter||I.return_on_false,ve=de&&(I.return_mode==="action"||!!I.return_action),Ee=ve?await ie(k,I.return_action,J,k.returnTemplate):null;if(!L()||J!==k.generation||!K||ve&&!Ee)return;let Ve=K.action==="navigate"?te(K.navigation_path):null;if(K.action==="navigate"&&!Ve){E(k,"destination interne invalide.");return}let ze=de?d?.entry===k?d.origin:g():void 0,Fe=k.returnAfter,we=()=>J===k.generation;if(!de){H(K,void 0,we),A=o.now(),O();return}let _t=!1;H(K,()=>{if(_t||!L()||J!==k.generation)return;if(_t=!0,!Ve&&!ve){E(k,"le retour précédent nécessite une action de navigation.");return}let Re=ve?Ee:{action:"navigate",navigation_path:ze,navigation_replace:!0};he(),d={entry:k,origin:ze,expected:Ve,action:Re,deadline:Fe?o.now()+Fe:0},Fe&&(d.timer=s(X,Fe)),A=o.now(),O()},we)},j=(k,I)=>{if(!L())return;D(k),k.data=I;let J=k.generation,K=k.delay;K?k.delayTimer=s(()=>{k.generation===J&&fe(k)},K):fe(k)},V=(k,I)=>{if(I?.error){D(k),k.seeded=!1,k.initial=!1,E(k,"template invalide ; aucune action exécutée.");return}let J=k.onChange?y(I?.result):f(I?.result),K=J!==null&&J!==!1,de=k.value,ve=k.seeded,Ee=k.initial!==!1;k.initial=!1,(K||!k.onChange)&&(k.value=J),k.seeded=!0,L()&&(K&&(ve?J!==de:Ee&&k.rule.fire_on_load===!0)&&j(k,{}),K||(D(k),k.rule.return_on_false&&d?.entry===k&&X()))},B=()=>{L()&&d?.expected&&g()!==d.expected&&(he(),A=o.now(),O())},G=k=>{if(!(k.isTrusted===!1||!L())&&(A=o.now(),b)){b=!1;for(let I of h)I.idleFired=!1;O()}},Y=()=>{z=!0;for(let k of u)k.seeded=!1,k.initial=!1,D(k)},ce=()=>{z=!1;for(let k of u)k.seeded=!1;d?.deadline&&(l(d.timer),d.timer=s(X,Math.max(0,d.deadline-o.now()))),A=o.now(),O()},re=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],ge={add(k){l(C),c.add(k),ae&&k.host.addEventListener("hass-action",Z),d?.deadline&&d.deadline<=o.now()&&(l(d.timer),d.timer=s(X,0)),d||O()},remove(k,I){c.delete(k),ae&&k.host.removeEventListener("hass-action",Z),N===k&&(N=void 0),c.size||(l(C),I?ge.dispose():C=s(()=>ge.dispose(),2e4))},dispose(){if(!M){M=!0,l(C),he();for(let k of u)D(k),l(k.idleTimer);for(let k of m.values())k.active=!1,P(k.unsubscribe);for(let k of[...p])k.cancel();if(h.length)for(let k of re)r.removeEventListener(k,G,S);ae&&(r.removeEventListener("location-changed",B),r.removeEventListener("popstate",B),r.removeEventListener("hashchange",B)),e.removeEventListener?.("disconnected",Y),e.removeEventListener?.("ready",ce);for(let k of c)k.host.removeEventListener("hass-action",Z);c.clear(),N=void 0,a()}}};for(let k of n){let I=k.trigger==="idle"?x(k.seconds):0,J={rule:k,number:u.length+1,generation:0,seeded:!1,onChange:k.on_change===!0,delay:x(k.delay),returnAfter:x(k.return_after),idleAfter:I,actionTemplate:$(k.action),returnTemplate:$(k.return_action)};u.push(J),k.trigger==="idle"&&h.push(J)}let ae=u.some(k=>k.returnAfter||k.rule.return_on_false),Ce=!1;if(ge.start=k=>{if(!(M||Ce)){if(k.hass.user?.id!==t){ge.dispose();return}Ce=!0;for(let I of u)if(I.rule.trigger!=="idle"){if(I.rule.trigger==="template"){if(typeof I.rule.template!="string"||!I.rule.template.trim())continue;I.subscription="template:"+I.rule.template,ee(I.subscription,{type:"render_template",template:I.rule.template,variables:{user_id:t},report_errors:!0},J=>V(I,J));continue}k.hass.user?.is_admin&&(I.subscription="event:"+I.rule.event_type,ee(I.subscription,{type:"subscribe_events",event_type:I.rule.event_type},J=>{L()&&v()?.hass.user?.is_admin&&_(J?.data,I.rule.event_data)&&j(I,J.data||{})}))}}},h.length)for(let k of re)r.addEventListener(k,G,S);return ae&&(r.addEventListener("location-changed",B),r.addEventListener("popstate",B),r.addEventListener("hashchange",B)),e.addEventListener?.("disconnected",Y),e.addEventListener?.("ready",ce),ge}var io=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=t.startsWith("fr"),o=r?"Code requis":"PIN required",s=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",u=document.createElement("dialog");u.className="signature-pin-dialog",u.setAttribute("aria-label",o),u.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(v=>'<button type="button" data-digit="'+v+'">'+v+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let h=u.querySelector("form"),m=u.querySelector("input"),p=u.querySelector(".signature-pin-error"),x=u.querySelector("[data-reveal]"),g=u.querySelector("[data-clear]"),f=[...u.querySelectorAll("[data-digit]")],y=u.querySelector('button[type="submit"]');u.querySelector("h2").textContent=o,m.setAttribute("aria-label",s),m.placeholder=s,u.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),g.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),x.setAttribute("aria-label",c),y.setAttribute("aria-label",l),m.inputMode="none",m.readOnly=!0;let _=!1,S=!1,M=!1,C=()=>/^[0-9]+$/.test(m.value),A=()=>{m.disabled=x.disabled=_||S,f.forEach(v=>{v.disabled=_||S}),g.disabled=_||S||!m.value,y.disabled=_||S||!C()},z=()=>{m.type="password",x.setAttribute("aria-pressed","false"),x.setAttribute("aria-label",c)},d=()=>{M||(M=!0,m.value="",z(),u.open&&u.close(),u.remove(),a())},N=v=>{!_&&!S&&!M&&(m.value+=v,A(),m.focus())};f.forEach(v=>v.addEventListener("click",()=>N(v.dataset.digit))),g.addEventListener("click",()=>{m.value="",A(),m.focus()}),m.addEventListener("input",A),x.addEventListener("click",()=>{let v=m.type==="password";m.type=v?"text":"password",x.setAttribute("aria-pressed",String(v)),x.setAttribute("aria-label",v?r?"Masquer le code":"Hide PIN":c),m.focus()}),u.addEventListener("keydown",v=>{if(v.key==="Escape"){v.preventDefault(),v.stopPropagation(),d();return}_||S||v.ctrlKey||v.metaKey||v.altKey||(/^[0-9]$/.test(v.key)?(v.preventDefault(),N(v.key)):["Backspace","Delete"].includes(v.key)?(v.preventDefault(),m.value=v.key==="Delete"?"":m.value.slice(0,-1),A()):v.key==="Enter"&&v.target===m&&(v.preventDefault(),y.disabled||h.requestSubmit()))}),u.querySelector("[data-close]").addEventListener("click",d);let b=v=>{let{left:L,right:E,top:P,bottom:D}=u.getBoundingClientRect();return v.target===u&&(v.clientX<L||v.clientX>E||v.clientY<P||v.clientY>D)},T=!1;u.addEventListener("pointerdown",v=>{T=b(v)}),u.addEventListener("pointercancel",()=>{T=!1}),u.addEventListener("click",v=>{let L=T&&b(v);T=!1,L&&(v.preventDefault(),v.stopPropagation(),d())}),u.addEventListener("cancel",v=>{v.preventDefault(),d()}),u.addEventListener("close",d),h.addEventListener("submit",async v=>{if(v.preventDefault(),M||_||S||!C()||!h.reportValidity())return;if(!n()){m.value="",p.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",p.hidden=!1,S=!0,A();return}_=!0,p.hidden=!0;let L=m.value;m.value="",z(),A();try{let E=await i(L);if(M)return;E?(p.textContent=E,p.hidden=!1):d()}catch{if(M)return;p.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",p.hidden=!1}finally{_=!1,M||(A(),m.focus())}}),A(),e.append(u);try{u.showModal(),m.focus()}catch{d()}return{dialog:u,dismiss:d}},Ri=`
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
`;var Rt=new WeakMap,ao=["hass-action","hass-more-info"];function ro(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function qi(e,t){let n=0,i=!0;for(let a=t;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var Cl=[...new Set([...Ri.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function El(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let r of Cl)t.style.setProperty(r,n.getPropertyValue(r));let i=t.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=Ri,i.append(a),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function zl(e,t,n,i){let{host:a,options:r,user:o}=e,{index:s,available:l}=qi(a,t);if(!l)return;if(!ro(r,o,s))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:c,wrapper:u}=El(a),h=e.hass.language||e.hass.locale?.language||"en",m=h.startsWith("fr"),p=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?yt(String(r.code)):null),x={};return e.pending=x,new Promise((g,f)=>{let y=()=>{let M=qi(a,t);return Rt.get(a)===e&&e.pending===x&&M.available&&M.index===s&&(!i||i())&&(!a.hass||a.hass.user?.id===o&&a.hass.connection===e.connection)};x.current=y;let S=io({root:c,lang:h,available:y,onDismiss:()=>{e.pending===x&&(e.pending=void 0),u.remove(),g()},onSubmit:M=>{if(typeof p!="string"||!/^[a-f0-9]{64}$/i.test(p))return m?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(yt(M)!==p.toLowerCase())return m?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!y())return m?"Commande expirée.":"Action expired.";try{g(n())}catch(C){f(C)}}});x.dismiss=S.dismiss})}function Di(e){let t=Rt.get(e);if(t){Rt.delete(e),t.pending?.dismiss();for(let n of ao)e.removeEventListener(n,t.intercept,!0)}}function oo(e,t,n){let i=t.pin,a=Rt.get(e);if(a&&a.config===t&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(Di(e),!i||i.enabled===!1)return;let r=new WeakSet,o={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(r.delete(s))return;let l=s.composedPath()[0],{index:c}=qi(e,l);if(!ro(i,o.user,c))return;s.preventDefault(),s.stopImmediatePropagation();let u=structuredClone(s.detail);if(u&&typeof u=="object")for(let h of Object.getOwnPropertySymbols(s.detail))u[h]=s.detail[h];zl(o,l,()=>{let h=new CustomEvent(s.type,{detail:u,bubbles:!0,composed:!0,cancelable:!0});r.add(h),l.dispatchEvent(h)},u?.[Oi])},Rt.set(e,o);for(let s of ao)e.addEventListener(s,o.intercept,!0)}var Pn=new WeakMap,so=new WeakMap,lo=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function Wi(e){return Array.isArray(e)?e.map(Wi):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,Wi(e[t])])):e}function Ml(e,t,n){let i=new Map;for(let a of Array.isArray(e.rules)?e.rules:[]){if(!a||a.enabled===!1||!lo(a.users,t)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:o,users:s,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let u=JSON.stringify(Wi(c));i.has(u)||i.set(u,c)}return i}function Vi(e,t){let n=Pn.get(e);n&&(Pn.delete(e),n.session?.remove(n,t))}function co(e){Vi(e,!1)}function uo(e,t,n){let i=t?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,o=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!a||!o||!lo(i.users,a)){Vi(e,!0);return}let s=Pn.get(e);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.options===i){s.config=t,s.hass=n;return}let l=Ml(i,a,r),c=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.signature===c){Object.assign(s,{config:t,options:i,hass:n});return}Vi(e,!0);let u={host:e,hass:n,config:t,options:i,user:a,admin:r,connection:o,signature:c};if(Pn.set(e,u),!l.size)return;let h=so.get(o);h||so.set(o,h=new Map);let m=JSON.stringify([a,c]),p=h.get(m);if(!p){let x=e.ownerDocument?.defaultView||window;p=no(o,a,[...l.values()],x,()=>{h.get(m)===p&&h.delete(m)}),h.set(m,p)}u.session=p,p.add(u),p.start(u)}var Ll={compact:Yt,square:ya,thermostat:oa,cover:ca,humidifier:ha,activities:ai,room:Ua,panel:Ja,header:Tr,navigation:Pr,weather:Fr,wind_rose:qr,flow:Jr,hue:Qr},Nl={compact:Zt,thermostat:sa,cover:da,humidifier:fa,activities:za,room:hn,panel:hn,header:An,navigation:An,weather:Ir,wind_rose:Rr,flow:Ii,hue:Tn},Tl=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Pl(e,t){let n=["header","navigation"].includes(t)?Ni(e):void 0,i=new Set([...ue(e),...Wt(e,n)]),a=new Set,r=!1;function o(s){if(!(!s||typeof s!="object")){s.condition==="location"&&(r=!0),s.condition==="screen"&&typeof s.media_query=="string"&&a.add(s.media_query);for(let[l,c]of Object.entries(s))["pin","reactions"].includes(l)||(Tl(c)?i.add(c):typeof c=="object"&&o(c))}}return o(e),{ids:[...i],queries:a,location:r}}var $i=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static getConfigElement(){return document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return Ki(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;qt(t,n),this._stop(),this._config=t,this._fields=La(t),this._watch=Pl(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;return t==="humidifier"?this._config?.light_entity?4:2:t==="thermostat"?(this._config?.variant==="dial"?5:2)+(this._config?.mode_buttons?.length?1:0):{square:2,cover:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return Ui(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),co(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],Nl[this.constructor.kind]?.(this.shadowRoot),Di(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){if(this._stop(),this._connection=t.connection,this._templates=Na(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()}),this._templateChanged=!0,!["activities","header","navigation"].includes(n)){let o=()=>{this._dirty=!0,this._schedule()};this._listeners.push(Hi(this._config,t.connection,o))}if(n!=="activities")for(let o of this._watch.queries){let s=matchMedia(o),l=()=>{this._dirty=!0,this._schedule()};s.addEventListener("change",l),this._listeners.push(()=>s.removeEventListener("change",l))}}oo(this,this._config,t),uo(this,this._config,t),!(!r&&!a&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(o=>t.states[o]===i.states[o]))&&(this._templateChanged&&(this._templateChanged=!1,this._renderConfig=this._fields.length?structuredClone(this._templates.config):this._config,this._fields.length&&Hn(this._config,this._renderConfig)),this._last=t,Ll[n](this.shadowRoot,this._renderConfig,t,this._config))}},po=window.customCards??=[],mo=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,a]]of Object.entries(Bn)){let r=On(e);customElements.get(r)||customElements.define(r,class extends $i{static kind=e}),po.some(o=>o.type===r)||po.push({type:r,get name(){return"Signature "+(mo()?t:n)},get description(){return mo()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
