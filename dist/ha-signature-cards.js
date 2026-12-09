/*! Signature Cards v6.9.3 | GPL-3.0-only */
function xo(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let a=typeof i=="string"&&e.states?.[i];return a?[i,a.state]:[i]})}function jn(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var yo=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function rt(e){return typeof e?.condition=="string"&&(!yo.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function ot(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:u,...h}=e;return u.length&&(h.weekday=u),h}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:a,...r}=e,o=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=u=>({...r,entity_id:u,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(c)}:c(o)}function vo(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function wo(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function In(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let a=t.condition??"state";if(rt(t))return i?i(t):_o(e.connection,t,n);if(["and","or","not"].includes(a)){if(!Array.isArray(t.conditions))return;let o=t.conditions.filter(l=>l?.enabled!==!1).map(l=>In(e,l,n,i));if(a==="and")return vo(o);let s=wo(o);return a==="not"&&s!==void 0?!s:s}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(a==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(a==="location"){let o=e.user?.id,s=o&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(t.locations)&&t.locations.includes(s.state)}let r=t.entity??t.entity_id??n;if(a==="state"){if(typeof r!="string")return;let o=e.states?.[r],s=o&&t.attribute?o.attributes?.[t.attribute]:o?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=xo(e,t.state??t.state_not).some(c=>s!=null&&c!=null&&String(s)===String(c));return t.state!=null?l:!l}if(a==="numeric_state"){if(t.above==null&&t.below==null)return;let o=t.below==null?1/0:jn(e,t.below),s=t.above==null?-1/0:jn(e,t.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=e.states?.[l],u=jn(e,t.attribute?c?.attributes?.[t.attribute]:c?.state);return Number.isFinite(u)&&u>s&&u<o})}}function Me(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(a=>In(e,a,n,i)===!0):typeof t=="object"&&In(e,t,n,i)===!0}var Fn=new WeakMap;function _o(e,t,n){return Fn.get(e)?.get(JSON.stringify(ot(t,n)))?.result}function Hi(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=Fn.get(t);i||Fn.set(t,i=new Map);let a=new Set;function r(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(m=>r(m,l));return}if(!rt(s)){r(s.conditions,l);return}let c=ot(s,l),u=JSON.stringify(c);if(a.has(u))return;a.add(u);let h=i.get(u);h||(h={listeners:new Set},i.set(u,h),h.subscription=Promise.resolve().then(()=>t.subscribeMessage(m=>{if(!(typeof m.result!="boolean"||h.result===m.result)){h.result=m.result;for(let p of h.listeners)p()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),h.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(u=>o(u,l));return}let c=s.entity||l;r(s.visibility,c)}for(let s of["sub_buttons","information"])o(e[s],e.entity);return()=>{for(let s of a){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function v(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function O(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function Ze(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var On={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},Bn=e=>"signature-"+e.replaceAll("_","-"),ko=new Map(Object.keys(On).map(e=>["custom:"+Bn(e),e])),ke=e=>ko.get(e?.type),kt={thermostat:"climate",cover:"cover",humidifier:"humidifier"},Qe=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Ki(e,t,n=[],i=[]){let a=t?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(Qe),o=c=>r.find(u=>u.startsWith(c+".")),s=c=>r.find(u=>a[u]?.attributes?.device_class===c),l=(c,u="entity")=>c?{[u]:c}:{};if(kt[e])return l(o(kt[e]));switch(e){case"compact":return l(n.find(Qe)??o("sensor")??r[0]);case"square":case"panel":return l(o("sensor")??r[0]);case"room":return{...l(s("temperature"),"temperature_entity"),...l(s("humidity"),"humidity_entity")};case"activities":{let c=o("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(o("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=s("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(o("light"))}}function Rt(e,t=ke(e)){let n=ke(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!Qe(e.entity))throw Error("Signature Cards: invalid entity.");let i=kt[n];if(i&&e.entity&&!e.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="humidifier"&&e.light_entity&&(!Qe(e.light_entity)||!e.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(["thermostat","cover"].includes(n)&&e.automation_entity&&!Qe(e.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(n==="thermostat"){if(e.mode_entity&&!Qe(e.mode_entity))throw Error("Signature Cards: invalid mode entity.");if(e.climate_controls!=null&&typeof e.climate_controls!="boolean")throw Error("Signature Cards: climate controls must be a boolean.");if(e.mode_buttons!=null&&(!Array.isArray(e.mode_buttons)||e.mode_buttons.some(a=>!a||typeof a!="object"||Array.isArray(a)||a.name!=null&&typeof a.name!="string")))throw Error("Signature Cards: mode buttons must be a list of objects.")}if(e.range){let{entity:a,min:r,max:o,step:s=1,end_value:l}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,o,s].every(Number.isFinite)||s<=0||r>=o||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((o-r)/s)))throw Error("Signature Cards: invalid range control.")}if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(a=>!Qe(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function Ui(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(e)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||e==="activities"||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var Ji={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function G(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(Ji,i)?`var(--${i}-color, ${Ji[i]})`:globalThis.CSS?.supports("color",n)?n:t}function $(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Ao(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,a=>a+a).join("")),t.match(/../g).map(a=>Number.parseInt(a,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}function So(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=[];for(let o of e.values){let s=$(o?.value),l=Ao(o?.color);s!==null&&l&&n.push({at:s,rgb:l})}if(!n.length)return null;n.sort((o,s)=>o.at-s.at);let i=$(t);if(i===null)return"var(--secondary-text-color, #888)";let a=o=>`rgb(${o.join(", ")})`,r=n[0];for(let o of n.slice(1)){if(i<=o.at){if(e.transition==="hard"||i<=r.at)return a(r.rgb);let s=(i-r.at)/(o.at-r.at);return a(r.rgb.map((l,c)=>Math.round(l+s*(o.rgb[c]-l))))}r=o}return a(r.rgb)}function Le(e,t,n,i){let a=n.states?.[i],r=t.color_thresholds,s=n.states?.[r?.entity||i]?.state,l=So(r,s),c=G(t.color),u=l||G(t.background||t.color);e.style.color=l||G(t.icon_color,c),e.style.backgroundColor=l&&r.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${u} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let h=!a||["unknown","unavailable"].includes(a.state),m=$(t.icon_opacity);i&&h&&(m=$(t.icon_opacity_unavailable)??m),e.style.opacity=m===null?"":String(Math.max(0,Math.min(1,m)))}function Dt(e){let t=e?.attributes?.supported_color_modes;return Array.isArray(t)&&t.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function st(e,t=!0){let n=e?.attributes?.rgb_color;return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!t||Dt(e))?n:void 0}function Gi(e){let t=i=>i.reduce((a,r,o)=>{let s=r/255,l=s<=.04045?s/12.92:((s+.055)/1.055)**2.4;return a+l*[.2126,.7152,.0722][o]},0),n=t(e);return[255,28].some(i=>{let a=t(e.map(r=>r*.16+i*.84));return(Math.max(n,a)+.05)/(Math.min(n,a)+.05)<3.05})}var Co=/^[a-z0-9_]+\.[a-z0-9_]+$/,zo=/^(entity|entity_id|entities|entity_ids|primary|secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,Eo={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},Mo={active:"mdi:exclamation",pending:"mdi:clock-outline"},Lo={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},Dn="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",Wn=new WeakMap,Xi=new WeakMap,qn=new WeakMap;function $n(e){return typeof e=="string"&&Co.test(e)}function pe(e){if(!e||typeof e!="object")return[];let t=Wn.get(e);if(t)return t;let n=new Set;function i(r){$n(r)&&n.add(r)}function a(r,o){if(typeof r=="string"){if(zo.test(o)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let s of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(r))for(let s of r)a(s,o);else if(r&&typeof r=="object")for(let[s,l]of Object.entries(r))if(s==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(s)||a(l,s)}return i(e.entity),a(e,""),t=Object.freeze([...n]),Wn.set(e,t),t}function Vn(e,t){let n=e?.sensors?.[t];return $n(n)?n:Eo[t]}function At(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function Wt(e,t){let n=e?.alert_manager,i=ke(e),a=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),r=a?a.map(s=>At(n,s?.alert_manager)):[];(!a||i==="header")&&r.push(n);let o=new Set;for(let s of r)s!==!1&&(o.add(Vn(s,"active")),o.add(Vn(s,"pending")));return[...o]}var Yi={records:new Map,truncated:!1};function No(e,t,n){let i=t.states?.[n],a=e.get(n);if(!i)return e.delete(n),Yi;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return e.delete(n),Yi;let o=i.attributes?.alerts_revision;if(o!=null&&a?.revision===o&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let h of l){if(typeof h?.id!="string"||!$n(h.entity_id))continue;let[m,p]=h.id.split(":");if(!m||!p)continue;let y=m==="rule"?null:m,g={id:h.id,pack:y,rule:y?null:p},f=s.get(h.entity_id);f?f.push(g):s.set(h.entity_id,[g])}let c=Number(i.attributes?.alerts_omitted)>0,u={records:s,truncated:c};return e.set(n,{source:i,revision:o,count:r,index:u}),u}function Rn(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function To(e,t,n,i){let a=Rn(n?.entities,t);if(a?.exclude===!0)return null;let r=null;for(let l of e){if(Array.isArray(a?.exclude)&&a.exclude.includes(l.pack??l.rule))continue;let c,u;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(a?.packs||{},l.pack))continue;c=Rn(n?.packs,l.pack),u=Rn(a?.packs,l.pack)}let h=[u,a,c,n];i==="pending"&&h.find(m=>m?.ignore_pending!=null)?.ignore_pending===!0||(!r||l.id<r.record.id)&&(r={record:l,policies:h})}if(!r)return null;let o=Lo[i],s=Mo[i];for(let l of r.policies.reverse()){o=G(l?.colors?.[i],o);let c=l?.icons?.[i];typeof c=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(c)&&(s=c)}return{id:r.record.id,entity:t,state:i,icon:s,color:o}}function Vt(e,t,n=pe(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let a=e.connection||e,r=Xi.get(a);r||Xi.set(a,r=new Map);let o=!1;for(let s of["active","pending"]){let l=No(r,e,Vn(i,s));o||=l.truncated;for(let c of n){let u=l.records.get(c);if(!u)continue;let h=To(u,c,i,s);if(h)return{...h,truncated:o}}}return null}function ge(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=Vt(e,t,n);if(!i)return null;let a=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",r),o.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${Dn})`,o.style.boxShadow=`0 0 0 2px ${Dn}`,o.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function ye(e,t,n,i){let a=n?.alert_manager?.color_card===!0?Vt(t,n,i):null,r=qn.get(e);if(!a){r&&e.style.backgroundColor===r.applied&&(e.style.backgroundColor=r.original),qn.delete(e);return}let o=r&&e.style.backgroundColor===r.applied?r.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${Dn})`,qn.set(e,{original:o,applied:e.style.backgroundColor})}function Hn(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(Wn.set(t,Object.freeze([...new Set([...pe(e),...pe(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>Hn(n,t.items?.[i])))}function Te(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":e.formatEntityAttributeValue?.(i,n)??String(a)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function ae(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function $t(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function Zi(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return ae(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=e,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}function Ie(e,t,n={}){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=e?.themes?.darkMode,o=r==null?null:r?a.image_dark:a.image_light,s=e?.states?.[t]?.attributes.entity_picture,l=a.media_artwork===!0&&$t(s),c=l||$t(o)||$t(a.image)||!i&&!n.icon&&$t(s);if(!c)return Zi(e,t,n);let u=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),h=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),m=r?a.index_dark??a.index:a.index,p=Number(m??0),y=!l&&(u>1||h>1);if(y&&(!Number.isInteger(p)||p<0||p>=h*u||m==="")){let x=document.createElement("span");return x.dataset.artwork="empty",x.setAttribute("aria-hidden","true"),x}let g=document.createElement("img");g.alt="",g.draggable=!1,g.decoding="async";let f=document.createElement("span");if(f.dataset.artwork=y?"atlas":"image",f.setAttribute("aria-hidden","true"),f.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",g.addEventListener("error",()=>f.replaceChildren(Zi(e,t,n)),{once:!0}),y){let x=(_,A)=>A===1?0:Math.max(-50,Math.min(50,Number(_)||0));g.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(g.style,{width:u*100+"%",height:h*100+"%",left:-(p%u*100+x(a.offset_x,u))+"%",top:-(Math.floor(p/u)*100+x(r?a.offset_y_dark??a.offset_y:a.offset_y,h))+"%"})}else g.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return g.src=c,f.append(g),f}function me(e,t,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===t?a:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var Kn=new WeakMap;function re(e,t,n,i,a={}){let r=Kn.get(e);if(r){Object.assign(r,{hass:t,host:n,entityId:i,config:a});return}let o={hass:t,host:n,entityId:i,config:a};Kn.set(e,o);let s,l,c,u=!1,h=!1,m=f=>{let x=o.config[f+"_action"];return x&&x!=="none"&&x.action!=="none"},p=f=>{e.isConnected&&me(o.hass,o.host,o.entityId,o.config[f+"_action"],e)},y=f=>{for(let x of f.composedPath()){if(x===e)break;if(x?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||Kn.has(x))return!0}return!1},g=()=>{clearTimeout(s),c=null};e.addEventListener("pointerdown",f=>{y(f)||f.button!==0||f.isPrimary===!1||(g(),h=u=!1,c=[f.clientX,f.clientY],m("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,u=!0,p("hold")},500)))}),e.addEventListener("pointermove",f=>{c&&Math.hypot(f.clientX-c[0],f.clientY-c[1])>8&&(h=!0,g())});for(let f of["pointercancel","pointerleave"])e.addEventListener(f,()=>{c&&(h=!0),g()});e.addEventListener("pointerup",g),e.addEventListener("contextmenu",f=>{!y(f)&&m("hold")&&f.preventDefault()}),e.addEventListener("click",f=>{if(!y(f)){if(f.stopPropagation(),u||h){u=h=!1;return}if(!m("double_tap")||f.detail===0){p("tap");return}l!=null?(clearTimeout(l),l=null,p("double_tap")):l=setTimeout(()=>{l=null,p("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",f=>{!y(f)&&!f.repeat&&(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),f.stopPropagation(),p("tap"))}))}var lt=`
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
`,Po=e=>e;function jo(e,t=v("button","select-face")){let n=!t.firstChild,i=n?v("span","selector-icon",t):null,a=n?v("span","caption",t):null,r=ae("mdi:chevron-down");r.className="chevron",t.append(r),t.slot="trigger";let o=v("div","sub selector"),s=v("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(t);let l=v("select","selector-fallback",o),c=[],u,h,m,p=[],y;function g(x,_){l.disabled||x===m||!c.includes(x)||e(x,_)}s.addEventListener("wa-select",x=>g(x.detail?.item?.value,t)),l.addEventListener("change",()=>{let x=l.value;l.value=m,g(x,l)});function f({values:x,value:_,label:A,caption:z,glyph:S,disabled:C=!1,optionLabel:M=Po}){c=x;let d=JSON.stringify(c);if(d!==u||M!==h){for(let T of p)T.remove();p=c.map(T=>{let b=v("ha-dropdown-item");return b.setAttribute("value",T),O(b,M(T)),b}),s.append(...p),l.replaceChildren(...c.map(T=>new Option(M(T),T))),u=d,h=M}m=_,l.value=m;for(let T of p)T.toggleAttribute("selected",T.getAttribute("value")===m);l.disabled=t.disabled=C||!c.length,l.disabled&&s.open&&(s.open=!1),l.setAttribute("aria-label",A),t.setAttribute("aria-label",A),t.title=A,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(O(a,z),S!==y&&(i.replaceChildren(...S?[ae(S)]:[]),y=S),i.hidden=!S)}return{el:o,face:t,chevron:r,select:l,update:f}}function $e(e,t,n){let i,a=jo((r,o)=>{let{hass:s,id:l,domain:c,media:u}=i;me(s,e,l,{action:"perform-action",perform_action:c+(u?".select_source":".select_option"),target:{entity_id:l},data:u?{source:r}:{option:r}},o)},t);return{...a,update(r,o,s,l=!1,c={}){let u=o?.split(".")[0],h=u==="media_player",m=r.states?.[o],p=m?.attributes?.[h?"source_list":"options"],y=Array.isArray(p)?p:[],g=(h?m?.attributes?.source:m?.state)??"",f=s||m?.attributes?.friendly_name||o||"—",x=n?y.includes(g)?n(g):"—":h?g:m&&Te(r,o);i={hass:r,id:o,domain:u,media:h},a.update({values:y,value:g,label:f,optionLabel:n,caption:c.show_state===!1?c.name:x||c.name||f,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(u)||["unknown","unavailable"].includes(m?.state)})}}}var Io=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function qe(e,t,n,i,a=!1){let r=e.states?.[t],o=n?r?.attributes?.[n]:r?.state,s=$(o),l=s!==null,c=l&&!n?String(r?.attributes?.unit_of_measurement??""):"";if(l&&Number.isInteger(i)&&i>=0&&i<=6){let p=new Intl.NumberFormat(e.locale?.language||e.language,{maximumFractionDigits:i,minimumFractionDigits:a?i:0}).format(s);return{value:p,unit:c,text:c?`${p} ${c}`:p,numeric:l}}let u=String(Te(e,t,n)??"—"),h=c&&u.endsWith(c)?u.slice(0,-c.length).trimEnd():u,m=c&&!u.endsWith(c)?`${u} ${c}`:u;return{value:h,unit:c,text:m,numeric:l}}function He(e,t,n){let i=qe(e,t,n.attribute,n.precision,n.fixed_precision);return n.numeric_only&&!i.numeric?"—":i.text}function Fe(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let r=String(t);return Io.test(r)?{text:qe(e,r).text,entity:r}:{text:r}}let i=t.entity||n;return{text:t.text==null?qe(e,i).text:String(t.text),entity:i}}var Fo=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),Oo={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Ht(e){let t=e.entity?.split(".")[0],n=Oo[t]||(Fo.has(t)?"toggle":"none");return e.controls===!1?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":e.controls?e.controls===n?n:"none":n}function Jn(e,t="°C"){if(!Kt(e))return null;let n=e.attributes;return Xn(e,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(t==="°F"?1:.5))}function Bo(e,t=!1,n="°C"){let i=e?.attributes||{},a=t?Jn(e,n):Xn(e,e?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function Gn(e){let t=e?.attributes||{};return Xn(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function Xn(e,t,n,i,a){let[r,o,s,l]=[t,n,i,a].map($);if([r,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(e?.state))return null;let c=u=>Math.min(s,Math.max(o,Number((r+u*l).toFixed(10))));return{value:r,min:o,max:s,step:l,down:c(-1),up:c(1)}}function Kt(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function St(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function ct(e,t){e.setAttribute("aria-label",t),e.title=t}function Un(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function Oe(e,t){return!!((e?.attributes?.supported_features||0)&t)}function Ut(e,t,n){let i=t.entity,a=i?.split(".")[0],r=Ht(t),o=[],s,l,c,u,h,m=()=>me(s,n,i,{action:"more-info"}),p=(f,x={})=>me(s,n,i,{action:"perform-action",perform_action:`${a}.${f}`,target:{entity_id:i},data:x}),y=f=>{s=f,l=s.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let x of o)x();e.hidden=![...e.children].some(x=>!x.hidden)};function g(f,x,_,A,z,S){let C=Un(e);return C.append(ae(f)),C.addEventListener("click",A),o.push(()=>{ct(C,St(s,x,_)),C.hidden=S?!S():!1,C.disabled=c||(z?!z():!1)}),C}if(r==="toggle"){let f=Un(e,"switch");f.setAttribute("role","switch"),f.addEventListener("click",()=>me(s,n,i,{action:"toggle"})),o.push(()=>{ct(f,l?.attributes?.friendly_name||t.name||i),f.setAttribute("aria-checked",String(l?.state==="on")),f.disabled=c})}else if(["number","climate","humidity"].includes(r)){let z=function(M){if(u||!h||h[M]===h.value)return;u={before:h.value,timer:setTimeout(()=>{u=void 0,y(s)},5e3)};let d=h[M];y(s),p(`set_${_}`,{[_]:d})},f=r==="climate",x=r==="humidity",_=f?"temperature":x?"humidity":"value",A=()=>x?"%":f?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{h=x?Gn(l):Bo(l,f,A()),u&&u.before!==h?.value&&(clearTimeout(u.timer),u=void 0)});let S=()=>x?l?.attributes?.humidity!=null:!f||Kt(l);g("mdi:minus","Diminuer","Decrease",()=>z("down"),()=>h&&h.down!==h.value&&!u,S);let C=Un(e);C.addEventListener("click",m),o.push(()=>{C.hidden=!S();let M=h?.value;C.textContent=M==null?"—":`${new Intl.NumberFormat(s.locale?.language||s.language,{maximumFractionDigits:10}).format(M)}${A()?` ${A()}`:""}`,ct(C,`${St(s,"Détails","Details")} · ${C.textContent}`)}),g("mdi:plus","Augmenter","Increase",()=>z("up"),()=>h&&h.up!==h.value&&!u,S)}else if(r==="cover"){let x=function(_){if(l?.attributes?.assumed_state)return!0;let A=$(l?.attributes?.current_position);return _?l?.state!=="opening"&&(A===null?l?.state!=="open":A<100):l?.state!=="closing"&&(A===null?l?.state!=="closed":A>0)},f=_=>Oe(l,_);g("mdi:chevron-up","Ouvrir","Open",()=>p("open_cover"),()=>x(!0),()=>f(1)),g("mdi:stop","Arrêter","Stop",()=>p("stop_cover"),null,()=>f(8)),g("mdi:chevron-down","Fermer","Close",()=>p("close_cover"),()=>x(!1),()=>f(2))}else if(r==="media"){let f=()=>l?.state==="playing",x=()=>["off","standby"].includes(l?.state),_=t.hide||{},A=()=>x()?"turn_on":"turn_off";g("mdi:power","Marche / arrêt","Power",()=>p(A()),null,()=>!_.power_button&&Oe(l,x()?128:256)),g("mdi:skip-previous","Précédent","Previous",()=>p("media_previous_track"),()=>!x(),()=>!_.previous_button&&Oe(l,16)),g("mdi:skip-next","Suivant","Next",()=>p("media_next_track"),()=>!x(),()=>!_.next_button&&Oe(l,32));let z=()=>f()?Oe(l,1)?"media_pause":"media_stop":"media_play",S=g("mdi:play","Lecture","Play",()=>p(z()),()=>!x(),()=>!_.play_pause_button&&Oe(l,f()?4097:16384));o.push(()=>{let T=z(),b={media_pause:"pause",media_stop:"stop",media_play:"play"}[T];S.firstChild.icon=`mdi:${b}`;let N=T==="media_stop"?St(s,"Arrêter","Stop"):f()?"Pause":St(s,"Lecture","Play");ct(S,N)});let C=g("mdi:volume-high","Couper le son","Mute",()=>p("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!x(),()=>!_.volume_button&&Oe(l,8));o.push(()=>{let T=l?.attributes?.is_volume_muted===!0;C.firstChild.icon=T?"mdi:volume-off":"mdi:volume-high",C.setAttribute("aria-pressed",String(T)),T&&ct(C,St(s,"Rétablir le son","Unmute"))});let M=()=>!_.volume_button&&Oe(l,1024)&&!Oe(l,4);g("mdi:volume-minus","Baisser le volume","Volume down",()=>p("volume_down"),()=>!x(),M),g("mdi:volume-plus","Monter le volume","Volume up",()=>p("volume_up"),()=>!x(),M);let d=document.createElement("input");d.type="range",d.min="0",d.max="100",d.step="1",e.append(d),d.addEventListener("change",()=>{p("volume_set",{volume_level:Number(d.value)/100})===!1&&(d.value=String(Math.round(($(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let T=$(l?.attributes?.volume_level);d.hidden=_.volume_button===!0||!Oe(l,4),d.disabled=c||x()||T===null,d.matches(":active")||(d.value=String(Math.round((T??0)*100))),ct(d,"Volume"),d.setAttribute("aria-valuetext",`${d.value} %`)})}else if(r==="select"){let f=$e(n);e.append(f.el),o.push(()=>f.update(s,i,t.name,c,{...t,show_state:!0}))}return{update:y,dispose(){clearTimeout(u?.timer)}}}function Qi(e,t,n){let{entity:i,min:a,max:r,step:o=1,end_value:s,unit:l=""}=t,c=v("div","range",e),u=G(t.color,"");u&&c.style.setProperty("--range-accent",u);let h=v("output","range-value",c),m=v("input","range-input",c),p=v("span","range-error",c);p.hidden=!0,p.setAttribute("role","alert"),m.type="range",m.min=a,m.max=s==null?r:r+o,m.step=o;let y,g,f=!1,x;function _(S){let C=S==null?"—":S===s?s:[S,l].filter(M=>M!=="").join(" ");c.style.setProperty("--range-fill",(Number(m.value)-a)/(Number(m.max)-a)*100+"%"),O(h,C),m.setAttribute("aria-valuetext",C)}let A=()=>s!=null&&Number(m.value)>r?s:m.value;function z(S){y=S;let C=y.states?.[i],M=C?.state;if(g!==void 0&&M===g&&(clearTimeout(x),g=void 0),m.disabled=!C||["unknown","unavailable"].includes(M)||g!==void 0,m.setAttribute("aria-label",t.label||C?.attributes?.friendly_name||i),g!==void 0||f)return;let d=M!=null&&M!==""&&Number.isFinite(Number(M));m.value=s!=null&&M===s?m.max:d?Math.min(Number(M),r):a,_(s!=null&&M===s||d?M:null)}m.addEventListener("input",()=>{f=!0,p.hidden=!0,_(A())});for(let S of["blur","pointercancel"])m.addEventListener(S,()=>{f=!1,z(y)});return m.addEventListener("change",()=>{f=!1;let S=A();if(S===y.states[i]?.state){z(y);return}let C=i.split(".")[0];if(me(y,n,i,{action:"perform-action",perform_action:C+".set_value",target:{entity_id:i},data:{value:C==="input_text"?S:Number(S)}},m)===!1){z(y);return}g=S,m.disabled=!0,x=setTimeout(()=>{g=void 0,O(p,(y.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),p.hidden=!1,z(y)},8e3)}),{update:z,dispose(){clearTimeout(x)}}}var Jt=`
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
.has-range .lane:first-child:not([hidden]) { justify-content:flex-end }
.has-range .lane:first-child:not([hidden]):has(> :only-child) { display:flex }
.has-range .range-input::-webkit-slider-runnable-track { height:6px;border-radius:6px;background:linear-gradient(to right,currentColor var(--range-fill),var(--divider-color) var(--range-fill)) }
.has-range .range-input::-webkit-slider-thumb { appearance:none;width:20px;height:20px;margin-top:-7px;border-radius:50%;background:var(--signature-switch-thumb-color,#fff);box-shadow:0 1px 5px #0003 }
.has-range .range-input::-moz-range-track { height:6px;border-radius:6px;background:var(--divider-color) }
.has-range .range-input::-moz-range-progress { height:6px;border-radius:6px;background:currentColor }
.has-range .range-input::-moz-range-thumb { width:20px;height:20px;border:0;border-radius:50%;background:var(--signature-switch-thumb-color,#fff);box-shadow:0 1px 5px #0003 }
`;var Xt=new WeakMap,Gt={action:"more-info"},ea={action:"none"},qo=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function Ro(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:r||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&qo.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function Do(e,t){let{fill:n,entity:i}=t;if(!n||n.enabled===!1||!["none","toggle"].includes(Ht(t)))return null;let a=e.states?.[i],r=$(a?.state),o=n.reference_entity&&e.states?.[n.reference_entity],s=$(n.reference_entity?o?.state:n.max);return n.reference_entity&&(a?.attributes?.unit_of_measurement??"")!==(o?.attributes?.unit_of_measurement??"")||r===null||s===null||s<=0?null:Math.min(100,Math.max(0,r/s*100))}function Wo(e,t,n){if(!n||!t.includes("**")){O(e,t);return}if(e.dataset.boldText===t&&e.querySelector("strong"))return;e.dataset.boldText=t;let i=t.split(/(\*\*[^*]+\*\*)/g);e.replaceChildren(...i.map(a=>{if(!a.startsWith("**")||!a.endsWith("**"))return document.createTextNode(a);let r=v("strong");return r.textContent=a.slice(2,-2),r}))}function Vo(e,t,n,i,a,r){let o=n.entity||a.entity;if(n.type==="select"){let y=$e(i);return e.append(y.el),y.el.dataset.pinIndex=String(r+1),y.el.dataset.classes=n.css_class||"",Number.isFinite(n.width)&&(y.el.style.maxWidth=n.width+"px"),y.el.classList.toggle("flat",n.show_background===!1),n.subtitle&&O(v("span","sub-detail",y.face),n.subtitle),g=>{y.el.hidden=!Me(g,n.visibility,o),y.update(g,o,n.name,!1,n)}}let s=n.type==="mode_badge"&&a.show_icon!==!1,l=n.type==="switch",c=v("button",s?"mode-badge":l?"switch":"sub",s?t:e);c.dataset.classes=n.css_class||"",c.dataset.pinIndex=String(r+1),Number.isFinite(n.width)&&(c.style.width=n.width+"px");let u=!l&&!s&&n.show_icon!==!1&&(n.icon||n.image||n.illustration||n.show_icon===!0||!n.show_state&&!n.name)?v("span","sub-icon",c):null,h=l?null:v("span","caption",c),m=!l&&!s&&n.subtitle?v("span","sub-detail",c):null;m&&O(m,n.subtitle);let p;return c.classList.toggle("flat",!!n&&(n.show_background===!1||n.color_thresholds?.background===!1)),l&&c.setAttribute("role","switch"),y=>{if(c.hidden=!Me(y,n.visibility,o),c.hidden)return;let g=y.states?.[o],f=n.name??(n.show_name||s?g?.attributes?.friendly_name:"");s&&!n.name&&(f=g?.state==="on"?"Auto":g?.state==="off"?(y.language||"").startsWith("fr")?"Manuel":"Manual":"—");let x=n.show_state??(!u&&!f&&!l),_=[n.show_name===!1?"":f,x?He(y,o,n):""].filter(Boolean).join(" "),A=String(_||f||g?.attributes?.friendly_name||o||"—"),z=$(n.opacity);if(c.style.opacity=z===null?"":String(Math.max(0,Math.min(1,z))),l&&n.color&&c.style.setProperty("--switch-accent",G(n.color,"var(--accent)")),!l&&!s&&n.color&&(c.style.color=G(n.color,"")),!s&&!l&&n.show_background!==!1&&n.background&&(c.style.backgroundColor=G(n.background,"")),c.style.setProperty("--sub-border",G(n.border_color,"transparent")),c.setAttribute("aria-label",[A,n.subtitle].filter(Boolean).join(" · ")),c.title=A,h&&O(h,s?A.charAt(0):_),l&&c.setAttribute("aria-checked",String(g?.state==="on"||g?.state==="locked")),u){let C=[n.image,n.illustration,y.themes?.darkMode,n.icon||g?.attributes?.icon,g?.attributes?.entity_picture,!!g];(!p||C.some((M,d)=>M!==p[d]))&&(u.replaceChildren(Ie(y,o,n)),p=C),u.firstChild?.localName==="ha-state-icon"&&(u.firstChild.hass=y,u.firstChild.stateObj=g),(n.color||n.icon_color||n.color_thresholds)&&(Le(u,{...n,show_background:!1},y,o),n.color_thresholds&&n.color_thresholds.background!==!1&&n.show_background!==!1&&(c.style.backgroundColor=`color-mix(in srgb, ${u.style.color} 16%, var(--surface))`))}s&&n.background&&(c.style.backgroundColor=G(n.background,"")),s&&n.color&&(c.style.color=G(n.color,""));let S=l||s?{action:"toggle"}:o?Gt:ea;re(c,y,i,o,{...n,tap_action:n.tap_action??S})}}function $o(e,t){let n=v("style");n.textContent=Jt;let i=v("ha-card");i.classList.toggle("commands-only",t.commands_only===!0),i.classList.toggle("presence-indicators",t.presence_indicators===!0),i.classList.toggle("controls-stacked",t.control_layout==="stacked"),i.classList.toggle("subs-below",t.sub_button_layout==="below"),i.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(i.classList.add("subs-columns"),i.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&i.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(n,i);let a=v("div","gauge",i),r=v("button","main",i),o=v("div","identity",i),s=v("span","icon-box",o),l=v(t.icon_actions?"button":"span","icon",s),c=v("span","words",o),u=v("span","name",c),h=v("button","secondary",c),m=t.value_style==="button"&&!!t.entity,p=v(t.entity?"button":"span","value",i),y=v("span","reading",p),g=v("span","unit",p),f=v("div","subs",i),x=v("div","controls",i);t.sub_buttons_position==="end"&&i.append(f);let _=t.range&&Qi(i,t.range,e.host);i.classList.toggle("has-range",!!_);let A=Ut(x,t,e.host),z=(t.sub_buttons??[]).filter(Boolean),S=new Map;function C(E){if(!E)return f;if(!S.has(E)){let L=v("div","lane",f);L.dataset.group=E,S.set(E,L)}return S.get(E)}let M=z.map((E,L)=>Vo(C(E.group_name),s,E,e.host,t,L)),d=pe(t),T,b,N={root:e,config:t,card:i,update:w,dispose(){A.dispose(),_?.dispose()}};function w(E){let L=t.entity,P=E.states?.[L],q=Ht(t),Y=t.compact_mode==="value",Q=t.name??P?.attributes?.friendly_name??L??"—",V=!!L||[t.tap_action,t.hold_action,t.double_tap_action].some(Boolean),R=t.tap_action??(L?Gt:ea);r.hidden=!V||t.presence_indicators===!0,r.setAttribute("aria-label",String(Q)),re(r,E,e.host,L,{...t,tap_action:R}),i.style.setProperty("--accent",G(t.color)),i.dataset.controlKind=q,i.classList.toggle("no-hover",t.hover===!1),i.classList.toggle("tinted",String(t.color_background).toLowerCase()==="true"),i.style.borderColor=G(t.border_color,"");let ne=$(t.flat_button_padding);ne!==null&&i.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,ne))}px`);let oe=Do(E,t);a.hidden=oe===null,oe!==null&&i.style.setProperty("--fill",`${oe}%`),u.hidden=t.show_name===!1,u.classList.toggle("two-lines",t.name_lines===2||!Y),O(u,String(Q));let J=qe(E,L,t.attribute,t.precision);if(t.state!=null){let B=String(t.state),W=B.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);J={text:B,value:W?W[1].trim():B,unit:W?.[2]||"",numeric:$(B)!==null||!!W}}p.hidden=!Y||t.show_state===!1||["number","climate","humidity"].includes(q)||!L&&t.state==null,p.classList.toggle("button",m),p.classList.toggle("flat",t.value_background===!1),p.classList.toggle("textual",!J.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(J.value)),L&&(re(p,E,e.host,L,{tap_action:Gt}),p.setAttribute("aria-label",`${Q} · ${J.text}`)),O(y,J.value),O(g,J.unit),g.hidden=!J.unit;let K=Fe(E,t.secondary,L);t.secondary==null&&!Y&&t.show_state!==!1&&(L||t.state!=null)&&(K.text=q==="media"&&P?.attributes?.media_title?[P.attributes.media_title,P.attributes.media_artist].filter(Boolean).join(" · "):J.text),h.hidden=!K.text,h.classList.toggle("multiline",t.multiline===!0||Y&&t.secondary!=null&&t.multiline!==!1),h.classList.toggle("action",!!K.entity),h.tabIndex=K.entity?0:-1,K.entity&&re(h,E,e.host,K.entity,{tap_action:Gt}),Wo(h,K.text,t.secondary_bold);let ee=P?.attributes?.[t.secondary_swatch_attribute];if(t.secondary_swatch_attribute&&K.text&&!["unknown","unavailable"].includes(P?.state)&&P?.attributes?.[t.secondary_swatch_empty_attribute]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(ee)&&!(ee.length===9&&ee.endsWith("00"))){let B=v("span","secondary-swatch");B.style.backgroundColor=ee.slice(0,7),h.querySelector(".secondary-swatch")?.remove(),h.prepend(B)}else h.querySelector(".secondary-swatch")?.remove();o.hidden=!!t.commands_only||t.presence_indicators===!0,t.icon_actions&&(l.setAttribute("aria-label",t.icon_actions.label||Q),re(l,E,e.host,L,t.icon_actions));let ie=[!!P,P?.attributes?.entity_picture,P?.attributes?.icon,E.themes?.darkMode];(!T||ie.some((B,W)=>B!==T[W]))&&(l.replaceChildren(Ie(E,L,t)),T=ie),l.firstChild?.localName==="ha-state-icon"&&(l.firstChild.hass=E,l.firstChild.stateObj=P);let j=t.icon_rgb&&st(P),D=j?"rgb("+j.join(", ")+")":void 0;Le(l,D?{...t,color:D,icon_color:D}:Ro(t,P,q),E,L),l.style.stroke=t.icon_rgb_outline&&j&&Gi(j)?"var(--primary-text-color)":"",l.style.strokeWidth=l.style.stroke?"1.5px":"",l.hidden=t.show_icon===!1,b?.remove(),b=ge(E,t,d),b?(s.append(b),s.style.minWidth=l.hidden?"16px":""):s.style.minWidth="",s.hidden=l.hidden&&!b;for(let B of M)B(E);for(let B of S.values())B.hidden=![...B.children].some(W=>!W.hidden);f.hidden=![...f.children].some(B=>!B.hidden),_?.update(E),A.update(E),ye(i,E,t,d),t.commands_only&&Ze(N,!f.hidden||e.host.editMode||e.host.preview)}return N}function Yt(e,t,n){let i=Xt.get(e);if(!i||i.config!==t||i.card.parentNode!==e){let a=i?.ownsHidden;i?.dispose(),i=$o(e,t),i.ownsHidden=a,Xt.set(e,i),a&&!t.commands_only&&Ze(i,!0)}i.update(n)}function Zt(e){let t=Xt.get(e);t&&Ze(t,!0),t?.dispose(),Xt.delete(e)}var Qt=10;function dt(e){let t=v("div","scale",e),n=v("div","ticks",t);n.setAttribute("aria-hidden","true");let i=v("div","graduations",n),a=Array.from({length:Qt+1},(o,s)=>{let l=v("span","mark",i);return l.style.setProperty("--mark",s/Qt*100+"%"),l.toggleAttribute("data-major",s%(Qt/2)===0),l});v("span","knob",n);let r=v("input","ruler",t);return r.type="range",{scale:t,input:r,setBounds(o,s,l){r.min=String(o),r.max=String(s),r.step=String(l)},paint(o,s,l){l||(r.value=String(o));let c=Number(r.min),u=Number(r.max),h=Math.min(1,Math.max(0,(o-c)/(u-c)));t.style.setProperty("--position",h*100+"%"),a.forEach((m,p)=>m.toggleAttribute("data-reached",p/Qt<=h)),r.setAttribute("aria-valuetext",s)}}}function en(e,t,n,i){let a=i.mode_badge,r=a?.tap_action,o=typeof r=="string"?r:r?.action,s=v("span","mode-badge",t),l=o&&o!=="none"?v("button","mode-toggle",e):null;return s.setAttribute("role","img"),l&&s.setAttribute("aria-hidden","true"),(c,u,h=!1)=>{let m=String(a?.state??c.states?.[i.automation_entity]?.state??"").trim().toLowerCase(),p=m==="on"||m==="auto",y=["off","manuel","manual"].includes(m);if(s.hidden=!p&&!y||h&&!a,l&&(l.hidden=s.hidden),s.hidden)return;let g=p?u?"Automatique":"Automatic":u?"Manuel":"Manual";if(s.dataset.auto=String(p),O(s,p?"A":"M"),s.setAttribute("aria-label",g),l){let f=u?"Basculer le mode":"Switch mode";l.setAttribute("aria-label",`${g} · ${f}`),l.title=l.getAttribute("aria-label"),re(l,c,n,i.automation_entity||i.entity,{tap_action:r})}}}var Ho=[["off","Off","Off","mdi:power"],["cool","Froid","Cool","mdi:snowflake"],["heat","Chaud","Heat","mdi:fire"]],ia=new Map([["auto",["Auto","Auto"]],["quiet",["Silencieuse","Quiet"]],["low",["Faible","Low"]],["medium",["Moyenne","Medium"]],["middle",["Moyenne","Medium"]],["high",["Forte","High"]]]),ta=new Map([...ia.keys()].map((e,t)=>[e,t])),na=e=>ta.get(e.toLowerCase())??ta.size;function Ko(e){return Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&t.trim()))].sort((t,n)=>na(t)-na(n)):[]}function aa(e,t,n){let i=v("div","climate-footer",e),a=v("div","hvac-modes",i);a.setAttribute("role","group");let r=Ho.map(([N,w,E,L])=>{let P=v("button","hvac-mode-button",a);P.dataset.mode=N,P.append(ae(L));let q=v("span",null,P);return P.addEventListener("click",()=>T("hvac_mode",N,P)),{mode:N,fr:w,en:E,button:P,label:q}}),o=v("div","fan-footer",i);o.setAttribute("role","group");let s=v("span","fan-label",o);s.append(ae("mdi:fan"));let l=v("span",null,s),c=v("div","fan-stepper",o),u=v("button","fan-step",c);u.append(ae("mdi:minus"));let h=v("output","fan-level",c),m=v("span","fan-value",h),p=v("span","fan-bars",h);p.setAttribute("aria-hidden","true");let y=Array.from({length:3},()=>v("span",null,p)),g=v("button","fan-step",c);g.append(ae("mdi:plus"));let f,x,_,A,z,S,C,M=N=>N==="hvac_mode"?x?.state:x?.attributes?.fan_mode;function d(){clearTimeout(C),S=void 0}function T(N,w,E){let L=M(N);if(E.disabled||!w||w===L||S)return;S={key:N,previous:L},C=setTimeout(()=>{d(),b()},5e3),me(f,t,n,{action:"perform-action",perform_action:`climate.set_${N}`,target:{entity_id:n},data:{[N]:w}},E)===!1&&d(),b()}function b(){let N=M("hvac_mode"),w=x?.attributes?.hvac_modes;a.setAttribute("aria-label",A?"Mode de la climatisation":"HVAC mode");for(let{mode:R,fr:ne,en:oe,button:J,label:K}of r)J.hidden=!Array.isArray(w)||!w.includes(R),J.disabled=!_||!!S||J.hidden,J.setAttribute("aria-pressed",String(N===R)),O(K,A?ne:oe);a.hidden=r.every(({button:R})=>R.hidden);let E=A?"Ventilation":"Fan speed",L=M("fan_mode"),P=z.indexOf(L),q=ia.get(String(L).toLowerCase()),Y=z.filter(R=>R.toLowerCase()!=="auto"),Q=Math.round((Y.indexOf(L)+1)/Math.max(1,Y.length)*y.length),V=!_||N==="off"||!!S;o.hidden=!z.length,o.setAttribute("aria-label",E),o.toggleAttribute("data-disabled",!_||N==="off"),O(l,E),O(m,_?q?.[A?0:1]??L??"—":"—"),y.forEach((R,ne)=>R.toggleAttribute("data-filled",_&&ne<Q)),u.setAttribute("aria-label",A?"Réduire la ventilation":"Decrease fan speed"),g.setAttribute("aria-label",A?"Augmenter la ventilation":"Increase fan speed"),u.disabled=V||P<=0,g.disabled=V||P>=z.length-1,i.hidden=a.hidden&&o.hidden}return u.addEventListener("click",()=>T("fan_mode",z[z.indexOf(M("fan_mode"))-1],u)),g.addEventListener("click",()=>T("fan_mode",z[z.indexOf(M("fan_mode"))+1],g)),{update(N,w,E,L){f=N,x=w,_=E,A=L,z=Ko(x?.attributes?.fan_modes),S&&(!_||M(S.key)!==S.previous)&&d(),b()},dispose:d}}var ut=135,Ct=36,ra=e=>Math.max(-ut,Math.min(ut,e)),oa=e=>Array.from({length:Ct+1},(t,n)=>{let i=2*Math.PI*n/Ct;return`${50+e*Math.cos(i)}% ${50+e*Math.sin(i)}%`}),Uo=`polygon(evenodd,${[...oa(50),...oa(27.5)].join(",")})`;function sa(e,t){let n=v("div","dial-meter",e),i=v("div","dial-face",n),a=v("div","scale dial-scale",i),r=v("div","ticks dial-ticks",a);r.setAttribute("aria-hidden","true");let o=Array.from({length:Ct+1},(x,_)=>{let A=v("span","dial-mark",r);return A.style.setProperty("--tick-angle",(2*_/Ct-1)*ut+"deg"),A.toggleAttribute("data-major",_%6===0),A}),s=v("span","dial-orbit",r);v("span","dial-knob",s);let l=v("input","ruler dial-input",a);l.type="range";let c=v("div","dial-hit",a);c.setAttribute("aria-hidden","true"),c.style.clipPath=Uo;let u=v("div","dial-bounds",n);u.setAttribute("aria-hidden","true");let h=v("span",null,u),m=v("span",null,u),p;function y(){let x=p?.id;p=void 0,x!=null&&c.hasPointerCapture(x)&&c.releasePointerCapture(x)}function g(x){let _=i.getBoundingClientRect(),A=x.clientX-_.left-_.width/2,z=x.clientY-_.top-_.height/2;return{angle:Math.atan2(A,-z)*180/Math.PI,distance:Math.hypot(A,z)/(_.width/2)}}function f(x){let _=Number(l.min),A=Number(l.max);l.valueAsNumber=_+(x+ut)/(2*ut)*(A-_),l.dispatchEvent(new Event("input"))}c.addEventListener("pointerdown",x=>{if(l.disabled||!x.isPrimary||x.button!==0)return;x.preventDefault();let{angle:_,distance:A}=g(x);A<.55||A>1.16||(l.focus({preventScroll:!0}),c.setPointerCapture(x.pointerId),p={id:x.pointerId,angle:_,rotation:ra(_)},f(p.rotation))}),c.addEventListener("pointermove",x=>{if(l.disabled||p?.id!==x.pointerId)return;let{angle:_,distance:A}=g(x);if(A<.35)return;let z=(_-p.angle+540)%360-180;p.rotation=ra(p.rotation+z),p.angle=_,f(p.rotation)}),c.addEventListener("pointerup",x=>{p?.id===x.pointerId&&(y(),l.disabled||l.dispatchEvent(new Event("change")))}),l.addEventListener("blur",y);for(let x of["pointercancel","lostpointercapture"])c.addEventListener(x,_=>{p?.id===_.pointerId&&(y(),t())});return{face:i,scale:a,input:l,setBounds(x,_,A){y(),l.min=String(x),l.max=String(_),l.step=String(A)},setLabels(x,_){O(h,x),O(m,_)},paint(x,_,A){A||(l.value=String(x));let z=Number(l.min),S=Number(l.max),C=Math.max(0,Math.min(1,(x-z)/(S-z)));a.style.setProperty("--dial-angle",(2*C-1)*ut+"deg"),o.forEach((M,d)=>M.toggleAttribute("data-reached",d/Ct<=C)),l.setAttribute("aria-valuetext",_)}}}var pt=`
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
`;var la=pt+`
ha-card { --heating-tone:light-dark(#a64239,#ec9382); --cooling-tone:light-dark(#26679d,#8fbfe4) }
ha-card[data-state=heating] { --device-tone:var(--heating-tone) }
ha-card[data-state=cooling] { --device-tone:var(--cooling-tone) }
ha-card[data-state=idle] { --device-tone:light-dark(#267060,#75b9a7) }
.current { color:var(--quiet); font-size:var(--signature-caption-font-size,11px); font-weight:400; line-height:1; white-space:nowrap }
.step ha-icon { transform:translateY(-5px) }
ha-card:has(.climate-footer:not([hidden])) { --climate-control-size:38px; padding-bottom:6px }
ha-card:not([data-dial]):has(.climate-footer:not([hidden])) :is(.controls,.step) {
  min-height:var(--climate-control-size);
}
ha-card:not([data-dial]):has(.climate-footer:not([hidden])) .scale { height:32px }
.climate-footer { margin-inline:4px; --climate-line:color-mix(in srgb,var(--ink) 10%,var(--surface)) }
.hvac-modes { display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); border-bottom:1px solid var(--climate-line) }
.hvac-mode-button {
  position:relative; display:flex; flex-wrap:wrap; align-content:center; align-items:center;
  justify-content:center; gap:0 5px; min-height:var(--climate-control-size); padding:3px 1px; border-radius:8px;
  font-size:var(--signature-caption-font-size,12px); font-weight:var(--signature-font-weight-semibold,600);
  overflow-wrap:anywhere; --mdc-icon-size:15px; --hvac-tone:var(--quiet);
}
.hvac-mode-button[data-mode=cool] { --hvac-tone:var(--cooling-tone) }
.hvac-mode-button[data-mode=heat] { --hvac-tone:var(--heating-tone) }
.hvac-mode-button[aria-pressed=true] { color:var(--hvac-tone) }
.hvac-mode-button[aria-pressed=true]::after {
  content:""; position:absolute; inset:auto 17% -1px; height:2px; border-radius:2px; background:currentColor;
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
  border-radius:11px; background:color-mix(in srgb,var(--ink) 5%,var(--surface));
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
  --dial-heading-height:32px;
  grid-template-rows:minmax(var(--dial-heading-height),1fr) auto auto; padding:6px 10px 9px;
}
ha-card[data-dial]:has(.mode-footer) { grid-template-rows:minmax(var(--dial-heading-height),1fr) auto auto auto }
[data-dial] .heading { min-height:var(--dial-heading-height); padding-inline:5px; gap:9px }
[data-dial] .icon { width:30px; height:30px; --mdc-icon-size:16px }
[data-dial] .mode-toggle { width:44px; height:44px }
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
.dial-ticks > .dial-mark,.dial-ticks > .dial-orbit {
  position:absolute; inset:0; transform:rotate(var(--tick-angle,var(--dial-angle)));
}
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
`;var tn=new WeakMap,ca=new Set(["unavailable","unknown"]),Jo=new Set(["heating","preheating"]);function Go(e,t){let n=e.host,i=t.entity,a=pe(t),r=v("style");r.textContent=la;let o=v("ha-card","thermostat");e.replaceChildren(r,o);let s=v("div","heading-row",o),l=v("button","heading",s),c=v("span","icon-box",l),u=ae("mdi:radiator");v("span","icon",c).append(u);let h=en(s,c,n,t),m=t.variant==="dial"?sa(o,D):null;o.toggleAttribute("data-dial",!!m);let p=v("span","name",l),y=v("div","controls",o),g=v("button","step",y);g.append(ae("mdi:minus"));let f=v("div","readings",m?.face??y),x=v("output","setpoint",f),_=v("span","reading",x),A=v("span","unit",x),z=v("span","current",f),S=v("button","step",y);S.append(ae("mdi:plus"));let C=m??dt(o),{scale:M,input:d}=C,T=t.climate_controls?aa(o,n,i):null,b,N,w,E,L,P,q,Y,Q,V,R=(t.mode_buttons??[]).flatMap(({name:W,state:Z,tap_action:se},xe)=>{let le=String(W??"").trim(),fe=String(Z??"").trim(),je=typeof se=="string"?se:se?.action;return!le||!fe||!je||je==="none"?[]:[{label:le,state:fe,action:se,index:xe}]}),ne=R.length?v("div","mode-footer",o):null,oe=ne&&v("div","mode-controls",ne);oe?.setAttribute("role","group");let J=R.map(({label:W,state:Z,action:se,index:xe})=>{let le=v("button","mode-button",oe);return le.dataset.pinIndex=xe+1,O(v("span",null,le),W),le.addEventListener("click",()=>{le.disabled||le.getAttribute("aria-pressed")==="true"||me(b,n,i,se,le)}),{button:le,state:Z}}),K;function ee(){let W=V??Y??w,Z=W==null?"—":P(W);O(_,Z),O(A,W==null?"":E),x.setAttribute("aria-label",W==null?"—":`${Z} ${E}`);let se=Y!=null;g.disabled=!N||se||N.down===N.value,S.disabled=!N||se||N.up===N.value,M.hidden=!N||N.min===N.max,d.disabled=M.hidden||se,!M.hidden&&C.paint(W,`${Z} ${E}`,V!=null)}function ie(){clearTimeout(Q),Y=void 0}function j(W,Z){if(V=void 0,!N||Y!=null||!Number.isFinite(W)||W===N.value||W<N.min||W>N.max){ee();return}me(b,n,i,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:i},data:{temperature:W}},Z)!==!1&&(Y=W,Q=setTimeout(()=>{ie(),ee()},5e3)),ee()}g.addEventListener("click",()=>j(N?.down,g)),S.addEventListener("click",()=>j(N?.up,S)),d.addEventListener("input",()=>{!N||Y!=null||!Number.isFinite(d.valueAsNumber)||(V=d.valueAsNumber,ee())}),d.addEventListener("change",()=>j(d.valueAsNumber,d));function D(){V=void 0,ee()}d.addEventListener("blur",D),d.addEventListener("pointercancel",D);function B(W){b=W;let Z=b.states?.[i],se=Z?.attributes??{},xe=!!Z&&!ca.has(Z.state),le=b.locale?.language||b.language||"en",fe=le.startsWith("fr"),je=E;E=b.config?.unit_system?.temperature||"°C",(!L||K!==le||E!==je)&&(L=new Intl.NumberFormat(le,{maximumFractionDigits:2}).format,P=m&&E==="°C"?new Intl.NumberFormat(le,{minimumFractionDigits:1,maximumFractionDigits:2}).format:L,K=le);let k=N;N=Jn(Z,E),!N||je!==E||k?.min!==N.min||k?.max!==N.max||k?.step!==N.step?(V=void 0,ie(),N&&C.setBounds(N.min,N.max,N.step)):k.value!==N.value&&ie(),m&&N&&m.setLabels(`${L(N.min)}°`,`${L(N.max)}°`),w=xe&&Kt(Z)?$(se.temperature):null;let I=String(t.name||se.friendly_name||i||"Thermostat");O(p,I),l.disabled=!i,l.setAttribute("aria-label",I),re(l,b,n,i,{...t,tap_action:t.tap_action??{action:"more-info"}}),d.setAttribute("aria-label",(fe?"Consigne":"Setpoint")+" · "+I),g.setAttribute("aria-label",fe?"Diminuer la consigne":"Decrease setpoint"),S.setAttribute("aria-label",fe?"Augmenter la consigne":"Increase setpoint");let X=!xe||Z.state==="off"?"off":Jo.has(se.hvac_action)?"heating":se.hvac_action==="cooling"?"cooling":"idle";o.dataset.state=X,typeof b.themes?.darkMode=="boolean"&&(o.style.colorScheme=b.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",G(t.color,"")),u.style.color=G(t.icon_color,""),u.icon=t.icon||se.icon||(X==="heating"?"mdi:fire":X==="cooling"?"mdi:snowflake":"mdi:radiator");let U=xe?$(se.current_temperature):null;if(z.hidden=U==null,U!=null){O(z,`${L(U)}°`);let ue=fe?"Température actuelle":"Current temperature";z.setAttribute("aria-label",`${ue} · ${L(U)} ${E}`),z.title=z.getAttribute("aria-label")}if(h(b,fe,!!oe),T?.update(b,Z,xe,fe),oe){let ue=b.states?.[t.mode_entity||t.automation_entity||i],ve=String(t.mode_state??ue?.state??"").trim(),ze=ve!==""&&!ca.has(ve);oe.setAttribute("aria-label",fe?"Mode du thermostat":"Thermostat mode");for(let{button:We,state:Ee}of J)We.disabled=!xe||!ze,We.setAttribute("aria-pressed",String(xe&&ze&&Ee===ve))}q?.remove(),q=ge(b,t,a),q&&c.append(q),ye(o,b,t,a),ee()}return{config:t,card:o,update:B,dispose(){ie(),T?.dispose()}}}function da(e,t,n){let i=tn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Go(e,t),tn.set(e,i)),i.update(n)}function ua(e){tn.get(e)?.dispose(),tn.delete(e)}var pa=pt+`
ha-card[data-open] { --device-tone:light-dark(#2d6597,#87b7e5) }
ha-card[data-moving] .setpoint { color:var(--tone) }
ha-card:not([data-ruler],[data-illustrated]) { grid-template-rows:1fr auto; min-height:76px; padding:6px 6px 3px }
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
ha-card[data-illustrated] {
  --cover-control:color-mix(in srgb,var(--ink) 4%,var(--surface));
  --cover-line:color-mix(in srgb,var(--ink) 10%,var(--surface));
  grid-template-rows:minmax(32px,1fr) auto auto;
  padding:6px 10px 9px;
}
[data-illustrated] .heading { min-height:32px; padding-inline:5px; gap:9px }
[data-illustrated] .icon { width:30px; height:30px; --mdc-icon-size:16px }
[data-illustrated] .mode-toggle { width:44px; height:44px }
.illustrated-cover {
  display:grid; grid-template-rows:minmax(0,1fr) 36px; gap:4px; justify-items:center;
  width:min(100%,150px); aspect-ratio:1; margin:4px auto 8px;
}
.window-frame {
  position:relative; width:80%; min-height:0; padding:5px;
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
.illustrated-cover .position { min-height:0; padding-inline:10px }
.illustrated-cover .setpoint:not([data-text]) { font-size:22px }
[data-illustrated] .controls { grid-template-columns:repeat(2,44px); justify-content:center }
[data-illustrated] .step { position:relative; isolation:isolate; --mdc-icon-size:16px }
[data-illustrated] .step::before {
  content:""; position:absolute; inset:6px 0; z-index:-1;
  border-radius:10px 0 0 10px; background:var(--cover-control);
}
[data-illustrated] .step + .step::before { border-inline-start:1px solid var(--cover-line); border-radius:0 10px 10px 0 }
[data-illustrated] .step:active { background:transparent }
[data-illustrated] .step:active::before { background:var(--cover-line) }
@container (max-width:120px) {
  ha-card[data-illustrated] { padding-inline:6px }
  [data-illustrated] .heading { padding-inline:1px; gap:7px }
  [data-illustrated] .icon { width:25px; height:25px }
  [data-illustrated] .mode-toggle { width:32px }
}
@media(forced-colors:active) {
  .window-glass { border-color:CanvasText }
  .window-slats { border-bottom:2px solid Highlight }
  [data-illustrated] .step::before { border:1px solid ButtonText }
}
`;var nn=new WeakMap,Xo=1,Yo=2,Zo=4,Qo=8,es=new Set(["unavailable","unknown"]),Yn={open_cover:{direction:"opening",state:"open",end:100,feature:Xo},close_cover:{direction:"closing",state:"closed",end:0,feature:Yo}};function ts(e){let t=e?.state??"unavailable",n=!!e&&!es.has(t),i=e?.attributes,a=$(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,o=n?i?.supported_features??0:0;return{state:t,available:n,position:r,features:o,assumed:i?.assumed_state===!0,moving:t==="opening"||t==="closing",positionControl:r!=null&&!!(o&Zo)}}function Zn(e,t){return!(e.features&t.feature)&&!e.positionControl?!1:e.assumed?!0:e.moving?e.state!==t.direction:e.position==null?e.state!==t.state:e.position!==t.end}var ns={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function is(e){let t=v("div","illustrated-cover",e),n=v("div","window-frame",t),i=v("div","window-glass",n);i.setAttribute("aria-hidden","true"),v("span","window-bar",i),v("span","window-slats",i);let a=v("div","scale window-scale",n),r=v("input","window-ruler",a);return r.type="range",{figure:t,frame:n,scale:a,input:r,setBounds(o,s,l){r.min=String(o),r.max=String(s),r.step=String(l)},paint(o,s,l){l||(r.value=String(o)),r.setAttribute("aria-valuetext",s)}}}function as(e,t){let n=e.host,i=t.entity,a=pe(t),r=v("style");r.textContent=pa;let o=v("ha-card","cover");e.replaceChildren(r,o);let s=v("div","heading-row",o),l=v("button","heading",s),c=v("span","icon-box",l),u=ae("mdi:window-shutter");v("span","icon",c).append(u);let h=en(s,c,n,t),m=v("span","words",l),p=v("span","name",m),y=v("span","subtitle",m),g=t.variant==="illustrated"?is(o):null;o.toggleAttribute("data-illustrated",!!g);let f=v("div","controls",o),x=v("button","step",f);x.append(ae("mdi:chevron-down"));let _=v("button","position",g?.figure??f),A=v("span","setpoint",_),z=v("span","reading",A),S=v("span","unit",A),C=ae("mdi:stop");C.classList.add("stop"),_.append(C);let M=v("button","step",f);M.append(ae("mdi:chevron-up"));let d=g??dt(o),{scale:T,input:b}=d;d.setBounds(0,100,1);let N,w,E,L,P,q,Y;function Q(){let K=Y??P?.position??w.position,ee=K!=null?`${K} %`:ns[w.state]?.[E?0:1]??"—";if(O(z,K??ee),O(S,K==null?"":"%"),A.toggleAttribute("data-text",K==null),o.toggleAttribute("data-open",K>0||w.moving||w.state==="open"),o.toggleAttribute("data-moving",w.moving),o.toggleAttribute("data-ruler",w.positionControl),g){let j=K??(w.state==="open"?100:w.state==="closed"?0:null);g.frame.toggleAttribute("data-position-known",j!=null),g.frame.style.setProperty("--opening",`${j??100}%`)}M.disabled=!!P||!Zn(w,Yn.open_cover),x.disabled=!!P||!Zn(w,Yn.close_cover);let ie=w.moving&&!!(w.features&Qo);C.hidden=!ie,_.disabled=!ie||P?.service==="stop_cover",_.setAttribute("aria-label",ie?`${E?"Arrêter":"Stop"} · ${ee}`:ee),T.hidden=!w.positionControl,b.disabled=T.hidden||!!P,T.hidden||d.paint(K,ee,Y!=null)}function V(){clearTimeout(q),P=void 0}function R(K,ee,ie){Y=void 0,me(N,n,i,{action:"perform-action",perform_action:`cover.${K}`,target:{entity_id:i},...ie==null?{}:{data:{position:ie}}},ee)!==!1&&(V(),P={service:K,position:ie,before:w},q=setTimeout(()=>{V(),Q()},5e3)),Q()}function ne(K,ee){let ie=Yn[K];P||!Zn(w,ie)||(w.features&ie.feature?R(K,ee):R("set_cover_position",ee,ie.end))}x.addEventListener("click",()=>ne("close_cover",x)),M.addEventListener("click",()=>ne("open_cover",M)),_.addEventListener("click",()=>{_.disabled||R("stop_cover",_)}),b.addEventListener("input",()=>{b.disabled||!Number.isInteger(b.valueAsNumber)||(Y=b.valueAsNumber,Q())}),b.addEventListener("change",()=>{let K=b.valueAsNumber;!b.disabled&&Number.isInteger(K)&&K>=0&&K<=100&&(K!==w.position||w.moving)?R("set_cover_position",b,K):oe()});function oe(){Y=void 0,Q()}b.addEventListener("blur",oe),b.addEventListener("pointercancel",oe);function J(K){N=K;let ee=N.states?.[i];if(w=ts(ee),w.positionControl||(Y=void 0),P){let{service:j,before:D}=P;(!w.available||w.features!==D.features||w.state!==D.state||j!=="stop_cover"&&w.position!==D.position)&&V()}E=(N.locale?.language||N.language||"").startsWith("fr");let ie=String(t.name||ee?.attributes?.friendly_name||i||(E?"Volet":"Cover"));O(p,ie),O(y,t.subtitle),y.hidden=!t.subtitle,l.disabled=!i,l.setAttribute("aria-label",[ie,t.subtitle].filter(Boolean).join(" · ")),re(l,N,n,i,{...t,tap_action:t.tap_action??{action:"more-info"}}),b.setAttribute("aria-label",`Position · ${ie}`),x.setAttribute("aria-label",E?"Fermer":"Close"),M.setAttribute("aria-label",E?"Ouvrir":"Open"),typeof N.themes?.darkMode=="boolean"&&(o.style.colorScheme=N.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",G(t.color,"")),u.style.color=G(t.icon_color,""),u.icon=t.icon||ee?.attributes?.icon||(w.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter"),h(N,E),L?.remove(),L=ge(N,t,a),L&&c.append(L),ye(o,N,t,a),Q()}return{config:t,card:o,update:J,dispose:V}}function ma(e,t,n){let i=nn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=as(e,t),nn.set(e,i)),i.update(n)}function ha(e){nn.get(e)?.dispose(),nn.delete(e)}var fa=pt+`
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
  font-size:var(--signature-caption-font-size,11px); direction:ltr }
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
`;var rn=new WeakMap,ei={action:"more-info"},rs={tap_action:{action:"toggle"},hold_action:ei},ga=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],an=e=>!!e&&!["unknown","unavailable"].includes(e.state),Qn=e=>"#"+e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("");function ba(e){let t=v("button","switch",e);return t.setAttribute("role","switch"),(n,i,a,r,o)=>{t.disabled=!an(r),t.setAttribute("aria-label",o),t.setAttribute("aria-checked",String(r?.state==="on")),re(t,n,i,a,rs)}}function os(e,t,n){let i=v("section","light",e),a=v("div","device-row",i),r=v("button","heading",a),o=ae("mdi:lightbulb-outline");v("span","icon",r).append(o);let s=v("span","name",r),l=v("div","palette",a),c=ba(a);l.setAttribute("role","group");let u,h,m=Qn(ga[2][2]);function p(f,x){!an(h)||!Dt(h)||me(u,t,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:f}},x)}let y=ga.map(([f,x,_])=>{let A=v("button","swatch",l),z=Qn(_);return A.style.setProperty("--swatch",z),A.addEventListener("click",()=>p(_,A)),{button:A,hex:z,fr:f,en:x}}),g=v("input","color-picker",v("label","swatch custom-color",l));return g.type="color",g.value=m,g.addEventListener("change",()=>{let f=g.value.slice(1).match(/../g).map(x=>Number.parseInt(x,16));p(f,g),g.value=m}),(f,x)=>{u=f;let _=h;h=u.states?.[n];let A=x?"Lumière":"Light",z=st(h),S=z&&Qn(z);h!==_&&S&&(m=S,g.value=S);let C=h?.state==="on";i.style.setProperty("--tone",C?S||"var(--yellow-color,#d89a43)":"var(--quiet)"),o.icon=C?"mdi:lightbulb-on":"mdi:lightbulb-outline",O(s,A),re(r,u,t,n,{tap_action:ei}),c(u,t,n,h,A),l.hidden=!Dt(h),l.setAttribute("aria-label",x?"Couleurs de la lumière":"Light colors");for(let{button:M,hex:d,fr:T,en:b}of y)M.disabled=!an(h),M.setAttribute("aria-label",x?T:b),M.setAttribute("aria-pressed",String(S===d));g.disabled=!an(h),g.setAttribute("aria-label",x?"Choisir une autre couleur":"Choose another color")}}function ss(e,t){let n=e.host,i=t.entity,a=pe(t),r=v("style");r.textContent=fa;let o=v("ha-card","humidifier");e.replaceChildren(r,o);let s=v("div","device-row",o),l=v("button","heading",s),c=v("span","icon-box",l),u=ae("mdi:air-humidifier");v("span","icon",c).append(u);let h=v("span","name",l),m=ba(s),p=v("output","setpoint",o),y=v("span","",p);O(v("span","unit",p),"%");let g=dt(o),{scale:f,input:x}=g,_=v("div","bounds",o);_.setAttribute("aria-hidden","true");let A=v("span","",_),z=v("span","",_),S=t.light_entity&&os(o,n,t.light_entity),C,M,d,T,b,N,w,E,L=V=>`${N(V)} %`;function P(){let V=d??T??M?.value;p.hidden=V==null,V!=null&&O(y,N(V));let R=!!M&&M.min<M.max;f.hidden=_.hidden=!R,x.disabled=!R||T!=null,R&&(O(A,L(M.min)),O(z,L(M.max)),g.paint(V,L(V),d!=null))}function q(){clearTimeout(b),T=void 0}x.addEventListener("input",()=>{x.disabled||!Number.isFinite(x.valueAsNumber)||(d=x.valueAsNumber,P())}),x.addEventListener("change",()=>{let V=x.valueAsNumber;d=void 0,!x.disabled&&Number.isFinite(V)&&V!==M.value&&V>=M.min&&V<=M.max&&me(C,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:V}},x)!==!1&&(T=V,b=setTimeout(()=>{q(),P()},5e3)),P()});let Y=()=>{d=void 0,P()};x.addEventListener("blur",Y),x.addEventListener("pointercancel",Y);function Q(V){C=V;let R=C.states?.[i],ne=C.locale?.language||C.language||"en",oe=ne.startsWith("fr");w!==ne&&(w=ne,N=new Intl.NumberFormat(w,{maximumFractionDigits:2}).format);let J=t.name||R?.attributes?.friendly_name||i||(oe?"Humidificateur":"Humidifier");O(h,J),l.disabled=!i,re(l,C,n,i,{...t,tap_action:t.tap_action??ei}),m(C,n,i,R,J);let K=oe?"Consigne d’humidité":"Target humidity";p.setAttribute("aria-label",K),x.setAttribute("aria-label",K),u.icon=t.icon||R?.attributes?.icon||(R?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),o.toggleAttribute("data-on",R?.state==="on"),typeof C.themes?.darkMode=="boolean"&&(o.style.colorScheme=C.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",G(t.color,"")),u.style.color=G(t.icon_color,"");let ee=M;M=Gn(R),!M||ee?.min!==M.min||ee?.max!==M.max||ee?.step!==M.step?(d=void 0,q(),M&&g.setBounds(M.min,M.max,M.step)):ee.value!==M.value&&q(),S?.(C,oe),E?.remove(),E=ge(C,t,a),E&&c.append(E),ye(o,C,t,a),P()}return{config:t,card:o,update:Q,dispose:q}}function xa(e,t,n){let i=rn.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=ss(e,t),rn.set(e,i)),i.update(n)}function ya(e){rn.get(e)?.dispose(),rn.delete(e)}var ls=`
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
`,va=new WeakMap;function Ae(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function cs(e){let t=va.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=ls;let i=Ae("ha-card","square"),a=Ae("button","surface"),r=Ae("div","body"),o=Ae("span","main-icon"),s=Ae("div","title"),l=Ae("button","value"),c=Ae("span","number"),u=Ae("span","unit");l.append(c,u);let h=Ae("button","secondary"),m=Ae("span","art");m.setAttribute("aria-hidden","true");let p=Ae("div","footer"),y=Ae("div","buttons"),g=Ae("span","alert");p.append(h,y),r.append(o,s,l,m,p),i.append(a,r,g),e.replaceChildren(n,i);let f={card:i,body:r,surface:a,icon:o,title:s,value:l,number:c,unit:u,secondary:h,art:m,buttons:y,alert:g,subViews:new Map};return va.set(e,f),f}function on(e,t){let n=t==null?"":String(t);e.textContent!==n&&(e.textContent=n)}function ds(e,t,n){if(e._signatureText===t&&e._signatureBold===n)return;e._signatureText=t,e._signatureBold=n;let a=(n?String(t).split(/(\*\*[^*\n]+\*\*)/g):[String(t)]).map((r,o)=>{if(o%2===0)return document.createTextNode(r);let s=document.createElement("strong");return s.textContent=r.slice(2,-2),s});e.replaceChildren(...a)}function ti(e,t,n,i){let a=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,t.states?.[n]?.attributes?.entity_picture,t.states?.[n]?.attributes?.icon,!!t.states?.[n]]);e._signatureArt!==a&&(e.replaceChildren(Ie(t,n,i)),e._signatureArt=a);let r=e.firstElementChild;return r?.localName==="ha-state-icon"&&(r.hass=t,r.stateObj=t.states?.[n]),r}function us(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:t.entity||e.entity,index:n}]:[])}function ps(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function ms(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function hs(e,t,n,i){let{buttons:a,card:r,subViews:o}=e,s=us(n),l=s.filter(p=>Me(i,p.visibility,p.entity)),c=new Set(l.map(p=>p.index));for(let[p,y]of o)c.has(p)||(y.element.remove(),o.delete(p));let u=null;for(let p of l){let y=o.get(p.index);if(!y){let T=Ae("button","sub"),b=Ae("span","sub-icon"),N=Ae("span","sub-label"),w=Ae("span","sub-alert");T.append(b,N,w),y={element:T,icon:b,label:N,badge:w},o.set(p.index,y)}let{element:g,icon:f,label:x,badge:_}=y;g.dataset.position=String(p.index+1),g.dataset.pinIndex=String(p.index+1),(g.previousElementSibling!==u||g.parentNode!==a)&&a.insertBefore(g,u?u.nextElementSibling:a.firstElementChild),u=g;let A=i.states?.[p.entity],z=p.type==="switch",S=p.name??A?.attributes?.friendly_name??p.entity??"",C=[];(p.show_name===!0||p.name&&p.show_name!==!1)&&C.push(S),(p.show_state||p.attribute)&&C.push(He(i,p.entity,p));let M=C.join(" · ");on(x,M),x.hidden=!M||z,g.setAttribute("aria-label",[S,...C.filter(T=>T!==S)].filter(Boolean).join(" · ")),g.title=g.getAttribute("aria-label"),g.classList.toggle("switch",z),z?(g.setAttribute("role","switch"),g.setAttribute("aria-checked",["on","locked","open"].includes(A?.state)?"true":"false")):(g.removeAttribute("role"),g.removeAttribute("aria-checked")),f.hidden=p.show_icon===!1||z,f.hidden||ti(f,i,p.entity,{icon:p.icon}),Le(g,{...p,color:p.color??n.color},i,p.entity);let d=ge(i,n,p.entity?[p.entity]:[]);_.replaceChildren(...d?[d]:[]),re(g,i,t.host,p.entity,ms(p))}a.toggleAttribute("hidden",l.length===0);let h=n.controls==="measure",m=ps(n,s);a.classList.toggle("measure",h),a.classList.toggle("corner",m),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",m&&l.length>0)}var wa={tap_action:{action:"more-info"}};function _a(e,t,n){let i=cs(e),{card:a,surface:r,icon:o,title:s,value:l,number:c,unit:u,secondary:h,art:m,alert:p}=i,y=t.entity,g=n.states?.[y],f=t.name??g?.attributes?.friendly_name??y??"",x=Fe(n,t.secondary,y),_=x.text.trim()!=="",A=t.state==null?qe(n,y,t.attribute,t.precision):{value:String(t.state),unit:"",text:String(t.state)},z=A.unit,S=t.illustration||t.image,C=!1;if(S){let E=ti(m,n,y,t);C=!!E&&(E.localName==="img"||!!E.querySelector("img"))}m.toggleAttribute("hidden",!C),o.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!S),o.hidden||(ti(o,n,y,{icon:t.icon}),Le(o,t,n,y)),a.classList.toggle("no-icon",o.hidden),a.classList.toggle("illustrated",C),a.classList.toggle("art-centered",C&&t.art_align==="center"),a.classList.toggle("card-action-only",t.card_only_action===!0);let M=$(t.progress_max);a.toggleAttribute("data-progress",M>0),M>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,($(g?.state)??0)*100/M))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",t.auto_height===!0),a.classList.toggle("no-hover",t.hover===!1),a.classList.toggle("multiline",t.multiline===!0),a.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",t.center_value_without_secondary===!0&&!_&&!t.auto_height&&!C&&t.controls!=="measure"),a.style.setProperty("--dp-accent",G(t.color));let d=G(t.border_color,"");a.style.boxShadow=d?"inset 0 0 0 2px "+d:"",on(s,f),s.toggleAttribute("hidden",t.show_name===!1),s.title!==f&&(s.title=f),on(c,A.value),on(u,z),l.toggleAttribute("hidden",t.show_state===!1||A.value==="");let T=[A.value,z].filter(Boolean).join(" ");l.title!==T&&(l.title=T);let b=[f,T].filter(Boolean).join(" · ");l.ariaLabel!==b&&(l.ariaLabel=b),l.disabled=t.card_only_action===!0,re(l,n,e.host,y,wa),h.toggleAttribute("hidden",!_),ds(h,x.text,t.secondary_bold===!0),h.title!==x.text&&(h.title=x.text),h.toggleAttribute("disabled",!x.entity||t.card_only_action===!0),h.style.pointerEvents=x.entity?"":"none",x.entity&&re(h,n,e.host,x.entity,wa),r.ariaLabel!==f&&(r.ariaLabel=f),re(r,n,e.host,y,t),hs(i,e,t,n);let N=pe(t),w=ge(n,t,N);p.classList.toggle("on-icon",!o.hidden),p.replaceChildren(...w?[w]:[]),ye(a,n,t,N)}function sn(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(a),o=Math.min(i??1/0,n.media_position+(r?Math.max(0,t-a)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||o<i)}}function Re(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var zt=new WeakMap,Pe={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},ln=new Set(["off","standby"]),Ca=new Set(["switch","light","input_boolean","fan","remote"]),ka={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},fs=`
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
`;function cn(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function Ke(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function gs(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(Ca.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&Ke(t,Pe.volume)?"volume":["tv","projector"].includes(i)&&Ke(t,Pe.turn_on|Pe.turn_off)?"power":Ke(t,Pe.play|Pe.pause)?"play_pause":Ke(t,Pe.volume)?"volume":Ke(t,Pe.turn_on|Pe.turn_off)?"power":"none"}function za(e,t,n){if(!cn(t))return;let i=e.entity.split(".")[0],a=ln.has(t.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(Ca.has(i)||i==="media_player"&&Ke(t,Pe[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&Ke(t,Pe.volume))return"media_player.volume_set";if(n==="play_pause"){let r=t.state==="playing"||t.state==="buffering";if(Ke(t,r?Pe.pause:Pe.play))return r?"media_player.media_pause":"media_player.media_play"}}}function Ea(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!cn(t)||ln.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:sn(t)}function bs(e,t,n,i,a=Ea(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return Fe(e,t.secondary,t.entity).text;if(!cn(n))return Te(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!ln.has(n.state)&&r.media_title?a?r.media_title+" · "+Re(a.position):r.media_title:Te(e,t.entity)}function Ma(e){let{hass:t,item:n,entity:i,mode:a}=e.current,r=Ea(n,i,a);e.ticking=!!r?.ticking;let o=bs(t,n,i,a,null),s=r?" · "+Re(r.position):"";if(e.detail.classList.toggle("with-clock",!!r),e.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),u=" · "+Re(c);e.clock.dataset.reserve!==u&&(e.clock.dataset.reserve=u)}O(e.detailLabel,o),O(e.clockValue,s);let l=[e.name.textContent,o+s].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}function La(e){let t=!document.hidden&&Array.from(e.rows.values()).some(n=>n.ticking);t&&!e.clock?e.clock=setInterval(e.tick,1e3):!t&&e.clock&&(clearInterval(e.clock),e.clock=void 0)}var ni=e=>e==null||e==="none"||e.action==="none";function Aa(e,t){let{current:n,host:i}=e,a=za(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:t/100}),me(n.hass,i,n.item.entity,r,t==null?e.command:e.input)}function xs(e){let t=v("article","activity"),n=v("button","main"),i=v("span","art"),a=v("span","copy"),r=v("span","name"),o=v("span","detail"),s=v("span","detail-label",o),l=v("span","detail-clock",o),c=v("span","clock-value",l);a.append(r,o),n.append(i,a);let u=v("button","command"),h=ae("mdi:power");u.append(h);let m=v("label","volume"),p=v("input","level"),y=v("output","percentage");p.type="range",p.min=0,p.max=100,p.step=1,y.setAttribute("aria-hidden","true"),m.append(p,y),t.append(n,u,m);let g={el:t,host:e,main:n,art:i,name:r,detail:o,detailLabel:s,clock:l,clockValue:c,command:u,glyph:h,volume:m,input:p,output:y};u.addEventListener("click",()=>Aa(g)),p.addEventListener("pointerdown",()=>{clearTimeout(g.reconcile),g.dragging=!0});for(let f of["pointerup","pointercancel","lostpointercapture","blur"])p.addEventListener(f,()=>{g.dragging=!1});return p.addEventListener("input",()=>{y.textContent=p.value+" %"}),p.addEventListener("change",()=>{Aa(g,Number(p.value)),clearTimeout(g.reconcile),g.reconcile=setTimeout(()=>{!g.dragging&&g.el.isConnected&&g.serverLevel!=null&&(p.value=String(g.serverLevel),y.textContent=g.serverLevel+" %")},2e3)}),g}function ys(e,t,n,i,a){let r=e.current?.hass,o=e.policyParent!==n||e.policyItem!==t;if(!o&&r&&r.connection===i.connection&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&e.ids.every(p=>r.states?.[p]===i.states?.[p])&&e.alertSensors.every(p=>r.states?.[p]===i.states?.[p]))return;let s=i.states?.[t.entity],l=gs(t,s);e.current={hass:i,item:t,entity:s,mode:l};let c=t.name??s?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",c),e.name.textContent=c,Ma(e),e.main.disabled=t.tap_action!=null&&ni(t.tap_action)&&ni(t.hold_action)&&ni(t.double_tap_action),re(e.main,i,e.host,t.entity,t);let u=JSON.stringify([t.entity,t.illustration||t.image,t.icon,s?.attributes?.entity_picture,s?.attributes?.icon,i.themes?.darkMode,!!s]);if(e.artKey!==u){let p=Ie(i,t.entity,t);e.artwork?e.artwork.replaceWith(p):e.art.append(p),e.artwork=p,e.artKey=u}else e.artwork.localName==="ha-state-icon"&&(e.artwork.hass=i,e.artwork.stateObj=s);o&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:At(n.alert_manager,t.alert_manager)},e.alertSensors=Wt(e.policy),e.ids=pe(t));let h=e.alertSensors.map(p=>i.states?.[p]);if(o||e.lang!==a||h.some((p,y)=>e.sources[y]!==p)){let p=ge(i,e.policy,e.ids);e.badge?.remove(),p&&e.art.append(p),e.badge=p,e.sources=h,e.lang=a,ye(e.el,i,e.policy,e.ids)}let m=za(t,s,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let p=["playing","buffering"].includes(s?.state),y=cn(s)&&!ln.has(s.state);e.glyph.icon=l==="power"?"mdi:power":p?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!m;let g=l==="power"?a[y?5:4]:a[p?7:6];e.command.title=g+" · "+c,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(y)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let p=s?.attributes?.volume_level,y=typeof p=="number"&&Number.isFinite(p),g=y?Math.round(Math.max(0,Math.min(1,p))*100):null;e.input.disabled=!m||!y,e.input.setAttribute("aria-label",a[8]+" · "+c);let f=g!==e.serverLevel;e.serverLevel=g,!e.dragging&&f&&(e.input.value=String(g??0),e.output.textContent=y?g+" %":"—")}}function ii(e){let{rail:t,prev:n,next:i}=e,a=t.scrollWidth>e.frame.clientWidth+1,r=Math.abs(t.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=t.scrollWidth-t.clientWidth-1}function Sa(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),o=t>0?r.find(s=>s>1):r.findLast(s=>s<-1);n.scrollBy({left:(o??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function vs(e){let t=document.createElement("style");t.textContent=fs;let n=v("div","carousel"),i=v("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=v("button","step"),r=v("button","step"),o=v("div","empty");a.append(ae("mdi:chevron-left")),r.append(ae("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,o),e.replaceChildren(t,n);let s={root:e,frame:n,rail:i,prev:a,next:r,empty:o,rows:new Map,subscriptions:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),s.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",s.onTab,!0),a.addEventListener("click",()=>Sa(s,-1)),r.addEventListener("click",()=>Sa(s,1)),i.addEventListener("scroll",()=>ii(s),{passive:!0}),s.tick=()=>{if(!document.hidden)for(let l of s.rows.values())l.ticking&&Ma(l);La(s)},document.addEventListener("visibilitychange",s.tick),s.observer=new ResizeObserver(()=>{s.navigationFrame=requestAnimationFrame(()=>ii(s))}),s.observer.observe(i),zt.set(e,s),s}function Na(e){for(let t of e.subscriptions.values())t.disposed=!0,t.stop?.();e.subscriptions.clear()}function ws(e,t,n){if(e.config===t&&e.connection===n.connection)return;e.connection!==n.connection&&Na(e);let i=new Map;e.itemRules=new WeakMap,e.config=t,e.connection=n.connection;function a(){e.refreshPending||(e.refreshPending=!0,queueMicrotask(()=>{e.refreshPending=!1,zt.get(e.root)===e&&ai(e.root,e.config,e.hass)}))}function r(o,s,l){if(!o||o.enabled===!1)return;let c=o.condition==="screen"&&typeof o.media_query=="string",u=rt(o)&&n.connection?.subscribeMessage;if(!c&&!u){Array.isArray(o.conditions)&&o.conditions.forEach(g=>r(g,s,l));return}let h=c?o:ot(o,s.entity),m=JSON.stringify(h),p=i.get(m)??e.subscriptions.get(m),y=p??{};if(i.set(m,y),l.set(o,y),!p)if(c){let g=matchMedia(o.media_query);g.addEventListener("change",a),y.stop=()=>g.removeEventListener("change",a)}else n.connection.subscribeMessage(g=>{if(y.disposed)return;let f=typeof g.result=="boolean"?g.result:void 0;y.result!==f&&(y.result=f,a())},{type:"subscribe_condition",condition:h}).then(g=>{if(y.disposed)return g();y.stop=g}).catch(()=>{})}for(let o of t.items??[])if(Array.isArray(o?.visibility)){let s=new Map;e.itemRules.set(o,s),o.visibility.forEach(l=>r(l,o,s))}for(let[o,s]of e.subscriptions)i.has(o)||(s.disposed=!0,s.stop?.());e.subscriptions=i}function Ta(e){let t=zt.get(e);if(t){zt.delete(e),Na(t),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0),document.removeEventListener("visibilitychange",t.tick),clearInterval(t.clock);for(let n of t.rows.values())clearTimeout(n.reconcile);Ze(t,!0)}}function ai(e,t,n){let i=zt.get(e)??vs(e);i.hass=n,ws(i,t,n);let a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=ka[a]??ka.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",t.name??r[0]);let o=new Map;for(let[c,u]of(t.items??[]).entries())typeof u?.entity=="string"&&Me(n,u.visibility,u.entity,h=>i.itemRules.get(u)?.get(h)?.result)&&o.set(c,u);for(let[c,u]of i.rows)o.has(c)||(clearTimeout(u.reconcile),i.observer.unobserve(u.el),u.el.remove(),i.rows.delete(c));let s=null;for(let[c,u]of o){let h=i.rows.get(c);h||(h=xs(e.host),h.el.dataset.pinIndex=String(c+1),i.rows.set(c,h),i.observer.observe(h.el),i.rail.insertBefore(h.el,s?s.nextElementSibling:i.rail.firstElementChild)),ys(h,u,t,n,r),s=h.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=r[1];let l=!o.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;Ze(i,!l),ii(i),La(i)}var Pa=new WeakMap,dn=new WeakMap,_s=6e4,ks=1024,As=new Set(["tap_action","hold_action","double_tap_action","visibility","alert_manager","pin","reactions"]),Ss=e=>typeof e=="string"&&/{[{%#]/.test(e);function ja(e){let t=ke(e)==="flow",n=[];function i(a,r,o){if(Ss(a))n.push({path:r,template:a,entity:o});else if(a&&typeof a=="object"){let s=t&&r.at(-2)==="slots"?a.primary:null,l=typeof s=="string"&&s.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],c=a.entity||l||o;for(let[u,h]of Object.entries(a))u!=="entity"&&!As.has(u)&&i(h,[...r,u],c)}}return i(e,[],e.entity),n}function Cs(e,t,n){let i=Pa.get(e);i||Pa.set(e,i=new Map);let a=JSON.stringify([t.template,t.entity||""]),r=i.get(a);if(!r){let o=dn.get(e)?.get(a);dn.get(e)?.delete(a),r={listeners:new Set,value:o?.expires>Date.now()?o.value:""},i.set(a,r);let s={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(s.variables={entity:t.entity,config:{entity:t.entity}}),r.subscription=Promise.resolve().then(()=>e.subscribeMessage(l=>{if(!r.listeners.size)return;r.received=!l.error;let c=l.error?"":l.result??"";if(c!==r.value){r.value=c;for(let u of r.listeners)u(c)}},s)).catch(()=>{})}return r.listeners.add(n),n(r.value),()=>{if(r.listeners.delete(n),!r.listeners.size){if(i.delete(a),r.received){let o=dn.get(e);o||dn.set(e,o=new Map),o.set(a,{value:r.value,expires:Date.now()+_s}),o.size>ks&&o.delete(o.keys().next().value)}r.subscription.then(o=>o?.()).catch(()=>{})}}}function Ia(e,t,n,i){if(!t.length)return{config:e,dispose(){}};let a=structuredClone(e),r=[];for(let o of t){let s=o.path.slice(0,-1).reduce((h,m)=>h[m],a),l=o.path.at(-1),c=[...new Set(Array.from(o.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),h=>h[1]||h[2]))],u=l==="secondary"&&c.length===1;s[l]=u?{text:"",entity:c[0]}:"",n?.subscribeMessage&&r.push(Cs(n,o,h=>{(u?s[l].text:s[l])!==h&&(s[l]=u?{text:h,entity:c[0]}:h,i())}))}return{config:a,dispose(){for(let o of r)o()}}}var un=new Map,ri=36e5,zs=24*ri;function Et(e,t,n=0){let i=un.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},un.size>=32&&un.clear(),un.set(t,i));let a=l=>{let c=i.formatter.formatToParts(l),u=h=>Number(c.find(m=>m.type===h).value);return Date.UTC(u("year"),u("month")-1,u("day"))},r=a(e)+n*zs;if(i.dates.has(r))return i.dates.get(r);let o=(r-36*ri)/1e3,s=(r+36*ri)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);a(l*1e3)<r?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,s*1e3),s*1e3}var Fa=new WeakMap;function Oa(e,t,n,i=Date.now()){let a=[...new Set(t)].sort();if(!a.length||a.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let r;try{r=Et(i,n)}catch{return Promise.resolve(null)}let o=e.connection||e,s=Fa.get(o);s||Fa.set(o,s=new Map);let l=JSON.stringify([e.user?.id,n,r,a]),c=s.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;s.size>=128&&s.delete(s.keys().next().value);let u={at:i,pending:!0},h={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return u.promise=Promise.resolve().then(()=>e.callWS(h)).then(m=>{let p=new Map;for(let y of a){let g=null;for(let f of Array.isArray(m?.[y])?m[y]:[]){let x=new Date(f.start).getTime();x>=r&&x<i&&Number.isFinite(f.change)&&(g=(g??0)+f.change)}p.set(y,g)}return p}).catch(()=>null).finally(()=>{u.pending=!1}),s.set(l,u),u.promise}function oi(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function mt(e){if(!e)return null;let t=oi(e.statistic_ids),n=oi(e.subtract_statistic_ids??[]),i=oi(e.part_statistic_ids??[]),a=e.operation??"sum",r=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(s=>t.includes(s))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(s=>!t.includes(s)):i.length))return null;let o=[...new Set([...t,...n,...i])];return o.length>16?null:{total:t,subtract:n,part:i,operation:a,ids:o,factor:e.negate===!0?-r:r}}function si(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((o,s)=>o+t.get(s),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let a=i*e.factor;return Number.isFinite(a)?a:null}var Ba=`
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

`;var Mt=new WeakMap,et={action:"more-info"},De={action:"none"},li=e=>e===!0||e==="true",Es=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),pn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Ra(e,t,n){if(t=String(t??""),!(e._value===t&&e._bold===n)){if(e._value=t,e._bold=n,!n){O(e,t);return}e.replaceChildren(...t.split(/\*\*(.+?)\*\*/g).map((i,a)=>{if(!(a%2))return document.createTextNode(i);let r=v("strong");return r.textContent=i,r}))}}function ft(e,t,n,i,a){let r=i?.tap_action??a;e.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,re(e,t.hass,t.root.host,n,{...i,tap_action:r||De})}function Lt(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:gt(t)?t.entity:t.entity||e.entity,index:n+1}]:[])}function tt(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var mn={temperature_entity:"room-temperature",humidity_entity:"room-humidity"},Ms=Object.keys(mn);function gt(e){return Ms.find(t=>tt(e,mn[t]))}function Da(e,t){return Lt(e).find(n=>tt(n,mn[t]))?.entity}function Ls(e,t){let n=Lt(e),i=n.filter(h=>Me(t,h.visibility,h.entity)),a=!!(e.illustration||e.image);function r(h){let m=mn[h],p=i.find(g=>tt(g,m)),y=p?.entity;return y&&p?.show_state!==!1?{...p,entity:y,label:"",cls:m}:null}let o=r("temperature_entity"),s=a?null:r("humidity_entity"),l=n.some(h=>tt(h,"room-temperature")),u=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:u?[u]:[o,s].filter(Boolean),buttons:i.filter(h=>!gt(h))}}function Ns(e,t){let n=[];if(e.show_state!==!1&&(e.entity||e.state!=null)){let i=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.variant==="heading"&&!e.title||e.title&&e.title!==i);n.push({...e,label:a?i:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[i,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||li(a.enabled))&&Me(t,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function Wa(e,t){let n=e.states[t.entity],i=n?.attributes||{},a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=t.state??(a&&(i.media_title||i.app_name)||Te(e,t.entity)),o=[a&&(i.media_artist||i.media_series_title),i.source,Fe(e,t.secondary,t.entity).text],s=new Set([String(r).trim().toLowerCase()]),l=o.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let u=c.toLowerCase();return!c||s.has(u)?!1:(s.add(u),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function ci(e,t,n,i){let a=t.states[n],r=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,a?.attributes?.icon,a?.attributes?.entity_picture]);r!==e._artKey&&(e._artKey=r,e.replaceChildren(Ie(t,n,i))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=a)}function Ts(e){let t=v("style");t.textContent=Ba;let n=v("ha-card"),i=v("button","surface",n),a=v("div","body",n),r=v("div","header",a),o=v("div","glyph",r),s=v("div","name",r),l=v("span","title-detail",r),c=v("div","metrics",a),u=v("button","detail",a),h=v("div","art",a),m=v("div","art-inner",h),p=v("button","art-trigger",h),y=v("div","badges",r),g=v("div","alert",a),f=v("div","footer",n),x=v("div","commands",f),_=v("div","native",f),A=v("div","progress",n),z=v("span","elapsed",A),S=v("progress","",A),C=v("span","total",A),M={root:e,card:n,surface:i,body:a,header:r,glyph:o,name:s,titleDetail:l,metrics:c,detail:u,artwork:h,artInner:m,artButton:p,badges:y,alert:g,footer:f,commands:x,native:_,progress:A,elapsed:z,bar:S,total:C,rows:new Map,subs:new Map};return e.replaceChildren(t,n),Mt.set(e,M),M}function Va(e,t,n,i){let a=Mt.get(e);(!a||a.card.parentNode!==e)&&(hn(e),a=Ts(e)),a.config=t,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!t.multiline),r.classList.toggle("no-hover",t.hover===!1),r.style.setProperty("--accent",G(t.color));let o=G(t.border_color,"");r.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";li(t.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",s||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=pe(t),c=ge(n,t,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),ye(r,n,t,l),ft(a.surface,a,t.entity,t,pn(t.entity)?et:De),a.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),a}function $a(e,t,n){let{config:i,hass:a}=e;O(e.name,t),O(e.titleDetail,i.title_detail??""),e.titleDetail.hidden=!i.title_detail,e.glyph.hidden=!n,n&&(ci(e.glyph,a,i.entity,{icon:i.icon}),Le(e.glyph,i,a,i.entity)),e.header.hidden=!t&&!n&&e.badges.hidden}function Ha(e,t,n){let{hass:i,config:a}=e;if(n){ci(e.artInner,i,a.entity,t);let s=e.artInner.firstChild;n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let r=$(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let o=n?e.body:e.header;return e.badges.parentNode!==o&&o.append(e.badges),!!n}function Ps(e){let t=v("div","metric"),n=v("div","label",t),i=v("button","value",t),a=v("span","metric-icon",i),r=e.cls==="room-temperature"?v("span","temperature-reading",i):i,o=v("span","number",r),s=v("span","unit",r),l=v("button","detail",t),c=v("div","inline-commands",t);return{el:t,label:n,value:i,glyph:a,number:o,unit:s,detail:l,inline:c}}function js(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function qa(e,t,n){let i=Math.max(0,Math.min(6,Math.trunc($(t.decimals)??2)));return{value:n===null?"—":new Intl.NumberFormat(e.locale?.language||e.language,{minimumFractionDigits:i,maximumFractionDigits:i}).format(n),unit:n===null?"":t.unit||""}}function ht(e,t,n,i){let{hass:a}=t,r;n.statistics?r=qa(a,n.statistics,si(mt(n.statistics),i)):r=n.state!=null?js(n.state,n.unit):qe(a,n.entity,n.attribute,n.precision);let o=n.unit??r.unit,s=o;if(n.cls==="room-temperature"){let u=r.text??n.state;o&&(s=typeof u=="string"&&u.startsWith(r.value)&&u.endsWith(o)?u.slice(r.value.length):" "+o),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}O(e.number,r.value),O(e.unit,s),e.unit.hidden=!s;let l=n.tap_action??(pn(n.entity)?et:De);ft(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(pn(n.entity)?et:De)},l),e.value.setAttribute("aria-label",[n.label,r.value,o].filter(Boolean).join(" "));let c=Fe(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let u=qa(a,n.secondary_statistics,si(mt(n.secondary_statistics),e.secondaryValid?i:null));c.text=[u.value,u.unit].filter(Boolean).join(" ")}Ra(e.detail,c.text,t.config.secondary_bold),e.detail.hidden=!c.text,ft(e.detail,t,c.entity||n.entity,{},c.entity?et:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function di(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),O(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(ae(n.icon))),Le(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,ht(e,t,n,null);return}let a=mt(n.statistics),r=mt(n.secondary_statistics);if(!a){e.request=null,ht(e,t,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...a.ids,...r?.ids||[]])];e.secondaryValid=!!r&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=e.secondaryValid?s:a.ids,c=Date.now(),u;try{u=Et(c,o)}catch{e.request=null,ht(e,t,n,null);return}let h=JSON.stringify([i.user?.id,o,u,l]),m=i.connection||i;if((e.statisticsKey!==h||e.connection!==m)&&(e.statisticsKey=h,e.connection=m,e.changes=null),document.hidden){ht(e,t,n,e.changes);return}let p=Oa(i,l,o,c);e.request!==p&&(e.request=p,p.then(y=>{if(!(e.request!==p||!e.el.isConnected||Mt.get(t.root)!==t)){if(Et(Date.now(),o)!==u){di(e,t,e.item);return}e.changes=y,ht(e,t,e.item,y)}})),ht(e,t,n,e.changes)}function Is(e){let t=[...e.rows.values()].some(n=>mt(n.item?.statistics));t!==!!e.refreshStatistics&&(t?(e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!document.hidden){for(let n of e.rows.values())n.item.statistics&&di(n,e,n.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics),document.hidden||(e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10))):Ka(e))}function Ka(e){clearTimeout(e.statisticsTimer),e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function Ua(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function Ja(e,t){let n=new Set;t.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let o=e.rows.get(r);o||e.rows.set(r,o=Ps(i)),Ua(e.metrics,o.el,a),di(o,e,i)});for(let[i,a]of e.rows)n.has(i)||(a.request=null,a.el.remove(),e.rows.delete(i));Is(e),e.metrics.hidden=t.length===0}function Fs(e,t){let n=t.type==="select";if(n)return{...$e(e.root.host),selector:n};let i=v("button","sub"),a=v("span","glyph",i),r=v("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function Os(e,t,n){let{hass:i}=t,a=e.el,r=i.states[n.entity],o=n.name??r?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",o||"Commande"),a.title=o,e.selector){e.update(i,n.entity,o,s,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!Es(r.state):li(n.active),c=n.type==="badge"||tt(n,"room-status"),u=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",u),u==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let h=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&h.push(o),!c&&(n.show_state||n.attribute)&&h.push(He(i,n.entity,n)),O(e.caption,h.join(" ")),e.caption.hidden=!h.length,e.glyph.hidden=n.show_icon===!1,ci(e.glyph,i,n.entity,{icon:n.icon});let m=l&&r?.attributes?.rgb_color,p=Array.isArray(m)&&m.length===3&&m.every(Number.isFinite)?"rgb("+m.join(",")+")":void 0,y=n.color||p||(l?t.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",G(y)),Le(e.glyph,{...n,color:y,show_background:!c&&n.show_background!==!1},i,n.entity);let g=G(n.icon_outline_color,"");e.glyph.style.webkitTextStroke=g?"1.5px "+g:"";let f=u==="switch"?{action:"toggle"}:pn(n.entity)?et:De;ft(a,t,n.entity,n,f),s&&(a.disabled=!0),a.dataset.disabled=String(s),s&&re(a,i,t.root.host,n.entity,{tap_action:De,hold_action:De,double_tap_action:De})}function Ga(e,t,n){let i=new Set,a=new Map;for(let r of t){let o=n(r,a);if(!o)continue;let s=r.index;i.add(s);let l=e.subs.get(s),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=Fs(e,r),e.subs.set(s,l));let u=a.get(o)||0;Ua(o,l.el,u),Os(l,e,r),a.set(o,u+1)}for(let[r,o]of e.subs)i.has(r)||(o.el.remove(),e.subs.delete(r));return e.commands.hidden=!a.get(e.commands),e.badges.hidden=!a.get(e.badges),a}function Xa(e,t){let n=e.config,i=t?JSON.stringify([n.entity,n.hide]):"";e.controlKey!==i&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=i,t&&(e.nativeControls=Ut(e.native,{entity:n.entity,controls:"media",hide:n.hide},e.root.host))),e.nativeControls?.update(e.hass),t||(e.native.hidden=!0)}function ui(e,t){let n=e.config,a=t&&n.media_layout==="aligned"&&n.media_progress===!0&&Wa(e.hass,n).active?sn(e.hass.states[n.entity]):null,r=a?.duration!=null?a:null,o=t?null:$(n.progress?.value);e.progress.hidden=!r&&o===null,e.elapsed.hidden=e.total.hidden=!r,r?(O(e.elapsed,Re(r.position)),O(e.total,Re(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",Re(r.position)+" / "+Re(r.duration))):o!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,o)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=G(n.progress?.color,"var(--accent)"),r?.ticking&&!e.tick?e.tick=setInterval(()=>{e.root.host.isConnected?ui(e,!0):(clearInterval(e.tick),e.tick=null)},1e3):!r?.ticking&&e.tick&&(clearInterval(e.tick),e.tick=null)}function Ya(e,t,n){let i=Va(e,t,n,"room"),a=Ls(t,n),r=Math.max(1,Math.min(6,Math.round($(t.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),Ha(i,t,a.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0,Ja(i,a.metrics);let o=Fe(n,t.secondary,t.entity);Ra(i.detail,o.text,t.secondary_bold),i.detail.hidden=!o.text,ft(i.detail,i,o.entity,{},o.entity?et:De);let s=t.room_measures_position==="header"&&!a.illustrated&&!o.text&&!a.metrics.some(h=>h.cls==="state");i.metrics.classList.toggle("in-header",s),i.header.classList.toggle("with-metrics",s);let l=Ga(i,a.buttons,h=>h.type==="badge"||tt(h,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let u=Math.max(0,c-(s?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+u+"px)":(o.text?180:156)+u+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,$a(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!a.illustrated&&t.show_icon!==!1),Xa(i,!1),ui(i,!1)}function Za(e,t,n){let i=Va(e,t,n,"panel"),a=t.entity?.startsWith("media_player."),r=!a&&["heading","strip"].includes(t.variant)?t.variant:"classic";i.card.classList.add(r),!a&&r==="classic"&&t.title_size==="large"&&i.card.classList.add("large-title"),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=t,s;if(a){let p=["expanded","aligned"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(p);let y=Wa(n,t),g=n.states[t.entity]?.attributes.entity_picture,f=p==="classic"||y.active;f?p==="expanded"&&(o={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}}):o={...t,icon:"mdi:speaker",illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!1}};let x=f&&o.illustration?.media_artwork===!0&&typeof g=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(g)&&!/[\x00-\x1f\x7f]/.test(g)?g:"";i.card.classList.toggle("art-tint",!!x),i.card.style.setProperty("--media-image",x?"url("+JSON.stringify(x)+")":"none"),s=[{entity:t.entity,state:y.title,secondary:y.detail,tap_action:t.value_tap_action,slot:1}]}else s=Ns(t,n);let l=!!(o.illustration||o.image);Ha(i,o,r!=="strip"&&l),i.artButton.hidden=!0,Ja(i,s);let c=Lt(t).filter(p=>Me(n,p.visibility,p.entity)),u=a&&c.find(p=>tt(p,"signature-media-open"));u&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=u.index,i.artButton.setAttribute("aria-label",u.name||"Détails"),ft(i.artButton,i,u.entity,u,et)):delete i.artButton.dataset.pinIndex,Ga(i,c,(p,y)=>p===u&&!i.artwork.hidden?null:p.type==="badge"?i.badges:(y.get(i.commands)||0)<3?i.commands:null);let h=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",m=r==="classic"||r==="heading"&&!s.some(p=>p.primary);$a(i,t.title||(m?h:""),!1),Xa(i,a),ui(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function hn(e){let t=Mt.get(e);if(t){Mt.delete(e),Ka(t);for(let n of t.rows.values())n.request=null;clearInterval(t.tick),t.nativeControls?.dispose()}}var Qa=new WeakMap;function Ue(e,t){Qa.set(e,t),JSON.stringify(e.data)!==JSON.stringify(t)&&(e.data=structuredClone(t))}function bt(e){return Qa.get(e)??{}}var be=(e,t,n={text:{}})=>({fr:e,en:t,selector:n}),we=(e,t)=>be(e,t,{boolean:{}}),Ce=(e,t,n,i,a=1)=>be(e,t,{number:{mode:"box",...n==null?{}:{min:n},...i==null?{}:{max:i},step:a}}),Nt=(e,t)=>be(e,t,{object:{}}),Tt=(e,t)=>be(e,t,{entity:{}}),nt=(e,t)=>be(e,t,{text:{multiline:!0}}),Je=(e,t,n)=>({fr:e,en:t,options:n}),tr={show_name:we("Afficher le nom","Show name"),show_icon:we("Afficher l’icône","Show icon"),show_background:we("Afficher le fond","Show background"),hover:we("Effet au survol","Hover effect"),state:nt("Valeur personnalisée ou Jinja","Custom value or Jinja"),precision:Ce("Décimales","Decimal places",0,6),fixed_precision:we("Garder les zéros après la virgule","Keep trailing zeros"),numeric_only:we("Afficher un tiret si la valeur est indisponible","Use a dash for unavailable readings"),icon_color:be("Couleur de l’icône","Icon color"),background:be("Couleur du fond","Background color"),border_color:be("Couleur de bordure","Border color"),icon_opacity:Ce("Opacité de l’icône","Icon opacity",0,1,.05),icon_opacity_unavailable:Ce("Opacité si indisponible","Unavailable opacity",0,1,.05),opacity:Ce("Opacité","Opacity",0,1,.05),color_background:we("Teinter le fond","Tint the background"),multiline:we("Texte sur plusieurs lignes","Wrap text"),secondary_bold:we("Autoriser le gras dans le texte secondaire","Allow bold secondary text"),value_background:we("Afficher le fond de la valeur","Show value background"),name_lines:Ce("Lignes du nom","Name lines",1,2),flat_button_padding:Ce("Marge des commandes sans fond (px)","Flat control padding (px)",0,8),subtitle:nt("Libellé secondaire","Subtitle"),presence_indicators:we("Afficher les avatars et leur point de présence","Show avatars and presence indicators"),commands_only:we("Afficher uniquement les commandes","Show commands only"),sub_button_columns:Ce("Colonnes de commandes","Control columns",1,12),sub_button_layout:Je("Disposition des boutons","Button layout",[["inline","En ligne","Inline"],["below","Sous la valeur","Below"],["responsive","Sous la valeur sur petit écran","Below on narrow screens"]]),control_layout:Je("Disposition des commandes intégrées","Built-in control layout",[["inline","En ligne","Inline"],["stacked","Sous le titre","Below the title"]]),sub_buttons_position:Je("Ordre des commandes","Control order",[["start","Avant les commandes intégrées","Before built-in controls"],["end","Après les commandes intégrées","After built-in controls"]]),art_align:Je("Cadrage de l’illustration","Artwork alignment",[["default","Par défaut","Default"],["center","Centrée","Centered"]]),card_only_action:we("Utiliser l’action de la carte entière","Use only the card action"),progress_max:Ce("Maximum de la progression","Progress maximum",.01,null,"any"),icon_rgb:we("Reprendre la couleur de la lumière","Use the light color"),icon_rgb_outline:we("Contour pour les couleurs peu contrastées","Outline low-contrast colors"),text_value_size:Ce("Taille de la valeur textuelle (px)","Text value size (px)",10,32),secondary_swatch_attribute:be("Attribut de couleur du texte secondaire","Secondary color attribute"),secondary_swatch_empty_attribute:be("Attribut signalant l’absence de couleur","Attribute signaling that the color is absent"),title:be("Titre","Title"),title_detail:be("Texte à côté du titre","Text next to title"),title_size:Je("Taille du titre","Title size",[["standard","Standard","Standard"],["large","Grand adaptatif","Large adaptive"]]),light_entity:be("Lumière (facultative)","Light (optional)",{entity:{filter:[{domain:"light"}]}}),mode_entity:Tt("Entité indiquant le mode actif","Entity indicating the active mode"),mode_state:nt("État du mode calculé en Jinja (facultatif)","Mode state computed with Jinja (optional)"),climate_controls:we("Commandes de climatisation","Air conditioning controls"),muted:we("Masquer le fond du panneau","Hide panel background"),metric_icon:be("Icône de la valeur","Reading icon",{icon:{}}),value_tap_action:be("Appui sur la valeur","Value tap",{ui_action:{}}),header_buttons:Je("Style des boutons","Button style",[["standard","Pastilles","Pills"],["tiles","Tuiles","Tiles"]]),feedback_entity:Tt("Horodatage du retour visuel","Feedback timestamp"),feedback_seconds:Ce("Durée du retour visuel (s)","Feedback duration (s)",1),feedback_color:be("Couleur du retour visuel","Feedback color"),badge_start:nt("Compteur à gauche","Badge at start"),badge_end:nt("Compteur à droite","Badge at end"),badge_start_color:be("Couleur du compteur à gauche","Start badge color"),badge_end_color:be("Couleur du compteur à droite","End badge color"),group_name:be("Groupe de commandes","Control group"),width:Ce("Largeur (px)","Width (px)",1),active:nt("État actif ou Jinja","Active state or Jinja"),disabled:nt("Désactivation ou Jinja","Disabled state or Jinja"),selection_entity:Tt("Entité indiquant la scène active","Active scene entity"),selection_light:Tt("Lumière associée","Associated light"),light_reading:Je("Valeur de la lumière","Light reading",[["default","État de la lumière","Light state"],["brightness","Luminosité en %","Brightness percentage"]]),enabled:we("Activer","Enabled"),range:Nt("Curseur","Slider"),fill:Nt("Remplissage proportionnel","Proportional fill"),color_thresholds:Nt("Seuils de couleur","Color thresholds"),icon_actions:Nt("Actions de l’icône","Icon actions"),hide:Nt("Commandes multimédias masquées","Hidden media controls"),min:Ce("Minimum","Minimum",null,null,"any"),max:Ce("Maximum","Maximum",null,null,"any"),step:Ce("Pas","Step",1e-6,null,"any"),unit:be("Unité","Unit"),label:be("Libellé accessible","Accessible label"),end_value:be("Libellé du dernier cran","Final step label"),reference_entity:Tt("Entité de référence","Reference entity"),value:Ce("Valeur","Value",null,null,"any"),transition:Je("Transition","Transition",[["smooth","Progressive","Smooth"],["hard","Par paliers","Stepped"]]),threshold_background:we("Teinter le fond","Tint the background")},pi=["show_icon","color","icon_color","icon_opacity","icon_opacity_unavailable"],er=["show_name","show_state","state","image_url","hover"],Bs=["attribute","precision","color_thresholds"],fn=["secondary_entity","secondary_text"];function nr(e,t){switch(e){case"compact":return[...er,...pi,...Bs,...fn,"icon_rgb","icon_rgb_outline","color_background","name_lines","multiline","secondary_bold","value_background","text_value_size","secondary_swatch_attribute","secondary_swatch_empty_attribute"];case"square":return[...er,...pi,"color_thresholds",...fn,"art_align","card_only_action","progress_max"];case"thermostat":case"cover":case"humidifier":return["color","icon_color"];case"room":return["image_url","border_color",...!t.illustration&&!t.image?pi:["color"]];case"panel":return t.entity?.startsWith("media_player.")?["show_name","image_url","title","color","icon_color","icon_opacity","hover",...fn,"hide"]:["show_name","show_state","state","image_url","hover","color","icon_color","icon_opacity","precision","color_thresholds","title",...["heading","strip"].includes(t.variant)?[]:["title_size"],"title_detail","metric_icon","muted",...fn];case"header":return["show_icon","color","icon_color","icon_opacity","header_buttons"];case"hue":return t.mode==="scene"?[]:t.mode==="brightness"?["color"]:t.mode==="animation"?["show_state","show_icon","color","icon_color"]:["show_state","color","icon_color"];default:return[]}}var Ge=`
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
`;var ar={path:["Destination (vue ou #popup)","Destination (view or #popup)"],variant:["Style","Style"],room_control_columns:["Colonnes de commandes","Control columns"],temperature_entity:["Température","Temperature"],humidity_entity:["Humidité","Humidity"],media_layout:["Lecteur média","Media layout"],information:["Informations","Readings"],media_progress:["Progression de lecture","Playback progress"],mode:["Mode éclairage","Light mode"],palette:["Palette","Palette"],pin:["Protection par code PIN","PIN protection"],reactions:["Réactions","Reactions"],links:["Destinations","Destinations"],addLink:["Ajouter une destination","Add destination"],newLink:["Nouvelle destination","New destination"]},ir=(e,t,n)=>[e,t,n],gn=(...e)=>e.map(t=>Array.isArray(t)?ir(...t):ir(t,t,t)),rr={media_layout:gn(["classic","Classique","Classic"],["aligned","Aligné","Aligned"],["expanded","Étendu","Expanded"]),mode:gn(["light","Lumière","Light"],["brightness","Luminosité","Brightness"],["scene","Scène","Scene"],["animation","Animation","Animation"])};function or(e,t){switch(e){case"room":return["room_control_columns"];case"panel":return t.entity?.startsWith("media_player.")?t.media_layout==="aligned"?["media_layout","media_progress"]:["media_layout"]:[["variant",gn(["classic","Classique","Classic"],["heading","Titre","Heading"],["strip","Bandeau","Strip"])],"information"];case"header":return[["variant",gn(["page","Page","Page"],["section","Section","Section"])]];case"hue":return["mode",...t.mode==="scene"?["palette","selection_entity","selection_light"]:t.mode==="light"?["light_reading"]:[]];default:return[]}}function xt(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,o=>o.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(a/2**(8*o))&255);let r=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let f=0;f<16;f++){let x=o+f*4;s[f]=i[x]<<24|i[x+1]<<16|i[x+2]<<8|i[x+3]}for(let f=16;f<64;f++){let x=s[f-15],_=s[f-2],A=r(x,7)^r(x,18)^x>>>3,z=r(_,17)^r(_,19)^_>>>10;s[f]=s[f-16]+A+s[f-7]+z>>>0}let[l,c,u,h,m,p,y,g]=n;for(let f=0;f<64;f++){let x=r(m,6)^r(m,11)^r(m,25),_=m&p^~m&y,A=g+x+_+t[f]+s[f]>>>0,z=r(l,2)^r(l,13)^r(l,22),S=l&c^l&u^c&u,C=z+S>>>0;g=y,y=p,p=m,m=h+A>>>0,h=u,u=c,c=l,l=A+C>>>0}[l,c,u,h,m,p,y,g].forEach((f,x)=>{n[x]=n[x]+f>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var qs={en:{enabled:"Protect actions with a PIN",scope:"Protected actions",card:"Whole card",buttons:"Sub-buttons only",sub_buttons:"Sub-buttons (empty for all)",users:"Home Assistant accounts (empty for everyone)",code:"New PIN",save:"Save PIN",replace:"Replace PIN",present:"A PIN is configured.",missing:"Set a PIN to allow protected actions.",invalid:"Use digits only.",button:"Sub-button"},fr:{enabled:"Protéger les actions par un PIN",scope:"Actions à protéger",card:"Toute la carte",buttons:"Sous-boutons uniquement",sub_buttons:"Sous-boutons (vide pour tous)",users:"Comptes Home Assistant (vide pour tout le monde)",code:"Nouveau code PIN",save:"Enregistrer le code",replace:"Remplacer le code",present:"Un code PIN est défini.",missing:"Définissez un code pour autoriser les actions protégées.",invalid:"Utilisez uniquement des chiffres.",button:"Sous-bouton"}};function Rs(e,t){let n={...e&&typeof e=="object"?e:{},...t};return!n.code_hash&&/^[0-9]+$/.test(String(n.code??""))&&(n.code_hash=xt(String(n.code))),delete n.code,delete n.new_code,n}function sr(e,t){let n=new Map(e.map(i=>[i.value,i]));for(let i of t)n.has(i)||n.set(i,{value:i,label:i});return[...n.values()]}var lr=e=>Array.isArray(e)?e.map(String):[],mi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._input&&this._value?.code_hash!==t?.code_hash&&(this._input.value=""),this._value=t,this._render()}set cardConfig(t){this._cardConfig=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}disconnectedCallback(){this._input&&(this._input.value="")}_build(){let t=document.createElement("ha-form");t.computeLabel=c=>c.label,t.addEventListener("value-changed",c=>{if(c.stopPropagation(),c.target!==t)return;let u={},h=bt(t);for(let m of t.schema){let p=m.name,y=c.detail.value[p]??(m.selector.select?.multiple?[]:h[p]);JSON.stringify(y)!==JSON.stringify(h[p])&&(u[p]=y)}Object.keys(u).length&&this._emit(u)}),this._form=t;let n=document.createElement("label"),i=document.createElement("span"),a=document.createElement("input");a.type="password",a.autocomplete="new-password",a.inputMode="numeric",a.addEventListener("input",()=>this._updateCode()),n.append(i,a);let r=document.createElement("button");r.type="button",r.addEventListener("click",()=>{if(!/^[0-9]+$/.test(a.value))return;let c=xt(a.value);a.value="",this._emit({code_hash:c})});let o=document.createElement("span");o.setAttribute("role","status");let s=document.createElement("div");s.append(n,r,o);let l=document.createElement("style");l.textContent=Ge+`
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
    `,this.shadowRoot.append(l,t,s),Object.assign(this,{_controls:s,_input:a,_inputLabel:i,_save:r,_status:o})}_emit(t){this._value=Rs(this._value,t),this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._value},bubbles:!0,composed:!0}))}_loadUsers(){let t=this._hass,n=t.user?.id;if(this._connection===t.connection&&this._user===n&&this._admin===t.user?.is_admin||(this._connection=t.connection,this._user=n,this._admin=t.user?.is_admin,this._users=[],!this._admin||!t.callWS))return;let i=t.connection;t.callWS({type:"config/auth/list"}).then(a=>{this._connection!==i||this._user!==n||!this._admin||(this._users=a.filter(r=>r.is_active!==!1&&!r.system_generated).map(r=>({value:r.id,label:r.name||r.id})),this._render())}).catch(()=>{})}_updateCode(){let t=!!(this._value?.code_hash||this._value?.code!=null),n=this._input.value;this._save.disabled=!/^[0-9]+$/.test(n),this._save.textContent=t?this._words.replace:this._words.save,this._status.textContent=n&&this._save.disabled?this._words.invalid:t?this._words.present:this._words.missing}_render(){if(!this.isConnected||!this._hass)return;this._form||this._build();let t=this._form,n=this._value||{},i=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",a=this._words=qs[i],r=!!this._value&&n.enabled!==!1,o=[{name:"enabled",label:a.enabled,selector:{boolean:{}}}],s={enabled:r};if(r){this._loadUsers();let c=n.scope==="sub_buttons"?"sub_buttons":"card";if(o.push({name:"scope",label:a.scope,selector:{select:{options:[{value:"card",label:a.card},{value:"sub_buttons",label:a.buttons}]}}}),s.scope=c,c==="sub_buttons"){let m=this._cardConfig||{},p=m.type==="custom:signature-thermostat"?m.mode_buttons:m.sub_buttons??m.items,g=(Array.isArray(p)?p:[...p?.main||[],...p?.bottom||[]]).flatMap(f=>f?.buttons??f?.group??[f]).map((f,x)=>{let _=typeof f=="string"?f:f?.entity,A=f?.name||this._hass.states?.[_]?.attributes?.friendly_name||_||a.button;return{value:String(x+1),label:x+1+" · "+A}});s.sub_buttons=lr(n.sub_buttons),o.push({name:"sub_buttons",label:a.sub_buttons,selector:{select:{multiple:!0,custom_value:!0,options:sr(g,s.sub_buttons)}}})}let u=this._hass.user,h=this._users?.length?this._users:u?.id?[{value:u.id,label:u.name||u.id}]:[];s.users=lr(n.users),o.push({name:"users",label:a.users,selector:{select:{multiple:!0,custom_value:!0,options:sr(h,s.users)}}})}let l=JSON.stringify(o);l!==this._signature&&(this._signature=l,t.schema=o),Ue(t,s),t.hass=this._hass,this._controls.hidden=!r,r||(this._input.value=""),this._inputLabel.textContent=a.code,this._updateCode()}};customElements.get("signature-pin-editor")||customElements.define("signature-pin-editor",mi);var Ds={en:{enabled:"Enable reactions",rule_enabled:"Enable rule",users:"Home Assistant accounts (empty for everyone)",name:"Rule name",trigger:"Trigger",template:"Jinja template",event:"Home Assistant event (administrators)",idle:"Inactivity",event_type:"Event type",event_data:"Event data filter",seconds:"Seconds without interaction",action:"Action",on_change:"Trigger on every change of value",fire_on_load:"Trigger on the first active result",delay:"Delay before the action",return_after:"Return after",return_on_false:"Return when the template becomes inactive",return_mode:"Return destination",previous:"Previous page",custom:"Custom action",return_action:"Return action",add:"Add a rule",remove:"Remove",up:"Move up",down:"Move down",rule:"Rule"},fr:{enabled:"Activer les réactions",rule_enabled:"Activer la règle",users:"Comptes Home Assistant (vide pour tout le monde)",name:"Nom de la règle",trigger:"Déclencheur",template:"Expression Jinja",event:"Événement Home Assistant (administrateurs)",idle:"Inactivité",event_type:"Nom de l’événement",event_data:"Filtre des données de l’événement",seconds:"Secondes sans interaction",action:"Action",on_change:"Déclencher à chaque nouvelle valeur",fire_on_load:"Déclencher dès le premier résultat actif",delay:"Délai avant l’action",return_after:"Revenir après",return_on_false:"Revenir lorsque le template devient inactif",return_mode:"Destination du retour",previous:"Page précédente",custom:"Action personnalisée",return_action:"Action de retour",add:"Ajouter une règle",remove:"Supprimer",up:"Monter",down:"Descendre",rule:"Règle"}},gi=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function Se(e,t,n){return{name:e,label:t,selector:n}}var cr=e=>({select:{options:e}}),dr={ui_action:{default_action:"none"}},hi=e=>({number:{min:e,max:86400,mode:"box",unit_of_measurement:"s"}});function hr(e,t,n){let i=new Map(t.map(a=>[a.value,a]));for(let a of Array.isArray(n)?n:[])i.has(a)||i.set(a,{value:a,label:a});return Se("users",e.users,{select:{multiple:!0,custom_value:!0,options:[...i.values()]}})}function Ws(e,t,n){let i=[Se("enabled",t.rule_enabled,{boolean:{}}),Se("name",t.name,{text:{}}),hr(t,n,e.users),Se("trigger",t.trigger,cr(["template","event","idle"].map(a=>({value:a,label:t[a]}))))];return e.trigger==="template"&&i.push(Se("template",t.template,{template:{}}),Se("on_change",t.on_change,{boolean:{}}),Se("fire_on_load",t.fire_on_load,{boolean:{}})),e.trigger==="event"&&i.push(Se("event_type",t.event_type,{text:{}}),Se("event_data",t.event_data,{object:{}})),e.trigger==="idle"&&i.push(Se("seconds",t.seconds,hi(1))),i.push(Se("action",t.action,dr),Se("delay",t.delay,hi(0)),Se("return_after",t.return_after,hi(0))),e.trigger==="template"&&i.push(Se("return_on_false",t.return_on_false,{boolean:{}})),(Number(e.return_after)>0||e.return_on_false||e.return_action||e.return_mode==="action")&&(i.push(Se("return_mode",t.return_mode,cr([{value:"previous",label:t.previous},{value:"action",label:t.custom}]))),fr(e)==="action"&&i.push(Se("return_action",t.return_action,dr))),i}function fr(e){return e.return_mode==="previous"?"previous":e.return_mode==="action"||e.return_action?"action":"previous"}function ur(e,t,n,i){gi(e.schema,n)||(e.schema=n);let a={};for(let{name:r}of n)i[r]!==void 0&&(a[r]=i[r]);Ue(e,a),e.hass=t}function pr(e){let t=document.createElement("ha-form");return t.computeLabel=n=>n.label,t.addEventListener("value-changed",n=>{if(n.stopPropagation(),n.target!==t||!n.detail?.value)return;let i={},a=bt(t);for(let{name:r}of t.schema){let o=n.detail.value[r];gi(o,a[r])||(i[r]=o)}Object.keys(i).length&&e(i)}),t}function mr(e,t){let n={...e};for(let[i,a]of Object.entries(t))a===void 0||a===""||a===null?delete n[i]:n[i]=a;return n}var fi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._accounts=[]}set value(t){this._value=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}_emit(t){gi(this._value,t)||(this._value=t,this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t},bubbles:!0,composed:!0})))}_rules(){return Array.isArray(this._value?.rules)?this._value.rules:[]}_updateRules(t){this._emit({...this._value,rules:t})}_build(){let t=document.createElement("style");t.textContent=Ge,this._global=pr(n=>this._emit(mr(this._value,n))),this._list=document.createElement("div"),this._add=document.createElement("button"),this._add.type="button",this._add.addEventListener("click",()=>{this._updateRules([...this._rules(),{trigger:"template",template:"{{ false }}",action:{action:"none"}}]),this._rows.at(-1).row.open=!0}),this.shadowRoot.append(t,this._global,this._list,this._add)}_createRow(){let t=document.createElement("details"),n=document.createElement("summary"),i={row:t,summary:n};i.form=pr(r=>{let o=[...this._rules()],s=this._rows.indexOf(i);s<0||(o[s]=mr(o[s],r),this._updateRules(o))});let a=document.createElement("div");a.className="tools";for(let r of["up","down","remove"]){let o=document.createElement("button");o.type="button",o.addEventListener("click",()=>{let s=[...this._rules()],l=this._rows.indexOf(i);if(l<0)return;let c=l+(r==="up"?-1:1);r==="remove"?s.splice(l,1):c>=0&&c<s.length&&([s[l],s[c]]=[s[c],s[l]]),this._updateRules(s),r!=="remove"&&(i.row.open=!1,this._rows[c].row.open=!0,this._rows[c].summary.focus())}),a.append(o),i[r]=o}t.append(n,i.form,a),this._list.append(t),this._rows.push(i)}_loadAccounts(){let{user:t,connection:n,callWS:i}=this._hass;this._identity===t?.id&&this._admin===t?.is_admin&&this._connection===n||(Object.assign(this,{_identity:t?.id,_admin:t?.is_admin,_connection:n}),this._accounts=t?.id?[{value:t.id,label:t.name||t.id}]:[],!(!t?.is_admin||!i)&&this._hass.callWS({type:"config/auth/list"}).then(a=>{this._identity!==t.id||this._connection!==n||!this._admin||(this._accounts=a.filter(r=>r.is_active!==!1&&!r.system_generated).map(r=>({value:r.id,label:r.name||r.id})),this._render())}).catch(()=>{}))}_render(){if(!this.isConnected||!this._hass)return;this._global||this._build();let t=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=Ds[t],i=!!this._value&&this._value.enabled!==!1,a=[Se("enabled",n.enabled,{boolean:{}})];if(i&&(this._loadAccounts(),a.push(hr(n,this._accounts,this._value.users))),ur(this._global,this._hass,a,{...this._value,enabled:i}),this._list.hidden=this._add.hidden=!i,this._add.textContent=n.add,!i)return;let r=this._rules();for(;this._rows.length<r.length;)this._createRow();for(;this._rows.length>r.length;)this._rows.pop().row.remove();r.forEach((o,s)=>{let l=o||{},c=this._rows[s];c.summary.textContent=l.name||n.rule+" "+(s+1)+(l.trigger?" · "+(n[l.trigger]||l.trigger):"");for(let u of["up","down","remove"])c[u].textContent=n[u];c.up.disabled=s===0,c.down.disabled=s===r.length-1,ur(c.form,this._hass,Ws(l,n,this._accounts),{...l,enabled:l.enabled!==!1,return_mode:fr(l)})})}};customElements.get("signature-reactions-editor")||customElements.define("signature-reactions-editor",fi);var gr=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),yi=e=>!!(e&&typeof e=="object"&&!Array.isArray(e)),xn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),Vs=(e,t)=>Object.hasOwn(e??{},t),bi=e=>e==null||e==="",vi={text:{}},wi={entity:{}},jt={boolean:{}},xi={ui_action:{}},it=(e,t,n=1)=>({number:{mode:"box",...e==null?{}:{min:e},...t==null?{}:{max:t},step:n}}),bn=(e,t=!1)=>({choices:e,multiple:t}),ce=(e,t,n,i=vi,a={})=>({name:e,fr:t,en:n,selector:i,...a});function yt(e,t,n,i,a){return{id:e,fr:t,en:n,scope:i,fields:a}}var Pt=[],$s=[["Haut gauche","Top left"],["Milieu gauche","Middle left"],["Bas gauche","Bottom left"],["Haut droite","Top right"],["Milieu droite","Middle right"],["Bas droite","Bottom right"]],br=[ce("enabled","Afficher cet emplacement","Show this slot",jt,{kind:"slot_enabled"}),ce("primary_entity","Entité principale","Primary entity",wi,{key:"primary",kind:"entity_src"}),ce("secondary_entity","Entité secondaire","Secondary entity",wi,{key:"secondary",kind:"entity_src"})],xr=[ce("name","Nom","Name"),ce("icon","Icône","Icon",{icon:{}}),ce("color","Couleur","Color"),ce("primary_unit","Unité principale","Primary unit"),ce("primary_precision","Décimales de la valeur principale","Primary decimals",it(0,6))],yr=[ce("primary_text","Valeur principale en texte ou modèle","Primary text or template",vi,{key:"primary",kind:"text_src"}),ce("secondary_text","Valeur secondaire en texte ou modèle","Secondary text or template",vi,{key:"secondary",kind:"text_src"}),ce("invert_flow","Inverser le sens du flux","Reverse flow direction",jt,{fallback:!1}),ce("animate","Animer les reflets","Animate reflections",jt,{fallback:!0}),ce("deadband","Seuil minimal d’animation","Animation deadband",it(0,null,"any")),ce("tap_action","Appui sur le bloc","Slot tap action",xi),ce("primary_tap_action","Appui sur la valeur principale","Primary tap action",xi),ce("secondary_tap_action","Appui sur la valeur secondaire","Secondary tap action",xi)];function Hs(e){switch(e){case"flow":return[yt("appearance","","",Pt,[ce("height","Hauteur à trois rangées (px)","Three-row height (px)",it(280,600))]),...$s.map(([t,n],i)=>yt("slot"+(i+1),i+1+" · "+t,i+1+" · "+n,["slots",String(i+1)],[...br,...xr,...yr]))];case"weather":return[yt("main","","",Pt,[ce("presentation","Présentation météo","Forecast display",bn([["strip","Bandeau tablette","Tablet strip"],["ribbon","Ruban de prévisions","Forecast ribbon"],["ranges","Plages de température","Temperature ranges"],["summary","Synthèse","Summary"]]),{fallback:"strip"}),ce("forecast_type","Période","Forecast type",bn([["auto","Automatique","Automatic"],["daily","Jours","Daily"],["hourly","Heures","Hourly"],["twice_daily","Jour et nuit","Day and night"]]),{auto:"auto"}),ce("message_entity","Entité du message (facultatif)","Message entity (optional)",{entity:{domain:["input_text","text","sensor"]}},{when:t=>(t.presentation??"strip")==="strip"})]),yt("appearance","","",Pt,[ce("count","Nombre de prévisions","Number of forecasts",it(1,12)),ce("precision","Décimales des prévisions","Forecast decimals",it(0,1)),ce("strip_height","Hauteur du bandeau (px)","Strip height (px)",it(40,140),{when:t=>(t.presentation??"strip")==="strip"}),ce("show_current","Conditions actuelles","Current conditions",bn([["auto","Automatique","Automatic"],["yes","Afficher","Show"],["no","Masquer","Hide"]]),{kind:"tri",when:t=>(t.presentation??"strip")!=="strip"}),ce("show_details","Afficher le détail sélectionné","Show selected forecast detail",jt,{fallback:!0,when:t=>(t.presentation??"strip")!=="strip"})])];case"wind_rose":return[yt("main","","",Pt,[ce("speed_entity","Entité de vitesse du vent","Wind speed entity",wi),ce("hours","Période initiale","Initial period",bn([["1","1 heure","1 hour"],["24","1 jour","1 day"],["168","1 semaine","1 week"]]),{kind:"numeric_choice",fallback:24})]),yt("appearance","","",Pt,[ce("show_period_buttons","Afficher les boutons de période","Show period buttons",jt,{fallback:!0}),ce("max_size","Diamètre maximal (px)","Maximum diameter (px)",it(120,720))])];default:return[]}}function vr(e,t){return t.reduce((n,i)=>n?.[i],e)}function wr(e,t){return vr(e,t)??{}}function _r(e,t,n){if(!t.length)return n;let[i,...a]=t,r=_r(e?.[i],a,n),o=Array.isArray(e)||typeof i=="number"?[...Array.isArray(e)?e:[]]:{...e};return r===void 0&&!Array.isArray(o)?delete o[i]:o[i]=r,o}function Ks(e,t,n){let i=e[t.key??t.name];switch(t.kind){case"slot_enabled":return n&&i!==!1;case"tri":return i===void 0?"auto":i?"yes":"no";case"entity_src":return xn(i)?i:void 0;case"text_src":return xn(i)?void 0:i;case"numeric_choice":return String(i??t.fallback);default:return i??t.auto??t.fallback}}function kr(e,t){let n={},i=wr(e,t.scope);for(let a of t.fields){if(a.when&&!a.when(e))continue;let r=Ks(i,a,vr(e,t.scope)!=null);r!==void 0&&(n[a.name]=r)}return n}function Us(e,t,n){let i=kr(e,t),a={...wr(e,t.scope)},r=!1;for(let s of t.fields){if(s.when&&!s.when(e))continue;let l=s.key??s.name,c=n[s.name];if(gr(i[s.name],c)||!Vs(n,s.name)&&(s.fallback!==void 0||s.auto||["tri","slot_enabled"].includes(s.kind)))continue;let u=c;s.kind==="tri"?u=c==="yes"?!0:c==="no"?!1:void 0:s.kind==="numeric_choice"?u=bi(c)?void 0:Number(c):s.auto&&c===s.auto&&(u=void 0),s.kind==="entity_src"&&!xn(u)&&(u=void 0),!(s.kind==="text_src"&&bi(u)&&xn(a[l]))&&(bi(u)?delete a[l]:a[l]=u,r=!0)}if(!r)return e;yi(a)&&!Object.keys(a).length&&(a=void 0);let o=_r(e,t.scope,a);return t.scope.length&&yi(o[t.scope[0]])&&!Object.keys(o[t.scope[0]]).length&&delete o[t.scope[0]],gr(e,o)?e:o}function Js(e,t){let n=e.selector;return n.choices&&(n={select:{mode:"dropdown",multiple:n.multiple,options:n.choices.map(([i,a,r])=>({value:i,label:t==="fr"?a:r}))}}),{name:e.name,label:e[t],selector:n}}var _i=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._value=t,this.render()}get value(){return this._value}set hass(t){this._hass=t,this.render()}connectedCallback(){this.render()}render(){if(!this.isConnected||!this._hass||!this._value)return;let t=(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=ke(this._value);if(this.layout!==n||this.language!==t){this.layout=n,this.language=t,this.groups=[];let i=document.createElement("style");i.textContent=Ge,this.shadowRoot.replaceChildren(i);let a=this.hasAttribute("appearance"),r=Hs(n).filter(o=>o.id==="appearance"===a);if(n==="flow"&&!a){let o=document.createElement("section"),s=document.createElement("h3");s.textContent=t==="fr"?"Emplacements":"Slots",o.append(s),this.shadowRoot.append(o);for(let l of r){let c=this.addDetails(o,l[t]);this.addForm({...l,fields:br},c);let u=this.addDetails(c,t==="fr"?"Apparence":"Appearance");this.addForm({...l,fields:xr},u);let h=this.addDetails(c,t==="fr"?"Options avancées":"Advanced options");this.addForm({...l,fields:yr},h)}}else for(let o of r)this.addForm(o,this.shadowRoot)}for(let i of this.groups)this.refreshSection(i)}addDetails(t,n){let i=document.createElement("details"),a=document.createElement("summary");return a.textContent=n,i.append(a),t.append(i),i}addForm(t,n){let i=n.localName==="details"?n:void 0,a={sec:t,parent:n,details:i};i?.addEventListener("toggle",()=>this.refreshSection(a)),this.groups.push(a)}refreshSection(t){let{sec:n,parent:i,details:a}=t;if(a&&!a.open)return;if(!t.form){let c=document.createElement("ha-form");c.computeLabel=u=>u.label,c.addEventListener("value-changed",u=>{if(u.target!==c||(u.stopPropagation(),!yi(u.detail?.value)))return;let h=Us(this._value,n,u.detail.value);h!==this._value&&(this._value=h,this.render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:h},bubbles:!0,composed:!0})))}),i.append(c),t.form=c}let r=t.form,o=n.fields.filter(c=>!c.when||c.when(this._value)),s=o.map(c=>c.name).join("|");s!==t.schemaKey&&(r.schema=o.map(c=>Js(c,this.language)),t.schemaKey=s);let l=kr(this._value,n);r.hass=this._hass,Ue(r,l)}};customElements.get("signature-data-editor")||customElements.define("signature-data-editor",_i);var Ye=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),at=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),vn=e=>typeof e=="string"&&/\{[{%#]/.test(e);function ki(e,t,n){return typeof e.name=="string"&&e.name.trim()&&!vn(e.name)?e.name:t.states?.[e.entity]?.attributes.friendly_name||e.entity||n}var wn=e=>typeof e=="string"&&/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(e),Sr=["off","idle","standby","unknown","unavailable"],Gs=[{condition:"state",state_not:Sr}];function zi(e){return e?.length?Ye(e,Gs)?"active":Ye(e,[{condition:"state",state:"on"}])?"on":Ye(e,[{condition:"state",state:"playing"}])?"playing":"custom":"always"}function Cr(e){return e.illustration!==void 0?"illustration":"image"}function _n(e,t){switch(t){case"alert_badge":return e.alert_manager!==!1&&e.alert_manager?.show_badge!==!1;case"image_url":{let n=e[Cr(e)];return at(n)?n.image:n}case"secondary_text":return at(e.secondary)?e.secondary.text:wn(e.secondary)?void 0:e.secondary;case"secondary_entity":return wn(e.secondary)?e.secondary:e.secondary?.entity;case"destination_mode":return e.tap_action&&e.tap_action.action!=="navigate"?"action":"navigate";case"path":return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0;case"temperature_entity":case"humidity_entity":return Da(e,t);case"show_state":return e.show_state??(gt(e)?!0:void 0);case"variant":{let n=ke(e);return n==="thermostat"?e.variant==="dial"?"dial":"ruler":n==="cover"?e.variant==="illustrated"?"illustrated":"ruler":e.variant??(n==="header"?"page":"classic")}case"media_layout":return e.media_layout??"classic";case"mode":return e.mode??"light";case"threshold_background":return e.background!==!1;case"transition":return e.transition??"smooth";case"header_buttons":case"title_size":return e[t]??"standard";case"control_layout":case"sub_button_layout":return e[t]??"inline";case"art_align":case"light_reading":return e[t]??"default";case"visibility_preset":return zi(e.visibility);case"square_mode":return e.controls==="measure"?"measure":"default";case"controls":return e.controls===!1?"none":e.controls??"auto";case"type":case"compact_mode":return e[t]??"default";case"value_style":return e[t]??"text";case"control":return e[t]??"auto";default:return e[t]}}function Ne(e,t,n){n==null||n===""?delete e[t]:e[t]=n}function Xs(e,t,n){if(Ye(_n(e,t),n))return e;let i={...e};switch(t){case"alert_badge":{n===!0&&e.alert_manager===!1?delete i.alert_manager:i.alert_manager={...at(e.alert_manager)?e.alert_manager:{},show_badge:n};break}case"image_url":{let a=Cr(e);at(e[a])?(i[a]={...e[a]},Ne(i[a],"image",n)):Ne(i,a,n);break}case"destination_mode":n==="action"?i.tap_action={action:"more-info"}:delete i.tap_action;break;case"path":n?i.tap_action={...e.tap_action,action:"navigate",navigation_path:n}:delete i.tap_action;break;case"secondary_entity":case"secondary_text":{if(!at(e.secondary)&&t==="secondary_text"&&!wn(e.secondary))Ne(i,"secondary",n);else{let a=at(e.secondary)?{...e.secondary}:{};wn(e.secondary)?a.entity=e.secondary:e.secondary!=null&&!at(e.secondary)&&(a.text=e.secondary),Ne(a,t.slice(10),n),Object.keys(a).length?i.secondary=a:delete i.secondary}break}case"temperature_entity":case"humidity_entity":{let a=e.sub_buttons??[],r=a.findIndex(s=>gt(s)===t),o=r<0?{css_class:t==="temperature_entity"?"room-temperature":"room-humidity"}:{...a[r]};Ne(o,"entity",n),i.sub_buttons=[...a],r>=0?i.sub_buttons[r]=o:n&&i.sub_buttons.push(o);break}case"threshold_background":Ne(i,"background",n===!1?!1:void 0);break;case"title_size":Ne(i,t,n==="large"?n:void 0);break;case"controls":Ne(i,t,n==="auto"?void 0:n==="none"?!1:n);break;case"square_mode":Ne(i,"controls",n==="measure"?"measure":void 0);break;case"visibility_preset":n==="always"?delete i.visibility:n==="active"?i.visibility=[{condition:"state",state_not:[...Sr]}]:(n==="on"||n==="playing")&&(i.visibility=[{condition:"state",state:n}]);break;default:Ne(i,t,n)}return i}var Xe={...ar,destination_mode:["Comportement du bouton","Button behavior"],presentation:["Présentation","Presentation"],entity:["Entité","Entity"],automation_entity:["Entité du mode automatique","Automatic mode entity"],name:["Nom","Name"],icon:["Icône","Icon"],variant:["Variante","Variant"],alert_badge:["Afficher le badge d’alerte","Show alert badge"],hide_empty:["Masquer le carrousel vide","Hide empty carousel"],secondary_text:["Texte secondaire personnalisé","Custom secondary text"],secondary_entity:["Entité secondaire","Secondary entity"],image_url:["URL de l’illustration","Artwork URL"],compact_mode:["Disposition","Arrangement"],controls:["Commandes","Controls"],value_style:["Style de la valeur","Value style"],square_mode:["Disposition","Arrangement"],auto_height:["Hauteur automatique","Automatic height"],color:["Couleur","Color"],control:["Bouton dans la tuile","Inline button"],activity_visibility:["Visibilité","Visibility"],attribute:["Attribut (facultatif)","Attribute (optional)"],visibility_preset:["Afficher cette activité","Show this activity"],type:["Type de sous-bouton","Sub-button type"],show_state:["Afficher l’état","Show state"],tap_action:["Appui","Tap"],hold_action:["Appui long","Hold"],double_tap_action:["Double appui","Double tap"],actions:["Actions","Actions"],appearance:["Apparence","Appearance"],advanced:["Options avancées","Advanced options"],measurements:["Mesures","Measurements"],items:["Activités","Activities"],sub_buttons:["Sous-boutons","Sub-buttons"],addItem:["Ajouter une activité","Add activity"],addSub:["Ajouter un sous-bouton","Add sub-button"],newItem:["Nouvelle activité","New activity"],newSub:["Nouveau sous-bouton","New sub-button"],remove:["Supprimer","Remove"],up:["Monter","Move up"],down:["Descendre","Move down"],mode_buttons:["Boutons de mode","Mode buttons"],addMode:["Ajouter un mode","Add mode"],newMode:["Nouveau mode","New mode"],mode_value:["État correspondant à ce mode","State matching this mode"],mode_badge:["Badge Auto / Manuel","Auto / Manual badge"],state:["État","State"]},Ys={thermostat:["Thermostat","Thermostat"],cover:["Volet","Cover"],humidifier:["Humidificateur","Humidifier"],weather:["Entité météo","Weather entity"],wind_rose:["Entité de direction du vent","Wind direction entity"]},zr={...rr,destination_mode:[["navigate","Ouvrir une destination","Open a destination"],["action","Exécuter une action","Perform an action"]],controls:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["toggle","Interrupteur","Switch"],["number","Nombre","Number"],["cover","Volet","Cover"],["climate","Thermostat","Thermostat"],["humidity","Consigne d’humidité","Target humidity"],["media","Lecteur multimédia","Media player"],["select","Liste","Select"]],compact_mode:[["default","Standard","Standard"],["value","Valeur en grand","Large value"]],value_style:[["text","Texte","Text"],["button","Bouton","Button"]],square_mode:[["default","Standard","Standard"],["measure","Mesure","Measurement"]],control:[["auto","Automatique","Automatic"],["none","Aucune","None"],["power","Marche / arrêt","Power"],["play_pause","Lecture / pause","Play / pause"],["volume","Volume","Volume"]],visibility_preset:[["always","Toujours","Always"],["active","Quand elle est active","When active"],["on","Quand elle est allumée","When on"],["playing","Pendant la lecture","While playing"]],type:[["default","Standard","Standard"],["switch","Interrupteur","Switch"]]};function Ai(e,t,n){let i=tr[e],a=n??zr[e]??i?.options,r;return a?r={select:{mode:"dropdown",options:a.map(([o,s,l])=>({value:o,label:t?l:s}))}}:i?.selector?r=i.selector:e==="text"?r={text:{multiline:!0}}:e==="path"?r={navigation:{}}:e==="entity"||e.endsWith("_entity")?r={entity:{}}:e==="room_control_columns"?r={number:{mode:"box",min:1,max:6,step:1}}:["information","palette"].includes(e)?r={object:{}}:e==="icon"?r={icon:{}}:["alert_badge","hide_empty","auto_height","show_state","media_progress"].includes(e)?r={boolean:{}}:e.endsWith("_action")?r={ui_action:{}}:r={text:{}},{name:e,label:Xe[e]?.[t]??(t?i?.en:i?.fr)??e,selector:r}}var Si=e=>typeof e=="string"?{entity:e}:e||{},vt=["tap_action","hold_action","double_tap_action"],Zs=new Set(["show_background","hover","value_background","enabled"]);function Ar(e,t){let n=_n(e,t);if(n!==void 0)return n;let i=ke(e);return t==="show_name"?i?!0:!!e.name:t==="show_icon"?i==="square"?!(e.illustration||e.image):void 0:t==="show_state"&&["compact","square","panel"].includes(i)||Zs.has(t)?!0:void 0}var yn;function Qs(){return customElements.get("ha-form")?Promise.resolve():(yn||(yn=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement(),!customElements.get("ha-form"))throw new Error("Home Assistant form unavailable")})().finally(()=>{yn=void 0})),yn)}var Ci;function el(){return customElements.get("ha-card-conditions-editor")?Promise.resolve():(Ci??=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"conditional",conditions:[],card:{type:"markdown",content:""}})).constructor.getConfigElement(),!customElements.get("ha-card-conditions-editor"))throw new Error("Conditions editor unavailable")})().finally(()=>{Ci=void 0}),Ci)}var Ei=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._forms=[]}setConfig(t){Ye(this._config,t)||(this._draft=void 0,this._rangeDraft=void 0),this._config=t,this._render()}set hass(t){let n=(t?.language||t?.locale?.language||"en").startsWith("fr")?0:1;if(this._hass=t,n!==this._language&&(this._structure=void 0),this._language=n,!this._structure)this._render();else{for(let{form:i}of this._forms)i.hass=t;this._custom?.forEach(({element:i})=>{i.hass=t}),this._conditionEditors?.forEach(({editor:i})=>{i.hass=t})}}connectedCallback(){this._loadError=!1,this._render()}_loadForm(){this._loading||this._loadError||(this._loading=!0,Qs().then(()=>{this._loading=!1,this._render()},()=>{if(this._loading=!1,this._loadError=!0,!this.isConnected)return;let t=document.createElement("p");t.setAttribute("role","alert"),t.textContent=this._language?"The Home Assistant form could not be loaded.":"Le formulaire Home Assistant n’a pas pu être chargé.",this.shadowRoot.replaceChildren(t),this._button(this.shadowRoot,this._language?"Retry":"Réessayer",()=>{this._loadError=!1,this._render()})}))}_emit(t){Ye(this._config,t)||(this._config=t,this._render(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0})))}_details(t,n,i,a){let r=document.createElement("details");r.dataset.key=i,r.open=this._open.has(i);let o=document.createElement("summary");if(a){let s=document.createElement("ha-icon");s.icon=a,s.setAttribute("aria-hidden","true"),o.append(s)}return o.append(n),r.append(o),t.append(r),r}_form(t,n,i,a,r={}){let o=document.createElement("ha-form");o.hass=this._hass,o.schema=n.map(c=>Array.isArray(c)?Ai(c[0],this._language,c[1]):Ai(c,this._language));let s=i(),l=kt[ke(s)];for(let c of o.schema)c.name==="entity"&&l&&(c.selector={entity:{filter:[{domain:l}]}}),c.selector.icon&&vn(s[c.name])&&(c.selector={text:{multiline:!0}});o.computeLabel=c=>r[c.name]??c.label,o.addEventListener("value-changed",c=>{if(c.stopPropagation(),c.target!==o||!c.detail?.value)return;let u=i(),h=u;for(let{name:m}of o.schema){let p=Ar(u,m),y=c.detail.value[m];y===void 0&&(p===void 0||!Object.hasOwn(bt(o),m))||p==null&&(y===""||y===!1)||Ye(p,y)||(h=Xs(h,m,y))}h!==u&&a(h)}),this._forms.push({form:o,read:i}),t.append(o)}_nested(t,n,i,a,r,o){let s=this._details(t,Ai(n,this._language).label,i+n),l=()=>a()[n]||{},c=u=>{let h={...a()};Ne(h,n,Object.keys(u).length?u:void 0),r(h)};if(n==="range"){let u=()=>this._rangeDraft??l();this._form(s,o,u,h=>{let m=!!h.entity;try{Rt({...a(),range:h})}catch{m=!1}m?(this._rangeDraft=void 0,c(h)):(this._rangeDraft=h,this._render())}),this._button(s,Xe.remove[this._language],()=>{this._rangeDraft=void 0,c({}),this._render()})}else this._form(s,o,l,c);return{group:s,get:l,update:c}}_thresholds(t,n,i,a){let{group:r,get:o,update:s}=this._nested(t,"color_thresholds",n,i,a,["enabled","entity","transition","threshold_background"]),l=()=>Array.isArray(o().values)?o().values:[],c=u=>{this._structure=void 0,s({...o(),values:u})};for(let[u,h]of l().entries()){let m=this._details(r,String(h.value??u+1),n+"threshold"+u);this._form(m,["value","color"],()=>l()[u],p=>s({...o(),values:l().map((y,g)=>g===u?p:y)})),this._button(m,Xe.remove[this._language],()=>c(l().filter((p,y)=>y!==u)),{icon:"mdi:delete-outline"})}this._button(r,this._language?"Add threshold":"Ajouter un seuil",()=>{let u=l().length;c([...l(),{}]);let h=this.shadowRoot.querySelector('details[data-key="'+n+"threshold"+u+'"]');h&&(h.open=!0)})}_button(t,n,i,{icon:a,disabled:r}={}){let o=document.createElement("button");if(o.type="button",o.disabled=!!r,o.title=n,a){o.setAttribute("aria-label",n);let s=document.createElement("ha-icon");s.icon=a,o.append(s)}else o.textContent=n;o.addEventListener("click",i),t.append(o)}_roomMeasurements(t,n,i,a){let r=l=>Xe[l][this._language],o=document.createElement("section"),s=document.createElement("h3");s.textContent=r("measurements"),o.append(s),t.append(o);for(let l of["temperature_entity","humidity_entity"]){let c=document.createElement("div");o.append(c),this._form(c,[l],n,i);let u=[...a].filter(([,m])=>m===l);if(!u.length)continue;let h=this._details(c,r(l)+" · "+r("appearance"),l);for(let[m]of u){let p=()=>Si(this._config.sub_buttons[m]),y=p(),g=u.length===1?h:this._details(h,ki(y,this._hass,r(l)),l+m),f=x=>{let _=[...this._config.sub_buttons];_[m]=x,i({...this._config,sub_buttons:_})};this._form(g,["show_state","icon"],p,f),this._form(this._details(g,r("actions"),l+m+"actions"),vt,p,f)}}}_visibility(t,n,i,a,r=!1){let o=this._details(t,Xe.activity_visibility[this._language],n+"visibility");r&&zi(i().visibility)!=="custom"&&this._form(o,["visibility_preset"],i,a);let s=!1,l=async()=>{if(!o.open||s)return;s=!0;try{await el()}catch{if(o.isConnected){let u=document.createElement("p");u.textContent=this._language?"The conditions editor is unavailable.":"L’éditeur de conditions est indisponible.",o.append(u)}return}if(!o.isConnected)return;let c=document.createElement("ha-card-conditions-editor");c.addEventListener("value-changed",u=>{if(u.target!==c||!Array.isArray(u.detail?.value))return;u.stopPropagation();let h={...i()},m=h.visibility,p=[...u.detail.value];for(let[y,g]of(Array.isArray(m)?m:[m]).entries())g?.condition==="template"&&p.splice(y,0,g);Ne(h,"visibility",p.length?p:void 0),a(h)}),o.append(c),this._conditionEditors.push({editor:c,read:i}),this._refreshConditions()};o.addEventListener("toggle",l),l()}_refreshConditions(){for(let{editor:t,read:n}of this._conditionEditors??[]){t.hass=this._hass;let i=n().visibility??n().conditions,a=(Array.isArray(i)?i:i?[i]:[]).filter(r=>r?.condition!=="template");Ye(t.conditions,a)||(t.conditions=structuredClone(a))}}_list(t,n,i){let a=n==="items"&&ke(this._config)==="navigation",r=n==="items"&&!a,o=n==="mode_buttons",s=this._config[n]||[];if(!Array.isArray(s))return;let l=m=>Xe[m][this._language],c=o?this._details(t,l(n),n):document.createElement("section");if(o)this._form(c,["mode_entity","mode_state"],()=>this._config,m=>this._emit(m));else{let m=document.createElement("h3");m.textContent=l(a?"links":n),c.append(m),t.append(c)}let u=r&&this._draft,h=Array.from({length:s.length+ +!!u},(m,p)=>p).filter(m=>!i.has(m));for(let[m,p]of h.entries()){let y=p>=s.length,g=()=>Si(y?this._draft:this._config[n]?.[p]),f=g(),x=l(o?"newMode":a?"newLink":r?"newItem":"newSub"),_=this._details(c,ki(f,this._hass,x),n+p);_.firstElementChild.dataset.row=String(p),y&&(_.open=!0);let A=C=>{if(r&&!C.entity){y&&(this._draft=C,this._render());return}let M=[...this._config[n]||[]];M[p]=C,y&&(this._draft=void 0),this._emit({...this._config,[n]:M})};if(o)this._form(_,["name","state","tap_action"],g,A,{state:l("mode_value")});else{let C=ke(this._config),M={compact:[["switch","Interrupteur","Switch"],["mode_badge","Badge de mode","Mode badge"],["select","Liste","Select"]],square:[["switch","Interrupteur","Switch"],["badge","Badge","Badge"]],header:[["metric","Mesure","Reading"],["select","Liste","Select"]],room:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]],panel:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]]},d=a?["destination_mode",..._n(f,"destination_mode")==="navigate"?["path"]:[],"entity"]:r?["entity","control"]:["entity",["type",[zr.type[0],...M[C]||[]]],"show_state"];this._form(_,d,g,A);let T=this._details(_,l("appearance"),n+p+"appearance");(a||r)&&this._form(T,r?["name","icon","image_url","secondary_text"]:["name","icon"],g,A),r&&this._visibility(_,n+p,g,A,!0),!a&&!r&&(this._form(T,["name","icon","show_name","show_icon","show_background","color","icon_color","background",...["compact","header"].includes(C)?["opacity"]:[],"attribute","precision","fixed_precision","numeric_only",...C==="header"?["badge_start","badge_end","badge_start_color","badge_end_color","feedback_entity","feedback_seconds","feedback_color"]:[],...C==="compact"?["group_name","image_url","width","subtitle","border_color"]:[],...C==="panel"?["active","disabled"]:[]],g,A),this._thresholds(T,n+p,g,A),this._visibility(_,n+p,g,A)),this._form(this._details(_,l("actions"),n+p+"actions"),a&&_n(f,"destination_mode")==="navigate"?vt.slice(1):vt,g,A)}let z=document.createElement("div");z.className="tools",_.append(z);let S=C=>{if(y){this._draft=void 0,this._render();return}let M=[...this._config[n]];if(C){let d=h[m+C];[M[p],M[d]]=[M[d],M[p]]}else M.splice(p,1);this._structure=void 0,this._emit({...this._config,[n]:M})};y||(this._button(z,l("up"),()=>S(-1),{icon:"mdi:arrow-up",disabled:m===0}),this._button(z,l("down"),()=>S(1),{icon:"mdi:arrow-down",disabled:m===h.length-1})),this._button(z,l("remove"),()=>S(0),{icon:"mdi:delete-outline"})}this._button(c,l(o?"addMode":a?"addLink":r?"addItem":"addSub"),()=>{if(r)this._draft={},this._render();else{let m=[...this._config[n]||[],{}];this._emit({...this._config,[n]:m});let p=this.shadowRoot.querySelector('summary[data-row="'+(m.length-1)+'"]');p&&(p.parentElement.open=!0,p.focus())}},{disabled:!!u})}_component(t,n,i){let a=document.createElement(n);return a.addEventListener("value-changed",r=>{if(r.target!==a)return;if(r.stopPropagation(),!i){this._emit(r.detail.value);return}let o={...this._config};Ne(o,i,r.detail.value),this._emit(o)}),this._custom.push({element:a,option:i}),t.append(a),a}_render(){if(!this._config||!this._hass||!this.isConnected)return;if(!customElements.get("ha-form")){this._loadForm();return}let t=this._config,n=ke(t),i=n==="activities",a=n==="navigation",r=n==="thermostat",o=r?"mode_buttons":i||a?"items":"sub_buttons",s=["weather","wind_rose","flow"].includes(n);i||(this._draft=void 0);let l=t[o],c=new Map;if(n==="room"&&Array.isArray(l))for(let x of Lt(t)){let _=gt(x);_&&c.set(x.index-1,_)}let u=x=>i&&zi(x?.visibility)==="custom",h=nr(n,t),m=["compact","header","panel","thermostat","cover","humidifier"].includes(n)||t.pin!=null,p=["header","navigation"].includes(n)||t.reactions!=null,y=JSON.stringify([this._language,n,t.mode,h,m,p,n==="header"&&!!t.entity,t.media_layout,t.entity?.startsWith("media_player."),t.color_thresholds?.values?.length,vn(t.icon),Array.isArray(l)?l.map((x,_)=>[u(x),a&&!!x?.tap_action&&x.tap_action.action!=="navigate",vn(x?.icon),x?.color_thresholds?.values?.length,c.get(_)]):typeof l,this._draft&&u(this._draft)]),g=()=>this._config,f=x=>this._emit(x);if(this._structure!==y){this._open=new Set([...this.shadowRoot.querySelectorAll("details[open]")].map(w=>w.dataset.key)),this._structure=y,this._forms=[],this._custom=[],this._conditionEditors=[];let x=document.createElement("style");x.textContent=Ge;let _=document.createElement("div");this.shadowRoot.replaceChildren(x,_);let A=w=>Xe[w][this._language],z=[];!i&&!a&&n!=="flow"&&(n!=="header"||t.entity)&&z.push("entity"),n==="header"&&z.push("name"),(n==="thermostat"||n==="cover")&&z.push("automation_entity"),r&&z.push(["variant",[["ruler","Réglette","Ruler"],["dial","Cadran circulaire","Circular dial"]]],"climate_controls"),n==="cover"&&z.push(["variant",[["ruler","Réglette","Ruler"],["illustrated","Volet illustré","Illustrated cover"]]]),n==="humidifier"&&z.push("light_entity"),n==="compact"&&z.push("compact_mode","controls"),n==="square"&&z.push("square_mode");let S=or(n,t);n!=="room"&&z.push(...S),z.length&&this._form(_,z,g,f,{entity:Ys[n]?.[this._language]}),n==="room"&&this._roomMeasurements(_,g,f,c),s&&this._component(_,"signature-data-editor"),!s&&!["thermostat","cover","humidifier"].includes(n)&&(n!=="hue"||t.mode==="animation")&&this._list(_,o,c);let M=document.createElement("div");M.className="editor-options",_.append(M),r&&this._list(M,o,c);let d=this._details(M,A("appearance"),"appearance","mdi:palette-outline"),T=n==="header"?[]:["name"];!s&&!i&&!a&&!(n==="hue"&&t.mode==="scene")&&T.push("icon"),n==="cover"&&T.push("subtitle");let b=[...T,...h.filter(w=>w!=="color_thresholds")];n==="room"&&b.push(...S),n==="compact"&&b.push("value_style"),n==="square"&&b.push("auto_height"),this._form(d,b,g,f,{name:this._language?"Display name (optional)":"Nom affiché (facultatif)"}),h.includes("color_thresholds")&&this._thresholds(d,n,g,f),s&&this._component(d,"signature-data-editor").setAttribute("appearance","");let N=this._details(M,A("advanced"),"advanced","mdi:tune-variant");if(this._form(N,i?["hide_empty","alert_badge"]:["alert_badge"],g,f),!i&&!a&&this._form(this._details(N,A("actions"),"actions"),n==="panel"?[...vt,"value_tap_action"]:vt,g,f),(n==="thermostat"||n==="cover")&&this._nested(N,"mode_badge",n,g,f,["state","tap_action"]),n==="compact"){let w=this._details(N,A("controls"),"compact-controls");this._form(w,["commands_only","presence_indicators","control_layout","sub_button_layout","sub_button_columns","sub_buttons_position","flat_button_padding"],g,f),this._nested(w,"range",n,g,f,["entity","min","max","step","unit","label","end_value","color"]),this._nested(w,"fill",n,g,f,["enabled","reference_entity","max"]),this._nested(w,"icon_actions",n,g,f,["label",...vt])}for(let w of[...m?["pin"]:[],...p?["reactions"]:[]]){let E=this._details(N,A(w),w),L=()=>{!E.open||E.children.length>1||(this._component(E,"signature-"+w+"-editor",w),this._refreshCustom())};E.addEventListener("toggle",L),L()}}for(let{form:x,read:_}of this._forms){let A={},z=_();for(let{name:S}of x.schema){let C=Ar(z,S);C!==void 0&&(A[S]=C)}Ue(x,A)}this._refreshCustom(),this._refreshConditions();for(let x of this.shadowRoot.querySelectorAll("summary[data-row]")){let _=Si(l?.[Number(x.dataset.row)]||this._draft);x.textContent=ki(_,this._hass,Xe[r?"newMode":a?"newLink":i?"newItem":"newSub"][this._language]),x.title=x.textContent}}_refreshCustom(){this._custom?.forEach(({element:t,option:n})=>{t.hass=this._hass,n&&(t.cardConfig=this._config),t.value=n?this._config[n]:this._config})}};customElements.get("signature-card-editor")||customElements.define("signature-card-editor",Ei);var Er=`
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

`;var kn=new WeakMap,Mi=new WeakMap,Mr={action:"none"},Lr={action:"more-info"};function tl(e,t,n,i){let a=Number(e??t);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):t}function nl(e){return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0}function il(e,t){let n=new URL(t),i=o=>o.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[o,s]of e.entries()){let l=nl(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return o;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=o)}return r}function Ni(e){return((ke(e)==="navigation"?e.items:e.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?Lr:Mr)}))}function al(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function Li(e){let{page:t,card:n}=e;if(!t)return;let i=0,a=e.floating?n.getBoundingClientRect().height:0;if(a){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=t.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,a+o+12-l)}let r=Mi.get(t);if(!r&&i){let o=v("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:o,bars:new Map},Mi.set(t,r)}if(r){if(i?r.bars.set(e,i):r.bars.delete(e),!r.bars.size){r.spacer.remove(),Mi.delete(t);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==t&&t.append(r.spacer)}}function Nr(e){if(!e.visible)return;let t=il(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let a=e.rows[i.index].control;n===t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function rl(e){let t=()=>Nr(e),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,t);let{panel:i,page:a}=al(e.root.host);e.page=a;let r=()=>{if(i){let o=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",o.left+"px"),e.card.style.setProperty("--panel-width",o.width+"px")}Li(e)};e.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,t);a&&window.removeEventListener("resize",r),e.floating=!1,Li(e)},i&&(r(),e.observer=new ResizeObserver(r),e.observer.observe(i),a&&(e.observer.observe(e.card),window.addEventListener("resize",r)))}function ol(e,t,n){let i=v("style");i.textContent=Er;let a=t==="navigation",r=v("ha-card",a?"structure-nav":"structure-header"),o=v(a?"nav":"div",a?"":n,r),s={root:e,card:r,frame:o,rows:[],rules:new Map,layout:t,variant:n};if(!a){let l=v(n==="section"?"h2":"h1","heading",o);s.heading=v("button","",l),s.headingArt=v("span","glyph",s.heading),s.headingText=v("span","label",s.heading),s.headingAlert=v("span","status",s.heading)}return s.group=v("div","group",o),a&&(s.empty=v("span","empty",o)),e.replaceChildren(i,r),kn.set(e,s),a&&rl(s),s}function sl(e){let t=v("button","item",e.group),n=v("span","glyph",t),i=v("span","caption",t),a=v("span","status",t);return{control:t,art:n,caption:i,badge:a}}function ll(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=$e(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function Tr(e,t,n,i){let a=t.states?.[n],r=i.icon??a?.attributes?.icon,o=i.show_icon!==!1&&!!(r||n);e.hidden=!o,o&&((e._icon!==r||e._entity!==n||!e.firstChild)&&(e._icon=r,e._entity=n,e.replaceChildren(r?ae(r):Ie(t,n,{}))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=a))}function Pr(e,t,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&ge(t,{alert_manager:n},a);e.hidden=!r,!r&&e.firstChild&&e.replaceChildren(),r&&e.replaceChildren(r)}function cl(e,t,n,i,a){let{hass:r,root:o,config:s}=e,l=n.entity,c=r.states?.[l],u=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";ll(e,t,u),t.item=n,t.control.dataset.pinIndex=String(a+1);let h=t.selector?.el||t.control;h.dataset.classes=n.css_class||"",n.feedback_color?h.style.setProperty("--feedback-color",G(n.feedback_color)):h.style.removeProperty("--feedback-color");for(let f of["start","end"]){let x=n["badge_"+f];x!==void 0&&String(x).trim()?h.setAttribute("data-badge-"+f,String(x).trim()):h.removeAttribute("data-badge-"+f),h.style.setProperty("--badge-"+f,G(n["badge_"+f+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let f=Date.parse(r.states?.[n.feedback_entity]?.state),x=f+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let _=Number.isFinite(f)&&f<=Date.now()&&x>0;h.toggleAttribute("data-feedback",_),_&&(t.feedbackTimer=setTimeout(()=>h.removeAttribute("data-feedback"),x))}else h.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let m=n.name??c?.attributes?.friendly_name??"",p=n.show_state||n.attribute||u?He(r,l,n):"",y=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?m:"",p].filter(Boolean).join(" · ");O(t.caption,y),t.caption.hidden=!y;let g=[m||(i?n.tap_action?.navigation_path:l)||"",p].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",g),t.control.title=g,Tr(t.art,r,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),u&&t.selector.update(r,l,g),!i){Le(t.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let f=n.color_thresholds?t.art.style.color:G(n.background||n.color,"");h.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:f?`color-mix(in srgb, ${f} 16%, var(--surface))`:"",h.style.opacity=n.opacity==null?"":String(tl(n.opacity,1,0,1))}u||(re(t.control,r,o.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),Pr(t.badge,r,At(s.alert_manager,n.alert_manager),l)}function dl(e,t){if(e.connection!==e.hass.connection){for(let r of e.rules.values())r.release();e.rules.clear(),e.connection=e.hass.connection}let n=new Map;function i(r,o){if(!r||r.enabled===!1)return;if(!rt(r)){if(Array.isArray(r.conditions))for(let u of r.conditions)i(u,o);return}let s=ot(r,o),l=JSON.stringify(s);if(n.set(r,l),e.rules.has(l)||!e.connection?.subscribeMessage)return;let c={active:!0,release(){this.active=!1,this.stop?.()}};e.rules.set(l,c),Promise.resolve(e.connection.subscribeMessage(u=>{!c.active||u.result===c.result||(c.result=u.result,queueMicrotask(()=>{c.active&&e.root.host.isConnected&&jr(e)}))},{type:"subscribe_condition",condition:s})).then(u=>{c.active?c.stop=u:u()}).catch(()=>{})}for(let r of t)if(Array.isArray(r.visibility))for(let o of r.visibility)i(o,r.entity);let a=new Set(n.values());for(let[r,o]of e.rules)a.has(r)||(o.release(),e.rules.delete(r));return n}function jr(e){let{hass:t,config:n,card:i}=e,a=e.layout==="navigation";e.itemsConfig!==n&&(e.items=Ni(n),e.itemsConfig=n);let r=e.items,o=dl(e,r),s=[];for(r.forEach((l,c)=>{let u=e.rows[c]??(e.rows[c]=sl(e)),h=Me(t,l.visibility,l.entity,m=>e.rules.get(o.get(m))?.result);h&&cl(e,u,l,a,c),(u.selector?.el||u.control).hidden=!h,h&&s.push({...l,index:c})});e.rows.length>r.length;){let l=e.rows.pop();clearTimeout(l.feedbackTimer),(l.selector?.el||l.control).remove()}if(e.group.hidden=!s.length,e.visible=s,a){e.frame.setAttribute("aria-label",n.name||"Navigation");let l=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",l),i.hidden=!s.length&&!l,e.empty.hidden=!!s.length,!s.length&&l&&O(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let c=!l&&!i.hidden;e.floating!==c&&(e.floating=c,Li(e)),Nr(e)}else{let l=n.entity,c=n.name??t.states?.[l]?.attributes?.friendly_name??l??"";O(e.headingText,String(c)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(c)),Tr(e.headingArt,t,l,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.icon_opacity_unavailable!=null)&&Le(e.headingArt,{...n,show_background:!1},t,l);let u=n.tap_action??(l?Lr:Mr);e.heading.disabled=u.action==="none"&&!n.hold_action&&!n.double_tap_action,re(e.heading,t,e.root.host,l,{...n,tap_action:u}),Pr(e.headingAlert,t,n.alert_manager,l)}}function Ir(e,t,n,i){let a=i==="header"&&t.variant==="section"?"section":"page",r=kn.get(e);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==e)&&(An(e),r=ol(e,i,a)),r.config=t,r.hass=n,jr(r)}var Fr=(e,t,n)=>Ir(e,t,n,"header"),Or=(e,t,n)=>Ir(e,t,n,"navigation");function An(e){let t=kn.get(e);if(t){kn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect();for(let n of t.rules.values())n.release()}}function H(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function de(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function F(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&H(i,"class",t),i}function Sn(e,t){let n=F("style");n.textContent=t;let i=F("ha-card");return e.replaceChildren(n,i),i}function Cn(e,t,n){let i=new Set(pe(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let a=[...i],r=ge(t,n,a);r?(e.badge||(e.badge=F("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(r)):e.badge&&(e.badge.remove(),e.badge=void 0),ye(e.host,t,n,a)}var It=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en",ul={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"};function zn(e,t){let n=e.locale?.number_format,i=n==="system"?void 0:ul[n]??It(e);return new Intl.NumberFormat(i,{...t,useGrouping:n!=="none"})}var Br=`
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
`;var En=new WeakMap,Ti=e=>e&&!["unknown","unavailable"].includes(e.state);function pl(e,t,n,i,a,r=a(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=e.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(t==="hourly"?c.date.getTime()>=o:a(c.date)>=r)).sort((c,u)=>c.date-u.date).slice(0,n),l=s.flatMap(c=>[$(c.temperature),$(c.templow)]).filter(c=>c!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function ml(e){let t=Sn(e,Br),n=F("div","sw-canvas"),i=F("div","sw-clock"),a=F("time"),r=F("span");i.append(a,r),i.hidden=!0;let o=F("div","sw-current"),s=F("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=F("div"),c=F("div","sw-name"),u=F("div","sw-condition");l.append(c,u);let h=F("button","sw-current-temperature");h.type="button";let m=F("span"),p=F("span","sw-current-unit");h.append(m,p),o.append(s,l,h);let y=F("div","sw-current-metrics"),g=F("div","sw-toolbar"),f=F("div","sw-tabs");H(f,"role","group"),g.appendChild(f);let x=F("div","sw-forecast"),_=F("div","sw-status");H(_,"role","status");let A=F("div","sw-message"),z=F("ha-icon"),S=F("span");H(A,"role","status"),H(z,"aria-hidden","true"),A.append(z,S),A.hidden=!0;let C=F("div","sw-detail");H(C,"aria-live","polite");let M=F("span","sw-detail-title");C.appendChild(M),n.append(i,o,y,g,x,_,A,C),t.appendChild(n);let d={host:t,canvas:n,current:o,currentIcon:s,name:c,condition:u,temperature:h,temperatureValue:m,temperatureUnit:p,metrics:y,toolbar:g,tabs:f,forecast:x,status:_,detail:C,detailTitle:M,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};d.moreInfo=(N,w)=>{N.stopPropagation(),w&&me(d.hass,e.host,w,{action:"more-info"},N.currentTarget)},h.addEventListener("click",N=>d.moreInfo(N,d.temperatureEntity)),d.stopSubscription=()=>{let N=d.subscription;N&&(N.active=!1,N.unsubscribe&&Promise.resolve(N.unsubscribe()).catch(()=>{}),d.subscription=null)},d.dispose=()=>{d.disposed=!0,d.stopSubscription(),d.connection?.removeEventListener?.("ready",d.retryForecast),clearTimeout(d.clockTimer),document.removeEventListener("visibilitychange",d.visibility),t.remove()},d.scheduleClock=()=>{if(clearTimeout(d.clockTimer),d.disposed||document.hidden)return;let N=d.layout==="strip"?6e4:36e5;d.clockTimer=setTimeout(()=>{d.render(!0),d.scheduleClock()},N-Date.now()%N+20)},d.visibility=()=>{document.hidden||d.render(!0),d.scheduleClock()},document.addEventListener("visibilitychange",d.visibility),d.retryForecast=()=>{d.phase!=="error"||d.disposed||(d.subscriptionKey=null,d.subscribe(),d.render())},d.subscribe=()=>{d.phase==="error"&&d.weather!==d.failedWeather&&(d.subscriptionKey=null);let N=[d.connection,d.entity,d.period,!!Ti(d.weather),d.types.includes(d.period)];if(d.subscriptionKey&&N.every((E,L)=>E===d.subscriptionKey[L]))return;if(d.stopSubscription(),d.subscriptionKey=N,d.phase=Ti(d.weather)?d.types.includes(d.period)?"loading":"unsupported":"unavailable",d.phase==="unavailable"?d.forecasts={}:d.phase==="unsupported"&&delete d.forecasts[d.period],d.phase!=="loading"||!d.connection?.subscribeMessage){d.phase==="loading"&&(d.phase="unavailable");return}let w=d.subscription={active:!0};d.connection.subscribeMessage(E=>{!w.active||d.disposed||(d.forecasts[d.period]=Array.isArray(E.forecast)?E.forecast:[],d.recordInputs=null,d.phase="ready",d.render(!0))},{type:"weather/subscribe_forecast",forecast_type:d.period,entity_id:d.entity}).then(E=>{w.active?w.unsubscribe=E:Promise.resolve(E()).catch(()=>{})}).catch(()=>{!w.active||d.disposed||(d.forecasts[d.period]=[],d.failedWeather=d.weather,d.phase="error",d.render(!0))})},d.readCurrent=N=>{let w=d.weather,E=Ti(w)?N==="condition"?w.state:w.attributes?.[N]:null,L={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[N],P=w?.attributes?.[L]??(N==="humidity"?"%":"");return{value:N==="condition"?E:$(E),unit:P,entity:d.entity}},d.format=(N,w=0)=>{if(N===null)return"—";w=Math.floor(Math.max(0,Math.min(2,$(w)??0)));let E="number|"+w;return d.formatters.has(E)||d.formatters.set(E,zn(d.hass,{minimumFractionDigits:w,maximumFractionDigits:w})),d.formatters.get(E).format(Object.is(N,-0)?0:N)},d.date=(N,w)=>{let E="date|"+w;return d.formatters.has(E)||d.formatters.set(E,new Intl.DateTimeFormat(w==="key"?"en-CA":d.language,{timeZone:d.timeZone,...w==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:w==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(d.hass.locale?.time_format)?{hourCycle:d.hass.locale.time_format==="12"?"h12":"h23"}:{}}:w==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:w==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),d.formatters.get(E).format(N)},d.conditionName=N=>N?d.hass.localize?.("component.weather.entity_component._.state."+N)||d.labels.conditions[N]||N:d.labels.unavailable;let T={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};d.icon=(N,w)=>{H(N,"icon","mdi:"+(T[w]||"weather-cloudy")),N.style.color=["sunny","partlycloudy","clear-night"].includes(w)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(w)?"var(--sw-rain)":"var(--sw-cloud)"};let b={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return d.render=(N=!1)=>{if(d.disposed)return;let w=new Date,E=d.layout==="strip"&&d.options.message_entity?d.hass.states[d.options.message_entity]?.state?.trim():"",L=E&&E!=="unknown"&&E!=="unavailable"?E:"",P=[L,d.optionsKey,d.weather,d.language,d.numberFormat,d.timeZone,d.hass.locale?.time_format,d.hass.config?.unit_system?.temperature,d.forecasts[d.period],d.period,d.phase,d.selected,Math.floor(w.getTime()/36e5)];if(!N&&d.inputs&&P.length===d.inputs.length&&P.every((j,D)=>j===d.inputs[D]))return;if(d.inputs=P,n.classList.toggle("message-slot",d.layout==="strip"&&!!d.options.message_entity),A.hidden=!L,de(S,L),L){A.title=L;let D=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(L)?"mdi:cake-variant-outline":"mdi:message-text-outline";z.icon!==D&&(z.icon=D)}i.hidden=d.layout!=="strip",i.hidden||(de(a,d.date(w,"hour")),a.dateTime=w.toISOString(),de(r,d.date(w,"shortdate")));let q=d.layout!=="strip"&&(d.options.show_current??d.layout==="summary");if(d.current.hidden=!q,n.style.height=d.layout==="strip"&&Number.isFinite(d.options.strip_height)?d.options.strip_height+"px":"",H(n,"data-layout",d.layout),H(n,"aria-label",d.options.name||d.configName||d.labels.weather),q){let j=d.readCurrent("temperature"),D=d.readCurrent("condition");de(d.name,d.options.name||d.configName||d.weather?.attributes?.friendly_name||d.labels.weather),de(d.condition,d.conditionName(D.value)),d.icon(d.currentIcon,D.value),de(d.temperatureValue,d.format(j.value,1)),de(d.temperatureUnit,j.value===null?"":j.unit),d.temperatureEntity=j.entity,H(d.temperature,"aria-label",d.labels.temperature+" · "+d.temperatureValue.textContent+" "+d.temperatureUnit.textContent)}let Y=new Set(["humidity","wind_speed"]),Q=[...Y].join("|");Object.entries(d.metricNodes).forEach(([j,D])=>{D.el.hidden=!q||!Y.has(j)});for(let j of Y){let D=d.metricNodes[j];if(!D){let W=F("button","sw-metric");W.type="button";let Z=F("ha-icon");H(Z,"icon","mdi:"+b[j]),H(Z,"aria-hidden","true");let se=F("span");W.append(Z,se),d.metrics.appendChild(W),D=d.metricNodes[j]={el:W,value:se},W.addEventListener("click",xe=>d.moreInfo(xe,D.entity))}let B=d.readCurrent(j);D.el.hidden=!q||B.value===null,D.entity=B.entity,de(D.value,typeof B.value=="string"?B.value:d.format(B.value,0)+(B.value===null||!B.unit?"":" "+B.unit)),H(D.el,"aria-label",d.labels[j]+" · "+D.value.textContent),H(D.el,"title",d.labels[j]),d.metricOrder!==Q&&d.metrics.appendChild(D.el)}d.metricOrder=Q,d.metrics.hidden=!q||!Object.values(d.metricNodes).some(j=>!j.el.hidden);for(let[j,D]of Object.entries(d.tabNodes))D.hidden=d.layout!=="summary"||!d.types.includes(j);for(let j of d.types){if(!d.tabNodes[j]){let B=F("button","sw-tab");B.type="button",d.tabs.appendChild(B),d.tabNodes[j]=B,B.addEventListener("click",W=>{W.stopPropagation(),d.period!==j&&(d.period=j,d.selected=0,d.selectedDate=null,d.subscribe(),d.render(!0))})}let D=d.tabNodes[j];de(D,d.labels[j]),H(D,"aria-pressed",d.period===j),D.hidden=d.layout!=="summary"}d.tabs.hidden=d.layout!=="summary"||d.types.length<2,d.toolbar.hidden=d.tabs.hidden,H(d.tabs,"aria-label",d.labels.forecast);let V=d.weather?.attributes?.temperature_unit||d.hass.config?.unit_system?.temperature||"",R=d.date(w,"key"),ne=L?Math.min(d.count,2):d.count,oe=[d.forecasts[d.period],d.period,d.timeZone,ne,Math.floor(w.getTime()/36e5),["loading","ready"].includes(d.phase)];if(!d.recordInputs||oe.some((j,D)=>j!==d.recordInputs[D])){let j=oe[5]?d.forecasts[d.period]||[]:[];d.recordCache=pl(j,d.period,ne,w,D=>d.date(D,"key"),R),d.recordInputs=oe}let{records:J,minimum:K,maximum:ee}=d.recordCache;if(d.selectedDate){let j=J.findIndex(D=>D.datetime===d.selectedDate);d.selected=j<0?0:j}d.selected=Math.min(d.selected,Math.max(0,J.length-1)),d.selectedDate=J[d.selected]?.datetime||null,d.records=J;let ie=ee-K;if(J.forEach((j,D)=>{let B=d.entries[D];if(!B){let fe=F("button","sw-entry");fe.type="button";let je=F("span","sw-entry-label"),k=F("ha-icon","sw-entry-icon");H(k,"aria-hidden","true");let I=F("span","sw-high"),X=F("span","sw-low"),U=F("span","sw-range"),ue=F("span","sw-range-fill"),ve=F("span","sw-range-point");H(U,"aria-hidden","true"),U.append(ue,ve),fe.append(je,k,I,X,U),d.forecast.appendChild(fe),B=d.entries[D]={el:fe,label:je,icon:k,high:I,low:X,range:U,fill:ue,point:ve},fe.addEventListener("click",ze=>{ze.stopPropagation(),d.selected=D,d.selectedDate=d.records[D]?.datetime,d.render(!0),d.layout==="strip"&&d.moreInfo(ze,d.entity)})}let W=$(j.temperature),Z=$(j.templow),se=d.date(j.date,"key")===R?d.labels.today:d.date(j.date,"day"),xe=d.period==="hourly"?d.date(j.date,"hour"):se+(d.period==="twice_daily"?`
`+(j.is_daytime===!1?d.labels.night:d.labels.day):"");de(B.label,xe),d.icon(B.icon,j.condition),de(B.high,d.format(W,d.precision)+(W===null?"":"°")),de(B.low,d.period==="hourly"?"":d.format(Z,d.precision)+(Z===null?"":"°")),B.low.hidden=d.period==="hourly"&&d.layout!=="ranges",B.el.hidden=!1;let le=W!==null&&Z!==null&&W!==Z;B.fill.hidden=!le,B.point.hidden=le||W===null,B.fill.style.left=(Math.min(W??0,Z??0)-K)/ie*100+"%",B.fill.style.width=Math.abs((W??0)-(Z??0))/ie*100+"%",B.point.style.left=((W??0)-K)/ie*100+"%",H(B.el,"aria-pressed",D===d.selected),H(B.el,"aria-label",d.date(j.date,"full")+(d.period==="hourly"?" "+d.date(j.date,"hour"):d.period==="twice_daily"?" "+(j.is_daytime===!1?d.labels.night:d.labels.day):"")+" · "+d.conditionName(j.condition)+" · "+d.labels.maximum+" "+B.high.textContent+(d.period==="hourly"?"":" · "+d.labels.minimum+" "+B.low.textContent)+" "+V)}),d.entries.slice(J.length).forEach(j=>{j.el.hidden=!0}),d.forecast.hidden=!J.length,d.status.hidden=!!J.length,de(d.status,d.labels[d.phase]||d.labels.empty),d.detail.hidden=d.layout==="strip"||d.options.show_details===!1||!J.length,J.length){let j=J[d.selected];de(d.detailTitle,(d.period==="hourly"?d.date(j.date,"hour"):d.date(j.date,"full"))+(d.period==="twice_daily"?" · "+(j.is_daytime===!1?d.labels.night:d.labels.day):"")+" · "+d.conditionName(j.condition));let D={precipitation_probability:{icon:"water-outline",unit:"%",name:d.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:d.weather?.attributes?.precipitation_unit||"",name:d.labels.precipitation,precision:1},wind_speed:{icon:"weather-windy",unit:d.weather?.attributes?.wind_speed_unit||"",name:d.labels.wind_speed}};for(let[B,W]of Object.entries(D)){let Z=d.detailNodes[B];if(!Z){let xe=F("span","sw-detail-metric"),le=F("ha-icon"),fe=F("span");H(le,"icon","mdi:"+W.icon),H(le,"aria-hidden","true"),xe.append(le,fe),C.appendChild(xe),Z=d.detailNodes[B]={el:xe,value:fe}}let se=$(j[B]);Z.el.hidden=se===null,de(Z.value,d.format(se,W.precision)+(se===null||!W.unit?"":" "+W.unit)),H(Z.el,"aria-label",W.name+" · "+Z.value.textContent),H(Z.el,"title",W.name)}}},d}function qr(e){En.get(e)?.dispose(),En.delete(e)}function Rr(e,t,n){let i=En.get(e),a=!i;i||(i=ml(e),En.set(e,i));let r=i.layout;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,$(i.options.count)??(i.layout==="strip"?3:6)))),i.precision=Math.floor(Math.max(0,Math.min(1,$(i.options.precision)??0)));let o=It(n),s=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[o,s,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=o,i.numberFormat=s,i.timeZone=l;let u=o.toLowerCase().startsWith("fr");(!i.labels||i.french!==u)&&(i.french=u,i.labels=u?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let h=i.options.entity||t.entity,m=n.connection;(i.entity!==h||i.connection!==m)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=h,i.connection=m,i.period=null,m?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[h];let p=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,y])=>p&y).map(([y])=>y),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),Cn(i,n,t),(a||r!==i.layout)&&i.scheduleClock()}var Dr=`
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

`;var Mn=new WeakMap;function hl(e,t){let n=$(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function Wr(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let a of e){let r=$(a.lu??a.lc),o=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:t(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function fl(e,t,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:o=null,calmThreshold:s=0}){let l=Wr(e?.[i],C=>hl(C,r)),c=a?Wr(e?.[a],$):[],u=Array(16).fill(0),h=Array.from({length:16},()=>Array(4).fill(0)),m=Array(16).fill(0),p=Array(16).fill(null),y=0,g=0,f=t,x=null,_=null,A=0,z=0;for(;f<n;){for(;y<l.length&&l[y].time<=f;)x=l[y++].value;for(;g<c.length&&c[g].time<=f;)_=c[g++].value;let C=Math.min(n,l[y]?.time??n,c[g]?.time??n),M=C-f;if(!a||_!==null&&_>=0){if(a&&_<=s)A+=M;else if(x!==null){let d=Math.round(x/22.5)%16;if(u[d]+=M,z+=M,a&&M>0&&(m[d]+=_*M,p[d]=Math.max(p[d]??_,_),o!==null)){let T=_*o;h[d][T<5?0:T<10?1:T<20?2:3]+=M}}}f=C}let S=z?u.indexOf(Math.max(...u)):null;return{bins:u,speedBins:h,speedTotals:m,speedMaxima:p,wind:z,calm:A,covered:z+A,dominant:S,start:t,end:n}}function gl(e){let t=Sn(e,Dr),n=F("div","swr-card"),i=F("div","swr-toolbar"),a=F("div","swr-tabs");H(a,"role","group"),i.append(a);let r=F("div","swr-chart"),o=F("svg","swr-svg",!0);H(o,"viewBox","0 0 320 320"),H(o,"role","group");for(let w of[39,79,118]){let E=F("circle","swr-grid",!0);H(E,"cx",160),H(E,"cy",160),H(E,"r",w),o.append(E)}let s=F("path","swr-grid",!0);H(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(w,E)=>{let L=F("path","swr-band swr-band-"+E,!0);return H(L,"aria-hidden",!0),o.append(L),L})),c=Array.from({length:16},()=>{let w=F("path","swr-sector",!0);return H(w,"role","button"),o.append(w),w}),u=[[160,22],[298,160],[160,298],[22,160]].map(([w,E])=>{let L=F("text","swr-cardinal",!0);return H(L,"x",w),H(L,"y",E),o.append(L),L}),h=F("div","swr-tooltip");H(h,"role","status"),h.hidden=!0,r.append(o,h);let m=F("div","swr-legend");H(m,"role","img");let p=["< 5","5–10","10–20","≥ 20"].map((w,E)=>{let L=F("div","swr-legend-item"),P=F("span","swr-swatch swr-band-"+E),q=F("span");return H(P,"aria-hidden",!0),de(q,w),L.append(P,q),m.append(L),q}),y=F("div","swr-legend-unit");de(y,"km/h"),m.append(y);let g=F("div","swr-status");H(g,"role","status");let f=F("div","swr-footer"),x=F("div"),_=F("div","swr-frequency"),A=F("div","swr-calm"),z=F("div","swr-label"),S=F("div","swr-value");x.append(z,S);let C=F("div","swr-label"),M=F("div","swr-value");_.append(C,M);let d=F("div","swr-label"),T=F("div","swr-value");A.append(d,T),f.append(x,_,A),n.append(i,r,m,g,f),t.append(n);let b={host:t,canvas:n,toolbar:i,tabs:a,chart:r,svg:o,sectors:c,bands:l,cardinals:u,tooltip:h,legend:m,legendLabels:p,status:g,footer:f,dominantLabel:z,dominantValue:S,frequencyLabel:C,frequencyValue:M,calm:A,calmLabel:d,calmValue:T,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};b.clearTimer=()=>{clearTimeout(b.timer),b.timer=null},b.active=()=>!b.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let N=b.active();return b.resize=new ResizeObserver(()=>{let w=b.active();N!==w&&(N=w,w?b.load():b.clearTimer())}),b.resize.observe(t),b.schedule=()=>{if(b.clearTimer(),b.active()&&b.directionEntity&&typeof b.hass.callWS=="function"){let w=b.cache.get(b.period),E=b.retryAt||(w?.loadedAt||Date.now())+b.refresh*1e3,L=b.inFlight?b.refresh*1e3:Math.max(1e3,E-Date.now());b.timer=setTimeout(()=>{b.active()&&b.load()},L)}},b.dispose=()=>{b.disposed=!0,b.generation++,b.clearTimer(),b.cache.clear(),b.resize.disconnect(),b.connection?.removeEventListener?.("ready",b.retryHistory),document.removeEventListener("visibilitychange",b.visibility),t.remove()},b.retryHistory=()=>{b.phase!=="error"||b.disposed||(b.retryAt=0,b.load())},b.visibility=()=>{document.hidden?b.clearTimer():b.active()&&b.load()},document.addEventListener("visibilitychange",b.visibility),n.addEventListener("click",w=>{w.stopPropagation()}),r.addEventListener("click",w=>{c.includes(w.target)||(b.selected=null,b.hovered=null,b.render())}),c.forEach((w,E)=>{let L=()=>{b.hovered=null,b.selected=b.selected===E?null:E,b.render()};w.addEventListener("pointerenter",P=>{P.pointerType!=="touch"&&(b.hovered=E,b.render())}),w.addEventListener("pointerleave",()=>{b.hovered=null,b.render()}),w.addEventListener("click",P=>{P.stopPropagation(),L()}),w.addEventListener("keydown",P=>{P.key==="Enter"||P.key===" "?(P.preventDefault(),P.stopPropagation(),L()):P.key==="Escape"&&(b.selected=null,b.hovered=null,b.render())})}),b.load=async()=>{if(b.clearTimer(),!b.active())return;if(!b.directionEntity||typeof b.hass.callWS!="function"){b.phase="configuration",b.render();return}let w=b.period,E=b.cache.get(w);if(E&&Date.now()-E.loadedAt<b.refresh*1e3){b.phase="ready",b.render(),b.schedule();return}if(b.retryAt>Date.now()){b.render(),b.schedule();return}if(b.inFlight){b.schedule();return}let L=++b.generation,P=Date.now(),q=P-w*36e5;b.inFlight=!0,b.phase=E?"ready":"loading",b.render();try{let Y=await b.hass.callWS({type:"history/history_during_period",start_time:new Date(q).toISOString(),end_time:new Date(P).toISOString(),entity_ids:[...new Set([b.directionEntity,b.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(b.disposed||L!==b.generation)return;b.cache.set(w,{data:fl(Y,q,P,b),loadedAt:Date.now()}),b.retryAt=0,b.phase="ready"}catch{if(b.disposed||L!==b.generation)return;b.phase="error",b.retryAt=Date.now()+b.refresh*1e3}finally{!b.disposed&&L===b.generation&&(b.inFlight=!1,b.render(),b.schedule())}},b.format=w=>b.number.format(w),b.duration=(w,E=!1)=>{let L=Math.round(w/6e4);return L<60?b.format(L)+" min":b.format(Math.floor(L/60))+" h"+(L%60?" "+(E?b.format(L%60).padStart(2,b.format(0)):b.format(L%60)+" min"):"")},b.sectorPath=(w,E,L=6)=>{let P=(Q,V)=>{let R=(V-90)*Math.PI/180;return[160+Q*Math.cos(R),160+Q*Math.sin(R)].map(ne=>ne.toFixed(2)).join(" ")},q=w*22.5-9.5,Y=w*22.5+9.5;return"M "+P(L,q)+" L "+P(E,q)+" A "+E.toFixed(2)+" "+E.toFixed(2)+" 0 0 1 "+P(E,Y)+" L "+P(L,Y)+" A "+L.toFixed(2)+" "+L.toFixed(2)+" 0 0 0 "+P(L,q)+" Z"},b.render=()=>{if(b.disposed)return;let w=[b.phase,b.period,b.cache.get(b.period)?.loadedAt,b.selected,b.hovered,b.formatKey,b.inFlight,b.showPeriodButtons].join("|");if(b.renderKey===w)return;b.renderKey=w,i.hidden=!b.showPeriodButtons,de(z,b.labels.dominant),de(C,b.labels.frequency),de(d,b.labels.calmShort),A.hidden=!b.speedEntity,H(f,"data-has-calm",!!b.speedEntity),H(a,"aria-label",b.labels.period),H(o,"aria-label",b.labels.rose),[1,24,168].forEach((Q,V)=>{let R=b.tabNodes[V];R||(R=F("button","swr-tab"),R.type="button",a.append(R),b.tabNodes[V]=R,R.addEventListener("click",ne=>{ne.stopPropagation(),b.period!==Q&&(b.period=Q,b.selected=null,b.hovered=null,b.generation++,b.inFlight=!1,b.retryAt=0,b.load())})),de(R,b.labels.tabs[V]),H(R,"aria-pressed",b.period===Q)}),u.forEach((Q,V)=>de(Q,b.labels.cardinals[V]));let E=b.cache.get(b.period),L=E?.data,P=b.phase==="ready"&&L?.wind>0;r.hidden=!P,g.hidden=P,h.hidden=!0;let q=P&&b.speedEntity&&b.speedFactor!==null;if(m.hidden=!q,H(o,"data-speed-bands",!!q),H(m,"aria-label",b.labels.speedBands),H(n,"aria-busy",!!b.inFlight),de(g,b.phase==="ready"?L?.calm>0?b.labels.calm:b.labels.empty:b.labels[b.phase]||b.labels.loading),de(S,P?b.labels.directions[L.dominant]:b.phase==="ready"&&L?.calm>0?b.labels.calmShort:"—"),de(M,P?b.format(L.bins[L.dominant]/L.wind*100)+" %":"—"),de(T,b.speedEntity&&b.phase==="ready"&&L?.covered>0?b.duration(L.calm,!0):"—"),H(f,"title",L&&b.phase==="ready"?b.labels.coverage+" "+b.duration(L.covered)+" / "+b.duration(L.end-L.start)+(b.speedEntity?" · "+b.labels.calmShort+" "+(L.covered>0?b.duration(L.calm):"—"):""):""),H(f,"aria-description",f.getAttribute("title")),!P)return;let Y=b.formatKey+"|"+b.speedUnit+"|"+!!q;if(b.chartData!==L||b.chartKey!==Y){b.chartData=L,b.chartKey=Y;let Q=Math.max(...L.bins);b.sectorDetails=c.map((V,R)=>{let ne=L.bins[R],oe=ne/L.wind*100,J=b.labels.directions[R]+" · "+b.format(oe)+" %",K=b.speedEntity&&ne?`
`+b.labels.mean+" : "+b.format(L.speedTotals[R]/ne)+(b.speedUnit?" "+b.speedUnit:"")+`
`+b.labels.maximum+" : "+b.format(L.speedMaxima[R])+(b.speedUnit?" "+b.speedUnit:""):"",ee=J+" · "+b.duration(ne)+K,ie=0,j=D=>Math.sqrt(36+13888*D/Q);return l[R].forEach((D,B)=>{let W=q?L.speedBins[R][B]:0;H(D,"d",W?b.sectorPath(R,j(ie+W),j(ie)):""),ie+=W}),H(V,"d",ne?b.sectorPath(R,Math.sqrt(36+13888*ne/Q)):""),H(V,"tabindex",ne?0:-1),H(V,"aria-hidden",!ne),H(V,"aria-label",ee),K?J+`
`+b.labels.duration+" : "+b.duration(ne)+K:ee})}c.forEach((Q,V)=>{H(Q,"aria-pressed",b.selected===V),(b.hovered??b.selected)===V&&L.bins[V]&&(de(h,b.sectorDetails[V]),h.hidden=!1)})},b}function Vr(e){Mn.get(e)?.dispose(),Mn.delete(e)}function $r(e,t,n){let i=Mn.get(e);i||(i=gl(e),Mn.set(e,i)),i.hass=n;let a=t,r=t.entity,o=a.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,u=a.show_period_buttons!==!1,h=[r,o,s].join("|"),m=i.connection!==n.connection;m&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==h||m)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=h,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!u&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=u;let p=It(n),y=p.toLowerCase().startsWith("fr"),g=n.locale?.number_format,f=p+"|"+g;i.formatKey!==f&&(i.number=zn(n,{maximumFractionDigits:1}),i.formatKey=f),(!i.labels||i.french!==y)&&(i.french=y,i.labels=y?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let x=h+"|"+c;i.active()?i.loadKey!==x||!i.timer&&!i.inFlight?(i.loadKey=x,i.load()):i.render():i.clearTimer(),Cn(i,n,t)}var bl={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},Ft=new Map,Ot=(e,t,n)=>Math.min(n,Math.max(t,e));function Hr(e,t,n){let i=Math.floor(Ot($(n)??0,0,6)),a=e.locale?.number_format,r=a==="system"?void 0:bl[a]??e.locale?.language??e.language,o=JSON.stringify([r,a,i]);return Ft.has(o)||(Ft.size>=48&&Ft.clear(),Ft.set(o,new Intl.NumberFormat(r,{useGrouping:a!=="none",minimumFractionDigits:i,maximumFractionDigits:i}))),Ft.get(o).format(Object.is(t,-0)?0:t)}var Kr=`:host {display:block; min-width:0}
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
`;var Ln=[1,2,3,4,5,6],xl=0;function te(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Bt(e,t){e.textContent!==t&&(e.textContent=t)}function he(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&te(i,"class",t),i}var Pi=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]);function Ur(e,t,n){let i=n/(Pi(e,t)||1);return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i]}function yl(e){let t=e[0],n=e.at(-1),i=`M${t.join(" ")}`;if(e.length===3){let a=e[1],r=Math.min(26,Pi(t,a)*.78,Pi(a,n)*.56),o=Ur(a,t,r),s=Ur(a,n,r);i+=` L${o.join(" ")} Q${a.join(" ")} ${s.join(" ")}`}return`${i} L${n.join(" ")}`}function vl(e,t){let n=he("g","sf-edge",!0),i=he("defs",void 0,!0),a=he("linearGradient",void 0,!0);te(a,"id",t+"-light");for(let[c,u]of[["0%","0"],["66%",".88"],["100%","1"]]){let h=he("stop","sf-reflection-color",!0);te(h,"offset",c),te(h,"stop-opacity",u),a.appendChild(h)}let r=he("mask",void 0,!0);te(r,"id",t+"-mask"),te(r,"maskUnits","userSpaceOnUse");for(let[c,u]of[["x",0],["y",0],["width","100%"],["height","100%"]])te(r,c,u);let o=he("path","sf-mask-stroke",!0);r.appendChild(o),i.append(a,r);let s=he("path","sf-line",!0),l=he("g","sf-reflections",!0);return te(l,"mask",`url(#${t}-mask)`),n.append(i,s,l),e.appendChild(n),{group:n,line:s,maskStroke:o,pulses:l,gradient:t+"-light",particles:[]}}function Jr(e){let t=he("style");t.textContent=Kr;let n=he("ha-card"),i=he("div","sf-canvas");te(i,"role","group");let a=he("svg","sf-wires",!0);te(a,"aria-hidden",!0),i.append(a),n.append(i),e.replaceChildren(t,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o="signature-flow-"+ ++xl,s=m=>{m.key==="Tab"&&te(i,"data-sf-keyboard","")},l=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",s,!0),document.addEventListener("pointerdown",l,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let c=typeof IntersectionObserver!="function",u=m=>{let p=(m.animation?.currentTime??0)%1e3/1e3;return m.motionDirection<0?1-p:p},h=(m,p)=>{m.animation.currentTime=Math.min((m.motionDirection<0?1-p:p)*1e3,999.9999)};r.updateMotion=m=>{let p=!!(m.direction&&!m.hidden&&m.length&&m.speed),y=r.motionPreference?.matches;if(!p||y){m.particles.forEach(S=>{te(S.flow,"display","none"),y?(S.animation?.cancel(),S.animation=null):S.animation&&S.animation.playState!=="paused"&&S.animation.pause()});return}if(!c||document.hidden){for(let{animation:S}of m.particles)S&&S.playState!=="paused"&&S.pause();return}let g=Math.min(24,Math.max(8,m.length*.6)),f=Math.min(m.demand,Math.max(1,Math.floor(m.length/(g+12)))),x=m.count!==f||m.spacedLength!==m.length,_=m.particles[0]?.animation?u(m.particles[0]):0;for(;m.particles.length<f;){let S=he("g","sf-flow",!0),C=he("rect","sf-reflection",!0);te(C,"fill",`url(#${m.gradient})`),te(C,"y",-2.7),te(C,"height",5.4),te(C,"rx",2.7),S.appendChild(C),S.style.setProperty("offset-path",m.motion),m.pulses.appendChild(S),m.particles.push({flow:S,reflection:C})}let A=m.direction<0?"reverse":"normal",z=m.speed/m.length;m.particles.forEach((S,C)=>{if(te(S.flow,"display",C<f?"inline":"none"),C>=f){S.animation&&S.animation.playState!=="paused"&&S.animation.pause();return}te(S.reflection,"width",g),te(S.reflection,"x",2.7-g);let M=x||!S.animation?(_+C/f)%1:u(S);S.animation?(S.motionDirection!==m.direction||x)&&(S.motionDirection!==m.direction&&S.animation.effect.updateTiming({direction:A}),S.motionDirection=m.direction,h(S,M)):(S.animation=S.flow.animate([{offset:0,offsetDistance:"0%",opacity:0},{offset:.12,offsetDistance:"12%",opacity:1},{offset:.84,offsetDistance:"84%",opacity:1},{offset:1,offsetDistance:"100%",opacity:0}],{duration:1e3,iterations:1/0,easing:"linear",direction:A}),S.motionDirection=m.direction,S.rate=null,h(S,M)),S.rate!==z&&(S.animation.updatePlaybackRate(z),S.rate=z),S.animation.playState==="paused"&&S.animation.play()}),m.count=f,m.spacedLength=m.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=m=>{typeof requestAnimationFrame=="function"&&((m===void 0?Ln:[m]).forEach(p=>r.fitTargets.add(p)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let p=[...r.fitTargets].filter(f=>!r.nodes[f].el.hidden),y=p.map(f=>r.nodes[f]);r.fitTargets.clear(),y.forEach(f=>{f.number.style.fontSize=""});let g=y.map(f=>{let x=f.number.getBoundingClientRect().width,_=f.value.parentElement.getBoundingClientRect().width-f.unit.getBoundingClientRect().width-2;return x>_&&_>0?parseFloat(getComputedStyle(f.value).fontSize)*_/x:null});y.forEach((f,x)=>{g[x]!==null&&(f.number.style.fontSize=g[x]+"px")}),r.updateLeftConnections(p)})))},r.updateLeftConnections=(m=[1,2,3])=>{if(!r.center)return;let p=m.filter(_=>[1,2,3].includes(_)&&!r.edges[_].hidden&&(_===2||i.classList.contains("sf-narrow")));if(!p.length)return;let{x:y,y:g}=r.center,f=i.getBoundingClientRect().left;p.map(_=>{let A=r.nodes[_],z=_===2?g:r.center[_],S=(A.unit.textContent?A.unit:A.number).getBoundingClientRect().right,C=Math.min(y-10,S-f+12);return[_,_===2?[[C,g],[y,g]]:[[C,z],[y,z],[y,g]]]}).forEach(([_,A])=>r.route(_,A))},r.draw=()=>{let m=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",m);let p=i.getBoundingClientRect();if(!p.width||!p.height)return;let y=p.width-(m?8:0);i.classList.toggle("sf-narrow",y<460),i.classList.toggle("sf-small",y<352);let g=M=>{let d=r.nodes[M].el.getBoundingClientRect();return{left:d.left-p.left,right:d.right-p.left,top:d.top-p.top,bottom:d.bottom-p.top,cx:(d.left+d.right)/2-p.left,cy:(d.top+d.bottom)/2-p.top}},f=g(1),x=g(3),_=g(5),A=p.width/2,z=p.height*r.middlePosition/100;r.center={x:A,y:z,1:f.cy,3:x.cy},te(a,"viewBox","0 0 "+p.width+" "+p.height);let S=r.route=(M,d)=>{let T=r.edges[M],b=yl(d);if(T.line.getAttribute("d")===b)return;let N=T.length&&T.points?.length===d.length&&T.points.slice(1).every((P,q)=>P[0]===d[q+1][0]&&P[1]===d[q+1][1]),w=T.particles[0],E=N&&w?.animation?(1-u(w))*T.length:null;te(T.line,"d",b),te(T.maskStroke,"d",b);let L='path("'+b+'")';T.motion=L,T.particles.forEach(P=>P.flow.style.setProperty("offset-path",L)),T.length=T.line.getTotalLength(),T.points=d,E!==null&&T.length&&h(w,Math.max(0,Math.min(1,1-E/T.length))),r.updateMotion(T)},C=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!C&&S(1,[[A,f.bottom],[A,z]]),r.updateLeftConnections(),r.edges[5].hidden||S(5,[[A,z],[_.left,z]]),!r.edges[3].hidden&&!C&&S(3,[[A,x.top],[A,z]]);for(let M of[4,6]){if(r.edges[M].hidden)continue;let d=g(M);if(M===4){let T=r.nodes[M],b=Math.max(0,T.label.getBoundingClientRect().top-p.top-d.top),N=Math.max(T.number.getBoundingClientRect().bottom,T.unit.textContent.trim()?T.unit.getBoundingClientRect().bottom:-1/0,T.secondary.textContent.trim()?T.secondary.getBoundingClientRect().bottom:-1/0)-p.top,w=Math.max(0,d.bottom-N-b);S(M,[[d.cx,d.bottom-w],[d.cx,_.top-w]])}else S(M,[[d.cx,d.top],[d.cx,_.bottom]])}r.fitValues(),te(r.junction,"cx",A),te(r.junction,"cy",z)};for(let m of Ln){let p=he("div","sf-node sf-slot-"+m),y=he("span","sf-icon"),g=he("ha-icon");g.setAttribute("aria-hidden","true"),y.appendChild(g),y.appendChild(he("ha-ripple"));let f=he("span","sf-content"),x=he("span","sf-label"),_=he("span","sf-value"),A=he("span"),z=he("span","sf-unit");_.append(A,z);let S=he("span","sf-secondary");for(let C of[p,_,S])C.dataset.pinIndex=String(m);f.append(x,_,S),p.append(y,f),i.appendChild(p),r.nodes[m]={el:p,icon:g,label:x,value:_,number:A,unit:z,secondary:S,iconBox:y},r.edges[m]=vl(a,o+"-"+m)}return r.junction=he("circle","sf-junction",!0),te(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(m=>{let{intersectionRect:p}=m.at(-1),y=p.width>0&&p.height>0;c!==y&&(c=y,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",s,!0),document.removeEventListener("pointerdown",l,!0),Object.values(r.edges).forEach(m=>m.particles.forEach(p=>p.animation?.cancel()))},r}var Nn=new WeakMap,Yr=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function wl(e,t){if(typeof e!="string")return;if(Yr.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function Gr(e,t,n,i,a){let r=n[i],o=wl(r,a),s=o&&e.states?.[o],l=typeof r=="string"&&Yr.test(r.trim()),c=i==="primary"?t.primary_unit:void 0,u,h="";if(l){let m=$(s?.state),p=m===null?null:$(m*($(i==="primary"?t.primary_scale:1)??1));if(p!==null){let y=(i==="primary"?t.primary_precision:void 0)??e.entities?.[o]?.display_precision??s.attributes?.suggested_display_precision??s.attributes?.display_precision;u=Hr(e,p,y),h=String(c??s.attributes?.unit_of_measurement??"")}else{let y=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),g=(e.locale?.language||e.language||"").startsWith("fr");u=y?i==="primary"?"—":g?"Indisponible":"Unavailable":s.state}}else{let m=t[i];u=String((m&&typeof m=="object"?m.text:m)??"").trim(),u?h=String(c??""):i==="primary"&&(u="—")}return{entity:o,state:s,direct:l,value:u,unit:h}}function _l(e,t,n,i){let a=n.direct?n.state:void 0,r=$(a?.state),o=$(e.primary_scale)??1,s=r===null?null:$(r*o*(e.invert_flow===!0?-1:1)),l=String(e.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,$(e.deadband)??0),u=e.animate===!1||s===null||Math.abs(s)<=c?0:Math.sign(s),h=(z,S)=>$(e.animation?.[z])??$(t.animation?.[z])??S,m=Ot(Math.floor(h("max_arrows",5)),1,12),p=Math.max(1,h("reference",1e4)),y=l==="kW"?1e3:l==="MW"?1e6:1,g=Math.min(1,Math.abs(s??0)*y/p),f=1+(m-1)*g,x=i===void 0||Math.abs(f-i)>.6?Math.round(f):i,_=Math.max(1,h("speed",24)),A=u?Math.round(_*(1+1.6*Math.sqrt(g))):_;return{direction:u,demand:Ot(x,1,m),speed:A}}function ji(e,t,n,i,a,r){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:a[r+"tap_action"]??o,hold_action:a[r+"hold_action"]??o,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};re(e,t,n,i,s);let l=Object.values(s).some(c=>(c?.action??c)!=="none");return te(e,"aria-disabled",!l),te(e,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function Xr(e,t,n,i){let a=n.alert_manager?.show_badge===!1?null:Vt(t,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==r&&(e.badgeKey=r,e.badge?.remove(),e.badge=a&&ge(t,n,i),e.badge&&e.iconBox.append(e.badge))}function Zr(e,t,n,i=t){let a=Nn.get(e);(!a||a.host.parentNode!==e)&&(Ii(e),a=Jr(e),Nn.set(e,a));let r=a.hass,o=a.config===t&&a.original===i&&r&&r.language===n.language&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=t,a.original=i,a.hass=n;let s=t.slots||{},l=g=>!!(s[g]&&s[g].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),u=l(1)||l(4),h=l(3)||l(6),m=u===h?50:u?75:25,p=Ot($(t.height)??310,280,600),y=!a.drawn||m!==a.middlePosition||p!==a.height;a.middlePosition=m,a.height=p,a.host.style.setProperty("--sf-full-height",p+"px"),te(a.host,"data-sf-rows",1+Number(u)+Number(h)),a.canvas.style.setProperty("--sf-middle-position",m+"%"),te(a.canvas,"aria-label",t.name||(c?"Flux":"Flows"));for(let g of Ln){let f=a.nodes[g],x=a.edges[g],_=s[g]||{},A=i.slots?.[g]||_,z=!l(g),S=z||[4,6].includes(g)&&!l(5);if((f.el.hidden!==z||x.hidden!==S)&&(y=!0),f.el.hidden=z,x.hidden=S,te(x.group,"display",S?"none":"inline"),z){x.wasHidden=!0,a.updateMotion(x);continue}if(o&&f.sourceIds&&f.sourceIds.every((q,Y)=>n.states?.[q]===f.sourceStates[Y])){Xr(f,n,t,f.sourceIds);continue}let C=Gr(n,_,A,"primary",t.entity),M=Gr(n,_,A,"secondary",t.entity),d=M.value+(M.unit?" "+M.unit:""),T=String(_.name??C.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+g),b=G(_.color,"var(--secondary-text-color, #676767)"),N=_.icon||C.state?.attributes?.icon||"mdi:flash",w=_l(_,t,C,x.demand),E=x.wasHidden!==S||x.direction!==w.direction||x.speed!==w.speed||x.demand!==w.demand;Object.assign(x,w,{wasHidden:S}),f.el.style.getPropertyValue("--sf-color")!==b&&(f.el.style.setProperty("--sf-color",b),x.group.style.setProperty("--sf-color",b)),(f.number.textContent!==C.value||f.unit.textContent!==(C.unit?" "+C.unit:""))&&a.fitValues(g),g===4&&f.secondary.textContent!==d&&(y=!0),Bt(f.label,T),Bt(f.number,C.value),Bt(f.unit,C.unit?" "+C.unit:""),Bt(f.secondary,d),te(f.secondary,"title",d),te(f.icon,"icon",N),te(x.group,"data-direction",w.direction),E&&a.updateMotion(x);let L=[...new Set([C.entity,M.entity].filter(Boolean))];f.sourceIds=L,f.sourceStates=L.map(q=>n.states?.[q]),Xr(f,n,t,L),te(f.el,"aria-label",[T,C.value+(C.unit?" "+C.unit:""),d].filter(Boolean).join(" · ")),te(f.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+T),ji(f.el,n,e.host,C.entity,_,""),ji(f.value,n,e.host,C.entity,_,"primary_");let P=ji(f.secondary,n,e.host,M.entity,_,"secondary_");f.secondary.classList.toggle("sf-detail",!!d&&P),d||te(f.secondary,"tabindex",-1)}ye(a.host,n,t,pe(i)),te(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),y&&a.draw(),a.drawn=!0}function Ii(e){Nn.get(e)?.dispose(),Nn.delete(e)}var wt=new WeakMap,Fi={action:"more-info"},Qr=Jt+`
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
`;function kl(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function Tn(e){let t=wt.get(e);t&&(wt.delete(e),t.delegated&&Zt(e))}function Al(e,t){let n=wt.get(e);if(n&&n.kind===t)return n;Tn(e);let i=v("style");i.textContent=Qr;let a=v("ha-card","equipment "+t);return e.replaceChildren(i,a),n={kind:t,card:a,root:e},wt.set(e,n),n}function Sl(e,t,n){let i=pe(t);e.badge??=v("span","badge-slot",e.card);let a=ge(n,t,i);e.badge.replaceChildren(...a?[a]:[]),ye(e.card,n,t,i)}function Cl(e,t,n){let i=wt.get(e);if(i?.kind!=="animation"&&(Tn(e),i={kind:"animation",delegated:!0,root:e},wt.set(e,i)),i.raw!==t){i.raw=t;let a=[...t.sub_buttons??[]];!a.length&&t.entity?.startsWith("switch.")&&a.push({entity:t.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,o)=>{i.animations[o]&&(a[o]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...t,controls:!1,sub_buttons:a}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=no(n,t)),Yt(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=v("style","",e),i.style.textContent=Qr),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let o=e.querySelector('[data-pin-index="'+(r+1)+'"]');o&&(o.setAttribute("aria-checked",String(a==="hue-animation-stop")),o.disabled=a==="hue-animation-disabled")})}function eo(e,t,n){let i=!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||e.entity?.startsWith("scene.")),a=!!e.selection_entity&&n?.states?.[e.selection_entity]?.state===e.name&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on");return{available:i,selected:a}}function zl(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function to(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function no(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return Te(e,n,i);let a=e.states?.[n],r=a?.attributes?.brightness;if(t.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let o=(e.language||e.locale?.language||"").startsWith("fr");return a.state==="off"?o?"Éteinte":"Off":Number.isFinite(r)?to(a)+" %":o?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?Te(e,n):e.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function El(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function Ml(e,t,n){let i=v("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let a=t==="light"?ae("mdi:lightbulb"):null;a&&i.append(a);let r=v("span","name",i),o=t==="light"?v("span","state",i):null;return{button:i,name:r,state:o,icon:a,mode:t}}function Ll(e,t,n,i){let a=i.states?.[n.entity],{available:r,selected:o}=eo(n,a,i),s=n.name??a?.attributes?.friendly_name??n.entity??"";O(e.name,s),e.button.disabled=!r,e.button.setAttribute("aria-label",s);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",zl(n.palette)),e.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:Fi;else{e.state.hidden=n.show_state===!1,O(e.state,no(i,n));let c=st(a,!1);e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let u=n.light_reading==="brightness"?a?.state==="on"?G(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=G(n.icon_color,c?"rgb("+c.join(",")+")":u),e.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:Fi}re(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function Nl(e,t){let n=v("div","brightness",e),i=v("button","preset-main",n),a=ae("mdi:lightbulb");v("span","icon",i).append(a);let r=v("span","name",i),o=v("output","",i),s=v("input","",n);s.type="range",s.min="0",s.max="100",s.step="1",s.dataset.pinIndex="1";let l={wrap:n,button:i,name:r,out:o,input:s,icon:a};return s.addEventListener("pointerdown",()=>{l.dragging=!0}),s.addEventListener("pointercancel",()=>{l.dragging=!1,Oi(l,t,l.config,l.hass)}),s.addEventListener("input",()=>{s.style.setProperty("--brightness",s.value+"%"),O(o,s.value+" %")}),s.addEventListener("change",()=>{l.dragging=!1;let c=El(l.config.entity,s.value);!s.disabled&&c&&me(l.hass,t,l.config.entity,c,s)===!1&&Oi(l,t,l.config,l.hass)}),s.addEventListener("pointerup",()=>{l.dragging=!1}),s.addEventListener("blur",()=>{l.dragging=!1}),l}function Oi(e,t,n,i){e.hass=i,e.config=n;let a=i.states?.[n.entity],r=to(a),{available:o}=eo(n,a,i),s=a?.attributes?.supported_color_modes;e.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(c=>c==="onoff"||c==="unknown"),e.wrap.style.setProperty("--accent",G(n.color)),e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let l=n.name??a?.attributes?.friendly_name??n.entity??"";O(e.name,l),e.dragging||(e.input.value=String(r??0),e.input.style.setProperty("--brightness",e.input.value+"%"),O(e.out,r==null?"—":r+" %")),e.input.setAttribute("aria-label",kl(i,"Luminosité","Brightness")+" · "+l),re(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??Fi})}function io(e,t,n){let i=t.mode||"light";if(i==="animation"){Cl(e,t,n);return}let a=Al(e,"hue-"+i),r=e.host;i==="brightness"?(a.control??=Nl(a.card,r),Oi(a.control,r,t,n)):(a.tile??=Ml(a.card,i==="scene"?"scene":"light"),Ll(a.tile,r,t,n)),Sl(a,t,n)}var ao=Symbol("signature-reaction-dispatched"),Bi=Symbol("signature-reaction-is-current"),ro=e=>/\{[\{%#]/.test(e);function oo(e,t,n,i,a){let r=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,u=[],h=[],m=new Map,p=new Set,y=k=>{let I=Number(k);return Number.isFinite(I)&&I>0?Math.min(I,86400)*1e3:0},g=()=>r.location.pathname+r.location.search+r.location.hash,f=k=>k===!0||k===1||["true","on","yes","1"].includes(String(k).trim().toLowerCase()),x=k=>typeof k=="string"?k.trim()||null:Number.isFinite(k)?k:null,_=(k,I)=>!I||Object.entries(I).every(([X,U])=>U&&typeof U=="object"&&!Array.isArray(U)?_(k?.[X],U):JSON.stringify(k?.[X])===JSON.stringify(U)),A={capture:!0,passive:!0},z=!1,S,C=o.now(),M=!1,d,T,b=!1,N=k=>{let I=k.host,X=I.hass??k.hass,U=I._config??k.config;return I.isConnected&&!I.editMode&&!I.preview&&X?.connection===e&&X?.user?.id===t&&!!X?.user?.is_admin===k.admin&&U?.reactions===k.options},w=()=>{if(T&&N(T))return T;T=void 0;for(let k of c)if(N(k)){T=k;break}return T},E=()=>!z&&!M&&e.connected!==!1&&!!w(),L=(k,I)=>{k.warning!==I&&(k.warning=I,i.console.warn("Signature Reactions [règle "+k.number+"]: "+I))},P=k=>{if(k)try{Promise.resolve(k()).catch(()=>{})}catch{}},q=k=>{l(k.delayTimer),k.delayTimer=void 0,k.generation++;for(let I of[...p])I.entry===k&&I.cancel()},Y=(k,I,X)=>{let U=m.get(k);U||(U={active:!0,callbacks:new Set([X])},m.set(k,U),Promise.resolve(e.subscribeMessage(ue=>{if(U.active&&!z)for(let ve of U.callbacks)ve(ue)},I)).then(ue=>{U.active?U.unsubscribe=ue:P(ue)}).catch(()=>{if(!(!U.active||z))for(let ue of u)ue.subscription===k&&L(ue,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),U.callbacks.add(X)},Q=k=>{k.defaultPrevented||k.detail?.[ao]?.()},V=(k,I,X)=>{let U=w();if(!E()||!U||!k?.action||k.action==="none"||k.action==="navigate"&&!ee(k.navigation_path))return;let ue={action:"tap",config:{entity:U.config.entity,tap_action:k}},ve=g();ue[Bi]=()=>E()&&N(U)&&g()===ve&&(!X||X()),I&&(ue[ao]=I),U.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:ue}))},R=k=>typeof k=="string"?ro(k):k&&typeof k=="object"&&Object.values(k).some(R),ne=async(k,I,X,U)=>{if(!U)return I;let ue=!1,ve=k.data,ze=async Ee=>Array.isArray(Ee)?Promise.all(Ee.map(ze)):Ee&&typeof Ee=="object"?Object.fromEntries(await Promise.all(Object.entries(Ee).map(async([Ve,_e])=>[Ve,await ze(_e)]))):typeof Ee!="string"||!ro(Ee)?Ee:new Promise(Ve=>{let _e={active:!0,entry:k};p.add(_e);let _t=Be=>{_e.active&&(_e.active=!1,l(_e.timer),p.delete(_e),P(_e.unsubscribe),Ve(Be))};_e.cancel=()=>{ue=!0,_t(void 0)},_e.timer=s(_e.cancel,1e4),Promise.resolve(e.subscribeMessage(Be=>{Be?.error||!E()||X!==k.generation?_e.cancel():_t(Be?.result)},{type:"render_template",template:Ee,variables:{event:{data:ve},user_id:t},report_errors:!0})).then(Be=>{_e.active?_e.unsubscribe=Be:P(Be)}).catch(_e.cancel)}),We=await ze(I);return ue?(E()&&X===k.generation&&L(k,"paramètre Jinja invalide ou indisponible ; action annulée."),null):We},oe=()=>{d&&(l(d.timer),d=null)},J=()=>{for(let k of h)d&&(l(k.idleTimer),k.idleTimer=void 0),!k.idleTimer&&!k.idleFired&&!d&&!z&&(k.idleTimer=s(()=>{if(k.idleTimer=void 0,o.now()<C+k.idleAfter){J();return}E()&&(k.idleFired=!0,b=!0,j(k,{}))},Math.max(0,C+k.idleAfter-o.now())))},K=()=>{let k=d;if(!(!k||!E())){if(oe(),!k.expected||g()===k.expected){let I=k.entry.generation;V(k.action,void 0,()=>k.entry.generation===I)}C=o.now(),J()}},ee=k=>{if(typeof k!="string"||!k||!/^(\/|\?|#)/.test(k)||k.startsWith("//"))return null;try{let I=new URL(k,r.location.href);return I.origin===r.location.origin?I.pathname+I.search+I.hash:null}catch{return null}},ie=async k=>{if(!E())return;let{rule:I}=k,X=k.generation,U=await ne(k,I.action,X,k.actionTemplate),ue=k.returnAfter||I.return_on_false,ve=ue&&(I.return_mode==="action"||!!I.return_action),ze=ve?await ne(k,I.return_action,X,k.returnTemplate):null;if(!E()||X!==k.generation||!U||ve&&!ze)return;let We=U.action==="navigate"?ee(U.navigation_path):null;if(U.action==="navigate"&&!We){L(k,"destination interne invalide.");return}let Ee=ue?d?.entry===k?d.origin:g():void 0,Ve=k.returnAfter,_e=()=>X===k.generation;if(!ue){V(U,void 0,_e),C=o.now(),J();return}let _t=!1;V(U,()=>{if(_t||!E()||X!==k.generation)return;if(_t=!0,!We&&!ve){L(k,"le retour précédent nécessite une action de navigation.");return}let Be=ve?ze:{action:"navigate",navigation_path:Ee,navigation_replace:!0};oe(),d={entry:k,origin:Ee,expected:We,action:Be,deadline:Ve?o.now()+Ve:0},Ve&&(d.timer=s(K,Ve)),C=o.now(),J()},_e)},j=(k,I)=>{if(!E())return;q(k),k.data=I;let X=k.generation,U=k.delay;U?k.delayTimer=s(()=>{k.generation===X&&ie(k)},U):ie(k)},D=(k,I)=>{if(I?.error){q(k),k.seeded=!1,k.initial=!1,L(k,"template invalide ; aucune action exécutée.");return}let X=k.onChange?x(I?.result):f(I?.result),U=X!==null&&X!==!1,ue=k.value,ve=k.seeded,ze=k.initial!==!1;k.initial=!1,(U||!k.onChange)&&(k.value=X),k.seeded=!0,E()&&(U&&(ve?X!==ue:ze&&k.rule.fire_on_load===!0)&&j(k,{}),U||(q(k),k.rule.return_on_false&&d?.entry===k&&K()))},B=()=>{E()&&d?.expected&&g()!==d.expected&&(oe(),C=o.now(),J())},W=k=>{if(!(k.isTrusted===!1||!E())&&(C=o.now(),b)){b=!1;for(let I of h)I.idleFired=!1;J()}},Z=()=>{M=!0;for(let k of u)k.seeded=!1,k.initial=!1,q(k)},se=()=>{M=!1;for(let k of u)k.seeded=!1;d?.deadline&&(l(d.timer),d.timer=s(K,Math.max(0,d.deadline-o.now()))),C=o.now(),J()},xe=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],le={add(k){l(S),c.add(k),fe&&k.host.addEventListener("hass-action",Q),d?.deadline&&d.deadline<=o.now()&&(l(d.timer),d.timer=s(K,0)),d||J()},remove(k,I){c.delete(k),fe&&k.host.removeEventListener("hass-action",Q),T===k&&(T=void 0),c.size||(l(S),I?le.dispose():S=s(()=>le.dispose(),2e4))},dispose(){if(!z){z=!0,l(S),oe();for(let k of u)q(k),l(k.idleTimer);for(let k of m.values())k.active=!1,P(k.unsubscribe);for(let k of[...p])k.cancel();if(h.length)for(let k of xe)r.removeEventListener(k,W,A);fe&&(r.removeEventListener("location-changed",B),r.removeEventListener("popstate",B),r.removeEventListener("hashchange",B)),e.removeEventListener?.("disconnected",Z),e.removeEventListener?.("ready",se);for(let k of c)k.host.removeEventListener("hass-action",Q);c.clear(),T=void 0,a()}}};for(let k of n){let I=k.trigger==="idle"?y(k.seconds):0,X={rule:k,number:u.length+1,generation:0,seeded:!1,onChange:k.on_change===!0,delay:y(k.delay),returnAfter:y(k.return_after),idleAfter:I,actionTemplate:R(k.action),returnTemplate:R(k.return_action)};u.push(X),k.trigger==="idle"&&h.push(X)}let fe=u.some(k=>k.returnAfter||k.rule.return_on_false),je=!1;if(le.start=k=>{if(!(z||je)){if(k.hass.user?.id!==t){le.dispose();return}je=!0;for(let I of u)if(I.rule.trigger!=="idle"){if(I.rule.trigger==="template"){if(typeof I.rule.template!="string"||!I.rule.template.trim())continue;I.subscription="template:"+I.rule.template,Y(I.subscription,{type:"render_template",template:I.rule.template,variables:{user_id:t},report_errors:!0},X=>D(I,X));continue}k.hass.user?.is_admin&&(I.subscription="event:"+I.rule.event_type,Y(I.subscription,{type:"subscribe_events",event_type:I.rule.event_type},X=>{E()&&w()?.hass.user?.is_admin&&_(X?.data,I.rule.event_data)&&j(I,X.data||{})}))}}},h.length)for(let k of xe)r.addEventListener(k,W,A);return fe&&(r.addEventListener("location-changed",B),r.addEventListener("popstate",B),r.addEventListener("hashchange",B)),e.addEventListener?.("disconnected",Z),e.addEventListener?.("ready",se),le}var so=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=t.startsWith("fr"),o=r?"Code requis":"PIN required",s=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",u=document.createElement("dialog");u.className="signature-pin-dialog",u.setAttribute("aria-label",o),u.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(w=>'<button type="button" data-digit="'+w+'">'+w+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let h=u.querySelector("form"),m=u.querySelector("input"),p=u.querySelector(".signature-pin-error"),y=u.querySelector("[data-reveal]"),g=u.querySelector("[data-clear]"),f=[...u.querySelectorAll("[data-digit]")],x=u.querySelector('button[type="submit"]');u.querySelector("h2").textContent=o,m.setAttribute("aria-label",s),m.placeholder=s,u.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),g.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),y.setAttribute("aria-label",c),x.setAttribute("aria-label",l),m.inputMode="none",m.readOnly=!0;let _=!1,A=!1,z=!1,S=()=>/^[0-9]+$/.test(m.value),C=()=>{m.disabled=y.disabled=_||A,f.forEach(w=>{w.disabled=_||A}),g.disabled=_||A||!m.value,x.disabled=_||A||!S()},M=()=>{m.type="password",y.setAttribute("aria-pressed","false"),y.setAttribute("aria-label",c)},d=()=>{z||(z=!0,m.value="",M(),u.open&&u.close(),u.remove(),a())},T=w=>{!_&&!A&&!z&&(m.value+=w,C(),m.focus())};f.forEach(w=>w.addEventListener("click",()=>T(w.dataset.digit))),g.addEventListener("click",()=>{m.value="",C(),m.focus()}),m.addEventListener("input",C),y.addEventListener("click",()=>{let w=m.type==="password";m.type=w?"text":"password",y.setAttribute("aria-pressed",String(w)),y.setAttribute("aria-label",w?r?"Masquer le code":"Hide PIN":c),m.focus()}),u.addEventListener("keydown",w=>{if(w.key==="Escape"){w.preventDefault(),w.stopPropagation(),d();return}_||A||w.ctrlKey||w.metaKey||w.altKey||(/^[0-9]$/.test(w.key)?(w.preventDefault(),T(w.key)):["Backspace","Delete"].includes(w.key)?(w.preventDefault(),m.value=w.key==="Delete"?"":m.value.slice(0,-1),C()):w.key==="Enter"&&w.target===m&&(w.preventDefault(),x.disabled||h.requestSubmit()))}),u.querySelector("[data-close]").addEventListener("click",d);let b=w=>{let{left:E,right:L,top:P,bottom:q}=u.getBoundingClientRect();return w.target===u&&(w.clientX<E||w.clientX>L||w.clientY<P||w.clientY>q)},N=!1;u.addEventListener("pointerdown",w=>{N=b(w)}),u.addEventListener("pointercancel",()=>{N=!1}),u.addEventListener("click",w=>{let E=N&&b(w);N=!1,E&&(w.preventDefault(),w.stopPropagation(),d())}),u.addEventListener("cancel",w=>{w.preventDefault(),d()}),u.addEventListener("close",d),h.addEventListener("submit",async w=>{if(w.preventDefault(),z||_||A||!S()||!h.reportValidity())return;if(!n()){m.value="",p.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",p.hidden=!1,A=!0,C();return}_=!0,p.hidden=!0;let E=m.value;m.value="",M(),C();try{let L=await i(E);if(z)return;L?(p.textContent=L,p.hidden=!1):d()}catch{if(z)return;p.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",p.hidden=!1}finally{_=!1,z||(C(),m.focus())}}),C(),e.append(u);try{u.showModal(),m.focus()}catch{d()}return{dialog:u,dismiss:d}},qi=`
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
`;var qt=new WeakMap,lo=["hass-action","hass-more-info"];function co(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function Ri(e,t){let n=0,i=!0;for(let a=t;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var Tl=[...new Set([...qi.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function Pl(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let r of Tl)t.style.setProperty(r,n.getPropertyValue(r));let i=t.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=qi,i.append(a),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function jl(e,t,n,i){let{host:a,options:r,user:o}=e,{index:s,available:l}=Ri(a,t);if(!l)return;if(!co(r,o,s))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:c,wrapper:u}=Pl(a),h=e.hass.language||e.hass.locale?.language||"en",m=h.startsWith("fr"),p=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?xt(String(r.code)):null),y={};return e.pending=y,new Promise((g,f)=>{let x=()=>{let z=Ri(a,t);return qt.get(a)===e&&e.pending===y&&z.available&&z.index===s&&(!i||i())&&(!a.hass||a.hass.user?.id===o&&a.hass.connection===e.connection)};y.current=x;let A=so({root:c,lang:h,available:x,onDismiss:()=>{e.pending===y&&(e.pending=void 0),u.remove(),g()},onSubmit:z=>{if(typeof p!="string"||!/^[a-f0-9]{64}$/i.test(p))return m?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(xt(z)!==p.toLowerCase())return m?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!x())return m?"Commande expirée.":"Action expired.";try{g(n())}catch(S){f(S)}}});y.dismiss=A.dismiss})}function Di(e){let t=qt.get(e);if(t){qt.delete(e),t.pending?.dismiss();for(let n of lo)e.removeEventListener(n,t.intercept,!0)}}function uo(e,t,n){let i=t.pin,a=qt.get(e);if(a&&a.config===t&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(Di(e),!i||i.enabled===!1)return;let r=new WeakSet,o={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(r.delete(s))return;let l=s.composedPath()[0],{index:c}=Ri(e,l);if(!co(i,o.user,c))return;s.preventDefault(),s.stopImmediatePropagation();let u=structuredClone(s.detail);if(u&&typeof u=="object")for(let h of Object.getOwnPropertySymbols(s.detail))u[h]=s.detail[h];jl(o,l,()=>{let h=new CustomEvent(s.type,{detail:u,bubbles:!0,composed:!0,cancelable:!0});r.add(h),l.dispatchEvent(h)},u?.[Bi])},qt.set(e,o);for(let s of lo)e.addEventListener(s,o.intercept,!0)}var Pn=new WeakMap,po=new WeakMap,mo=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function Wi(e){return Array.isArray(e)?e.map(Wi):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,Wi(e[t])])):e}function Il(e,t,n){let i=new Map;for(let a of Array.isArray(e.rules)?e.rules:[]){if(!a||a.enabled===!1||!mo(a.users,t)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:o,users:s,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let u=JSON.stringify(Wi(c));i.has(u)||i.set(u,c)}return i}function Vi(e,t){let n=Pn.get(e);n&&(Pn.delete(e),n.session?.remove(n,t))}function ho(e){Vi(e,!1)}function fo(e,t,n){let i=t?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,o=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!a||!o||!mo(i.users,a)){Vi(e,!0);return}let s=Pn.get(e);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.options===i){s.config=t,s.hass=n;return}let l=Il(i,a,r),c=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.signature===c){Object.assign(s,{config:t,options:i,hass:n});return}Vi(e,!0);let u={host:e,hass:n,config:t,options:i,user:a,admin:r,connection:o,signature:c};if(Pn.set(e,u),!l.size)return;let h=po.get(o);h||po.set(o,h=new Map);let m=JSON.stringify([a,c]),p=h.get(m);if(!p){let y=e.ownerDocument?.defaultView||window;p=oo(o,a,[...l.values()],y,()=>{h.get(m)===p&&h.delete(m)}),h.set(m,p)}u.session=p,p.add(u),p.start(u)}var Fl={compact:Yt,square:_a,thermostat:da,cover:ma,humidifier:xa,activities:ai,room:Ya,panel:Za,header:Fr,navigation:Or,weather:Rr,wind_rose:$r,flow:Zr,hue:io},Ol={compact:Zt,thermostat:ua,cover:ha,humidifier:ya,activities:Ta,room:hn,panel:hn,header:An,navigation:An,weather:qr,wind_rose:Vr,flow:Ii,hue:Tn},Bl=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function ql(e,t){let n=["header","navigation"].includes(t)?Ni(e):void 0,i=new Set([...pe(e),...Wt(e,n)]),a=new Set,r=!1;function o(s){if(!(!s||typeof s!="object")){s.condition==="location"&&(r=!0),s.condition==="screen"&&typeof s.media_query=="string"&&a.add(s.media_query);for(let[l,c]of Object.entries(s))["pin","reactions"].includes(l)||(Bl(c)?i.add(c):typeof c=="object"&&o(c))}}return o(e),{ids:[...i],queries:a,location:r}}var $i=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static getConfigElement(){return document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return Ki(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;Rt(t,n),this._stop(),this._config=t,this._fields=ja(t),this._watch=ql(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;return t==="humidifier"?this._config?.light_entity?4:2:t==="thermostat"?(this._config?.variant==="dial"?5:2)+(this._config?.mode_buttons?.length?1:0):t==="cover"?this._config?.variant==="illustrated"?5:2:{square:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return Ui(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),ho(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],Ol[this.constructor.kind]?.(this.shadowRoot),Di(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){if(this._stop(),this._connection=t.connection,this._templates=Ia(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()}),this._templateChanged=!0,!["activities","header","navigation"].includes(n)){let o=()=>{this._dirty=!0,this._schedule()};this._listeners.push(Hi(this._config,t.connection,o))}if(n!=="activities")for(let o of this._watch.queries){let s=matchMedia(o),l=()=>{this._dirty=!0,this._schedule()};s.addEventListener("change",l),this._listeners.push(()=>s.removeEventListener("change",l))}}uo(this,this._config,t),fo(this,this._config,t),!(!r&&!a&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(o=>t.states[o]===i.states[o]))&&(this._templateChanged&&(this._templateChanged=!1,this._renderConfig=this._fields.length?structuredClone(this._templates.config):this._config,this._fields.length&&Hn(this._config,this._renderConfig)),this._last=t,Fl[n](this.shadowRoot,this._renderConfig,t,this._config))}},go=window.customCards??=[],bo=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,a]]of Object.entries(On)){let r=Bn(e);customElements.get(r)||customElements.define(r,class extends $i{static kind=e}),go.some(o=>o.type===r)||go.push({type:r,get name(){return"Signature "+(bo()?t:n)},get description(){return bo()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
