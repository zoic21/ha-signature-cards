/*! Signature Cards v1.3.8 | GPL-3.0-only */
function Ga(t,e){return(Array.isArray(e)?e:[e]).flatMap(i=>{let r=typeof i=="string"&&t.states?.[i];return r?[i,r.state]:[i]})}function zn(t,e){let n=t.states?.[e]?.state??e;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var Xa=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function ie(t){return typeof t?.condition=="string"&&(!Xa.has(t.condition)||t.condition==="numeric_state"&&typeof t.value_template=="string")}function re(t,e){if(t.condition==="time"&&Array.isArray(t.weekdays)){let{weekdays:p,...d}=t;return p.length&&(d.weekday=p),d}if(t.condition!=="numeric_state"||typeof t.value_template!="string")return t;let{entity:n,entity_id:i,value_template:r,...a}=t,o=i??n??e,l="{% set value = "+(t.attribute?"state.attributes.get("+JSON.stringify(t.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+r,c=p=>({...a,entity_id:p,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(c)}:c(o)}function Ya(t){return t.includes(!1)?!1:t.includes(void 0)?void 0:!0}function Qa(t){return t.includes(!0)?!0:t.includes(void 0)?void 0:!1}function Mn(t,e,n,i){if(!e||typeof e!="object")return;if(e.enabled===!1)return!0;let r=e.condition??"state";if(ie(e))return i?i(e):to(t.connection,e,n);if(["and","or","not"].includes(r)){if(!Array.isArray(e.conditions))return;let o=e.conditions.filter(l=>l?.enabled!==!1).map(l=>Mn(t,l,n,i));if(r==="and")return Ya(o);let s=Qa(o);return r==="not"&&s!==void 0?!s:s}if(r==="view_columns")return!0;if(r==="user")return Array.isArray(e.users)&&e.users.includes(t.user?.id);if(r==="screen")return typeof e.media_query=="string"&&!!globalThis.matchMedia?.(e.media_query).matches;if(r==="location"){let o=t.user?.id,s=o&&Object.values(t.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(e.locations)&&e.locations.includes(s.state)}let a=e.entity??e.entity_id??n;if(r==="state"){if(typeof a!="string")return;let o=t.states?.[a],s=o&&e.attribute?o.attributes?.[e.attribute]:o?.state??"unavailable";if(e.state==null&&e.state_not==null)return;let l=Ga(t,e.state??e.state_not).some(c=>s!=null&&c!=null&&String(s)===String(c));return e.state!=null?l:!l}if(r==="numeric_state"){if(e.above==null&&e.below==null)return;let o=e.below==null?1/0:zn(t,e.below),s=e.above==null?-1/0:zn(t,e.above);return(Array.isArray(a)?a:[a]).some(l=>{let c=t.states?.[l],p=zn(t,e.attribute?c?.attributes?.[e.attribute]:c?.state);return Number.isFinite(p)&&p>s&&p<o})}}function _t(t,e,n,i){return e==null?!0:Array.isArray(e)?e.every(r=>Mn(t,r,n,i)===!0):typeof e=="object"&&Mn(t,e,n,i)===!0}var Ln=new WeakMap;function to(t,e,n){return Ln.get(t)?.get(JSON.stringify(re(e,n)))?.result}function Oi(t,e,n){if(!e?.subscribeMessage)return()=>{};let i=Ln.get(e);i||Ln.set(e,i=new Map);let r=new Set;function a(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(f=>a(f,l));return}if(!ie(s)){a(s.conditions,l);return}let c=re(s,l),p=JSON.stringify(c);if(r.has(p))return;r.add(p);let d=i.get(p);d||(d={listeners:new Set},i.set(p,d),d.subscription=Promise.resolve().then(()=>e.subscribeMessage(f=>{if(!(typeof f.result!="boolean"||d.result===f.result)){d.result=f.result;for(let m of d.listeners)m()}},{type:"subscribe_condition",condition:c})).catch(()=>{})),d.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(p=>o(p,l));return}let c=s.entity||l;a(s.visibility??s.conditions,c);for(let p of["main","bottom","group","buttons","sub_buttons","sub_button","information"])o(s[p],c)}for(let s of["sub_buttons","sub_button","information"])o(t[s],t.entity);return()=>{for(let s of r){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(c=>c?.()).catch(()=>{})))}}}function _(t,e,n){let i=document.createElement(t);return e&&(i.className=e),t==="button"&&(i.type="button"),n?.append(i),i}function R(t,e){let n=String(e??"");t.textContent!==n&&(t.textContent=n)}function jt(t,e){let n=t.root.host;(e?!t.ownsHidden:n.hidden)||(t.ownsHidden=!e,n.hidden=!e,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:e},bubbles:!0,composed:!0})))}var Re=new Map,Nn=36e5,eo=24*Nn;function kt(t,e,n=0){let i=Re.get(e);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},Re.size>=32&&Re.clear(),Re.set(e,i));let r=l=>{let c=i.formatter.formatToParts(l),p=d=>Number(c.find(f=>f.type===d).value);return Date.UTC(p("year"),p("month")-1,p("day"))},a=r(t)+n*eo;if(i.dates.has(a))return i.dates.get(a);let o=(a-36*Nn)/1e3,s=(a+36*Nn)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);r(l*1e3)<a?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(a,s*1e3),s*1e3}var ve=new WeakMap,Fi=new WeakMap,no=`
:host{display:block;color:var(--primary-text-color)}
table{width:100%;border-spacing:0;font:inherit;font-size:13px;font-variant-numeric:tabular-nums}
caption{text-align:start;font-weight:600;font-size:14px}
.heading{display:flex;align-items:center;justify-content:space-between;min-height:34px}
th,td{padding:5px 6px;text-align:start}th:last-child,td:last-child{text-align:end}
button{color:inherit;background:var(--secondary-background-color);border:0;border-radius:50%;min-width:34px;min-height:34px;cursor:pointer}
[hidden]{display:none!important}.message{text-align:center!important}
`;async function io(t,e,n){let i=t.config?.time_zone||"UTC",r=Math.min(366,Math.max(1,Math.trunc(Number(e.days)||30))),a=kt(n,i),o=kt(n,i,1-r),s=m=>new Date(m).toISOString(),l={types:["change"]};e.units&&(l.units=e.units);let[c,p]=await Promise.all([o===a?{}:t.callWS({type:"recorder/statistics_during_period",statistic_ids:[e.entity],period:"day",start_time:s(o),end_time:s(a-1),...l}),t.callWS({type:"recorder/statistic_during_period",statistic_id:e.entity,fixed_period:{start_time:s(a),end_time:s(n)},...l})]);if(!c||typeof c!="object"||Array.isArray(c)||!p||typeof p!="object"||Array.isArray(p))throw Error("Invalid recorder response");let d=c[e.entity]??[];if(!Array.isArray(d))throw Error("Invalid daily statistics");let f=d.map(({start:m,change:b})=>({start:typeof m=="number"?m:Date.parse(m),change:b})).filter(m=>m.start>=o&&m.start<a);return f.push({start:a,change:p.change}),f.filter(m=>Number.isFinite(m.change)&&(!e.positive_only||m.change>0)).sort((m,b)=>b.start-m.start)}function ro(t,e,n,i){let r=t.connection||t,a=Fi.get(r);a||Fi.set(r,a=new Map);let o=JSON.stringify([e.entity,e.days,e.units,e.positive_only,t.config?.time_zone,i]),s=a.get(o);if(s&&n-s.at<3e4)return s.result;a.size>=64&&a.delete(a.keys().next().value);let l=io(t,e,n);return a.set(o,{at:n,result:l}),l}function ao(t){let e=_("style");e.textContent=no;let n=_("table","history"),i=_("caption","",n),r=_("div","heading",i),a=_("span","title",r),o=_("button","toggle",r),s=_("tr","",_("thead","",n)),l=_("th","",s),c=_("th","",s);l.scope=c.scope="col";let p=_("tbody","",n);t.replaceChildren(e,n);let d={root:t,expanded:!1};function f(){let{hass:b,config:g,rows:h}=d,y=b.locale?.language||b.language||"en",k=y.startsWith("fr");R(a,g.name||b.states?.[g.entity]?.attributes.friendly_name||g.entity),R(l,g.date_label||"Date"),R(c,g.value_label||(k?"Variation":"Change"));let A=Math.max(1,Math.trunc(+g.visible_rows||5));if(o.hidden=!h||h.length<=A,o.textContent=d.expanded?"⌃":"⌄",o.setAttribute("aria-expanded",String(d.expanded)),o.setAttribute("aria-label",d.expanded?k?"Replier":"Collapse":k?"Tout afficher":"Show all"),p.replaceChildren(),!h?.length){let M=_("td","message",_("tr","",p));M.colSpan=2,R(M,d.failed?k?"Historique indisponible":"History unavailable":h?k?"Aucun historique":"No history":k?"Chargement de l’historique…":"Loading history…");return}let C=new Intl.DateTimeFormat(y,{timeZone:b.config?.time_zone||"UTC",day:"numeric",month:"short",year:"numeric"}),L=new Intl.NumberFormat(y,{minimumFractionDigits:2,maximumFractionDigits:2}),S=g.unit??b.states?.[g.entity]?.attributes.unit_of_measurement??"";for(let M of d.expanded?h:h.slice(0,A)){let u=_("tr","",p);R(_("td","",u),C.format(M.start));let P=M.change>0&&M.change<.005?"<"+L.format(.01):L.format(M.change);R(_("td","",u),[P,S].filter(Boolean).join(" "))}}async function m(){if(clearTimeout(d.timer),!d.config||d.config.popup&&!t.host.preview&&!t.host.editMode&&location.hash!==d.config.popup||d.pending)return;let b=Date.now(),g=b-(d.lastRead||0),h=d.hass.states?.[d.config.entity]?.last_updated,y=d.failed?6e4:h!==d.stamp?3e4:3e5,k=d.hass.config?.time_zone||"UTC",A=kt(b,k);if(d.today===A&&g<y){d.timer=setTimeout(m,Math.min(y-g,kt(b,k,1)-b));return}d.today=A,d.pending=!0,d.lastRead=b,d.stamp=h;try{d.rows=await ro(d.hass,d.config,b,A),d.failed=!1}catch{d.rows=[],d.failed=!0}ve.get(t)===d&&(d.pending=!1,f(),m())}o.addEventListener("click",()=>{d.expanded=!d.expanded,f()});for(let b of["hashchange","location-changed","popstate"])window.addEventListener(b,m);return d.paint=f,d.refresh=m,d.dispose=()=>{clearTimeout(d.timer);for(let b of["hashchange","location-changed","popstate"])window.removeEventListener(b,m)},ve.set(t,d),d}function Pn(t){ve.get(t)?.dispose(),ve.delete(t)}function Wi(t,e,n){let i=ve.get(t);(!i||i.config!==e)&&(Pn(t),i=ao(t)),i.config=e,i.hass=n,i.paint(),i.refresh()}var Di={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function $(t,e="var(--blue-color, #2196f3)"){if(typeof t!="string"||!t.trim())return e;let n=t.trim(),i=n.toLowerCase();return Object.hasOwn(Di,i)?`var(--${i}-color, ${Di[i]})`:globalThis.CSS?.supports("color",n)?n:e}function W(t){if(typeof t!="number"&&(typeof t!="string"||!t.trim()))return null;let e=Number(t);return Number.isFinite(e)?e:null}function oo(t){if(typeof t!="string")return null;let e=t.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(e)return e.length===3&&(e=Array.from(e,r=>r+r).join("")),e.match(/../g).map(r=>Number.parseInt(r,16));let n=t.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(r=>r<=255)?i.map(Math.round):null}function so(t,e){if(t?.enabled===!1||!Array.isArray(t?.values))return null;let n=[];for(let o of t.values){let s=W(o?.value),l=oo(o?.color);s!==null&&l&&n.push({at:s,rgb:l})}if(!n.length)return null;n.sort((o,s)=>o.at-s.at);let i=W(e);if(i===null)return"var(--secondary-text-color, #888)";let r=o=>`rgb(${o.join(", ")})`,a=n[0];for(let o of n.slice(1)){if(i<=o.at){if(t.transition==="hard"||i<=a.at)return r(a.rgb);let s=(i-a.at)/(o.at-a.at);return r(a.rgb.map((l,c)=>Math.round(l+s*(o.rgb[c]-l))))}a=o}return r(a.rgb)}function zt(t,e,n,i){let r=n.states?.[i],a=e.color_thresholds,o=n.states?.[a?.entity||i],s=a?.attribute?o?.attributes?.[a.attribute]:o?.state,l=so(a,s),c=$(e.color),p=l||$(e.background||e.color);t.style.color=l||$(e.icon_color,c),t.style.backgroundColor=l&&a.background===!1||e.show_background===!1?"transparent":`color-mix(in srgb, ${p} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let d=!r||["unknown","unavailable"].includes(r.state),f=W(e.icon_opacity);i&&d&&(f=W(e.icon_opacity_unavailable)??f),t.style.opacity=f===null?"":String(Math.max(0,Math.min(1,f)));let m=$(e.icon_border_color,"");t.style.boxShadow=m?`inset 0 0 0 2px ${m}`:""}var lo=/^[a-z0-9_]+\.[a-z0-9_]+$/,co=/^(entity|entity_id|entities|entity_ids|primary|secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,uo={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},po={active:"mdi:exclamation",pending:"mdi:clock-outline"},mo={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},In="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",On=new WeakMap,Ri=new WeakMap,Tn=new WeakMap;function Wn(t){return typeof t=="string"&&lo.test(t)}function ct(t){if(!t||typeof t!="object")return[];let e=On.get(t);if(e)return e;let n=new Set;function i(a){Wn(a)&&n.add(a)}function r(a,o){if(typeof a=="string"){if(co.test(o)&&i(a),/\{[\{%]|\$\{/.test(a)){for(let s of a.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of a.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(a))for(let s of a)r(s,o);else if(a&&typeof a=="object")for(let[s,l]of Object.entries(a))if(s==="alert_manager")for(let c of Object.keys(l?.entities||{}))i(c);else["cards","card","pin","signature_pin","reactions","signature_reactions"].includes(s)||r(l,s)}return i(t.entity),r(t,""),e=Object.freeze([...n]),On.set(t,e),e}function Fn(t,e){let n=t?.sensors?.[e];return Wn(n)?n:uo[e]}function we(t,e){if(e===void 0)return t;if(!e||typeof e!="object")return e;let n={...t,...e};for(let i of["sensors","colors","icons","entities"])t?.[i]&&e[i]&&(n[i]={...t[i],...e[i]});return n}function qe(t,e){let n=t?.alert_manager,i=e??(t?.layout==="activities"&&Array.isArray(t.items)?t.items:void 0),r=i?i.map(o=>we(n,o?.alert_manager)):[];(!i||t.layout==="header")&&r.push(n);let a=new Set;for(let o of r)o!==!1&&(a.add(Fn(o,"active")),a.add(Fn(o,"pending")));return[...a]}var qi={records:new Map,truncated:!1};function fo(t,e,n){let i=e.states?.[n],r=t.get(n);if(!i)return t.delete(n),qi;if(r?.source===i)return r.index;let a=Number(i.state);if(!Number.isInteger(a)||a<=0)return t.delete(n),qi;let o=i.attributes?.alerts_revision;if(o!=null&&r?.revision===o&&r.count===a&&r.source.last_changed===i.last_changed)return r.source=i,r.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let d of l){if(typeof d?.id!="string"||!Wn(d.entity_id))continue;let[f,m]=d.id.split(":");if(!f||!m)continue;let b=f==="rule"?null:f,g={id:d.id,pack:b,rule:b?null:m},h=s.get(d.entity_id);h?h.push(g):s.set(d.entity_id,[g])}let c=Number(i.attributes?.alerts_omitted)>0,p={records:s,truncated:c};return t.set(n,{source:i,revision:o,count:a,index:p}),p}function jn(t,e){return t!=null&&Object.hasOwn(t,e)?t[e]:void 0}function ho(t,e,n,i){let r=jn(n?.entities,e);if(r?.exclude===!0)return null;let a=null;for(let l of t){if(Array.isArray(r?.exclude)&&r.exclude.includes(l.pack??l.rule))continue;let c,p;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(r?.packs||{},l.pack))continue;c=jn(n?.packs,l.pack),p=jn(r?.packs,l.pack)}let d=[p,r,c,n];i==="pending"&&d.find(f=>f?.ignore_pending!=null)?.ignore_pending===!0||(!a||l.id<a.record.id)&&(a={record:l,policies:d})}if(!a)return null;let o=mo[i],s=po[i];for(let l of a.policies.reverse()){o=$(l?.colors?.[i],o);let c=l?.icons?.[i];typeof c=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(c)&&(s=c)}return{id:a.record.id,entity:e,state:i,icon:s,color:o}}function Be(t,e,n=ct(e)){let i=e?.alert_manager;if(i===!1||!n.length||!t)return null;let r=t.connection||t,a=Ri.get(r);a||Ri.set(r,a=new Map);let o=!1;for(let s of["active","pending"]){let l=fo(a,t,Fn(i,s));o||=l.truncated;for(let c of n){let p=l.records.get(c);if(!p)continue;let d=ho(p,c,i,s);if(d)return{...d,truncated:o}}}return null}function dt(t,e,n){if(e?.alert_manager?.show_badge===!1)return null;let i=Be(t,e,n);if(!i)return null;let r=(t.locale?.language||t.language||"").toLowerCase().startsWith("fr"),a=i.state==="active"?r?"Alerte active":"Active alert":r?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",a),o.title=i.truncated?a+(r?" · Liste des alertes partielle":" · Partial alert list"):a,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${In})`,o.style.boxShadow=`0 0 0 2px ${In}`,o.style.color=e?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function xt(t,e,n,i){let r=n?.alert_manager?.color_card===!0?Be(e,n,i):null,a=Tn.get(t);if(!r){a&&t.style.backgroundColor===a.applied&&(t.style.backgroundColor=a.original),Tn.delete(t);return}let o=a&&t.style.backgroundColor===a.applied?a.original:t.style.backgroundColor;t.style.backgroundColor=`color-mix(in srgb, ${r.color} 16%, ${In})`,Tn.set(t,{original:o,applied:t.style.backgroundColor})}function Dn(t,e){!t||!e||typeof t!="object"||typeof e!="object"||(On.set(e,Object.freeze([...new Set([...ct(t),...ct(e)])])),Array.isArray(t.items)&&t.items.forEach((n,i)=>Dn(n,e.items?.[i])))}function At(t,e,n){let i=t?.states?.[e];if(!i)return"—";if(n){let r=i.attributes[n];return r==null?"—":t.formatEntityAttributeValue?.(i,n)??String(r)}return typeof t.formatEntityState=="function"?t.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(r=>r!=null&&r!=="").join(" ")}function ut(t){let e=document.createElement("ha-icon");return e.icon=t,e.setAttribute("aria-hidden","true"),e}function Ve(t){if(typeof t!="string"||!t.trim()||/[\u0000-\u001f]/.test(t))return null;try{let e=new URL(t,document.baseURI);return/^(https?:)$/.test(e.protocol)?e.href:null}catch{return null}}function Bi(t,e,n){let i=t?.states?.[e];if(n.icon||i?.attributes.icon||!i)return ut(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let r=document.createElement("ha-state-icon");return r.hass=t,r.stateObj=i,r.setAttribute("aria-hidden","true"),r}function It(t,e,n={}){let i=n.illustration||n.image,r=typeof i=="object"&&i?i:{image:i},a=t?.themes?.darkMode,o=a==null?null:a?r.image_dark:r.image_light,s=t?.states?.[e]?.attributes.entity_picture,l=r.media_artwork===!0&&Ve(s),c=l||Ve(o)||Ve(r.image)||!i&&!n.icon&&Ve(s);if(!c)return Bi(t,e,n);let p=Math.min(16,Math.max(1,Math.trunc(Number(r.columns))||1)),d=Math.min(16,Math.max(1,Math.trunc(Number(r.rows))||1)),f=a?r.index_dark??r.index:r.index,m=Number(f??0),b=!l&&(p>1||d>1);if(b&&(!Number.isInteger(m)||m<0||m>=d*p||f==="")){let y=document.createElement("span");return y.dataset.artwork="empty",y.setAttribute("aria-hidden","true"),y}let g=document.createElement("img");g.alt="",g.draggable=!1,g.decoding="async";let h=document.createElement("span");if(h.dataset.artwork=b?"atlas":"image",h.setAttribute("aria-hidden","true"),h.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",g.addEventListener("error",()=>h.replaceChildren(Bi(t,e,n)),{once:!0}),b){let y=(k,A)=>A===1?0:Math.max(-50,Math.min(50,Number(k)||0));g.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(g.style,{width:p*100+"%",height:d*100+"%",left:-(m%p*100+y(a?r.offset_x_dark??r.offset_x:r.offset_x,p))+"%",top:-(Math.floor(m/p)*100+y(a?r.offset_y_dark??r.offset_y:r.offset_y,d))+"%"})}else g.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return g.src=c,h.append(g),h}function vt(t,e,n,i={action:"more-info"},r){let a=typeof i=="string"?{action:i}:i;return!a||a.action==="none"?void 0:(r?.getRootNode?.().host===e?r:e).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:a},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var Rn=new WeakMap;function Q(t,e,n,i,r={}){let a=Rn.get(t);if(a){Object.assign(a,{hass:e,host:n,entityId:i,config:r});return}let o={hass:e,host:n,entityId:i,config:r};Rn.set(t,o);let s,l,c,p=!1,d=!1,f=h=>{let y=o.config[h+"_action"];return y&&y!=="none"&&y.action!=="none"},m=h=>{t.isConnected&&vt(o.hass,o.host,o.entityId,o.config[h+"_action"],t)},b=h=>{for(let y of h.composedPath()){if(y===t)break;if(y?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||Rn.has(y))return!0}return!1},g=()=>{clearTimeout(s),c=null};t.addEventListener("pointerdown",h=>{b(h)||h.button!==0||h.isPrimary===!1||(g(),d=p=!1,c=[h.clientX,h.clientY],f("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,p=!0,m("hold")},500)))}),t.addEventListener("pointermove",h=>{c&&Math.hypot(h.clientX-c[0],h.clientY-c[1])>8&&(d=!0,g())});for(let h of["pointercancel","pointerleave"])t.addEventListener(h,()=>{c&&(d=!0),g()});t.addEventListener("pointerup",g),t.addEventListener("contextmenu",h=>{!b(h)&&f("hold")&&h.preventDefault()}),t.addEventListener("click",h=>{if(!b(h)){if(h.stopPropagation(),p||d){p=d=!1;return}if(!f("double_tap")||h.detail===0){m("tap");return}l!=null?(clearTimeout(l),l=null,m("double_tap")):l=setTimeout(()=>{l=null,m("tap")},260)}}),t.tagName!=="BUTTON"&&t.tagName!=="A"&&(t.hasAttribute("role")||t.setAttribute("role","button"),t.hasAttribute("tabindex")||(t.tabIndex=0),t.addEventListener("keydown",h=>{!b(h)&&!h.repeat&&(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),h.stopPropagation(),m("tap"))}))}var ae=`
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
`;function $t(t,e=_("button","select-face")){let n=!e.firstChild,i=n?_("span","selector-icon",e):null,r=n?_("span","caption",e):null,a=ut("mdi:chevron-down");a.className="chevron",e.append(a),e.slot="trigger";let o=_("div","sub selector"),s=_("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(e);let l=_("select","selector-fallback",o),c,p,d,f=[],m;function b(h,y){if(!c||l.disabled||h===d||!c.options.includes(h))return;let{hass:k,id:A,domain:C,media:L}=c;vt(k,t,A,{action:"perform-action",perform_action:C+(L?".select_source":".select_option"),target:{entity_id:A},data:L?{source:h}:{option:h}},y)}s.addEventListener("wa-select",h=>b(h.detail?.item?.value,e)),l.addEventListener("change",()=>{let h=l.value;l.value=d,b(h,l)});function g(h,y,k,A=!1,C={}){let L=y?.split(".")[0],S=L==="media_player",M=h.states?.[y],u=M?.attributes?.[S?"source_list":"options"],P=Array.isArray(u)?u:[];c={hass:h,id:y,domain:L,media:S,options:P};let x=JSON.stringify(P);if(x!==p){for(let w of f)w.remove();f=P.map(w=>{let E=_("ha-dropdown-item");return E.setAttribute("value",w),R(E,w),E}),s.append(...f),l.replaceChildren(...P.map(w=>new Option(w,w))),p=x}d=(S?M?.attributes?.source:M?.state)??"",l.value=d;for(let w of f)w.toggleAttribute("selected",w.getAttribute("value")===d);l.disabled=e.disabled=A||!P.length||!["select","input_select","media_player"].includes(L)||["unknown","unavailable"].includes(M?.state),l.disabled&&s.open&&(s.open=!1);let N=k||M?.attributes?.friendly_name||y||"—";if(l.setAttribute("aria-label",N),e.setAttribute("aria-label",N),e.title=N,e.tabIndex=customElements.get("ha-dropdown")?0:-1,n){let w=S?d:M&&At(h,y);R(r,C.show_state===!1?C.name:w||C.name||N);let E=C.show_icon===!1?void 0:C.icon;E!==m&&(i.replaceChildren(...E?[ut(E)]:[]),m=E),i.hidden=!E}}return{el:o,face:e,chevron:a,select:l,update:g}}var go=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function Ot(t,e,n,i){let r=t.states?.[e],a=n?r?.attributes?.[n]:r?.state,o=W(a),s=o!==null,l=s&&!n?String(r?.attributes?.unit_of_measurement??""):"";if(s&&!n&&Number.isInteger(i)&&i>=0&&i<=6){let f=new Intl.NumberFormat(t.locale?.language||t.language,{maximumFractionDigits:i}).format(o);return{value:f,unit:l,text:l?`${f} ${l}`:f,numeric:s}}let c=String(At(t,e,n)??"—"),p=l&&c.endsWith(l)?c.slice(0,-l.length).trimEnd():c,d=l&&!c.endsWith(l)?`${c} ${l}`:c;return{value:p,unit:l,text:d,numeric:s}}function Lt(t,e,n){if(e==null)return{text:"",entity:void 0};if(typeof e!="object"){let a=String(e);return go.test(a)?{text:Ot(t,a).text,entity:a}:{text:a}}let i=e.entity||n,r=e.text==null?Ot(t,i,e.attribute).text:String(e.text);return e.name&&(r=`${e.name} · ${r}`),{text:`${e.prefix??""}${r}${e.suffix??""}`,entity:i}}var bo=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),yo={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function He(t){let e=t.entity?.split(".")[0],n=yo[e]||(bo.has(e)?"toggle":"none");return t.controls===!1||t.controls==="none"?"none":e==="humidifier"&&t.controls==="humidity"?"humidity":!t.controls||["auto","native"].includes(t.controls)||t.controls===n?n:"none"}function xo(t,e=!1,n="°C"){let i=t?.attributes||{};return e&&!Vi(t)?null:e?Bn(t,i.temperature,i.min_temp,i.max_temp,i.target_temp_step??(n==="°F"?1:.5)):Bn(t,t?.state,i.min,i.max,i.step)}function vo(t){let e=t?.attributes||{};return Bn(t,e.humidity,e.min_humidity??0,e.max_humidity??100,e.target_humidity_step??1)}function Bn(t,e,n,i,r){let[a,o,s,l]=[e,n,i,r].map(W);if([a,o,s,l].includes(null)||l<=0||o>s||["unavailable","unknown"].includes(t?.state))return null;let c=p=>Math.min(s,Math.max(o,Number((a+p*l).toFixed(10))));return{value:a,down:c(-1),up:c(1)}}function Vi(t){let e=t?.attributes?.supported_features;return e==null?t?.attributes?.temperature!=null:e&1?!(t?.state==="heat_cool"&&e&2):!1}function _e(t,e,n){return(t.locale?.language||t.language||"").startsWith("fr")?e:n}function oe(t,e){t.setAttribute("aria-label",e),t.title=e}function qn(t,e="control"){let n=document.createElement("button");return n.type="button",n.className=e,t.append(n),n}function Ft(t,e){return!!((t?.attributes?.supported_features||0)&e)}function Ue(t,e,n){let i=e.entity,r=i?.split(".")[0],a=He(e),o=[],s,l,c,p,d,f=()=>vt(s,n,i,{action:"more-info"}),m=(h,y={})=>vt(s,n,i,{action:"perform-action",perform_action:`${r}.${h}`,target:{entity_id:i},data:y}),b=h=>{s=h,l=s.states?.[i],c=!l||["unknown","unavailable"].includes(l.state);for(let y of o)y();t.hidden=![...t.children].some(y=>!y.hidden)};function g(h,y,k,A,C,L){let S=qn(t);return S.append(ut(h)),S.addEventListener("click",A),o.push(()=>{oe(S,_e(s,y,k)),S.hidden=L?!L():!1,S.disabled=c||(C?!C():!1)}),S}if(a==="toggle"){let h=qn(t,"switch");h.setAttribute("role","switch"),h.addEventListener("click",()=>vt(s,n,i,{action:"toggle"})),o.push(()=>{oe(h,l?.attributes?.friendly_name||e.name||i),h.setAttribute("aria-checked",String(l?.state==="on")),h.disabled=c})}else if(["number","climate","humidity"].includes(a)){let C=function(M){if(p||!d||d[M]===d.value)return;p={before:d.value,timer:setTimeout(()=>{p=void 0,b(s)},5e3)};let u=d[M];b(s),m(`set_${k}`,{[k]:u})},h=a==="climate",y=a==="humidity",k=h?"temperature":y?"humidity":"value",A=()=>y?"%":h?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{d=y?vo(l):xo(l,h,A()),p&&p.before!==d?.value&&(clearTimeout(p.timer),p=void 0)});let L=()=>y?l?.attributes?.humidity!=null:!h||Vi(l);g("mdi:minus","Diminuer","Decrease",()=>C("down"),()=>d&&d.down!==d.value&&!p,L);let S=qn(t);S.addEventListener("click",f),o.push(()=>{S.hidden=!L();let M=d?.value;S.textContent=M==null?"—":`${new Intl.NumberFormat(s.locale?.language||s.language,{maximumFractionDigits:10}).format(M)}${A()?` ${A()}`:""}`,oe(S,`${_e(s,"Détails","Details")} · ${S.textContent}`)}),g("mdi:plus","Augmenter","Increase",()=>C("up"),()=>d&&d.up!==d.value&&!p,L)}else if(a==="cover"){let y=function(k){if(l?.attributes?.assumed_state)return!0;let A=W(l?.attributes?.current_position);return k?l?.state!=="opening"&&(A===null?l?.state!=="open":A<100):l?.state!=="closing"&&(A===null?l?.state!=="closed":A>0)},h=k=>Ft(l,k);g("mdi:chevron-up","Ouvrir","Open",()=>m("open_cover"),()=>y(!0),()=>h(1)),g("mdi:stop","Arrêter","Stop",()=>m("stop_cover"),null,()=>h(8)),g("mdi:chevron-down","Fermer","Close",()=>m("close_cover"),()=>y(!1),()=>h(2))}else if(a==="media"){let h=()=>l?.state==="playing",y=()=>["off","standby"].includes(l?.state),k=e.hide||{},A=()=>y()?"turn_on":"turn_off";g("mdi:power","Marche / arrêt","Power",()=>m(A()),null,()=>!k.power_button&&Ft(l,y()?128:256)),g("mdi:skip-previous","Précédent","Previous",()=>m("media_previous_track"),()=>!y(),()=>!k.previous_button&&Ft(l,16)),g("mdi:skip-next","Suivant","Next",()=>m("media_next_track"),()=>!y(),()=>!k.next_button&&Ft(l,32));let C=()=>h()?Ft(l,1)?"media_pause":"media_stop":"media_play",L=g("mdi:play","Lecture","Play",()=>m(C()),()=>!y(),()=>!k.play_pause_button&&Ft(l,h()?4097:16384));o.push(()=>{let P=C(),x={media_pause:"pause",media_stop:"stop",media_play:"play"}[P];L.firstChild.icon=`mdi:${x}`;let N=P==="media_stop"?_e(s,"Arrêter","Stop"):h()?"Pause":_e(s,"Lecture","Play");oe(L,N)});let S=g("mdi:volume-high","Couper le son","Mute",()=>m("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!y(),()=>!k.volume_button&&Ft(l,8));o.push(()=>{let P=l?.attributes?.is_volume_muted===!0;S.firstChild.icon=P?"mdi:volume-off":"mdi:volume-high",S.setAttribute("aria-pressed",String(P)),P&&oe(S,_e(s,"Rétablir le son","Unmute"))});let M=()=>!k.volume_button&&Ft(l,1024)&&!Ft(l,4);g("mdi:volume-minus","Baisser le volume","Volume down",()=>m("volume_down"),()=>!y(),M),g("mdi:volume-plus","Monter le volume","Volume up",()=>m("volume_up"),()=>!y(),M);let u=document.createElement("input");u.type="range",u.min="0",u.max="100",u.step="1",t.append(u),u.addEventListener("change",()=>{m("volume_set",{volume_level:Number(u.value)/100})===!1&&(u.value=String(Math.round((W(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let P=W(l?.attributes?.volume_level);u.hidden=k.volume_button===!0||!Ft(l,4),u.disabled=c||y()||P===null,u.matches(":active")||(u.value=String(Math.round((P??0)*100))),oe(u,"Volume"),u.setAttribute("aria-valuetext",`${u.value} %`)})}else if(a==="select"){let h=$t(n);t.append(h.el),o.push(()=>h.update(s,i,e.name,c,{...e,show_state:!0}))}return{update:b,dispose(){clearTimeout(p?.timer)}}}function Hi(t,e,n){let{entity:i,min:r,max:a,step:o=1,end_value:s,unit:l=""}=e,c=_("div","range",t),p=_("output","range-value",c),d=_("input","range-input",c),f=_("span","range-error",c);f.hidden=!0,f.setAttribute("role","alert"),d.type="range",d.min=r,d.max=s==null?a:a+o,d.step=o;let m,b,g=!1,h;function y(C){let L=C==null?"—":C===s?s:[C,l].filter(S=>S!=="").join(" ");c.style.setProperty("--range-fill",(Number(d.value)-r)/(Number(d.max)-r)*100+"%"),R(p,L),d.setAttribute("aria-valuetext",L)}let k=()=>s!=null&&Number(d.value)>a?s:d.value;function A(C){m=C;let L=m.states?.[i],S=L?.state;if(b!==void 0&&S===b&&(clearTimeout(h),b=void 0),d.disabled=!L||["unknown","unavailable"].includes(S)||b!==void 0,d.setAttribute("aria-label",e.label||L?.attributes?.friendly_name||i),b!==void 0||g)return;let M=S!=null&&S!==""&&Number.isFinite(Number(S));d.value=s!=null&&S===s?d.max:M?Math.min(Number(S),a):r,y(s!=null&&S===s||M?S:null)}d.addEventListener("input",()=>{g=!0,f.hidden=!0,y(k())});for(let C of["blur","pointercancel"])d.addEventListener(C,()=>{g=!1,A(m)});return d.addEventListener("change",()=>{g=!1;let C=k();if(C===m.states[i]?.state){A(m);return}let L=i.split(".")[0];if(vt(m,n,i,{action:"perform-action",perform_action:L+".set_value",target:{entity_id:i},data:{value:L==="input_text"?C:Number(C)}},d)===!1){A(m);return}b=C,d.disabled=!0,h=setTimeout(()=>{b=void 0,R(f,(m.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),f.hidden=!1,A(m)},8e3)}),{update:A,dispose(){clearTimeout(h)}}}var $e=`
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
.name { font-weight:var(--signature-font-weight-semibold,600); letter-spacing:-.2px; line-height:1.15; }
.name.two-lines { display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:2; white-space:normal; }
.secondary { color:var(--secondary-text-color,#777); font-size:var(--signature-secondary-font-size,13px); line-height:1.25; text-align:start; }
.secondary.action { position:relative; pointer-events:auto; }
.secondary.multiline { white-space:normal; overflow-wrap:anywhere; }
.value { position:relative; display:inline-flex; gap:4px; align-items:baseline; font-size:var(--signature-compact-value-font-size,20px); font-weight:var(--signature-font-weight-medium,500); line-height:1.1; font-variant-numeric:tabular-nums; min-width:0; }
.value:not(.textual) { overflow:visible; }
.value .reading { min-width:0; overflow:hidden; text-overflow:ellipsis; }
.value.textual { font-size:16px; font-weight:400; color:var(--secondary-text-color,#777); }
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
${ae}
input[type=range] { width:clamp(50px,15vw,80px); margin:0; accent-color:var(--accent); }
.mode-badge { position:absolute; display:grid; place-items:center; z-index:2; inset-inline-start:-4px; bottom:-4px; width:14px; height:14px; background:var(--surface); color:var(--primary-text-color); border:1px solid currentColor; border-radius:50%; font-size:9px; font-weight:700; line-height:1; pointer-events:auto; }
.mode-badge::after { content:''; position:absolute; inset:-15px; border-radius:50%; }
`;var Je=new WeakMap,Ke={action:"more-info"},Ui={action:"none"},wo=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function _o(t,e,n){if(typeof t.icon_color=="string"&&t.icon_color.trim()||n==="media")return t;if(n==="climate"){let a={heating:"orange",preheating:"orange",cooling:"blue"}[e?.attributes?.hvac_action];return{...t,icon_color:a||(e?.state==="off"?"var(--secondary-text-color)":t.color)}}let i=e?.state??"";return!(/\d/.test(i)||String(e?.attributes?.unit_of_measurement??"").includes("°"))&&wo.has(i)?t:{...t,icon_color:"var(--primary-text-color, #202124)"}}function ko(t,e){let{fill:n,entity:i}=e;if(!n||n.enabled===!1||!["none","toggle"].includes(He(e)))return null;let r=t.states?.[i],a=W(r?.state),o=n.reference_entity&&t.states?.[n.reference_entity],s=W(n.reference_entity?o?.state:n.max);return n.reference_entity&&(r?.attributes?.unit_of_measurement??"")!==(o?.attributes?.unit_of_measurement??"")||a===null||s===null||s<=0?null:Math.min(100,Math.max(0,a/s*100))}function Ao(t,e,n){if(!n||!e.includes("**")){R(t,e);return}if(t.dataset.boldText===e&&t.querySelector("strong"))return;t.dataset.boldText=e;let i=e.split(/(\*\*[^*]+\*\*)/g);t.replaceChildren(...i.map(r=>{if(!r.startsWith("**")||!r.endsWith("**"))return document.createTextNode(r);let a=_("strong");return a.textContent=r.slice(2,-2),a}))}function So(t){let e=t.sub_buttons??t.sub_button;return(Array.isArray(e)?e:[...e?.main||[],...e?.bottom||[]]).flatMap(r=>Array.isArray(r?.buttons)?r.buttons:[r]).filter(Boolean).map((r,a)=>{let o=typeof r=="string"?{entity:r}:r,s=t.sub_button_styles?.[o.css_class]??t.sub_button_styles?.[a+1];return{...o,...s}})}function Co(t,e,n,i,r,a){let o=n.entity||r.entity;if(n.type==="select"||n.sub_button_type==="select"){let m=$t(i);return t.append(m.el),m.el.dataset.pinIndex=String(a+1),m.el.dataset.classes=n.css_class||"",m.el.classList.toggle("flat",n.show_background===!1),b=>{m.el.hidden=!_t(b,n.visibility??n.conditions,o),m.update(b,o,n.name,!1,n)}}let s=n.type==="mode_badge"&&r.show_icon!==!1,l=n.type==="switch"||n.type==="toggle",c=_("button",s?"mode-badge":l?"switch":"sub",s?e:t);c.dataset.classes=n.css_class||"",c.dataset.pinIndex=String(a+1);let p=!l&&!s&&n.show_icon!==!1&&(n.icon||n.show_icon===!0||!n.show_state&&!n.name)?_("span","sub-icon",c):null,d=l?null:_("span","caption",c),f;return c.classList.toggle("flat",!!n&&(n.show_background===!1||n.color_thresholds?.background===!1)),l&&c.setAttribute("role","switch"),m=>{if(c.hidden=!_t(m,n.visibility??n.conditions,o),c.hidden)return;let b=m.states?.[o],g=Ot(m,o,n.attribute),h=n.name??(n.show_name||s?b?.attributes?.friendly_name:"");s&&!n.name&&(h=b?.state==="on"?"Auto":b?.state==="off"?(m.language||"").startsWith("fr")?"Manuel":"Manual":"—");let y=n.show_state??(!p&&!h&&!l),k=[n.show_name===!1?"":h,y?g.text:""].filter(Boolean).join(" "),A=String(k||h||b?.attributes?.friendly_name||o||"—"),C=W(n.opacity);if(c.style.opacity=C===null?"":String(Math.max(0,Math.min(1,C))),l&&n.color&&c.style.setProperty("--switch-accent",$(n.color,"var(--accent)")),!l&&!s&&n.color&&!p&&(c.style.color=$(n.color,"")),!s&&!l&&n.show_background!==!1&&n.background&&(c.style.backgroundColor=$(n.background,"")),c.setAttribute("aria-label",A),c.title=A,d&&R(d,s?A.charAt(0):k),l&&c.setAttribute("aria-checked",String(b?.state==="on"||b?.state==="locked")),p){let S=[n.icon||b?.attributes?.icon,b?.attributes?.entity_picture,!!b];(!f||S.some((M,u)=>M!==f[u]))&&(p.replaceChildren(It(m,o,{icon:n.icon})),f=S),p.firstChild?.localName==="ha-state-icon"&&(p.firstChild.hass=m,p.firstChild.stateObj=b),(n.color||n.icon_color||n.color_thresholds)&&(zt(p,{...n,show_background:!1},m,o),n.color_thresholds&&n.color_thresholds.background!==!1&&n.show_background!==!1&&(c.style.backgroundColor=`color-mix(in srgb, ${p.style.color} 16%, var(--surface))`))}s&&n.background&&(c.style.backgroundColor=$(n.background,"")),s&&n.color&&(c.style.color=$(n.color,""));let L=l||s?{action:"toggle"}:o?Ke:Ui;Q(c,m,i,o,{...n,tap_action:n.tap_action??L})}}function Eo(t,e){let n=_("style");n.textContent=$e;let i=_("ha-card");i.classList.toggle("commands-only",e.commands_only===!0),t.replaceChildren(n,i);let r=_("div","gauge",i),a=_("button","main",i),o=_("div","identity",i),s=_("span","icon-box",o),l=_(e.icon_actions?"button":"span","icon",s),c=_("span","words",o),p=_("span","name",c),d=_("button","secondary",c),f=e.value_style==="button"&&!!e.entity,m=_(e.entity?"button":"span","value",i),b=_("span","reading",m),g=_("span","unit",m),h=_("div","subs",i),y=_("div","controls",i);e.sub_buttons_position==="end"&&i.append(h);let k=e.range&&Hi(i,e.range,t.host),A=Ue(y,e,t.host),C=So(e),L=new Map;function S(E){if(!E)return h;if(!L.has(E)){let z=_("div","lane",h);z.dataset.group=E,L.set(E,z)}return L.get(E)}let M=C.map((E,z)=>Co(S(E.group_name),s,E,t.host,e,z)),u=ct(e),P,x,N={root:t,config:e,card:i,update:w,dispose(){A.dispose(),k?.dispose()}};function w(E){let z=e.entity,j=E.states?.[z],B=He(e),X=e.compact_mode==="value",G=e.name??j?.attributes?.friendly_name??z??"—",K=!!z||[e.tap_action,e.hold_action,e.double_tap_action].some(Boolean),J=e.tap_action??(z?Ke:Ui);a.hidden=!K,a.setAttribute("aria-label",String(G)),Q(a,E,t.host,z,{...e,tap_action:J}),i.style.setProperty("--accent",$(e.color)),i.dataset.controlKind=B,i.classList.toggle("no-hover",e.hover===!1),i.classList.toggle("tinted",String(e.color_background).toLowerCase()==="true"),i.style.borderColor=$(e.border_color,"");let at=W(e.flat_button_padding);at!==null&&i.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,at))}px`);let Et=ko(E,e);r.hidden=Et===null,Et!==null&&i.style.setProperty("--fill",`${Et}%`),p.hidden=e.show_name===!1,p.classList.toggle("two-lines",e.name_lines===2||!X),R(p,String(G));let nt=Ot(E,z,e.attribute,e.precision);if(e.state!=null){let et=String(e.state),ht=et.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);nt={text:et,value:ht?ht[1].trim():et,unit:ht?.[2]||"",numeric:W(et)!==null||!!ht}}m.hidden=!X||e.show_state===!1||["number","climate","humidity"].includes(B)||!z&&e.state==null,m.classList.toggle("button",f),m.classList.toggle("flat",e.value_background===!1),m.classList.toggle("textual",!nt.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(nt.value)),z&&(Q(m,E,t.host,z,{tap_action:Ke}),m.setAttribute("aria-label",`${G} · ${nt.text}`)),R(b,nt.value),R(g,nt.unit),g.hidden=!nt.unit;let st=Lt(E,e.secondary,z);e.secondary==null&&!X&&e.show_state!==!1&&(z||e.state!=null)&&(st.text=B==="media"&&j?.attributes?.media_title?[j.attributes.media_title,j.attributes.media_artist].filter(Boolean).join(" · "):nt.text),d.hidden=!st.text,d.classList.toggle("multiline",e.multiline===!0||X&&e.secondary!=null&&e.multiline!==!1),d.classList.toggle("action",!!st.entity),d.tabIndex=st.entity?0:-1,st.entity&&Q(d,E,t.host,st.entity,{tap_action:Ke}),Ao(d,st.text,e.secondary_bold),o.hidden=!!e.commands_only,e.icon_actions&&(l.setAttribute("aria-label",e.icon_actions.label||G),Q(l,E,t.host,z,e.icon_actions));let lt=[!!j,j?.attributes?.entity_picture,j?.attributes?.icon,E.themes?.darkMode];(!P||lt.some((et,ht)=>et!==P[ht]))&&(l.replaceChildren(It(E,z,e)),P=lt),l.firstChild?.localName==="ha-state-icon"&&(l.firstChild.hass=E,l.firstChild.stateObj=j),zt(l,_o(e,j,B),E,z),l.hidden=e.show_icon===!1,x?.remove(),x=dt(E,e,u),x?(s.append(x),s.style.minWidth=l.hidden?"16px":""):s.style.minWidth="",s.hidden=l.hidden&&!x;for(let et of M)et(E);for(let et of L.values())et.hidden=![...et.children].some(ht=>!ht.hidden);h.hidden=![...h.children].some(et=>!et.hidden),k?.update(E),A.update(E),xt(i,E,e,u),e.commands_only&&jt(N,!h.hidden||t.host.editMode||t.host.preview)}return N}function Ze(t,e,n){let i=Je.get(t);if(!i||i.config!==e||i.card.parentNode!==t){let r=i?.ownsHidden;i?.dispose(),i=Eo(t,e),i.ownsHidden=r,Je.set(t,i),r&&!e.commands_only&&jt(i,!0)}i.update(n)}function Ge(t){let e=Je.get(t);e&&jt(e,!0),e?.dispose(),Je.delete(t)}var zo=`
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
.reserve-detail .body { padding-bottom:17px }
.auto { min-height:0; height:100% }
.auto .body { position:relative; inset:auto; padding:9px; grid-template-rows:36px auto auto }
.auto.no-icon .body { padding-inline:11px }
.auto .body:has(.secondary[hidden]):has(.buttons[hidden]) { grid-template-rows:36px auto }
[hidden] { display:none!important }
`,$i=new WeakMap;function bt(t,e){let n=document.createElement(t);return n.className=e,t==="button"&&(n.type="button"),n}function Mo(t){let e=$i.get(t);if(e?.card.parentNode===t)return e;let n=document.createElement("style");n.textContent=zo;let i=bt("ha-card","square"),r=bt("button","surface"),a=bt("div","body"),o=bt("span","main-icon"),s=bt("div","title"),l=bt("button","value"),c=bt("span","number"),p=bt("span","unit");l.append(c,p);let d=bt("button","secondary"),f=bt("span","art");f.setAttribute("aria-hidden","true");let m=bt("div","footer"),b=bt("div","buttons"),g=bt("span","alert");m.append(d,b),a.append(o,s,l,f,m),i.append(r,a,g),t.replaceChildren(n,i);let h={card:i,body:a,surface:r,icon:o,title:s,value:l,number:c,unit:p,secondary:d,art:f,buttons:b,alert:g,subViews:new Map};return $i.set(t,h),h}function Xe(t,e){let n=e==null?"":String(e);t.textContent!==n&&(t.textContent=n)}function Lo(t,e,n){if(t._signatureText===e&&t._signatureBold===n)return;t._signatureText=e,t._signatureBold=n;let r=(n?String(e).split(/(\*\*[^*\n]+\*\*)/g):[String(e)]).map((a,o)=>{if(o%2===0)return document.createTextNode(a);let s=document.createElement("strong");return s.textContent=a.slice(2,-2),s});t.replaceChildren(...r)}function Vn(t,e,n,i){let r=JSON.stringify([n,i.icon,i.image,i.illustration,e.themes?.darkMode,e.states?.[n]?.attributes?.entity_picture,e.states?.[n]?.attributes?.icon,!!e.states?.[n]]);t._signatureArt!==r&&(t.replaceChildren(It(e,n,i)),t._signatureArt=r);let a=t.firstElementChild;return a?.localName==="ha-state-icon"&&(a.hass=e,a.stateObj=e.states?.[n]),a}function No(t){let e=t.sub_buttons;return Array.isArray(e)?e.map((n,i)=>{let r=typeof n=="string"?{entity:n}:n;if(!r||typeof r!="object")return null;let a=t.sub_button_styles||{};return{...a[r.css_class]??a[i+1]??{},...r,entity:r.entity||t.entity,index:i}}).filter(Boolean):[]}function Po(t,e){if(t.auto_height||t.controls==="measure"||e.length!==1)return!1;let[n]=e,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.show_attribute&&!n.attribute}function To(t){return t.type==="switch"&&!t.tap_action?{...t,tap_action:{action:"toggle"}}:t}function jo(t,e,n,i){let{buttons:r,card:a,subViews:o}=t,s=No(n),l=s.filter(m=>_t(i,m.visibility??m.conditions,m.entity)),c=new Set(l.map(m=>m.index));for(let[m,b]of o)c.has(m)||(b.element.remove(),o.delete(m));let p=null;for(let m of l){let b=o.get(m.index);if(!b){let P=bt("button","sub"),x=bt("span","sub-icon"),N=bt("span","sub-label"),w=bt("span","sub-alert");P.append(x,N,w),b={element:P,icon:x,label:N,badge:w},o.set(m.index,b)}let{element:g,icon:h,label:y,badge:k}=b;g.dataset.position=String(m.index+1),g.dataset.pinIndex=String(m.index+1),(g.previousElementSibling!==p||g.parentNode!==r)&&r.insertBefore(g,p?p.nextElementSibling:r.firstElementChild),p=g;let A=i.states?.[m.entity],C=m.type==="switch",L=m.name??A?.attributes?.friendly_name??m.entity??"",S=[];(m.show_name===!0||m.name&&m.show_name!==!1)&&S.push(L),(m.show_state||m.attribute||m.show_attribute)&&S.push(Ot(i,m.entity,m.attribute).text);let M=S.join(" · ");Xe(y,M),y.hidden=!M||C,g.setAttribute("aria-label",[L,...S.filter(P=>P!==L)].filter(Boolean).join(" · ")),g.title=g.getAttribute("aria-label"),g.classList.toggle("switch",C),C?(g.setAttribute("role","switch"),g.setAttribute("aria-checked",["on","locked","open"].includes(A?.state)?"true":"false")):(g.removeAttribute("role"),g.removeAttribute("aria-checked")),h.hidden=m.show_icon===!1||C,h.hidden||Vn(h,i,m.entity,{icon:m.icon}),zt(g,{...m,color:m.color??n.color},i,m.entity);let u=dt(i,n,m.entity?[m.entity]:[]);k.replaceChildren(...u?[u]:[]),Q(g,i,e.host,m.entity,To(m))}r.toggleAttribute("hidden",l.length===0);let d=n.controls==="measure",f=Po(n,s);r.classList.toggle("measure",d),r.classList.toggle("corner",f),a.classList.toggle("has-buttons",l.length>0),a.classList.toggle("has-corner",f&&l.length>0),a.classList.toggle("reserve-detail",d&&n.reserve_measure_detail===!0)}var Ki={tap_action:{action:"more-info"}};function Ji(t,e,n){let i=Mo(t),{card:r,surface:a,icon:o,title:s,value:l,number:c,unit:p,secondary:d,art:f,alert:m}=i,b=e.entity,g=n.states?.[b],h=e.name??g?.attributes?.friendly_name??b??"",y=Lt(n,e.secondary,b),k=y.text.trim()!=="",A=e.state==null?Ot(n,b,e.attribute):{value:String(e.state),unit:"",text:String(e.state)},C=e.unit??A.unit,L=e.illustration||e.image,S=!1;if(L){let w=Vn(f,n,b,e);S=!!w&&(w.localName==="img"||!!w.querySelector("img"))}f.toggleAttribute("hidden",!S),o.toggleAttribute("hidden",e.show_icon===!1||e.show_icon!==!0&&!!L),o.hidden||(Vn(o,n,b,{icon:e.icon}),zt(o,e,n,b)),r.classList.toggle("no-icon",o.hidden),r.classList.toggle("illustrated",S),r.classList.toggle("auto",e.auto_height===!0),r.classList.toggle("no-hover",e.hover===!1),r.classList.toggle("multiline",e.multiline===!0),r.classList.toggle("tint",String(e.color_background).toLowerCase()==="true"),r.classList.toggle("center-value",e.center_value_without_secondary===!0&&!k&&!e.auto_height&&!S&&e.controls!=="measure"),r.style.setProperty("--dp-accent",$(e.color));let M=$(e.border_color,"");r.style.boxShadow=M?"inset 0 0 0 2px "+M:"",Xe(s,h),s.toggleAttribute("hidden",e.show_name===!1),s.title!==h&&(s.title=h),Xe(c,A.value),Xe(p,C),l.toggleAttribute("hidden",e.show_state===!1||A.value==="");let u=[A.value,C].filter(Boolean).join(" ");l.title!==u&&(l.title=u);let P=[h,u].filter(Boolean).join(" · ");l.ariaLabel!==P&&(l.ariaLabel=P),Q(l,n,t.host,b,Ki),d.toggleAttribute("hidden",!k),Lo(d,y.text,e.secondary_bold===!0),d.title!==y.text&&(d.title=y.text),d.toggleAttribute("disabled",!y.entity),d.style.pointerEvents=y.entity?"":"none",y.entity&&Q(d,n,t.host,y.entity,Ki),a.ariaLabel!==h&&(a.ariaLabel=h),Q(a,n,t.host,b,e),jo(i,t,e,n);let x=ct(e),N=dt(n,e,x);m.classList.toggle("on-icon",!o.hidden),m.replaceChildren(...N?[N]:[]),xt(r,n,e,x)}function Ye(t,e=Date.now()){let n=t?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,r=Date.parse(n.media_position_updated_at),a=t.state==="playing"&&Number.isFinite(r),o=Math.min(i??1/0,n.media_position+(a?Math.max(0,e-r)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:a&&(i===null||o<i)}}function qt(t){let e=Math.floor(t/3600),n=Math.floor(t/60)%60;return(e?e+":"+String(n).padStart(2,"0"):String(n))+":"+String(t%60).padStart(2,"0")}var ke=new Map;function Yt(t,e){let n=JSON.stringify([t,e]);return ke.has(n)||(ke.size>=32&&ke.clear(),ke.set(n,new Intl.DateTimeFormat(t,e))),ke.get(n)}function Zi(t,e){let n=Yt("en-CA",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});return Object.fromEntries(n.formatToParts(t).filter(i=>i.type!=="literal").map(i=>[i.type,Number(i.value)]))}function Qe(t,e,n){return kt(t,n,e)}var tn=(t,e)=>Yt("en-CA",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit"}).format(t),Ae=new Map;function Gi(t,e){let n=tn(t,e),i=e+";"+n;return Ae.has(i)||(Ae.size>=8&&Ae.clear(),Ae.set(i,{today:n,tomorrow:tn(Qe(t,1,e),e),cutoff:Qe(t,0,e),first:Qe(t,-7,e),last:Qe(t,366,e)})),Ae.get(i)}var Qt=t=>["true","yes","on","1"].includes(String(t).trim().toLowerCase());function Io(t){if(!Array.isArray(t))throw Error("Invalid calendar response");let e=n=>Date.parse(typeof n=="string"?n:n?.dateTime);return t.map(n=>{let i=e(n.start),r=e(n.end);return{start:i,end:r,station:String(n.summary??"").trim().toLowerCase(),seconds:Math.round((r-i)/1e3),manual:["manual run","run once"].includes(String(n.description??"").trim().toLowerCase())}}).filter(n=>Number.isFinite(n.start)&&n.end>=n.start).sort((n,i)=>n.start-i.start)}var Xi=new WeakMap;function Yi(t,e){let n=t.connection??t,i=e.calendar||e.entity,r=e.logging_entity,a=e.logging_attribute||"logging_enabled",o=JSON.stringify([i,r,a]),s=Xi.get(n);if(s||Xi.set(n,s=new Map),s.has(o))return s.get(o);let l=new Set,c=new Map,p,d=0,f=!1,m=null,b,g,h=[],y={status:"loading",add(A){l.add(A),p??=setInterval(k,6e4)},remove(A){l.delete(A),!l.size&&(clearInterval(p),p=void 0,d++,s.get(o)===y&&s.delete(o))},read(A,C=Date.now()){let L=A.states?.[i];if(!L||["unavailable","unknown"].includes(L.state)){d++,f=!1,m=null,g=void 0,h=[],c.clear(),y.status=L?"unavailable":"missing";return}let S=A.config?.time_zone||"UTC",M=Gi(C,S),u=Qt(A.states?.[r]?.attributes?.[a]),P=JSON.stringify([S,M.today,u]),x=C-m;if(b===P&&(f||m!==null&&x<(y.status==="error"?6e4:3e4)))return;let N=JSON.stringify([P,Object.keys(A.states).filter(z=>z===i||z.includes("opensprinkler")).sort().map(z=>[z,A.states[z]?.last_updated])]);if(y.status==="ready"&&g===N&&x<9e5)return;g=N,b=P,f=!0,m=C,y.status="loading";let w=++d,E=new URLSearchParams({start:new Date(M.first).toISOString(),end:new Date(M.last).toISOString()});Promise.resolve().then(()=>A.callApi("get","calendars/"+encodeURIComponent(i)+"?"+E)).then(z=>{w===d&&(h=Io(z),y.status="ready")}).catch(()=>{w===d&&(h=[],y.status="error")}).finally(()=>{w===d&&(f=!1,c.clear(),k())})},view(A,C,L,S){let M=[...new Set((Array.isArray(A)?A:[]).map(N=>String(N).trim().toLowerCase()).filter(Boolean))].sort(),u=Gi(C,L),P=JSON.stringify([M,u.cutoff,S]);if(!c.has(P)){let N=h.filter(E=>M.includes(E.station)),w=S?N.filter(E=>E.start>=u.first&&E.end<=u.cutoff&&E.end-E.start>=6e4).reverse():[];c.size>=32&&c.clear(),c.set(P,{stationEvents:N,history:w})}let x=c.get(P);return{history:x.history,next:x.stationEvents.find(N=>N.start>=C),today:u.today,tomorrow:u.tomorrow}}};function k(){for(let A of[...l])A()}return s.set(o,y),y}function Qi(t){let e=Math.floor(t/3600),n=[Math.floor(t/60)%60,t%60].map(i=>String(i).padStart(2,"0")).join(":");return e?String(e).padStart(2,"0")+":"+n:n}function Hn(t,e,n,i){let r=Zi(t,n).year===Zi(e,n).year?{}:{year:"numeric"};return Yt(i,{timeZone:n,day:"numeric",month:"short",...r}).format(t)}var Ce=new WeakMap,Nt={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},en=new Set(["off","standby"]),ir=new Set(["switch","light","input_boolean","fan","remote"]),tr={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},Oo=`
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
.command[aria-pressed=true],.command:is([data-mode=play_pause],[data-mode=action]),.step {background:color-mix(in srgb,var(--primary-text-color) 7%,transparent)}
.carousel:not(.chips) .activity.media {
  --media-gutter:8px;--play-pause-inset:4px;padding-inline:var(--media-gutter);gap:8px;
}
.carousel:not(.chips) .activity.media:has(>.command[data-mode=play_pause]:not([hidden])) {
  padding-inline-end:calc(var(--media-gutter) - var(--play-pause-inset));
}
.carousel:not(.chips) .activity.media .main {--art-size:34px;gap:8px}
.activity.media .art [data-artwork=image] {border-radius:8px}
.carousel:not(.chips) .command[data-mode=play_pause] {position:relative;isolation:isolate;background:none}
.carousel:not(.chips) .command[data-mode=play_pause]::before {
  content:"";position:absolute;inset:var(--play-pause-inset,4px);z-index:-1;border-radius:10px;
  background:color-mix(in srgb,var(--primary-text-color) 7%,transparent);
}
.volume {display:flex;align-items:center;gap:3px;flex:0 1 92px;min-width:74px}
.volume input {flex:1;min-width:44px;width:0;height:44px;margin:0;accent-color:var(--primary-color)}
.volume output {min-width:26px;text-align:end;font-size:11px;font-variant-numeric:tabular-nums}
.step {--mdc-icon-size:20px}
:host(:dir(rtl)) .step ha-icon {transform:scaleX(-1)}
.chips {height:56px;position:relative;box-sizing:border-box;padding:0 9px;gap:8px;border-radius:var(--signature-card-border-radius,22px);background:var(--signature-card-background,var(--ha-card-background,var(--card-background-color)))}
.chips .rail {display:flex;align-items:center;gap:8px;overflow:hidden;height:100%}
.chips .activity {height:36px;flex:none;max-width:180px;padding:0 10px 0 4px;box-shadow:none;border:0;border-radius:12px;background:var(--signature-control-background,var(--secondary-background-color))}
.chips .main {--art-size:32px;min-height:0}.chips .name {font-weight:500;font-size:14px}.chips .art {height:32px}
.chips :is(.detail,.step,.command,.volume){display:none}
.chip-link {position:absolute;inset:0;z-index:1;width:100%;border-radius:inherit}
.chip-tail {display:flex;align-items:center;gap:8px;--mdc-icon-size:20px}
.chip-count {display:grid;place-items:center;min-width:36px;height:36px;border-radius:12px;background:var(--signature-control-background,var(--secondary-background-color))}
@media(pointer:coarse){.step {display:none}}
`;function Ee(t){return!!t&&!["unknown","unavailable"].includes(t.state)}function Kt(t,e){return(Number(t?.attributes?.supported_features)&e)!==0}function Fo(t,e){if(t.control&&t.control!=="auto")return t.control;let n=t.entity.split(".")[0];if(ir.has(n))return"power";if(n!=="media_player")return"none";let i=e?.attributes?.device_class;return i==="receiver"&&Kt(e,Nt.volume)?"volume":["tv","projector"].includes(i)&&Kt(e,Nt.turn_on|Nt.turn_off)?"power":Kt(e,Nt.play|Nt.pause)?"play_pause":Kt(e,Nt.volume)?"volume":Kt(e,Nt.turn_on|Nt.turn_off)?"power":"none"}function rr(t,e,n){if(!Ee(e))return;let i=t.entity.split(".")[0],r=en.has(e.state);if(n==="power"){let a=r?"turn_on":"turn_off";if(ir.has(i)||i==="media_player"&&Kt(e,Nt[a]))return i+"."+a}if(i==="media_player"){if(n==="volume"&&Kt(e,Nt.volume))return"media_player.volume_set";if(n==="play_pause"){let a=e.state==="playing"||e.state==="buffering";if(Kt(e,a?Nt.pause:Nt.play))return a?"media_player.media_pause":"media_player.media_play"}}}function ar(t,e,n){return Array.isArray(t.information)||t.secondary!=null||!t.entity.startsWith("media_player.")||!Ee(e)||en.has(e.state)||!e.attributes.media_title||n==="volume"&&e.attributes.source?null:Ye(e)}function Wo(t,e,n){if(!e||typeof e!="object")return"";let i=t.states?.[e.entity||n],r=e.attribute?i?.attributes?.[e.attribute]:i?.state;if(e.text==null&&(!Ee(i)||r==null||r===""))return"";if(e.format!=="time"||e.text!=null)return Lt(t,e,n).text;let a=Date.parse(r);if(!Number.isFinite(a))return"";let o=Yt(t.locale?.language||t.language||"en",{hour:"2-digit",minute:"2-digit",timeZone:t.config?.time_zone}).format(a);return Lt(t,{...e,text:o},n).text}function Do(t,e,n,i,r=ar(e,n,i)){if(Array.isArray(e.information))return e.information.map(o=>Wo(t,o,e.entity)).filter(Boolean).join(" · ");if(e.secondary===!1)return"";if(e.secondary!=null)return Lt(t,e.secondary,e.entity).text;if(!Ee(n))return At(t,e.entity);let a=n.attributes;return i==="volume"&&a.source?a.source:e.entity.startsWith("media_player.")&&!en.has(n.state)&&a.media_title?r?a.media_title+" · "+qt(r.position):a.media_title:At(t,e.entity)}function or(t){let{hass:e,item:n,entity:i,mode:r}=t.current,a=ar(n,i,r);t.ticking=!!a?.ticking;let o=Do(e,n,i,r,null),s=a?" · "+qt(a.position):"";if(t.detail.classList.toggle("with-clock",!!a),t.clock.hidden=!a,a){let c=Math.max(a.position,a.duration??35999),p=" · "+qt(c);t.clock.dataset.reserve!==p&&(t.clock.dataset.reserve=p)}R(t.detailLabel,o),R(t.clockValue,s);let l=[t.name.textContent,o+s].filter(Boolean).join(" · ");t.main.title!==l&&(t.main.title=l)}function sr(t){let e=!document.hidden&&Array.from(t.rows.values()).some(n=>n.ticking);e&&!t.clock?t.clock=setInterval(t.tick,1e3):!e&&t.clock&&(clearInterval(t.clock),t.clock=void 0)}var Se=t=>t==null||t==="none"||t.action==="none";function er(t,e){let{current:n,host:i}=t;if(n.mode==="action"){let o=n.item.command?.tap_action;Se(o)||vt(n.hass,i,n.item.entity,o,t.command);return}let r=rr(n.item,n.entity,n.mode);if(!r)return;let a={action:"perform-action",perform_action:r,target:{entity_id:n.item.entity}};r.endsWith(".volume_set")&&(a.data={volume_level:e/100}),vt(n.hass,i,n.item.entity,a,e==null?t.command:t.input)}function Ro(t){let e=_("article","activity"),n=_("button","main"),i=_("span","art"),r=_("span","copy"),a=_("span","name"),o=_("span","detail"),s=_("span","detail-label",o),l=_("span","detail-clock",o),c=_("span","clock-value",l);r.append(a,o),n.append(i,r);let p=_("button","command"),d=ut("mdi:power");p.append(d);let f=_("label","volume"),m=_("input","level"),b=_("output","percentage");m.type="range",m.min=0,m.max=100,m.step=1,b.setAttribute("aria-hidden","true"),f.append(m,b),e.append(n,p,f);let g={el:e,host:t,main:n,art:i,name:a,detail:o,detailLabel:s,clock:l,clockValue:c,command:p,glyph:d,volume:f,input:m,output:b};p.addEventListener("click",()=>er(g)),m.addEventListener("pointerdown",()=>{clearTimeout(g.reconcile),g.dragging=!0});for(let h of["pointerup","pointercancel","lostpointercapture","blur"])m.addEventListener(h,()=>{g.dragging=!1});return m.addEventListener("input",()=>{b.textContent=m.value+" %"}),m.addEventListener("change",()=>{er(g,Number(m.value)),clearTimeout(g.reconcile),g.reconcile=setTimeout(()=>{!g.dragging&&g.el.isConnected&&g.serverLevel!=null&&(m.value=String(g.serverLevel),b.textContent=g.serverLevel+" %")},2e3)}),g}function qo(t,e,n,i,r){let a=t.current?.hass,o=t.policyParent!==n||t.policyItem!==e;if(!o&&a&&a.connection===i.connection&&a.locale===i.locale&&a.themes===i.themes&&a.entities===i.entities&&a.config===i.config&&a.localize===i.localize&&a.language===i.language&&t.ids.every(m=>a.states?.[m]===i.states?.[m])&&t.alertSensors.every(m=>a.states?.[m]===i.states?.[m]))return;let s=i.states?.[e.entity],l=Fo(e,s);t.current={hass:i,item:e,entity:s,mode:l};let c=e.name??s?.attributes?.friendly_name??e.entity;t.el.classList.toggle("media",e.entity.startsWith("media_player.")),t.el.setAttribute("aria-label",c),t.name.textContent=c,or(t),t.main.disabled=e.tap_action!=null&&Se(e.tap_action)&&Se(e.hold_action)&&Se(e.double_tap_action),Q(t.main,i,t.host,e.entity,e);let p=JSON.stringify([e.entity,e.illustration||e.image,e.icon,s?.attributes?.entity_picture,s?.attributes?.icon,i.themes?.darkMode,!!s]);if(t.artKey!==p){let m=It(i,e.entity,e);t.artwork?t.artwork.replaceWith(m):t.art.append(m),t.artwork=m,t.artKey=p}else t.artwork.localName==="ha-state-icon"&&(t.artwork.hass=i,t.artwork.stateObj=s);o&&(t.policyParent=n,t.policyItem=e,t.policy={alert_manager:we(n.alert_manager,e.alert_manager)},t.alertSensors=qe(t.policy),t.ids=ct(e));let d=t.alertSensors.map(m=>i.states?.[m]);if(o||t.lang!==r||d.some((m,b)=>t.sources[b]!==m)){let m=dt(i,t.policy,t.ids);t.badge?.remove(),m&&t.art.append(m),t.badge=m,t.sources=d,t.lang=r,xt(t.el,i,t.policy,t.ids)}let f=rr(e,s,l);if(t.command.hidden=!["power","play_pause","action"].includes(l),t.volume.hidden=l!=="volume",l==="action"){let m=e.command,b=m?.name||c;t.glyph.icon=m?.icon||"mdi:gesture-tap-button",t.command.dataset.mode=l,t.command.disabled=Se(m?.tap_action),t.command.title=b,t.command.setAttribute("aria-label",b),t.command.removeAttribute("aria-pressed")}else if(!t.command.hidden){let m=["playing","buffering"].includes(s?.state),b=Ee(s)&&!en.has(s.state);t.glyph.icon=l==="power"?"mdi:power":m?"mdi:pause":"mdi:play",t.command.dataset.mode=l,t.command.disabled=!f;let g=l==="power"?r[b?5:4]:r[m?7:6];t.command.title=g+" · "+c,t.command.setAttribute("aria-label",t.command.title),l==="power"?t.command.setAttribute("aria-pressed",String(b)):t.command.removeAttribute("aria-pressed")}if(l==="volume"){let m=s?.attributes?.volume_level,b=typeof m=="number"&&Number.isFinite(m),g=b?Math.round(Math.max(0,Math.min(1,m))*100):null;t.input.disabled=!f||!b,t.input.setAttribute("aria-label",r[8]+" · "+c);let h=g!==t.serverLevel;t.serverLevel=g,!t.dragging&&h&&(t.input.value=String(g??0),t.output.textContent=b?g+" %":"—")}}function Bo(t,e){t.hidden=!e,t.textContent=e?"+"+e:""}function Un(t){let{rail:e,prev:n,next:i}=t;if(t.chips){let o=[...e.children],s=o.map(m=>m.getBoundingClientRect().width),l=s.reduce((m,b)=>m+b,0)+Math.max(0,s.length-1)*8,c=t.frame.clientWidth-18-28,p=l>c?Math.max(36,t.count.offsetWidth)+8:0,d=0,f=0;s.forEach((m,b)=>{d+=m+(b?8:0);let g=d>c-p;o[b].style.visibility=g?"hidden":"",g&&f++}),Bo(t.count,f),n.hidden=i.hidden=!0;return}let r=e.scrollWidth>t.frame.clientWidth+1,a=Math.abs(e.scrollLeft);n.hidden=!r||a<=1,i.hidden=!r||a>=e.scrollWidth-e.clientWidth-1}function nr(t,e){let{rail:n}=t,i=getComputedStyle(n).direction==="rtl",r=n.getBoundingClientRect(),a=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?r.right-l.right:l.left-r.left}),o=e>0?a.find(s=>s>1):a.findLast(s=>s<-1);n.scrollBy({left:(o??e*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function Vo(t){let e=document.createElement("style");e.textContent=Oo;let n=_("div","carousel"),i=_("div","rail");i.tabIndex=0,i.setAttribute("role","region");let r=_("button","step"),a=_("button","step"),o=_("div","empty");r.append(ut("mdi:chevron-left")),a.append(ut("mdi:chevron-right")),r.hidden=a.hidden=!0,n.append(r,i,a,o);let s=_("span","chip-tail",n),l=_("span","chip-count",s);s.append(ut("mdi:chevron-right"));let c=_("button","chip-link",n);t.replaceChildren(e,n);let p={root:t,frame:n,rail:i,prev:r,next:a,empty:o,tail:s,count:l,link:c,rows:new Map,subscriptions:new Map};return n.addEventListener("pointerdown",()=>n.setAttribute("data-pointer","")),p.onTab=d=>{d.key==="Tab"&&n.removeAttribute("data-pointer")},document.addEventListener("keydown",p.onTab,!0),r.addEventListener("click",()=>nr(p,-1)),a.addEventListener("click",()=>nr(p,1)),i.addEventListener("scroll",()=>Un(p),{passive:!0}),p.tick=()=>{if(!document.hidden)for(let d of p.rows.values())d.ticking&&or(d);sr(p)},document.addEventListener("visibilitychange",p.tick),p.observer=new ResizeObserver(()=>{p.navigationFrame=requestAnimationFrame(()=>Un(p))}),p.observer.observe(i),Ce.set(t,p),p}function lr(t){for(let e of t.subscriptions.values())e.disposed=!0,e.stop?.();t.subscriptions.clear()}function Ho(t,e,n){if(t.config===e&&t.connection===n.connection)return;t.connection!==n.connection&&lr(t);let i=new Map;t.itemRules=new WeakMap,t.config=e,t.connection=n.connection;function r(){t.refreshPending||(t.refreshPending=!0,queueMicrotask(()=>{t.refreshPending=!1,Ce.get(t.root)===t&&$n(t.root,t.config,t.hass)}))}function a(o,s,l){if(!o||o.enabled===!1)return;let c=o.condition==="screen"&&typeof o.media_query=="string",p=ie(o)&&n.connection?.subscribeMessage;if(!c&&!p){Array.isArray(o.conditions)&&o.conditions.forEach(g=>a(g,s,l));return}let d=c?o:re(o,s.entity),f=JSON.stringify(d),m=i.get(f)??t.subscriptions.get(f),b=m??{};if(i.set(f,b),l.set(o,b),!m)if(c){let g=matchMedia(o.media_query);g.addEventListener("change",r),b.stop=()=>g.removeEventListener("change",r)}else n.connection.subscribeMessage(g=>{if(b.disposed)return;let h=typeof g.result=="boolean"?g.result:void 0;b.result!==h&&(b.result=h,r())},{type:"subscribe_condition",condition:d}).then(g=>{if(b.disposed)return g();b.stop=g}).catch(()=>{})}for(let o of e.items??[])if(Array.isArray(o?.visibility)){let s=new Map;t.itemRules.set(o,s),o.visibility.forEach(l=>a(l,o,s))}for(let[o,s]of t.subscriptions)i.has(o)||(s.disposed=!0,s.stop?.());t.subscriptions=i}function cr(t){let e=Ce.get(t);if(e){Ce.delete(t),lr(e),e.observer.disconnect(),cancelAnimationFrame(e.navigationFrame),document.removeEventListener("keydown",e.onTab,!0),document.removeEventListener("visibilitychange",e.tick),clearInterval(e.clock);for(let n of e.rows.values())clearTimeout(n.reconcile);jt(e,!0)}}function $n(t,e,n){let i=Ce.get(t)??Vo(t);i.hass=n,Ho(i,e,n);let r=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],a=tr[r]??tr.en;i.prev.setAttribute("aria-label",a[2]),i.next.setAttribute("aria-label",a[3]),i.rail.setAttribute("aria-label",e.name??a[0]),i.chips=e.presentation==="chips",i.frame.classList.toggle("chips",i.chips),i.link.hidden=i.tail.hidden=!i.chips,i.rail.inert=i.chips,i.chips&&(i.link.setAttribute("aria-label",e.name||a[0]),Q(i.link,n,t.host,e.entity,e));let o=new Map;for(let[c,p]of(e.items??[]).entries())typeof p?.entity=="string"&&_t(n,p.visibility,p.entity,d=>i.itemRules.get(p)?.get(d)?.result)&&o.set(c,p);for(let[c,p]of i.rows)o.has(c)||(clearTimeout(p.reconcile),i.observer.unobserve(p.el),p.el.remove(),i.rows.delete(c));let s=null;for(let[c,p]of o){let d=i.rows.get(c);d||(d=Ro(t.host),d.el.dataset.pinIndex=String(c+1),i.rows.set(c,d),i.observer.observe(d.el),i.rail.insertBefore(d.el,s?s.nextElementSibling:i.rail.firstElementChild)),i.chips||(d.el.style.visibility=""),qo(d,p,e,n,a),s=d.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=a[1];let l=!o.size&&e.hide_empty===!0&&!t.host.editMode&&!t.host.preview;jt(i,!l),Un(i),sr(i)}var dr=new WeakMap,nn=new WeakMap,Uo=6e4,$o=1024,Ko=new Set(["tap_action","hold_action","double_tap_action","visibility","alert_manager","pin","signature_pin","reactions","signature_reactions"]),Jo=t=>typeof t=="string"&&/{[{%#]/.test(t);function ur(t){let e=[];function n(i,r,a){if(Jo(i))e.push({path:r,template:i,entity:a});else if(i&&typeof i=="object"){let o=t.layout==="flow"&&r.at(-2)==="slots"?i.primary:null,s=typeof o=="string"&&o.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],l=i.entity||s||a;for(let[c,p]of Object.entries(i))c!=="entity"&&!Ko.has(c)&&n(p,[...r,c],l)}}return n(t,[],t.entity),e}function Zo(t,e,n){let i=dr.get(t);i||dr.set(t,i=new Map);let r=JSON.stringify([e.template,e.entity||""]),a=i.get(r);if(!a){let o=nn.get(t)?.get(r);nn.get(t)?.delete(r),a={listeners:new Set,value:o?.expires>Date.now()?o.value:""},i.set(r,a);let s={type:"render_template",template:e.template,strict:!1,report_errors:!0};e.entity&&(s.variables={entity:e.entity,config:{entity:e.entity}}),a.subscription=Promise.resolve().then(()=>t.subscribeMessage(l=>{if(!a.listeners.size)return;a.received=!l.error;let c=l.error?"":l.result??"";if(c!==a.value){a.value=c;for(let p of a.listeners)p(c)}},s)).catch(()=>{})}return a.listeners.add(n),n(a.value),()=>{if(a.listeners.delete(n),!a.listeners.size){if(i.delete(r),a.received){let o=nn.get(t);o||nn.set(t,o=new Map),o.set(r,{value:a.value,expires:Date.now()+Uo}),o.size>$o&&o.delete(o.keys().next().value)}a.subscription.then(o=>o?.()).catch(()=>{})}}}function pr(t,e,n,i){if(!e.length)return{config:t,dispose(){}};let r=structuredClone(t),a=[];for(let o of e){let s=o.path.slice(0,-1).reduce((d,f)=>d[f],r),l=o.path.at(-1),c=[...new Set(Array.from(o.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),d=>d[1]||d[2]))],p=l==="secondary"&&c.length===1;s[l]=p?{text:"",entity:c[0]}:"",n?.subscribeMessage&&a.push(Zo(n,o,d=>{(p?s[l].text:s[l])!==d&&(s[l]=p?{text:d,entity:c[0]}:d,i())}))}return{config:r,dispose(){for(let o of a)o()}}}var mr=new WeakMap;function rn(t,e,n,i=Date.now()){let r=[...new Set(e)].sort();if(!r.length||r.length>16||typeof t?.callWS!="function")return Promise.resolve(null);let a;try{a=kt(i,n)}catch{return Promise.resolve(null)}let o=t.connection||t,s=mr.get(o);s||mr.set(o,s=new Map);let l=JSON.stringify([t.user?.id,n,a,r]),c=s.get(l);if(c&&(c.pending||i-c.at<6e4))return c.promise;s.size>=128&&s.delete(s.keys().next().value);let p={at:i,pending:!0},d={type:"recorder/statistics_during_period",start_time:new Date(a).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:r,period:"5minute",types:["change"]};return p.promise=Promise.resolve().then(()=>t.callWS(d)).then(f=>{let m=new Map;for(let b of r){let g=null;for(let h of Array.isArray(f?.[b])?f[b]:[]){let y=new Date(h.start).getTime();y>=a&&y<i&&Number.isFinite(h.change)&&(g=(g??0)+h.change)}m.set(b,g)}return m}).catch(()=>null).finally(()=>{p.pending=!1}),s.set(l,p),p.promise}function Kn(t){return!Array.isArray(t)||!t.every(e=>typeof e=="string"&&e.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(e))?null:[...new Set(t)]}function se(t){if(!t)return null;let e=Kn(t.statistic_ids),n=Kn(t.subtract_statistic_ids??[]),i=Kn(t.part_statistic_ids??[]),r=t.operation??"sum",a=t.factor??1;if(!e?.length||!n||!i||!Number.isFinite(a)||a<=0||n.some(s=>e.includes(s))||!["sum","remaining_percentage"].includes(r)||(r==="remaining_percentage"?!i.length||i.some(s=>!e.includes(s)):i.length))return null;let o=[...new Set([...e,...n,...i])];return o.length>16?null:{total:e,subtract:n,part:i,operation:r,ids:o,factor:t.negate===!0?-a:a}}function Jn(t,e){if(!t||!e||t.ids.some(a=>!Number.isFinite(e.get(a))))return null;let n=a=>a.reduce((o,s)=>o+e.get(s),0),i=n(t.total)-n(t.subtract);if(t.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(t.part)/i)))}let r=i*t.factor;return Number.isFinite(r)?r:null}var fr=`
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
${ae}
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
.room.state-value .state .number {font-size:var(--signature-value-font-size,28px)}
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
`;var ze=new WeakMap,te={action:"more-info"},Bt={action:"none"},Me=t=>t===!0||t==="true",Go=t=>["off","idle","standby","closed","unknown","unavailable"].includes(t),an=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t);function gr(t,e,n){if(e=String(e??""),!(t._value===e&&t._bold===n)){if(t._value=e,t._bold=n,!n){R(t,e);return}t.replaceChildren(...e.split(/\*\*(.+?)\*\*/g).map((i,r)=>{if(!(r%2))return document.createTextNode(i);let a=_("strong");return a.textContent=i,a}))}}function ce(t,e,n,i,r){let a=i?.tap_action??r;t.disabled=(!a||a.action==="none")&&!i?.hold_action&&!i?.double_tap_action,Q(t,e.hass,e.root.host,n,{...i,tap_action:a||Bt})}function Le(t){let e=t.sub_button||{},n=t.sub_buttons??(Array.isArray(e)?e:[...e.main||[],...e.bottom||[]]);return Array.isArray(n)?n.flatMap(r=>Array.isArray(r?.buttons)?r.buttons:[r]).map((r,a)=>{let o=typeof r=="string"?{entity:r}:r;if(!o||typeof o!="object")return null;let s=t.sub_button_styles?.[o.css_class]??t.sub_button_styles?.[a+1];return{...o,...s,entity:o.entity||t.entity,index:a+1}}).filter(Boolean):[]}function Jt(t,e){return String(t?.css_class||"").split(/\s+/).includes(e)}var on={temperature_entity:"room-temperature",humidity_entity:"room-humidity"},Xo=Object.keys(on);function sn(t){return Xo.find(e=>Jt(t,on[e]))}function Zn(t,e){return Object.hasOwn(t,e)?t[e]||void 0:Le(t).find(n=>Jt(n,on[e]))?.entity}function Yo(t,e){let n=Le(t),i=n.filter(d=>_t(e,d.visibility??d.conditions,d.entity)),r=t.room_mode==="illustrated"||!t.room_mode&&!!(t.illustration||t.image);function a(d){let f=on[d],m=i.find(g=>Jt(g,f));if(!m&&n.some(g=>Jt(g,f)))return null;let b=Object.hasOwn(t,d)?t[d]:m?.entity;return b&&m?.show_state!==!1?{...m,entity:b,label:"",cls:f}:null}let o=a("temperature_entity"),s=r?null:a("humidity_entity"),l=Object.hasOwn(t,"temperature_entity")||n.some(d=>Jt(d,"room-temperature")),p=(t.state!=null||t.entity&&(t.show_state??!l))&&t.show_state!==!1?{...t,label:"",cls:"state",icon:null}:null;return{illustrated:r,metrics:p?[p]:[o,s].filter(Boolean),buttons:i.filter(d=>!sn(d))}}function Qo(t,e){let n=t.primary_enabled==null||Me(t.primary_enabled),i=[];if(n&&t.show_state!==!1&&(t.entity||t.state!=null||t.statistics)){let r=t.name??e.states[t.entity]?.attributes.friendly_name,a=t.show_name!==!1&&(t.variant==="strip"||t.variant==="heading"&&!t.title||t.title&&t.title!==r);i.push({...t,label:a?r:"",icon:t.metric_icon,primary:!0,slot:1,tap_action:t.value_tap_action})}for(let[r,a]of(Array.isArray(t.information)?t.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||Me(a.enabled))&&_t(e,a.visibility,a.entity)&&i.push({...a,label:a.name,slot:r+2}),i.filter(o=>!o.primary).length===2)break;return i}function br(t,e){let n=t.states[e.entity],i=n?.attributes||{},r=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,a=e.state??(r&&(i.media_title||i.app_name)||At(t,e.entity)),o=[r&&(i.media_artist||i.media_series_title),i.source,Lt(t,e.secondary,e.entity).text],s=new Set([String(a).trim().toLowerCase()]),l=o.flatMap(c=>c?String(c).split("·"):[]).map(c=>c.trim()).filter(c=>{let p=c.toLowerCase();return!c||s.has(p)?!1:(s.add(p),!0)}).join(" · ");return{active:!!r,title:a,detail:l}}function Gn(t,e,n,i){let r=e.states[n],a=JSON.stringify([n,i.icon,i.image,i.illustration,e.themes?.darkMode,r?.attributes?.icon,r?.attributes?.entity_picture]);a!==t._artKey&&(t._artKey=a,t.replaceChildren(It(e,n,i))),t.firstChild?.localName==="ha-state-icon"&&(t.firstChild.hass=e,t.firstChild.stateObj=r)}function ts(t){let e=_("style");e.textContent=fr;let n=_("ha-card"),i=_("button","surface",n),r=_("div","body",n),a=_("div","header",r),o=_("div","glyph",a),s=_("div","name",a),l=_("div","metrics",r),c=_("button","detail",r),p=_("div","art",r),d=_("div","art-inner",p),f=_("button","art-trigger",p),m=_("div","badges",a),b=_("div","alert",r),g=_("div","footer",n),h=_("div","commands",g),y=_("div","native",g),k=_("div","progress",n),A=_("span","elapsed",k),C=_("progress","",k),L=_("span","total",k),S={root:t,card:n,surface:i,body:r,header:a,glyph:o,name:s,metrics:l,detail:c,artwork:p,artInner:d,artButton:f,badges:m,alert:b,footer:g,commands:h,native:y,progress:k,elapsed:A,bar:C,total:L,rows:new Map,subs:new Map};return t.replaceChildren(e,n),ze.set(t,S),S}function yr(t,e,n,i){let r=ze.get(t);(!r||r.card.parentNode!==t)&&(ln(t),r=ts(t)),r.config=e,r.hass=n;let a=r.card;a.className=i,a.classList.toggle("multiline",!!e.multiline),a.classList.toggle("no-hover",e.hover===!1||e.room_hover===!1),a.style.setProperty("--accent",$(e.color));let o=$(e.border_color,"");a.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";Me(e.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),a.style.setProperty("--base-background",s||"var(--surface)"),a.style.backgroundColor="var(--base-background)";let l=ct(e),c=dt(n,e,l);return r.alert.replaceChildren(...c?[c]:[]),r.badges.classList.toggle("with-alert",!!c),xt(a,n,e,l),ce(r.surface,r,e.entity,e,an(e.entity)?te:Bt),r.surface.setAttribute("aria-label",e.title||e.name||n.states[e.entity]?.attributes.friendly_name||e.entity||"Signature"),r}function xr(t,e,n){let{config:i,hass:r}=t;R(t.name,e),t.glyph.hidden=!n,n&&(Gn(t.glyph,r,i.entity,{icon:i.icon}),zt(t.glyph,i,r,i.entity)),t.header.hidden=!e&&!n&&t.badges.hidden}function vr(t,e,n){let{hass:i,config:r}=t;if(n){Gn(t.artInner,i,r.entity,e);let s=t.artInner.firstChild;n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}t.artwork.hidden=!n,t.body.classList.toggle("has-art",!!n);let a=W(e?.illustration?.width_ratio);t.card.style.setProperty("--art-ratio",a>0&&a<=1?a:1);let o=n?t.body:t.header;return t.badges.parentNode!==o&&o.append(t.badges),!!n}function es(t){let e=_("div","metric"),n=_("div","label",e),i=_("button","value",e),r=_("span","metric-icon",i),a=t.cls==="room-temperature"?_("span","temperature-reading",i):i,o=_("span","number",a),s=_("span","unit",a),l=_("button","detail",e),c=_("div","inline-commands",e);return{el:e,label:n,value:i,glyph:r,number:o,unit:s,detail:l,inline:c}}function ns(t,e){let n=String(t??"").trim();if(e)return{value:n,unit:e};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function hr(t,e,n){let i=Math.max(0,Math.min(6,Math.trunc(W(e.decimals)??2)));return{value:n===null?"—":new Intl.NumberFormat(t.locale?.language||t.language,{minimumFractionDigits:i,maximumFractionDigits:i}).format(n),unit:n===null?"":e.unit||""}}function le(t,e,n,i){let{hass:r}=e,a;n.statistics?a=hr(r,n.statistics,Jn(se(n.statistics),i)):a=n.state!=null?ns(n.state,n.unit):Ot(r,n.entity,n.attribute,n.precision);let o=n.unit??a.unit,s=o;if(n.cls==="room-temperature"){let p=a.text??n.state;o&&(s=typeof p=="string"&&p.startsWith(a.value)&&p.endsWith(o)?p.slice(a.value.length):" "+o),t.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(a.value))}R(t.number,a.value),R(t.unit,s),t.unit.hidden=!s;let l=n.tap_action??(an(n.entity)?te:Bt);ce(t.value,e,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(an(n.entity)?te:Bt)},l),t.value.setAttribute("aria-label",[n.label,a.value,o].filter(Boolean).join(" "));let c=Lt(r,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let p=hr(r,n.secondary_statistics,Jn(se(n.secondary_statistics),t.secondaryValid?i:null));c.text=[p.value,p.unit].filter(Boolean).join(" ")}gr(t.detail,c.text,e.config.secondary_bold),t.detail.hidden=!c.text,ce(t.detail,e,c.entity||n.entity,{},c.entity?te:l),n.index?(t.value.dataset.pinIndex=n.index,t.detail.dataset.pinIndex=n.index):(delete t.value.dataset.pinIndex,delete t.detail.dataset.pinIndex)}function Xn(t,e,n){let{hass:i}=e;if(t.el.className="metric "+(n.cls||""),R(t.label,n.label),t.label.hidden=!n.label,t.glyph.hidden=!n.icon,n.icon&&(t.glyph._icon!==n.icon&&(t.glyph._icon=n.icon,t.glyph.replaceChildren(ut(n.icon))),zt(t.glyph,{...n,show_background:!1},i,n.entity)),t.item=n,!n.statistics){t.request=null,le(t,e,n,null);return}let r=se(n.statistics),a=se(n.secondary_statistics);if(!r){t.request=null,le(t,e,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...r.ids,...a?.ids||[]])];t.secondaryValid=!!a&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=t.secondaryValid?s:r.ids,c=Date.now(),p;try{p=kt(c,o)}catch{t.request=null,le(t,e,n,null);return}let d=JSON.stringify([i.user?.id,o,p,l]),f=i.connection||i;if((t.statisticsKey!==d||t.connection!==f)&&(t.statisticsKey=d,t.connection=f,t.changes=null),document.hidden){le(t,e,n,t.changes);return}let m=rn(i,l,o,c);t.request!==m&&(t.request=m,m.then(b=>{if(!(t.request!==m||!t.el.isConnected||ze.get(e.root)!==e)){if(kt(Date.now(),o)!==p){Xn(t,e,t.item);return}t.changes=b,le(t,e,t.item,b)}})),le(t,e,n,t.changes)}function is(t){let e=[...t.rows.values()].some(n=>se(n.item?.statistics));e!==!!t.refreshStatistics&&(e?(t.refreshStatistics=()=>{if(clearTimeout(t.statisticsTimer),!document.hidden){for(let n of t.rows.values())n.item.statistics&&Xn(n,t,n.item);t.statisticsTimer=setTimeout(t.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",t.refreshStatistics),document.hidden||(t.statisticsTimer=setTimeout(t.refreshStatistics,6e4-Date.now()%6e4+10))):wr(t))}function wr(t){clearTimeout(t.statisticsTimer),t.refreshStatistics&&document.removeEventListener("visibilitychange",t.refreshStatistics),t.refreshStatistics=null}function _r(t,e,n){t.children[n]!==e&&t.insertBefore(e,t.children[n]||null)}function kr(t,e){let n=new Set;e.forEach((i,r)=>{let a=i.slot??i.cls??r;n.add(a);let o=t.rows.get(a);o||t.rows.set(a,o=es(i)),_r(t.metrics,o.el,r),Xn(o,t,i)});for(let[i,r]of t.rows)n.has(i)||(r.request=null,r.el.remove(),t.rows.delete(i));is(t),t.metrics.hidden=e.length===0}function rs(t,e){let n=e.sub_button_type==="select"||e.type==="select";if(n)return{...$t(t.root.host),selector:n};let i=_("button","sub"),r=_("span","glyph",i),a=_("span","caption",i);return{el:i,glyph:r,caption:a,selector:!1}}function as(t,e,n){let{hass:i}=e,r=t.el,a=i.states[n.entity],o=n.name??a?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(t.item=n,r.dataset.classes=n.css_class||"",r.dataset.pinIndex=n.index,r.setAttribute("aria-label",o||"Commande"),r.title=o,t.selector){t.update(i,n.entity,o,s,n),r.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!a&&!Go(a.state):Me(n.active),c=n.type==="badge"||Jt(n,"room-status"),p=n.type==="switch"?"switch":"button";r.className=["sub",n.type||"",l?"active":""].join(" "),r.classList.toggle("flat",n.show_background===!1),r.setAttribute("role",p),p==="switch"?r.setAttribute("aria-checked",String(l)):r.removeAttribute("aria-checked");let d=[];!c&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&d.push(o),!c&&(n.show_state||n.show_attribute||n.attribute)&&d.push(At(i,n.entity,n.attribute)),R(t.caption,d.join(" ")),t.caption.hidden=!d.length,t.glyph.hidden=n.show_icon===!1,Gn(t.glyph,i,n.entity,{icon:n.icon});let f=e.config.room_auto_colors!==!1&&l&&a?.attributes?.rgb_color,m=Array.isArray(f)&&f.length===3&&f.every(Number.isFinite)?"rgb("+f.join(",")+")":void 0,b=n.color||m||(l?e.config.color:"var(--secondary-text-color)");r.style.setProperty("--accent",$(b)),zt(t.glyph,{...n,color:b,show_background:!c&&n.show_background!==!1},i,n.entity);let g=$(n.icon_outline_color,"");t.glyph.style.webkitTextStroke=g?"1.5px "+g:"";let h=p==="switch"?{action:"toggle"}:an(n.entity)?te:Bt;ce(r,e,n.entity,n,h),s&&(r.disabled=!0),r.dataset.disabled=String(s),s&&Q(r,i,e.root.host,n.entity,{tap_action:Bt,hold_action:Bt,double_tap_action:Bt})}function Ar(t,e,n){let i=new Set,r=new Map;for(let a of e){let o=n(a,r);if(!o)continue;let s=a.index;i.add(s);let l=t.subs.get(s),c=a.sub_button_type==="select"||a.type==="select";(!l||l.selector!==c)&&(l?.el.remove(),l=rs(t,a),t.subs.set(s,l));let p=r.get(o)||0;_r(o,l.el,p),as(l,t,a),r.set(o,p+1)}for(let[a,o]of t.subs)i.has(a)||(o.el.remove(),t.subs.delete(a));return t.commands.hidden=!r.get(t.commands),t.badges.hidden=!r.get(t.badges),r}function Sr(t,e){let n=t.config,i=e?JSON.stringify([n.entity,n.hide]):"";t.controlKey!==i&&(t.nativeControls?.dispose(),t.nativeControls=null,t.native.replaceChildren(),t.controlKey=i,e&&(t.nativeControls=Ue(t.native,{entity:n.entity,controls:"media",hide:n.hide},t.root.host))),t.nativeControls?.update(t.hass),e||(t.native.hidden=!0)}function Yn(t,e){let n=t.config,r=e&&n.media_layout==="aligned"&&n.media_progress===!0&&br(t.hass,n).active?Ye(t.hass.states[n.entity]):null,a=r?.duration!=null?r:null,o=e?null:W(n.progress?.value);t.progress.hidden=!a&&o===null,t.elapsed.hidden=t.total.hidden=!a,a?(R(t.elapsed,qt(a.position)),R(t.total,qt(a.duration)),t.bar.max=Math.max(1,a.duration),t.bar.value=a.position,t.bar.setAttribute("aria-label",qt(a.position)+" / "+qt(a.duration))):o!==null&&(t.bar.max=100,t.bar.value=Math.max(0,Math.min(100,o)),t.bar.setAttribute("aria-label",t.bar.value+" %")),t.bar.style.accentColor=$(n.progress?.color,"var(--accent)"),a?.ticking&&!t.tick?t.tick=setInterval(()=>{t.root.host.isConnected?Yn(t,!0):(clearInterval(t.tick),t.tick=null)},1e3):!a?.ticking&&t.tick&&(clearInterval(t.tick),t.tick=null)}function Cr(t,e,n){let i=yr(t,e,n,"room"),r=Yo(e,n),a=Math.max(1,Math.min(6,Math.round(W(e.room_control_columns)??4)));i.card.style.setProperty("--columns",a),i.card.classList.toggle("illustrated",r.illustrated),i.card.classList.toggle("state-value",Me(e.room_state_as_value)),vr(i,e,r.illustrated&&!!(e.illustration||e.image)),i.artButton.hidden=!0;let o=$(e.icon_border_color,"");i.artInner.style.boxShadow=o?"inset 0 0 0 2px "+o:"",kr(i,r.metrics);let s=Lt(n,e.secondary,e.entity);gr(i.detail,s.text,e.secondary_bold),i.detail.hidden=!s.text,ce(i.detail,i,s.entity,{},s.entity?te:Bt);let l=e.room_measures_position==="header"&&!r.illustrated&&!s.text&&!r.metrics.some(f=>f.cls==="state");i.metrics.classList.toggle("in-header",l),i.header.classList.toggle("with-metrics",l);let c=Ar(i,r.buttons,f=>f.type==="badge"||Jt(f,"room-status")?i.badges:i.commands),p=Math.ceil((c.get(i.commands)||0)/a);i.commands.classList.toggle("multi-row",p>1);let d=Math.max(0,p-(l?2:1))*48;i.card.style.minHeight=r.illustrated?"calc(max(148px,var(--art) + 68px) + "+d+"px)":(s.text?180:156)+d+"px",i.footer.classList.toggle("divider",e.room_show_divider!==!1),i.footer.hidden=i.commands.hidden,xr(i,e.name??n.states[e.entity]?.attributes.friendly_name??"",!r.illustrated&&e.show_icon!==!1),Sr(i,!1),Yn(i,!1)}function Er(t,e,n){let i=yr(t,e,n,"panel"),r=e.entity?.startsWith("media_player."),a=!r&&["heading","strip"].includes(e.variant)?e.variant:"classic";i.card.classList.add(a),i.card.style.minHeight="",i.card.classList.toggle("media",!!r),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=e,s;if(r){let m=["expanded","aligned"].includes(e.media_layout)?e.media_layout:"classic";i.card.classList.add(m);let b=br(n,e),g=n.states[e.entity]?.attributes.entity_picture,h=m==="classic"||b.active;h?m==="expanded"&&(o={...e,illustration:{...typeof e.illustration=="object"?e.illustration:{image:e.illustration||e.image},media_artwork:!0}}):o={...e,icon:"mdi:speaker",illustration:{...typeof e.illustration=="object"?e.illustration:{image:e.illustration||e.image},media_artwork:!1}};let y=h&&o.illustration?.media_artwork===!0&&typeof g=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(g)&&!/[\x00-\x1f\x7f]/.test(g)?g:"";i.card.classList.toggle("art-tint",!!y),i.card.style.setProperty("--media-image",y?"url("+JSON.stringify(y)+")":"none"),s=[{entity:e.entity,state:b.title,secondary:b.detail,tap_action:e.value_tap_action,slot:1}]}else s=Qo(e,n);let l=!!(o.illustration||o.image);vr(i,o,a!=="strip"&&l),i.artButton.hidden=!0,kr(i,s);let c=Le(e).filter(m=>_t(n,m.visibility??m.conditions,m.entity)),p=r&&c.find(m=>Jt(m,"signature-media-open"));p&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=p.index,i.artButton.setAttribute("aria-label",p.name||"Détails"),ce(i.artButton,i,p.entity,p,te)):delete i.artButton.dataset.pinIndex,Ar(i,c,(m,b)=>m===p&&!i.artwork.hidden?null:m.type==="badge"?i.badges:a==="strip"&&m.column?i.rows.get(Number(m.column))?.inline:(b.get(i.commands)||0)<3?i.commands:null);let d=e.show_name!==!1?e.name??n.states[e.entity]?.attributes.friendly_name:"",f=a==="classic"||a==="heading"&&!s.some(m=>m.primary);xr(i,e.title||(f?d:""),!1),Sr(i,r),Yn(i,r),i.footer.hidden=i.commands.hidden&&i.native.hidden}function ln(t){let e=ze.get(t);if(e){ze.delete(t),wr(e);for(let n of e.rows.values())n.request=null;clearInterval(e.tick),e.nativeControls?.dispose()}}var zr=new WeakMap;function Zt(t,e){zr.set(t,e),JSON.stringify(t.data)!==JSON.stringify(e)&&(t.data=structuredClone(e))}function de(t){return zr.get(t)??{}}var ue={tiles:["compact","square","room","panel"],activities:["activities"],structure:["header","navigation"],weather:["weather","wind_rose"],flow:["flow","energy_balance","daily_history"]},ti=t=>Object.keys(ue).find(e=>ue[e].includes(t))??"tiles",Ne=t=>t?.layout??"compact";function ei(t){let e=Ne(t);return["compact","panel"].includes(e)&&["hue","irrigation"].includes(t?.preset)?t.preset:e}var Qn=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t);function Mr(t){let e=Ne(t);if(!t||!Object.values(ue).some(n=>n.includes(e)))throw Error("Signature Cards: unknown layout.");if(t.preset&&!["hue","irrigation"].includes(t.preset))throw Error("Signature Cards: unknown equipment preset.");if(t.preset&&!["compact","panel"].includes(e))throw Error("Signature Cards: equipment presets use compact or panel.");if(t.entity&&!Qn(t.entity))throw Error("Signature Cards: invalid entity.");if(t.styles!=null&&typeof t.styles!="string")throw Error("Signature Cards: styles must be CSS text.");if(t.range){let{entity:n,min:i,max:r,step:a=1,end_value:o}=t.range;if(e!=="compact"||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(n)||![i,r,a].every(Number.isFinite)||a<=0||i>=r||o!=null&&(!n.startsWith("input_text.")||typeof o!="string"||!o.length||!Number.isInteger((r-i)/a)))throw Error("Signature Cards: invalid range control.")}if(!t.preset){if((["square","daily_history"].includes(e)||e==="compact"&&t.state==null&&!t.name&&!t.commands_only)&&!Qn(t.entity))throw Error("Signature Cards: choose an entity.");if(e==="activities"&&(!Array.isArray(t.items)||t.items.some(n=>!Qn(n?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(e==="navigation"&&t.items&&!Array.isArray(t.items))throw Error("Signature Cards: navigation items must be a list.")}}function Lr(t){let e=ei(t);return e==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:e==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:e==="compact"&&!(t.commands_only||t.range||t.multiline||t.layout==="compact"&&Array.isArray(t.sub_buttons)&&t.sub_buttons.some(r=>/^bottom-/.test(r?.group_name??"")))||["activities","energy_balance"].includes(e)||e==="weather"&&(t.presentation??"strip")==="strip"?1:"auto",min_columns:e==="activities"?4:3,min_rows:1}}var Nr={family:["Famille","Family"],preset:["Préréglage","Preset"],path:["Destination (vue ou #popup)","Destination (view or #popup)"],variant:["Style","Style"],room_mode:["Disposition","Arrangement"],room_control_columns:["Colonnes de commandes","Control columns"],temperature_entity:["Température","Temperature"],humidity_entity:["Humidité","Humidity"],media_layout:["Lecteur média","Media layout"],information:["Informations","Readings"],media_progress:["Progression de lecture","Playback progress"],footer_width:["Largeur de la barre (px)","Bar width (px)"],footer_bottom_offset:["Marge inférieure (px)","Bottom offset (px)"],mobile_margin:["Marge mobile (px)","Mobile margin (px)"],mode:["Mode éclairage","Light mode"],role:["Vue arrosage","Irrigation view"],calendar:["Calendrier","Calendar"],stations:["Stations","Stations"],popup:["Popup associée","Linked popup"],logging_entity:["Entité de journalisation","Logging entity"],logging_attribute:["Attribut du journal","Logging attribute"],selected:["Sélection","Selected"],palette:["Palette","Palette"],lights:["Lumières","Lights"],scenes:["Scènes","Scenes"],pin:["Protection par code PIN","PIN protection"],reactions:["Réactions","Reactions"],links:["Destinations","Destinations"],addLink:["Ajouter une destination","Add destination"],newLink:["Nouvelle destination","New destination"]},rt=(t,e,n)=>[t,e,n],Pr=[rt("tiles","Tuiles et équipements","Tiles and equipment"),rt("activities","Activités","Activities"),rt("structure","Structure du dashboard","Dashboard structure"),rt("weather","Météo","Weather"),rt("flow","Flux et bilans","Flows and balances")],Tr=[rt("compact","Compact","Compact"),rt("square","Carré","Square"),rt("room","Pièce","Room"),rt("panel","Panneau","Panel"),rt("activities","Carrousel","Carousel"),rt("header","En-tête","Header"),rt("navigation","Barre de navigation","Navigation bar"),rt("weather","Prévisions","Forecast"),rt("wind_rose","Rose des vents","Wind rose"),rt("daily_history","Historique journalier","Daily history"),rt("flow","Schéma de flux","Flow diagram"),rt("energy_balance","Bilan journalier","Daily balance")],jr=[rt("default","Aucun","None"),rt("hue","Éclairage Hue","Hue lighting"),rt("irrigation","Arrosage","Irrigation")],pe=(...t)=>t.map(e=>Array.isArray(e)?rt(...e):rt(e,e,e)),Ir={room_mode:pe(["classic","Classique","Classic"],["illustrated","Illustrée","Illustrated"]),media_layout:pe(["classic","Classique","Classic"],["aligned","Aligné","Aligned"],["expanded","Étendu","Expanded"]),mode:pe(["light","Lumière","Light"],["brightness","Luminosité","Brightness"],["scene","Scène","Scene"],["animation","Animation","Animation"],["popup","Groupe de lumières","Light group"]),role:pe(["next","Prochain départ","Next start"],["history","Historique","History"],["empty","État du calendrier","Calendar status"],["weekdays","Jours de la semaine","Weekdays"])};function Or(t){switch(t.preset||t.layout){case"room":return["room_mode","room_control_columns"];case"panel":return t.entity?.startsWith("media_player.")?t.media_layout==="aligned"?["media_layout","media_progress"]:["media_layout"]:[["variant",pe(["classic","Classique","Classic"],["heading","Titre","Heading"],["strip","Bandeau","Strip"])],"information"];case"header":return[["variant",pe(["page","Page","Page"],["section","Section","Section"])]];case"navigation":return["footer_width","footer_bottom_offset","mobile_margin"];case"irrigation":return t.role==="weekdays"?["role"]:["role","calendar","stations","popup","logging_entity","logging_attribute"];case"hue":return["mode",...t.mode==="popup"?["lights","scenes"]:t.mode==="scene"?["palette","selected"]:[]];default:return[]}}function me(t){if(typeof t!="string"||!/^[0-9]*$/.test(t))throw new Error("Invalid numeric PIN");let e=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(t,o=>o.charCodeAt(0)),r=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(r/2**(8*o))&255);let a=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let h=0;h<16;h++){let y=o+h*4;s[h]=i[y]<<24|i[y+1]<<16|i[y+2]<<8|i[y+3]}for(let h=16;h<64;h++){let y=s[h-15],k=s[h-2],A=a(y,7)^a(y,18)^y>>>3,C=a(k,17)^a(k,19)^k>>>10;s[h]=s[h-16]+A+s[h-7]+C>>>0}let[l,c,p,d,f,m,b,g]=n;for(let h=0;h<64;h++){let y=a(f,6)^a(f,11)^a(f,25),k=f&m^~f&b,A=g+y+k+e[h]+s[h]>>>0,C=a(l,2)^a(l,13)^a(l,22),L=l&c^l&p^c&p,S=C+L>>>0;g=b,b=m,m=f,f=d+A>>>0,d=p,p=c,c=l,l=A+S>>>0}[l,c,p,d,f,m,b,g].forEach((h,y)=>{n[y]=n[y]+h>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var os={en:{enabled:"Protect actions with a PIN",scope:"Protected actions",card:"Whole card",buttons:"Sub-buttons only",sub_buttons:"Sub-buttons (empty for all)",users:"Home Assistant accounts (empty for everyone)",code:"New PIN",save:"Save PIN",replace:"Replace PIN",present:"A PIN is configured.",missing:"Set a PIN to allow protected actions.",invalid:"Use digits only.",button:"Sub-button"},fr:{enabled:"Protéger les actions par un PIN",scope:"Actions à protéger",card:"Toute la carte",buttons:"Sous-boutons uniquement",sub_buttons:"Sous-boutons (vide pour tous)",users:"Comptes Home Assistant (vide pour tout le monde)",code:"Nouveau code PIN",save:"Enregistrer le code",replace:"Remplacer le code",present:"Un code PIN est défini.",missing:"Définissez un code pour autoriser les actions protégées.",invalid:"Utilisez uniquement des chiffres.",button:"Sous-bouton"}};function ss(t,e){let n={...t&&typeof t=="object"?t:{},...e};return!n.code_hash&&/^[0-9]+$/.test(String(n.code??""))&&(n.code_hash=me(String(n.code))),delete n.code,delete n.new_code,n}function Fr(t,e){let n=new Map(t.map(i=>[i.value,i]));for(let i of e)n.has(i)||n.set(i,{value:i,label:i});return[...n.values()]}var Wr=t=>Array.isArray(t)?t.map(String):[],ni=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(e){this._input&&this._value?.code_hash!==e?.code_hash&&(this._input.value=""),this._value=e,this._render()}set cardConfig(e){this._cardConfig=e,this._render()}set hass(e){this._hass=e,this._render()}connectedCallback(){this._render()}disconnectedCallback(){this._input&&(this._input.value="")}_build(){let e=document.createElement("ha-form");e.computeLabel=c=>c.label,e.addEventListener("value-changed",c=>{if(c.stopPropagation(),c.target!==e)return;let p={},d=de(e);for(let f of e.schema){let m=f.name,b=c.detail.value[m]??(f.selector.select?.multiple?[]:d[m]);JSON.stringify(b)!==JSON.stringify(d[m])&&(p[m]=b)}Object.keys(p).length&&this._emit(p)}),this._form=e;let n=document.createElement("label"),i=document.createElement("span"),r=document.createElement("input");r.type="password",r.autocomplete="new-password",r.inputMode="numeric",r.addEventListener("input",()=>this._updateCode()),n.append(i,r);let a=document.createElement("button");a.type="button",a.addEventListener("click",()=>{if(!/^[0-9]+$/.test(r.value))return;let c=me(r.value);r.value="",this._emit({code_hash:c})});let o=document.createElement("span");o.setAttribute("role","status");let s=document.createElement("div");s.append(n,a,o);let l=document.createElement("style");l.textContent=":host{display:block}div{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:end}div[hidden]{display:none}label{display:grid;gap:4px}input,button{box-sizing:border-box;min-height:44px;border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;color:var(--primary-text-color);background:var(--secondary-background-color);font:inherit}input{width:100%}button{cursor:pointer}button:disabled{opacity:.55}span[role=status]{grid-column:1/-1;color:var(--secondary-text-color);font-size:.875em}",this.shadowRoot.append(l,e,s),Object.assign(this,{_controls:s,_input:r,_inputLabel:i,_save:a,_status:o})}_emit(e){this._value=ss(this._value,e),this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._value},bubbles:!0,composed:!0}))}_loadUsers(){let e=this._hass,n=e.user?.id;if(this._connection===e.connection&&this._user===n&&this._admin===e.user?.is_admin||(this._connection=e.connection,this._user=n,this._admin=e.user?.is_admin,this._users=[],!this._admin||!e.callWS))return;let i=e.connection;e.callWS({type:"config/auth/list"}).then(r=>{this._connection!==i||this._user!==n||!this._admin||(this._users=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{})}_updateCode(){let e=!!(this._value?.code_hash||this._value?.code!=null),n=this._input.value;this._save.disabled=!/^[0-9]+$/.test(n),this._save.textContent=e?this._words.replace:this._words.save,this._status.textContent=n&&this._save.disabled?this._words.invalid:e?this._words.present:this._words.missing}_render(){if(!this.isConnected||!this._hass)return;this._form||this._build();let e=this._form,n=this._value||{},i=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",r=this._words=os[i],a=!!this._value&&n.enabled!==!1,o=[{name:"enabled",label:r.enabled,selector:{boolean:{}}}],s={enabled:a};if(a){this._loadUsers();let c=n.scope==="sub_buttons"?"sub_buttons":"card";if(o.push({name:"scope",label:r.scope,selector:{select:{options:[{value:"card",label:r.card},{value:"sub_buttons",label:r.buttons}]}}}),s.scope=c,c==="sub_buttons"){let f=this._cardConfig||{},m=f.sub_buttons??f.items??f.sub_button,g=(Array.isArray(m)?m:[...m?.main||[],...m?.bottom||[]]).flatMap(h=>h?.buttons??h?.group??[h]).map((h,y)=>{let k=typeof h=="string"?h:h?.entity,A=h?.name||this._hass.states?.[k]?.attributes?.friendly_name||k||r.button;return{value:String(y+1),label:y+1+" · "+A}});s.sub_buttons=Wr(n.sub_buttons),o.push({name:"sub_buttons",label:r.sub_buttons,selector:{select:{multiple:!0,custom_value:!0,options:Fr(g,s.sub_buttons)}}})}let p=this._hass.user,d=this._users?.length?this._users:p?.id?[{value:p.id,label:p.name||p.id}]:[];s.users=Wr(n.users),o.push({name:"users",label:r.users,selector:{select:{multiple:!0,custom_value:!0,options:Fr(d,s.users)}}})}let l=JSON.stringify(o);l!==this._signature&&(this._signature=l,e.schema=o),Zt(e,s),e.hass=this._hass,this._controls.hidden=!a,a||(this._input.value=""),this._inputLabel.textContent=r.code,this._updateCode()}};customElements.get("signature-pin-editor")||customElements.define("signature-pin-editor",ni);var ls={en:{enabled:"Enable reactions",rule_enabled:"Enable rule",users:"Home Assistant accounts (empty for everyone)",name:"Rule name",trigger:"Trigger",template:"Jinja template",event:"Home Assistant event (administrators)",idle:"Inactivity",event_type:"Event type",event_data:"Event data filter",seconds:"Seconds without interaction",action:"Action",on_change:"Trigger on every change of value",fire_on_load:"Trigger on the first active result",delay:"Delay before the action",return_after:"Return after",return_on_false:"Return when the template becomes inactive",return_mode:"Return destination",previous:"Previous page",custom:"Custom action",return_action:"Return action",add:"Add a rule",remove:"Remove",up:"Move up",down:"Move down",rule:"Rule"},fr:{enabled:"Activer les réactions",rule_enabled:"Activer la règle",users:"Comptes Home Assistant (vide pour tout le monde)",name:"Nom de la règle",trigger:"Déclencheur",template:"Expression Jinja",event:"Événement Home Assistant (administrateurs)",idle:"Inactivité",event_type:"Nom de l’événement",event_data:"Filtre des données de l’événement",seconds:"Secondes sans interaction",action:"Action",on_change:"Déclencher à chaque nouvelle valeur",fire_on_load:"Déclencher dès le premier résultat actif",delay:"Délai avant l’action",return_after:"Revenir après",return_on_false:"Revenir lorsque le template devient inactif",return_mode:"Destination du retour",previous:"Page précédente",custom:"Action personnalisée",return_action:"Action de retour",add:"Ajouter une règle",remove:"Supprimer",up:"Monter",down:"Descendre",rule:"Règle"}},ai=(t,e)=>JSON.stringify(t)===JSON.stringify(e);function yt(t,e,n){return{name:t,label:e,selector:n}}var Dr=t=>({select:{options:t}}),Rr={ui_action:{default_action:"none"}},ii=t=>({number:{min:t,max:86400,mode:"box",unit_of_measurement:"s"}});function Hr(t,e,n){let i=new Map(e.map(r=>[r.value,r]));for(let r of Array.isArray(n)?n:[])i.has(r)||i.set(r,{value:r,label:r});return yt("users",t.users,{select:{multiple:!0,custom_value:!0,options:[...i.values()]}})}function cs(t,e,n){let i=[yt("enabled",e.rule_enabled,{boolean:{}}),yt("name",e.name,{text:{}}),Hr(e,n,t.users),yt("trigger",e.trigger,Dr(["template","event","idle"].map(r=>({value:r,label:e[r]}))))];return t.trigger==="template"&&i.push(yt("template",e.template,{template:{}}),yt("on_change",e.on_change,{boolean:{}}),yt("fire_on_load",e.fire_on_load,{boolean:{}})),t.trigger==="event"&&i.push(yt("event_type",e.event_type,{text:{}}),yt("event_data",e.event_data,{object:{}})),t.trigger==="idle"&&i.push(yt("seconds",e.seconds,ii(1))),i.push(yt("action",e.action,Rr),yt("delay",e.delay,ii(0)),yt("return_after",e.return_after,ii(0))),t.trigger==="template"&&i.push(yt("return_on_false",e.return_on_false,{boolean:{}})),(Number(t.return_after)>0||t.return_on_false||t.return_action||t.return_mode==="action")&&(i.push(yt("return_mode",e.return_mode,Dr([{value:"previous",label:e.previous},{value:"action",label:e.custom}]))),Ur(t)==="action"&&i.push(yt("return_action",e.return_action,Rr))),i}function Ur(t){return t.return_mode==="previous"?"previous":t.return_mode==="action"||t.return_action?"action":"previous"}function qr(t,e,n,i){ai(t.schema,n)||(t.schema=n);let r={};for(let{name:a}of n)i[a]!==void 0&&(r[a]=i[a]);Zt(t,r),t.hass=e}function Br(t){let e=document.createElement("ha-form");return e.computeLabel=n=>n.label,e.addEventListener("value-changed",n=>{if(n.stopPropagation(),n.target!==e||!n.detail?.value)return;let i={},r=de(e);for(let{name:a}of e.schema){let o=n.detail.value[a];ai(o,r[a])||(i[a]=o)}Object.keys(i).length&&t(i)}),e}function Vr(t,e){let n={...t};for(let[i,r]of Object.entries(e))r===void 0||r===""||r===null?delete n[i]:n[i]=r;return n}var ri=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._accounts=[]}set value(e){this._value=e,this._render()}set hass(e){this._hass=e,this._render()}connectedCallback(){this._render()}_emit(e){ai(this._value,e)||(this._value=e,this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:e},bubbles:!0,composed:!0})))}_rules(){return Array.isArray(this._value?.rules)?this._value.rules:[]}_updateRules(e){this._emit({...this._value,rules:e})}_build(){let e=document.createElement("style");e.textContent=":host{display:block}details{margin:8px 0;padding:8px;border:1px solid var(--divider-color,#888);border-radius:8px}summary{cursor:pointer;min-height:32px;line-height:32px}button{cursor:pointer;font:inherit;color:var(--primary-text-color);background:var(--secondary-background-color);border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;min-height:40px}button:disabled{opacity:.5}.actions{display:flex;flex-wrap:wrap;gap:4px;margin-block:8px}",this._global=Br(n=>this._emit(Vr(this._value,n))),this._list=document.createElement("div"),this._add=document.createElement("button"),this._add.type="button",this._add.addEventListener("click",()=>{this._updateRules([...this._rules(),{trigger:"template",template:"{{ false }}",action:{action:"none"}}]),this._rows.at(-1).row.open=!0}),this.shadowRoot.append(e,this._global,this._list,this._add)}_createRow(){let e=document.createElement("details"),n=document.createElement("summary"),i={row:e,summary:n};i.form=Br(a=>{let o=[...this._rules()],s=this._rows.indexOf(i);s<0||(o[s]=Vr(o[s],a),this._updateRules(o))});let r=document.createElement("div");r.className="actions";for(let a of["up","down","remove"]){let o=document.createElement("button");o.type="button",o.addEventListener("click",()=>{let s=[...this._rules()],l=this._rows.indexOf(i);if(l<0)return;let c=l+(a==="up"?-1:1);a==="remove"?s.splice(l,1):c>=0&&c<s.length&&([s[l],s[c]]=[s[c],s[l]]),this._updateRules(s),a!=="remove"&&(i.row.open=!1,this._rows[c].row.open=!0,this._rows[c].summary.focus())}),r.append(o),i[a]=o}e.append(n,i.form,r),this._list.append(e),this._rows.push(i)}_loadAccounts(){let{user:e,connection:n,callWS:i}=this._hass;this._identity===e?.id&&this._admin===e?.is_admin&&this._connection===n||(Object.assign(this,{_identity:e?.id,_admin:e?.is_admin,_connection:n}),this._accounts=e?.id?[{value:e.id,label:e.name||e.id}]:[],!(!e?.is_admin||!i)&&this._hass.callWS({type:"config/auth/list"}).then(r=>{this._identity!==e.id||this._connection!==n||!this._admin||(this._accounts=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{}))}_render(){if(!this.isConnected||!this._hass)return;this._global||this._build();let e=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=ls[e],i=!!this._value&&this._value.enabled!==!1,r=[yt("enabled",n.enabled,{boolean:{}})];if(i&&(this._loadAccounts(),r.push(Hr(n,this._accounts,this._value.users))),qr(this._global,this._hass,r,{...this._value,enabled:i}),this._list.hidden=this._add.hidden=!i,this._add.textContent=n.add,!i)return;let a=this._rules();for(;this._rows.length<a.length;)this._createRow();for(;this._rows.length>a.length;)this._rows.pop().row.remove();a.forEach((o,s)=>{let l=o||{},c=this._rows[s];c.summary.textContent=l.name||n.rule+" "+(s+1)+(l.trigger?" · "+(n[l.trigger]||l.trigger):"");for(let p of["up","down","remove"])c[p].textContent=n[p];c.up.disabled=s===0,c.down.disabled=s===a.length-1,qr(c.form,this._hass,cs(l,n,this._accounts),{...l,enabled:l.enabled!==!1,return_mode:Ur(l)})})}};customElements.get("signature-reactions-editor")||customElements.define("signature-reactions-editor",ri);var $r=(t,e)=>t===e||JSON.stringify(t)===JSON.stringify(e),cn=t=>!!(t&&typeof t=="object"&&!Array.isArray(t)),dn=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t),ds=(t,e)=>Object.hasOwn(t??{},e),oi=t=>t==null||t==="",li={text:{}},ge={entity:{}},us={entity:{multiple:!0}},ee={boolean:{}},si={ui_action:{}},Ct=(t,e,n=1)=>({number:{mode:"box",...t==null?{}:{min:t},...e==null?{}:{max:e},step:n}}),fe=(t,e=!1)=>({choices:t,multiple:e}),D=(t,e,n,i=li,r={})=>({name:t,fr:e,en:n,selector:i,...r}),ci=[["apparent_temperature","Ressenti","Feels like"],["humidity","Humidité","Humidity"],["pressure","Pression","Pressure"],["wind_speed","Vent","Wind speed"],["wind_gust_speed","Rafales","Wind gusts"],["wind_bearing","Direction du vent","Wind direction"],["precipitation","Précipitations","Precipitation"],["uv_index","Indice UV","UV index"]],ps=new Set(ci.map(([t])=>t));function Vt(t,e,n,i,r){return{id:t,fr:e,en:n,scope:i,fields:r}}var he=[],ms=[["Haut gauche","Top left"],["Milieu gauche","Middle left"],["Bas gauche","Bottom left"],["Haut droite","Top right"],["Milieu droite","Middle right"],["Bas droite","Bottom right"]],fs=[D("enabled","Afficher cet emplacement","Show this slot",ee,{kind:"slot_enabled"}),D("name","Nom","Name"),D("icon","Icône","Icon",{icon:{}}),D("color","Couleur","Color"),D("primary_entity","Entité principale","Primary entity",ge,{key:"primary",kind:"entity_src"}),D("primary_text","Valeur principale en texte ou modèle","Primary text or template",li,{key:"primary",kind:"text_src"}),D("primary_unit","Unité principale","Primary unit"),D("primary_precision","Décimales de la valeur principale","Primary decimals",Ct(0,6)),D("secondary_entity","Entité secondaire","Secondary entity",ge,{key:"secondary",kind:"entity_src"}),D("secondary_text","Valeur secondaire en texte ou modèle","Secondary text or template",li,{key:"secondary",kind:"text_src"}),D("secondary_unit","Unité secondaire","Secondary unit"),D("secondary_precision","Décimales de la valeur secondaire","Secondary decimals",Ct(0,6)),D("flow_entity","Entité contrôlant les flèches","Entity controlling arrows",ge),D("flow_unit","Unité du flux","Flow unit"),D("invert_flow","Inverser le sens du flux","Reverse flow direction",ee,{fallback:!1}),D("animate","Animer les flèches","Animate arrows",ee,{fallback:!0}),D("tap_action","Appui sur le bloc","Slot tap action",si),D("primary_tap_action","Appui sur la valeur principale","Primary tap action",si),D("secondary_tap_action","Appui sur la valeur secondaire","Secondary tap action",si)],hs=[["imports","Import depuis le réseau","Grid imports"],["solar","Production solaire","Solar generation"],["discharges","Décharge des batteries","Battery discharge"],["charges","Charge des batteries","Battery charging"],["exports","Injection vers le réseau","Grid exports"]];function gs(t){switch(t){case"flow":return[Vt("main","","",he,[D("height","Hauteur à trois rangées (px)","Three-row height (px)",Ct(280,600)),D("deadband","Seuil minimal d’animation","Animation deadband",Ct(0,null,"any"))]),...ms.map(([e,n],i)=>Vt("slot"+(i+1),i+1+" · "+e,i+1+" · "+n,["slots",String(i+1)],fs))];case"daily_history":return[Vt("main","","",he,[D("days","Nombre de jours","Days",Ct(1,366)),D("visible_rows","Lignes visibles","Visible rows",Ct(1,366)),D("positive_only","Valeurs positives uniquement","Positive values only",ee),D("value_label","Titre de la colonne","Value column title"),D("unit","Unité","Unit")])];case"energy_balance":return[Vt("main","","",he,[...hs.map(([e,n,i])=>D(e,n,i,us)),D("unit","Unité des compteurs","Counter unit"),D("time_zone","Fuseau horaire","Time zone")]),...[["Réseau","Grid"],["Solaire","Solar"],["Batterie","Battery"]].map(([e,n],i)=>Vt("segment"+i,e,n,["segments",i],[D("name","Libellé","Label"),D("color","Couleur","Color")]))];case"weather":return[Vt("main","","",he,[D("presentation","Présentation météo","Forecast display",fe([["strip","Bandeau tablette","Tablet strip"],["ribbon","Ruban de prévisions","Forecast ribbon"],["ranges","Plages de température","Temperature ranges"],["summary","Synthèse","Summary"]]),{fallback:"strip"}),D("forecast_type","Période","Forecast type",fe([["auto","Automatique","Automatic"],["daily","Jours","Daily"],["hourly","Heures","Hourly"],["twice_daily","Jour et nuit","Day and night"]]),{auto:"auto"}),D("count","Nombre de prévisions","Number of forecasts",Ct(1,12)),D("precision","Décimales des prévisions","Forecast decimals",Ct(0,1)),D("message_entity","Entité du message (facultatif)","Message entity (optional)",{entity:{domain:["input_text","text","sensor"]}},{when:e=>(e.presentation??"strip")==="strip"}),D("show_clock","Afficher l’heure et la date","Show clock and date",ee,{fallback:!0,when:e=>(e.presentation??"strip")==="strip"}),D("show_current","Conditions actuelles","Current conditions",fe([["auto","Automatique","Automatic"],["yes","Afficher","Show"],["no","Masquer","Hide"]]),{kind:"tri",when:e=>(e.presentation??"strip")!=="strip"}),D("show_details","Afficher le détail sélectionné","Show selected forecast detail",ee,{fallback:!0,when:e=>(e.presentation??"strip")!=="strip"})]),Vt("metrics","Mesures actuelles","Current measurements",he,[D("current_precision","Décimales de la température actuelle","Current temperature decimals",Ct(0,2)),D("metric_mode","Sélection des mesures","Metric selection",fe([["auto","Automatique","Automatic"],["list","Liste personnalisée","Custom list"]]),{key:"current_metrics",kind:"metric_mode"}),D("current_metrics","Mesures affichées","Visible measurements",fe(ci,!0),{when:e=>Array.isArray(e.current_metrics)})]),...[["temperature","Température","Temperature"],["condition","Conditions météo","Weather condition"],...ci].map(([e,n,i])=>Vt("local"+e,"Source locale · "+n,"Local source · "+i,["local",e],[D("entity","Entité","Entity",ge),D("attribute","Attribut","Attribute"),D("unit","Unité","Unit"),D("scale","Multiplicateur","Multiplier",Ct(null,null,"any")),D("precision","Décimales","Decimal places",Ct(0,2))]))];case"wind_rose":return[Vt("main","","",he,[D("direction_entity","Autre entité de direction (facultatif)","Override direction entity (optional)",ge),D("speed_entity","Entité de vitesse du vent","Wind speed entity",ge),D("hours","Période initiale","Initial period",fe([["1","1 heure","1 hour"],["24","1 jour","1 day"],["168","1 semaine","1 week"]]),{kind:"numeric_choice",fallback:24}),D("show_period_buttons","Afficher les boutons de période","Show period buttons",ee,{fallback:!0}),D("direction_offset","Correction de direction (°)","Direction offset (°)",Ct(null,null,"any")),D("calm_threshold","Seuil de calme","Calm threshold",Ct(0,null,"any"),{when:e=>!!e.speed_entity}),D("refresh_interval","Actualisation de l’historique (secondes)","History refresh (seconds)",Ct(60,null)),D("color","Couleur des secteurs","Sector color")])];default:return[]}}function ui(t,e){return e.reduce((n,i)=>n?.[i],t)}function Kr(t,e){let n=ui(t,e);return e[0]==="local"&&typeof n=="string"?{entity:n}:n??{}}function Jr(t,e,n){if(!e.length)return n;let[i,...r]=e,a=Jr(t?.[i],r,n),o=Array.isArray(t)||typeof i=="number"?[...Array.isArray(t)?t:[]]:{...t};return a===void 0&&!Array.isArray(o)?delete o[i]:o[i]=a,o}function bs(t,e,n){let i=t[e.key??e.name];switch(e.kind){case"slot_enabled":return n&&i!==!1;case"tri":return i===void 0?"auto":i?"yes":"no";case"entity_src":return dn(i)?i:void 0;case"text_src":return dn(i)?void 0:i;case"metric_mode":return Array.isArray(i)?"list":"auto";case"numeric_choice":return String(i??e.fallback);default:return i??e.auto??e.fallback}}function Zr(t,e){let n={},i=Kr(t,e.scope);for(let r of e.fields){if(r.when&&!r.when(t))continue;let a=bs(i,r,ui(t,e.scope)!=null);a!==void 0&&(n[r.name]=a)}return n}function ys(t,e,n){let i=ui(t,e.scope),r=Zr(t,e),a={...Kr(t,e.scope)},o=!1;for(let l of e.fields){if(l.when&&!l.when(t))continue;let c=l.key??l.name,p=n[l.name];if($r(r[l.name],p)||!ds(n,l.name)&&(l.fallback!==void 0||l.auto||["metric_mode","tri","slot_enabled"].includes(l.kind)))continue;let d=p;l.kind==="tri"?d=p==="yes"?!0:p==="no"?!1:void 0:l.kind==="metric_mode"?d=p==="list"?[]:void 0:l.kind==="numeric_choice"?d=oi(p)?void 0:Number(p):l.auto&&p===l.auto&&(d=void 0),l.kind==="entity_src"&&!dn(d)&&(d=void 0),!(l.kind==="text_src"&&oi(d)&&dn(a[c]))&&(c==="current_metrics"&&l.name==="current_metrics"&&Array.isArray(p)&&(d=[...p,...(t.current_metrics??[]).filter(f=>!ps.has(f)&&!p.includes(f))]),oi(d)?delete a[c]:a[c]=d,o=!0)}if(!o)return t;e.scope[0]==="local"&&!cn(i)&&Object.keys(a).every(l=>l==="entity")&&(a=a.entity),cn(a)&&!Object.keys(a).length&&(a=void 0);let s=Jr(t,e.scope,a);return e.scope.length&&cn(s[e.scope[0]])&&!Object.keys(s[e.scope[0]]).length&&delete s[e.scope[0]],$r(t,s)?t:s}var xs=":host { display:block } details { margin:6px 0; border:1px solid var(--divider-color); border-radius:12px; padding:0 12px } summary { min-height:42px; display:list-item; align-content:center; cursor:pointer; font:inherit } ha-form { display:block; margin:4px 0 10px } summary:focus-visible { outline:2px solid var(--primary-color) }";function vs(t,e){let n=t.selector;return n.choices&&(n={select:{mode:"dropdown",multiple:n.multiple,options:n.choices.map(([i,r,a])=>({value:i,label:e==="fr"?r:a}))}}),{name:t.name,label:t[e],selector:n}}var di=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(e){this._value=e,this.render()}get value(){return this._value}set hass(e){this._hass=e,this.render()}connectedCallback(){this.render()}render(){if(!this.isConnected||!this._hass||!this._value)return;let e=(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=this._value.layout;if(this.layout!==n||this.language!==e){this.layout=n,this.language=e,this.groups=[];let i=document.createElement("style");i.textContent=xs,this.shadowRoot.replaceChildren(i);for(let r of gs(n))this.addSection(r)}for(let i of this.groups)this.refreshSection(i)}addSection(e){let n=this.shadowRoot,i={sec:e};if(e.id!=="main"){n=document.createElement("details");let r=document.createElement("summary");r.textContent=e[this.language],n.append(r),this.shadowRoot.append(n),n.addEventListener("toggle",()=>this.refreshSection(i)),i.details=n}i.parent=n,this.groups.push(i)}refreshSection(e){let{sec:n,parent:i,details:r}=e;if(r&&(r.hidden=this.layout==="weather"&&(this._value.presentation??"strip")==="strip",r.hidden||!r.open))return;if(!e.form){let c=document.createElement("ha-form");c.computeLabel=p=>p.label,c.addEventListener("value-changed",p=>{if(p.target!==c||(p.stopPropagation(),!cn(p.detail?.value)))return;let d=ys(this._value,n,p.detail.value);d!==this._value&&(this._value=d,this.render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:d},bubbles:!0,composed:!0})))}),i.append(c),e.form=c}let a=e.form,o=n.fields.filter(c=>!c.when||c.when(this._value)),s=o.map(c=>c.name).join("|");s!==e.schemaKey&&(a.schema=o.map(c=>vs(c,this.language)),e.schemaKey=s);let l=Zr(this._value,n);a.hass=this._hass,Zt(a,l)}};customElements.get("signature-data-editor")||customElements.define("signature-data-editor",di);var Xt=(t,e)=>t===e||JSON.stringify(t)===JSON.stringify(e),Gt=t=>t!==null&&typeof t=="object"&&!Array.isArray(t),Pe=t=>typeof t=="string"&&/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(t),Xr=["off","idle","standby","unknown","unavailable"],ws=[{condition:"state",state_not:Xr}];function fi(t){return t?.length?Xt(t,ws)?"active":Xt(t,[{condition:"state",state:"on"}])?"on":Xt(t,[{condition:"state",state:"playing"}])?"playing":"custom":"always"}function hi(t){return Array.isArray(t.information)?"custom":t.secondary===!1?"none":t.secondary==null?"auto":"custom"}function gi(t){if(Array.isArray(t.information))return t.information;let e=t.secondary;return e==null||e===!1?[]:[Gt(e)?e:Pe(e)?{entity:e}:{text:e}]}function Yr(t){return t.illustration!==void 0?"illustration":"image"}function bi(t,e){switch(e){case"family":return ti(Ne(t));case"preset":return t.preset??"default";case"layout":return t.layout??"compact";case"alert_badge":return t.alert_manager!==!1&&t.alert_manager?.show_badge!==!1;case"image_url":{let n=t[Yr(t)];return Gt(n)?n.image:n}case"secondary_text":return Gt(t.secondary)?t.secondary.text:Pe(t.secondary)?void 0:t.secondary;case"secondary_entity":return Pe(t.secondary)?t.secondary:t.secondary?.entity;case"path":return t.tap_action?.action==="navigate"?t.tap_action.navigation_path:t.path;case"temperature_entity":case"humidity_entity":return Zn(t,e);case"show_state":return t.show_state??(sn(t)?!0:void 0);case"room_mode":return t.room_mode??(t.illustration||t.image?"illustrated":"classic");case"variant":return t.variant??(t.layout==="header"?"page":"classic");case"media_layout":return t.media_layout??"classic";case"mode":return t.mode??"light";case"role":return t.role??"next";case"secondary_attribute":return t.secondary?.attribute;case"activity_information_mode":return hi(t);case"visibility_preset":return fi(t.visibility);case"square_mode":return t.controls==="measure"?"measure":"default";case"controls":return t.controls===!1?"none":["native",void 0].includes(t.controls)?"auto":t.controls;case"type":case"compact_mode":return t[e]??"default";case"value_style":return t[e]??"text";case"control":return t[e]??"auto";case"format":return t[e]??"state";default:return t[e]}}function Pt(t,e,n){n==null||n===""?delete t[e]:t[e]=n}function Qr(t,e,n,i){if(Xt(bi(t,e),n))return t;let r={...t};switch(e){case"family":return Qr(t,"layout",ue[n]?.[0]??"compact",i);case"preset":if(n==="default")delete r.preset;else{r.preset=n;let a=n==="hue"?"light.":"calendar.",o=Object.keys(i?.states||{}).find(s=>s.startsWith(a));o&&!r.entity?.startsWith(a)&&(r.entity=o),n==="irrigation"&&!r.calendar&&o&&(r.calendar=o)}break;case"layout":if(r.layout=n,["compact","panel"].includes(n)||delete r.preset,n==="navigation"&&!Array.isArray(r.items)){let a=globalThis.location?.pathname,o=(i?.language||i?.locale?.language||"").startsWith("fr");r.items=[{name:o?"Accueil":"Home",icon:"mdi:home",path:a&&a!=="/"?a:"/lovelace/0"}]}if(n==="activities"&&Array.isArray(r.items)&&(r.items=r.items.filter(a=>a?.entity)),n==="daily_history"&&!r.entity&&(r.entity=Object.keys(i?.states||{}).find(a=>a.startsWith("sensor."))),n==="weather"&&!r.entity?.startsWith("weather.")&&(r.entity=Object.keys(i?.states||{}).find(a=>a.startsWith("weather."))),n==="wind_rose"&&!r.entity?.startsWith("sensor.")&&(r.entity=Object.keys(i?.states||{}).find(a=>a.startsWith("sensor.")&&/wind|direction/.test(a))),n==="activities"&&!Array.isArray(r.items)&&(r.items=r.entity?[{entity:r.entity}]:[]),["compact","square"].includes(n)&&!r.entity){let a=r.items?.find(o=>o?.entity)?.entity??Object.keys(i?.states||{}).find(o=>o.startsWith("sensor."))??Object.keys(i?.states||{})[0];a&&(r.entity=a)}break;case"alert_badge":{n===!0&&t.alert_manager===!1?delete r.alert_manager:r.alert_manager={...Gt(t.alert_manager)?t.alert_manager:{},show_badge:n};break}case"image_url":{let a=Yr(t);Gt(t[a])?(r[a]={...t[a]},Pt(r[a],"image",n)):Pt(r,a,n);break}case"path":t.tap_action?.action==="navigate"?(r.tap_action={...t.tap_action},Pt(r.tap_action,"navigation_path",n),Object.hasOwn(t,"path")&&Pt(r,"path",n)):Pt(r,"path",n);break;case"secondary_entity":case"secondary_attribute":case"secondary_text":{if(!Gt(t.secondary)&&e==="secondary_text"&&!Pe(t.secondary))Pt(r,"secondary",n);else{let a=Gt(t.secondary)?{...t.secondary}:{};Pe(t.secondary)?a.entity=t.secondary:t.secondary!=null&&!Gt(t.secondary)&&(a.text=t.secondary),Pt(a,e.slice(10),n),Object.keys(a).length?r.secondary=a:delete r.secondary}break}case"temperature_entity":case"humidity_entity":{n?r[e]=n:(delete r[e],Zn(r,e)&&(r[e]=null));break}case"square_mode":Pt(r,"controls",n==="measure"?"measure":void 0);break;case"activity_information_mode":{delete r.secondary,delete r.information,n==="custom"&&(r.information=gi(t)),n==="none"&&(r.secondary=!1);break}case"visibility_preset":n==="always"?delete r.visibility:n==="active"?r.visibility=[{condition:"state",state_not:[...Xr]}]:(n==="on"||n==="playing")&&(r.visibility=[{condition:"state",state:n}]);break;default:Pt(r,e,n)}return r}var be={...Nr,styles:["CSS personnalisé","Custom CSS"],layout:["Présentation","Layout"],entity:["Entité","Entity"],name:["Nom","Name"],icon:["Icône","Icon"],alert_badge:["Afficher le badge d’alerte","Show alert badge"],hide_empty:["Masquer le carrousel vide","Hide empty carousel"],secondary_text:["Texte secondaire personnalisé","Custom secondary text"],secondary_entity:["Entité secondaire","Secondary entity"],secondary_attribute:["Attribut secondaire","Secondary attribute"],image_url:["URL de l’illustration","Artwork URL"],compact_mode:["Disposition","Arrangement"],controls:["Commandes","Controls"],value_style:["Style de la valeur","Value style"],square_mode:["Disposition","Arrangement"],auto_height:["Hauteur automatique","Automatic height"],color:["Couleur","Color"],control:["Bouton dans la tuile","Inline button"],activity_visibility:["Visibilité","Visibility"],activity_information:["Informations","Information"],activity_information_mode:["Informations affichées","Displayed information"],activity_command:["Action du bouton","Button action"],add_information:["Ajouter une information","Add information"],attribute:["Attribut (facultatif)","Attribute (optional)"],prefix:["Préfixe","Prefix"],text:["Texte ou modèle Jinja","Text or Jinja template"],format:["Format","Format"],visibility_preset:["Afficher cette activité","Show this activity"],type:["Type de sous-bouton","Sub-button type"],show_state:["Afficher l’état","Show state"],tap_action:["Appui","Tap"],hold_action:["Appui long","Hold"],double_tap_action:["Double appui","Double tap"],actions:["Actions","Actions"],appearance:["Apparence","Appearance"],items:["Activités","Activities"],sub_buttons:["Sous-boutons","Sub-buttons"],addItem:["Ajouter une activité","Add activity"],addSub:["Ajouter un sous-bouton","Add sub-button"],newItem:["Nouvelle activité","New activity"],newSub:["Nouveau sous-bouton","New sub-button"],remove:["Supprimer","Remove"],up:["Monter","Move up"],down:["Descendre","Move down"]},ta={...Ir,family:Pr,preset:jr,layout:[["compact","Compact","Compact"],["square","Carré","Square"],["activities","Activités","Activities"]],controls:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["toggle","Interrupteur","Switch"],["number","Nombre","Number"],["cover","Volet","Cover"],["climate","Thermostat","Thermostat"],["humidity","Consigne d’humidité","Target humidity"],["media","Lecteur multimédia","Media player"],["select","Liste","Select"]],compact_mode:[["default","Standard","Standard"],["value","Valeur en grand","Large value"]],value_style:[["text","Texte","Text"],["button","Bouton","Button"]],square_mode:[["default","Standard","Standard"],["measure","Mesure","Measurement"]],control:[["auto","Automatique","Automatic"],["none","Aucune","None"],["power","Marche / arrêt","Power"],["play_pause","Lecture / pause","Play / pause"],["volume","Volume","Volume"],["action","Action personnalisée","Custom action"]],activity_information_mode:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["custom","Personnalisées","Custom"]],format:[["state","Valeur","Value"],["time","Heure","Time"]],visibility_preset:[["always","Toujours","Always"],["active","Quand elle est active","When active"],["on","Quand elle est allumée","When on"],["playing","Pendant la lecture","While playing"]],type:[["default","Standard","Standard"],["switch","Interrupteur","Switch"]]};function Gr(t,e,n){let i=n??ta[t],r;return i?r={select:{mode:"dropdown",options:i.map(([a,o,s])=>({value:a,label:e?s:o}))}}:t==="styles"||t==="text"?r={text:{multiline:!0}}:t==="path"?r={navigation:{}}:t==="calendar"?r={entity:{domain:"calendar"}}:t==="entity"||t.endsWith("_entity")?r={entity:{}}:t==="room_control_columns"?r={number:{mode:"box",min:1,max:6,step:1}}:["footer_width","footer_bottom_offset","mobile_margin"].includes(t)?r={number:{mode:"box",min:0}}:t==="stations"?r={select:{options:[],custom_value:!0,multiple:!0}}:t==="lights"?r={entity:{domain:"light",multiple:!0}}:["information","scenes","palette"].includes(t)?r={object:{}}:t==="icon"?r={icon:{}}:["alert_badge","hide_empty","auto_height","show_state","media_progress"].includes(t)?r={boolean:{}}:t.endsWith("_action")?r={ui_action:{}}:r={text:{}},{name:t,label:be[t][e],selector:r}}var pi=t=>typeof t=="string"?{entity:t}:t||{},un=["tap_action","hold_action","double_tap_action"],pn;function _s(){return customElements.get("ha-form")?Promise.resolve():(pn||(pn=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement(),!customElements.get("ha-form"))throw new Error("Home Assistant form unavailable")})().finally(()=>{pn=void 0})),pn)}var mi;function ks(){return customElements.get("ha-card-conditions-editor")?Promise.resolve():(mi??=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"conditional",conditions:[],card:{type:"markdown",content:""}})).constructor.getConfigElement(),!customElements.get("ha-card-conditions-editor"))throw new Error("Conditions editor unavailable")})().finally(()=>{mi=void 0}),mi)}var yi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._forms=[],this._itemLists=new Map}setConfig(e){Xt(this._config,e)||(this._itemLists.clear(),this._draft=void 0),this._config=e,this._render()}set hass(e){let n=(e?.language||e?.locale?.language||"en").startsWith("fr")?0:1;if(this._hass=e,n!==this._language&&(this._structure=void 0),this._language=n,!this._structure)this._render();else{for(let{form:i}of this._forms)i.hass=e;this._custom?.forEach(({element:i})=>{i.hass=e}),this._conditionEditors?.forEach(({editor:i})=>{i.hass=e})}}connectedCallback(){this._loadError=!1,this._render()}_loadForm(){this._loading||this._loadError||(this._loading=!0,_s().then(()=>{this._loading=!1,this._render()},()=>{if(this._loading=!1,this._loadError=!0,!this.isConnected)return;let e=document.createElement("p");e.setAttribute("role","alert"),e.textContent=this._language?"The Home Assistant form could not be loaded.":"Le formulaire Home Assistant n’a pas pu être chargé.",this.shadowRoot.replaceChildren(e),this._button(this.shadowRoot,this._language?"Retry":"Réessayer",()=>{this._loadError=!1,this._render()})}))}_emit(e){if(!Xt(this._config,e)){if(e.layout!==this._config.layout){let n=Ne(this._config);["navigation","activities"].includes(n)&&this._itemLists.set(n,this._config.items),this._itemLists.has(e.layout)&&(e={...e},Pt(e,"items",this._itemLists.get(e.layout)))}this._config=e,this._render(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}}_details(e,n,i){let r=document.createElement("details");r.dataset.key=i,r.open=this._open.has(i);let a=document.createElement("summary");return a.textContent=n,r.append(a),e.append(r),r}_form(e,n,i,r,a={}){let o=document.createElement("ha-form");o.hass=this._hass,o.schema=n.map(s=>Array.isArray(s)?Gr(s[0],this._language,s[1]):Gr(s,this._language)),o.computeLabel=s=>a[s.name]??s.label,o.addEventListener("value-changed",s=>{if(s.stopPropagation(),s.target!==o||!s.detail?.value)return;let l=i(),c=l;for(let{name:p}of o.schema){let d=bi(l,p),f=s.detail.value[p];f===void 0&&(d===void 0||!Object.hasOwn(de(o),p))||d==null&&(f===""||f===!1)||Xt(d,f)||(c=Qr(c,p,f,this._hass))}c!==l&&r(c)}),this._forms.push({form:o,read:i}),e.append(o)}_button(e,n,i,{icon:r,disabled:a}={}){let o=document.createElement("button");if(o.type="button",o.disabled=!!a,o.title=n,r){o.setAttribute("aria-label",n);let s=document.createElement("ha-icon");s.icon=r,o.append(s)}else o.textContent=n;o.addEventListener("click",i),e.append(o)}_roomMeasurements(e,n,i,r){let a=o=>be[o][this._language];for(let o of["temperature_entity","humidity_entity"]){let s=this._details(e,a(o),o);this._form(s,[o],n,i,{[o]:this._language?"Sensor":"Capteur"});let l=[...r].filter(([,c])=>c===o);for(let[c]of l){let p=()=>pi(this._config.sub_buttons[c]),d=p(),f=l.length===1?s:this._details(s,d.name||this._hass.states?.[d.entity]?.attributes.friendly_name||d.entity||a(o),o+c),m=b=>{let g=[...this._config.sub_buttons];g[c]=b,i({...this._config,sub_buttons:g})};this._form(f,["show_state","icon"],p,m),this._form(this._details(f,a("actions"),o+c+"actions"),un,p,m)}}}_activitySettings(e,n,i,r){let a=p=>be[p][this._language],o=this._details(e,a("activity_visibility"),n+"visibility");fi(i().visibility)!=="custom"&&this._form(o,["visibility_preset"],i,r);let s=!1,l=async()=>{if(!o.open||s)return;s=!0;try{await ks()}catch{if(o.isConnected){let d=document.createElement("p");d.textContent=this._language?"The conditions editor is unavailable.":"L’éditeur de conditions est indisponible.",o.append(d)}return}if(!o.isConnected)return;let p=document.createElement("ha-card-conditions-editor");p.addEventListener("value-changed",d=>{if(d.target!==p||!Array.isArray(d.detail?.value))return;d.stopPropagation();let f={...i()};Pt(f,"visibility",d.detail.value.length?d.detail.value:void 0),r(f)}),o.append(p),this._conditionEditors.push({editor:p,read:i}),this._refreshConditions()};o.addEventListener("toggle",l),l();let c=this._details(e,a("activity_information"),n+"information");if(this._form(c,["activity_information_mode"],i,r),hi(i())==="custom"){let p=()=>gi(i()),d=f=>{let m={...i(),information:f};delete m.secondary,r(m)};for(let[f,m]of p().entries()){let b=m?.entity||i().entity,g=this._hass.states?.[b]?.attributes.friendly_name||b||a("activity_information"),h=this._details(c,g,n+"information"+f),y=()=>p()[f]||{};this._form(h,["entity","attribute","format","prefix","text"],y,k=>{d(p().map((A,C)=>C===f?k:A))}),this._button(h,a("remove"),()=>d(p().filter((k,A)=>A!==f)),{icon:"mdi:delete-outline"})}this._button(c,a("add_information"),()=>{let f=p().length;d([...p(),i().entity?{entity:i().entity}:{}]);let m=this.shadowRoot.querySelector('details[data-key="'+n+"information"+f+'"]');m&&(m.open=!0)})}i().control==="action"&&this._form(this._details(e,a("activity_command"),n+"command"),["name","icon","tap_action"],()=>i().command||{},p=>r({...i(),command:p}))}_refreshConditions(){for(let{editor:e,read:n}of this._conditionEditors??[]){e.hass=this._hass;let i=n().visibility,r=Array.isArray(i)?i:i?[i]:[];Xt(e.conditions,r)||(e.conditions=structuredClone(r))}}_list(e,n,i){let r=n==="items"&&this._config.layout==="navigation",a=n==="items"&&!r,o=this._config[n]||[];if(!Array.isArray(o)||o.some(f=>f?.buttons||f?.group)||!a&&!this._config[n]&&this._config.sub_button)return;let s=f=>be[f][this._language],l=document.createElement("section"),c=document.createElement("h3");c.textContent=s(r?"links":n),l.append(c),e.append(l);let p=a&&this._draft,d=Array.from({length:o.length+ +!!p},(f,m)=>m).filter(f=>!i.has(f));for(let[f,m]of d.entries()){let b=m>=o.length,g=()=>pi(b?this._draft:this._config[n]?.[m]),h=g(),y=s(r?"newLink":a?"newItem":"newSub"),k=this._details(l,h.name||this._hass.states?.[h.entity]?.attributes.friendly_name||h.entity||y,n+m);k.firstElementChild.dataset.row=String(m),b&&(k.open=!0);let A=u=>{if(a&&!u.entity){b&&(this._draft=u,this._render());return}let P=[...this._config[n]||[]];P[m]=u,b&&(this._draft=void 0),this._emit({...this._config,[n]:P})},C=this._config.layout==="square"?["badge","Badge","Badge"]:["mode_badge","Badge de mode","Mode badge"],L=r?["name","icon",...!h.tap_action||h.tap_action.action==="navigate"?["path"]:[],"entity"]:a?["entity","name","control","icon","image_url"]:["entity","name",["type",[...ta.type,C]],"icon","show_state"];this._form(k,L,g,A),a&&this._activitySettings(k,n+m,g,A),this._form(this._details(k,s("actions"),n+m+"actions"),un,g,A);let S=document.createElement("div");S.className="tools",k.append(S);let M=u=>{if(b){this._draft=void 0,this._render();return}let P=[...this._config[n]];if(u){let x=d[f+u];[P[m],P[x]]=[P[x],P[m]]}else P.splice(m,1);this._structure=void 0,this._emit({...this._config,[n]:P})};b||(this._button(S,s("up"),()=>M(-1),{icon:"mdi:arrow-up",disabled:f===0}),this._button(S,s("down"),()=>M(1),{icon:"mdi:arrow-down",disabled:f===d.length-1})),this._button(S,s("remove"),()=>M(0),{icon:"mdi:delete-outline"})}this._button(l,s(r?"addLink":a?"addItem":"addSub"),()=>{if(a)this._draft={},this._render();else{let f=[...this._config[n]||[],{}];this._emit({...this._config,[n]:f});let m=this.shadowRoot.querySelector('summary[data-row="'+(f.length-1)+'"]');m&&(m.parentElement.open=!0,m.focus())}},{disabled:!!p})}_component(e,n,i){let r=document.createElement(n),a=i&&"signature_"+i;r.addEventListener("value-changed",o=>{if(o.target!==r)return;if(o.stopPropagation(),!i){this._emit(o.detail.value);return}let s={...this._config};delete s[a],Pt(s,i,o.detail.value),this._emit(s)}),this._custom.push({element:r,option:i,alias:a}),e.append(r)}_render(){if(!this._config||!this._hass||!this.isConnected)return;if(!customElements.get("ha-form")){this._loadForm();return}let e=this._config,n=e.layout||"compact",i=n==="activities",r=n==="navigation",a=i||r?"items":"sub_buttons",o=ti(n),s=!e.preset&&["compact","square"].includes(n),l=["weather","flow"].includes(o);i||(this._draft=void 0);let c=e[a],p=new Map;if(n==="room"&&Array.isArray(c)&&!c.some(g=>g?.buttons||g?.group))for(let g of Le(e)){let h=sn(g);h&&p.set(g.index-1,h)}let d=g=>i&&[fi(g?.visibility)==="custom",hi(g||{}),gi(g||{}).map(h=>h?.entity),g?.control==="action"],f=JSON.stringify([this._language,n,e.preset,e.mode,e.role,e.media_layout,e.entity?.startsWith("media_player."),Array.isArray(c)?c.map((g,h)=>[!!(g?.buttons||g?.group),d(g),r&&!!g?.tap_action&&g.tap_action.action!=="navigate",p.get(h)]):typeof c,!!e.sub_button,this._draft&&d(this._draft)]),m=()=>this._config,b=g=>this._emit(g);if(this._structure!==f){this._open=new Set([...this.shadowRoot.querySelectorAll("details[open]")].map(C=>C.dataset.key)),this._structure=f,this._forms=[],this._custom=[],this._conditionEditors=[];let g=document.createElement("style");g.textContent=":host{display:block;color:var(--primary-text-color)}ha-form,section,details{display:block;margin-block:8px}details{border:1px solid var(--divider-color);border-radius:12px;padding:8px 12px}summary{cursor:pointer;min-height:32px;line-height:32px}h3{font-size:1rem;font-weight:600;margin:16px 0 4px}.tools{display:flex;gap:4px;justify-content:flex-end}button{min-height:40px;padding:4px 12px;border:0;border-radius:12px;background:var(--secondary-background-color);color:var(--primary-text-color);font:inherit;cursor:pointer}button:disabled{opacity:.42;cursor:default}button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color)}button ha-icon{--mdc-icon-size:18px}";let h=document.createElement("div");this.shadowRoot.replaceChildren(g,h);let y=C=>be[C][this._language];this._form(h,["family",...i?[]:[["layout",Tr.filter(([C])=>ue[o].includes(C))]]],m,b),["compact","panel"].includes(n)&&this._form(h,["preset"],m,b),this._form(h,i?["name","hide_empty","alert_badge"]:r||n==="flow"||n==="energy_balance"?["name","alert_badge"]:["entity","name","icon","alert_badge"],m,b);let k=Or(e);if(k.length&&this._form(h,k,m,b),n==="room"&&this._roomMeasurements(h,m,b,p),l&&this._component(h,"signature-data-editor"),s){let C=n==="square"?["square_mode","auto_height"]:["compact_mode","value_style","controls"];this._form(h,C,m,b);let L=this._details(h,y("appearance"),"appearance");this._form(L,["image_url","color","secondary_entity","secondary_attribute","secondary_text"],m,b),this._form(this._details(h,y("actions"),"actions"),un,m,b)}!s&&!i&&!r&&!l&&(this._form(this._details(h,y("appearance"),"appearance"),["image_url","color"],m,b),this._form(this._details(h,y("actions"),"actions"),un,m,b));let A=!e.preset||e.preset==="hue"&&e.mode==="animation"||e.preset==="irrigation"&&e.role==="weekdays";!l&&A&&this._list(h,a,p),this._form(this._details(h,y("styles"),"styles"),["styles"],m,b);for(let C of["pin","reactions"]){let L=this._details(h,y(C),C),S=()=>{!L.open||L.children.length>1||(this._component(L,"signature-"+C+"-editor",C),this._refreshCustom())};L.addEventListener("toggle",S),S()}}for(let{form:g,read:h}of this._forms){let y={},k=h();for(let{name:A}of g.schema){let C=bi(k,A);C!==void 0&&(y[A]=C)}Zt(g,y)}this._refreshCustom(),this._refreshConditions();for(let g of this.shadowRoot.querySelectorAll("summary[data-row]")){let h=pi(c?.[Number(g.dataset.row)]||this._draft);g.textContent=h.name||this._hass.states?.[h.entity]?.attributes.friendly_name||h.entity||be[r?"newLink":i?"newItem":"newSub"][this._language]}}_refreshCustom(){this._custom?.forEach(({element:e,option:n,alias:i})=>{e.hass=this._hass,n&&(e.cardConfig=this._config),e.value=n?this._config[n]??this._config[i]:this._config})}};customElements.get("signature-card-editor")||customElements.define("signature-card-editor",yi);var ea=`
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
${ae}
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
`;var mn=new WeakMap,xi=new WeakMap,na={action:"none"},ia={action:"more-info"};function ye(t,e,n,i){let r=Number(t??e);return Number.isFinite(r)?Math.min(i,Math.max(n,r)):e}function As(t){return{width:ye(t.footer_width,420,120,2400),bottom:ye(t.footer_bottom_offset,16,0,500),margin:ye(t.mobile_margin,24,0,48),blur:ye(t.blur,18,0,32),opacity:ye(t.opacity,45,0,100)}}function Ss(t){return t.tap_action!==void 0?t.tap_action?.action==="navigate"?t.tap_action.navigation_path:void 0:t.path}function Cs(t,e){let n=new URL(e),i=o=>o.replace(/\/+$/,"")||"/",r=i(n.pathname),a=-1;for(let[o,s]of t.entries()){let l=Ss(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let c=i(new URL(l,n).pathname);if(c===r)return o;a<0&&c.split("/")[1]&&c.split("/")[1]===r.split("/")[1]&&(a=o)}return a}function ra(t){return Array.isArray(t)?t.flatMap(e=>typeof e=="string"?[{entity:e}]:!e||typeof e!="object"?[]:Array.isArray(e.group)?ra(e.group).map(n=>({...n,visibility:[...e.visibility||[],...n.visibility||[]]})):[e]):[]}function wi(t){let n=t.layout==="navigation"?t.items??t.sub_button?.bottom:t.sub_buttons??t.sub_button?.main??t.sub_button,i=t.sub_button_styles||{};return ra(n).map((r,a)=>{let o={...i[r.css_class]??i[a+1],...r},s=o.tap_action??(o.path?{action:"navigate",navigation_path:o.path}:o.entity?ia:na);return{...o,tap_action:s}})}function Es(t){let e;for(let n=t;n;n=n.assignedSlot||n.parentElement||n.getRootNode()?.host)if(n.matches(".bubble-pop-up,dialog,ha-dialog,[role=dialog],[role=alertdialog]")&&(e=null),n.localName==="hui-view"&&e===void 0&&(e=n),n.localName==="ha-panel-lovelace")return{panel:n,page:e};return{}}function vi(t){let{page:e,card:n}=t;if(!e)return;let i=0,r=t.floating?n.getBoundingClientRect().height:0;if(r){let o=parseFloat(getComputedStyle(n).insetBlockEnd)||0,s=e.parentElement,l=s?.id==="view"&&parseFloat(getComputedStyle(s).paddingBlockEnd)||0;i=Math.max(0,r+o+12-l)}let a=xi.get(e);if(!a&&i){let o=_("div");o.setAttribute("aria-hidden","true"),o.style.cssText="display:block;flex:none;pointer-events:none",a={spacer:o,bars:new Map},xi.set(e,a)}if(a){if(i?a.bars.set(t,i):a.bars.delete(t),!a.bars.size){a.spacer.remove(),xi.delete(e);return}a.spacer.style.blockSize=Math.max(...a.bars.values())+"px",a.spacer.parentElement!==e&&e.append(a.spacer)}}function aa(t){if(!t.visible)return;let e=Cs(t.visible,window.location.href);for(let[n,i]of t.visible.entries()){let r=t.rows[i.index].control;n===e?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")}}function zs(t){let e=()=>aa(t),n=["location-changed","popstate","hashchange"];for(let o of n)window.addEventListener(o,e);let{panel:i,page:r}=Es(t.root.host);t.page=r;let a=()=>{if(i){let o=i.getBoundingClientRect();t.card.style.setProperty("--panel-left",o.left+"px"),t.card.style.setProperty("--panel-width",o.width+"px")}vi(t)};t.stopRoutes=()=>{for(let o of n)window.removeEventListener(o,e);r&&window.removeEventListener("resize",a),t.floating=!1,vi(t)},i&&(a(),t.observer=new ResizeObserver(a),t.observer.observe(i),r&&(t.observer.observe(t.card),window.addEventListener("resize",a)))}function Ms(t,e,n){let i=_("style");i.textContent=ea;let r=e==="navigation",a=_("ha-card",r?"structure-nav":"structure-header"),o=_(r?"nav":"div",r?"":n,a),s={root:t,card:a,frame:o,rows:[],rules:new Map,layout:e,variant:n};if(!r){let l=_(n==="section"?"h2":"h1","heading",o);s.heading=_("button","",l),s.headingArt=_("span","glyph",s.heading),s.headingText=_("span","label",s.heading),s.headingAlert=_("span","status",s.heading)}return s.group=_("div","group",o),r&&(s.empty=_("span","empty",o)),t.replaceChildren(i,a),mn.set(t,s),r&&zs(s),s}function Ls(t){let e=_("button","item",t.group),n=_("span","glyph",e),i=_("span","caption",e),r=_("span","status",e);return{control:e,art:n,caption:i,badge:r}}function Ns(t,e,n){if(!n){e.selector&&(e.selector.el.replaceWith(e.control),e.selector.chevron.remove(),e.selector=void 0,e.control.classList.remove("select-face"),e.control.removeAttribute("slot"),e.control.removeAttribute("tabindex"));return}if(e.selector)return;let i=document.createComment("");e.control.replaceWith(i),e.selector=$t(t.root.host,e.control),e.selector.el.className="item select-item selector",e.control.classList.add("select-face"),i.replaceWith(e.selector.el)}function oa(t,e,n,i){let r=e.states?.[n],a=i.icon??r?.attributes?.icon,o=i.show_icon!==!1&&!!(a||n);t.hidden=!o,o&&((t._icon!==a||t._entity!==n||!t.firstChild)&&(t._icon=a,t._entity=n,t.replaceChildren(a?ut(a):It(e,n,{}))),t.firstChild?.localName==="ha-state-icon"&&(t.firstChild.hass=e,t.firstChild.stateObj=r))}function sa(t,e,n,i){let r=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],a=r.length&&dt(e,{alert_manager:n},r);t.hidden=!a,!a&&t.firstChild&&t.replaceChildren(),a&&t.replaceChildren(a)}function Ps(t,e,n,i,r){let{hass:a,root:o,config:s}=t,l=n.entity,c=a.states?.[l],p=!i&&/^(input_select|select)\./.test(l)&&(n.type==="select"||n.select_attribute==="options");Ns(t,e,p),e.item=n,e.control.dataset.pinIndex=String(r+1);let d=e.selector?.el||e.control;if(d.dataset.classes=n.css_class||"",n.feedback_entity){let h=Date.parse(a.states?.[n.feedback_entity]?.state),y=h+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(e.feedbackTimer);let k=Number.isFinite(h)&&h<=Date.now()&&y>0;d.toggleAttribute("data-feedback",k),k&&(e.feedbackTimer=setTimeout(()=>d.removeAttribute("data-feedback"),y))}else d.removeAttribute("data-feedback");e.selector&&(e.selector.el.dataset.pinIndex=e.control.dataset.pinIndex);let f=n.name??c?.attributes?.friendly_name??"",m=n.show_state||n.show_attribute||n.attribute||p?At(a,l,n.attribute):"",b=[n.show_name===!0||!i&&n.show_name!==!1&&n.name?f:"",m].filter(Boolean).join(" · ");R(e.caption,b),e.caption.hidden=!b;let g=[f||(i?n.path||n.tap_action?.navigation_path:l)||"",m].filter(Boolean).join(" · ")||n.icon||"—";if(e.control.setAttribute("aria-label",g),e.control.title=g,oa(e.art,a,l,n),e.control.classList.toggle("metric",t.variant==="section"&&n.type==="metric"),p&&e.selector.update(a,l,g),!i){zt(e.art,{...n,show_background:!1},a,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(e.art.style.color="");let h=n.color_thresholds?e.art.style.color:$(n.background||n.color,"");d.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:h?`color-mix(in srgb, ${h} 16%, var(--surface))`:"",d.style.opacity=n.opacity==null?"":String(ye(n.opacity,1,0,1))}p||(Q(e.control,a,o.host,l,n),e.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),sa(e.badge,a,we(s.alert_manager,n.alert_manager),l)}function Ts(t,e){if(t.connection!==t.hass.connection){for(let a of t.rules.values())a.release();t.rules.clear(),t.connection=t.hass.connection}let n=new Map;function i(a,o){if(!a||a.enabled===!1)return;if(!ie(a)){if(Array.isArray(a.conditions))for(let p of a.conditions)i(p,o);return}let s=re(a,o),l=JSON.stringify(s);if(n.set(a,l),t.rules.has(l)||!t.connection?.subscribeMessage)return;let c={active:!0,release(){this.active=!1,this.stop?.()}};t.rules.set(l,c),Promise.resolve(t.connection.subscribeMessage(p=>{!c.active||p.result===c.result||(c.result=p.result,queueMicrotask(()=>{c.active&&t.root.host.isConnected&&la(t)}))},{type:"subscribe_condition",condition:s})).then(p=>{c.active?c.stop=p:p()}).catch(()=>{})}for(let a of e)if(Array.isArray(a.visibility))for(let o of a.visibility)i(o,a.entity);let r=new Set(n.values());for(let[a,o]of t.rules)r.has(a)||(o.release(),t.rules.delete(a));return n}function la(t){let{hass:e,config:n,card:i}=t,r=t.layout==="navigation";t.itemsConfig!==n&&(t.items=wi(n),t.itemsConfig=n);let a=t.items,o=Ts(t,a),s=[];for(a.forEach((l,c)=>{let p=t.rows[c]??(t.rows[c]=Ls(t)),d=_t(e,l.visibility,l.entity,f=>t.rules.get(o.get(f))?.result);d&&Ps(t,p,l,r,c),(p.selector?.el||p.control).hidden=!d,d&&s.push({...l,index:c})});t.rows.length>a.length;){let l=t.rows.pop();clearTimeout(l.feedbackTimer),(l.selector?.el||l.control).remove()}if(t.group.hidden=!s.length,t.visible=s,r){t.frame.setAttribute("aria-label",n.name||"Navigation");let l=!!(t.root.host.editMode||t.root.host.preview);i.classList.toggle("inline",l),i.hidden=!s.length&&!l,t.empty.hidden=!!s.length,!s.length&&l&&R(t.empty,(e.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let c=As(n);for(let[d,f]of Object.entries(c))i.style.setProperty("--"+d,d==="opacity"?f+"%":f+"px");let p=!l&&!i.hidden;(t.floating!==p||t.bottom!==c.bottom)&&(t.floating=p,t.bottom=c.bottom,vi(t)),aa(t)}else{let l=n.entity,c=n.name??e.states?.[l]?.attributes?.friendly_name??l??"";R(t.headingText,String(c)),t.heading.setAttribute("aria-label",String(c)),oa(t.headingArt,e,l,n),!n.icon&&n.show_icon!==!0&&t.variant==="page"&&(t.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.icon_opacity_unavailable!=null)&&zt(t.headingArt,{...n,show_background:!1},e,l);let p=n.tap_action??(l?ia:na);t.heading.disabled=p.action==="none"&&!n.hold_action&&!n.double_tap_action,Q(t.heading,e,t.root.host,l,{...n,tap_action:p}),sa(t.headingAlert,e,n.alert_manager,l)}}function ca(t,e,n,i){let r=i==="header"&&e.variant==="section"?"section":"page",a=mn.get(t);(!a||a.layout!==i||a.variant!==r||a.card.parentNode!==t)&&(fn(t),a=Ms(t,i,r)),a.config=e,a.hass=n,la(a)}var da=(t,e,n)=>ca(t,e,n,"header"),ua=(t,e,n)=>ca(t,e,n,"navigation");function fn(t){let e=mn.get(t);if(e){mn.delete(t);for(let n of e.rows)clearTimeout(n.feedbackTimer);e.stopRoutes?.(),e.observer?.disconnect();for(let n of e.rules.values())n.release()}}function F(t,e,n){let i=String(n);t.getAttribute(e)!==i&&t.setAttribute(e,i)}function Z(t,e){let n=String(e);t.textContent!==n&&(t.textContent=n)}function O(t,e,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",t):document.createElement(t);return e&&F(i,"class",e),i}function hn(t,e){let n=O("style");n.textContent=e;let i=O("ha-card");return t.replaceChildren(n,i),i}function gn(t,e,n){let i=new Set(ct(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let r=[...i],a=dt(e,n,r);a?(t.badge||(t.badge=O("span","signature-weather-badge"),t.host.append(t.badge)),t.badge.replaceChildren(a)):t.badge&&(t.badge.remove(),t.badge=void 0),xt(t.host,e,n,r)}var Te=t=>t.locale?.language||t.language||globalThis.navigator?.language||"en",js={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"};function bn(t,e){let n=t.locale?.number_format,i=n==="system"?void 0:js[n]??Te(t);return new Intl.NumberFormat(i,{...e,useGrouping:n!=="none"})}var pa=`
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
`;var yn=new WeakMap,_i=t=>t&&!["unknown","unavailable"].includes(t.state);function Is(t,e,n,i,r,a=r(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=t.filter(c=>c&&c.datetime!=null).map(c=>({...c,date:new Date(c.datetime)})).filter(c=>Number.isFinite(c.date.getTime())&&(e==="hourly"?c.date.getTime()>=o:r(c.date)>=a)).sort((c,p)=>c.date-p.date).slice(0,n),l=s.flatMap(c=>[W(c.temperature),W(c.templow)]).filter(c=>c!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function Os(t){let e=hn(t,pa),n=O("div","sw-canvas"),i=O("div","sw-clock"),r=O("time"),a=O("span");i.append(r,a),i.hidden=!0;let o=O("div","sw-current"),s=O("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=O("div"),c=O("div","sw-name"),p=O("div","sw-condition");l.append(c,p);let d=O("button","sw-current-temperature");d.type="button";let f=O("span"),m=O("span","sw-current-unit");d.append(f,m),o.append(s,l,d);let b=O("div","sw-current-metrics"),g=O("div","sw-toolbar"),h=O("div","sw-tabs");F(h,"role","group"),g.appendChild(h);let y=O("div","sw-forecast"),k=O("div","sw-status");F(k,"role","status");let A=O("div","sw-message"),C=O("ha-icon"),L=O("span");F(A,"role","status"),F(C,"aria-hidden","true"),A.append(C,L),A.hidden=!0;let S=O("div","sw-detail");F(S,"aria-live","polite");let M=O("span","sw-detail-title");S.appendChild(M),n.append(i,o,b,g,y,k,A,S),e.appendChild(n);let u={host:e,canvas:n,current:o,currentIcon:s,name:c,condition:p,temperature:d,temperatureValue:f,temperatureUnit:m,metrics:b,toolbar:g,tabs:h,forecast:y,status:k,detail:S,detailTitle:M,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};u.moreInfo=(N,w)=>{N.stopPropagation(),w&&vt(u.hass,t.host,w,{action:"more-info"},N.currentTarget)},d.addEventListener("click",N=>u.moreInfo(N,u.temperatureEntity)),u.stopSubscription=()=>{let N=u.subscription;N&&(N.active=!1,N.unsubscribe&&Promise.resolve(N.unsubscribe()).catch(()=>{}),u.subscription=null)},u.dispose=()=>{u.disposed=!0,u.stopSubscription(),u.connection?.removeEventListener?.("ready",u.retryForecast),clearTimeout(u.clockTimer),document.removeEventListener("visibilitychange",u.visibility),e.remove()},u.scheduleClock=()=>{if(clearTimeout(u.clockTimer),u.disposed||document.hidden)return;let N=u.layout==="strip"&&u.options.show_clock!==!1?6e4:36e5;u.clockTimer=setTimeout(()=>{u.render(!0),u.scheduleClock()},N-Date.now()%N+20)},u.visibility=()=>{document.hidden||u.render(!0),u.scheduleClock()},document.addEventListener("visibilitychange",u.visibility),u.retryForecast=()=>{u.phase!=="error"||u.disposed||(u.subscriptionKey=null,u.subscribe(),u.render())},u.subscribe=()=>{u.phase==="error"&&u.weather!==u.failedWeather&&(u.subscriptionKey=null);let N=[u.connection,u.entity,u.period,!!_i(u.weather),u.types.includes(u.period)];if(u.subscriptionKey&&N.every((E,z)=>E===u.subscriptionKey[z]))return;if(u.stopSubscription(),u.subscriptionKey=N,u.phase=_i(u.weather)?u.types.includes(u.period)?"loading":"unsupported":"unavailable",u.phase==="unavailable"?u.forecasts={}:u.phase==="unsupported"&&delete u.forecasts[u.period],u.phase!=="loading"||!u.connection?.subscribeMessage){u.phase==="loading"&&(u.phase="unavailable");return}let w=u.subscription={active:!0};u.connection.subscribeMessage(E=>{!w.active||u.disposed||(u.forecasts[u.period]=Array.isArray(E.forecast)?E.forecast:[],u.recordInputs=null,u.phase="ready",u.render(!0))},{type:"weather/subscribe_forecast",forecast_type:u.period,entity_id:u.entity}).then(E=>{w.active?w.unsubscribe=E:Promise.resolve(E()).catch(()=>{})}).catch(()=>{!w.active||u.disposed||(u.forecasts[u.period]=[],u.failedWeather=u.weather,u.phase="error",u.render(!0))})},u.readCurrent=N=>{let w=u.options.local?.[N],E=typeof w=="string"?{entity:w}:w||{},z=w!==void 0?u.hass.states[E.entity]:u.weather,j=_i(z)?w!==void 0?E.attribute?z.attributes?.[E.attribute]:z.state:N==="condition"?z.state:z.attributes?.[N]:null,B=N==="temperature"||N==="apparent_temperature"?"temperature_unit":N==="wind_speed"||N==="wind_gust_speed"?"wind_speed_unit":N==="precipitation"?"precipitation_unit":N==="pressure"?"pressure_unit":"",X={humidity:"%",uv_index:"",wind_bearing:"°"},G=E.unit??(w!==void 0&&!E.attribute?z?.attributes?.unit_of_measurement:null)??z?.attributes?.[B]??X[N]??u.weather?.attributes?.[B]??"",K=N==="condition"?j==null?null:String(j):N==="wind_bearing"&&W(j)===null&&j!=null&&String(j).trim()?String(j):W(j);return{value:K===null||typeof K=="string"?K:K*(W(E.scale)??1),unit:G,entity:w!==void 0?E.entity:u.entity,precision:E.precision}},u.format=(N,w=0)=>{if(N===null)return"—";w=Math.floor(Math.max(0,Math.min(2,W(w)??0)));let E="number|"+w;return u.formatters.has(E)||u.formatters.set(E,bn(u.hass,{minimumFractionDigits:w,maximumFractionDigits:w})),u.formatters.get(E).format(Object.is(N,-0)?0:N)},u.date=(N,w)=>{let E="date|"+w;return u.formatters.has(E)||u.formatters.set(E,new Intl.DateTimeFormat(w==="key"?"en-CA":u.language,{timeZone:u.timeZone,...w==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:w==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(u.hass.locale?.time_format)?{hourCycle:u.hass.locale.time_format==="12"?"h12":"h23"}:{}}:w==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:w==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),u.formatters.get(E).format(N)},u.conditionName=N=>N?u.hass.localize?.("component.weather.entity_component._.state."+N)||u.labels.conditions[N]||N:u.labels.unavailable;let P={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};u.icon=(N,w)=>{F(N,"icon","mdi:"+(P[w]||"weather-cloudy")),N.style.color=["sunny","partlycloudy","clear-night"].includes(w)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(w)?"var(--sw-rain)":"var(--sw-cloud)"};let x={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return u.render=(N=!1)=>{if(u.disposed)return;let w=Object.values(u.options.local||{}).map(T=>u.hass.states[typeof T=="string"?T:T?.entity]),E=new Date,z=u.layout==="strip"&&u.options.message_entity?u.hass.states[u.options.message_entity]?.state?.trim():"",j=z&&z!=="unknown"&&z!=="unavailable"?z:"",B=[j,u.optionsKey,u.weather,u.language,u.numberFormat,u.timeZone,u.hass.locale?.time_format,u.hass.config?.unit_system?.temperature,u.forecasts[u.period],u.period,u.phase,u.selected,Math.floor(E.getTime()/36e5),...w];if(!N&&u.inputs&&B.length===u.inputs.length&&B.every((T,q)=>T===u.inputs[q]))return;if(u.inputs=B,n.classList.toggle("message-slot",u.layout==="strip"&&!!u.options.message_entity),A.hidden=!j,Z(L,j),j){A.title=j;let q=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(j)?"mdi:cake-variant-outline":"mdi:message-text-outline";C.icon!==q&&(C.icon=q)}i.hidden=u.layout!=="strip"||u.options.show_clock===!1,i.hidden||(Z(r,u.date(E,"hour")),r.dateTime=E.toISOString(),Z(a,u.date(E,"shortdate")));let X=u.layout!=="strip"&&(u.options.show_current??(u.layout==="summary"||Object.keys(u.options.local||{}).length>0));if(u.current.hidden=!X,F(n,"data-layout",u.layout),F(n,"aria-label",u.options.name||u.configName||u.labels.weather),X){let T=u.readCurrent("temperature"),q=u.readCurrent("condition");Z(u.name,u.options.name||u.configName||u.weather?.attributes?.friendly_name||u.labels.weather),Z(u.condition,u.conditionName(q.value)),u.icon(u.currentIcon,q.value),Z(u.temperatureValue,u.format(T.value,T.precision??u.options.current_precision??1)),Z(u.temperatureUnit,T.value===null?"":T.unit),u.temperatureEntity=T.entity,F(u.temperature,"aria-label",u.labels.temperature+" · "+u.temperatureValue.textContent+" "+u.temperatureUnit.textContent)}let G=Array.isArray(u.options.current_metrics)?u.options.current_metrics:Object.keys(u.options.local||{}).filter(T=>x[T]);!G.length&&!Array.isArray(u.options.current_metrics)&&G.push("humidity","wind_speed");let K=new Set(G.filter(T=>x[T])),J=[...K].join("|");Object.entries(u.metricNodes).forEach(([T,q])=>{q.el.hidden=!X||!K.has(T)});for(let T of K){let q=u.metricNodes[T];if(!q){let Y=O("button","sw-metric");Y.type="button";let ot=O("ha-icon");F(ot,"icon","mdi:"+x[T]),F(ot,"aria-hidden","true");let St=O("span");Y.append(ot,St),u.metrics.appendChild(Y),q=u.metricNodes[T]={el:Y,value:St},Y.addEventListener("click",Mt=>u.moreInfo(Mt,q.entity))}let U=u.readCurrent(T);q.el.hidden=!X||u.options.local?.[T]===void 0&&U.value===null,q.entity=U.entity,Z(q.value,typeof U.value=="string"?U.value:u.format(U.value,U.precision??(T==="precipitation"?1:0))+(U.value===null||!U.unit?"":" "+U.unit)),F(q.el,"aria-label",u.labels[T]+" · "+q.value.textContent),F(q.el,"title",u.labels[T]),u.metricOrder!==J&&u.metrics.appendChild(q.el)}u.metricOrder=J,u.metrics.hidden=!X||!Object.values(u.metricNodes).some(T=>!T.el.hidden);for(let[T,q]of Object.entries(u.tabNodes))q.hidden=u.layout!=="summary"||!u.types.includes(T);for(let T of u.types){if(!u.tabNodes[T]){let U=O("button","sw-tab");U.type="button",u.tabs.appendChild(U),u.tabNodes[T]=U,U.addEventListener("click",Y=>{Y.stopPropagation(),u.period!==T&&(u.period=T,u.selected=0,u.selectedDate=null,u.subscribe(),u.render(!0))})}let q=u.tabNodes[T];Z(q,u.labels[T]),F(q,"aria-pressed",u.period===T),q.hidden=u.layout!=="summary"}u.tabs.hidden=u.layout!=="summary"||u.types.length<2,u.toolbar.hidden=u.tabs.hidden,F(u.tabs,"aria-label",u.labels.forecast);let at=u.weather?.attributes?.temperature_unit||u.hass.config?.unit_system?.temperature||"",Et=u.date(E,"key"),nt=j?Math.min(u.count,2):u.count,st=[u.forecasts[u.period],u.period,u.timeZone,nt,Math.floor(E.getTime()/36e5),["loading","ready"].includes(u.phase)];if(!u.recordInputs||st.some((T,q)=>T!==u.recordInputs[q])){let T=st[5]?u.forecasts[u.period]||[]:[];u.recordCache=Is(T,u.period,nt,E,q=>u.date(q,"key"),Et),u.recordInputs=st}let{records:lt,minimum:et,maximum:ht}=u.recordCache;if(u.selectedDate){let T=lt.findIndex(q=>q.datetime===u.selectedDate);u.selected=T<0?0:T}u.selected=Math.min(u.selected,Math.max(0,lt.length-1)),u.selectedDate=lt[u.selected]?.datetime||null,u.records=lt;let Wt=ht-et;if(lt.forEach((T,q)=>{let U=u.entries[q];if(!U){let v=O("button","sw-entry");v.type="button";let I=O("span","sw-entry-label"),H=O("ha-icon","sw-entry-icon");F(H,"aria-hidden","true");let V=O("span","sw-high"),it=O("span","sw-low"),gt=O("span","sw-range"),Tt=O("span","sw-range-fill"),Ht=O("span","sw-range-point");F(gt,"aria-hidden","true"),gt.append(Tt,Ht),v.append(I,H,V,it,gt),u.forecast.appendChild(v),U=u.entries[q]={el:v,label:I,icon:H,high:V,low:it,range:gt,fill:Tt,point:Ht},v.addEventListener("click",wt=>{wt.stopPropagation(),u.selected=q,u.selectedDate=u.records[q]?.datetime,u.render(!0),u.layout==="strip"&&u.moreInfo(wt,u.entity)})}let Y=W(T.temperature),ot=W(T.templow),St=u.date(T.date,"key")===Et?u.labels.today:u.date(T.date,"day"),Mt=u.period==="hourly"?u.date(T.date,"hour"):St+(u.period==="twice_daily"?`
`+(T.is_daytime===!1?u.labels.night:u.labels.day):"");Z(U.label,Mt),u.icon(U.icon,T.condition),Z(U.high,u.format(Y,u.precision)+(Y===null?"":"°")),Z(U.low,u.period==="hourly"?"":u.format(ot,u.precision)+(ot===null?"":"°")),U.low.hidden=u.period==="hourly"&&u.layout!=="ranges",U.el.hidden=!1;let Dt=Y!==null&&ot!==null&&Y!==ot;U.fill.hidden=!Dt,U.point.hidden=Dt||Y===null,U.fill.style.left=(Math.min(Y??0,ot??0)-et)/Wt*100+"%",U.fill.style.width=Math.abs((Y??0)-(ot??0))/Wt*100+"%",U.point.style.left=((Y??0)-et)/Wt*100+"%",F(U.el,"aria-pressed",q===u.selected),F(U.el,"aria-label",u.date(T.date,"full")+(u.period==="hourly"?" "+u.date(T.date,"hour"):u.period==="twice_daily"?" "+(T.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(T.condition)+" · "+u.labels.maximum+" "+U.high.textContent+(u.period==="hourly"?"":" · "+u.labels.minimum+" "+U.low.textContent)+" "+at)}),u.entries.slice(lt.length).forEach(T=>{T.el.hidden=!0}),u.forecast.hidden=!lt.length,u.status.hidden=!!lt.length,Z(u.status,u.labels[u.phase]||u.labels.empty),u.detail.hidden=u.layout==="strip"||u.options.show_details===!1||!lt.length,lt.length){let T=lt[u.selected];Z(u.detailTitle,(u.period==="hourly"?u.date(T.date,"hour"):u.date(T.date,"full"))+(u.period==="twice_daily"?" · "+(T.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(T.condition));let q={precipitation_probability:{icon:"water-outline",unit:"%",name:u.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:u.weather?.attributes?.precipitation_unit||"",name:u.labels.precipitation,precision:1},wind_speed:{icon:"weather-windy",unit:u.weather?.attributes?.wind_speed_unit||"",name:u.labels.wind_speed}};for(let[U,Y]of Object.entries(q)){let ot=u.detailNodes[U];if(!ot){let Mt=O("span","sw-detail-metric"),Dt=O("ha-icon"),v=O("span");F(Dt,"icon","mdi:"+Y.icon),F(Dt,"aria-hidden","true"),Mt.append(Dt,v),S.appendChild(Mt),ot=u.detailNodes[U]={el:Mt,value:v}}let St=W(T[U]);ot.el.hidden=St===null,Z(ot.value,u.format(St,Y.precision)+(St===null||!Y.unit?"":" "+Y.unit)),F(ot.el,"aria-label",Y.name+" · "+ot.value.textContent),F(ot.el,"title",Y.name)}}},u}function ma(t){yn.get(t)?.dispose(),yn.delete(t)}function fa(t,e,n){let i=yn.get(t),r=!i;i||(i=Os(t),yn.set(t,i));let a=i.layout,o=i.options?.show_clock;i.hass=n,i.options=e,i.configName=e.name,i.layout=["strip","ribbon","ranges","summary"].includes(e.presentation)?e.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,W(i.options.count)??(i.layout==="strip"?3:6)))),i.precision=Math.floor(Math.max(0,Math.min(1,W(i.options.precision)??0)));let s=Te(n),l=n.locale?.number_format,c=n.config?.time_zone||"UTC",p=[s,l,c,n.locale?.time_format].join("|");i.formatKey!==p&&(i.formatters.clear(),i.formatKey=p),i.language=s,i.numberFormat=l,i.timeZone=c;let d=s.toLowerCase().startsWith("fr");(!i.labels||i.french!==d)&&(i.french=d,i.labels=d?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let f=i.options.entity||e.entity,m=n.connection;(i.entity!==f||i.connection!==m)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=f,i.connection=m,i.period=null,m?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[f];let b=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,g])=>b&g).map(([g])=>g),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=e,i.subscribe(),i.render(),gn(i,n,e),(r||a!==i.layout||o!==e.show_clock)&&i.scheduleClock()}var ha=`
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

`;var xn=new WeakMap;function Fs(t,e){let n=W(t);if(n===null&&typeof t=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(t.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+e)%360+360)%360}function ga(t,e){if(!Array.isArray(t))return[];let n=[],i=!0;for(let r of t){let a=W(r.lu??r.lc),o=a===null?Date.parse(r.last_updated||r.last_changed):a*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:e(r.s??r.state)}))}return i?n:n.sort((r,a)=>r.time-a.time)}function Ws(t,e,n,{directionEntity:i,speedEntity:r,offset:a=0,speedFactor:o=null,calmThreshold:s=0}){let l=ga(t?.[i],S=>Fs(S,a)),c=r?ga(t?.[r],W):[],p=Array(16).fill(0),d=Array.from({length:16},()=>Array(4).fill(0)),f=Array(16).fill(0),m=Array(16).fill(null),b=0,g=0,h=e,y=null,k=null,A=0,C=0;for(;h<n;){for(;b<l.length&&l[b].time<=h;)y=l[b++].value;for(;g<c.length&&c[g].time<=h;)k=c[g++].value;let S=Math.min(n,l[b]?.time??n,c[g]?.time??n),M=S-h;if(!r||k!==null&&k>=0){if(r&&k<=s)A+=M;else if(y!==null){let u=Math.round(y/22.5)%16;if(p[u]+=M,C+=M,r&&M>0&&(f[u]+=k*M,m[u]=Math.max(m[u]??k,k),o!==null)){let P=k*o;d[u][P<5?0:P<10?1:P<20?2:3]+=M}}}h=S}let L=C?p.indexOf(Math.max(...p)):null;return{bins:p,speedBins:d,speedTotals:f,speedMaxima:m,wind:C,calm:A,covered:C+A,dominant:L,start:e,end:n}}function Ds(t){let e=hn(t,ha),n=O("div","swr-card"),i=O("div","swr-toolbar"),r=O("div","swr-tabs");F(r,"role","group"),i.append(r);let a=O("div","swr-chart"),o=O("svg","swr-svg",!0);F(o,"viewBox","0 0 320 320"),F(o,"role","group");for(let w of[39,79,118]){let E=O("circle","swr-grid",!0);F(E,"cx",160),F(E,"cy",160),F(E,"r",w),o.append(E)}let s=O("path","swr-grid",!0);F(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(w,E)=>{let z=O("path","swr-band swr-band-"+E,!0);return F(z,"aria-hidden",!0),o.append(z),z})),c=Array.from({length:16},()=>{let w=O("path","swr-sector",!0);return F(w,"role","button"),o.append(w),w}),p=[[160,22],[298,160],[160,298],[22,160]].map(([w,E])=>{let z=O("text","swr-cardinal",!0);return F(z,"x",w),F(z,"y",E),o.append(z),z}),d=O("div","swr-tooltip");F(d,"role","status"),d.hidden=!0,a.append(o,d);let f=O("div","swr-legend");F(f,"role","img");let m=["< 5","5–10","10–20","≥ 20"].map((w,E)=>{let z=O("div","swr-legend-item"),j=O("span","swr-swatch swr-band-"+E),B=O("span");return F(j,"aria-hidden",!0),Z(B,w),z.append(j,B),f.append(z),B}),b=O("div","swr-legend-unit");Z(b,"km/h"),f.append(b);let g=O("div","swr-status");F(g,"role","status");let h=O("div","swr-footer"),y=O("div"),k=O("div","swr-frequency"),A=O("div","swr-calm"),C=O("div","swr-label"),L=O("div","swr-value");y.append(C,L);let S=O("div","swr-label"),M=O("div","swr-value");k.append(S,M);let u=O("div","swr-label"),P=O("div","swr-value");A.append(u,P),h.append(y,k,A),n.append(i,a,f,g,h),e.append(n);let x={host:e,canvas:n,toolbar:i,tabs:r,chart:a,svg:o,sectors:c,bands:l,cardinals:p,tooltip:d,legend:f,legendLabels:m,status:g,footer:h,dominantLabel:C,dominantValue:L,frequencyLabel:S,frequencyValue:M,calm:A,calmLabel:u,calmValue:P,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};x.clearTimer=()=>{clearTimeout(x.timer),x.timer=null},x.active=()=>!x.disposed&&e.isConnected&&!document.hidden&&e.getClientRects().length>0;let N=x.active();return x.resize=new ResizeObserver(()=>{let w=x.active();N!==w&&(N=w,w?x.load():x.clearTimer())}),x.resize.observe(e),x.schedule=()=>{if(x.clearTimer(),x.active()&&x.directionEntity&&typeof x.hass.callWS=="function"){let w=x.cache.get(x.period),E=x.retryAt||(w?.loadedAt||Date.now())+x.refresh*1e3,z=x.inFlight?x.refresh*1e3:Math.max(1e3,E-Date.now());x.timer=setTimeout(()=>{x.active()&&x.load()},z)}},x.dispose=()=>{x.disposed=!0,x.generation++,x.clearTimer(),x.cache.clear(),x.resize.disconnect(),x.connection?.removeEventListener?.("ready",x.retryHistory),document.removeEventListener("visibilitychange",x.visibility),e.remove()},x.retryHistory=()=>{x.phase!=="error"||x.disposed||(x.retryAt=0,x.load())},x.visibility=()=>{document.hidden?x.clearTimer():x.active()&&x.load()},document.addEventListener("visibilitychange",x.visibility),n.addEventListener("click",w=>{w.stopPropagation()}),a.addEventListener("click",w=>{c.includes(w.target)||(x.selected=null,x.hovered=null,x.render())}),c.forEach((w,E)=>{let z=()=>{x.hovered=null,x.selected=x.selected===E?null:E,x.render()};w.addEventListener("pointerenter",j=>{j.pointerType!=="touch"&&(x.hovered=E,x.render())}),w.addEventListener("pointerleave",()=>{x.hovered=null,x.render()}),w.addEventListener("click",j=>{j.stopPropagation(),z()}),w.addEventListener("keydown",j=>{j.key==="Enter"||j.key===" "?(j.preventDefault(),j.stopPropagation(),z()):j.key==="Escape"&&(x.selected=null,x.hovered=null,x.render())})}),x.load=async()=>{if(x.clearTimer(),!x.active())return;if(!x.directionEntity||typeof x.hass.callWS!="function"){x.phase="configuration",x.render();return}let w=x.period,E=x.cache.get(w);if(E&&Date.now()-E.loadedAt<x.refresh*1e3){x.phase="ready",x.render(),x.schedule();return}if(x.retryAt>Date.now()){x.render(),x.schedule();return}if(x.inFlight){x.schedule();return}let z=++x.generation,j=Date.now(),B=j-w*36e5;x.inFlight=!0,x.phase=E?"ready":"loading",x.render();try{let X=await x.hass.callWS({type:"history/history_during_period",start_time:new Date(B).toISOString(),end_time:new Date(j).toISOString(),entity_ids:[...new Set([x.directionEntity,x.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(x.disposed||z!==x.generation)return;x.cache.set(w,{data:Ws(X,B,j,x),loadedAt:Date.now()}),x.retryAt=0,x.phase="ready"}catch{if(x.disposed||z!==x.generation)return;x.phase="error",x.retryAt=Date.now()+x.refresh*1e3}finally{!x.disposed&&z===x.generation&&(x.inFlight=!1,x.render(),x.schedule())}},x.format=w=>x.number.format(w),x.duration=(w,E=!1)=>{let z=Math.round(w/6e4);return z<60?x.format(z)+" min":x.format(Math.floor(z/60))+" h"+(z%60?" "+(E?x.format(z%60).padStart(2,x.format(0)):x.format(z%60)+" min"):"")},x.sectorPath=(w,E,z=6)=>{let j=(G,K)=>{let J=(K-90)*Math.PI/180;return[160+G*Math.cos(J),160+G*Math.sin(J)].map(at=>at.toFixed(2)).join(" ")},B=w*22.5-9.5,X=w*22.5+9.5;return"M "+j(z,B)+" L "+j(E,B)+" A "+E.toFixed(2)+" "+E.toFixed(2)+" 0 0 1 "+j(E,X)+" L "+j(z,X)+" A "+z.toFixed(2)+" "+z.toFixed(2)+" 0 0 0 "+j(z,B)+" Z"},x.render=()=>{if(x.disposed)return;let w=[x.phase,x.period,x.cache.get(x.period)?.loadedAt,x.selected,x.hovered,x.formatKey,x.inFlight,x.showPeriodButtons].join("|");if(x.renderKey===w)return;x.renderKey=w,i.hidden=!x.showPeriodButtons,Z(C,x.labels.dominant),Z(S,x.labels.frequency),Z(u,x.labels.calmShort),A.hidden=!x.speedEntity,F(h,"data-has-calm",!!x.speedEntity),F(r,"aria-label",x.labels.period),F(o,"aria-label",x.labels.rose),[1,24,168].forEach((G,K)=>{let J=x.tabNodes[K];J||(J=O("button","swr-tab"),J.type="button",r.append(J),x.tabNodes[K]=J,J.addEventListener("click",at=>{at.stopPropagation(),x.period!==G&&(x.period=G,x.selected=null,x.hovered=null,x.generation++,x.inFlight=!1,x.retryAt=0,x.load())})),Z(J,x.labels.tabs[K]),F(J,"aria-pressed",x.period===G)}),p.forEach((G,K)=>Z(G,x.labels.cardinals[K]));let E=x.cache.get(x.period),z=E?.data,j=x.phase==="ready"&&z?.wind>0;a.hidden=!j,g.hidden=j,d.hidden=!0;let B=j&&x.speedEntity&&x.speedFactor!==null;if(f.hidden=!B,F(o,"data-speed-bands",!!B),F(f,"aria-label",x.labels.speedBands),F(n,"aria-busy",!!x.inFlight),Z(g,x.phase==="ready"?z?.calm>0?x.labels.calm:x.labels.empty:x.labels[x.phase]||x.labels.loading),Z(L,j?x.labels.directions[z.dominant]:x.phase==="ready"&&z?.calm>0?x.labels.calmShort:"—"),Z(M,j?x.format(z.bins[z.dominant]/z.wind*100)+" %":"—"),Z(P,x.speedEntity&&x.phase==="ready"&&z?.covered>0?x.duration(z.calm,!0):"—"),F(h,"title",z&&x.phase==="ready"?x.labels.coverage+" "+x.duration(z.covered)+" / "+x.duration(z.end-z.start)+(x.speedEntity?" · "+x.labels.calmShort+" "+(z.covered>0?x.duration(z.calm):"—"):""):""),F(h,"aria-description",h.getAttribute("title")),!j)return;let X=x.formatKey+"|"+x.speedUnit+"|"+!!B;if(x.chartData!==z||x.chartKey!==X){x.chartData=z,x.chartKey=X;let G=Math.max(...z.bins);x.sectorDetails=c.map((K,J)=>{let at=z.bins[J],Et=at/z.wind*100,nt=x.labels.directions[J]+" · "+x.format(Et)+" %",st=x.speedEntity&&at?`
`+x.labels.mean+" : "+x.format(z.speedTotals[J]/at)+(x.speedUnit?" "+x.speedUnit:"")+`
`+x.labels.maximum+" : "+x.format(z.speedMaxima[J])+(x.speedUnit?" "+x.speedUnit:""):"",lt=nt+" · "+x.duration(at)+st,et=0,ht=Wt=>Math.sqrt(36+13888*Wt/G);return l[J].forEach((Wt,T)=>{let q=B?z.speedBins[J][T]:0;F(Wt,"d",q?x.sectorPath(J,ht(et+q),ht(et)):""),et+=q}),F(K,"d",at?x.sectorPath(J,Math.sqrt(36+13888*at/G)):""),F(K,"tabindex",at?0:-1),F(K,"aria-hidden",!at),F(K,"aria-label",lt),st?nt+`
`+x.labels.duration+" : "+x.duration(at)+st:lt})}c.forEach((G,K)=>{F(G,"aria-pressed",x.selected===K),(x.hovered??x.selected)===K&&z.bins[K]&&(Z(d,x.sectorDetails[K]),d.hidden=!1)})},x}function ba(t){xn.get(t)?.dispose(),xn.delete(t)}function ya(t,e,n){let i=xn.get(t);i||(i=Ds(t),xn.set(t,i)),i.hass=n;let r=e,a=r.direction_entity||e.entity,o=r.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,c=W(r.direction_offset)??0,p=Math.max(0,W(r.calm_threshold)??0),d=Math.max(60,W(r.refresh_interval)??300),f=[1,24,168].includes(Number(r.hours))?Number(r.hours):24,m=r.show_period_buttons!==!1,b=[a,o,s,c,p].join("|"),g=i.connection!==n.connection;g&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==b||g)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=b,i.connection=n.connection,i.loadKey=null),i.directionEntity=a,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.offset=c,i.calmThreshold=p,i.refresh=d,(!i.period||i.defaultPeriod!==f||!m&&i.period!==f)&&(i.period=f,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=f,i.showPeriodButtons=m;let h=Te(n),y=h.toLowerCase().startsWith("fr"),k=n.locale?.number_format,A=h+"|"+k;i.formatKey!==A&&(i.number=bn(n,{maximumFractionDigits:1}),i.formatKey=A),(!i.labels||i.french!==y)&&(i.french=y,i.labels=y?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"});let C=r.color;if(i.colorInput!==C){i.colorInput=C;let S=$(C,null);S?i.canvas.style.setProperty("--swr-accent",S):i.canvas.style.removeProperty("--swr-accent")}let L=b+"|"+f+"|"+d;i.active()?i.loadKey!==L||!i.timer&&!i.inFlight?(i.loadKey=L,i.load()):i.render():i.clearTimer(),gn(i,n,e)}var Rs={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},je=new Map,Ie=(t,e,n)=>Math.min(n,Math.max(e,t));function Oe(t,e,n){let i=Math.floor(Ie(W(n)??0,0,6)),r=t.locale?.number_format,a=r==="system"?void 0:Rs[r]??t.locale?.language??t.language,o=JSON.stringify([a,r,i]);return je.has(o)||(je.size>=48&&je.clear(),je.set(o,new Intl.NumberFormat(a,{useGrouping:r!=="none",minimumFractionDigits:i,maximumFractionDigits:i}))),je.get(o).format(Object.is(e,-0)?0:e)}var xa=`:host {display:block; min-width:0}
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
`,va=`
:host{display:block;min-width:0;position:relative;overflow:visible;z-index:1}
ha-card{display:block;position:relative;overflow:visible;box-sizing:border-box;height:50px;min-height:50px;padding:10px;
  border:1px solid var(--signature-card-border-color,color-mix(in srgb,var(--primary-text-color) 5%,transparent));border-radius:var(--signature-card-border-radius,22px);
  box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0 / .035)));background:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));}
.seb-alert{position:absolute;top:2px;right:2px}
.seb-bar {
  display: flex;
  width: 100%;
  height: 28px;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
  z-index: 1;
}
.seb-segment {
  appearance: none;
  flex: 1 1 0;
  min-width: 0;
  padding: 0;
  margin: 0;
  border: 0;
  border-radius: 0;
  color: #fff;
  background: color-mix(in srgb, var(--seb-color) 80%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff))));
  font-family: var(--signature-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
  font-size: var(--signature-caption-font-size, 12px);
  font-weight: var(--signature-font-weight-semibold, 600);
  font-variant-numeric: tabular-nums;
  line-height: 28px;
  white-space: nowrap;
  cursor: default;
  container-type: inline-size;
}
.seb-segment:focus-visible {
  outline: 2px solid var(--primary-text-color, #222);
  outline-offset: -2px;
}
.seb-tooltip {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 10px;
  max-width: calc(100% - 20px);
  box-sizing: border-box;
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)));
  border: 1px solid var(--divider-color, #8884);
  box-shadow: 0 2px 10px rgb(0 0 0 / .15);
  color: var(--primary-text-color, #222);
  font-family: var(--signature-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
  font-size: var(--signature-caption-font-size, 12px);
  line-height: 1.4;
  pointer-events: none;
  z-index: 100;
}
.seb-empty {
  display: block;
  width: 100%;
  line-height: 28px;
  text-align: center;
  color: var(--secondary-text-color, #666);
}
[hidden] { display: none !important; }
@container (max-width: 48px) { .seb-label { visibility: hidden; } }
`;var vn=[1,2,3,4,5,6];function tt(t,e,n){let i=String(n);t.getAttribute(e)!==i&&t.setAttribute(e,i)}function Fe(t,e){t.textContent!==e&&(t.textContent=e)}function pt(t,e,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",t):document.createElement(t);return e&&tt(i,"class",e),i}function wa(t){let e=pt("style");e.textContent=xa;let n=pt("ha-card"),i=pt("div","sf-canvas");tt(i,"role","group");let r=pt("svg","sf-wires",!0);tt(r,"aria-hidden",!0),i.append(r),n.append(i),t.replaceChildren(e,n);let a={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o=d=>{d.key==="Tab"&&tt(i,"data-sf-keyboard","")},s=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",o,!0),document.addEventListener("pointerdown",s,!0),a.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let l=typeof IntersectionObserver!="function",c=d=>{let f=(d.animation?.currentTime??0)%1e3/1e3;return d.motionDirection<0?1-f:f},p=(d,f)=>{d.animation.currentTime=Math.min((d.motionDirection<0?1-f:f)*1e3,999.9999)};a.updateMotion=d=>{if(!d.direction||d.hidden||!d.length||!d.speed){d.particles.forEach(y=>{tt(y.flow,"display","none"),a.motionPreference?.matches?(y.animation?.cancel(),y.animation=null):y.animation&&y.animation.playState!=="paused"&&y.animation.pause()});return}if(!a.motionPreference?.matches&&(!l||document.hidden)){for(let{animation:y}of d.particles)y&&y.playState!=="paused"&&y.pause();return}let f=Math.min(d.demand,Math.max(1,Math.floor(d.length/14))),m=d.count!==f||d.spacedLength!==d.length,b=d.particles[0]?.animation?c(d.particles[0]):0;for(;d.particles.length<f;){let y=pt("g","sf-flow",!0),k=pt("path","sf-arrow",!0);tt(k,"d","M-3 -3 L0 0 L-3 3"),y.appendChild(k),y.style.setProperty("offset-path",d.motion),d.group.appendChild(y),d.particles.push({flow:y})}let g=d.direction<0?"reverse":"normal",h=d.speed/d.length;d.particles.forEach((y,k)=>{if(tt(y.flow,"display",k<f?"inline":"none"),a.motionPreference?.matches){y.animation?.cancel(),y.animation=null;let C=(k+.5)/f*100+"%";y.flow.style.getPropertyValue("offset-distance")!==C&&y.flow.style.setProperty("offset-distance",C);return}if(k>=f){y.animation&&y.animation.playState!=="paused"&&y.animation.pause();return}y.flow.style.getPropertyValue("offset-distance")!=="0%"&&y.flow.style.setProperty("offset-distance","0%");let A=m||!y.animation?(b+k/f)%1:c(y);y.animation?(y.motionDirection!==d.direction||m)&&(y.motionDirection!==d.direction&&y.animation.effect.updateTiming({direction:g}),y.motionDirection=d.direction,p(y,A)):(y.animation=y.flow.animate([{offsetDistance:"0%"},{offsetDistance:"100%"}],{duration:1e3,iterations:1/0,easing:"linear",direction:g}),y.motionDirection=d.direction,y.rate=null,p(y,A)),y.rate!==h&&(y.animation.updatePlaybackRate(h),y.rate=h),y.animation.playState==="paused"&&y.animation.play()}),d.count=f,d.spacedLength=d.length},a.motionChanged=()=>Object.values(a.edges).forEach(a.updateMotion),a.motionPreference?.addEventListener("change",a.motionChanged),a.fitValues=d=>{typeof requestAnimationFrame=="function"&&((d===void 0?vn:[d]).forEach(f=>a.fitTargets.add(f)),a.fitFrame===void 0&&(a.fitFrame=requestAnimationFrame(()=>{delete a.fitFrame;let f=[...a.fitTargets].filter(g=>!a.nodes[g].el.hidden),m=f.map(g=>a.nodes[g]);a.fitTargets.clear(),m.forEach(g=>{g.number.style.fontSize=""});let b=m.map(g=>{let h=g.number.getBoundingClientRect().width,y=g.value.parentElement.getBoundingClientRect().width-g.unit.getBoundingClientRect().width-2;return h>y&&y>0?parseFloat(getComputedStyle(g.value).fontSize)*y/h:null});m.forEach((g,h)=>{b[h]!==null&&(g.number.style.fontSize=b[h]+"px")}),a.updateLeftConnections(f)})))},a.updateLeftConnections=(d=[1,2,3])=>{if(!a.center)return;let f=d.filter(y=>[1,2,3].includes(y)&&!a.edges[y].hidden&&(y===2||i.classList.contains("sf-narrow")));if(!f.length)return;let{x:m,y:b}=a.center,g=i.getBoundingClientRect().left;f.map(y=>{let k=a.nodes[y],A=y===2?b:a.center[y],C=(k.unit.textContent?k.unit:k.number).getBoundingClientRect().right,L=Math.min(m-10,C-g+12);return[y,y===2?[[L,b],[m,b]]:[[L,A],[m,A],[m,b]]]}).forEach(([y,k])=>a.route(y,k))},a.draw=()=>{let d=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",d);let f=i.getBoundingClientRect();if(!f.width||!f.height)return;let m=f.width-(d?8:0);i.classList.toggle("sf-narrow",m<460),i.classList.toggle("sf-small",m<352);let b=S=>{let M=a.nodes[S].el.getBoundingClientRect();return{left:M.left-f.left,right:M.right-f.left,top:M.top-f.top,bottom:M.bottom-f.top,cx:(M.left+M.right)/2-f.left,cy:(M.top+M.bottom)/2-f.top}},g=b(1),h=b(3),y=b(5),k=f.width/2,A=f.height*a.middlePosition/100;a.center={x:k,y:A,1:g.cy,3:h.cy},tt(r,"viewBox","0 0 "+f.width+" "+f.height);let C=a.route=(S,M)=>{let u=a.edges[S],P=M.map((z,j)=>(j?"L":"M")+z.join(" ")).join(" ");if(u.line.getAttribute("d")===P)return;let x=u.length&&u.points?.length===M.length&&u.points.slice(1).every((z,j)=>z[0]===M[j+1][0]&&z[1]===M[j+1][1]),N=u.particles[0],w=x&&N?.animation?(1-c(N))*u.length:null;tt(u.line,"d",P);let E='path("'+P+'")';u.motion=E,u.particles.forEach(z=>z.flow.style.setProperty("offset-path",E)),u.length=M.slice(1).reduce((z,j,B)=>z+Math.hypot(j[0]-M[B][0],j[1]-M[B][1]),0),u.points=M,u.start=M[0][0],w!==null&&u.length&&p(N,Math.max(0,Math.min(1,1-w/u.length))),a.updateMotion(u)},L=i.classList.contains("sf-narrow");!a.edges[1].hidden&&!L&&C(1,[[k,g.bottom],[k,A]]),a.updateLeftConnections(),a.edges[5].hidden||C(5,[[k,A],[y.left,A]]),!a.edges[3].hidden&&!L&&C(3,[[k,h.top],[k,A]]);for(let S of[4,6]){if(a.edges[S].hidden)continue;let M=b(S);if(S===4){let u=a.nodes[S],P=Math.max(0,u.label.getBoundingClientRect().top-f.top-M.top),x=Math.max(u.number.getBoundingClientRect().bottom,u.unit.textContent.trim()?u.unit.getBoundingClientRect().bottom:-1/0,u.secondary.textContent.trim()?u.secondary.getBoundingClientRect().bottom:-1/0)-f.top,N=Math.max(0,M.bottom-x-P);C(S,[[M.cx,M.bottom-N],[M.cx,y.top-N]])}else C(S,[[M.cx,M.top],[M.cx,y.bottom]])}a.fitValues(),tt(a.junction,"cx",k),tt(a.junction,"cy",A)};for(let d of vn){let f=pt("div","sf-node sf-slot-"+d),m=pt("span","sf-icon"),b=pt("ha-icon");b.setAttribute("aria-hidden","true"),m.appendChild(b),m.appendChild(pt("ha-ripple"));let g=pt("span","sf-content"),h=pt("span","sf-label"),y=pt("span","sf-value"),k=pt("span"),A=pt("span","sf-unit");y.append(k,A);let C=pt("span","sf-secondary");for(let M of[f,y,C])M.dataset.pinIndex=String(d);g.append(h,y,C),f.append(m,g),i.appendChild(f),a.nodes[d]={el:f,icon:b,label:h,value:y,number:k,unit:A,secondary:C,iconBox:m};let L=pt("path","sf-line",!0),S=pt("g","sf-edge",!0);S.appendChild(L),r.appendChild(S),a.edges[d]={group:S,line:L,particles:[]}}return a.junction=pt("circle","sf-junction",!0),tt(a.junction,"r",3),r.appendChild(a.junction),typeof ResizeObserver=="function"&&(a.observer=new ResizeObserver(a.draw),a.observer.observe(i)),typeof IntersectionObserver=="function"&&(a.visibilityObserver=new IntersectionObserver(d=>{let{intersectionRect:f}=d.at(-1),m=f.width>0&&f.height>0;l!==m&&(l=m,a.motionChanged())},{threshold:Number.EPSILON}),a.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",a.motionChanged),a.dispose=()=>{a.observer?.disconnect(),a.visibilityObserver?.disconnect(),a.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",a.motionChanged),a.fitFrame!==void 0&&cancelAnimationFrame(a.fitFrame),a.motionPreference?.removeEventListener("change",a.motionChanged),document.removeEventListener("keydown",o,!0),document.removeEventListener("pointerdown",s,!0),Object.values(a.edges).forEach(d=>d.particles.forEach(f=>f.animation?.cancel()))},a}var wn=new WeakMap,qs=["imports","solar","discharges","exports","charges"],Bs=["#4F91C5","#D29A36","#246B50"],Vs=/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/;function Hs(t){let e={};for(let i of qs){let r=t[i]??[];if(!Array.isArray(r)||r.some(a=>typeof a!="string"||a.length>200||!Vs.test(a)))return null;e[i]=[...new Set(r)]}let n=Object.values(e).flat();return!n.length||n.length>16||new Set(n).size!==n.length?null:{groups:e,ids:n}}function Us(t,e){if(!t||!e||t.ids.some(p=>!Number.isFinite(e.get(p))||e.get(p)<0))return null;let n=p=>t.groups[p].reduce((d,f)=>d+e.get(f),0),i=n("imports"),r=n("discharges"),a=i+n("solar")+r-n("exports")-n("charges");if(!(a>0)||!Number.isFinite(a))return null;let o=Math.min(i,a),s=Math.max(0,a-o),l=Math.min(r,s),c=Math.max(0,s-l);return{total:a,values:[o,c,l],selfSufficiency:100*s/a}}function $s(t){let e=_("style");e.textContent=va;let n=_("ha-card"),i=_("div","seb-bar"),r=_("div","seb-tooltip"),a=_("span","seb-empty");i.setAttribute("role","group"),r.setAttribute("role","tooltip"),r.id="seb-tooltip",a.textContent="—";let o=_("span","seb-alert");n.append(i,r,a,o),t.replaceChildren(e,n);let s={card:n,bar:i,tooltip:r,empty:a,alert:o,buttons:[],active:null,timer:null},l=()=>{r.hidden=!0,s.active=null};s.show=d=>{let f=s.buttons[d];if(!s.balance||f.hidden)return l();s.active=d,r.textContent=f.getAttribute("aria-label"),r.hidden=!1};for(let d=0;d<3;d++){let f=_("button","seb-segment"),m=_("span","seb-label");f.setAttribute("aria-describedby",r.id),f.append(m),i.append(f),f.addEventListener("pointerenter",b=>{b.pointerType!=="touch"&&s.show(d)}),f.addEventListener("pointerleave",b=>{b.pointerType!=="touch"&&t.activeElement!==f&&l()}),f.addEventListener("focus",()=>s.show(d)),f.addEventListener("blur",l),f.addEventListener("click",b=>{b.stopPropagation(),s.show(d)}),s.buttons.push(f)}let c=d=>{d.composedPath().includes(n)||l()},p=()=>{clearTimeout(s.timer),document.hidden||_n(s)};return document.addEventListener("pointerdown",c),document.addEventListener("visibilitychange",p),n.addEventListener("keydown",d=>{d.key==="Escape"&&l()}),s.dispose=()=>{s.disposed=!0,clearTimeout(s.timer),document.removeEventListener("pointerdown",c),document.removeEventListener("visibilitychange",p)},l(),s}function _a(t){let{hass:e,config:n,balance:i}=t,r=(e.locale?.language||e.language||"").startsWith("fr"),a=r?["Réseau","Solaire","Batterie"]:["Grid","Solar","Battery"];if(t.bar.setAttribute("aria-label",n.name||(r?"Répartition de la consommation maison":"House energy balance")),t.empty.hidden=!!i,t.bar.hidden=!i,!i){t.tooltip.hidden=!0,t.active=null;return}for(let[o,s]of i.values.entries()){let l=Oe(e,100*s/i.total,1)+" %",c=n.segments?.[o]||{},p=t.buttons[o];p.hidden=s<=0,p.style.flexGrow=String(100*s/i.total),p.style.setProperty("--seb-color",c.color||Bs[o]),p.setAttribute("aria-label",(c.name||a[o])+" · "+Oe(e,s,1)+" "+(n.unit||"kWh")+" · "+l),p.firstElementChild.textContent=l}t.active!==null&&t.show(t.active)}function _n(t){clearTimeout(t.timer);let{hass:e,sources:n,config:i}=t,r=i.time_zone||e.config?.time_zone||"UTC",a=Date.now(),o;try{o=kt(a,r)}catch{o=null}let s=JSON.stringify([n?.groups,r,o,e.user?.id]),l=e.connection||e;if((t.key!==s||t.connection!==l)&&Object.assign(t,{key:s,connection:l,request:null,balance:null}),_a(t),!n||o===null||document.hidden||typeof e.callWS!="function")return;let c=rn(e,n.ids,r,a);t.request!==c&&(t.request=c,c.then(p=>{if(!(t.disposed||t.request!==c||t.key!==s)){if(kt(Date.now(),r)!==o)return _n(t);t.balance=Us(n,p),_a(t)}})),t.timer=setTimeout(()=>_n(t),6e4-a%6e4+10)}function ki(t,e,n){let i=wn.get(t);(!i||i.card.parentNode!==t)&&(Ai(t),i=$s(t),wn.set(t,i)),i.config=e,i.hass=n,i.sources=Hs(e);let r=[...new Set([e.entity,...i.sources?.ids??[],...Object.keys(e.alert_manager?.entities||{})].filter(Boolean))],a=dt(n,e,r);i.alert.replaceChildren(...a?[a]:[]),xt(i.card,n,e,r),_n(i)}function Ai(t){wn.get(t)?.dispose(),wn.delete(t)}var kn=new WeakMap,Sa=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function Ks(t,e){if(typeof t!="string")return;if(Sa.test(t.trim()))return t.trim();if(!/{[{%#]/.test(t))return;let n=t.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&e}function ka(t,e,n,i,r){let a=n[i],o=Ks(a,r),s=o&&t.states?.[o],l=typeof a=="string"&&Sa.test(a.trim()),c=e[i+"_unit"],p,d="";if(l){let f=W(s?.state),m=f===null?null:W(f*(W(e[i+"_scale"])??1));if(m!==null){let b=e[i+"_precision"]??t.entities?.[o]?.display_precision??s.attributes?.suggested_display_precision??s.attributes?.display_precision;p=Oe(t,m,b),d=String(c??s.attributes?.unit_of_measurement??"")}else{let b=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),g=(t.locale?.language||t.language||"").startsWith("fr");p=b?i==="primary"?"—":g?"Indisponible":"Unavailable":s.state}}else{let f=e[i];p=String((f&&typeof f=="object"?f.text:f)??"").trim(),p?d=String(c??""):i==="primary"&&(p="—")}return{entity:o,state:s,direct:l,value:p,unit:d}}function Js(t,e,n,i,r){let a=e.flow_entity?t.states?.[e.flow_entity]:i.direct?i.state:void 0,o=W(a?.state),s=W(e.flow_scale)??(e.flow_entity?1:W(e.primary_scale)??1),l=o===null?null:W(o*s*(e.invert_flow===!0?-1:1)),c=String(e.flow_unit??(e.flow_entity?a?.attributes?.unit_of_measurement:e.primary_unit??i.state?.attributes?.unit_of_measurement)??"").trim(),p=Math.max(0,W(e.deadband??n.deadband)??0),d=e.animate===!1||l===null||Math.abs(l)<=p?0:Math.sign(l),f=(k,A)=>W(e.animation?.[k])??W(n.animation?.[k])??A,m=Ie(Math.floor(f("max_arrows",5)),1,12),b=Math.max(1,f("reference",1e4)),g=c==="kW"?1e3:c==="MW"?1e6:1,h=1+(m-1)*Math.min(1,Math.abs(l??0)*g/b),y=r===void 0||Math.abs(h-r)>.6?Math.round(h):r;return{direction:d,demand:Ie(y,1,m),speed:Math.max(1,f("speed",24))}}function Si(t,e,n,i,r,a){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:r[a+"tap_action"]??o,hold_action:r[a+"hold_action"]??o,double_tap_action:r[a+"double_tap_action"]??{action:"none"}};Q(t,e,n,i,s);let l=Object.values(s).some(c=>(c?.action??c)!=="none");return tt(t,"aria-disabled",!l),tt(t,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function Aa(t,e,n,i){let r=n.alert_manager?.show_badge===!1?null:Be(e,n,i),a=r?JSON.stringify([r.id,r.state,r.icon,r.color,r.truncated,n.alert_manager?.color_badge,e.locale?.language,e.language]):null;t.badgeKey!==a&&(t.badgeKey=a,t.badge?.remove(),t.badge=r&&dt(e,n,i),t.badge&&t.iconBox.append(t.badge))}function Ca(t,e,n,i=e){let r=kn.get(t);(!r||r.host.parentNode!==t)&&(An(t),r=wa(t),kn.set(t,r));let a=r.hass,o=r.config===e&&r.original===i&&a&&a.language===n.language&&a.locale===n.locale&&a.entities===n.entities&&a.user===n.user&&a.connection===n.connection;r.config=e,r.original=i,r.hass=n;let s=e.slots||{},l=g=>!!(s[g]&&s[g].enabled!==!1),c=(n.locale?.language||n.language||"").startsWith("fr"),p=l(1)||l(4),d=l(3)||l(6),f=p===d?50:p?75:25,m=Ie(W(e.height)??310,280,600),b=!r.drawn||f!==r.middlePosition||m!==r.height;r.middlePosition=f,r.height=m,r.host.style.setProperty("--sf-full-height",m+"px"),tt(r.host,"data-sf-rows",1+Number(p)+Number(d)),r.canvas.style.setProperty("--sf-middle-position",f+"%"),tt(r.canvas,"aria-label",e.name||(c?"Flux":"Flows"));for(let g of vn){let h=r.nodes[g],y=r.edges[g],k=s[g]||{},A=i.slots?.[g]||k,C=!l(g),L=C||[4,6].includes(g)&&!l(5);if((h.el.hidden!==C||y.hidden!==L)&&(b=!0),h.el.hidden=C,y.hidden=L,tt(y.group,"display",L?"none":"inline"),C){y.wasHidden=!0,r.updateMotion(y);continue}if(o&&h.sourceIds&&h.sourceIds.every((B,X)=>n.states?.[B]===h.sourceStates[X])){Aa(h,n,e,h.sourceIds);continue}let S=ka(n,k,A,"primary",e.entity),M=ka(n,k,A,"secondary",e.entity),u=M.value+(M.unit?" "+M.unit:""),P=String(k.name??S.state?.attributes?.friendly_name??(c?"Emplacement ":"Slot ")+g),x=$(k.color,"var(--secondary-text-color, #676767)"),N=k.icon||S.state?.attributes?.icon||"mdi:flash",w=Js(n,k,e,S,y.demand),E=y.wasHidden!==L||y.direction!==w.direction||y.speed!==w.speed||y.demand!==w.demand;Object.assign(y,w,{wasHidden:L}),h.el.style.getPropertyValue("--sf-color")!==x&&(h.el.style.setProperty("--sf-color",x),y.group.style.setProperty("--sf-color",x)),(h.number.textContent!==S.value||h.unit.textContent!==(S.unit?" "+S.unit:""))&&r.fitValues(g),g===4&&h.secondary.textContent!==u&&(b=!0),Fe(h.label,P),Fe(h.number,S.value),Fe(h.unit,S.unit?" "+S.unit:""),Fe(h.secondary,u),tt(h.secondary,"title",u),tt(h.icon,"icon",N),tt(y.group,"data-direction",w.direction),E&&r.updateMotion(y);let z=[...new Set([S.entity,M.entity,k.flow_entity].filter(Boolean))];h.sourceIds=z,h.sourceStates=z.map(B=>n.states?.[B]),Aa(h,n,e,z),tt(h.el,"aria-label",[P,S.value+(S.unit?" "+S.unit:""),u].filter(Boolean).join(" · ")),tt(h.value,"aria-label",(c?"Ouvrir les détails":"Show details")+" · "+P),Si(h.el,n,t.host,S.entity,k,""),Si(h.value,n,t.host,S.entity,k,"primary_");let j=Si(h.secondary,n,t.host,M.entity,k,"secondary_");h.secondary.classList.toggle("sf-detail",!!u&&j),u||tt(h.secondary,"tabindex",-1)}xt(r.host,n,e,ct(i)),tt(r.junction,"display",[1,2,3,5].some(l)?"inline":"none"),b&&r.draw(),r.drawn=!0}function An(t){kn.get(t)?.dispose(),kn.delete(t),Ai(t)}var ne=new WeakMap,Sn={action:"more-info"},za=$e+`
:host([hidden]),[hidden]{display:none!important}
ha-card.equipment{display:block;position:relative;padding:0;min-height:0}
ha-card.hue-scene,ha-card.hue-brightness{border:0}
ha-card:is(.hue-scene,.hue-brightness)::after{content:'';position:absolute;inset:0;border:1px solid var(--signature-card-border-color,color-mix(in srgb,currentColor 5%,transparent));border-radius:inherit;pointer-events:none}
ha-card.irrigation-history{background:transparent;box-shadow:none;border:0;border-radius:0}
.frame{padding:10px;display:grid;align-content:center;min-height:56px;box-sizing:border-box}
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
.grid{display:grid;gap:6px;min-width:0}
.grid.lights{grid-template-columns:repeat(4,minmax(0,1fr))}
.grid.scenes{grid-template-columns:repeat(2,minmax(0,1fr))}
@container(max-width:320px){.grid.lights{grid-template-columns:repeat(3,minmax(0,1fr))}}
.grid .hue-tile{border:1px solid var(--divider-color)}
.irrigation-next .frame{min-height:54px;padding-block:4px;padding-inline:9px 13px;display:flex;align-items:center;gap:10px}
.irrigation-next .icon{flex:none;background:color-mix(in srgb,var(--accent) 16%,var(--surface))}
.irrigation-next .reading{margin-inline-start:auto;display:grid;min-width:calc(var(--signature-compact-value-font-size,20px)*3.2);text-align:start;white-space:pre;line-height:1.3}
.irrigation-empty .reading{color:var(--secondary-text-color);line-height:1.25}
.irrigation-next .reading strong{font-size:var(--signature-compact-value-font-size,20px);font-weight:var(--signature-font-weight-normal,400)}
.table-card{width:100%;border-spacing:0;font-size:var(--signature-secondary-font-size,13px)}
.table-card td{padding:8px 6px;border-top:1px solid var(--divider-color)}
.table-card td:first-child,.table-card td:nth-child(2),.table-card td:last-child{white-space:nowrap}
.table-card td:last-child{text-align:end}
.table-card td:nth-child(3){overflow-wrap:anywhere}
ha-card.weekdays{display:flex;padding:12px;gap:8px;align-items:stretch}
ha-card.weekdays .identity{width:100%;min-width:100%;pointer-events:none}
ha-card.weekdays .name{box-sizing:content-box;padding-block:2px;font-size:var(--signature-caption-font-size,12px);line-height:max(16px,1.1em);font-weight:var(--signature-font-weight-normal,400);color:var(--secondary-text-color)}
ha-card.weekdays .subs{width:100%;display:flex;justify-content:space-between;gap:4px}
ha-card.weekdays .sub{flex:1 0 34px;min-width:34px;padding-inline:5px;font-size:var(--signature-caption-font-size,12px)}
ha-card.weekdays .sub[aria-pressed=false]:not(.flat){background:var(--surface)}
ha-card.weekdays .sub ha-state-icon,ha-card.weekdays .sub ha-icon{--mdc-icon-size:16px}
ha-card.weekdays .sub[aria-pressed=true]:not(.flat){background:color-mix(in srgb,var(--accent) 18%,var(--surface));color:var(--accent)}
@media(pointer:coarse){ha-card.weekdays .sub{flex-basis:44px;min-width:44px;min-height:44px}}
`;function mt(t,e,n){return String(t.language??t.locale?.language??"fr").startsWith("fr")?e:n}function Ci(t){t.reader?.remove(t.refresh),t.reader=void 0}function We(t){let e=ne.get(t);if(e){ne.delete(t),Ci(e),e.delegated&&Ge(t);for(let n of e.routeEvents??[])window.removeEventListener(n,e.refresh);jt(e,!0)}}function Ma(t,e){let n=ne.get(t);if(n&&n.kind===e)return n;We(t);let i=_("style");i.textContent=za;let r=_("ha-card","equipment "+e);return t.replaceChildren(i,r),n={kind:e,card:r,root:t},ne.set(t,n),n}function La(t,e,n){let i=[...new Set([...ct(e),e.calendar,...[...Array.isArray(e.lights)?e.lights:[],...Array.isArray(e.scenes)?e.scenes:[]].map(a=>Ei(a).entity)].filter(Boolean))];t.badge??=_("span","badge-slot",t.card);let r=dt(n,e,i);t.badge.replaceChildren(...r?[r]:[]),xt(t.card,n,e,i)}function Na(t,e,n,i){let r=ne.get(t);if(r?.kind!==i&&(We(t),r={kind:i,delegated:!0,root:t},ne.set(t,r)),r.raw!==e){r.raw=e;let a=e.sub_buttons??e.sub_button,s=(Array.isArray(a)?a:[...a?.main??[],...a?.bottom??[]]).flatMap(l=>l?.buttons??[l]).map(Ei);i==="weekdays"&&s.forEach((l,c)=>{s[c]={...l,show_icon:l.show_icon??!!l.entity}}),i==="animation"&&!s.length&&e.entity?.startsWith("switch.")&&s.push({entity:e.entity,type:"switch"}),i==="animation"&&(r.animations=s.map(l=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(l.css_class)?l.css_class:null),s.forEach((l,c)=>{r.animations[c]&&(s[c]={...l,type:"switch",tap_action:l.tap_action??{action:"none"}})})),r.compact={...e,controls:"none",sub_buttons:s,show_icon:i==="weekdays"?!1:e.show_icon,show_state:i==="weekdays"?!1:e.show_state}}if(i==="animation"&&e.entity?.startsWith("light.")&&e.state==null&&!e.attribute&&(r.compact.state=Ta(n,e)),Ze(t,r.compact,n),(!r.style?.isConnected||r.style.parentNode!==t)&&(r.style=_("style","",t),r.style.textContent=za),t.querySelector("ha-card")?.classList.add(i),i==="weekdays")for(let a of t.querySelectorAll(".subs .sub[data-pin-index]")){let o=r.compact.sub_buttons[Number(a.dataset.pinIndex)-1],s=n.states?.[o?.entity??e.entity]?.state;s==="on"||s==="off"?a.setAttribute("aria-pressed",String(s==="on")):a.removeAttribute("aria-pressed")}r.animations&&r.animations.forEach((a,o)=>{if(!a)return;let s=t.querySelector('[data-pin-index="'+(o+1)+'"]');s&&(s.setAttribute("aria-checked",String(a==="hue-animation-stop")),s.disabled=a==="hue-animation-disabled")})}function Pa(t,e){let n=t.available==null?!0:Qt(t.available),i=Qt(t.selected);if(t.status!=null)try{let r=typeof t.status=="string"?JSON.parse(t.status):t.status;n=Qt(r?.available),i=Qt(r?.selected)}catch{n=i=!1}return{available:n&&!!e&&e.state!=="unavailable"&&(e.state!=="unknown"||String(t.entity).startsWith("scene.")),selected:i}}function Zs(t){let e=(Array.isArray(t)?t:String(t??"").split(",")).map(n=>String(n).trim());return e.length===3&&e.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+e.join(",")+")":"none"}function Gs(t){if(!t||["unknown","unavailable"].includes(t.state))return null;if(t.state==="off")return 0;let e=t.attributes.brightness;return typeof e=="number"&&Number.isFinite(e)?Math.round(Math.max(0,Math.min(255,e))*100/255):null}function Ta(t,e){let{entity:n,attribute:i}=e;if(e.state!=null)return String(e.state);if(i)return At(t,n,i);let r=t.states?.[n],a=r?.attributes?.brightness;return!n?.startsWith("light.")||e.show_state===!0||!["on","off"].includes(r?.state)||!Number.isFinite(a)||a<=0?At(t,n):t.formatEntityAttributeValue?.(r,"brightness")??new Intl.NumberFormat(t.locale?.language??t.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(a,255)/255)}function Xs(t,e){let n=Number(e);if(!/^light\.[a-z0-9_]+$/.test(t)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:t};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function ja(t,e,n){let i=_("button","hue-tile "+e,t);n&&(i.dataset.pinIndex=String(n));let r=e==="light"?ut("mdi:lightbulb"):null;r&&i.append(r);let a=_("span","name",i),o=e==="light"?_("span","state",i):null;return{button:i,name:a,state:o,icon:r,mode:e}}function Ia(t,e,n,i){let r=i.states?.[n.entity],{available:a,selected:o}=Pa(n,r),s=n.name??r?.attributes?.friendly_name??n.entity??"";R(t.name,s),t.button.disabled=!a,t.button.setAttribute("aria-label",s);let l;if(t.mode==="scene")t.button.style.setProperty("--palette",Zs(n.palette)),t.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:Sn;else{t.state.hidden=n.show_state===!1,R(t.state,Ta(i,n));let c=r?.attributes?.rgb_color;t.icon.icon=n.icon||r?.attributes?.icon||"mdi:lightbulb",t.icon.style.color=r?.state==="on"&&Array.isArray(c)&&c.length===3&&c.every(p=>Number.isFinite(p)&&p>=0&&p<=255)?"rgb("+c.join(",")+")":"",t.button.setAttribute("aria-pressed",String(r?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:Sn}Q(t.button,i,e,n.entity,{...n,tap_action:n.tap_action??l})}function Oa(t,e){let n=_("div","brightness",t),i=_("button","preset-main",n),r=ut("mdi:lightbulb");_("span","icon",i).append(r);let a=_("span","name",i),o=_("output","",i),s=_("input","",n);s.type="range",s.min="0",s.max="100",s.step="1",s.dataset.pinIndex="1";let l={wrap:n,button:i,name:a,out:o,input:s,icon:r};return s.addEventListener("pointerdown",()=>{l.dragging=!0}),s.addEventListener("pointercancel",()=>{l.dragging=!1,Cn(l,e,l.config,l.hass)}),s.addEventListener("input",()=>{s.style.setProperty("--brightness",s.value+"%"),R(o,s.value+" %")}),s.addEventListener("change",()=>{l.dragging=!1;let c=Xs(l.config.entity,s.value);!s.disabled&&c&&vt(l.hass,e,l.config.entity,c,s)===!1&&Cn(l,e,l.config,l.hass)}),s.addEventListener("pointerup",()=>{l.dragging=!1}),s.addEventListener("blur",()=>{l.dragging=!1}),l}function Cn(t,e,n,i){t.hass=i,t.config=n;let r=i.states?.[n.entity],a=Gs(r),{available:o}=Pa(n,r),s=r?.attributes?.supported_color_modes;t.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(c=>c==="onoff"||c==="unknown"),t.wrap.style.setProperty("--accent",$(n.color)),t.icon.icon=n.icon||r?.attributes?.icon||"mdi:lightbulb";let l=n.name??r?.attributes?.friendly_name??n.entity??"";R(t.name,l),t.dragging||(t.input.value=String(a??0),t.input.style.setProperty("--brightness",t.input.value+"%"),R(t.out,a==null?"—":a+" %")),t.input.setAttribute("aria-label",mt(i,"Luminosité","Brightness")+" · "+l),Q(t.button,i,e,n.entity,{...n,tap_action:n.tap_action??Sn})}function Ei(t){return typeof t=="string"?{entity:t}:t??{}}function Ys(t,e,n){let i=t.root.host;t.group||(t.group=_("div","group",t.card),t.cells=new Map),e.entity?(t.brightness??=Oa(t.group,i),t.group.prepend(t.brightness.wrap),Cn(t.brightness,i,e,n)):t.brightness&&(t.brightness.wrap.remove(),t.brightness=void 0);let r=e.entity?1:0;for(let[a,o]of[["lights","light"],["scenes","scene"]]){let s=Array.isArray(e[a])?e[a].map(Ei):[];t[a]||(t[a]=_("div","grid "+a,t.group));let l=t[a];l.hidden=!s.length,s.forEach((c,p)=>{let d=a+p,f=t.cells.get(d);f?f.button.dataset.pinIndex=String(++r):(f=ja(l,o,++r),t.cells.set(d,f)),f.button.hidden=!_t(n,c.visibility,c.entity),Ia(f,i,c,n)});for(let[c,p]of t.cells)c.startsWith(a)&&Number(c.slice(a.length))>=s.length&&(p.button.remove(),t.cells.delete(c))}}function Fa(t,e,n){let i=e.mode||"light";if(i==="animation"){Na(t,e,n,"animation");return}let r=Ma(t,"hue-"+i),a=t.host;i==="brightness"?(r.control??=Oa(r.card,a),Cn(r.control,a,e,n)):i==="popup"?Ys(r,e,n):(r.tile??=ja(r.card,i==="scene"?"scene":"light"),Ia(r.tile,a,e,n)),La(r,e,n)}function Qs(t,e){let n=t.root.host;return!e.popup||n.editMode||n.preview?!0:window.location.hash===e.popup}function tl(t,e){if(!!e.popup==!!t.routeEvents)return;let n=["hashchange","popstate","location-changed"];if(e.popup){for(let i of n)window.addEventListener(i,t.refresh);t.routeEvents=n}else{for(let i of t.routeEvents)window.removeEventListener(i,t.refresh);t.routeEvents=void 0}}function Ea(t,e,n){return Yt(n,{timeZone:e,hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(t)}function el(t,e,n,i,r){let a=Date.now(),o=i.config?.time_zone||"UTC",s=i.language??i.locale?.language??"fr",l=Qt(i.states?.[n.logging_entity]?.attributes?.[n.logging_attribute||"logging_enabled"]),{next:c,history:p,today:d,tomorrow:f}=r.view(n.stations,a,o,l),m=r.status,b=m==="ready";if(e==="history"){if(t.data!==p||t.locale!==s||t.tz!==o){t.table??=_("table","table-card",t.card),t.table.setAttribute("aria-label",mt(i,"Historique des arrosages","Irrigation history"));let g=_("tbody");for(let h of p){let y=_("tr","",g);for(let k of[Hn(h.start,a,o,s),Ea(h.start,o,s),h.manual?mt(i,"Manuel / commande HA","Manual / HA command"):mt(i,"Programme automatique","Scheduled program"),Qi(h.seconds)])R(_("td","",y),k)}t.table.replaceChildren(g),t.data=p,t.locale=s,t.tz=o}}else{t.button||(t.button=_("button","preset-main frame",t.card),e==="next"&&(t.icon=ut("mdi:calendar-clock"),_("span","icon",t.button).append(t.icon)),t.title=_("span","name",t.button),t.reading=_("span","reading",t.button),t.sub=_("span","state",t.reading),t.value=_("strong","",t.reading));let g=n.calendar||n.entity;if(Q(t.button,i,t.root.host,g,{...n,tap_action:n.tap_action??(g?Sn:{action:"none"})}),e==="next"){t.button.style.setProperty("--accent",$(n.color,b?"#29958a":"#818181")),R(t.title,mt(i,"Prochain arrosage prévu","Next irrigation"));let h=b&&c?tn(c.start,o):null;R(t.sub,h===null?"":h===d?mt(i,"Aujourd’hui","Today"):h===f?mt(i,"Demain","Tomorrow"):Hn(c.start,a,o,s)),R(t.value,b?c?Ea(c.start,o,s):mt(i,"Aucun prévu","None scheduled"):m==="loading"?mt(i,"Chargement…","Loading…"):mt(i,"Indisponible","Unavailable"))}else{let h=b?l?mt(i,"Aucun arrosage sur les 7 derniers jours","No irrigation in the last 7 days"):mt(i,"Journalisation désactivée","Logging disabled"):m==="loading"?mt(i,"Chargement de l’historique…","Loading history…"):m==="missing"?mt(i,"Calendrier introuvable","Calendar not found"):mt(i,"Calendrier indisponible","Calendar unavailable"),y=b?l?mt(i,"Les commandes manuelles apparaissent le lendemain","Manual commands appear the following day"):mt(i,"Activer les logs dans OpenSprinkler","Enable logging in OpenSprinkler"):m==="loading"?mt(i,"Lecture du calendrier","Reading calendar"):m==="missing"?g:mt(i,"Historique temporairement indisponible","History temporarily unavailable");R(t.title,h),R(t.sub,y),R(t.value,"")}}jt(t,e==="history"?b&&!!p.length:e==="empty"?!b||!p.length:!0),La(t,n,i)}function zi(t,e,n){let i=e.role||"next";if(i==="weekdays"){Na(t,e,n,"weekdays");return}let r=Ma(t,"irrigation-"+i);if(r.hass=n,r.config=e,r.refresh??=()=>{t.host.isConnected&&ne.get(t)===r&&zi(t,r.config,t.host.hass??r.hass)},tl(r,e),!Qs(r,e)){Ci(r),jt(r,!1);return}let a=Yi(n,e);r.reader!==a&&(Ci(r),r.reader=a,a.add(r.refresh)),r.reader.read(n),el(r,i,e,n,r.reader)}var Wa=Symbol("signature-reaction-dispatched"),Mi=Symbol("signature-reaction-is-current"),Da=t=>/\{[\{%#]/.test(t);function Ra(t,e,n,i,r){let a=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),c=new Set,p=[],d=[],f=new Map,m=new Set,b=v=>{let I=Number(v);return Number.isFinite(I)&&I>0?Math.min(I,86400)*1e3:0},g=()=>a.location.pathname+a.location.search+a.location.hash,h=v=>v===!0||v===1||["true","on","yes","1"].includes(String(v).trim().toLowerCase()),y=v=>typeof v=="string"?v.trim()||null:Number.isFinite(v)?v:null,k=(v,I)=>!I||Object.entries(I).every(([H,V])=>V&&typeof V=="object"&&!Array.isArray(V)?k(v?.[H],V):JSON.stringify(v?.[H])===JSON.stringify(V)),A={capture:!0,passive:!0},C=!1,L,S=o.now(),M=!1,u,P,x=!1,N=v=>{let I=v.host,H=I.hass??v.hass,V=I._config??v.config;return I.isConnected&&!I.editMode&&!I.preview&&H?.connection===t&&H?.user?.id===e&&!!H?.user?.is_admin===v.admin&&V?.reactions===v.options},w=()=>{if(P&&N(P))return P;P=void 0;for(let v of c)if(N(v)){P=v;break}return P},E=()=>!C&&!M&&t.connected!==!1&&!!w(),z=(v,I)=>{v.warning!==I&&(v.warning=I,i.console.warn("Signature Reactions [règle "+v.number+"]: "+I))},j=v=>{if(v)try{Promise.resolve(v()).catch(()=>{})}catch{}},B=v=>{l(v.delayTimer),v.delayTimer=void 0,v.generation++;for(let I of[...m])I.entry===v&&I.cancel()},X=(v,I,H)=>{let V=f.get(v);V||(V={active:!0,callbacks:new Set([H])},f.set(v,V),Promise.resolve(t.subscribeMessage(it=>{if(V.active&&!C)for(let gt of V.callbacks)gt(it)},I)).then(it=>{V.active?V.unsubscribe=it:j(it)}).catch(()=>{if(!(!V.active||C))for(let it of p)it.subscription===v&&z(it,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),V.callbacks.add(H)},G=v=>{v.defaultPrevented||v.detail?.[Wa]?.()},K=(v,I,H)=>{let V=w();if(!E()||!V||!v?.action||v.action==="none"||v.action==="navigate"&&!lt(v.navigation_path))return;let it={action:"tap",config:{entity:V.config.entity,tap_action:v}},gt=g();it[Mi]=()=>E()&&N(V)&&g()===gt&&(!H||H()),I&&(it[Wa]=I),V.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:it}))},J=v=>typeof v=="string"?Da(v):v&&typeof v=="object"&&Object.values(v).some(J),at=async(v,I,H,V)=>{if(!V)return I;let it=!1,gt=v.data,Tt=async wt=>Array.isArray(wt)?Promise.all(wt.map(Tt)):wt&&typeof wt=="object"?Object.fromEntries(await Promise.all(Object.entries(wt).map(async([Ut,ft])=>[Ut,await Tt(ft)]))):typeof wt!="string"||!Da(wt)?wt:new Promise(Ut=>{let ft={active:!0,entry:v};m.add(ft);let xe=Rt=>{ft.active&&(ft.active=!1,l(ft.timer),m.delete(ft),j(ft.unsubscribe),Ut(Rt))};ft.cancel=()=>{it=!0,xe(void 0)},ft.timer=s(ft.cancel,1e4),Promise.resolve(t.subscribeMessage(Rt=>{Rt?.error||!E()||H!==v.generation?ft.cancel():xe(Rt?.result)},{type:"render_template",template:wt,variables:{event:{data:gt},user_id:e},report_errors:!0})).then(Rt=>{ft.active?ft.unsubscribe=Rt:j(Rt)}).catch(ft.cancel)}),Ht=await Tt(I);return it?(E()&&H===v.generation&&z(v,"paramètre Jinja invalide ou indisponible ; action annulée."),null):Ht},Et=()=>{u&&(l(u.timer),u=null)},nt=()=>{for(let v of d)u&&(l(v.idleTimer),v.idleTimer=void 0),!v.idleTimer&&!v.idleFired&&!u&&!C&&(v.idleTimer=s(()=>{if(v.idleTimer=void 0,o.now()<S+v.idleAfter){nt();return}E()&&(v.idleFired=!0,x=!0,ht(v,{}))},Math.max(0,S+v.idleAfter-o.now())))},st=()=>{let v=u;if(!(!v||!E())){if(Et(),!v.expected||g()===v.expected){let I=v.entry.generation;K(v.action,void 0,()=>v.entry.generation===I)}S=o.now(),nt()}},lt=v=>{if(typeof v!="string"||!v||!/^(\/|\?|#)/.test(v)||v.startsWith("//"))return null;try{let I=new URL(v,a.location.href);return I.origin===a.location.origin?I.pathname+I.search+I.hash:null}catch{return null}},et=async v=>{if(!E())return;let{rule:I}=v,H=v.generation,V=await at(v,I.action,H,v.actionTemplate),it=v.returnAfter||I.return_on_false,gt=it&&(I.return_mode==="action"||!!I.return_action),Tt=gt?await at(v,I.return_action,H,v.returnTemplate):null;if(!E()||H!==v.generation||!V||gt&&!Tt)return;let Ht=V.action==="navigate"?lt(V.navigation_path):null;if(V.action==="navigate"&&!Ht){z(v,"destination interne invalide.");return}let wt=it?u?.entry===v?u.origin:g():void 0,Ut=v.returnAfter,ft=()=>H===v.generation;if(!it){K(V,void 0,ft),S=o.now(),nt();return}let xe=!1;K(V,()=>{if(xe||!E()||H!==v.generation)return;if(xe=!0,!Ht&&!gt){z(v,"le retour précédent nécessite une action de navigation.");return}let Rt=gt?Tt:{action:"navigate",navigation_path:wt,navigation_replace:!0};Et(),u={entry:v,origin:wt,expected:Ht,action:Rt,deadline:Ut?o.now()+Ut:0},Ut&&(u.timer=s(st,Ut)),S=o.now(),nt()},ft)},ht=(v,I)=>{if(!E())return;B(v),v.data=I;let H=v.generation,V=v.delay;V?v.delayTimer=s(()=>{v.generation===H&&et(v)},V):et(v)},Wt=(v,I)=>{if(I?.error){B(v),v.seeded=!1,v.initial=!1,z(v,"template invalide ; aucune action exécutée.");return}let H=v.onChange?y(I?.result):h(I?.result),V=H!==null&&H!==!1,it=v.value,gt=v.seeded,Tt=v.initial!==!1;v.initial=!1,(V||!v.onChange)&&(v.value=H),v.seeded=!0,E()&&(V&&(gt?H!==it:Tt&&v.rule.fire_on_load===!0)&&ht(v,{}),V||(B(v),v.rule.return_on_false&&u?.entry===v&&st()))},T=()=>{E()&&u?.expected&&g()!==u.expected&&(Et(),S=o.now(),nt())},q=v=>{if(!(v.isTrusted===!1||!E())&&(S=o.now(),x)){x=!1;for(let I of d)I.idleFired=!1;nt()}},U=()=>{M=!0;for(let v of p)v.seeded=!1,v.initial=!1,B(v)},Y=()=>{M=!1;for(let v of p)v.seeded=!1;u?.deadline&&(l(u.timer),u.timer=s(st,Math.max(0,u.deadline-o.now()))),S=o.now(),nt()},ot=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],St={add(v){l(L),c.add(v),Mt&&v.host.addEventListener("hass-action",G),u?.deadline&&u.deadline<=o.now()&&(l(u.timer),u.timer=s(st,0)),u||nt()},remove(v,I){c.delete(v),Mt&&v.host.removeEventListener("hass-action",G),P===v&&(P=void 0),c.size||(l(L),I?St.dispose():L=s(()=>St.dispose(),2e4))},dispose(){if(!C){C=!0,l(L),Et();for(let v of p)B(v),l(v.idleTimer);for(let v of f.values())v.active=!1,j(v.unsubscribe);for(let v of[...m])v.cancel();if(d.length)for(let v of ot)a.removeEventListener(v,q,A);Mt&&(a.removeEventListener("location-changed",T),a.removeEventListener("popstate",T),a.removeEventListener("hashchange",T)),t.removeEventListener?.("disconnected",U),t.removeEventListener?.("ready",Y);for(let v of c)v.host.removeEventListener("hass-action",G);c.clear(),P=void 0,r()}}};for(let v of n){let I=v.trigger==="idle"?b(v.seconds):0,H={rule:v,number:p.length+1,generation:0,seeded:!1,onChange:v.on_change===!0,delay:b(v.delay),returnAfter:b(v.return_after),idleAfter:I,actionTemplate:J(v.action),returnTemplate:J(v.return_action)};p.push(H),v.trigger==="idle"&&d.push(H)}let Mt=p.some(v=>v.returnAfter||v.rule.return_on_false),Dt=!1;if(St.start=v=>{if(!(C||Dt)){if(v.hass.user?.id!==e){St.dispose();return}Dt=!0;for(let I of p)if(I.rule.trigger!=="idle"){if(I.rule.trigger==="template"){if(typeof I.rule.template!="string"||!I.rule.template.trim())continue;I.subscription="template:"+I.rule.template,X(I.subscription,{type:"render_template",template:I.rule.template,variables:{user_id:e},report_errors:!0},H=>Wt(I,H));continue}v.hass.user?.is_admin&&(I.subscription="event:"+I.rule.event_type,X(I.subscription,{type:"subscribe_events",event_type:I.rule.event_type},H=>{E()&&w()?.hass.user?.is_admin&&k(H?.data,I.rule.event_data)&&ht(I,H.data||{})}))}}},d.length)for(let v of ot)a.addEventListener(v,q,A);return Mt&&(a.addEventListener("location-changed",T),a.addEventListener("popstate",T),a.addEventListener("hashchange",T)),t.addEventListener?.("disconnected",U),t.addEventListener?.("ready",Y),St}var qa=({root:t,lang:e,available:n=()=>!0,onSubmit:i,onDismiss:r=()=>{}})=>{let a=e.startsWith("fr"),o=a?"Code requis":"PIN required",s=a?"Code PIN":"PIN",l=a?"Valider":"Confirm",c=a?"Afficher le code":"Show PIN",p=document.createElement("dialog");p.className="signature-pin-dialog",p.setAttribute("aria-label",o),p.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(w=>'<button type="button" data-digit="'+w+'">'+w+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let d=p.querySelector("form"),f=p.querySelector("input"),m=p.querySelector(".signature-pin-error"),b=p.querySelector("[data-reveal]"),g=p.querySelector("[data-clear]"),h=[...p.querySelectorAll("[data-digit]")],y=p.querySelector('button[type="submit"]');p.querySelector("h2").textContent=o,f.setAttribute("aria-label",s),f.placeholder=s,p.querySelector("[data-close]").setAttribute("aria-label",a?"Annuler":"Cancel"),g.setAttribute("aria-label",a?"Effacer le code":"Clear PIN"),b.setAttribute("aria-label",c),y.setAttribute("aria-label",l),f.inputMode="none",f.readOnly=!0;let k=!1,A=!1,C=!1,L=()=>/^[0-9]+$/.test(f.value),S=()=>{f.disabled=b.disabled=k||A,h.forEach(w=>{w.disabled=k||A}),g.disabled=k||A||!f.value,y.disabled=k||A||!L()},M=()=>{f.type="password",b.setAttribute("aria-pressed","false"),b.setAttribute("aria-label",c)},u=()=>{C||(C=!0,f.value="",M(),p.open&&p.close(),p.remove(),r())},P=w=>{!k&&!A&&!C&&(f.value+=w,S(),f.focus())};h.forEach(w=>w.addEventListener("click",()=>P(w.dataset.digit))),g.addEventListener("click",()=>{f.value="",S(),f.focus()}),f.addEventListener("input",S),b.addEventListener("click",()=>{let w=f.type==="password";f.type=w?"text":"password",b.setAttribute("aria-pressed",String(w)),b.setAttribute("aria-label",w?a?"Masquer le code":"Hide PIN":c),f.focus()}),p.addEventListener("keydown",w=>{if(w.key==="Escape"){w.preventDefault(),w.stopPropagation(),u();return}k||A||w.ctrlKey||w.metaKey||w.altKey||(/^[0-9]$/.test(w.key)?(w.preventDefault(),P(w.key)):["Backspace","Delete"].includes(w.key)?(w.preventDefault(),f.value=w.key==="Delete"?"":f.value.slice(0,-1),S()):w.key==="Enter"&&w.target===f&&(w.preventDefault(),y.disabled||d.requestSubmit()))}),p.querySelector("[data-close]").addEventListener("click",u);let x=w=>{let{left:E,right:z,top:j,bottom:B}=p.getBoundingClientRect();return w.target===p&&(w.clientX<E||w.clientX>z||w.clientY<j||w.clientY>B)},N=!1;p.addEventListener("pointerdown",w=>{N=x(w)}),p.addEventListener("pointercancel",()=>{N=!1}),p.addEventListener("click",w=>{let E=N&&x(w);N=!1,E&&(w.preventDefault(),w.stopPropagation(),u())}),p.addEventListener("cancel",w=>{w.preventDefault(),u()}),p.addEventListener("close",u),d.addEventListener("submit",async w=>{if(w.preventDefault(),C||k||A||!L()||!d.reportValidity())return;if(!n()){f.value="",m.textContent=a?"Cette commande n’est plus disponible.":"This control is no longer available.",m.hidden=!1,A=!0,S();return}k=!0,m.hidden=!0;let E=f.value;f.value="",M(),S();try{let z=await i(E);if(C)return;z?(m.textContent=z,m.hidden=!1):u()}catch{if(C)return;m.textContent=a?"La commande a échoué. Réessayez.":"Action failed. Try again.",m.hidden=!1}finally{k=!1,C||(S(),f.focus())}}),S(),t.append(p);try{p.showModal(),f.focus()}catch{u()}return{dialog:p,dismiss:u}},Li=`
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
`;var De=new WeakMap,Ba=["hass-action","hass-more-info"];function Va(t,e,n){return!t||t.enabled===!1||Array.isArray(t.users)&&t.users.length&&e&&!t.users.includes(e)?!1:t.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(t.sub_buttons)||!t.sub_buttons.length||t.sub_buttons.some(i=>String(i)===String(n)))}function Ni(t,e){let n=0,i=!0;for(let r=e;r;r=r.parentNode??r.host)if(!n&&r.dataset?.pinIndex&&(n=Number(r.dataset.pinIndex)||0),(r.hidden||r.disabled||r.getAttribute?.("aria-disabled")==="true")&&(i=!1),r===t)return{index:n,available:i&&t.isConnected};return{index:0,available:!1}}var nl=[...new Set([...Li.matchAll(/var\((--[\w-]+)/g)].map(t=>t[1]))];function il(t){let e=document.createElement("div");e.style.display="contents";let n=getComputedStyle(t);for(let a of nl)e.style.setProperty(a,n.getPropertyValue(a));let i=e.attachShadow({mode:"open"}),r=document.createElement("style");return r.textContent=Li,i.append(r),t.ownerDocument.body.append(e),{root:i,wrapper:e}}function rl(t,e,n,i){let{host:r,options:a,user:o}=t,{index:s,available:l}=Ni(r,e);if(!l)return;if(!Va(a,o,s))return n();if(t.pending){if(!t.pending.current||t.pending.current())return;t.pending.dismiss()}let{root:c,wrapper:p}=il(r),d=t.hass.language||t.hass.locale?.language||"en",f=d.startsWith("fr"),m=a.code_hash??(/^[0-9]+$/.test(String(a.code??""))?me(String(a.code)):null),b={};return t.pending=b,new Promise((g,h)=>{let y=()=>{let C=Ni(r,e);return De.get(r)===t&&t.pending===b&&C.available&&C.index===s&&(!i||i())&&(!r.hass||r.hass.user?.id===o&&r.hass.connection===t.connection)};b.current=y;let A=qa({root:c,lang:d,available:y,onDismiss:()=>{t.pending===b&&(t.pending=void 0),p.remove(),g()},onSubmit:C=>{if(typeof m!="string"||!/^[a-f0-9]{64}$/i.test(m))return f?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(me(C)!==m.toLowerCase())return f?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!y())return f?"Commande expirée.":"Action expired.";try{g(n())}catch(L){h(L)}}});b.dismiss=A.dismiss})}function Pi(t){let e=De.get(t);if(e){De.delete(t),e.pending?.dismiss();for(let n of Ba)t.removeEventListener(n,e.intercept,!0)}}function Ha(t,e,n){let i=e.pin??e.signature_pin,r=De.get(t);if(r&&r.config===e&&r.user===n.user?.id&&r.connection===n.connection){r.hass=n;return}if(Pi(t),!i||i.enabled===!1)return;let a=new WeakSet,o={host:t,options:i,config:e,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(a.delete(s))return;let l=s.composedPath()[0],{index:c}=Ni(t,l);if(!Va(i,o.user,c))return;s.preventDefault(),s.stopImmediatePropagation();let p=structuredClone(s.detail);if(p&&typeof p=="object")for(let d of Object.getOwnPropertySymbols(s.detail))p[d]=s.detail[d];rl(o,l,()=>{let d=new CustomEvent(s.type,{detail:p,bubbles:!0,composed:!0,cancelable:!0});a.add(d),l.dispatchEvent(d)},p?.[Mi])},De.set(t,o);for(let s of Ba)t.addEventListener(s,o.intercept,!0)}var En=new WeakMap,Ua=new WeakMap,$a=(t,e)=>!Array.isArray(t)||!t.length||t.includes(e);function Ti(t){return Array.isArray(t)?t.map(Ti):t&&typeof t=="object"?Object.fromEntries(Object.keys(t).sort().map(e=>[e,Ti(t[e])])):t}function al(t,e,n){let i=new Map;for(let r of Array.isArray(t.rules)?t.rules:[]){if(!r||r.enabled===!1||!$a(r.users,e)||r.trigger==="event"&&(!n||typeof r.event_type!="string"||!r.event_type.trim())||!["event","template","idle"].includes(r.trigger)||!r.action?.action||r.trigger==="template"&&(typeof r.template!="string"||!r.template.trim())||r.trigger==="idle"&&!(Number(r.seconds)>0&&Number.isFinite(Number(r.seconds))))continue;let{id:a,name:o,users:s,enabled:l,...c}=r;c.return_mode==="previous"&&delete c.return_action,(c.return_mode==="previous"||c.return_action)&&delete c.return_mode;let p=JSON.stringify(Ti(c));i.has(p)||i.set(p,c)}return i}function ji(t,e){let n=En.get(t);n&&(En.delete(t),n.session?.remove(n,e))}function Ka(t){ji(t,!1)}function Ja(t,e,n){let i=e?.reactions,r=n?.user?.id,a=!!n?.user?.is_admin,o=n?.connection;if(!t.isConnected||t.editMode||t.preview||!i||i.enabled===!1||!r||!o||!$a(i.users,r)){ji(t,!0);return}let s=En.get(t);if(s&&s.connection===o&&s.user===r&&s.admin===a&&s.options===i){s.config=e,s.hass=n;return}let l=al(i,r,a),c=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===r&&s.admin===a&&s.signature===c){Object.assign(s,{config:e,options:i,hass:n});return}ji(t,!0);let p={host:t,hass:n,config:e,options:i,user:r,admin:a,connection:o,signature:c};if(En.set(t,p),!l.size)return;let d=Ua.get(o);d||Ua.set(o,d=new Map);let f=JSON.stringify([r,c]),m=d.get(f);if(!m){let b=t.ownerDocument?.defaultView||window;m=Ra(o,r,[...l.values()],b,()=>{d.get(f)===m&&d.delete(f)}),d.set(f,m)}p.session=m,m.add(p),m.start(p)}var ol={daily_history:Wi,compact:Ze,square:Ji,activities:$n,room:Cr,panel:Er,header:da,navigation:ua,weather:fa,wind_rose:ya,flow:Ca,energy_balance:ki,hue:Fa,irrigation:zi},sl={daily_history:Pn,compact:Ge,activities:cr,room:ln,panel:ln,header:fn,navigation:fn,weather:ma,wind_rose:ba,flow:An,energy_balance:An,hue:We,irrigation:We},ll=t=>typeof t=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(t);function cl(t){let e=["header","navigation"].includes(t.layout)?wi(t):void 0,n=new Set([...ct(t),...qe(t,e)]),i=new Set,r=!1;function a(o){if(!(!o||typeof o!="object")){o.condition==="location"&&(r=!0),o.condition==="screen"&&typeof o.media_query=="string"&&i.add(o.media_query);for(let[s,l]of Object.entries(o))["pin","reactions","signature_pin","signature_reactions"].includes(s)||(ll(l)?n.add(l):typeof l=="object"&&a(l))}}return a(t),{ids:[...n],queries:i,location:r}}var Ii=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static getConfigElement(){return document.createElement("signature-card-editor")}static getStubConfig(e,n=[],i=[]){let r=[...n,...i,...Object.keys(e?.states??{})],a=r.find(o=>o.startsWith("sensor."))??r[0];return a?{layout:"compact",entity:a}:{layout:"activities",items:[]}}setConfig(e){Mr(e),this._stop();let n=ei(e);n!==this._layout&&this.shadowRoot.replaceChildren(),this._config=e,this._layout=n,this._fields=ur(e),this._watch=cl(e),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(e){this._editMode!==e&&(this._editMode=e,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(e){this._preview!==e&&(this._preview=e,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(e){this._hass=e,this._schedule()}getCardSize(){return{square:2,room:2,panel:3,wind_rose:4,flow:5}[this._layout]??1}getGridOptions(){return Lr(this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),Ka(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let e of this._listeners)e();this._listeners=[],sl[this._layout]?.(this.shadowRoot),Pi(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let e=this._hass,n=this._last,i=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==e.connection;if(r){if(this._stop(),this._connection=e.connection,this._templates=pr(this._config,this._fields,e.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()}),this._templateChanged=!0,!["activities","header","navigation"].includes(this._layout)){let o=()=>{this._dirty=!0,this._schedule()};this._listeners.push(Oi(this._config,e.connection,o))}if(this._layout!=="activities")for(let o of this._watch.queries){let s=matchMedia(o),l=()=>{this._dirty=!0,this._schedule()};s.addEventListener("change",l),this._listeners.push(()=>s.removeEventListener("change",l))}}if(Ha(this,this._config,e),Ja(this,this._config,e),!r&&!i&&n&&e.connection===n.connection&&e.language===n.language&&e.locale===n.locale&&e.themes===n.themes&&e.user===n.user&&e.entities===n.entities&&e.config===n.config&&e.localize===n.localize&&(!this._watch.location||e.states===n.states)&&this._watch.ids.every(o=>e.states[o]===n.states[o]))return;this._templateChanged&&(this._templateChanged=!1,this._renderConfig=this._fields.length?structuredClone(this._templates.config):this._config,this._fields.length&&Dn(this._config,this._renderConfig));let a=this._renderConfig.styles||"";a!==this._styles&&(this._styles=a,(a||this._sheet)&&(this._sheet??=new CSSStyleSheet,this._sheet.replaceSync(a),this.shadowRoot.adoptedStyleSheets=a?[this._sheet]:[])),this._last=e,ol[this._layout](this.shadowRoot,this._renderConfig,e,this._config)}};customElements.get("signature-card")||customElements.define("signature-card",Ii);var Za=window.customCards??=[];Za.some(t=>t.type==="signature-card")||Za.push({type:"signature-card",name:"Signature",description:"Tiles, activities, dashboard navigation, weather and energy flows.",preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards"});
