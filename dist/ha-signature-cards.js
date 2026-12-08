/*! Signature Cards v6.1.0 | GPL-3.0-only */
function eo(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let a=typeof i=="string"&&e.states?.[i];return a?[i,a.state]:[i]})}function Mn(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var to=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function et(e){return typeof e?.condition=="string"&&(!to.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function tt(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:u,...p}=e;return u.length&&(p.weekday=u),p}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:a,...r}=e,o=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+a,c=u=>({...r,entity_id:u,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(c)}:c(o)}function no(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function io(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function Ln(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let a=t.condition??"state";if(et(t))return i?i(t):ao(e.connection,t,n);if(["and","or","not"].includes(a)){if(!Array.isArray(t.conditions))return;let o=t.conditions.filter(l=>l?.enabled!==!1).map(l=>Ln(e,l,n,i));if(a==="and")return no(o);let s=io(o);return a==="not"&&s!==void 0?!s:s}if(a==="view_columns")return!0;if(a==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(a==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(a==="location"){let o=e.user?.id,s=o&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(t.locations)&&t.locations.includes(s.state)}let r=t.entity??t.entity_id??n;if(a==="state"){if(typeof r!="string")return;let o=e.states?.[r],s=o&&t.attribute?o.attributes?.[t.attribute]:o?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=eo(e,t.state??t.state_not).some(c=>s!=null&&c!=null&&String(s)===String(c));return t.state!=null?l:!l}if(a==="numeric_state"){if(t.above==null&&t.below==null)return;let o=t.below==null?1/0:Mn(e,t.below),s=t.above==null?-1/0:Mn(e,t.above);return(Array.isArray(r)?r:[r]).some(l=>{let c=e.states?.[l],u=Mn(e,t.attribute?c?.attributes?.[t.attribute]:c?.state);return Number.isFinite(u)&&u>s&&u<o})}}function Ee(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(a=>Ln(e,a,n,i)===!0):typeof t=="object"&&Ln(e,t,n,i)===!0}var Nn=new WeakMap;function ao(e,t,n){return Nn.get(e)?.get(JSON.stringify(tt(t,n)))?.result}function qi(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=Nn.get(t);i||Nn.set(t,i=new Map);let a=new Set;function r(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(h=>r(h,l));return}if(!et(s)){r(s.conditions,l);return}let c=tt(s,l),u=JSON.stringify(c);if(a.has(u))return;a.add(u);let p=i.get(u);p||(p={listeners:new Set},i.set(u,p),p.subscription=Promise.resolve().then(()=>t.subscribeMessage(h=>{if(!(typeof h.result!="boolean"||p.result===h.result)){p.result=h.result;for(let m of p.listeners)m()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),p.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(u=>o(u,l));return}let c=s.entity||l;r(s.visibility,c)}for(let s of["sub_buttons","information"])o(e[s],e.entity);return()=>{for(let s of a){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function v(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function W(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function Je(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var Tn={compact:["Compact","Compact","État et commandes sur une ligne.","State and controls on one line."],thermostat:["Thermostat","Thermostat","Consigne graduée et température de la pièce.","Graduated setpoint and room temperature."],cover:["Volet","Cover","Position graduée et commandes d’ouverture du volet.","Graduated position and cover controls."],humidifier:["Humidificateur","Humidifier","Consigne graduée et lumière multicolore facultative.","Graduated humidity setpoint and optional multicolor light."],square:["Carré","Square","Tuile de grille pour une mesure ou un état.","Grid tile for a measurement or state."],room:["Pièce","Room","Mesures et commandes d’une pièce.","Room measurements and controls."],panel:["Panneau","Panel","Plusieurs mesures ou un lecteur multimédia.","Multiple readings or a media player."],activities:["Activités","Activities","Carrousel ou résumé des équipements actifs.","Carousel or summary of active devices."],header:["En-tête","Header","Titre de page ou de section avec raccourcis.","Page or section title with shortcuts."],navigation:["Navigation","Navigation","Barre de navigation entre les vues.","Navigation bar between dashboard views."],weather:["Météo","Weather","Conditions et prévisions météo.","Current weather and forecasts."],wind_rose:["Rose des vents","Wind Rose","Historique des directions et vitesses du vent.","History of wind directions and speeds."],flow:["Flux","Flow","Schéma des flux instantanés.","Diagram of instantaneous flows."],hue:["Hue","Hue","Commandes de lumières, scènes et animations.","Light, scene and animation controls."]},Pn=e=>"signature-"+e.replaceAll("_","-"),ro=new Map(Object.keys(Tn).map(e=>["custom:"+Pn(e),e])),ye=e=>ro.get(e?.type),vt={thermostat:"climate",cover:"cover",humidifier:"humidifier"},nt=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Wi(e,t,n=[],i=[]){let a=t?.states??{},r=[...new Set([...n,...i,...Object.keys(a)])].filter(nt),o=c=>r.find(u=>u.startsWith(c+".")),s=c=>r.find(u=>a[u]?.attributes?.device_class===c),l=(c,u="entity")=>c?{[u]:c}:{};if(vt[e])return l(o(vt[e]));switch(e){case"compact":return l(n.find(nt)??o("sensor")??r[0]);case"square":case"panel":return l(o("sensor")??r[0]);case"room":return{...l(s("temperature"),"temperature_entity"),...l(s("humidity"),"humidity_entity")};case"activities":{let c=o("media_player")??r[0];return{items:c?[{entity:c}]:[]}}case"header":return{name:"Section",variant:"section"};case"navigation":{let c=globalThis.location?.pathname;return{items:[{name:t?.language?.startsWith("fr")?"Accueil":"Home",icon:"mdi:home",tap_action:{action:"navigate",navigation_path:c&&c!=="/"?c:"/lovelace/0"}}]}}case"weather":return l(o("weather"));case"wind_rose":return l(r.find(c=>c.startsWith("sensor.")&&/wind.*(direction|bearing)|direction.*vent/.test(c)));case"flow":{let c=s("power");return c?{slots:{2:{primary:c}}}:{}}case"hue":return l(o("light"))}}function jt(e,t=ye(e)){let n=ye(e);if(!n||n!==t)throw Error("Signature Cards: invalid card type.");if(e.entity&&!nt(e.entity))throw Error("Signature Cards: invalid entity.");let i=vt[n];if(i&&e.entity&&!e.entity.startsWith(i+"."))throw Error(`Signature Cards: a ${i} entity is required.`);if(n==="humidifier"&&e.light_entity&&(!nt(e.light_entity)||!e.light_entity.startsWith("light.")))throw Error("Signature Cards: the optional light must be a light entity.");if(["thermostat","cover"].includes(n)&&e.automation_entity&&!nt(e.automation_entity))throw Error("Signature Cards: invalid automation entity.");if(e.range){let{entity:a,min:r,max:o,step:s=1,end_value:l}=e.range;if(!["compact","hue"].includes(n)||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(a)||![r,o,s].every(Number.isFinite)||s<=0||r>=o||l!=null&&(!a.startsWith("input_text.")||typeof l!="string"||!l.length||!Number.isInteger((o-r)/s)))throw Error("Signature Cards: invalid range control.")}if(n==="activities"&&(!Array.isArray(e.items)||e.items.some(a=>!nt(a?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(n==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}function Di(e,t={}){return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:["thermostat","cover"].includes(e)?{columns:6,rows:"auto",min_columns:4,min_rows:1}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.commands_only||t.range||t.multiline||t.control_layout==="stacked"||t.sub_button_layout==="below"||Array.isArray(t.sub_buttons)&&t.sub_buttons.some(a=>/^bottom-/.test(a?.group_name??"")))||e==="activities"||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var Vi={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function J(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(Vi,i)?`var(--${i}-color, ${Vi[i]})`:globalThis.CSS?.supports("color",n)?n:t}function q(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function oo(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,a=>a+a).join("")),t.match(/../g).map(a=>Number.parseInt(a,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(a=>a<=255)?i.map(Math.round):null}function so(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=[];for(let o of e.values){let s=q(o?.value),l=oo(o?.color);s!==null&&l&&n.push({at:s,rgb:l})}if(!n.length)return null;n.sort((o,s)=>o.at-s.at);let i=q(t);if(i===null)return"var(--secondary-text-color, #888)";let a=o=>`rgb(${o.join(", ")})`,r=n[0];for(let o of n.slice(1)){if(i<=o.at){if(e.transition==="hard"||i<=r.at)return a(r.rgb);let s=(i-r.at)/(o.at-r.at);return a(r.rgb.map((l,c)=>Math.round(l+s*(o.rgb[c]-l))))}r=o}return a(r.rgb)}function ze(e,t,n,i){let a=n.states?.[i],r=t.color_thresholds,s=n.states?.[r?.entity||i]?.state,l=so(r,s),c=J(t.color),u=l||J(t.background||t.color);e.style.color=l||J(t.icon_color,c),e.style.backgroundColor=l&&r.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${u} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let p=!a||["unknown","unavailable"].includes(a.state),h=q(t.icon_opacity);i&&p&&(h=q(t.icon_opacity_unavailable)??h),e.style.opacity=h===null?"":String(Math.max(0,Math.min(1,h)))}function It(e){let t=e?.attributes?.supported_color_modes;return Array.isArray(t)&&t.some(n=>["rgb","rgbw","rgbww","xy","hs"].includes(n))}function it(e,t=!0){let n=e?.attributes?.rgb_color;return e?.state==="on"&&Array.isArray(n)&&n.length===3&&n.every(i=>Number.isFinite(i)&&i>=0&&i<=255)&&(!t||It(e))?n:void 0}function Hi(e){let t=i=>i.reduce((a,r,o)=>{let s=r/255,l=s<=.04045?s/12.92:((s+.055)/1.055)**2.4;return a+l*[.2126,.7152,.0722][o]},0),n=t(e);return[255,28].some(i=>{let a=t(e.map(r=>r*.16+i*.84));return(Math.max(n,a)+.05)/(Math.min(n,a)+.05)<3.05})}var lo=/^[a-z0-9_]+\.[a-z0-9_]+$/,co=/^(entity|entity_id|entities|entity_ids|primary|secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,uo={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},po={active:"mdi:exclamation",pending:"mdi:clock-outline"},mo={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},Fn="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",On=new WeakMap,$i=new WeakMap,jn=new WeakMap;function Bn(e){return typeof e=="string"&&lo.test(e)}function oe(e){if(!e||typeof e!="object")return[];let t=On.get(e);if(t)return t;let n=new Set;function i(r){Bn(r)&&n.add(r)}function a(r,o){if(typeof r=="string"){if(co.test(o)&&i(r),/\{[\{%]|\$\{/.test(r)){for(let s of r.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of r.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(r))for(let s of r)a(s,o);else if(r&&typeof r=="object")for(let[s,l]of Object.entries(r))if(s==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","reactions"].includes(s)||a(l,s)}return i(e.entity),a(e,""),t=Object.freeze([...n]),On.set(e,t),t}function Rn(e,t){let n=e?.sensors?.[t];return Bn(n)?n:uo[t]}function wt(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function Ft(e,t){let n=e?.alert_manager,i=ye(e),a=t??(i==="activities"&&Array.isArray(e.items)?e.items:void 0),r=a?a.map(s=>wt(n,s?.alert_manager)):[];(!a||i==="header")&&r.push(n);let o=new Set;for(let s of r)s!==!1&&(o.add(Rn(s,"active")),o.add(Rn(s,"pending")));return[...o]}var Ki={records:new Map,truncated:!1};function ho(e,t,n){let i=t.states?.[n],a=e.get(n);if(!i)return e.delete(n),Ki;if(a?.source===i)return a.index;let r=Number(i.state);if(!Number.isInteger(r)||r<=0)return e.delete(n),Ki;let o=i.attributes?.alerts_revision;if(o!=null&&a?.revision===o&&a.count===r&&a.source.last_changed===i.last_changed)return a.source=i,a.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let p of l){if(typeof p?.id!="string"||!Bn(p.entity_id))continue;let[h,m]=p.id.split(":");if(!h||!m)continue;let x=h==="rule"?null:h,b={id:p.id,pack:x,rule:x?null:m},f=s.get(p.entity_id);f?f.push(b):s.set(p.entity_id,[b])}let c=Number(i.attributes?.alerts_omitted)>0,u={records:s,truncated:c};return e.set(n,{source:i,revision:o,count:r,index:u}),u}function In(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function fo(e,t,n,i){let a=In(n?.entities,t);if(a?.exclude===!0)return null;let r=null;for(let l of e){if(Array.isArray(a?.exclude)&&a.exclude.includes(l.pack??l.rule))continue;let c,u;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(a?.packs||{},l.pack))continue;c=In(n?.packs,l.pack),u=In(a?.packs,l.pack)}let p=[u,a,c,n];i==="pending"&&p.find(h=>h?.ignore_pending!=null)?.ignore_pending===!0||(!r||l.id<r.record.id)&&(r={record:l,policies:p})}if(!r)return null;let o=mo[i],s=po[i];for(let l of r.policies.reverse()){o=J(l?.colors?.[i],o);let c=l?.icons?.[i];typeof c=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(c)&&(s=c)}return{id:r.record.id,entity:t,state:i,icon:s,color:o}}function Ot(e,t,n=oe(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let a=e.connection||e,r=$i.get(a);r||$i.set(a,r=new Map);let o=!1;for(let s of["active","pending"]){let l=ho(r,e,Rn(i,s));o||=l.truncated;for(let c of n){let u=l.records.get(c);if(!u)continue;let p=fo(u,c,i,s);if(p)return{...p,truncated:o}}}return null}function ce(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=Ot(e,t,n);if(!i)return null;let a=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),r=i.state==="active"?a?"Alerte active":"Active alert":a?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",r),o.title=i.truncated?r+(a?" · Liste des alertes partielle":" · Partial alert list"):r,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${Fn})`,o.style.boxShadow=`0 0 0 2px ${Fn}`,o.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function he(e,t,n,i){let a=n?.alert_manager?.color_card===!0?Ot(t,n,i):null,r=jn.get(e);if(!a){r&&e.style.backgroundColor===r.applied&&(e.style.backgroundColor=r.original),jn.delete(e);return}let o=r&&e.style.backgroundColor===r.applied?r.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${a.color} 16%, ${Fn})`,jn.set(e,{original:o,applied:e.style.backgroundColor})}function qn(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(On.set(t,Object.freeze([...new Set([...oe(e),...oe(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>qn(n,t.items?.[i])))}function Le(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let a=i.attributes[n];return a==null?"—":e.formatEntityAttributeValue?.(i,n)??String(a)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(a=>a!=null&&a!=="").join(" ")}function ne(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function Rt(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function Ui(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return ne(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let a=document.createElement("ha-state-icon");return a.hass=e,a.stateObj=i,a.setAttribute("aria-hidden","true"),a}function je(e,t,n={}){let i=n.illustration||n.image,a=typeof i=="object"&&i?i:{image:i},r=e?.themes?.darkMode,o=r==null?null:r?a.image_dark:a.image_light,s=e?.states?.[t]?.attributes.entity_picture,l=a.media_artwork===!0&&Rt(s),c=l||Rt(o)||Rt(a.image)||!i&&!n.icon&&Rt(s);if(!c)return Ui(e,t,n);let u=Math.min(16,Math.max(1,Math.trunc(Number(a.columns))||1)),p=Math.min(16,Math.max(1,Math.trunc(Number(a.rows))||1)),h=r?a.index_dark??a.index:a.index,m=Number(h??0),x=!l&&(u>1||p>1);if(x&&(!Number.isInteger(m)||m<0||m>=p*u||h==="")){let y=document.createElement("span");return y.dataset.artwork="empty",y.setAttribute("aria-hidden","true"),y}let b=document.createElement("img");b.alt="",b.draggable=!1,b.decoding="async";let f=document.createElement("span");if(f.dataset.artwork=x?"atlas":"image",f.setAttribute("aria-hidden","true"),f.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",b.addEventListener("error",()=>f.replaceChildren(Ui(e,t,n)),{once:!0}),x){let y=(w,E)=>E===1?0:Math.max(-50,Math.min(50,Number(w)||0));b.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(b.style,{width:u*100+"%",height:p*100+"%",left:-(m%u*100+y(a.offset_x,u))+"%",top:-(Math.floor(m/u)*100+y(r?a.offset_y_dark??a.offset_y:a.offset_y,p))+"%"})}else b.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return b.src=c,f.append(b),f}function ue(e,t,n,i={action:"more-info"},a){let r=typeof i=="string"?{action:i}:i;return!r||r.action==="none"?void 0:(a?.getRootNode?.().host===t?a:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:r},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var Wn=new WeakMap;function ee(e,t,n,i,a={}){let r=Wn.get(e);if(r){Object.assign(r,{hass:t,host:n,entityId:i,config:a});return}let o={hass:t,host:n,entityId:i,config:a};Wn.set(e,o);let s,l,c,u=!1,p=!1,h=f=>{let y=o.config[f+"_action"];return y&&y!=="none"&&y.action!=="none"},m=f=>{e.isConnected&&ue(o.hass,o.host,o.entityId,o.config[f+"_action"],e)},x=f=>{for(let y of f.composedPath()){if(y===e)break;if(y?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||Wn.has(y))return!0}return!1},b=()=>{clearTimeout(s),c=null};e.addEventListener("pointerdown",f=>{x(f)||f.button!==0||f.isPrimary===!1||(b(),p=u=!1,c=[f.clientX,f.clientY],h("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,u=!0,m("hold")},500)))}),e.addEventListener("pointermove",f=>{c&&Math.hypot(f.clientX-c[0],f.clientY-c[1])>8&&(p=!0,b())});for(let f of["pointercancel","pointerleave"])e.addEventListener(f,()=>{c&&(p=!0),b()});e.addEventListener("pointerup",b),e.addEventListener("contextmenu",f=>{!x(f)&&h("hold")&&f.preventDefault()}),e.addEventListener("click",f=>{if(!x(f)){if(f.stopPropagation(),u||p){u=p=!1;return}if(!h("double_tap")||f.detail===0){m("tap");return}l!=null?(clearTimeout(l),l=null,m("double_tap")):l=setTimeout(()=>{l=null,m("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",f=>{!x(f)&&!f.repeat&&(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),f.stopPropagation(),m("tap"))}))}var at=`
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
`,go=e=>e;function bo(e,t=v("button","select-face")){let n=!t.firstChild,i=n?v("span","selector-icon",t):null,a=n?v("span","caption",t):null,r=ne("mdi:chevron-down");r.className="chevron",t.append(r),t.slot="trigger";let o=v("div","sub selector"),s=v("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(t);let l=v("select","selector-fallback",o),c=[],u,p,h,m=[],x;function b(y,w){l.disabled||y===h||!c.includes(y)||e(y,w)}s.addEventListener("wa-select",y=>b(y.detail?.item?.value,t)),l.addEventListener("change",()=>{let y=l.value;l.value=h,b(y,l)});function f({values:y,value:w,label:E,caption:M,glyph:L,disabled:S=!1,optionLabel:k=go}){c=y;let d=JSON.stringify(c);if(d!==u||k!==p){for(let N of m)N.remove();m=c.map(N=>{let g=v("ha-dropdown-item");return g.setAttribute("value",N),W(g,k(N)),g}),s.append(...m),l.replaceChildren(...c.map(N=>new Option(k(N),N))),u=d,p=k}h=w,l.value=h;for(let N of m)N.toggleAttribute("selected",N.getAttribute("value")===h);l.disabled=t.disabled=S||!c.length,l.disabled&&s.open&&(s.open=!1),l.setAttribute("aria-label",E),t.setAttribute("aria-label",E),t.title=E,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n&&(W(a,M),L!==x&&(i.replaceChildren(...L?[ne(L)]:[]),x=L),i.hidden=!L)}return{el:o,face:t,chevron:r,select:l,update:f}}function De(e,t,n){let i,a=bo((r,o)=>{let{hass:s,id:l,domain:c,media:u}=i;ue(s,e,l,{action:"perform-action",perform_action:c+(u?".select_source":".select_option"),target:{entity_id:l},data:u?{source:r}:{option:r}},o)},t);return{...a,update(r,o,s,l=!1,c={}){let u=o?.split(".")[0],p=u==="media_player",h=r.states?.[o],m=h?.attributes?.[p?"source_list":"options"],x=Array.isArray(m)?m:[],b=(p?h?.attributes?.source:h?.state)??"",f=s||h?.attributes?.friendly_name||o||"—",y=n?x.includes(b)?n(b):"—":p?b:h&&Le(r,o);i={hass:r,id:o,domain:u,media:p},a.update({values:x,value:b,label:f,optionLabel:n,caption:c.show_state===!1?c.name:y||c.name||f,glyph:c.show_icon===!1?void 0:c.icon,disabled:l||!["select","input_select","media_player"].includes(u)||["unknown","unavailable"].includes(h?.state)})}}}var yo=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function Re(e,t,n,i,a=!1){let r=e.states?.[t],o=n?r?.attributes?.[n]:r?.state,s=q(o),l=s!==null,c=l&&!n?String(r?.attributes?.unit_of_measurement??""):"";if(l&&Number.isInteger(i)&&i>=0&&i<=6){let m=new Intl.NumberFormat(e.locale?.language||e.language,{maximumFractionDigits:i,minimumFractionDigits:a?i:0}).format(s);return{value:m,unit:c,text:c?`${m} ${c}`:m,numeric:l}}let u=String(Le(e,t,n)??"—"),p=c&&u.endsWith(c)?u.slice(0,-c.length).trimEnd():u,h=c&&!u.endsWith(c)?`${u} ${c}`:u;return{value:p,unit:c,text:h,numeric:l}}function Ve(e,t,n){let i=Re(e,t,n.attribute,n.precision,n.fixed_precision);return n.numeric_only&&!i.numeric?"—":i.text}function Ie(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let r=String(t);return yo.test(r)?{text:Re(e,r).text,entity:r}:{text:r}}let i=t.entity||n;return{text:t.text==null?Re(e,i).text:String(t.text),entity:i}}var xo=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),vo={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Bt(e){let t=e.entity?.split(".")[0],n=vo[t]||(xo.has(t)?"toggle":"none");return e.controls===!1?"none":t==="humidifier"&&e.controls==="humidity"?"humidity":e.controls?e.controls===n?n:"none":n}function Vn(e,t="°C"){if(!qt(e))return null;let n=e.attributes;return $n(e,n.temperature,n.min_temp,n.max_temp,n.target_temp_step??(t==="°F"?1:.5))}function wo(e,t=!1,n="°C"){let i=e?.attributes||{},a=t?Vn(e,n):$n(e,e?.state,i.min,i.max,i.step);return a&&{value:a.value,down:a.down,up:a.up}}function Hn(e){let t=e?.attributes||{};return $n(e,t.humidity,t.min_humidity??0,t.max_humidity??100,t.target_humidity_step??1)}function $n(e,t,n,i,a){let[r,o,s,l]=[t,n,i,a].map(q);if([r,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(e?.state))return null;let c=u=>Math.min(s,Math.max(o,Number((r+u*l).toFixed(10))));return{value:r,min:o,max:s,step:l,down:c(-1),up:c(1)}}function qt(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function _t(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function rt(e,t){e.setAttribute("aria-label",t),e.title=t}function Dn(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function Fe(e,t){return!!((e?.attributes?.supported_features||0)&t)}function Wt(e,t,n){let i=t.entity,a=i?.split(".")[0],r=Bt(t),o=[],s,l,c,u,p,h=()=>ue(s,n,i,{action:"more-info"}),m=(f,y={})=>ue(s,n,i,{action:"perform-action",perform_action:`${a}.${f}`,target:{entity_id:i},data:y}),x=f=>{s=f,l=s.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let y of o)y();e.hidden=![...e.children].some(y=>!y.hidden)};function b(f,y,w,E,M,L){let S=Dn(e);return S.append(ne(f)),S.addEventListener("click",E),o.push(()=>{rt(S,_t(s,y,w)),S.hidden=L?!L():!1,S.disabled=c||(M?!M():!1)}),S}if(r==="toggle"){let f=Dn(e,"switch");f.setAttribute("role","switch"),f.addEventListener("click",()=>ue(s,n,i,{action:"toggle"})),o.push(()=>{rt(f,l?.attributes?.friendly_name||t.name||i),f.setAttribute("aria-checked",String(l?.state==="on")),f.disabled=c})}else if(["number","climate","humidity"].includes(r)){let M=function(k){if(u||!p||p[k]===p.value)return;u={before:p.value,timer:setTimeout(()=>{u=void 0,x(s)},5e3)};let d=p[k];x(s),m(`set_${w}`,{[w]:d})},f=r==="climate",y=r==="humidity",w=f?"temperature":y?"humidity":"value",E=()=>y?"%":f?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{p=y?Hn(l):wo(l,f,E()),u&&u.before!==p?.value&&(clearTimeout(u.timer),u=void 0)});let L=()=>y?l?.attributes?.humidity!=null:!f||qt(l);b("mdi:minus","Diminuer","Decrease",()=>M("down"),()=>p&&p.down!==p.value&&!u,L);let S=Dn(e);S.addEventListener("click",h),o.push(()=>{S.hidden=!L();let k=p?.value;S.textContent=k==null?"—":`${new Intl.NumberFormat(s.locale?.language||s.language,{maximumFractionDigits:10}).format(k)}${E()?` ${E()}`:""}`,rt(S,`${_t(s,"Détails","Details")} · ${S.textContent}`)}),b("mdi:plus","Augmenter","Increase",()=>M("up"),()=>p&&p.up!==p.value&&!u,L)}else if(r==="cover"){let y=function(w){if(l?.attributes?.assumed_state)return!0;let E=q(l?.attributes?.current_position);return w?l?.state!=="opening"&&(E===null?l?.state!=="open":E<100):l?.state!=="closing"&&(E===null?l?.state!=="closed":E>0)},f=w=>Fe(l,w);b("mdi:chevron-up","Ouvrir","Open",()=>m("open_cover"),()=>y(!0),()=>f(1)),b("mdi:stop","Arrêter","Stop",()=>m("stop_cover"),null,()=>f(8)),b("mdi:chevron-down","Fermer","Close",()=>m("close_cover"),()=>y(!1),()=>f(2))}else if(r==="media"){let f=()=>l?.state==="playing",y=()=>["off","standby"].includes(l?.state),w=t.hide||{},E=()=>y()?"turn_on":"turn_off";b("mdi:power","Marche / arrêt","Power",()=>m(E()),null,()=>!w.power_button&&Fe(l,y()?128:256)),b("mdi:skip-previous","Précédent","Previous",()=>m("media_previous_track"),()=>!y(),()=>!w.previous_button&&Fe(l,16)),b("mdi:skip-next","Suivant","Next",()=>m("media_next_track"),()=>!y(),()=>!w.next_button&&Fe(l,32));let M=()=>f()?Fe(l,1)?"media_pause":"media_stop":"media_play",L=b("mdi:play","Lecture","Play",()=>m(M()),()=>!y(),()=>!w.play_pause_button&&Fe(l,f()?4097:16384));o.push(()=>{let N=M(),g={media_pause:"pause",media_stop:"stop",media_play:"play"}[N];L.firstChild.icon=`mdi:${g}`;let T=N==="media_stop"?_t(s,"Arrêter","Stop"):f()?"Pause":_t(s,"Lecture","Play");rt(L,T)});let S=b("mdi:volume-high","Couper le son","Mute",()=>m("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!y(),()=>!w.volume_button&&Fe(l,8));o.push(()=>{let N=l?.attributes?.is_volume_muted===!0;S.firstChild.icon=N?"mdi:volume-off":"mdi:volume-high",S.setAttribute("aria-pressed",String(N)),N&&rt(S,_t(s,"Rétablir le son","Unmute"))});let k=()=>!w.volume_button&&Fe(l,1024)&&!Fe(l,4);b("mdi:volume-minus","Baisser le volume","Volume down",()=>m("volume_down"),()=>!y(),k),b("mdi:volume-plus","Monter le volume","Volume up",()=>m("volume_up"),()=>!y(),k);let d=document.createElement("input");d.type="range",d.min="0",d.max="100",d.step="1",e.append(d),d.addEventListener("change",()=>{m("volume_set",{volume_level:Number(d.value)/100})===!1&&(d.value=String(Math.round((q(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let N=q(l?.attributes?.volume_level);d.hidden=w.volume_button===!0||!Fe(l,4),d.disabled=c||y()||N===null,d.matches(":active")||(d.value=String(Math.round((N??0)*100))),rt(d,"Volume"),d.setAttribute("aria-valuetext",`${d.value} %`)})}else if(r==="select"){let f=De(n);e.append(f.el),o.push(()=>f.update(s,i,t.name,c,{...t,show_state:!0}))}return{update:x,dispose(){clearTimeout(u?.timer)}}}function Ji(e,t,n){let{entity:i,min:a,max:r,step:o=1,end_value:s,unit:l=""}=t,c=v("div","range",e),u=J(t.color,"");u&&c.style.setProperty("--range-accent",u);let p=v("output","range-value",c),h=v("input","range-input",c),m=v("span","range-error",c);m.hidden=!0,m.setAttribute("role","alert"),h.type="range",h.min=a,h.max=s==null?r:r+o,h.step=o;let x,b,f=!1,y;function w(L){let S=L==null?"—":L===s?s:[L,l].filter(k=>k!=="").join(" ");c.style.setProperty("--range-fill",(Number(h.value)-a)/(Number(h.max)-a)*100+"%"),W(p,S),h.setAttribute("aria-valuetext",S)}let E=()=>s!=null&&Number(h.value)>r?s:h.value;function M(L){x=L;let S=x.states?.[i],k=S?.state;if(b!==void 0&&k===b&&(clearTimeout(y),b=void 0),h.disabled=!S||["unknown","unavailable"].includes(k)||b!==void 0,h.setAttribute("aria-label",t.label||S?.attributes?.friendly_name||i),b!==void 0||f)return;let d=k!=null&&k!==""&&Number.isFinite(Number(k));h.value=s!=null&&k===s?h.max:d?Math.min(Number(k),r):a,w(s!=null&&k===s||d?k:null)}h.addEventListener("input",()=>{f=!0,m.hidden=!0,w(E())});for(let L of["blur","pointercancel"])h.addEventListener(L,()=>{f=!1,M(x)});return h.addEventListener("change",()=>{f=!1;let L=E();if(L===x.states[i]?.state){M(x);return}let S=i.split(".")[0];if(ue(x,n,i,{action:"perform-action",perform_action:S+".set_value",target:{entity_id:i},data:{value:S==="input_text"?L:Number(L)}},h)===!1){M(x);return}b=L,h.disabled=!0,y=setTimeout(()=>{b=void 0,W(m,(x.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),m.hidden=!1,M(x)},8e3)}),{update:M,dispose(){clearTimeout(y)}}}var Dt=`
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
${at}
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
`;var Ht=new WeakMap,Vt={action:"more-info"},Gi={action:"none"},_o=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function ko(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let r={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:r||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&_o.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function Ao(e,t){let{fill:n,entity:i}=t;if(!n||n.enabled===!1||!["none","toggle"].includes(Bt(t)))return null;let a=e.states?.[i],r=q(a?.state),o=n.reference_entity&&e.states?.[n.reference_entity],s=q(n.reference_entity?o?.state:n.max);return n.reference_entity&&(a?.attributes?.unit_of_measurement??"")!==(o?.attributes?.unit_of_measurement??"")||r===null||s===null||s<=0?null:Math.min(100,Math.max(0,r/s*100))}function So(e,t,n){if(!n||!t.includes("**")){W(e,t);return}if(e.dataset.boldText===t&&e.querySelector("strong"))return;e.dataset.boldText=t;let i=t.split(/(\*\*[^*]+\*\*)/g);e.replaceChildren(...i.map(a=>{if(!a.startsWith("**")||!a.endsWith("**"))return document.createTextNode(a);let r=v("strong");return r.textContent=a.slice(2,-2),r}))}function Co(e,t,n,i,a,r){let o=n.entity||a.entity;if(n.type==="select"){let x=De(i);return e.append(x.el),x.el.dataset.pinIndex=String(r+1),x.el.dataset.classes=n.css_class||"",Number.isFinite(n.width)&&(x.el.style.maxWidth=n.width+"px"),x.el.classList.toggle("flat",n.show_background===!1),n.subtitle&&W(v("span","sub-detail",x.face),n.subtitle),b=>{x.el.hidden=!Ee(b,n.visibility,o),x.update(b,o,n.name,!1,n)}}let s=n.type==="mode_badge"&&a.show_icon!==!1,l=n.type==="switch",c=v("button",s?"mode-badge":l?"switch":"sub",s?t:e);c.dataset.classes=n.css_class||"",c.dataset.pinIndex=String(r+1),Number.isFinite(n.width)&&(c.style.width=n.width+"px");let u=!l&&!s&&n.show_icon!==!1&&(n.icon||n.image||n.illustration||n.show_icon===!0||!n.show_state&&!n.name)?v("span","sub-icon",c):null,p=l?null:v("span","caption",c),h=!l&&!s&&n.subtitle?v("span","sub-detail",c):null;h&&W(h,n.subtitle);let m;return c.classList.toggle("flat",!!n&&(n.show_background===!1||n.color_thresholds?.background===!1)),l&&c.setAttribute("role","switch"),x=>{if(c.hidden=!Ee(x,n.visibility,o),c.hidden)return;let b=x.states?.[o],f=n.name??(n.show_name||s?b?.attributes?.friendly_name:"");s&&!n.name&&(f=b?.state==="on"?"Auto":b?.state==="off"?(x.language||"").startsWith("fr")?"Manuel":"Manual":"—");let y=n.show_state??(!u&&!f&&!l),w=[n.show_name===!1?"":f,y?Ve(x,o,n):""].filter(Boolean).join(" "),E=String(w||f||b?.attributes?.friendly_name||o||"—"),M=q(n.opacity);if(c.style.opacity=M===null?"":String(Math.max(0,Math.min(1,M))),l&&n.color&&c.style.setProperty("--switch-accent",J(n.color,"var(--accent)")),!l&&!s&&n.color&&(c.style.color=J(n.color,"")),!s&&!l&&n.show_background!==!1&&n.background&&(c.style.backgroundColor=J(n.background,"")),c.style.setProperty("--sub-border",J(n.border_color,"transparent")),c.setAttribute("aria-label",[E,n.subtitle].filter(Boolean).join(" · ")),c.title=E,p&&W(p,s?E.charAt(0):w),l&&c.setAttribute("aria-checked",String(b?.state==="on"||b?.state==="locked")),u){let S=[n.image,n.illustration,x.themes?.darkMode,n.icon||b?.attributes?.icon,b?.attributes?.entity_picture,!!b];(!m||S.some((k,d)=>k!==m[d]))&&(u.replaceChildren(je(x,o,n)),m=S),u.firstChild?.localName==="ha-state-icon"&&(u.firstChild.hass=x,u.firstChild.stateObj=b),(n.color||n.icon_color||n.color_thresholds)&&(ze(u,{...n,show_background:!1},x,o),n.color_thresholds&&n.color_thresholds.background!==!1&&n.show_background!==!1&&(c.style.backgroundColor=`color-mix(in srgb, ${u.style.color} 16%, var(--surface))`))}s&&n.background&&(c.style.backgroundColor=J(n.background,"")),s&&n.color&&(c.style.color=J(n.color,""));let L=l||s?{action:"toggle"}:o?Vt:Gi;ee(c,x,i,o,{...n,tap_action:n.tap_action??L})}}function Eo(e,t){let n=v("style");n.textContent=Dt;let i=v("ha-card");i.classList.toggle("commands-only",t.commands_only===!0),i.classList.toggle("presence-indicators",t.presence_indicators===!0),i.classList.toggle("controls-stacked",t.control_layout==="stacked"),i.classList.toggle("subs-below",t.sub_button_layout==="below"),i.classList.toggle("subs-responsive",t.sub_button_layout==="responsive"),Number.isInteger(t.sub_button_columns)&&t.sub_button_columns>0&&(i.classList.add("subs-columns"),i.style.setProperty("--sub-columns",Math.min(12,t.sub_button_columns))),Number.isFinite(t.text_value_size)&&i.style.setProperty("--text-value-size",t.text_value_size+"px"),e.replaceChildren(n,i);let a=v("div","gauge",i),r=v("button","main",i),o=v("div","identity",i),s=v("span","icon-box",o),l=v(t.icon_actions?"button":"span","icon",s),c=v("span","words",o),u=v("span","name",c),p=v("button","secondary",c),h=t.value_style==="button"&&!!t.entity,m=v(t.entity?"button":"span","value",i),x=v("span","reading",m),b=v("span","unit",m),f=v("div","subs",i),y=v("div","controls",i);t.sub_buttons_position==="end"&&i.append(f);let w=t.range&&Ji(i,t.range,e.host);i.classList.toggle("has-range",!!w);let E=Wt(y,t,e.host),M=(t.sub_buttons??[]).filter(Boolean),L=new Map;function S(C){if(!C)return f;if(!L.has(C)){let z=v("div","lane",f);z.dataset.group=C,L.set(C,z)}return L.get(C)}let k=M.map((C,z)=>Co(S(C.group_name),s,C,e.host,t,z)),d=oe(t),N,g,T={root:e,config:t,card:i,update:A,dispose(){E.dispose(),w?.dispose()}};function A(C){let z=t.entity,P=C.states?.[z],V=Bt(t),Z=t.compact_mode==="value",Q=t.name??P?.attributes?.friendly_name??z??"—",$=!!z||[t.tap_action,t.hold_action,t.double_tap_action].some(Boolean),K=t.tap_action??(z?Vt:Gi);r.hidden=!$||t.presence_indicators===!0,r.setAttribute("aria-label",String(Q)),ee(r,C,e.host,z,{...t,tap_action:K}),i.style.setProperty("--accent",J(t.color)),i.dataset.controlKind=V,i.classList.toggle("no-hover",t.hover===!1),i.classList.toggle("tinted",String(t.color_background).toLowerCase()==="true"),i.style.borderColor=J(t.border_color,"");let te=q(t.flat_button_padding);te!==null&&i.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,te))}px`);let B=Ao(C,t);a.hidden=B===null,B!==null&&i.style.setProperty("--fill",`${B}%`),u.hidden=t.show_name===!1,u.classList.toggle("two-lines",t.name_lines===2||!Z),W(u,String(Q));let R=Re(C,z,t.attribute,t.precision);if(t.state!=null){let O=String(t.state),G=O.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);R={text:O,value:G?G[1].trim():O,unit:G?.[2]||"",numeric:q(O)!==null||!!G}}m.hidden=!Z||t.show_state===!1||["number","climate","humidity"].includes(V)||!z&&t.state==null,m.classList.toggle("button",h),m.classList.toggle("flat",t.value_background===!1),m.classList.toggle("textual",!R.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(R.value)),z&&(ee(m,C,e.host,z,{tap_action:Vt}),m.setAttribute("aria-label",`${Q} · ${R.text}`)),W(x,R.value),W(b,R.unit),b.hidden=!R.unit;let U=Ie(C,t.secondary,z);t.secondary==null&&!Z&&t.show_state!==!1&&(z||t.state!=null)&&(U.text=V==="media"&&P?.attributes?.media_title?[P.attributes.media_title,P.attributes.media_artist].filter(Boolean).join(" · "):R.text),p.hidden=!U.text,p.classList.toggle("multiline",t.multiline===!0||Z&&t.secondary!=null&&t.multiline!==!1),p.classList.toggle("action",!!U.entity),p.tabIndex=U.entity?0:-1,U.entity&&ee(p,C,e.host,U.entity,{tap_action:Vt}),So(p,U.text,t.secondary_bold);let re=P?.attributes?.[t.secondary_swatch_attribute];if(t.secondary_swatch_attribute&&U.text&&!["unknown","unavailable"].includes(P?.state)&&P?.attributes?.[t.secondary_swatch_empty_attribute]!==!0&&/^#[a-f\d]{6}([a-f\d]{2})?$/i.test(re)&&!(re.length===9&&re.endsWith("00"))){let O=v("span","secondary-swatch");O.style.backgroundColor=re.slice(0,7),p.querySelector(".secondary-swatch")?.remove(),p.prepend(O)}else p.querySelector(".secondary-swatch")?.remove();o.hidden=!!t.commands_only||t.presence_indicators===!0,t.icon_actions&&(l.setAttribute("aria-label",t.icon_actions.label||Q),ee(l,C,e.host,z,t.icon_actions));let me=[!!P,P?.attributes?.entity_picture,P?.attributes?.icon,C.themes?.darkMode];(!N||me.some((O,G)=>O!==N[G]))&&(l.replaceChildren(je(C,z,t)),N=me),l.firstChild?.localName==="ha-state-icon"&&(l.firstChild.hass=C,l.firstChild.stateObj=P);let j=t.icon_rgb&&it(P),H=j?"rgb("+j.join(", ")+")":void 0;ze(l,H?{...t,color:H,icon_color:H}:ko(t,P,V),C,z),l.style.stroke=t.icon_rgb_outline&&j&&Hi(j)?"var(--primary-text-color)":"",l.style.strokeWidth=l.style.stroke?"1.5px":"",l.hidden=t.show_icon===!1,g?.remove(),g=ce(C,t,d),g?(s.append(g),s.style.minWidth=l.hidden?"16px":""):s.style.minWidth="",s.hidden=l.hidden&&!g;for(let O of k)O(C);for(let O of L.values())O.hidden=![...O.children].some(G=>!G.hidden);f.hidden=![...f.children].some(O=>!O.hidden),w?.update(C),E.update(C),he(i,C,t,d),t.commands_only&&Je(T,!f.hidden||e.host.editMode||e.host.preview)}return T}function $t(e,t,n){let i=Ht.get(e);if(!i||i.config!==t||i.card.parentNode!==e){let a=i?.ownsHidden;i?.dispose(),i=Eo(e,t),i.ownsHidden=a,Ht.set(e,i),a&&!t.commands_only&&Je(i,!0)}i.update(n)}function Kt(e){let t=Ht.get(e);t&&Je(t,!0),t?.dispose(),Ht.delete(e)}var Ut=10;function ot(e){let t=v("div","scale",e),n=v("div","ticks",t);n.setAttribute("aria-hidden","true");let i=Array.from({length:Ut+1},(r,o)=>{let s=v("span","mark",n);return s.style.setProperty("--mark",o/Ut*100+"%"),s.toggleAttribute("data-major",o%(Ut/2)===0),s});v("span","knob",n);let a=v("input","ruler",t);return a.type="range",{scale:t,input:a,setBounds(r,o,s){a.min=String(r),a.max=String(o),a.step=String(s)},paint(r,o,s){s||(a.value=String(r));let l=Number(a.min),c=Number(a.max),u=Math.min(1,Math.max(0,(r-l)/(c-l)));t.style.setProperty("--position",u*100+"%"),i.forEach((p,h)=>p.toggleAttribute("data-reached",h/Ut<=u)),a.setAttribute("aria-valuetext",o)}}}var st=`
:host { display:block; min-width:0; container-type:inline-size }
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
`;var Xi=st+`
ha-card[data-state=heating] { --device-tone:light-dark(#a64239,#ec9382) }
ha-card[data-state=cooling] { --device-tone:light-dark(#26679d,#8fbfe4) }
ha-card[data-state=idle] { --device-tone:light-dark(#267060,#75b9a7) }
.current { color:var(--quiet); font-size:var(--signature-caption-font-size,11px); font-weight:400; line-height:1; white-space:nowrap }
.step ha-icon { transform:translateY(-5px) }
`;var Jt=new WeakMap,zo=new Set(["unavailable","unknown"]),Mo=new Set(["heating","preheating"]);function Lo(e,t){let n=e.host,i=t.entity,a=oe(t),r=v("style");r.textContent=Xi;let o=v("ha-card","thermostat");e.replaceChildren(r,o);let s=v("button","heading",o),l=v("span","icon-box",s),c=ne("mdi:radiator");v("span","icon",l).append(c);let u=v("span","mode-badge",l);u.setAttribute("role","img");let p=v("span","name",s),h=v("div","controls",o),m=v("button","step",h);m.append(ne("mdi:minus"));let x=v("div","readings",h),b=v("output","setpoint",x),f=v("span","reading",b),y=v("span","unit",b),w=v("span","current",x),E=v("button","step",h);E.append(ne("mdi:plus"));let M=ot(o),{scale:L,input:S}=M,k,d,N,g,T,A,C,z,P,V;function Z(){let B=P??C??N;W(f,B==null?"—":T(B)),W(y,B==null?"":g),b.setAttribute("aria-label",B==null?"—":`${T(B)} ${g}`);let R=C!=null;m.disabled=!d||R||d.down===d.value,E.disabled=!d||R||d.up===d.value,L.hidden=!d||d.min===d.max,S.disabled=L.hidden||R,!L.hidden&&M.paint(B,`${T(B)} ${g}`,P!=null)}function Q(){clearTimeout(z),C=void 0}function $(B,R){if(P=void 0,!d||C!=null||!Number.isFinite(B)||B===d.value||B<d.min||B>d.max){Z();return}ue(k,n,i,{action:"perform-action",perform_action:"climate.set_temperature",target:{entity_id:i},data:{temperature:B}},R)!==!1&&(C=B,z=setTimeout(()=>{Q(),Z()},5e3)),Z()}m.addEventListener("click",()=>$(d?.down,m)),E.addEventListener("click",()=>$(d?.up,E)),S.addEventListener("input",()=>{!d||C!=null||!Number.isFinite(S.valueAsNumber)||(P=S.valueAsNumber,Z())}),S.addEventListener("change",()=>$(S.valueAsNumber,S));let K=()=>{P=void 0,Z()};S.addEventListener("blur",K),S.addEventListener("pointercancel",K);function te(B){k=B;let R=k.states?.[i],U=R?.attributes??{},re=!!R&&!zo.has(R.state),me=k.locale?.language||k.language||"en",j=me.startsWith("fr"),H=g;g=k.config?.unit_system?.temperature||"°C",(!T||V!==me)&&(T=new Intl.NumberFormat(me,{maximumFractionDigits:2}).format,V=me);let O=d;d=Vn(R,g),!d||H!==g||O?.min!==d.min||O?.max!==d.max||O?.step!==d.step?(P=void 0,Q(),d&&M.setBounds(d.min,d.max,d.step)):O.value!==d.value&&Q(),N=re&&qt(R)?q(U.temperature):null;let G=String(t.name||U.friendly_name||i||"Thermostat");W(p,G),s.disabled=!i,s.setAttribute("aria-label",G),ee(s,k,n,i,{...t,tap_action:t.tap_action??{action:"more-info"}}),S.setAttribute("aria-label",(j?"Consigne":"Setpoint")+" · "+G),m.setAttribute("aria-label",j?"Diminuer la consigne":"Decrease setpoint"),E.setAttribute("aria-label",j?"Augmenter la consigne":"Increase setpoint");let se=!re||R.state==="off"?"off":Mo.has(U.hvac_action)?"heating":U.hvac_action==="cooling"?"cooling":"idle";o.dataset.state=se,typeof k.themes?.darkMode=="boolean"&&(o.style.colorScheme=k.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",J(t.color,"")),c.style.color=J(t.icon_color,""),c.icon=t.icon||U.icon||(se==="heating"?"mdi:fire":se==="cooling"?"mdi:snowflake":"mdi:radiator");let we=re?q(U.current_temperature):null;if(w.hidden=we==null,we!=null){W(w,`${T(we)}°`);let Se=j?"Température actuelle":"Current temperature";w.setAttribute("aria-label",`${Se} · ${T(we)} ${g}`),w.title=w.getAttribute("aria-label")}let _e=k.states?.[t.automation_entity]?.state;u.hidden=_e!=="on"&&_e!=="off",u.dataset.auto=_e==="on"?"true":"false",W(u,_e==="on"?"A":"M"),u.setAttribute("aria-label",_e==="on"?j?"Automatique":"Automatic":j?"Manuel":"Manual"),A?.remove(),A=ce(k,t,a),A&&l.append(A),he(o,k,t,a),Z()}return{config:t,card:o,update:te,dispose:Q}}function Yi(e,t,n){let i=Jt.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Lo(e,t),Jt.set(e,i)),i.update(n)}function Zi(e){Jt.get(e)?.dispose(),Jt.delete(e)}var Qi=st+`
ha-card { min-height:119px; padding:6px 6px 0 }
ha-card[data-open] { --device-tone:light-dark(#2d6597,#87b7e5) }
ha-card[data-moving] .setpoint { color:var(--tone) }
ha-card:not([data-ruler]) { grid-template-rows:1fr auto; min-height:76px; padding-block-end:3px }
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
`;var Gt=new WeakMap,No=1,To=2,Po=4,jo=8,Io=new Set(["unavailable","unknown"]),Kn={open_cover:{direction:"opening",state:"open",end:100,feature:No},close_cover:{direction:"closing",state:"closed",end:0,feature:To}};function Fo(e){let t=e?.state??"unavailable",n=!!e&&!Io.has(t),i=e?.attributes,a=q(i?.current_position),r=n&&a!=null&&a>=0&&a<=100?Math.round(a):null,o=n?i?.supported_features??0:0;return{state:t,available:n,position:r,features:o,assumed:i?.assumed_state===!0,moving:t==="opening"||t==="closing",positionControl:r!=null&&!!(o&Po)}}function Un(e,t){return!(e.features&t.feature)&&!e.positionControl?!1:e.assumed?!0:e.moving?e.state!==t.direction:e.position==null?e.state!==t.state:e.position!==t.end}var Oo={open:["Ouvert","Open"],closed:["Fermé","Closed"],opening:["Ouverture","Opening"],closing:["Fermeture","Closing"]};function Ro(e,t){let n=e.host,i=t.entity,a=oe(t),r=v("style");r.textContent=Qi;let o=v("ha-card","cover");e.replaceChildren(r,o);let s=v("button","heading",o),l=v("span","icon-box",s),c=ne("mdi:window-shutter");v("span","icon",l).append(c);let u=v("span","mode-badge",l);u.setAttribute("role","img");let p=v("span","words",s),h=v("span","name",p),m=v("span","subtitle",p),x=v("div","controls",o),b=v("button","step",x);b.append(ne("mdi:chevron-down"));let f=v("button","position",x),y=v("span","setpoint",f),w=v("span","reading",y),E=v("span","unit",y),M=ne("mdi:stop");M.classList.add("stop"),f.append(M);let L=v("button","step",x);L.append(ne("mdi:chevron-up"));let S=ot(o),{scale:k,input:d}=S;S.setBounds(0,100,1);let N,g,T,A,C,z,P;function V(){let B=P??C?.position??g.position,R=B!=null?`${B} %`:Oo[g.state]?.[T?0:1]??"—";W(w,B??R),W(E,B==null?"":"%"),y.toggleAttribute("data-text",B==null),o.toggleAttribute("data-open",B>0||g.moving||g.state==="open"),o.toggleAttribute("data-moving",g.moving),o.toggleAttribute("data-ruler",g.positionControl),L.disabled=!!C||!Un(g,Kn.open_cover),b.disabled=!!C||!Un(g,Kn.close_cover);let U=g.moving&&!!(g.features&jo);M.hidden=!U,f.disabled=!U||C?.service==="stop_cover",f.setAttribute("aria-label",U?`${T?"Arrêter":"Stop"} · ${R}`:R),k.hidden=!g.positionControl,d.disabled=k.hidden||!!C,k.hidden||S.paint(B,R,P!=null)}function Z(){clearTimeout(z),C=void 0}function Q(B,R,U){P=void 0,ue(N,n,i,{action:"perform-action",perform_action:`cover.${B}`,target:{entity_id:i},...U==null?{}:{data:{position:U}}},R)!==!1&&(Z(),C={service:B,position:U,before:g},z=setTimeout(()=>{Z(),V()},5e3)),V()}function $(B,R){let U=Kn[B];C||!Un(g,U)||(g.features&U.feature?Q(B,R):Q("set_cover_position",R,U.end))}b.addEventListener("click",()=>$("close_cover",b)),L.addEventListener("click",()=>$("open_cover",L)),f.addEventListener("click",()=>{f.disabled||Q("stop_cover",f)}),d.addEventListener("input",()=>{d.disabled||!Number.isInteger(d.valueAsNumber)||(P=d.valueAsNumber,V())}),d.addEventListener("change",()=>{let B=d.valueAsNumber;!d.disabled&&Number.isInteger(B)&&B>=0&&B<=100&&(B!==g.position||g.moving)?Q("set_cover_position",d,B):K()});function K(){P=void 0,V()}d.addEventListener("blur",K),d.addEventListener("pointercancel",K);function te(B){N=B;let R=N.states?.[i];if(g=Fo(R),g.positionControl||(P=void 0),C){let{service:me,before:j}=C;(!g.available||g.features!==j.features||g.state!==j.state||me!=="stop_cover"&&g.position!==j.position)&&Z()}T=(N.locale?.language||N.language||"").startsWith("fr");let U=String(t.name||R?.attributes?.friendly_name||i||(T?"Volet":"Cover"));W(h,U),W(m,t.subtitle),m.hidden=!t.subtitle,s.disabled=!i,s.setAttribute("aria-label",[U,t.subtitle].filter(Boolean).join(" · ")),ee(s,N,n,i,{...t,tap_action:t.tap_action??{action:"more-info"}}),d.setAttribute("aria-label",`Position · ${U}`),b.setAttribute("aria-label",T?"Fermer":"Close"),L.setAttribute("aria-label",T?"Ouvrir":"Open"),typeof N.themes?.darkMode=="boolean"&&(o.style.colorScheme=N.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",J(t.color,"")),c.style.color=J(t.icon_color,""),c.icon=t.icon||R?.attributes?.icon||(g.state==="open"?"mdi:window-shutter-open":"mdi:window-shutter");let re=N.states?.[t.automation_entity]?.state;u.hidden=re!=="on"&&re!=="off",u.dataset.auto=re==="on"?"true":"false",W(u,re==="on"?"A":"M"),u.setAttribute("aria-label",re==="on"?T?"Automatique":"Automatic":T?"Manuel":"Manual"),A?.remove(),A=ce(N,t,a),A&&l.append(A),he(o,N,t,a),V()}return{config:t,card:o,update:te,dispose:Z}}function ea(e,t,n){let i=Gt.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Ro(e,t),Gt.set(e,i)),i.update(n)}function ta(e){Gt.get(e)?.dispose(),Gt.delete(e)}var na=st+`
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
`;var Yt=new WeakMap,Gn={action:"more-info"},Bo={tap_action:{action:"toggle"},hold_action:Gn},ia=[["Ambre","Amber",[231,173,112]],["Menthe","Mint",[105,198,184]],["Mauve","Mauve",[186,154,235]]],Xt=e=>!!e&&!["unknown","unavailable"].includes(e.state),Jn=e=>"#"+e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("");function aa(e){let t=v("button","switch",e);return t.setAttribute("role","switch"),(n,i,a,r,o)=>{t.disabled=!Xt(r),t.setAttribute("aria-label",o),t.setAttribute("aria-checked",String(r?.state==="on")),ee(t,n,i,a,Bo)}}function qo(e,t,n){let i=v("section","light",e),a=v("div","device-row",i),r=v("button","heading",a),o=ne("mdi:lightbulb-outline");v("span","icon",r).append(o);let s=v("span","name",r),l=aa(a),c=v("div","palette",i);c.setAttribute("role","group");let u,p,h=Jn(ia[2][2]);function m(f,y){!Xt(p)||!It(p)||ue(u,t,n,{action:"perform-action",perform_action:"light.turn_on",target:{entity_id:n},data:{rgb_color:f}},y)}let x=ia.map(([f,y,w])=>{let E=v("button","swatch",c),M=Jn(w);return E.style.setProperty("--swatch",M),E.addEventListener("click",()=>m(w,E)),{button:E,hex:M,fr:f,en:y}}),b=v("input","color-picker",v("label","swatch custom-color",c));return b.type="color",b.value=h,b.addEventListener("change",()=>{let f=b.value.slice(1).match(/../g).map(y=>Number.parseInt(y,16));m(f,b),b.value=h}),(f,y)=>{u=f;let w=p;p=u.states?.[n];let E=y?"Lumière":"Light",M=it(p),L=M&&Jn(M);p!==w&&L&&(h=L,b.value=L);let S=p?.state==="on";i.style.setProperty("--tone",S?L||"var(--yellow-color,#d89a43)":"var(--quiet)"),o.icon=S?"mdi:lightbulb-on":"mdi:lightbulb-outline",W(s,E),ee(r,u,t,n,{tap_action:Gn}),l(u,t,n,p,E),c.hidden=!It(p),c.setAttribute("aria-label",y?"Couleurs de la lumière":"Light colors");for(let{button:k,hex:d,fr:N,en:g}of x)k.disabled=!Xt(p),k.setAttribute("aria-label",y?N:g),k.setAttribute("aria-pressed",String(L===d));b.disabled=!Xt(p),b.setAttribute("aria-label",y?"Choisir une autre couleur":"Choose another color")}}function Wo(e,t){let n=e.host,i=t.entity,a=oe(t),r=v("style");r.textContent=na;let o=v("ha-card","humidifier");e.replaceChildren(r,o);let s=v("div","device-row",o),l=v("button","heading",s),c=v("span","icon-box",l),u=ne("mdi:air-humidifier");v("span","icon",c).append(u);let p=v("span","name",l),h=aa(s),m=v("output","setpoint",o),x=v("span","",m);W(v("span","unit",m),"%");let b=ot(o),{scale:f,input:y}=b,w=v("div","bounds",o);w.setAttribute("aria-hidden","true");let E=v("span","",w),M=v("span","",w),L=t.light_entity&&qo(o,n,t.light_entity),S,k,d,N,g,T,A,C,z=$=>`${T($)} %`;function P(){let $=d??N??k?.value;m.hidden=$==null,$!=null&&W(x,T($));let K=!!k&&k.min<k.max;f.hidden=w.hidden=!K,y.disabled=!K||N!=null,K&&(W(E,z(k.min)),W(M,z(k.max)),b.paint($,z($),d!=null))}function V(){clearTimeout(g),N=void 0}y.addEventListener("input",()=>{y.disabled||!Number.isFinite(y.valueAsNumber)||(d=y.valueAsNumber,P())}),y.addEventListener("change",()=>{let $=y.valueAsNumber;d=void 0,!y.disabled&&Number.isFinite($)&&$!==k.value&&$>=k.min&&$<=k.max&&ue(S,n,i,{action:"perform-action",perform_action:"humidifier.set_humidity",target:{entity_id:i},data:{humidity:$}},y)!==!1&&(N=$,g=setTimeout(()=>{V(),P()},5e3)),P()});let Z=()=>{d=void 0,P()};y.addEventListener("blur",Z),y.addEventListener("pointercancel",Z);function Q($){S=$;let K=S.states?.[i],te=S.locale?.language||S.language||"en",B=te.startsWith("fr");A!==te&&(A=te,T=new Intl.NumberFormat(A,{maximumFractionDigits:2}).format);let R=t.name||K?.attributes?.friendly_name||i||(B?"Humidificateur":"Humidifier");W(p,R),l.disabled=!i,ee(l,S,n,i,{...t,tap_action:t.tap_action??Gn}),h(S,n,i,K,R);let U=B?"Consigne d’humidité":"Target humidity";m.setAttribute("aria-label",U),y.setAttribute("aria-label",U),u.icon=t.icon||K?.attributes?.icon||(K?.state==="on"?"mdi:air-humidifier":"mdi:air-humidifier-off"),o.toggleAttribute("data-on",K?.state==="on"),typeof S.themes?.darkMode=="boolean"&&(o.style.colorScheme=S.themes.darkMode?"dark":"light"),o.style.setProperty("--accent-override",J(t.color,"")),u.style.color=J(t.icon_color,"");let re=k;k=Hn(K),!k||re?.min!==k.min||re?.max!==k.max||re?.step!==k.step?(d=void 0,V(),k&&b.setBounds(k.min,k.max,k.step)):re.value!==k.value&&V(),L?.(S,B),C?.remove(),C=ce(S,t,a),C&&c.append(C),he(o,S,t,a),P()}return{config:t,card:o,update:Q,dispose:V}}function ra(e,t,n){let i=Yt.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Wo(e,t),Yt.set(e,i)),i.update(n)}function oa(e){Yt.get(e)?.dispose(),Yt.delete(e)}var Do=`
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
`,sa=new WeakMap;function xe(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function Vo(e){let t=sa.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=Do;let i=xe("ha-card","square"),a=xe("button","surface"),r=xe("div","body"),o=xe("span","main-icon"),s=xe("div","title"),l=xe("button","value"),c=xe("span","number"),u=xe("span","unit");l.append(c,u);let p=xe("button","secondary"),h=xe("span","art");h.setAttribute("aria-hidden","true");let m=xe("div","footer"),x=xe("div","buttons"),b=xe("span","alert");m.append(p,x),r.append(o,s,l,h,m),i.append(a,r,b),e.replaceChildren(n,i);let f={card:i,body:r,surface:a,icon:o,title:s,value:l,number:c,unit:u,secondary:p,art:h,buttons:x,alert:b,subViews:new Map};return sa.set(e,f),f}function Zt(e,t){let n=t==null?"":String(t);e.textContent!==n&&(e.textContent=n)}function Ho(e,t,n){if(e._signatureText===t&&e._signatureBold===n)return;e._signatureText=t,e._signatureBold=n;let a=(n?String(t).split(/(\*\*[^*\n]+\*\*)/g):[String(t)]).map((r,o)=>{if(o%2===0)return document.createTextNode(r);let s=document.createElement("strong");return s.textContent=r.slice(2,-2),s});e.replaceChildren(...a)}function Xn(e,t,n,i){let a=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,t.states?.[n]?.attributes?.entity_picture,t.states?.[n]?.attributes?.icon,!!t.states?.[n]]);e._signatureArt!==a&&(e.replaceChildren(je(t,n,i)),e._signatureArt=a);let r=e.firstElementChild;return r?.localName==="ha-state-icon"&&(r.hass=t,r.stateObj=t.states?.[n]),r}function $o(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:t.entity||e.entity,index:n}]:[])}function Ko(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.attribute}function Uo(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function Jo(e,t,n,i){let{buttons:a,card:r,subViews:o}=e,s=$o(n),l=s.filter(m=>Ee(i,m.visibility,m.entity)),c=new Set(l.map(m=>m.index));for(let[m,x]of o)c.has(m)||(x.element.remove(),o.delete(m));let u=null;for(let m of l){let x=o.get(m.index);if(!x){let N=xe("button","sub"),g=xe("span","sub-icon"),T=xe("span","sub-label"),A=xe("span","sub-alert");N.append(g,T,A),x={element:N,icon:g,label:T,badge:A},o.set(m.index,x)}let{element:b,icon:f,label:y,badge:w}=x;b.dataset.position=String(m.index+1),b.dataset.pinIndex=String(m.index+1),(b.previousElementSibling!==u||b.parentNode!==a)&&a.insertBefore(b,u?u.nextElementSibling:a.firstElementChild),u=b;let E=i.states?.[m.entity],M=m.type==="switch",L=m.name??E?.attributes?.friendly_name??m.entity??"",S=[];(m.show_name===!0||m.name&&m.show_name!==!1)&&S.push(L),(m.show_state||m.attribute)&&S.push(Ve(i,m.entity,m));let k=S.join(" · ");Zt(y,k),y.hidden=!k||M,b.setAttribute("aria-label",[L,...S.filter(N=>N!==L)].filter(Boolean).join(" · ")),b.title=b.getAttribute("aria-label"),b.classList.toggle("switch",M),M?(b.setAttribute("role","switch"),b.setAttribute("aria-checked",["on","locked","open"].includes(E?.state)?"true":"false")):(b.removeAttribute("role"),b.removeAttribute("aria-checked")),f.hidden=m.show_icon===!1||M,f.hidden||Xn(f,i,m.entity,{icon:m.icon}),ze(b,{...m,color:m.color??n.color},i,m.entity);let d=ce(i,n,m.entity?[m.entity]:[]);w.replaceChildren(...d?[d]:[]),ee(b,i,t.host,m.entity,Uo(m))}a.toggleAttribute("hidden",l.length===0);let p=n.controls==="measure",h=Ko(n,s);a.classList.toggle("measure",p),a.classList.toggle("corner",h),r.classList.toggle("has-buttons",l.length>0),r.classList.toggle("has-corner",h&&l.length>0)}var la={tap_action:{action:"more-info"}};function ca(e,t,n){let i=Vo(e),{card:a,surface:r,icon:o,title:s,value:l,number:c,unit:u,secondary:p,art:h,alert:m}=i,x=t.entity,b=n.states?.[x],f=t.name??b?.attributes?.friendly_name??x??"",y=Ie(n,t.secondary,x),w=y.text.trim()!=="",E=t.state==null?Re(n,x,t.attribute,t.precision):{value:String(t.state),unit:"",text:String(t.state)},M=E.unit,L=t.illustration||t.image,S=!1;if(L){let C=Xn(h,n,x,t);S=!!C&&(C.localName==="img"||!!C.querySelector("img"))}h.toggleAttribute("hidden",!S),o.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!L),o.hidden||(Xn(o,n,x,{icon:t.icon}),ze(o,t,n,x)),a.classList.toggle("no-icon",o.hidden),a.classList.toggle("illustrated",S),a.classList.toggle("art-centered",S&&t.art_align==="center"),a.classList.toggle("card-action-only",t.card_only_action===!0);let k=q(t.progress_max);a.toggleAttribute("data-progress",k>0),k>0?a.style.setProperty("--progress",Math.max(0,Math.min(100,(q(b?.state)??0)*100/k))+"%"):a.style.removeProperty("--progress"),a.classList.toggle("auto",t.auto_height===!0),a.classList.toggle("no-hover",t.hover===!1),a.classList.toggle("multiline",t.multiline===!0),a.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),a.classList.toggle("center-value",t.center_value_without_secondary===!0&&!w&&!t.auto_height&&!S&&t.controls!=="measure"),a.style.setProperty("--dp-accent",J(t.color));let d=J(t.border_color,"");a.style.boxShadow=d?"inset 0 0 0 2px "+d:"",Zt(s,f),s.toggleAttribute("hidden",t.show_name===!1),s.title!==f&&(s.title=f),Zt(c,E.value),Zt(u,M),l.toggleAttribute("hidden",t.show_state===!1||E.value==="");let N=[E.value,M].filter(Boolean).join(" ");l.title!==N&&(l.title=N);let g=[f,N].filter(Boolean).join(" · ");l.ariaLabel!==g&&(l.ariaLabel=g),l.disabled=t.card_only_action===!0,ee(l,n,e.host,x,la),p.toggleAttribute("hidden",!w),Ho(p,y.text,t.secondary_bold===!0),p.title!==y.text&&(p.title=y.text),p.toggleAttribute("disabled",!y.entity||t.card_only_action===!0),p.style.pointerEvents=y.entity?"":"none",y.entity&&ee(p,n,e.host,y.entity,la),r.ariaLabel!==f&&(r.ariaLabel=f),ee(r,n,e.host,x,t),Jo(i,e,t,n);let T=oe(t),A=ce(n,t,T);m.classList.toggle("on-icon",!o.hidden),m.replaceChildren(...A?[A]:[]),he(a,n,t,T)}function Qt(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,a=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(a),o=Math.min(i??1/0,n.media_position+(r?Math.max(0,t-a)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:r&&(i===null||o<i)}}function Be(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var kt=new WeakMap,Ne={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},en=new Set(["off","standby"]),ma=new Set(["switch","light","input_boolean","fan","remote"]),da={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},Go=`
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
`;function tn(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function He(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function Xo(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(ma.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&He(t,Ne.volume)?"volume":["tv","projector"].includes(i)&&He(t,Ne.turn_on|Ne.turn_off)?"power":He(t,Ne.play|Ne.pause)?"play_pause":He(t,Ne.volume)?"volume":He(t,Ne.turn_on|Ne.turn_off)?"power":"none"}function ha(e,t,n){if(!tn(t))return;let i=e.entity.split(".")[0],a=en.has(t.state);if(n==="power"){let r=a?"turn_on":"turn_off";if(ma.has(i)||i==="media_player"&&He(t,Ne[r]))return i+"."+r}if(i==="media_player"){if(n==="volume"&&He(t,Ne.volume))return"media_player.volume_set";if(n==="play_pause"){let r=t.state==="playing"||t.state==="buffering";if(He(t,r?Ne.pause:Ne.play))return r?"media_player.media_pause":"media_player.media_play"}}}function fa(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!tn(t)||en.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:Qt(t)}function Yo(e,t,n,i,a=fa(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return Ie(e,t.secondary,t.entity).text;if(!tn(n))return Le(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!en.has(n.state)&&r.media_title?a?r.media_title+" · "+Be(a.position):r.media_title:Le(e,t.entity)}function ga(e){let{hass:t,item:n,entity:i,mode:a}=e.current,r=fa(n,i,a);e.ticking=!!r?.ticking;let o=Yo(t,n,i,a,null),s=r?" · "+Be(r.position):"";if(e.detail.classList.toggle("with-clock",!!r),e.clock.hidden=!r,r){let c=Math.max(r.position,r.duration??35999),u=" · "+Be(c);e.clock.dataset.reserve!==u&&(e.clock.dataset.reserve=u)}W(e.detailLabel,o),W(e.clockValue,s);let l=[e.name.textContent,o+s].filter(Boolean).join(" · ");e.main.title!==l&&(e.main.title=l)}function ba(e){let t=!document.hidden&&Array.from(e.rows.values()).some(n=>n.ticking);t&&!e.clock?e.clock=setInterval(e.tick,1e3):!t&&e.clock&&(clearInterval(e.clock),e.clock=void 0)}var Yn=e=>e==null||e==="none"||e.action==="none";function ua(e,t){let{current:n,host:i}=e,a=ha(n.item,n.entity,n.mode);if(!a)return;let r={action:"perform-action",perform_action:a,target:{entity_id:n.item.entity}};a.endsWith(".volume_set")&&(r.data={volume_level:t/100}),ue(n.hass,i,n.item.entity,r,t==null?e.command:e.input)}function Zo(e){let t=v("article","activity"),n=v("button","main"),i=v("span","art"),a=v("span","copy"),r=v("span","name"),o=v("span","detail"),s=v("span","detail-label",o),l=v("span","detail-clock",o),c=v("span","clock-value",l);a.append(r,o),n.append(i,a);let u=v("button","command"),p=ne("mdi:power");u.append(p);let h=v("label","volume"),m=v("input","level"),x=v("output","percentage");m.type="range",m.min=0,m.max=100,m.step=1,x.setAttribute("aria-hidden","true"),h.append(m,x),t.append(n,u,h);let b={el:t,host:e,main:n,art:i,name:r,detail:o,detailLabel:s,clock:l,clockValue:c,command:u,glyph:p,volume:h,input:m,output:x};u.addEventListener("click",()=>ua(b)),m.addEventListener("pointerdown",()=>{clearTimeout(b.reconcile),b.dragging=!0});for(let f of["pointerup","pointercancel","lostpointercapture","blur"])m.addEventListener(f,()=>{b.dragging=!1});return m.addEventListener("input",()=>{x.textContent=m.value+" %"}),m.addEventListener("change",()=>{ua(b,Number(m.value)),clearTimeout(b.reconcile),b.reconcile=setTimeout(()=>{!b.dragging&&b.el.isConnected&&b.serverLevel!=null&&(m.value=String(b.serverLevel),x.textContent=b.serverLevel+" %")},2e3)}),b}function Qo(e,t,n,i,a){let r=e.current?.hass,o=e.policyParent!==n||e.policyItem!==t;if(!o&&r&&r.connection===i.connection&&r.locale===i.locale&&r.themes===i.themes&&r.entities===i.entities&&r.config===i.config&&r.localize===i.localize&&r.language===i.language&&e.ids.every(m=>r.states?.[m]===i.states?.[m])&&e.alertSensors.every(m=>r.states?.[m]===i.states?.[m]))return;let s=i.states?.[t.entity],l=Xo(t,s);e.current={hass:i,item:t,entity:s,mode:l};let c=t.name??s?.attributes?.friendly_name??t.entity;e.el.classList.toggle("media",t.entity.startsWith("media_player.")),e.el.setAttribute("aria-label",c),e.name.textContent=c,ga(e),e.main.disabled=t.tap_action!=null&&Yn(t.tap_action)&&Yn(t.hold_action)&&Yn(t.double_tap_action),ee(e.main,i,e.host,t.entity,t);let u=JSON.stringify([t.entity,t.illustration||t.image,t.icon,s?.attributes?.entity_picture,s?.attributes?.icon,i.themes?.darkMode,!!s]);if(e.artKey!==u){let m=je(i,t.entity,t);e.artwork?e.artwork.replaceWith(m):e.art.append(m),e.artwork=m,e.artKey=u}else e.artwork.localName==="ha-state-icon"&&(e.artwork.hass=i,e.artwork.stateObj=s);o&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:wt(n.alert_manager,t.alert_manager)},e.alertSensors=Ft(e.policy),e.ids=oe(t));let p=e.alertSensors.map(m=>i.states?.[m]);if(o||e.lang!==a||p.some((m,x)=>e.sources[x]!==m)){let m=ce(i,e.policy,e.ids);e.badge?.remove(),m&&e.art.append(m),e.badge=m,e.sources=p,e.lang=a,he(e.el,i,e.policy,e.ids)}let h=ha(t,s,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let m=["playing","buffering"].includes(s?.state),x=tn(s)&&!en.has(s.state);e.glyph.icon=l==="power"?"mdi:power":m?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!h;let b=l==="power"?a[x?5:4]:a[m?7:6];e.command.title=b+" · "+c,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(x)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let m=s?.attributes?.volume_level,x=typeof m=="number"&&Number.isFinite(m),b=x?Math.round(Math.max(0,Math.min(1,m))*100):null;e.input.disabled=!h||!x,e.input.setAttribute("aria-label",a[8]+" · "+c);let f=b!==e.serverLevel;e.serverLevel=b,!e.dragging&&f&&(e.input.value=String(b??0),e.output.textContent=x?b+" %":"—")}}function Zn(e){let{rail:t,prev:n,next:i}=e,a=t.scrollWidth>e.frame.clientWidth+1,r=Math.abs(t.scrollLeft);n.hidden=!a||r<=1,i.hidden=!a||r>=t.scrollWidth-t.clientWidth-1}function pa(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",a=n.getBoundingClientRect(),r=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?a.right-l.right:l.left-a.left}),o=t>0?r.find(s=>s>1):r.findLast(s=>s<-1);n.scrollBy({left:(o??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function es(e){let t=document.createElement("style");t.textContent=Go;let n=v("div","carousel"),i=v("div","rail");i.tabIndex=0,i.setAttribute("role","region");let a=v("button","step"),r=v("button","step"),o=v("div","empty");a.append(ne("mdi:chevron-left")),r.append(ne("mdi:chevron-right")),a.hidden=r.hidden=!0,n.append(a,i,r,o),e.replaceChildren(t,n);let s={root:e,frame:n,rail:i,prev:a,next:r,empty:o,rows:new Map,subscriptions:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),s.onTab=l=>{l.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",s.onTab,!0),a.addEventListener("click",()=>pa(s,-1)),r.addEventListener("click",()=>pa(s,1)),i.addEventListener("scroll",()=>Zn(s),{passive:!0}),s.tick=()=>{if(!document.hidden)for(let l of s.rows.values())l.ticking&&ga(l);ba(s)},document.addEventListener("visibilitychange",s.tick),s.observer=new ResizeObserver(()=>{s.navigationFrame=requestAnimationFrame(()=>Zn(s))}),s.observer.observe(i),kt.set(e,s),s}function ya(e){for(let t of e.subscriptions.values())t.disposed=!0,t.stop?.();e.subscriptions.clear()}function ts(e,t,n){if(e.config===t&&e.connection===n.connection)return;e.connection!==n.connection&&ya(e);let i=new Map;e.itemRules=new WeakMap,e.config=t,e.connection=n.connection;function a(){e.refreshPending||(e.refreshPending=!0,queueMicrotask(()=>{e.refreshPending=!1,kt.get(e.root)===e&&Qn(e.root,e.config,e.hass)}))}function r(o,s,l){if(!o||o.enabled===!1)return;let c=o.condition==="screen"&&typeof o.media_query=="string",u=et(o)&&n.connection?.subscribeMessage;if(!c&&!u){Array.isArray(o.conditions)&&o.conditions.forEach(b=>r(b,s,l));return}let p=c?o:tt(o,s.entity),h=JSON.stringify(p),m=i.get(h)??e.subscriptions.get(h),x=m??{};if(i.set(h,x),l.set(o,x),!m)if(c){let b=matchMedia(o.media_query);b.addEventListener("change",a),x.stop=()=>b.removeEventListener("change",a)}else n.connection.subscribeMessage(b=>{if(x.disposed)return;let f=typeof b.result=="boolean"?b.result:void 0;x.result!==f&&(x.result=f,a())},{type:"subscribe_condition",condition:p}).then(b=>{if(x.disposed)return b();x.stop=b}).catch(()=>{})}for(let o of t.items??[])if(Array.isArray(o?.visibility)){let s=new Map;e.itemRules.set(o,s),o.visibility.forEach(l=>r(l,o,s))}for(let[o,s]of e.subscriptions)i.has(o)||(s.disposed=!0,s.stop?.());e.subscriptions=i}function xa(e){let t=kt.get(e);if(t){kt.delete(e),ya(t),t.observer.disconnect(),cancelAnimationFrame(t.navigationFrame),document.removeEventListener("keydown",t.onTab,!0),document.removeEventListener("visibilitychange",t.tick),clearInterval(t.clock);for(let n of t.rows.values())clearTimeout(n.reconcile);Je(t,!0)}}function Qn(e,t,n){let i=kt.get(e)??es(e);i.hass=n,ts(i,t,n);let a=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],r=da[a]??da.en;i.prev.setAttribute("aria-label",r[2]),i.next.setAttribute("aria-label",r[3]),i.rail.setAttribute("aria-label",t.name??r[0]);let o=new Map;for(let[c,u]of(t.items??[]).entries())typeof u?.entity=="string"&&Ee(n,u.visibility,u.entity,p=>i.itemRules.get(u)?.get(p)?.result)&&o.set(c,u);for(let[c,u]of i.rows)o.has(c)||(clearTimeout(u.reconcile),i.observer.unobserve(u.el),u.el.remove(),i.rows.delete(c));let s=null;for(let[c,u]of o){let p=i.rows.get(c);p||(p=Zo(e.host),p.el.dataset.pinIndex=String(c+1),i.rows.set(c,p),i.observer.observe(p.el),i.rail.insertBefore(p.el,s?s.nextElementSibling:i.rail.firstElementChild)),Qo(p,u,t,n,r),s=p.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=r[1];let l=!o.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;Je(i,!l),Zn(i),ba(i)}var va=new WeakMap,nn=new WeakMap,ns=6e4,is=1024,as=new Set(["tap_action","hold_action","double_tap_action","visibility","alert_manager","pin","reactions"]),rs=e=>typeof e=="string"&&/{[{%#]/.test(e);function wa(e){let t=ye(e)==="flow",n=[];function i(a,r,o){if(rs(a))n.push({path:r,template:a,entity:o});else if(a&&typeof a=="object"){let s=t&&r.at(-2)==="slots"?a.primary:null,l=typeof s=="string"&&s.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],c=a.entity||l||o;for(let[u,p]of Object.entries(a))u!=="entity"&&!as.has(u)&&i(p,[...r,u],c)}}return i(e,[],e.entity),n}function os(e,t,n){let i=va.get(e);i||va.set(e,i=new Map);let a=JSON.stringify([t.template,t.entity||""]),r=i.get(a);if(!r){let o=nn.get(e)?.get(a);nn.get(e)?.delete(a),r={listeners:new Set,value:o?.expires>Date.now()?o.value:""},i.set(a,r);let s={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(s.variables={entity:t.entity,config:{entity:t.entity}}),r.subscription=Promise.resolve().then(()=>e.subscribeMessage(l=>{if(!r.listeners.size)return;r.received=!l.error;let c=l.error?"":l.result??"";if(c!==r.value){r.value=c;for(let u of r.listeners)u(c)}},s)).catch(()=>{})}return r.listeners.add(n),n(r.value),()=>{if(r.listeners.delete(n),!r.listeners.size){if(i.delete(a),r.received){let o=nn.get(e);o||nn.set(e,o=new Map),o.set(a,{value:r.value,expires:Date.now()+ns}),o.size>is&&o.delete(o.keys().next().value)}r.subscription.then(o=>o?.()).catch(()=>{})}}}function _a(e,t,n,i){if(!t.length)return{config:e,dispose(){}};let a=structuredClone(e),r=[];for(let o of t){let s=o.path.slice(0,-1).reduce((p,h)=>p[h],a),l=o.path.at(-1),c=[...new Set(Array.from(o.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),p=>p[1]||p[2]))],u=l==="secondary"&&c.length===1;s[l]=u?{text:"",entity:c[0]}:"",n?.subscribeMessage&&r.push(os(n,o,p=>{(u?s[l].text:s[l])!==p&&(s[l]=u?{text:p,entity:c[0]}:p,i())}))}return{config:a,dispose(){for(let o of r)o()}}}var an=new Map,ei=36e5,ss=24*ei;function At(e,t,n=0){let i=an.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},an.size>=32&&an.clear(),an.set(t,i));let a=l=>{let c=i.formatter.formatToParts(l),u=p=>Number(c.find(h=>h.type===p).value);return Date.UTC(u("year"),u("month")-1,u("day"))},r=a(e)+n*ss;if(i.dates.has(r))return i.dates.get(r);let o=(r-36*ei)/1e3,s=(r+36*ei)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);a(l*1e3)<r?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(r,s*1e3),s*1e3}var ka=new WeakMap;function Aa(e,t,n,i=Date.now()){let a=[...new Set(t)].sort();if(!a.length||a.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let r;try{r=At(i,n)}catch{return Promise.resolve(null)}let o=e.connection||e,s=ka.get(o);s||ka.set(o,s=new Map);let l=JSON.stringify([e.user?.id,n,r,a]),c=s.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;s.size>=128&&s.delete(s.keys().next().value);let u={at:i,pending:!0},p={type:"recorder/statistics_during_period",start_time:new Date(r).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:a,period:"5minute",types:["change"]};return u.promise=Promise.resolve().then(()=>e.callWS(p)).then(h=>{let m=new Map;for(let x of a){let b=null;for(let f of Array.isArray(h?.[x])?h[x]:[]){let y=new Date(f.start).getTime();y>=r&&y<i&&Number.isFinite(f.change)&&(b=(b??0)+f.change)}m.set(x,b)}return m}).catch(()=>null).finally(()=>{u.pending=!1}),s.set(l,u),u.promise}function ti(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function lt(e){if(!e)return null;let t=ti(e.statistic_ids),n=ti(e.subtract_statistic_ids??[]),i=ti(e.part_statistic_ids??[]),a=e.operation??"sum",r=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(r)||r<=0||n.some(s=>t.includes(s))||!["sum","remaining_percentage"].includes(a)||(a==="remaining_percentage"?!i.length||i.some(s=>!t.includes(s)):i.length))return null;let o=[...new Set([...t,...n,...i])];return o.length>16?null:{total:t,subtract:n,part:i,operation:a,ids:o,factor:e.negate===!0?-r:r}}function ni(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((o,s)=>o+t.get(s),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let a=i*e.factor;return Number.isFinite(a)?a:null}var Sa=`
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
${at}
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
  & .body.has-art {grid-template-columns:minmax(0,1fr) var(--art-width)}
  & .art {position:absolute;grid-area:auto;inset-inline-end:0;top:calc(50% + 22px);transform:translateY(-50%)}
  & .name {font-size:calc(var(--signature-caption-font-size,12px) + 1px);line-height:16px;font-weight:var(--signature-font-weight-medium,500);letter-spacing:-.2px}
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

`;var St=new WeakMap,Ge={action:"more-info"},qe={action:"none"},ii=e=>e===!0||e==="true",ls=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),rn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Ea(e,t,n){if(t=String(t??""),!(e._value===t&&e._bold===n)){if(e._value=t,e._bold=n,!n){W(e,t);return}e.replaceChildren(...t.split(/\*\*(.+?)\*\*/g).map((i,a)=>{if(!(a%2))return document.createTextNode(i);let r=v("strong");return r.textContent=i,r}))}}function dt(e,t,n,i,a){let r=i?.tap_action??a;e.disabled=(!r||r.action==="none")&&!i?.hold_action&&!i?.double_tap_action,ee(e,t.hass,t.root.host,n,{...i,tap_action:r||qe})}function Ct(e){return(e.sub_buttons??[]).flatMap((t,n)=>t?[{...t,entity:ut(t)?t.entity:t.entity||e.entity,index:n+1}]:[])}function Xe(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var on={temperature_entity:"room-temperature",humidity_entity:"room-humidity"},cs=Object.keys(on);function ut(e){return cs.find(t=>Xe(e,on[t]))}function za(e,t){return Ct(e).find(n=>Xe(n,on[t]))?.entity}function ds(e,t){let n=Ct(e),i=n.filter(p=>Ee(t,p.visibility,p.entity)),a=!!(e.illustration||e.image);function r(p){let h=on[p],m=i.find(b=>Xe(b,h)),x=m?.entity;return x&&m?.show_state!==!1?{...m,entity:x,label:"",cls:h}:null}let o=r("temperature_entity"),s=a?null:r("humidity_entity"),l=n.some(p=>Xe(p,"room-temperature")),u=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:a,metrics:u?[u]:[o,s].filter(Boolean),buttons:i.filter(p=>!ut(p))}}function us(e,t){let n=[];if(e.show_state!==!1&&(e.entity||e.state!=null)){let i=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.variant==="heading"&&!e.title||e.title&&e.title!==i);n.push({...e,label:a?i:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[i,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||ii(a.enabled))&&Ee(t,a.visibility,a.entity)&&n.push({...a,label:a.name,slot:i+2}),n.filter(r=>!r.primary).length===2)break;return n}function Ma(e,t){let n=e.states[t.entity],i=n?.attributes||{},a=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,r=t.state??(a&&(i.media_title||i.app_name)||Le(e,t.entity)),o=[a&&(i.media_artist||i.media_series_title),i.source,Ie(e,t.secondary,t.entity).text],s=new Set([String(r).trim().toLowerCase()]),l=o.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let u=c.toLowerCase();return!c||s.has(u)?!1:(s.add(u),!0)}).join(" · ");return{active:!!a,title:r,detail:l}}function ai(e,t,n,i){let a=t.states[n],r=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,a?.attributes?.icon,a?.attributes?.entity_picture]);r!==e._artKey&&(e._artKey=r,e.replaceChildren(je(t,n,i))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=a)}function ps(e){let t=v("style");t.textContent=Sa;let n=v("ha-card"),i=v("button","surface",n),a=v("div","body",n),r=v("div","header",a),o=v("div","glyph",r),s=v("div","name",r),l=v("span","title-detail",r),c=v("div","metrics",a),u=v("button","detail",a),p=v("div","art",a),h=v("div","art-inner",p),m=v("button","art-trigger",p),x=v("div","badges",r),b=v("div","alert",a),f=v("div","footer",n),y=v("div","commands",f),w=v("div","native",f),E=v("div","progress",n),M=v("span","elapsed",E),L=v("progress","",E),S=v("span","total",E),k={root:e,card:n,surface:i,body:a,header:r,glyph:o,name:s,titleDetail:l,metrics:c,detail:u,artwork:p,artInner:h,artButton:m,badges:x,alert:b,footer:f,commands:y,native:w,progress:E,elapsed:M,bar:L,total:S,rows:new Map,subs:new Map};return e.replaceChildren(t,n),St.set(e,k),k}function La(e,t,n,i){let a=St.get(e);(!a||a.card.parentNode!==e)&&(sn(e),a=ps(e)),a.config=t,a.hass=n;let r=a.card;r.className=i,r.classList.toggle("multiline",!!t.multiline),r.classList.toggle("no-hover",t.hover===!1),r.style.setProperty("--accent",J(t.color));let o=J(t.border_color,"");r.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";ii(t.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),r.style.setProperty("--base-background",s||"var(--surface)"),r.style.backgroundColor="var(--base-background)";let l=oe(t),c=ce(n,t,l);return a.alert.replaceChildren(...c?[c]:[]),a.badges.classList.toggle("with-alert",!!c),he(r,n,t,l),dt(a.surface,a,t.entity,t,rn(t.entity)?Ge:qe),a.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),a}function Na(e,t,n){let{config:i,hass:a}=e;W(e.name,t),W(e.titleDetail,i.title_detail??""),e.titleDetail.hidden=!i.title_detail,e.glyph.hidden=!n,n&&(ai(e.glyph,a,i.entity,{icon:i.icon}),ze(e.glyph,i,a,i.entity)),e.header.hidden=!t&&!n&&e.badges.hidden}function Ta(e,t,n){let{hass:i,config:a}=e;if(n){ai(e.artInner,i,a.entity,t);let s=e.artInner.firstChild;n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let r=q(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",r>0&&r<=1?r:1);let o=n?e.body:e.header;return e.badges.parentNode!==o&&o.append(e.badges),!!n}function ms(e){let t=v("div","metric"),n=v("div","label",t),i=v("button","value",t),a=v("span","metric-icon",i),r=e.cls==="room-temperature"?v("span","temperature-reading",i):i,o=v("span","number",r),s=v("span","unit",r),l=v("button","detail",t),c=v("div","inline-commands",t);return{el:t,label:n,value:i,glyph:a,number:o,unit:s,detail:l,inline:c}}function hs(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function Ca(e,t,n){let i=Math.max(0,Math.min(6,Math.trunc(q(t.decimals)??2)));return{value:n===null?"—":new Intl.NumberFormat(e.locale?.language||e.language,{minimumFractionDigits:i,maximumFractionDigits:i}).format(n),unit:n===null?"":t.unit||""}}function ct(e,t,n,i){let{hass:a}=t,r;n.statistics?r=Ca(a,n.statistics,ni(lt(n.statistics),i)):r=n.state!=null?hs(n.state,n.unit):Re(a,n.entity,n.attribute,n.precision);let o=n.unit??r.unit,s=o;if(n.cls==="room-temperature"){let u=r.text??n.state;o&&(s=typeof u=="string"&&u.startsWith(r.value)&&u.endsWith(o)?u.slice(r.value.length):" "+o),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(r.value))}W(e.number,r.value),W(e.unit,s),e.unit.hidden=!s;let l=n.tap_action??(rn(n.entity)?Ge:qe);dt(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(rn(n.entity)?Ge:qe)},l),e.value.setAttribute("aria-label",[n.label,r.value,o].filter(Boolean).join(" "));let c=Ie(a,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let u=Ca(a,n.secondary_statistics,ni(lt(n.secondary_statistics),e.secondaryValid?i:null));c.text=[u.value,u.unit].filter(Boolean).join(" ")}Ea(e.detail,c.text,t.config.secondary_bold),e.detail.hidden=!c.text,dt(e.detail,t,c.entity||n.entity,{},c.entity?Ge:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function ri(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),W(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(ne(n.icon))),ze(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,ct(e,t,n,null);return}let a=lt(n.statistics),r=lt(n.secondary_statistics);if(!a){e.request=null,ct(e,t,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...a.ids,...r?.ids||[]])];e.secondaryValid=!!r&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=e.secondaryValid?s:a.ids,c=Date.now(),u;try{u=At(c,o)}catch{e.request=null,ct(e,t,n,null);return}let p=JSON.stringify([i.user?.id,o,u,l]),h=i.connection||i;if((e.statisticsKey!==p||e.connection!==h)&&(e.statisticsKey=p,e.connection=h,e.changes=null),document.hidden){ct(e,t,n,e.changes);return}let m=Aa(i,l,o,c);e.request!==m&&(e.request=m,m.then(x=>{if(!(e.request!==m||!e.el.isConnected||St.get(t.root)!==t)){if(At(Date.now(),o)!==u){ri(e,t,e.item);return}e.changes=x,ct(e,t,e.item,x)}})),ct(e,t,n,e.changes)}function fs(e){let t=[...e.rows.values()].some(n=>lt(n.item?.statistics));t!==!!e.refreshStatistics&&(t?(e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!document.hidden){for(let n of e.rows.values())n.item.statistics&&ri(n,e,n.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics),document.hidden||(e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10))):Pa(e))}function Pa(e){clearTimeout(e.statisticsTimer),e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function ja(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function Ia(e,t){let n=new Set;t.forEach((i,a)=>{let r=i.slot??i.cls??a;n.add(r);let o=e.rows.get(r);o||e.rows.set(r,o=ms(i)),ja(e.metrics,o.el,a),ri(o,e,i)});for(let[i,a]of e.rows)n.has(i)||(a.request=null,a.el.remove(),e.rows.delete(i));fs(e),e.metrics.hidden=t.length===0}function gs(e,t){let n=t.type==="select";if(n)return{...De(e.root.host),selector:n};let i=v("button","sub"),a=v("span","glyph",i),r=v("span","caption",i);return{el:i,glyph:a,caption:r,selector:!1}}function bs(e,t,n){let{hass:i}=t,a=e.el,r=i.states[n.entity],o=n.name??r?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,a.dataset.classes=n.css_class||"",a.dataset.pinIndex=n.index,a.setAttribute("aria-label",o||"Commande"),a.title=o,e.selector){e.update(i,n.entity,o,s,n),a.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!r&&!ls(r.state):ii(n.active),c=n.type==="badge"||Xe(n,"room-status"),u=n.type==="switch"?"switch":"button";a.className=["sub",n.type||"",l?"active":""].join(" "),a.classList.toggle("flat",n.show_background===!1),a.setAttribute("role",u),u==="switch"?a.setAttribute("aria-checked",String(l)):a.removeAttribute("aria-checked");let p=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&p.push(o),!c&&(n.show_state||n.attribute)&&p.push(Ve(i,n.entity,n)),W(e.caption,p.join(" ")),e.caption.hidden=!p.length,e.glyph.hidden=n.show_icon===!1,ai(e.glyph,i,n.entity,{icon:n.icon});let h=l&&r?.attributes?.rgb_color,m=Array.isArray(h)&&h.length===3&&h.every(Number.isFinite)?"rgb("+h.join(",")+")":void 0,x=n.color||m||(l?t.config.color:"var(--secondary-text-color)");a.style.setProperty("--accent",J(x)),ze(e.glyph,{...n,color:x,show_background:!c&&n.show_background!==!1},i,n.entity);let b=J(n.icon_outline_color,"");e.glyph.style.webkitTextStroke=b?"1.5px "+b:"";let f=u==="switch"?{action:"toggle"}:rn(n.entity)?Ge:qe;dt(a,t,n.entity,n,f),s&&(a.disabled=!0),a.dataset.disabled=String(s),s&&ee(a,i,t.root.host,n.entity,{tap_action:qe,hold_action:qe,double_tap_action:qe})}function Fa(e,t,n){let i=new Set,a=new Map;for(let r of t){let o=n(r,a);if(!o)continue;let s=r.index;i.add(s);let l=e.subs.get(s),c=r.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=gs(e,r),e.subs.set(s,l));let u=a.get(o)||0;ja(o,l.el,u),bs(l,e,r),a.set(o,u+1)}for(let[r,o]of e.subs)i.has(r)||(o.el.remove(),e.subs.delete(r));return e.commands.hidden=!a.get(e.commands),e.badges.hidden=!a.get(e.badges),a}function Oa(e,t){let n=e.config,i=t?JSON.stringify([n.entity,n.hide]):"";e.controlKey!==i&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=i,t&&(e.nativeControls=Wt(e.native,{entity:n.entity,controls:"media",hide:n.hide},e.root.host))),e.nativeControls?.update(e.hass),t||(e.native.hidden=!0)}function oi(e,t){let n=e.config,a=t&&n.media_layout==="aligned"&&n.media_progress===!0&&Ma(e.hass,n).active?Qt(e.hass.states[n.entity]):null,r=a?.duration!=null?a:null,o=t?null:q(n.progress?.value);e.progress.hidden=!r&&o===null,e.elapsed.hidden=e.total.hidden=!r,r?(W(e.elapsed,Be(r.position)),W(e.total,Be(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",Be(r.position)+" / "+Be(r.duration))):o!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,o)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=J(n.progress?.color,"var(--accent)"),r?.ticking&&!e.tick?e.tick=setInterval(()=>{e.root.host.isConnected?oi(e,!0):(clearInterval(e.tick),e.tick=null)},1e3):!r?.ticking&&e.tick&&(clearInterval(e.tick),e.tick=null)}function Ra(e,t,n){let i=La(e,t,n,"room"),a=ds(t,n),r=Math.max(1,Math.min(6,Math.round(q(t.room_control_columns)??4)));i.card.style.setProperty("--columns",r),i.card.classList.toggle("illustrated",a.illustrated),Ta(i,t,a.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0,Ia(i,a.metrics);let o=Ie(n,t.secondary,t.entity);Ea(i.detail,o.text,t.secondary_bold),i.detail.hidden=!o.text,dt(i.detail,i,o.entity,{},o.entity?Ge:qe);let s=t.room_measures_position==="header"&&!a.illustrated&&!o.text&&!a.metrics.some(p=>p.cls==="state");i.metrics.classList.toggle("in-header",s),i.header.classList.toggle("with-metrics",s);let l=Fa(i,a.buttons,p=>p.type==="badge"||Xe(p,"room-status")?i.badges:i.commands),c=Math.ceil((l.get(i.commands)||0)/r);i.commands.classList.toggle("multi-row",c>1);let u=Math.max(0,c-(s?2:1))*48;i.card.style.minHeight=a.illustrated?"calc(max(148px,var(--art) + 68px) + "+u+"px)":(o.text?180:156)+u+"px",i.footer.classList.add("divider"),i.footer.hidden=i.commands.hidden,Na(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!a.illustrated&&t.show_icon!==!1),Oa(i,!1),oi(i,!1)}function Ba(e,t,n){let i=La(e,t,n,"panel"),a=t.entity?.startsWith("media_player."),r=!a&&["heading","strip"].includes(t.variant)?t.variant:"classic";i.card.classList.add(r),i.card.classList.toggle("muted",t.muted===!0),i.card.style.minHeight="",i.card.classList.toggle("media",!!a),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=t,s;if(a){let m=["expanded","aligned"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(m);let x=Ma(n,t),b=n.states[t.entity]?.attributes.entity_picture,f=m==="classic"||x.active;f?m==="expanded"&&(o={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}}):o={...t,icon:"mdi:speaker",illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!1}};let y=f&&o.illustration?.media_artwork===!0&&typeof b=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(b)&&!/[\x00-\x1f\x7f]/.test(b)?b:"";i.card.classList.toggle("art-tint",!!y),i.card.style.setProperty("--media-image",y?"url("+JSON.stringify(y)+")":"none"),s=[{entity:t.entity,state:x.title,secondary:x.detail,tap_action:t.value_tap_action,slot:1}]}else s=us(t,n);let l=!!(o.illustration||o.image);Ta(i,o,r!=="strip"&&l),i.artButton.hidden=!0,Ia(i,s);let c=Ct(t).filter(m=>Ee(n,m.visibility,m.entity)),u=a&&c.find(m=>Xe(m,"signature-media-open"));u&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=u.index,i.artButton.setAttribute("aria-label",u.name||"Détails"),dt(i.artButton,i,u.entity,u,Ge)):delete i.artButton.dataset.pinIndex,Fa(i,c,(m,x)=>m===u&&!i.artwork.hidden?null:m.type==="badge"?i.badges:(x.get(i.commands)||0)<3?i.commands:null);let p=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",h=r==="classic"||r==="heading"&&!s.some(m=>m.primary);Na(i,t.title||(h?p:""),!1),Oa(i,a),oi(i,a),i.footer.hidden=i.commands.hidden&&i.native.hidden}function sn(e){let t=St.get(e);if(t){St.delete(e),Pa(t);for(let n of t.rows.values())n.request=null;clearInterval(t.tick),t.nativeControls?.dispose()}}var qa=new WeakMap;function $e(e,t){qa.set(e,t),JSON.stringify(e.data)!==JSON.stringify(t)&&(e.data=structuredClone(t))}function pt(e){return qa.get(e)??{}}var pe=(e,t,n={text:{}})=>({fr:e,en:t,selector:n}),be=(e,t)=>pe(e,t,{boolean:{}}),Ae=(e,t,n,i,a=1)=>pe(e,t,{number:{mode:"box",...n==null?{}:{min:n},...i==null?{}:{max:i},step:a}}),Et=(e,t)=>pe(e,t,{object:{}}),ln=(e,t)=>pe(e,t,{entity:{}}),mt=(e,t)=>pe(e,t,{text:{multiline:!0}}),Ye=(e,t,n)=>({fr:e,en:t,options:n}),Da={show_name:be("Afficher le nom","Show name"),show_icon:be("Afficher l’icône","Show icon"),show_background:be("Afficher le fond","Show background"),hover:be("Effet au survol","Hover effect"),state:mt("Valeur personnalisée ou Jinja","Custom value or Jinja"),precision:Ae("Décimales","Decimal places",0,6),fixed_precision:be("Garder les zéros après la virgule","Keep trailing zeros"),numeric_only:be("Afficher un tiret si la valeur est indisponible","Use a dash for unavailable readings"),icon_color:pe("Couleur de l’icône","Icon color"),background:pe("Couleur du fond","Background color"),border_color:pe("Couleur de bordure","Border color"),icon_opacity:Ae("Opacité de l’icône","Icon opacity",0,1,.05),icon_opacity_unavailable:Ae("Opacité si indisponible","Unavailable opacity",0,1,.05),opacity:Ae("Opacité","Opacity",0,1,.05),color_background:be("Teinter le fond","Tint the background"),multiline:be("Texte sur plusieurs lignes","Wrap text"),secondary_bold:be("Autoriser le gras dans le texte secondaire","Allow bold secondary text"),value_background:be("Afficher le fond de la valeur","Show value background"),name_lines:Ae("Lignes du nom","Name lines",1,2),flat_button_padding:Ae("Marge des commandes sans fond (px)","Flat control padding (px)",0,8),subtitle:mt("Libellé secondaire","Subtitle"),presence_indicators:be("Afficher les avatars et leur point de présence","Show avatars and presence indicators"),commands_only:be("Afficher uniquement les commandes","Show commands only"),sub_button_columns:Ae("Colonnes de commandes","Control columns",1,12),sub_button_layout:Ye("Disposition des boutons","Button layout",[["inline","En ligne","Inline"],["below","Sous la valeur","Below"],["responsive","Sous la valeur sur petit écran","Below on narrow screens"]]),control_layout:Ye("Disposition des commandes intégrées","Built-in control layout",[["inline","En ligne","Inline"],["stacked","Sous le titre","Below the title"]]),sub_buttons_position:Ye("Ordre des commandes","Control order",[["start","Avant les commandes intégrées","Before built-in controls"],["end","Après les commandes intégrées","After built-in controls"]]),art_align:Ye("Cadrage de l’illustration","Artwork alignment",[["default","Par défaut","Default"],["center","Centrée","Centered"]]),card_only_action:be("Utiliser l’action de la carte entière","Use only the card action"),progress_max:Ae("Maximum de la progression","Progress maximum",.01,null,"any"),icon_rgb:be("Reprendre la couleur de la lumière","Use the light color"),icon_rgb_outline:be("Contour pour les couleurs peu contrastées","Outline low-contrast colors"),text_value_size:Ae("Taille de la valeur textuelle (px)","Text value size (px)",10,32),secondary_swatch_attribute:pe("Attribut de couleur du texte secondaire","Secondary color attribute"),secondary_swatch_empty_attribute:pe("Attribut signalant l’absence de couleur","Attribute signaling that the color is absent"),title:pe("Titre","Title"),title_detail:pe("Texte à côté du titre","Text next to title"),light_entity:pe("Lumière (facultative)","Light (optional)",{entity:{filter:[{domain:"light"}]}}),muted:be("Masquer le fond du panneau","Hide panel background"),metric_icon:pe("Icône de la valeur","Reading icon",{icon:{}}),value_tap_action:pe("Appui sur la valeur","Value tap",{ui_action:{}}),header_buttons:Ye("Style des boutons","Button style",[["standard","Pastilles","Pills"],["tiles","Tuiles","Tiles"]]),feedback_entity:ln("Horodatage du retour visuel","Feedback timestamp"),feedback_seconds:Ae("Durée du retour visuel (s)","Feedback duration (s)",1),feedback_color:pe("Couleur du retour visuel","Feedback color"),badge_start:mt("Compteur à gauche","Badge at start"),badge_end:mt("Compteur à droite","Badge at end"),badge_start_color:pe("Couleur du compteur à gauche","Start badge color"),badge_end_color:pe("Couleur du compteur à droite","End badge color"),group_name:pe("Groupe de commandes","Control group"),width:Ae("Largeur (px)","Width (px)",1),active:mt("État actif ou Jinja","Active state or Jinja"),disabled:mt("Désactivation ou Jinja","Disabled state or Jinja"),selection_entity:ln("Entité indiquant la scène active","Active scene entity"),selection_light:ln("Lumière associée","Associated light"),light_reading:Ye("Valeur de la lumière","Light reading",[["default","État de la lumière","Light state"],["brightness","Luminosité en %","Brightness percentage"]]),enabled:be("Activer","Enabled"),range:Et("Curseur","Slider"),fill:Et("Remplissage proportionnel","Proportional fill"),color_thresholds:Et("Seuils de couleur","Color thresholds"),icon_actions:Et("Actions de l’icône","Icon actions"),hide:Et("Commandes multimédias masquées","Hidden media controls"),min:Ae("Minimum","Minimum",null,null,"any"),max:Ae("Maximum","Maximum",null,null,"any"),step:Ae("Pas","Step",1e-6,null,"any"),unit:pe("Unité","Unit"),label:pe("Libellé accessible","Accessible label"),end_value:pe("Libellé du dernier cran","Final step label"),reference_entity:ln("Entité de référence","Reference entity"),value:Ae("Valeur","Value",null,null,"any"),transition:Ye("Transition","Transition",[["smooth","Progressive","Smooth"],["hard","Par paliers","Stepped"]]),threshold_background:be("Teinter le fond","Tint the background")},si=["show_icon","color","icon_color","icon_opacity","icon_opacity_unavailable"],Wa=["show_name","show_state","state","image_url","hover"],ys=["attribute","precision","color_thresholds"],cn=["secondary_entity","secondary_text"];function Va(e,t){switch(e){case"compact":return[...Wa,...si,...ys,...cn,"icon_rgb","icon_rgb_outline","color_background","name_lines","multiline","secondary_bold","value_background","text_value_size","secondary_swatch_attribute","secondary_swatch_empty_attribute"];case"square":return[...Wa,...si,"color_thresholds",...cn,"art_align","card_only_action","progress_max"];case"thermostat":case"cover":case"humidifier":return["color","icon_color"];case"room":return["image_url","border_color",...!t.illustration&&!t.image?si:["color"]];case"panel":return t.entity?.startsWith("media_player.")?["show_name","image_url","title","color","icon_color","icon_opacity","hover",...cn,"hide"]:["show_name","show_state","state","image_url","hover","color","icon_color","icon_opacity","precision","color_thresholds","title","title_detail","metric_icon","muted",...cn];case"header":return["show_icon","color","icon_color","icon_opacity","header_buttons"];case"hue":return t.mode==="scene"?[]:t.mode==="brightness"?["color"]:t.mode==="animation"?["show_state","show_icon","color","icon_color"]:["show_state","color","icon_color"];default:return[]}}var $a={path:["Destination (vue ou #popup)","Destination (view or #popup)"],variant:["Style","Style"],room_control_columns:["Colonnes de commandes","Control columns"],temperature_entity:["Température","Temperature"],humidity_entity:["Humidité","Humidity"],media_layout:["Lecteur média","Media layout"],information:["Informations","Readings"],media_progress:["Progression de lecture","Playback progress"],mode:["Mode éclairage","Light mode"],palette:["Palette","Palette"],pin:["Protection par code PIN","PIN protection"],reactions:["Réactions","Reactions"],links:["Destinations","Destinations"],addLink:["Ajouter une destination","Add destination"],newLink:["Nouvelle destination","New destination"]},Ha=(e,t,n)=>[e,t,n],dn=(...e)=>e.map(t=>Array.isArray(t)?Ha(...t):Ha(t,t,t)),Ka={media_layout:dn(["classic","Classique","Classic"],["aligned","Aligné","Aligned"],["expanded","Étendu","Expanded"]),mode:dn(["light","Lumière","Light"],["brightness","Luminosité","Brightness"],["scene","Scène","Scene"],["animation","Animation","Animation"])};function Ua(e,t){switch(e){case"room":return["room_control_columns"];case"panel":return t.entity?.startsWith("media_player.")?t.media_layout==="aligned"?["media_layout","media_progress"]:["media_layout"]:[["variant",dn(["classic","Classique","Classic"],["heading","Titre","Heading"],["strip","Bandeau","Strip"])],"information"];case"header":return[["variant",dn(["page","Page","Page"],["section","Section","Section"])]];case"hue":return["mode",...t.mode==="scene"?["palette","selection_entity","selection_light"]:t.mode==="light"?["light_reading"]:[]];default:return[]}}function ht(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,o=>o.charCodeAt(0)),a=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(a/2**(8*o))&255);let r=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let f=0;f<16;f++){let y=o+f*4;s[f]=i[y]<<24|i[y+1]<<16|i[y+2]<<8|i[y+3]}for(let f=16;f<64;f++){let y=s[f-15],w=s[f-2],E=r(y,7)^r(y,18)^y>>>3,M=r(w,17)^r(w,19)^w>>>10;s[f]=s[f-16]+E+s[f-7]+M>>>0}let[l,c,u,p,h,m,x,b]=n;for(let f=0;f<64;f++){let y=r(h,6)^r(h,11)^r(h,25),w=h&m^~h&x,E=b+y+w+t[f]+s[f]>>>0,M=r(l,2)^r(l,13)^r(l,22),L=l&c^l&u^c&u,S=M+L>>>0;b=x,x=m,m=h,h=p+E>>>0,p=u,u=c,c=l,l=E+S>>>0}[l,c,u,p,h,m,x,b].forEach((f,y)=>{n[y]=n[y]+f>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var xs={en:{enabled:"Protect actions with a PIN",scope:"Protected actions",card:"Whole card",buttons:"Sub-buttons only",sub_buttons:"Sub-buttons (empty for all)",users:"Home Assistant accounts (empty for everyone)",code:"New PIN",save:"Save PIN",replace:"Replace PIN",present:"A PIN is configured.",missing:"Set a PIN to allow protected actions.",invalid:"Use digits only.",button:"Sub-button"},fr:{enabled:"Protéger les actions par un PIN",scope:"Actions à protéger",card:"Toute la carte",buttons:"Sous-boutons uniquement",sub_buttons:"Sous-boutons (vide pour tous)",users:"Comptes Home Assistant (vide pour tout le monde)",code:"Nouveau code PIN",save:"Enregistrer le code",replace:"Remplacer le code",present:"Un code PIN est défini.",missing:"Définissez un code pour autoriser les actions protégées.",invalid:"Utilisez uniquement des chiffres.",button:"Sous-bouton"}};function vs(e,t){let n={...e&&typeof e=="object"?e:{},...t};return!n.code_hash&&/^[0-9]+$/.test(String(n.code??""))&&(n.code_hash=ht(String(n.code))),delete n.code,delete n.new_code,n}function Ja(e,t){let n=new Map(e.map(i=>[i.value,i]));for(let i of t)n.has(i)||n.set(i,{value:i,label:i});return[...n.values()]}var Ga=e=>Array.isArray(e)?e.map(String):[],li=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._input&&this._value?.code_hash!==t?.code_hash&&(this._input.value=""),this._value=t,this._render()}set cardConfig(t){this._cardConfig=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}disconnectedCallback(){this._input&&(this._input.value="")}_build(){let t=document.createElement("ha-form");t.computeLabel=c=>c.label,t.addEventListener("value-changed",c=>{if(c.stopPropagation(),c.target!==t)return;let u={},p=pt(t);for(let h of t.schema){let m=h.name,x=c.detail.value[m]??(h.selector.select?.multiple?[]:p[m]);JSON.stringify(x)!==JSON.stringify(p[m])&&(u[m]=x)}Object.keys(u).length&&this._emit(u)}),this._form=t;let n=document.createElement("label"),i=document.createElement("span"),a=document.createElement("input");a.type="password",a.autocomplete="new-password",a.inputMode="numeric",a.addEventListener("input",()=>this._updateCode()),n.append(i,a);let r=document.createElement("button");r.type="button",r.addEventListener("click",()=>{if(!/^[0-9]+$/.test(a.value))return;let c=ht(a.value);a.value="",this._emit({code_hash:c})});let o=document.createElement("span");o.setAttribute("role","status");let s=document.createElement("div");s.append(n,r,o);let l=document.createElement("style");l.textContent=":host{display:block}div{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:end}div[hidden]{display:none}label{display:grid;gap:4px}input,button{box-sizing:border-box;min-height:44px;border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;color:var(--primary-text-color);background:var(--secondary-background-color);font:inherit}input{width:100%}button{cursor:pointer}button:disabled{opacity:.55}span[role=status]{grid-column:1/-1;color:var(--secondary-text-color);font-size:.875em}",this.shadowRoot.append(l,t,s),Object.assign(this,{_controls:s,_input:a,_inputLabel:i,_save:r,_status:o})}_emit(t){this._value=vs(this._value,t),this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._value},bubbles:!0,composed:!0}))}_loadUsers(){let t=this._hass,n=t.user?.id;if(this._connection===t.connection&&this._user===n&&this._admin===t.user?.is_admin||(this._connection=t.connection,this._user=n,this._admin=t.user?.is_admin,this._users=[],!this._admin||!t.callWS))return;let i=t.connection;t.callWS({type:"config/auth/list"}).then(a=>{this._connection!==i||this._user!==n||!this._admin||(this._users=a.filter(r=>r.is_active!==!1&&!r.system_generated).map(r=>({value:r.id,label:r.name||r.id})),this._render())}).catch(()=>{})}_updateCode(){let t=!!(this._value?.code_hash||this._value?.code!=null),n=this._input.value;this._save.disabled=!/^[0-9]+$/.test(n),this._save.textContent=t?this._words.replace:this._words.save,this._status.textContent=n&&this._save.disabled?this._words.invalid:t?this._words.present:this._words.missing}_render(){if(!this.isConnected||!this._hass)return;this._form||this._build();let t=this._form,n=this._value||{},i=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",a=this._words=xs[i],r=!!this._value&&n.enabled!==!1,o=[{name:"enabled",label:a.enabled,selector:{boolean:{}}}],s={enabled:r};if(r){this._loadUsers();let c=n.scope==="sub_buttons"?"sub_buttons":"card";if(o.push({name:"scope",label:a.scope,selector:{select:{options:[{value:"card",label:a.card},{value:"sub_buttons",label:a.buttons}]}}}),s.scope=c,c==="sub_buttons"){let h=this._cardConfig||{},m=h.sub_buttons??h.items,b=(Array.isArray(m)?m:[...m?.main||[],...m?.bottom||[]]).flatMap(f=>f?.buttons??f?.group??[f]).map((f,y)=>{let w=typeof f=="string"?f:f?.entity,E=f?.name||this._hass.states?.[w]?.attributes?.friendly_name||w||a.button;return{value:String(y+1),label:y+1+" · "+E}});s.sub_buttons=Ga(n.sub_buttons),o.push({name:"sub_buttons",label:a.sub_buttons,selector:{select:{multiple:!0,custom_value:!0,options:Ja(b,s.sub_buttons)}}})}let u=this._hass.user,p=this._users?.length?this._users:u?.id?[{value:u.id,label:u.name||u.id}]:[];s.users=Ga(n.users),o.push({name:"users",label:a.users,selector:{select:{multiple:!0,custom_value:!0,options:Ja(p,s.users)}}})}let l=JSON.stringify(o);l!==this._signature&&(this._signature=l,t.schema=o),$e(t,s),t.hass=this._hass,this._controls.hidden=!r,r||(this._input.value=""),this._inputLabel.textContent=a.code,this._updateCode()}};customElements.get("signature-pin-editor")||customElements.define("signature-pin-editor",li);var ws={en:{enabled:"Enable reactions",rule_enabled:"Enable rule",users:"Home Assistant accounts (empty for everyone)",name:"Rule name",trigger:"Trigger",template:"Jinja template",event:"Home Assistant event (administrators)",idle:"Inactivity",event_type:"Event type",event_data:"Event data filter",seconds:"Seconds without interaction",action:"Action",on_change:"Trigger on every change of value",fire_on_load:"Trigger on the first active result",delay:"Delay before the action",return_after:"Return after",return_on_false:"Return when the template becomes inactive",return_mode:"Return destination",previous:"Previous page",custom:"Custom action",return_action:"Return action",add:"Add a rule",remove:"Remove",up:"Move up",down:"Move down",rule:"Rule"},fr:{enabled:"Activer les réactions",rule_enabled:"Activer la règle",users:"Comptes Home Assistant (vide pour tout le monde)",name:"Nom de la règle",trigger:"Déclencheur",template:"Expression Jinja",event:"Événement Home Assistant (administrateurs)",idle:"Inactivité",event_type:"Nom de l’événement",event_data:"Filtre des données de l’événement",seconds:"Secondes sans interaction",action:"Action",on_change:"Déclencher à chaque nouvelle valeur",fire_on_load:"Déclencher dès le premier résultat actif",delay:"Délai avant l’action",return_after:"Revenir après",return_on_false:"Revenir lorsque le template devient inactif",return_mode:"Destination du retour",previous:"Page précédente",custom:"Action personnalisée",return_action:"Action de retour",add:"Ajouter une règle",remove:"Supprimer",up:"Monter",down:"Descendre",rule:"Règle"}},ui=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function ve(e,t,n){return{name:e,label:t,selector:n}}var Xa=e=>({select:{options:e}}),Ya={ui_action:{default_action:"none"}},ci=e=>({number:{min:e,max:86400,mode:"box",unit_of_measurement:"s"}});function tr(e,t,n){let i=new Map(t.map(a=>[a.value,a]));for(let a of Array.isArray(n)?n:[])i.has(a)||i.set(a,{value:a,label:a});return ve("users",e.users,{select:{multiple:!0,custom_value:!0,options:[...i.values()]}})}function _s(e,t,n){let i=[ve("enabled",t.rule_enabled,{boolean:{}}),ve("name",t.name,{text:{}}),tr(t,n,e.users),ve("trigger",t.trigger,Xa(["template","event","idle"].map(a=>({value:a,label:t[a]}))))];return e.trigger==="template"&&i.push(ve("template",t.template,{template:{}}),ve("on_change",t.on_change,{boolean:{}}),ve("fire_on_load",t.fire_on_load,{boolean:{}})),e.trigger==="event"&&i.push(ve("event_type",t.event_type,{text:{}}),ve("event_data",t.event_data,{object:{}})),e.trigger==="idle"&&i.push(ve("seconds",t.seconds,ci(1))),i.push(ve("action",t.action,Ya),ve("delay",t.delay,ci(0)),ve("return_after",t.return_after,ci(0))),e.trigger==="template"&&i.push(ve("return_on_false",t.return_on_false,{boolean:{}})),(Number(e.return_after)>0||e.return_on_false||e.return_action||e.return_mode==="action")&&(i.push(ve("return_mode",t.return_mode,Xa([{value:"previous",label:t.previous},{value:"action",label:t.custom}]))),nr(e)==="action"&&i.push(ve("return_action",t.return_action,Ya))),i}function nr(e){return e.return_mode==="previous"?"previous":e.return_mode==="action"||e.return_action?"action":"previous"}function Za(e,t,n,i){ui(e.schema,n)||(e.schema=n);let a={};for(let{name:r}of n)i[r]!==void 0&&(a[r]=i[r]);$e(e,a),e.hass=t}function Qa(e){let t=document.createElement("ha-form");return t.computeLabel=n=>n.label,t.addEventListener("value-changed",n=>{if(n.stopPropagation(),n.target!==t||!n.detail?.value)return;let i={},a=pt(t);for(let{name:r}of t.schema){let o=n.detail.value[r];ui(o,a[r])||(i[r]=o)}Object.keys(i).length&&e(i)}),t}function er(e,t){let n={...e};for(let[i,a]of Object.entries(t))a===void 0||a===""||a===null?delete n[i]:n[i]=a;return n}var di=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._accounts=[]}set value(t){this._value=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}_emit(t){ui(this._value,t)||(this._value=t,this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t},bubbles:!0,composed:!0})))}_rules(){return Array.isArray(this._value?.rules)?this._value.rules:[]}_updateRules(t){this._emit({...this._value,rules:t})}_build(){let t=document.createElement("style");t.textContent=":host{display:block}details{margin:8px 0;padding:8px;border:1px solid var(--divider-color,#888);border-radius:8px}summary{cursor:pointer;min-height:32px;line-height:32px}button{cursor:pointer;font:inherit;color:var(--primary-text-color);background:var(--secondary-background-color);border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;min-height:40px}button:disabled{opacity:.5}.actions{display:flex;flex-wrap:wrap;gap:4px;margin-block:8px}",this._global=Qa(n=>this._emit(er(this._value,n))),this._list=document.createElement("div"),this._add=document.createElement("button"),this._add.type="button",this._add.addEventListener("click",()=>{this._updateRules([...this._rules(),{trigger:"template",template:"{{ false }}",action:{action:"none"}}]),this._rows.at(-1).row.open=!0}),this.shadowRoot.append(t,this._global,this._list,this._add)}_createRow(){let t=document.createElement("details"),n=document.createElement("summary"),i={row:t,summary:n};i.form=Qa(r=>{let o=[...this._rules()],s=this._rows.indexOf(i);s<0||(o[s]=er(o[s],r),this._updateRules(o))});let a=document.createElement("div");a.className="actions";for(let r of["up","down","remove"]){let o=document.createElement("button");o.type="button",o.addEventListener("click",()=>{let s=[...this._rules()],l=this._rows.indexOf(i);if(l<0)return;let c=l+(r==="up"?-1:1);r==="remove"?s.splice(l,1):c>=0&&c<s.length&&([s[l],s[c]]=[s[c],s[l]]),this._updateRules(s),r!=="remove"&&(i.row.open=!1,this._rows[c].row.open=!0,this._rows[c].summary.focus())}),a.append(o),i[r]=o}t.append(n,i.form,a),this._list.append(t),this._rows.push(i)}_loadAccounts(){let{user:t,connection:n,callWS:i}=this._hass;this._identity===t?.id&&this._admin===t?.is_admin&&this._connection===n||(Object.assign(this,{_identity:t?.id,_admin:t?.is_admin,_connection:n}),this._accounts=t?.id?[{value:t.id,label:t.name||t.id}]:[],!(!t?.is_admin||!i)&&this._hass.callWS({type:"config/auth/list"}).then(a=>{this._identity!==t.id||this._connection!==n||!this._admin||(this._accounts=a.filter(r=>r.is_active!==!1&&!r.system_generated).map(r=>({value:r.id,label:r.name||r.id})),this._render())}).catch(()=>{}))}_render(){if(!this.isConnected||!this._hass)return;this._global||this._build();let t=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=ws[t],i=!!this._value&&this._value.enabled!==!1,a=[ve("enabled",n.enabled,{boolean:{}})];if(i&&(this._loadAccounts(),a.push(tr(n,this._accounts,this._value.users))),Za(this._global,this._hass,a,{...this._value,enabled:i}),this._list.hidden=this._add.hidden=!i,this._add.textContent=n.add,!i)return;let r=this._rules();for(;this._rows.length<r.length;)this._createRow();for(;this._rows.length>r.length;)this._rows.pop().row.remove();r.forEach((o,s)=>{let l=o||{},c=this._rows[s];c.summary.textContent=l.name||n.rule+" "+(s+1)+(l.trigger?" · "+(n[l.trigger]||l.trigger):"");for(let u of["up","down","remove"])c[u].textContent=n[u];c.up.disabled=s===0,c.down.disabled=s===r.length-1,Za(c.form,this._hass,_s(l,n,this._accounts),{...l,enabled:l.enabled!==!1,return_mode:nr(l)})})}};customElements.get("signature-reactions-editor")||customElements.define("signature-reactions-editor",di);var ir=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),fi=e=>!!(e&&typeof e=="object"&&!Array.isArray(e)),mn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),ks=(e,t)=>Object.hasOwn(e??{},t),pi=e=>e==null||e==="",gi={text:{}},bi={entity:{}},zt={boolean:{}},mi={ui_action:{}},Ze=(e,t,n=1)=>({number:{mode:"box",...e==null?{}:{min:e},...t==null?{}:{max:t},step:n}}),un=(e,t=!1)=>({choices:e,multiple:t}),ie=(e,t,n,i=gi,a={})=>({name:e,fr:t,en:n,selector:i,...a});function pn(e,t,n,i,a){return{id:e,fr:t,en:n,scope:i,fields:a}}var hi=[],As=[["Haut gauche","Top left"],["Milieu gauche","Middle left"],["Bas gauche","Bottom left"],["Haut droite","Top right"],["Milieu droite","Middle right"],["Bas droite","Bottom right"]],Ss=[ie("enabled","Afficher cet emplacement","Show this slot",zt,{kind:"slot_enabled"}),ie("name","Nom","Name"),ie("icon","Icône","Icon",{icon:{}}),ie("color","Couleur","Color"),ie("primary_entity","Entité principale","Primary entity",bi,{key:"primary",kind:"entity_src"}),ie("primary_text","Valeur principale en texte ou modèle","Primary text or template",gi,{key:"primary",kind:"text_src"}),ie("primary_unit","Unité principale","Primary unit"),ie("primary_precision","Décimales de la valeur principale","Primary decimals",Ze(0,6)),ie("secondary_entity","Entité secondaire","Secondary entity",bi,{key:"secondary",kind:"entity_src"}),ie("secondary_text","Valeur secondaire en texte ou modèle","Secondary text or template",gi,{key:"secondary",kind:"text_src"}),ie("invert_flow","Inverser le sens du flux","Reverse flow direction",zt,{fallback:!1}),ie("animate","Animer les flèches","Animate arrows",zt,{fallback:!0}),ie("deadband","Seuil minimal d’animation","Animation deadband",Ze(0,null,"any")),ie("tap_action","Appui sur le bloc","Slot tap action",mi),ie("primary_tap_action","Appui sur la valeur principale","Primary tap action",mi),ie("secondary_tap_action","Appui sur la valeur secondaire","Secondary tap action",mi)];function Cs(e){switch(e){case"flow":return[pn("main","","",hi,[ie("height","Hauteur à trois rangées (px)","Three-row height (px)",Ze(280,600))]),...As.map(([t,n],i)=>pn("slot"+(i+1),i+1+" · "+t,i+1+" · "+n,["slots",String(i+1)],Ss))];case"weather":return[pn("main","","",hi,[ie("presentation","Présentation météo","Forecast display",un([["strip","Bandeau tablette","Tablet strip"],["ribbon","Ruban de prévisions","Forecast ribbon"],["ranges","Plages de température","Temperature ranges"],["summary","Synthèse","Summary"]]),{fallback:"strip"}),ie("forecast_type","Période","Forecast type",un([["auto","Automatique","Automatic"],["daily","Jours","Daily"],["hourly","Heures","Hourly"],["twice_daily","Jour et nuit","Day and night"]]),{auto:"auto"}),ie("count","Nombre de prévisions","Number of forecasts",Ze(1,12)),ie("precision","Décimales des prévisions","Forecast decimals",Ze(0,1)),ie("strip_height","Hauteur du bandeau (px)","Strip height (px)",Ze(40,140),{when:t=>(t.presentation??"strip")==="strip"}),ie("message_entity","Entité du message (facultatif)","Message entity (optional)",{entity:{domain:["input_text","text","sensor"]}},{when:t=>(t.presentation??"strip")==="strip"}),ie("show_current","Conditions actuelles","Current conditions",un([["auto","Automatique","Automatic"],["yes","Afficher","Show"],["no","Masquer","Hide"]]),{kind:"tri",when:t=>(t.presentation??"strip")!=="strip"}),ie("show_details","Afficher le détail sélectionné","Show selected forecast detail",zt,{fallback:!0,when:t=>(t.presentation??"strip")!=="strip"})])];case"wind_rose":return[pn("main","","",hi,[ie("speed_entity","Entité de vitesse du vent","Wind speed entity",bi),ie("hours","Période initiale","Initial period",un([["1","1 heure","1 hour"],["24","1 jour","1 day"],["168","1 semaine","1 week"]]),{kind:"numeric_choice",fallback:24}),ie("show_period_buttons","Afficher les boutons de période","Show period buttons",zt,{fallback:!0}),ie("max_size","Diamètre maximal (px)","Maximum diameter (px)",Ze(120,720))])];default:return[]}}function ar(e,t){return t.reduce((n,i)=>n?.[i],e)}function rr(e,t){return ar(e,t)??{}}function or(e,t,n){if(!t.length)return n;let[i,...a]=t,r=or(e?.[i],a,n),o=Array.isArray(e)||typeof i=="number"?[...Array.isArray(e)?e:[]]:{...e};return r===void 0&&!Array.isArray(o)?delete o[i]:o[i]=r,o}function Es(e,t,n){let i=e[t.key??t.name];switch(t.kind){case"slot_enabled":return n&&i!==!1;case"tri":return i===void 0?"auto":i?"yes":"no";case"entity_src":return mn(i)?i:void 0;case"text_src":return mn(i)?void 0:i;case"numeric_choice":return String(i??t.fallback);default:return i??t.auto??t.fallback}}function sr(e,t){let n={},i=rr(e,t.scope);for(let a of t.fields){if(a.when&&!a.when(e))continue;let r=Es(i,a,ar(e,t.scope)!=null);r!==void 0&&(n[a.name]=r)}return n}function zs(e,t,n){let i=sr(e,t),a={...rr(e,t.scope)},r=!1;for(let s of t.fields){if(s.when&&!s.when(e))continue;let l=s.key??s.name,c=n[s.name];if(ir(i[s.name],c)||!ks(n,s.name)&&(s.fallback!==void 0||s.auto||["tri","slot_enabled"].includes(s.kind)))continue;let u=c;s.kind==="tri"?u=c==="yes"?!0:c==="no"?!1:void 0:s.kind==="numeric_choice"?u=pi(c)?void 0:Number(c):s.auto&&c===s.auto&&(u=void 0),s.kind==="entity_src"&&!mn(u)&&(u=void 0),!(s.kind==="text_src"&&pi(u)&&mn(a[l]))&&(pi(u)?delete a[l]:a[l]=u,r=!0)}if(!r)return e;fi(a)&&!Object.keys(a).length&&(a=void 0);let o=or(e,t.scope,a);return t.scope.length&&fi(o[t.scope[0]])&&!Object.keys(o[t.scope[0]]).length&&delete o[t.scope[0]],ir(e,o)?e:o}var Ms=":host { display:block } details { margin:6px 0; border:1px solid var(--divider-color); border-radius:12px; padding:0 12px } summary { min-height:42px; display:list-item; align-content:center; cursor:pointer; font:inherit } ha-form { display:block; margin:4px 0 10px } summary:focus-visible { outline:2px solid var(--primary-color) }";function Ls(e,t){let n=e.selector;return n.choices&&(n={select:{mode:"dropdown",multiple:n.multiple,options:n.choices.map(([i,a,r])=>({value:i,label:t==="fr"?a:r}))}}),{name:e.name,label:e[t],selector:n}}var yi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._value=t,this.render()}get value(){return this._value}set hass(t){this._hass=t,this.render()}connectedCallback(){this.render()}render(){if(!this.isConnected||!this._hass||!this._value)return;let t=(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=ye(this._value);if(this.layout!==n||this.language!==t){this.layout=n,this.language=t,this.groups=[];let i=document.createElement("style");i.textContent=Ms,this.shadowRoot.replaceChildren(i);for(let a of Cs(n))this.addSection(a)}for(let i of this.groups)this.refreshSection(i)}addSection(t){let n=this.shadowRoot,i={sec:t};if(t.id!=="main"){n=document.createElement("details");let a=document.createElement("summary");a.textContent=t[this.language],n.append(a),this.shadowRoot.append(n),n.addEventListener("toggle",()=>this.refreshSection(i)),i.details=n}i.parent=n,this.groups.push(i)}refreshSection(t){let{sec:n,parent:i,details:a}=t;if(a&&!a.open)return;if(!t.form){let c=document.createElement("ha-form");c.computeLabel=u=>u.label,c.addEventListener("value-changed",u=>{if(u.target!==c||(u.stopPropagation(),!fi(u.detail?.value)))return;let p=zs(this._value,n,u.detail.value);p!==this._value&&(this._value=p,this.render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:p},bubbles:!0,composed:!0})))}),i.append(c),t.form=c}let r=t.form,o=n.fields.filter(c=>!c.when||c.when(this._value)),s=o.map(c=>c.name).join("|");s!==t.schemaKey&&(r.schema=o.map(c=>Ls(c,this.language)),t.schemaKey=s);let l=sr(this._value,n);r.hass=this._hass,$e(r,l)}};customElements.get("signature-data-editor")||customElements.define("signature-data-editor",yi);var Ue=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),Qe=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),fn=e=>typeof e=="string"&&/\{[{%#]/.test(e);function xi(e,t,n){return typeof e.name=="string"&&e.name.trim()&&!fn(e.name)?e.name:t.states?.[e.entity]?.attributes.friendly_name||e.entity||n}var gn=e=>typeof e=="string"&&/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(e),cr=["off","idle","standby","unknown","unavailable"],Ns=[{condition:"state",state_not:cr}];function ki(e){return e?.length?Ue(e,Ns)?"active":Ue(e,[{condition:"state",state:"on"}])?"on":Ue(e,[{condition:"state",state:"playing"}])?"playing":"custom":"always"}function dr(e){return e.illustration!==void 0?"illustration":"image"}function bn(e,t){switch(t){case"alert_badge":return e.alert_manager!==!1&&e.alert_manager?.show_badge!==!1;case"image_url":{let n=e[dr(e)];return Qe(n)?n.image:n}case"secondary_text":return Qe(e.secondary)?e.secondary.text:gn(e.secondary)?void 0:e.secondary;case"secondary_entity":return gn(e.secondary)?e.secondary:e.secondary?.entity;case"destination_mode":return e.tap_action&&e.tap_action.action!=="navigate"?"action":"navigate";case"path":return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0;case"temperature_entity":case"humidity_entity":return za(e,t);case"show_state":return e.show_state??(ut(e)?!0:void 0);case"variant":return e.variant??(ye(e)==="header"?"page":"classic");case"media_layout":return e.media_layout??"classic";case"mode":return e.mode??"light";case"threshold_background":return e.background!==!1;case"transition":return e.transition??"smooth";case"header_buttons":return e[t]??"standard";case"control_layout":case"sub_button_layout":return e[t]??"inline";case"art_align":case"light_reading":return e[t]??"default";case"visibility_preset":return ki(e.visibility);case"square_mode":return e.controls==="measure"?"measure":"default";case"controls":return e.controls===!1?"none":e.controls??"auto";case"type":case"compact_mode":return e[t]??"default";case"value_style":return e[t]??"text";case"control":return e[t]??"auto";default:return e[t]}}function Te(e,t,n){n==null||n===""?delete e[t]:e[t]=n}function Ts(e,t,n){if(Ue(bn(e,t),n))return e;let i={...e};switch(t){case"alert_badge":{n===!0&&e.alert_manager===!1?delete i.alert_manager:i.alert_manager={...Qe(e.alert_manager)?e.alert_manager:{},show_badge:n};break}case"image_url":{let a=dr(e);Qe(e[a])?(i[a]={...e[a]},Te(i[a],"image",n)):Te(i,a,n);break}case"destination_mode":n==="action"?i.tap_action={action:"more-info"}:delete i.tap_action;break;case"path":n?i.tap_action={...e.tap_action,action:"navigate",navigation_path:n}:delete i.tap_action;break;case"secondary_entity":case"secondary_text":{if(!Qe(e.secondary)&&t==="secondary_text"&&!gn(e.secondary))Te(i,"secondary",n);else{let a=Qe(e.secondary)?{...e.secondary}:{};gn(e.secondary)?a.entity=e.secondary:e.secondary!=null&&!Qe(e.secondary)&&(a.text=e.secondary),Te(a,t.slice(10),n),Object.keys(a).length?i.secondary=a:delete i.secondary}break}case"temperature_entity":case"humidity_entity":{let a=e.sub_buttons??[],r=a.findIndex(s=>ut(s)===t),o=r<0?{css_class:t==="temperature_entity"?"room-temperature":"room-humidity"}:{...a[r]};Te(o,"entity",n),i.sub_buttons=[...a],r>=0?i.sub_buttons[r]=o:n&&i.sub_buttons.push(o);break}case"threshold_background":Te(i,"background",n===!1?!1:void 0);break;case"controls":Te(i,t,n==="auto"?void 0:n==="none"?!1:n);break;case"square_mode":Te(i,"controls",n==="measure"?"measure":void 0);break;case"visibility_preset":n==="always"?delete i.visibility:n==="active"?i.visibility=[{condition:"state",state_not:[...cr]}]:(n==="on"||n==="playing")&&(i.visibility=[{condition:"state",state:n}]);break;default:Te(i,t,n)}return i}var Ke={...$a,destination_mode:["Comportement du bouton","Button behavior"],presentation:["Présentation","Presentation"],entity:["Entité","Entity"],automation_entity:["Entité du mode automatique","Automatic mode entity"],name:["Nom","Name"],icon:["Icône","Icon"],alert_badge:["Afficher le badge d’alerte","Show alert badge"],hide_empty:["Masquer le carrousel vide","Hide empty carousel"],secondary_text:["Texte secondaire personnalisé","Custom secondary text"],secondary_entity:["Entité secondaire","Secondary entity"],image_url:["URL de l’illustration","Artwork URL"],compact_mode:["Disposition","Arrangement"],controls:["Commandes","Controls"],value_style:["Style de la valeur","Value style"],square_mode:["Disposition","Arrangement"],auto_height:["Hauteur automatique","Automatic height"],color:["Couleur","Color"],control:["Bouton dans la tuile","Inline button"],activity_visibility:["Visibilité","Visibility"],attribute:["Attribut (facultatif)","Attribute (optional)"],visibility_preset:["Afficher cette activité","Show this activity"],type:["Type de sous-bouton","Sub-button type"],show_state:["Afficher l’état","Show state"],tap_action:["Appui","Tap"],hold_action:["Appui long","Hold"],double_tap_action:["Double appui","Double tap"],actions:["Actions","Actions"],appearance:["Apparence","Appearance"],items:["Activités","Activities"],sub_buttons:["Sous-boutons","Sub-buttons"],addItem:["Ajouter une activité","Add activity"],addSub:["Ajouter un sous-bouton","Add sub-button"],newItem:["Nouvelle activité","New activity"],newSub:["Nouveau sous-bouton","New sub-button"],remove:["Supprimer","Remove"],up:["Monter","Move up"],down:["Descendre","Move down"]},ur={...Ka,destination_mode:[["navigate","Ouvrir une destination","Open a destination"],["action","Exécuter une action","Perform an action"]],controls:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["toggle","Interrupteur","Switch"],["number","Nombre","Number"],["cover","Volet","Cover"],["climate","Thermostat","Thermostat"],["humidity","Consigne d’humidité","Target humidity"],["media","Lecteur multimédia","Media player"],["select","Liste","Select"]],compact_mode:[["default","Standard","Standard"],["value","Valeur en grand","Large value"]],value_style:[["text","Texte","Text"],["button","Bouton","Button"]],square_mode:[["default","Standard","Standard"],["measure","Mesure","Measurement"]],control:[["auto","Automatique","Automatic"],["none","Aucune","None"],["power","Marche / arrêt","Power"],["play_pause","Lecture / pause","Play / pause"],["volume","Volume","Volume"]],visibility_preset:[["always","Toujours","Always"],["active","Quand elle est active","When active"],["on","Quand elle est allumée","When on"],["playing","Pendant la lecture","While playing"]],type:[["default","Standard","Standard"],["switch","Interrupteur","Switch"]]};function vi(e,t,n){let i=Da[e],a=n??ur[e]??i?.options,r;return a?r={select:{mode:"dropdown",options:a.map(([o,s,l])=>({value:o,label:t?l:s}))}}:i?.selector?r=i.selector:e==="text"?r={text:{multiline:!0}}:e==="path"?r={navigation:{}}:e==="entity"||e.endsWith("_entity")?r={entity:{}}:e==="room_control_columns"?r={number:{mode:"box",min:1,max:6,step:1}}:["information","palette"].includes(e)?r={object:{}}:e==="icon"?r={icon:{}}:["alert_badge","hide_empty","auto_height","show_state","media_progress"].includes(e)?r={boolean:{}}:e.endsWith("_action")?r={ui_action:{}}:r={text:{}},{name:e,label:Ke[e]?.[t]??(t?i?.en:i?.fr)??e,selector:r}}var wi=e=>typeof e=="string"?{entity:e}:e||{},ft=["tap_action","hold_action","double_tap_action"],Ps=new Set(["show_background","hover","value_background","enabled"]);function lr(e,t){let n=bn(e,t);if(n!==void 0)return n;let i=ye(e);return t==="show_name"?i?!0:!!e.name:t==="show_icon"?i==="square"?!(e.illustration||e.image):void 0:t==="show_state"&&["compact","square","panel"].includes(i)||Ps.has(t)?!0:void 0}var hn;function js(){return customElements.get("ha-form")?Promise.resolve():(hn||(hn=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement(),!customElements.get("ha-form"))throw new Error("Home Assistant form unavailable")})().finally(()=>{hn=void 0})),hn)}var _i;function Is(){return customElements.get("ha-card-conditions-editor")?Promise.resolve():(_i??=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"conditional",conditions:[],card:{type:"markdown",content:""}})).constructor.getConfigElement(),!customElements.get("ha-card-conditions-editor"))throw new Error("Conditions editor unavailable")})().finally(()=>{_i=void 0}),_i)}var Ai=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._forms=[]}setConfig(t){Ue(this._config,t)||(this._draft=void 0,this._rangeDraft=void 0),this._config=t,this._render()}set hass(t){let n=(t?.language||t?.locale?.language||"en").startsWith("fr")?0:1;if(this._hass=t,n!==this._language&&(this._structure=void 0),this._language=n,!this._structure)this._render();else{for(let{form:i}of this._forms)i.hass=t;this._custom?.forEach(({element:i})=>{i.hass=t}),this._conditionEditors?.forEach(({editor:i})=>{i.hass=t})}}connectedCallback(){this._loadError=!1,this._render()}_loadForm(){this._loading||this._loadError||(this._loading=!0,js().then(()=>{this._loading=!1,this._render()},()=>{if(this._loading=!1,this._loadError=!0,!this.isConnected)return;let t=document.createElement("p");t.setAttribute("role","alert"),t.textContent=this._language?"The Home Assistant form could not be loaded.":"Le formulaire Home Assistant n’a pas pu être chargé.",this.shadowRoot.replaceChildren(t),this._button(this.shadowRoot,this._language?"Retry":"Réessayer",()=>{this._loadError=!1,this._render()})}))}_emit(t){Ue(this._config,t)||(this._config=t,this._render(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0})))}_details(t,n,i){let a=document.createElement("details");a.dataset.key=i,a.open=this._open.has(i);let r=document.createElement("summary");return r.textContent=n,a.append(r),t.append(a),a}_form(t,n,i,a,r={}){let o=document.createElement("ha-form");o.hass=this._hass,o.schema=n.map(c=>Array.isArray(c)?vi(c[0],this._language,c[1]):vi(c,this._language));let s=i(),l=vt[ye(s)];for(let c of o.schema)c.name==="entity"&&l&&(c.selector={entity:{filter:[{domain:l}]}}),c.selector.icon&&fn(s[c.name])&&(c.selector={text:{multiline:!0}});o.computeLabel=c=>r[c.name]??c.label,o.addEventListener("value-changed",c=>{if(c.stopPropagation(),c.target!==o||!c.detail?.value)return;let u=i(),p=u;for(let{name:h}of o.schema){let m=lr(u,h),x=c.detail.value[h];x===void 0&&(m===void 0||!Object.hasOwn(pt(o),h))||m==null&&(x===""||x===!1)||Ue(m,x)||(p=Ts(p,h,x))}p!==u&&a(p)}),this._forms.push({form:o,read:i}),t.append(o)}_nested(t,n,i,a,r,o){let s=this._details(t,vi(n,this._language).label,i+n),l=()=>a()[n]||{},c=u=>{let p={...a()};Te(p,n,Object.keys(u).length?u:void 0),r(p)};if(n==="range"){let u=()=>this._rangeDraft??l();this._form(s,o,u,p=>{let h=!!p.entity;try{jt({...a(),range:p})}catch{h=!1}h?(this._rangeDraft=void 0,c(p)):(this._rangeDraft=p,this._render())}),this._button(s,Ke.remove[this._language],()=>{this._rangeDraft=void 0,c({}),this._render()})}else this._form(s,o,l,c);return{group:s,get:l,update:c}}_thresholds(t,n,i,a){let{group:r,get:o,update:s}=this._nested(t,"color_thresholds",n,i,a,["enabled","entity","transition","threshold_background"]),l=()=>Array.isArray(o().values)?o().values:[],c=u=>{this._structure=void 0,s({...o(),values:u})};for(let[u,p]of l().entries()){let h=this._details(r,String(p.value??u+1),n+"threshold"+u);this._form(h,["value","color"],()=>l()[u],m=>s({...o(),values:l().map((x,b)=>b===u?m:x)})),this._button(h,Ke.remove[this._language],()=>c(l().filter((m,x)=>x!==u)),{icon:"mdi:delete-outline"})}this._button(r,this._language?"Add threshold":"Ajouter un seuil",()=>{let u=l().length;c([...l(),{}]);let p=this.shadowRoot.querySelector('details[data-key="'+n+"threshold"+u+'"]');p&&(p.open=!0)})}_button(t,n,i,{icon:a,disabled:r}={}){let o=document.createElement("button");if(o.type="button",o.disabled=!!r,o.title=n,a){o.setAttribute("aria-label",n);let s=document.createElement("ha-icon");s.icon=a,o.append(s)}else o.textContent=n;o.addEventListener("click",i),t.append(o)}_roomMeasurements(t,n,i,a){let r=o=>Ke[o][this._language];for(let o of["temperature_entity","humidity_entity"]){let s=this._details(t,r(o),o);this._form(s,[o],n,i,{[o]:this._language?"Sensor":"Capteur"});let l=[...a].filter(([,c])=>c===o);for(let[c]of l){let u=()=>wi(this._config.sub_buttons[c]),p=u(),h=l.length===1?s:this._details(s,xi(p,this._hass,r(o)),o+c),m=x=>{let b=[...this._config.sub_buttons];b[c]=x,i({...this._config,sub_buttons:b})};this._form(h,["show_state","icon"],u,m),this._form(this._details(h,r("actions"),o+c+"actions"),ft,u,m)}}}_visibility(t,n,i,a,r=!1){let o=this._details(t,Ke.activity_visibility[this._language],n+"visibility");r&&ki(i().visibility)!=="custom"&&this._form(o,["visibility_preset"],i,a);let s=!1,l=async()=>{if(!o.open||s)return;s=!0;try{await Is()}catch{if(o.isConnected){let u=document.createElement("p");u.textContent=this._language?"The conditions editor is unavailable.":"L’éditeur de conditions est indisponible.",o.append(u)}return}if(!o.isConnected)return;let c=document.createElement("ha-card-conditions-editor");c.addEventListener("value-changed",u=>{if(u.target!==c||!Array.isArray(u.detail?.value))return;u.stopPropagation();let p={...i()},h=p.visibility,m=[...u.detail.value];for(let[x,b]of(Array.isArray(h)?h:[h]).entries())b?.condition==="template"&&m.splice(x,0,b);Te(p,"visibility",m.length?m:void 0),a(p)}),o.append(c),this._conditionEditors.push({editor:c,read:i}),this._refreshConditions()};o.addEventListener("toggle",l),l()}_refreshConditions(){for(let{editor:t,read:n}of this._conditionEditors??[]){t.hass=this._hass;let i=n().visibility??n().conditions,a=(Array.isArray(i)?i:i?[i]:[]).filter(r=>r?.condition!=="template");Ue(t.conditions,a)||(t.conditions=structuredClone(a))}}_list(t,n,i){let a=n==="items"&&ye(this._config)==="navigation",r=n==="items"&&!a,o=this._config[n]||[];if(!Array.isArray(o))return;let s=h=>Ke[h][this._language],l=document.createElement("section"),c=document.createElement("h3");c.textContent=s(a?"links":n),l.append(c),t.append(l);let u=r&&this._draft,p=Array.from({length:o.length+ +!!u},(h,m)=>m).filter(h=>!i.has(h));for(let[h,m]of p.entries()){let x=m>=o.length,b=()=>wi(x?this._draft:this._config[n]?.[m]),f=b(),y=s(a?"newLink":r?"newItem":"newSub"),w=this._details(l,xi(f,this._hass,y),n+m);w.firstElementChild.dataset.row=String(m),x&&(w.open=!0);let E=N=>{if(r&&!N.entity){x&&(this._draft=N,this._render());return}let g=[...this._config[n]||[]];g[m]=N,x&&(this._draft=void 0),this._emit({...this._config,[n]:g})},M=ye(this._config),L={compact:[["switch","Interrupteur","Switch"],["mode_badge","Badge de mode","Mode badge"],["select","Liste","Select"]],square:[["switch","Interrupteur","Switch"],["badge","Badge","Badge"]],header:[["metric","Mesure","Reading"],["select","Liste","Select"]],room:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]],panel:[["badge","Badge","Badge"],["command","Commande","Command"],["switch","Interrupteur","Switch"],["select","Liste","Select"]]},S=a?["name","icon","entity","destination_mode",...bn(f,"destination_mode")==="navigate"?["path"]:[]]:r?["entity","name","control","icon","image_url","secondary_text"]:["entity","name",["type",[ur.type[0],...L[M]||[]]],"icon","show_state"];if(this._form(w,S,b,E),r&&this._visibility(w,n+m,b,E,!0),!a&&!r){let N=this._details(w,s("appearance"),n+m+"appearance");this._form(N,["show_name","show_icon","show_background","color","icon_color","background",...["compact","header"].includes(M)?["opacity"]:[],"attribute","precision","fixed_precision","numeric_only",...M==="header"?["badge_start","badge_end","badge_start_color","badge_end_color","feedback_entity","feedback_seconds","feedback_color"]:[],...M==="compact"?["group_name","image_url","width","subtitle","border_color"]:[],...M==="panel"?["active","disabled"]:[]],b,E),this._thresholds(N,n+m,b,E),this._visibility(w,n+m,b,E)}this._form(this._details(w,s("actions"),n+m+"actions"),a&&bn(f,"destination_mode")==="navigate"?ft.slice(1):ft,b,E);let k=document.createElement("div");k.className="tools",w.append(k);let d=N=>{if(x){this._draft=void 0,this._render();return}let g=[...this._config[n]];if(N){let T=p[h+N];[g[m],g[T]]=[g[T],g[m]]}else g.splice(m,1);this._structure=void 0,this._emit({...this._config,[n]:g})};x||(this._button(k,s("up"),()=>d(-1),{icon:"mdi:arrow-up",disabled:h===0}),this._button(k,s("down"),()=>d(1),{icon:"mdi:arrow-down",disabled:h===p.length-1})),this._button(k,s("remove"),()=>d(0),{icon:"mdi:delete-outline"})}this._button(l,s(a?"addLink":r?"addItem":"addSub"),()=>{if(r)this._draft={},this._render();else{let h=[...this._config[n]||[],{}];this._emit({...this._config,[n]:h});let m=this.shadowRoot.querySelector('summary[data-row="'+(h.length-1)+'"]');m&&(m.parentElement.open=!0,m.focus())}},{disabled:!!u})}_component(t,n,i){let a=document.createElement(n);a.addEventListener("value-changed",r=>{if(r.target!==a)return;if(r.stopPropagation(),!i){this._emit(r.detail.value);return}let o={...this._config};Te(o,i,r.detail.value),this._emit(o)}),this._custom.push({element:a,option:i}),t.append(a)}_render(){if(!this._config||!this._hass||!this.isConnected)return;if(!customElements.get("ha-form")){this._loadForm();return}let t=this._config,n=ye(t),i=n==="activities",a=n==="navigation",r=i||a?"items":"sub_buttons",o=["compact","square"].includes(n),s=["weather","wind_rose","flow"].includes(n);i||(this._draft=void 0);let l=t[r],c=new Map;if(n==="room"&&Array.isArray(l))for(let y of Ct(t)){let w=ut(y);w&&c.set(y.index-1,w)}let u=y=>i&&ki(y?.visibility)==="custom",p=Va(n,t),h=["compact","header","panel","thermostat","cover","humidifier"].includes(n)||t.pin!=null,m=["header","navigation"].includes(n)||t.reactions!=null,x=JSON.stringify([this._language,n,t.mode,p,h,m,n==="header"&&!!t.entity,t.media_layout,t.entity?.startsWith("media_player."),t.color_thresholds?.values?.length,fn(t.icon),Array.isArray(l)?l.map((y,w)=>[u(y),a&&!!y?.tap_action&&y.tap_action.action!=="navigate",fn(y?.icon),y?.color_thresholds?.values?.length,c.get(w)]):typeof l,this._draft&&u(this._draft)]),b=()=>this._config,f=y=>this._emit(y);if(this._structure!==x){this._open=new Set([...this.shadowRoot.querySelectorAll("details[open]")].map(k=>k.dataset.key)),this._structure=x,this._forms=[],this._custom=[],this._conditionEditors=[];let y=document.createElement("style");y.textContent=":host{display:block;color:var(--primary-text-color)}ha-form,section,details{display:block;margin-block:8px}details{border:1px solid var(--divider-color);border-radius:12px;padding:8px 12px}summary{cursor:pointer;min-height:32px;line-height:32px}summary[data-row]{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}h3{font-size:1rem;font-weight:600;margin:16px 0 4px}.tools{display:flex;gap:4px;justify-content:flex-end}button{min-height:40px;padding:4px 12px;border:0;border-radius:12px;background:var(--secondary-background-color);color:var(--primary-text-color);font:inherit;cursor:pointer}button:disabled{opacity:.42;cursor:default}button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color)}button ha-icon{--mdc-icon-size:18px}";let w=document.createElement("div");this.shadowRoot.replaceChildren(y,w);let E=k=>Ke[k][this._language];i?this._form(w,["name","hide_empty"],b,f):a||n==="flow"?this._form(w,["name"],b,f):n==="thermostat"?this._form(w,["entity","name","icon","automation_entity"],b,f):n==="cover"?this._form(w,["entity","name","subtitle","icon","automation_entity"],b,f):n==="humidifier"?this._form(w,["entity","name","icon","light_entity"],b,f):["weather","wind_rose"].includes(n)?this._form(w,["entity","name"],b,f):n==="header"&&!t.entity?this._form(w,["name","icon"],b,f):n==="hue"&&t.mode==="scene"?this._form(w,["entity","name"],b,f):this._form(w,["entity","name","icon"],b,f);let M=Ua(n,t);if(M.length&&this._form(w,M,b,f),n==="room"&&this._roomMeasurements(w,b,f,c),s&&this._component(w,"signature-data-editor"),o){let k=n==="square"?["square_mode","auto_height"]:["compact_mode","value_style","controls"];this._form(w,k,b,f)}if(p.length){let k=this._details(w,E("appearance"),"appearance");this._form(k,p.filter(d=>d!=="color_thresholds"),b,f),p.includes("color_thresholds")&&this._thresholds(k,n,b,f)}if(!i&&!a&&this._form(this._details(w,E("actions"),"actions"),n==="panel"?[...ft,"value_tap_action"]:ft,b,f),n==="compact"){let k=this._details(w,E("controls"),"compact-controls");this._form(k,["commands_only","presence_indicators","control_layout","sub_button_layout","sub_button_columns","sub_buttons_position","flat_button_padding"],b,f),this._nested(k,"range",n,b,f,["entity","min","max","step","unit","label","end_value","color"]),this._nested(k,"fill",n,b,f,["enabled","reference_entity","max"]),this._nested(k,"icon_actions",n,b,f,["label",...ft])}let L=this._details(w,this._language?"Alerts":"Alertes","alert-manager");this._form(L,["alert_badge"],b,f),!s&&!["thermostat","cover","humidifier"].includes(n)&&(n!=="hue"||t.mode==="animation")&&this._list(w,r,c);for(let k of[...h?["pin"]:[],...m?["reactions"]:[]]){let d=this._details(w,E(k),k),N=()=>{!d.open||d.children.length>1||(this._component(d,"signature-"+k+"-editor",k),this._refreshCustom())};d.addEventListener("toggle",N),N()}}for(let{form:y,read:w}of this._forms){let E={},M=w();for(let{name:L}of y.schema){let S=lr(M,L);S!==void 0&&(E[L]=S)}$e(y,E)}this._refreshCustom(),this._refreshConditions();for(let y of this.shadowRoot.querySelectorAll("summary[data-row]")){let w=wi(l?.[Number(y.dataset.row)]||this._draft);y.textContent=xi(w,this._hass,Ke[a?"newLink":i?"newItem":"newSub"][this._language]),y.title=y.textContent}}_refreshCustom(){this._custom?.forEach(({element:t,option:n})=>{t.hass=this._hass,n&&(t.cardConfig=this._config),t.value=n?this._config[n]:this._config})}};customElements.get("signature-card-editor")||customElements.define("signature-card-editor",Ai);var pr=`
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
${at}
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

`;var yn=new WeakMap,Si=new WeakMap,mr={action:"none"},hr={action:"more-info"};function Fs(e,t,n,i){let a=Number(e??t);return Number.isFinite(a)?Math.min(i,Math.max(n,a)):t}function Os(e){return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0}function Rs(e,t){let n=new URL(t),i=o=>o.replace(/\/+$/,"")||"/",a=i(n.pathname),r=-1;for(let[o,s]of e.entries()){let l=Os(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===a)return o;r<0&&c.split("/")[1]&&c.split("/")[1]===a.split("/")[1]&&(r=o)}return r}function Ei(e){return((ye(e)==="navigation"?e.items:e.sub_buttons)??[]).filter(Boolean).map(n=>({...n,tap_action:n.tap_action??(n.entity?hr:mr)}))}function Bs(e){let t;for(let n=e;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(t=null),n.localName==="hui-view"&&t===void 0&&(t=n),n.localName==="ha-panel-lovelace")return{panel:n,page:t};return{}}function Ci(e){let{page:t,card:n}=e;if(!t)return;let i=0,a=e.floating?n.getBoundingClientRect().height:0;if(a){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=t.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,a+o+12-l)}let r=Si.get(t);if(!r&&i){let o=v("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",r={spacer:o,bars:new Map},Si.set(t,r)}if(r){if(i?r.bars.set(e,i):r.bars.delete(e),!r.bars.size){r.spacer.remove(),Si.delete(t);return}r.spacer.style.blockSize=Math.max(...r.bars.values())+"px",r.spacer.parentElement!==t&&t.append(r.spacer)}}function fr(e){if(!e.visible)return;let t=Rs(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let a=e.rows[i.index].control;n===t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}}function qs(e){let t=()=>fr(e),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,t);let{panel:i,page:a}=Bs(e.root.host);e.page=a;let r=()=>{if(i){let o=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",o.left+"px"),e.card.style.setProperty("--panel-width",o.width+"px")}Ci(e)};e.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,t);a&&window.removeEventListener("resize",r),e.floating=!1,Ci(e)},i&&(r(),e.observer=new ResizeObserver(r),e.observer.observe(i),a&&(e.observer.observe(e.card),window.addEventListener("resize",r)))}function Ws(e,t,n){let i=v("style");i.textContent=pr;let a=t==="navigation",r=v("ha-card",a?"structure-nav":"structure-header"),o=v(a?"nav":"div",a?"":n,r),s={root:e,card:r,frame:o,rows:[],rules:new Map,layout:t,variant:n};if(!a){let l=v(n==="section"?"h2":"h1","heading",o);s.heading=v("button","",l),s.headingArt=v("span","glyph",s.heading),s.headingText=v("span","label",s.heading),s.headingAlert=v("span","status",s.heading)}return s.group=v("div","group",o),a&&(s.empty=v("span","empty",o)),e.replaceChildren(i,r),yn.set(e,s),a&&qs(s),s}function Ds(e){let t=v("button","item",e.group),n=v("span","glyph",t),i=v("span","caption",t),a=v("span","status",t);return{control:t,art:n,caption:i,badge:a}}function Vs(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=De(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function gr(e,t,n,i){let a=t.states?.[n],r=i.icon??a?.attributes?.icon,o=i.show_icon!==!1&&!!(r||n);e.hidden=!o,o&&((e._icon!==r||e._entity!==n||!e.firstChild)&&(e._icon=r,e._entity=n,e.replaceChildren(r?ne(r):je(t,n,{}))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=a))}function br(e,t,n,i){let a=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],r=a.length&&ce(t,{alert_manager:n},a);e.hidden=!r,!r&&e.firstChild&&e.replaceChildren(),r&&e.replaceChildren(r)}function Hs(e,t,n,i,a){let{hass:r,root:o,config:s}=e,l=n.entity,c=r.states?.[l],u=!i&&/^(input_select|select)\./.test(l)&&n.type==="select";Vs(e,t,u),t.item=n,t.control.dataset.pinIndex=String(a+1);let p=t.selector?.el||t.control;p.dataset.classes=n.css_class||"",n.feedback_color?p.style.setProperty("--feedback-color",J(n.feedback_color)):p.style.removeProperty("--feedback-color");for(let f of["start","end"]){let y=n["badge_"+f];y!==void 0&&String(y).trim()?p.setAttribute("data-badge-"+f,String(y).trim()):p.removeAttribute("data-badge-"+f),p.style.setProperty("--badge-"+f,J(n["badge_"+f+"_color"],"var(--secondary-text-color)"))}if(n.feedback_entity){let f=Date.parse(r.states?.[n.feedback_entity]?.state),y=f+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let w=Number.isFinite(f)&&f<=Date.now()&&y>0;p.toggleAttribute("data-feedback",w),w&&(t.feedbackTimer=setTimeout(()=>p.removeAttribute("data-feedback"),y))}else p.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let h=n.name??c?.attributes?.friendly_name??"",m=n.show_state||n.attribute||u?Ve(r,l,n):"",x=[!i&&(n.show_name===!0||n.show_name!==!1&&n.name)?h:"",m].filter(Boolean).join(" · ");W(t.caption,x),t.caption.hidden=!x;let b=[h||(i?n.tap_action?.navigation_path:l)||"",m].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",b),t.control.title=b,gr(t.art,r,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),u&&t.selector.update(r,l,b),!i){ze(t.art,{...n,show_background:!1},r,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let f=n.color_thresholds?t.art.style.color:J(n.background||n.color,"");p.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:f?`color-mix(in srgb, ${f} 16%, var(--surface))`:"",p.style.opacity=n.opacity==null?"":String(Fs(n.opacity,1,0,1))}u||(ee(t.control,r,o.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),br(t.badge,r,wt(s.alert_manager,n.alert_manager),l)}function $s(e,t){if(e.connection!==e.hass.connection){for(let r of e.rules.values())r.release();e.rules.clear(),e.connection=e.hass.connection}let n=new Map;function i(r,o){if(!r||r.enabled===!1)return;if(!et(r)){if(Array.isArray(r.conditions))for(let u of r.conditions)i(u,o);return}let s=tt(r,o),l=JSON.stringify(s);if(n.set(r,l),e.rules.has(l)||!e.connection?.subscribeMessage)return;let c={active:!0,release(){this.active=!1,this.stop?.()}};e.rules.set(l,c),Promise.resolve(e.connection.subscribeMessage(u=>{!c.active||u.result===c.result||(c.result=u.result,queueMicrotask(()=>{c.active&&e.root.host.isConnected&&yr(e)}))},{type:"subscribe_condition",condition:s})).then(u=>{c.active?c.stop=u:u()}).catch(()=>{})}for(let r of t)if(Array.isArray(r.visibility))for(let o of r.visibility)i(o,r.entity);let a=new Set(n.values());for(let[r,o]of e.rules)a.has(r)||(o.release(),e.rules.delete(r));return n}function yr(e){let{hass:t,config:n,card:i}=e,a=e.layout==="navigation";e.itemsConfig!==n&&(e.items=Ei(n),e.itemsConfig=n);let r=e.items,o=$s(e,r),s=[];for(r.forEach((l,c)=>{let u=e.rows[c]??(e.rows[c]=Ds(e)),p=Ee(t,l.visibility,l.entity,h=>e.rules.get(o.get(h))?.result);p&&Hs(e,u,l,a,c),(u.selector?.el||u.control).hidden=!p,p&&s.push({...l,index:c})});e.rows.length>r.length;){let l=e.rows.pop();clearTimeout(l.feedbackTimer),(l.selector?.el||l.control).remove()}if(e.group.hidden=!s.length,e.visible=s,a){e.frame.setAttribute("aria-label",n.name||"Navigation");let l=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",l),i.hidden=!s.length&&!l,e.empty.hidden=!!s.length,!s.length&&l&&W(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let c=!l&&!i.hidden;e.floating!==c&&(e.floating=c,Ci(e)),fr(e)}else{let l=n.entity,c=n.name??t.states?.[l]?.attributes?.friendly_name??l??"";W(e.headingText,String(c)),e.frame.classList.toggle("tile-buttons",n.header_buttons==="tiles"),e.heading.setAttribute("aria-label",String(c)),gr(e.headingArt,t,l,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.icon_opacity_unavailable!=null)&&ze(e.headingArt,{...n,show_background:!1},t,l);let u=n.tap_action??(l?hr:mr);e.heading.disabled=u.action==="none"&&!n.hold_action&&!n.double_tap_action,ee(e.heading,t,e.root.host,l,{...n,tap_action:u}),br(e.headingAlert,t,n.alert_manager,l)}}function xr(e,t,n,i){let a=i==="header"&&t.variant==="section"?"section":"page",r=yn.get(e);(!r||r.layout!==i||r.variant!==a||r.card.parentNode!==e)&&(xn(e),r=Ws(e,i,a)),r.config=t,r.hass=n,yr(r)}var vr=(e,t,n)=>xr(e,t,n,"header"),wr=(e,t,n)=>xr(e,t,n,"navigation");function xn(e){let t=yn.get(e);if(t){yn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect();for(let n of t.rules.values())n.release()}}function D(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function ae(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function F(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&D(i,"class",t),i}function vn(e,t){let n=F("style");n.textContent=t;let i=F("ha-card");return e.replaceChildren(n,i),i}function wn(e,t,n){let i=new Set(oe(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let a=[...i],r=ce(t,n,a);r?(e.badge||(e.badge=F("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(r)):e.badge&&(e.badge.remove(),e.badge=void 0),he(e.host,t,n,a)}var Mt=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en",Ks={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"};function _n(e,t){let n=e.locale?.number_format,i=n==="system"?void 0:Ks[n]??Mt(e);return new Intl.NumberFormat(i,{...t,useGrouping:n!=="none"})}var _r=`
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
`;var kn=new WeakMap,zi=e=>e&&!["unknown","unavailable"].includes(e.state);function Us(e,t,n,i,a,r=a(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=e.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(t==="hourly"?c.date.getTime()>=o:a(c.date)>=r)).sort((c,u)=>c.date-u.date).slice(0,n),l=s.flatMap(c=>[q(c.temperature),q(c.templow)]).filter(c=>c!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function Js(e){let t=vn(e,_r),n=F("div","sw-canvas"),i=F("div","sw-clock"),a=F("time"),r=F("span");i.append(a,r),i.hidden=!0;let o=F("div","sw-current"),s=F("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=F("div"),c=F("div","sw-name"),u=F("div","sw-condition");l.append(c,u);let p=F("button","sw-current-temperature");p.type="button";let h=F("span"),m=F("span","sw-current-unit");p.append(h,m),o.append(s,l,p);let x=F("div","sw-current-metrics"),b=F("div","sw-toolbar"),f=F("div","sw-tabs");D(f,"role","group"),b.appendChild(f);let y=F("div","sw-forecast"),w=F("div","sw-status");D(w,"role","status");let E=F("div","sw-message"),M=F("ha-icon"),L=F("span");D(E,"role","status"),D(M,"aria-hidden","true"),E.append(M,L),E.hidden=!0;let S=F("div","sw-detail");D(S,"aria-live","polite");let k=F("span","sw-detail-title");S.appendChild(k),n.append(i,o,x,b,y,w,E,S),t.appendChild(n);let d={host:t,canvas:n,current:o,currentIcon:s,name:c,condition:u,temperature:p,temperatureValue:h,temperatureUnit:m,metrics:x,toolbar:b,tabs:f,forecast:y,status:w,detail:S,detailTitle:k,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};d.moreInfo=(T,A)=>{T.stopPropagation(),A&&ue(d.hass,e.host,A,{action:"more-info"},T.currentTarget)},p.addEventListener("click",T=>d.moreInfo(T,d.temperatureEntity)),d.stopSubscription=()=>{let T=d.subscription;T&&(T.active=!1,T.unsubscribe&&Promise.resolve(T.unsubscribe()).catch(()=>{}),d.subscription=null)},d.dispose=()=>{d.disposed=!0,d.stopSubscription(),d.connection?.removeEventListener?.("ready",d.retryForecast),clearTimeout(d.clockTimer),document.removeEventListener("visibilitychange",d.visibility),t.remove()},d.scheduleClock=()=>{if(clearTimeout(d.clockTimer),d.disposed||document.hidden)return;let T=d.layout==="strip"?6e4:36e5;d.clockTimer=setTimeout(()=>{d.render(!0),d.scheduleClock()},T-Date.now()%T+20)},d.visibility=()=>{document.hidden||d.render(!0),d.scheduleClock()},document.addEventListener("visibilitychange",d.visibility),d.retryForecast=()=>{d.phase!=="error"||d.disposed||(d.subscriptionKey=null,d.subscribe(),d.render())},d.subscribe=()=>{d.phase==="error"&&d.weather!==d.failedWeather&&(d.subscriptionKey=null);let T=[d.connection,d.entity,d.period,!!zi(d.weather),d.types.includes(d.period)];if(d.subscriptionKey&&T.every((C,z)=>C===d.subscriptionKey[z]))return;if(d.stopSubscription(),d.subscriptionKey=T,d.phase=zi(d.weather)?d.types.includes(d.period)?"loading":"unsupported":"unavailable",d.phase==="unavailable"?d.forecasts={}:d.phase==="unsupported"&&delete d.forecasts[d.period],d.phase!=="loading"||!d.connection?.subscribeMessage){d.phase==="loading"&&(d.phase="unavailable");return}let A=d.subscription={active:!0};d.connection.subscribeMessage(C=>{!A.active||d.disposed||(d.forecasts[d.period]=Array.isArray(C.forecast)?C.forecast:[],d.recordInputs=null,d.phase="ready",d.render(!0))},{type:"weather/subscribe_forecast",forecast_type:d.period,entity_id:d.entity}).then(C=>{A.active?A.unsubscribe=C:Promise.resolve(C()).catch(()=>{})}).catch(()=>{!A.active||d.disposed||(d.forecasts[d.period]=[],d.failedWeather=d.weather,d.phase="error",d.render(!0))})},d.readCurrent=T=>{let A=d.weather,C=zi(A)?T==="condition"?A.state:A.attributes?.[T]:null,z={temperature:"temperature_unit",humidity:"",wind_speed:"wind_speed_unit"}[T],P=A?.attributes?.[z]??(T==="humidity"?"%":"");return{value:T==="condition"?C:q(C),unit:P,entity:d.entity}},d.format=(T,A=0)=>{if(T===null)return"—";A=Math.floor(Math.max(0,Math.min(2,q(A)??0)));let C="number|"+A;return d.formatters.has(C)||d.formatters.set(C,_n(d.hass,{minimumFractionDigits:A,maximumFractionDigits:A})),d.formatters.get(C).format(Object.is(T,-0)?0:T)},d.date=(T,A)=>{let C="date|"+A;return d.formatters.has(C)||d.formatters.set(C,new Intl.DateTimeFormat(A==="key"?"en-CA":d.language,{timeZone:d.timeZone,...A==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:A==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(d.hass.locale?.time_format)?{hourCycle:d.hass.locale.time_format==="12"?"h12":"h23"}:{}}:A==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:A==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),d.formatters.get(C).format(T)},d.conditionName=T=>T?d.hass.localize?.("component.weather.entity_component._.state."+T)||d.labels.conditions[T]||T:d.labels.unavailable;let N={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};d.icon=(T,A)=>{D(T,"icon","mdi:"+(N[A]||"weather-cloudy")),T.style.color=["sunny","partlycloudy","clear-night"].includes(A)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(A)?"var(--sw-rain)":"var(--sw-cloud)"};let g={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return d.render=(T=!1)=>{if(d.disposed)return;let A=new Date,C=d.layout==="strip"&&d.options.message_entity?d.hass.states[d.options.message_entity]?.state?.trim():"",z=C&&C!=="unknown"&&C!=="unavailable"?C:"",P=[z,d.optionsKey,d.weather,d.language,d.numberFormat,d.timeZone,d.hass.locale?.time_format,d.hass.config?.unit_system?.temperature,d.forecasts[d.period],d.period,d.phase,d.selected,Math.floor(A.getTime()/36e5)];if(!T&&d.inputs&&P.length===d.inputs.length&&P.every((j,H)=>j===d.inputs[H]))return;if(d.inputs=P,n.classList.toggle("message-slot",d.layout==="strip"&&!!d.options.message_entity),E.hidden=!z,ae(L,z),z){E.title=z;let H=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(z)?"mdi:cake-variant-outline":"mdi:message-text-outline";M.icon!==H&&(M.icon=H)}i.hidden=d.layout!=="strip",i.hidden||(ae(a,d.date(A,"hour")),a.dateTime=A.toISOString(),ae(r,d.date(A,"shortdate")));let V=d.layout!=="strip"&&(d.options.show_current??d.layout==="summary");if(d.current.hidden=!V,n.style.height=d.layout==="strip"&&Number.isFinite(d.options.strip_height)?d.options.strip_height+"px":"",D(n,"data-layout",d.layout),D(n,"aria-label",d.options.name||d.configName||d.labels.weather),V){let j=d.readCurrent("temperature"),H=d.readCurrent("condition");ae(d.name,d.options.name||d.configName||d.weather?.attributes?.friendly_name||d.labels.weather),ae(d.condition,d.conditionName(H.value)),d.icon(d.currentIcon,H.value),ae(d.temperatureValue,d.format(j.value,1)),ae(d.temperatureUnit,j.value===null?"":j.unit),d.temperatureEntity=j.entity,D(d.temperature,"aria-label",d.labels.temperature+" · "+d.temperatureValue.textContent+" "+d.temperatureUnit.textContent)}let Z=new Set(["humidity","wind_speed"]),Q=[...Z].join("|");Object.entries(d.metricNodes).forEach(([j,H])=>{H.el.hidden=!V||!Z.has(j)});for(let j of Z){let H=d.metricNodes[j];if(!H){let G=F("button","sw-metric");G.type="button";let se=F("ha-icon");D(se,"icon","mdi:"+g[j]),D(se,"aria-hidden","true");let we=F("span");G.append(se,we),d.metrics.appendChild(G),H=d.metricNodes[j]={el:G,value:we},G.addEventListener("click",_e=>d.moreInfo(_e,H.entity))}let O=d.readCurrent(j);H.el.hidden=!V||O.value===null,H.entity=O.entity,ae(H.value,typeof O.value=="string"?O.value:d.format(O.value,0)+(O.value===null||!O.unit?"":" "+O.unit)),D(H.el,"aria-label",d.labels[j]+" · "+H.value.textContent),D(H.el,"title",d.labels[j]),d.metricOrder!==Q&&d.metrics.appendChild(H.el)}d.metricOrder=Q,d.metrics.hidden=!V||!Object.values(d.metricNodes).some(j=>!j.el.hidden);for(let[j,H]of Object.entries(d.tabNodes))H.hidden=d.layout!=="summary"||!d.types.includes(j);for(let j of d.types){if(!d.tabNodes[j]){let O=F("button","sw-tab");O.type="button",d.tabs.appendChild(O),d.tabNodes[j]=O,O.addEventListener("click",G=>{G.stopPropagation(),d.period!==j&&(d.period=j,d.selected=0,d.selectedDate=null,d.subscribe(),d.render(!0))})}let H=d.tabNodes[j];ae(H,d.labels[j]),D(H,"aria-pressed",d.period===j),H.hidden=d.layout!=="summary"}d.tabs.hidden=d.layout!=="summary"||d.types.length<2,d.toolbar.hidden=d.tabs.hidden,D(d.tabs,"aria-label",d.labels.forecast);let $=d.weather?.attributes?.temperature_unit||d.hass.config?.unit_system?.temperature||"",K=d.date(A,"key"),te=z?Math.min(d.count,2):d.count,B=[d.forecasts[d.period],d.period,d.timeZone,te,Math.floor(A.getTime()/36e5),["loading","ready"].includes(d.phase)];if(!d.recordInputs||B.some((j,H)=>j!==d.recordInputs[H])){let j=B[5]?d.forecasts[d.period]||[]:[];d.recordCache=Us(j,d.period,te,A,H=>d.date(H,"key"),K),d.recordInputs=B}let{records:R,minimum:U,maximum:re}=d.recordCache;if(d.selectedDate){let j=R.findIndex(H=>H.datetime===d.selectedDate);d.selected=j<0?0:j}d.selected=Math.min(d.selected,Math.max(0,R.length-1)),d.selectedDate=R[d.selected]?.datetime||null,d.records=R;let me=re-U;if(R.forEach((j,H)=>{let O=d.entries[H];if(!O){let Ce=F("button","sw-entry");Ce.type="button";let bt=F("span","sw-entry-label"),_=F("ha-icon","sw-entry-icon");D(_,"aria-hidden","true");let I=F("span","sw-high"),Y=F("span","sw-low"),X=F("span","sw-range"),de=F("span","sw-range-fill"),ke=F("span","sw-range-point");D(X,"aria-hidden","true"),X.append(de,ke),Ce.append(bt,_,I,Y,X),d.forecast.appendChild(Ce),O=d.entries[H]={el:Ce,label:bt,icon:_,high:I,low:Y,range:X,fill:de,point:ke},Ce.addEventListener("click",Pe=>{Pe.stopPropagation(),d.selected=H,d.selectedDate=d.records[H]?.datetime,d.render(!0),d.layout==="strip"&&d.moreInfo(Pe,d.entity)})}let G=q(j.temperature),se=q(j.templow),we=d.date(j.date,"key")===K?d.labels.today:d.date(j.date,"day"),_e=d.period==="hourly"?d.date(j.date,"hour"):we+(d.period==="twice_daily"?`
`+(j.is_daytime===!1?d.labels.night:d.labels.day):"");ae(O.label,_e),d.icon(O.icon,j.condition),ae(O.high,d.format(G,d.precision)+(G===null?"":"°")),ae(O.low,d.period==="hourly"?"":d.format(se,d.precision)+(se===null?"":"°")),O.low.hidden=d.period==="hourly"&&d.layout!=="ranges",O.el.hidden=!1;let Se=G!==null&&se!==null&&G!==se;O.fill.hidden=!Se,O.point.hidden=Se||G===null,O.fill.style.left=(Math.min(G??0,se??0)-U)/me*100+"%",O.fill.style.width=Math.abs((G??0)-(se??0))/me*100+"%",O.point.style.left=((G??0)-U)/me*100+"%",D(O.el,"aria-pressed",H===d.selected),D(O.el,"aria-label",d.date(j.date,"full")+(d.period==="hourly"?" "+d.date(j.date,"hour"):d.period==="twice_daily"?" "+(j.is_daytime===!1?d.labels.night:d.labels.day):"")+" · "+d.conditionName(j.condition)+" · "+d.labels.maximum+" "+O.high.textContent+(d.period==="hourly"?"":" · "+d.labels.minimum+" "+O.low.textContent)+" "+$)}),d.entries.slice(R.length).forEach(j=>{j.el.hidden=!0}),d.forecast.hidden=!R.length,d.status.hidden=!!R.length,ae(d.status,d.labels[d.phase]||d.labels.empty),d.detail.hidden=d.layout==="strip"||d.options.show_details===!1||!R.length,R.length){let j=R[d.selected];ae(d.detailTitle,(d.period==="hourly"?d.date(j.date,"hour"):d.date(j.date,"full"))+(d.period==="twice_daily"?" · "+(j.is_daytime===!1?d.labels.night:d.labels.day):"")+" · "+d.conditionName(j.condition));let H={precipitation_probability:{icon:"water-outline",unit:"%",name:d.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:d.weather?.attributes?.precipitation_unit||"",name:d.labels.precipitation,precision:1},wind_speed:{icon:"weather-windy",unit:d.weather?.attributes?.wind_speed_unit||"",name:d.labels.wind_speed}};for(let[O,G]of Object.entries(H)){let se=d.detailNodes[O];if(!se){let _e=F("span","sw-detail-metric"),Se=F("ha-icon"),Ce=F("span");D(Se,"icon","mdi:"+G.icon),D(Se,"aria-hidden","true"),_e.append(Se,Ce),S.appendChild(_e),se=d.detailNodes[O]={el:_e,value:Ce}}let we=q(j[O]);se.el.hidden=we===null,ae(se.value,d.format(we,G.precision)+(we===null||!G.unit?"":" "+G.unit)),D(se.el,"aria-label",G.name+" · "+se.value.textContent),D(se.el,"title",G.name)}}},d}function kr(e){kn.get(e)?.dispose(),kn.delete(e)}function Ar(e,t,n){let i=kn.get(e),a=!i;i||(i=Js(e),kn.set(e,i));let r=i.layout;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,q(i.options.count)??(i.layout==="strip"?3:6)))),i.precision=Math.floor(Math.max(0,Math.min(1,q(i.options.precision)??0)));let o=Mt(n),s=n.locale?.number_format,l=n.config?.time_zone||"UTC",c=[o,s,l,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=o,i.numberFormat=s,i.timeZone=l;let u=o.toLowerCase().startsWith("fr");(!i.labels||i.french!==u)&&(i.french=u,i.labels=u?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let p=i.options.entity||t.entity,h=n.connection;(i.entity!==p||i.connection!==h)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=p,i.connection=h,i.period=null,h?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[p];let m=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,x])=>m&x).map(([x])=>x),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),wn(i,n,t),(a||r!==i.layout)&&i.scheduleClock()}var Sr=`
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

`;var An=new WeakMap;function Gs(e,t){let n=q(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function Cr(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let a of e){let r=q(a.lu??a.lc),o=r===null?Date.parse(a.last_updated||a.last_changed):r*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:t(a.s??a.state)}))}return i?n:n.sort((a,r)=>a.time-r.time)}function Xs(e,t,n,{directionEntity:i,speedEntity:a,offset:r=0,speedFactor:o=null,calmThreshold:s=0}){let l=Cr(e?.[i],S=>Gs(S,r)),c=a?Cr(e?.[a],q):[],u=Array(16).fill(0),p=Array.from({length:16},()=>Array(4).fill(0)),h=Array(16).fill(0),m=Array(16).fill(null),x=0,b=0,f=t,y=null,w=null,E=0,M=0;for(;f<n;){for(;x<l.length&&l[x].time<=f;)y=l[x++].value;for(;b<c.length&&c[b].time<=f;)w=c[b++].value;let S=Math.min(n,l[x]?.time??n,c[b]?.time??n),k=S-f;if(!a||w!==null&&w>=0){if(a&&w<=s)E+=k;else if(y!==null){let d=Math.round(y/22.5)%16;if(u[d]+=k,M+=k,a&&k>0&&(h[d]+=w*k,m[d]=Math.max(m[d]??w,w),o!==null)){let N=w*o;p[d][N<5?0:N<10?1:N<20?2:3]+=k}}}f=S}let L=M?u.indexOf(Math.max(...u)):null;return{bins:u,speedBins:p,speedTotals:h,speedMaxima:m,wind:M,calm:E,covered:M+E,dominant:L,start:t,end:n}}function Ys(e){let t=vn(e,Sr),n=F("div","swr-card"),i=F("div","swr-toolbar"),a=F("div","swr-tabs");D(a,"role","group"),i.append(a);let r=F("div","swr-chart"),o=F("svg","swr-svg",!0);D(o,"viewBox","0 0 320 320"),D(o,"role","group");for(let A of[39,79,118]){let C=F("circle","swr-grid",!0);D(C,"cx",160),D(C,"cy",160),D(C,"r",A),o.append(C)}let s=F("path","swr-grid",!0);D(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(A,C)=>{let z=F("path","swr-band swr-band-"+C,!0);return D(z,"aria-hidden",!0),o.append(z),z})),c=Array.from({length:16},()=>{let A=F("path","swr-sector",!0);return D(A,"role","button"),o.append(A),A}),u=[[160,22],[298,160],[160,298],[22,160]].map(([A,C])=>{let z=F("text","swr-cardinal",!0);return D(z,"x",A),D(z,"y",C),o.append(z),z}),p=F("div","swr-tooltip");D(p,"role","status"),p.hidden=!0,r.append(o,p);let h=F("div","swr-legend");D(h,"role","img");let m=["< 5","5–10","10–20","≥ 20"].map((A,C)=>{let z=F("div","swr-legend-item"),P=F("span","swr-swatch swr-band-"+C),V=F("span");return D(P,"aria-hidden",!0),ae(V,A),z.append(P,V),h.append(z),V}),x=F("div","swr-legend-unit");ae(x,"km/h"),h.append(x);let b=F("div","swr-status");D(b,"role","status");let f=F("div","swr-footer"),y=F("div"),w=F("div","swr-frequency"),E=F("div","swr-calm"),M=F("div","swr-label"),L=F("div","swr-value");y.append(M,L);let S=F("div","swr-label"),k=F("div","swr-value");w.append(S,k);let d=F("div","swr-label"),N=F("div","swr-value");E.append(d,N),f.append(y,w,E),n.append(i,r,h,b,f),t.append(n);let g={host:t,canvas:n,toolbar:i,tabs:a,chart:r,svg:o,sectors:c,bands:l,cardinals:u,tooltip:p,legend:h,legendLabels:m,status:b,footer:f,dominantLabel:M,dominantValue:L,frequencyLabel:S,frequencyValue:k,calm:E,calmLabel:d,calmValue:N,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};g.clearTimer=()=>{clearTimeout(g.timer),g.timer=null},g.active=()=>!g.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let T=g.active();return g.resize=new ResizeObserver(()=>{let A=g.active();T!==A&&(T=A,A?g.load():g.clearTimer())}),g.resize.observe(t),g.schedule=()=>{if(g.clearTimer(),g.active()&&g.directionEntity&&typeof g.hass.callWS=="function"){let A=g.cache.get(g.period),C=g.retryAt||(A?.loadedAt||Date.now())+g.refresh*1e3,z=g.inFlight?g.refresh*1e3:Math.max(1e3,C-Date.now());g.timer=setTimeout(()=>{g.active()&&g.load()},z)}},g.dispose=()=>{g.disposed=!0,g.generation++,g.clearTimer(),g.cache.clear(),g.resize.disconnect(),g.connection?.removeEventListener?.("ready",g.retryHistory),document.removeEventListener("visibilitychange",g.visibility),t.remove()},g.retryHistory=()=>{g.phase!=="error"||g.disposed||(g.retryAt=0,g.load())},g.visibility=()=>{document.hidden?g.clearTimer():g.active()&&g.load()},document.addEventListener("visibilitychange",g.visibility),n.addEventListener("click",A=>{A.stopPropagation()}),r.addEventListener("click",A=>{c.includes(A.target)||(g.selected=null,g.hovered=null,g.render())}),c.forEach((A,C)=>{let z=()=>{g.hovered=null,g.selected=g.selected===C?null:C,g.render()};A.addEventListener("pointerenter",P=>{P.pointerType!=="touch"&&(g.hovered=C,g.render())}),A.addEventListener("pointerleave",()=>{g.hovered=null,g.render()}),A.addEventListener("click",P=>{P.stopPropagation(),z()}),A.addEventListener("keydown",P=>{P.key==="Enter"||P.key===" "?(P.preventDefault(),P.stopPropagation(),z()):P.key==="Escape"&&(g.selected=null,g.hovered=null,g.render())})}),g.load=async()=>{if(g.clearTimer(),!g.active())return;if(!g.directionEntity||typeof g.hass.callWS!="function"){g.phase="configuration",g.render();return}let A=g.period,C=g.cache.get(A);if(C&&Date.now()-C.loadedAt<g.refresh*1e3){g.phase="ready",g.render(),g.schedule();return}if(g.retryAt>Date.now()){g.render(),g.schedule();return}if(g.inFlight){g.schedule();return}let z=++g.generation,P=Date.now(),V=P-A*36e5;g.inFlight=!0,g.phase=C?"ready":"loading",g.render();try{let Z=await g.hass.callWS({type:"history/history_during_period",start_time:new Date(V).toISOString(),end_time:new Date(P).toISOString(),entity_ids:[...new Set([g.directionEntity,g.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(g.disposed||z!==g.generation)return;g.cache.set(A,{data:Xs(Z,V,P,g),loadedAt:Date.now()}),g.retryAt=0,g.phase="ready"}catch{if(g.disposed||z!==g.generation)return;g.phase="error",g.retryAt=Date.now()+g.refresh*1e3}finally{!g.disposed&&z===g.generation&&(g.inFlight=!1,g.render(),g.schedule())}},g.format=A=>g.number.format(A),g.duration=(A,C=!1)=>{let z=Math.round(A/6e4);return z<60?g.format(z)+" min":g.format(Math.floor(z/60))+" h"+(z%60?" "+(C?g.format(z%60).padStart(2,g.format(0)):g.format(z%60)+" min"):"")},g.sectorPath=(A,C,z=6)=>{let P=(Q,$)=>{let K=($-90)*Math.PI/180;return[160+Q*Math.cos(K),160+Q*Math.sin(K)].map(te=>te.toFixed(2)).join(" ")},V=A*22.5-9.5,Z=A*22.5+9.5;return"M "+P(z,V)+" L "+P(C,V)+" A "+C.toFixed(2)+" "+C.toFixed(2)+" 0 0 1 "+P(C,Z)+" L "+P(z,Z)+" A "+z.toFixed(2)+" "+z.toFixed(2)+" 0 0 0 "+P(z,V)+" Z"},g.render=()=>{if(g.disposed)return;let A=[g.phase,g.period,g.cache.get(g.period)?.loadedAt,g.selected,g.hovered,g.formatKey,g.inFlight,g.showPeriodButtons].join("|");if(g.renderKey===A)return;g.renderKey=A,i.hidden=!g.showPeriodButtons,ae(M,g.labels.dominant),ae(S,g.labels.frequency),ae(d,g.labels.calmShort),E.hidden=!g.speedEntity,D(f,"data-has-calm",!!g.speedEntity),D(a,"aria-label",g.labels.period),D(o,"aria-label",g.labels.rose),[1,24,168].forEach((Q,$)=>{let K=g.tabNodes[$];K||(K=F("button","swr-tab"),K.type="button",a.append(K),g.tabNodes[$]=K,K.addEventListener("click",te=>{te.stopPropagation(),g.period!==Q&&(g.period=Q,g.selected=null,g.hovered=null,g.generation++,g.inFlight=!1,g.retryAt=0,g.load())})),ae(K,g.labels.tabs[$]),D(K,"aria-pressed",g.period===Q)}),u.forEach((Q,$)=>ae(Q,g.labels.cardinals[$]));let C=g.cache.get(g.period),z=C?.data,P=g.phase==="ready"&&z?.wind>0;r.hidden=!P,b.hidden=P,p.hidden=!0;let V=P&&g.speedEntity&&g.speedFactor!==null;if(h.hidden=!V,D(o,"data-speed-bands",!!V),D(h,"aria-label",g.labels.speedBands),D(n,"aria-busy",!!g.inFlight),ae(b,g.phase==="ready"?z?.calm>0?g.labels.calm:g.labels.empty:g.labels[g.phase]||g.labels.loading),ae(L,P?g.labels.directions[z.dominant]:g.phase==="ready"&&z?.calm>0?g.labels.calmShort:"—"),ae(k,P?g.format(z.bins[z.dominant]/z.wind*100)+" %":"—"),ae(N,g.speedEntity&&g.phase==="ready"&&z?.covered>0?g.duration(z.calm,!0):"—"),D(f,"title",z&&g.phase==="ready"?g.labels.coverage+" "+g.duration(z.covered)+" / "+g.duration(z.end-z.start)+(g.speedEntity?" · "+g.labels.calmShort+" "+(z.covered>0?g.duration(z.calm):"—"):""):""),D(f,"aria-description",f.getAttribute("title")),!P)return;let Z=g.formatKey+"|"+g.speedUnit+"|"+!!V;if(g.chartData!==z||g.chartKey!==Z){g.chartData=z,g.chartKey=Z;let Q=Math.max(...z.bins);g.sectorDetails=c.map(($,K)=>{let te=z.bins[K],B=te/z.wind*100,R=g.labels.directions[K]+" · "+g.format(B)+" %",U=g.speedEntity&&te?`
`+g.labels.mean+" : "+g.format(z.speedTotals[K]/te)+(g.speedUnit?" "+g.speedUnit:"")+`
`+g.labels.maximum+" : "+g.format(z.speedMaxima[K])+(g.speedUnit?" "+g.speedUnit:""):"",re=R+" · "+g.duration(te)+U,me=0,j=H=>Math.sqrt(36+13888*H/Q);return l[K].forEach((H,O)=>{let G=V?z.speedBins[K][O]:0;D(H,"d",G?g.sectorPath(K,j(me+G),j(me)):""),me+=G}),D($,"d",te?g.sectorPath(K,Math.sqrt(36+13888*te/Q)):""),D($,"tabindex",te?0:-1),D($,"aria-hidden",!te),D($,"aria-label",re),U?R+`
`+g.labels.duration+" : "+g.duration(te)+U:re})}c.forEach((Q,$)=>{D(Q,"aria-pressed",g.selected===$),(g.hovered??g.selected)===$&&z.bins[$]&&(ae(p,g.sectorDetails[$]),p.hidden=!1)})},g}function Er(e){An.get(e)?.dispose(),An.delete(e)}function zr(e,t,n){let i=An.get(e);i||(i=Ys(e),An.set(e,i)),i.hass=n;let a=t,r=t.entity,o=a.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,c=[1,24,168].includes(Number(a.hours))?Number(a.hours):24,u=a.show_period_buttons!==!1,p=[r,o,s].join("|"),h=i.connection!==n.connection;h&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==p||h)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=p,i.connection=n.connection,i.loadKey=null),i.directionEntity=r,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.refresh=300,(!i.period||i.defaultPeriod!==c||!u&&i.period!==c)&&(i.period=c,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=c,i.showPeriodButtons=u;let m=Mt(n),x=m.toLowerCase().startsWith("fr"),b=n.locale?.number_format,f=m+"|"+b;i.formatKey!==f&&(i.number=_n(n,{maximumFractionDigits:1}),i.formatKey=f),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"}),Number.isFinite(a.max_size)&&a.max_size>0?i.canvas.style.setProperty("--signature-wind-rose-max-size",a.max_size+"px"):i.canvas.style.removeProperty("--signature-wind-rose-max-size");let y=p+"|"+c;i.active()?i.loadKey!==y||!i.timer&&!i.inFlight?(i.loadKey=y,i.load()):i.render():i.clearTimer(),wn(i,n,t)}var Zs={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},Lt=new Map,Nt=(e,t,n)=>Math.min(n,Math.max(t,e));function Mr(e,t,n){let i=Math.floor(Nt(q(n)??0,0,6)),a=e.locale?.number_format,r=a==="system"?void 0:Zs[a]??e.locale?.language??e.language,o=JSON.stringify([r,a,i]);return Lt.has(o)||(Lt.size>=48&&Lt.clear(),Lt.set(o,new Intl.NumberFormat(r,{useGrouping:a!=="none",minimumFractionDigits:i,maximumFractionDigits:i}))),Lt.get(o).format(Object.is(t,-0)?0:t)}var Lr=`:host {display:block; min-width:0}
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
.sf-line,.sf-arrow {
  fill:none;
  stroke:var(--sf-color);
  stroke-width:1.7;
  stroke-linejoin:round;
  stroke-linecap:round
}
.sf-line {
  opacity:.35
}
.sf-flow {
  offset-distance:0%;
  offset-rotate:auto 0deg;
  offset-anchor:0px 0px;
  transition:offset-rotate .18s ease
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
@media(prefers-reduced-motion:reduce) {
  .sf-flow {
    transition:none
  }
}

.sf-alert{position:absolute;top:-3px;right:-3px;pointer-events:none}
.sf-icon:has(.signature-alert-badge){overflow:visible}
`;var Sn=[1,2,3,4,5,6];function le(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Tt(e,t){e.textContent!==t&&(e.textContent=t)}function fe(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&le(i,"class",t),i}function Nr(e){let t=fe("style");t.textContent=Lr;let n=fe("ha-card"),i=fe("div","sf-canvas");le(i,"role","group");let a=fe("svg","sf-wires",!0);le(a,"aria-hidden",!0),i.append(a),n.append(i),e.replaceChildren(t,n);let r={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o=p=>{p.key==="Tab"&&le(i,"data-sf-keyboard","")},s=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",o,!0),document.addEventListener("pointerdown",s,!0),r.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let l=typeof IntersectionObserver!="function",c=p=>{let h=(p.animation?.currentTime??0)%1e3/1e3;return p.motionDirection<0?1-h:h},u=(p,h)=>{p.animation.currentTime=Math.min((p.motionDirection<0?1-h:h)*1e3,999.9999)};r.updateMotion=p=>{if(!p.direction||p.hidden||!p.length||!p.speed){p.particles.forEach(y=>{le(y.flow,"display","none"),r.motionPreference?.matches?(y.animation?.cancel(),y.animation=null):y.animation&&y.animation.playState!=="paused"&&y.animation.pause()});return}if(!r.motionPreference?.matches&&(!l||document.hidden)){for(let{animation:y}of p.particles)y&&y.playState!=="paused"&&y.pause();return}let h=Math.min(p.demand,Math.max(1,Math.floor(p.length/14))),m=p.count!==h||p.spacedLength!==p.length,x=p.particles[0]?.animation?c(p.particles[0]):0;for(;p.particles.length<h;){let y=fe("g","sf-flow",!0),w=fe("path","sf-arrow",!0);le(w,"d","M-3 -3 L0 0 L-3 3"),y.appendChild(w),y.style.setProperty("offset-path",p.motion),p.group.appendChild(y),p.particles.push({flow:y})}let b=p.direction<0?"reverse":"normal",f=p.speed/p.length;p.particles.forEach((y,w)=>{if(le(y.flow,"display",w<h?"inline":"none"),r.motionPreference?.matches){y.animation?.cancel(),y.animation=null;let M=(w+.5)/h*100+"%";y.flow.style.getPropertyValue("offset-distance")!==M&&y.flow.style.setProperty("offset-distance",M);return}if(w>=h){y.animation&&y.animation.playState!=="paused"&&y.animation.pause();return}y.flow.style.getPropertyValue("offset-distance")!=="0%"&&y.flow.style.setProperty("offset-distance","0%");let E=m||!y.animation?(x+w/h)%1:c(y);y.animation?(y.motionDirection!==p.direction||m)&&(y.motionDirection!==p.direction&&y.animation.effect.updateTiming({direction:b}),y.motionDirection=p.direction,u(y,E)):(y.animation=y.flow.animate([{offsetDistance:"0%"},{offsetDistance:"100%"}],{duration:1e3,iterations:1/0,easing:"linear",direction:b}),y.motionDirection=p.direction,y.rate=null,u(y,E)),y.rate!==f&&(y.animation.updatePlaybackRate(f),y.rate=f),y.animation.playState==="paused"&&y.animation.play()}),p.count=h,p.spacedLength=p.length},r.motionChanged=()=>Object.values(r.edges).forEach(r.updateMotion),r.motionPreference?.addEventListener("change",r.motionChanged),r.fitValues=p=>{typeof requestAnimationFrame=="function"&&((p===void 0?Sn:[p]).forEach(h=>r.fitTargets.add(h)),r.fitFrame===void 0&&(r.fitFrame=requestAnimationFrame(()=>{delete r.fitFrame;let h=[...r.fitTargets].filter(b=>!r.nodes[b].el.hidden),m=h.map(b=>r.nodes[b]);r.fitTargets.clear(),m.forEach(b=>{b.number.style.fontSize=""});let x=m.map(b=>{let f=b.number.getBoundingClientRect().width,y=b.value.parentElement.getBoundingClientRect().width-b.unit.getBoundingClientRect().width-2;return f>y&&y>0?parseFloat(getComputedStyle(b.value).fontSize)*y/f:null});m.forEach((b,f)=>{x[f]!==null&&(b.number.style.fontSize=x[f]+"px")}),r.updateLeftConnections(h)})))},r.updateLeftConnections=(p=[1,2,3])=>{if(!r.center)return;let h=p.filter(y=>[1,2,3].includes(y)&&!r.edges[y].hidden&&(y===2||i.classList.contains("sf-narrow")));if(!h.length)return;let{x:m,y:x}=r.center,b=i.getBoundingClientRect().left;h.map(y=>{let w=r.nodes[y],E=y===2?x:r.center[y],M=(w.unit.textContent?w.unit:w.number).getBoundingClientRect().right,L=Math.min(m-10,M-b+12);return[y,y===2?[[L,x],[m,x]]:[[L,E],[m,E],[m,x]]]}).forEach(([y,w])=>r.route(y,w))},r.draw=()=>{let p=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",p);let h=i.getBoundingClientRect();if(!h.width||!h.height)return;let m=h.width-(p?8:0);i.classList.toggle("sf-narrow",m<460),i.classList.toggle("sf-small",m<352);let x=S=>{let k=r.nodes[S].el.getBoundingClientRect();return{left:k.left-h.left,right:k.right-h.left,top:k.top-h.top,bottom:k.bottom-h.top,cx:(k.left+k.right)/2-h.left,cy:(k.top+k.bottom)/2-h.top}},b=x(1),f=x(3),y=x(5),w=h.width/2,E=h.height*r.middlePosition/100;r.center={x:w,y:E,1:b.cy,3:f.cy},le(a,"viewBox","0 0 "+h.width+" "+h.height);let M=r.route=(S,k)=>{let d=r.edges[S],N=k.map((z,P)=>(P?"L":"M")+z.join(" ")).join(" ");if(d.line.getAttribute("d")===N)return;let g=d.length&&d.points?.length===k.length&&d.points.slice(1).every((z,P)=>z[0]===k[P+1][0]&&z[1]===k[P+1][1]),T=d.particles[0],A=g&&T?.animation?(1-c(T))*d.length:null;le(d.line,"d",N);let C='path("'+N+'")';d.motion=C,d.particles.forEach(z=>z.flow.style.setProperty("offset-path",C)),d.length=k.slice(1).reduce((z,P,V)=>z+Math.hypot(P[0]-k[V][0],P[1]-k[V][1]),0),d.points=k,d.start=k[0][0],A!==null&&d.length&&u(T,Math.max(0,Math.min(1,1-A/d.length))),r.updateMotion(d)},L=i.classList.contains("sf-narrow");!r.edges[1].hidden&&!L&&M(1,[[w,b.bottom],[w,E]]),r.updateLeftConnections(),r.edges[5].hidden||M(5,[[w,E],[y.left,E]]),!r.edges[3].hidden&&!L&&M(3,[[w,f.top],[w,E]]);for(let S of[4,6]){if(r.edges[S].hidden)continue;let k=x(S);if(S===4){let d=r.nodes[S],N=Math.max(0,d.label.getBoundingClientRect().top-h.top-k.top),g=Math.max(d.number.getBoundingClientRect().bottom,d.unit.textContent.trim()?d.unit.getBoundingClientRect().bottom:-1/0,d.secondary.textContent.trim()?d.secondary.getBoundingClientRect().bottom:-1/0)-h.top,T=Math.max(0,k.bottom-g-N);M(S,[[k.cx,k.bottom-T],[k.cx,y.top-T]])}else M(S,[[k.cx,k.top],[k.cx,y.bottom]])}r.fitValues(),le(r.junction,"cx",w),le(r.junction,"cy",E)};for(let p of Sn){let h=fe("div","sf-node sf-slot-"+p),m=fe("span","sf-icon"),x=fe("ha-icon");x.setAttribute("aria-hidden","true"),m.appendChild(x),m.appendChild(fe("ha-ripple"));let b=fe("span","sf-content"),f=fe("span","sf-label"),y=fe("span","sf-value"),w=fe("span"),E=fe("span","sf-unit");y.append(w,E);let M=fe("span","sf-secondary");for(let k of[h,y,M])k.dataset.pinIndex=String(p);b.append(f,y,M),h.append(m,b),i.appendChild(h),r.nodes[p]={el:h,icon:x,label:f,value:y,number:w,unit:E,secondary:M,iconBox:m};let L=fe("path","sf-line",!0),S=fe("g","sf-edge",!0);S.appendChild(L),a.appendChild(S),r.edges[p]={group:S,line:L,particles:[]}}return r.junction=fe("circle","sf-junction",!0),le(r.junction,"r",3),a.appendChild(r.junction),typeof ResizeObserver=="function"&&(r.observer=new ResizeObserver(r.draw),r.observer.observe(i)),typeof IntersectionObserver=="function"&&(r.visibilityObserver=new IntersectionObserver(p=>{let{intersectionRect:h}=p.at(-1),m=h.width>0&&h.height>0;l!==m&&(l=m,r.motionChanged())},{threshold:Number.EPSILON}),r.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",r.motionChanged),r.dispose=()=>{r.observer?.disconnect(),r.visibilityObserver?.disconnect(),r.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",r.motionChanged),r.fitFrame!==void 0&&cancelAnimationFrame(r.fitFrame),r.motionPreference?.removeEventListener("change",r.motionChanged),document.removeEventListener("keydown",o,!0),document.removeEventListener("pointerdown",s,!0),Object.values(r.edges).forEach(p=>p.particles.forEach(h=>h.animation?.cancel()))},r}var Cn=new WeakMap,jr=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function Qs(e,t){if(typeof e!="string")return;if(jr.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function Tr(e,t,n,i,a){let r=n[i],o=Qs(r,a),s=o&&e.states?.[o],l=typeof r=="string"&&jr.test(r.trim()),c=i==="primary"?t.primary_unit:void 0,u,p="";if(l){let h=q(s?.state),m=h===null?null:q(h*(q(i==="primary"?t.primary_scale:1)??1));if(m!==null){let x=(i==="primary"?t.primary_precision:void 0)??e.entities?.[o]?.display_precision??s.attributes?.suggested_display_precision??s.attributes?.display_precision;u=Mr(e,m,x),p=String(c??s.attributes?.unit_of_measurement??"")}else{let x=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),b=(e.locale?.language||e.language||"").startsWith("fr");u=x?i==="primary"?"—":b?"Indisponible":"Unavailable":s.state}}else{let h=t[i];u=String((h&&typeof h=="object"?h.text:h)??"").trim(),u?p=String(c??""):i==="primary"&&(u="—")}return{entity:o,state:s,direct:l,value:u,unit:p}}function el(e,t,n,i){let a=n.direct?n.state:void 0,r=q(a?.state),o=q(e.primary_scale)??1,s=r===null?null:q(r*o*(e.invert_flow===!0?-1:1)),l=String(e.primary_unit??n.state?.attributes?.unit_of_measurement??"").trim(),c=Math.max(0,q(e.deadband)??0),u=e.animate===!1||s===null||Math.abs(s)<=c?0:Math.sign(s),p=(y,w)=>q(e.animation?.[y])??q(t.animation?.[y])??w,h=Nt(Math.floor(p("max_arrows",5)),1,12),m=Math.max(1,p("reference",1e4)),x=l==="kW"?1e3:l==="MW"?1e6:1,b=1+(h-1)*Math.min(1,Math.abs(s??0)*x/m),f=i===void 0||Math.abs(b-i)>.6?Math.round(b):i;return{direction:u,demand:Nt(f,1,h),speed:Math.max(1,p("speed",24))}}function Mi(e,t,n,i,a,r){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:a[r+"tap_action"]??o,hold_action:a[r+"hold_action"]??o,double_tap_action:a[r+"double_tap_action"]??{action:"none"}};ee(e,t,n,i,s);let l=Object.values(s).some(c=>(c?.action??c)!=="none");return le(e,"aria-disabled",!l),le(e,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function Pr(e,t,n,i){let a=n.alert_manager?.show_badge===!1?null:Ot(t,n,i),r=a?JSON.stringify([a.id,a.state,a.icon,a.color,a.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==r&&(e.badgeKey=r,e.badge?.remove(),e.badge=a&&ce(t,n,i),e.badge&&e.iconBox.append(e.badge))}function Ir(e,t,n,i=t){let a=Cn.get(e);(!a||a.host.parentNode!==e)&&(Li(e),a=Nr(e),Cn.set(e,a));let r=a.hass,o=a.config===t&&a.original===i&&r&&r.language===n.language&&r.locale===n.locale&&r.entities===n.entities&&r.user===n.user&&r.connection===n.connection;a.config=t,a.original=i,a.hass=n;let s=t.slots||{},l=b=>!!(s[b]&&s[b].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),u=l(1)||l(4),p=l(3)||l(6),h=u===p?50:u?75:25,m=Nt(q(t.height)??310,280,600),x=!a.drawn||h!==a.middlePosition||m!==a.height;a.middlePosition=h,a.height=m,a.host.style.setProperty("--sf-full-height",m+"px"),le(a.host,"data-sf-rows",1+Number(u)+Number(p)),a.canvas.style.setProperty("--sf-middle-position",h+"%"),le(a.canvas,"aria-label",t.name||(c?"Flux":"Flows"));for(let b of Sn){let f=a.nodes[b],y=a.edges[b],w=s[b]||{},E=i.slots?.[b]||w,M=!l(b),L=M||[4,6].includes(b)&&!l(5);if((f.el.hidden!==M||y.hidden!==L)&&(x=!0),f.el.hidden=M,y.hidden=L,le(y.group,"display",L?"none":"inline"),M){y.wasHidden=!0,a.updateMotion(y);continue}if(o&&f.sourceIds&&f.sourceIds.every((V,Z)=>n.states?.[V]===f.sourceStates[Z])){Pr(f,n,t,f.sourceIds);continue}let S=Tr(n,w,E,"primary",t.entity),k=Tr(n,w,E,"secondary",t.entity),d=k.value+(k.unit?" "+k.unit:""),N=String(w.name??S.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+b),g=J(w.color,"var(--secondary-text-color, #676767)"),T=w.icon||S.state?.attributes?.icon||"mdi:flash",A=el(w,t,S,y.demand),C=y.wasHidden!==L||y.direction!==A.direction||y.speed!==A.speed||y.demand!==A.demand;Object.assign(y,A,{wasHidden:L}),f.el.style.getPropertyValue("--sf-color")!==g&&(f.el.style.setProperty("--sf-color",g),y.group.style.setProperty("--sf-color",g)),(f.number.textContent!==S.value||f.unit.textContent!==(S.unit?" "+S.unit:""))&&a.fitValues(b),b===4&&f.secondary.textContent!==d&&(x=!0),Tt(f.label,N),Tt(f.number,S.value),Tt(f.unit,S.unit?" "+S.unit:""),Tt(f.secondary,d),le(f.secondary,"title",d),le(f.icon,"icon",T),le(y.group,"data-direction",A.direction),C&&a.updateMotion(y);let z=[...new Set([S.entity,k.entity].filter(Boolean))];f.sourceIds=z,f.sourceStates=z.map(V=>n.states?.[V]),Pr(f,n,t,z),le(f.el,"aria-label",[N,S.value+(S.unit?" "+S.unit:""),d].filter(Boolean).join(" · ")),le(f.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+N),Mi(f.el,n,e.host,S.entity,w,""),Mi(f.value,n,e.host,S.entity,w,"primary_");let P=Mi(f.secondary,n,e.host,k.entity,w,"secondary_");f.secondary.classList.toggle("sf-detail",!!d&&P),d||le(f.secondary,"tabindex",-1)}he(a.host,n,t,oe(i)),le(a.junction,"display",[1,2,3,5].some(l)?"inline":"none"),x&&a.draw(),a.drawn=!0}function Li(e){Cn.get(e)?.dispose(),Cn.delete(e)}var gt=new WeakMap,Ni={action:"more-info"},Fr=Dt+`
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
`;function tl(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function En(e){let t=gt.get(e);t&&(gt.delete(e),t.delegated&&Kt(e))}function nl(e,t){let n=gt.get(e);if(n&&n.kind===t)return n;En(e);let i=v("style");i.textContent=Fr;let a=v("ha-card","equipment "+t);return e.replaceChildren(i,a),n={kind:t,card:a,root:e},gt.set(e,n),n}function il(e,t,n){let i=oe(t);e.badge??=v("span","badge-slot",e.card);let a=ce(n,t,i);e.badge.replaceChildren(...a?[a]:[]),he(e.card,n,t,i)}function al(e,t,n){let i=gt.get(e);if(i?.kind!=="animation"&&(En(e),i={kind:"animation",delegated:!0,root:e},gt.set(e,i)),i.raw!==t){i.raw=t;let a=[...t.sub_buttons??[]];!a.length&&t.entity?.startsWith("switch.")&&a.push({entity:t.entity,type:"switch"}),i.animations=a.map(r=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(r.css_class)?r.css_class:null),a.forEach((r,o)=>{i.animations[o]&&(a[o]={...r,type:"switch",tap_action:r.tap_action??{action:"none"}})}),i.compact={...t,controls:!1,sub_buttons:a}}t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(i.compact.state=Br(n,t)),$t(e,i.compact,n),(!i.style?.isConnected||i.style.parentNode!==e)&&(i.style=v("style","",e),i.style.textContent=Fr),e.querySelector("ha-card")?.classList.add("animation"),i.animations&&i.animations.forEach((a,r)=>{if(!a)return;let o=e.querySelector('[data-pin-index="'+(r+1)+'"]');o&&(o.setAttribute("aria-checked",String(a==="hue-animation-stop")),o.disabled=a==="hue-animation-disabled")})}function Or(e,t,n){let i=!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||e.entity?.startsWith("scene.")),a=!!e.selection_entity&&n?.states?.[e.selection_entity]?.state===e.name&&(!e.selection_light||n?.states?.[e.selection_light]?.state==="on");return{available:i,selected:a}}function rl(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function Rr(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function Br(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return Le(e,n,i);let a=e.states?.[n],r=a?.attributes?.brightness;if(t.light_reading==="brightness"){if(!a||["unknown","unavailable"].includes(a.state))return"—";let o=(e.language||e.locale?.language||"").startsWith("fr");return a.state==="off"?o?"Éteinte":"Off":Number.isFinite(r)?Rr(a)+" %":o?"Allumée":"On"}return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(a?.state)||!Number.isFinite(r)||r<=0?Le(e,n):e.formatEntityAttributeValue?.(a,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(r,255)/255)}function ol(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function sl(e,t,n){let i=v("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let a=t==="light"?ne("mdi:lightbulb"):null;a&&i.append(a);let r=v("span","name",i),o=t==="light"?v("span","state",i):null;return{button:i,name:r,state:o,icon:a,mode:t}}function ll(e,t,n,i){let a=i.states?.[n.entity],{available:r,selected:o}=Or(n,a,i),s=n.name??a?.attributes?.friendly_name??n.entity??"";W(e.name,s),e.button.disabled=!r,e.button.setAttribute("aria-label",s);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",rl(n.palette)),e.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:Ni;else{e.state.hidden=n.show_state===!1,W(e.state,Br(i,n));let c=it(a,!1);e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let u=n.light_reading==="brightness"?a?.state==="on"?J(n.color,""):"var(--secondary-text-color)":"";e.icon.style.color=J(n.icon_color,c?"rgb("+c.join(",")+")":u),e.button.setAttribute("aria-pressed",String(a?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:Ni}ee(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function cl(e,t){let n=v("div","brightness",e),i=v("button","preset-main",n),a=ne("mdi:lightbulb");v("span","icon",i).append(a);let r=v("span","name",i),o=v("output","",i),s=v("input","",n);s.type="range",s.min="0",s.max="100",s.step="1",s.dataset.pinIndex="1";let l={wrap:n,button:i,name:r,out:o,input:s,icon:a};return s.addEventListener("pointerdown",()=>{l.dragging=!0}),s.addEventListener("pointercancel",()=>{l.dragging=!1,Ti(l,t,l.config,l.hass)}),s.addEventListener("input",()=>{s.style.setProperty("--brightness",s.value+"%"),W(o,s.value+" %")}),s.addEventListener("change",()=>{l.dragging=!1;let c=ol(l.config.entity,s.value);!s.disabled&&c&&ue(l.hass,t,l.config.entity,c,s)===!1&&Ti(l,t,l.config,l.hass)}),s.addEventListener("pointerup",()=>{l.dragging=!1}),s.addEventListener("blur",()=>{l.dragging=!1}),l}function Ti(e,t,n,i){e.hass=i,e.config=n;let a=i.states?.[n.entity],r=Rr(a),{available:o}=Or(n,a,i),s=a?.attributes?.supported_color_modes;e.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(c=>c==="onoff"||c==="unknown"),e.wrap.style.setProperty("--accent",J(n.color)),e.icon.icon=n.icon||a?.attributes?.icon||"mdi:lightbulb";let l=n.name??a?.attributes?.friendly_name??n.entity??"";W(e.name,l),e.dragging||(e.input.value=String(r??0),e.input.style.setProperty("--brightness",e.input.value+"%"),W(e.out,r==null?"—":r+" %")),e.input.setAttribute("aria-label",tl(i,"Luminosité","Brightness")+" · "+l),ee(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??Ni})}function qr(e,t,n){let i=t.mode||"light";if(i==="animation"){al(e,t,n);return}let a=nl(e,"hue-"+i),r=e.host;i==="brightness"?(a.control??=cl(a.card,r),Ti(a.control,r,t,n)):(a.tile??=sl(a.card,i==="scene"?"scene":"light"),ll(a.tile,r,t,n)),il(a,t,n)}var Wr=Symbol("signature-reaction-dispatched"),Pi=Symbol("signature-reaction-is-current"),Dr=e=>/\{[\{%#]/.test(e);function Vr(e,t,n,i,a){let r=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,u=[],p=[],h=new Map,m=new Set,x=_=>{let I=Number(_);return Number.isFinite(I)&&I>0?Math.min(I,86400)*1e3:0},b=()=>r.location.pathname+r.location.search+r.location.hash,f=_=>_===!0||_===1||["true","on","yes","1"].includes(String(_).trim().toLowerCase()),y=_=>typeof _=="string"?_.trim()||null:Number.isFinite(_)?_:null,w=(_,I)=>!I||Object.entries(I).every(([Y,X])=>X&&typeof X=="object"&&!Array.isArray(X)?w(_?.[Y],X):JSON.stringify(_?.[Y])===JSON.stringify(X)),E={capture:!0,passive:!0},M=!1,L,S=o.now(),k=!1,d,N,g=!1,T=_=>{let I=_.host,Y=I.hass??_.hass,X=I._config??_.config;return I.isConnected&&!I.editMode&&!I.preview&&Y?.connection===e&&Y?.user?.id===t&&!!Y?.user?.is_admin===_.admin&&X?.reactions===_.options},A=()=>{if(N&&T(N))return N;N=void 0;for(let _ of c)if(T(_)){N=_;break}return N},C=()=>!M&&!k&&e.connected!==!1&&!!A(),z=(_,I)=>{_.warning!==I&&(_.warning=I,i.console.warn("Signature Reactions [règle "+_.number+"]: "+I))},P=_=>{if(_)try{Promise.resolve(_()).catch(()=>{})}catch{}},V=_=>{l(_.delayTimer),_.delayTimer=void 0,_.generation++;for(let I of[...m])I.entry===_&&I.cancel()},Z=(_,I,Y)=>{let X=h.get(_);X||(X={active:!0,callbacks:new Set([Y])},h.set(_,X),Promise.resolve(e.subscribeMessage(de=>{if(X.active&&!M)for(let ke of X.callbacks)ke(de)},I)).then(de=>{X.active?X.unsubscribe=de:P(de)}).catch(()=>{if(!(!X.active||M))for(let de of u)de.subscription===_&&z(de,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),X.callbacks.add(Y)},Q=_=>{_.defaultPrevented||_.detail?.[Wr]?.()},$=(_,I,Y)=>{let X=A();if(!C()||!X||!_?.action||_.action==="none"||_.action==="navigate"&&!re(_.navigation_path))return;let de={action:"tap",config:{entity:X.config.entity,tap_action:_}},ke=b();de[Pi]=()=>C()&&T(X)&&b()===ke&&(!Y||Y()),I&&(de[Wr]=I),X.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:de}))},K=_=>typeof _=="string"?Dr(_):_&&typeof _=="object"&&Object.values(_).some(K),te=async(_,I,Y,X)=>{if(!X)return I;let de=!1,ke=_.data,Pe=async Me=>Array.isArray(Me)?Promise.all(Me.map(Pe)):Me&&typeof Me=="object"?Object.fromEntries(await Promise.all(Object.entries(Me).map(async([We,ge])=>[We,await Pe(ge)]))):typeof Me!="string"||!Dr(Me)?Me:new Promise(We=>{let ge={active:!0,entry:_};m.add(ge);let xt=Oe=>{ge.active&&(ge.active=!1,l(ge.timer),m.delete(ge),P(ge.unsubscribe),We(Oe))};ge.cancel=()=>{de=!0,xt(void 0)},ge.timer=s(ge.cancel,1e4),Promise.resolve(e.subscribeMessage(Oe=>{Oe?.error||!C()||Y!==_.generation?ge.cancel():xt(Oe?.result)},{type:"render_template",template:Me,variables:{event:{data:ke},user_id:t},report_errors:!0})).then(Oe=>{ge.active?ge.unsubscribe=Oe:P(Oe)}).catch(ge.cancel)}),yt=await Pe(I);return de?(C()&&Y===_.generation&&z(_,"paramètre Jinja invalide ou indisponible ; action annulée."),null):yt},B=()=>{d&&(l(d.timer),d=null)},R=()=>{for(let _ of p)d&&(l(_.idleTimer),_.idleTimer=void 0),!_.idleTimer&&!_.idleFired&&!d&&!M&&(_.idleTimer=s(()=>{if(_.idleTimer=void 0,o.now()<S+_.idleAfter){R();return}C()&&(_.idleFired=!0,g=!0,j(_,{}))},Math.max(0,S+_.idleAfter-o.now())))},U=()=>{let _=d;if(!(!_||!C())){if(B(),!_.expected||b()===_.expected){let I=_.entry.generation;$(_.action,void 0,()=>_.entry.generation===I)}S=o.now(),R()}},re=_=>{if(typeof _!="string"||!_||!/^(\/|\?|#)/.test(_)||_.startsWith("//"))return null;try{let I=new URL(_,r.location.href);return I.origin===r.location.origin?I.pathname+I.search+I.hash:null}catch{return null}},me=async _=>{if(!C())return;let{rule:I}=_,Y=_.generation,X=await te(_,I.action,Y,_.actionTemplate),de=_.returnAfter||I.return_on_false,ke=de&&(I.return_mode==="action"||!!I.return_action),Pe=ke?await te(_,I.return_action,Y,_.returnTemplate):null;if(!C()||Y!==_.generation||!X||ke&&!Pe)return;let yt=X.action==="navigate"?re(X.navigation_path):null;if(X.action==="navigate"&&!yt){z(_,"destination interne invalide.");return}let Me=de?d?.entry===_?d.origin:b():void 0,We=_.returnAfter,ge=()=>Y===_.generation;if(!de){$(X,void 0,ge),S=o.now(),R();return}let xt=!1;$(X,()=>{if(xt||!C()||Y!==_.generation)return;if(xt=!0,!yt&&!ke){z(_,"le retour précédent nécessite une action de navigation.");return}let Oe=ke?Pe:{action:"navigate",navigation_path:Me,navigation_replace:!0};B(),d={entry:_,origin:Me,expected:yt,action:Oe,deadline:We?o.now()+We:0},We&&(d.timer=s(U,We)),S=o.now(),R()},ge)},j=(_,I)=>{if(!C())return;V(_),_.data=I;let Y=_.generation,X=_.delay;X?_.delayTimer=s(()=>{_.generation===Y&&me(_)},X):me(_)},H=(_,I)=>{if(I?.error){V(_),_.seeded=!1,_.initial=!1,z(_,"template invalide ; aucune action exécutée.");return}let Y=_.onChange?y(I?.result):f(I?.result),X=Y!==null&&Y!==!1,de=_.value,ke=_.seeded,Pe=_.initial!==!1;_.initial=!1,(X||!_.onChange)&&(_.value=Y),_.seeded=!0,C()&&(X&&(ke?Y!==de:Pe&&_.rule.fire_on_load===!0)&&j(_,{}),X||(V(_),_.rule.return_on_false&&d?.entry===_&&U()))},O=()=>{C()&&d?.expected&&b()!==d.expected&&(B(),S=o.now(),R())},G=_=>{if(!(_.isTrusted===!1||!C())&&(S=o.now(),g)){g=!1;for(let I of p)I.idleFired=!1;R()}},se=()=>{k=!0;for(let _ of u)_.seeded=!1,_.initial=!1,V(_)},we=()=>{k=!1;for(let _ of u)_.seeded=!1;d?.deadline&&(l(d.timer),d.timer=s(U,Math.max(0,d.deadline-o.now()))),S=o.now(),R()},_e=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],Se={add(_){l(L),c.add(_),Ce&&_.host.addEventListener("hass-action",Q),d?.deadline&&d.deadline<=o.now()&&(l(d.timer),d.timer=s(U,0)),d||R()},remove(_,I){c.delete(_),Ce&&_.host.removeEventListener("hass-action",Q),N===_&&(N=void 0),c.size||(l(L),I?Se.dispose():L=s(()=>Se.dispose(),2e4))},dispose(){if(!M){M=!0,l(L),B();for(let _ of u)V(_),l(_.idleTimer);for(let _ of h.values())_.active=!1,P(_.unsubscribe);for(let _ of[...m])_.cancel();if(p.length)for(let _ of _e)r.removeEventListener(_,G,E);Ce&&(r.removeEventListener("location-changed",O),r.removeEventListener("popstate",O),r.removeEventListener("hashchange",O)),e.removeEventListener?.("disconnected",se),e.removeEventListener?.("ready",we);for(let _ of c)_.host.removeEventListener("hass-action",Q);c.clear(),N=void 0,a()}}};for(let _ of n){let I=_.trigger==="idle"?x(_.seconds):0,Y={rule:_,number:u.length+1,generation:0,seeded:!1,onChange:_.on_change===!0,delay:x(_.delay),returnAfter:x(_.return_after),idleAfter:I,actionTemplate:K(_.action),returnTemplate:K(_.return_action)};u.push(Y),_.trigger==="idle"&&p.push(Y)}let Ce=u.some(_=>_.returnAfter||_.rule.return_on_false),bt=!1;if(Se.start=_=>{if(!(M||bt)){if(_.hass.user?.id!==t){Se.dispose();return}bt=!0;for(let I of u)if(I.rule.trigger!=="idle"){if(I.rule.trigger==="template"){if(typeof I.rule.template!="string"||!I.rule.template.trim())continue;I.subscription="template:"+I.rule.template,Z(I.subscription,{type:"render_template",template:I.rule.template,variables:{user_id:t},report_errors:!0},Y=>H(I,Y));continue}_.hass.user?.is_admin&&(I.subscription="event:"+I.rule.event_type,Z(I.subscription,{type:"subscribe_events",event_type:I.rule.event_type},Y=>{C()&&A()?.hass.user?.is_admin&&w(Y?.data,I.rule.event_data)&&j(I,Y.data||{})}))}}},p.length)for(let _ of _e)r.addEventListener(_,G,E);return Ce&&(r.addEventListener("location-changed",O),r.addEventListener("popstate",O),r.addEventListener("hashchange",O)),e.addEventListener?.("disconnected",se),e.addEventListener?.("ready",we),Se}var Hr=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:a=()=>{}})=>{let r=t.startsWith("fr"),o=r?"Code requis":"PIN required",s=r?"Code PIN":"PIN",l=r?"Valider":"Confirm",c=r?"Afficher le code":"Show PIN",u=document.createElement("dialog");u.className="signature-pin-dialog",u.setAttribute("aria-label",o),u.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(A=>'<button type="button" data-digit="'+A+'">'+A+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let p=u.querySelector("form"),h=u.querySelector("input"),m=u.querySelector(".signature-pin-error"),x=u.querySelector("[data-reveal]"),b=u.querySelector("[data-clear]"),f=[...u.querySelectorAll("[data-digit]")],y=u.querySelector('button[type="submit"]');u.querySelector("h2").textContent=o,h.setAttribute("aria-label",s),h.placeholder=s,u.querySelector("[data-close]").setAttribute("aria-label",r?"Annuler":"Cancel"),b.setAttribute("aria-label",r?"Effacer le code":"Clear PIN"),x.setAttribute("aria-label",c),y.setAttribute("aria-label",l),h.inputMode="none",h.readOnly=!0;let w=!1,E=!1,M=!1,L=()=>/^[0-9]+$/.test(h.value),S=()=>{h.disabled=x.disabled=w||E,f.forEach(A=>{A.disabled=w||E}),b.disabled=w||E||!h.value,y.disabled=w||E||!L()},k=()=>{h.type="password",x.setAttribute("aria-pressed","false"),x.setAttribute("aria-label",c)},d=()=>{M||(M=!0,h.value="",k(),u.open&&u.close(),u.remove(),a())},N=A=>{!w&&!E&&!M&&(h.value+=A,S(),h.focus())};f.forEach(A=>A.addEventListener("click",()=>N(A.dataset.digit))),b.addEventListener("click",()=>{h.value="",S(),h.focus()}),h.addEventListener("input",S),x.addEventListener("click",()=>{let A=h.type==="password";h.type=A?"text":"password",x.setAttribute("aria-pressed",String(A)),x.setAttribute("aria-label",A?r?"Masquer le code":"Hide PIN":c),h.focus()}),u.addEventListener("keydown",A=>{if(A.key==="Escape"){A.preventDefault(),A.stopPropagation(),d();return}w||E||A.ctrlKey||A.metaKey||A.altKey||(/^[0-9]$/.test(A.key)?(A.preventDefault(),N(A.key)):["Backspace","Delete"].includes(A.key)?(A.preventDefault(),h.value=A.key==="Delete"?"":h.value.slice(0,-1),S()):A.key==="Enter"&&A.target===h&&(A.preventDefault(),y.disabled||p.requestSubmit()))}),u.querySelector("[data-close]").addEventListener("click",d);let g=A=>{let{left:C,right:z,top:P,bottom:V}=u.getBoundingClientRect();return A.target===u&&(A.clientX<C||A.clientX>z||A.clientY<P||A.clientY>V)},T=!1;u.addEventListener("pointerdown",A=>{T=g(A)}),u.addEventListener("pointercancel",()=>{T=!1}),u.addEventListener("click",A=>{let C=T&&g(A);T=!1,C&&(A.preventDefault(),A.stopPropagation(),d())}),u.addEventListener("cancel",A=>{A.preventDefault(),d()}),u.addEventListener("close",d),p.addEventListener("submit",async A=>{if(A.preventDefault(),M||w||E||!L()||!p.reportValidity())return;if(!n()){h.value="",m.textContent=r?"Cette commande n’est plus disponible.":"This control is no longer available.",m.hidden=!1,E=!0,S();return}w=!0,m.hidden=!0;let C=h.value;h.value="",k(),S();try{let z=await i(C);if(M)return;z?(m.textContent=z,m.hidden=!1):d()}catch{if(M)return;m.textContent=r?"La commande a échoué. Réessayez.":"Action failed. Try again.",m.hidden=!1}finally{w=!1,M||(S(),h.focus())}}),S(),e.append(u);try{u.showModal(),h.focus()}catch{d()}return{dialog:u,dismiss:d}},ji=`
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
`;var Pt=new WeakMap,$r=["hass-action","hass-more-info"];function Kr(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function Ii(e,t){let n=0,i=!0;for(let a=t;a;a=a.parentNode??a.host)if(!n&&a.dataset?.pinIndex&&(n=Number(a.dataset.pinIndex)||0),(a.hidden||a.disabled||a.getAttribute?.("aria-disabled")==="true")&&(i=!1),a===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var dl=[...new Set([...ji.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function ul(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let r of dl)t.style.setProperty(r,n.getPropertyValue(r));let i=t.attachShadow({mode:"open"}),a=document.createElement("style");return a.textContent=ji,i.append(a),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function pl(e,t,n,i){let{host:a,options:r,user:o}=e,{index:s,available:l}=Ii(a,t);if(!l)return;if(!Kr(r,o,s))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:c,wrapper:u}=ul(a),p=e.hass.language||e.hass.locale?.language||"en",h=p.startsWith("fr"),m=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?ht(String(r.code)):null),x={};return e.pending=x,new Promise((b,f)=>{let y=()=>{let M=Ii(a,t);return Pt.get(a)===e&&e.pending===x&&M.available&&M.index===s&&(!i||i())&&(!a.hass||a.hass.user?.id===o&&a.hass.connection===e.connection)};x.current=y;let E=Hr({root:c,lang:p,available:y,onDismiss:()=>{e.pending===x&&(e.pending=void 0),u.remove(),b()},onSubmit:M=>{if(typeof m!="string"||!/^[a-f0-9]{64}$/i.test(m))return h?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(ht(M)!==m.toLowerCase())return h?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!y())return h?"Commande expirée.":"Action expired.";try{b(n())}catch(L){f(L)}}});x.dismiss=E.dismiss})}function Fi(e){let t=Pt.get(e);if(t){Pt.delete(e),t.pending?.dismiss();for(let n of $r)e.removeEventListener(n,t.intercept,!0)}}function Ur(e,t,n){let i=t.pin,a=Pt.get(e);if(a&&a.config===t&&a.user===n.user?.id&&a.connection===n.connection){a.hass=n;return}if(Fi(e),!i||i.enabled===!1)return;let r=new WeakSet,o={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(r.delete(s))return;let l=s.composedPath()[0],{index:c}=Ii(e,l);if(!Kr(i,o.user,c))return;s.preventDefault(),s.stopImmediatePropagation();let u=structuredClone(s.detail);if(u&&typeof u=="object")for(let p of Object.getOwnPropertySymbols(s.detail))u[p]=s.detail[p];pl(o,l,()=>{let p=new CustomEvent(s.type,{detail:u,bubbles:!0,composed:!0,cancelable:!0});r.add(p),l.dispatchEvent(p)},u?.[Pi])},Pt.set(e,o);for(let s of $r)e.addEventListener(s,o.intercept,!0)}var zn=new WeakMap,Jr=new WeakMap,Gr=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function Oi(e){return Array.isArray(e)?e.map(Oi):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,Oi(e[t])])):e}function ml(e,t,n){let i=new Map;for(let a of Array.isArray(e.rules)?e.rules:[]){if(!a||a.enabled===!1||!Gr(a.users,t)||a.trigger==="event"&&(!n||typeof a.event_type!="string"||!a.event_type.trim())||!["event","template","idle"].includes(a.trigger)||!a.action?.action||a.trigger==="template"&&(typeof a.template!="string"||!a.template.trim())||a.trigger==="idle"&&!(Number(a.seconds)>0&&Number.isFinite(Number(a.seconds))))continue;let{id:r,name:o,users:s,enabled:l,...c}=a;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let u=JSON.stringify(Oi(c));i.has(u)||i.set(u,c)}return i}function Ri(e,t){let n=zn.get(e);n&&(zn.delete(e),n.session?.remove(n,t))}function Xr(e){Ri(e,!1)}function Yr(e,t,n){let i=t?.reactions,a=n?.user?.id,r=!!n?.user?.is_admin,o=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!a||!o||!Gr(i.users,a)){Ri(e,!0);return}let s=zn.get(e);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.options===i){s.config=t,s.hass=n;return}let l=ml(i,a,r),c=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===a&&s.admin===r&&s.signature===c){Object.assign(s,{config:t,options:i,hass:n});return}Ri(e,!0);let u={host:e,hass:n,config:t,options:i,user:a,admin:r,connection:o,signature:c};if(zn.set(e,u),!l.size)return;let p=Jr.get(o);p||Jr.set(o,p=new Map);let h=JSON.stringify([a,c]),m=p.get(h);if(!m){let x=e.ownerDocument?.defaultView||window;m=Vr(o,a,[...l.values()],x,()=>{p.get(h)===m&&p.delete(h)}),p.set(h,m)}u.session=m,m.add(u),m.start(u)}var hl={compact:$t,square:ca,thermostat:Yi,cover:ea,humidifier:ra,activities:Qn,room:Ra,panel:Ba,header:vr,navigation:wr,weather:Ar,wind_rose:zr,flow:Ir,hue:qr},fl={compact:Kt,thermostat:Zi,cover:ta,humidifier:oa,activities:xa,room:sn,panel:sn,header:xn,navigation:xn,weather:kr,wind_rose:Er,flow:Li,hue:En},gl=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function bl(e,t){let n=["header","navigation"].includes(t)?Ei(e):void 0,i=new Set([...oe(e),...Ft(e,n)]),a=new Set,r=!1;function o(s){if(!(!s||typeof s!="object")){s.condition==="location"&&(r=!0),s.condition==="screen"&&typeof s.media_query=="string"&&a.add(s.media_query);for(let[l,c]of Object.entries(s))["pin","reactions"].includes(l)||(gl(c)?i.add(c):typeof c=="object"&&o(c))}}return o(e),{ids:[...i],queries:a,location:r}}var Bi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static getConfigElement(){return document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){return Wi(this.kind,t,n,i)}setConfig(t){let n=this.constructor.kind;jt(t,n),this._stop(),this._config=t,this._fields=wa(t),this._watch=bl(t,n),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){let t=this.constructor.kind;return t==="humidifier"?this._config?.light_entity?4:2:{square:2,thermostat:2,cover:2,room:2,panel:3,wind_rose:4,flow:5}[t]??1}getGridOptions(){return Di(this.constructor.kind,this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),Xr(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],fl[this.constructor.kind]?.(this.shadowRoot),Fi(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this.constructor.kind,i=this._last,a=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){if(this._stop(),this._connection=t.connection,this._templates=_a(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()}),this._templateChanged=!0,!["activities","header","navigation"].includes(n)){let o=()=>{this._dirty=!0,this._schedule()};this._listeners.push(qi(this._config,t.connection,o))}if(n!=="activities")for(let o of this._watch.queries){let s=matchMedia(o),l=()=>{this._dirty=!0,this._schedule()};s.addEventListener("change",l),this._listeners.push(()=>s.removeEventListener("change",l))}}Ur(this,this._config,t),Yr(this,this._config,t),!(!r&&!a&&i&&t.connection===i.connection&&t.language===i.language&&t.locale===i.locale&&t.themes===i.themes&&t.user===i.user&&t.entities===i.entities&&t.config===i.config&&t.localize===i.localize&&(!this._watch.location||t.states===i.states)&&this._watch.ids.every(o=>t.states[o]===i.states[o]))&&(this._templateChanged&&(this._templateChanged=!1,this._renderConfig=this._fields.length?structuredClone(this._templates.config):this._config,this._fields.length&&qn(this._config,this._renderConfig)),this._last=t,hl[n](this.shadowRoot,this._renderConfig,t,this._config))}},Zr=window.customCards??=[],Qr=()=>(document.querySelector("home-assistant")?.hass?.language||document.documentElement.lang).startsWith("fr");for(let[e,[t,n,i,a]]of Object.entries(Tn)){let r=Pn(e);customElements.get(r)||customElements.define(r,class extends Bi{static kind=e}),Zr.some(o=>o.type===r)||Zr.push({type:r,get name(){return"Signature "+(Qr()?t:n)},get description(){return Qr()?i:a},preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards/blob/main/docs/familles.md"})}
