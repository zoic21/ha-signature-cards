/*! Signature Cards v1.2.9 | GPL-3.0-only */
function Ba(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let r=typeof i=="string"&&e.states?.[i];return r?[i,r.state]:[i]})}function Cn(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var Va=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function nt(e){return typeof e?.condition=="string"&&(!Va.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function it(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:p,...u}=e;return p.length&&(u.weekday=p),u}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:r,...a}=e,o=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+r,d=p=>({...a,entity_id:p,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(d)}:d(o)}function Ha(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function Ua(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function En(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let r=t.condition??"state";if(nt(t))return i?i(t):$a(e.connection,t,n);if(["and","or","not"].includes(r)){if(!Array.isArray(t.conditions))return;let o=t.conditions.filter(l=>l?.enabled!==!1).map(l=>En(e,l,n,i));if(r==="and")return Ha(o);let s=Ua(o);return r==="not"&&s!==void 0?!s:s}if(r==="view_columns")return!0;if(r==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(r==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(r==="location"){let o=e.user?.id,s=o&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(t.locations)&&t.locations.includes(s.state)}let a=t.entity??t.entity_id??n;if(r==="state"){if(typeof a!="string")return;let o=e.states?.[a],s=o&&t.attribute?o.attributes?.[t.attribute]:o?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=Ba(e,t.state??t.state_not).some(d=>s!=null&&d!=null&&String(s)===String(d));return t.state!=null?l:!l}if(r==="numeric_state"){if(t.above==null&&t.below==null)return;let o=t.below==null?1/0:Cn(e,t.below),s=t.above==null?-1/0:Cn(e,t.above);return(Array.isArray(a)?a:[a]).some(l=>{let d=e.states?.[l],p=Cn(e,t.attribute?d?.attributes?.[t.attribute]:d?.state);return Number.isFinite(p)&&p>s&&p<o})}}function we(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(r=>En(e,r,n,i)===!0):typeof t=="object"&&En(e,t,n,i)===!0}var zn=new WeakMap;function $a(e,t,n){return zn.get(e)?.get(JSON.stringify(it(t,n)))?.result}function zi(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=zn.get(t);i||zn.set(t,i=new Map);let r=new Set;function a(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(m=>a(m,l));return}if(!nt(s)){a(s.conditions,l);return}let d=it(s,l),p=JSON.stringify(d);if(r.has(p))return;r.add(p);let u=i.get(p);u||(u={listeners:new Set},i.set(p,u),u.subscription=Promise.resolve().then(()=>t.subscribeMessage(m=>{if(!(typeof m.result!="boolean"||u.result===m.result)){u.result=m.result;for(let f of u.listeners)f()}},{type:"subscribe_condition",condition:d})).catch(()=>{})),u.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(p=>o(p,l));return}let d=s.entity||l;a(s.visibility??s.conditions,d);for(let p of["main","bottom","group","buttons","sub_buttons","sub_button","information"])o(s[p],d)}for(let s of["sub_buttons","sub_button","information"])o(e[s],e.entity);return()=>{for(let s of r){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(d=>d?.()).catch(()=>{})))}}}function _(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function q(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function Pe(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var Ft=new Map,Mn=36e5,Ka=24*Mn;function _e(e,t,n=0){let i=Ft.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},Ft.size>=32&&Ft.clear(),Ft.set(t,i));let r=l=>{let d=i.formatter.formatToParts(l),p=u=>Number(d.find(m=>m.type===u).value);return Date.UTC(p("year"),p("month")-1,p("day"))},a=r(e)+n*Ka;if(i.dates.has(a))return i.dates.get(a);let o=(a-36*Mn)/1e3,s=(a+36*Mn)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);r(l*1e3)<a?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(a,s*1e3),s*1e3}var yt=new WeakMap,Mi=new WeakMap,Ja=`
:host{display:block;color:var(--primary-text-color)}
table{width:100%;border-spacing:0;font:inherit;font-size:13px;font-variant-numeric:tabular-nums}
caption{text-align:start;font-weight:600;font-size:14px}
.heading{display:flex;align-items:center;justify-content:space-between;min-height:34px}
th,td{padding:5px 6px;text-align:start}th:last-child,td:last-child{text-align:end}
button{color:inherit;background:var(--secondary-background-color);border:0;border-radius:50%;min-width:34px;min-height:34px;cursor:pointer}
[hidden]{display:none!important}.message{text-align:center!important}
`;async function Za(e,t,n){let i=e.config?.time_zone||"UTC",r=Math.min(366,Math.max(1,Math.trunc(Number(t.days)||30))),a=_e(n,i),o=_e(n,i,1-r),s=f=>new Date(f).toISOString(),l={types:["change"]};t.units&&(l.units=t.units);let[d,p]=await Promise.all([o===a?{}:e.callWS({type:"recorder/statistics_during_period",statistic_ids:[t.entity],period:"day",start_time:s(o),end_time:s(a-1),...l}),e.callWS({type:"recorder/statistic_during_period",statistic_id:t.entity,fixed_period:{start_time:s(a),end_time:s(n)},...l})]);if(!d||typeof d!="object"||Array.isArray(d)||!p||typeof p!="object"||Array.isArray(p))throw Error("Invalid recorder response");let u=d[t.entity]??[];if(!Array.isArray(u))throw Error("Invalid daily statistics");let m=u.map(({start:f,change:g})=>({start:typeof f=="number"?f:Date.parse(f),change:g})).filter(f=>f.start>=o&&f.start<a);return m.push({start:a,change:p.change}),m.filter(f=>Number.isFinite(f.change)&&(!t.positive_only||f.change>0)).sort((f,g)=>g.start-f.start)}function Ga(e,t,n,i){let r=e.connection||e,a=Mi.get(r);a||Mi.set(r,a=new Map);let o=JSON.stringify([t.entity,t.days,t.units,t.positive_only,e.config?.time_zone,i]),s=a.get(o);if(s&&n-s.at<3e4)return s.result;a.size>=64&&a.delete(a.keys().next().value);let l=Za(e,t,n);return a.set(o,{at:n,result:l}),l}function Xa(e){let t=_("style");t.textContent=Ja;let n=_("table","history"),i=_("caption","",n),r=_("div","heading",i),a=_("span","title",r),o=_("button","toggle",r),s=_("tr","",_("thead","",n)),l=_("th","",s),d=_("th","",s);l.scope=d.scope="col";let p=_("tbody","",n);e.replaceChildren(t,n);let u={root:e,expanded:!1};function m(){let{hass:g,config:b,rows:h}=u,x=g.locale?.language||g.language||"en",k=x.startsWith("fr");q(a,b.name||g.states?.[b.entity]?.attributes.friendly_name||b.entity),q(l,b.date_label||"Date"),q(d,b.value_label||(k?"Variation":"Change"));let S=Math.max(1,Math.trunc(+b.visible_rows||5));if(o.hidden=!h||h.length<=S,o.textContent=u.expanded?"⌃":"⌄",o.setAttribute("aria-expanded",String(u.expanded)),o.setAttribute("aria-label",u.expanded?k?"Replier":"Collapse":k?"Tout afficher":"Show all"),p.replaceChildren(),!h?.length){let L=_("td","message",_("tr","",p));L.colSpan=2,q(L,u.failed?k?"Historique indisponible":"History unavailable":h?k?"Aucun historique":"No history":k?"Chargement de l’historique…":"Loading history…");return}let E=new Intl.DateTimeFormat(x,{timeZone:g.config?.time_zone||"UTC",day:"numeric",month:"short",year:"numeric"}),M=new Intl.NumberFormat(x,{minimumFractionDigits:2,maximumFractionDigits:2}),C=b.unit??g.states?.[b.entity]?.attributes.unit_of_measurement??"";for(let L of u.expanded?h:h.slice(0,S)){let c=_("tr","",p);q(_("td","",c),E.format(L.start));let P=L.change>0&&L.change<.005?"<"+M.format(.01):M.format(L.change);q(_("td","",c),[P,C].filter(Boolean).join(" "))}}async function f(){if(clearTimeout(u.timer),!u.config||u.config.popup&&!e.host.preview&&!e.host.editMode&&location.hash!==u.config.popup||u.pending)return;let g=Date.now(),b=g-(u.lastRead||0),h=u.hass.states?.[u.config.entity]?.last_updated,x=u.failed?6e4:h!==u.stamp?3e4:3e5,k=u.hass.config?.time_zone||"UTC",S=_e(g,k);if(u.today===S&&b<x){u.timer=setTimeout(f,Math.min(x-b,_e(g,k,1)-g));return}u.today=S,u.pending=!0,u.lastRead=g,u.stamp=h;try{u.rows=await Ga(u.hass,u.config,g,S),u.failed=!1}catch{u.rows=[],u.failed=!0}yt.get(e)===u&&(u.pending=!1,m(),f())}o.addEventListener("click",()=>{u.expanded=!u.expanded,m()});for(let g of["hashchange","location-changed","popstate"])window.addEventListener(g,f);return u.paint=m,u.refresh=f,u.dispose=()=>{clearTimeout(u.timer);for(let g of["hashchange","location-changed","popstate"])window.removeEventListener(g,f)},yt.set(e,u),u}function Ln(e){yt.get(e)?.dispose(),yt.delete(e)}function Li(e,t,n){let i=yt.get(e);(!i||i.config!==t)&&(Ln(e),i=Xa(e)),i.config=t,i.hass=n,i.paint(),i.refresh()}var Ni={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function $(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(Ni,i)?`var(--${i}-color, ${Ni[i]})`:globalThis.CSS?.supports("color",n)?n:t}function F(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Ya(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,r=>r+r).join("")),t.match(/../g).map(r=>Number.parseInt(r,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(r=>r<=255)?i.map(Math.round):null}function Qa(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=[];for(let o of e.values){let s=F(o?.value),l=Ya(o?.color);s!==null&&l&&n.push({at:s,rgb:l})}if(!n.length)return null;n.sort((o,s)=>o.at-s.at);let i=F(t);if(i===null)return"var(--secondary-text-color, #888)";let r=o=>`rgb(${o.join(", ")})`,a=n[0];for(let o of n.slice(1)){if(i<=o.at){if(e.transition==="hard"||i<=a.at)return r(a.rgb);let s=(i-a.at)/(o.at-a.at);return r(a.rgb.map((l,d)=>Math.round(l+s*(o.rgb[d]-l))))}a=o}return r(a.rgb)}function ze(e,t,n,i){let r=n.states?.[i],a=t.color_thresholds,o=n.states?.[a?.entity||i],s=a?.attribute?o?.attributes?.[a.attribute]:o?.state,l=Qa(a,s),d=$(t.color),p=l||$(t.background||t.color);e.style.color=l||$(t.icon_color,d),e.style.backgroundColor=l&&a.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${p} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let u=!r||["unknown","unavailable"].includes(r.state),m=F(t.icon_opacity);i&&u&&(m=F(t.icon_opacity_unavailable)??m),e.style.opacity=m===null?"":String(Math.max(0,Math.min(1,m)));let f=$(t.icon_border_color,"");e.style.boxShadow=f?`inset 0 0 0 2px ${f}`:""}var eo=/^[a-z0-9_]+\.[a-z0-9_]+$/,to=/^(entity|entity_id|entities|entity_ids|primary|secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,no={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},io={active:"mdi:exclamation",pending:"mdi:clock-outline"},ro={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},Tn="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",jn=new WeakMap,Pi=new WeakMap,Nn=new WeakMap;function On(e){return typeof e=="string"&&eo.test(e)}function ce(e){if(!e||typeof e!="object")return[];let t=jn.get(e);if(t)return t;let n=new Set;function i(a){On(a)&&n.add(a)}function r(a,o){if(typeof a=="string"){if(to.test(o)&&i(a),/\{[\{%]|\$\{/.test(a)){for(let s of a.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of a.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(a))for(let s of a)r(s,o);else if(a&&typeof a=="object")for(let[s,l]of Object.entries(a))if(s==="alert_manager")for(let d of Object.keys(l?.entities||{}))i(d);else["cards","card","pin","signature_pin","reactions","signature_reactions"].includes(s)||r(l,s)}return i(e.entity),r(e,""),t=Object.freeze([...n]),jn.set(e,t),t}function In(e,t){let n=e?.sensors?.[t];return On(n)?n:no[t]}function xt(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function Wt(e,t){let n=e?.alert_manager,i=t??(e?.layout==="activities"&&Array.isArray(e.items)?e.items:void 0),r=i?i.map(o=>xt(n,o?.alert_manager)):[];(!i||e.layout==="header")&&r.push(n);let a=new Set;for(let o of r)o!==!1&&(a.add(In(o,"active")),a.add(In(o,"pending")));return[...a]}var Ti={records:new Map,truncated:!1};function ao(e,t,n){let i=t.states?.[n],r=e.get(n);if(!i)return e.delete(n),Ti;if(r?.source===i)return r.index;let a=Number(i.state);if(!Number.isInteger(a)||a<=0)return e.delete(n),Ti;let o=i.attributes?.alerts_revision;if(o!=null&&r?.revision===o&&r.count===a&&r.source.last_changed===i.last_changed)return r.source=i,r.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let u of l){if(typeof u?.id!="string"||!On(u.entity_id))continue;let[m,f]=u.id.split(":");if(!m||!f)continue;let g=m==="rule"?null:m,b={id:u.id,pack:g,rule:g?null:f},h=s.get(u.entity_id);h?h.push(b):s.set(u.entity_id,[b])}let d=Number(i.attributes?.alerts_omitted)>0,p={records:s,truncated:d};return e.set(n,{source:i,revision:o,count:a,index:p}),p}function Pn(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function oo(e,t,n,i){let r=Pn(n?.entities,t);if(r?.exclude===!0)return null;let a=null;for(let l of e){if(Array.isArray(r?.exclude)&&r.exclude.includes(l.pack??l.rule))continue;let d,p;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(r?.packs||{},l.pack))continue;d=Pn(n?.packs,l.pack),p=Pn(r?.packs,l.pack)}let u=[p,r,d,n];i==="pending"&&u.find(m=>m?.ignore_pending!=null)?.ignore_pending===!0||(!a||l.id<a.record.id)&&(a={record:l,policies:u})}if(!a)return null;let o=ro[i],s=io[i];for(let l of a.policies.reverse()){o=$(l?.colors?.[i],o);let d=l?.icons?.[i];typeof d=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(d)&&(s=d)}return{id:a.record.id,entity:t,state:i,icon:s,color:o}}function Dt(e,t,n=ce(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let r=e.connection||e,a=Pi.get(r);a||Pi.set(r,a=new Map);let o=!1;for(let s of["active","pending"]){let l=ao(a,e,In(i,s));o||=l.truncated;for(let d of n){let p=l.records.get(d);if(!p)continue;let u=oo(p,d,i,s);if(u)return{...u,truncated:o}}}return null}function de(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=Dt(e,t,n);if(!i)return null;let r=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),a=i.state==="active"?r?"Alerte active":"Active alert":r?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",a),o.title=i.truncated?a+(r?" · Liste des alertes partielle":" · Partial alert list"):a,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${Tn})`,o.style.boxShadow=`0 0 0 2px ${Tn}`,o.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function xe(e,t,n,i){let r=n?.alert_manager?.color_card===!0?Dt(t,n,i):null,a=Nn.get(e);if(!r){a&&e.style.backgroundColor===a.applied&&(e.style.backgroundColor=a.original),Nn.delete(e);return}let o=a&&e.style.backgroundColor===a.applied?a.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${r.color} 16%, ${Tn})`,Nn.set(e,{original:o,applied:e.style.backgroundColor})}function Fn(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(jn.set(t,Object.freeze([...new Set([...ce(e),...ce(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>Fn(n,t.items?.[i])))}function ke(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let r=i.attributes[n];return r==null?"—":e.formatEntityAttributeValue?.(i,n)??String(r)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(r=>r!=null&&r!=="").join(" ")}function ue(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function Rt(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function ji(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return ue(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let r=document.createElement("ha-state-icon");return r.hass=e,r.stateObj=i,r.setAttribute("aria-hidden","true"),r}function Te(e,t,n={}){let i=n.illustration||n.image,r=typeof i=="object"&&i?i:{image:i},a=e?.themes?.darkMode,o=a==null?null:a?r.image_dark:r.image_light,s=e?.states?.[t]?.attributes.entity_picture,l=r.media_artwork===!0&&Rt(s),d=l||Rt(o)||Rt(r.image)||!i&&!n.icon&&Rt(s);if(!d)return ji(e,t,n);let p=Math.min(16,Math.max(1,Math.trunc(Number(r.columns))||1)),u=Math.min(16,Math.max(1,Math.trunc(Number(r.rows))||1)),m=a?r.index_dark??r.index:r.index,f=Number(m??0),g=!l&&(p>1||u>1);if(g&&(!Number.isInteger(f)||f<0||f>=u*p||m==="")){let x=document.createElement("span");return x.dataset.artwork="empty",x.setAttribute("aria-hidden","true"),x}let b=document.createElement("img");b.alt="",b.draggable=!1,b.decoding="async";let h=document.createElement("span");if(h.dataset.artwork=g?"atlas":"image",h.setAttribute("aria-hidden","true"),h.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",b.addEventListener("error",()=>h.replaceChildren(ji(e,t,n)),{once:!0}),g){let x=(k,S)=>S===1?0:Math.max(-50,Math.min(50,Number(k)||0));b.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(b.style,{width:p*100+"%",height:u*100+"%",left:-(f%p*100+x(a?r.offset_x_dark??r.offset_x:r.offset_x,p))+"%",top:-(Math.floor(f/p)*100+x(a?r.offset_y_dark??r.offset_y:r.offset_y,u))+"%"})}else b.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return b.src=d,h.append(b),h}function Se(e,t,n,i={action:"more-info"},r){let a=typeof i=="string"?{action:i}:i;return!a||a.action==="none"?void 0:(r?.getRootNode?.().host===t?r:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:a},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var Wn=new WeakMap;function Q(e,t,n,i,r={}){let a=Wn.get(e);if(a){Object.assign(a,{hass:t,host:n,entityId:i,config:r});return}let o={hass:t,host:n,entityId:i,config:r};Wn.set(e,o);let s,l,d,p=!1,u=!1,m=h=>{let x=o.config[h+"_action"];return x&&x!=="none"&&x.action!=="none"},f=h=>{e.isConnected&&Se(o.hass,o.host,o.entityId,o.config[h+"_action"],e)},g=h=>{for(let x of h.composedPath()){if(x===e)break;if(x?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||Wn.has(x))return!0}return!1},b=()=>{clearTimeout(s),d=null};e.addEventListener("pointerdown",h=>{g(h)||h.button!==0||h.isPrimary===!1||(b(),u=p=!1,d=[h.clientX,h.clientY],m("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,p=!0,f("hold")},500)))}),e.addEventListener("pointermove",h=>{d&&Math.hypot(h.clientX-d[0],h.clientY-d[1])>8&&(u=!0,b())});for(let h of["pointercancel","pointerleave"])e.addEventListener(h,()=>{d&&(u=!0),b()});e.addEventListener("pointerup",b),e.addEventListener("contextmenu",h=>{!g(h)&&m("hold")&&h.preventDefault()}),e.addEventListener("click",h=>{if(!g(h)){if(h.stopPropagation(),p||u){p=u=!1;return}if(!m("double_tap")||h.detail===0){f("tap");return}l!=null?(clearTimeout(l),l=null,f("double_tap")):l=setTimeout(()=>{l=null,f("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",h=>{!g(h)&&!h.repeat&&(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),h.stopPropagation(),f("tap"))}))}var rt=`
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
`;function Ue(e,t=_("button","select-face")){let n=!t.firstChild,i=n?_("span","selector-icon",t):null,r=n?_("span","caption",t):null,a=ue("mdi:chevron-down");a.className="chevron",t.append(a),t.slot="trigger";let o=_("div","sub selector"),s=_("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(t);let l=_("select","selector-fallback",o),d,p,u,m=[],f;function g(h,x){if(!d||l.disabled||h===u||!d.options.includes(h))return;let{hass:k,id:S,domain:E,media:M}=d;Se(k,e,S,{action:"perform-action",perform_action:E+(M?".select_source":".select_option"),target:{entity_id:S},data:M?{source:h}:{option:h}},x)}s.addEventListener("wa-select",h=>g(h.detail?.item?.value,t)),l.addEventListener("change",()=>{let h=l.value;l.value=u,g(h,l)});function b(h,x,k,S=!1,E={}){let M=x?.split(".")[0],C=M==="media_player",L=h.states?.[x],c=L?.attributes?.[C?"source_list":"options"],P=Array.isArray(c)?c:[];d={hass:h,id:x,domain:M,media:C,options:P};let y=JSON.stringify(P);if(y!==p){for(let w of m)w.remove();m=P.map(w=>{let A=_("ha-dropdown-item");return A.setAttribute("value",w),q(A,w),A}),s.append(...m),l.replaceChildren(...P.map(w=>new Option(w,w))),p=y}u=(C?L?.attributes?.source:L?.state)??"",l.value=u;for(let w of m)w.toggleAttribute("selected",w.getAttribute("value")===u);l.disabled=t.disabled=S||!P.length||!["select","input_select","media_player"].includes(M)||["unknown","unavailable"].includes(L?.state),l.disabled&&s.open&&(s.open=!1);let N=k||L?.attributes?.friendly_name||x||"—";if(l.setAttribute("aria-label",N),t.setAttribute("aria-label",N),t.title=N,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n){let w=C?u:L&&ke(h,x);q(r,E.show_state===!1?E.name:w||E.name||N);let A=E.show_icon===!1?void 0:E.icon;A!==f&&(i.replaceChildren(...A?[ue(A)]:[]),f=A),i.hidden=!A}}return{el:o,face:t,chevron:a,select:l,update:b}}var so=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function Ie(e,t,n){let i=e.states?.[t],r=n?i?.attributes?.[n]:i?.state,a=F(r)!==null,o=String(ke(e,t,n)??"—"),s=a&&!n?String(i?.attributes?.unit_of_measurement??""):"",l=s&&o.endsWith(s)?o.slice(0,-s.length).trimEnd():o,d=s&&!o.endsWith(s)?`${o} ${s}`:o;return{value:l,unit:s,text:d,numeric:a}}function Oe(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let a=String(t);return so.test(a)?{text:Ie(e,a).text,entity:a}:{text:a}}let i=t.entity||n,r=t.text==null?Ie(e,i,t.attribute).text:String(t.text);return t.name&&(r=`${t.name} · ${r}`),{text:`${t.prefix??""}${r}${t.suffix??""}`,entity:i}}var lo=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),co={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function qt(e){let t=e.entity?.split(".")[0],n=co[t]||(lo.has(t)?"toggle":"none");return e.controls===!1||e.controls==="none"?"none":!e.controls||["auto","native"].includes(e.controls)||e.controls===n?n:"none"}function uo(e,t=!1,n="°C"){let i=e?.attributes||{};if(t&&!Ii(e))return null;let r=F(t?i.temperature:e?.state),a=F(t?i.min_temp:i.min),o=F(t?i.max_temp:i.max),s=F(t?i.target_temp_step??(n==="°F"?1:.5):i.step);if([r,a,o,s].includes(null)||s<=0||a>o||["unavailable","unknown"].includes(e?.state))return null;let l=d=>Math.min(o,Math.max(a,Number((r+d*s).toFixed(10))));return{value:r,down:l(-1),up:l(1)}}function Ii(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function vt(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function at(e,t){e.setAttribute("aria-label",t),e.title=t}function Dn(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function Fe(e,t){return!!((e?.attributes?.supported_features||0)&t)}function Bt(e,t,n){let i=t.entity,r=i?.split(".")[0],a=qt(t),o=[],s,l,d,p,u,m=()=>Se(s,n,i,{action:"more-info"}),f=(h,x={})=>Se(s,n,i,{action:"perform-action",perform_action:`${r}.${h}`,target:{entity_id:i},data:x}),g=h=>{s=h,l=s.states?.[i],d=!l||["unknown","unavailable"].includes(l.state);for(let x of o)x();e.hidden=![...e.children].some(x=>!x.hidden)};function b(h,x,k,S,E,M){let C=Dn(e);return C.append(ue(h)),C.addEventListener("click",S),o.push(()=>{at(C,vt(s,x,k)),C.hidden=M?!M():!1,C.disabled=d||(E?!E():!1)}),C}if(a==="toggle"){let h=Dn(e,"switch");h.setAttribute("role","switch"),h.addEventListener("click",()=>Se(s,n,i,{action:"toggle"})),o.push(()=>{at(h,l?.attributes?.friendly_name||t.name||i),h.setAttribute("aria-checked",String(l?.state==="on")),h.disabled=d})}else if(["number","climate"].includes(a)){let k=function(M){if(p||!u||u[M]===u.value)return;p={before:u.value,timer:setTimeout(()=>{p=void 0,g(s)},5e3)};let C=u[M];g(s),f(h?"set_temperature":"set_value",h?{temperature:C}:{value:C})},h=a==="climate",x=()=>h?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{u=uo(l,h,x()),p&&p.before!==u?.value&&(clearTimeout(p.timer),p=void 0)});let S=()=>!h||Ii(l);b("mdi:minus","Diminuer","Decrease",()=>k("down"),()=>u&&u.down!==u.value&&!p,S);let E=Dn(e);E.addEventListener("click",m),o.push(()=>{E.hidden=!S();let M=u?.value;E.textContent=M==null?"—":`${new Intl.NumberFormat(s.locale?.language||s.language,{maximumFractionDigits:10}).format(M)}${x()?` ${x()}`:""}`,at(E,`${vt(s,"Détails","Details")} · ${E.textContent}`)}),b("mdi:plus","Augmenter","Increase",()=>k("up"),()=>u&&u.up!==u.value&&!p,S)}else if(a==="cover"){let x=function(k){if(l?.attributes?.assumed_state)return!0;let S=F(l?.attributes?.current_position);return k?l?.state!=="opening"&&(S===null?l?.state!=="open":S<100):l?.state!=="closing"&&(S===null?l?.state!=="closed":S>0)},h=k=>Fe(l,k);b("mdi:chevron-up","Ouvrir","Open",()=>f("open_cover"),()=>x(!0),()=>h(1)),b("mdi:stop","Arrêter","Stop",()=>f("stop_cover"),null,()=>h(8)),b("mdi:chevron-down","Fermer","Close",()=>f("close_cover"),()=>x(!1),()=>h(2))}else if(a==="media"){let h=()=>l?.state==="playing",x=()=>["off","standby"].includes(l?.state),k=t.hide||{},S=()=>x()?"turn_on":"turn_off";b("mdi:power","Marche / arrêt","Power",()=>f(S()),null,()=>!k.power_button&&Fe(l,x()?128:256)),b("mdi:skip-previous","Précédent","Previous",()=>f("media_previous_track"),()=>!x(),()=>!k.previous_button&&Fe(l,16)),b("mdi:skip-next","Suivant","Next",()=>f("media_next_track"),()=>!x(),()=>!k.next_button&&Fe(l,32));let E=()=>h()?Fe(l,1)?"media_pause":"media_stop":"media_play",M=b("mdi:play","Lecture","Play",()=>f(E()),()=>!x(),()=>!k.play_pause_button&&Fe(l,h()?4097:16384));o.push(()=>{let P=E(),y={media_pause:"pause",media_stop:"stop",media_play:"play"}[P];M.firstChild.icon=`mdi:${y}`;let N=P==="media_stop"?vt(s,"Arrêter","Stop"):h()?"Pause":vt(s,"Lecture","Play");at(M,N)});let C=b("mdi:volume-high","Couper le son","Mute",()=>f("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!x(),()=>!k.volume_button&&Fe(l,8));o.push(()=>{let P=l?.attributes?.is_volume_muted===!0;C.firstChild.icon=P?"mdi:volume-off":"mdi:volume-high",C.setAttribute("aria-pressed",String(P)),P&&at(C,vt(s,"Rétablir le son","Unmute"))});let L=()=>!k.volume_button&&Fe(l,1024)&&!Fe(l,4);b("mdi:volume-minus","Baisser le volume","Volume down",()=>f("volume_down"),()=>!x(),L),b("mdi:volume-plus","Monter le volume","Volume up",()=>f("volume_up"),()=>!x(),L);let c=document.createElement("input");c.type="range",c.min="0",c.max="100",c.step="1",e.append(c),c.addEventListener("change",()=>{f("volume_set",{volume_level:Number(c.value)/100})===!1&&(c.value=String(Math.round((F(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let P=F(l?.attributes?.volume_level);c.hidden=k.volume_button===!0||!Fe(l,4),c.disabled=d||x()||P===null,c.matches(":active")||(c.value=String(Math.round((P??0)*100))),at(c,"Volume"),c.setAttribute("aria-valuetext",`${c.value} %`)})}else if(a==="select"){let h=Ue(n);e.append(h.el),o.push(()=>h.update(s,i,t.name,d,t))}return{update:g,dispose(){clearTimeout(p?.timer)}}}function Oi(e,t,n){let{entity:i,min:r,max:a,step:o=1,end_value:s,unit:l=""}=t,d=_("div","range",e),p=_("output","range-value",d),u=_("input","range-input",d),m=_("span","range-error",d);m.hidden=!0,m.setAttribute("role","alert"),u.type="range",u.min=r,u.max=s==null?a:a+o,u.step=o;let f,g,b=!1,h;function x(E){let M=E==null?"—":E===s?s:[E,l].filter(C=>C!=="").join(" ");d.style.setProperty("--range-fill",(Number(u.value)-r)/(Number(u.max)-r)*100+"%"),q(p,M),u.setAttribute("aria-valuetext",M)}let k=()=>s!=null&&Number(u.value)>a?s:u.value;function S(E){f=E;let M=f.states?.[i],C=M?.state;if(g!==void 0&&C===g&&(clearTimeout(h),g=void 0),u.disabled=!M||["unknown","unavailable"].includes(C)||g!==void 0,u.setAttribute("aria-label",t.label||M?.attributes?.friendly_name||i),g!==void 0||b)return;let L=C!=null&&C!==""&&Number.isFinite(Number(C));u.value=s!=null&&C===s?u.max:L?Math.min(Number(C),a):r,x(s!=null&&C===s||L?C:null)}u.addEventListener("input",()=>{b=!0,m.hidden=!0,x(k())});for(let E of["blur","pointercancel"])u.addEventListener(E,()=>{b=!1,S(f)});return u.addEventListener("change",()=>{b=!1;let E=k();if(E===f.states[i]?.state){S(f);return}let M=i.split(".")[0];if(Se(f,n,i,{action:"perform-action",perform_action:M+".set_value",target:{entity_id:i},data:{value:M==="input_text"?E:Number(E)}},u)===!1){S(f);return}g=E,u.disabled=!0,h=setTimeout(()=>{g=void 0,q(m,(f.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),m.hidden=!1,S(f)},8e3)}),{update:S,dispose(){clearTimeout(h)}}}var Vt=`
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
.value .reading { overflow:hidden; text-overflow:ellipsis; }
.value.textual { font-size:16px; font-weight:400; color:var(--secondary-text-color,#777); }
.tinted .value.textual { color:var(--accent); }
.unit { color:var(--secondary-text-color,#777); font-size:var(--signature-secondary-font-size,13px); font-weight:400; }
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
ha-card:is([data-control-kind=number],[data-control-kind=climate],[data-control-kind=cover]) .controls {
  gap:0; flex-wrap:nowrap; justify-content:space-between; flex:0 0 min(128px,calc(100% - 34px)); height:44px;
}
ha-card:is([data-control-kind=number],[data-control-kind=climate],[data-control-kind=cover]) .control {
  flex:0 1 38px; min-width:0; height:44px; padding-inline:2px; background:transparent;
}
ha-card:is([data-control-kind=number],[data-control-kind=climate]) .control:nth-child(2) {
  flex:1 1 48px; font-size:var(--signature-caption-font-size,12px); font-weight:var(--signature-font-weight-semibold,600); white-space:nowrap;
}
ha-card[data-control-kind=media]:has(.subs[hidden]) .identity { flex-basis:3em }
@container(max-width:220px) {
  ha-card:is([data-control-kind=number],[data-control-kind=climate],[data-control-kind=cover],[data-control-kind=media]):has(.subs[hidden]) .icon-box:not(:has(.signature-alert-badge,.mode-badge)) { display:none }
}
${rt}
input[type=range] { width:clamp(50px,15vw,80px); margin:0; accent-color:var(--accent); }
.mode-badge { position:absolute; z-index:2; inset-inline-start:-4px; bottom:-4px; width:14px; height:14px; background:var(--surface); color:var(--primary-text-color); border:1px solid currentColor; border-radius:50%; font-size:10px; font-weight:700; pointer-events:auto; }
.mode-badge::after { content:''; position:absolute; inset:-15px; border-radius:50%; }
`;var Ut=new WeakMap,Ht={action:"more-info"},Fi={action:"none"},po=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function mo(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let a={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:a||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&po.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function fo(e,t){let{fill:n,entity:i}=t;if(!n||n.enabled===!1||!["none","toggle"].includes(qt(t)))return null;let r=e.states?.[i],a=F(r?.state),o=n.reference_entity&&e.states?.[n.reference_entity],s=F(n.reference_entity?o?.state:n.max);return n.reference_entity&&(r?.attributes?.unit_of_measurement??"")!==(o?.attributes?.unit_of_measurement??"")||a===null||s===null||s<=0?null:Math.min(100,Math.max(0,a/s*100))}function ho(e,t,n){if(!n||!t.includes("**")){q(e,t);return}if(e.dataset.boldText===t&&e.querySelector("strong"))return;e.dataset.boldText=t;let i=t.split(/(\*\*[^*]+\*\*)/g);e.replaceChildren(...i.map(r=>{if(!r.startsWith("**")||!r.endsWith("**"))return document.createTextNode(r);let a=_("strong");return a.textContent=r.slice(2,-2),a}))}function go(e){let t=e.sub_buttons??e.sub_button;return(Array.isArray(t)?t:[...t?.main||[],...t?.bottom||[]]).flatMap(r=>Array.isArray(r?.buttons)?r.buttons:[r]).filter(Boolean).map((r,a)=>{let o=typeof r=="string"?{entity:r}:r,s=e.sub_button_styles?.[o.css_class]??e.sub_button_styles?.[a+1];return{...o,...s}})}function bo(e,t,n,i,r,a){let o=n.entity||r.entity;if(n.type==="select"||n.sub_button_type==="select"){let f=Ue(i);return e.append(f.el),f.el.dataset.pinIndex=String(a+1),f.el.dataset.classes=n.css_class||"",f.el.classList.toggle("flat",n.show_background===!1),g=>{f.el.hidden=!we(g,n.visibility??n.conditions,o),f.update(g,o,n.name,!1,n)}}let s=n.type==="mode_badge"&&r.show_icon!==!1,l=n.type==="switch"||n.type==="toggle",d=_("button",s?"mode-badge":l?"switch":"sub",s?t:e);d.dataset.classes=n.css_class||"",d.dataset.pinIndex=String(a+1);let p=!l&&!s&&n.show_icon!==!1&&(n.icon||n.show_icon===!0||!n.show_state&&!n.name)?_("span","sub-icon",d):null,u=l?null:_("span","caption",d),m;return d.classList.toggle("flat",!!n&&(n.show_background===!1||n.color_thresholds?.background===!1)),l&&d.setAttribute("role","switch"),f=>{if(d.hidden=!we(f,n.visibility??n.conditions,o),d.hidden)return;let g=f.states?.[o],b=Ie(f,o,n.attribute),h=n.name??(n.show_name||s?g?.attributes?.friendly_name:"");s&&!n.name&&(h=g?.state==="on"?"Auto":g?.state==="off"?(f.language||"").startsWith("fr")?"Manuel":"Manual":"—");let x=n.show_state??(!p&&!h&&!l),k=[n.show_name===!1?"":h,x?b.text:""].filter(Boolean).join(" "),S=String(k||h||g?.attributes?.friendly_name||o||"—"),E=F(n.opacity);if(d.style.opacity=E===null?"":String(Math.max(0,Math.min(1,E))),l&&n.color&&d.style.setProperty("--switch-accent",$(n.color,"var(--accent)")),!l&&!s&&n.color&&!p&&(d.style.color=$(n.color,"")),!s&&!l&&n.show_background!==!1&&n.background&&(d.style.backgroundColor=$(n.background,"")),d.setAttribute("aria-label",S),d.title=S,u&&q(u,s?S.charAt(0):k),l&&d.setAttribute("aria-checked",String(g?.state==="on"||g?.state==="locked")),p){let C=[n.icon||g?.attributes?.icon,g?.attributes?.entity_picture,!!g];(!m||C.some((L,c)=>L!==m[c]))&&(p.replaceChildren(Te(f,o,{icon:n.icon})),m=C),p.firstChild?.localName==="ha-state-icon"&&(p.firstChild.hass=f,p.firstChild.stateObj=g),(n.color||n.icon_color||n.color_thresholds)&&(ze(p,{...n,show_background:!1},f,o),n.color_thresholds&&n.color_thresholds.background!==!1&&n.show_background!==!1&&(d.style.backgroundColor=`color-mix(in srgb, ${p.style.color} 16%, var(--surface))`))}s&&n.background&&(d.style.backgroundColor=$(n.background,"")),s&&n.color&&(d.style.color=$(n.color,""));let M=l||s?{action:"toggle"}:o?Ht:Fi;Q(d,f,i,o,{...n,tap_action:n.tap_action??M})}}function yo(e,t){let n=_("style");n.textContent=Vt;let i=_("ha-card");i.classList.toggle("commands-only",t.commands_only===!0),e.replaceChildren(n,i);let r=_("div","gauge",i),a=_("button","main",i),o=_("div","identity",i),s=_("span","icon-box",o),l=_(t.icon_actions?"button":"span","icon",s),d=_("span","words",o),p=_("span","name",d),u=_("button","secondary",d),m=t.value_style==="button"&&!!t.entity,f=_(t.entity?"button":"span","value",i),g=_("span","reading",f),b=_("span","unit",f),h=_("div","subs",i),x=_("div","controls",i);t.sub_buttons_position==="end"&&i.append(h);let k=t.range&&Oi(i,t.range,e.host),S=Bt(x,t,e.host),E=go(t),M=new Map;function C(A){if(!A)return h;if(!M.has(A)){let z=_("div","lane",h);z.dataset.group=A,M.set(A,z)}return M.get(A)}let L=E.map((A,z)=>bo(C(A.group_name),s,A,e.host,t,z)),c=ce(t),P,y,N={root:e,config:t,card:i,update:w,dispose(){S.dispose(),k?.dispose()}};function w(A){let z=t.entity,j=A.states?.[z],B=qt(t),X=t.compact_mode==="value",G=t.name??j?.attributes?.friendly_name??z??"—",K=!!z||[t.tap_action,t.hold_action,t.double_tap_action].some(Boolean),J=t.tap_action??(z?Ht:Fi);a.hidden=!K,a.setAttribute("aria-label",String(G)),Q(a,A,e.host,z,{...t,tap_action:J}),i.style.setProperty("--accent",$(t.color)),i.dataset.controlKind=B,i.classList.toggle("no-hover",t.hover===!1),i.classList.toggle("tinted",String(t.color_background).toLowerCase()==="true"),i.style.borderColor=$(t.border_color,"");let ae=F(t.flat_button_padding);ae!==null&&i.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,ae))}px`);let Ee=fo(A,t);r.hidden=Ee===null,Ee!==null&&i.style.setProperty("--fill",`${Ee}%`),p.hidden=t.show_name===!1,p.classList.toggle("two-lines",t.name_lines===2||!X),q(p,String(G));let ne=Ie(A,z,t.attribute);if(t.state!=null){let te=String(t.state),he=te.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);ne={text:te,value:he?he[1].trim():te,unit:he?.[2]||"",numeric:F(te)!==null||!!he}}f.hidden=!X||t.show_state===!1||B==="number"||B==="climate"||!z&&t.state==null,f.classList.toggle("button",m),f.classList.toggle("flat",t.value_background===!1),f.classList.toggle("textual",!ne.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(ne.value)),z&&(Q(f,A,e.host,z,{tap_action:Ht}),f.setAttribute("aria-label",`${G} · ${ne.text}`)),q(g,ne.value),q(b,ne.unit),b.hidden=!ne.unit;let se=Oe(A,t.secondary,z);t.secondary==null&&!X&&t.show_state!==!1&&(z||t.state!=null)&&(se.text=B==="media"&&j?.attributes?.media_title?[j.attributes.media_title,j.attributes.media_artist].filter(Boolean).join(" · "):ne.text),u.hidden=!se.text,u.classList.toggle("multiline",t.multiline===!0||X&&t.secondary!=null&&t.multiline!==!1),u.classList.toggle("action",!!se.entity),u.tabIndex=se.entity?0:-1,se.entity&&Q(u,A,e.host,se.entity,{tap_action:Ht}),ho(u,se.text,t.secondary_bold),o.hidden=!!t.commands_only,t.icon_actions&&(l.setAttribute("aria-label",t.icon_actions.label||G),Q(l,A,e.host,z,t.icon_actions));let le=[!!j,j?.attributes?.entity_picture,j?.attributes?.icon,A.themes?.darkMode];(!P||le.some((te,he)=>te!==P[he]))&&(l.replaceChildren(Te(A,z,t)),P=le),l.firstChild?.localName==="ha-state-icon"&&(l.firstChild.hass=A,l.firstChild.stateObj=j),ze(l,mo(t,j,B),A,z),l.hidden=t.show_icon===!1,y?.remove(),y=de(A,t,c),y?(s.append(y),s.style.minWidth=l.hidden?"16px":""):s.style.minWidth="",s.hidden=l.hidden&&!y;for(let te of L)te(A);for(let te of M.values())te.hidden=![...te.children].some(he=>!he.hidden);h.hidden=![...h.children].some(te=>!te.hidden),k?.update(A),S.update(A),xe(i,A,t,c),t.commands_only&&Pe(N,!h.hidden||e.host.editMode||e.host.preview)}return N}function $t(e,t,n){let i=Ut.get(e);if(!i||i.config!==t||i.card.parentNode!==e){let r=i?.ownsHidden;i?.dispose(),i=yo(e,t),i.ownsHidden=r,Ut.set(e,i),r&&!t.commands_only&&Pe(i,!0)}i.update(n)}function Kt(e){let t=Ut.get(e);t&&Pe(t,!0),t?.dispose(),Ut.delete(e)}var xo=`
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
`,Wi=new WeakMap;function be(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function vo(e){let t=Wi.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=xo;let i=be("ha-card","square"),r=be("button","surface"),a=be("div","body"),o=be("span","main-icon"),s=be("div","title"),l=be("button","value"),d=be("span","number"),p=be("span","unit");l.append(d,p);let u=be("button","secondary"),m=be("span","art");m.setAttribute("aria-hidden","true");let f=be("div","footer"),g=be("div","buttons"),b=be("span","alert");f.append(u,g),a.append(o,s,l,m,f),i.append(r,a,b),e.replaceChildren(n,i);let h={card:i,body:a,surface:r,icon:o,title:s,value:l,number:d,unit:p,secondary:u,art:m,buttons:g,alert:b,subViews:new Map};return Wi.set(e,h),h}function Jt(e,t){let n=t==null?"":String(t);e.textContent!==n&&(e.textContent=n)}function wo(e,t,n){if(e._signatureText===t&&e._signatureBold===n)return;e._signatureText=t,e._signatureBold=n;let r=(n?String(t).split(/(\*\*[^*\n]+\*\*)/g):[String(t)]).map((a,o)=>{if(o%2===0)return document.createTextNode(a);let s=document.createElement("strong");return s.textContent=a.slice(2,-2),s});e.replaceChildren(...r)}function Rn(e,t,n,i){let r=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,t.states?.[n]?.attributes?.entity_picture,t.states?.[n]?.attributes?.icon,!!t.states?.[n]]);e._signatureArt!==r&&(e.replaceChildren(Te(t,n,i)),e._signatureArt=r);let a=e.firstElementChild;return a?.localName==="ha-state-icon"&&(a.hass=t,a.stateObj=t.states?.[n]),a}function _o(e){let t=e.sub_buttons;return Array.isArray(t)?t.map((n,i)=>{let r=typeof n=="string"?{entity:n}:n;if(!r||typeof r!="object")return null;let a=e.sub_button_styles||{};return{...a[r.css_class]??a[i+1]??{},...r,entity:r.entity||e.entity,index:i}}).filter(Boolean):[]}function ko(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.show_attribute&&!n.attribute}function So(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function Ao(e,t,n,i){let{buttons:r,card:a,subViews:o}=e,s=_o(n),l=s.filter(f=>we(i,f.visibility??f.conditions,f.entity)),d=new Set(l.map(f=>f.index));for(let[f,g]of o)d.has(f)||(g.element.remove(),o.delete(f));let p=null;for(let f of l){let g=o.get(f.index);if(!g){let P=be("button","sub"),y=be("span","sub-icon"),N=be("span","sub-label"),w=be("span","sub-alert");P.append(y,N,w),g={element:P,icon:y,label:N,badge:w},o.set(f.index,g)}let{element:b,icon:h,label:x,badge:k}=g;b.dataset.position=String(f.index+1),b.dataset.pinIndex=String(f.index+1),(b.previousElementSibling!==p||b.parentNode!==r)&&r.insertBefore(b,p?p.nextElementSibling:r.firstElementChild),p=b;let S=i.states?.[f.entity],E=f.type==="switch",M=f.name??S?.attributes?.friendly_name??f.entity??"",C=[];(f.show_name===!0||f.name&&f.show_name!==!1)&&C.push(M),(f.show_state||f.attribute||f.show_attribute)&&C.push(Ie(i,f.entity,f.attribute).text);let L=C.join(" · ");Jt(x,L),x.hidden=!L||E,b.setAttribute("aria-label",[M,...C.filter(P=>P!==M)].filter(Boolean).join(" · ")),b.title=b.getAttribute("aria-label"),b.classList.toggle("switch",E),E?(b.setAttribute("role","switch"),b.setAttribute("aria-checked",["on","locked","open"].includes(S?.state)?"true":"false")):(b.removeAttribute("role"),b.removeAttribute("aria-checked")),h.hidden=f.show_icon===!1||E,h.hidden||Rn(h,i,f.entity,{icon:f.icon}),ze(b,{...f,color:f.color??n.color},i,f.entity);let c=de(i,n,f.entity?[f.entity]:[]);k.replaceChildren(...c?[c]:[]),Q(b,i,t.host,f.entity,So(f))}r.toggleAttribute("hidden",l.length===0);let u=n.controls==="measure",m=ko(n,s);r.classList.toggle("measure",u),r.classList.toggle("corner",m),a.classList.toggle("has-buttons",l.length>0),a.classList.toggle("has-corner",m&&l.length>0),a.classList.toggle("reserve-detail",u&&n.reserve_measure_detail===!0)}var Di={tap_action:{action:"more-info"}};function Ri(e,t,n){let i=vo(e),{card:r,surface:a,icon:o,title:s,value:l,number:d,unit:p,secondary:u,art:m,alert:f}=i,g=t.entity,b=n.states?.[g],h=t.name??b?.attributes?.friendly_name??g??"",x=Oe(n,t.secondary,g),k=x.text.trim()!=="",S=t.state==null?Ie(n,g,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},E=t.unit??S.unit,M=t.illustration||t.image,C=!1;if(M){let w=Rn(m,n,g,t);C=!!w&&(w.localName==="img"||!!w.querySelector("img"))}m.toggleAttribute("hidden",!C),o.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!M),o.hidden||(Rn(o,n,g,{icon:t.icon}),ze(o,t,n,g)),r.classList.toggle("no-icon",o.hidden),r.classList.toggle("illustrated",C),r.classList.toggle("auto",t.auto_height===!0),r.classList.toggle("no-hover",t.hover===!1),r.classList.toggle("multiline",t.multiline===!0),r.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),r.classList.toggle("center-value",t.center_value_without_secondary===!0&&!k&&!t.auto_height&&!C&&t.controls!=="measure"),r.style.setProperty("--dp-accent",$(t.color));let L=$(t.border_color,"");r.style.boxShadow=L?"inset 0 0 0 2px "+L:"",Jt(s,h),s.toggleAttribute("hidden",t.show_name===!1),s.title!==h&&(s.title=h),Jt(d,S.value),Jt(p,E),l.toggleAttribute("hidden",t.show_state===!1||S.value==="");let c=[S.value,E].filter(Boolean).join(" ");l.title!==c&&(l.title=c);let P=[h,c].filter(Boolean).join(" · ");l.ariaLabel!==P&&(l.ariaLabel=P),Q(l,n,e.host,g,Di),u.toggleAttribute("hidden",!k),wo(u,x.text,t.secondary_bold===!0),u.title!==x.text&&(u.title=x.text),u.toggleAttribute("disabled",!x.entity),u.style.pointerEvents=x.entity?"":"none",x.entity&&Q(u,n,e.host,x.entity,Di),a.ariaLabel!==h&&(a.ariaLabel=h),Q(a,n,e.host,g,t),Ao(i,e,t,n);let y=ce(t),N=de(n,t,y);f.classList.toggle("on-icon",!o.hidden),f.replaceChildren(...N?[N]:[]),xe(r,n,t,y)}function Zt(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,r=Date.parse(n.media_position_updated_at),a=e.state==="playing"&&Number.isFinite(r),o=Math.min(i??1/0,n.media_position+(a?Math.max(0,t-r)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:a&&(i===null||o<i)}}function Ze(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var wt=new WeakMap,Le={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},Gt=new Set(["off","standby"]),Hi=new Set(["switch","light","input_boolean","fan","remote"]),qi={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},Co=`
:host {display:block;min-width:0}
:host([hidden]),[hidden] {display:none!important}
* {box-sizing:border-box}
.carousel {container-type:inline-size;display:flex;align-items:center;gap:3px;height:52px;color:var(--primary-text-color);font-family:var(--signature-font-family,var(--ha-font-family-body,inherit))}
.rail {display:flex;gap:7px;min-width:0;flex:1;height:52px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;scroll-snap-type:x mandatory;overscroll-behavior-inline:contain}
.rail::-webkit-scrollbar {display:none}
.activity,.empty {height:52px;min-width:0;display:flex;gap:5px;align-items:center;padding:2px 6px;border-radius:var(--signature-card-border-radius,22px);background:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));border:1px solid var(--signature-card-border-color,color-mix(in srgb,var(--primary-text-color) 5%,transparent));box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0/.035)));scroll-snap-align:start}
.rail>.activity {flex:none;max-width:100%}
.empty {width:100%;padding-inline:14px;color:var(--secondary-text-color);font-size:13px}
button,input {font:inherit;color:inherit}
button {border:0;cursor:pointer;background:transparent;padding:0}
button:disabled,input:disabled {opacity:.42;cursor:default}
button:focus-visible,input:focus-visible,.rail:focus-visible {outline:2px solid var(--primary-color);outline-offset:-2px}
.main {flex:1;min-width:0;min-height:44px;display:flex;align-items:center;gap:6px;border-radius:12px;text-align:start}
.main:disabled {opacity:1;pointer-events:none}
.art {flex:0 0 clamp(28px,5.3cqi,45px);height:34px;position:relative;display:grid;place-items:center}
.copy {display:grid;align-content:center;min-width:0;gap:1px}
.name,.detail {display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.2}
.name {font-size:13px;font-weight:650}
.detail {font-size:11px;color:var(--secondary-text-color)}
.command,.step {flex:none;width:44px;height:44px;display:grid;place-items:center;border-radius:11px}
.command[aria-pressed=true],.command[data-mode=play_pause],.step {background:color-mix(in srgb,var(--primary-text-color) 7%,transparent)}
.volume {display:flex;align-items:center;gap:3px;flex:0 1 92px;min-width:74px}
.volume input {flex:1;min-width:44px;width:0;height:44px;margin:0;accent-color:var(--primary-color)}
.volume output {min-width:26px;text-align:end;font-size:11px;font-variant-numeric:tabular-nums}
.step {--mdc-icon-size:20px}
:host(:dir(rtl)) .step ha-icon {transform:scaleX(-1)}
.chips {height:56px;position:relative;box-sizing:border-box;padding:0 9px;gap:8px;border-radius:var(--signature-card-border-radius,22px);background:var(--signature-card-background,var(--ha-card-background,var(--card-background-color)))}
.chips .rail {display:flex;align-items:center;gap:8px;overflow:hidden;height:100%}
.chips .activity {height:36px;flex:none;max-width:180px;padding:0 10px 0 4px;box-shadow:none;border:0;border-radius:12px;background:var(--signature-control-background,var(--secondary-background-color))}
.chips .main {min-height:0}.chips .name {font-weight:500;font-size:14px}.chips .art {flex:0 0 32px;width:32px;height:32px}
.chips :is(.detail,.step,.command,.volume){display:none}
.chip-link {position:absolute;inset:0;z-index:1;width:100%;border-radius:inherit}
.chip-tail {display:flex;align-items:center;gap:8px;--mdc-icon-size:20px}
.chip-count {display:grid;place-items:center;min-width:36px;height:36px;border-radius:12px;background:var(--signature-control-background,var(--secondary-background-color))}
@media(pointer:coarse){.step {display:none}}
`;function Xt(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function $e(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function Eo(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(Hi.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&$e(t,Le.volume)?"volume":["tv","projector"].includes(i)&&$e(t,Le.turn_on|Le.turn_off)?"power":$e(t,Le.play|Le.pause)?"play_pause":$e(t,Le.volume)?"volume":$e(t,Le.turn_on|Le.turn_off)?"power":"none"}function Ui(e,t,n){if(!Xt(t))return;let i=e.entity.split(".")[0],r=Gt.has(t.state);if(n==="power"){let a=r?"turn_on":"turn_off";if(Hi.has(i)||i==="media_player"&&$e(t,Le[a]))return i+"."+a}if(i==="media_player"){if(n==="volume"&&$e(t,Le.volume))return"media_player.volume_set";if(n==="play_pause"){let a=t.state==="playing"||t.state==="buffering";if($e(t,a?Le.pause:Le.play))return a?"media_player.media_pause":"media_player.media_play"}}}function $i(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!Xt(t)||Gt.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:Zt(t)}function zo(e,t,n,i,r=$i(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return Oe(e,t.secondary,t.entity).text;if(!Xt(n))return ke(e,t.entity);let a=n.attributes;return i==="volume"&&a.source?a.source:t.entity.startsWith("media_player.")&&!Gt.has(n.state)&&a.media_title?r?a.media_title+" · "+Ze(r.position):a.media_title:ke(e,t.entity)}function Ki(e){let{hass:t,item:n,entity:i,mode:r}=e.current,a=$i(n,i,r);e.ticking=!!a?.ticking;let o=zo(t,n,i,r,a);e.detail.textContent!==o&&(e.detail.textContent=o),e.main.title=[e.name.textContent,o].filter(Boolean).join(" · ")}function Ji(e){let t=!document.hidden&&Array.from(e.rows.values()).some(n=>n.ticking);t&&!e.clock?e.clock=setInterval(e.tick,1e3):!t&&e.clock&&(clearInterval(e.clock),e.clock=void 0)}function Bi(e,t){let{current:n,host:i}=e,r=Ui(n.item,n.entity,n.mode);if(!r)return;let a={action:"perform-action",perform_action:r,target:{entity_id:n.item.entity}};r.endsWith(".volume_set")&&(a.data={volume_level:t/100}),Se(n.hass,i,n.item.entity,a,t==null?e.command:e.input)}function Mo(e){let t=_("article","activity"),n=_("button","main"),i=_("span","art"),r=_("span","copy"),a=_("span","name"),o=_("span","detail");r.append(a,o),n.append(i,r);let s=_("button","command"),l=ue("mdi:power");s.append(l);let d=_("label","volume"),p=_("input","level"),u=_("output","percentage");p.type="range",p.min=0,p.max=100,p.step=1,u.setAttribute("aria-hidden","true"),d.append(p,u),t.append(n,s,d);let m={el:t,host:e,main:n,art:i,name:a,detail:o,command:s,glyph:l,volume:d,input:p,output:u};s.addEventListener("click",()=>Bi(m)),p.addEventListener("pointerdown",()=>{clearTimeout(m.reconcile),m.dragging=!0});for(let f of["pointerup","pointercancel","lostpointercapture","blur"])p.addEventListener(f,()=>{m.dragging=!1});return p.addEventListener("input",()=>{u.textContent=p.value+" %"}),p.addEventListener("change",()=>{Bi(m,Number(p.value)),clearTimeout(m.reconcile),m.reconcile=setTimeout(()=>{!m.dragging&&m.el.isConnected&&m.serverLevel!=null&&(p.value=String(m.serverLevel),u.textContent=m.serverLevel+" %")},2e3)}),m}function Lo(e,t,n,i,r){let a=e.current?.hass,o=e.policyParent!==n||e.policyItem!==t;if(!o&&a&&a.connection===i.connection&&a.locale===i.locale&&a.themes===i.themes&&a.entities===i.entities&&a.config===i.config&&a.localize===i.localize&&a.language===i.language&&e.ids.every(g=>a.states?.[g]===i.states?.[g])&&e.alertSensors.every(g=>a.states?.[g]===i.states?.[g]))return;let s=i.states?.[t.entity],l=Eo(t,s);e.current={hass:i,item:t,entity:s,mode:l};let d=t.name??s?.attributes?.friendly_name??t.entity;e.el.setAttribute("aria-label",d),e.name.textContent=d,Ki(e);let p=g=>g==null||g==="none"||g.action==="none";e.main.disabled=t.tap_action!=null&&p(t.tap_action)&&p(t.hold_action)&&p(t.double_tap_action),Q(e.main,i,e.host,t.entity,t);let u=JSON.stringify([t.entity,t.illustration||t.image,t.icon,s?.attributes?.entity_picture,s?.attributes?.icon,i.themes?.darkMode,!!s]);if(e.artKey!==u){let g=Te(i,t.entity,t);e.artwork?e.artwork.replaceWith(g):e.art.append(g),e.artwork=g,e.artKey=u}else e.artwork.localName==="ha-state-icon"&&(e.artwork.hass=i,e.artwork.stateObj=s);o&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:xt(n.alert_manager,t.alert_manager)},e.alertSensors=Wt(e.policy),e.ids=ce(t));let m=e.alertSensors.map(g=>i.states?.[g]);if(o||e.lang!==r||m.some((g,b)=>e.sources[b]!==g)){let g=de(i,e.policy,e.ids);e.badge?.remove(),g&&e.art.append(g),e.badge=g,e.sources=m,e.lang=r,xe(e.el,i,e.policy,e.ids)}let f=Ui(t,s,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let g=["playing","buffering"].includes(s?.state),b=Xt(s)&&!Gt.has(s.state);e.glyph.icon=l==="power"?"mdi:power":g?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!f;let h=l==="power"?r[b?5:4]:r[g?7:6];e.command.title=h+" · "+d,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(b)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let g=s?.attributes?.volume_level,b=typeof g=="number"&&Number.isFinite(g),h=b?Math.round(Math.max(0,Math.min(1,g))*100):null;e.input.disabled=!f||!b,e.input.setAttribute("aria-label",r[8]+" · "+d);let x=h!==e.serverLevel;e.serverLevel=h,!e.dragging&&x&&(e.input.value=String(h??0),e.output.textContent=b?h+" %":"—")}}function No(e,t){e.hidden=!t,e.textContent=t?"+"+t:""}function qn(e){let{rail:t,prev:n,next:i}=e;if(e.chips){let o=[...t.children],s=o.map(f=>f.getBoundingClientRect().width),l=s.reduce((f,g)=>f+g,0)+Math.max(0,s.length-1)*8,d=e.frame.clientWidth-18-28,p=l>d?Math.max(36,e.count.offsetWidth)+8:0,u=0,m=0;s.forEach((f,g)=>{u+=f+(g?8:0);let b=u>d-p;o[g].style.visibility=b?"hidden":"",b&&m++}),No(e.count,m),n.hidden=i.hidden=!0;return}let r=t.scrollWidth>t.clientWidth+1;n.hidden=i.hidden=!r;let a=Math.abs(t.scrollLeft);n.disabled=a<=1,i.disabled=a>=t.scrollWidth-t.clientWidth-1}function Vi(e,t){let{rail:n}=e,i=getComputedStyle(n).direction==="rtl",r=n.getBoundingClientRect(),a=Array.from(n.children,s=>{let l=s.getBoundingClientRect();return i?r.right-l.right:l.left-r.left}),o=t>0?a.find(s=>s>1):a.findLast(s=>s<-1);n.scrollBy({left:(o??t*n.scrollWidth)*(i?-1:1),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function Po(e){let t=document.createElement("style");t.textContent=Co;let n=_("div","carousel"),i=_("div","rail");i.tabIndex=0,i.setAttribute("role","region");let r=_("button","step"),a=_("button","step"),o=_("div","empty");r.append(ue("mdi:chevron-left")),a.append(ue("mdi:chevron-right")),r.hidden=a.hidden=!0,n.append(r,i,a,o);let s=_("span","chip-tail",n),l=_("span","chip-count",s);s.append(ue("mdi:chevron-right"));let d=_("button","chip-link",n);e.replaceChildren(t,n);let p={root:e,frame:n,rail:i,prev:r,next:a,empty:o,tail:s,count:l,link:d,rows:new Map,subscriptions:new Map};return r.addEventListener("click",()=>Vi(p,-1)),a.addEventListener("click",()=>Vi(p,1)),i.addEventListener("scroll",()=>qn(p),{passive:!0}),p.tick=()=>{if(!document.hidden)for(let u of p.rows.values())u.ticking&&Ki(u);Ji(p)},document.addEventListener("visibilitychange",p.tick),p.observer=new ResizeObserver(()=>qn(p)),p.observer.observe(i),wt.set(e,p),p}function Zi(e){for(let t of e.subscriptions.values())t.disposed=!0,t.stop?.();e.subscriptions.clear()}function To(e,t,n){if(e.config===t&&e.connection===n.connection)return;e.connection!==n.connection&&Zi(e);let i=new Map;e.itemRules=new WeakMap,e.config=t,e.connection=n.connection;function r(){e.refreshPending||(e.refreshPending=!0,queueMicrotask(()=>{e.refreshPending=!1,wt.get(e.root)===e&&Bn(e.root,e.config,e.hass)}))}function a(o,s,l){if(!o||o.enabled===!1)return;let d=o.condition==="screen"&&typeof o.media_query=="string",p=nt(o)&&n.connection?.subscribeMessage;if(!d&&!p){Array.isArray(o.conditions)&&o.conditions.forEach(b=>a(b,s,l));return}let u=d?o:it(o,s.entity),m=JSON.stringify(u),f=i.get(m)??e.subscriptions.get(m),g=f??{};if(i.set(m,g),l.set(o,g),!f)if(d){let b=matchMedia(o.media_query);b.addEventListener("change",r),g.stop=()=>b.removeEventListener("change",r)}else n.connection.subscribeMessage(b=>{if(g.disposed)return;let h=typeof b.result=="boolean"?b.result:void 0;g.result!==h&&(g.result=h,r())},{type:"subscribe_condition",condition:u}).then(b=>{if(g.disposed)return b();g.stop=b}).catch(()=>{})}for(let o of t.items??[])if(Array.isArray(o?.visibility)){let s=new Map;e.itemRules.set(o,s),o.visibility.forEach(l=>a(l,o,s))}for(let[o,s]of e.subscriptions)i.has(o)||(s.disposed=!0,s.stop?.());e.subscriptions=i}function Gi(e){let t=wt.get(e);if(t){wt.delete(e),Zi(t),t.observer.disconnect(),document.removeEventListener("visibilitychange",t.tick),clearInterval(t.clock);for(let n of t.rows.values())clearTimeout(n.reconcile);Pe(t,!0)}}function Bn(e,t,n){let i=wt.get(e)??Po(e);i.hass=n,To(i,t,n);let r=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],a=qi[r]??qi.en;i.prev.setAttribute("aria-label",a[2]),i.next.setAttribute("aria-label",a[3]),i.rail.setAttribute("aria-label",t.name??a[0]),i.chips=t.presentation==="chips",i.frame.classList.toggle("chips",i.chips),i.link.hidden=i.tail.hidden=!i.chips,i.rail.inert=i.chips,i.chips&&(i.link.setAttribute("aria-label",t.name||a[0]),Q(i.link,n,e.host,t.entity,t));let o=new Map;for(let[d,p]of(t.items??[]).entries())typeof p?.entity=="string"&&we(n,p.visibility,p.entity,u=>i.itemRules.get(p)?.get(u)?.result)&&o.set(d,p);for(let[d,p]of i.rows)o.has(d)||(clearTimeout(p.reconcile),i.observer.unobserve(p.el),p.el.remove(),i.rows.delete(d));let s=null;for(let[d,p]of o){let u=i.rows.get(d);u||(u=Mo(e.host),u.el.dataset.pinIndex=String(d+1),i.rows.set(d,u),i.observer.observe(u.el),i.rail.insertBefore(u.el,s?s.nextElementSibling:i.rail.firstElementChild)),i.chips||(u.el.style.visibility=""),Lo(u,p,t,n,a),s=u.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=a[1];let l=!o.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;Pe(i,!l),qn(i),Ji(i)}var Xi=new WeakMap,jo=new Set(["tap_action","hold_action","double_tap_action","visibility","alert_manager","pin","signature_pin","reactions","signature_reactions"]),Io=e=>typeof e=="string"&&/{[{%#]/.test(e);function Yi(e){let t=[];function n(i,r,a){if(Io(i))t.push({path:r,template:i,entity:a});else if(i&&typeof i=="object"){let o=e.layout==="flow"&&r.at(-2)==="slots"?i.primary:null,s=typeof o=="string"&&o.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],l=i.entity||s||a;for(let[d,p]of Object.entries(i))d!=="entity"&&!jo.has(d)&&n(p,[...r,d],l)}}return n(e,[],e.entity),t}function Oo(e,t,n){let i=Xi.get(e);i||Xi.set(e,i=new Map);let r=JSON.stringify([t.template,t.entity||""]),a=i.get(r);if(!a){a={listeners:new Set,value:""},i.set(r,a);let o={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(o.variables={entity:t.entity,config:{entity:t.entity}}),a.subscription=Promise.resolve().then(()=>e.subscribeMessage(s=>{let l=s.error?"":s.result??"";if(l!==a.value){a.value=l;for(let d of a.listeners)d(l)}},o)).catch(()=>{})}return a.listeners.add(n),n(a.value),()=>{a.listeners.delete(n),a.listeners.size||(i.delete(r),a.subscription.then(o=>o?.()).catch(()=>{}))}}function Qi(e,t,n,i){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),a=[];for(let o of t){let s=o.path.slice(0,-1).reduce((u,m)=>u[m],r),l=o.path.at(-1),d=[...new Set(Array.from(o.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),u=>u[1]||u[2]))],p=l==="secondary"&&d.length===1;s[l]=p?{text:"",entity:d[0]}:"",n?.subscribeMessage&&a.push(Oo(n,o,u=>{(p?s[l].text:s[l])!==u&&(s[l]=p?{text:u,entity:d[0]}:u,i())}))}return{config:r,dispose(){for(let o of a)o()}}}var er=new WeakMap;function Yt(e,t,n,i=Date.now()){let r=[...new Set(t)].sort();if(!r.length||r.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let a;try{a=_e(i,n)}catch{return Promise.resolve(null)}let o=e.connection||e,s=er.get(o);s||er.set(o,s=new Map);let l=JSON.stringify([e.user?.id,n,a,r]),d=s.get(l);if(d&&(d.pending||i-d.at<6e4))return d.promise;s.size>=128&&s.delete(s.keys().next().value);let p={at:i,pending:!0},u={type:"recorder/statistics_during_period",start_time:new Date(a).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:r,period:"5minute",types:["change"]};return p.promise=Promise.resolve().then(()=>e.callWS(u)).then(m=>{let f=new Map;for(let g of r){let b=null;for(let h of Array.isArray(m?.[g])?m[g]:[]){let x=new Date(h.start).getTime();x>=a&&x<i&&Number.isFinite(h.change)&&(b=(b??0)+h.change)}f.set(g,b)}return f}).catch(()=>null).finally(()=>{p.pending=!1}),s.set(l,p),p.promise}function Vn(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function ot(e){if(!e)return null;let t=Vn(e.statistic_ids),n=Vn(e.subtract_statistic_ids??[]),i=Vn(e.part_statistic_ids??[]),r=e.operation??"sum",a=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(a)||a<=0||n.some(s=>t.includes(s))||!["sum","remaining_percentage"].includes(r)||(r==="remaining_percentage"?!i.length||i.some(s=>!t.includes(s)):i.length))return null;let o=[...new Set([...t,...n,...i])];return o.length>16?null:{total:t,subtract:n,part:i,operation:r,ids:o,factor:e.negate===!0?-a:a}}function Hn(e,t){if(!e||!t||e.ids.some(a=>!Number.isFinite(t.get(a))))return null;let n=a=>a.reduce((o,s)=>o+t.get(s),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let r=i*e.factor;return Number.isFinite(r)?r:null}var tr=`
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
${rt}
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
.room .commands .sub .glyph {height:36px;width:36px;max-width:100%;border-radius:50%}
.room .commands .sub:has(.caption[hidden]) .glyph {--mdc-icon-size:20px}
.room .commands .command .glyph {height:24px;width:24px}
.room .metrics.in-header {grid-row:1;align-self:start;justify-self:end}
.room .header.with-metrics {padding-right:clamp(48px,24cqw,110px)}
.room .body>.detail {grid-row:3;grid-column:1/-1}
.panel {min-height:118px;padding:10px 12px;gap:3px}
.panel .body {min-height:0}
.panel .metrics {align-self:center}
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
`;var _t=new WeakMap,Ge={action:"more-info"},qe={action:"none"},kt=e=>e===!0||e==="true",Fo=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),Qt=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function ir(e,t,n){if(t=String(t??""),!(e._value===t&&e._bold===n)){if(e._value=t,e._bold=n,!n){q(e,t);return}e.replaceChildren(...t.split(/\*\*(.+?)\*\*/g).map((i,r)=>{if(!(r%2))return document.createTextNode(i);let a=_("strong");return a.textContent=i,a}))}}function lt(e,t,n,i,r){let a=i?.tap_action??r;e.disabled=(!a||a.action==="none")&&!i?.hold_action&&!i?.double_tap_action,Q(e,t.hass,t.root.host,n,{...i,tap_action:a||qe})}function St(e){let t=e.sub_button||{},n=e.sub_buttons??(Array.isArray(t)?t:[...t.main||[],...t.bottom||[]]);return Array.isArray(n)?n.flatMap(r=>Array.isArray(r?.buttons)?r.buttons:[r]).map((r,a)=>{let o=typeof r=="string"?{entity:r}:r;if(!o||typeof o!="object")return null;let s=e.sub_button_styles?.[o.css_class]??e.sub_button_styles?.[a+1];return{...o,...s,entity:o.entity||e.entity,index:a+1}}).filter(Boolean):[]}function Ke(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var en={temperature_entity:"room-temperature",humidity_entity:"room-humidity"},Wo=Object.keys(en);function tn(e){return Wo.find(t=>Ke(e,en[t]))}function Un(e,t){return Object.hasOwn(e,t)?e[t]||void 0:St(e).find(n=>Ke(n,en[t]))?.entity}function Do(e,t){let n=St(e),i=n.filter(u=>we(t,u.visibility??u.conditions,u.entity)),r=e.room_mode==="illustrated"||!e.room_mode&&!!(e.illustration||e.image);function a(u){let m=en[u],f=i.find(b=>Ke(b,m));if(!f&&n.some(b=>Ke(b,m)))return null;let g=Object.hasOwn(e,u)?e[u]:f?.entity;return g&&f?.show_state!==!1?{...f,entity:g,label:"",cls:m}:null}let o=a("temperature_entity"),s=r?null:a("humidity_entity"),l=Object.hasOwn(e,"temperature_entity")||n.some(u=>Ke(u,"room-temperature")),p=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:r,metrics:p?[p]:[o,s].filter(Boolean),buttons:i.filter(u=>!tn(u))}}function Ro(e,t){let n=e.primary_enabled==null||kt(e.primary_enabled),i=[];if(n&&e.show_state!==!1&&(e.entity||e.state!=null||e.statistics)){let r=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.variant==="heading"&&!e.title||e.title&&e.title!==r);i.push({...e,label:a?r:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[r,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||kt(a.enabled))&&we(t,a.visibility,a.entity)&&i.push({...a,label:a.name,slot:r+2}),i.filter(o=>!o.primary).length===2)break;return i}function rr(e,t){let n=e.states[t.entity],i=n?.attributes||{},r=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,a=t.state??(r&&(i.media_title||i.app_name)||ke(e,t.entity)),o=[r&&(i.media_artist||i.media_series_title),i.source,Oe(e,t.secondary,t.entity).text],s=new Set([String(a).trim().toLowerCase()]),l=o.flatMap(d=>d?String(d).split("·"):[]).map(d=>d.trim()).filter(d=>{let p=d.toLowerCase();return!d||s.has(p)?!1:(s.add(p),!0)}).join(" · ");return{active:!!r,title:a,detail:l}}function $n(e,t,n,i){let r=t.states[n],a=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,r?.attributes?.icon,r?.attributes?.entity_picture]);a!==e._artKey&&(e._artKey=a,e.replaceChildren(Te(t,n,i))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=r)}function qo(e){let t=_("style");t.textContent=tr;let n=_("ha-card"),i=_("button","surface",n),r=_("div","body",n),a=_("div","header",r),o=_("div","glyph",a),s=_("div","name",a),l=_("div","metrics",r),d=_("button","detail",r),p=_("div","art",r),u=_("div","art-inner",p),m=_("button","art-trigger",p),f=_("div","badges",a),g=_("div","alert",r),b=_("div","footer",n),h=_("div","commands",b),x=_("div","native",b),k=_("div","progress",n),S=_("span","elapsed",k),E=_("progress","",k),M=_("span","total",k),C={root:e,card:n,surface:i,body:r,header:a,glyph:o,name:s,metrics:l,detail:d,artwork:p,artInner:u,artButton:m,badges:f,alert:g,footer:b,commands:h,native:x,progress:k,elapsed:S,bar:E,total:M,rows:new Map,subs:new Map};return e.replaceChildren(t,n),_t.set(e,C),C}function ar(e,t,n,i){let r=_t.get(e);(!r||r.card.parentNode!==e)&&(nn(e),r=qo(e)),r.config=t,r.hass=n;let a=r.card;a.className=i,a.classList.toggle("multiline",!!t.multiline),a.classList.toggle("no-hover",t.hover===!1||t.room_hover===!1),a.style.setProperty("--accent",$(t.color));let o=$(t.border_color,"");a.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";kt(t.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),a.style.setProperty("--base-background",s||"var(--surface)"),a.style.backgroundColor="var(--base-background)";let l=ce(t),d=de(n,t,l);return r.alert.replaceChildren(...d?[d]:[]),r.badges.classList.toggle("with-alert",!!d),xe(a,n,t,l),lt(r.surface,r,t.entity,t,Qt(t.entity)?Ge:qe),r.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),r}function or(e,t,n){let{config:i,hass:r}=e;q(e.name,t),e.glyph.hidden=!n,n&&($n(e.glyph,r,i.entity,{icon:i.icon}),ze(e.glyph,i,r,i.entity)),e.header.hidden=!t&&!n&&e.badges.hidden}function sr(e,t,n){let{hass:i,config:r}=e;if(n){$n(e.artInner,i,r.entity,t);let s=e.artInner.firstChild;n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let a=F(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",a>0&&a<=1?a:1);let o=n?e.body:e.header;return e.badges.parentNode!==o&&o.append(e.badges),!!n}function Bo(e){let t=_("div","metric"),n=_("div","label",t),i=_("button","value",t),r=_("span","metric-icon",i),a=e.cls==="room-temperature"?_("span","temperature-reading",i):i,o=_("span","number",a),s=_("span","unit",a),l=_("button","detail",t),d=_("div","inline-commands",t);return{el:t,label:n,value:i,glyph:r,number:o,unit:s,detail:l,inline:d}}function Vo(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function nr(e,t,n){let i=Math.max(0,Math.min(6,Math.trunc(F(t.decimals)??2)));return{value:n===null?"—":new Intl.NumberFormat(e.locale?.language||e.language,{minimumFractionDigits:i,maximumFractionDigits:i}).format(n),unit:n===null?"":t.unit||""}}function st(e,t,n,i){let{hass:r}=t,a;n.statistics?a=nr(r,n.statistics,Hn(ot(n.statistics),i)):a=n.state!=null?Vo(n.state,n.unit):Ie(r,n.entity,n.attribute);let o=n.unit??a.unit,s=o;if(n.cls==="room-temperature"){let p=a.text??n.state;o&&(s=typeof p=="string"&&p.startsWith(a.value)&&p.endsWith(o)?p.slice(a.value.length):" "+o),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(a.value))}q(e.number,a.value),q(e.unit,s);let l=n.tap_action??(Qt(n.entity)?Ge:qe);lt(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(Qt(n.entity)?Ge:qe)},l),e.value.setAttribute("aria-label",[n.label,a.value,o].filter(Boolean).join(" "));let d=Oe(r,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let p=nr(r,n.secondary_statistics,Hn(ot(n.secondary_statistics),e.secondaryValid?i:null));d.text=[p.value,p.unit].filter(Boolean).join(" ")}ir(e.detail,d.text,t.config.secondary_bold),e.detail.hidden=!d.text,lt(e.detail,t,d.entity||n.entity,{},d.entity?Ge:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function Kn(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),q(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(ue(n.icon))),ze(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,st(e,t,n,null);return}let r=ot(n.statistics),a=ot(n.secondary_statistics);if(!r){e.request=null,st(e,t,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...r.ids,...a?.ids||[]])];e.secondaryValid=!!a&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=e.secondaryValid?s:r.ids,d=Date.now(),p;try{p=_e(d,o)}catch{e.request=null,st(e,t,n,null);return}let u=JSON.stringify([i.user?.id,o,p,l]),m=i.connection||i;if((e.statisticsKey!==u||e.connection!==m)&&(e.statisticsKey=u,e.connection=m,e.changes=null),document.hidden){st(e,t,n,e.changes);return}let f=Yt(i,l,o,d);e.request!==f&&(e.request=f,f.then(g=>{if(!(e.request!==f||!e.el.isConnected||_t.get(t.root)!==t)){if(_e(Date.now(),o)!==p){Kn(e,t,e.item);return}e.changes=g,st(e,t,e.item,g)}})),st(e,t,n,e.changes)}function Ho(e){let t=[...e.rows.values()].some(n=>ot(n.item?.statistics));t!==!!e.refreshStatistics&&(t?(e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!document.hidden){for(let n of e.rows.values())n.item.statistics&&Kn(n,e,n.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics),document.hidden||(e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10))):lr(e))}function lr(e){clearTimeout(e.statisticsTimer),e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function cr(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function dr(e,t){let n=new Set;t.forEach((i,r)=>{let a=i.slot??i.cls??r;n.add(a);let o=e.rows.get(a);o||e.rows.set(a,o=Bo(i)),cr(e.metrics,o.el,r),Kn(o,e,i)});for(let[i,r]of e.rows)n.has(i)||(r.request=null,r.el.remove(),e.rows.delete(i));Ho(e),e.metrics.hidden=t.length===0}function Uo(e,t){let n=t.sub_button_type==="select"||t.type==="select";if(n)return{...Ue(e.root.host),selector:n};let i=_("button","sub"),r=_("span","glyph",i),a=_("span","caption",i);return{el:i,glyph:r,caption:a,selector:!1}}function $o(e,t,n){let{hass:i}=t,r=e.el,a=i.states[n.entity],o=n.name??a?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,r.dataset.classes=n.css_class||"",r.dataset.pinIndex=n.index,r.setAttribute("aria-label",o||"Commande"),r.title=o,e.selector){e.update(i,n.entity,o,s,n),r.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!a&&!Fo(a.state):kt(n.active),d=n.type==="badge"||Ke(n,"room-status"),p=n.type==="switch"?"switch":"button";r.className=["sub",n.type||"",l?"active":""].join(" "),r.classList.toggle("flat",n.show_background===!1),r.setAttribute("role",p),p==="switch"?r.setAttribute("aria-checked",String(l)):r.removeAttribute("aria-checked");let u=[];!d&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&u.push(o),!d&&(n.show_state||n.show_attribute||n.attribute)&&u.push(ke(i,n.entity,n.attribute)),q(e.caption,u.join(" ")),e.caption.hidden=!u.length,e.glyph.hidden=n.show_icon===!1,$n(e.glyph,i,n.entity,{icon:n.icon});let m=t.config.room_auto_colors!==!1&&l&&a?.attributes?.rgb_color,f=Array.isArray(m)&&m.length===3&&m.every(Number.isFinite)?"rgb("+m.join(",")+")":void 0,g=n.color||f||(l?t.config.color:"var(--secondary-text-color)");r.style.setProperty("--accent",$(g)),ze(e.glyph,{...n,color:g,show_background:!d&&n.show_background!==!1},i,n.entity);let b=$(n.icon_outline_color,"");e.glyph.style.webkitTextStroke=b?"1.5px "+b:"";let h=p==="switch"?{action:"toggle"}:Qt(n.entity)?Ge:qe;lt(r,t,n.entity,n,h),s&&(r.disabled=!0),r.dataset.disabled=String(s),s&&Q(r,i,t.root.host,n.entity,{tap_action:qe,hold_action:qe,double_tap_action:qe})}function ur(e,t,n){let i=new Set,r=new Map;for(let a of t){let o=n(a,r);if(!o)continue;let s=a.index;i.add(s);let l=e.subs.get(s),d=a.sub_button_type==="select"||a.type==="select";(!l||l.selector!==d)&&(l?.el.remove(),l=Uo(e,a),e.subs.set(s,l));let p=r.get(o)||0;cr(o,l.el,p),$o(l,e,a),r.set(o,p+1)}for(let[a,o]of e.subs)i.has(a)||(o.el.remove(),e.subs.delete(a));return e.commands.hidden=!r.get(e.commands),e.badges.hidden=!r.get(e.badges),r}function pr(e,t){let n=e.config,i=t?JSON.stringify([n.entity,n.hide]):"";e.controlKey!==i&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=i,t&&(e.nativeControls=Bt(e.native,{entity:n.entity,controls:"media",hide:n.hide},e.root.host))),e.nativeControls?.update(e.hass),t||(e.native.hidden=!0)}function Jn(e,t){let n=e.config,r=t&&n.media_layout==="aligned"&&n.media_progress===!0&&rr(e.hass,n).active?Zt(e.hass.states[n.entity]):null,a=r?.duration!=null?r:null,o=t?null:F(n.progress?.value);e.progress.hidden=!a&&o===null,e.elapsed.hidden=e.total.hidden=!a,a?(q(e.elapsed,Ze(a.position)),q(e.total,Ze(a.duration)),e.bar.max=Math.max(1,a.duration),e.bar.value=a.position,e.bar.setAttribute("aria-label",Ze(a.position)+" / "+Ze(a.duration))):o!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,o)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=$(n.progress?.color,"var(--accent)"),a?.ticking&&!e.tick?e.tick=setInterval(()=>{e.root.host.isConnected?Jn(e,!0):(clearInterval(e.tick),e.tick=null)},1e3):!a?.ticking&&e.tick&&(clearInterval(e.tick),e.tick=null)}function mr(e,t,n){let i=ar(e,t,n,"room"),r=Do(t,n),a=Math.max(1,Math.min(6,Math.round(F(t.room_control_columns)??4)));i.card.style.setProperty("--columns",a),i.card.classList.toggle("illustrated",r.illustrated),i.card.classList.toggle("state-value",kt(t.room_state_as_value)),sr(i,t,r.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0;let o=$(t.icon_border_color,"");i.artInner.style.boxShadow=o?"inset 0 0 0 2px "+o:"",dr(i,r.metrics);let s=Oe(n,t.secondary,t.entity);ir(i.detail,s.text,t.secondary_bold),i.detail.hidden=!s.text,lt(i.detail,i,s.entity,{},s.entity?Ge:qe);let l=t.room_measures_position==="header"&&!r.illustrated&&!s.text&&!r.metrics.some(m=>m.cls==="state");i.metrics.classList.toggle("in-header",l),i.header.classList.toggle("with-metrics",l);let d=ur(i,r.buttons,m=>m.type==="badge"||Ke(m,"room-status")?i.badges:i.commands),p=Math.ceil((d.get(i.commands)||0)/a),u=Math.max(0,p-(l?2:1))*48;i.card.style.minHeight=r.illustrated?"calc(max(148px,var(--art) + 68px) + "+u+"px)":(s.text?180:156)+u+"px",i.footer.classList.toggle("divider",t.room_show_divider!==!1),i.footer.hidden=i.commands.hidden,or(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!r.illustrated&&t.show_icon!==!1),pr(i,!1),Jn(i,!1)}function fr(e,t,n){let i=ar(e,t,n,"panel"),r=t.entity?.startsWith("media_player."),a=!r&&["heading","strip"].includes(t.variant)?t.variant:"classic";i.card.classList.add(a),i.card.style.minHeight="",i.card.classList.toggle("media",!!r),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=t,s;if(r){let f=["expanded","aligned"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(f);let g=rr(n,t),b=n.states[t.entity]?.attributes.entity_picture,h=f==="classic"||g.active;h?f==="expanded"&&(o={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}}):o={...t,icon:"mdi:speaker",illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!1}};let x=h&&o.illustration?.media_artwork===!0&&typeof b=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(b)&&!/[\x00-\x1f\x7f]/.test(b)?b:"";i.card.classList.toggle("art-tint",!!x),i.card.style.setProperty("--media-image",x?"url("+JSON.stringify(x)+")":"none"),s=[{entity:t.entity,state:g.title,secondary:g.detail,tap_action:t.value_tap_action,slot:1}]}else s=Ro(t,n);let l=!!(o.illustration||o.image);sr(i,o,a!=="strip"&&l),i.artButton.hidden=!0,dr(i,s);let d=St(t).filter(f=>we(n,f.visibility??f.conditions,f.entity)),p=r&&d.find(f=>Ke(f,"signature-media-open"));p&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=p.index,i.artButton.setAttribute("aria-label",p.name||"Détails"),lt(i.artButton,i,p.entity,p,Ge)):delete i.artButton.dataset.pinIndex,ur(i,d,(f,g)=>f===p&&!i.artwork.hidden?null:f.type==="badge"?i.badges:a==="strip"&&f.column?i.rows.get(Number(f.column))?.inline:(g.get(i.commands)||0)<3?i.commands:null);let u=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",m=a==="classic"||a==="heading"&&!s.some(f=>f.primary);or(i,t.title||(m?u:""),!1),pr(i,r),Jn(i,r),i.footer.hidden=i.commands.hidden&&i.native.hidden}function nn(e){let t=_t.get(e);if(t){_t.delete(e),lr(t);for(let n of t.rows.values())n.request=null;clearInterval(t.tick),t.nativeControls?.dispose()}}var hr=new WeakMap;function Je(e,t){hr.set(e,t),JSON.stringify(e.data)!==JSON.stringify(t)&&(e.data=structuredClone(t))}function ct(e){return hr.get(e)??{}}var dt={tiles:["compact","square","room","panel"],activities:["activities"],structure:["header","navigation"],weather:["weather","wind_rose"],flow:["flow","energy_balance","daily_history"]},Gn=e=>Object.keys(dt).find(t=>dt[t].includes(e))??"tiles",At=e=>e?.layout??"compact";function Xn(e){let t=At(e);return["compact","panel"].includes(t)&&["hue","irrigation"].includes(e?.preset)?e.preset:t}var Zn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function gr(e){let t=At(e);if(!e||!Object.values(dt).some(n=>n.includes(t)))throw Error("Signature Cards: unknown layout.");if(e.preset&&!["hue","irrigation"].includes(e.preset))throw Error("Signature Cards: unknown equipment preset.");if(e.preset&&!["compact","panel"].includes(t))throw Error("Signature Cards: equipment presets use compact or panel.");if(e.entity&&!Zn(e.entity))throw Error("Signature Cards: invalid entity.");if(e.styles!=null&&typeof e.styles!="string")throw Error("Signature Cards: styles must be CSS text.");if(e.range){let{entity:n,min:i,max:r,step:a=1,end_value:o}=e.range;if(t!=="compact"||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(n)||![i,r,a].every(Number.isFinite)||a<=0||i>=r||o!=null&&(!n.startsWith("input_text.")||typeof o!="string"||!o.length||!Number.isInteger((r-i)/a)))throw Error("Signature Cards: invalid range control.")}if(!e.preset){if((["square","daily_history"].includes(t)||t==="compact"&&e.state==null&&!e.name&&!e.commands_only)&&!Zn(e.entity))throw Error("Signature Cards: choose an entity.");if(t==="activities"&&(!Array.isArray(e.items)||e.items.some(n=>!Zn(n?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(t==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}}function br(e){let t=Xn(e);return t==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:t==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:t==="compact"&&!(e.commands_only||e.range||e.multiline||e.layout==="compact"&&Array.isArray(e.sub_buttons)&&e.sub_buttons.some(r=>/^bottom-/.test(r?.group_name??"")))||["activities","energy_balance"].includes(t)||t==="weather"&&(e.presentation??"strip")==="strip"?1:"auto",min_columns:t==="activities"?4:3,min_rows:1}}var yr={family:["Famille","Family"],preset:["Préréglage","Preset"],path:["Destination (vue ou #popup)","Destination (view or #popup)"],variant:["Style","Style"],room_mode:["Disposition","Arrangement"],room_control_columns:["Colonnes de commandes","Control columns"],temperature_entity:["Température","Temperature"],humidity_entity:["Humidité","Humidity"],media_layout:["Lecteur média","Media layout"],information:["Informations","Readings"],media_progress:["Progression de lecture","Playback progress"],footer_width:["Largeur de la barre (px)","Bar width (px)"],footer_bottom_offset:["Marge inférieure (px)","Bottom offset (px)"],mobile_margin:["Marge mobile (px)","Mobile margin (px)"],mode:["Mode éclairage","Light mode"],role:["Vue arrosage","Irrigation view"],calendar:["Calendrier","Calendar"],stations:["Stations","Stations"],popup:["Popup associée","Linked popup"],logging_entity:["Entité de journalisation","Logging entity"],logging_attribute:["Attribut du journal","Logging attribute"],selected:["Sélection","Selected"],palette:["Palette","Palette"],lights:["Lumières","Lights"],scenes:["Scènes","Scenes"],pin:["Protection par code PIN","PIN protection"],reactions:["Réactions","Reactions"],links:["Destinations","Destinations"],addLink:["Ajouter une destination","Add destination"],newLink:["Nouvelle destination","New destination"]},re=(e,t,n)=>[e,t,n],xr=[re("tiles","Tuiles et équipements","Tiles and equipment"),re("activities","Activités","Activities"),re("structure","Structure du dashboard","Dashboard structure"),re("weather","Météo","Weather"),re("flow","Flux et bilans","Flows and balances")],vr=[re("compact","Compact","Compact"),re("square","Carré","Square"),re("room","Pièce","Room"),re("panel","Panneau","Panel"),re("activities","Carrousel","Carousel"),re("header","En-tête","Header"),re("navigation","Barre de navigation","Navigation bar"),re("weather","Prévisions","Forecast"),re("wind_rose","Rose des vents","Wind rose"),re("daily_history","Historique journalier","Daily history"),re("flow","Schéma de flux","Flow diagram"),re("energy_balance","Bilan journalier","Daily balance")],wr=[re("default","Aucun","None"),re("hue","Éclairage Hue","Hue lighting"),re("irrigation","Arrosage","Irrigation")],ut=(...e)=>e.map(t=>Array.isArray(t)?re(...t):re(t,t,t)),_r={room_mode:ut(["classic","Classique","Classic"],["illustrated","Illustrée","Illustrated"]),media_layout:ut(["classic","Classique","Classic"],["aligned","Aligné","Aligned"],["expanded","Étendu","Expanded"]),mode:ut(["light","Lumière","Light"],["brightness","Luminosité","Brightness"],["scene","Scène","Scene"],["animation","Animation","Animation"],["popup","Groupe de lumières","Light group"]),role:ut(["next","Prochain départ","Next start"],["history","Historique","History"],["empty","État du calendrier","Calendar status"],["weekdays","Jours de la semaine","Weekdays"])};function kr(e){switch(e.preset||e.layout){case"room":return["room_mode","room_control_columns"];case"panel":return e.entity?.startsWith("media_player.")?e.media_layout==="aligned"?["media_layout","media_progress"]:["media_layout"]:[["variant",ut(["classic","Classique","Classic"],["heading","Titre","Heading"],["strip","Bandeau","Strip"])],"information"];case"header":return[["variant",ut(["page","Page","Page"],["section","Section","Section"])]];case"navigation":return["footer_width","footer_bottom_offset","mobile_margin"];case"irrigation":return e.role==="weekdays"?["role"]:["role","calendar","stations","popup","logging_entity","logging_attribute"];case"hue":return["mode",...e.mode==="popup"?["lights","scenes"]:e.mode==="scene"?["palette","selected"]:[]];default:return[]}}function pt(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,o=>o.charCodeAt(0)),r=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(r/2**(8*o))&255);let a=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let h=0;h<16;h++){let x=o+h*4;s[h]=i[x]<<24|i[x+1]<<16|i[x+2]<<8|i[x+3]}for(let h=16;h<64;h++){let x=s[h-15],k=s[h-2],S=a(x,7)^a(x,18)^x>>>3,E=a(k,17)^a(k,19)^k>>>10;s[h]=s[h-16]+S+s[h-7]+E>>>0}let[l,d,p,u,m,f,g,b]=n;for(let h=0;h<64;h++){let x=a(m,6)^a(m,11)^a(m,25),k=m&f^~m&g,S=b+x+k+t[h]+s[h]>>>0,E=a(l,2)^a(l,13)^a(l,22),M=l&d^l&p^d&p,C=E+M>>>0;b=g,g=f,f=m,m=u+S>>>0,u=p,p=d,d=l,l=S+C>>>0}[l,d,p,u,m,f,g,b].forEach((h,x)=>{n[x]=n[x]+h>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var Ko={en:{enabled:"Protect actions with a PIN",scope:"Protected actions",card:"Whole card",buttons:"Sub-buttons only",sub_buttons:"Sub-buttons (empty for all)",users:"Home Assistant accounts (empty for everyone)",code:"New PIN",save:"Save PIN",replace:"Replace PIN",present:"A PIN is configured.",missing:"Set a PIN to allow protected actions.",invalid:"Use digits only.",button:"Sub-button"},fr:{enabled:"Protéger les actions par un PIN",scope:"Actions à protéger",card:"Toute la carte",buttons:"Sous-boutons uniquement",sub_buttons:"Sous-boutons (vide pour tous)",users:"Comptes Home Assistant (vide pour tout le monde)",code:"Nouveau code PIN",save:"Enregistrer le code",replace:"Remplacer le code",present:"Un code PIN est défini.",missing:"Définissez un code pour autoriser les actions protégées.",invalid:"Utilisez uniquement des chiffres.",button:"Sous-bouton"}};function Jo(e,t){let n={...e&&typeof e=="object"?e:{},...t};return!n.code_hash&&/^[0-9]+$/.test(String(n.code??""))&&(n.code_hash=pt(String(n.code))),delete n.code,delete n.new_code,n}function Sr(e,t){let n=new Map(e.map(i=>[i.value,i]));for(let i of t)n.has(i)||n.set(i,{value:i,label:i});return[...n.values()]}var Ar=e=>Array.isArray(e)?e.map(String):[],Yn=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._input&&this._value?.code_hash!==t?.code_hash&&(this._input.value=""),this._value=t,this._render()}set cardConfig(t){this._cardConfig=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}disconnectedCallback(){this._input&&(this._input.value="")}_build(){let t=document.createElement("ha-form");t.computeLabel=d=>d.label,t.addEventListener("value-changed",d=>{if(d.stopPropagation(),d.target!==t)return;let p={},u=ct(t);for(let m of t.schema){let f=m.name,g=d.detail.value[f]??(m.selector.select?.multiple?[]:u[f]);JSON.stringify(g)!==JSON.stringify(u[f])&&(p[f]=g)}Object.keys(p).length&&this._emit(p)}),this._form=t;let n=document.createElement("label"),i=document.createElement("span"),r=document.createElement("input");r.type="password",r.autocomplete="new-password",r.inputMode="numeric",r.addEventListener("input",()=>this._updateCode()),n.append(i,r);let a=document.createElement("button");a.type="button",a.addEventListener("click",()=>{if(!/^[0-9]+$/.test(r.value))return;let d=pt(r.value);r.value="",this._emit({code_hash:d})});let o=document.createElement("span");o.setAttribute("role","status");let s=document.createElement("div");s.append(n,a,o);let l=document.createElement("style");l.textContent=":host{display:block}div{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:end}div[hidden]{display:none}label{display:grid;gap:4px}input,button{box-sizing:border-box;min-height:44px;border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;color:var(--primary-text-color);background:var(--secondary-background-color);font:inherit}input{width:100%}button{cursor:pointer}button:disabled{opacity:.55}span[role=status]{grid-column:1/-1;color:var(--secondary-text-color);font-size:.875em}",this.shadowRoot.append(l,t,s),Object.assign(this,{_controls:s,_input:r,_inputLabel:i,_save:a,_status:o})}_emit(t){this._value=Jo(this._value,t),this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._value},bubbles:!0,composed:!0}))}_loadUsers(){let t=this._hass,n=t.user?.id;if(this._connection===t.connection&&this._user===n&&this._admin===t.user?.is_admin||(this._connection=t.connection,this._user=n,this._admin=t.user?.is_admin,this._users=[],!this._admin||!t.callWS))return;let i=t.connection;t.callWS({type:"config/auth/list"}).then(r=>{this._connection!==i||this._user!==n||!this._admin||(this._users=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{})}_updateCode(){let t=!!(this._value?.code_hash||this._value?.code!=null),n=this._input.value;this._save.disabled=!/^[0-9]+$/.test(n),this._save.textContent=t?this._words.replace:this._words.save,this._status.textContent=n&&this._save.disabled?this._words.invalid:t?this._words.present:this._words.missing}_render(){if(!this.isConnected||!this._hass)return;this._form||this._build();let t=this._form,n=this._value||{},i=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",r=this._words=Ko[i],a=!!this._value&&n.enabled!==!1,o=[{name:"enabled",label:r.enabled,selector:{boolean:{}}}],s={enabled:a};if(a){this._loadUsers();let d=n.scope==="sub_buttons"?"sub_buttons":"card";if(o.push({name:"scope",label:r.scope,selector:{select:{options:[{value:"card",label:r.card},{value:"sub_buttons",label:r.buttons}]}}}),s.scope=d,d==="sub_buttons"){let m=this._cardConfig||{},f=m.sub_buttons??m.items??m.sub_button,b=(Array.isArray(f)?f:[...f?.main||[],...f?.bottom||[]]).flatMap(h=>h?.buttons??h?.group??[h]).map((h,x)=>{let k=typeof h=="string"?h:h?.entity,S=h?.name||this._hass.states?.[k]?.attributes?.friendly_name||k||r.button;return{value:String(x+1),label:x+1+" · "+S}});s.sub_buttons=Ar(n.sub_buttons),o.push({name:"sub_buttons",label:r.sub_buttons,selector:{select:{multiple:!0,custom_value:!0,options:Sr(b,s.sub_buttons)}}})}let p=this._hass.user,u=this._users?.length?this._users:p?.id?[{value:p.id,label:p.name||p.id}]:[];s.users=Ar(n.users),o.push({name:"users",label:r.users,selector:{select:{multiple:!0,custom_value:!0,options:Sr(u,s.users)}}})}let l=JSON.stringify(o);l!==this._signature&&(this._signature=l,t.schema=o),Je(t,s),t.hass=this._hass,this._controls.hidden=!a,a||(this._input.value=""),this._inputLabel.textContent=r.code,this._updateCode()}};customElements.get("signature-pin-editor")||customElements.define("signature-pin-editor",Yn);var Zo={en:{enabled:"Enable reactions",rule_enabled:"Enable rule",users:"Home Assistant accounts (empty for everyone)",name:"Rule name",trigger:"Trigger",template:"Jinja template",event:"Home Assistant event (administrators)",idle:"Inactivity",event_type:"Event type",event_data:"Event data filter",seconds:"Seconds without interaction",action:"Action",on_change:"Trigger on every change of value",fire_on_load:"Trigger on the first active result",delay:"Delay before the action",return_after:"Return after",return_on_false:"Return when the template becomes inactive",return_mode:"Return destination",previous:"Previous page",custom:"Custom action",return_action:"Return action",add:"Add a rule",remove:"Remove",up:"Move up",down:"Move down",rule:"Rule"},fr:{enabled:"Activer les réactions",rule_enabled:"Activer la règle",users:"Comptes Home Assistant (vide pour tout le monde)",name:"Nom de la règle",trigger:"Déclencheur",template:"Expression Jinja",event:"Événement Home Assistant (administrateurs)",idle:"Inactivité",event_type:"Nom de l’événement",event_data:"Filtre des données de l’événement",seconds:"Secondes sans interaction",action:"Action",on_change:"Déclencher à chaque nouvelle valeur",fire_on_load:"Déclencher dès le premier résultat actif",delay:"Délai avant l’action",return_after:"Revenir après",return_on_false:"Revenir lorsque le template devient inactif",return_mode:"Destination du retour",previous:"Page précédente",custom:"Action personnalisée",return_action:"Action de retour",add:"Ajouter une règle",remove:"Supprimer",up:"Monter",down:"Descendre",rule:"Règle"}},ti=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function ye(e,t,n){return{name:e,label:t,selector:n}}var Cr=e=>({select:{options:e}}),Er={ui_action:{default_action:"none"}},Qn=e=>({number:{min:e,max:86400,mode:"box",unit_of_measurement:"s"}});function Nr(e,t,n){let i=new Map(t.map(r=>[r.value,r]));for(let r of Array.isArray(n)?n:[])i.has(r)||i.set(r,{value:r,label:r});return ye("users",e.users,{select:{multiple:!0,custom_value:!0,options:[...i.values()]}})}function Go(e,t,n){let i=[ye("enabled",t.rule_enabled,{boolean:{}}),ye("name",t.name,{text:{}}),Nr(t,n,e.users),ye("trigger",t.trigger,Cr(["template","event","idle"].map(r=>({value:r,label:t[r]}))))];return e.trigger==="template"&&i.push(ye("template",t.template,{template:{}}),ye("on_change",t.on_change,{boolean:{}}),ye("fire_on_load",t.fire_on_load,{boolean:{}})),e.trigger==="event"&&i.push(ye("event_type",t.event_type,{text:{}}),ye("event_data",t.event_data,{object:{}})),e.trigger==="idle"&&i.push(ye("seconds",t.seconds,Qn(1))),i.push(ye("action",t.action,Er),ye("delay",t.delay,Qn(0)),ye("return_after",t.return_after,Qn(0))),e.trigger==="template"&&i.push(ye("return_on_false",t.return_on_false,{boolean:{}})),(Number(e.return_after)>0||e.return_on_false||e.return_action||e.return_mode==="action")&&(i.push(ye("return_mode",t.return_mode,Cr([{value:"previous",label:t.previous},{value:"action",label:t.custom}]))),Pr(e)==="action"&&i.push(ye("return_action",t.return_action,Er))),i}function Pr(e){return e.return_mode==="previous"?"previous":e.return_mode==="action"||e.return_action?"action":"previous"}function zr(e,t,n,i){ti(e.schema,n)||(e.schema=n);let r={};for(let{name:a}of n)i[a]!==void 0&&(r[a]=i[a]);Je(e,r),e.hass=t}function Mr(e){let t=document.createElement("ha-form");return t.computeLabel=n=>n.label,t.addEventListener("value-changed",n=>{if(n.stopPropagation(),n.target!==t||!n.detail?.value)return;let i={},r=ct(t);for(let{name:a}of t.schema){let o=n.detail.value[a];ti(o,r[a])||(i[a]=o)}Object.keys(i).length&&e(i)}),t}function Lr(e,t){let n={...e};for(let[i,r]of Object.entries(t))r===void 0||r===""||r===null?delete n[i]:n[i]=r;return n}var ei=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._accounts=[]}set value(t){this._value=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}_emit(t){ti(this._value,t)||(this._value=t,this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t},bubbles:!0,composed:!0})))}_rules(){return Array.isArray(this._value?.rules)?this._value.rules:[]}_updateRules(t){this._emit({...this._value,rules:t})}_build(){let t=document.createElement("style");t.textContent=":host{display:block}details{margin:8px 0;padding:8px;border:1px solid var(--divider-color,#888);border-radius:8px}summary{cursor:pointer;min-height:32px;line-height:32px}button{cursor:pointer;font:inherit;color:var(--primary-text-color);background:var(--secondary-background-color);border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;min-height:40px}button:disabled{opacity:.5}.actions{display:flex;flex-wrap:wrap;gap:4px;margin-block:8px}",this._global=Mr(n=>this._emit(Lr(this._value,n))),this._list=document.createElement("div"),this._add=document.createElement("button"),this._add.type="button",this._add.addEventListener("click",()=>{this._updateRules([...this._rules(),{trigger:"template",template:"{{ false }}",action:{action:"none"}}]),this._rows.at(-1).row.open=!0}),this.shadowRoot.append(t,this._global,this._list,this._add)}_createRow(){let t=document.createElement("details"),n=document.createElement("summary"),i={row:t,summary:n};i.form=Mr(a=>{let o=[...this._rules()],s=this._rows.indexOf(i);s<0||(o[s]=Lr(o[s],a),this._updateRules(o))});let r=document.createElement("div");r.className="actions";for(let a of["up","down","remove"]){let o=document.createElement("button");o.type="button",o.addEventListener("click",()=>{let s=[...this._rules()],l=this._rows.indexOf(i);if(l<0)return;let d=l+(a==="up"?-1:1);a==="remove"?s.splice(l,1):d>=0&&d<s.length&&([s[l],s[d]]=[s[d],s[l]]),this._updateRules(s),a!=="remove"&&(i.row.open=!1,this._rows[d].row.open=!0,this._rows[d].summary.focus())}),r.append(o),i[a]=o}t.append(n,i.form,r),this._list.append(t),this._rows.push(i)}_loadAccounts(){let{user:t,connection:n,callWS:i}=this._hass;this._identity===t?.id&&this._admin===t?.is_admin&&this._connection===n||(Object.assign(this,{_identity:t?.id,_admin:t?.is_admin,_connection:n}),this._accounts=t?.id?[{value:t.id,label:t.name||t.id}]:[],!(!t?.is_admin||!i)&&this._hass.callWS({type:"config/auth/list"}).then(r=>{this._identity!==t.id||this._connection!==n||!this._admin||(this._accounts=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{}))}_render(){if(!this.isConnected||!this._hass)return;this._global||this._build();let t=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=Zo[t],i=!!this._value&&this._value.enabled!==!1,r=[ye("enabled",n.enabled,{boolean:{}})];if(i&&(this._loadAccounts(),r.push(Nr(n,this._accounts,this._value.users))),zr(this._global,this._hass,r,{...this._value,enabled:i}),this._list.hidden=this._add.hidden=!i,this._add.textContent=n.add,!i)return;let a=this._rules();for(;this._rows.length<a.length;)this._createRow();for(;this._rows.length>a.length;)this._rows.pop().row.remove();a.forEach((o,s)=>{let l=o||{},d=this._rows[s];d.summary.textContent=l.name||n.rule+" "+(s+1)+(l.trigger?" · "+(n[l.trigger]||l.trigger):"");for(let p of["up","down","remove"])d[p].textContent=n[p];d.up.disabled=s===0,d.down.disabled=s===a.length-1,zr(d.form,this._hass,Go(l,n,this._accounts),{...l,enabled:l.enabled!==!1,return_mode:Pr(l)})})}};customElements.get("signature-reactions-editor")||customElements.define("signature-reactions-editor",ei);var Tr=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),rn=e=>!!(e&&typeof e=="object"&&!Array.isArray(e)),an=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),Xo=(e,t)=>Object.hasOwn(e??{},t),ni=e=>e==null||e==="",ri={text:{}},ht={entity:{}},Yo={entity:{multiple:!0}},Xe={boolean:{}},ii={ui_action:{}},Ce=(e,t,n=1)=>({number:{mode:"box",...e==null?{}:{min:e},...t==null?{}:{max:t},step:n}}),mt=(e,t=!1)=>({choices:e,multiple:t}),D=(e,t,n,i=ri,r={})=>({name:e,fr:t,en:n,selector:i,...r}),ai=[["apparent_temperature","Ressenti","Feels like"],["humidity","Humidité","Humidity"],["pressure","Pression","Pressure"],["wind_speed","Vent","Wind speed"],["wind_gust_speed","Rafales","Wind gusts"],["wind_bearing","Direction du vent","Wind direction"],["precipitation","Précipitations","Precipitation"],["uv_index","Indice UV","UV index"]],Qo=new Set(ai.map(([e])=>e));function Be(e,t,n,i,r){return{id:e,fr:t,en:n,scope:i,fields:r}}var ft=[],es=[["Haut gauche","Top left"],["Milieu gauche","Middle left"],["Bas gauche","Bottom left"],["Haut droite","Top right"],["Milieu droite","Middle right"],["Bas droite","Bottom right"]],ts=[D("enabled","Afficher cet emplacement","Show this slot",Xe,{kind:"slot_enabled"}),D("name","Nom","Name"),D("icon","Icône","Icon",{icon:{}}),D("color","Couleur","Color"),D("primary_entity","Entité principale","Primary entity",ht,{key:"primary",kind:"entity_src"}),D("primary_text","Valeur principale en texte ou modèle","Primary text or template",ri,{key:"primary",kind:"text_src"}),D("primary_unit","Unité principale","Primary unit"),D("primary_precision","Décimales de la valeur principale","Primary decimals",Ce(0,6)),D("secondary_entity","Entité secondaire","Secondary entity",ht,{key:"secondary",kind:"entity_src"}),D("secondary_text","Valeur secondaire en texte ou modèle","Secondary text or template",ri,{key:"secondary",kind:"text_src"}),D("secondary_unit","Unité secondaire","Secondary unit"),D("secondary_precision","Décimales de la valeur secondaire","Secondary decimals",Ce(0,6)),D("flow_entity","Entité contrôlant les flèches","Entity controlling arrows",ht),D("flow_unit","Unité du flux","Flow unit"),D("invert_flow","Inverser le sens du flux","Reverse flow direction",Xe,{fallback:!1}),D("animate","Animer les flèches","Animate arrows",Xe,{fallback:!0}),D("tap_action","Appui sur le bloc","Slot tap action",ii),D("primary_tap_action","Appui sur la valeur principale","Primary tap action",ii),D("secondary_tap_action","Appui sur la valeur secondaire","Secondary tap action",ii)],ns=[["imports","Import depuis le réseau","Grid imports"],["solar","Production solaire","Solar generation"],["discharges","Décharge des batteries","Battery discharge"],["charges","Charge des batteries","Battery charging"],["exports","Injection vers le réseau","Grid exports"]];function is(e){switch(e){case"flow":return[Be("main","","",ft,[D("height","Hauteur à trois rangées (px)","Three-row height (px)",Ce(280,600)),D("deadband","Seuil minimal d’animation","Animation deadband",Ce(0,null,"any"))]),...es.map(([t,n],i)=>Be("slot"+(i+1),i+1+" · "+t,i+1+" · "+n,["slots",String(i+1)],ts))];case"daily_history":return[Be("main","","",ft,[D("days","Nombre de jours","Days",Ce(1,366)),D("visible_rows","Lignes visibles","Visible rows",Ce(1,366)),D("positive_only","Valeurs positives uniquement","Positive values only",Xe),D("value_label","Titre de la colonne","Value column title"),D("unit","Unité","Unit")])];case"energy_balance":return[Be("main","","",ft,[...ns.map(([t,n,i])=>D(t,n,i,Yo)),D("unit","Unité des compteurs","Counter unit"),D("time_zone","Fuseau horaire","Time zone")]),...[["Réseau","Grid"],["Solaire","Solar"],["Batterie","Battery"]].map(([t,n],i)=>Be("segment"+i,t,n,["segments",i],[D("name","Libellé","Label"),D("color","Couleur","Color")]))];case"weather":return[Be("main","","",ft,[D("presentation","Présentation météo","Forecast display",mt([["strip","Bandeau tablette","Tablet strip"],["ribbon","Ruban de prévisions","Forecast ribbon"],["ranges","Plages de température","Temperature ranges"],["summary","Synthèse","Summary"]]),{fallback:"strip"}),D("forecast_type","Période","Forecast type",mt([["auto","Automatique","Automatic"],["daily","Jours","Daily"],["hourly","Heures","Hourly"],["twice_daily","Jour et nuit","Day and night"]]),{auto:"auto"}),D("count","Nombre de prévisions","Number of forecasts",Ce(1,12)),D("precision","Décimales des prévisions","Forecast decimals",Ce(0,1)),D("message_entity","Entité du message (facultatif)","Message entity (optional)",{entity:{domain:["input_text","text","sensor"]}},{when:t=>(t.presentation??"strip")==="strip"}),D("show_clock","Afficher l’heure et la date","Show clock and date",Xe,{fallback:!0,when:t=>(t.presentation??"strip")==="strip"}),D("show_current","Conditions actuelles","Current conditions",mt([["auto","Automatique","Automatic"],["yes","Afficher","Show"],["no","Masquer","Hide"]]),{kind:"tri",when:t=>(t.presentation??"strip")!=="strip"}),D("show_details","Afficher le détail sélectionné","Show selected forecast detail",Xe,{fallback:!0,when:t=>(t.presentation??"strip")!=="strip"})]),Be("metrics","Mesures actuelles","Current measurements",ft,[D("current_precision","Décimales de la température actuelle","Current temperature decimals",Ce(0,2)),D("metric_mode","Sélection des mesures","Metric selection",mt([["auto","Automatique","Automatic"],["list","Liste personnalisée","Custom list"]]),{key:"current_metrics",kind:"metric_mode"}),D("current_metrics","Mesures affichées","Visible measurements",mt(ai,!0),{when:t=>Array.isArray(t.current_metrics)})]),...[["temperature","Température","Temperature"],["condition","Conditions météo","Weather condition"],...ai].map(([t,n,i])=>Be("local"+t,"Source locale · "+n,"Local source · "+i,["local",t],[D("entity","Entité","Entity",ht),D("attribute","Attribut","Attribute"),D("unit","Unité","Unit"),D("scale","Multiplicateur","Multiplier",Ce(null,null,"any")),D("precision","Décimales","Decimal places",Ce(0,2))]))];case"wind_rose":return[Be("main","","",ft,[D("direction_entity","Autre entité de direction (facultatif)","Override direction entity (optional)",ht),D("speed_entity","Entité de vitesse du vent","Wind speed entity",ht),D("hours","Période initiale","Initial period",mt([["1","1 heure","1 hour"],["24","1 jour","1 day"],["168","1 semaine","1 week"]]),{kind:"numeric_choice",fallback:24}),D("show_period_buttons","Afficher les boutons de période","Show period buttons",Xe,{fallback:!0}),D("direction_offset","Correction de direction (°)","Direction offset (°)",Ce(null,null,"any")),D("calm_threshold","Seuil de calme","Calm threshold",Ce(0,null,"any"),{when:t=>!!t.speed_entity}),D("refresh_interval","Actualisation de l’historique (secondes)","History refresh (seconds)",Ce(60,null)),D("color","Couleur des secteurs","Sector color")])];default:return[]}}function si(e,t){return t.reduce((n,i)=>n?.[i],e)}function jr(e,t){let n=si(e,t);return t[0]==="local"&&typeof n=="string"?{entity:n}:n??{}}function Ir(e,t,n){if(!t.length)return n;let[i,...r]=t,a=Ir(e?.[i],r,n),o=Array.isArray(e)||typeof i=="number"?[...Array.isArray(e)?e:[]]:{...e};return a===void 0&&!Array.isArray(o)?delete o[i]:o[i]=a,o}function rs(e,t,n){let i=e[t.key??t.name];switch(t.kind){case"slot_enabled":return n&&i!==!1;case"tri":return i===void 0?"auto":i?"yes":"no";case"entity_src":return an(i)?i:void 0;case"text_src":return an(i)?void 0:i;case"metric_mode":return Array.isArray(i)?"list":"auto";case"numeric_choice":return String(i??t.fallback);default:return i??t.auto??t.fallback}}function Or(e,t){let n={},i=jr(e,t.scope);for(let r of t.fields){if(r.when&&!r.when(e))continue;let a=rs(i,r,si(e,t.scope)!=null);a!==void 0&&(n[r.name]=a)}return n}function as(e,t,n){let i=si(e,t.scope),r=Or(e,t),a={...jr(e,t.scope)},o=!1;for(let l of t.fields){if(l.when&&!l.when(e))continue;let d=l.key??l.name,p=n[l.name];if(Tr(r[l.name],p)||!Xo(n,l.name)&&(l.fallback!==void 0||l.auto||["metric_mode","tri","slot_enabled"].includes(l.kind)))continue;let u=p;l.kind==="tri"?u=p==="yes"?!0:p==="no"?!1:void 0:l.kind==="metric_mode"?u=p==="list"?[]:void 0:l.kind==="numeric_choice"?u=ni(p)?void 0:Number(p):l.auto&&p===l.auto&&(u=void 0),l.kind==="entity_src"&&!an(u)&&(u=void 0),!(l.kind==="text_src"&&ni(u)&&an(a[d]))&&(d==="current_metrics"&&l.name==="current_metrics"&&Array.isArray(p)&&(u=[...p,...(e.current_metrics??[]).filter(m=>!Qo.has(m)&&!p.includes(m))]),ni(u)?delete a[d]:a[d]=u,o=!0)}if(!o)return e;t.scope[0]==="local"&&!rn(i)&&Object.keys(a).every(l=>l==="entity")&&(a=a.entity),rn(a)&&!Object.keys(a).length&&(a=void 0);let s=Ir(e,t.scope,a);return t.scope.length&&rn(s[t.scope[0]])&&!Object.keys(s[t.scope[0]]).length&&delete s[t.scope[0]],Tr(e,s)?e:s}var os=":host { display:block } details { margin:6px 0; border:1px solid var(--divider-color); border-radius:12px; padding:0 12px } summary { min-height:42px; display:list-item; align-content:center; cursor:pointer; font:inherit } ha-form { display:block; margin:4px 0 10px } summary:focus-visible { outline:2px solid var(--primary-color) }";function ss(e,t){let n=e.selector;return n.choices&&(n={select:{mode:"dropdown",multiple:n.multiple,options:n.choices.map(([i,r,a])=>({value:i,label:t==="fr"?r:a}))}}),{name:e.name,label:e[t],selector:n}}var oi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._value=t,this.render()}get value(){return this._value}set hass(t){this._hass=t,this.render()}connectedCallback(){this.render()}render(){if(!this.isConnected||!this._hass||!this._value)return;let t=(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=this._value.layout;if(this.layout!==n||this.language!==t){this.layout=n,this.language=t,this.groups=[];let i=document.createElement("style");i.textContent=os,this.shadowRoot.replaceChildren(i);for(let r of is(n))this.addSection(r)}for(let i of this.groups)this.refreshSection(i)}addSection(t){let n=this.shadowRoot,i={sec:t};if(t.id!=="main"){n=document.createElement("details");let r=document.createElement("summary");r.textContent=t[this.language],n.append(r),this.shadowRoot.append(n),n.addEventListener("toggle",()=>this.refreshSection(i)),i.details=n}i.parent=n,this.groups.push(i)}refreshSection(t){let{sec:n,parent:i,details:r}=t;if(r&&(r.hidden=this.layout==="weather"&&(this._value.presentation??"strip")==="strip",r.hidden||!r.open))return;if(!t.form){let d=document.createElement("ha-form");d.computeLabel=p=>p.label,d.addEventListener("value-changed",p=>{if(p.target!==d||(p.stopPropagation(),!rn(p.detail?.value)))return;let u=as(this._value,n,p.detail.value);u!==this._value&&(this._value=u,this.render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:u},bubbles:!0,composed:!0})))}),i.append(d),t.form=d}let a=t.form,o=n.fields.filter(d=>!d.when||d.when(this._value)),s=o.map(d=>d.name).join("|");s!==t.schemaKey&&(a.schema=o.map(d=>ss(d,this.language)),t.schemaKey=s);let l=Or(this._value,n);a.hass=this._hass,Je(a,l)}};customElements.get("signature-data-editor")||customElements.define("signature-data-editor",oi);var Qe=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),Ye=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),ln=e=>typeof e=="string"&&/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(e),Wr=["off","idle","standby","unknown","unavailable"],ls=[{condition:"state",state_not:Wr}];function ci(e){return e?.length?Qe(e,ls)?"active":Qe(e,[{condition:"state",state:"on"}])?"on":Qe(e,[{condition:"state",state:"playing"}])?"playing":"custom":"always"}function Dr(e){return e.illustration!==void 0?"illustration":"image"}function di(e,t){switch(t){case"family":return Gn(At(e));case"preset":return e.preset??"default";case"layout":return e.layout??"compact";case"alert_badge":return e.alert_manager!==!1&&e.alert_manager?.show_badge!==!1;case"image_url":{let n=e[Dr(e)];return Ye(n)?n.image:n}case"secondary_text":return Ye(e.secondary)?e.secondary.text:ln(e.secondary)?void 0:e.secondary;case"secondary_entity":return ln(e.secondary)?e.secondary:e.secondary?.entity;case"path":return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:e.path;case"temperature_entity":case"humidity_entity":return Un(e,t);case"show_state":return e.show_state??(tn(e)?!0:void 0);case"room_mode":return e.room_mode??(e.illustration||e.image?"illustrated":"classic");case"variant":return e.variant??(e.layout==="header"?"page":"classic");case"media_layout":return e.media_layout??"classic";case"mode":return e.mode??"light";case"role":return e.role??"next";case"secondary_attribute":return e.secondary?.attribute;case"visibility_preset":return ci(e.visibility);case"square_mode":return e.controls==="measure"?"measure":"default";case"controls":return e.controls===!1?"none":["native",void 0].includes(e.controls)?"auto":e.controls;case"type":case"compact_mode":return e[t]??"default";case"value_style":return e[t]??"text";case"control":return e[t]??"auto";default:return e[t]}}function je(e,t,n){n==null||n===""?delete e[t]:e[t]=n}function Rr(e,t,n,i){if(Qe(di(e,t),n))return e;let r={...e};switch(t){case"family":return Rr(e,"layout",dt[n]?.[0]??"compact",i);case"preset":if(n==="default")delete r.preset;else{r.preset=n;let a=n==="hue"?"light.":"calendar.",o=Object.keys(i?.states||{}).find(s=>s.startsWith(a));o&&!r.entity?.startsWith(a)&&(r.entity=o),n==="irrigation"&&!r.calendar&&o&&(r.calendar=o)}break;case"layout":if(r.layout=n,["compact","panel"].includes(n)||delete r.preset,n==="navigation"&&!Array.isArray(r.items)){let a=globalThis.location?.pathname,o=(i?.language||i?.locale?.language||"").startsWith("fr");r.items=[{name:o?"Accueil":"Home",icon:"mdi:home",path:a&&a!=="/"?a:"/lovelace/0"}]}if(n==="activities"&&Array.isArray(r.items)&&(r.items=r.items.filter(a=>a?.entity)),n==="daily_history"&&!r.entity&&(r.entity=Object.keys(i?.states||{}).find(a=>a.startsWith("sensor."))),n==="weather"&&!r.entity?.startsWith("weather.")&&(r.entity=Object.keys(i?.states||{}).find(a=>a.startsWith("weather."))),n==="wind_rose"&&!r.entity?.startsWith("sensor.")&&(r.entity=Object.keys(i?.states||{}).find(a=>a.startsWith("sensor.")&&/wind|direction/.test(a))),n==="activities"&&!Array.isArray(r.items)&&(r.items=r.entity?[{entity:r.entity}]:[]),["compact","square"].includes(n)&&!r.entity){let a=r.items?.find(o=>o?.entity)?.entity??Object.keys(i?.states||{}).find(o=>o.startsWith("sensor."))??Object.keys(i?.states||{})[0];a&&(r.entity=a)}break;case"alert_badge":{n===!0&&e.alert_manager===!1?delete r.alert_manager:r.alert_manager={...Ye(e.alert_manager)?e.alert_manager:{},show_badge:n};break}case"image_url":{let a=Dr(e);Ye(e[a])?(r[a]={...e[a]},je(r[a],"image",n)):je(r,a,n);break}case"path":e.tap_action?.action==="navigate"?(r.tap_action={...e.tap_action},je(r.tap_action,"navigation_path",n),Object.hasOwn(e,"path")&&je(r,"path",n)):je(r,"path",n);break;case"secondary_entity":case"secondary_attribute":case"secondary_text":{if(!Ye(e.secondary)&&t==="secondary_text"&&!ln(e.secondary))je(r,"secondary",n);else{let a=Ye(e.secondary)?{...e.secondary}:{};ln(e.secondary)?a.entity=e.secondary:e.secondary!=null&&!Ye(e.secondary)&&(a.text=e.secondary),je(a,t.slice(10),n),Object.keys(a).length?r.secondary=a:delete r.secondary}break}case"temperature_entity":case"humidity_entity":{n?r[t]=n:(delete r[t],Un(r,t)&&(r[t]=null));break}case"square_mode":je(r,"controls",n==="measure"?"measure":void 0);break;case"visibility_preset":n==="always"?delete r.visibility:n==="active"?r.visibility=[{condition:"state",state_not:[...Wr]}]:(n==="on"||n==="playing")&&(r.visibility=[{condition:"state",state:n}]);break;default:je(r,t,n)}return r}var Ct={...yr,styles:["CSS personnalisé","Custom CSS"],layout:["Présentation","Layout"],entity:["Entité","Entity"],name:["Nom","Name"],icon:["Icône","Icon"],alert_badge:["Afficher le badge d’alerte","Show alert badge"],hide_empty:["Masquer le carrousel vide","Hide empty carousel"],secondary_text:["Texte secondaire personnalisé","Custom secondary text"],secondary_entity:["Entité secondaire","Secondary entity"],secondary_attribute:["Attribut secondaire","Secondary attribute"],image_url:["URL de l’illustration","Artwork URL"],compact_mode:["Disposition","Arrangement"],controls:["Commandes","Controls"],value_style:["Style de la valeur","Value style"],square_mode:["Disposition","Arrangement"],auto_height:["Hauteur automatique","Automatic height"],color:["Couleur","Color"],control:["Commande intégrée","Inline control"],visibility_preset:["Afficher cette activité","Show this activity"],type:["Type de sous-bouton","Sub-button type"],show_state:["Afficher l’état","Show state"],tap_action:["Appui","Tap"],hold_action:["Appui long","Hold"],double_tap_action:["Double appui","Double tap"],actions:["Actions","Actions"],appearance:["Apparence","Appearance"],items:["Activités","Activities"],sub_buttons:["Sous-boutons","Sub-buttons"],addItem:["Ajouter une activité","Add activity"],addSub:["Ajouter un sous-bouton","Add sub-button"],newItem:["Nouvelle activité","New activity"],newSub:["Nouveau sous-bouton","New sub-button"],remove:["Supprimer","Remove"],up:["Monter","Move up"],down:["Descendre","Move down"]},qr={..._r,family:xr,preset:wr,layout:[["compact","Compact","Compact"],["square","Carré","Square"],["activities","Activités","Activities"]],controls:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["toggle","Interrupteur","Switch"],["number","Nombre","Number"],["cover","Volet","Cover"],["climate","Thermostat","Thermostat"],["media","Lecteur multimédia","Media player"],["select","Liste","Select"]],compact_mode:[["default","Standard","Standard"],["value","Valeur en grand","Large value"]],value_style:[["text","Texte","Text"],["button","Bouton","Button"]],square_mode:[["default","Standard","Standard"],["measure","Mesure","Measurement"]],control:[["auto","Automatique","Automatic"],["none","Aucune","None"],["power","Marche / arrêt","Power"],["play_pause","Lecture / pause","Play / pause"],["volume","Volume","Volume"]],visibility_preset:[["always","Toujours","Always"],["active","Quand elle est active","When active"],["on","Quand elle est allumée","When on"],["playing","Pendant la lecture","While playing"]],type:[["default","Standard","Standard"],["switch","Interrupteur","Switch"]]};function Fr(e,t,n){let i=n??qr[e],r;return i?r={select:{mode:"dropdown",options:i.map(([a,o,s])=>({value:a,label:t?s:o}))}}:e==="styles"?r={text:{multiline:!0}}:e==="path"?r={navigation:{}}:e==="calendar"?r={entity:{domain:"calendar"}}:e==="entity"||e.endsWith("_entity")?r={entity:{}}:e==="room_control_columns"?r={number:{mode:"box",min:1,max:6,step:1}}:["footer_width","footer_bottom_offset","mobile_margin"].includes(e)?r={number:{mode:"box",min:0}}:e==="stations"?r={select:{options:[],custom_value:!0,multiple:!0}}:e==="lights"?r={entity:{domain:"light",multiple:!0}}:["information","scenes","palette"].includes(e)?r={object:{}}:e==="icon"?r={icon:{}}:["alert_badge","hide_empty","auto_height","show_state","media_progress"].includes(e)?r={boolean:{}}:e.endsWith("_action")?r={ui_action:{}}:r={text:{}},{name:e,label:Ct[e][t],selector:r}}var li=e=>typeof e=="string"?{entity:e}:e||{},on=["tap_action","hold_action","double_tap_action"],sn;function cs(){return customElements.get("ha-form")?Promise.resolve():(sn||(sn=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement(),!customElements.get("ha-form"))throw new Error("Home Assistant form unavailable")})().finally(()=>{sn=void 0})),sn)}var ui=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._forms=[],this._itemLists=new Map}setConfig(t){Qe(this._config,t)||(this._itemLists.clear(),this._draft=void 0),this._config=t,this._render()}set hass(t){let n=(t?.language||t?.locale?.language||"en").startsWith("fr")?0:1;if(this._hass=t,n!==this._language&&(this._structure=void 0),this._language=n,!this._structure)this._render();else{for(let{form:i}of this._forms)i.hass=t;this._custom?.forEach(({element:i})=>{i.hass=t})}}connectedCallback(){this._loadError=!1,this._render()}_loadForm(){this._loading||this._loadError||(this._loading=!0,cs().then(()=>{this._loading=!1,this._render()},()=>{if(this._loading=!1,this._loadError=!0,!this.isConnected)return;let t=document.createElement("p");t.setAttribute("role","alert"),t.textContent=this._language?"The Home Assistant form could not be loaded.":"Le formulaire Home Assistant n’a pas pu être chargé.",this.shadowRoot.replaceChildren(t),this._button(this.shadowRoot,this._language?"Retry":"Réessayer",()=>{this._loadError=!1,this._render()})}))}_emit(t){if(!Qe(this._config,t)){if(t.layout!==this._config.layout){let n=At(this._config);["navigation","activities"].includes(n)&&this._itemLists.set(n,this._config.items),this._itemLists.has(t.layout)&&(t={...t},je(t,"items",this._itemLists.get(t.layout)))}this._config=t,this._render(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}}_details(t,n,i){let r=document.createElement("details");r.dataset.key=i,r.open=this._open.has(i);let a=document.createElement("summary");return a.textContent=n,r.append(a),t.append(r),r}_form(t,n,i,r,a={}){let o=document.createElement("ha-form");o.hass=this._hass,o.schema=n.map(s=>Array.isArray(s)?Fr(s[0],this._language,s[1]):Fr(s,this._language)),o.computeLabel=s=>a[s.name]??s.label,o.addEventListener("value-changed",s=>{if(s.stopPropagation(),s.target!==o||!s.detail?.value)return;let l=i(),d=l;for(let{name:p}of o.schema){let u=di(l,p),m=s.detail.value[p];m===void 0&&(u===void 0||!Object.hasOwn(ct(o),p))||u==null&&(m===""||m===!1)||Qe(u,m)||(d=Rr(d,p,m,this._hass))}d!==l&&r(d)}),this._forms.push({form:o,read:i}),t.append(o)}_button(t,n,i,{icon:r,disabled:a}={}){let o=document.createElement("button");if(o.type="button",o.disabled=!!a,o.title=n,r){o.setAttribute("aria-label",n);let s=document.createElement("ha-icon");s.icon=r,o.append(s)}else o.textContent=n;o.addEventListener("click",i),t.append(o)}_roomMeasurements(t,n,i,r){let a=o=>Ct[o][this._language];for(let o of["temperature_entity","humidity_entity"]){let s=this._details(t,a(o),o);this._form(s,[o],n,i,{[o]:this._language?"Sensor":"Capteur"});let l=[...r].filter(([,d])=>d===o);for(let[d]of l){let p=()=>li(this._config.sub_buttons[d]),u=p(),m=l.length===1?s:this._details(s,u.name||this._hass.states?.[u.entity]?.attributes.friendly_name||u.entity||a(o),o+d),f=g=>{let b=[...this._config.sub_buttons];b[d]=g,i({...this._config,sub_buttons:b})};this._form(m,["show_state","icon"],p,f),this._form(this._details(m,a("actions"),o+d+"actions"),on,p,f)}}}_list(t,n,i){let r=n==="items"&&this._config.layout==="navigation",a=n==="items"&&!r,o=this._config[n]||[];if(!Array.isArray(o)||o.some(m=>m?.buttons||m?.group)||!a&&!this._config[n]&&this._config.sub_button)return;let s=m=>Ct[m][this._language],l=document.createElement("section"),d=document.createElement("h3");d.textContent=s(r?"links":n),l.append(d),t.append(l);let p=a&&this._draft,u=Array.from({length:o.length+ +!!p},(m,f)=>f).filter(m=>!i.has(m));for(let[m,f]of u.entries()){let g=f>=o.length,b=()=>li(g?this._draft:this._config[n]?.[f]),h=b(),x=s(r?"newLink":a?"newItem":"newSub"),k=this._details(l,h.name||this._hass.states?.[h.entity]?.attributes.friendly_name||h.entity||x,n+f);k.firstElementChild.dataset.row=String(f),g&&(k.open=!0);let S=c=>{if(a&&!c.entity){g&&(this._draft=c,this._render());return}let P=[...this._config[n]||[]];P[f]=c,g&&(this._draft=void 0),this._emit({...this._config,[n]:P})},E=this._config.layout==="square"?["badge","Badge","Badge"]:["mode_badge","Badge de mode","Mode badge"],M=r?["name","icon",...!h.tap_action||h.tap_action.action==="navigate"?["path"]:[],"entity"]:a?["entity","name","control","icon","image_url"]:["entity","name",["type",[...qr.type,E]],"icon","show_state"];a&&ci(h.visibility)!=="custom"&&M.push("visibility_preset"),this._form(k,M,b,S),this._form(this._details(k,s("actions"),n+f+"actions"),on,b,S);let C=document.createElement("div");C.className="tools",k.append(C);let L=c=>{if(g){this._draft=void 0,this._render();return}let P=[...this._config[n]];if(c){let y=u[m+c];[P[f],P[y]]=[P[y],P[f]]}else P.splice(f,1);this._structure=void 0,this._emit({...this._config,[n]:P})};g||(this._button(C,s("up"),()=>L(-1),{icon:"mdi:arrow-up",disabled:m===0}),this._button(C,s("down"),()=>L(1),{icon:"mdi:arrow-down",disabled:m===u.length-1})),this._button(C,s("remove"),()=>L(0),{icon:"mdi:delete-outline"})}this._button(l,s(r?"addLink":a?"addItem":"addSub"),()=>{if(a)this._draft={},this._render();else{let m=[...this._config[n]||[],{}];this._emit({...this._config,[n]:m});let f=this.shadowRoot.querySelector('summary[data-row="'+(m.length-1)+'"]');f&&(f.parentElement.open=!0,f.focus())}},{disabled:!!p})}_component(t,n,i){let r=document.createElement(n),a=i&&"signature_"+i;r.addEventListener("value-changed",o=>{if(o.target!==r)return;if(o.stopPropagation(),!i){this._emit(o.detail.value);return}let s={...this._config};delete s[a],je(s,i,o.detail.value),this._emit(s)}),this._custom.push({element:r,option:i,alias:a}),t.append(r)}_render(){if(!this._config||!this._hass||!this.isConnected)return;if(!customElements.get("ha-form")){this._loadForm();return}let t=this._config,n=t.layout||"compact",i=n==="activities",r=n==="navigation",a=i||r?"items":"sub_buttons",o=Gn(n),s=!t.preset&&["compact","square"].includes(n),l=["weather","flow"].includes(o);i||(this._draft=void 0);let d=t[a],p=new Map;if(n==="room"&&Array.isArray(d)&&!d.some(g=>g?.buttons||g?.group))for(let g of St(t)){let b=tn(g);b&&p.set(g.index-1,b)}let u=JSON.stringify([this._language,n,t.preset,t.mode,t.role,t.media_layout,t.entity?.startsWith("media_player."),Array.isArray(d)?d.map((g,b)=>[!!(g?.buttons||g?.group),ci(g?.visibility)==="custom",r&&!!g?.tap_action&&g.tap_action.action!=="navigate",p.get(b)]):typeof d,!!t.sub_button,!!this._draft]),m=()=>this._config,f=g=>this._emit(g);if(this._structure!==u){this._open=new Set([...this.shadowRoot.querySelectorAll("details[open]")].map(S=>S.dataset.key)),this._structure=u,this._forms=[],this._custom=[];let g=document.createElement("style");g.textContent=":host{display:block;color:var(--primary-text-color)}ha-form,section,details{display:block;margin-block:8px}details{border:1px solid var(--divider-color);border-radius:12px;padding:8px 12px}summary{cursor:pointer;min-height:32px;line-height:32px}h3{font-size:1rem;font-weight:600;margin:16px 0 4px}.tools{display:flex;gap:4px;justify-content:flex-end}button{min-height:40px;padding:4px 12px;border:0;border-radius:12px;background:var(--secondary-background-color);color:var(--primary-text-color);font:inherit;cursor:pointer}button:disabled{opacity:.42;cursor:default}button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color)}button ha-icon{--mdc-icon-size:18px}";let b=document.createElement("div");this.shadowRoot.replaceChildren(g,b);let h=S=>Ct[S][this._language];this._form(b,["family",...i?[]:[["layout",vr.filter(([S])=>dt[o].includes(S))]]],m,f),["compact","panel"].includes(n)&&this._form(b,["preset"],m,f),this._form(b,i?["name","hide_empty","alert_badge"]:r||n==="flow"||n==="energy_balance"?["name","alert_badge"]:["entity","name","icon","alert_badge"],m,f);let x=kr(t);if(x.length&&this._form(b,x,m,f),n==="room"&&this._roomMeasurements(b,m,f,p),l&&this._component(b,"signature-data-editor"),s){let S=n==="square"?["square_mode","auto_height"]:["compact_mode","value_style","controls"];this._form(b,S,m,f);let E=this._details(b,h("appearance"),"appearance");this._form(E,["image_url","color","secondary_entity","secondary_attribute","secondary_text"],m,f),this._form(this._details(b,h("actions"),"actions"),on,m,f)}!s&&!i&&!r&&!l&&(this._form(this._details(b,h("appearance"),"appearance"),["image_url","color"],m,f),this._form(this._details(b,h("actions"),"actions"),on,m,f));let k=!t.preset||t.preset==="hue"&&t.mode==="animation"||t.preset==="irrigation"&&t.role==="weekdays";!l&&k&&this._list(b,a,p),this._form(this._details(b,h("styles"),"styles"),["styles"],m,f);for(let S of["pin","reactions"]){let E=this._details(b,h(S),S),M=()=>{!E.open||E.children.length>1||(this._component(E,"signature-"+S+"-editor",S),this._refreshCustom())};E.addEventListener("toggle",M),M()}}for(let{form:g,read:b}of this._forms){let h={},x=b();for(let{name:k}of g.schema){let S=di(x,k);S!==void 0&&(h[k]=S)}Je(g,h)}this._refreshCustom();for(let g of this.shadowRoot.querySelectorAll("summary[data-row]")){let b=li(d?.[Number(g.dataset.row)]||this._draft);g.textContent=b.name||this._hass.states?.[b.entity]?.attributes.friendly_name||b.entity||Ct[r?"newLink":i?"newItem":"newSub"][this._language]}}_refreshCustom(){this._custom?.forEach(({element:t,option:n,alias:i})=>{t.hass=this._hass,n&&(t.cardConfig=this._config),t.value=n?this._config[n]??this._config[i]:this._config})}};customElements.get("signature-card-editor")||customElements.define("signature-card-editor",ui);var Br=`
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
${rt}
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
`;var cn=new WeakMap,Vr={action:"none"},Hr={action:"more-info"};function gt(e,t,n,i){let r=Number(e??t);return Number.isFinite(r)?Math.min(i,Math.max(n,r)):t}function ds(e){return{width:gt(e.footer_width,420,120,2400),bottom:gt(e.footer_bottom_offset,16,0,500),margin:gt(e.mobile_margin,24,0,48),blur:gt(e.blur,18,0,32),opacity:gt(e.opacity,45,0,100)}}function us(e){return e.tap_action!==void 0?e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0:e.path}function ps(e,t){let n=new URL(t),i=o=>o.replace(/\/+$/,"")||"/",r=i(n.pathname),a=-1;for(let[o,s]of e.entries()){let l=us(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let d=i(new URL(l,n).pathname);if(d===r)return o;a<0&&d.split("/")[1]&&d.split("/")[1]===r.split("/")[1]&&(a=o)}return a}function Ur(e){return Array.isArray(e)?e.flatMap(t=>typeof t=="string"?[{entity:t}]:!t||typeof t!="object"?[]:Array.isArray(t.group)?Ur(t.group).map(n=>({...n,visibility:[...t.visibility||[],...n.visibility||[]]})):[t]):[]}function pi(e){let n=e.layout==="navigation"?e.items??e.sub_button?.bottom:e.sub_buttons??e.sub_button?.main??e.sub_button,i=e.sub_button_styles||{};return Ur(n).map((r,a)=>{let o={...i[r.css_class]??i[a+1],...r},s=o.tap_action??(o.path?{action:"navigate",navigation_path:o.path}:o.entity?Hr:Vr);return{...o,tap_action:s}})}function ms(e){for(let t=e;t;t=t.parentElement||t.getRootNode()?.host)if(t.localName==="ha-panel-lovelace")return t}function $r(e){if(!e.visible)return;let t=ps(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let r=e.rows[i.index].control;n===t?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")}}function fs(e){let t=()=>$r(e),n=["location-changed","popstate","hashchange"];for(let r of n)window.addEventListener(r,t);e.stopRoutes=()=>{for(let r of n)window.removeEventListener(r,t)};let i=ms(e.root.host);if(i){let r=()=>{let a=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",a.left+"px"),e.card.style.setProperty("--panel-width",a.width+"px")};r(),e.observer=new ResizeObserver(r),e.observer.observe(i)}}function hs(e,t,n){let i=_("style");i.textContent=Br;let r=t==="navigation",a=_("ha-card",r?"structure-nav":"structure-header"),o=_(r?"nav":"div",r?"":n,a),s={root:e,card:a,frame:o,rows:[],rules:new Map,layout:t,variant:n};if(!r){let l=_(n==="section"?"h2":"h1","heading",o);s.heading=_("button","",l),s.headingArt=_("span","glyph",s.heading),s.headingText=_("span","label",s.heading),s.headingAlert=_("span","status",s.heading)}return s.group=_("div","group",o),r&&(s.empty=_("span","empty",o)),e.replaceChildren(i,a),cn.set(e,s),r&&fs(s),s}function gs(e){let t=_("button","item",e.group),n=_("span","glyph",t),i=_("span","caption",t),r=_("span","status",t);return{control:t,art:n,caption:i,badge:r}}function bs(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=Ue(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function Kr(e,t,n,i){let r=t.states?.[n],a=i.icon??r?.attributes?.icon,o=i.show_icon!==!1&&!!(a||n);e.hidden=!o,o&&((e._icon!==a||e._entity!==n||!e.firstChild)&&(e._icon=a,e._entity=n,e.replaceChildren(a?ue(a):Te(t,n,{}))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=r))}function Jr(e,t,n,i){let r=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],a=r.length&&de(t,{alert_manager:n},r);e.hidden=!a,!a&&e.firstChild&&e.replaceChildren(),a&&e.replaceChildren(a)}function ys(e,t,n,i,r){let{hass:a,root:o,config:s}=e,l=n.entity,d=a.states?.[l],p=!i&&/^(input_select|select)\./.test(l)&&(n.type==="select"||n.select_attribute==="options");bs(e,t,p),t.item=n,t.control.dataset.pinIndex=String(r+1);let u=t.selector?.el||t.control;if(u.dataset.classes=n.css_class||"",n.feedback_entity){let h=Date.parse(a.states?.[n.feedback_entity]?.state),x=h+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let k=Number.isFinite(h)&&h<=Date.now()&&x>0;u.toggleAttribute("data-feedback",k),k&&(t.feedbackTimer=setTimeout(()=>u.removeAttribute("data-feedback"),x))}else u.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let m=n.name??d?.attributes?.friendly_name??"",f=n.show_state||n.show_attribute||n.attribute||p?ke(a,l,n.attribute):"",g=[n.show_name===!0||!i&&n.show_name!==!1&&n.name?m:"",f].filter(Boolean).join(" · ");q(t.caption,g),t.caption.hidden=!g;let b=[m||(i?n.path||n.tap_action?.navigation_path:l)||"",f].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",b),t.control.title=b,Kr(t.art,a,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),p&&t.selector.update(a,l,b),!i){ze(t.art,{...n,show_background:!1},a,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let h=n.color_thresholds?t.art.style.color:$(n.background||n.color,"");u.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:h?`color-mix(in srgb, ${h} 16%, var(--surface))`:"",u.style.opacity=n.opacity==null?"":String(gt(n.opacity,1,0,1))}p||(Q(t.control,a,o.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),Jr(t.badge,a,xt(s.alert_manager,n.alert_manager),l)}function xs(e,t){if(e.connection!==e.hass.connection){for(let a of e.rules.values())a.release();e.rules.clear(),e.connection=e.hass.connection}let n=new Map;function i(a,o){if(!a||a.enabled===!1)return;if(!nt(a)){if(Array.isArray(a.conditions))for(let p of a.conditions)i(p,o);return}let s=it(a,o),l=JSON.stringify(s);if(n.set(a,l),e.rules.has(l)||!e.connection?.subscribeMessage)return;let d={active:!0,release(){this.active=!1,this.stop?.()}};e.rules.set(l,d),Promise.resolve(e.connection.subscribeMessage(p=>{!d.active||p.result===d.result||(d.result=p.result,queueMicrotask(()=>{d.active&&e.root.host.isConnected&&Zr(e)}))},{type:"subscribe_condition",condition:s})).then(p=>{d.active?d.stop=p:p()}).catch(()=>{})}for(let a of t)if(Array.isArray(a.visibility))for(let o of a.visibility)i(o,a.entity);let r=new Set(n.values());for(let[a,o]of e.rules)r.has(a)||(o.release(),e.rules.delete(a));return n}function Zr(e){let{hass:t,config:n,card:i}=e,r=e.layout==="navigation";e.itemsConfig!==n&&(e.items=pi(n),e.itemsConfig=n);let a=e.items,o=xs(e,a),s=[];for(a.forEach((l,d)=>{let p=e.rows[d]??(e.rows[d]=gs(e)),u=we(t,l.visibility,l.entity,m=>e.rules.get(o.get(m))?.result);u&&ys(e,p,l,r,d),(p.selector?.el||p.control).hidden=!u,u&&s.push({...l,index:d})});e.rows.length>a.length;){let l=e.rows.pop();clearTimeout(l.feedbackTimer),(l.selector?.el||l.control).remove()}if(e.group.hidden=!s.length,e.visible=s,r){e.frame.setAttribute("aria-label",n.name||"Navigation");let l=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",l),i.hidden=!s.length&&!l,e.empty.hidden=!!s.length,!s.length&&l&&q(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let d=ds(n);for(let[p,u]of Object.entries(d))i.style.setProperty("--"+p,p==="opacity"?u+"%":u+"px");$r(e)}else{let l=n.entity,d=n.name??t.states?.[l]?.attributes?.friendly_name??l??"";q(e.headingText,String(d)),e.heading.setAttribute("aria-label",String(d)),Kr(e.headingArt,t,l,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.icon_opacity_unavailable!=null)&&ze(e.headingArt,{...n,show_background:!1},t,l);let p=n.tap_action??(l?Hr:Vr);e.heading.disabled=p.action==="none"&&!n.hold_action&&!n.double_tap_action,Q(e.heading,t,e.root.host,l,{...n,tap_action:p}),Jr(e.headingAlert,t,n.alert_manager,l)}}function Gr(e,t,n,i){let r=i==="header"&&t.variant==="section"?"section":"page",a=cn.get(e);(!a||a.layout!==i||a.variant!==r||a.card.parentNode!==e)&&(dn(e),a=hs(e,i,r)),a.config=t,a.hass=n,Zr(a)}var Xr=(e,t,n)=>Gr(e,t,n,"header"),Yr=(e,t,n)=>Gr(e,t,n,"navigation");function dn(e){let t=cn.get(e);if(t){cn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect();for(let n of t.rules.values())n.release()}}function W(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Z(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function O(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&W(i,"class",t),i}function un(e,t){let n=O("style");n.textContent=t;let i=O("ha-card");return e.replaceChildren(n,i),i}function pn(e,t,n){let i=new Set(ce(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let r=[...i],a=de(t,n,r);a?(e.badge||(e.badge=O("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(a)):e.badge&&(e.badge.remove(),e.badge=void 0),xe(e.host,t,n,r)}var Et=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en",vs={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"};function mn(e,t){let n=e.locale?.number_format,i=n==="system"?void 0:vs[n]??Et(e);return new Intl.NumberFormat(i,{...t,useGrouping:n!=="none"})}var Qr=`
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
`;var fn=new WeakMap,mi=e=>e&&!["unknown","unavailable"].includes(e.state);function ws(e,t,n,i,r,a=r(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=e.filter(d=>d&&d.datetime!=null).map(d=>({...d,date:new Date(d.datetime)})).filter(d=>Number.isFinite(d.date.getTime())&&(t==="hourly"?d.date.getTime()>=o:r(d.date)>=a)).sort((d,p)=>d.date-p.date).slice(0,n),l=s.flatMap(d=>[F(d.temperature),F(d.templow)]).filter(d=>d!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function _s(e){let t=un(e,Qr),n=O("div","sw-canvas"),i=O("div","sw-clock"),r=O("time"),a=O("span");i.append(r,a),i.hidden=!0;let o=O("div","sw-current"),s=O("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=O("div"),d=O("div","sw-name"),p=O("div","sw-condition");l.append(d,p);let u=O("button","sw-current-temperature");u.type="button";let m=O("span"),f=O("span","sw-current-unit");u.append(m,f),o.append(s,l,u);let g=O("div","sw-current-metrics"),b=O("div","sw-toolbar"),h=O("div","sw-tabs");W(h,"role","group"),b.appendChild(h);let x=O("div","sw-forecast"),k=O("div","sw-status");W(k,"role","status");let S=O("div","sw-message"),E=O("ha-icon"),M=O("span");W(S,"role","status"),W(E,"aria-hidden","true"),S.append(E,M),S.hidden=!0;let C=O("div","sw-detail");W(C,"aria-live","polite");let L=O("span","sw-detail-title");C.appendChild(L),n.append(i,o,g,b,x,k,S,C),t.appendChild(n);let c={host:t,canvas:n,current:o,currentIcon:s,name:d,condition:p,temperature:u,temperatureValue:m,temperatureUnit:f,metrics:g,toolbar:b,tabs:h,forecast:x,status:k,detail:C,detailTitle:L,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};c.moreInfo=(N,w)=>{N.stopPropagation(),w&&Se(c.hass,e.host,w,{action:"more-info"},N.currentTarget)},u.addEventListener("click",N=>c.moreInfo(N,c.temperatureEntity)),c.stopSubscription=()=>{let N=c.subscription;N&&(N.active=!1,N.unsubscribe&&Promise.resolve(N.unsubscribe()).catch(()=>{}),c.subscription=null)},c.dispose=()=>{c.disposed=!0,c.stopSubscription(),c.connection?.removeEventListener?.("ready",c.retryForecast),clearTimeout(c.clockTimer),document.removeEventListener("visibilitychange",c.visibility),t.remove()},c.scheduleClock=()=>{if(clearTimeout(c.clockTimer),c.disposed||document.hidden)return;let N=c.layout==="strip"&&c.options.show_clock!==!1?6e4:36e5;c.clockTimer=setTimeout(()=>{c.render(!0),c.scheduleClock()},N-Date.now()%N+20)},c.visibility=()=>{document.hidden||c.render(!0),c.scheduleClock()},document.addEventListener("visibilitychange",c.visibility),c.retryForecast=()=>{c.phase!=="error"||c.disposed||(c.subscriptionKey=null,c.subscribe(),c.render())},c.subscribe=()=>{c.phase==="error"&&c.weather!==c.failedWeather&&(c.subscriptionKey=null);let N=[c.connection,c.entity,c.period,!!mi(c.weather),c.types.includes(c.period)];if(c.subscriptionKey&&N.every((A,z)=>A===c.subscriptionKey[z]))return;if(c.stopSubscription(),c.subscriptionKey=N,c.phase=mi(c.weather)?c.types.includes(c.period)?"loading":"unsupported":"unavailable",c.phase==="unavailable"?c.forecasts={}:c.phase==="unsupported"&&delete c.forecasts[c.period],c.phase!=="loading"||!c.connection?.subscribeMessage){c.phase==="loading"&&(c.phase="unavailable");return}let w=c.subscription={active:!0};c.connection.subscribeMessage(A=>{!w.active||c.disposed||(c.forecasts[c.period]=Array.isArray(A.forecast)?A.forecast:[],c.recordInputs=null,c.phase="ready",c.render(!0))},{type:"weather/subscribe_forecast",forecast_type:c.period,entity_id:c.entity}).then(A=>{w.active?w.unsubscribe=A:Promise.resolve(A()).catch(()=>{})}).catch(()=>{!w.active||c.disposed||(c.forecasts[c.period]=[],c.failedWeather=c.weather,c.phase="error",c.render(!0))})},c.readCurrent=N=>{let w=c.options.local?.[N],A=typeof w=="string"?{entity:w}:w||{},z=w!==void 0?c.hass.states[A.entity]:c.weather,j=mi(z)?w!==void 0?A.attribute?z.attributes?.[A.attribute]:z.state:N==="condition"?z.state:z.attributes?.[N]:null,B=N==="temperature"||N==="apparent_temperature"?"temperature_unit":N==="wind_speed"||N==="wind_gust_speed"?"wind_speed_unit":N==="precipitation"?"precipitation_unit":N==="pressure"?"pressure_unit":"",X={humidity:"%",uv_index:"",wind_bearing:"°"},G=A.unit??(w!==void 0&&!A.attribute?z?.attributes?.unit_of_measurement:null)??z?.attributes?.[B]??X[N]??c.weather?.attributes?.[B]??"",K=N==="condition"?j==null?null:String(j):N==="wind_bearing"&&F(j)===null&&j!=null&&String(j).trim()?String(j):F(j);return{value:K===null||typeof K=="string"?K:K*(F(A.scale)??1),unit:G,entity:w!==void 0?A.entity:c.entity,precision:A.precision}},c.format=(N,w=0)=>{if(N===null)return"—";w=Math.floor(Math.max(0,Math.min(2,F(w)??0)));let A="number|"+w;return c.formatters.has(A)||c.formatters.set(A,mn(c.hass,{minimumFractionDigits:w,maximumFractionDigits:w})),c.formatters.get(A).format(Object.is(N,-0)?0:N)},c.date=(N,w)=>{let A="date|"+w;return c.formatters.has(A)||c.formatters.set(A,new Intl.DateTimeFormat(w==="key"?"en-CA":c.language,{timeZone:c.timeZone,...w==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:w==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(c.hass.locale?.time_format)?{hourCycle:c.hass.locale.time_format==="12"?"h12":"h23"}:{}}:w==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:w==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),c.formatters.get(A).format(N)},c.conditionName=N=>N?c.hass.localize?.("component.weather.entity_component._.state."+N)||c.labels.conditions[N]||N:c.labels.unavailable;let P={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};c.icon=(N,w)=>{W(N,"icon","mdi:"+(P[w]||"weather-cloudy")),N.style.color=["sunny","partlycloudy","clear-night"].includes(w)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(w)?"var(--sw-rain)":"var(--sw-cloud)"};let y={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return c.render=(N=!1)=>{if(c.disposed)return;let w=Object.values(c.options.local||{}).map(T=>c.hass.states[typeof T=="string"?T:T?.entity]),A=new Date,z=c.layout==="strip"&&c.options.message_entity?c.hass.states[c.options.message_entity]?.state?.trim():"",j=z&&z!=="unknown"&&z!=="unavailable"?z:"",B=[j,c.optionsKey,c.weather,c.language,c.numberFormat,c.timeZone,c.hass.locale?.time_format,c.hass.config?.unit_system?.temperature,c.forecasts[c.period],c.period,c.phase,c.selected,Math.floor(A.getTime()/36e5),...w];if(!N&&c.inputs&&B.length===c.inputs.length&&B.every((T,R)=>T===c.inputs[R]))return;if(c.inputs=B,n.classList.toggle("message-slot",c.layout==="strip"&&!!c.options.message_entity),S.hidden=!j,Z(M,j),j){S.title=j;let R=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(j)?"mdi:cake-variant-outline":"mdi:message-text-outline";E.icon!==R&&(E.icon=R)}i.hidden=c.layout!=="strip"||c.options.show_clock===!1,i.hidden||(Z(r,c.date(A,"hour")),r.dateTime=A.toISOString(),Z(a,c.date(A,"shortdate")));let X=c.layout!=="strip"&&(c.options.show_current??(c.layout==="summary"||Object.keys(c.options.local||{}).length>0));if(c.current.hidden=!X,W(n,"data-layout",c.layout),W(n,"aria-label",c.options.name||c.configName||c.labels.weather),X){let T=c.readCurrent("temperature"),R=c.readCurrent("condition");Z(c.name,c.options.name||c.configName||c.weather?.attributes?.friendly_name||c.labels.weather),Z(c.condition,c.conditionName(R.value)),c.icon(c.currentIcon,R.value),Z(c.temperatureValue,c.format(T.value,T.precision??c.options.current_precision??1)),Z(c.temperatureUnit,T.value===null?"":T.unit),c.temperatureEntity=T.entity,W(c.temperature,"aria-label",c.labels.temperature+" · "+c.temperatureValue.textContent+" "+c.temperatureUnit.textContent)}let G=Array.isArray(c.options.current_metrics)?c.options.current_metrics:Object.keys(c.options.local||{}).filter(T=>y[T]);!G.length&&!Array.isArray(c.options.current_metrics)&&G.push("humidity","wind_speed");let K=new Set(G.filter(T=>y[T])),J=[...K].join("|");Object.entries(c.metricNodes).forEach(([T,R])=>{R.el.hidden=!X||!K.has(T)});for(let T of K){let R=c.metricNodes[T];if(!R){let Y=O("button","sw-metric");Y.type="button";let oe=O("ha-icon");W(oe,"icon","mdi:"+y[T]),W(oe,"aria-hidden","true");let Ae=O("span");Y.append(oe,Ae),c.metrics.appendChild(Y),R=c.metricNodes[T]={el:Y,value:Ae},Y.addEventListener("click",Me=>c.moreInfo(Me,R.entity))}let U=c.readCurrent(T);R.el.hidden=!X||c.options.local?.[T]===void 0&&U.value===null,R.entity=U.entity,Z(R.value,typeof U.value=="string"?U.value:c.format(U.value,U.precision??(T==="precipitation"?1:0))+(U.value===null||!U.unit?"":" "+U.unit)),W(R.el,"aria-label",c.labels[T]+" · "+R.value.textContent),W(R.el,"title",c.labels[T]),c.metricOrder!==J&&c.metrics.appendChild(R.el)}c.metricOrder=J,c.metrics.hidden=!X||!Object.values(c.metricNodes).some(T=>!T.el.hidden);for(let[T,R]of Object.entries(c.tabNodes))R.hidden=c.layout!=="summary"||!c.types.includes(T);for(let T of c.types){if(!c.tabNodes[T]){let U=O("button","sw-tab");U.type="button",c.tabs.appendChild(U),c.tabNodes[T]=U,U.addEventListener("click",Y=>{Y.stopPropagation(),c.period!==T&&(c.period=T,c.selected=0,c.selectedDate=null,c.subscribe(),c.render(!0))})}let R=c.tabNodes[T];Z(R,c.labels[T]),W(R,"aria-pressed",c.period===T),R.hidden=c.layout!=="summary"}c.tabs.hidden=c.layout!=="summary"||c.types.length<2,c.toolbar.hidden=c.tabs.hidden,W(c.tabs,"aria-label",c.labels.forecast);let ae=c.weather?.attributes?.temperature_unit||c.hass.config?.unit_system?.temperature||"",Ee=c.date(A,"key"),ne=j?Math.min(c.count,2):c.count,se=[c.forecasts[c.period],c.period,c.timeZone,ne,Math.floor(A.getTime()/36e5),["loading","ready"].includes(c.phase)];if(!c.recordInputs||se.some((T,R)=>T!==c.recordInputs[R])){let T=se[5]?c.forecasts[c.period]||[]:[];c.recordCache=ws(T,c.period,ne,A,R=>c.date(R,"key"),Ee),c.recordInputs=se}let{records:le,minimum:te,maximum:he}=c.recordCache;if(c.selectedDate){let T=le.findIndex(R=>R.datetime===c.selectedDate);c.selected=T<0?0:T}c.selected=Math.min(c.selected,Math.max(0,le.length-1)),c.selectedDate=le[c.selected]?.datetime||null,c.records=le;let We=he-te;if(le.forEach((T,R)=>{let U=c.entries[R];if(!U){let v=O("button","sw-entry");v.type="button";let I=O("span","sw-entry-label"),H=O("ha-icon","sw-entry-icon");W(H,"aria-hidden","true");let V=O("span","sw-high"),ie=O("span","sw-low"),ge=O("span","sw-range"),Ne=O("span","sw-range-fill"),Ve=O("span","sw-range-point");W(ge,"aria-hidden","true"),ge.append(Ne,Ve),v.append(I,H,V,ie,ge),c.forecast.appendChild(v),U=c.entries[R]={el:v,label:I,icon:H,high:V,low:ie,range:ge,fill:Ne,point:Ve},v.addEventListener("click",ve=>{ve.stopPropagation(),c.selected=R,c.selectedDate=c.records[R]?.datetime,c.render(!0),c.layout==="strip"&&c.moreInfo(ve,c.entity)})}let Y=F(T.temperature),oe=F(T.templow),Ae=c.date(T.date,"key")===Ee?c.labels.today:c.date(T.date,"day"),Me=c.period==="hourly"?c.date(T.date,"hour"):Ae+(c.period==="twice_daily"?`
`+(T.is_daytime===!1?c.labels.night:c.labels.day):"");Z(U.label,Me),c.icon(U.icon,T.condition),Z(U.high,c.format(Y,c.precision)+(Y===null?"":"°")),Z(U.low,c.period==="hourly"?"":c.format(oe,c.precision)+(oe===null?"":"°")),U.low.hidden=c.period==="hourly"&&c.layout!=="ranges",U.el.hidden=!1;let De=Y!==null&&oe!==null&&Y!==oe;U.fill.hidden=!De,U.point.hidden=De||Y===null,U.fill.style.left=(Math.min(Y??0,oe??0)-te)/We*100+"%",U.fill.style.width=Math.abs((Y??0)-(oe??0))/We*100+"%",U.point.style.left=((Y??0)-te)/We*100+"%",W(U.el,"aria-pressed",R===c.selected),W(U.el,"aria-label",c.date(T.date,"full")+(c.period==="hourly"?" "+c.date(T.date,"hour"):c.period==="twice_daily"?" "+(T.is_daytime===!1?c.labels.night:c.labels.day):"")+" · "+c.conditionName(T.condition)+" · "+c.labels.maximum+" "+U.high.textContent+(c.period==="hourly"?"":" · "+c.labels.minimum+" "+U.low.textContent)+" "+ae)}),c.entries.slice(le.length).forEach(T=>{T.el.hidden=!0}),c.forecast.hidden=!le.length,c.status.hidden=!!le.length,Z(c.status,c.labels[c.phase]||c.labels.empty),c.detail.hidden=c.layout==="strip"||c.options.show_details===!1||!le.length,le.length){let T=le[c.selected];Z(c.detailTitle,(c.period==="hourly"?c.date(T.date,"hour"):c.date(T.date,"full"))+(c.period==="twice_daily"?" · "+(T.is_daytime===!1?c.labels.night:c.labels.day):"")+" · "+c.conditionName(T.condition));let R={precipitation_probability:{icon:"water-outline",unit:"%",name:c.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:c.weather?.attributes?.precipitation_unit||"",name:c.labels.precipitation,precision:1},wind_speed:{icon:"weather-windy",unit:c.weather?.attributes?.wind_speed_unit||"",name:c.labels.wind_speed}};for(let[U,Y]of Object.entries(R)){let oe=c.detailNodes[U];if(!oe){let Me=O("span","sw-detail-metric"),De=O("ha-icon"),v=O("span");W(De,"icon","mdi:"+Y.icon),W(De,"aria-hidden","true"),Me.append(De,v),C.appendChild(Me),oe=c.detailNodes[U]={el:Me,value:v}}let Ae=F(T[U]);oe.el.hidden=Ae===null,Z(oe.value,c.format(Ae,Y.precision)+(Ae===null||!Y.unit?"":" "+Y.unit)),W(oe.el,"aria-label",Y.name+" · "+oe.value.textContent),W(oe.el,"title",Y.name)}}},c}function ea(e){fn.get(e)?.dispose(),fn.delete(e)}function ta(e,t,n){let i=fn.get(e),r=!i;i||(i=_s(e),fn.set(e,i));let a=i.layout,o=i.options?.show_clock;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,F(i.options.count)??(i.layout==="strip"?3:6)))),i.precision=Math.floor(Math.max(0,Math.min(1,F(i.options.precision)??0)));let s=Et(n),l=n.locale?.number_format,d=n.config?.time_zone||"UTC",p=[s,l,d,n.locale?.time_format].join("|");i.formatKey!==p&&(i.formatters.clear(),i.formatKey=p),i.language=s,i.numberFormat=l,i.timeZone=d;let u=s.toLowerCase().startsWith("fr");(!i.labels||i.french!==u)&&(i.french=u,i.labels=u?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let m=i.options.entity||t.entity,f=n.connection;(i.entity!==m||i.connection!==f)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=m,i.connection=f,i.period=null,f?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[m];let g=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,b])=>g&b).map(([b])=>b),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),pn(i,n,t),(r||a!==i.layout||o!==t.show_clock)&&i.scheduleClock()}var na=`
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

`;var hn=new WeakMap;function ks(e,t){let n=F(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function ia(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let r of e){let a=F(r.lu??r.lc),o=a===null?Date.parse(r.last_updated||r.last_changed):a*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:t(r.s??r.state)}))}return i?n:n.sort((r,a)=>r.time-a.time)}function Ss(e,t,n,{directionEntity:i,speedEntity:r,offset:a=0,speedFactor:o=null,calmThreshold:s=0}){let l=ia(e?.[i],C=>ks(C,a)),d=r?ia(e?.[r],F):[],p=Array(16).fill(0),u=Array.from({length:16},()=>Array(4).fill(0)),m=Array(16).fill(0),f=Array(16).fill(null),g=0,b=0,h=t,x=null,k=null,S=0,E=0;for(;h<n;){for(;g<l.length&&l[g].time<=h;)x=l[g++].value;for(;b<d.length&&d[b].time<=h;)k=d[b++].value;let C=Math.min(n,l[g]?.time??n,d[b]?.time??n),L=C-h;if(!r||k!==null&&k>=0){if(r&&k<=s)S+=L;else if(x!==null){let c=Math.round(x/22.5)%16;if(p[c]+=L,E+=L,r&&L>0&&(m[c]+=k*L,f[c]=Math.max(f[c]??k,k),o!==null)){let P=k*o;u[c][P<5?0:P<10?1:P<20?2:3]+=L}}}h=C}let M=E?p.indexOf(Math.max(...p)):null;return{bins:p,speedBins:u,speedTotals:m,speedMaxima:f,wind:E,calm:S,covered:E+S,dominant:M,start:t,end:n}}function As(e){let t=un(e,na),n=O("div","swr-card"),i=O("div","swr-toolbar"),r=O("div","swr-tabs");W(r,"role","group"),i.append(r);let a=O("div","swr-chart"),o=O("svg","swr-svg",!0);W(o,"viewBox","0 0 320 320"),W(o,"role","group");for(let w of[39,79,118]){let A=O("circle","swr-grid",!0);W(A,"cx",160),W(A,"cy",160),W(A,"r",w),o.append(A)}let s=O("path","swr-grid",!0);W(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(w,A)=>{let z=O("path","swr-band swr-band-"+A,!0);return W(z,"aria-hidden",!0),o.append(z),z})),d=Array.from({length:16},()=>{let w=O("path","swr-sector",!0);return W(w,"role","button"),o.append(w),w}),p=[[160,22],[298,160],[160,298],[22,160]].map(([w,A])=>{let z=O("text","swr-cardinal",!0);return W(z,"x",w),W(z,"y",A),o.append(z),z}),u=O("div","swr-tooltip");W(u,"role","status"),u.hidden=!0,a.append(o,u);let m=O("div","swr-legend");W(m,"role","img");let f=["< 5","5–10","10–20","≥ 20"].map((w,A)=>{let z=O("div","swr-legend-item"),j=O("span","swr-swatch swr-band-"+A),B=O("span");return W(j,"aria-hidden",!0),Z(B,w),z.append(j,B),m.append(z),B}),g=O("div","swr-legend-unit");Z(g,"km/h"),m.append(g);let b=O("div","swr-status");W(b,"role","status");let h=O("div","swr-footer"),x=O("div"),k=O("div","swr-frequency"),S=O("div","swr-calm"),E=O("div","swr-label"),M=O("div","swr-value");x.append(E,M);let C=O("div","swr-label"),L=O("div","swr-value");k.append(C,L);let c=O("div","swr-label"),P=O("div","swr-value");S.append(c,P),h.append(x,k,S),n.append(i,a,m,b,h),t.append(n);let y={host:t,canvas:n,toolbar:i,tabs:r,chart:a,svg:o,sectors:d,bands:l,cardinals:p,tooltip:u,legend:m,legendLabels:f,status:b,footer:h,dominantLabel:E,dominantValue:M,frequencyLabel:C,frequencyValue:L,calm:S,calmLabel:c,calmValue:P,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};y.clearTimer=()=>{clearTimeout(y.timer),y.timer=null},y.active=()=>!y.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let N=y.active();return y.resize=new ResizeObserver(()=>{let w=y.active();N!==w&&(N=w,w?y.load():y.clearTimer())}),y.resize.observe(t),y.schedule=()=>{if(y.clearTimer(),y.active()&&y.directionEntity&&typeof y.hass.callWS=="function"){let w=y.cache.get(y.period),A=y.retryAt||(w?.loadedAt||Date.now())+y.refresh*1e3,z=y.inFlight?y.refresh*1e3:Math.max(1e3,A-Date.now());y.timer=setTimeout(()=>{y.active()&&y.load()},z)}},y.dispose=()=>{y.disposed=!0,y.generation++,y.clearTimer(),y.cache.clear(),y.resize.disconnect(),y.connection?.removeEventListener?.("ready",y.retryHistory),document.removeEventListener("visibilitychange",y.visibility),t.remove()},y.retryHistory=()=>{y.phase!=="error"||y.disposed||(y.retryAt=0,y.load())},y.visibility=()=>{document.hidden?y.clearTimer():y.active()&&y.load()},document.addEventListener("visibilitychange",y.visibility),n.addEventListener("click",w=>{w.stopPropagation()}),a.addEventListener("click",w=>{d.includes(w.target)||(y.selected=null,y.hovered=null,y.render())}),d.forEach((w,A)=>{let z=()=>{y.hovered=null,y.selected=y.selected===A?null:A,y.render()};w.addEventListener("pointerenter",j=>{j.pointerType!=="touch"&&(y.hovered=A,y.render())}),w.addEventListener("pointerleave",()=>{y.hovered=null,y.render()}),w.addEventListener("click",j=>{j.stopPropagation(),z()}),w.addEventListener("keydown",j=>{j.key==="Enter"||j.key===" "?(j.preventDefault(),j.stopPropagation(),z()):j.key==="Escape"&&(y.selected=null,y.hovered=null,y.render())})}),y.load=async()=>{if(y.clearTimer(),!y.active())return;if(!y.directionEntity||typeof y.hass.callWS!="function"){y.phase="configuration",y.render();return}let w=y.period,A=y.cache.get(w);if(A&&Date.now()-A.loadedAt<y.refresh*1e3){y.phase="ready",y.render(),y.schedule();return}if(y.retryAt>Date.now()){y.render(),y.schedule();return}if(y.inFlight){y.schedule();return}let z=++y.generation,j=Date.now(),B=j-w*36e5;y.inFlight=!0,y.phase=A?"ready":"loading",y.render();try{let X=await y.hass.callWS({type:"history/history_during_period",start_time:new Date(B).toISOString(),end_time:new Date(j).toISOString(),entity_ids:[...new Set([y.directionEntity,y.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(y.disposed||z!==y.generation)return;y.cache.set(w,{data:Ss(X,B,j,y),loadedAt:Date.now()}),y.retryAt=0,y.phase="ready"}catch{if(y.disposed||z!==y.generation)return;y.phase="error",y.retryAt=Date.now()+y.refresh*1e3}finally{!y.disposed&&z===y.generation&&(y.inFlight=!1,y.render(),y.schedule())}},y.format=w=>y.number.format(w),y.duration=(w,A=!1)=>{let z=Math.round(w/6e4);return z<60?y.format(z)+" min":y.format(Math.floor(z/60))+" h"+(z%60?" "+(A?y.format(z%60).padStart(2,y.format(0)):y.format(z%60)+" min"):"")},y.sectorPath=(w,A,z=6)=>{let j=(G,K)=>{let J=(K-90)*Math.PI/180;return[160+G*Math.cos(J),160+G*Math.sin(J)].map(ae=>ae.toFixed(2)).join(" ")},B=w*22.5-9.5,X=w*22.5+9.5;return"M "+j(z,B)+" L "+j(A,B)+" A "+A.toFixed(2)+" "+A.toFixed(2)+" 0 0 1 "+j(A,X)+" L "+j(z,X)+" A "+z.toFixed(2)+" "+z.toFixed(2)+" 0 0 0 "+j(z,B)+" Z"},y.render=()=>{if(y.disposed)return;let w=[y.phase,y.period,y.cache.get(y.period)?.loadedAt,y.selected,y.hovered,y.formatKey,y.inFlight,y.showPeriodButtons].join("|");if(y.renderKey===w)return;y.renderKey=w,i.hidden=!y.showPeriodButtons,Z(E,y.labels.dominant),Z(C,y.labels.frequency),Z(c,y.labels.calmShort),S.hidden=!y.speedEntity,W(h,"data-has-calm",!!y.speedEntity),W(r,"aria-label",y.labels.period),W(o,"aria-label",y.labels.rose),[1,24,168].forEach((G,K)=>{let J=y.tabNodes[K];J||(J=O("button","swr-tab"),J.type="button",r.append(J),y.tabNodes[K]=J,J.addEventListener("click",ae=>{ae.stopPropagation(),y.period!==G&&(y.period=G,y.selected=null,y.hovered=null,y.generation++,y.inFlight=!1,y.retryAt=0,y.load())})),Z(J,y.labels.tabs[K]),W(J,"aria-pressed",y.period===G)}),p.forEach((G,K)=>Z(G,y.labels.cardinals[K]));let A=y.cache.get(y.period),z=A?.data,j=y.phase==="ready"&&z?.wind>0;a.hidden=!j,b.hidden=j,u.hidden=!0;let B=j&&y.speedEntity&&y.speedFactor!==null;if(m.hidden=!B,W(o,"data-speed-bands",!!B),W(m,"aria-label",y.labels.speedBands),W(n,"aria-busy",!!y.inFlight),Z(b,y.phase==="ready"?z?.calm>0?y.labels.calm:y.labels.empty:y.labels[y.phase]||y.labels.loading),Z(M,j?y.labels.directions[z.dominant]:y.phase==="ready"&&z?.calm>0?y.labels.calmShort:"—"),Z(L,j?y.format(z.bins[z.dominant]/z.wind*100)+" %":"—"),Z(P,y.speedEntity&&y.phase==="ready"&&z?.covered>0?y.duration(z.calm,!0):"—"),W(h,"title",z&&y.phase==="ready"?y.labels.coverage+" "+y.duration(z.covered)+" / "+y.duration(z.end-z.start)+(y.speedEntity?" · "+y.labels.calmShort+" "+(z.covered>0?y.duration(z.calm):"—"):""):""),W(h,"aria-description",h.getAttribute("title")),!j)return;let X=y.formatKey+"|"+y.speedUnit+"|"+!!B;if(y.chartData!==z||y.chartKey!==X){y.chartData=z,y.chartKey=X;let G=Math.max(...z.bins);y.sectorDetails=d.map((K,J)=>{let ae=z.bins[J],Ee=ae/z.wind*100,ne=y.labels.directions[J]+" · "+y.format(Ee)+" %",se=y.speedEntity&&ae?`
`+y.labels.mean+" : "+y.format(z.speedTotals[J]/ae)+(y.speedUnit?" "+y.speedUnit:"")+`
`+y.labels.maximum+" : "+y.format(z.speedMaxima[J])+(y.speedUnit?" "+y.speedUnit:""):"",le=ne+" · "+y.duration(ae)+se,te=0,he=We=>Math.sqrt(36+13888*We/G);return l[J].forEach((We,T)=>{let R=B?z.speedBins[J][T]:0;W(We,"d",R?y.sectorPath(J,he(te+R),he(te)):""),te+=R}),W(K,"d",ae?y.sectorPath(J,Math.sqrt(36+13888*ae/G)):""),W(K,"tabindex",ae?0:-1),W(K,"aria-hidden",!ae),W(K,"aria-label",le),se?ne+`
`+y.labels.duration+" : "+y.duration(ae)+se:le})}d.forEach((G,K)=>{W(G,"aria-pressed",y.selected===K),(y.hovered??y.selected)===K&&z.bins[K]&&(Z(u,y.sectorDetails[K]),u.hidden=!1)})},y}function ra(e){hn.get(e)?.dispose(),hn.delete(e)}function aa(e,t,n){let i=hn.get(e);i||(i=As(e),hn.set(e,i)),i.hass=n;let r=t,a=r.direction_entity||t.entity,o=r.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,d=F(r.direction_offset)??0,p=Math.max(0,F(r.calm_threshold)??0),u=Math.max(60,F(r.refresh_interval)??300),m=[1,24,168].includes(Number(r.hours))?Number(r.hours):24,f=r.show_period_buttons!==!1,g=[a,o,s,d,p].join("|"),b=i.connection!==n.connection;b&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==g||b)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=g,i.connection=n.connection,i.loadKey=null),i.directionEntity=a,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.offset=d,i.calmThreshold=p,i.refresh=u,(!i.period||i.defaultPeriod!==m||!f&&i.period!==m)&&(i.period=m,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=m,i.showPeriodButtons=f;let h=Et(n),x=h.toLowerCase().startsWith("fr"),k=n.locale?.number_format,S=h+"|"+k;i.formatKey!==S&&(i.number=mn(n,{maximumFractionDigits:1}),i.formatKey=S),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"});let E=r.color;if(i.colorInput!==E){i.colorInput=E;let C=$(E,null);C?i.canvas.style.setProperty("--swr-accent",C):i.canvas.style.removeProperty("--swr-accent")}let M=g+"|"+m+"|"+u;i.active()?i.loadKey!==M||!i.timer&&!i.inFlight?(i.loadKey=M,i.load()):i.render():i.clearTimer(),pn(i,n,t)}var Cs={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},zt=new Map,Mt=(e,t,n)=>Math.min(n,Math.max(t,e));function Lt(e,t,n){let i=Math.floor(Mt(F(n)??0,0,6)),r=e.locale?.number_format,a=r==="system"?void 0:Cs[r]??e.locale?.language??e.language,o=JSON.stringify([a,r,i]);return zt.has(o)||(zt.size>=48&&zt.clear(),zt.set(o,new Intl.NumberFormat(a,{useGrouping:r!=="none",minimumFractionDigits:i,maximumFractionDigits:i}))),zt.get(o).format(Object.is(t,-0)?0:t)}var oa=`:host {display:block; min-width:0}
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
`,sa=`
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
`;var gn=[1,2,3,4,5,6];function ee(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Nt(e,t){e.textContent!==t&&(e.textContent=t)}function pe(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&ee(i,"class",t),i}function la(e){let t=pe("style");t.textContent=oa;let n=pe("ha-card"),i=pe("div","sf-canvas");ee(i,"role","group");let r=pe("svg","sf-wires",!0);ee(r,"aria-hidden",!0),i.append(r),n.append(i),e.replaceChildren(t,n);let a={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o=u=>{u.key==="Tab"&&ee(i,"data-sf-keyboard","")},s=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",o,!0),document.addEventListener("pointerdown",s,!0),a.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let l=typeof IntersectionObserver!="function",d=u=>{let m=(u.animation?.currentTime??0)%1e3/1e3;return u.motionDirection<0?1-m:m},p=(u,m)=>{u.animation.currentTime=Math.min((u.motionDirection<0?1-m:m)*1e3,999.9999)};a.updateMotion=u=>{if(!u.direction||u.hidden||!u.length||!u.speed){u.particles.forEach(x=>{ee(x.flow,"display","none"),a.motionPreference?.matches?(x.animation?.cancel(),x.animation=null):x.animation&&x.animation.playState!=="paused"&&x.animation.pause()});return}if(!a.motionPreference?.matches&&(!l||document.hidden)){for(let{animation:x}of u.particles)x&&x.playState!=="paused"&&x.pause();return}let m=Math.min(u.demand,Math.max(1,Math.floor(u.length/14))),f=u.count!==m||u.spacedLength!==u.length,g=u.particles[0]?.animation?d(u.particles[0]):0;for(;u.particles.length<m;){let x=pe("g","sf-flow",!0),k=pe("path","sf-arrow",!0);ee(k,"d","M-3 -3 L0 0 L-3 3"),x.appendChild(k),x.style.setProperty("offset-path",u.motion),u.group.appendChild(x),u.particles.push({flow:x})}let b=u.direction<0?"reverse":"normal",h=u.speed/u.length;u.particles.forEach((x,k)=>{if(ee(x.flow,"display",k<m?"inline":"none"),a.motionPreference?.matches){x.animation?.cancel(),x.animation=null;let E=(k+.5)/m*100+"%";x.flow.style.getPropertyValue("offset-distance")!==E&&x.flow.style.setProperty("offset-distance",E);return}if(k>=m){x.animation&&x.animation.playState!=="paused"&&x.animation.pause();return}x.flow.style.getPropertyValue("offset-distance")!=="0%"&&x.flow.style.setProperty("offset-distance","0%");let S=f||!x.animation?(g+k/m)%1:d(x);x.animation?(x.motionDirection!==u.direction||f)&&(x.motionDirection!==u.direction&&x.animation.effect.updateTiming({direction:b}),x.motionDirection=u.direction,p(x,S)):(x.animation=x.flow.animate([{offsetDistance:"0%"},{offsetDistance:"100%"}],{duration:1e3,iterations:1/0,easing:"linear",direction:b}),x.motionDirection=u.direction,x.rate=null,p(x,S)),x.rate!==h&&(x.animation.updatePlaybackRate(h),x.rate=h),x.animation.playState==="paused"&&x.animation.play()}),u.count=m,u.spacedLength=u.length},a.motionChanged=()=>Object.values(a.edges).forEach(a.updateMotion),a.motionPreference?.addEventListener("change",a.motionChanged),a.fitValues=u=>{typeof requestAnimationFrame=="function"&&((u===void 0?gn:[u]).forEach(m=>a.fitTargets.add(m)),a.fitFrame===void 0&&(a.fitFrame=requestAnimationFrame(()=>{delete a.fitFrame;let m=[...a.fitTargets].filter(b=>!a.nodes[b].el.hidden),f=m.map(b=>a.nodes[b]);a.fitTargets.clear(),f.forEach(b=>{b.number.style.fontSize=""});let g=f.map(b=>{let h=b.number.getBoundingClientRect().width,x=b.value.parentElement.getBoundingClientRect().width-b.unit.getBoundingClientRect().width-2;return h>x&&x>0?parseFloat(getComputedStyle(b.value).fontSize)*x/h:null});f.forEach((b,h)=>{g[h]!==null&&(b.number.style.fontSize=g[h]+"px")}),a.updateLeftConnections(m)})))},a.updateLeftConnections=(u=[1,2,3])=>{if(!a.center)return;let m=u.filter(x=>[1,2,3].includes(x)&&!a.edges[x].hidden&&(x===2||i.classList.contains("sf-narrow")));if(!m.length)return;let{x:f,y:g}=a.center,b=i.getBoundingClientRect().left;m.map(x=>{let k=a.nodes[x],S=x===2?g:a.center[x],E=(k.unit.textContent?k.unit:k.number).getBoundingClientRect().right,M=Math.min(f-10,E-b+12);return[x,x===2?[[M,g],[f,g]]:[[M,S],[f,S],[f,g]]]}).forEach(([x,k])=>a.route(x,k))},a.draw=()=>{let u=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",u);let m=i.getBoundingClientRect();if(!m.width||!m.height)return;let f=m.width-(u?8:0);i.classList.toggle("sf-narrow",f<460),i.classList.toggle("sf-small",f<352);let g=C=>{let L=a.nodes[C].el.getBoundingClientRect();return{left:L.left-m.left,right:L.right-m.left,top:L.top-m.top,bottom:L.bottom-m.top,cx:(L.left+L.right)/2-m.left,cy:(L.top+L.bottom)/2-m.top}},b=g(1),h=g(3),x=g(5),k=m.width/2,S=m.height*a.middlePosition/100;a.center={x:k,y:S,1:b.cy,3:h.cy},ee(r,"viewBox","0 0 "+m.width+" "+m.height);let E=a.route=(C,L)=>{let c=a.edges[C],P=L.map((z,j)=>(j?"L":"M")+z.join(" ")).join(" ");if(c.line.getAttribute("d")===P)return;let y=c.length&&c.points?.length===L.length&&c.points.slice(1).every((z,j)=>z[0]===L[j+1][0]&&z[1]===L[j+1][1]),N=c.particles[0],w=y&&N?.animation?(1-d(N))*c.length:null;ee(c.line,"d",P);let A='path("'+P+'")';c.motion=A,c.particles.forEach(z=>z.flow.style.setProperty("offset-path",A)),c.length=L.slice(1).reduce((z,j,B)=>z+Math.hypot(j[0]-L[B][0],j[1]-L[B][1]),0),c.points=L,c.start=L[0][0],w!==null&&c.length&&p(N,Math.max(0,Math.min(1,1-w/c.length))),a.updateMotion(c)},M=i.classList.contains("sf-narrow");!a.edges[1].hidden&&!M&&E(1,[[k,b.bottom],[k,S]]),a.updateLeftConnections(),a.edges[5].hidden||E(5,[[k,S],[x.left,S]]),!a.edges[3].hidden&&!M&&E(3,[[k,h.top],[k,S]]);for(let C of[4,6]){if(a.edges[C].hidden)continue;let L=g(C);if(C===4){let c=a.nodes[C],P=Math.max(0,c.label.getBoundingClientRect().top-m.top-L.top),y=Math.max(c.number.getBoundingClientRect().bottom,c.unit.textContent.trim()?c.unit.getBoundingClientRect().bottom:-1/0,c.secondary.textContent.trim()?c.secondary.getBoundingClientRect().bottom:-1/0)-m.top,N=Math.max(0,L.bottom-y-P);E(C,[[L.cx,L.bottom-N],[L.cx,x.top-N]])}else E(C,[[L.cx,L.top],[L.cx,x.bottom]])}a.fitValues(),ee(a.junction,"cx",k),ee(a.junction,"cy",S)};for(let u of gn){let m=pe("div","sf-node sf-slot-"+u),f=pe("span","sf-icon"),g=pe("ha-icon");g.setAttribute("aria-hidden","true"),f.appendChild(g),f.appendChild(pe("ha-ripple"));let b=pe("span","sf-content"),h=pe("span","sf-label"),x=pe("span","sf-value"),k=pe("span"),S=pe("span","sf-unit");x.append(k,S);let E=pe("span","sf-secondary");for(let L of[m,x,E])L.dataset.pinIndex=String(u);b.append(h,x,E),m.append(f,b),i.appendChild(m),a.nodes[u]={el:m,icon:g,label:h,value:x,number:k,unit:S,secondary:E,iconBox:f};let M=pe("path","sf-line",!0),C=pe("g","sf-edge",!0);C.appendChild(M),r.appendChild(C),a.edges[u]={group:C,line:M,particles:[]}}return a.junction=pe("circle","sf-junction",!0),ee(a.junction,"r",3),r.appendChild(a.junction),typeof ResizeObserver=="function"&&(a.observer=new ResizeObserver(a.draw),a.observer.observe(i)),typeof IntersectionObserver=="function"&&(a.visibilityObserver=new IntersectionObserver(u=>{let{intersectionRect:m}=u.at(-1),f=m.width>0&&m.height>0;l!==f&&(l=f,a.motionChanged())},{threshold:Number.EPSILON}),a.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",a.motionChanged),a.dispose=()=>{a.observer?.disconnect(),a.visibilityObserver?.disconnect(),a.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",a.motionChanged),a.fitFrame!==void 0&&cancelAnimationFrame(a.fitFrame),a.motionPreference?.removeEventListener("change",a.motionChanged),document.removeEventListener("keydown",o,!0),document.removeEventListener("pointerdown",s,!0),Object.values(a.edges).forEach(u=>u.particles.forEach(m=>m.animation?.cancel()))},a}var bn=new WeakMap,Es=["imports","solar","discharges","exports","charges"],zs=["#4F91C5","#D29A36","#246B50"],Ms=/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/;function Ls(e){let t={};for(let i of Es){let r=e[i]??[];if(!Array.isArray(r)||r.some(a=>typeof a!="string"||a.length>200||!Ms.test(a)))return null;t[i]=[...new Set(r)]}let n=Object.values(t).flat();return!n.length||n.length>16||new Set(n).size!==n.length?null:{groups:t,ids:n}}function Ns(e,t){if(!e||!t||e.ids.some(p=>!Number.isFinite(t.get(p))||t.get(p)<0))return null;let n=p=>e.groups[p].reduce((u,m)=>u+t.get(m),0),i=n("imports"),r=n("discharges"),a=i+n("solar")+r-n("exports")-n("charges");if(!(a>0)||!Number.isFinite(a))return null;let o=Math.min(i,a),s=Math.max(0,a-o),l=Math.min(r,s),d=Math.max(0,s-l);return{total:a,values:[o,d,l],selfSufficiency:100*s/a}}function Ps(e){let t=_("style");t.textContent=sa;let n=_("ha-card"),i=_("div","seb-bar"),r=_("div","seb-tooltip"),a=_("span","seb-empty");i.setAttribute("role","group"),r.setAttribute("role","tooltip"),r.id="seb-tooltip",a.textContent="—";let o=_("span","seb-alert");n.append(i,r,a,o),e.replaceChildren(t,n);let s={card:n,bar:i,tooltip:r,empty:a,alert:o,buttons:[],active:null,timer:null},l=()=>{r.hidden=!0,s.active=null};s.show=u=>{let m=s.buttons[u];if(!s.balance||m.hidden)return l();s.active=u,r.textContent=m.getAttribute("aria-label"),r.hidden=!1};for(let u=0;u<3;u++){let m=_("button","seb-segment"),f=_("span","seb-label");m.setAttribute("aria-describedby",r.id),m.append(f),i.append(m),m.addEventListener("pointerenter",g=>{g.pointerType!=="touch"&&s.show(u)}),m.addEventListener("pointerleave",g=>{g.pointerType!=="touch"&&e.activeElement!==m&&l()}),m.addEventListener("focus",()=>s.show(u)),m.addEventListener("blur",l),m.addEventListener("click",g=>{g.stopPropagation(),s.show(u)}),s.buttons.push(m)}let d=u=>{u.composedPath().includes(n)||l()},p=()=>{clearTimeout(s.timer),document.hidden||yn(s)};return document.addEventListener("pointerdown",d),document.addEventListener("visibilitychange",p),n.addEventListener("keydown",u=>{u.key==="Escape"&&l()}),s.dispose=()=>{s.disposed=!0,clearTimeout(s.timer),document.removeEventListener("pointerdown",d),document.removeEventListener("visibilitychange",p)},l(),s}function ca(e){let{hass:t,config:n,balance:i}=e,r=(t.locale?.language||t.language||"").startsWith("fr"),a=r?["Réseau","Solaire","Batterie"]:["Grid","Solar","Battery"];if(e.bar.setAttribute("aria-label",n.name||(r?"Répartition de la consommation maison":"House energy balance")),e.empty.hidden=!!i,e.bar.hidden=!i,!i){e.tooltip.hidden=!0,e.active=null;return}for(let[o,s]of i.values.entries()){let l=Lt(t,100*s/i.total,1)+" %",d=n.segments?.[o]||{},p=e.buttons[o];p.hidden=s<=0,p.style.flexGrow=String(100*s/i.total),p.style.setProperty("--seb-color",d.color||zs[o]),p.setAttribute("aria-label",(d.name||a[o])+" · "+Lt(t,s,1)+" "+(n.unit||"kWh")+" · "+l),p.firstElementChild.textContent=l}e.active!==null&&e.show(e.active)}function yn(e){clearTimeout(e.timer);let{hass:t,sources:n,config:i}=e,r=i.time_zone||t.config?.time_zone||"UTC",a=Date.now(),o;try{o=_e(a,r)}catch{o=null}let s=JSON.stringify([n?.groups,r,o,t.user?.id]),l=t.connection||t;if((e.key!==s||e.connection!==l)&&Object.assign(e,{key:s,connection:l,request:null,balance:null}),ca(e),!n||o===null||document.hidden||typeof t.callWS!="function")return;let d=Yt(t,n.ids,r,a);e.request!==d&&(e.request=d,d.then(p=>{if(!(e.disposed||e.request!==d||e.key!==s)){if(_e(Date.now(),r)!==o)return yn(e);e.balance=Ns(n,p),ca(e)}})),e.timer=setTimeout(()=>yn(e),6e4-a%6e4+10)}function fi(e,t,n){let i=bn.get(e);(!i||i.card.parentNode!==e)&&(hi(e),i=Ps(e),bn.set(e,i)),i.config=t,i.hass=n,i.sources=Ls(t);let r=[...new Set([t.entity,...i.sources?.ids??[],...Object.keys(t.alert_manager?.entities||{})].filter(Boolean))],a=de(n,t,r);i.alert.replaceChildren(...a?[a]:[]),xe(i.card,n,t,r),yn(i)}function hi(e){bn.get(e)?.dispose(),bn.delete(e)}var xn=new WeakMap,pa=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function Ts(e,t){if(typeof e!="string")return;if(pa.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function da(e,t,n,i,r){let a=n[i],o=Ts(a,r),s=o&&e.states?.[o],l=typeof a=="string"&&pa.test(a.trim()),d=t[i+"_unit"],p,u="";if(l){let m=F(s?.state),f=m===null?null:F(m*(F(t[i+"_scale"])??1));if(f!==null){let g=t[i+"_precision"]??e.entities?.[o]?.display_precision??s.attributes?.suggested_display_precision??s.attributes?.display_precision;p=Lt(e,f,g),u=String(d??s.attributes?.unit_of_measurement??"")}else{let g=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),b=(e.locale?.language||e.language||"").startsWith("fr");p=g?i==="primary"?"—":b?"Indisponible":"Unavailable":s.state}}else{let m=t[i];p=String((m&&typeof m=="object"?m.text:m)??"").trim(),p?u=String(d??""):i==="primary"&&(p="—")}return{entity:o,state:s,direct:l,value:p,unit:u}}function js(e,t,n,i,r){let a=t.flow_entity?e.states?.[t.flow_entity]:i.direct?i.state:void 0,o=F(a?.state),s=F(t.flow_scale)??(t.flow_entity?1:F(t.primary_scale)??1),l=o===null?null:F(o*s*(t.invert_flow===!0?-1:1)),d=String(t.flow_unit??(t.flow_entity?a?.attributes?.unit_of_measurement:t.primary_unit??i.state?.attributes?.unit_of_measurement)??"").trim(),p=Math.max(0,F(t.deadband??n.deadband)??0),u=t.animate===!1||l===null||Math.abs(l)<=p?0:Math.sign(l),m=(k,S)=>F(t.animation?.[k])??F(n.animation?.[k])??S,f=Mt(Math.floor(m("max_arrows",5)),1,12),g=Math.max(1,m("reference",1e4)),b=d==="kW"?1e3:d==="MW"?1e6:1,h=1+(f-1)*Math.min(1,Math.abs(l??0)*b/g),x=r===void 0||Math.abs(h-r)>.6?Math.round(h):r;return{direction:u,demand:Mt(x,1,f),speed:Math.max(1,m("speed",24))}}function gi(e,t,n,i,r,a){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:r[a+"tap_action"]??o,hold_action:r[a+"hold_action"]??o,double_tap_action:r[a+"double_tap_action"]??{action:"none"}};Q(e,t,n,i,s);let l=Object.values(s).some(d=>(d?.action??d)!=="none");return ee(e,"aria-disabled",!l),ee(e,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function ua(e,t,n,i){let r=n.alert_manager?.show_badge===!1?null:Dt(t,n,i),a=r?JSON.stringify([r.id,r.state,r.icon,r.color,r.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==a&&(e.badgeKey=a,e.badge?.remove(),e.badge=r&&de(t,n,i),e.badge&&e.iconBox.append(e.badge))}function ma(e,t,n,i=t){let r=xn.get(e);(!r||r.host.parentNode!==e)&&(vn(e),r=la(e),xn.set(e,r));let a=r.hass,o=r.config===t&&r.original===i&&a&&a.language===n.language&&a.locale===n.locale&&a.entities===n.entities&&a.user===n.user&&a.connection===n.connection;r.config=t,r.original=i,r.hass=n;let s=t.slots||{},l=b=>!!(s[b]&&s[b].enabled!==!1),d=(n.locale?.language||n.language||"").startsWith("fr"),p=l(1)||l(4),u=l(3)||l(6),m=p===u?50:p?75:25,f=Mt(F(t.height)??310,280,600),g=!r.drawn||m!==r.middlePosition||f!==r.height;r.middlePosition=m,r.height=f,r.host.style.setProperty("--sf-full-height",f+"px"),ee(r.host,"data-sf-rows",1+Number(p)+Number(u)),r.canvas.style.setProperty("--sf-middle-position",m+"%"),ee(r.canvas,"aria-label",t.name||(d?"Flux":"Flows"));for(let b of gn){let h=r.nodes[b],x=r.edges[b],k=s[b]||{},S=i.slots?.[b]||k,E=!l(b),M=E||[4,6].includes(b)&&!l(5);if((h.el.hidden!==E||x.hidden!==M)&&(g=!0),h.el.hidden=E,x.hidden=M,ee(x.group,"display",M?"none":"inline"),E){x.wasHidden=!0,r.updateMotion(x);continue}if(o&&h.sourceIds&&h.sourceIds.every((B,X)=>n.states?.[B]===h.sourceStates[X])){ua(h,n,t,h.sourceIds);continue}let C=da(n,k,S,"primary",t.entity),L=da(n,k,S,"secondary",t.entity),c=L.value+(L.unit?" "+L.unit:""),P=String(k.name??C.state?.attributes?.friendly_name??(d?"Emplacement ":"Slot ")+b),y=$(k.color,"var(--secondary-text-color, #676767)"),N=k.icon||C.state?.attributes?.icon||"mdi:flash",w=js(n,k,t,C,x.demand),A=x.wasHidden!==M||x.direction!==w.direction||x.speed!==w.speed||x.demand!==w.demand;Object.assign(x,w,{wasHidden:M}),h.el.style.getPropertyValue("--sf-color")!==y&&(h.el.style.setProperty("--sf-color",y),x.group.style.setProperty("--sf-color",y)),(h.number.textContent!==C.value||h.unit.textContent!==(C.unit?" "+C.unit:""))&&r.fitValues(b),b===4&&h.secondary.textContent!==c&&(g=!0),Nt(h.label,P),Nt(h.number,C.value),Nt(h.unit,C.unit?" "+C.unit:""),Nt(h.secondary,c),ee(h.secondary,"title",c),ee(h.icon,"icon",N),ee(x.group,"data-direction",w.direction),A&&r.updateMotion(x);let z=[...new Set([C.entity,L.entity,k.flow_entity].filter(Boolean))];h.sourceIds=z,h.sourceStates=z.map(B=>n.states?.[B]),ua(h,n,t,z),ee(h.el,"aria-label",[P,C.value+(C.unit?" "+C.unit:""),c].filter(Boolean).join(" · ")),ee(h.value,"aria-label",(d?"Ouvrir les détails":"Show details")+" · "+P),gi(h.el,n,e.host,C.entity,k,""),gi(h.value,n,e.host,C.entity,k,"primary_");let j=gi(h.secondary,n,e.host,L.entity,k,"secondary_");h.secondary.classList.toggle("sf-detail",!!c&&j),c||ee(h.secondary,"tabindex",-1)}xe(r.host,n,t,ce(i)),ee(r.junction,"display",[1,2,3,5].some(l)?"inline":"none"),g&&r.draw(),r.drawn=!0}function vn(e){xn.get(e)?.dispose(),xn.delete(e),hi(e)}var Pt=new Map;function jt(e,t){let n=JSON.stringify([e,t]);return Pt.has(n)||(Pt.size>=32&&Pt.clear(),Pt.set(n,new Intl.DateTimeFormat(e,t))),Pt.get(n)}function fa(e,t){let n=jt("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});return Object.fromEntries(n.formatToParts(e).filter(i=>i.type!=="literal").map(i=>[i.type,Number(i.value)]))}function wn(e,t,n){return _e(e,n,t)}var _n=(e,t)=>jt("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}).format(e),Tt=new Map;function ha(e,t){let n=_n(e,t),i=t+";"+n;return Tt.has(i)||(Tt.size>=8&&Tt.clear(),Tt.set(i,{today:n,tomorrow:_n(wn(e,1,t),t),cutoff:wn(e,0,t),first:wn(e,-7,t),last:wn(e,366,t)})),Tt.get(i)}var et=e=>["true","yes","on","1"].includes(String(e).trim().toLowerCase());function Is(e){if(!Array.isArray(e))throw Error("Invalid calendar response");let t=n=>Date.parse(typeof n=="string"?n:n?.dateTime);return e.map(n=>{let i=t(n.start),r=t(n.end);return{start:i,end:r,station:String(n.summary??"").trim().toLowerCase(),seconds:Math.round((r-i)/1e3),manual:["manual run","run once"].includes(String(n.description??"").trim().toLowerCase())}}).filter(n=>Number.isFinite(n.start)&&n.end>=n.start).sort((n,i)=>n.start-i.start)}var ga=new WeakMap;function ba(e,t){let n=e.connection??e,i=t.calendar||t.entity,r=t.logging_entity,a=t.logging_attribute||"logging_enabled",o=JSON.stringify([i,r,a]),s=ga.get(n);if(s||ga.set(n,s=new Map),s.has(o))return s.get(o);let l=new Set,d=new Map,p,u=0,m=!1,f=null,g,b,h=[],x={status:"loading",add(S){l.add(S),p??=setInterval(k,6e4)},remove(S){l.delete(S),!l.size&&(clearInterval(p),p=void 0,u++,s.get(o)===x&&s.delete(o))},read(S,E=Date.now()){let M=S.states?.[i];if(!M||["unavailable","unknown"].includes(M.state)){u++,m=!1,f=null,b=void 0,h=[],d.clear(),x.status=M?"unavailable":"missing";return}let C=S.config?.time_zone||"UTC",L=ha(E,C),c=et(S.states?.[r]?.attributes?.[a]),P=JSON.stringify([C,L.today,c]),y=E-f;if(g===P&&(m||f!==null&&y<(x.status==="error"?6e4:3e4)))return;let N=JSON.stringify([P,Object.keys(S.states).filter(z=>z===i||z.includes("opensprinkler")).sort().map(z=>[z,S.states[z]?.last_updated])]);if(x.status==="ready"&&b===N&&y<9e5)return;b=N,g=P,m=!0,f=E,x.status="loading";let w=++u,A=new URLSearchParams({start:new Date(L.first).toISOString(),end:new Date(L.last).toISOString()});Promise.resolve().then(()=>S.callApi("get","calendars/"+encodeURIComponent(i)+"?"+A)).then(z=>{w===u&&(h=Is(z),x.status="ready")}).catch(()=>{w===u&&(h=[],x.status="error")}).finally(()=>{w===u&&(m=!1,d.clear(),k())})},view(S,E,M,C){let L=[...new Set((Array.isArray(S)?S:[]).map(N=>String(N).trim().toLowerCase()).filter(Boolean))].sort(),c=ha(E,M),P=JSON.stringify([L,c.cutoff,C]);if(!d.has(P)){let N=h.filter(A=>L.includes(A.station)),w=C?N.filter(A=>A.start>=c.first&&A.end<=c.cutoff&&A.end-A.start>=6e4).reverse():[];d.size>=32&&d.clear(),d.set(P,{stationEvents:N,history:w})}let y=d.get(P);return{history:y.history,next:y.stationEvents.find(N=>N.start>=E),today:c.today,tomorrow:c.tomorrow}}};function k(){for(let S of[...l])S()}return s.set(o,x),x}function ya(e){let t=Math.floor(e/3600),n=[Math.floor(e/60)%60,e%60].map(i=>String(i).padStart(2,"0")).join(":");return t?String(t).padStart(2,"0")+":"+n:n}function bi(e,t,n,i){let r=fa(e,n).year===fa(t,n).year?{}:{year:"numeric"};return jt(i,{timeZone:n,day:"numeric",month:"short",...r}).format(e)}var tt=new WeakMap,kn={action:"more-info"},va=Vt+`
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
`;function me(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function yi(e){e.reader?.remove(e.refresh),e.reader=void 0}function It(e){let t=tt.get(e);if(t){tt.delete(e),yi(t),t.delegated&&Kt(e);for(let n of t.routeEvents??[])window.removeEventListener(n,t.refresh);Pe(t,!0)}}function wa(e,t){let n=tt.get(e);if(n&&n.kind===t)return n;It(e);let i=_("style");i.textContent=va;let r=_("ha-card","equipment "+t);return e.replaceChildren(i,r),n={kind:t,card:r,root:e},tt.set(e,n),n}function _a(e,t,n){let i=[...new Set([...ce(t),t.calendar,...[...Array.isArray(t.lights)?t.lights:[],...Array.isArray(t.scenes)?t.scenes:[]].map(a=>xi(a).entity)].filter(Boolean))];e.badge??=_("span","badge-slot",e.card);let r=de(n,t,i);e.badge.replaceChildren(...r?[r]:[]),xe(e.card,n,t,i)}function ka(e,t,n,i){let r=tt.get(e);if(r?.kind!==i&&(It(e),r={kind:i,delegated:!0,root:e},tt.set(e,r)),r.raw!==t){r.raw=t;let a=t.sub_buttons??t.sub_button,s=(Array.isArray(a)?a:[...a?.main??[],...a?.bottom??[]]).flatMap(l=>l?.buttons??[l]).map(xi);i==="weekdays"&&s.forEach((l,d)=>{s[d]={...l,show_icon:l.show_icon??!!l.entity}}),i==="animation"&&!s.length&&t.entity?.startsWith("switch.")&&s.push({entity:t.entity,type:"switch"}),i==="animation"&&(r.animations=s.map(l=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(l.css_class)?l.css_class:null),s.forEach((l,d)=>{r.animations[d]&&(s[d]={...l,type:"switch",tap_action:l.tap_action??{action:"none"}})})),r.compact={...t,controls:"none",sub_buttons:s,show_icon:i==="weekdays"?!1:t.show_icon,show_state:i==="weekdays"?!1:t.show_state}}if(i==="animation"&&t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(r.compact.state=Aa(n,t)),$t(e,r.compact,n),(!r.style?.isConnected||r.style.parentNode!==e)&&(r.style=_("style","",e),r.style.textContent=va),e.querySelector("ha-card")?.classList.add(i),i==="weekdays")for(let a of e.querySelectorAll(".subs .sub[data-pin-index]")){let o=r.compact.sub_buttons[Number(a.dataset.pinIndex)-1],s=n.states?.[o?.entity??t.entity]?.state;s==="on"||s==="off"?a.setAttribute("aria-pressed",String(s==="on")):a.removeAttribute("aria-pressed")}r.animations&&r.animations.forEach((a,o)=>{if(!a)return;let s=e.querySelector('[data-pin-index="'+(o+1)+'"]');s&&(s.setAttribute("aria-checked",String(a==="hue-animation-stop")),s.disabled=a==="hue-animation-disabled")})}function Sa(e,t){let n=e.available==null?!0:et(e.available),i=et(e.selected);if(e.status!=null)try{let r=typeof e.status=="string"?JSON.parse(e.status):e.status;n=et(r?.available),i=et(r?.selected)}catch{n=i=!1}return{available:n&&!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||String(e.entity).startsWith("scene.")),selected:i}}function Os(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function Fs(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function Aa(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return ke(e,n,i);let r=e.states?.[n],a=r?.attributes?.brightness;return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(r?.state)||!Number.isFinite(a)||a<=0?ke(e,n):e.formatEntityAttributeValue?.(r,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(a,255)/255)}function Ws(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function Ca(e,t,n){let i=_("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let r=t==="light"?ue("mdi:lightbulb"):null;r&&i.append(r);let a=_("span","name",i),o=t==="light"?_("span","state",i):null;return{button:i,name:a,state:o,icon:r,mode:t}}function Ea(e,t,n,i){let r=i.states?.[n.entity],{available:a,selected:o}=Sa(n,r),s=n.name??r?.attributes?.friendly_name??n.entity??"";q(e.name,s),e.button.disabled=!a,e.button.setAttribute("aria-label",s);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",Os(n.palette)),e.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:kn;else{e.state.hidden=n.show_state===!1,q(e.state,Aa(i,n));let d=r?.attributes?.rgb_color;e.icon.icon=n.icon||r?.attributes?.icon||"mdi:lightbulb",e.icon.style.color=r?.state==="on"&&Array.isArray(d)&&d.length===3&&d.every(p=>Number.isFinite(p)&&p>=0&&p<=255)?"rgb("+d.join(",")+")":"",e.button.setAttribute("aria-pressed",String(r?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:kn}Q(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function za(e,t){let n=_("div","brightness",e),i=_("button","preset-main",n),r=ue("mdi:lightbulb");_("span","icon",i).append(r);let a=_("span","name",i),o=_("output","",i),s=_("input","",n);s.type="range",s.min="0",s.max="100",s.step="1",s.dataset.pinIndex="1";let l={wrap:n,button:i,name:a,out:o,input:s,icon:r};return s.addEventListener("pointerdown",()=>{l.dragging=!0}),s.addEventListener("pointercancel",()=>{l.dragging=!1,Sn(l,t,l.config,l.hass)}),s.addEventListener("input",()=>{s.style.setProperty("--brightness",s.value+"%"),q(o,s.value+" %")}),s.addEventListener("change",()=>{l.dragging=!1;let d=Ws(l.config.entity,s.value);!s.disabled&&d&&Se(l.hass,t,l.config.entity,d,s)===!1&&Sn(l,t,l.config,l.hass)}),s.addEventListener("pointerup",()=>{l.dragging=!1}),s.addEventListener("blur",()=>{l.dragging=!1}),l}function Sn(e,t,n,i){e.hass=i,e.config=n;let r=i.states?.[n.entity],a=Fs(r),{available:o}=Sa(n,r),s=r?.attributes?.supported_color_modes;e.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(d=>d==="onoff"||d==="unknown"),e.wrap.style.setProperty("--accent",$(n.color)),e.icon.icon=n.icon||r?.attributes?.icon||"mdi:lightbulb";let l=n.name??r?.attributes?.friendly_name??n.entity??"";q(e.name,l),e.dragging||(e.input.value=String(a??0),e.input.style.setProperty("--brightness",e.input.value+"%"),q(e.out,a==null?"—":a+" %")),e.input.setAttribute("aria-label",me(i,"Luminosité","Brightness")+" · "+l),Q(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??kn})}function xi(e){return typeof e=="string"?{entity:e}:e??{}}function Ds(e,t,n){let i=e.root.host;e.group||(e.group=_("div","group",e.card),e.cells=new Map),t.entity?(e.brightness??=za(e.group,i),e.group.prepend(e.brightness.wrap),Sn(e.brightness,i,t,n)):e.brightness&&(e.brightness.wrap.remove(),e.brightness=void 0);let r=t.entity?1:0;for(let[a,o]of[["lights","light"],["scenes","scene"]]){let s=Array.isArray(t[a])?t[a].map(xi):[];e[a]||(e[a]=_("div","grid "+a,e.group));let l=e[a];l.hidden=!s.length,s.forEach((d,p)=>{let u=a+p,m=e.cells.get(u);m?m.button.dataset.pinIndex=String(++r):(m=Ca(l,o,++r),e.cells.set(u,m)),m.button.hidden=!we(n,d.visibility,d.entity),Ea(m,i,d,n)});for(let[d,p]of e.cells)d.startsWith(a)&&Number(d.slice(a.length))>=s.length&&(p.button.remove(),e.cells.delete(d))}}function Ma(e,t,n){let i=t.mode||"light";if(i==="animation"){ka(e,t,n,"animation");return}let r=wa(e,"hue-"+i),a=e.host;i==="brightness"?(r.control??=za(r.card,a),Sn(r.control,a,t,n)):i==="popup"?Ds(r,t,n):(r.tile??=Ca(r.card,i==="scene"?"scene":"light"),Ea(r.tile,a,t,n)),_a(r,t,n)}function Rs(e,t){let n=e.root.host;return!t.popup||n.editMode||n.preview?!0:window.location.hash===t.popup}function qs(e,t){if(!!t.popup==!!e.routeEvents)return;let n=["hashchange","popstate","location-changed"];if(t.popup){for(let i of n)window.addEventListener(i,e.refresh);e.routeEvents=n}else{for(let i of e.routeEvents)window.removeEventListener(i,e.refresh);e.routeEvents=void 0}}function xa(e,t,n){return jt(n,{timeZone:t,hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(e)}function Bs(e,t,n,i,r){let a=Date.now(),o=i.config?.time_zone||"UTC",s=i.language??i.locale?.language??"fr",l=et(i.states?.[n.logging_entity]?.attributes?.[n.logging_attribute||"logging_enabled"]),{next:d,history:p,today:u,tomorrow:m}=r.view(n.stations,a,o,l),f=r.status,g=f==="ready";if(t==="history"){if(e.data!==p||e.locale!==s||e.tz!==o){e.table??=_("table","table-card",e.card),e.table.setAttribute("aria-label",me(i,"Historique des arrosages","Irrigation history"));let b=_("tbody");for(let h of p){let x=_("tr","",b);for(let k of[bi(h.start,a,o,s),xa(h.start,o,s),h.manual?me(i,"Manuel / commande HA","Manual / HA command"):me(i,"Programme automatique","Scheduled program"),ya(h.seconds)])q(_("td","",x),k)}e.table.replaceChildren(b),e.data=p,e.locale=s,e.tz=o}}else{e.button||(e.button=_("button","preset-main frame",e.card),t==="next"&&(e.icon=ue("mdi:calendar-clock"),_("span","icon",e.button).append(e.icon)),e.title=_("span","name",e.button),e.reading=_("span","reading",e.button),e.sub=_("span","state",e.reading),e.value=_("strong","",e.reading));let b=n.calendar||n.entity;if(Q(e.button,i,e.root.host,b,{...n,tap_action:n.tap_action??(b?kn:{action:"none"})}),t==="next"){e.button.style.setProperty("--accent",$(n.color,g?"#29958a":"#818181")),q(e.title,me(i,"Prochain arrosage prévu","Next irrigation"));let h=g&&d?_n(d.start,o):null;q(e.sub,h===null?"":h===u?me(i,"Aujourd’hui","Today"):h===m?me(i,"Demain","Tomorrow"):bi(d.start,a,o,s)),q(e.value,g?d?xa(d.start,o,s):me(i,"Aucun prévu","None scheduled"):f==="loading"?me(i,"Chargement…","Loading…"):me(i,"Indisponible","Unavailable"))}else{let h=g?l?me(i,"Aucun arrosage sur les 7 derniers jours","No irrigation in the last 7 days"):me(i,"Journalisation désactivée","Logging disabled"):f==="loading"?me(i,"Chargement de l’historique…","Loading history…"):f==="missing"?me(i,"Calendrier introuvable","Calendar not found"):me(i,"Calendrier indisponible","Calendar unavailable"),x=g?l?me(i,"Les commandes manuelles apparaissent le lendemain","Manual commands appear the following day"):me(i,"Activer les logs dans OpenSprinkler","Enable logging in OpenSprinkler"):f==="loading"?me(i,"Lecture du calendrier","Reading calendar"):f==="missing"?b:me(i,"Historique temporairement indisponible","History temporarily unavailable");q(e.title,h),q(e.sub,x),q(e.value,"")}}Pe(e,t==="history"?g&&!!p.length:t==="empty"?!g||!p.length:!0),_a(e,n,i)}function vi(e,t,n){let i=t.role||"next";if(i==="weekdays"){ka(e,t,n,"weekdays");return}let r=wa(e,"irrigation-"+i);if(r.hass=n,r.config=t,r.refresh??=()=>{e.host.isConnected&&tt.get(e)===r&&vi(e,r.config,e.host.hass??r.hass)},qs(r,t),!Rs(r,t)){yi(r),Pe(r,!1);return}let a=ba(n,t);r.reader!==a&&(yi(r),r.reader=a,a.add(r.refresh)),r.reader.read(n),Bs(r,i,t,n,r.reader)}var La=Symbol("signature-reaction-dispatched"),wi=Symbol("signature-reaction-is-current"),Na=e=>/\{[\{%#]/.test(e);function Pa(e,t,n,i,r){let a=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),d=new Set,p=[],u=[],m=new Map,f=new Set,g=v=>{let I=Number(v);return Number.isFinite(I)&&I>0?Math.min(I,86400)*1e3:0},b=()=>a.location.pathname+a.location.search+a.location.hash,h=v=>v===!0||v===1||["true","on","yes","1"].includes(String(v).trim().toLowerCase()),x=v=>typeof v=="string"?v.trim()||null:Number.isFinite(v)?v:null,k=(v,I)=>!I||Object.entries(I).every(([H,V])=>V&&typeof V=="object"&&!Array.isArray(V)?k(v?.[H],V):JSON.stringify(v?.[H])===JSON.stringify(V)),S={capture:!0,passive:!0},E=!1,M,C=o.now(),L=!1,c,P,y=!1,N=v=>{let I=v.host,H=I.hass??v.hass,V=I._config??v.config;return I.isConnected&&!I.editMode&&!I.preview&&H?.connection===e&&H?.user?.id===t&&!!H?.user?.is_admin===v.admin&&V?.reactions===v.options},w=()=>{if(P&&N(P))return P;P=void 0;for(let v of d)if(N(v)){P=v;break}return P},A=()=>!E&&!L&&e.connected!==!1&&!!w(),z=(v,I)=>{v.warning!==I&&(v.warning=I,i.console.warn("Signature Reactions [règle "+v.number+"]: "+I))},j=v=>{if(v)try{Promise.resolve(v()).catch(()=>{})}catch{}},B=v=>{l(v.delayTimer),v.delayTimer=void 0,v.generation++;for(let I of[...f])I.entry===v&&I.cancel()},X=(v,I,H)=>{let V=m.get(v);V||(V={active:!0,callbacks:new Set([H])},m.set(v,V),Promise.resolve(e.subscribeMessage(ie=>{if(V.active&&!E)for(let ge of V.callbacks)ge(ie)},I)).then(ie=>{V.active?V.unsubscribe=ie:j(ie)}).catch(()=>{if(!(!V.active||E))for(let ie of p)ie.subscription===v&&z(ie,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),V.callbacks.add(H)},G=v=>{v.defaultPrevented||v.detail?.[La]?.()},K=(v,I,H)=>{let V=w();if(!A()||!V||!v?.action||v.action==="none"||v.action==="navigate"&&!le(v.navigation_path))return;let ie={action:"tap",config:{entity:V.config.entity,tap_action:v}},ge=b();ie[wi]=()=>A()&&N(V)&&b()===ge&&(!H||H()),I&&(ie[La]=I),V.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:ie}))},J=v=>typeof v=="string"?Na(v):v&&typeof v=="object"&&Object.values(v).some(J),ae=async(v,I,H,V)=>{if(!V)return I;let ie=!1,ge=v.data,Ne=async ve=>Array.isArray(ve)?Promise.all(ve.map(Ne)):ve&&typeof ve=="object"?Object.fromEntries(await Promise.all(Object.entries(ve).map(async([He,fe])=>[He,await Ne(fe)]))):typeof ve!="string"||!Na(ve)?ve:new Promise(He=>{let fe={active:!0,entry:v};f.add(fe);let bt=Re=>{fe.active&&(fe.active=!1,l(fe.timer),f.delete(fe),j(fe.unsubscribe),He(Re))};fe.cancel=()=>{ie=!0,bt(void 0)},fe.timer=s(fe.cancel,1e4),Promise.resolve(e.subscribeMessage(Re=>{Re?.error||!A()||H!==v.generation?fe.cancel():bt(Re?.result)},{type:"render_template",template:ve,variables:{event:{data:ge},user_id:t},report_errors:!0})).then(Re=>{fe.active?fe.unsubscribe=Re:j(Re)}).catch(fe.cancel)}),Ve=await Ne(I);return ie?(A()&&H===v.generation&&z(v,"paramètre Jinja invalide ou indisponible ; action annulée."),null):Ve},Ee=()=>{c&&(l(c.timer),c=null)},ne=()=>{for(let v of u)c&&(l(v.idleTimer),v.idleTimer=void 0),!v.idleTimer&&!v.idleFired&&!c&&!E&&(v.idleTimer=s(()=>{if(v.idleTimer=void 0,o.now()<C+v.idleAfter){ne();return}A()&&(v.idleFired=!0,y=!0,he(v,{}))},Math.max(0,C+v.idleAfter-o.now())))},se=()=>{let v=c;if(!(!v||!A())){if(Ee(),!v.expected||b()===v.expected){let I=v.entry.generation;K(v.action,void 0,()=>v.entry.generation===I)}C=o.now(),ne()}},le=v=>{if(typeof v!="string"||!v||!/^(\/|\?|#)/.test(v)||v.startsWith("//"))return null;try{let I=new URL(v,a.location.href);return I.origin===a.location.origin?I.pathname+I.search+I.hash:null}catch{return null}},te=async v=>{if(!A())return;let{rule:I}=v,H=v.generation,V=await ae(v,I.action,H,v.actionTemplate),ie=v.returnAfter||I.return_on_false,ge=ie&&(I.return_mode==="action"||!!I.return_action),Ne=ge?await ae(v,I.return_action,H,v.returnTemplate):null;if(!A()||H!==v.generation||!V||ge&&!Ne)return;let Ve=V.action==="navigate"?le(V.navigation_path):null;if(V.action==="navigate"&&!Ve){z(v,"destination interne invalide.");return}let ve=ie?c?.entry===v?c.origin:b():void 0,He=v.returnAfter,fe=()=>H===v.generation;if(!ie){K(V,void 0,fe),C=o.now(),ne();return}let bt=!1;K(V,()=>{if(bt||!A()||H!==v.generation)return;if(bt=!0,!Ve&&!ge){z(v,"le retour précédent nécessite une action de navigation.");return}let Re=ge?Ne:{action:"navigate",navigation_path:ve,navigation_replace:!0};Ee(),c={entry:v,origin:ve,expected:Ve,action:Re,deadline:He?o.now()+He:0},He&&(c.timer=s(se,He)),C=o.now(),ne()},fe)},he=(v,I)=>{if(!A())return;B(v),v.data=I;let H=v.generation,V=v.delay;V?v.delayTimer=s(()=>{v.generation===H&&te(v)},V):te(v)},We=(v,I)=>{if(I?.error){B(v),v.seeded=!1,v.initial=!1,z(v,"template invalide ; aucune action exécutée.");return}let H=v.onChange?x(I?.result):h(I?.result),V=H!==null&&H!==!1,ie=v.value,ge=v.seeded,Ne=v.initial!==!1;v.initial=!1,(V||!v.onChange)&&(v.value=H),v.seeded=!0,A()&&(V&&(ge?H!==ie:Ne&&v.rule.fire_on_load===!0)&&he(v,{}),V||(B(v),v.rule.return_on_false&&c?.entry===v&&se()))},T=()=>{A()&&c?.expected&&b()!==c.expected&&(Ee(),C=o.now(),ne())},R=v=>{if(!(v.isTrusted===!1||!A())&&(C=o.now(),y)){y=!1;for(let I of u)I.idleFired=!1;ne()}},U=()=>{L=!0;for(let v of p)v.seeded=!1,v.initial=!1,B(v)},Y=()=>{L=!1;for(let v of p)v.seeded=!1;c?.deadline&&(l(c.timer),c.timer=s(se,Math.max(0,c.deadline-o.now()))),C=o.now(),ne()},oe=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],Ae={add(v){l(M),d.add(v),Me&&v.host.addEventListener("hass-action",G),c?.deadline&&c.deadline<=o.now()&&(l(c.timer),c.timer=s(se,0)),c||ne()},remove(v,I){d.delete(v),Me&&v.host.removeEventListener("hass-action",G),P===v&&(P=void 0),d.size||(l(M),I?Ae.dispose():M=s(()=>Ae.dispose(),2e4))},dispose(){if(!E){E=!0,l(M),Ee();for(let v of p)B(v),l(v.idleTimer);for(let v of m.values())v.active=!1,j(v.unsubscribe);for(let v of[...f])v.cancel();if(u.length)for(let v of oe)a.removeEventListener(v,R,S);Me&&(a.removeEventListener("location-changed",T),a.removeEventListener("popstate",T),a.removeEventListener("hashchange",T)),e.removeEventListener?.("disconnected",U),e.removeEventListener?.("ready",Y);for(let v of d)v.host.removeEventListener("hass-action",G);d.clear(),P=void 0,r()}}};for(let v of n){let I=v.trigger==="idle"?g(v.seconds):0,H={rule:v,number:p.length+1,generation:0,seeded:!1,onChange:v.on_change===!0,delay:g(v.delay),returnAfter:g(v.return_after),idleAfter:I,actionTemplate:J(v.action),returnTemplate:J(v.return_action)};p.push(H),v.trigger==="idle"&&u.push(H)}let Me=p.some(v=>v.returnAfter||v.rule.return_on_false),De=!1;if(Ae.start=v=>{if(!(E||De)){if(v.hass.user?.id!==t){Ae.dispose();return}De=!0;for(let I of p)if(I.rule.trigger!=="idle"){if(I.rule.trigger==="template"){if(typeof I.rule.template!="string"||!I.rule.template.trim())continue;I.subscription="template:"+I.rule.template,X(I.subscription,{type:"render_template",template:I.rule.template,variables:{user_id:t},report_errors:!0},H=>We(I,H));continue}v.hass.user?.is_admin&&(I.subscription="event:"+I.rule.event_type,X(I.subscription,{type:"subscribe_events",event_type:I.rule.event_type},H=>{A()&&w()?.hass.user?.is_admin&&k(H?.data,I.rule.event_data)&&he(I,H.data||{})}))}}},u.length)for(let v of oe)a.addEventListener(v,R,S);return Me&&(a.addEventListener("location-changed",T),a.addEventListener("popstate",T),a.addEventListener("hashchange",T)),e.addEventListener?.("disconnected",U),e.addEventListener?.("ready",Y),Ae}var Ta=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:r=()=>{}})=>{let a=t.startsWith("fr"),o=a?"Code requis":"PIN required",s=a?"Code PIN":"PIN",l=a?"Valider":"Confirm",d=a?"Afficher le code":"Show PIN",p=document.createElement("dialog");p.className="signature-pin-dialog",p.setAttribute("aria-label",o),p.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(w=>'<button type="button" data-digit="'+w+'">'+w+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let u=p.querySelector("form"),m=p.querySelector("input"),f=p.querySelector(".signature-pin-error"),g=p.querySelector("[data-reveal]"),b=p.querySelector("[data-clear]"),h=[...p.querySelectorAll("[data-digit]")],x=p.querySelector('button[type="submit"]');p.querySelector("h2").textContent=o,m.setAttribute("aria-label",s),m.placeholder=s,p.querySelector("[data-close]").setAttribute("aria-label",a?"Annuler":"Cancel"),b.setAttribute("aria-label",a?"Effacer le code":"Clear PIN"),g.setAttribute("aria-label",d),x.setAttribute("aria-label",l),m.inputMode="none",m.readOnly=!0;let k=!1,S=!1,E=!1,M=()=>/^[0-9]+$/.test(m.value),C=()=>{m.disabled=g.disabled=k||S,h.forEach(w=>{w.disabled=k||S}),b.disabled=k||S||!m.value,x.disabled=k||S||!M()},L=()=>{m.type="password",g.setAttribute("aria-pressed","false"),g.setAttribute("aria-label",d)},c=()=>{E||(E=!0,m.value="",L(),p.open&&p.close(),p.remove(),r())},P=w=>{!k&&!S&&!E&&(m.value+=w,C(),m.focus())};h.forEach(w=>w.addEventListener("click",()=>P(w.dataset.digit))),b.addEventListener("click",()=>{m.value="",C(),m.focus()}),m.addEventListener("input",C),g.addEventListener("click",()=>{let w=m.type==="password";m.type=w?"text":"password",g.setAttribute("aria-pressed",String(w)),g.setAttribute("aria-label",w?a?"Masquer le code":"Hide PIN":d),m.focus()}),p.addEventListener("keydown",w=>{if(w.key==="Escape"){w.preventDefault(),w.stopPropagation(),c();return}k||S||w.ctrlKey||w.metaKey||w.altKey||(/^[0-9]$/.test(w.key)?(w.preventDefault(),P(w.key)):["Backspace","Delete"].includes(w.key)?(w.preventDefault(),m.value=w.key==="Delete"?"":m.value.slice(0,-1),C()):w.key==="Enter"&&w.target===m&&(w.preventDefault(),x.disabled||u.requestSubmit()))}),p.querySelector("[data-close]").addEventListener("click",c);let y=w=>{let{left:A,right:z,top:j,bottom:B}=p.getBoundingClientRect();return w.target===p&&(w.clientX<A||w.clientX>z||w.clientY<j||w.clientY>B)},N=!1;p.addEventListener("pointerdown",w=>{N=y(w)}),p.addEventListener("pointercancel",()=>{N=!1}),p.addEventListener("click",w=>{let A=N&&y(w);N=!1,A&&(w.preventDefault(),w.stopPropagation(),c())}),p.addEventListener("cancel",w=>{w.preventDefault(),c()}),p.addEventListener("close",c),u.addEventListener("submit",async w=>{if(w.preventDefault(),E||k||S||!M()||!u.reportValidity())return;if(!n()){m.value="",f.textContent=a?"Cette commande n’est plus disponible.":"This control is no longer available.",f.hidden=!1,S=!0,C();return}k=!0,f.hidden=!0;let A=m.value;m.value="",L(),C();try{let z=await i(A);if(E)return;z?(f.textContent=z,f.hidden=!1):c()}catch{if(E)return;f.textContent=a?"La commande a échoué. Réessayez.":"Action failed. Try again.",f.hidden=!1}finally{k=!1,E||(C(),m.focus())}}),C(),e.append(p);try{p.showModal(),m.focus()}catch{c()}return{dialog:p,dismiss:c}},_i=`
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
`;var Ot=new WeakMap,ja=["hass-action","hass-more-info"];function Ia(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function ki(e,t){let n=0,i=!0;for(let r=t;r;r=r.parentNode??r.host)if(!n&&r.dataset?.pinIndex&&(n=Number(r.dataset.pinIndex)||0),(r.hidden||r.disabled||r.getAttribute?.("aria-disabled")==="true")&&(i=!1),r===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var Vs=[...new Set([..._i.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function Hs(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let a of Vs)t.style.setProperty(a,n.getPropertyValue(a));let i=t.attachShadow({mode:"open"}),r=document.createElement("style");return r.textContent=_i,i.append(r),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function Us(e,t,n,i){let{host:r,options:a,user:o}=e,{index:s,available:l}=ki(r,t);if(!l)return;if(!Ia(a,o,s))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:d,wrapper:p}=Hs(r),u=e.hass.language||e.hass.locale?.language||"en",m=u.startsWith("fr"),f=a.code_hash??(/^[0-9]+$/.test(String(a.code??""))?pt(String(a.code)):null),g={};return e.pending=g,new Promise((b,h)=>{let x=()=>{let E=ki(r,t);return Ot.get(r)===e&&e.pending===g&&E.available&&E.index===s&&(!i||i())&&(!r.hass||r.hass.user?.id===o&&r.hass.connection===e.connection)};g.current=x;let S=Ta({root:d,lang:u,available:x,onDismiss:()=>{e.pending===g&&(e.pending=void 0),p.remove(),b()},onSubmit:E=>{if(typeof f!="string"||!/^[a-f0-9]{64}$/i.test(f))return m?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(pt(E)!==f.toLowerCase())return m?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!x())return m?"Commande expirée.":"Action expired.";try{b(n())}catch(M){h(M)}}});g.dismiss=S.dismiss})}function Si(e){let t=Ot.get(e);if(t){Ot.delete(e),t.pending?.dismiss();for(let n of ja)e.removeEventListener(n,t.intercept,!0)}}function Oa(e,t,n){let i=t.pin??t.signature_pin,r=Ot.get(e);if(r&&r.config===t&&r.user===n.user?.id&&r.connection===n.connection){r.hass=n;return}if(Si(e),!i||i.enabled===!1)return;let a=new WeakSet,o={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(a.delete(s))return;let l=s.composedPath()[0],{index:d}=ki(e,l);if(!Ia(i,o.user,d))return;s.preventDefault(),s.stopImmediatePropagation();let p=structuredClone(s.detail);if(p&&typeof p=="object")for(let u of Object.getOwnPropertySymbols(s.detail))p[u]=s.detail[u];Us(o,l,()=>{let u=new CustomEvent(s.type,{detail:p,bubbles:!0,composed:!0,cancelable:!0});a.add(u),l.dispatchEvent(u)},p?.[wi])},Ot.set(e,o);for(let s of ja)e.addEventListener(s,o.intercept,!0)}var An=new WeakMap,Fa=new WeakMap,Wa=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function Ai(e){return Array.isArray(e)?e.map(Ai):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,Ai(e[t])])):e}function $s(e,t,n){let i=new Map;for(let r of Array.isArray(e.rules)?e.rules:[]){if(!r||r.enabled===!1||!Wa(r.users,t)||r.trigger==="event"&&(!n||typeof r.event_type!="string"||!r.event_type.trim())||!["event","template","idle"].includes(r.trigger)||!r.action?.action||r.trigger==="template"&&(typeof r.template!="string"||!r.template.trim())||r.trigger==="idle"&&!(Number(r.seconds)>0&&Number.isFinite(Number(r.seconds))))continue;let{id:a,name:o,users:s,enabled:l,...d}=r;d.return_mode==="previous"&&delete d.return_action,(d.return_mode==="previous"||d.return_action)&&delete d.return_mode;let p=JSON.stringify(Ai(d));i.has(p)||i.set(p,d)}return i}function Ci(e,t){let n=An.get(e);n&&(An.delete(e),n.session?.remove(n,t))}function Da(e){Ci(e,!1)}function Ra(e,t,n){let i=t?.reactions,r=n?.user?.id,a=!!n?.user?.is_admin,o=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!r||!o||!Wa(i.users,r)){Ci(e,!0);return}let s=An.get(e);if(s&&s.connection===o&&s.user===r&&s.admin===a&&s.options===i){s.config=t,s.hass=n;return}let l=$s(i,r,a),d=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===r&&s.admin===a&&s.signature===d){Object.assign(s,{config:t,options:i,hass:n});return}Ci(e,!0);let p={host:e,hass:n,config:t,options:i,user:r,admin:a,connection:o,signature:d};if(An.set(e,p),!l.size)return;let u=Fa.get(o);u||Fa.set(o,u=new Map);let m=JSON.stringify([r,d]),f=u.get(m);if(!f){let g=e.ownerDocument?.defaultView||window;f=Pa(o,r,[...l.values()],g,()=>{u.get(m)===f&&u.delete(m)}),u.set(m,f)}p.session=f,f.add(p),f.start(p)}var Ks={daily_history:Li,compact:$t,square:Ri,activities:Bn,room:mr,panel:fr,header:Xr,navigation:Yr,weather:ta,wind_rose:aa,flow:ma,energy_balance:fi,hue:Ma,irrigation:vi},Js={daily_history:Ln,compact:Kt,activities:Gi,room:nn,panel:nn,header:dn,navigation:dn,weather:ea,wind_rose:ra,flow:vn,energy_balance:vn,hue:It,irrigation:It},Zs=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Gs(e){let t=["header","navigation"].includes(e.layout)?pi(e):void 0,n=new Set([...ce(e),...Wt(e,t)]),i=new Set,r=!1;function a(o){if(!(!o||typeof o!="object")){o.condition==="location"&&(r=!0),o.condition==="screen"&&typeof o.media_query=="string"&&i.add(o.media_query);for(let[s,l]of Object.entries(o))["pin","reactions","signature_pin","signature_reactions"].includes(s)||(Zs(l)?n.add(l):typeof l=="object"&&a(l))}}return a(e),{ids:[...n],queries:i,location:r}}var Ei=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static getConfigElement(){return document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){let r=[...n,...i,...Object.keys(t?.states??{})],a=r.find(o=>o.startsWith("sensor."))??r[0];return a?{layout:"compact",entity:a}:{layout:"activities",items:[]}}setConfig(t){gr(t),this._stop();let n=Xn(t);n!==this._layout&&this.shadowRoot.replaceChildren(),this._config=t,this._layout=n,this._fields=Yi(t),this._watch=Gs(t),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){return{square:2,room:2,panel:3,wind_rose:4,flow:5}[this._layout]??1}getGridOptions(){return br(this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),Da(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],Js[this._layout]?.(this.shadowRoot),Si(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this._last,i=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){if(this._stop(),this._connection=t.connection,this._templates=Qi(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()}),this._templateChanged=!0,!["activities","header","navigation"].includes(this._layout)){let o=()=>{this._dirty=!0,this._schedule()};this._listeners.push(zi(this._config,t.connection,o))}if(this._layout!=="activities")for(let o of this._watch.queries){let s=matchMedia(o),l=()=>{this._dirty=!0,this._schedule()};s.addEventListener("change",l),this._listeners.push(()=>s.removeEventListener("change",l))}}if(Oa(this,this._config,t),Ra(this,this._config,t),!r&&!i&&n&&t.connection===n.connection&&t.language===n.language&&t.locale===n.locale&&t.themes===n.themes&&t.user===n.user&&t.entities===n.entities&&t.config===n.config&&t.localize===n.localize&&(!this._watch.location||t.states===n.states)&&this._watch.ids.every(o=>t.states[o]===n.states[o]))return;this._templateChanged&&(this._templateChanged=!1,this._renderConfig=this._fields.length?structuredClone(this._templates.config):this._config,this._fields.length&&Fn(this._config,this._renderConfig));let a=this._renderConfig.styles||"";a!==this._styles&&(this._styles=a,(a||this._sheet)&&(this._sheet??=new CSSStyleSheet,this._sheet.replaceSync(a),this.shadowRoot.adoptedStyleSheets=a?[this._sheet]:[])),this._last=t,Ks[this._layout](this.shadowRoot,this._renderConfig,t,this._config)}};customElements.get("signature-card")||customElements.define("signature-card",Ei);var qa=window.customCards??=[];qa.some(e=>e.type==="signature-card")||qa.push({type:"signature-card",name:"Signature",description:"Tiles, activities, dashboard navigation, weather and energy flows.",preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards"});
