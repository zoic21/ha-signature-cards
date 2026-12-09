/*! Signature Cards v6.6.1 | GPL-3.0-only */
function lo(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let a=typeof i=="string"&&e.states?.[i];return a?[i,a.state]:[i]})}function Tn(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var co=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function at(e){return typeof e?.condition=="string"&&(!co.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function rt(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:u,...h}=e;return u.length&&(h.weekday=u),h}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:a,...r}=e,o=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=u=>({...r,entity_id:u,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(c)}:c(o)}function uo(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function po(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function Pn(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let a=t.condition??"state";if(at(t))return i?i(t):mo(e.connection,t,n);if(["and","or","not"].includes(a)){if(!Array.isArray(t.conditions))return;let o=t.conditions.filter(l=>l?.enabled!==!1).map(l=>Pn(e,l,n,i));if(a==="and")return uo(o);let s=po(o);return a==="not"&&s!==void 0?!s:s}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(a==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(a==="location"){let o=e.user?.id,s=o&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(t.locations)&&t.locations.includes(s.state)}let r=t.entity??t.entity_id??n;if(a==="state"){if(typeof r!="string")return;let o=e.states?.[r],s=o&&t.attribute?o.attributes?.[t.attribute]:o?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=lo(e,t.state??t.state_not).some(c=>s!=null&&c!=null&&String(s)===String(c));return t.state!=null?l:!l}if(a==="numeric_state"){if(t.above==null&&t.below==null)return;let o=t.below==null?1/0:Tn(e,t.below),s=t.above==null?-1/0:Tn(e,t.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=e.states?.[l],u=Tn(e,t.attribute?c?.attributes?.[t.attribute]:c?.state);return Number.isFinite(u)&&u>s&&u<o})}}function Ee(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(a=>Pn(e,a,n,i)===!0):typeof t=="object"&&Pn(e,t,n,i)===!0}var jn=new WeakMap;function mo(e,t,n){return jn.get(e)?.get(JSON.stringify(rt(t,n)))?.result}function Vi(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=jn.get(t);i||jn.set(t,i=new Map);let a=new Set;function r(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(m=>r(m,l));return}if(!at(s)){r(s.conditions,l);return}let c=rt(s,l),u=JSON.stringify(c);if(a.has(u))return;a.add(u);let h=i.get(u);h||(h={listeners:new Set},i.set(u,h),h.subscription=Promise.resolve().then(()=>t.subscribeMessage(m=>{if(!(typeof m.result!="boolean"||h.result===m.result)){h.result=m.result;for(let p of h.listeners)p()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),h.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(u=>o(u,l));return}let c=s.entity||l;r(s.visibility,c)}for(let s of["sub_buttons","information"])o(e[s],e.entity);return()=>{for(let s of a){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function v(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function W(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function Xe(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var In={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},Fn=e=>"signature-"+e.replaceAll("_","-"),ho=new Map(Object.keys(In).map(e=>["custom:"+Fn(e),e])),_e=e=>ho.get(e?.type),_t={thermostat:"climate",cover:"cover",humidifier:"humidifier"},Ze=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function $i(e,t,n=[],i=[]){let a=t?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(Ze),o=c=>r.find(u=>u.startsWith(c+".")),s=c=>r.find(u=>a[u]?.attributes?.device_class===c),l=(c,u="entity")=>c?{[u]:c}:{};if(_t[e])return l(o(_t[e]));switch(e){case"compact":return l(n.find(Ze)??o("sensor")??r[0]);case"square":case"panel":return l(o("sensor")??r[0]);case"room":return{...l(s("temperature"),"temperature_entity"),...l(s("humidity"),"humidity_entity")};case"activities":{let c=o("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(o("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=s("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(o("light"))}}function Ot(e,t=_e(e)){let n=_e(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!Ze(e.entity))throw Error("Signature Cards: invalid entity.");let i=_t[n];if(i&&e.entity&&!e.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="humidifier"&&e.light_entity&&(!Ze(e.light_entity)||!e.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(["thermostat","cover"].includes(n)&&e.automation_entity&&!Ze(e.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(n==="thermostat"){if(e.mode_entity&&!Ze(e.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(e.mode_buttons!=null&&(!Array.isArray(e.mode_buttons)||e.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(e.range){let{entity:a,min:r,max:o,step:s=1,end_value:l}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,o,s].every(Number.isFinite)||s<=0||r>=o||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((o-r)/s)))throw Error("Signature Cards: invalid range control.")}if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(a=>!Ze(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function Hi(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(e)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||e==="activities"||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var Ki={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function J(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(Ki,i)?`var(--${i}-color, ${Ki[i]})`:globalThis.CSS?.supports("color",n)?n:t}function D(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function fo(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,a=>a+a).join("")),t.match(/../g).map(a=>Number.parseInt(a,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}function go(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=[];for(let o of e.values){let s=D(o?.value),l=fo(o?.color);s!==null&&l&&n.push({at:s,rgb:l})}if(!n.length)return null;n.sort((o,s)=>o.at-s.at);let i=D(t);if(i===null)return"var(--secondary-text-color, #888)";let a=o=>`rgb(${o.join(", ")})`,r=n[0];for(let o of n.slice(1)){if(i<=o.at){if(e.transition==="hard"||i<=r.at)return a(r.rgb);let s=(i-r.at)/(o.at-r.at);return a(r.rgb.map((l,c)=>Math.round(l+s*(o.rgb[c]-l))))}r=o}return a(r.rgb)}function ze(e,t,n,i){let a=n.states?.[i],r=t.color_thresholds,s=n.states?.[r?.entity||i]?.state,l=go(r,s),c=J(t.color),u=l||J(t.background||t.color);e.style.color=l||J(t.icon_color,c),e.style.backgroundColor=l&&r.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${u} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let h=!a||["unknown","unavailable"].includes(a.state),m=D(t.icon_opacity);i&&h&&(m=D(t.icon_opacity_unavailable)??m),e.style.opacity=m===null?"":String(Math.max(0,Math.min(1,m)))}function qt(e){let t=e?.attributes?.supported_color_modes;return Array.isArray(t)&&t.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function ot(e,t=!0){let n=e?.attributes?.rgb_color;return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!t||qt(e))?n:void 0}function Ui(e){let t=i=>i.reduce((a,r,o)=>{let s=r/255,l=s<=.04045?s/12.92:((s+.055)/1.055)**2.4;return a+l*[.2126,.7152,.0722][o]},0),n=t(e);return[255,28].some(i=>{let a=t(e.map(r=>r*.16+i*.84));return(Math.max(n,a)+.05)/(Math.min(n,a)+.05)<3.05})}var bo=/^[a-z0-9_]+\.[a-z0-9_]+$/,yo=/^(entity|entity_id|entities|entity_ids|primary|secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,xo={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},vo={active:"mdi:exclamation",pending:"mdi:clock-outline"},wo={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},qn="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",Rn=new WeakMap,Ji=new WeakMap,Bn=new WeakMap;function Dn(e){return typeof e=="string"&&bo.test(e)}function ce(e){if(!e||typeof e!="object")return[];let t=Rn.get(e);if(t)return t;let n=new Set;function i(r){Dn(r)&&n.add(r)}function a(r,o){if(typeof r=="string"){if(yo.test(o)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let s of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(r))for(let s of r)a(s,o);else if(r&&typeof r=="object")for(let[s,l]of Object.entries(r))if(s==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(s)||a(l,s)}return i(e.entity),a(e,""),t=Object.freeze([...n]),Rn.set(e,t),t}function Wn(e,t){let n=e?.sensors?.[t];return Dn(n)?n:xo[t]}function kt(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function Rt(e,t){let n=e?.alert_manager,i=_e(e),a=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),r=a?a.map(s=>kt(n,s?.alert_manager)):[];(!a||i==="header")&&r.push(n);let o=new Set;for(let s of r)s!==!1&&(o.add(Wn(s,"active")),o.add(Wn(s,"pending")));return[...o]}var Gi={records:new Map,truncated:!1};function _o(e,t,n){let i=t.states?.[n],a=e.get(n);if(!i)return e.delete(n),Gi;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return e.delete(n),Gi;let o=i.attributes?.alerts_revision;if(o!=null&&a?.revision===o&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let h of l){if(typeof h?.id!="string"||!Dn(h.entity_id))continue;let[m,p]=h.id.split(":");if(!m||!p)continue;let y=m==="rule"?null:m,g={id:h.id,pack:y,rule:y?null:p},f=s.get(h.entity_id);f?f.push(g):s.set(h.entity_id,[g])}let c=Number(i.attributes?.alerts_omitted)>0,u={records:s,truncated:c};return e.set(n,{source:i,revision:o,count:r,index:u}),u}function On(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function ko(e,t,n,i){let a=On(n?.entities,t);if(a?.exclude===!0)return null;let r=null;for(let l of e){if(Array.isArray(a?.exclude)&&a.exclude.includes(l.pack??l.rule))continue;let c,u;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(a?.packs||{},l.pack))continue;c=On(n?.packs,l.pack),u=On(a?.packs,l.pack)}let h=[u,a,c,n];i==="pending"&&h.find(m=>m?.ignore_pending!=null)?.ignore_pending===!0||(!r||l.id<r.record.id)&&(r={record:l,policies:h})}if(!r)return null;let o=wo[i],s=vo[i];for(let l of r.policies.reverse()){o=J(l?.colors?.[i],o);let c=l?.icons?.[i];typeof c=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(c)&&(s=c)}return{id:r.record.id,entity:t,state:i,icon:s,color:o}}function Wt(e,t,n=ce(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let a=e.connection||e,r=Ji.get(a);r||Ji.set(a,r=new Map);let o=!1;for(let s of["active","pending"]){let l=_o(r,e,Wn(i,s));o||=l.truncated;for(let c of n){let u=l.records.get(c);if(!u)continue;let h=ko(u,c,i,s);if(h)return{...h,truncated:o}}}return null}function ue(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=Wt(e,t,n);if(!i)return null;let a=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",r),o.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${qn})`,o.style.boxShadow=`0 0 0 2px ${qn}`,o.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function fe(e,t,n,i){let a=n?.alert_manager?.color_card===!0?Wt(t,n,i):null,r=Bn.get(e);if(!a){r&&e.style.backgroundColor===r.applied&&(e.style.backgroundColor=r.original),Bn.delete(e);return}let o=r&&e.style.backgroundColor===r.applied?r.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${qn})`,Bn.set(e,{original:o,applied:e.style.backgroundColor})}function Vn(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(Rn.set(t,Object.freeze([...new Set([...ce(e),...ce(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>Vn(n,t.items?.[i])))}function Ne(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":e.formatEntityAttributeValue?.(i,n)??String(a)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function ae(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function Dt(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function Yi(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return ae(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=e,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}function je(e,t,n={}){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=e?.themes?.darkMode,o=r==null?null:r?a.image_dark:a.image_light,s=e?.states?.[t]?.attributes.entity_picture,l=a.media_artwork===!0&&Dt(s),c=l||Dt(o)||Dt(a.image)||!i&&!n.icon&&Dt(s);if(!c)return Yi(e,t,n);let u=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),h=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),m=r?a.index_dark??a.index:a.index,p=Number(m??0),y=!l&&(u>1||h>1);if(y&&(!Number.isInteger(p)||p<0||p>=h*u||m==="")){let x=document.createElement("span");return x.dataset.artwork="empty",x.setAttribute("aria-hidden","true"),x}let g=document.createElement("img");g.alt="",g.draggable=!1,g.decoding="async";let f=document.createElement("span");if(f.dataset.artwork=y?"atlas":"image",f.setAttribute("aria-hidden","true"),f.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",g.addEventListener("error",()=>f.replaceChildren(Yi(e,t,n)),{once:!0}),y){let x=(k,E)=>E===1?0:Math.max(-50,Math.min(50,Number(k)||0));g.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(g.style,{width:u*100+"%",height:h*100+"%",left:-(p%u*100+x(a.offset_x,u))+"%",top:-(Math.floor(p/u)*100+x(r?a.offset_y_dark??a.offset_y:a.offset_y,h))+"%"})}else g.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return g.src=c,f.append(g),f}function pe(e,t,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===t?a:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var $n=new WeakMap;function ne(e,t,n,i,a={}){let r=$n.get(e);if(r){Object.assign(r,{hass:t,host:n,entityId:i,config:a});return}let o={hass:t,host:n,entityId:i,config:a};$n.set(e,o);let s,l,c,u=!1,h=!1,m=f=>{let x=o.config[f+"_action"];return x&&x!=="none"&&x.action!=="none"},p=f=>{e.isConnected&&pe(o.hass,o.host,o.entityId,o.config[f+"_action"],e)},y=f=>{for(let x of f.composedPath()){if(x===e)break;if(x?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||$n.has(x))return!0}return!1},g=()=>{clearTimeout(s),c=null};e.addEventListener("pointerdown",f=>{y(f)||f.button!==0||f.isPrimary===!1||(g(),h=u=!1,c=[f.clientX,f.clientY],m("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,u=!0,p("hold")},500)))}),e.addEventListener("pointermove",f=>{c&&Math.hypot(f.clientX-c[0],f.clientY-c[1])>8&&(h=!0,g())});for(let f of["pointercancel","pointerleave"])e.addEventListener(f,()=>{c&&(h=!0),g()});e.addEventListener("pointerup",g),e.addEventListener("contextmenu",f=>{!y(f)&&m("hold")&&f.preventDefault()}),e.addEventListener("click",f=>{if(!y(f)){if(f.stopPropagation(),u||h){u=h=!1;return}if(!m("double_tap")||f.detail===0){p("tap");return}l!=null?(clearTimeout(l),l=null,p("double_tap")):l=setTimeout(()=>{l=null,p("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",f=>{!y(f)&&!f.repeat&&(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),f.stopPropagation(),p("tap"))}))}var st=`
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
`,Ao=e=>e;function So(e,t=v("button","select-face")){let n=!t.firstChild,i=n?v("span","selector-icon",t):null,a=n?v("span","caption",t):null,r=ae("mdi:chevron-down");r.className="chevron",t.append(r),t.slot="trigger";let o=v("div","sub selector"),s=v("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(t);let l=v("select","selector-fallback",o),c=[],u,h,m,p=[],y;function g(x,k){l.disabled||x===m||!c.includes(x)||e(x,k)}s.addEventListener("wa-select",x=>g(x.detail?.item?.value,t)),l.addEventListener("change",()=>{let x=l.value;l.value=m,g(x,l)});function f({values:x,value:k,label:E,caption:N,glyph:S,disabled:A=!1,optionLabel:z=Ao}){c=x;let d=JSON.stringify(c);if(d!==u||z!==h){for(let C of p)C.remove();p=c.map(C=>{let b=v("ha-dropdown-item");return b.setAttribute("value",C),W(b,z(C)),b}),s.append(...p),l.replaceChildren(...c.map(C=>new Option(z(C),C))),u=d,h=z}m=k,l.value=m;for(let C of p)C.toggleAttribute("selected",C.getAttribute("value")===m);l.disabled=t.disabled=A||!c.length,l.disabled&&s.open&&(s.open=!1),l.setAttribute("aria-label",E),t.setAttribute("aria-label",E),t.title=E,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(W(a,N),S!==y&&(i.replaceChildren(...S?[ae(S)]:[]),y=S),i.hidden=!S)}return{el:o,face:t,chevron:r,select:l,update:f}}function Ve(e,t,n){let i,a=So((r,o)=>{let{hass:s,id:l,domain:c,media:u}=i;pe(s,e,l,{action:"perform-action",perform_action:c+(u?".select_source":".select_option"),target:{entity_id:l},data:u?{source:r}:{option:r}},o)},t);return{...a,update(r,o,s,l=!1,c={}){let u=o?.split(".")[0],h=u==="media_player",m=r.states?.[o],p=m?.attributes?.[h?"source_list":"options"],y=Array.isArray(p)?p:[],g=(h?m?.attributes?.source:m?.state)??"",f=s||m?.attributes?.friendly_name||o||"—",x=n?y.includes(g)?n(g):"—":h?g:m&&Ne(r,o);i={hass:r,id:o,domain:u,media:h},a.update({values:y,value:g,label:f,optionLabel:n,caption:c.show_state===!1?c.name:x||c.name||f,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(u)||["unknown","unavailable"].includes(m?.state)})}}}var Co=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function qe(e,t,n,i,a=!1){let r=e.states?.[t],o=n?r?.attributes?.[n]:r?.state,s=D(o),l=s!==null,c=l&&!n?String(r?.attributes?.unit_of_measurement??""):"";if(l&&Number.isInteger(i)&&i>=0&&i<=6){let p=new Intl.NumberFormat(e.locale?.language||e.language,{maximumFractionDigits:i,minimumFractionDigits:a?i:0}).format(s);return{value:p,unit:c,text:c?`${p} ${c}`:p,numeric:l}}let u=String(Ne(e,t,n)??"—"),h=c&&u.endsWith(c)?u.slice(0,-c.length).trimEnd():u,m=c&&!u.endsWith(c)?`${u} ${c}`:u;return{value:h,unit:c,text:m,numeric:l}}function $e(e,t,n){let i=qe(e,t,n.attribute,n.precision,n.fixed_precision);return n.numeric_only&&!i.numeric?"—":i.text}function Ie(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let r=String(t);return Co.test(r)?{text:qe(e,r).text,entity:r}:{text:r}}let i=t.entity||n;return{text:t.text==null?qe(e,i).text:String(t.text),entity:i}}var Eo=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),zo={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Vt(e){let t=e.entity?.split(".")[0],n=zo[t]||(Eo.has(t)?"toggle":"none");return e.controls===!1?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":e.controls?e.controls===n?n:"none":n}function Kn(e,t="°C"){if(!$t(e))return null;let n=e.attributes;return Jn(e,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(t==="°F"?1:.5))}function Mo(e,t=!1,n="°C"){let i=e?.attributes||{},a=t?Kn(e,n):Jn(e,e?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function Un(e){let t=e?.attributes||{};return Jn(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function Jn(e,t,n,i,a){let[r,o,s,l]=[t,n,i,a].map(D);if([r,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(e?.state))return null;let c=u=>Math.min(s,Math.max(o,Number((r+u*l).toFixed(10))));return{value:r,min:o,max:s,step:l,down:c(-1),up:c(1)}}function $t(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function At(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function lt(e,t){e.setAttribute("aria-label",t),e.title=t}function Hn(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function Fe(e,t){return!!((e?.attributes?.supported_features||0)&t)}function Ht(e,t,n){let i=t.entity,a=i?.split(".")[0],r=Vt(t),o=[],s,l,c,u,h,m=()=>pe(s,n,i,{action:"more-info"}),p=(f,x={})=>pe(s,n,i,{action:"perform-action",perform_action:`${a}.${f}`,target:{entity_id:i},data:x}),y=f=>{s=f,l=s.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let x of o)x();e.hidden=![...e.children].some(x=>!x.hidden)};function g(f,x,k,E,N,S){let A=Hn(e);return A.append(ae(f)),A.addEventListener("click",E),o.push(()=>{lt(A,At(s,x,k)),A.hidden=S?!S():!1,A.disabled=c||(N?!N():!1)}),A}if(r==="toggle"){let f=Hn(e,"switch");f.setAttribute("role","switch"),f.addEventListener("click",()=>pe(s,n,i,{action:"toggle"})),o.push(()=>{lt(f,l?.attributes?.friendly_name||t.name||i),f.setAttribute("aria-checked",String(l?.state==="on")),f.disabled=c})}else if(["number","climate","humidity"].includes(r)){let N=function(z){if(u||!h||h[z]===h.value)return;u={before:h.value,timer:setTimeout(()=>{u=void 0,y(s)},5e3)};let d=h[z];y(s),p(`set_${k}`,{[k]:d})},f=r==="climate",x=r==="humidity",k=f?"temperature":x?"humidity":"value",E=()=>x?"%":f?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{h=x?Un(l):Mo(l,f,E()),u&&u.before!==h?.value&&(clearTimeout(u.timer),u=void 0)});let S=()=>x?l?.attributes?.humidity!=null:!f||$t(l);g("mdi:minus","Diminuer","Decrease",()=>N("down"),()=>h&&h.down!==h.value&&!u,S);let A=Hn(e);A.addEventListener("click",m),o.push(()=>{A.hidden=!S();let z=h?.value;A.textContent=z==null?"—":`${new Intl.NumberFormat(s.locale?.language||s.language,{maximumFractionDigits:10}).format(z)}${E()?` ${E()}`:""}`,lt(A,`${At(s,"Détails","Details")} · ${A.textContent}`)}),g("mdi:plus","Augmenter","Increase",()=>N("up"),()=>h&&h.up!==h.value&&!u,S)}else if(r==="cover"){let x=function(k){if(l?.attributes?.assumed_state)return!0;let E=D(l?.attributes?.current_position);return k?l?.state!=="opening"&&(E===null?l?.state!=="open":E<100):l?.state!=="closing"&&(E===null?l?.state!=="closed":E>0)},f=k=>Fe(l,k);g("mdi:chevron-up","Ouvrir","Open",()=>p("open_cover"),()=>x(!0),()=>f(1)),g("mdi:stop","Arrêter","Stop",()=>p("stop_cover"),null,()=>f(8)),g("mdi:chevron-down","Fermer","Close",()=>p("close_cover"),()=>x(!1),()=>f(2))}else if(r==="media"){let f=()=>l?.state==="playing",x=()=>["off","standby"].includes(l?.state),k=t.hide||{},E=()=>x()?"turn_on":"turn_off";g("mdi:power","Marche / arrêt","Power",()=>p(E()),null,()=>!k.power_button&&Fe(l,x()?128:256)),g("mdi:skip-previous","Précédent","Previous",()=>p("media_previous_track"),()=>!x(),()=>!k.previous_button&&Fe(l,16)),g("mdi:skip-next","Suivant","Next",()=>p("media_next_track"),()=>!x(),()=>!k.next_button&&Fe(l,32));let N=()=>f()?Fe(l,1)?"media_pause":"media_stop":"media_play",S=g("mdi:play","Lecture","Play",()=>p(N()),()=>!x(),()=>!k.play_pause_button&&Fe(l,f()?4097:16384));o.push(()=>{let C=N(),b={media_pause:"pause",media_stop:"stop",media_play:"play"}[C];S.firstChild.icon=`mdi:${b}`;let T=C==="media_stop"?At(s,"Arrêter","Stop"):f()?"Pause":At(s,"Lecture","Play");lt(S,T)});let A=g("mdi:volume-high","Couper le son","Mute",()=>p("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!x(),()=>!k.volume_button&&Fe(l,8));o.push(()=>{let C=l?.attributes?.is_volume_muted===!0;A.firstChild.icon=C?"mdi:volume-off":"mdi:volume-high",A.setAttribute("aria-pressed",String(C)),C&&lt(A,At(s,"Rétablir le son","Unmute"))});let z=()=>!k.volume_button&&Fe(l,1024)&&!Fe(l,4);g("mdi:volume-minus","Baisser le volume","Volume down",()=>p("volume_down"),()=>!x(),z),g("mdi:volume-plus","Monter le volume","Volume up",()=>p("volume_up"),()=>!x(),z);let d=document.createElement("input");d.type="range",d.min="0",d.max="100",d.step="1",e.append(d),d.addEventListener("change",()=>{p("volume_set",{volume_level:Number(d.value)/100})===!1&&(d.value=String(Math.round((D(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let C=D(l?.attributes?.volume_level);d.hidden=k.volume_button===!0||!Fe(l,4),d.disabled=c||x()||C===null,d.matches(":active")||(d.value=String(Math.round((C??0)*100))),lt(d,"Volume"),d.setAttribute("aria-valuetext",`${d.value} %`)})}else if(r==="select"){let f=Ve(n);e.append(f.el),o.push(()=>f.update(s,i,t.name,c,{...t,show_state:!0}))}return{update:y,dispose(){clearTimeout(u?.timer)}}}function Xi(e,t,n){let{entity:i,min:a,max:r,step:o=1,end_value:s,unit:l=""}=t,c=v("div","range",e),u=J(t.color,"");u&&c.style.setProperty("--range-accent",u);let h=v("output","range-value",c),m=v("input","range-input",c),p=v("span","range-error",c);p.hidden=!0,p.setAttribute("role","alert"),m.type="range",m.min=a,m.max=s==null?r:r+o,m.step=o;let y,g,f=!1,x;function k(S){let A=S==null?"—":S===s?s:[S,l].filter(z=>z!=="").join(" ");c.style.setProperty("--range-fill",(Number(m.value)-a)/(Number(m.max)-a)*100+"%"),W(h,A),m.setAttribute("aria-valuetext",A)}let E=()=>s!=null&&Number(m.value)>r?s:m.value;function N(S){y=S;let A=y.states?.[i],z=A?.state;if(g!==void 0&&z===g&&(clearTimeout(x),g=void 0),m.disabled=!A||["unknown","unavailable"].includes(z)||g!==void 0,m.setAttribute("aria-label",t.label||A?.attributes?.friendly_name||i),g!==void 0||f)return;let d=z!=null&&z!==""&&Number.isFinite(Number(z));m.value=s!=null&&z===s?m.max:d?Math.min(Number(z),r):a,k(s!=null&&z===s||d?z:null)}m.addEventListener("input",()=>{f=!0,p.hidden=!0,k(E())});for(let S of["blur","pointercancel"])m.addEventListener(S,()=>{f=!1,N(y)});return m.addEventListener("change",()=>{f=!1;let S=E();if(S===y.states[i]?.state){N(y);return}let A=i.split(".")[0];if(pe(y,n,i,{action:"perform-action",perform_action:A+".set_value",target:{entity_id:i},data:{value:A==="input_text"?S:Number(S)}},m)===!1){N(y);return}g=S,m.disabled=!0,x=setTimeout(()=>{g=void 0,W(p,(y.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),p.hidden=!1,N(y)},8e3)}),{update:N,dispose(){clearTimeout(x)}}}var Kt=`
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
${st}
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
`;var Jt=new WeakMap,Ut={action:"more-info"},Zi={action:"none"},Lo=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function No(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:r||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&Lo.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function To(e,t){let{fill:n,entity:i}=t;if(!n||n.enabled===!1||!["none","toggle"].includes(Vt(t)))return null;let a=e.states?.[i],r=D(a?.state),o=n.reference_entity&&e.states?.[n.reference_entity],s=D(n.reference_entity?o?.state:n.max);return n.reference_entity&&(a?.attributes?.unit_of_measurement??"")!==(o?.attributes?.unit_of_measurement??"")||r===null||s===null||s<=0?null:Math.min(100,Math.max(0,r/s*100))}function Po(e,t,n){if(!n||!t.includes("**")){W(e,t);return}if(e.dataset.boldText===t&&e.querySelector("strong"))return;e.dataset.boldText=t;let i=t.split(/(\*\*[^*]+\*\*)/g);e.replaceChildren(...i.map(a=>{if(!a.startsWith("**")||!a.endsWith("**"))return document.createTextNode(a);let r=v("strong");return r.textContent=a.slice(2,-2),r}))}function jo(e,t,n,i,a,r){let o=n.entity||a.entity;if(n.type==="select"){let y=Ve(i);return e.append(y.el),y.el.dataset.pinIndex=String(r+1),y.el.dataset.classes=n.css_class||"",Number.isFinite(n.width)&&(y.el.style.maxWidth=n.width+"px"),y.el.classList.toggle("flat",n.show_background===!1),n.subtitle&&W(v("span","sub-detail",y.face),n.subtitle),g=>{y.el.hidden=!Ee(g,n.visibility,o),y.update(g,o,n.name,!1,n)}}let s=n.type==="mode_badge"&&a.show_icon!==!1,l=n.type==="switch",c=v("button",s?"mode-badge":l?"switch":"sub",s?t:e);c.dataset.classes=n.css_class||"",c.dataset.pinIndex=String(r+1),Number.isFinite(n.width)&&(c.style.width=n.width+"px");let u=!l&&!s&&n.show_icon!==!1&&(n.icon||n.image||n.illustration||n.show_icon===!0||!n.show_state&&!n.name)?v("span","sub-icon",c):null,h=l?null:v("span","caption",c),m=!l&&!s&&n.subtitle?v("span","sub-detail",c):null;m&&W(m,n.subtitle);let p;return c.classList.toggle("flat",!!n&&(n.show_background===!1||n.color_thresholds?.background===!1)),l&&c.setAttribute("role","switch"),y=>{if(c.hidden=!Ee(y,n.visibility,o),c.hidden)return;let g=y.states?.[o],f=n.name??(n.show_name||s?g?.attributes?.friendly_name:"");s&&!n.name&&(f=g?.state==="on"?"Auto":g?.state==="off"?(y.language||"").startsWith("fr")?"Manuel":"Manual":"—");let x=n.show_state??(!u&&!f&&!l),k=[n.show_name===!1?"":f,x?$e(y,o,n):""].filter(Boolean).join(" "),E=String(k||f||g?.attributes?.friendly_name||o||"—"),N=D(n.opacity);if(c.style.opacity=N===null?"":String(Math.max(0,Math.min(1,N))),l&&n.color&&c.style.setProperty("--switch-accent",J(n.color,"var(--accent)")),!l&&!s&&n.color&&(c.style.color=J(n.color,"")),!s&&!l&&n.show_background!==!1&&n.background&&(c.style.backgroundColor=J(n.background,"")),c.style.setProperty("--sub-border",J(n.border_color,"transparent")),c.setAttribute("aria-label",[E,n.subtitle].filter(Boolean).join(" · ")),c.title=E,h&&W(h,s?E.charAt(0):k),l&&c.setAttribute("aria-checked",String(g?.state==="on"||g?.state==="locked")),u){let A=[n.image,n.illustration,y.themes?.darkMode,n.icon||g?.attributes?.icon,g?.attributes?.entity_picture,!!g];(!p||A.some((z,d)=>z!==p[d]))&&(u.replaceChildren(je(y,o,n)),p=A),u.firstChild?.localName==="ha-state-icon"&&(u.firstChild.hass=y,u.firstChild.stateObj=g),(n.color||n.icon_color||n.color_thresholds)&&(ze(u,{...n,show_background:!1},y,o),n.color_thresholds&&n.color_thresholds.background!==!1&&n.show_background!==!1&&(c.style.backgroundColor=`color-mix(in srgb, ${u.style.color} 16%, var(--surface))`))}s&&n.background&&(c.style.backgroundColor=J(n.background,"")),s&&n.color&&(c.style.color=J(n.color,""));let S=l||s?{action:"toggle"}:o?Ut:Zi;ne(c,y,i,o,{...n,tap_action:n.tap_action??S})}}function Io(e,t){let n=v("style");n.textContent=Kt;let i=v("ha-card");i.classList.toggle("commands-only",t.commands_only===!0),i.classList.toggle("presence-indicators",t.presence_indicators===!0),i.classList.toggle("controls-stacked",t.control_layout==="stacked"),i.classList.toggle("subs-below",t.sub_button_layout==="below"),i.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(i.classList.add("subs-columns"),i.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&i.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(n,i);let a=v("div","gauge",i),r=v("button","main",i),o=v("div","identity",i),s=v("span","icon-box",o),l=v(t.icon_actions?"button":"span","icon",s),c=v("span","words",o),u=v("span","name",c),h=v("button","secondary",c),m=t.value_style==="button"&&!!t.entity,p=v(t.entity?"button":"span","value",i),y=v("span","reading",p),g=v("span","unit",p),f=v("div","subs",i),x=v("div","controls",i);t.sub_buttons_position==="end"&&i.append(f);let k=t.range&&Xi(i,t.range,e.host);i.classList.toggle("has-range",!!k);let E=Ht(x,t,e.host),N=(t.sub_buttons??[]).filter(Boolean),S=new Map;function A(L){if(!L)return f;if(!S.has(L)){let M=v("div","lane",f);M.dataset.group=L,S.set(L,M)}return S.get(L)}let z=N.map((L,M)=>jo(A(L.group_name),s,L,e.host,t,M)),d=ce(t),C,b,T={root:e,config:t,card:i,update:w,dispose(){E.dispose(),k?.dispose()}};function w(L){let M=t.entity,I=L.states?.[M],R=Vt(t),te=t.compact_mode==="value",ee=t.name??I?.attributes?.friendly_name??M??"—",$=!!M||[t.tap_action,t.hold_action,t.double_tap_action].some(Boolean),K=t.tap_action??(M?Ut:Zi);r.hidden=!$||t.presence_indicators===!0,r.setAttribute("aria-label",String(ee)),ne(r,L,e.host,M,{...t,tap_action:K}),i.style.setProperty("--accent",J(t.color)),i.dataset.controlKind=R,i.classList.toggle("no-hover",t.hover===!1),i.classList.toggle("tinted",String(t.color_background).toLowerCase()==="true"),i.style.borderColor=J(t.border_color,"");let ie=D(t.flat_button_padding);ie!==null&&i.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,ie))}px`);let se=To(L,t);a.hidden=se===null,se!==null&&i.style.setProperty("--fill",`${se}%`),u.hidden=t.show_name===!1,u.classList.toggle("two-lines",t.name_lines===2||!te),W(u,String(ee));let q=qe(L,M,t.attribute,t.precision);if(t.state!=null){let j=String(t.state),H=j.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);q={text:j,value:H?H[1].trim():j,unit:H?.[2]||"",numeric:D(j)!==null||!!H}}p.hidden=!te||t.show_state===!1||["number","climate","humidity"].includes(R)||!M&&t.state==null,p.classList.toggle("button",m),p.classList.toggle("flat",t.value_background===!1),p.classList.toggle("textual",!q.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(q.value)),M&&(ne(p,L,e.host,M,{tap_action:Ut}),p.setAttribute("aria-label",`${ee} · ${q.text}`)),W(y,q.value),W(g,q.unit),g.hidden=!q.unit;let Y=Ie(L,t.secondary,M);t.secondary==null&&!te&&t.show_state!==!1&&(M||t.state!=null)&&(Y.text=R==="media"&&I?.attributes?.media_title?[I.attributes.media_title,I.attributes.media_artist].filter(Boolean).join(" · "):q.text),h.hidden=!Y.text,h.classList.toggle("multiline",t.multiline===!0||te&&t.secondary!=null&&t.multiline!==!1),h.classList.toggle("action",!!Y.entity),h.tabIndex=Y.entity?0:-1,Y.entity&&ne(h,L,e.host,Y.entity,{tap_action:Ut}),Po(h,Y.text,t.secondary_bold);let Q=I?.attributes?.[t.secondary_swatch_attribute];if(t.secondary_swatch_attribute&&Y.text&&!["unknown","unavailable"].includes(I?.state)&&I?.attributes?.[t.secondary_swatch_empty_attribute]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(Q)&&!(Q.length===9&&Q.endsWith("00"))){let j=v("span","secondary-swatch");j.style.backgroundColor=Q.slice(0,7),h.querySelector(".secondary-swatch")?.remove(),h.prepend(j)}else h.querySelector(".secondary-swatch")?.remove();o.hidden=!!t.commands_only||t.presence_indicators===!0,t.icon_actions&&(l.setAttribute("aria-label",t.icon_actions.label||ee),ne(l,L,e.host,M,t.icon_actions));let ge=[!!I,I?.attributes?.entity_picture,I?.attributes?.icon,L.themes?.darkMode];(!C||ge.some((j,H)=>j!==C[H]))&&(l.replaceChildren(je(L,M,t)),C=ge),l.firstChild?.localName==="ha-state-icon"&&(l.firstChild.hass=L,l.firstChild.stateObj=I);let P=t.icon_rgb&&ot(I),O=P?"rgb("+P.join(", ")+")":void 0;ze(l,O?{...t,color:O,icon_color:O}:No(t,I,R),L,M),l.style.stroke=t.icon_rgb_outline&&P&&Ui(P)?"var(--primary-text-color)":"",l.style.strokeWidth=l.style.stroke?"1.5px":"",l.hidden=t.show_icon===!1,b?.remove(),b=ue(L,t,d),b?(s.append(b),s.style.minWidth=l.hidden?"16px":""):s.style.minWidth="",s.hidden=l.hidden&&!b;for(let j of z)j(L);for(let j of S.values())j.hidden=![...j.children].some(H=>!H.hidden);f.hidden=![...f.children].some(j=>!j.hidden),k?.update(L),E.update(L),fe(i,L,t,d),t.commands_only&&Xe(T,!f.hidden||e.host.editMode||e.host.preview)}return T}function Gt(e,t,n){let i=Jt.get(e);if(!i||i.config!==t||i.card.parentNode!==e){let a=i?.ownsHidden;i?.dispose(),i=Io(e,t),i.ownsHidden=a,Jt.set(e,i),a&&!t.commands_only&&Xe(i,!0)}i.update(n)}function Yt(e){let t=Jt.get(e);t&&Xe(t,!0),t?.dispose(),Jt.delete(e)}var Xt=10;function ct(e){let t=v("div","scale",e),n=v("div","ticks",t);n.setAttribute("aria-hidden","true");let i=Array.from({length:Xt+1},(r,o)=>{let s=v("span","mark",n);return s.style.setProperty("--mark",o/Xt*100+"%"),s.toggleAttribute("data-major",o%(Xt/2)===0),s});v("span","knob",n);let a=v("input","ruler",t);return a.type="range",{scale:t,input:a,setBounds(r,o,s){a.min=String(r),a.max=String(o),a.step=String(s)},paint(r,o,s){s||(a.value=String(r));let l=Number(a.min),c=Number(a.max),u=Math.min(1,Math.max(0,(r-l)/(c-l)));t.style.setProperty("--position",u*100+"%"),i.forEach((h,m)=>h.toggleAttribute("data-reached",m/Xt<=u)),a.setAttribute("aria-valuetext",o)}}}function Zt(e,t,n,i){let a=i.mode_badge,r=a?.tap_action,o=typeof r=="string"?r:r?.action,s=v("span","mode-badge",t),l=o&&o!=="none"?v("button","mode-toggle",e):null;return s.setAttribute("role","img"),l&&s.setAttribute("aria-hidden","true"),(c,u,h=!1)=>{let m=String(a?.state??c.states?.[i.automation_entity]?.state??"").trim().toLowerCase(),p=m==="on"||m==="auto",y=["off","manuel","manual"].includes(m);if(s.hidden=!p&&!y||h&&!a,l&&(l.hidden=s.hidden),s.hidden)return;let g=p?u?"Automatique":"Automatic":u?"Manuel":"Manual";if(s.dataset.auto=String(p),W(s,p?"A":"M"),s.setAttribute("aria-label",g),l){let f=u?"Basculer le mode":"Switch mode";l.setAttribute("aria-label",`${g} · ${f}`),l.title=l.getAttribute("aria-label"),ne(l,c,n,i.automation_entity||i.entity,{tap_action:r})}}}var dt=`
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
`;var Qi=dt+`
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
@media(forced-colors:active) {
  .mode-button[aria-pressed=true] span { border:1px solid ButtonText }
}
`;var Qt=new WeakMap,ea=new Set(["unavailable","unknown"]),Fo=new Set(["heating","preheating"]);function Bo(e,t){let n=e.host,i=t.entity,a=ce(t),r=v("style");r.textContent=Qi;let o=v("ha-card","thermostat");e.replaceChildren(r,o);let s=v("div","heading-row",o),l=v("button","heading",s),c=v("span","icon-box",l),u=ae("mdi:radiator");v("span","icon",c).append(u);let h=Zt(s,c,n,t),m=v("span","name",l),p=v("div","controls",o),y=v("button","step",p);y.append(ae("mdi:minus"));let g=v("div","readings",p),f=v("output","setpoint",g),x=v("span","reading",f),k=v("span","unit",f),E=v("span","current",g),N=v("button","step",p);N.append(ae("mdi:plus"));let S=ct(o),{scale:A,input:z}=S,d,C,b,T,w,L,M,I,R,te=(t.mode_buttons??[]).flatMap(({name:P,state:O,tap_action:j},H)=>{let Z=String(P??"").trim(),he=String(O??"").trim(),Se=typeof j=="string"?j:j?.action;return!Z||!he||!Se||Se==="none"?[]:[{label:Z,state:he,action:j,index:H}]}),ee=te.length?v("div","mode-footer",o):null,$=ee&&v("div","mode-controls",ee);$?.setAttribute("role","group");let K=te.map(({label:P,state:O,action:j,index:H})=>{let Z=v("button","mode-button",$);return Z.dataset.pinIndex=H+1,W(v("span",null,Z),P),Z.addEventListener("click",()=>{Z.disabled||Z.getAttribute("aria-pressed")==="true"||pe(d,n,i,j,Z)}),{button:Z,state:O}}),ie;function se(){let P=R??M??b;W(x,P==null?"—":w(P)),W(k,P==null?"":T),f.setAttribute("aria-label",P==null?"—":`${w(P)} ${T}`);let O=M!=null;y.disabled=!C||O||C.down===C.value,N.disabled=!C||O||C.up===C.value,A.hidden=!C||C.min===C.max,z.disabled=A.hidden||O,!A.hidden&&S.paint(P,`${w(P)} ${T}`,R!=null)}function q(){clearTimeout(I),M=void 0}function Y(P,O){if(R=void 0,!C||M!=null||!Number.isFinite(P)||P===C.value||P<C.min||P>C.max){se();return}pe(d,n,i,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:i},data:{temperature:P}},O)!==!1&&(M=P,I=setTimeout(()=>{q(),se()},5e3)),se()}y.addEventListener("click",()=>Y(C?.down,y)),N.addEventListener("click",()=>Y(C?.up,N)),z.addEventListener("input",()=>{!C||M!=null||!Number.isFinite(z.valueAsNumber)||(R=z.valueAsNumber,se())}),z.addEventListener("change",()=>Y(z.valueAsNumber,z));let Q=()=>{R=void 0,se()};z.addEventListener("blur",Q),z.addEventListener("pointercancel",Q);function ge(P){d=P;let O=d.states?.[i],j=O?.attributes??{},H=!!O&&!ea.has(O.state),Z=d.locale?.language||d.language||"en",he=Z.startsWith("fr"),Se=T;T=d.config?.unit_system?.temperature||"°C",(!w||ie!==Z)&&(w=new Intl.NumberFormat(Z,{maximumFractionDigits:2}).format,ie=Z);let xe=C;C=Kn(O,T),!C||Se!==T||xe?.min!==C.min||xe?.max!==C.max||xe?.step!==C.step?(R=void 0,q(),C&&S.setBounds(C.min,C.max,C.step)):xe.value!==C.value&&q(),b=H&&$t(O)?D(j.temperature):null;let ve=String(t.name||j.friendly_name||i||"Thermostat");W(m,ve),l.disabled=!i,l.setAttribute("aria-label",ve),ne(l,d,n,i,{...t,tap_action:t.tap_action??{action:"more-info"}}),z.setAttribute("aria-label",(he?"Consigne":"Setpoint")+" · "+ve),y.setAttribute("aria-label",he?"Diminuer la consigne":"Decrease setpoint"),N.setAttribute("aria-label",he?"Augmenter la consigne":"Increase setpoint");let Be=!H||O.state==="off"?"off":Fo.has(j.hvac_action)?"heating":j.hvac_action==="cooling"?"cooling":"idle";o.dataset.state=Be,typeof d.themes?.darkMode=="boolean"&&(o.style.colorScheme=d.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",J(t.color,"")),u.style.color=J(t.icon_color,""),u.icon=t.icon||j.icon||(Be==="heating"?"mdi:fire":Be==="cooling"?"mdi:snowflake":"mdi:radiator");let _=H?D(j.current_temperature):null;if(E.hidden=_==null,_!=null){W(E,`${w(_)}°`);let F=he?"Température actuelle":"Current temperature";E.setAttribute("aria-label",`${F} · ${w(_)} ${T}`),E.title=E.getAttribute("aria-label")}if(h(d,he,!!$),$){let F=d.states?.[t.mode_entity||t.automation_entity||i],G=String(t.mode_state??F?.state??"").trim(),U=G!==""&&!ea.has(G);$.setAttribute("aria-label",he?"Mode du thermostat":"Thermostat mode");for(let{button:le,state:we}of K)le.disabled=!H||!U,le.setAttribute("aria-pressed",String(H&&U&&we===G))}L?.remove(),L=ue(d,t,a),L&&c.append(L),fe(o,d,t,a),se()}return{config:t,card:o,update:ge,dispose:q}}function ta(e,t,n){let i=Qt.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Bo(e,t),Qt.set(e,i)),i.update(n)}function na(e){Qt.get(e)?.dispose(),Qt.delete(e)}var ia=dt+`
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
`;var en=new WeakMap,Oo=1,qo=2,Ro=4,Wo=8,Do=new Set(["unavailable","unknown"]),Gn={open_cover:{direction:"opening",state:"open",end:100,feature:Oo},close_cover:{direction:"closing",state:"closed",end:0,feature:qo}};function Vo(e){let t=e?.state??"unavailable",n=!!e&&!Do.has(t),i=e?.attributes,a=D(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,o=n?i?.supported_features??0:0;return{state:t,available:n,position:r,features:o,assumed:i?.assumed_state===!0,moving:t==="opening"||t==="closing",positionControl:r!=null&&!!(o&Ro)}}function Yn(e,t){return!(e.features&t.feature)&&!e.positionControl?!1:e.assumed?!0:e.moving?e.state!==t.direction:e.position==null?e.state!==t.state:e.position!==t.end}var $o={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function Ho(e,t){let n=e.host,i=t.entity,a=ce(t),r=v("style");r.textContent=ia;let o=v("ha-card","cover");e.replaceChildren(r,o);let s=v("div","heading-row",o),l=v("button","heading",s),c=v("span","icon-box",l),u=ae("mdi:window-shutter");v("span","icon",c).append(u);let h=Zt(s,c,n,t),m=v("span","words",l),p=v("span","name",m),y=v("span","subtitle",m),g=v("div","controls",o),f=v("button","step",g);f.append(ae("mdi:chevron-down"));let x=v("button","position",g),k=v("span","setpoint",x),E=v("span","reading",k),N=v("span","unit",k),S=ae("mdi:stop");S.classList.add("stop"),x.append(S);let A=v("button","step",g);A.append(ae("mdi:chevron-up"));let z=ct(o),{scale:d,input:C}=z;z.setBounds(0,100,1);let b,T,w,L,M,I,R;function te(){let q=R??M?.position??T.position,Y=q!=null?`${q} %`:$o[T.state]?.[w?0:1]??"—";W(E,q??Y),W(N,q==null?"":"%"),k.toggleAttribute("data-text",q==null),o.toggleAttribute("data-open",q>0||T.moving||T.state==="open"),o.toggleAttribute("data-moving",T.moving),o.toggleAttribute("data-ruler",T.positionControl),A.disabled=!!M||!Yn(T,Gn.open_cover),f.disabled=!!M||!Yn(T,Gn.close_cover);let Q=T.moving&&!!(T.features&Wo);S.hidden=!Q,x.disabled=!Q||M?.service==="stop_cover",x.setAttribute("aria-label",Q?`${w?"Arrêter":"Stop"} · ${Y}`:Y),d.hidden=!T.positionControl,C.disabled=d.hidden||!!M,d.hidden||z.paint(q,Y,R!=null)}function ee(){clearTimeout(I),M=void 0}function $(q,Y,Q){R=void 0,pe(b,n,i,{action:"perform-action",perform_action:`cover.${q}`,target:{entity_id:i},...Q==null?{}:{data:{position:Q}}},Y)!==!1&&(ee(),M={service:q,position:Q,before:T},I=setTimeout(()=>{ee(),te()},5e3)),te()}function K(q,Y){let Q=Gn[q];M||!Yn(T,Q)||(T.features&Q.feature?$(q,Y):$("set_cover_position",Y,Q.end))}f.addEventListener("click",()=>K("close_cover",f)),A.addEventListener("click",()=>K("open_cover",A)),x.addEventListener("click",()=>{x.disabled||$("stop_cover",x)}),C.addEventListener("input",()=>{C.disabled||!Number.isInteger(C.valueAsNumber)||(R=C.valueAsNumber,te())}),C.addEventListener("change",()=>{let q=C.valueAsNumber;!C.disabled&&Number.isInteger(q)&&q>=0&&q<=100&&(q!==T.position||T.moving)?$("set_cover_position",C,q):ie()});function ie(){R=void 0,te()}C.addEventListener("blur",ie),C.addEventListener("pointercancel",ie);function se(q){b=q;let Y=b.states?.[i];if(T=Vo(Y),T.positionControl||(R=void 0),M){let{service:ge,before:P}=M;(!T.available||T.features!==P.features||T.state!==P.state||ge!=="stop_cover"&&T.position!==P.position)&&ee()}w=(b.locale?.language||b.language||"").startsWith("fr");let Q=String(t.name||Y?.attributes?.friendly_name||i||(w?"Volet":"Cover"));W(p,Q),W(y,t.subtitle),y.hidden=!t.subtitle,l.disabled=!i,l.setAttribute("aria-label",[Q,t.subtitle].filter(Boolean).join(" · ")),ne(l,b,n,i,{...t,tap_action:t.tap_action??{action:"more-info"}}),C.setAttribute("aria-label",`Position · ${Q}`),f.setAttribute("aria-label",w?"Fermer":"Close"),A.setAttribute("aria-label",w?"Ouvrir":"Open"),typeof b.themes?.darkMode=="boolean"&&(o.style.colorScheme=b.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",J(t.color,"")),u.style.color=J(t.icon_color,""),u.icon=t.icon||Y?.attributes?.icon||(T.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),h(b,w),L?.remove(),L=ue(b,t,a),L&&c.append(L),fe(o,b,t,a),te()}return{config:t,card:o,update:se,dispose:ee}}function aa(e,t,n){let i=en.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Ho(e,t),en.set(e,i)),i.update(n)}function ra(e){en.get(e)?.dispose(),en.delete(e)}var oa=dt+`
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
`;var nn=new WeakMap,Zn={action:"more-info"},Ko={tap_action:{action:"toggle"},hold_action:Zn},sa=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],tn=e=>!!e&&!["unknown","unavailable"].includes(e.state),Xn=e=>"#"+e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("");function la(e){let t=v("button","switch",e);return t.setAttribute("role","switch"),(n,i,a,r,o)=>{t.disabled=!tn(r),t.setAttribute("aria-label",o),t.setAttribute("aria-checked",String(r?.state==="on")),ne(t,n,i,a,Ko)}}function Uo(e,t,n){let i=v("section","light",e),a=v("div","device-row",i),r=v("button","heading",a),o=ae("mdi:lightbulb-outline");v("span","icon",r).append(o);let s=v("span","name",r),l=la(a),c=v("div","palette",i);c.setAttribute("role","group");let u,h,m=Xn(sa[2][2]);function p(f,x){!tn(h)||!qt(h)||pe(u,t,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:f}},x)}let y=sa.map(([f,x,k])=>{let E=v("button","swatch",c),N=Xn(k);return E.style.setProperty("--swatch",N),E.addEventListener("click",()=>p(k,E)),{button:E,hex:N,fr:f,en:x}}),g=v("input","color-picker",v("label","swatch custom-color",c));return g.type="color",g.value=m,g.addEventListener("change",()=>{let f=g.value.slice(1).match(/../g).map(x=>Number.parseInt(x,16));p(f,g),g.value=m}),(f,x)=>{u=f;let k=h;h=u.states?.[n];let E=x?"Lumière":"Light",N=ot(h),S=N&&Xn(N);h!==k&&S&&(m=S,g.value=S);let A=h?.state==="on";i.style.setProperty("--tone",A?S||"var(--yellow-color,#d89a43)":"var(--quiet)"),o.icon=A?"mdi:lightbulb-on":"mdi:lightbulb-outline",W(s,E),ne(r,u,t,n,{tap_action:Zn}),l(u,t,n,h,E),c.hidden=!qt(h),c.setAttribute("aria-label",x?"Couleurs de la lumière":"Light colors");for(let{button:z,hex:d,fr:C,en:b}of y)z.disabled=!tn(h),z.setAttribute("aria-label",x?C:b),z.setAttribute("aria-pressed",String(S===d));g.disabled=!tn(h),g.setAttribute("aria-label",x?"Choisir une autre couleur":"Choose another color")}}function Jo(e,t){let n=e.host,i=t.entity,a=ce(t),r=v("style");r.textContent=oa;let o=v("ha-card","humidifier");e.replaceChildren(r,o);let s=v("div","device-row",o),l=v("button","heading",s),c=v("span","icon-box",l),u=ae("mdi:air-humidifier");v("span","icon",c).append(u);let h=v("span","name",l),m=la(s),p=v("output","setpoint",o),y=v("span","",p);W(v("span","unit",p),"%");let g=ct(o),{scale:f,input:x}=g,k=v("div","bounds",o);k.setAttribute("aria-hidden","true");let E=v("span","",k),N=v("span","",k),S=t.light_entity&&Uo(o,n,t.light_entity),A,z,d,C,b,T,w,L,M=$=>`${T($)} %`;function I(){let $=d??C??z?.value;p.hidden=$==null,$!=null&&W(y,T($));let K=!!z&&z.min<z.max;f.hidden=k.hidden=!K,x.disabled=!K||C!=null,K&&(W(E,M(z.min)),W(N,M(z.max)),g.paint($,M($),d!=null))}function R(){clearTimeout(b),C=void 0}x.addEventListener("input",()=>{x.disabled||!Number.isFinite(x.valueAsNumber)||(d=x.valueAsNumber,I())}),x.addEventListener("change",()=>{let $=x.valueAsNumber;d=void 0,!x.disabled&&Number.isFinite($)&&$!==z.value&&$>=z.min&&$<=z.max&&pe(A,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:$}},x)!==!1&&(C=$,b=setTimeout(()=>{R(),I()},5e3)),I()});let te=()=>{d=void 0,I()};x.addEventListener("blur",te),x.addEventListener("pointercancel",te);function ee($){A=$;let K=A.states?.[i],ie=A.locale?.language||A.language||"en",se=ie.startsWith("fr");w!==ie&&(w=ie,T=new Intl.NumberFormat(w,{maximumFractionDigits:2}).format);let q=t.name||K?.attributes?.friendly_name||i||(se?"Humidificateur":"Humidifier");W(h,q),l.disabled=!i,ne(l,A,n,i,{...t,tap_action:t.tap_action??Zn}),m(A,n,i,K,q);let Y=se?"Consigne d’humidité":"Target humidity";p.setAttribute("aria-label",Y),x.setAttribute("aria-label",Y),u.icon=t.icon||K?.attributes?.icon||(K?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),o.toggleAttribute("data-on",K?.state==="on"),typeof A.themes?.darkMode=="boolean"&&(o.style.colorScheme=A.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",J(t.color,"")),u.style.color=J(t.icon_color,"");let Q=z;z=Un(K),!z||Q?.min!==z.min||Q?.max!==z.max||Q?.step!==z.step?(d=void 0,R(),z&&g.setBounds(z.min,z.max,z.step)):Q.value!==z.value&&R(),S?.(A,se),L?.remove(),L=ue(A,t,a),L&&c.append(L),fe(o,A,t,a),I()}return{config:t,card:o,update:ee,dispose:R}}function ca(e,t,n){let i=nn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Jo(e,t),nn.set(e,i)),i.update(n)}function da(e){nn.get(e)?.dispose(),nn.delete(e)}var Go=`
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
`,ua=new WeakMap;function ke(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function Yo(e){let t=ua.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=Go;let i=ke("ha-card","square"),a=ke("button","surface"),r=ke("div","body"),o=ke("span","main-icon"),s=ke("div","title"),l=ke("button","value"),c=ke("span","number"),u=ke("span","unit");l.append(c,u);let h=ke("button","secondary"),m=ke("span","art");m.setAttribute("aria-hidden","true");let p=ke("div","footer"),y=ke("div","buttons"),g=ke("span","alert");p.append(h,y),r.append(o,s,l,m,p),i.append(a,r,g),e.replaceChildren(n,i);let f={card:i,body:r,surface:a,icon:o,title:s,value:l,number:c,unit:u,secondary:h,art:m,buttons:y,alert:g,subViews:new Map};return ua.set(e,f),f}function an(e,t){let n=t==null?"":String(t);e.textContent!==n&&(e.textContent=n)}function Xo(e,t,n){if(e._signatureText===t&&e._signatureBold===n)return;e._signatureText=t,e._signatureBold=n;let a=(n?String(t).split(/(\*\*[^*\n]+\*\*)/g):[String(t)]).map((r,o)=>{if(o%2===0)return document.createTextNode(r);let s=document.createElement("strong");return s.textContent=r.slice(2,-2),s});e.replaceChildren(...a)}function Qn(e,t,n,i){let a=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,t.states?.[n]?.attributes?.entity_picture,t.states?.[n]?.attributes?.icon,!!t.states?.[n]]);e._signatureArt!==a&&(e.replaceChildren(je(t,n,i)),e._signatureArt=a);let r=e.firstElementChild;return r?.localName==="ha-state-icon"&&(r.hass=t,r.stateObj=t.states?.[n]),r}function Zo(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:t.entity||e.entity,index:n}]:[])}function Qo(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function es(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function ts(e,t,n,i){let{buttons:a,card:r,subViews:o}=e,s=Zo(n),l=s.filter(p=>Ee(i,p.visibility,p.entity)),c=new Set(l.map(p=>p.index));for(let[p,y]of o)c.has(p)||(y.element.remove(),o.delete(p));let u=null;for(let p of l){let y=o.get(p.index);if(!y){let C=ke("button","sub"),b=ke("span","sub-icon"),T=ke("span","sub-label"),w=ke("span","sub-alert");C.append(b,T,w),y={element:C,icon:b,label:T,badge:w},o.set(p.index,y)}let{element:g,icon:f,label:x,badge:k}=y;g.dataset.position=String(p.index+1),g.dataset.pinIndex=String(p.index+1),(g.previousElementSibling!==u||g.parentNode!==a)&&a.insertBefore(g,u?u.nextElementSibling:a.firstElementChild),u=g;let E=i.states?.[p.entity],N=p.type==="switch",S=p.name??E?.attributes?.friendly_name??p.entity??"",A=[];(p.show_name===!0||p.name&&p.show_name!==!1)&&A.push(S),(p.show_state||p.attribute)&&A.push($e(i,p.entity,p));let z=A.join(" · ");an(x,z),x.hidden=!z||N,g.setAttribute("aria-label",[S,...A.filter(C=>C!==S)].filter(Boolean).join(" · ")),g.title=g.getAttribute("aria-label"),g.classList.toggle("switch",N),N?(g.setAttribute("role","switch"),g.setAttribute("aria-checked",["on","locked","open"].includes(E?.state)?"true":"false")):(g.removeAttribute("role"),g.removeAttribute("aria-checked")),f.hidden=p.show_icon===!1||N,f.hidden||Qn(f,i,p.entity,{icon:p.icon}),ze(g,{...p,color:p.color??n.color},i,p.entity);let d=ue(i,n,p.entity?[p.entity]:[]);k.replaceChildren(...d?[d]:[]),ne(g,i,t.host,p.entity,es(p))}a.toggleAttribute("hidden",l.length===0);let h=n.controls==="measure",m=Qo(n,s);a.classList.toggle("measure",h),a.classList.toggle("corner",m),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",m&&l.length>0)}var pa={tap_action:{action:"more-info"}};function ma(e,t,n){let i=Yo(e),{card:a,surface:r,icon:o,title:s,value:l,number:c,unit:u,secondary:h,art:m,alert:p}=i,y=t.entity,g=n.states?.[y],f=t.name??g?.attributes?.friendly_name??y??"",x=Ie(n,t.secondary,y),k=x.text.trim()!=="",E=t.state==null?qe(n,y,t.attribute,t.precision):{value:String(t.state),unit:"",text:String(t.state)},N=E.unit,S=t.illustration||t.image,A=!1;if(S){let L=Qn(m,n,y,t);A=!!L&&(L.localName==="img"||!!L.querySelector("img"))}m.toggleAttribute("hidden",!A),o.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!S),o.hidden||(Qn(o,n,y,{icon:t.icon}),ze(o,t,n,y)),a.classList.toggle("no-icon",o.hidden),a.classList.toggle("illustrated",A),a.classList.toggle("art-centered",A&&t.art_align==="center"),a.classList.toggle("card-action-only",t.card_only_action===!0);let z=D(t.progress_max);a.toggleAttribute("data-progress",z>0),z>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(D(g?.state)??0)*100/z))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",t.auto_height===!0),a.classList.toggle("no-hover",t.hover===!1),a.classList.toggle("multiline",t.multiline===!0),a.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",t.center_value_without_secondary===!0&&!k&&!t.auto_height&&!A&&t.controls!=="measure"),a.style.setProperty("--dp-accent",J(t.color));let d=J(t.border_color,"");a.style.boxShadow=d?"inset 0 0 0 2px "+d:"",an(s,f),s.toggleAttribute("hidden",t.show_name===!1),s.title!==f&&(s.title=f),an(c,E.value),an(u,N),l.toggleAttribute("hidden",t.show_state===!1||E.value==="");let C=[E.value,N].filter(Boolean).join(" ");l.title!==C&&(l.title=C);let b=[f,C].filter(Boolean).join(" · ");l.ariaLabel!==b&&(l.ariaLabel=b),l.disabled=t.card_only_action===!0,ne(l,n,e.host,y,pa),h.toggleAttribute("hidden",!k),Xo(h,x.text,t.secondary_bold===!0),h.title!==x.text&&(h.title=x.text),h.toggleAttribute("disabled",!x.entity||t.card_only_action===!0),h.style.pointerEvents=x.entity?"":"none",x.entity&&ne(h,n,e.host,x.entity,pa),r.ariaLabel!==f&&(r.ariaLabel=f),ne(r,n,e.host,y,t),ts(i,e,t,n);let T=ce(t),w=ue(n,t,T);p.classList.toggle("on-icon",!o.hidden),p.replaceChildren(...w?[w]:[]),fe(a,n,t,T)}function rn(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(a),o=Math.min(i??1/0,n.media_position+(r?Math.max(0,t-a)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||o<i)}}function Re(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var St=new WeakMap,Te={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},on=new Set(["off","standby"]),ba=new Set(["switch","light","input_boolean","fan","remote"]),ha={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},ns=`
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
`;function sn(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function He(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function is(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(ba.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&He(t,Te.volume)?"volume":["tv","projector"].includes(i)&&He(t,Te.turn_on|Te.turn_off)?"power":He(t,Te.play|Te.pause)?"play_pause":He(t,Te.volume)?"volume":He(t,Te.turn_on|Te.turn_off)?"power":"none"}function ya(e,t,n){if(!sn(t))return;let i=e.entity.split(".")[0],a=on.has(t.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(ba.has(i)||i==="media_player"&&He(t,Te[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&He(t,Te.volume))return"media_player.volume_set";if(n==="play_pause"){let r=t.state==="playing"||t.state==="buffering";if(He(t,r?Te.pause:Te.play))return r?"media_player.media_pause":"media_player.media_play"}}}function xa(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!sn(t)||on.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:rn(t)}function as(e,t,n,i,a=xa(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return Ie(e,t.secondary,t.entity).text;if(!sn(n))return Ne(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!on.has(n.state)&&r.media_title?a?r.media_title+" · "+Re(a.position):r.media_title:Ne(e,t.entity)}function va(e){let{hass:t,item:n,entity:i,mode:a}=e.current,r=xa(n,i,a);e.ticking=!!r?.ticking;let o=as(t,n,i,a,null),s=r?" · "+Re(r.position):"";if(e.detail.classList.toggle("with-clock",!!r),e.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),u=" · "+Re(c);e.clock.dataset.reserve!==u&&(e.clock.dataset.reserve=u)}W(e.detailLabel,o),W(e.clockValue,s);let l=[e.name.textContent,o+s].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}function wa(e){let t=!document.hidden&&Array.from(e.rows.values()).some(n=>n.ticking);t&&!e.clock?e.clock=setInterval(e.tick,1e3):!t&&e.clock&&(clearInterval(e.clock),e.clock=void 0)}var ei=e=>e==null||e==="none"||e.action==="none";function fa(e,t){let{current:n,host:i}=e,a=ya(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:t/100}),pe(n.hass,i,n.item.entity,r,t==null?e.command:e.input)}function rs(e){let t=v("article","activity"),n=v("button","main"),i=v("span","art"),a=v("span","copy"),r=v("span","name"),o=v("span","detail"),s=v("span","detail-label",o),l=v("span","detail-clock",o),c=v("span","clock-value",l);a.append(r,o),n.append(i,a);let u=v("button","command"),h=ae("mdi:power");u.append(h);let m=v("label","volume"),p=v("input","level"),y=v("output","percentage");p.type="range",p.min=0,p.max=100,p.step=1,y.setAttribute("aria-hidden","true"),m.append(p,y),t.append(n,u,m);let g={el:t,host:e,main:n,art:i,name:r,detail:o,detailLabel:s,clock:l,clockValue:c,command:u,glyph:h,volume:m,input:p,output:y};u.addEventListener("click",()=>fa(g)),p.addEventListener("pointerdown",()=>{clearTimeout(g.reconcile),g.dragging=!0});for(let f of["pointerup","pointercancel","lostpointercapture","blur"])p.addEventListener(f,()=>{g.dragging=!1});return p.addEventListener("input",()=>{y.textContent=p.value+" %"}),p.addEventListener("change",()=>{fa(g,Number(p.value)),clearTimeout(g.reconcile),g.reconcile=setTimeout(()=>{!g.dragging&&g.el.isConnected&&g.serverLevel!=null&&(p.value=String(g.serverLevel),y.textContent=g.serverLevel+" %")},2e3)}),g}function os(e,t,n,i,a){let r=e.current?.hass,o=e.policyParent!==n||e.policyItem!==t;if(!o&&r&&r.connection===i.connection&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&e.ids.every(p=>r.states?.[p]===i.states?.[p])&&e.alertSensors.every(p=>r.states?.[p]===i.states?.[p]))return;let s=i.states?.[t.entity],l=is(t,s);e.current={hass:i,item:t,entity:s,mode:l};let c=t.name??s?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",c),e.name.textContent=c,va(e),e.main.disabled=t.tap_action!=null&&ei(t.tap_action)&&ei(t.hold_action)&&ei(t.double_tap_action),ne(e.main,i,e.host,t.entity,t);let u=JSON.stringify([t.entity,t.illustration||t.image,t.icon,s?.attributes?.entity_picture,s?.attributes?.icon,i.themes?.darkMode,!!s]);if(e.artKey!==u){let p=je(i,t.entity,t);e.artwork?e.artwork.replaceWith(p):e.art.append(p),e.artwork=p,e.artKey=u}else e.artwork.localName==="ha-state-icon"&&(e.artwork.hass=i,e.artwork.stateObj=s);o&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:kt(n.alert_manager,t.alert_manager)},e.alertSensors=Rt(e.policy),e.ids=ce(t));let h=e.alertSensors.map(p=>i.states?.[p]);if(o||e.lang!==a||h.some((p,y)=>e.sources[y]!==p)){let p=ue(i,e.policy,e.ids);e.badge?.remove(),p&&e.art.append(p),e.badge=p,e.sources=h,e.lang=a,fe(e.el,i,e.policy,e.ids)}let m=ya(t,s,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let p=["playing","buffering"].includes(s?.state),y=sn(s)&&!on.has(s.state);e.glyph.icon=l==="power"?"mdi:power":p?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!m;let g=l==="power"?a[y?5:4]:a[p?7:6];e.command.title=g+" · "+c,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(y)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let p=s?.attributes?.volume_level,y=typeof p=="number"&&Number.isFinite(p),g=y?Math.round(Math.max(0,Math.min(1,p))*100):null;e.input.disabled=!m||!y,e.input.setAttribute("aria-label",a[8]+" · "+c);let f=g!==e.serverLevel;e.serverLevel=g,!e.dragging&&f&&(e.input.value=String(g??0),e.output.textContent=y?g+" %":"—")}}function ti(e){let{rail:t,prev:n,next:i}=e,a=t.scrollWidth>e.frame.clientWidth+1,r=Math.abs(t.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=t.scrollWidth-t.clientWidth-1}function ga(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),o=t>0?r.find(s=>s>1):r.findLast(s=>s<-1);n.scrollBy({left:(o??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function ss(e){let t=document.createElement("style");t.textContent=ns;let n=v("div","carousel"),i=v("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=v("button","step"),r=v("button","step"),o=v("div","empty");a.append(ae("mdi:chevron-left")),r.append(ae("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,o),e.replaceChildren(t,n);let s={root:e,frame:n,rail:i,prev:a,next:r,empty:o,rows:new Map,subscriptions:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),s.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",s.onTab,!0),a.addEventListener("click",()=>ga(s,-1)),r.addEventListener("click",()=>ga(s,1)),i.addEventListener("scroll",()=>ti(s),{passive:!0}),s.tick=()=>{if(!document.hidden)for(let l of s.rows.values())l.ticking&&va(l);wa(s)},document.addEventListener("visibilitychange",s.tick),s.observer=new ResizeObserver(()=>{s.navigationFrame=requestAnimationFrame(()=>ti(s))}),s.observer.observe(i),St.set(e,s),s}function _a(e){for(let t of e.subscriptions.values())t.disposed=!0,t.stop?.();e.subscriptions.clear()}function ls(e,t,n){if(e.config===t&&e.connection===n.connection)return;e.connection!==n.connection&&_a(e);let i=new Map;e.itemRules=new WeakMap,e.config=t,e.connection=n.connection;function a(){e.refreshPending||(e.refreshPending=!0,queueMicrotask(()=>{e.refreshPending=!1,St.get(e.root)===e&&ni(e.root,e.config,e.hass)}))}function r(o,s,l){if(!o||o.enabled===!1)return;let c=o.condition==="screen"&&typeof o.media_query=="string",u=at(o)&&n.connection?.subscribeMessage;if(!c&&!u){Array.isArray(o.conditions)&&o.conditions.forEach(g=>r(g,s,l));return}let h=c?o:rt(o,s.entity),m=JSON.stringify(h),p=i.get(m)??e.subscriptions.get(m),y=p??{};if(i.set(m,y),l.set(o,y),!p)if(c){let g=matchMedia(o.media_query);g.addEventListener("change",a),y.stop=()=>g.removeEventListener("change",a)}else n.connection.subscribeMessage(g=>{if(y.disposed)return;let f=typeof g.result=="boolean"?g.result:void 0;y.result!==f&&(y.result=f,a())},{type:"subscribe_condition",condition:h}).then(g=>{if(y.disposed)return g();y.stop=g}).catch(()=>{})}for(let o of t.items??[])if(Array.isArray(o?.visibility)){let s=new Map;e.itemRules.set(o,s),o.visibility.forEach(l=>r(l,o,s))}for(let[o,s]of e.subscriptions)i.has(o)||(s.disposed=!0,s.stop?.());e.subscriptions=i}function ka(e){let t=St.get(e);if(t){St.delete(e),_a(t),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0),document.removeEventListener("visibilitychange",t.tick),clearInterval(t.clock);for(let n of t.rows.values())clearTimeout(n.reconcile);Xe(t,!0)}}function ni(e,t,n){let i=St.get(e)??ss(e);i.hass=n,ls(i,t,n);let a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=ha[a]??ha.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",t.name??r[0]);let o=new Map;for(let[c,u]of(t.items??[]).entries())typeof u?.entity=="string"&&Ee(n,u.visibility,u.entity,h=>i.itemRules.get(u)?.get(h)?.result)&&o.set(c,u);for(let[c,u]of i.rows)o.has(c)||(clearTimeout(u.reconcile),i.observer.unobserve(u.el),u.el.remove(),i.rows.delete(c));let s=null;for(let[c,u]of o){let h=i.rows.get(c);h||(h=rs(e.host),h.el.dataset.pinIndex=String(c+1),i.rows.set(c,h),i.observer.observe(h.el),i.rail.insertBefore(h.el,s?s.nextElementSibling:i.rail.firstElementChild)),os(h,u,t,n,r),s=h.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=r[1];let l=!o.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;Xe(i,!l),ti(i),wa(i)}var Aa=new WeakMap,ln=new WeakMap,cs=6e4,ds=1024,us=new Set(["tap_action","hold_action","double_tap_action","visibility","alert_manager","pin","reactions"]),ps=e=>typeof e=="string"&&/{[{%#]/.test(e);function Sa(e){let t=_e(e)==="flow",n=[];function i(a,r,o){if(ps(a))n.push({path:r,template:a,entity:o});else if(a&&typeof a=="object"){let s=t&&r.at(-2)==="slots"?a.primary:null,l=typeof s=="string"&&s.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],c=a.entity||l||o;for(let[u,h]of Object.entries(a))u!=="entity"&&!us.has(u)&&i(h,[...r,u],c)}}return i(e,[],e.entity),n}function ms(e,t,n){let i=Aa.get(e);i||Aa.set(e,i=new Map);let a=JSON.stringify([t.template,t.entity||""]),r=i.get(a);if(!r){let o=ln.get(e)?.get(a);ln.get(e)?.delete(a),r={listeners:new Set,value:o?.expires>Date.now()?o.value:""},i.set(a,r);let s={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(s.variables={entity:t.entity,config:{entity:t.entity}}),r.subscription=Promise.resolve().then(()=>e.subscribeMessage(l=>{if(!r.listeners.size)return;r.received=!l.error;let c=l.error?"":l.result??"";if(c!==r.value){r.value=c;for(let u of r.listeners)u(c)}},s)).catch(()=>{})}return r.listeners.add(n),n(r.value),()=>{if(r.listeners.delete(n),!r.listeners.size){if(i.delete(a),r.received){let o=ln.get(e);o||ln.set(e,o=new Map),o.set(a,{value:r.value,expires:Date.now()+cs}),o.size>ds&&o.delete(o.keys().next().value)}r.subscription.then(o=>o?.()).catch(()=>{})}}}function Ca(e,t,n,i){if(!t.length)return{config:e,dispose(){}};let a=structuredClone(e),r=[];for(let o of t){let s=o.path.slice(0,-1).reduce((h,m)=>h[m],a),l=o.path.at(-1),c=[...new Set(Array.from(o.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),h=>h[1]||h[2]))],u=l==="secondary"&&c.length===1;s[l]=u?{text:"",entity:c[0]}:"",n?.subscribeMessage&&r.push(ms(n,o,h=>{(u?s[l].text:s[l])!==h&&(s[l]=u?{text:h,entity:c[0]}:h,i())}))}return{config:a,dispose(){for(let o of r)o()}}}var cn=new Map,ii=36e5,hs=24*ii;function Ct(e,t,n=0){let i=cn.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},cn.size>=32&&cn.clear(),cn.set(t,i));let a=l=>{let c=i.formatter.formatToParts(l),u=h=>Number(c.find(m=>m.type===h).value);return Date.UTC(u("year"),u("month")-1,u("day"))},r=a(e)+n*hs;if(i.dates.has(r))return i.dates.get(r);let o=(r-36*ii)/1e3,s=(r+36*ii)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);a(l*1e3)<r?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,s*1e3),s*1e3}var Ea=new WeakMap;function za(e,t,n,i=Date.now()){let a=[...new Set(t)].sort();if(!a.length||a.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let r;try{r=Ct(i,n)}catch{return Promise.resolve(null)}let o=e.connection||e,s=Ea.get(o);s||Ea.set(o,s=new Map);let l=JSON.stringify([e.user?.id,n,r,a]),c=s.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;s.size>=128&&s.delete(s.keys().next().value);let u={at:i,pending:!0},h={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return u.promise=Promise.resolve().then(()=>e.callWS(h)).then(m=>{let p=new Map;for(let y of a){let g=null;for(let f of Array.isArray(m?.[y])?m[y]:[]){let x=new Date(f.start).getTime();x>=r&&x<i&&Number.isFinite(f.change)&&(g=(g??0)+f.change)}p.set(y,g)}return p}).catch(()=>null).finally(()=>{u.pending=!1}),s.set(l,u),u.promise}function ai(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function ut(e){if(!e)return null;let t=ai(e.statistic_ids),n=ai(e.subtract_statistic_ids??[]),i=ai(e.part_statistic_ids??[]),a=e.operation??"sum",r=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(s=>t.includes(s))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(s=>!t.includes(s)):i.length))return null;let o=[...new Set([...t,...n,...i])];return o.length>16?null:{total:t,subtract:n,part:i,operation:a,ids:o,factor:e.negate===!0?-r:r}}function ri(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((o,s)=>o+t.get(s),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let a=i*e.factor;return Number.isFinite(a)?a:null}var Ma=`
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
${st}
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

`;var Et=new WeakMap,Qe={action:"more-info"},We={action:"none"},oi=e=>e===!0||e==="true",fs=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),dn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Na(e,t,n){if(t=String(t??""),!(e._value===t&&e._bold===n)){if(e._value=t,e._bold=n,!n){W(e,t);return}e.replaceChildren(...t.split(/\*\*(.+?)\*\*/g).map((i,a)=>{if(!(a%2))return document.createTextNode(i);let r=v("strong");return r.textContent=i,r}))}}function mt(e,t,n,i,a){let r=i?.tap_action??a;e.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,ne(e,t.hass,t.root.host,n,{...i,tap_action:r||We})}function zt(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:ht(t)?t.entity:t.entity||e.entity,index:n+1}]:[])}function et(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var un={temperature_entity:"room-temperature",humidity_entity:"room-humidity"},gs=Object.keys(un);function ht(e){return gs.find(t=>et(e,un[t]))}function Ta(e,t){return zt(e).find(n=>et(n,un[t]))?.entity}function bs(e,t){let n=zt(e),i=n.filter(h=>Ee(t,h.visibility,h.entity)),a=!!(e.illustration||e.image);function r(h){let m=un[h],p=i.find(g=>et(g,m)),y=p?.entity;return y&&p?.show_state!==!1?{...p,entity:y,label:"",cls:m}:null}let o=r("temperature_entity"),s=a?null:r("humidity_entity"),l=n.some(h=>et(h,"room-temperature")),u=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:u?[u]:[o,s].filter(Boolean),buttons:i.filter(h=>!ht(h))}}function ys(e,t){let n=[];if(e.show_state!==!1&&(e.entity||e.state!=null)){let i=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.variant==="heading"&&!e.title||e.title&&e.title!==i);n.push({...e,label:a?i:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[i,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||oi(a.enabled))&&Ee(t,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function Pa(e,t){let n=e.states[t.entity],i=n?.attributes||{},a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=t.state??(a&&(i.media_title||i.app_name)||Ne(e,t.entity)),o=[a&&(i.media_artist||i.media_series_title),i.source,Ie(e,t.secondary,t.entity).text],s=new Set([String(r).trim().toLowerCase()]),l=o.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let u=c.toLowerCase();return!c||s.has(u)?!1:(s.add(u),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function si(e,t,n,i){let a=t.states[n],r=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,a?.attributes?.icon,a?.attributes?.entity_picture]);r!==e._artKey&&(e._artKey=r,e.replaceChildren(je(t,n,i))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=a)}function xs(e){let t=v("style");t.textContent=Ma;let n=v("ha-card"),i=v("button","surface",n),a=v("div","body",n),r=v("div","header",a),o=v("div","glyph",r),s=v("div","name",r),l=v("span","title-detail",r),c=v("div","metrics",a),u=v("button","detail",a),h=v("div","art",a),m=v("div","art-inner",h),p=v("button","art-trigger",h),y=v("div","badges",r),g=v("div","alert",a),f=v("div","footer",n),x=v("div","commands",f),k=v("div","native",f),E=v("div","progress",n),N=v("span","elapsed",E),S=v("progress","",E),A=v("span","total",E),z={root:e,card:n,surface:i,body:a,header:r,glyph:o,name:s,titleDetail:l,metrics:c,detail:u,artwork:h,artInner:m,artButton:p,badges:y,alert:g,footer:f,commands:x,native:k,progress:E,elapsed:N,bar:S,total:A,rows:new Map,subs:new Map};return e.replaceChildren(t,n),Et.set(e,z),z}function ja(e,t,n,i){let a=Et.get(e);(!a||a.card.parentNode!==e)&&(pn(e),a=xs(e)),a.config=t,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!t.multiline),r.classList.toggle("no-hover",t.hover===!1),r.style.setProperty("--accent",J(t.color));let o=J(t.border_color,"");r.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";oi(t.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",s||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=ce(t),c=ue(n,t,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),fe(r,n,t,l),mt(a.surface,a,t.entity,t,dn(t.entity)?Qe:We),a.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),a}function Ia(e,t,n){let{config:i,hass:a}=e;W(e.name,t),W(e.titleDetail,i.title_detail??""),e.titleDetail.hidden=!i.title_detail,e.glyph.hidden=!n,n&&(si(e.glyph,a,i.entity,{icon:i.icon}),ze(e.glyph,i,a,i.entity)),e.header.hidden=!t&&!n&&e.badges.hidden}function Fa(e,t,n){let{hass:i,config:a}=e;if(n){si(e.artInner,i,a.entity,t);let s=e.artInner.firstChild;n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let r=D(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let o=n?e.body:e.header;return e.badges.parentNode!==o&&o.append(e.badges),!!n}function vs(e){let t=v("div","metric"),n=v("div","label",t),i=v("button","value",t),a=v("span","metric-icon",i),r=e.cls==="room-temperature"?v("span","temperature-reading",i):i,o=v("span","number",r),s=v("span","unit",r),l=v("button","detail",t),c=v("div","inline-commands",t);return{el:t,label:n,value:i,glyph:a,number:o,unit:s,detail:l,inline:c}}function ws(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function La(e,t,n){let i=Math.max(0,Math.min(6,Math.trunc(D(t.decimals)??2)));return{value:n===null?"—":new Intl.NumberFormat(e.locale?.language||e.language,{minimumFractionDigits:i,maximumFractionDigits:i}).format(n),unit:n===null?"":t.unit||""}}function pt(e,t,n,i){let{hass:a}=t,r;n.statistics?r=La(a,n.statistics,ri(ut(n.statistics),i)):r=n.state!=null?ws(n.state,n.unit):qe(a,n.entity,n.attribute,n.precision);let o=n.unit??r.unit,s=o;if(n.cls==="room-temperature"){let u=r.text??n.state;o&&(s=typeof u=="string"&&u.startsWith(r.value)&&u.endsWith(o)?u.slice(r.value.length):" "+o),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}W(e.number,r.value),W(e.unit,s),e.unit.hidden=!s;let l=n.tap_action??(dn(n.entity)?Qe:We);mt(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(dn(n.entity)?Qe:We)},l),e.value.setAttribute("aria-label",[n.label,r.value,o].filter(Boolean).join(" "));let c=Ie(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let u=La(a,n.secondary_statistics,ri(ut(n.secondary_statistics),e.secondaryValid?i:null));c.text=[u.value,u.unit].filter(Boolean).join(" ")}Na(e.detail,c.text,t.config.secondary_bold),e.detail.hidden=!c.text,mt(e.detail,t,c.entity||n.entity,{},c.entity?Qe:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function li(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),W(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(ae(n.icon))),ze(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,pt(e,t,n,null);return}let a=ut(n.statistics),r=ut(n.secondary_statistics);if(!a){e.request=null,pt(e,t,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...a.ids,...r?.ids||[]])];e.secondaryValid=!!r&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=e.secondaryValid?s:a.ids,c=Date.now(),u;try{u=Ct(c,o)}catch{e.request=null,pt(e,t,n,null);return}let h=JSON.stringify([i.user?.id,o,u,l]),m=i.connection||i;if((e.statisticsKey!==h||e.connection!==m)&&(e.statisticsKey=h,e.connection=m,e.changes=null),document.hidden){pt(e,t,n,e.changes);return}let p=za(i,l,o,c);e.request!==p&&(e.request=p,p.then(y=>{if(!(e.request!==p||!e.el.isConnected||Et.get(t.root)!==t)){if(Ct(Date.now(),o)!==u){li(e,t,e.item);return}e.changes=y,pt(e,t,e.item,y)}})),pt(e,t,n,e.changes)}function _s(e){let t=[...e.rows.values()].some(n=>ut(n.item?.statistics));t!==!!e.refreshStatistics&&(t?(e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!document.hidden){for(let n of e.rows.values())n.item.statistics&&li(n,e,n.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics),document.hidden||(e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10))):Ba(e))}function Ba(e){clearTimeout(e.statisticsTimer),e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function Oa(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function qa(e,t){let n=new Set;t.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let o=e.rows.get(r);o||e.rows.set(r,o=vs(i)),Oa(e.metrics,o.el,a),li(o,e,i)});for(let[i,a]of e.rows)n.has(i)||(a.request=null,a.el.remove(),e.rows.delete(i));_s(e),e.metrics.hidden=t.length===0}function ks(e,t){let n=t.type==="select";if(n)return{...Ve(e.root.host),selector:n};let i=v("button","sub"),a=v("span","glyph",i),r=v("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function As(e,t,n){let{hass:i}=t,a=e.el,r=i.states[n.entity],o=n.name??r?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",o||"Commande"),a.title=o,e.selector){e.update(i,n.entity,o,s,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!fs(r.state):oi(n.active),c=n.type==="badge"||et(n,"room-status"),u=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",u),u==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let h=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&h.push(o),!c&&(n.show_state||n.attribute)&&h.push($e(i,n.entity,n)),W(e.caption,h.join(" ")),e.caption.hidden=!h.length,e.glyph.hidden=n.show_icon===!1,si(e.glyph,i,n.entity,{icon:n.icon});let m=l&&r?.attributes?.rgb_color,p=Array.isArray(m)&&m.length===3&&m.every(Number.isFinite)?"rgb("+m.join(",")+")":void 0,y=n.color||p||(l?t.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",J(y)),ze(e.glyph,{...n,color:y,show_background:!c&&n.show_background!==!1},i,n.entity);let g=J(n.icon_outline_color,"");e.glyph.style.webkitTextStroke=g?"1.5px "+g:"";let f=u==="switch"?{action:"toggle"}:dn(n.entity)?Qe:We;mt(a,t,n.entity,n,f),s&&(a.disabled=!0),a.dataset.disabled=String(s),s&&ne(a,i,t.root.host,n.entity,{tap_action:We,hold_action:We,double_tap_action:We})}function Ra(e,t,n){let i=new Set,a=new Map;for(let r of t){let o=n(r,a);if(!o)continue;let s=r.index;i.add(s);let l=e.subs.get(s),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=ks(e,r),e.subs.set(s,l));let u=a.get(o)||0;Oa(o,l.el,u),As(l,e,r),a.set(o,u+1)}for(let[r,o]of e.subs)i.has(r)||(o.el.remove(),e.subs.delete(r));return e.commands.hidden=!a.get(e.commands),e.badges.hidden=!a.get(e.badges),a}function Wa(e,t){let n=e.config,i=t?JSON.stringify([n.entity,n.hide]):"";e.controlKey!==i&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=i,t&&(e.nativeControls=Ht(e.native,{entity:n.entity,controls:"media",hide:n.hide},e.root.host))),e.nativeControls?.update(e.hass),t||(e.native.hidden=!0)}function ci(e,t){let n=e.config,a=t&&n.media_layout==="aligned"&&n.media_progress===!0&&Pa(e.hass,n).active?rn(e.hass.states[n.entity]):null,r=a?.duration!=null?a:null,o=t?null:D(n.progress?.value);e.progress.hidden=!r&&o===null,e.elapsed.hidden=e.total.hidden=!r,r?(W(e.elapsed,Re(r.position)),W(e.total,Re(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",Re(r.position)+" / "+Re(r.duration))):o!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,o)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=J(n.progress?.color,"var(--accent)"),r?.ticking&&!e.tick?e.tick=setInterval(()=>{e.root.host.isConnected?ci(e,!0):(clearInterval(e.tick),e.tick=null)},1e3):!r?.ticking&&e.tick&&(clearInterval(e.tick),e.tick=null)}function Da(e,t,n){let i=ja(e,t,n,"room"),a=bs(t,n),r=Math.max(1,Math.min(6,Math.round(D(t.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),Fa(i,t,a.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0,qa(i,a.metrics);let o=Ie(n,t.secondary,t.entity);Na(i.detail,o.text,t.secondary_bold),i.detail.hidden=!o.text,mt(i.detail,i,o.entity,{},o.entity?Qe:We);let s=t.room_measures_position==="header"&&!a.illustrated&&!o.text&&!a.metrics.some(h=>h.cls==="state");i.metrics.classList.toggle("in-header",s),i.header.classList.toggle("with-metrics",s);let l=Ra(i,a.buttons,h=>h.type==="badge"||et(h,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let u=Math.max(0,c-(s?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+u+"px)":(o.text?180:156)+u+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,Ia(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!a.illustrated&&t.show_icon!==!1),Wa(i,!1),ci(i,!1)}function Va(e,t,n){let i=ja(e,t,n,"panel"),a=t.entity?.startsWith("media_player."),r=!a&&["heading","strip"].includes(t.variant)?t.variant:"classic";i.card.classList.add(r),!a&&r==="classic"&&t.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=t,s;if(a){let p=["expanded","aligned"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(p);let y=Pa(n,t),g=n.states[t.entity]?.attributes.entity_picture,f=p==="classic"||y.active;f?p==="expanded"&&(o={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}}):o={...t,icon:"mdi:speaker",illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!1}};let x=f&&o.illustration?.media_artwork===!0&&typeof g=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(g)&&!/[\x00-\x1f\x7f]/.test(g)?g:"";i.card.classList.toggle("art-tint",!!x),i.card.style.setProperty("--media-image",x?"url("+JSON.stringify(x)+")":"none"),s=[{entity:t.entity,state:y.title,secondary:y.detail,tap_action:t.value_tap_action,slot:1}]}else s=ys(t,n);let l=!!(o.illustration||o.image);Fa(i,o,r!=="strip"&&l),i.artButton.hidden=!0,qa(i,s);let c=zt(t).filter(p=>Ee(n,p.visibility,p.entity)),u=a&&c.find(p=>et(p,"signature-media-open"));u&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=u.index,i.artButton.setAttribute("aria-label",u.name||"Détails"),mt(i.artButton,i,u.entity,u,Qe)):delete i.artButton.dataset.pinIndex,Ra(i,c,(p,y)=>p===u&&!i.artwork.hidden?null:p.type==="badge"?i.badges:(y.get(i.commands)||0)<3?i.commands:null);let h=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",m=r==="classic"||r==="heading"&&!s.some(p=>p.primary);Ia(i,t.title||(m?h:""),!1),Wa(i,a),ci(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function pn(e){let t=Et.get(e);if(t){Et.delete(e),Ba(t);for(let n of t.rows.values())n.request=null;clearInterval(t.tick),t.nativeControls?.dispose()}}var $a=new WeakMap;function Ke(e,t){$a.set(e,t),JSON.stringify(e.data)!==JSON.stringify(t)&&(e.data=structuredClone(t))}function ft(e){return $a.get(e)??{}}var me=(e,t,n={text:{}})=>({fr:e,en:t,selector:n}),ye=(e,t)=>me(e,t,{boolean:{}}),Ce=(e,t,n,i,a=1)=>me(e,t,{number:{mode:"box",...n==null?{}:{min:n},...i==null?{}:{max:i},step:a}}),Mt=(e,t)=>me(e,t,{object:{}}),Lt=(e,t)=>me(e,t,{entity:{}}),tt=(e,t)=>me(e,t,{text:{multiline:!0}}),Ue=(e,t,n)=>({fr:e,en:t,options:n}),Ka={show_name:ye("Afficher le nom","Show name"),show_icon:ye("Afficher l’icône","Show icon"),show_background:ye("Afficher le fond","Show background"),hover:ye("Effet au survol","Hover effect"),state:tt("Valeur personnalisée ou Jinja","Custom value or Jinja"),precision:Ce("Décimales","Decimal places",0,6),fixed_precision:ye("Garder les zéros après la virgule","Keep trailing zeros"),numeric_only:ye("Afficher un tiret si la valeur est indisponible","Use a dash for unavailable readings"),icon_color:me("Couleur de l’icône","Icon color"),background:me("Couleur du fond","Background color"),border_color:me("Couleur de bordure","Border color"),icon_opacity:Ce("Opacité de l’icône","Icon opacity",0,1,.05),icon_opacity_unavailable:Ce("Opacité si indisponible","Unavailable opacity",0,1,.05),opacity:Ce("Opacité","Opacity",0,1,.05),color_background:ye("Teinter le fond","Tint the background"),multiline:ye("Texte sur plusieurs lignes","Wrap text"),secondary_bold:ye("Autoriser le gras dans le texte secondaire","Allow bold secondary text"),value_background:ye("Afficher le fond de la valeur","Show value background"),name_lines:Ce("Lignes du nom","Name lines",1,2),flat_button_padding:Ce("Marge des commandes sans fond (px)","Flat control padding (px)",0,8),subtitle:tt("Libellé secondaire","Subtitle"),presence_indicators:ye("Afficher les avatars et leur point de présence","Show avatars and presence indicators"),commands_only:ye("Afficher uniquement les commandes","Show commands only"),sub_button_columns:Ce("Colonnes de commandes","Control columns",1,12),sub_button_layout:Ue("Disposition des boutons","Button layout",[["inline","En ligne","Inline"],["below","Sous la valeur","Below"],["responsive","Sous la valeur sur petit écran","Below on narrow screens"]]),control_layout:Ue("Disposition des commandes intégrées","Built-in control layout",[["inline","En ligne","Inline"],["stacked","Sous le titre","Below the title"]]),sub_buttons_position:Ue("Ordre des commandes","Control order",[["start","Avant les commandes intégrées","Before built-in controls"],["end","Après les commandes intégrées","After built-in controls"]]),art_align:Ue("Cadrage de l’illustration","Artwork alignment",[["default","Par défaut","Default"],["center","Centrée","Centered"]]),card_only_action:ye("Utiliser l’action de la carte entière","Use only the card action"),progress_max:Ce("Maximum de la progression","Progress maximum",.01,null,"any"),icon_rgb:ye("Reprendre la couleur de la lumière","Use the light color"),icon_rgb_outline:ye("Contour pour les couleurs peu contrastées","Outline low-contrast colors"),text_value_size:Ce("Taille de la valeur textuelle (px)","Text value size (px)",10,32),secondary_swatch_attribute:me("Attribut de couleur du texte secondaire","Secondary color attribute"),secondary_swatch_empty_attribute:me("Attribut signalant l’absence de couleur","Attribute signaling that the color is absent"),title:me("Titre","Title"),title_detail:me("Texte à côté du titre","Text next to title"),title_size:Ue("Taille du titre","Title size",[["standard","Standard","Standard"],["large","Grand adaptatif","Large adaptive"]]),light_entity:me("Lumière (facultative)","Light (optional)",{entity:{filter:[{domain:"light"}]}}),mode_entity:Lt("Entité indiquant le mode actif","Entity indicating the active mode"),mode_state:tt("État du mode calculé en Jinja (facultatif)","Mode state computed with Jinja (optional)"),muted:ye("Masquer le fond du panneau","Hide panel background"),metric_icon:me("Icône de la valeur","Reading icon",{icon:{}}),value_tap_action:me("Appui sur la valeur","Value tap",{ui_action:{}}),header_buttons:Ue("Style des boutons","Button style",[["standard","Pastilles","Pills"],["tiles","Tuiles","Tiles"]]),feedback_entity:Lt("Horodatage du retour visuel","Feedback timestamp"),feedback_seconds:Ce("Durée du retour visuel (s)","Feedback duration (s)",1),feedback_color:me("Couleur du retour visuel","Feedback color"),badge_start:tt("Compteur à gauche","Badge at start"),badge_end:tt("Compteur à droite","Badge at end"),badge_start_color:me("Couleur du compteur à gauche","Start badge color"),badge_end_color:me("Couleur du compteur à droite","End badge color"),group_name:me("Groupe de commandes","Control group"),width:Ce("Largeur (px)","Width (px)",1),active:tt("État actif ou Jinja","Active state or Jinja"),disabled:tt("Désactivation ou Jinja","Disabled state or Jinja"),selection_entity:Lt("Entité indiquant la scène active","Active scene entity"),selection_light:Lt("Lumière associée","Associated light"),light_reading:Ue("Valeur de la lumière","Light reading",[["default","État de la lumière","Light state"],["brightness","Luminosité en %","Brightness percentage"]]),enabled:ye("Activer","Enabled"),range:Mt("Curseur","Slider"),fill:Mt("Remplissage proportionnel","Proportional fill"),color_thresholds:Mt("Seuils de couleur","Color thresholds"),icon_actions:Mt("Actions de l’icône","Icon actions"),hide:Mt("Commandes multimédias masquées","Hidden media controls"),min:Ce("Minimum","Minimum",null,null,"any"),max:Ce("Maximum","Maximum",null,null,"any"),step:Ce("Pas","Step",1e-6,null,"any"),unit:me("Unité","Unit"),label:me("Libellé accessible","Accessible label"),end_value:me("Libellé du dernier cran","Final step label"),reference_entity:Lt("Entité de référence","Reference entity"),value:Ce("Valeur","Value",null,null,"any"),transition:Ue("Transition","Transition",[["smooth","Progressive","Smooth"],["hard","Par paliers","Stepped"]]),threshold_background:ye("Teinter le fond","Tint the background")},di=["show_icon","color","icon_color","icon_opacity","icon_opacity_unavailable"],Ha=["show_name","show_state","state","image_url","hover"],Ss=["attribute","precision","color_thresholds"],mn=["secondary_entity","secondary_text"];function Ua(e,t){switch(e){case"compact":return[...Ha,...di,...Ss,...mn,"icon_rgb","icon_rgb_outline","color_background","name_lines","multiline","secondary_bold","value_background","text_value_size","secondary_swatch_attribute","secondary_swatch_empty_attribute"];case"square":return[...Ha,...di,"color_thresholds",...mn,"art_align","card_only_action","progress_max"];case"thermostat":case"cover":case"humidifier":return["color","icon_color"];case"room":return["image_url","border_color",...!t.illustration&&!t.image?di:["color"]];case"panel":return t.entity?.startsWith("media_player.")?["show_name","image_url","title","color","icon_color","icon_opacity","hover",...mn,"hide"]:["show_name","show_state","state","image_url","hover","color","icon_color","icon_opacity","precision","color_thresholds","title",...["heading","strip"].includes(t.variant)?[]:["title_size"],"title_detail","metric_icon","muted",...mn];case"header":return["show_icon","color","icon_color","icon_opacity","header_buttons"];case"hue":return t.mode==="scene"?[]:t.mode==="brightness"?["color"]:t.mode==="animation"?["show_state","show_icon","color","icon_color"]:["show_state","color","icon_color"];default:return[]}}var Je=`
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
`;var Ga={path:["Destination (vue ou #popup)","Destination (view or #popup)"],variant:["Style","Style"],room_control_columns:["Colonnes de commandes","Control columns"],temperature_entity:["Température","Temperature"],humidity_entity:["Humidité","Humidity"],media_layout:["Lecteur média","Media layout"],information:["Informations","Readings"],media_progress:["Progression de lecture","Playback progress"],mode:["Mode éclairage","Light mode"],palette:["Palette","Palette"],pin:["Protection par code PIN","PIN protection"],reactions:["Réactions","Reactions"],links:["Destinations","Destinations"],addLink:["Ajouter une destination","Add destination"],newLink:["Nouvelle destination","New destination"]},Ja=(e,t,n)=>[e,t,n],hn=(...e)=>e.map(t=>Array.isArray(t)?Ja(...t):Ja(t,t,t)),Ya={media_layout:hn(["classic","Classique","Classic"],["aligned","Aligné","Aligned"],["expanded","Étendu","Expanded"]),mode:hn(["light","Lumière","Light"],["brightness","Luminosité","Brightness"],["scene","Scène","Scene"],["animation","Animation","Animation"])};function Xa(e,t){switch(e){case"room":return["room_control_columns"];case"panel":return t.entity?.startsWith("media_player.")?t.media_layout==="aligned"?["media_layout","media_progress"]:["media_layout"]:[["variant",hn(["classic","Classique","Classic"],["heading","Titre","Heading"],["strip","Bandeau","Strip"])],"information"];case"header":return[["variant",hn(["page","Page","Page"],["section","Section","Section"])]];case"hue":return["mode",...t.mode==="scene"?["palette","selection_entity","selection_light"]:t.mode==="light"?["light_reading"]:[]];default:return[]}}function gt(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,o=>o.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(a/2**(8*o))&255);let r=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let f=0;f<16;f++){let x=o+f*4;s[f]=i[x]<<24|i[x+1]<<16|i[x+2]<<8|i[x+3]}for(let f=16;f<64;f++){let x=s[f-15],k=s[f-2],E=r(x,7)^r(x,18)^x>>>3,N=r(k,17)^r(k,19)^k>>>10;s[f]=s[f-16]+E+s[f-7]+N>>>0}let[l,c,u,h,m,p,y,g]=n;for(let f=0;f<64;f++){let x=r(m,6)^r(m,11)^r(m,25),k=m&p^~m&y,E=g+x+k+t[f]+s[f]>>>0,N=r(l,2)^r(l,13)^r(l,22),S=l&c^l&u^c&u,A=N+S>>>0;g=y,y=p,p=m,m=h+E>>>0,h=u,u=c,c=l,l=E+A>>>0}[l,c,u,h,m,p,y,g].forEach((f,x)=>{n[x]=n[x]+f>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var Cs={en:{enabled:"Protect actions with a PIN",scope:"Protected actions",card:"Whole card",buttons:"Sub-buttons only",sub_buttons:"Sub-buttons (empty for all)",users:"Home Assistant accounts (empty for everyone)",code:"New PIN",save:"Save PIN",replace:"Replace PIN",present:"A PIN is configured.",missing:"Set a PIN to allow protected actions.",invalid:"Use digits only.",button:"Sub-button"},fr:{enabled:"Protéger les actions par un PIN",scope:"Actions à protéger",card:"Toute la carte",buttons:"Sous-boutons uniquement",sub_buttons:"Sous-boutons (vide pour tous)",users:"Comptes Home Assistant (vide pour tout le monde)",code:"Nouveau code PIN",save:"Enregistrer le code",replace:"Remplacer le code",present:"Un code PIN est défini.",missing:"Définissez un code pour autoriser les actions protégées.",invalid:"Utilisez uniquement des chiffres.",button:"Sous-bouton"}};function Es(e,t){let n={...e&&typeof e=="object"?e:{},...t};return!n.code_hash&&/^[0-9]+$/.test(String(n.code??""))&&(n.code_hash=gt(String(n.code))),delete n.code,delete n.new_code,n}function Za(e,t){let n=new Map(e.map(i=>[i.value,i]));for(let i of t)n.has(i)||n.set(i,{value:i,label:i});return[...n.values()]}var Qa=e=>Array.isArray(e)?e.map(String):[],ui=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._input&&this._value?.code_hash!==t?.code_hash&&(this._input.value=""),this._value=t,this._render()}set cardConfig(t){this._cardConfig=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}disconnectedCallback(){this._input&&(this._input.value="")}_build(){let t=document.createElement("ha-form");t.computeLabel=c=>c.label,t.addEventListener("value-changed",c=>{if(c.stopPropagation(),c.target!==t)return;let u={},h=ft(t);for(let m of t.schema){let p=m.name,y=c.detail.value[p]??(m.selector.select?.multiple?[]:h[p]);JSON.stringify(y)!==JSON.stringify(h[p])&&(u[p]=y)}Object.keys(u).length&&this._emit(u)}),this._form=t;let n=document.createElement("label"),i=document.createElement("span"),a=document.createElement("input");a.type="password",a.autocomplete="new-password",a.inputMode="numeric",a.addEventListener("input",()=>this._updateCode()),n.append(i,a);let r=document.createElement("button");r.type="button",r.addEventListener("click",()=>{if(!/^[0-9]+$/.test(a.value))return;let c=gt(a.value);a.value="",this._emit({code_hash:c})});let o=document.createElement("span");o.setAttribute("role","status");let s=document.createElement("div");s.append(n,r,o);let l=document.createElement("style");l.textContent=Je+`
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
    `,this.shadowRoot.append(l,t,s),Object.assign(this,{_controls:s,_input:a,_inputLabel:i,_save:r,_status:o})}_emit(t){this._value=Es(this._value,t),this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._value},bubbles:!0,composed:!0}))}_loadUsers(){let t=this._hass,n=t.user?.id;if(this._connection===t.connection&&this._user===n&&this._admin===t.user?.is_admin||(this._connection=t.connection,this._user=n,this._admin=t.user?.is_admin,this._users=[],!this._admin||!t.callWS))return;let i=t.connection;t.callWS({type:"config/auth/list"}).then(a=>{this._connection!==i||this._user!==n||!this._admin||(this._users=a.filter(r=>r.is_active!==!1&&!r.system_generated).map(r=>({value:r.id,label:r.name||r.id})),this._render())}).catch(()=>{})}_updateCode(){let t=!!(this._value?.code_hash||this._value?.code!=null),n=this._input.value;this._save.disabled=!/^[0-9]+$/.test(n),this._save.textContent=t?this._words.replace:this._words.save,this._status.textContent=n&&this._save.disabled?this._words.invalid:t?this._words.present:this._words.missing}_render(){if(!this.isConnected||!this._hass)return;this._form||this._build();let t=this._form,n=this._value||{},i=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",a=this._words=Cs[i],r=!!this._value&&n.enabled!==!1,o=[{name:"enabled",label:a.enabled,selector:{boolean:{}}}],s={enabled:r};if(r){this._loadUsers();let c=n.scope==="sub_buttons"?"sub_buttons":"card";if(o.push({name:"scope",label:a.scope,selector:{select:{options:[{value:"card",label:a.card},{value:"sub_buttons",label:a.buttons}]}}}),s.scope=c,c==="sub_buttons"){let m=this._cardConfig||{},p=m.type==="custom:signature-thermostat"?m.mode_buttons:m.sub_buttons??m.items,g=(Array.isArray(p)?p:[...p?.main||[],...p?.bottom||[]]).flatMap(f=>f?.buttons??f?.group??[f]).map((f,x)=>{let k=typeof f=="string"?f:f?.entity,E=f?.name||this._hass.states?.[k]?.attributes?.friendly_name||k||a.button;return{value:String(x+1),label:x+1+" · "+E}});s.sub_buttons=Qa(n.sub_buttons),o.push({name:"sub_buttons",label:a.sub_buttons,selector:{select:{multiple:!0,custom_value:!0,options:Za(g,s.sub_buttons)}}})}let u=this._hass.user,h=this._users?.length?this._users:u?.id?[{value:u.id,label:u.name||u.id}]:[];s.users=Qa(n.users),o.push({name:"users",label:a.users,selector:{select:{multiple:!0,custom_value:!0,options:Za(h,s.users)}}})}let l=JSON.stringify(o);l!==this._signature&&(this._signature=l,t.schema=o),Ke(t,s),t.hass=this._hass,this._controls.hidden=!r,r||(this._input.value=""),this._inputLabel.textContent=a.code,this._updateCode()}};customElements.get("signature-pin-editor")||customElements.define("signature-pin-editor",ui);var zs={en:{enabled:"Enable reactions",rule_enabled:"Enable rule",users:"Home Assistant accounts (empty for everyone)",name:"Rule name",trigger:"Trigger",template:"Jinja template",event:"Home Assistant event (administrators)",idle:"Inactivity",event_type:"Event type",event_data:"Event data filter",seconds:"Seconds without interaction",action:"Action",on_change:"Trigger on every change of value",fire_on_load:"Trigger on the first active result",delay:"Delay before the action",return_after:"Return after",return_on_false:"Return when the template becomes inactive",return_mode:"Return destination",previous:"Previous page",custom:"Custom action",return_action:"Return action",add:"Add a rule",remove:"Remove",up:"Move up",down:"Move down",rule:"Rule"},fr:{enabled:"Activer les réactions",rule_enabled:"Activer la règle",users:"Comptes Home Assistant (vide pour tout le monde)",name:"Nom de la règle",trigger:"Déclencheur",template:"Expression Jinja",event:"Événement Home Assistant (administrateurs)",idle:"Inactivité",event_type:"Nom de l’événement",event_data:"Filtre des données de l’événement",seconds:"Secondes sans interaction",action:"Action",on_change:"Déclencher à chaque nouvelle valeur",fire_on_load:"Déclencher dès le premier résultat actif",delay:"Délai avant l’action",return_after:"Revenir après",return_on_false:"Revenir lorsque le template devient inactif",return_mode:"Destination du retour",previous:"Page précédente",custom:"Action personnalisée",return_action:"Action de retour",add:"Ajouter une règle",remove:"Supprimer",up:"Monter",down:"Descendre",rule:"Règle"}},hi=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function Ae(e,t,n){return{name:e,label:t,selector:n}}var er=e=>({select:{options:e}}),tr={ui_action:{default_action:"none"}},pi=e=>({number:{min:e,max:86400,mode:"box",unit_of_measurement:"s"}});function rr(e,t,n){let i=new Map(t.map(a=>[a.value,a]));for(let a of Array.isArray(n)?n:[])i.has(a)||i.set(a,{value:a,label:a});return Ae("users",e.users,{select:{multiple:!0,custom_value:!0,options:[...i.values()]}})}function Ms(e,t,n){let i=[Ae("enabled",t.rule_enabled,{boolean:{}}),Ae("name",t.name,{text:{}}),rr(t,n,e.users),Ae("trigger",t.trigger,er(["template","event","idle"].map(a=>({value:a,label:t[a]}))))];return e.trigger==="template"&&i.push(Ae("template",t.template,{template:{}}),Ae("on_change",t.on_change,{boolean:{}}),Ae("fire_on_load",t.fire_on_load,{boolean:{}})),e.trigger==="event"&&i.push(Ae("event_type",t.event_type,{text:{}}),Ae("event_data",t.event_data,{object:{}})),e.trigger==="idle"&&i.push(Ae("seconds",t.seconds,pi(1))),i.push(Ae("action",t.action,tr),Ae("delay",t.delay,pi(0)),Ae("return_after",t.return_after,pi(0))),e.trigger==="template"&&i.push(Ae("return_on_false",t.return_on_false,{boolean:{}})),(Number(e.return_after)>0||e.return_on_false||e.return_action||e.return_mode==="action")&&(i.push(Ae("return_mode",t.return_mode,er([{value:"previous",label:t.previous},{value:"action",label:t.custom}]))),or(e)==="action"&&i.push(Ae("return_action",t.return_action,tr))),i}function or(e){return e.return_mode==="previous"?"previous":e.return_mode==="action"||e.return_action?"action":"previous"}function nr(e,t,n,i){hi(e.schema,n)||(e.schema=n);let a={};for(let{name:r}of n)i[r]!==void 0&&(a[r]=i[r]);Ke(e,a),e.hass=t}function ir(e){let t=document.createElement("ha-form");return t.computeLabel=n=>n.label,t.addEventListener("value-changed",n=>{if(n.stopPropagation(),n.target!==t||!n.detail?.value)return;let i={},a=ft(t);for(let{name:r}of t.schema){let o=n.detail.value[r];hi(o,a[r])||(i[r]=o)}Object.keys(i).length&&e(i)}),t}function ar(e,t){let n={...e};for(let[i,a]of Object.entries(t))a===void 0||a===""||a===null?delete n[i]:n[i]=a;return n}var mi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._accounts=[]}set value(t){this._value=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}_emit(t){hi(this._value,t)||(this._value=t,this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t},bubbles:!0,composed:!0})))}_rules(){return Array.isArray(this._value?.rules)?this._value.rules:[]}_updateRules(t){this._emit({...this._value,rules:t})}_build(){let t=document.createElement("style");t.textContent=Je,this._global=ir(n=>this._emit(ar(this._value,n))),this._list=document.createElement("div"),this._add=document.createElement("button"),this._add.type="button",this._add.addEventListener("click",()=>{this._updateRules([...this._rules(),{trigger:"template",template:"{{ false }}",action:{action:"none"}}]),this._rows.at(-1).row.open=!0}),this.shadowRoot.append(t,this._global,this._list,this._add)}_createRow(){let t=document.createElement("details"),n=document.createElement("summary"),i={row:t,summary:n};i.form=ir(r=>{let o=[...this._rules()],s=this._rows.indexOf(i);s<0||(o[s]=ar(o[s],r),this._updateRules(o))});let a=document.createElement("div");a.className="tools";for(let r of["up","down","remove"]){let o=document.createElement("button");o.type="button",o.addEventListener("click",()=>{let s=[...this._rules()],l=this._rows.indexOf(i);if(l<0)return;let c=l+(r==="up"?-1:1);r==="remove"?s.splice(l,1):c>=0&&c<s.length&&([s[l],s[c]]=[s[c],s[l]]),this._updateRules(s),r!=="remove"&&(i.row.open=!1,this._rows[c].row.open=!0,this._rows[c].summary.focus())}),a.append(o),i[r]=o}t.append(n,i.form,a),this._list.append(t),this._rows.push(i)}_loadAccounts(){let{user:t,connection:n,callWS:i}=this._hass;this._identity===t?.id&&this._admin===t?.is_admin&&this._connection===n||(Object.assign(this,{_identity:t?.id,_admin:t?.is_admin,_connection:n}),this._accounts=t?.id?[{value:t.id,label:t.name||t.id}]:[],!(!t?.is_admin||!i)&&this._hass.callWS({type:"config/auth/list"}).then(a=>{this._identity!==t.id||this._connection!==n||!this._admin||(this._accounts=a.filter(r=>r.is_active!==!1&&!r.system_generated).map(r=>({value:r.id,label:r.name||r.id})),this._render())}).catch(()=>{}))}_render(){if(!this.isConnected||!this._hass)return;this._global||this._build();let t=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=zs[t],i=!!this._value&&this._value.enabled!==!1,a=[Ae("enabled",n.enabled,{boolean:{}})];if(i&&(this._loadAccounts(),a.push(rr(n,this._accounts,this._value.users))),nr(this._global,this._hass,a,{...this._value,enabled:i}),this._list.hidden=this._add.hidden=!i,this._add.textContent=n.add,!i)return;let r=this._rules();for(;this._rows.length<r.length;)this._createRow();for(;this._rows.length>r.length;)this._rows.pop().row.remove();r.forEach((o,s)=>{let l=o||{},c=this._rows[s];c.summary.textContent=l.name||n.rule+" "+(s+1)+(l.trigger?" · "+(n[l.trigger]||l.trigger):"");for(let u of["up","down","remove"])c[u].textContent=n[u];c.up.disabled=s===0,c.down.disabled=s===r.length-1,nr(c.form,this._hass,Ms(l,n,this._accounts),{...l,enabled:l.enabled!==!1,return_mode:or(l)})})}};customElements.get("signature-reactions-editor")||customElements.define("signature-reactions-editor",mi);var sr=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),bi=e=>!!(e&&typeof e=="object"&&!Array.isArray(e)),gn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),Ls=(e,t)=>Object.hasOwn(e??{},t),fi=e=>e==null||e==="",yi={text:{}},xi={entity:{}},Tt={boolean:{}},gi={ui_action:{}},nt=(e,t,n=1)=>({number:{mode:"box",...e==null?{}:{min:e},...t==null?{}:{max:t},step:n}}),fn=(e,t=!1)=>({choices:e,multiple:t}),re=(e,t,n,i=yi,a={})=>({name:e,fr:t,en:n,selector:i,...a});function bt(e,t,n,i,a){return{id:e,fr:t,en:n,scope:i,fields:a}}var Nt=[],Ns=[["Haut gauche","Top left"],["Milieu gauche","Middle left"],["Bas gauche","Bottom left"],["Haut droite","Top right"],["Milieu droite","Middle right"],["Bas droite","Bottom right"]],lr=[re("enabled","Afficher cet emplacement","Show this slot",Tt,{kind:"slot_enabled"}),re("primary_entity","Entité principale","Primary entity",xi,{key:"primary",kind:"entity_src"}),re("secondary_entity","Entité secondaire","Secondary entity",xi,{key:"secondary",kind:"entity_src"})],cr=[re("name","Nom","Name"),re("icon","Icône","Icon",{icon:{}}),re("color","Couleur","Color"),re("primary_unit","Unité principale","Primary unit"),re("primary_precision","Décimales de la valeur principale","Primary decimals",nt(0,6))],dr=[re("primary_text","Valeur principale en texte ou modèle","Primary text or template",yi,{key:"primary",kind:"text_src"}),re("secondary_text","Valeur secondaire en texte ou modèle","Secondary text or template",yi,{key:"secondary",kind:"text_src"}),re("invert_flow","Inverser le sens du flux","Reverse flow direction",Tt,{fallback:!1}),re("animate","Animer les reflets","Animate reflections",Tt,{fallback:!0}),re("deadband","Seuil minimal d’animation","Animation deadband",nt(0,null,"any")),re("tap_action","Appui sur le bloc","Slot tap action",gi),re("primary_tap_action","Appui sur la valeur principale","Primary tap action",gi),re("secondary_tap_action","Appui sur la valeur secondaire","Secondary tap action",gi)];function Ts(e){switch(e){case"flow":return[bt("appearance","","",Nt,[re("height","Hauteur à trois rangées (px)","Three-row height (px)",nt(280,600))]),...Ns.map(([t,n],i)=>bt("slot"+(i+1),i+1+" · "+t,i+1+" · "+n,["slots",String(i+1)],[...lr,...cr,...dr]))];case"weather":return[bt("main","","",Nt,[re("presentation","Présentation météo","Forecast display",fn([["strip","Bandeau tablette","Tablet strip"],["ribbon","Ruban de prévisions","Forecast ribbon"],["ranges","Plages de température","Temperature ranges"],["summary","Synthèse","Summary"]]),{fallback:"strip"}),re("forecast_type","Période","Forecast type",fn([["auto","Automatique","Automatic"],["daily","Jours","Daily"],["hourly","Heures","Hourly"],["twice_daily","Jour et nuit","Day and night"]]),{auto:"auto"}),re("message_entity","Entité du message (facultatif)","Message entity (optional)",{entity:{domain:["input_text","text","sensor"]}},{when:t=>(t.presentation??"strip")==="strip"})]),bt("appearance","","",Nt,[re("count","Nombre de prévisions","Number of forecasts",nt(1,12)),re("precision","Décimales des prévisions","Forecast decimals",nt(0,1)),re("strip_height","Hauteur du bandeau (px)","Strip height (px)",nt(40,140),{when:t=>(t.presentation??"strip")==="strip"}),re("show_current","Conditions actuelles","Current conditions",fn([["auto","Automatique","Automatic"],["yes","Afficher","Show"],["no","Masquer","Hide"]]),{kind:"tri",when:t=>(t.presentation??"strip")!=="strip"}),re("show_details","Afficher le détail sélectionné","Show selected forecast detail",Tt,{fallback:!0,when:t=>(t.presentation??"strip")!=="strip"})])];case"wind_rose":return[bt("main","","",Nt,[re("speed_entity","Entité de vitesse du vent","Wind speed entity",xi),re("hours","Période initiale","Initial period",fn([["1","1 heure","1 hour"],["24","1 jour","1 day"],["168","1 semaine","1 week"]]),{kind:"numeric_choice",fallback:24})]),bt("appearance","","",Nt,[re("show_period_buttons","Afficher les boutons de période","Show period buttons",Tt,{fallback:!0}),re("max_size","Diamètre maximal (px)","Maximum diameter (px)",nt(120,720))])];default:return[]}}function ur(e,t){return t.reduce((n,i)=>n?.[i],e)}function pr(e,t){return ur(e,t)??{}}function mr(e,t,n){if(!t.length)return n;let[i,...a]=t,r=mr(e?.[i],a,n),o=Array.isArray(e)||typeof i=="number"?[...Array.isArray(e)?e:[]]:{...e};return r===void 0&&!Array.isArray(o)?delete o[i]:o[i]=r,o}function Ps(e,t,n){let i=e[t.key??t.name];switch(t.kind){case"slot_enabled":return n&&i!==!1;case"tri":return i===void 0?"auto":i?"yes":"no";case"entity_src":return gn(i)?i:void 0;case"text_src":return gn(i)?void 0:i;case"numeric_choice":return String(i??t.fallback);default:return i??t.auto??t.fallback}}function hr(e,t){let n={},i=pr(e,t.scope);for(let a of t.fields){if(a.when&&!a.when(e))continue;let r=Ps(i,a,ur(e,t.scope)!=null);r!==void 0&&(n[a.name]=r)}return n}function js(e,t,n){let i=hr(e,t),a={...pr(e,t.scope)},r=!1;for(let s of t.fields){if(s.when&&!s.when(e))continue;let l=s.key??s.name,c=n[s.name];if(sr(i[s.name],c)||!Ls(n,s.name)&&(s.fallback!==void 0||s.auto||["tri","slot_enabled"].includes(s.kind)))continue;let u=c;s.kind==="tri"?u=c==="yes"?!0:c==="no"?!1:void 0:s.kind==="numeric_choice"?u=fi(c)?void 0:Number(c):s.auto&&c===s.auto&&(u=void 0),s.kind==="entity_src"&&!gn(u)&&(u=void 0),!(s.kind==="text_src"&&fi(u)&&gn(a[l]))&&(fi(u)?delete a[l]:a[l]=u,r=!0)}if(!r)return e;bi(a)&&!Object.keys(a).length&&(a=void 0);let o=mr(e,t.scope,a);return t.scope.length&&bi(o[t.scope[0]])&&!Object.keys(o[t.scope[0]]).length&&delete o[t.scope[0]],sr(e,o)?e:o}function Is(e,t){let n=e.selector;return n.choices&&(n={select:{mode:"dropdown",multiple:n.multiple,options:n.choices.map(([i,a,r])=>({value:i,label:t==="fr"?a:r}))}}),{name:e.name,label:e[t],selector:n}}var vi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._value=t,this.render()}get value(){return this._value}set hass(t){this._hass=t,this.render()}connectedCallback(){this.render()}render(){if(!this.isConnected||!this._hass||!this._value)return;let t=(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=_e(this._value);if(this.layout!==n||this.language!==t){this.layout=n,this.language=t,this.groups=[];let i=document.createElement("style");i.textContent=Je,this.shadowRoot.replaceChildren(i);let a=this.hasAttribute("appearance"),r=Ts(n).filter(o=>o.id==="appearance"===a);if(n==="flow"&&!a){let o=document.createElement("section"),s=document.createElement("h3");s.textContent=t==="fr"?"Emplacements":"Slots",o.append(s),this.shadowRoot.append(o);for(let l of r){let c=this.addDetails(o,l[t]);this.addForm({...l,fields:lr},c);let u=this.addDetails(c,t==="fr"?"Apparence":"Appearance");this.addForm({...l,fields:cr},u);let h=this.addDetails(c,t==="fr"?"Options avancées":"Advanced options");this.addForm({...l,fields:dr},h)}}else for(let o of r)this.addForm(o,this.shadowRoot)}for(let i of this.groups)this.refreshSection(i)}addDetails(t,n){let i=document.createElement("details"),a=document.createElement("summary");return a.textContent=n,i.append(a),t.append(i),i}addForm(t,n){let i=n.localName==="details"?n:void 0,a={sec:t,parent:n,details:i};i?.addEventListener("toggle",()=>this.refreshSection(a)),this.groups.push(a)}refreshSection(t){let{sec:n,parent:i,details:a}=t;if(a&&!a.open)return;if(!t.form){let c=document.createElement("ha-form");c.computeLabel=u=>u.label,c.addEventListener("value-changed",u=>{if(u.target!==c||(u.stopPropagation(),!bi(u.detail?.value)))return;let h=js(this._value,n,u.detail.value);h!==this._value&&(this._value=h,this.render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:h},bubbles:!0,composed:!0})))}),i.append(c),t.form=c}let r=t.form,o=n.fields.filter(c=>!c.when||c.when(this._value)),s=o.map(c=>c.name).join("|");s!==t.schemaKey&&(r.schema=o.map(c=>Is(c,this.language)),t.schemaKey=s);let l=hr(this._value,n);r.hass=this._hass,Ke(r,l)}};customElements.get("signature-data-editor")||customElements.define("signature-data-editor",vi);var Ye=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),it=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),yn=e=>typeof e=="string"&&/\{[{%#]/.test(e);function wi(e,t,n){return typeof e.name=="string"&&e.name.trim()&&!yn(e.name)?e.name:t.states?.[e.entity]?.attributes.friendly_name||e.entity||n}var xn=e=>typeof e=="string"&&/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(e),gr=["off","idle","standby","unknown","unavailable"],Fs=[{condition:"state",state_not:gr}];function Si(e){return e?.length?Ye(e,Fs)?"active":Ye(e,[{condition:"state",state:"on"}])?"on":Ye(e,[{condition:"state",state:"playing"}])?"playing":"custom":"always"}function br(e){return e.illustration!==void 0?"illustration":"image"}function vn(e,t){switch(t){case"alert_badge":return e.alert_manager!==!1&&e.alert_manager?.show_badge!==!1;case"image_url":{let n=e[br(e)];return it(n)?n.image:n}case"secondary_text":return it(e.secondary)?e.secondary.text:xn(e.secondary)?void 0:e.secondary;case"secondary_entity":return xn(e.secondary)?e.secondary:e.secondary?.entity;case"destination_mode":return e.tap_action&&e.tap_action.action!=="navigate"?"action":"navigate";case"path":return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0;case"temperature_entity":case"humidity_entity":return Ta(e,t);case"show_state":return e.show_state??(ht(e)?!0:void 0);case"variant":return e.variant??(_e(e)==="header"?"page":"classic");case"media_layout":return e.media_layout??"classic";case"mode":return e.mode??"light";case"threshold_background":return e.background!==!1;case"transition":return e.transition??"smooth";case"header_buttons":case"title_size":return e[t]??"standard";case"control_layout":case"sub_button_layout":return e[t]??"inline";case"art_align":case"light_reading":return e[t]??"default";case"visibility_preset":return Si(e.visibility);case"square_mode":return e.controls==="measure"?"measure":"default";case"controls":return e.controls===!1?"none":e.controls??"auto";case"type":case"compact_mode":return e[t]??"default";case"value_style":return e[t]??"text";case"control":return e[t]??"auto";default:return e[t]}}function Me(e,t,n){n==null||n===""?delete e[t]:e[t]=n}function Bs(e,t,n){if(Ye(vn(e,t),n))return e;let i={...e};switch(t){case"alert_badge":{n===!0&&e.alert_manager===!1?delete i.alert_manager:i.alert_manager={...it(e.alert_manager)?e.alert_manager:{},show_badge:n};break}case"image_url":{let a=br(e);it(e[a])?(i[a]={...e[a]},Me(i[a],"image",n)):Me(i,a,n);break}case"destination_mode":n==="action"?i.tap_action={action:"more-info"}:delete i.tap_action;break;case"path":n?i.tap_action={...e.tap_action,action:"navigate",navigation_path:n}:delete i.tap_action;break;case"secondary_entity":case"secondary_text":{if(!it(e.secondary)&&t==="secondary_text"&&!xn(e.secondary))Me(i,"secondary",n);else{let a=it(e.secondary)?{...e.secondary}:{};xn(e.secondary)?a.entity=e.secondary:e.secondary!=null&&!it(e.secondary)&&(a.text=e.secondary),Me(a,t.slice(10),n),Object.keys(a).length?i.secondary=a:delete i.secondary}break}case"temperature_entity":case"humidity_entity":{let a=e.sub_buttons??[],r=a.findIndex(s=>ht(s)===t),o=r<0?{css_class:t==="temperature_entity"?"room-temperature":"room-humidity"}:{...a[r]};Me(o,"entity",n),i.sub_buttons=[...a],r>=0?i.sub_buttons[r]=o:n&&i.sub_buttons.push(o);break}case"threshold_background":Me(i,"background",n===!1?!1:void 0);break;case"title_size":Me(i,t,n==="large"?n:void 0);break;case"controls":Me(i,t,n==="auto"?void 0:n==="none"?!1:n);break;case"square_mode":Me(i,"controls",n==="measure"?"measure":void 0);break;case"visibility_preset":n==="always"?delete i.visibility:n==="active"?i.visibility=[{condition:"state",state_not:[...gr]}]:(n==="on"||n==="playing")&&(i.visibility=[{condition:"state",state:n}]);break;default:Me(i,t,n)}return i}var Ge={...Ga,destination_mode:["Comportement du bouton","Button behavior"],presentation:["Présentation","Presentation"],entity:["Entité","Entity"],automation_entity:["Entité du mode automatique","Automatic mode entity"],name:["Nom","Name"],icon:["Icône","Icon"],alert_badge:["Afficher le badge d’alerte","Show alert badge"],hide_empty:["Masquer le carrousel vide","Hide empty carousel"],secondary_text:["Texte secondaire personnalisé","Custom secondary text"],secondary_entity:["Entité secondaire","Secondary entity"],image_url:["URL de l’illustration","Artwork URL"],compact_mode:["Disposition","Arrangement"],controls:["Commandes","Controls"],value_style:["Style de la valeur","Value style"],square_mode:["Disposition","Arrangement"],auto_height:["Hauteur automatique","Automatic height"],color:["Couleur","Color"],control:["Bouton dans la tuile","Inline button"],activity_visibility:["Visibilité","Visibility"],attribute:["Attribut (facultatif)","Attribute (optional)"],visibility_preset:["Afficher cette activité","Show this activity"],type:["Type de sous-bouton","Sub-button type"],show_state:["Afficher l’état","Show state"],tap_action:["Appui","Tap"],hold_action:["Appui long","Hold"],double_tap_action:["Double appui","Double tap"],actions:["Actions","Actions"],appearance:["Apparence","Appearance"],advanced:["Options avancées","Advanced options"],measurements:["Mesures","Measurements"],items:["Activités","Activities"],sub_buttons:["Sous-boutons","Sub-buttons"],addItem:["Ajouter une activité","Add activity"],addSub:["Ajouter un sous-bouton","Add sub-button"],newItem:["Nouvelle activité","New activity"],newSub:["Nouveau sous-bouton","New sub-button"],remove:["Supprimer","Remove"],up:["Monter","Move up"],down:["Descendre","Move down"],mode_buttons:["Boutons de mode","Mode buttons"],addMode:["Ajouter un mode","Add mode"],newMode:["Nouveau mode","New mode"],mode_value:["État correspondant à ce mode","State matching this mode"],mode_badge:["Badge Auto / Manuel","Auto / Manual badge"],state:["État","State"]},Os={thermostat:["Thermostat","Thermostat"],cover:["Volet","Cover"],humidifier:["Humidificateur","Humidifier"],weather:["Entité météo","Weather entity"],wind_rose:["Entité de direction du vent","Wind direction entity"]},yr={...Ya,destination_mode:[["navigate","Ouvrir une destination","Open a destination"],["action","Exécuter une action","Perform an action"]],controls:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["toggle","Interrupteur","Switch"],["number","Nombre","Number"],["cover","Volet","Cover"],["climate","Thermostat","Thermostat"],["humidity","Consigne d’humidité","Target humidity"],["media","Lecteur multimédia","Media player"],["select","Liste","Select"]],compact_mode:[["default","Standard","Standard"],["value","Valeur en grand","Large value"]],value_style:[["text","Texte","Text"],["button","Bouton","Button"]],square_mode:[["default","Standard","Standard"],["measure","Mesure","Measurement"]],control:[["auto","Automatique","Automatic"],["none","Aucune","None"],["power","Marche / arrêt","Power"],["play_pause","Lecture / pause","Play / pause"],["volume","Volume","Volume"]],visibility_preset:[["always","Toujours","Always"],["active","Quand elle est active","When active"],["on","Quand elle est allumée","When on"],["playing","Pendant la lecture","While playing"]],type:[["default","Standard","Standard"],["switch","Interrupteur","Switch"]]};function _i(e,t,n){let i=Ka[e],a=n??yr[e]??i?.options,r;return a?r={select:{mode:"dropdown",options:a.map(([o,s,l])=>({value:o,label:t?l:s}))}}:i?.selector?r=i.selector:e==="text"?r={text:{multiline:!0}}:e==="path"?r={navigation:{}}:e==="entity"||e.endsWith("_entity")?r={entity:{}}:e==="room_control_columns"?r={number:{mode:"box",min:1,max:6,step:1}}:["information","palette"].includes(e)?r={object:{}}:e==="icon"?r={icon:{}}:["alert_badge","hide_empty","auto_height","show_state","media_progress"].includes(e)?r={boolean:{}}:e.endsWith("_action")?r={ui_action:{}}:r={text:{}},{name:e,label:Ge[e]?.[t]??(t?i?.en:i?.fr)??e,selector:r}}var ki=e=>typeof e=="string"?{entity:e}:e||{},yt=["tap_action","hold_action","double_tap_action"],qs=new Set(["show_background","hover","value_background","enabled"]);function fr(e,t){let n=vn(e,t);if(n!==void 0)return n;let i=_e(e);return t==="show_name"?i?!0:!!e.name:t==="show_icon"?i==="square"?!(e.illustration||e.image):void 0:t==="show_state"&&["compact","square","panel"].includes(i)||qs.has(t)?!0:void 0}var bn;function Rs(){return customElements.get("ha-form")?Promise.resolve():(bn||(bn=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement(),!customElements.get("ha-form"))throw new Error("Home Assistant form unavailable")})().finally(()=>{bn=void 0})),bn)}var Ai;function Ws(){return customElements.get("ha-card-conditions-editor")?Promise.resolve():(Ai??=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"conditional",conditions:[],card:{type:"markdown",content:""}})).constructor.getConfigElement(),!customElements.get("ha-card-conditions-editor"))throw new Error("Conditions editor unavailable")})().finally(()=>{Ai=void 0}),Ai)}var Ci=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._forms=[]}setConfig(t){Ye(this._config,t)||(this._draft=void 0,this._rangeDraft=void 0),this._config=t,this._render()}set hass(t){let n=(t?.language||t?.locale?.language||"en").startsWith("fr")?0:1;if(this._hass=t,n!==this._language&&(this._structure=void 0),this._language=n,!this._structure)this._render();else{for(let{form:i}of this._forms)i.hass=t;this._custom?.forEach(({element:i})=>{i.hass=t}),this._conditionEditors?.forEach(({editor:i})=>{i.hass=t})}}connectedCallback(){this._loadError=!1,this._render()}_loadForm(){this._loading||this._loadError||(this._loading=!0,Rs().then(()=>{this._loading=!1,this._render()},()=>{if(this._loading=!1,this._loadError=!0,!this.isConnected)return;let t=document.createElement("p");t.setAttribute("role","alert"),t.textContent=this._language?"The Home Assistant form could not be loaded.":"Le formulaire Home Assistant n’a pas pu être chargé.",this.shadowRoot.replaceChildren(t),this._button(this.shadowRoot,this._language?"Retry":"Réessayer",()=>{this._loadError=!1,this._render()})}))}_emit(t){Ye(this._config,t)||(this._config=t,this._render(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0})))}_details(t,n,i,a){let r=document.createElement("details");r.dataset.key=i,r.open=this._open.has(i);let o=document.createElement("summary");if(a){let s=document.createElement("ha-icon");s.icon=a,s.setAttribute("aria-hidden","true"),o.append(s)}return o.append(n),r.append(o),t.append(r),r}_form(t,n,i,a,r={}){let o=document.createElement("ha-form");o.hass=this._hass,o.schema=n.map(c=>Array.isArray(c)?_i(c[0],this._language,c[1]):_i(c,this._language));let s=i(),l=_t[_e(s)];for(let c of o.schema)c.name==="entity"&&l&&(c.selector={entity:{filter:[{domain:l}]}}),c.selector.icon&&yn(s[c.name])&&(c.selector={text:{multiline:!0}});o.computeLabel=c=>r[c.name]??c.label,o.addEventListener("value-changed",c=>{if(c.stopPropagation(),c.target!==o||!c.detail?.value)return;let u=i(),h=u;for(let{name:m}of o.schema){let p=fr(u,m),y=c.detail.value[m];y===void 0&&(p===void 0||!Object.hasOwn(ft(o),m))||p==null&&(y===""||y===!1)||Ye(p,y)||(h=Bs(h,m,y))}h!==u&&a(h)}),this._forms.push({form:o,read:i}),t.append(o)}_nested(t,n,i,a,r,o){let s=this._details(t,_i(n,this._language).label,i+n),l=()=>a()[n]||{},c=u=>{let h={...a()};Me(h,n,Object.keys(u).length?u:void 0),r(h)};if(n==="range"){let u=()=>this._rangeDraft??l();this._form(s,o,u,h=>{let m=!!h.entity;try{Ot({...a(),range:h})}catch{m=!1}m?(this._rangeDraft=void 0,c(h)):(this._rangeDraft=h,this._render())}),this._button(s,Ge.remove[this._language],()=>{this._rangeDraft=void 0,c({}),this._render()})}else this._form(s,o,l,c);return{group:s,get:l,update:c}}_thresholds(t,n,i,a){let{group:r,get:o,update:s}=this._nested(t,"color_thresholds",n,i,a,["enabled","entity","transition","threshold_background"]),l=()=>Array.isArray(o().values)?o().values:[],c=u=>{this._structure=void 0,s({...o(),values:u})};for(let[u,h]of l().entries()){let m=this._details(r,String(h.value??u+1),n+"threshold"+u);this._form(m,["value","color"],()=>l()[u],p=>s({...o(),values:l().map((y,g)=>g===u?p:y)})),this._button(m,Ge.remove[this._language],()=>c(l().filter((p,y)=>y!==u)),{icon:"mdi:delete-outline"})}this._button(r,this._language?"Add threshold":"Ajouter un seuil",()=>{let u=l().length;c([...l(),{}]);let h=this.shadowRoot.querySelector('details[data-key="'+n+"threshold"+u+'"]');h&&(h.open=!0)})}_button(t,n,i,{icon:a,disabled:r}={}){let o=document.createElement("button");if(o.type="button",o.disabled=!!r,o.title=n,a){o.setAttribute("aria-label",n);let s=document.createElement("ha-icon");s.icon=a,o.append(s)}else o.textContent=n;o.addEventListener("click",i),t.append(o)}_roomMeasurements(t,n,i,a){let r=l=>Ge[l][this._language],o=document.createElement("section"),s=document.createElement("h3");s.textContent=r("measurements"),o.append(s),t.append(o);for(let l of["temperature_entity","humidity_entity"]){let c=document.createElement("div");o.append(c),this._form(c,[l],n,i);let u=[...a].filter(([,m])=>m===l);if(!u.length)continue;let h=this._details(c,r(l)+" · "+r("appearance"),l);for(let[m]of u){let p=()=>ki(this._config.sub_buttons[m]),y=p(),g=u.length===1?h:this._details(h,wi(y,this._hass,r(l)),l+m),f=x=>{let k=[...this._config.sub_buttons];k[m]=x,i({...this._config,sub_buttons:k})};this._form(g,["show_state","icon"],p,f),this._form(this._details(g,r("actions"),l+m+"actions"),yt,p,f)}}}_visibility(t,n,i,a,r=!1){let o=this._details(t,Ge.activity_visibility[this._language],n+"visibility");r&&Si(i().visibility)!=="custom"&&this._form(o,["visibility_preset"],i,a);let s=!1,l=async()=>{if(!o.open||s)return;s=!0;try{await Ws()}catch{if(o.isConnected){let u=document.createElement("p");u.textContent=this._language?"The conditions editor is unavailable.":"L’éditeur de conditions est indisponible.",o.append(u)}return}if(!o.isConnected)return;let c=document.createElement("ha-card-conditions-editor");c.addEventListener("value-changed",u=>{if(u.target!==c||!Array.isArray(u.detail?.value))return;u.stopPropagation();let h={...i()},m=h.visibility,p=[...u.detail.value];for(let[y,g]of(Array.isArray(m)?m:[m]).entries())g?.condition==="template"&&p.splice(y,0,g);Me(h,"visibility",p.length?p:void 0),a(h)}),o.append(c),this._conditionEditors.push({editor:c,read:i}),this._refreshConditions()};o.addEventListener("toggle",l),l()}_refreshConditions(){for(let{editor:t,read:n}of this._conditionEditors??[]){t.hass=this._hass;let i=n().visibility??n().conditions,a=(Array.isArray(i)?i:i?[i]:[]).filter(r=>r?.condition!=="template");Ye(t.conditions,a)||(t.conditions=structuredClone(a))}}_list(t,n,i){let a=n==="items"&&_e(this._config)==="navigation",r=n==="items"&&!a,o=n==="mode_buttons",s=this._config[n]||[];if(!Array.isArray(s))return;let l=m=>Ge[m][this._language],c=o?this._details(t,l(n),n):document.createElement("section");if(o)this._form(c,["mode_entity","mode_state"],()=>this._config,m=>this._emit(m));else{let m=document.createElement("h3");m.textContent=l(a?"links":n),c.append(m),t.append(c)}let u=r&&this._draft,h=Array.from({length:s.length+ +!!u},(m,p)=>p).filter(m=>!i.has(m));for(let[m,p]of h.entries()){let y=p>=s.length,g=()=>ki(y?this._draft:this._config[n]?.[p]),f=g(),x=l(o?"newMode":a?"newLink":r?"newItem":"newSub"),k=this._details(c,wi(f,this._hass,x),n+p);k.firstElementChild.dataset.row=String(p),y&&(k.open=!0);let E=A=>{if(r&&!A.entity){y&&(this._draft=A,this._render());return}let z=[...this._config[n]||[]];z[p]=A,y&&(this._draft=void 0),this._emit({...this._config,[n]:z})};if(o)this._form(k,["name","state","tap_action"],g,E,{state:l("mode_value")});else{let A=_e(this._config),z={compact:[["switch","Interrupteur","Switch"],["mode_badge","Badge de mode","Mode badge"],["select","Liste","Select"]],square:[["switch","Interrupteur","Switch"],["badge","Badge","Badge"]],header:[["metric","Mesure","Reading"],["select","Liste","Select"]],room:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]],panel:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]]},d=a?["destination_mode",...vn(f,"destination_mode")==="navigate"?["path"]:[],"entity"]:r?["entity","control"]:["entity",["type",[yr.type[0],...z[A]||[]]],"show_state"];this._form(k,d,g,E);let C=this._details(k,l("appearance"),n+p+"appearance");(a||r)&&this._form(C,r?["name","icon","image_url","secondary_text"]:["name","icon"],g,E),r&&this._visibility(k,n+p,g,E,!0),!a&&!r&&(this._form(C,["name","icon","show_name","show_icon","show_background","color","icon_color","background",...["compact","header"].includes(A)?["opacity"]:[],"attribute","precision","fixed_precision","numeric_only",...A==="header"?["badge_start","badge_end","badge_start_color","badge_end_color","feedback_entity","feedback_seconds","feedback_color"]:[],...A==="compact"?["group_name","image_url","width","subtitle","border_color"]:[],...A==="panel"?["active","disabled"]:[]],g,E),this._thresholds(C,n+p,g,E),this._visibility(k,n+p,g,E)),this._form(this._details(k,l("actions"),n+p+"actions"),a&&vn(f,"destination_mode")==="navigate"?yt.slice(1):yt,g,E)}let N=document.createElement("div");N.className="tools",k.append(N);let S=A=>{if(y){this._draft=void 0,this._render();return}let z=[...this._config[n]];if(A){let d=h[m+A];[z[p],z[d]]=[z[d],z[p]]}else z.splice(p,1);this._structure=void 0,this._emit({...this._config,[n]:z})};y||(this._button(N,l("up"),()=>S(-1),{icon:"mdi:arrow-up",disabled:m===0}),this._button(N,l("down"),()=>S(1),{icon:"mdi:arrow-down",disabled:m===h.length-1})),this._button(N,l("remove"),()=>S(0),{icon:"mdi:delete-outline"})}this._button(c,l(o?"addMode":a?"addLink":r?"addItem":"addSub"),()=>{if(r)this._draft={},this._render();else{let m=[...this._config[n]||[],{}];this._emit({...this._config,[n]:m});let p=this.shadowRoot.querySelector('summary[data-row="'+(m.length-1)+'"]');p&&(p.parentElement.open=!0,p.focus())}},{disabled:!!u})}_component(t,n,i){let a=document.createElement(n);return a.addEventListener("value-changed",r=>{if(r.target!==a)return;if(r.stopPropagation(),!i){this._emit(r.detail.value);return}let o={...this._config};Me(o,i,r.detail.value),this._emit(o)}),this._custom.push({element:a,option:i}),t.append(a),a}_render(){if(!this._config||!this._hass||!this.isConnected)return;if(!customElements.get("ha-form")){this._loadForm();return}let t=this._config,n=_e(t),i=n==="activities",a=n==="navigation",r=n==="thermostat",o=r?"mode_buttons":i||a?"items":"sub_buttons",s=["weather","wind_rose","flow"].includes(n);i||(this._draft=void 0);let l=t[o],c=new Map;if(n==="room"&&Array.isArray(l))for(let x of zt(t)){let k=ht(x);k&&c.set(x.index-1,k)}let u=x=>i&&Si(x?.visibility)==="custom",h=Ua(n,t),m=["compact","header","panel","thermostat","cover","humidifier"].includes(n)||t.pin!=null,p=["header","navigation"].includes(n)||t.reactions!=null,y=JSON.stringify([this._language,n,t.mode,h,m,p,n==="header"&&!!t.entity,t.media_layout,t.entity?.startsWith("media_player."),t.color_thresholds?.values?.length,yn(t.icon),Array.isArray(l)?l.map((x,k)=>[u(x),a&&!!x?.tap_action&&x.tap_action.action!=="navigate",yn(x?.icon),x?.color_thresholds?.values?.length,c.get(k)]):typeof l,this._draft&&u(this._draft)]),g=()=>this._config,f=x=>this._emit(x);if(this._structure!==y){this._open=new Set([...this.shadowRoot.querySelectorAll("details[open]")].map(w=>w.dataset.key)),this._structure=y,this._forms=[],this._custom=[],this._conditionEditors=[];let x=document.createElement("style");x.textContent=Je;let k=document.createElement("div");this.shadowRoot.replaceChildren(x,k);let E=w=>Ge[w][this._language],N=[];!i&&!a&&n!=="flow"&&(n!=="header"||t.entity)&&N.push("entity"),n==="header"&&N.push("name"),(n==="thermostat"||n==="cover")&&N.push("automation_entity"),n==="humidifier"&&N.push("light_entity"),n==="compact"&&N.push("compact_mode","controls"),n==="square"&&N.push("square_mode");let S=Xa(n,t);n!=="room"&&N.push(...S),N.length&&this._form(k,N,g,f,{entity:Os[n]?.[this._language]}),n==="room"&&this._roomMeasurements(k,g,f,c),s&&this._component(k,"signature-data-editor"),!s&&!["thermostat","cover","humidifier"].includes(n)&&(n!=="hue"||t.mode==="animation")&&this._list(k,o,c);let z=document.createElement("div");z.className="editor-options",k.append(z),r&&this._list(z,o,c);let d=this._details(z,E("appearance"),"appearance","mdi:palette-outline"),C=n==="header"?[]:["name"];!s&&!i&&!a&&!(n==="hue"&&t.mode==="scene")&&C.push("icon"),n==="cover"&&C.push("subtitle");let b=[...C,...h.filter(w=>w!=="color_thresholds")];n==="room"&&b.push(...S),n==="compact"&&b.push("value_style"),n==="square"&&b.push("auto_height"),this._form(d,b,g,f,{name:this._language?"Display name (optional)":"Nom affiché (facultatif)"}),h.includes("color_thresholds")&&this._thresholds(d,n,g,f),s&&this._component(d,"signature-data-editor").setAttribute("appearance","");let T=this._details(z,E("advanced"),"advanced","mdi:tune-variant");if(this._form(T,i?["hide_empty","alert_badge"]:["alert_badge"],g,f),!i&&!a&&this._form(this._details(T,E("actions"),"actions"),n==="panel"?[...yt,"value_tap_action"]:yt,g,f),(n==="thermostat"||n==="cover")&&this._nested(T,"mode_badge",n,g,f,["state","tap_action"]),n==="compact"){let w=this._details(T,E("controls"),"compact-controls");this._form(w,["commands_only","presence_indicators","control_layout","sub_button_layout","sub_button_columns","sub_buttons_position","flat_button_padding"],g,f),this._nested(w,"range",n,g,f,["entity","min","max","step","unit","label","end_value","color"]),this._nested(w,"fill",n,g,f,["enabled","reference_entity","max"]),this._nested(w,"icon_actions",n,g,f,["label",...yt])}for(let w of[...m?["pin"]:[],...p?["reactions"]:[]]){let L=this._details(T,E(w),w),M=()=>{!L.open||L.children.length>1||(this._component(L,"signature-"+w+"-editor",w),this._refreshCustom())};L.addEventListener("toggle",M),M()}}for(let{form:x,read:k}of this._forms){let E={},N=k();for(let{name:S}of x.schema){let A=fr(N,S);A!==void 0&&(E[S]=A)}Ke(x,E)}this._refreshCustom(),this._refreshConditions();for(let x of this.shadowRoot.querySelectorAll("summary[data-row]")){let k=ki(l?.[Number(x.dataset.row)]||this._draft);x.textContent=wi(k,this._hass,Ge[r?"newMode":a?"newLink":i?"newItem":"newSub"][this._language]),x.title=x.textContent}}_refreshCustom(){this._custom?.forEach(({element:t,option:n})=>{t.hass=this._hass,n&&(t.cardConfig=this._config),t.value=n?this._config[n]:this._config})}};customElements.get("signature-card-editor")||customElements.define("signature-card-editor",Ci);var xr=`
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
${st}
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

`;var wn=new WeakMap,Ei=new WeakMap,vr={action:"none"},wr={action:"more-info"};function Ds(e,t,n,i){let a=Number(e??t);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):t}function Vs(e){return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0}function $s(e,t){let n=new URL(t),i=o=>o.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[o,s]of e.entries()){let l=Vs(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return o;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=o)}return r}function Mi(e){return((_e(e)==="navigation"?e.items:e.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?wr:vr)}))}function Hs(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function zi(e){let{page:t,card:n}=e;if(!t)return;let i=0,a=e.floating?n.getBoundingClientRect().height:0;if(a){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=t.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,a+o+12-l)}let r=Ei.get(t);if(!r&&i){let o=v("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:o,bars:new Map},Ei.set(t,r)}if(r){if(i?r.bars.set(e,i):r.bars.delete(e),!r.bars.size){r.spacer.remove(),Ei.delete(t);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==t&&t.append(r.spacer)}}function _r(e){if(!e.visible)return;let t=$s(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let a=e.rows[i.index].control;n===t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function Ks(e){let t=()=>_r(e),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,t);let{panel:i,page:a}=Hs(e.root.host);e.page=a;let r=()=>{if(i){let o=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",o.left+"px"),e.card.style.setProperty("--panel-width",o.width+"px")}zi(e)};e.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,t);a&&window.removeEventListener("resize",r),e.floating=!1,zi(e)},i&&(r(),e.observer=new ResizeObserver(r),e.observer.observe(i),a&&(e.observer.observe(e.card),window.addEventListener("resize",r)))}function Us(e,t,n){let i=v("style");i.textContent=xr;let a=t==="navigation",r=v("ha-card",a?"structure-nav":"structure-header"),o=v(a?"nav":"div",a?"":n,r),s={root:e,card:r,frame:o,rows:[],rules:new Map,layout:t,variant:n};if(!a){let l=v(n==="section"?"h2":"h1","heading",o);s.heading=v("button","",l),s.headingArt=v("span","glyph",s.heading),s.headingText=v("span","label",s.heading),s.headingAlert=v("span","status",s.heading)}return s.group=v("div","group",o),a&&(s.empty=v("span","empty",o)),e.replaceChildren(i,r),wn.set(e,s),a&&Ks(s),s}function Js(e){let t=v("button","item",e.group),n=v("span","glyph",t),i=v("span","caption",t),a=v("span","status",t);return{control:t,art:n,caption:i,badge:a}}function Gs(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=Ve(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function kr(e,t,n,i){let a=t.states?.[n],r=i.icon??a?.attributes?.icon,o=i.show_icon!==!1&&!!(r||n);e.hidden=!o,o&&((e._icon!==r||e._entity!==n||!e.firstChild)&&(e._icon=r,e._entity=n,e.replaceChildren(r?ae(r):je(t,n,{}))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=a))}function Ar(e,t,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&ue(t,{alert_manager:n},a);e.hidden=!r,!r&&e.firstChild&&e.replaceChildren(),r&&e.replaceChildren(r)}function Ys(e,t,n,i,a){let{hass:r,root:o,config:s}=e,l=n.entity,c=r.states?.[l],u=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";Gs(e,t,u),t.item=n,t.control.dataset.pinIndex=String(a+1);let h=t.selector?.el||t.control;h.dataset.classes=n.css_class||"",n.feedback_color?h.style.setProperty("--feedback-color",J(n.feedback_color)):h.style.removeProperty("--feedback-color");for(let f of["start","end"]){let x=n["badge_"+f];x!==void 0&&String(x).trim()?h.setAttribute("data-badge-"+f,String(x).trim()):h.removeAttribute("data-badge-"+f),h.style.setProperty("--badge-"+f,J(n["badge_"+f+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let f=Date.parse(r.states?.[n.feedback_entity]?.state),x=f+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let k=Number.isFinite(f)&&f<=Date.now()&&x>0;h.toggleAttribute("data-feedback",k),k&&(t.feedbackTimer=setTimeout(()=>h.removeAttribute("data-feedback"),x))}else h.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let m=n.name??c?.attributes?.friendly_name??"",p=n.show_state||n.attribute||u?$e(r,l,n):"",y=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?m:"",p].filter(Boolean).join(" · ");W(t.caption,y),t.caption.hidden=!y;let g=[m||(i?n.tap_action?.navigation_path:l)||"",p].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",g),t.control.title=g,kr(t.art,r,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),u&&t.selector.update(r,l,g),!i){ze(t.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let f=n.color_thresholds?t.art.style.color:J(n.background||n.color,"");h.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:f?`color-mix(in srgb, ${f} 16%, var(--surface))`:"",h.style.opacity=n.opacity==null?"":String(Ds(n.opacity,1,0,1))}u||(ne(t.control,r,o.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),Ar(t.badge,r,kt(s.alert_manager,n.alert_manager),l)}function Xs(e,t){if(e.connection!==e.hass.connection){for(let r of e.rules.values())r.release();e.rules.clear(),e.connection=e.hass.connection}let n=new Map;function i(r,o){if(!r||r.enabled===!1)return;if(!at(r)){if(Array.isArray(r.conditions))for(let u of r.conditions)i(u,o);return}let s=rt(r,o),l=JSON.stringify(s);if(n.set(r,l),e.rules.has(l)||!e.connection?.subscribeMessage)return;let c={active:!0,release(){this.active=!1,this.stop?.()}};e.rules.set(l,c),Promise.resolve(e.connection.subscribeMessage(u=>{!c.active||u.result===c.result||(c.result=u.result,queueMicrotask(()=>{c.active&&e.root.host.isConnected&&Sr(e)}))},{type:"subscribe_condition",condition:s})).then(u=>{c.active?c.stop=u:u()}).catch(()=>{})}for(let r of t)if(Array.isArray(r.visibility))for(let o of r.visibility)i(o,r.entity);let a=new Set(n.values());for(let[r,o]of e.rules)a.has(r)||(o.release(),e.rules.delete(r));return n}function Sr(e){let{hass:t,config:n,card:i}=e,a=e.layout==="navigation";e.itemsConfig!==n&&(e.items=Mi(n),e.itemsConfig=n);let r=e.items,o=Xs(e,r),s=[];for(r.forEach((l,c)=>{let u=e.rows[c]??(e.rows[c]=Js(e)),h=Ee(t,l.visibility,l.entity,m=>e.rules.get(o.get(m))?.result);h&&Ys(e,u,l,a,c),(u.selector?.el||u.control).hidden=!h,h&&s.push({...l,index:c})});e.rows.length>r.length;){let l=e.rows.pop();clearTimeout(l.feedbackTimer),(l.selector?.el||l.control).remove()}if(e.group.hidden=!s.length,e.visible=s,a){e.frame.setAttribute("aria-label",n.name||"Navigation");let l=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",l),i.hidden=!s.length&&!l,e.empty.hidden=!!s.length,!s.length&&l&&W(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let c=!l&&!i.hidden;e.floating!==c&&(e.floating=c,zi(e)),_r(e)}else{let l=n.entity,c=n.name??t.states?.[l]?.attributes?.friendly_name??l??"";W(e.headingText,String(c)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(c)),kr(e.headingArt,t,l,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.icon_opacity_unavailable!=null)&&ze(e.headingArt,{...n,show_background:!1},t,l);let u=n.tap_action??(l?wr:vr);e.heading.disabled=u.action==="none"&&!n.hold_action&&!n.double_tap_action,ne(e.heading,t,e.root.host,l,{...n,tap_action:u}),Ar(e.headingAlert,t,n.alert_manager,l)}}function Cr(e,t,n,i){let a=i==="header"&&t.variant==="section"?"section":"page",r=wn.get(e);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==e)&&(_n(e),r=Us(e,i,a)),r.config=t,r.hass=n,Sr(r)}var Er=(e,t,n)=>Cr(e,t,n,"header"),zr=(e,t,n)=>Cr(e,t,n,"navigation");function _n(e){let t=wn.get(e);if(t){wn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect();for(let n of t.rules.values())n.release()}}function V(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function oe(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function B(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&V(i,"class",t),i}function kn(e,t){let n=B("style");n.textContent=t;let i=B("ha-card");return e.replaceChildren(n,i),i}function An(e,t,n){let i=new Set(ce(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let a=[...i],r=ue(t,n,a);r?(e.badge||(e.badge=B("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(r)):e.badge&&(e.badge.remove(),e.badge=void 0),fe(e.host,t,n,a)}var Pt=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en",Zs={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"};function Sn(e,t){let n=e.locale?.number_format,i=n==="system"?void 0:Zs[n]??Pt(e);return new Intl.NumberFormat(i,{...t,useGrouping:n!=="none"})}var Mr=`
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
`;var Cn=new WeakMap,Li=e=>e&&!["unknown","unavailable"].includes(e.state);function Qs(e,t,n,i,a,r=a(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=e.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(t==="hourly"?c.date.getTime()>=o:a(c.date)>=r)).sort((c,u)=>c.date-u.date).slice(0,n),l=s.flatMap(c=>[D(c.temperature),D(c.templow)]).filter(c=>c!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function el(e){let t=kn(e,Mr),n=B("div","sw-canvas"),i=B("div","sw-clock"),a=B("time"),r=B("span");i.append(a,r),i.hidden=!0;let o=B("div","sw-current"),s=B("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=B("div"),c=B("div","sw-name"),u=B("div","sw-condition");l.append(c,u);let h=B("button","sw-current-temperature");h.type="button";let m=B("span"),p=B("span","sw-current-unit");h.append(m,p),o.append(s,l,h);let y=B("div","sw-current-metrics"),g=B("div","sw-toolbar"),f=B("div","sw-tabs");V(f,"role","group"),g.appendChild(f);let x=B("div","sw-forecast"),k=B("div","sw-status");V(k,"role","status");let E=B("div","sw-message"),N=B("ha-icon"),S=B("span");V(E,"role","status"),V(N,"aria-hidden","true"),E.append(N,S),E.hidden=!0;let A=B("div","sw-detail");V(A,"aria-live","polite");let z=B("span","sw-detail-title");A.appendChild(z),n.append(i,o,y,g,x,k,E,A),t.appendChild(n);let d={host:t,canvas:n,current:o,currentIcon:s,name:c,condition:u,temperature:h,temperatureValue:m,temperatureUnit:p,metrics:y,toolbar:g,tabs:f,forecast:x,status:k,detail:A,detailTitle:z,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};d.moreInfo=(T,w)=>{T.stopPropagation(),w&&pe(d.hass,e.host,w,{action:"more-info"},T.currentTarget)},h.addEventListener("click",T=>d.moreInfo(T,d.temperatureEntity)),d.stopSubscription=()=>{let T=d.subscription;T&&(T.active=!1,T.unsubscribe&&Promise.resolve(T.unsubscribe()).catch(()=>{}),d.subscription=null)},d.dispose=()=>{d.disposed=!0,d.stopSubscription(),d.connection?.removeEventListener?.("ready",d.retryForecast),clearTimeout(d.clockTimer),document.removeEventListener("visibilitychange",d.visibility),t.remove()},d.scheduleClock=()=>{if(clearTimeout(d.clockTimer),d.disposed||document.hidden)return;let T=d.layout==="strip"?6e4:36e5;d.clockTimer=setTimeout(()=>{d.render(!0),d.scheduleClock()},T-Date.now()%T+20)},d.visibility=()=>{document.hidden||d.render(!0),d.scheduleClock()},document.addEventListener("visibilitychange",d.visibility),d.retryForecast=()=>{d.phase!=="error"||d.disposed||(d.subscriptionKey=null,d.subscribe(),d.render())},d.subscribe=()=>{d.phase==="error"&&d.weather!==d.failedWeather&&(d.subscriptionKey=null);let T=[d.connection,d.entity,d.period,!!Li(d.weather),d.types.includes(d.period)];if(d.subscriptionKey&&T.every((L,M)=>L===d.subscriptionKey[M]))return;if(d.stopSubscription(),d.subscriptionKey=T,d.phase=Li(d.weather)?d.types.includes(d.period)?"loading":"unsupported":"unavailable",d.phase==="unavailable"?d.forecasts={}:d.phase==="unsupported"&&delete d.forecasts[d.period],d.phase!=="loading"||!d.connection?.subscribeMessage){d.phase==="loading"&&(d.phase="unavailable");return}let w=d.subscription={active:!0};d.connection.subscribeMessage(L=>{!w.active||d.disposed||(d.forecasts[d.period]=Array.isArray(L.forecast)?L.forecast:[],d.recordInputs=null,d.phase="ready",d.render(!0))},{type:"weather/subscribe_forecast",forecast_type:d.period,entity_id:d.entity}).then(L=>{w.active?w.unsubscribe=L:Promise.resolve(L()).catch(()=>{})}).catch(()=>{!w.active||d.disposed||(d.forecasts[d.period]=[],d.failedWeather=d.weather,d.phase="error",d.render(!0))})},d.readCurrent=T=>{let w=d.weather,L=Li(w)?T==="condition"?w.state:w.attributes?.[T]:null,M={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[T],I=w?.attributes?.[M]??(T==="humidity"?"%":"");return{value:T==="condition"?L:D(L),unit:I,entity:d.entity}},d.format=(T,w=0)=>{if(T===null)return"—";w=Math.floor(Math.max(0,Math.min(2,D(w)??0)));let L="number|"+w;return d.formatters.has(L)||d.formatters.set(L,Sn(d.hass,{minimumFractionDigits:w,maximumFractionDigits:w})),d.formatters.get(L).format(Object.is(T,-0)?0:T)},d.date=(T,w)=>{let L="date|"+w;return d.formatters.has(L)||d.formatters.set(L,new Intl.DateTimeFormat(w==="key"?"en-CA":d.language,{timeZone:d.timeZone,...w==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:w==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(d.hass.locale?.time_format)?{hourCycle:d.hass.locale.time_format==="12"?"h12":"h23"}:{}}:w==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:w==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),d.formatters.get(L).format(T)},d.conditionName=T=>T?d.hass.localize?.("component.weather.entity_component._.state."+T)||d.labels.conditions[T]||T:d.labels.unavailable;let C={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};d.icon=(T,w)=>{V(T,"icon","mdi:"+(C[w]||"weather-cloudy")),T.style.color=["sunny","partlycloudy","clear-night"].includes(w)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(w)?"var(--sw-rain)":"var(--sw-cloud)"};let b={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return d.render=(T=!1)=>{if(d.disposed)return;let w=new Date,L=d.layout==="strip"&&d.options.message_entity?d.hass.states[d.options.message_entity]?.state?.trim():"",M=L&&L!=="unknown"&&L!=="unavailable"?L:"",I=[M,d.optionsKey,d.weather,d.language,d.numberFormat,d.timeZone,d.hass.locale?.time_format,d.hass.config?.unit_system?.temperature,d.forecasts[d.period],d.period,d.phase,d.selected,Math.floor(w.getTime()/36e5)];if(!T&&d.inputs&&I.length===d.inputs.length&&I.every((P,O)=>P===d.inputs[O]))return;if(d.inputs=I,n.classList.toggle("message-slot",d.layout==="strip"&&!!d.options.message_entity),E.hidden=!M,oe(S,M),M){E.title=M;let O=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(M)?"mdi:cake-variant-outline":"mdi:message-text-outline";N.icon!==O&&(N.icon=O)}i.hidden=d.layout!=="strip",i.hidden||(oe(a,d.date(w,"hour")),a.dateTime=w.toISOString(),oe(r,d.date(w,"shortdate")));let R=d.layout!=="strip"&&(d.options.show_current??d.layout==="summary");if(d.current.hidden=!R,n.style.height=d.layout==="strip"&&Number.isFinite(d.options.strip_height)?d.options.strip_height+"px":"",V(n,"data-layout",d.layout),V(n,"aria-label",d.options.name||d.configName||d.labels.weather),R){let P=d.readCurrent("temperature"),O=d.readCurrent("condition");oe(d.name,d.options.name||d.configName||d.weather?.attributes?.friendly_name||d.labels.weather),oe(d.condition,d.conditionName(O.value)),d.icon(d.currentIcon,O.value),oe(d.temperatureValue,d.format(P.value,1)),oe(d.temperatureUnit,P.value===null?"":P.unit),d.temperatureEntity=P.entity,V(d.temperature,"aria-label",d.labels.temperature+" · "+d.temperatureValue.textContent+" "+d.temperatureUnit.textContent)}let te=new Set(["humidity","wind_speed"]),ee=[...te].join("|");Object.entries(d.metricNodes).forEach(([P,O])=>{O.el.hidden=!R||!te.has(P)});for(let P of te){let O=d.metricNodes[P];if(!O){let H=B("button","sw-metric");H.type="button";let Z=B("ha-icon");V(Z,"icon","mdi:"+b[P]),V(Z,"aria-hidden","true");let he=B("span");H.append(Z,he),d.metrics.appendChild(H),O=d.metricNodes[P]={el:H,value:he},H.addEventListener("click",Se=>d.moreInfo(Se,O.entity))}let j=d.readCurrent(P);O.el.hidden=!R||j.value===null,O.entity=j.entity,oe(O.value,typeof j.value=="string"?j.value:d.format(j.value,0)+(j.value===null||!j.unit?"":" "+j.unit)),V(O.el,"aria-label",d.labels[P]+" · "+O.value.textContent),V(O.el,"title",d.labels[P]),d.metricOrder!==ee&&d.metrics.appendChild(O.el)}d.metricOrder=ee,d.metrics.hidden=!R||!Object.values(d.metricNodes).some(P=>!P.el.hidden);for(let[P,O]of Object.entries(d.tabNodes))O.hidden=d.layout!=="summary"||!d.types.includes(P);for(let P of d.types){if(!d.tabNodes[P]){let j=B("button","sw-tab");j.type="button",d.tabs.appendChild(j),d.tabNodes[P]=j,j.addEventListener("click",H=>{H.stopPropagation(),d.period!==P&&(d.period=P,d.selected=0,d.selectedDate=null,d.subscribe(),d.render(!0))})}let O=d.tabNodes[P];oe(O,d.labels[P]),V(O,"aria-pressed",d.period===P),O.hidden=d.layout!=="summary"}d.tabs.hidden=d.layout!=="summary"||d.types.length<2,d.toolbar.hidden=d.tabs.hidden,V(d.tabs,"aria-label",d.labels.forecast);let $=d.weather?.attributes?.temperature_unit||d.hass.config?.unit_system?.temperature||"",K=d.date(w,"key"),ie=M?Math.min(d.count,2):d.count,se=[d.forecasts[d.period],d.period,d.timeZone,ie,Math.floor(w.getTime()/36e5),["loading","ready"].includes(d.phase)];if(!d.recordInputs||se.some((P,O)=>P!==d.recordInputs[O])){let P=se[5]?d.forecasts[d.period]||[]:[];d.recordCache=Qs(P,d.period,ie,w,O=>d.date(O,"key"),K),d.recordInputs=se}let{records:q,minimum:Y,maximum:Q}=d.recordCache;if(d.selectedDate){let P=q.findIndex(O=>O.datetime===d.selectedDate);d.selected=P<0?0:P}d.selected=Math.min(d.selected,Math.max(0,q.length-1)),d.selectedDate=q[d.selected]?.datetime||null,d.records=q;let ge=Q-Y;if(q.forEach((P,O)=>{let j=d.entries[O];if(!j){let ve=B("button","sw-entry");ve.type="button";let Be=B("span","sw-entry-label"),_=B("ha-icon","sw-entry-icon");V(_,"aria-hidden","true");let F=B("span","sw-high"),G=B("span","sw-low"),U=B("span","sw-range"),le=B("span","sw-range-fill"),we=B("span","sw-range-point");V(U,"aria-hidden","true"),U.append(le,we),ve.append(Be,_,F,G,U),d.forecast.appendChild(ve),j=d.entries[O]={el:ve,label:Be,icon:_,high:F,low:G,range:U,fill:le,point:we},ve.addEventListener("click",Pe=>{Pe.stopPropagation(),d.selected=O,d.selectedDate=d.records[O]?.datetime,d.render(!0),d.layout==="strip"&&d.moreInfo(Pe,d.entity)})}let H=D(P.temperature),Z=D(P.templow),he=d.date(P.date,"key")===K?d.labels.today:d.date(P.date,"day"),Se=d.period==="hourly"?d.date(P.date,"hour"):he+(d.period==="twice_daily"?`
`+(P.is_daytime===!1?d.labels.night:d.labels.day):"");oe(j.label,Se),d.icon(j.icon,P.condition),oe(j.high,d.format(H,d.precision)+(H===null?"":"°")),oe(j.low,d.period==="hourly"?"":d.format(Z,d.precision)+(Z===null?"":"°")),j.low.hidden=d.period==="hourly"&&d.layout!=="ranges",j.el.hidden=!1;let xe=H!==null&&Z!==null&&H!==Z;j.fill.hidden=!xe,j.point.hidden=xe||H===null,j.fill.style.left=(Math.min(H??0,Z??0)-Y)/ge*100+"%",j.fill.style.width=Math.abs((H??0)-(Z??0))/ge*100+"%",j.point.style.left=((H??0)-Y)/ge*100+"%",V(j.el,"aria-pressed",O===d.selected),V(j.el,"aria-label",d.date(P.date,"full")+(d.period==="hourly"?" "+d.date(P.date,"hour"):d.period==="twice_daily"?" "+(P.is_daytime===!1?d.labels.night:d.labels.day):"")+" · "+d.conditionName(P.condition)+" · "+d.labels.maximum+" "+j.high.textContent+(d.period==="hourly"?"":" · "+d.labels.minimum+" "+j.low.textContent)+" "+$)}),d.entries.slice(q.length).forEach(P=>{P.el.hidden=!0}),d.forecast.hidden=!q.length,d.status.hidden=!!q.length,oe(d.status,d.labels[d.phase]||d.labels.empty),d.detail.hidden=d.layout==="strip"||d.options.show_details===!1||!q.length,q.length){let P=q[d.selected];oe(d.detailTitle,(d.period==="hourly"?d.date(P.date,"hour"):d.date(P.date,"full"))+(d.period==="twice_daily"?" · "+(P.is_daytime===!1?d.labels.night:d.labels.day):"")+" · "+d.conditionName(P.condition));let O={precipitation_probability:{icon:"water-outline",unit:"%",name:d.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:d.weather?.attributes?.precipitation_unit||"",name:d.labels.precipitation,precision:1},wind_speed:{icon:"weather-windy",unit:d.weather?.attributes?.wind_speed_unit||"",name:d.labels.wind_speed}};for(let[j,H]of Object.entries(O)){let Z=d.detailNodes[j];if(!Z){let Se=B("span","sw-detail-metric"),xe=B("ha-icon"),ve=B("span");V(xe,"icon","mdi:"+H.icon),V(xe,"aria-hidden","true"),Se.append(xe,ve),A.appendChild(Se),Z=d.detailNodes[j]={el:Se,value:ve}}let he=D(P[j]);Z.el.hidden=he===null,oe(Z.value,d.format(he,H.precision)+(he===null||!H.unit?"":" "+H.unit)),V(Z.el,"aria-label",H.name+" · "+Z.value.textContent),V(Z.el,"title",H.name)}}},d}function Lr(e){Cn.get(e)?.dispose(),Cn.delete(e)}function Nr(e,t,n){let i=Cn.get(e),a=!i;i||(i=el(e),Cn.set(e,i));let r=i.layout;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,D(i.options.count)??(i.layout==="strip"?3:6)))),i.precision=Math.floor(Math.max(0,Math.min(1,D(i.options.precision)??0)));let o=Pt(n),s=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[o,s,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=o,i.numberFormat=s,i.timeZone=l;let u=o.toLowerCase().startsWith("fr");(!i.labels||i.french!==u)&&(i.french=u,i.labels=u?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let h=i.options.entity||t.entity,m=n.connection;(i.entity!==h||i.connection!==m)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=h,i.connection=m,i.period=null,m?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[h];let p=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,y])=>p&y).map(([y])=>y),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),An(i,n,t),(a||r!==i.layout)&&i.scheduleClock()}var Tr=`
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

`;var En=new WeakMap;function tl(e,t){let n=D(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function Pr(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let a of e){let r=D(a.lu??a.lc),o=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:t(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function nl(e,t,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:o=null,calmThreshold:s=0}){let l=Pr(e?.[i],A=>tl(A,r)),c=a?Pr(e?.[a],D):[],u=Array(16).fill(0),h=Array.from({length:16},()=>Array(4).fill(0)),m=Array(16).fill(0),p=Array(16).fill(null),y=0,g=0,f=t,x=null,k=null,E=0,N=0;for(;f<n;){for(;y<l.length&&l[y].time<=f;)x=l[y++].value;for(;g<c.length&&c[g].time<=f;)k=c[g++].value;let A=Math.min(n,l[y]?.time??n,c[g]?.time??n),z=A-f;if(!a||k!==null&&k>=0){if(a&&k<=s)E+=z;else if(x!==null){let d=Math.round(x/22.5)%16;if(u[d]+=z,N+=z,a&&z>0&&(m[d]+=k*z,p[d]=Math.max(p[d]??k,k),o!==null)){let C=k*o;h[d][C<5?0:C<10?1:C<20?2:3]+=z}}}f=A}let S=N?u.indexOf(Math.max(...u)):null;return{bins:u,speedBins:h,speedTotals:m,speedMaxima:p,wind:N,calm:E,covered:N+E,dominant:S,start:t,end:n}}function il(e){let t=kn(e,Tr),n=B("div","swr-card"),i=B("div","swr-toolbar"),a=B("div","swr-tabs");V(a,"role","group"),i.append(a);let r=B("div","swr-chart"),o=B("svg","swr-svg",!0);V(o,"viewBox","0 0 320 320"),V(o,"role","group");for(let w of[39,79,118]){let L=B("circle","swr-grid",!0);V(L,"cx",160),V(L,"cy",160),V(L,"r",w),o.append(L)}let s=B("path","swr-grid",!0);V(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(w,L)=>{let M=B("path","swr-band swr-band-"+L,!0);return V(M,"aria-hidden",!0),o.append(M),M})),c=Array.from({length:16},()=>{let w=B("path","swr-sector",!0);return V(w,"role","button"),o.append(w),w}),u=[[160,22],[298,160],[160,298],[22,160]].map(([w,L])=>{let M=B("text","swr-cardinal",!0);return V(M,"x",w),V(M,"y",L),o.append(M),M}),h=B("div","swr-tooltip");V(h,"role","status"),h.hidden=!0,r.append(o,h);let m=B("div","swr-legend");V(m,"role","img");let p=["< 5","5–10","10–20","≥ 20"].map((w,L)=>{let M=B("div","swr-legend-item"),I=B("span","swr-swatch swr-band-"+L),R=B("span");return V(I,"aria-hidden",!0),oe(R,w),M.append(I,R),m.append(M),R}),y=B("div","swr-legend-unit");oe(y,"km/h"),m.append(y);let g=B("div","swr-status");V(g,"role","status");let f=B("div","swr-footer"),x=B("div"),k=B("div","swr-frequency"),E=B("div","swr-calm"),N=B("div","swr-label"),S=B("div","swr-value");x.append(N,S);let A=B("div","swr-label"),z=B("div","swr-value");k.append(A,z);let d=B("div","swr-label"),C=B("div","swr-value");E.append(d,C),f.append(x,k,E),n.append(i,r,m,g,f),t.append(n);let b={host:t,canvas:n,toolbar:i,tabs:a,chart:r,svg:o,sectors:c,bands:l,cardinals:u,tooltip:h,legend:m,legendLabels:p,status:g,footer:f,dominantLabel:N,dominantValue:S,frequencyLabel:A,frequencyValue:z,calm:E,calmLabel:d,calmValue:C,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};b.clearTimer=()=>{clearTimeout(b.timer),b.timer=null},b.active=()=>!b.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let T=b.active();return b.resize=new ResizeObserver(()=>{let w=b.active();T!==w&&(T=w,w?b.load():b.clearTimer())}),b.resize.observe(t),b.schedule=()=>{if(b.clearTimer(),b.active()&&b.directionEntity&&typeof b.hass.callWS=="function"){let w=b.cache.get(b.period),L=b.retryAt||(w?.loadedAt||Date.now())+b.refresh*1e3,M=b.inFlight?b.refresh*1e3:Math.max(1e3,L-Date.now());b.timer=setTimeout(()=>{b.active()&&b.load()},M)}},b.dispose=()=>{b.disposed=!0,b.generation++,b.clearTimer(),b.cache.clear(),b.resize.disconnect(),b.connection?.removeEventListener?.("ready",b.retryHistory),document.removeEventListener("visibilitychange",b.visibility),t.remove()},b.retryHistory=()=>{b.phase!=="error"||b.disposed||(b.retryAt=0,b.load())},b.visibility=()=>{document.hidden?b.clearTimer():b.active()&&b.load()},document.addEventListener("visibilitychange",b.visibility),n.addEventListener("click",w=>{w.stopPropagation()}),r.addEventListener("click",w=>{c.includes(w.target)||(b.selected=null,b.hovered=null,b.render())}),c.forEach((w,L)=>{let M=()=>{b.hovered=null,b.selected=b.selected===L?null:L,b.render()};w.addEventListener("pointerenter",I=>{I.pointerType!=="touch"&&(b.hovered=L,b.render())}),w.addEventListener("pointerleave",()=>{b.hovered=null,b.render()}),w.addEventListener("click",I=>{I.stopPropagation(),M()}),w.addEventListener("keydown",I=>{I.key==="Enter"||I.key===" "?(I.preventDefault(),I.stopPropagation(),M()):I.key==="Escape"&&(b.selected=null,b.hovered=null,b.render())})}),b.load=async()=>{if(b.clearTimer(),!b.active())return;if(!b.directionEntity||typeof b.hass.callWS!="function"){b.phase="configuration",b.render();return}let w=b.period,L=b.cache.get(w);if(L&&Date.now()-L.loadedAt<b.refresh*1e3){b.phase="ready",b.render(),b.schedule();return}if(b.retryAt>Date.now()){b.render(),b.schedule();return}if(b.inFlight){b.schedule();return}let M=++b.generation,I=Date.now(),R=I-w*36e5;b.inFlight=!0,b.phase=L?"ready":"loading",b.render();try{let te=await b.hass.callWS({type:"history/history_during_period",start_time:new Date(R).toISOString(),end_time:new Date(I).toISOString(),entity_ids:[...new Set([b.directionEntity,b.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(b.disposed||M!==b.generation)return;b.cache.set(w,{data:nl(te,R,I,b),loadedAt:Date.now()}),b.retryAt=0,b.phase="ready"}catch{if(b.disposed||M!==b.generation)return;b.phase="error",b.retryAt=Date.now()+b.refresh*1e3}finally{!b.disposed&&M===b.generation&&(b.inFlight=!1,b.render(),b.schedule())}},b.format=w=>b.number.format(w),b.duration=(w,L=!1)=>{let M=Math.round(w/6e4);return M<60?b.format(M)+" min":b.format(Math.floor(M/60))+" h"+(M%60?" "+(L?b.format(M%60).padStart(2,b.format(0)):b.format(M%60)+" min"):"")},b.sectorPath=(w,L,M=6)=>{let I=(ee,$)=>{let K=($-90)*Math.PI/180;return[160+ee*Math.cos(K),160+ee*Math.sin(K)].map(ie=>ie.toFixed(2)).join(" ")},R=w*22.5-9.5,te=w*22.5+9.5;return"M "+I(M,R)+" L "+I(L,R)+" A "+L.toFixed(2)+" "+L.toFixed(2)+" 0 0 1 "+I(L,te)+" L "+I(M,te)+" A "+M.toFixed(2)+" "+M.toFixed(2)+" 0 0 0 "+I(M,R)+" Z"},b.render=()=>{if(b.disposed)return;let w=[b.phase,b.period,b.cache.get(b.period)?.loadedAt,b.selected,b.hovered,b.formatKey,b.inFlight,b.showPeriodButtons].join("|");if(b.renderKey===w)return;b.renderKey=w,i.hidden=!b.showPeriodButtons,oe(N,b.labels.dominant),oe(A,b.labels.frequency),oe(d,b.labels.calmShort),E.hidden=!b.speedEntity,V(f,"data-has-calm",!!b.speedEntity),V(a,"aria-label",b.labels.period),V(o,"aria-label",b.labels.rose),[1,24,168].forEach((ee,$)=>{let K=b.tabNodes[$];K||(K=B("button","swr-tab"),K.type="button",a.append(K),b.tabNodes[$]=K,K.addEventListener("click",ie=>{ie.stopPropagation(),b.period!==ee&&(b.period=ee,b.selected=null,b.hovered=null,b.generation++,b.inFlight=!1,b.retryAt=0,b.load())})),oe(K,b.labels.tabs[$]),V(K,"aria-pressed",b.period===ee)}),u.forEach((ee,$)=>oe(ee,b.labels.cardinals[$]));let L=b.cache.get(b.period),M=L?.data,I=b.phase==="ready"&&M?.wind>0;r.hidden=!I,g.hidden=I,h.hidden=!0;let R=I&&b.speedEntity&&b.speedFactor!==null;if(m.hidden=!R,V(o,"data-speed-bands",!!R),V(m,"aria-label",b.labels.speedBands),V(n,"aria-busy",!!b.inFlight),oe(g,b.phase==="ready"?M?.calm>0?b.labels.calm:b.labels.empty:b.labels[b.phase]||b.labels.loading),oe(S,I?b.labels.directions[M.dominant]:b.phase==="ready"&&M?.calm>0?b.labels.calmShort:"—"),oe(z,I?b.format(M.bins[M.dominant]/M.wind*100)+" %":"—"),oe(C,b.speedEntity&&b.phase==="ready"&&M?.covered>0?b.duration(M.calm,!0):"—"),V(f,"title",M&&b.phase==="ready"?b.labels.coverage+" "+b.duration(M.covered)+" / "+b.duration(M.end-M.start)+(b.speedEntity?" · "+b.labels.calmShort+" "+(M.covered>0?b.duration(M.calm):"—"):""):""),V(f,"aria-description",f.getAttribute("title")),!I)return;let te=b.formatKey+"|"+b.speedUnit+"|"+!!R;if(b.chartData!==M||b.chartKey!==te){b.chartData=M,b.chartKey=te;let ee=Math.max(...M.bins);b.sectorDetails=c.map(($,K)=>{let ie=M.bins[K],se=ie/M.wind*100,q=b.labels.directions[K]+" · "+b.format(se)+" %",Y=b.speedEntity&&ie?`
`+b.labels.mean+" : "+b.format(M.speedTotals[K]/ie)+(b.speedUnit?" "+b.speedUnit:"")+`
`+b.labels.maximum+" : "+b.format(M.speedMaxima[K])+(b.speedUnit?" "+b.speedUnit:""):"",Q=q+" · "+b.duration(ie)+Y,ge=0,P=O=>Math.sqrt(36+13888*O/ee);return l[K].forEach((O,j)=>{let H=R?M.speedBins[K][j]:0;V(O,"d",H?b.sectorPath(K,P(ge+H),P(ge)):""),ge+=H}),V($,"d",ie?b.sectorPath(K,Math.sqrt(36+13888*ie/ee)):""),V($,"tabindex",ie?0:-1),V($,"aria-hidden",!ie),V($,"aria-label",Q),Y?q+`
`+b.labels.duration+" : "+b.duration(ie)+Y:Q})}c.forEach((ee,$)=>{V(ee,"aria-pressed",b.selected===$),(b.hovered??b.selected)===$&&M.bins[$]&&(oe(h,b.sectorDetails[$]),h.hidden=!1)})},b}function jr(e){En.get(e)?.dispose(),En.delete(e)}function Ir(e,t,n){let i=En.get(e);i||(i=il(e),En.set(e,i)),i.hass=n;let a=t,r=t.entity,o=a.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,u=a.show_period_buttons!==!1,h=[r,o,s].join("|"),m=i.connection!==n.connection;m&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==h||m)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=h,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!u&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=u;let p=Pt(n),y=p.toLowerCase().startsWith("fr"),g=n.locale?.number_format,f=p+"|"+g;i.formatKey!==f&&(i.number=Sn(n,{maximumFractionDigits:1}),i.formatKey=f),(!i.labels||i.french!==y)&&(i.french=y,i.labels=y?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let x=h+"|"+c;i.active()?i.loadKey!==x||!i.timer&&!i.inFlight?(i.loadKey=x,i.load()):i.render():i.clearTimer(),An(i,n,t)}var al={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},jt=new Map,It=(e,t,n)=>Math.min(n,Math.max(t,e));function Fr(e,t,n){let i=Math.floor(It(D(n)??0,0,6)),a=e.locale?.number_format,r=a==="system"?void 0:al[a]??e.locale?.language??e.language,o=JSON.stringify([r,a,i]);return jt.has(o)||(jt.size>=48&&jt.clear(),jt.set(o,new Intl.NumberFormat(r,{useGrouping:a!=="none",minimumFractionDigits:i,maximumFractionDigits:i}))),jt.get(o).format(Object.is(t,-0)?0:t)}var Br=`:host {display:block; min-width:0}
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
`;var zn=[1,2,3,4,5,6],rl=0;function X(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Ft(e,t){e.textContent!==t&&(e.textContent=t)}function de(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&X(i,"class",t),i}var Ni=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function Or(e,t,n){let i=n/(Ni(e,t)||1);return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i]}function ol(e){let t=e[0],n=e.at(-1),i=`M${t.join(" ")}`;if(e.length===3){let a=e[1],r=Math.min(26,Ni(t,a)*.78,Ni(a,n)*.56),o=Or(a,t,r),s=Or(a,n,r);i+=` L${o.join(" ")} Q${a.join(" ")} ${s.join(" ")}`}return`${i} L${n.join(" ")}`}function sl(e,t){let n=de("g","sf-edge",!0),i=de("defs",void 0,!0),a=de("linearGradient",void 0,!0);X(a,"id",t+"-light");for(let[c,u]of[["0%","0"],["66%",".88"],["100%","1"]]){let h=de("stop","sf-reflection-color",!0);X(h,"offset",c),X(h,"stop-opacity",u),a.appendChild(h)}let r=de("mask",void 0,!0);X(r,"id",t+"-mask"),X(r,"maskUnits","userSpaceOnUse");for(let[c,u]of[["x",0],["y",0],["width","100%"],["height","100%"]])X(r,c,u);let o=de("path","sf-mask-stroke",!0);r.appendChild(o),i.append(a,r);let s=de("path","sf-line",!0),l=de("g","sf-reflections",!0);return X(l,"mask",`url(#${t}-mask)`),n.append(i,s,l),e.appendChild(n),{group:n,line:s,maskStroke:o,pulses:l,gradient:t+"-light",particles:[]}}function qr(e){let t=de("style");t.textContent=Br;let n=de("ha-card"),i=de("div","sf-canvas");X(i,"role","group");let a=de("svg","sf-wires",!0);X(a,"aria-hidden",!0),i.append(a),n.append(i),e.replaceChildren(t,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o="signature-flow-"+ ++rl,s=m=>{m.key==="Tab"&&X(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",s,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",u=m=>{let p=(m.animation?.currentTime??0)%1e3/1e3;return m.motionDirection<0?1-p:p},h=(m,p)=>{m.animation.currentTime=Math.min((m.motionDirection<0?1-p:p)*1e3,999.9999)};r.updateMotion=m=>{let p=!!(m.direction&&!m.hidden&&m.length&&m.speed),y=r.motionPreference?.matches;if(!p||y){m.particles.forEach(S=>{X(S.flow,"display","none"),y?(S.animation?.cancel(),S.animation=null):S.animation&&S.animation.playState!=="paused"&&S.animation.pause()});return}if(!c||document.hidden){for(let{animation:S}of m.particles)S&&S.playState!=="paused"&&S.pause();return}let g=Math.min(24,Math.max(8,m.length*.6)),f=Math.min(m.demand,Math.max(1,Math.floor(m.length/(g+12)))),x=m.count!==f||m.spacedLength!==m.length,k=m.particles[0]?.animation?u(m.particles[0]):0;for(;m.particles.length<f;){let S=de("g","sf-flow",!0),A=de("rect","sf-reflection",!0);X(A,"fill",`url(#${m.gradient})`),X(A,"y",-2.7),X(A,"height",5.4),X(A,"rx",2.7),S.appendChild(A),S.style.setProperty("offset-path",m.motion),m.pulses.appendChild(S),m.particles.push({flow:S,reflection:A})}let E=m.direction<0?"reverse":"normal",N=m.speed/m.length;m.particles.forEach((S,A)=>{if(X(S.flow,"display",A<f?"inline":"none"),A>=f){S.animation&&S.animation.playState!=="paused"&&S.animation.pause();return}X(S.reflection,"width",g),X(S.reflection,"x",2.7-g);let z=x||!S.animation?(k+A/f)%1:u(S);S.animation?(S.motionDirection!==m.direction||x)&&(S.motionDirection!==m.direction&&S.animation.effect.updateTiming({direction:E}),S.motionDirection=m.direction,h(S,z)):(S.animation=S.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:E}),S.motionDirection=m.direction,S.rate=null,h(S,z)),S.rate!==N&&(S.animation.updatePlaybackRate(N),S.rate=N),S.animation.playState==="paused"&&S.animation.play()}),m.count=f,m.spacedLength=m.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=m=>{typeof requestAnimationFrame=="function"&&((m===void 0?zn:[m]).forEach(p=>r.fitTargets.add(p)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let p=[...r.fitTargets].filter(f=>!r.nodes[f].el.hidden),y=p.map(f=>r.nodes[f]);r.fitTargets.clear(),y.forEach(f=>{f.number.style.fontSize=""});let g=y.map(f=>{let x=f.number.getBoundingClientRect().width,k=f.value.parentElement.getBoundingClientRect().width-f.unit.getBoundingClientRect().width-2;return x>k&&k>0?parseFloat(getComputedStyle(f.value).fontSize)*k/x:null});y.forEach((f,x)=>{g[x]!==null&&(f.number.style.fontSize=g[x]+"px")}),r.updateLeftConnections(p)})))},r.updateLeftConnections=(m=[1,2,3])=>{if(!r.center)return;let p=m.filter(k=>[1,2,3].includes(k)&&!r.edges[k].hidden&&(k===2||i.classList.contains("sf-narrow")));if(!p.length)return;let{x:y,y:g}=r.center,f=i.getBoundingClientRect().left;p.map(k=>{let E=r.nodes[k],N=k===2?g:r.center[k],S=(E.unit.textContent?E.unit:E.number).getBoundingClientRect().right,A=Math.min(y-10,S-f+12);return[k,k===2?[[A,g],[y,g]]:[[A,N],[y,N],[y,g]]]}).forEach(([k,E])=>r.route(k,E))},r.draw=()=>{let m=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",m);let p=i.getBoundingClientRect();if(!p.width||!p.height)return;let y=p.width-(m?8:0);i.classList.toggle("sf-narrow",y<460),i.classList.toggle("sf-small",y<352);let g=z=>{let d=r.nodes[z].el.getBoundingClientRect();return{left:d.left-p.left,right:d.right-p.left,top:d.top-p.top,bottom:d.bottom-p.top,cx:(d.left+d.right)/2-p.left,cy:(d.top+d.bottom)/2-p.top}},f=g(1),x=g(3),k=g(5),E=p.width/2,N=p.height*r.middlePosition/100;r.center={x:E,y:N,1:f.cy,3:x.cy},X(a,"viewBox","0 0 "+p.width+" "+p.height);let S=r.route=(z,d)=>{let C=r.edges[z],b=ol(d);if(C.line.getAttribute("d")===b)return;let T=C.length&&C.points?.length===d.length&&C.points.slice(1).every((I,R)=>I[0]===d[R+1][0]&&I[1]===d[R+1][1]),w=C.particles[0],L=T&&w?.animation?(1-u(w))*C.length:null;X(C.line,"d",b),X(C.maskStroke,"d",b);let M='path("'+b+'")';C.motion=M,C.particles.forEach(I=>I.flow.style.setProperty("offset-path",M)),C.length=C.line.getTotalLength(),C.points=d,L!==null&&C.length&&h(w,Math.max(0,Math.min(1,1-L/C.length))),r.updateMotion(C)},A=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!A&&S(1,[[E,f.bottom],[E,N]]),r.updateLeftConnections(),r.edges[5].hidden||S(5,[[E,N],[k.left,N]]),!r.edges[3].hidden&&!A&&S(3,[[E,x.top],[E,N]]);for(let z of[4,6]){if(r.edges[z].hidden)continue;let d=g(z);if(z===4){let C=r.nodes[z],b=Math.max(0,C.label.getBoundingClientRect().top-p.top-d.top),T=Math.max(C.number.getBoundingClientRect().bottom,C.unit.textContent.trim()?C.unit.getBoundingClientRect().bottom:-1/0,C.secondary.textContent.trim()?C.secondary.getBoundingClientRect().bottom:-1/0)-p.top,w=Math.max(0,d.bottom-T-b);S(z,[[d.cx,d.bottom-w],[d.cx,k.top-w]])}else S(z,[[d.cx,d.top],[d.cx,k.bottom]])}r.fitValues(),X(r.junction,"cx",E),X(r.junction,"cy",N)};for(let m of zn){let p=de("div","sf-node sf-slot-"+m),y=de("span","sf-icon"),g=de("ha-icon");g.setAttribute("aria-hidden","true"),y.appendChild(g),y.appendChild(de("ha-ripple"));let f=de("span","sf-content"),x=de("span","sf-label"),k=de("span","sf-value"),E=de("span"),N=de("span","sf-unit");k.append(E,N);let S=de("span","sf-secondary");for(let A of[p,k,S])A.dataset.pinIndex=String(m);f.append(x,k,S),p.append(y,f),i.appendChild(p),r.nodes[m]={el:p,icon:g,label:x,value:k,number:E,unit:N,secondary:S,iconBox:y},r.edges[m]=sl(a,o+"-"+m)}return r.junction=de("circle","sf-junction",!0),X(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(m=>{let{intersectionRect:p}=m.at(-1),y=p.width>0&&p.height>0;c!==y&&(c=y,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",s,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(m=>m.particles.forEach(p=>p.animation?.cancel()))},r}var Mn=new WeakMap,Dr=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function ll(e,t){if(typeof e!="string")return;if(Dr.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function Rr(e,t,n,i,a){let r=n[i],o=ll(r,a),s=o&&e.states?.[o],l=typeof r=="string"&&Dr.test(r.trim()),c=i==="primary"?t.primary_unit:void 0,u,h="";if(l){let m=D(s?.state),p=m===null?null:D(m*(D(i==="primary"?t.primary_scale:1)??1));if(p!==null){let y=(i==="primary"?t.primary_precision:void 0)??e.entities?.[o]?.display_precision??s.attributes?.suggested_display_precision??s.attributes?.display_precision;u=Fr(e,p,y),h=String(c??s.attributes?.unit_of_measurement??"")}else{let y=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),g=(e.locale?.language||e.language||"").startsWith("fr");u=y?i==="primary"?"—":g?"Indisponible":"Unavailable":s.state}}else{let m=t[i];u=String((m&&typeof m=="object"?m.text:m)??"").trim(),u?h=String(c??""):i==="primary"&&(u="—")}return{entity:o,state:s,direct:l,value:u,unit:h}}function cl(e,t,n,i){let a=n.direct?n.state:void 0,r=D(a?.state),o=D(e.primary_scale)??1,s=r===null?null:D(r*o*(e.invert_flow===!0?-1:1)),l=String(e.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,D(e.deadband)??0),u=e.animate===!1||s===null||Math.abs(s)<=c?0:Math.sign(s),h=(N,S)=>D(e.animation?.[N])??D(t.animation?.[N])??S,m=It(Math.floor(h("max_arrows",5)),1,12),p=Math.max(1,h("reference",1e4)),y=l==="kW"?1e3:l==="MW"?1e6:1,g=Math.min(1,Math.abs(s??0)*y/p),f=1+(m-1)*g,x=i===void 0||Math.abs(f-i)>.6?Math.round(f):i,k=Math.max(1,h("speed",24)),E=u?Math.round(k*(1+1.6*Math.sqrt(g))):k;return{direction:u,demand:It(x,1,m),speed:E}}function Ti(e,t,n,i,a,r){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:a[r+"tap_action"]??o,hold_action:a[r+"hold_action"]??o,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};ne(e,t,n,i,s);let l=Object.values(s).some(c=>(c?.action??c)!=="none");return X(e,"aria-disabled",!l),X(e,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function Wr(e,t,n,i){let a=n.alert_manager?.show_badge===!1?null:Wt(t,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==r&&(e.badgeKey=r,e.badge?.remove(),e.badge=a&&ue(t,n,i),e.badge&&e.iconBox.append(e.badge))}function Vr(e,t,n,i=t){let a=Mn.get(e);(!a||a.host.parentNode!==e)&&(Pi(e),a=qr(e),Mn.set(e,a));let r=a.hass,o=a.config===t&&a.original===i&&r&&r.language===n.language&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=t,a.original=i,a.hass=n;let s=t.slots||{},l=g=>!!(s[g]&&s[g].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),u=l(1)||l(4),h=l(3)||l(6),m=u===h?50:u?75:25,p=It(D(t.height)??310,280,600),y=!a.drawn||m!==a.middlePosition||p!==a.height;a.middlePosition=m,a.height=p,a.host.style.setProperty("--sf-full-height",p+"px"),X(a.host,"data-sf-rows",1+Number(u)+Number(h)),a.canvas.style.setProperty("--sf-middle-position",m+"%"),X(a.canvas,"aria-label",t.name||(c?"Flux":"Flows"));for(let g of zn){let f=a.nodes[g],x=a.edges[g],k=s[g]||{},E=i.slots?.[g]||k,N=!l(g),S=N||[4,6].includes(g)&&!l(5);if((f.el.hidden!==N||x.hidden!==S)&&(y=!0),f.el.hidden=N,x.hidden=S,X(x.group,"display",S?"none":"inline"),N){x.wasHidden=!0,a.updateMotion(x);continue}if(o&&f.sourceIds&&f.sourceIds.every((R,te)=>n.states?.[R]===f.sourceStates[te])){Wr(f,n,t,f.sourceIds);continue}let A=Rr(n,k,E,"primary",t.entity),z=Rr(n,k,E,"secondary",t.entity),d=z.value+(z.unit?" "+z.unit:""),C=String(k.name??A.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+g),b=J(k.color,"var(--secondary-text-color, #676767)"),T=k.icon||A.state?.attributes?.icon||"mdi:flash",w=cl(k,t,A,x.demand),L=x.wasHidden!==S||x.direction!==w.direction||x.speed!==w.speed||x.demand!==w.demand;Object.assign(x,w,{wasHidden:S}),f.el.style.getPropertyValue("--sf-color")!==b&&(f.el.style.setProperty("--sf-color",b),x.group.style.setProperty("--sf-color",b)),(f.number.textContent!==A.value||f.unit.textContent!==(A.unit?" "+A.unit:""))&&a.fitValues(g),g===4&&f.secondary.textContent!==d&&(y=!0),Ft(f.label,C),Ft(f.number,A.value),Ft(f.unit,A.unit?" "+A.unit:""),Ft(f.secondary,d),X(f.secondary,"title",d),X(f.icon,"icon",T),X(x.group,"data-direction",w.direction),L&&a.updateMotion(x);let M=[...new Set([A.entity,z.entity].filter(Boolean))];f.sourceIds=M,f.sourceStates=M.map(R=>n.states?.[R]),Wr(f,n,t,M),X(f.el,"aria-label",[C,A.value+(A.unit?" "+A.unit:""),d].filter(Boolean).join(" · ")),X(f.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+C),Ti(f.el,n,e.host,A.entity,k,""),Ti(f.value,n,e.host,A.entity,k,"primary_");let I=Ti(f.secondary,n,e.host,z.entity,k,"secondary_");f.secondary.classList.toggle("sf-detail",!!d&&I),d||X(f.secondary,"tabindex",-1)}fe(a.host,n,t,ce(i)),X(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),y&&a.draw(),a.drawn=!0}function Pi(e){Mn.get(e)?.dispose(),Mn.delete(e)}var xt=new WeakMap,ji={action:"more-info"},$r=Kt+`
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
`;function dl(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function Ln(e){let t=xt.get(e);t&&(xt.delete(e),t.delegated&&Yt(e))}function ul(e,t){let n=xt.get(e);if(n&&n.kind===t)return n;Ln(e);let i=v("style");i.textContent=$r;let a=v("ha-card","equipment "+t);return e.replaceChildren(i,a),n={kind:t,card:a,root:e},xt.set(e,n),n}function pl(e,t,n){let i=ce(t);e.badge??=v("span","badge-slot",e.card);let a=ue(n,t,i);e.badge.replaceChildren(...a?[a]:[]),fe(e.card,n,t,i)}function ml(e,t,n){let i=xt.get(e);if(i?.kind!=="animation"&&(Ln(e),i={kind:"animation",delegated:!0,root:e},xt.set(e,i)),i.raw!==t){i.raw=t;let a=[...t.sub_buttons??[]];!a.length&&t.entity?.startsWith("switch.")&&a.push({entity:t.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,o)=>{i.animations[o]&&(a[o]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...t,controls:!1,sub_buttons:a}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=Ur(n,t)),Gt(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=v("style","",e),i.style.textContent=$r),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let o=e.querySelector('[data-pin-index="'+(r+1)+'"]');o&&(o.setAttribute("aria-checked",String(a==="hue-animation-stop")),o.disabled=a==="hue-animation-disabled")})}function Hr(e,t,n){let i=!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||e.entity?.startsWith("scene.")),a=!!e.selection_entity&&n?.states?.[e.selection_entity]?.state===e.name&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on");return{available:i,selected:a}}function hl(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function Kr(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function Ur(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return Ne(e,n,i);let a=e.states?.[n],r=a?.attributes?.brightness;if(t.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let o=(e.language||e.locale?.language||"").startsWith("fr");return a.state==="off"?o?"Éteinte":"Off":Number.isFinite(r)?Kr(a)+" %":o?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?Ne(e,n):e.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function fl(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function gl(e,t,n){let i=v("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let a=t==="light"?ae("mdi:lightbulb"):null;a&&i.append(a);let r=v("span","name",i),o=t==="light"?v("span","state",i):null;return{button:i,name:r,state:o,icon:a,mode:t}}function bl(e,t,n,i){let a=i.states?.[n.entity],{available:r,selected:o}=Hr(n,a,i),s=n.name??a?.attributes?.friendly_name??n.entity??"";W(e.name,s),e.button.disabled=!r,e.button.setAttribute("aria-label",s);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",hl(n.palette)),e.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:ji;else{e.state.hidden=n.show_state===!1,W(e.state,Ur(i,n));let c=ot(a,!1);e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let u=n.light_reading==="brightness"?a?.state==="on"?J(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=J(n.icon_color,c?"rgb("+c.join(",")+")":u),e.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:ji}ne(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function yl(e,t){let n=v("div","brightness",e),i=v("button","preset-main",n),a=ae("mdi:lightbulb");v("span","icon",i).append(a);let r=v("span","name",i),o=v("output","",i),s=v("input","",n);s.type="range",s.min="0",s.max="100",s.step="1",s.dataset.pinIndex="1";let l={wrap:n,button:i,name:r,out:o,input:s,icon:a};return s.addEventListener("pointerdown",()=>{l.dragging=!0}),s.addEventListener("pointercancel",()=>{l.dragging=!1,Ii(l,t,l.config,l.hass)}),s.addEventListener("input",()=>{s.style.setProperty("--brightness",s.value+"%"),W(o,s.value+" %")}),s.addEventListener("change",()=>{l.dragging=!1;let c=fl(l.config.entity,s.value);!s.disabled&&c&&pe(l.hass,t,l.config.entity,c,s)===!1&&Ii(l,t,l.config,l.hass)}),s.addEventListener("pointerup",()=>{l.dragging=!1}),s.addEventListener("blur",()=>{l.dragging=!1}),l}function Ii(e,t,n,i){e.hass=i,e.config=n;let a=i.states?.[n.entity],r=Kr(a),{available:o}=Hr(n,a,i),s=a?.attributes?.supported_color_modes;e.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(c=>c==="onoff"||c==="unknown"),e.wrap.style.setProperty("--accent",J(n.color)),e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let l=n.name??a?.attributes?.friendly_name??n.entity??"";W(e.name,l),e.dragging||(e.input.value=String(r??0),e.input.style.setProperty("--brightness",e.input.value+"%"),W(e.out,r==null?"—":r+" %")),e.input.setAttribute("aria-label",dl(i,"Luminosité","Brightness")+" · "+l),ne(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??ji})}function Jr(e,t,n){let i=t.mode||"light";if(i==="animation"){ml(e,t,n);return}let a=ul(e,"hue-"+i),r=e.host;i==="brightness"?(a.control??=yl(a.card,r),Ii(a.control,r,t,n)):(a.tile??=gl(a.card,i==="scene"?"scene":"light"),bl(a.tile,r,t,n)),pl(a,t,n)}var Gr=Symbol("signature-reaction-dispatched"),Fi=Symbol("signature-reaction-is-current"),Yr=e=>/\{[\{%#]/.test(e);function Xr(e,t,n,i,a){let r=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,u=[],h=[],m=new Map,p=new Set,y=_=>{let F=Number(_);return Number.isFinite(F)&&F>0?Math.min(F,86400)*1e3:0},g=()=>r.location.pathname+r.location.search+r.location.hash,f=_=>_===!0||_===1||["true","on","yes","1"].includes(String(_).trim().toLowerCase()),x=_=>typeof _=="string"?_.trim()||null:Number.isFinite(_)?_:null,k=(_,F)=>!F||Object.entries(F).every(([G,U])=>U&&typeof U=="object"&&!Array.isArray(U)?k(_?.[G],U):JSON.stringify(_?.[G])===JSON.stringify(U)),E={capture:!0,passive:!0},N=!1,S,A=o.now(),z=!1,d,C,b=!1,T=_=>{let F=_.host,G=F.hass??_.hass,U=F._config??_.config;return F.isConnected&&!F.editMode&&!F.preview&&G?.connection===e&&G?.user?.id===t&&!!G?.user?.is_admin===_.admin&&U?.reactions===_.options},w=()=>{if(C&&T(C))return C;C=void 0;for(let _ of c)if(T(_)){C=_;break}return C},L=()=>!N&&!z&&e.connected!==!1&&!!w(),M=(_,F)=>{_.warning!==F&&(_.warning=F,i.console.warn("Signature Reactions [règle "+_.number+"]: "+F))},I=_=>{if(_)try{Promise.resolve(_()).catch(()=>{})}catch{}},R=_=>{l(_.delayTimer),_.delayTimer=void 0,_.generation++;for(let F of[...p])F.entry===_&&F.cancel()},te=(_,F,G)=>{let U=m.get(_);U||(U={active:!0,callbacks:new Set([G])},m.set(_,U),Promise.resolve(e.subscribeMessage(le=>{if(U.active&&!N)for(let we of U.callbacks)we(le)},F)).then(le=>{U.active?U.unsubscribe=le:I(le)}).catch(()=>{if(!(!U.active||N))for(let le of u)le.subscription===_&&M(le,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),U.callbacks.add(G)},ee=_=>{_.defaultPrevented||_.detail?.[Gr]?.()},$=(_,F,G)=>{let U=w();if(!L()||!U||!_?.action||_.action==="none"||_.action==="navigate"&&!Q(_.navigation_path))return;let le={action:"tap",config:{entity:U.config.entity,tap_action:_}},we=g();le[Fi]=()=>L()&&T(U)&&g()===we&&(!G||G()),F&&(le[Gr]=F),U.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:le}))},K=_=>typeof _=="string"?Yr(_):_&&typeof _=="object"&&Object.values(_).some(K),ie=async(_,F,G,U)=>{if(!U)return F;let le=!1,we=_.data,Pe=async Le=>Array.isArray(Le)?Promise.all(Le.map(Pe)):Le&&typeof Le=="object"?Object.fromEntries(await Promise.all(Object.entries(Le).map(async([De,be])=>[De,await Pe(be)]))):typeof Le!="string"||!Yr(Le)?Le:new Promise(De=>{let be={active:!0,entry:_};p.add(be);let wt=Oe=>{be.active&&(be.active=!1,l(be.timer),p.delete(be),I(be.unsubscribe),De(Oe))};be.cancel=()=>{le=!0,wt(void 0)},be.timer=s(be.cancel,1e4),Promise.resolve(e.subscribeMessage(Oe=>{Oe?.error||!L()||G!==_.generation?be.cancel():wt(Oe?.result)},{type:"render_template",template:Le,variables:{event:{data:we},user_id:t},report_errors:!0})).then(Oe=>{be.active?be.unsubscribe=Oe:I(Oe)}).catch(be.cancel)}),vt=await Pe(F);return le?(L()&&G===_.generation&&M(_,"paramètre Jinja invalide ou indisponible ; action annulée."),null):vt},se=()=>{d&&(l(d.timer),d=null)},q=()=>{for(let _ of h)d&&(l(_.idleTimer),_.idleTimer=void 0),!_.idleTimer&&!_.idleFired&&!d&&!N&&(_.idleTimer=s(()=>{if(_.idleTimer=void 0,o.now()<A+_.idleAfter){q();return}L()&&(_.idleFired=!0,b=!0,P(_,{}))},Math.max(0,A+_.idleAfter-o.now())))},Y=()=>{let _=d;if(!(!_||!L())){if(se(),!_.expected||g()===_.expected){let F=_.entry.generation;$(_.action,void 0,()=>_.entry.generation===F)}A=o.now(),q()}},Q=_=>{if(typeof _!="string"||!_||!/^(\/|\?|#)/.test(_)||_.startsWith("//"))return null;try{let F=new URL(_,r.location.href);return F.origin===r.location.origin?F.pathname+F.search+F.hash:null}catch{return null}},ge=async _=>{if(!L())return;let{rule:F}=_,G=_.generation,U=await ie(_,F.action,G,_.actionTemplate),le=_.returnAfter||F.return_on_false,we=le&&(F.return_mode==="action"||!!F.return_action),Pe=we?await ie(_,F.return_action,G,_.returnTemplate):null;if(!L()||G!==_.generation||!U||we&&!Pe)return;let vt=U.action==="navigate"?Q(U.navigation_path):null;if(U.action==="navigate"&&!vt){M(_,"destination interne invalide.");return}let Le=le?d?.entry===_?d.origin:g():void 0,De=_.returnAfter,be=()=>G===_.generation;if(!le){$(U,void 0,be),A=o.now(),q();return}let wt=!1;$(U,()=>{if(wt||!L()||G!==_.generation)return;if(wt=!0,!vt&&!we){M(_,"le retour précédent nécessite une action de navigation.");return}let Oe=we?Pe:{action:"navigate",navigation_path:Le,navigation_replace:!0};se(),d={entry:_,origin:Le,expected:vt,action:Oe,deadline:De?o.now()+De:0},De&&(d.timer=s(Y,De)),A=o.now(),q()},be)},P=(_,F)=>{if(!L())return;R(_),_.data=F;let G=_.generation,U=_.delay;U?_.delayTimer=s(()=>{_.generation===G&&ge(_)},U):ge(_)},O=(_,F)=>{if(F?.error){R(_),_.seeded=!1,_.initial=!1,M(_,"template invalide ; aucune action exécutée.");return}let G=_.onChange?x(F?.result):f(F?.result),U=G!==null&&G!==!1,le=_.value,we=_.seeded,Pe=_.initial!==!1;_.initial=!1,(U||!_.onChange)&&(_.value=G),_.seeded=!0,L()&&(U&&(we?G!==le:Pe&&_.rule.fire_on_load===!0)&&P(_,{}),U||(R(_),_.rule.return_on_false&&d?.entry===_&&Y()))},j=()=>{L()&&d?.expected&&g()!==d.expected&&(se(),A=o.now(),q())},H=_=>{if(!(_.isTrusted===!1||!L())&&(A=o.now(),b)){b=!1;for(let F of h)F.idleFired=!1;q()}},Z=()=>{z=!0;for(let _ of u)_.seeded=!1,_.initial=!1,R(_)},he=()=>{z=!1;for(let _ of u)_.seeded=!1;d?.deadline&&(l(d.timer),d.timer=s(Y,Math.max(0,d.deadline-o.now()))),A=o.now(),q()},Se=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],xe={add(_){l(S),c.add(_),ve&&_.host.addEventListener("hass-action",ee),d?.deadline&&d.deadline<=o.now()&&(l(d.timer),d.timer=s(Y,0)),d||q()},remove(_,F){c.delete(_),ve&&_.host.removeEventListener("hass-action",ee),C===_&&(C=void 0),c.size||(l(S),F?xe.dispose():S=s(()=>xe.dispose(),2e4))},dispose(){if(!N){N=!0,l(S),se();for(let _ of u)R(_),l(_.idleTimer);for(let _ of m.values())_.active=!1,I(_.unsubscribe);for(let _ of[...p])_.cancel();if(h.length)for(let _ of Se)r.removeEventListener(_,H,E);ve&&(r.removeEventListener("location-changed",j),r.removeEventListener("popstate",j),r.removeEventListener("hashchange",j)),e.removeEventListener?.("disconnected",Z),e.removeEventListener?.("ready",he);for(let _ of c)_.host.removeEventListener("hass-action",ee);c.clear(),C=void 0,a()}}};for(let _ of n){let F=_.trigger==="idle"?y(_.seconds):0,G={rule:_,number:u.length+1,generation:0,seeded:!1,onChange:_.on_change===!0,delay:y(_.delay),returnAfter:y(_.return_after),idleAfter:F,actionTemplate:K(_.action),returnTemplate:K(_.return_action)};u.push(G),_.trigger==="idle"&&h.push(G)}let ve=u.some(_=>_.returnAfter||_.rule.return_on_false),Be=!1;if(xe.start=_=>{if(!(N||Be)){if(_.hass.user?.id!==t){xe.dispose();return}Be=!0;for(let F of u)if(F.rule.trigger!=="idle"){if(F.rule.trigger==="template"){if(typeof F.rule.template!="string"||!F.rule.template.trim())continue;F.subscription="template:"+F.rule.template,te(F.subscription,{type:"render_template",template:F.rule.template,variables:{user_id:t},report_errors:!0},G=>O(F,G));continue}_.hass.user?.is_admin&&(F.subscription="event:"+F.rule.event_type,te(F.subscription,{type:"subscribe_events",event_type:F.rule.event_type},G=>{L()&&w()?.hass.user?.is_admin&&k(G?.data,F.rule.event_data)&&P(F,G.data||{})}))}}},h.length)for(let _ of Se)r.addEventListener(_,H,E);return ve&&(r.addEventListener("location-changed",j),r.addEventListener("popstate",j),r.addEventListener("hashchange",j)),e.addEventListener?.("disconnected",Z),e.addEventListener?.("ready",he),xe}var Zr=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=t.startsWith("fr"),o=r?"Code requis":"PIN required",s=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",u=document.createElement("dialog");u.className="signature-pin-dialog",u.setAttribute("aria-label",o),u.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(w=>'<button type="button" data-digit="'+w+'">'+w+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let h=u.querySelector("form"),m=u.querySelector("input"),p=u.querySelector(".signature-pin-error"),y=u.querySelector("[data-reveal]"),g=u.querySelector("[data-clear]"),f=[...u.querySelectorAll("[data-digit]")],x=u.querySelector('button[type="submit"]');u.querySelector("h2").textContent=o,m.setAttribute("aria-label",s),m.placeholder=s,u.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),g.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),y.setAttribute("aria-label",c),x.setAttribute("aria-label",l),m.inputMode="none",m.readOnly=!0;let k=!1,E=!1,N=!1,S=()=>/^[0-9]+$/.test(m.value),A=()=>{m.disabled=y.disabled=k||E,f.forEach(w=>{w.disabled=k||E}),g.disabled=k||E||!m.value,x.disabled=k||E||!S()},z=()=>{m.type="password",y.setAttribute("aria-pressed","false"),y.setAttribute("aria-label",c)},d=()=>{N||(N=!0,m.value="",z(),u.open&&u.close(),u.remove(),a())},C=w=>{!k&&!E&&!N&&(m.value+=w,A(),m.focus())};f.forEach(w=>w.addEventListener("click",()=>C(w.dataset.digit))),g.addEventListener("click",()=>{m.value="",A(),m.focus()}),m.addEventListener("input",A),y.addEventListener("click",()=>{let w=m.type==="password";m.type=w?"text":"password",y.setAttribute("aria-pressed",String(w)),y.setAttribute("aria-label",w?r?"Masquer le code":"Hide PIN":c),m.focus()}),u.addEventListener("keydown",w=>{if(w.key==="Escape"){w.preventDefault(),w.stopPropagation(),d();return}k||E||w.ctrlKey||w.metaKey||w.altKey||(/^[0-9]$/.test(w.key)?(w.preventDefault(),C(w.key)):["Backspace","Delete"].includes(w.key)?(w.preventDefault(),m.value=w.key==="Delete"?"":m.value.slice(0,-1),A()):w.key==="Enter"&&w.target===m&&(w.preventDefault(),x.disabled||h.requestSubmit()))}),u.querySelector("[data-close]").addEventListener("click",d);let b=w=>{let{left:L,right:M,top:I,bottom:R}=u.getBoundingClientRect();return w.target===u&&(w.clientX<L||w.clientX>M||w.clientY<I||w.clientY>R)},T=!1;u.addEventListener("pointerdown",w=>{T=b(w)}),u.addEventListener("pointercancel",()=>{T=!1}),u.addEventListener("click",w=>{let L=T&&b(w);T=!1,L&&(w.preventDefault(),w.stopPropagation(),d())}),u.addEventListener("cancel",w=>{w.preventDefault(),d()}),u.addEventListener("close",d),h.addEventListener("submit",async w=>{if(w.preventDefault(),N||k||E||!S()||!h.reportValidity())return;if(!n()){m.value="",p.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",p.hidden=!1,E=!0,A();return}k=!0,p.hidden=!0;let L=m.value;m.value="",z(),A();try{let M=await i(L);if(N)return;M?(p.textContent=M,p.hidden=!1):d()}catch{if(N)return;p.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",p.hidden=!1}finally{k=!1,N||(A(),m.focus())}}),A(),e.append(u);try{u.showModal(),m.focus()}catch{d()}return{dialog:u,dismiss:d}},Bi=`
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
`;var Bt=new WeakMap,Qr=["hass-action","hass-more-info"];function eo(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function Oi(e,t){let n=0,i=!0;for(let a=t;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var xl=[...new Set([...Bi.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function vl(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let r of xl)t.style.setProperty(r,n.getPropertyValue(r));let i=t.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=Bi,i.append(a),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function wl(e,t,n,i){let{host:a,options:r,user:o}=e,{index:s,available:l}=Oi(a,t);if(!l)return;if(!eo(r,o,s))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:c,wrapper:u}=vl(a),h=e.hass.language||e.hass.locale?.language||"en",m=h.startsWith("fr"),p=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?gt(String(r.code)):null),y={};return e.pending=y,new Promise((g,f)=>{let x=()=>{let N=Oi(a,t);return Bt.get(a)===e&&e.pending===y&&N.available&&N.index===s&&(!i||i())&&(!a.hass||a.hass.user?.id===o&&a.hass.connection===e.connection)};y.current=x;let E=Zr({root:c,lang:h,available:x,onDismiss:()=>{e.pending===y&&(e.pending=void 0),u.remove(),g()},onSubmit:N=>{if(typeof p!="string"||!/^[a-f0-9]{64}$/i.test(p))return m?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(gt(N)!==p.toLowerCase())return m?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!x())return m?"Commande expirée.":"Action expired.";try{g(n())}catch(S){f(S)}}});y.dismiss=E.dismiss})}function qi(e){let t=Bt.get(e);if(t){Bt.delete(e),t.pending?.dismiss();for(let n of Qr)e.removeEventListener(n,t.intercept,!0)}}function to(e,t,n){let i=t.pin,a=Bt.get(e);if(a&&a.config===t&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(qi(e),!i||i.enabled===!1)return;let r=new WeakSet,o={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(r.delete(s))return;let l=s.composedPath()[0],{index:c}=Oi(e,l);if(!eo(i,o.user,c))return;s.preventDefault(),s.stopImmediatePropagation();let u=structuredClone(s.detail);if(u&&typeof u=="object")for(let h of Object.getOwnPropertySymbols(s.detail))u[h]=s.detail[h];wl(o,l,()=>{let h=new CustomEvent(s.type,{detail:u,bubbles:!0,composed:!0,cancelable:!0});r.add(h),l.dispatchEvent(h)},u?.[Fi])},Bt.set(e,o);for(let s of Qr)e.addEventListener(s,o.intercept,!0)}var Nn=new WeakMap,no=new WeakMap,io=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function Ri(e){return Array.isArray(e)?e.map(Ri):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,Ri(e[t])])):e}function _l(e,t,n){let i=new Map;for(let a of Array.isArray(e.rules)?e.rules:[]){if(!a||a.enabled===!1||!io(a.users,t)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:o,users:s,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let u=JSON.stringify(Ri(c));i.has(u)||i.set(u,c)}return i}function Wi(e,t){let n=Nn.get(e);n&&(Nn.delete(e),n.session?.remove(n,t))}function ao(e){Wi(e,!1)}function ro(e,t,n){let i=t?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,o=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!a||!o||!io(i.users,a)){Wi(e,!0);return}let s=Nn.get(e);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.options===i){s.config=t,s.hass=n;return}let l=_l(i,a,r),c=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.signature===c){Object.assign(s,{config:t,options:i,hass:n});return}Wi(e,!0);let u={host:e,hass:n,config:t,options:i,user:a,admin:r,connection:o,signature:c};if(Nn.set(e,u),!l.size)return;let h=no.get(o);h||no.set(o,h=new Map);let m=JSON.stringify([a,c]),p=h.get(m);if(!p){let y=e.ownerDocument?.defaultView||window;p=Xr(o,a,[...l.values()],y,()=>{h.get(m)===p&&h.delete(m)}),h.set(m,p)}u.session=p,p.add(u),p.start(u)}var kl={compact:Gt,square:ma,thermostat:ta,cover:aa,humidifier:ca,activities:ni,room:Da,panel:Va,header:Er,navigation:zr,weather:Nr,wind_rose:Ir,flow:Vr,hue:Jr},Al={compact:Yt,thermostat:na,cover:ra,humidifier:da,activities:ka,room:pn,panel:pn,header:_n,navigation:_n,weather:Lr,wind_rose:jr,flow:Pi,hue:Ln},Sl=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Cl(e,t){let n=["header","navigation"].includes(t)?Mi(e):void 0,i=new Set([...ce(e),...Rt(e,n)]),a=new Set,r=!1;function o(s){if(!(!s||typeof s!="object")){s.condition==="location"&&(r=!0),s.condition==="screen"&&typeof s.media_query=="string"&&a.add(s.media_query);for(let[l,c]of Object.entries(s))["pin","reactions"].includes(l)||(Sl(c)?i.add(c):typeof c=="object"&&o(c))}}return o(e),{ids:[...i],queries:a,location:r}}var Di=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static getConfigElement(){return document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return $i(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;Ot(t,n),this._stop(),this._config=t,this._fields=Sa(t),this._watch=Cl(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;return t==="humidifier"?this._config?.light_entity?4:2:t==="thermostat"&&this._config?.mode_buttons?.length?3:{square:2,thermostat:2,cover:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return Hi(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),ao(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],Al[this.constructor.kind]?.(this.shadowRoot),qi(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){if(this._stop(),this._connection=t.connection,this._templates=Ca(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()}),this._templateChanged=!0,!["activities","header","navigation"].includes(n)){let o=()=>{this._dirty=!0,this._schedule()};this._listeners.push(Vi(this._config,t.connection,o))}if(n!=="activities")for(let o of this._watch.queries){let s=matchMedia(o),l=()=>{this._dirty=!0,this._schedule()};s.addEventListener("change",l),this._listeners.push(()=>s.removeEventListener("change",l))}}to(this,this._config,t),ro(this,this._config,t),!(!r&&!a&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(o=>t.states[o]===i.states[o]))&&(this._templateChanged&&(this._templateChanged=!1,this._renderConfig=this._fields.length?structuredClone(this._templates.config):this._config,this._fields.length&&Vn(this._config,this._renderConfig)),this._last=t,kl[n](this.shadowRoot,this._renderConfig,t,this._config))}},oo=window.customCards??=[],so=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,a]]of Object.entries(In)){let r=Fn(e);customElements.get(r)||customElements.define(r,class extends Di{static kind=e}),oo.some(o=>o.type===r)||oo.push({type:r,get name(){return"Signature "+(so()?t:n)},get description(){return so()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
