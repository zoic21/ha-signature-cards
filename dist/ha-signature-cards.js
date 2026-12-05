/*! Signature Cards v1.2.8 | GPL-3.0-only */
function Ba(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let r=typeof i=="string"&&e.states?.[i];return r?[i,r.state]:[i]})}function Sn(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var Va=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function nt(e){return typeof e?.condition=="string"&&(!Va.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function it(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:p,...c}=e;return p.length&&(c.weekday=p),c}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:r,...a}=e,o=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+r,u=p=>({...a,entity_id:p,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(u)}:u(o)}function Ha(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function Ua(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function An(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let r=t.condition??"state";if(nt(t))return i?i(t):$a(e.connection,t,n);if(["and","or","not"].includes(r)){if(!Array.isArray(t.conditions))return;let o=t.conditions.filter(l=>l?.enabled!==!1).map(l=>An(e,l,n,i));if(r==="and")return Ha(o);let s=Ua(o);return r==="not"&&s!==void 0?!s:s}if(r==="view_columns")return!0;if(r==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(r==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(r==="location"){let o=e.user?.id,s=o&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(t.locations)&&t.locations.includes(s.state)}let a=t.entity??t.entity_id??n;if(r==="state"){if(typeof a!="string")return;let o=e.states?.[a],s=o&&t.attribute?o.attributes?.[t.attribute]:o?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=Ba(e,t.state??t.state_not).some(u=>s!=null&&u!=null&&String(s)===String(u));return t.state!=null?l:!l}if(r==="numeric_state"){if(t.above==null&&t.below==null)return;let o=t.below==null?1/0:Sn(e,t.below),s=t.above==null?-1/0:Sn(e,t.above);return(Array.isArray(a)?a:[a]).some(l=>{let u=e.states?.[l],p=Sn(e,t.attribute?u?.attributes?.[t.attribute]:u?.state);return Number.isFinite(p)&&p>s&&p<o})}}function we(e,t,n,i){return t==null?!0:Array.isArray(t)?t.every(r=>An(e,r,n,i)===!0):typeof t=="object"&&An(e,t,n,i)===!0}var Cn=new WeakMap;function $a(e,t,n){return Cn.get(e)?.get(JSON.stringify(it(t,n)))?.result}function Ei(e,t,n){if(!t?.subscribeMessage)return()=>{};let i=Cn.get(t);i||Cn.set(t,i=new Map);let r=new Set;function a(s,l){if(!s||typeof s!="object"||s.enabled===!1)return;if(Array.isArray(s)){s.forEach(f=>a(f,l));return}if(!nt(s)){a(s.conditions,l);return}let u=it(s,l),p=JSON.stringify(u);if(r.has(p))return;r.add(p);let c=i.get(p);c||(c={listeners:new Set},i.set(p,c),c.subscription=Promise.resolve().then(()=>t.subscribeMessage(f=>{if(!(typeof f.result!="boolean"||c.result===f.result)){c.result=f.result;for(let m of c.listeners)m()}},{type:"subscribe_condition",condition:u})).catch(()=>{})),c.listeners.add(n)}function o(s,l){if(!s||typeof s!="object")return;if(Array.isArray(s)){s.forEach(p=>o(p,l));return}let u=s.entity||l;a(s.visibility??s.conditions,u);for(let p of["main","bottom","group","buttons","sub_buttons","sub_button","information"])o(s[p],u)}for(let s of["sub_buttons","sub_button","information"])o(e[s],e.entity);return()=>{for(let s of r){let l=i.get(s);l&&(l.listeners.delete(n),l.listeners.size||(i.delete(s),l.subscription.then(u=>u?.()).catch(()=>{})))}}}function k(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function q(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function Pe(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var Ft=new Map,En=36e5,Ka=24*En;function _e(e,t,n=0){let i=Ft.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},Ft.size>=32&&Ft.clear(),Ft.set(t,i));let r=l=>{let u=i.formatter.formatToParts(l),p=c=>Number(u.find(f=>f.type===c).value);return Date.UTC(p("year"),p("month")-1,p("day"))},a=r(e)+n*Ka;if(i.dates.has(a))return i.dates.get(a);let o=(a-36*En)/1e3,s=(a+36*En)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);r(l*1e3)<a?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(a,s*1e3),s*1e3}var xt=new WeakMap,zi=new WeakMap,Ja=`
:host{display:block;color:var(--primary-text-color)}
table{width:100%;border-spacing:0;font:inherit;font-size:13px;font-variant-numeric:tabular-nums}
caption{text-align:start;font-weight:600;font-size:14px}
.heading{display:flex;align-items:center;justify-content:space-between;min-height:34px}
th,td{padding:5px 6px;text-align:start}th:last-child,td:last-child{text-align:end}
button{color:inherit;background:var(--secondary-background-color);border:0;border-radius:50%;min-width:34px;min-height:34px;cursor:pointer}
[hidden]{display:none!important}.message{text-align:center!important}
`;async function Za(e,t,n){let i=e.config?.time_zone||"UTC",r=Math.min(366,Math.max(1,Math.trunc(Number(t.days)||30))),a=_e(n,i),o=_e(n,i,1-r),s=m=>new Date(m).toISOString(),l={types:["change"]};t.units&&(l.units=t.units);let[u,p]=await Promise.all([o===a?{}:e.callWS({type:"recorder/statistics_during_period",statistic_ids:[t.entity],period:"day",start_time:s(o),end_time:s(a-1),...l}),e.callWS({type:"recorder/statistic_during_period",statistic_id:t.entity,fixed_period:{start_time:s(a),end_time:s(n)},...l})]);if(!u||typeof u!="object"||Array.isArray(u)||!p||typeof p!="object"||Array.isArray(p))throw Error("Invalid recorder response");let c=u[t.entity]??[];if(!Array.isArray(c))throw Error("Invalid daily statistics");let f=c.map(({start:m,change:g})=>({start:typeof m=="number"?m:Date.parse(m),change:g})).filter(m=>m.start>=o&&m.start<a);return f.push({start:a,change:p.change}),f.filter(m=>Number.isFinite(m.change)&&(!t.positive_only||m.change>0)).sort((m,g)=>g.start-m.start)}function Ga(e,t,n,i){let r=e.connection||e,a=zi.get(r);a||zi.set(r,a=new Map);let o=JSON.stringify([t.entity,t.days,t.units,t.positive_only,e.config?.time_zone,i]),s=a.get(o);if(s&&n-s.at<3e4)return s.result;a.size>=64&&a.delete(a.keys().next().value);let l=Za(e,t,n);return a.set(o,{at:n,result:l}),l}function Xa(e){let t=k("style");t.textContent=Ja;let n=k("table","history"),i=k("caption","",n),r=k("div","heading",i),a=k("span","title",r),o=k("button","toggle",r),s=k("tr","",k("thead","",n)),l=k("th","",s),u=k("th","",s);l.scope=u.scope="col";let p=k("tbody","",n);e.replaceChildren(t,n);let c={root:e,expanded:!1};function f(){let{hass:g,config:x,rows:h}=c,y=g.locale?.language||g.language||"en",_=y.startsWith("fr");q(a,x.name||g.states?.[x.entity]?.attributes.friendly_name||x.entity),q(l,x.date_label||"Date"),q(u,x.value_label||(_?"Variation":"Change"));let S=Math.max(1,Math.trunc(+x.visible_rows||5));if(o.hidden=!h||h.length<=S,o.textContent=c.expanded?"⌃":"⌄",o.setAttribute("aria-expanded",String(c.expanded)),o.setAttribute("aria-label",c.expanded?_?"Replier":"Collapse":_?"Tout afficher":"Show all"),p.replaceChildren(),!h?.length){let M=k("td","message",k("tr","",p));M.colSpan=2,q(M,c.failed?_?"Historique indisponible":"History unavailable":h?_?"Aucun historique":"No history":_?"Chargement de l’historique…":"Loading history…");return}let E=new Intl.DateTimeFormat(y,{timeZone:g.config?.time_zone||"UTC",day:"numeric",month:"short",year:"numeric"}),L=new Intl.NumberFormat(y,{minimumFractionDigits:2,maximumFractionDigits:2}),C=x.unit??g.states?.[x.entity]?.attributes.unit_of_measurement??"";for(let M of c.expanded?h:h.slice(0,S)){let d=k("tr","",p);q(k("td","",d),E.format(M.start));let j=M.change>0&&M.change<.005?"<"+L.format(.01):L.format(M.change);q(k("td","",d),[j,C].filter(Boolean).join(" "))}}async function m(){if(clearTimeout(c.timer),!c.config||c.config.popup&&!e.host.preview&&!e.host.editMode&&location.hash!==c.config.popup||c.pending)return;let g=Date.now(),x=g-(c.lastRead||0),h=c.hass.states?.[c.config.entity]?.last_updated,y=c.failed?6e4:h!==c.stamp?3e4:3e5,_=c.hass.config?.time_zone||"UTC",S=_e(g,_);if(c.today===S&&x<y){c.timer=setTimeout(m,Math.min(y-x,_e(g,_,1)-g));return}c.today=S,c.pending=!0,c.lastRead=g,c.stamp=h;try{c.rows=await Ga(c.hass,c.config,g,S),c.failed=!1}catch{c.rows=[],c.failed=!0}xt.get(e)===c&&(c.pending=!1,f(),m())}o.addEventListener("click",()=>{c.expanded=!c.expanded,f()});for(let g of["hashchange","location-changed","popstate"])window.addEventListener(g,m);return c.paint=f,c.refresh=m,c.dispose=()=>{clearTimeout(c.timer);for(let g of["hashchange","location-changed","popstate"])window.removeEventListener(g,m)},xt.set(e,c),c}function zn(e){xt.get(e)?.dispose(),xt.delete(e)}function Mi(e,t,n){let i=xt.get(e);(!i||i.config!==t)&&(zn(e),i=Xa(e)),i.config=t,i.hass=n,i.paint(),i.refresh()}var Li={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function $(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(Li,i)?`var(--${i}-color, ${Li[i]})`:globalThis.CSS?.supports("color",n)?n:t}function F(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Ya(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,r=>r+r).join("")),t.match(/../g).map(r=>Number.parseInt(r,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(r=>r<=255)?i.map(Math.round):null}function Qa(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=[];for(let o of e.values){let s=F(o?.value),l=Ya(o?.color);s!==null&&l&&n.push({at:s,rgb:l})}if(!n.length)return null;n.sort((o,s)=>o.at-s.at);let i=F(t);if(i===null)return"var(--secondary-text-color, #888)";let r=o=>`rgb(${o.join(", ")})`,a=n[0];for(let o of n.slice(1)){if(i<=o.at){if(e.transition==="hard"||i<=a.at)return r(a.rgb);let s=(i-a.at)/(o.at-a.at);return r(a.rgb.map((l,u)=>Math.round(l+s*(o.rgb[u]-l))))}a=o}return r(a.rgb)}function ze(e,t,n,i){let r=n.states?.[i],a=t.color_thresholds,o=n.states?.[a?.entity||i],s=a?.attribute?o?.attributes?.[a.attribute]:o?.state,l=Qa(a,s),u=$(t.color),p=l||$(t.background||t.color);e.style.color=l||$(t.icon_color,u),e.style.backgroundColor=l&&a.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${p} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let c=!r||["unknown","unavailable"].includes(r.state),f=F(t.icon_opacity);i&&c&&(f=F(t.icon_opacity_unavailable)??f),e.style.opacity=f===null?"":String(Math.max(0,Math.min(1,f)));let m=$(t.icon_border_color,"");e.style.boxShadow=m?`inset 0 0 0 2px ${m}`:""}var eo=/^[a-z0-9_]+\.[a-z0-9_]+$/,to=/^(entity|entity_id|entities|entity_ids|primary|secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,no={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},io={active:"mdi:exclamation",pending:"mdi:clock-outline"},ro={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},Nn="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",Pn=new WeakMap,Ni=new WeakMap,Mn=new WeakMap;function jn(e){return typeof e=="string"&&eo.test(e)}function ce(e){if(!e||typeof e!="object")return[];let t=Pn.get(e);if(t)return t;let n=new Set;function i(a){jn(a)&&n.add(a)}function r(a,o){if(typeof a=="string"){if(to.test(o)&&i(a),/\{[\{%]|\$\{/.test(a)){for(let s of a.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of a.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(a))for(let s of a)r(s,o);else if(a&&typeof a=="object")for(let[s,l]of Object.entries(a))if(s==="alert_manager")for(let u of Object.keys(l?.entities||{}))i(u);else["cards","card","pin","signature_pin","reactions","signature_reactions"].includes(s)||r(l,s)}return i(e.entity),r(e,""),t=Object.freeze([...n]),Pn.set(e,t),t}function Tn(e,t){let n=e?.sensors?.[t];return jn(n)?n:no[t]}function vt(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function Wt(e,t){let n=e?.alert_manager,i=t??(e?.layout==="activities"&&Array.isArray(e.items)?e.items:void 0),r=i?i.map(o=>vt(n,o?.alert_manager)):[];(!i||e.layout==="header")&&r.push(n);let a=new Set;for(let o of r)o!==!1&&(a.add(Tn(o,"active")),a.add(Tn(o,"pending")));return[...a]}var Pi={records:new Map,truncated:!1};function ao(e,t,n){let i=t.states?.[n],r=e.get(n);if(!i)return e.delete(n),Pi;if(r?.source===i)return r.index;let a=Number(i.state);if(!Number.isInteger(a)||a<=0)return e.delete(n),Pi;let o=i.attributes?.alerts_revision;if(o!=null&&r?.revision===o&&r.count===a&&r.source.last_changed===i.last_changed)return r.source=i,r.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let c of l){if(typeof c?.id!="string"||!jn(c.entity_id))continue;let[f,m]=c.id.split(":");if(!f||!m)continue;let g=f==="rule"?null:f,x={id:c.id,pack:g,rule:g?null:m},h=s.get(c.entity_id);h?h.push(x):s.set(c.entity_id,[x])}let u=Number(i.attributes?.alerts_omitted)>0,p={records:s,truncated:u};return e.set(n,{source:i,revision:o,count:a,index:p}),p}function Ln(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function oo(e,t,n,i){let r=Ln(n?.entities,t);if(r?.exclude===!0)return null;let a=null;for(let l of e){if(Array.isArray(r?.exclude)&&r.exclude.includes(l.pack??l.rule))continue;let u,p;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(r?.packs||{},l.pack))continue;u=Ln(n?.packs,l.pack),p=Ln(r?.packs,l.pack)}let c=[p,r,u,n];i==="pending"&&c.find(f=>f?.ignore_pending!=null)?.ignore_pending===!0||(!a||l.id<a.record.id)&&(a={record:l,policies:c})}if(!a)return null;let o=ro[i],s=io[i];for(let l of a.policies.reverse()){o=$(l?.colors?.[i],o);let u=l?.icons?.[i];typeof u=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(u)&&(s=u)}return{id:a.record.id,entity:t,state:i,icon:s,color:o}}function Dt(e,t,n=ce(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let r=e.connection||e,a=Ni.get(r);a||Ni.set(r,a=new Map);let o=!1;for(let s of["active","pending"]){let l=ao(a,e,Tn(i,s));o||=l.truncated;for(let u of n){let p=l.records.get(u);if(!p)continue;let c=oo(p,u,i,s);if(c)return{...c,truncated:o}}}return null}function de(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=Dt(e,t,n);if(!i)return null;let r=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),a=i.state==="active"?r?"Alerte active":"Active alert":r?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",a),o.title=i.truncated?a+(r?" · Liste des alertes partielle":" · Partial alert list"):a,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${Nn})`,o.style.boxShadow=`0 0 0 2px ${Nn}`,o.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function xe(e,t,n,i){let r=n?.alert_manager?.color_card===!0?Dt(t,n,i):null,a=Mn.get(e);if(!r){a&&e.style.backgroundColor===a.applied&&(e.style.backgroundColor=a.original),Mn.delete(e);return}let o=a&&e.style.backgroundColor===a.applied?a.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${r.color} 16%, ${Nn})`,Mn.set(e,{original:o,applied:e.style.backgroundColor})}function In(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(Pn.set(t,Object.freeze([...new Set([...ce(e),...ce(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>In(n,t.items?.[i])))}function ke(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let r=i.attributes[n];return r==null?"—":e.formatEntityAttributeValue?.(i,n)??String(r)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(r=>r!=null&&r!=="").join(" ")}function ue(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function Rt(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function Ti(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return ue(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let r=document.createElement("ha-state-icon");return r.hass=e,r.stateObj=i,r.setAttribute("aria-hidden","true"),r}function Te(e,t,n={}){let i=n.illustration||n.image,r=typeof i=="object"&&i?i:{image:i},a=e?.themes?.darkMode,o=a==null?null:a?r.image_dark:r.image_light,s=e?.states?.[t]?.attributes.entity_picture,l=r.media_artwork===!0&&Rt(s),u=l||Rt(o)||Rt(r.image)||!i&&!n.icon&&Rt(s);if(!u)return Ti(e,t,n);let p=Math.min(16,Math.max(1,Math.trunc(Number(r.columns))||1)),c=Math.min(16,Math.max(1,Math.trunc(Number(r.rows))||1)),f=a?r.index_dark??r.index:r.index,m=Number(f??0),g=!l&&(p>1||c>1);if(g&&(!Number.isInteger(m)||m<0||m>=c*p||f==="")){let y=document.createElement("span");return y.dataset.artwork="empty",y.setAttribute("aria-hidden","true"),y}let x=document.createElement("img");x.alt="",x.draggable=!1,x.decoding="async";let h=document.createElement("span");if(h.dataset.artwork=g?"atlas":"image",h.setAttribute("aria-hidden","true"),h.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",x.addEventListener("error",()=>h.replaceChildren(Ti(e,t,n)),{once:!0}),g){let y=(_,S)=>S===1?0:Math.max(-50,Math.min(50,Number(_)||0));x.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(x.style,{width:p*100+"%",height:c*100+"%",left:-(m%p*100+y(a?r.offset_x_dark??r.offset_x:r.offset_x,p))+"%",top:-(Math.floor(m/p)*100+y(a?r.offset_y_dark??r.offset_y:r.offset_y,c))+"%"})}else x.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return x.src=u,h.append(x),h}function Se(e,t,n,i={action:"more-info"},r){let a=typeof i=="string"?{action:i}:i;return!a||a.action==="none"?void 0:(r?.getRootNode?.().host===t?r:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:a},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var On=new WeakMap;function Q(e,t,n,i,r={}){let a=On.get(e);if(a){Object.assign(a,{hass:t,host:n,entityId:i,config:r});return}let o={hass:t,host:n,entityId:i,config:r};On.set(e,o);let s,l,u,p=!1,c=!1,f=h=>{let y=o.config[h+"_action"];return y&&y!=="none"&&y.action!=="none"},m=h=>{e.isConnected&&Se(o.hass,o.host,o.entityId,o.config[h+"_action"],e)},g=h=>{for(let y of h.composedPath()){if(y===e)break;if(y?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||On.has(y))return!0}return!1},x=()=>{clearTimeout(s),u=null};e.addEventListener("pointerdown",h=>{g(h)||h.button!==0||h.isPrimary===!1||(x(),c=p=!1,u=[h.clientX,h.clientY],f("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,p=!0,m("hold")},500)))}),e.addEventListener("pointermove",h=>{u&&Math.hypot(h.clientX-u[0],h.clientY-u[1])>8&&(c=!0,x())});for(let h of["pointercancel","pointerleave"])e.addEventListener(h,()=>{u&&(c=!0),x()});e.addEventListener("pointerup",x),e.addEventListener("contextmenu",h=>{!g(h)&&f("hold")&&h.preventDefault()}),e.addEventListener("click",h=>{if(!g(h)){if(h.stopPropagation(),p||c){p=c=!1;return}if(!f("double_tap")||h.detail===0){m("tap");return}l!=null?(clearTimeout(l),l=null,m("double_tap")):l=setTimeout(()=>{l=null,m("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",h=>{!g(h)&&!h.repeat&&(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),h.stopPropagation(),m("tap"))}))}var rt=`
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
`;function Ue(e,t=k("button","select-face")){let n=!t.firstChild,i=n?k("span","selector-icon",t):null,r=n?k("span","caption",t):null,a=ue("mdi:chevron-down");a.className="chevron",t.append(a),t.slot="trigger";let o=k("div","sub selector"),s=k("ha-dropdown","selector-dropdown",o);s.setAttribute("placement","bottom-end"),s.append(t);let l=k("select","selector-fallback",o),u,p,c,f=[],m;function g(h,y){if(!u||l.disabled||h===c||!u.options.includes(h))return;let{hass:_,id:S,domain:E,media:L}=u;Se(_,e,S,{action:"perform-action",perform_action:E+(L?".select_source":".select_option"),target:{entity_id:S},data:L?{source:h}:{option:h}},y)}s.addEventListener("wa-select",h=>g(h.detail?.item?.value,t)),l.addEventListener("change",()=>{let h=l.value;l.value=c,g(h,l)});function x(h,y,_,S=!1,E={}){let L=y?.split(".")[0],C=L==="media_player",M=h.states?.[y],d=M?.attributes?.[C?"source_list":"options"],j=Array.isArray(d)?d:[];u={hass:h,id:y,domain:L,media:C,options:j};let b=JSON.stringify(j);if(b!==p){for(let w of f)w.remove();f=j.map(w=>{let A=k("ha-dropdown-item");return A.setAttribute("value",w),q(A,w),A}),s.append(...f),l.replaceChildren(...j.map(w=>new Option(w,w))),p=b}c=(C?M?.attributes?.source:M?.state)??"",l.value=c;for(let w of f)w.toggleAttribute("selected",w.getAttribute("value")===c);l.disabled=t.disabled=S||!j.length||!["select","input_select","media_player"].includes(L)||["unknown","unavailable"].includes(M?.state),l.disabled&&s.open&&(s.open=!1);let N=_||M?.attributes?.friendly_name||y||"—";if(l.setAttribute("aria-label",N),t.setAttribute("aria-label",N),t.title=N,t.tabIndex=customElements.get("ha-dropdown")?0:-1,n){let w=C?c:M&&ke(h,y);q(r,E.show_state===!1?E.name:w||E.name||N);let A=E.show_icon===!1?void 0:E.icon;A!==m&&(i.replaceChildren(...A?[ue(A)]:[]),m=A),i.hidden=!A}}return{el:o,face:t,chevron:a,select:l,update:x}}var so=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function Ie(e,t,n){let i=e.states?.[t],r=n?i?.attributes?.[n]:i?.state,a=F(r)!==null,o=String(ke(e,t,n)??"—"),s=a&&!n?String(i?.attributes?.unit_of_measurement??""):"",l=s&&o.endsWith(s)?o.slice(0,-s.length).trimEnd():o,u=s&&!o.endsWith(s)?`${o} ${s}`:o;return{value:l,unit:s,text:u,numeric:a}}function Oe(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let a=String(t);return so.test(a)?{text:Ie(e,a).text,entity:a}:{text:a}}let i=t.entity||n,r=t.text==null?Ie(e,i,t.attribute).text:String(t.text);return t.name&&(r=`${t.name} · ${r}`),{text:`${t.prefix??""}${r}${t.suffix??""}`,entity:i}}var lo=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),co={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function qt(e){let t=e.entity?.split(".")[0],n=co[t]||(lo.has(t)?"toggle":"none");return e.controls===!1||e.controls==="none"?"none":!e.controls||["auto","native"].includes(e.controls)||e.controls===n?n:"none"}function uo(e,t=!1,n="°C"){let i=e?.attributes||{};if(t&&!ji(e))return null;let r=F(t?i.temperature:e?.state),a=F(t?i.min_temp:i.min),o=F(t?i.max_temp:i.max),s=F(t?i.target_temp_step??(n==="°F"?1:.5):i.step);if([r,a,o,s].includes(null)||s<=0||a>o||["unavailable","unknown"].includes(e?.state))return null;let l=u=>Math.min(o,Math.max(a,Number((r+u*s).toFixed(10))));return{value:r,down:l(-1),up:l(1)}}function ji(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function wt(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function at(e,t){e.setAttribute("aria-label",t),e.title=t}function Fn(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function Fe(e,t){return!!((e?.attributes?.supported_features||0)&t)}function Bt(e,t,n){let i=t.entity,r=i?.split(".")[0],a=qt(t),o=[],s,l,u,p,c,f=()=>Se(s,n,i,{action:"more-info"}),m=(h,y={})=>Se(s,n,i,{action:"perform-action",perform_action:`${r}.${h}`,target:{entity_id:i},data:y}),g=h=>{s=h,l=s.states?.[i],u=!l||["unknown","unavailable"].includes(l.state);for(let y of o)y();e.hidden=![...e.children].some(y=>!y.hidden)};function x(h,y,_,S,E,L){let C=Fn(e);return C.append(ue(h)),C.addEventListener("click",S),o.push(()=>{at(C,wt(s,y,_)),C.hidden=L?!L():!1,C.disabled=u||(E?!E():!1)}),C}if(a==="toggle"){let h=Fn(e,"switch");h.setAttribute("role","switch"),h.addEventListener("click",()=>Se(s,n,i,{action:"toggle"})),o.push(()=>{at(h,l?.attributes?.friendly_name||t.name||i),h.setAttribute("aria-checked",String(l?.state==="on")),h.disabled=u})}else if(["number","climate"].includes(a)){let _=function(L){if(p||!c||c[L]===c.value)return;p={before:c.value,timer:setTimeout(()=>{p=void 0,g(s)},5e3)};let C=c[L];g(s),m(h?"set_temperature":"set_value",h?{temperature:C}:{value:C})},h=a==="climate",y=()=>h?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{c=uo(l,h,y()),p&&p.before!==c?.value&&(clearTimeout(p.timer),p=void 0)});let S=()=>!h||ji(l);x("mdi:minus","Diminuer","Decrease",()=>_("down"),()=>c&&c.down!==c.value&&!p,S);let E=Fn(e);E.addEventListener("click",f),o.push(()=>{E.hidden=!S();let L=c?.value;E.textContent=L==null?"—":`${new Intl.NumberFormat(s.locale?.language||s.language,{maximumFractionDigits:10}).format(L)}${y()?` ${y()}`:""}`,at(E,`${wt(s,"Détails","Details")} · ${E.textContent}`)}),x("mdi:plus","Augmenter","Increase",()=>_("up"),()=>c&&c.up!==c.value&&!p,S)}else if(a==="cover"){let y=function(_){if(l?.attributes?.assumed_state)return!0;let S=F(l?.attributes?.current_position);return _?l?.state!=="opening"&&(S===null?l?.state!=="open":S<100):l?.state!=="closing"&&(S===null?l?.state!=="closed":S>0)},h=_=>Fe(l,_);x("mdi:chevron-up","Ouvrir","Open",()=>m("open_cover"),()=>y(!0),()=>h(1)),x("mdi:stop","Arrêter","Stop",()=>m("stop_cover"),null,()=>h(8)),x("mdi:chevron-down","Fermer","Close",()=>m("close_cover"),()=>y(!1),()=>h(2))}else if(a==="media"){let h=()=>l?.state==="playing",y=()=>["off","standby"].includes(l?.state),_=t.hide||{},S=()=>y()?"turn_on":"turn_off";x("mdi:power","Marche / arrêt","Power",()=>m(S()),null,()=>!_.power_button&&Fe(l,y()?128:256)),x("mdi:skip-previous","Précédent","Previous",()=>m("media_previous_track"),()=>!y(),()=>!_.previous_button&&Fe(l,16)),x("mdi:skip-next","Suivant","Next",()=>m("media_next_track"),()=>!y(),()=>!_.next_button&&Fe(l,32));let E=()=>h()?Fe(l,1)?"media_pause":"media_stop":"media_play",L=x("mdi:play","Lecture","Play",()=>m(E()),()=>!y(),()=>!_.play_pause_button&&Fe(l,h()?4097:16384));o.push(()=>{let j=E(),b={media_pause:"pause",media_stop:"stop",media_play:"play"}[j];L.firstChild.icon=`mdi:${b}`;let N=j==="media_stop"?wt(s,"Arrêter","Stop"):h()?"Pause":wt(s,"Lecture","Play");at(L,N)});let C=x("mdi:volume-high","Couper le son","Mute",()=>m("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!y(),()=>!_.volume_button&&Fe(l,8));o.push(()=>{let j=l?.attributes?.is_volume_muted===!0;C.firstChild.icon=j?"mdi:volume-off":"mdi:volume-high",C.setAttribute("aria-pressed",String(j)),j&&at(C,wt(s,"Rétablir le son","Unmute"))});let M=()=>!_.volume_button&&Fe(l,1024)&&!Fe(l,4);x("mdi:volume-minus","Baisser le volume","Volume down",()=>m("volume_down"),()=>!y(),M),x("mdi:volume-plus","Monter le volume","Volume up",()=>m("volume_up"),()=>!y(),M);let d=document.createElement("input");d.type="range",d.min="0",d.max="100",d.step="1",e.append(d),d.addEventListener("change",()=>{m("volume_set",{volume_level:Number(d.value)/100})===!1&&(d.value=String(Math.round((F(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let j=F(l?.attributes?.volume_level);d.hidden=_.volume_button===!0||!Fe(l,4),d.disabled=u||y()||j===null,d.matches(":active")||(d.value=String(Math.round((j??0)*100))),at(d,"Volume"),d.setAttribute("aria-valuetext",`${d.value} %`)})}else if(a==="select"){let h=Ue(n);e.append(h.el),o.push(()=>h.update(s,i,t.name,u,t))}return{update:g,dispose(){clearTimeout(p?.timer)}}}function Ii(e,t,n){let{entity:i,min:r,max:a,step:o=1,end_value:s,unit:l=""}=t,u=k("div","range",e),p=k("output","range-value",u),c=k("input","range-input",u),f=k("span","range-error",u);f.hidden=!0,f.setAttribute("role","alert"),c.type="range",c.min=r,c.max=s==null?a:a+o,c.step=o;let m,g,x=!1,h;function y(E){let L=E==null?"—":E===s?s:[E,l].filter(C=>C!=="").join(" ");u.style.setProperty("--range-fill",(Number(c.value)-r)/(Number(c.max)-r)*100+"%"),q(p,L),c.setAttribute("aria-valuetext",L)}let _=()=>s!=null&&Number(c.value)>a?s:c.value;function S(E){m=E;let L=m.states?.[i],C=L?.state;if(g!==void 0&&C===g&&(clearTimeout(h),g=void 0),c.disabled=!L||["unknown","unavailable"].includes(C)||g!==void 0,c.setAttribute("aria-label",t.label||L?.attributes?.friendly_name||i),g!==void 0||x)return;let M=C!=null&&C!==""&&Number.isFinite(Number(C));c.value=s!=null&&C===s?c.max:M?Math.min(Number(C),a):r,y(s!=null&&C===s||M?C:null)}c.addEventListener("input",()=>{x=!0,f.hidden=!0,y(_())});for(let E of["blur","pointercancel"])c.addEventListener(E,()=>{x=!1,S(m)});return c.addEventListener("change",()=>{x=!1;let E=_();if(E===m.states[i]?.state){S(m);return}let L=i.split(".")[0];if(Se(m,n,i,{action:"perform-action",perform_action:L+".set_value",target:{entity_id:i},data:{value:L==="input_text"?E:Number(E)}},c)===!1){S(m);return}g=E,c.disabled=!0,h=setTimeout(()=>{g=void 0,q(f,(m.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),f.hidden=!1,S(m)},8e3)}),{update:S,dispose(){clearTimeout(h)}}}var Vt=`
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
`;var Ut=new WeakMap,Ht={action:"more-info"},Oi={action:"none"},po=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function mo(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let a={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:a||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&po.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function fo(e,t){let{fill:n,entity:i}=t;if(!n||n.enabled===!1||!["none","toggle"].includes(qt(t)))return null;let r=e.states?.[i],a=F(r?.state),o=n.reference_entity&&e.states?.[n.reference_entity],s=F(n.reference_entity?o?.state:n.max);return n.reference_entity&&(r?.attributes?.unit_of_measurement??"")!==(o?.attributes?.unit_of_measurement??"")||a===null||s===null||s<=0?null:Math.min(100,Math.max(0,a/s*100))}function ho(e,t,n){if(!n||!t.includes("**")){q(e,t);return}if(e.dataset.boldText===t&&e.querySelector("strong"))return;e.dataset.boldText=t;let i=t.split(/(\*\*[^*]+\*\*)/g);e.replaceChildren(...i.map(r=>{if(!r.startsWith("**")||!r.endsWith("**"))return document.createTextNode(r);let a=k("strong");return a.textContent=r.slice(2,-2),a}))}function go(e){let t=e.sub_buttons??e.sub_button;return(Array.isArray(t)?t:[...t?.main||[],...t?.bottom||[]]).flatMap(r=>Array.isArray(r?.buttons)?r.buttons:[r]).filter(Boolean).map((r,a)=>{let o=typeof r=="string"?{entity:r}:r,s=e.sub_button_styles?.[o.css_class]??e.sub_button_styles?.[a+1];return{...o,...s}})}function bo(e,t,n,i,r,a){let o=n.entity||r.entity;if(n.type==="select"||n.sub_button_type==="select"){let m=Ue(i);return e.append(m.el),m.el.dataset.pinIndex=String(a+1),m.el.dataset.classes=n.css_class||"",m.el.classList.toggle("flat",n.show_background===!1),g=>{m.el.hidden=!we(g,n.visibility??n.conditions,o),m.update(g,o,n.name,!1,n)}}let s=n.type==="mode_badge"&&r.show_icon!==!1,l=n.type==="switch"||n.type==="toggle",u=k("button",s?"mode-badge":l?"switch":"sub",s?t:e);u.dataset.classes=n.css_class||"",u.dataset.pinIndex=String(a+1);let p=!l&&!s&&n.show_icon!==!1&&(n.icon||n.show_icon===!0||!n.show_state&&!n.name)?k("span","sub-icon",u):null,c=l?null:k("span","caption",u),f;return u.classList.toggle("flat",!!n&&(n.show_background===!1||n.color_thresholds?.background===!1)),l&&u.setAttribute("role","switch"),m=>{if(u.hidden=!we(m,n.visibility??n.conditions,o),u.hidden)return;let g=m.states?.[o],x=Ie(m,o,n.attribute),h=n.name??(n.show_name||s?g?.attributes?.friendly_name:"");s&&!n.name&&(h=g?.state==="on"?"Auto":g?.state==="off"?(m.language||"").startsWith("fr")?"Manuel":"Manual":"—");let y=n.show_state??(!p&&!h&&!l),_=[n.show_name===!1?"":h,y?x.text:""].filter(Boolean).join(" "),S=String(_||h||g?.attributes?.friendly_name||o||"—"),E=F(n.opacity);if(u.style.opacity=E===null?"":String(Math.max(0,Math.min(1,E))),l&&n.color&&u.style.setProperty("--switch-accent",$(n.color,"var(--accent)")),!l&&!s&&n.color&&!p&&(u.style.color=$(n.color,"")),!s&&!l&&n.show_background!==!1&&n.background&&(u.style.backgroundColor=$(n.background,"")),u.setAttribute("aria-label",S),u.title=S,c&&q(c,s?S.charAt(0):_),l&&u.setAttribute("aria-checked",String(g?.state==="on"||g?.state==="locked")),p){let C=[n.icon||g?.attributes?.icon,g?.attributes?.entity_picture,!!g];(!f||C.some((M,d)=>M!==f[d]))&&(p.replaceChildren(Te(m,o,{icon:n.icon})),f=C),p.firstChild?.localName==="ha-state-icon"&&(p.firstChild.hass=m,p.firstChild.stateObj=g),(n.color||n.icon_color||n.color_thresholds)&&(ze(p,{...n,show_background:!1},m,o),n.color_thresholds&&n.color_thresholds.background!==!1&&n.show_background!==!1&&(u.style.backgroundColor=`color-mix(in srgb, ${p.style.color} 16%, var(--surface))`))}s&&n.background&&(u.style.backgroundColor=$(n.background,"")),s&&n.color&&(u.style.color=$(n.color,""));let L=l||s?{action:"toggle"}:o?Ht:Oi;Q(u,m,i,o,{...n,tap_action:n.tap_action??L})}}function yo(e,t){let n=k("style");n.textContent=Vt;let i=k("ha-card");i.classList.toggle("commands-only",t.commands_only===!0),e.replaceChildren(n,i);let r=k("div","gauge",i),a=k("button","main",i),o=k("div","identity",i),s=k("span","icon-box",o),l=k(t.icon_actions?"button":"span","icon",s),u=k("span","words",o),p=k("span","name",u),c=k("button","secondary",u),f=t.value_style==="button"&&!!t.entity,m=k(t.entity?"button":"span","value",i),g=k("span","reading",m),x=k("span","unit",m),h=k("div","subs",i),y=k("div","controls",i);t.sub_buttons_position==="end"&&i.append(h);let _=t.range&&Ii(i,t.range,e.host),S=Bt(y,t,e.host),E=go(t),L=new Map;function C(A){if(!A)return h;if(!L.has(A)){let z=k("div","lane",h);z.dataset.group=A,L.set(A,z)}return L.get(A)}let M=E.map((A,z)=>bo(C(A.group_name),s,A,e.host,t,z)),d=ce(t),j,b,N={root:e,config:t,card:i,update:w,dispose(){S.dispose(),_?.dispose()}};function w(A){let z=t.entity,T=A.states?.[z],B=qt(t),X=t.compact_mode==="value",G=t.name??T?.attributes?.friendly_name??z??"—",K=!!z||[t.tap_action,t.hold_action,t.double_tap_action].some(Boolean),J=t.tap_action??(z?Ht:Oi);a.hidden=!K,a.setAttribute("aria-label",String(G)),Q(a,A,e.host,z,{...t,tap_action:J}),i.style.setProperty("--accent",$(t.color)),i.dataset.controlKind=B,i.classList.toggle("no-hover",t.hover===!1),i.classList.toggle("tinted",String(t.color_background).toLowerCase()==="true"),i.style.borderColor=$(t.border_color,"");let ae=F(t.flat_button_padding);ae!==null&&i.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,ae))}px`);let Ee=fo(A,t);r.hidden=Ee===null,Ee!==null&&i.style.setProperty("--fill",`${Ee}%`),p.hidden=t.show_name===!1,p.classList.toggle("two-lines",t.name_lines===2||!X),q(p,String(G));let ne=Ie(A,z,t.attribute);if(t.state!=null){let te=String(t.state),he=te.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);ne={text:te,value:he?he[1].trim():te,unit:he?.[2]||"",numeric:F(te)!==null||!!he}}m.hidden=!X||t.show_state===!1||B==="number"||B==="climate"||!z&&t.state==null,m.classList.toggle("button",f),m.classList.toggle("flat",t.value_background===!1),m.classList.toggle("textual",!ne.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(ne.value)),z&&(Q(m,A,e.host,z,{tap_action:Ht}),m.setAttribute("aria-label",`${G} · ${ne.text}`)),q(g,ne.value),q(x,ne.unit),x.hidden=!ne.unit;let se=Oe(A,t.secondary,z);t.secondary==null&&!X&&t.show_state!==!1&&(z||t.state!=null)&&(se.text=B==="media"&&T?.attributes?.media_title?[T.attributes.media_title,T.attributes.media_artist].filter(Boolean).join(" · "):ne.text),c.hidden=!se.text,c.classList.toggle("multiline",t.multiline===!0||X&&t.secondary!=null&&t.multiline!==!1),c.classList.toggle("action",!!se.entity),c.tabIndex=se.entity?0:-1,se.entity&&Q(c,A,e.host,se.entity,{tap_action:Ht}),ho(c,se.text,t.secondary_bold),o.hidden=!!t.commands_only,t.icon_actions&&(l.setAttribute("aria-label",t.icon_actions.label||G),Q(l,A,e.host,z,t.icon_actions));let le=[!!T,T?.attributes?.entity_picture,T?.attributes?.icon,A.themes?.darkMode];(!j||le.some((te,he)=>te!==j[he]))&&(l.replaceChildren(Te(A,z,t)),j=le),l.firstChild?.localName==="ha-state-icon"&&(l.firstChild.hass=A,l.firstChild.stateObj=T),ze(l,mo(t,T,B),A,z),l.hidden=t.show_icon===!1,b?.remove(),b=de(A,t,d),b?(s.append(b),s.style.minWidth=l.hidden?"16px":""):s.style.minWidth="",s.hidden=l.hidden&&!b;for(let te of M)te(A);for(let te of L.values())te.hidden=![...te.children].some(he=>!he.hidden);h.hidden=![...h.children].some(te=>!te.hidden),_?.update(A),S.update(A),xe(i,A,t,d),t.commands_only&&Pe(N,!h.hidden||e.host.editMode||e.host.preview)}return N}function $t(e,t,n){let i=Ut.get(e);if(!i||i.config!==t||i.card.parentNode!==e){let r=i?.ownsHidden;i?.dispose(),i=yo(e,t),i.ownsHidden=r,Ut.set(e,i),r&&!t.commands_only&&Pe(i,!0)}i.update(n)}function Kt(e){let t=Ut.get(e);t&&Pe(t,!0),t?.dispose(),Ut.delete(e)}var xo=`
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
`,Fi=new WeakMap;function be(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function vo(e){let t=Fi.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=xo;let i=be("ha-card","square"),r=be("button","surface"),a=be("div","body"),o=be("span","main-icon"),s=be("div","title"),l=be("button","value"),u=be("span","number"),p=be("span","unit");l.append(u,p);let c=be("button","secondary"),f=be("span","art");f.setAttribute("aria-hidden","true");let m=be("div","footer"),g=be("div","buttons"),x=be("span","alert");m.append(c,g),a.append(o,s,l,f,m),i.append(r,a,x),e.replaceChildren(n,i);let h={card:i,body:a,surface:r,icon:o,title:s,value:l,number:u,unit:p,secondary:c,art:f,buttons:g,alert:x,subViews:new Map};return Fi.set(e,h),h}function Jt(e,t){let n=t==null?"":String(t);e.textContent!==n&&(e.textContent=n)}function wo(e,t,n){if(e._signatureText===t&&e._signatureBold===n)return;e._signatureText=t,e._signatureBold=n;let r=(n?String(t).split(/(\*\*[^*\n]+\*\*)/g):[String(t)]).map((a,o)=>{if(o%2===0)return document.createTextNode(a);let s=document.createElement("strong");return s.textContent=a.slice(2,-2),s});e.replaceChildren(...r)}function Wn(e,t,n,i){let r=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,t.states?.[n]?.attributes?.entity_picture,t.states?.[n]?.attributes?.icon,!!t.states?.[n]]);e._signatureArt!==r&&(e.replaceChildren(Te(t,n,i)),e._signatureArt=r);let a=e.firstElementChild;return a?.localName==="ha-state-icon"&&(a.hass=t,a.stateObj=t.states?.[n]),a}function _o(e){let t=e.sub_buttons;return Array.isArray(t)?t.map((n,i)=>{let r=typeof n=="string"?{entity:n}:n;if(!r||typeof r!="object")return null;let a=e.sub_button_styles||{};return{...a[r.css_class]??a[i+1]??{},...r,entity:r.entity||e.entity,index:i}}).filter(Boolean):[]}function ko(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.show_attribute&&!n.attribute}function So(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function Ao(e,t,n,i){let{buttons:r,card:a,subViews:o}=e,s=_o(n),l=s.filter(m=>we(i,m.visibility??m.conditions,m.entity)),u=new Set(l.map(m=>m.index));for(let[m,g]of o)u.has(m)||(g.element.remove(),o.delete(m));let p=null;for(let m of l){let g=o.get(m.index);if(!g){let j=be("button","sub"),b=be("span","sub-icon"),N=be("span","sub-label"),w=be("span","sub-alert");j.append(b,N,w),g={element:j,icon:b,label:N,badge:w},o.set(m.index,g)}let{element:x,icon:h,label:y,badge:_}=g;x.dataset.position=String(m.index+1),x.dataset.pinIndex=String(m.index+1),(x.previousElementSibling!==p||x.parentNode!==r)&&r.insertBefore(x,p?p.nextElementSibling:r.firstElementChild),p=x;let S=i.states?.[m.entity],E=m.type==="switch",L=m.name??S?.attributes?.friendly_name??m.entity??"",C=[];(m.show_name===!0||m.name&&m.show_name!==!1)&&C.push(L),(m.show_state||m.attribute||m.show_attribute)&&C.push(Ie(i,m.entity,m.attribute).text);let M=C.join(" · ");Jt(y,M),y.hidden=!M||E,x.setAttribute("aria-label",[L,...C.filter(j=>j!==L)].filter(Boolean).join(" · ")),x.title=x.getAttribute("aria-label"),x.classList.toggle("switch",E),E?(x.setAttribute("role","switch"),x.setAttribute("aria-checked",["on","locked","open"].includes(S?.state)?"true":"false")):(x.removeAttribute("role"),x.removeAttribute("aria-checked")),h.hidden=m.show_icon===!1||E,h.hidden||Wn(h,i,m.entity,{icon:m.icon}),ze(x,{...m,color:m.color??n.color},i,m.entity);let d=de(i,n,m.entity?[m.entity]:[]);_.replaceChildren(...d?[d]:[]),Q(x,i,t.host,m.entity,So(m))}r.toggleAttribute("hidden",l.length===0);let c=n.controls==="measure",f=ko(n,s);r.classList.toggle("measure",c),r.classList.toggle("corner",f),a.classList.toggle("has-buttons",l.length>0),a.classList.toggle("has-corner",f&&l.length>0),a.classList.toggle("reserve-detail",c&&n.reserve_measure_detail===!0)}var Wi={tap_action:{action:"more-info"}};function Di(e,t,n){let i=vo(e),{card:r,surface:a,icon:o,title:s,value:l,number:u,unit:p,secondary:c,art:f,alert:m}=i,g=t.entity,x=n.states?.[g],h=t.name??x?.attributes?.friendly_name??g??"",y=Oe(n,t.secondary,g),_=y.text.trim()!=="",S=t.state==null?Ie(n,g,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},E=t.unit??S.unit,L=t.illustration||t.image,C=!1;if(L){let w=Wn(f,n,g,t);C=!!w&&(w.localName==="img"||!!w.querySelector("img"))}f.toggleAttribute("hidden",!C),o.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!L),o.hidden||(Wn(o,n,g,{icon:t.icon}),ze(o,t,n,g)),r.classList.toggle("no-icon",o.hidden),r.classList.toggle("illustrated",C),r.classList.toggle("auto",t.auto_height===!0),r.classList.toggle("no-hover",t.hover===!1),r.classList.toggle("multiline",t.multiline===!0),r.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),r.classList.toggle("center-value",t.center_value_without_secondary===!0&&!_&&!t.auto_height&&!C&&t.controls!=="measure"),r.style.setProperty("--dp-accent",$(t.color));let M=$(t.border_color,"");r.style.boxShadow=M?"inset 0 0 0 2px "+M:"",Jt(s,h),s.toggleAttribute("hidden",t.show_name===!1),s.title!==h&&(s.title=h),Jt(u,S.value),Jt(p,E),l.toggleAttribute("hidden",t.show_state===!1||S.value==="");let d=[S.value,E].filter(Boolean).join(" ");l.title!==d&&(l.title=d);let j=[h,d].filter(Boolean).join(" · ");l.ariaLabel!==j&&(l.ariaLabel=j),Q(l,n,e.host,g,Wi),c.toggleAttribute("hidden",!_),wo(c,y.text,t.secondary_bold===!0),c.title!==y.text&&(c.title=y.text),c.toggleAttribute("disabled",!y.entity),c.style.pointerEvents=y.entity?"":"none",y.entity&&Q(c,n,e.host,y.entity,Wi),a.ariaLabel!==h&&(a.ariaLabel=h),Q(a,n,e.host,g,t),Ao(i,e,t,n);let b=ce(t),N=de(n,t,b);m.classList.toggle("on-icon",!o.hidden),m.replaceChildren(...N?[N]:[]),xe(r,n,t,b)}function Zt(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,r=Date.parse(n.media_position_updated_at),a=e.state==="playing"&&Number.isFinite(r),o=Math.min(i??1/0,n.media_position+(a?Math.max(0,t-r)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:a&&(i===null||o<i)}}function Ze(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var _t=new WeakMap,Le={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},Gt=new Set(["off","standby"]),Vi=new Set(["switch","light","input_boolean","fan","remote"]),Ri={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},Co=`
:host {display:block;min-width:0}
:host([hidden]),[hidden] {display:none!important}
* {box-sizing:border-box}
.carousel {container-type:inline-size;display:flex;align-items:center;gap:3px;height:52px;color:var(--primary-text-color);font-family:var(--signature-font-family,var(--ha-font-family-body,inherit))}
.rail {display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 14px)/3);gap:7px;min-width:0;flex:1;height:52px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;scroll-snap-type:x mandatory;overscroll-behavior-inline:contain}
.rail::-webkit-scrollbar {display:none}
.rail:has(>:only-child) {grid-auto-columns:100%}
.rail:has(>:nth-child(2):last-child) {grid-auto-columns:calc((100% - 7px)/2)}
.activity,.empty {height:52px;min-width:0;display:flex;gap:5px;align-items:center;padding:2px 6px;border-radius:var(--signature-card-border-radius,22px);background:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));border:1px solid var(--signature-card-border-color,color-mix(in srgb,var(--primary-text-color) 5%,transparent));box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0/.035)));scroll-snap-align:start}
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
.volume {display:flex;align-items:center;gap:3px;flex:0 1 43%;min-width:74px}
.volume input {flex:1;min-width:44px;width:0;height:44px;margin:0;accent-color:var(--primary-color)}
.volume output {min-width:26px;text-align:end;font-size:11px;font-variant-numeric:tabular-nums}
.step {--mdc-icon-size:20px}
:host(:dir(rtl)) .step ha-icon {transform:scaleX(-1)}
@container(max-width:700px){.rail {grid-auto-columns:calc((100% - 7px)/2)}}
@container(max-width:530px){.rail,.rail:has(>:nth-child(2):last-child) {grid-auto-columns:calc(100% - 22px)}}
.chips {height:56px;position:relative;box-sizing:border-box;padding:0 9px;gap:8px;border-radius:var(--signature-card-border-radius,22px);background:var(--signature-card-background,var(--ha-card-background,var(--card-background-color)))}
.chips .rail {display:flex;align-items:center;gap:8px;overflow:hidden;height:100%}
.chips .activity {height:36px;flex:none;max-width:180px;padding:0 10px 0 4px;box-shadow:none;border:0;border-radius:12px;background:var(--signature-control-background,var(--secondary-background-color))}
.chips .main {min-height:0}.chips .name {font-weight:500;font-size:14px}.chips .art {flex:0 0 32px;width:32px;height:32px}
.chips :is(.detail,.step,.command,.volume){display:none}
.chip-link {position:absolute;inset:0;z-index:1;width:100%;border-radius:inherit}
.chip-tail {display:flex;align-items:center;gap:8px;--mdc-icon-size:20px}
.chip-count {display:grid;place-items:center;min-width:36px;height:36px;border-radius:12px;background:var(--signature-control-background,var(--secondary-background-color))}
@media(pointer:coarse){.step {display:none}}
`;function Xt(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function $e(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function Eo(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(Vi.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&$e(t,Le.volume)?"volume":["tv","projector"].includes(i)&&$e(t,Le.turn_on|Le.turn_off)?"power":$e(t,Le.play|Le.pause)?"play_pause":$e(t,Le.volume)?"volume":$e(t,Le.turn_on|Le.turn_off)?"power":"none"}function Hi(e,t,n){if(!Xt(t))return;let i=e.entity.split(".")[0],r=Gt.has(t.state);if(n==="power"){let a=r?"turn_on":"turn_off";if(Vi.has(i)||i==="media_player"&&$e(t,Le[a]))return i+"."+a}if(i==="media_player"){if(n==="volume"&&$e(t,Le.volume))return"media_player.volume_set";if(n==="play_pause"){let a=t.state==="playing"||t.state==="buffering";if($e(t,a?Le.pause:Le.play))return a?"media_player.media_pause":"media_player.media_play"}}}function Ui(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!Xt(t)||Gt.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:Zt(t)}function zo(e,t,n,i,r=Ui(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return Oe(e,t.secondary,t.entity).text;if(!Xt(n))return ke(e,t.entity);let a=n.attributes;return i==="volume"&&a.source?a.source:t.entity.startsWith("media_player.")&&!Gt.has(n.state)&&a.media_title?r?a.media_title+" · "+Ze(r.position):a.media_title:ke(e,t.entity)}function $i(e){let{hass:t,item:n,entity:i,mode:r}=e.current,a=Ui(n,i,r);e.ticking=!!a?.ticking;let o=zo(t,n,i,r,a);e.detail.textContent!==o&&(e.detail.textContent=o),e.main.title=[e.name.textContent,o].filter(Boolean).join(" · ")}function Ki(e){let t=!document.hidden&&Array.from(e.rows.values()).some(n=>n.ticking);t&&!e.clock?e.clock=setInterval(e.tick,1e3):!t&&e.clock&&(clearInterval(e.clock),e.clock=void 0)}function qi(e,t){let{current:n,host:i}=e,r=Hi(n.item,n.entity,n.mode);if(!r)return;let a={action:"perform-action",perform_action:r,target:{entity_id:n.item.entity}};r.endsWith(".volume_set")&&(a.data={volume_level:t/100}),Se(n.hass,i,n.item.entity,a,t==null?e.command:e.input)}function Mo(e){let t=k("article","activity"),n=k("button","main"),i=k("span","art"),r=k("span","copy"),a=k("span","name"),o=k("span","detail");r.append(a,o),n.append(i,r);let s=k("button","command"),l=ue("mdi:power");s.append(l);let u=k("label","volume"),p=k("input","level"),c=k("output","percentage");p.type="range",p.min=0,p.max=100,p.step=1,c.setAttribute("aria-hidden","true"),u.append(p,c),t.append(n,s,u);let f={el:t,host:e,main:n,art:i,name:a,detail:o,command:s,glyph:l,volume:u,input:p,output:c};s.addEventListener("click",()=>qi(f)),p.addEventListener("pointerdown",()=>{clearTimeout(f.reconcile),f.dragging=!0});for(let m of["pointerup","pointercancel","lostpointercapture","blur"])p.addEventListener(m,()=>{f.dragging=!1});return p.addEventListener("input",()=>{c.textContent=p.value+" %"}),p.addEventListener("change",()=>{qi(f,Number(p.value)),clearTimeout(f.reconcile),f.reconcile=setTimeout(()=>{!f.dragging&&f.el.isConnected&&f.serverLevel!=null&&(p.value=String(f.serverLevel),c.textContent=f.serverLevel+" %")},2e3)}),f}function Lo(e,t,n,i,r){let a=e.current?.hass,o=e.policyParent!==n||e.policyItem!==t;if(!o&&a&&a.connection===i.connection&&a.locale===i.locale&&a.themes===i.themes&&a.entities===i.entities&&a.config===i.config&&a.localize===i.localize&&a.language===i.language&&e.ids.every(g=>a.states?.[g]===i.states?.[g])&&e.alertSensors.every(g=>a.states?.[g]===i.states?.[g]))return;let s=i.states?.[t.entity],l=Eo(t,s);e.current={hass:i,item:t,entity:s,mode:l};let u=t.name??s?.attributes?.friendly_name??t.entity;e.el.setAttribute("aria-label",u),e.name.textContent=u,$i(e);let p=g=>g==null||g==="none"||g.action==="none";e.main.disabled=t.tap_action!=null&&p(t.tap_action)&&p(t.hold_action)&&p(t.double_tap_action),Q(e.main,i,e.host,t.entity,t);let c=JSON.stringify([t.entity,t.illustration||t.image,t.icon,s?.attributes?.entity_picture,s?.attributes?.icon,i.themes?.darkMode,!!s]);if(e.artKey!==c){let g=Te(i,t.entity,t);e.artwork?e.artwork.replaceWith(g):e.art.append(g),e.artwork=g,e.artKey=c}else e.artwork.localName==="ha-state-icon"&&(e.artwork.hass=i,e.artwork.stateObj=s);o&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:vt(n.alert_manager,t.alert_manager)},e.alertSensors=Wt(e.policy),e.ids=ce(t));let f=e.alertSensors.map(g=>i.states?.[g]);if(o||e.lang!==r||f.some((g,x)=>e.sources[x]!==g)){let g=de(i,e.policy,e.ids);e.badge?.remove(),g&&e.art.append(g),e.badge=g,e.sources=f,e.lang=r,xe(e.el,i,e.policy,e.ids)}let m=Hi(t,s,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let g=["playing","buffering"].includes(s?.state),x=Xt(s)&&!Gt.has(s.state);e.glyph.icon=l==="power"?"mdi:power":g?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!m;let h=l==="power"?r[x?5:4]:r[g?7:6];e.command.title=h+" · "+u,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(x)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let g=s?.attributes?.volume_level,x=typeof g=="number"&&Number.isFinite(g),h=x?Math.round(Math.max(0,Math.min(1,g))*100):null;e.input.disabled=!m||!x,e.input.setAttribute("aria-label",r[8]+" · "+u);let y=h!==e.serverLevel;e.serverLevel=h,!e.dragging&&y&&(e.input.value=String(h??0),e.output.textContent=x?h+" %":"—")}}function No(e,t){e.hidden=!t,e.textContent=t?"+"+t:""}function Dn(e){let{rail:t,prev:n,next:i}=e;if(e.chips){let o=[...t.children],s=o.map(m=>m.getBoundingClientRect().width),l=s.reduce((m,g)=>m+g,0)+Math.max(0,s.length-1)*8,u=e.frame.clientWidth-18-28,p=l>u?Math.max(36,e.count.offsetWidth)+8:0,c=0,f=0;s.forEach((m,g)=>{c+=m+(g?8:0);let x=c>u-p;o[g].style.visibility=x?"hidden":"",x&&f++}),No(e.count,f),n.hidden=i.hidden=!0;return}let r=t.scrollWidth>t.clientWidth+1;n.hidden=i.hidden=!r;let a=Math.abs(t.scrollLeft);n.disabled=a<=1,i.disabled=a>=t.scrollWidth-t.clientWidth-1}function Bi(e,t){let{rail:n}=e,i=n.firstElementChild?.getBoundingClientRect().width;if(!i)return;let r=getComputedStyle(n).direction==="rtl"?-1:1;n.scrollBy({left:t*r*(i+7),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function Po(e){let t=document.createElement("style");t.textContent=Co;let n=k("div","carousel"),i=k("div","rail");i.tabIndex=0,i.setAttribute("role","region");let r=k("button","step"),a=k("button","step"),o=k("div","empty");r.append(ue("mdi:chevron-left")),a.append(ue("mdi:chevron-right")),r.hidden=a.hidden=!0,n.append(r,i,a,o);let s=k("span","chip-tail",n),l=k("span","chip-count",s);s.append(ue("mdi:chevron-right"));let u=k("button","chip-link",n);e.replaceChildren(t,n);let p={root:e,frame:n,rail:i,prev:r,next:a,empty:o,tail:s,count:l,link:u,rows:new Map,subscriptions:new Map};return r.addEventListener("click",()=>Bi(p,-1)),a.addEventListener("click",()=>Bi(p,1)),i.addEventListener("scroll",()=>Dn(p),{passive:!0}),p.tick=()=>{if(!document.hidden)for(let c of p.rows.values())c.ticking&&$i(c);Ki(p)},document.addEventListener("visibilitychange",p.tick),p.observer=new ResizeObserver(()=>Dn(p)),p.observer.observe(i),_t.set(e,p),p}function Ji(e){for(let t of e.subscriptions.values())t.disposed=!0,t.stop?.();e.subscriptions.clear()}function To(e,t,n){if(e.config===t&&e.connection===n.connection)return;e.connection!==n.connection&&Ji(e);let i=new Map;e.itemRules=new WeakMap,e.config=t,e.connection=n.connection;function r(){e.refreshPending||(e.refreshPending=!0,queueMicrotask(()=>{e.refreshPending=!1,_t.get(e.root)===e&&Rn(e.root,e.config,e.hass)}))}function a(o,s,l){if(!o||o.enabled===!1)return;let u=o.condition==="screen"&&typeof o.media_query=="string",p=nt(o)&&n.connection?.subscribeMessage;if(!u&&!p){Array.isArray(o.conditions)&&o.conditions.forEach(x=>a(x,s,l));return}let c=u?o:it(o,s.entity),f=JSON.stringify(c),m=i.get(f)??e.subscriptions.get(f),g=m??{};if(i.set(f,g),l.set(o,g),!m)if(u){let x=matchMedia(o.media_query);x.addEventListener("change",r),g.stop=()=>x.removeEventListener("change",r)}else n.connection.subscribeMessage(x=>{if(g.disposed)return;let h=typeof x.result=="boolean"?x.result:void 0;g.result!==h&&(g.result=h,r())},{type:"subscribe_condition",condition:c}).then(x=>{if(g.disposed)return x();g.stop=x}).catch(()=>{})}for(let o of t.items??[])if(Array.isArray(o?.visibility)){let s=new Map;e.itemRules.set(o,s),o.visibility.forEach(l=>a(l,o,s))}for(let[o,s]of e.subscriptions)i.has(o)||(s.disposed=!0,s.stop?.());e.subscriptions=i}function Zi(e){let t=_t.get(e);if(t){_t.delete(e),Ji(t),t.observer.disconnect(),document.removeEventListener("visibilitychange",t.tick),clearInterval(t.clock);for(let n of t.rows.values())clearTimeout(n.reconcile);Pe(t,!0)}}function Rn(e,t,n){let i=_t.get(e)??Po(e);i.hass=n,To(i,t,n);let r=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],a=Ri[r]??Ri.en;i.prev.setAttribute("aria-label",a[2]),i.next.setAttribute("aria-label",a[3]),i.rail.setAttribute("aria-label",t.name??a[0]),i.chips=t.presentation==="chips",i.frame.classList.toggle("chips",i.chips),i.link.hidden=i.tail.hidden=!i.chips,i.rail.inert=i.chips,i.chips&&(i.link.setAttribute("aria-label",t.name||a[0]),Q(i.link,n,e.host,t.entity,t));let o=new Map;for(let[u,p]of(t.items??[]).entries())typeof p?.entity=="string"&&we(n,p.visibility,p.entity,c=>i.itemRules.get(p)?.get(c)?.result)&&o.set(u,p);for(let[u,p]of i.rows)o.has(u)||(clearTimeout(p.reconcile),i.observer.unobserve(p.el),p.el.remove(),i.rows.delete(u));let s=null;for(let[u,p]of o){let c=i.rows.get(u);c||(c=Mo(e.host),c.el.dataset.pinIndex=String(u+1),i.rows.set(u,c),i.observer.observe(c.el),i.rail.insertBefore(c.el,s?s.nextElementSibling:i.rail.firstElementChild)),i.chips||(c.el.style.visibility=""),Lo(c,p,t,n,a),s=c.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=a[1];let l=!o.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;Pe(i,!l),Dn(i),Ki(i)}var Gi=new WeakMap,jo=new Set(["tap_action","hold_action","double_tap_action","visibility","alert_manager","pin","signature_pin","reactions","signature_reactions"]),Io=e=>typeof e=="string"&&/{[{%#]/.test(e);function Xi(e){let t=[];function n(i,r,a){if(Io(i))t.push({path:r,template:i,entity:a});else if(i&&typeof i=="object"){let o=e.layout==="flow"&&r.at(-2)==="slots"?i.primary:null,s=typeof o=="string"&&o.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],l=i.entity||s||a;for(let[u,p]of Object.entries(i))u!=="entity"&&!jo.has(u)&&n(p,[...r,u],l)}}return n(e,[],e.entity),t}function Oo(e,t,n){let i=Gi.get(e);i||Gi.set(e,i=new Map);let r=JSON.stringify([t.template,t.entity||""]),a=i.get(r);if(!a){a={listeners:new Set,value:""},i.set(r,a);let o={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(o.variables={entity:t.entity,config:{entity:t.entity}}),a.subscription=Promise.resolve().then(()=>e.subscribeMessage(s=>{let l=s.error?"":s.result??"";if(l!==a.value){a.value=l;for(let u of a.listeners)u(l)}},o)).catch(()=>{})}return a.listeners.add(n),n(a.value),()=>{a.listeners.delete(n),a.listeners.size||(i.delete(r),a.subscription.then(o=>o?.()).catch(()=>{}))}}function Yi(e,t,n,i){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),a=[];for(let o of t){let s=o.path.slice(0,-1).reduce((c,f)=>c[f],r),l=o.path.at(-1),u=[...new Set(Array.from(o.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),c=>c[1]||c[2]))],p=l==="secondary"&&u.length===1;s[l]=p?{text:"",entity:u[0]}:"",n?.subscribeMessage&&a.push(Oo(n,o,c=>{(p?s[l].text:s[l])!==c&&(s[l]=p?{text:c,entity:u[0]}:c,i())}))}return{config:r,dispose(){for(let o of a)o()}}}var Qi=new WeakMap;function Yt(e,t,n,i=Date.now()){let r=[...new Set(t)].sort();if(!r.length||r.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let a;try{a=_e(i,n)}catch{return Promise.resolve(null)}let o=e.connection||e,s=Qi.get(o);s||Qi.set(o,s=new Map);let l=JSON.stringify([e.user?.id,n,a,r]),u=s.get(l);if(u&&(u.pending||i-u.at<6e4))return u.promise;s.size>=128&&s.delete(s.keys().next().value);let p={at:i,pending:!0},c={type:"recorder/statistics_during_period",start_time:new Date(a).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:r,period:"5minute",types:["change"]};return p.promise=Promise.resolve().then(()=>e.callWS(c)).then(f=>{let m=new Map;for(let g of r){let x=null;for(let h of Array.isArray(f?.[g])?f[g]:[]){let y=new Date(h.start).getTime();y>=a&&y<i&&Number.isFinite(h.change)&&(x=(x??0)+h.change)}m.set(g,x)}return m}).catch(()=>null).finally(()=>{p.pending=!1}),s.set(l,p),p.promise}function qn(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function ot(e){if(!e)return null;let t=qn(e.statistic_ids),n=qn(e.subtract_statistic_ids??[]),i=qn(e.part_statistic_ids??[]),r=e.operation??"sum",a=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(a)||a<=0||n.some(s=>t.includes(s))||!["sum","remaining_percentage"].includes(r)||(r==="remaining_percentage"?!i.length||i.some(s=>!t.includes(s)):i.length))return null;let o=[...new Set([...t,...n,...i])];return o.length>16?null:{total:t,subtract:n,part:i,operation:r,ids:o,factor:e.negate===!0?-a:a}}function Bn(e,t){if(!e||!t||e.ids.some(a=>!Number.isFinite(t.get(a))))return null;let n=a=>a.reduce((o,s)=>o+t.get(s),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let r=i*e.factor;return Number.isFinite(r)?r:null}var er=`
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
`;var kt=new WeakMap,Ge={action:"more-info"},qe={action:"none"},St=e=>e===!0||e==="true",Fo=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),Qt=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function nr(e,t,n){if(t=String(t??""),!(e._value===t&&e._bold===n)){if(e._value=t,e._bold=n,!n){q(e,t);return}e.replaceChildren(...t.split(/\*\*(.+?)\*\*/g).map((i,r)=>{if(!(r%2))return document.createTextNode(i);let a=k("strong");return a.textContent=i,a}))}}function lt(e,t,n,i,r){let a=i?.tap_action??r;e.disabled=(!a||a.action==="none")&&!i?.hold_action&&!i?.double_tap_action,Q(e,t.hass,t.root.host,n,{...i,tap_action:a||qe})}function Vn(e){let t=e.sub_button||{},n=e.sub_buttons??(Array.isArray(t)?t:[...t.main||[],...t.bottom||[]]);return Array.isArray(n)?n.flatMap(r=>Array.isArray(r?.buttons)?r.buttons:[r]).map((r,a)=>{let o=typeof r=="string"?{entity:r}:r;if(!o||typeof o!="object")return null;let s=e.sub_button_styles?.[o.css_class]??e.sub_button_styles?.[a+1];return{...o,...s,entity:o.entity||e.entity,index:a+1}}).filter(Boolean):[]}function Ke(e,t){return String(e?.css_class||"").split(/\s+/).includes(t)}var en={temperature_entity:"room-temperature",humidity_entity:"room-humidity"},Wo=Object.keys(en);function ct(e){return Wo.find(t=>Ke(e,en[t]))}function Hn(e,t){return Object.hasOwn(e,t)?e[t]||void 0:Vn(e).find(n=>Ke(n,en[t]))?.entity}function Do(e,t){let n=Vn(e),i=n.filter(c=>we(t,c.visibility??c.conditions,c.entity)),r=e.room_mode==="illustrated"||!e.room_mode&&!!(e.illustration||e.image);function a(c){let f=en[c],m=i.find(x=>Ke(x,f));if(!m&&n.some(x=>Ke(x,f)))return null;let g=Object.hasOwn(e,c)?e[c]:m?.entity;return g&&m?.show_state!==!1?{...m,entity:g,label:"",cls:f}:null}let o=a("temperature_entity"),s=r?null:a("humidity_entity"),l=Object.hasOwn(e,"temperature_entity")||n.some(c=>Ke(c,"room-temperature")),p=(e.state!=null||e.entity&&(e.show_state??!l))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null;return{illustrated:r,metrics:p?[p]:[o,s].filter(Boolean),buttons:i.filter(c=>!ct(c))}}function Ro(e,t){let n=e.primary_enabled==null||St(e.primary_enabled),i=[];if(n&&e.show_state!==!1&&(e.entity||e.state!=null||e.statistics)){let r=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.variant==="heading"&&!e.title||e.title&&e.title!==r);i.push({...e,label:a?r:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[r,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||St(a.enabled))&&we(t,a.visibility,a.entity)&&i.push({...a,label:a.name,slot:r+2}),i.filter(o=>!o.primary).length===2)break;return i}function ir(e,t){let n=e.states[t.entity],i=n?.attributes||{},r=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,a=t.state??(r&&(i.media_title||i.app_name)||ke(e,t.entity)),o=[r&&(i.media_artist||i.media_series_title),i.source,Oe(e,t.secondary,t.entity).text],s=new Set([String(a).trim().toLowerCase()]),l=o.flatMap(u=>u?String(u).split("·"):[]).map(u=>u.trim()).filter(u=>{let p=u.toLowerCase();return!u||s.has(p)?!1:(s.add(p),!0)}).join(" · ");return{active:!!r,title:a,detail:l}}function Un(e,t,n,i){let r=t.states[n],a=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,r?.attributes?.icon,r?.attributes?.entity_picture]);a!==e._artKey&&(e._artKey=a,e.replaceChildren(Te(t,n,i))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=r)}function qo(e){let t=k("style");t.textContent=er;let n=k("ha-card"),i=k("button","surface",n),r=k("div","body",n),a=k("div","header",r),o=k("div","glyph",a),s=k("div","name",a),l=k("div","metrics",r),u=k("button","detail",r),p=k("div","art",r),c=k("div","art-inner",p),f=k("button","art-trigger",p),m=k("div","badges",a),g=k("div","alert",r),x=k("div","footer",n),h=k("div","commands",x),y=k("div","native",x),_=k("div","progress",n),S=k("span","elapsed",_),E=k("progress","",_),L=k("span","total",_),C={root:e,card:n,surface:i,body:r,header:a,glyph:o,name:s,metrics:l,detail:u,artwork:p,artInner:c,artButton:f,badges:m,alert:g,footer:x,commands:h,native:y,progress:_,elapsed:S,bar:E,total:L,rows:new Map,subs:new Map};return e.replaceChildren(t,n),kt.set(e,C),C}function rr(e,t,n,i){let r=kt.get(e);(!r||r.card.parentNode!==e)&&(tn(e),r=qo(e)),r.config=t,r.hass=n;let a=r.card;a.className=i,a.classList.toggle("multiline",!!t.multiline),a.classList.toggle("no-hover",t.hover===!1||t.room_hover===!1),a.style.setProperty("--accent",$(t.color));let o=$(t.border_color,"");a.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";St(t.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),a.style.setProperty("--base-background",s||"var(--surface)"),a.style.backgroundColor="var(--base-background)";let l=ce(t),u=de(n,t,l);return r.alert.replaceChildren(...u?[u]:[]),r.badges.classList.toggle("with-alert",!!u),xe(a,n,t,l),lt(r.surface,r,t.entity,t,Qt(t.entity)?Ge:qe),r.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),r}function ar(e,t,n){let{config:i,hass:r}=e;q(e.name,t),e.glyph.hidden=!n,n&&(Un(e.glyph,r,i.entity,{icon:i.icon}),ze(e.glyph,i,r,i.entity)),e.header.hidden=!t&&!n&&e.badges.hidden}function or(e,t,n){let{hass:i,config:r}=e;if(n){Un(e.artInner,i,r.entity,t);let s=e.artInner.firstChild;n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let a=F(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",a>0&&a<=1?a:1);let o=n?e.body:e.header;return e.badges.parentNode!==o&&o.append(e.badges),!!n}function Bo(e){let t=k("div","metric"),n=k("div","label",t),i=k("button","value",t),r=k("span","metric-icon",i),a=e.cls==="room-temperature"?k("span","temperature-reading",i):i,o=k("span","number",a),s=k("span","unit",a),l=k("button","detail",t),u=k("div","inline-commands",t);return{el:t,label:n,value:i,glyph:r,number:o,unit:s,detail:l,inline:u}}function Vo(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function tr(e,t,n){let i=Math.max(0,Math.min(6,Math.trunc(F(t.decimals)??2)));return{value:n===null?"—":new Intl.NumberFormat(e.locale?.language||e.language,{minimumFractionDigits:i,maximumFractionDigits:i}).format(n),unit:n===null?"":t.unit||""}}function st(e,t,n,i){let{hass:r}=t,a;n.statistics?a=tr(r,n.statistics,Bn(ot(n.statistics),i)):a=n.state!=null?Vo(n.state,n.unit):Ie(r,n.entity,n.attribute);let o=n.unit??a.unit,s=o;if(n.cls==="room-temperature"){let p=a.text??n.state;o&&(s=typeof p=="string"&&p.startsWith(a.value)&&p.endsWith(o)?p.slice(a.value.length):" "+o),e.el.classList.toggle("text-reading",!/^[+\-−]?\d+(?:[.,]\d+)?$/.test(a.value))}q(e.number,a.value),q(e.unit,s);let l=n.tap_action??(Qt(n.entity)?Ge:qe);lt(e.value,t,n.entity,{...n,tap_action:l,hold_action:n.hold_action??(Qt(n.entity)?Ge:qe)},l),e.value.setAttribute("aria-label",[n.label,a.value,o].filter(Boolean).join(" "));let u=Oe(r,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let p=tr(r,n.secondary_statistics,Bn(ot(n.secondary_statistics),e.secondaryValid?i:null));u.text=[p.value,p.unit].filter(Boolean).join(" ")}nr(e.detail,u.text,t.config.secondary_bold),e.detail.hidden=!u.text,lt(e.detail,t,u.entity||n.entity,{},u.entity?Ge:l),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function $n(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),q(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(ue(n.icon))),ze(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,st(e,t,n,null);return}let r=ot(n.statistics),a=ot(n.secondary_statistics);if(!r){e.request=null,st(e,t,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...r.ids,...a?.ids||[]])];e.secondaryValid=!!a&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=e.secondaryValid?s:r.ids,u=Date.now(),p;try{p=_e(u,o)}catch{e.request=null,st(e,t,n,null);return}let c=JSON.stringify([i.user?.id,o,p,l]),f=i.connection||i;if((e.statisticsKey!==c||e.connection!==f)&&(e.statisticsKey=c,e.connection=f,e.changes=null),document.hidden){st(e,t,n,e.changes);return}let m=Yt(i,l,o,u);e.request!==m&&(e.request=m,m.then(g=>{if(!(e.request!==m||!e.el.isConnected||kt.get(t.root)!==t)){if(_e(Date.now(),o)!==p){$n(e,t,e.item);return}e.changes=g,st(e,t,e.item,g)}})),st(e,t,n,e.changes)}function Ho(e){let t=[...e.rows.values()].some(n=>ot(n.item?.statistics));t!==!!e.refreshStatistics&&(t?(e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!document.hidden){for(let n of e.rows.values())n.item.statistics&&$n(n,e,n.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics),document.hidden||(e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10))):sr(e))}function sr(e){clearTimeout(e.statisticsTimer),e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function lr(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function cr(e,t){let n=new Set;t.forEach((i,r)=>{let a=i.slot??i.cls??r;n.add(a);let o=e.rows.get(a);o||e.rows.set(a,o=Bo(i)),lr(e.metrics,o.el,r),$n(o,e,i)});for(let[i,r]of e.rows)n.has(i)||(r.request=null,r.el.remove(),e.rows.delete(i));Ho(e),e.metrics.hidden=t.length===0}function Uo(e,t){let n=t.sub_button_type==="select"||t.type==="select";if(n)return{...Ue(e.root.host),selector:n};let i=k("button","sub"),r=k("span","glyph",i),a=k("span","caption",i);return{el:i,glyph:r,caption:a,selector:!1}}function $o(e,t,n){let{hass:i}=t,r=e.el,a=i.states[n.entity],o=n.name??a?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,r.dataset.classes=n.css_class||"",r.dataset.pinIndex=n.index,r.setAttribute("aria-label",o||"Commande"),r.title=o,e.selector){e.update(i,n.entity,o,s,n),r.classList.toggle("flat",n.show_background===!1);return}let l=n.active==null?!!a&&!Fo(a.state):St(n.active),u=n.type==="badge"||Ke(n,"room-status"),p=n.type==="switch"?"switch":"button";r.className=["sub",n.type||"",l?"active":""].join(" "),r.classList.toggle("flat",n.show_background===!1),r.setAttribute("role",p),p==="switch"?r.setAttribute("aria-checked",String(l)):r.removeAttribute("aria-checked");let c=[];!u&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&c.push(o),!u&&(n.show_state||n.show_attribute||n.attribute)&&c.push(ke(i,n.entity,n.attribute)),q(e.caption,c.join(" ")),e.caption.hidden=!c.length,e.glyph.hidden=n.show_icon===!1,Un(e.glyph,i,n.entity,{icon:n.icon});let f=t.config.room_auto_colors!==!1&&l&&a?.attributes?.rgb_color,m=Array.isArray(f)&&f.length===3&&f.every(Number.isFinite)?"rgb("+f.join(",")+")":void 0,g=n.color||m||(l?t.config.color:"var(--secondary-text-color)");r.style.setProperty("--accent",$(g)),ze(e.glyph,{...n,color:g,show_background:!u&&n.show_background!==!1},i,n.entity);let x=$(n.icon_outline_color,"");e.glyph.style.webkitTextStroke=x?"1.5px "+x:"";let h=p==="switch"?{action:"toggle"}:Qt(n.entity)?Ge:qe;lt(r,t,n.entity,n,h),s&&(r.disabled=!0),r.dataset.disabled=String(s),s&&Q(r,i,t.root.host,n.entity,{tap_action:qe,hold_action:qe,double_tap_action:qe})}function dr(e,t,n){let i=new Set,r=new Map;for(let a of t){let o=n(a,r);if(!o)continue;let s=a.index;i.add(s);let l=e.subs.get(s),u=a.sub_button_type==="select"||a.type==="select";(!l||l.selector!==u)&&(l?.el.remove(),l=Uo(e,a),e.subs.set(s,l));let p=r.get(o)||0;lr(o,l.el,p),$o(l,e,a),r.set(o,p+1)}for(let[a,o]of e.subs)i.has(a)||(o.el.remove(),e.subs.delete(a));return e.commands.hidden=!r.get(e.commands),e.badges.hidden=!r.get(e.badges),r}function ur(e,t){let n=e.config,i=t?JSON.stringify([n.entity,n.hide]):"";e.controlKey!==i&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=i,t&&(e.nativeControls=Bt(e.native,{entity:n.entity,controls:"media",hide:n.hide},e.root.host))),e.nativeControls?.update(e.hass),t||(e.native.hidden=!0)}function Kn(e,t){let n=e.config,r=t&&n.media_layout==="aligned"&&n.media_progress===!0&&ir(e.hass,n).active?Zt(e.hass.states[n.entity]):null,a=r?.duration!=null?r:null,o=t?null:F(n.progress?.value);e.progress.hidden=!a&&o===null,e.elapsed.hidden=e.total.hidden=!a,a?(q(e.elapsed,Ze(a.position)),q(e.total,Ze(a.duration)),e.bar.max=Math.max(1,a.duration),e.bar.value=a.position,e.bar.setAttribute("aria-label",Ze(a.position)+" / "+Ze(a.duration))):o!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,o)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=$(n.progress?.color,"var(--accent)"),a?.ticking&&!e.tick?e.tick=setInterval(()=>{e.root.host.isConnected?Kn(e,!0):(clearInterval(e.tick),e.tick=null)},1e3):!a?.ticking&&e.tick&&(clearInterval(e.tick),e.tick=null)}function pr(e,t,n){let i=rr(e,t,n,"room"),r=Do(t,n),a=Math.max(1,Math.min(6,Math.round(F(t.room_control_columns)??4)));i.card.style.setProperty("--columns",a),i.card.classList.toggle("illustrated",r.illustrated),i.card.classList.toggle("state-value",St(t.room_state_as_value)),or(i,t,r.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0;let o=$(t.icon_border_color,"");i.artInner.style.boxShadow=o?"inset 0 0 0 2px "+o:"",cr(i,r.metrics);let s=Oe(n,t.secondary,t.entity);nr(i.detail,s.text,t.secondary_bold),i.detail.hidden=!s.text,lt(i.detail,i,s.entity,{},s.entity?Ge:qe);let l=t.room_measures_position==="header"&&!r.illustrated&&!s.text&&!r.metrics.some(f=>f.cls==="state");i.metrics.classList.toggle("in-header",l),i.header.classList.toggle("with-metrics",l);let u=dr(i,r.buttons,f=>f.type==="badge"||Ke(f,"room-status")?i.badges:i.commands),p=Math.ceil((u.get(i.commands)||0)/a),c=Math.max(0,p-(l?2:1))*48;i.card.style.minHeight=r.illustrated?"calc(max(148px,var(--art) + 68px) + "+c+"px)":(s.text?180:156)+c+"px",i.footer.classList.toggle("divider",t.room_show_divider!==!1),i.footer.hidden=i.commands.hidden,ar(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!r.illustrated&&t.show_icon!==!1),ur(i,!1),Kn(i,!1)}function mr(e,t,n){let i=rr(e,t,n,"panel"),r=t.entity?.startsWith("media_player."),a=!r&&["heading","strip"].includes(t.variant)?t.variant:"classic";i.card.classList.add(a),i.card.style.minHeight="",i.card.classList.toggle("media",!!r),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=t,s;if(r){let m=["expanded","aligned"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(m);let g=ir(n,t),x=n.states[t.entity]?.attributes.entity_picture,h=m==="classic"||g.active;h?m==="expanded"&&(o={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}}):o={...t,icon:"mdi:speaker",illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!1}};let y=h&&o.illustration?.media_artwork===!0&&typeof x=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(x)&&!/[\x00-\x1f\x7f]/.test(x)?x:"";i.card.classList.toggle("art-tint",!!y),i.card.style.setProperty("--media-image",y?"url("+JSON.stringify(y)+")":"none"),s=[{entity:t.entity,state:g.title,secondary:g.detail,tap_action:t.value_tap_action,slot:1}]}else s=Ro(t,n);let l=!!(o.illustration||o.image);or(i,o,a!=="strip"&&l),i.artButton.hidden=!0,cr(i,s);let u=Vn(t).filter(m=>we(n,m.visibility??m.conditions,m.entity)),p=r&&u.find(m=>Ke(m,"signature-media-open"));p&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=p.index,i.artButton.setAttribute("aria-label",p.name||"Détails"),lt(i.artButton,i,p.entity,p,Ge)):delete i.artButton.dataset.pinIndex,dr(i,u,(m,g)=>m===p&&!i.artwork.hidden?null:m.type==="badge"?i.badges:a==="strip"&&m.column?i.rows.get(Number(m.column))?.inline:(g.get(i.commands)||0)<3?i.commands:null);let c=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",f=a==="classic"||a==="heading"&&!s.some(m=>m.primary);ar(i,t.title||(f?c:""),!1),ur(i,r),Kn(i,r),i.footer.hidden=i.commands.hidden&&i.native.hidden}function tn(e){let t=kt.get(e);if(t){kt.delete(e),sr(t);for(let n of t.rows.values())n.request=null;clearInterval(t.tick),t.nativeControls?.dispose()}}var fr=new WeakMap;function Je(e,t){fr.set(e,t),JSON.stringify(e.data)!==JSON.stringify(t)&&(e.data=structuredClone(t))}function dt(e){return fr.get(e)??{}}var ut={tiles:["compact","square","room","panel"],activities:["activities"],structure:["header","navigation"],weather:["weather","wind_rose"],flow:["flow","energy_balance","daily_history"]},Zn=e=>Object.keys(ut).find(t=>ut[t].includes(e))??"tiles",At=e=>e?.layout??"compact";function Gn(e){let t=At(e);return["compact","panel"].includes(t)&&["hue","irrigation"].includes(e?.preset)?e.preset:t}var Jn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function hr(e){let t=At(e);if(!e||!Object.values(ut).some(n=>n.includes(t)))throw Error("Signature Cards: unknown layout.");if(e.preset&&!["hue","irrigation"].includes(e.preset))throw Error("Signature Cards: unknown equipment preset.");if(e.preset&&!["compact","panel"].includes(t))throw Error("Signature Cards: equipment presets use compact or panel.");if(e.entity&&!Jn(e.entity))throw Error("Signature Cards: invalid entity.");if(e.styles!=null&&typeof e.styles!="string")throw Error("Signature Cards: styles must be CSS text.");if(e.range){let{entity:n,min:i,max:r,step:a=1,end_value:o}=e.range;if(t!=="compact"||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(n)||![i,r,a].every(Number.isFinite)||a<=0||i>=r||o!=null&&(!n.startsWith("input_text.")||typeof o!="string"||!o.length||!Number.isInteger((r-i)/a)))throw Error("Signature Cards: invalid range control.")}if(!e.preset){if((["square","daily_history"].includes(t)||t==="compact"&&e.state==null&&!e.name&&!e.commands_only)&&!Jn(e.entity))throw Error("Signature Cards: choose an entity.");if(t==="activities"&&(!Array.isArray(e.items)||e.items.some(n=>!Jn(n?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(t==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}}function gr(e){let t=Gn(e);return t==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:t==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:t==="compact"&&!(e.commands_only||e.range||e.multiline||e.layout==="compact"&&Array.isArray(e.sub_buttons)&&e.sub_buttons.some(r=>/^bottom-/.test(r?.group_name??"")))||["activities","energy_balance"].includes(t)||t==="weather"&&(e.presentation??"strip")==="strip"?1:"auto",min_columns:t==="activities"?4:3,min_rows:1}}var br={family:["Famille","Family"],preset:["Préréglage","Preset"],path:["Destination (vue ou #popup)","Destination (view or #popup)"],variant:["Style","Style"],room_mode:["Disposition","Arrangement"],room_control_columns:["Colonnes de commandes","Control columns"],temperature_entity:["Température","Temperature"],humidity_entity:["Humidité","Humidity"],media_layout:["Lecteur média","Media layout"],information:["Informations","Readings"],media_progress:["Progression de lecture","Playback progress"],footer_width:["Largeur de la barre (px)","Bar width (px)"],footer_bottom_offset:["Marge inférieure (px)","Bottom offset (px)"],mobile_margin:["Marge mobile (px)","Mobile margin (px)"],mode:["Mode éclairage","Light mode"],role:["Vue arrosage","Irrigation view"],calendar:["Calendrier","Calendar"],stations:["Stations","Stations"],popup:["Popup associée","Linked popup"],logging_entity:["Entité de journalisation","Logging entity"],logging_attribute:["Attribut du journal","Logging attribute"],selected:["Sélection","Selected"],palette:["Palette","Palette"],lights:["Lumières","Lights"],scenes:["Scènes","Scenes"],pin:["Protection par code PIN","PIN protection"],reactions:["Réactions","Reactions"],links:["Destinations","Destinations"],addLink:["Ajouter une destination","Add destination"],newLink:["Nouvelle destination","New destination"]},re=(e,t,n)=>[e,t,n],yr=[re("tiles","Tuiles et équipements","Tiles and equipment"),re("activities","Activités","Activities"),re("structure","Structure du dashboard","Dashboard structure"),re("weather","Météo","Weather"),re("flow","Flux et bilans","Flows and balances")],xr=[re("compact","Compact","Compact"),re("square","Carré","Square"),re("room","Pièce","Room"),re("panel","Panneau","Panel"),re("activities","Carrousel","Carousel"),re("header","En-tête","Header"),re("navigation","Barre de navigation","Navigation bar"),re("weather","Prévisions","Forecast"),re("wind_rose","Rose des vents","Wind rose"),re("daily_history","Historique journalier","Daily history"),re("flow","Schéma de flux","Flow diagram"),re("energy_balance","Bilan journalier","Daily balance")],vr=[re("default","Aucun","None"),re("hue","Éclairage Hue","Hue lighting"),re("irrigation","Arrosage","Irrigation")],pt=(...e)=>e.map(t=>Array.isArray(t)?re(...t):re(t,t,t)),wr={room_mode:pt(["classic","Classique","Classic"],["illustrated","Illustrée","Illustrated"]),media_layout:pt(["classic","Classique","Classic"],["aligned","Aligné","Aligned"],["expanded","Étendu","Expanded"]),mode:pt(["light","Lumière","Light"],["brightness","Luminosité","Brightness"],["scene","Scène","Scene"],["animation","Animation","Animation"],["popup","Groupe de lumières","Light group"]),role:pt(["next","Prochain départ","Next start"],["history","Historique","History"],["empty","État du calendrier","Calendar status"],["weekdays","Jours de la semaine","Weekdays"])};function _r(e){switch(e.preset||e.layout){case"room":return["room_mode","temperature_entity","humidity_entity","room_control_columns"];case"panel":return e.entity?.startsWith("media_player.")?e.media_layout==="aligned"?["media_layout","media_progress"]:["media_layout"]:[["variant",pt(["classic","Classique","Classic"],["heading","Titre","Heading"],["strip","Bandeau","Strip"])],"information"];case"header":return[["variant",pt(["page","Page","Page"],["section","Section","Section"])]];case"navigation":return["footer_width","footer_bottom_offset","mobile_margin"];case"irrigation":return e.role==="weekdays"?["role"]:["role","calendar","stations","popup","logging_entity","logging_attribute"];case"hue":return["mode",...e.mode==="popup"?["lights","scenes"]:e.mode==="scene"?["palette","selected"]:[]];default:return[]}}function mt(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,o=>o.charCodeAt(0)),r=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(r/2**(8*o))&255);let a=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let h=0;h<16;h++){let y=o+h*4;s[h]=i[y]<<24|i[y+1]<<16|i[y+2]<<8|i[y+3]}for(let h=16;h<64;h++){let y=s[h-15],_=s[h-2],S=a(y,7)^a(y,18)^y>>>3,E=a(_,17)^a(_,19)^_>>>10;s[h]=s[h-16]+S+s[h-7]+E>>>0}let[l,u,p,c,f,m,g,x]=n;for(let h=0;h<64;h++){let y=a(f,6)^a(f,11)^a(f,25),_=f&m^~f&g,S=x+y+_+t[h]+s[h]>>>0,E=a(l,2)^a(l,13)^a(l,22),L=l&u^l&p^u&p,C=E+L>>>0;x=g,g=m,m=f,f=c+S>>>0,c=p,p=u,u=l,l=S+C>>>0}[l,u,p,c,f,m,g,x].forEach((h,y)=>{n[y]=n[y]+h>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var Ko={en:{enabled:"Protect actions with a PIN",scope:"Protected actions",card:"Whole card",buttons:"Sub-buttons only",sub_buttons:"Sub-buttons (empty for all)",users:"Home Assistant accounts (empty for everyone)",code:"New PIN",save:"Save PIN",replace:"Replace PIN",present:"A PIN is configured.",missing:"Set a PIN to allow protected actions.",invalid:"Use digits only.",button:"Sub-button"},fr:{enabled:"Protéger les actions par un PIN",scope:"Actions à protéger",card:"Toute la carte",buttons:"Sous-boutons uniquement",sub_buttons:"Sous-boutons (vide pour tous)",users:"Comptes Home Assistant (vide pour tout le monde)",code:"Nouveau code PIN",save:"Enregistrer le code",replace:"Remplacer le code",present:"Un code PIN est défini.",missing:"Définissez un code pour autoriser les actions protégées.",invalid:"Utilisez uniquement des chiffres.",button:"Sous-bouton"}};function Jo(e,t){let n={...e&&typeof e=="object"?e:{},...t};return!n.code_hash&&/^[0-9]+$/.test(String(n.code??""))&&(n.code_hash=mt(String(n.code))),delete n.code,delete n.new_code,n}function kr(e,t){let n=new Map(e.map(i=>[i.value,i]));for(let i of t)n.has(i)||n.set(i,{value:i,label:i});return[...n.values()]}var Sr=e=>Array.isArray(e)?e.map(String):[],Xn=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._input&&this._value?.code_hash!==t?.code_hash&&(this._input.value=""),this._value=t,this._render()}set cardConfig(t){this._cardConfig=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}disconnectedCallback(){this._input&&(this._input.value="")}_build(){let t=document.createElement("ha-form");t.computeLabel=u=>u.label,t.addEventListener("value-changed",u=>{if(u.stopPropagation(),u.target!==t)return;let p={},c=dt(t);for(let f of t.schema){let m=f.name,g=u.detail.value[m]??(f.selector.select?.multiple?[]:c[m]);JSON.stringify(g)!==JSON.stringify(c[m])&&(p[m]=g)}Object.keys(p).length&&this._emit(p)}),this._form=t;let n=document.createElement("label"),i=document.createElement("span"),r=document.createElement("input");r.type="password",r.autocomplete="new-password",r.inputMode="numeric",r.addEventListener("input",()=>this._updateCode()),n.append(i,r);let a=document.createElement("button");a.type="button",a.addEventListener("click",()=>{if(!/^[0-9]+$/.test(r.value))return;let u=mt(r.value);r.value="",this._emit({code_hash:u})});let o=document.createElement("span");o.setAttribute("role","status");let s=document.createElement("div");s.append(n,a,o);let l=document.createElement("style");l.textContent=":host{display:block}div{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:end}div[hidden]{display:none}label{display:grid;gap:4px}input,button{box-sizing:border-box;min-height:44px;border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;color:var(--primary-text-color);background:var(--secondary-background-color);font:inherit}input{width:100%}button{cursor:pointer}button:disabled{opacity:.55}span[role=status]{grid-column:1/-1;color:var(--secondary-text-color);font-size:.875em}",this.shadowRoot.append(l,t,s),Object.assign(this,{_controls:s,_input:r,_inputLabel:i,_save:a,_status:o})}_emit(t){this._value=Jo(this._value,t),this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._value},bubbles:!0,composed:!0}))}_loadUsers(){let t=this._hass,n=t.user?.id;if(this._connection===t.connection&&this._user===n&&this._admin===t.user?.is_admin||(this._connection=t.connection,this._user=n,this._admin=t.user?.is_admin,this._users=[],!this._admin||!t.callWS))return;let i=t.connection;t.callWS({type:"config/auth/list"}).then(r=>{this._connection!==i||this._user!==n||!this._admin||(this._users=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{})}_updateCode(){let t=!!(this._value?.code_hash||this._value?.code!=null),n=this._input.value;this._save.disabled=!/^[0-9]+$/.test(n),this._save.textContent=t?this._words.replace:this._words.save,this._status.textContent=n&&this._save.disabled?this._words.invalid:t?this._words.present:this._words.missing}_render(){if(!this.isConnected||!this._hass)return;this._form||this._build();let t=this._form,n=this._value||{},i=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",r=this._words=Ko[i],a=!!this._value&&n.enabled!==!1,o=[{name:"enabled",label:r.enabled,selector:{boolean:{}}}],s={enabled:a};if(a){this._loadUsers();let u=n.scope==="sub_buttons"?"sub_buttons":"card";if(o.push({name:"scope",label:r.scope,selector:{select:{options:[{value:"card",label:r.card},{value:"sub_buttons",label:r.buttons}]}}}),s.scope=u,u==="sub_buttons"){let f=this._cardConfig||{},m=f.sub_buttons??f.items??f.sub_button,x=(Array.isArray(m)?m:[...m?.main||[],...m?.bottom||[]]).flatMap(h=>h?.buttons??h?.group??[h]).map((h,y)=>{let _=typeof h=="string"?h:h?.entity,S=h?.name||this._hass.states?.[_]?.attributes?.friendly_name||_||r.button;return{value:String(y+1),label:y+1+" · "+S}});s.sub_buttons=Sr(n.sub_buttons),o.push({name:"sub_buttons",label:r.sub_buttons,selector:{select:{multiple:!0,custom_value:!0,options:kr(x,s.sub_buttons)}}})}let p=this._hass.user,c=this._users?.length?this._users:p?.id?[{value:p.id,label:p.name||p.id}]:[];s.users=Sr(n.users),o.push({name:"users",label:r.users,selector:{select:{multiple:!0,custom_value:!0,options:kr(c,s.users)}}})}let l=JSON.stringify(o);l!==this._signature&&(this._signature=l,t.schema=o),Je(t,s),t.hass=this._hass,this._controls.hidden=!a,a||(this._input.value=""),this._inputLabel.textContent=r.code,this._updateCode()}};customElements.get("signature-pin-editor")||customElements.define("signature-pin-editor",Xn);var Zo={en:{enabled:"Enable reactions",rule_enabled:"Enable rule",users:"Home Assistant accounts (empty for everyone)",name:"Rule name",trigger:"Trigger",template:"Jinja template",event:"Home Assistant event (administrators)",idle:"Inactivity",event_type:"Event type",event_data:"Event data filter",seconds:"Seconds without interaction",action:"Action",on_change:"Trigger on every change of value",fire_on_load:"Trigger on the first active result",delay:"Delay before the action",return_after:"Return after",return_on_false:"Return when the template becomes inactive",return_mode:"Return destination",previous:"Previous page",custom:"Custom action",return_action:"Return action",add:"Add a rule",remove:"Remove",up:"Move up",down:"Move down",rule:"Rule"},fr:{enabled:"Activer les réactions",rule_enabled:"Activer la règle",users:"Comptes Home Assistant (vide pour tout le monde)",name:"Nom de la règle",trigger:"Déclencheur",template:"Expression Jinja",event:"Événement Home Assistant (administrateurs)",idle:"Inactivité",event_type:"Nom de l’événement",event_data:"Filtre des données de l’événement",seconds:"Secondes sans interaction",action:"Action",on_change:"Déclencher à chaque nouvelle valeur",fire_on_load:"Déclencher dès le premier résultat actif",delay:"Délai avant l’action",return_after:"Revenir après",return_on_false:"Revenir lorsque le template devient inactif",return_mode:"Destination du retour",previous:"Page précédente",custom:"Action personnalisée",return_action:"Action de retour",add:"Ajouter une règle",remove:"Supprimer",up:"Monter",down:"Descendre",rule:"Règle"}},ei=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function ye(e,t,n){return{name:e,label:t,selector:n}}var Ar=e=>({select:{options:e}}),Cr={ui_action:{default_action:"none"}},Yn=e=>({number:{min:e,max:86400,mode:"box",unit_of_measurement:"s"}});function Lr(e,t,n){let i=new Map(t.map(r=>[r.value,r]));for(let r of Array.isArray(n)?n:[])i.has(r)||i.set(r,{value:r,label:r});return ye("users",e.users,{select:{multiple:!0,custom_value:!0,options:[...i.values()]}})}function Go(e,t,n){let i=[ye("enabled",t.rule_enabled,{boolean:{}}),ye("name",t.name,{text:{}}),Lr(t,n,e.users),ye("trigger",t.trigger,Ar(["template","event","idle"].map(r=>({value:r,label:t[r]}))))];return e.trigger==="template"&&i.push(ye("template",t.template,{template:{}}),ye("on_change",t.on_change,{boolean:{}}),ye("fire_on_load",t.fire_on_load,{boolean:{}})),e.trigger==="event"&&i.push(ye("event_type",t.event_type,{text:{}}),ye("event_data",t.event_data,{object:{}})),e.trigger==="idle"&&i.push(ye("seconds",t.seconds,Yn(1))),i.push(ye("action",t.action,Cr),ye("delay",t.delay,Yn(0)),ye("return_after",t.return_after,Yn(0))),e.trigger==="template"&&i.push(ye("return_on_false",t.return_on_false,{boolean:{}})),(Number(e.return_after)>0||e.return_on_false||e.return_action||e.return_mode==="action")&&(i.push(ye("return_mode",t.return_mode,Ar([{value:"previous",label:t.previous},{value:"action",label:t.custom}]))),Nr(e)==="action"&&i.push(ye("return_action",t.return_action,Cr))),i}function Nr(e){return e.return_mode==="previous"?"previous":e.return_mode==="action"||e.return_action?"action":"previous"}function Er(e,t,n,i){ei(e.schema,n)||(e.schema=n);let r={};for(let{name:a}of n)i[a]!==void 0&&(r[a]=i[a]);Je(e,r),e.hass=t}function zr(e){let t=document.createElement("ha-form");return t.computeLabel=n=>n.label,t.addEventListener("value-changed",n=>{if(n.stopPropagation(),n.target!==t||!n.detail?.value)return;let i={},r=dt(t);for(let{name:a}of t.schema){let o=n.detail.value[a];ei(o,r[a])||(i[a]=o)}Object.keys(i).length&&e(i)}),t}function Mr(e,t){let n={...e};for(let[i,r]of Object.entries(t))r===void 0||r===""||r===null?delete n[i]:n[i]=r;return n}var Qn=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._accounts=[]}set value(t){this._value=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}_emit(t){ei(this._value,t)||(this._value=t,this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t},bubbles:!0,composed:!0})))}_rules(){return Array.isArray(this._value?.rules)?this._value.rules:[]}_updateRules(t){this._emit({...this._value,rules:t})}_build(){let t=document.createElement("style");t.textContent=":host{display:block}details{margin:8px 0;padding:8px;border:1px solid var(--divider-color,#888);border-radius:8px}summary{cursor:pointer;min-height:32px;line-height:32px}button{cursor:pointer;font:inherit;color:var(--primary-text-color);background:var(--secondary-background-color);border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;min-height:40px}button:disabled{opacity:.5}.actions{display:flex;flex-wrap:wrap;gap:4px;margin-block:8px}",this._global=zr(n=>this._emit(Mr(this._value,n))),this._list=document.createElement("div"),this._add=document.createElement("button"),this._add.type="button",this._add.addEventListener("click",()=>{this._updateRules([...this._rules(),{trigger:"template",template:"{{ false }}",action:{action:"none"}}]),this._rows.at(-1).row.open=!0}),this.shadowRoot.append(t,this._global,this._list,this._add)}_createRow(){let t=document.createElement("details"),n=document.createElement("summary"),i={row:t,summary:n};i.form=zr(a=>{let o=[...this._rules()],s=this._rows.indexOf(i);s<0||(o[s]=Mr(o[s],a),this._updateRules(o))});let r=document.createElement("div");r.className="actions";for(let a of["up","down","remove"]){let o=document.createElement("button");o.type="button",o.addEventListener("click",()=>{let s=[...this._rules()],l=this._rows.indexOf(i);if(l<0)return;let u=l+(a==="up"?-1:1);a==="remove"?s.splice(l,1):u>=0&&u<s.length&&([s[l],s[u]]=[s[u],s[l]]),this._updateRules(s),a!=="remove"&&(i.row.open=!1,this._rows[u].row.open=!0,this._rows[u].summary.focus())}),r.append(o),i[a]=o}t.append(n,i.form,r),this._list.append(t),this._rows.push(i)}_loadAccounts(){let{user:t,connection:n,callWS:i}=this._hass;this._identity===t?.id&&this._admin===t?.is_admin&&this._connection===n||(Object.assign(this,{_identity:t?.id,_admin:t?.is_admin,_connection:n}),this._accounts=t?.id?[{value:t.id,label:t.name||t.id}]:[],!(!t?.is_admin||!i)&&this._hass.callWS({type:"config/auth/list"}).then(r=>{this._identity!==t.id||this._connection!==n||!this._admin||(this._accounts=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{}))}_render(){if(!this.isConnected||!this._hass)return;this._global||this._build();let t=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=Zo[t],i=!!this._value&&this._value.enabled!==!1,r=[ye("enabled",n.enabled,{boolean:{}})];if(i&&(this._loadAccounts(),r.push(Lr(n,this._accounts,this._value.users))),Er(this._global,this._hass,r,{...this._value,enabled:i}),this._list.hidden=this._add.hidden=!i,this._add.textContent=n.add,!i)return;let a=this._rules();for(;this._rows.length<a.length;)this._createRow();for(;this._rows.length>a.length;)this._rows.pop().row.remove();a.forEach((o,s)=>{let l=o||{},u=this._rows[s];u.summary.textContent=l.name||n.rule+" "+(s+1)+(l.trigger?" · "+(n[l.trigger]||l.trigger):"");for(let p of["up","down","remove"])u[p].textContent=n[p];u.up.disabled=s===0,u.down.disabled=s===a.length-1,Er(u.form,this._hass,Go(l,n,this._accounts),{...l,enabled:l.enabled!==!1,return_mode:Nr(l)})})}};customElements.get("signature-reactions-editor")||customElements.define("signature-reactions-editor",Qn);var Pr=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),nn=e=>!!(e&&typeof e=="object"&&!Array.isArray(e)),rn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),Xo=(e,t)=>Object.hasOwn(e??{},t),ti=e=>e==null||e==="",ii={text:{}},gt={entity:{}},Yo={entity:{multiple:!0}},Xe={boolean:{}},ni={ui_action:{}},Ce=(e,t,n=1)=>({number:{mode:"box",...e==null?{}:{min:e},...t==null?{}:{max:t},step:n}}),ft=(e,t=!1)=>({choices:e,multiple:t}),D=(e,t,n,i=ii,r={})=>({name:e,fr:t,en:n,selector:i,...r}),ri=[["apparent_temperature","Ressenti","Feels like"],["humidity","Humidité","Humidity"],["pressure","Pression","Pressure"],["wind_speed","Vent","Wind speed"],["wind_gust_speed","Rafales","Wind gusts"],["wind_bearing","Direction du vent","Wind direction"],["precipitation","Précipitations","Precipitation"],["uv_index","Indice UV","UV index"]],Qo=new Set(ri.map(([e])=>e));function Be(e,t,n,i,r){return{id:e,fr:t,en:n,scope:i,fields:r}}var ht=[],es=[["Haut gauche","Top left"],["Milieu gauche","Middle left"],["Bas gauche","Bottom left"],["Haut droite","Top right"],["Milieu droite","Middle right"],["Bas droite","Bottom right"]],ts=[D("enabled","Afficher cet emplacement","Show this slot",Xe,{kind:"slot_enabled"}),D("name","Nom","Name"),D("icon","Icône","Icon",{icon:{}}),D("color","Couleur","Color"),D("primary_entity","Entité principale","Primary entity",gt,{key:"primary",kind:"entity_src"}),D("primary_text","Valeur principale en texte ou modèle","Primary text or template",ii,{key:"primary",kind:"text_src"}),D("primary_unit","Unité principale","Primary unit"),D("primary_precision","Décimales de la valeur principale","Primary decimals",Ce(0,6)),D("secondary_entity","Entité secondaire","Secondary entity",gt,{key:"secondary",kind:"entity_src"}),D("secondary_text","Valeur secondaire en texte ou modèle","Secondary text or template",ii,{key:"secondary",kind:"text_src"}),D("secondary_unit","Unité secondaire","Secondary unit"),D("secondary_precision","Décimales de la valeur secondaire","Secondary decimals",Ce(0,6)),D("flow_entity","Entité contrôlant les flèches","Entity controlling arrows",gt),D("flow_unit","Unité du flux","Flow unit"),D("invert_flow","Inverser le sens du flux","Reverse flow direction",Xe,{fallback:!1}),D("animate","Animer les flèches","Animate arrows",Xe,{fallback:!0}),D("tap_action","Appui sur le bloc","Slot tap action",ni),D("primary_tap_action","Appui sur la valeur principale","Primary tap action",ni),D("secondary_tap_action","Appui sur la valeur secondaire","Secondary tap action",ni)],ns=[["imports","Import depuis le réseau","Grid imports"],["solar","Production solaire","Solar generation"],["discharges","Décharge des batteries","Battery discharge"],["charges","Charge des batteries","Battery charging"],["exports","Injection vers le réseau","Grid exports"]];function is(e){switch(e){case"flow":return[Be("main","","",ht,[D("height","Hauteur à trois rangées (px)","Three-row height (px)",Ce(280,600)),D("deadband","Seuil minimal d’animation","Animation deadband",Ce(0,null,"any"))]),...es.map(([t,n],i)=>Be("slot"+(i+1),i+1+" · "+t,i+1+" · "+n,["slots",String(i+1)],ts))];case"daily_history":return[Be("main","","",ht,[D("days","Nombre de jours","Days",Ce(1,366)),D("visible_rows","Lignes visibles","Visible rows",Ce(1,366)),D("positive_only","Valeurs positives uniquement","Positive values only",Xe),D("value_label","Titre de la colonne","Value column title"),D("unit","Unité","Unit")])];case"energy_balance":return[Be("main","","",ht,[...ns.map(([t,n,i])=>D(t,n,i,Yo)),D("unit","Unité des compteurs","Counter unit"),D("time_zone","Fuseau horaire","Time zone")]),...[["Réseau","Grid"],["Solaire","Solar"],["Batterie","Battery"]].map(([t,n],i)=>Be("segment"+i,t,n,["segments",i],[D("name","Libellé","Label"),D("color","Couleur","Color")]))];case"weather":return[Be("main","","",ht,[D("presentation","Présentation météo","Forecast display",ft([["strip","Bandeau tablette","Tablet strip"],["ribbon","Ruban de prévisions","Forecast ribbon"],["ranges","Plages de température","Temperature ranges"],["summary","Synthèse","Summary"]]),{fallback:"strip"}),D("forecast_type","Période","Forecast type",ft([["auto","Automatique","Automatic"],["daily","Jours","Daily"],["hourly","Heures","Hourly"],["twice_daily","Jour et nuit","Day and night"]]),{auto:"auto"}),D("count","Nombre de prévisions","Number of forecasts",Ce(1,12)),D("precision","Décimales des prévisions","Forecast decimals",Ce(0,1)),D("message_entity","Entité du message (facultatif)","Message entity (optional)",{entity:{domain:["input_text","text","sensor"]}},{when:t=>(t.presentation??"strip")==="strip"}),D("show_clock","Afficher l’heure et la date","Show clock and date",Xe,{fallback:!0,when:t=>(t.presentation??"strip")==="strip"}),D("show_current","Conditions actuelles","Current conditions",ft([["auto","Automatique","Automatic"],["yes","Afficher","Show"],["no","Masquer","Hide"]]),{kind:"tri",when:t=>(t.presentation??"strip")!=="strip"}),D("show_details","Afficher le détail sélectionné","Show selected forecast detail",Xe,{fallback:!0,when:t=>(t.presentation??"strip")!=="strip"})]),Be("metrics","Mesures actuelles","Current measurements",ht,[D("current_precision","Décimales de la température actuelle","Current temperature decimals",Ce(0,2)),D("metric_mode","Sélection des mesures","Metric selection",ft([["auto","Automatique","Automatic"],["list","Liste personnalisée","Custom list"]]),{key:"current_metrics",kind:"metric_mode"}),D("current_metrics","Mesures affichées","Visible measurements",ft(ri,!0),{when:t=>Array.isArray(t.current_metrics)})]),...[["temperature","Température","Temperature"],["condition","Conditions météo","Weather condition"],...ri].map(([t,n,i])=>Be("local"+t,"Source locale · "+n,"Local source · "+i,["local",t],[D("entity","Entité","Entity",gt),D("attribute","Attribut","Attribute"),D("unit","Unité","Unit"),D("scale","Multiplicateur","Multiplier",Ce(null,null,"any")),D("precision","Décimales","Decimal places",Ce(0,2))]))];case"wind_rose":return[Be("main","","",ht,[D("direction_entity","Autre entité de direction (facultatif)","Override direction entity (optional)",gt),D("speed_entity","Entité de vitesse du vent","Wind speed entity",gt),D("hours","Période initiale","Initial period",ft([["1","1 heure","1 hour"],["24","1 jour","1 day"],["168","1 semaine","1 week"]]),{kind:"numeric_choice",fallback:24}),D("show_period_buttons","Afficher les boutons de période","Show period buttons",Xe,{fallback:!0}),D("direction_offset","Correction de direction (°)","Direction offset (°)",Ce(null,null,"any")),D("calm_threshold","Seuil de calme","Calm threshold",Ce(0,null,"any"),{when:t=>!!t.speed_entity}),D("refresh_interval","Actualisation de l’historique (secondes)","History refresh (seconds)",Ce(60,null)),D("color","Couleur des secteurs","Sector color")])];default:return[]}}function oi(e,t){return t.reduce((n,i)=>n?.[i],e)}function Tr(e,t){let n=oi(e,t);return t[0]==="local"&&typeof n=="string"?{entity:n}:n??{}}function jr(e,t,n){if(!t.length)return n;let[i,...r]=t,a=jr(e?.[i],r,n),o=Array.isArray(e)||typeof i=="number"?[...Array.isArray(e)?e:[]]:{...e};return a===void 0&&!Array.isArray(o)?delete o[i]:o[i]=a,o}function rs(e,t,n){let i=e[t.key??t.name];switch(t.kind){case"slot_enabled":return n&&i!==!1;case"tri":return i===void 0?"auto":i?"yes":"no";case"entity_src":return rn(i)?i:void 0;case"text_src":return rn(i)?void 0:i;case"metric_mode":return Array.isArray(i)?"list":"auto";case"numeric_choice":return String(i??t.fallback);default:return i??t.auto??t.fallback}}function Ir(e,t){let n={},i=Tr(e,t.scope);for(let r of t.fields){if(r.when&&!r.when(e))continue;let a=rs(i,r,oi(e,t.scope)!=null);a!==void 0&&(n[r.name]=a)}return n}function as(e,t,n){let i=oi(e,t.scope),r=Ir(e,t),a={...Tr(e,t.scope)},o=!1;for(let l of t.fields){if(l.when&&!l.when(e))continue;let u=l.key??l.name,p=n[l.name];if(Pr(r[l.name],p)||!Xo(n,l.name)&&(l.fallback!==void 0||l.auto||["metric_mode","tri","slot_enabled"].includes(l.kind)))continue;let c=p;l.kind==="tri"?c=p==="yes"?!0:p==="no"?!1:void 0:l.kind==="metric_mode"?c=p==="list"?[]:void 0:l.kind==="numeric_choice"?c=ti(p)?void 0:Number(p):l.auto&&p===l.auto&&(c=void 0),l.kind==="entity_src"&&!rn(c)&&(c=void 0),!(l.kind==="text_src"&&ti(c)&&rn(a[u]))&&(u==="current_metrics"&&l.name==="current_metrics"&&Array.isArray(p)&&(c=[...p,...(e.current_metrics??[]).filter(f=>!Qo.has(f)&&!p.includes(f))]),ti(c)?delete a[u]:a[u]=c,o=!0)}if(!o)return e;t.scope[0]==="local"&&!nn(i)&&Object.keys(a).every(l=>l==="entity")&&(a=a.entity),nn(a)&&!Object.keys(a).length&&(a=void 0);let s=jr(e,t.scope,a);return t.scope.length&&nn(s[t.scope[0]])&&!Object.keys(s[t.scope[0]]).length&&delete s[t.scope[0]],Pr(e,s)?e:s}var os=":host { display:block } details { margin:6px 0; border:1px solid var(--divider-color); border-radius:12px; padding:0 12px } summary { min-height:42px; display:list-item; align-content:center; cursor:pointer; font:inherit } ha-form { display:block; margin:4px 0 10px } summary:focus-visible { outline:2px solid var(--primary-color) }";function ss(e,t){let n=e.selector;return n.choices&&(n={select:{mode:"dropdown",multiple:n.multiple,options:n.choices.map(([i,r,a])=>({value:i,label:t==="fr"?r:a}))}}),{name:e.name,label:e[t],selector:n}}var ai=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._value=t,this.render()}get value(){return this._value}set hass(t){this._hass=t,this.render()}connectedCallback(){this.render()}render(){if(!this.isConnected||!this._hass||!this._value)return;let t=(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=this._value.layout;if(this.layout!==n||this.language!==t){this.layout=n,this.language=t,this.groups=[];let i=document.createElement("style");i.textContent=os,this.shadowRoot.replaceChildren(i);for(let r of is(n))this.addSection(r)}for(let i of this.groups)this.refreshSection(i)}addSection(t){let n=this.shadowRoot,i={sec:t};if(t.id!=="main"){n=document.createElement("details");let r=document.createElement("summary");r.textContent=t[this.language],n.append(r),this.shadowRoot.append(n),n.addEventListener("toggle",()=>this.refreshSection(i)),i.details=n}i.parent=n,this.groups.push(i)}refreshSection(t){let{sec:n,parent:i,details:r}=t;if(r&&(r.hidden=this.layout==="weather"&&(this._value.presentation??"strip")==="strip",r.hidden||!r.open))return;if(!t.form){let u=document.createElement("ha-form");u.computeLabel=p=>p.label,u.addEventListener("value-changed",p=>{if(p.target!==u||(p.stopPropagation(),!nn(p.detail?.value)))return;let c=as(this._value,n,p.detail.value);c!==this._value&&(this._value=c,this.render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:c},bubbles:!0,composed:!0})))}),i.append(u),t.form=u}let a=t.form,o=n.fields.filter(u=>!u.when||u.when(this._value)),s=o.map(u=>u.name).join("|");s!==t.schemaKey&&(a.schema=o.map(u=>ss(u,this.language)),t.schemaKey=s);let l=Ir(this._value,n);a.hass=this._hass,Je(a,l)}};customElements.get("signature-data-editor")||customElements.define("signature-data-editor",ai);var Qe=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),Ye=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),on=e=>typeof e=="string"&&/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(e),Wr=["off","idle","standby","unknown","unavailable"],ls=[{condition:"state",state_not:Wr}];function li(e){return e?.length?Qe(e,ls)?"active":Qe(e,[{condition:"state",state:"on"}])?"on":Qe(e,[{condition:"state",state:"playing"}])?"playing":"custom":"always"}function Dr(e){return e.illustration!==void 0?"illustration":"image"}function ci(e,t){switch(t){case"family":return Zn(At(e));case"preset":return e.preset??"default";case"layout":return e.layout??"compact";case"alert_badge":return e.alert_manager!==!1&&e.alert_manager?.show_badge!==!1;case"image_url":{let n=e[Dr(e)];return Ye(n)?n.image:n}case"secondary_text":return Ye(e.secondary)?e.secondary.text:on(e.secondary)?void 0:e.secondary;case"secondary_entity":return on(e.secondary)?e.secondary:e.secondary?.entity;case"path":return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:e.path;case"temperature_entity":case"humidity_entity":return Hn(e,t);case"show_state":return e.show_state??(ct(e)?!0:void 0);case"room_mode":return e.room_mode??(e.illustration||e.image?"illustrated":"classic");case"variant":return e.variant??(e.layout==="header"?"page":"classic");case"media_layout":return e.media_layout??"classic";case"mode":return e.mode??"light";case"role":return e.role??"next";case"secondary_attribute":return e.secondary?.attribute;case"visibility_preset":return li(e.visibility);case"square_mode":return e.controls==="measure"?"measure":"default";case"controls":return e.controls===!1?"none":["native",void 0].includes(e.controls)?"auto":e.controls;case"type":case"compact_mode":return e[t]??"default";case"value_style":return e[t]??"text";case"control":return e[t]??"auto";default:return e[t]}}function je(e,t,n){n==null||n===""?delete e[t]:e[t]=n}function Rr(e,t,n,i){if(Qe(ci(e,t),n))return e;let r={...e};switch(t){case"family":return Rr(e,"layout",ut[n]?.[0]??"compact",i);case"preset":if(n==="default")delete r.preset;else{r.preset=n;let a=n==="hue"?"light.":"calendar.",o=Object.keys(i?.states||{}).find(s=>s.startsWith(a));o&&!r.entity?.startsWith(a)&&(r.entity=o),n==="irrigation"&&!r.calendar&&o&&(r.calendar=o)}break;case"layout":if(r.layout=n,["compact","panel"].includes(n)||delete r.preset,n==="navigation"&&!Array.isArray(r.items)){let a=globalThis.location?.pathname,o=(i?.language||i?.locale?.language||"").startsWith("fr");r.items=[{name:o?"Accueil":"Home",icon:"mdi:home",path:a&&a!=="/"?a:"/lovelace/0"}]}if(n==="activities"&&Array.isArray(r.items)&&(r.items=r.items.filter(a=>a?.entity)),n==="daily_history"&&!r.entity&&(r.entity=Object.keys(i?.states||{}).find(a=>a.startsWith("sensor."))),n==="weather"&&!r.entity?.startsWith("weather.")&&(r.entity=Object.keys(i?.states||{}).find(a=>a.startsWith("weather."))),n==="wind_rose"&&!r.entity?.startsWith("sensor.")&&(r.entity=Object.keys(i?.states||{}).find(a=>a.startsWith("sensor.")&&/wind|direction/.test(a))),n==="activities"&&!Array.isArray(r.items)&&(r.items=r.entity?[{entity:r.entity}]:[]),["compact","square"].includes(n)&&!r.entity){let a=r.items?.find(o=>o?.entity)?.entity??Object.keys(i?.states||{}).find(o=>o.startsWith("sensor."))??Object.keys(i?.states||{})[0];a&&(r.entity=a)}break;case"alert_badge":{n===!0&&e.alert_manager===!1?delete r.alert_manager:r.alert_manager={...Ye(e.alert_manager)?e.alert_manager:{},show_badge:n};break}case"image_url":{let a=Dr(e);Ye(e[a])?(r[a]={...e[a]},je(r[a],"image",n)):je(r,a,n);break}case"path":e.tap_action?.action==="navigate"?(r.tap_action={...e.tap_action},je(r.tap_action,"navigation_path",n),Object.hasOwn(e,"path")&&je(r,"path",n)):je(r,"path",n);break;case"secondary_entity":case"secondary_attribute":case"secondary_text":{if(!Ye(e.secondary)&&t==="secondary_text"&&!on(e.secondary))je(r,"secondary",n);else{let a=Ye(e.secondary)?{...e.secondary}:{};on(e.secondary)?a.entity=e.secondary:e.secondary!=null&&!Ye(e.secondary)&&(a.text=e.secondary),je(a,t.slice(10),n),Object.keys(a).length?r.secondary=a:delete r.secondary}break}case"temperature_entity":case"humidity_entity":{n?r[t]=n:(delete r[t],Hn(r,t)&&(r[t]=null));break}case"square_mode":je(r,"controls",n==="measure"?"measure":void 0);break;case"visibility_preset":n==="always"?delete r.visibility:n==="active"?r.visibility=[{condition:"state",state_not:[...Wr]}]:(n==="on"||n==="playing")&&(r.visibility=[{condition:"state",state:n}]);break;default:je(r,t,n)}return r}var Ct={...br,styles:["CSS personnalisé","Custom CSS"],layout:["Présentation","Layout"],entity:["Entité","Entity"],name:["Nom","Name"],icon:["Icône","Icon"],alert_badge:["Afficher le badge d’alerte","Show alert badge"],hide_empty:["Masquer le carrousel vide","Hide empty carousel"],secondary_text:["Texte secondaire personnalisé","Custom secondary text"],secondary_entity:["Entité secondaire","Secondary entity"],secondary_attribute:["Attribut secondaire","Secondary attribute"],image_url:["URL de l’illustration","Artwork URL"],compact_mode:["Disposition","Arrangement"],controls:["Commandes","Controls"],value_style:["Style de la valeur","Value style"],square_mode:["Disposition","Arrangement"],auto_height:["Hauteur automatique","Automatic height"],color:["Couleur","Color"],control:["Commande intégrée","Inline control"],visibility_preset:["Afficher cette activité","Show this activity"],type:["Type de sous-bouton","Sub-button type"],show_state:["Afficher l’état","Show state"],tap_action:["Appui","Tap"],hold_action:["Appui long","Hold"],double_tap_action:["Double appui","Double tap"],actions:["Actions","Actions"],appearance:["Apparence","Appearance"],items:["Activités","Activities"],sub_buttons:["Sous-boutons","Sub-buttons"],addItem:["Ajouter une activité","Add activity"],addSub:["Ajouter un sous-bouton","Add sub-button"],newItem:["Nouvelle activité","New activity"],newSub:["Nouveau sous-bouton","New sub-button"],remove:["Supprimer","Remove"],up:["Monter","Move up"],down:["Descendre","Move down"]},qr={...wr,family:yr,preset:vr,layout:[["compact","Compact","Compact"],["square","Carré","Square"],["activities","Activités","Activities"]],controls:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["toggle","Interrupteur","Switch"],["number","Nombre","Number"],["cover","Volet","Cover"],["climate","Thermostat","Thermostat"],["media","Lecteur multimédia","Media player"],["select","Liste","Select"]],compact_mode:[["default","Standard","Standard"],["value","Valeur en grand","Large value"]],value_style:[["text","Texte","Text"],["button","Bouton","Button"]],square_mode:[["default","Standard","Standard"],["measure","Mesure","Measurement"]],control:[["auto","Automatique","Automatic"],["none","Aucune","None"],["power","Marche / arrêt","Power"],["play_pause","Lecture / pause","Play / pause"],["volume","Volume","Volume"]],visibility_preset:[["always","Toujours","Always"],["active","Quand elle est active","When active"],["on","Quand elle est allumée","When on"],["playing","Pendant la lecture","While playing"]],type:[["default","Standard","Standard"],["switch","Interrupteur","Switch"]]};function Or(e,t,n){let i=n??qr[e],r;return i?r={select:{mode:"dropdown",options:i.map(([a,o,s])=>({value:a,label:t?s:o}))}}:e==="styles"?r={text:{multiline:!0}}:e==="path"?r={navigation:{}}:e==="calendar"?r={entity:{domain:"calendar"}}:e==="entity"||e.endsWith("_entity")?r={entity:{}}:e==="room_control_columns"?r={number:{mode:"box",min:1,max:6,step:1}}:["footer_width","footer_bottom_offset","mobile_margin"].includes(e)?r={number:{mode:"box",min:0}}:e==="stations"?r={select:{options:[],custom_value:!0,multiple:!0}}:e==="lights"?r={entity:{domain:"light",multiple:!0}}:["information","scenes","palette"].includes(e)?r={object:{}}:e==="icon"?r={icon:{}}:["alert_badge","hide_empty","auto_height","show_state","media_progress"].includes(e)?r={boolean:{}}:e.endsWith("_action")?r={ui_action:{}}:r={text:{}},{name:e,label:Ct[e][t],selector:r}}var Fr=e=>typeof e=="string"?{entity:e}:e||{},si=["tap_action","hold_action","double_tap_action"],an;function cs(){return customElements.get("ha-form")?Promise.resolve():(an||(an=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement(),!customElements.get("ha-form"))throw new Error("Home Assistant form unavailable")})().finally(()=>{an=void 0})),an)}var di=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._forms=[],this._itemLists=new Map}setConfig(t){Qe(this._config,t)||(this._itemLists.clear(),this._draft=void 0),this._config=t,this._render()}set hass(t){let n=(t?.language||t?.locale?.language||"en").startsWith("fr")?0:1;if(this._hass=t,n!==this._language&&(this._structure=void 0),this._language=n,!this._structure)this._render();else{for(let{form:i}of this._forms)i.hass=t;this._custom?.forEach(({element:i})=>{i.hass=t})}}connectedCallback(){this._loadError=!1,this._render()}_loadForm(){this._loading||this._loadError||(this._loading=!0,cs().then(()=>{this._loading=!1,this._render()},()=>{if(this._loading=!1,this._loadError=!0,!this.isConnected)return;let t=document.createElement("p");t.setAttribute("role","alert"),t.textContent=this._language?"The Home Assistant form could not be loaded.":"Le formulaire Home Assistant n’a pas pu être chargé.",this.shadowRoot.replaceChildren(t),this._button(this.shadowRoot,this._language?"Retry":"Réessayer",()=>{this._loadError=!1,this._render()})}))}_emit(t){if(!Qe(this._config,t)){if(t.layout!==this._config.layout){let n=At(this._config);["navigation","activities"].includes(n)&&this._itemLists.set(n,this._config.items),this._itemLists.has(t.layout)&&(t={...t},je(t,"items",this._itemLists.get(t.layout)))}this._config=t,this._render(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}}_details(t,n,i){let r=document.createElement("details");r.dataset.key=i,r.open=this._open.has(i);let a=document.createElement("summary");return a.textContent=n,r.append(a),t.append(r),r}_form(t,n,i,r){let a=document.createElement("ha-form");a.hass=this._hass,a.schema=n.map(o=>Array.isArray(o)?Or(o[0],this._language,o[1]):Or(o,this._language)),a.computeLabel=o=>o.label,a.addEventListener("value-changed",o=>{if(o.stopPropagation(),o.target!==a||!o.detail?.value)return;let s=i(),l=s;for(let{name:u}of a.schema){let p=ci(s,u),c=o.detail.value[u];c===void 0&&(p===void 0||!Object.hasOwn(dt(a),u))||p==null&&(c===""||c===!1)||Qe(p,c)||(l=Rr(l,u,c,this._hass))}l!==s&&r(l)}),this._forms.push({form:a,read:i}),t.append(a)}_button(t,n,i,{icon:r,disabled:a}={}){let o=document.createElement("button");if(o.type="button",o.disabled=!!a,o.title=n,r){o.setAttribute("aria-label",n);let s=document.createElement("ha-icon");s.icon=r,o.append(s)}else o.textContent=n;o.addEventListener("click",i),t.append(o)}_list(t,n){let i=n==="items"&&this._config.layout==="navigation",r=n==="items"&&!i,a=this._config[n]||[];if(!Array.isArray(a)||a.some(p=>p?.buttons||p?.group)||!r&&!this._config[n]&&this._config.sub_button)return;let o=p=>Ct[p][this._language],s=document.createElement("section"),l=document.createElement("h3");l.textContent=o(i?"links":n),s.append(l),t.append(s);let u=r&&this._draft;for(let p=0;p<a.length+ +!!u;p++){let c=p>=a.length,f=()=>Fr(c?this._draft:this._config[n]?.[p]),m=f(),g=this._config.layout==="room"&&ct(m),x=o(i?"newLink":r?"newItem":"newSub"),h=this._details(s,g?o(g):m.name||this._hass.states?.[m.entity]?.attributes.friendly_name||m.entity||x,n+p);h.firstElementChild.dataset.row=String(p),c&&(h.open=!0);let y=C=>{if(r&&!C.entity){c&&(this._draft=C,this._render());return}let M=[...this._config[n]||[]];M[p]=C,c&&(this._draft=void 0),this._emit({...this._config,[n]:M})},_=this._config.layout==="square"?["badge","Badge","Badge"]:["mode_badge","Badge de mode","Mode badge"],S=i?["name","icon",...!m.tap_action||m.tap_action.action==="navigate"?["path"]:[],"entity"]:r?["entity","name","control","icon","image_url"]:g?["icon","show_state"]:["entity","name",["type",[...qr.type,_]],"icon","show_state"];r&&li(m.visibility)!=="custom"&&S.push("visibility_preset"),this._form(h,S,f,y),this._form(this._details(h,o("actions"),n+p+"actions"),si,f,y);let E=document.createElement("div");E.className="tools",h.append(E);let L=C=>{if(c){this._draft=void 0,this._render();return}let M=[...this._config[n]],[d]=M.splice(p,1);C&&M.splice(p+C,0,d),this._structure=void 0,this._emit({...this._config,[n]:M})};c||(this._button(E,o("up"),()=>L(-1),{icon:"mdi:arrow-up",disabled:p===0}),this._button(E,o("down"),()=>L(1),{icon:"mdi:arrow-down",disabled:p===a.length-1})),this._button(E,o("remove"),()=>L(0),{icon:"mdi:delete-outline"})}this._button(s,o(i?"addLink":r?"addItem":"addSub"),()=>{if(r)this._draft={},this._render();else{let p=[...this._config[n]||[],{}];this._emit({...this._config,[n]:p});let c=this.shadowRoot.querySelector('summary[data-row="'+(p.length-1)+'"]');c&&(c.parentElement.open=!0,c.focus())}},{disabled:!!u})}_component(t,n,i){let r=document.createElement(n),a=i&&"signature_"+i;r.addEventListener("value-changed",o=>{if(o.target!==r)return;if(o.stopPropagation(),!i){this._emit(o.detail.value);return}let s={...this._config};delete s[a],je(s,i,o.detail.value),this._emit(s)}),this._custom.push({element:r,option:i,alias:a}),t.append(r)}_render(){if(!this._config||!this._hass||!this.isConnected)return;if(!customElements.get("ha-form")){this._loadForm();return}let t=this._config,n=t.layout||"compact",i=n==="activities",r=n==="navigation",a=i||r?"items":"sub_buttons",o=Zn(n),s=!t.preset&&["compact","square"].includes(n),l=["weather","flow"].includes(o);i||(this._draft=void 0);let u=t[a],p=JSON.stringify([this._language,n,t.preset,t.mode,t.role,t.media_layout,t.entity?.startsWith("media_player."),Array.isArray(u)?u.map(m=>[!!(m?.buttons||m?.group),li(m?.visibility)==="custom",r&&!!m?.tap_action&&m.tap_action.action!=="navigate",n==="room"&&ct(m)]):typeof u,!!t.sub_button,!!this._draft]),c=()=>this._config,f=m=>this._emit(m);if(this._structure!==p){this._open=new Set([...this.shadowRoot.querySelectorAll("details[open]")].map(_=>_.dataset.key)),this._structure=p,this._forms=[],this._custom=[];let m=document.createElement("style");m.textContent=":host{display:block;color:var(--primary-text-color)}ha-form,section,details{display:block;margin-block:8px}details{border:1px solid var(--divider-color);border-radius:12px;padding:8px 12px}summary{cursor:pointer;min-height:32px;line-height:32px}h3{font-size:1rem;font-weight:600;margin:16px 0 4px}.tools{display:flex;gap:4px;justify-content:flex-end}button{min-height:40px;padding:4px 12px;border:0;border-radius:12px;background:var(--secondary-background-color);color:var(--primary-text-color);font:inherit;cursor:pointer}button:disabled{opacity:.42;cursor:default}button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color)}button ha-icon{--mdc-icon-size:18px}";let g=document.createElement("div");this.shadowRoot.replaceChildren(m,g);let x=_=>Ct[_][this._language];this._form(g,["family",...i?[]:[["layout",xr.filter(([_])=>ut[o].includes(_))]]],c,f),["compact","panel"].includes(n)&&this._form(g,["preset"],c,f),this._form(g,i?["name","hide_empty","alert_badge"]:r||n==="flow"||n==="energy_balance"?["name","alert_badge"]:["entity","name","icon","alert_badge"],c,f);let h=_r(t);if(h.length&&this._form(g,h,c,f),l&&this._component(g,"signature-data-editor"),s){let _=n==="square"?["square_mode","auto_height"]:["compact_mode","value_style","controls"];this._form(g,_,c,f);let S=this._details(g,x("appearance"),"appearance");this._form(S,["image_url","color","secondary_entity","secondary_attribute","secondary_text"],c,f),this._form(this._details(g,x("actions"),"actions"),si,c,f)}!s&&!i&&!r&&!l&&(this._form(this._details(g,x("appearance"),"appearance"),["image_url","color"],c,f),this._form(this._details(g,x("actions"),"actions"),si,c,f));let y=!t.preset||t.preset==="hue"&&t.mode==="animation"||t.preset==="irrigation"&&t.role==="weekdays";!l&&y&&this._list(g,a),this._form(this._details(g,x("styles"),"styles"),["styles"],c,f);for(let _ of["pin","reactions"]){let S=this._details(g,x(_),_),E=()=>{!S.open||S.children.length>1||(this._component(S,"signature-"+_+"-editor",_),this._refreshCustom())};S.addEventListener("toggle",E),E()}}for(let{form:m,read:g}of this._forms){let x={},h=g();for(let{name:y}of m.schema){let _=ci(h,y);_!==void 0&&(x[y]=_)}Je(m,x)}this._refreshCustom();for(let m of this.shadowRoot.querySelectorAll("summary[data-row]")){let g=Fr(u?.[Number(m.dataset.row)]||this._draft),x=n==="room"&&ct(g);m.textContent=x?Ct[x][this._language]:g.name||this._hass.states?.[g.entity]?.attributes.friendly_name||g.entity||Ct[r?"newLink":i?"newItem":"newSub"][this._language]}}_refreshCustom(){this._custom?.forEach(({element:t,option:n,alias:i})=>{t.hass=this._hass,n&&(t.cardConfig=this._config),t.value=n?this._config[n]??this._config[i]:this._config})}};customElements.get("signature-card-editor")||customElements.define("signature-card-editor",di);var Br=`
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
`;var sn=new WeakMap,Vr={action:"none"},Hr={action:"more-info"};function bt(e,t,n,i){let r=Number(e??t);return Number.isFinite(r)?Math.min(i,Math.max(n,r)):t}function ds(e){return{width:bt(e.footer_width,420,120,2400),bottom:bt(e.footer_bottom_offset,16,0,500),margin:bt(e.mobile_margin,24,0,48),blur:bt(e.blur,18,0,32),opacity:bt(e.opacity,45,0,100)}}function us(e){return e.tap_action!==void 0?e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0:e.path}function ps(e,t){let n=new URL(t),i=o=>o.replace(/\/+$/,"")||"/",r=i(n.pathname),a=-1;for(let[o,s]of e.entries()){let l=us(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let u=i(new URL(l,n).pathname);if(u===r)return o;a<0&&u.split("/")[1]&&u.split("/")[1]===r.split("/")[1]&&(a=o)}return a}function Ur(e){return Array.isArray(e)?e.flatMap(t=>typeof t=="string"?[{entity:t}]:!t||typeof t!="object"?[]:Array.isArray(t.group)?Ur(t.group).map(n=>({...n,visibility:[...t.visibility||[],...n.visibility||[]]})):[t]):[]}function ui(e){let n=e.layout==="navigation"?e.items??e.sub_button?.bottom:e.sub_buttons??e.sub_button?.main??e.sub_button,i=e.sub_button_styles||{};return Ur(n).map((r,a)=>{let o={...i[r.css_class]??i[a+1],...r},s=o.tap_action??(o.path?{action:"navigate",navigation_path:o.path}:o.entity?Hr:Vr);return{...o,tap_action:s}})}function ms(e){for(let t=e;t;t=t.parentElement||t.getRootNode()?.host)if(t.localName==="ha-panel-lovelace")return t}function $r(e){if(!e.visible)return;let t=ps(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let r=e.rows[i.index].control;n===t?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")}}function fs(e){let t=()=>$r(e),n=["location-changed","popstate","hashchange"];for(let r of n)window.addEventListener(r,t);e.stopRoutes=()=>{for(let r of n)window.removeEventListener(r,t)};let i=ms(e.root.host);if(i){let r=()=>{let a=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",a.left+"px"),e.card.style.setProperty("--panel-width",a.width+"px")};r(),e.observer=new ResizeObserver(r),e.observer.observe(i)}}function hs(e,t,n){let i=k("style");i.textContent=Br;let r=t==="navigation",a=k("ha-card",r?"structure-nav":"structure-header"),o=k(r?"nav":"div",r?"":n,a),s={root:e,card:a,frame:o,rows:[],rules:new Map,layout:t,variant:n};if(!r){let l=k(n==="section"?"h2":"h1","heading",o);s.heading=k("button","",l),s.headingArt=k("span","glyph",s.heading),s.headingText=k("span","label",s.heading),s.headingAlert=k("span","status",s.heading)}return s.group=k("div","group",o),r&&(s.empty=k("span","empty",o)),e.replaceChildren(i,a),sn.set(e,s),r&&fs(s),s}function gs(e){let t=k("button","item",e.group),n=k("span","glyph",t),i=k("span","caption",t),r=k("span","status",t);return{control:t,art:n,caption:i,badge:r}}function bs(e,t,n){if(!n){t.selector&&(t.selector.el.replaceWith(t.control),t.selector.chevron.remove(),t.selector=void 0,t.control.classList.remove("select-face"),t.control.removeAttribute("slot"),t.control.removeAttribute("tabindex"));return}if(t.selector)return;let i=document.createComment("");t.control.replaceWith(i),t.selector=Ue(e.root.host,t.control),t.selector.el.className="item select-item selector",t.control.classList.add("select-face"),i.replaceWith(t.selector.el)}function Kr(e,t,n,i){let r=t.states?.[n],a=i.icon??r?.attributes?.icon,o=i.show_icon!==!1&&!!(a||n);e.hidden=!o,o&&((e._icon!==a||e._entity!==n||!e.firstChild)&&(e._icon=a,e._entity=n,e.replaceChildren(a?ue(a):Te(t,n,{}))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=r))}function Jr(e,t,n,i){let r=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],a=r.length&&de(t,{alert_manager:n},r);e.hidden=!a,!a&&e.firstChild&&e.replaceChildren(),a&&e.replaceChildren(a)}function ys(e,t,n,i,r){let{hass:a,root:o,config:s}=e,l=n.entity,u=a.states?.[l],p=!i&&/^(input_select|select)\./.test(l)&&(n.type==="select"||n.select_attribute==="options");bs(e,t,p),t.item=n,t.control.dataset.pinIndex=String(r+1);let c=t.selector?.el||t.control;if(c.dataset.classes=n.css_class||"",n.feedback_entity){let h=Date.parse(a.states?.[n.feedback_entity]?.state),y=h+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let _=Number.isFinite(h)&&h<=Date.now()&&y>0;c.toggleAttribute("data-feedback",_),_&&(t.feedbackTimer=setTimeout(()=>c.removeAttribute("data-feedback"),y))}else c.removeAttribute("data-feedback");t.selector&&(t.selector.el.dataset.pinIndex=t.control.dataset.pinIndex);let f=n.name??u?.attributes?.friendly_name??"",m=n.show_state||n.show_attribute||n.attribute||p?ke(a,l,n.attribute):"",g=[n.show_name===!0||!i&&n.show_name!==!1&&n.name?f:"",m].filter(Boolean).join(" · ");q(t.caption,g),t.caption.hidden=!g;let x=[f||(i?n.path||n.tap_action?.navigation_path:l)||"",m].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",x),t.control.title=x,Kr(t.art,a,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),p&&t.selector.update(a,l,x),!i){ze(t.art,{...n,show_background:!1},a,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let h=n.color_thresholds?t.art.style.color:$(n.background||n.color,"");c.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:h?`color-mix(in srgb, ${h} 16%, var(--surface))`:"",c.style.opacity=n.opacity==null?"":String(bt(n.opacity,1,0,1))}p||(Q(t.control,a,o.host,l,n),t.control.disabled=n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action),Jr(t.badge,a,vt(s.alert_manager,n.alert_manager),l)}function xs(e,t){if(e.connection!==e.hass.connection){for(let a of e.rules.values())a.release();e.rules.clear(),e.connection=e.hass.connection}let n=new Map;function i(a,o){if(!a||a.enabled===!1)return;if(!nt(a)){if(Array.isArray(a.conditions))for(let p of a.conditions)i(p,o);return}let s=it(a,o),l=JSON.stringify(s);if(n.set(a,l),e.rules.has(l)||!e.connection?.subscribeMessage)return;let u={active:!0,release(){this.active=!1,this.stop?.()}};e.rules.set(l,u),Promise.resolve(e.connection.subscribeMessage(p=>{!u.active||p.result===u.result||(u.result=p.result,queueMicrotask(()=>{u.active&&e.root.host.isConnected&&Zr(e)}))},{type:"subscribe_condition",condition:s})).then(p=>{u.active?u.stop=p:p()}).catch(()=>{})}for(let a of t)if(Array.isArray(a.visibility))for(let o of a.visibility)i(o,a.entity);let r=new Set(n.values());for(let[a,o]of e.rules)r.has(a)||(o.release(),e.rules.delete(a));return n}function Zr(e){let{hass:t,config:n,card:i}=e,r=e.layout==="navigation";e.itemsConfig!==n&&(e.items=ui(n),e.itemsConfig=n);let a=e.items,o=xs(e,a),s=[];for(a.forEach((l,u)=>{let p=e.rows[u]??(e.rows[u]=gs(e)),c=we(t,l.visibility,l.entity,f=>e.rules.get(o.get(f))?.result);c&&ys(e,p,l,r,u),(p.selector?.el||p.control).hidden=!c,c&&s.push({...l,index:u})});e.rows.length>a.length;){let l=e.rows.pop();clearTimeout(l.feedbackTimer),(l.selector?.el||l.control).remove()}if(e.group.hidden=!s.length,e.visible=s,r){e.frame.setAttribute("aria-label",n.name||"Navigation");let l=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",l),i.hidden=!s.length&&!l,e.empty.hidden=!!s.length,!s.length&&l&&q(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let u=ds(n);for(let[p,c]of Object.entries(u))i.style.setProperty("--"+p,p==="opacity"?c+"%":c+"px");$r(e)}else{let l=n.entity,u=n.name??t.states?.[l]?.attributes?.friendly_name??l??"";q(e.headingText,String(u)),e.heading.setAttribute("aria-label",String(u)),Kr(e.headingArt,t,l,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.icon_opacity_unavailable!=null)&&ze(e.headingArt,{...n,show_background:!1},t,l);let p=n.tap_action??(l?Hr:Vr);e.heading.disabled=p.action==="none"&&!n.hold_action&&!n.double_tap_action,Q(e.heading,t,e.root.host,l,{...n,tap_action:p}),Jr(e.headingAlert,t,n.alert_manager,l)}}function Gr(e,t,n,i){let r=i==="header"&&t.variant==="section"?"section":"page",a=sn.get(e);(!a||a.layout!==i||a.variant!==r||a.card.parentNode!==e)&&(ln(e),a=hs(e,i,r)),a.config=t,a.hass=n,Zr(a)}var Xr=(e,t,n)=>Gr(e,t,n,"header"),Yr=(e,t,n)=>Gr(e,t,n,"navigation");function ln(e){let t=sn.get(e);if(t){sn.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect();for(let n of t.rules.values())n.release()}}function W(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Z(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function O(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&W(i,"class",t),i}function cn(e,t){let n=O("style");n.textContent=t;let i=O("ha-card");return e.replaceChildren(n,i),i}function dn(e,t,n){let i=new Set(ce(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let r=[...i],a=de(t,n,r);a?(e.badge||(e.badge=O("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(a)):e.badge&&(e.badge.remove(),e.badge=void 0),xe(e.host,t,n,r)}var Et=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en",vs={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"};function un(e,t){let n=e.locale?.number_format,i=n==="system"?void 0:vs[n]??Et(e);return new Intl.NumberFormat(i,{...t,useGrouping:n!=="none"})}var Qr=`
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
`;var pn=new WeakMap,pi=e=>e&&!["unknown","unavailable"].includes(e.state);function ws(e,t,n,i,r,a=r(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=e.filter(u=>u&&u.datetime!=null).map(u=>({...u,date:new Date(u.datetime)})).filter(u=>Number.isFinite(u.date.getTime())&&(t==="hourly"?u.date.getTime()>=o:r(u.date)>=a)).sort((u,p)=>u.date-p.date).slice(0,n),l=s.flatMap(u=>[F(u.temperature),F(u.templow)]).filter(u=>u!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function _s(e){let t=cn(e,Qr),n=O("div","sw-canvas"),i=O("div","sw-clock"),r=O("time"),a=O("span");i.append(r,a),i.hidden=!0;let o=O("div","sw-current"),s=O("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=O("div"),u=O("div","sw-name"),p=O("div","sw-condition");l.append(u,p);let c=O("button","sw-current-temperature");c.type="button";let f=O("span"),m=O("span","sw-current-unit");c.append(f,m),o.append(s,l,c);let g=O("div","sw-current-metrics"),x=O("div","sw-toolbar"),h=O("div","sw-tabs");W(h,"role","group"),x.appendChild(h);let y=O("div","sw-forecast"),_=O("div","sw-status");W(_,"role","status");let S=O("div","sw-message"),E=O("ha-icon"),L=O("span");W(S,"role","status"),W(E,"aria-hidden","true"),S.append(E,L),S.hidden=!0;let C=O("div","sw-detail");W(C,"aria-live","polite");let M=O("span","sw-detail-title");C.appendChild(M),n.append(i,o,g,x,y,_,S,C),t.appendChild(n);let d={host:t,canvas:n,current:o,currentIcon:s,name:u,condition:p,temperature:c,temperatureValue:f,temperatureUnit:m,metrics:g,toolbar:x,tabs:h,forecast:y,status:_,detail:C,detailTitle:M,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};d.moreInfo=(N,w)=>{N.stopPropagation(),w&&Se(d.hass,e.host,w,{action:"more-info"},N.currentTarget)},c.addEventListener("click",N=>d.moreInfo(N,d.temperatureEntity)),d.stopSubscription=()=>{let N=d.subscription;N&&(N.active=!1,N.unsubscribe&&Promise.resolve(N.unsubscribe()).catch(()=>{}),d.subscription=null)},d.dispose=()=>{d.disposed=!0,d.stopSubscription(),d.connection?.removeEventListener?.("ready",d.retryForecast),clearTimeout(d.clockTimer),document.removeEventListener("visibilitychange",d.visibility),t.remove()},d.scheduleClock=()=>{if(clearTimeout(d.clockTimer),d.disposed||document.hidden)return;let N=d.layout==="strip"&&d.options.show_clock!==!1?6e4:36e5;d.clockTimer=setTimeout(()=>{d.render(!0),d.scheduleClock()},N-Date.now()%N+20)},d.visibility=()=>{document.hidden||d.render(!0),d.scheduleClock()},document.addEventListener("visibilitychange",d.visibility),d.retryForecast=()=>{d.phase!=="error"||d.disposed||(d.subscriptionKey=null,d.subscribe(),d.render())},d.subscribe=()=>{d.phase==="error"&&d.weather!==d.failedWeather&&(d.subscriptionKey=null);let N=[d.connection,d.entity,d.period,!!pi(d.weather),d.types.includes(d.period)];if(d.subscriptionKey&&N.every((A,z)=>A===d.subscriptionKey[z]))return;if(d.stopSubscription(),d.subscriptionKey=N,d.phase=pi(d.weather)?d.types.includes(d.period)?"loading":"unsupported":"unavailable",d.phase==="unavailable"?d.forecasts={}:d.phase==="unsupported"&&delete d.forecasts[d.period],d.phase!=="loading"||!d.connection?.subscribeMessage){d.phase==="loading"&&(d.phase="unavailable");return}let w=d.subscription={active:!0};d.connection.subscribeMessage(A=>{!w.active||d.disposed||(d.forecasts[d.period]=Array.isArray(A.forecast)?A.forecast:[],d.recordInputs=null,d.phase="ready",d.render(!0))},{type:"weather/subscribe_forecast",forecast_type:d.period,entity_id:d.entity}).then(A=>{w.active?w.unsubscribe=A:Promise.resolve(A()).catch(()=>{})}).catch(()=>{!w.active||d.disposed||(d.forecasts[d.period]=[],d.failedWeather=d.weather,d.phase="error",d.render(!0))})},d.readCurrent=N=>{let w=d.options.local?.[N],A=typeof w=="string"?{entity:w}:w||{},z=w!==void 0?d.hass.states[A.entity]:d.weather,T=pi(z)?w!==void 0?A.attribute?z.attributes?.[A.attribute]:z.state:N==="condition"?z.state:z.attributes?.[N]:null,B=N==="temperature"||N==="apparent_temperature"?"temperature_unit":N==="wind_speed"||N==="wind_gust_speed"?"wind_speed_unit":N==="precipitation"?"precipitation_unit":N==="pressure"?"pressure_unit":"",X={humidity:"%",uv_index:"",wind_bearing:"°"},G=A.unit??(w!==void 0&&!A.attribute?z?.attributes?.unit_of_measurement:null)??z?.attributes?.[B]??X[N]??d.weather?.attributes?.[B]??"",K=N==="condition"?T==null?null:String(T):N==="wind_bearing"&&F(T)===null&&T!=null&&String(T).trim()?String(T):F(T);return{value:K===null||typeof K=="string"?K:K*(F(A.scale)??1),unit:G,entity:w!==void 0?A.entity:d.entity,precision:A.precision}},d.format=(N,w=0)=>{if(N===null)return"—";w=Math.floor(Math.max(0,Math.min(2,F(w)??0)));let A="number|"+w;return d.formatters.has(A)||d.formatters.set(A,un(d.hass,{minimumFractionDigits:w,maximumFractionDigits:w})),d.formatters.get(A).format(Object.is(N,-0)?0:N)},d.date=(N,w)=>{let A="date|"+w;return d.formatters.has(A)||d.formatters.set(A,new Intl.DateTimeFormat(w==="key"?"en-CA":d.language,{timeZone:d.timeZone,...w==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:w==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(d.hass.locale?.time_format)?{hourCycle:d.hass.locale.time_format==="12"?"h12":"h23"}:{}}:w==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:w==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),d.formatters.get(A).format(N)},d.conditionName=N=>N?d.hass.localize?.("component.weather.entity_component._.state."+N)||d.labels.conditions[N]||N:d.labels.unavailable;let j={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};d.icon=(N,w)=>{W(N,"icon","mdi:"+(j[w]||"weather-cloudy")),N.style.color=["sunny","partlycloudy","clear-night"].includes(w)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(w)?"var(--sw-rain)":"var(--sw-cloud)"};let b={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return d.render=(N=!1)=>{if(d.disposed)return;let w=Object.values(d.options.local||{}).map(P=>d.hass.states[typeof P=="string"?P:P?.entity]),A=new Date,z=d.layout==="strip"&&d.options.message_entity?d.hass.states[d.options.message_entity]?.state?.trim():"",T=z&&z!=="unknown"&&z!=="unavailable"?z:"",B=[T,d.optionsKey,d.weather,d.language,d.numberFormat,d.timeZone,d.hass.locale?.time_format,d.hass.config?.unit_system?.temperature,d.forecasts[d.period],d.period,d.phase,d.selected,Math.floor(A.getTime()/36e5),...w];if(!N&&d.inputs&&B.length===d.inputs.length&&B.every((P,R)=>P===d.inputs[R]))return;if(d.inputs=B,n.classList.toggle("message-slot",d.layout==="strip"&&!!d.options.message_entity),S.hidden=!T,Z(L,T),T){S.title=T;let R=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(T)?"mdi:cake-variant-outline":"mdi:message-text-outline";E.icon!==R&&(E.icon=R)}i.hidden=d.layout!=="strip"||d.options.show_clock===!1,i.hidden||(Z(r,d.date(A,"hour")),r.dateTime=A.toISOString(),Z(a,d.date(A,"shortdate")));let X=d.layout!=="strip"&&(d.options.show_current??(d.layout==="summary"||Object.keys(d.options.local||{}).length>0));if(d.current.hidden=!X,W(n,"data-layout",d.layout),W(n,"aria-label",d.options.name||d.configName||d.labels.weather),X){let P=d.readCurrent("temperature"),R=d.readCurrent("condition");Z(d.name,d.options.name||d.configName||d.weather?.attributes?.friendly_name||d.labels.weather),Z(d.condition,d.conditionName(R.value)),d.icon(d.currentIcon,R.value),Z(d.temperatureValue,d.format(P.value,P.precision??d.options.current_precision??1)),Z(d.temperatureUnit,P.value===null?"":P.unit),d.temperatureEntity=P.entity,W(d.temperature,"aria-label",d.labels.temperature+" · "+d.temperatureValue.textContent+" "+d.temperatureUnit.textContent)}let G=Array.isArray(d.options.current_metrics)?d.options.current_metrics:Object.keys(d.options.local||{}).filter(P=>b[P]);!G.length&&!Array.isArray(d.options.current_metrics)&&G.push("humidity","wind_speed");let K=new Set(G.filter(P=>b[P])),J=[...K].join("|");Object.entries(d.metricNodes).forEach(([P,R])=>{R.el.hidden=!X||!K.has(P)});for(let P of K){let R=d.metricNodes[P];if(!R){let Y=O("button","sw-metric");Y.type="button";let oe=O("ha-icon");W(oe,"icon","mdi:"+b[P]),W(oe,"aria-hidden","true");let Ae=O("span");Y.append(oe,Ae),d.metrics.appendChild(Y),R=d.metricNodes[P]={el:Y,value:Ae},Y.addEventListener("click",Me=>d.moreInfo(Me,R.entity))}let U=d.readCurrent(P);R.el.hidden=!X||d.options.local?.[P]===void 0&&U.value===null,R.entity=U.entity,Z(R.value,typeof U.value=="string"?U.value:d.format(U.value,U.precision??(P==="precipitation"?1:0))+(U.value===null||!U.unit?"":" "+U.unit)),W(R.el,"aria-label",d.labels[P]+" · "+R.value.textContent),W(R.el,"title",d.labels[P]),d.metricOrder!==J&&d.metrics.appendChild(R.el)}d.metricOrder=J,d.metrics.hidden=!X||!Object.values(d.metricNodes).some(P=>!P.el.hidden);for(let[P,R]of Object.entries(d.tabNodes))R.hidden=d.layout!=="summary"||!d.types.includes(P);for(let P of d.types){if(!d.tabNodes[P]){let U=O("button","sw-tab");U.type="button",d.tabs.appendChild(U),d.tabNodes[P]=U,U.addEventListener("click",Y=>{Y.stopPropagation(),d.period!==P&&(d.period=P,d.selected=0,d.selectedDate=null,d.subscribe(),d.render(!0))})}let R=d.tabNodes[P];Z(R,d.labels[P]),W(R,"aria-pressed",d.period===P),R.hidden=d.layout!=="summary"}d.tabs.hidden=d.layout!=="summary"||d.types.length<2,d.toolbar.hidden=d.tabs.hidden,W(d.tabs,"aria-label",d.labels.forecast);let ae=d.weather?.attributes?.temperature_unit||d.hass.config?.unit_system?.temperature||"",Ee=d.date(A,"key"),ne=T?Math.min(d.count,2):d.count,se=[d.forecasts[d.period],d.period,d.timeZone,ne,Math.floor(A.getTime()/36e5),["loading","ready"].includes(d.phase)];if(!d.recordInputs||se.some((P,R)=>P!==d.recordInputs[R])){let P=se[5]?d.forecasts[d.period]||[]:[];d.recordCache=ws(P,d.period,ne,A,R=>d.date(R,"key"),Ee),d.recordInputs=se}let{records:le,minimum:te,maximum:he}=d.recordCache;if(d.selectedDate){let P=le.findIndex(R=>R.datetime===d.selectedDate);d.selected=P<0?0:P}d.selected=Math.min(d.selected,Math.max(0,le.length-1)),d.selectedDate=le[d.selected]?.datetime||null,d.records=le;let We=he-te;if(le.forEach((P,R)=>{let U=d.entries[R];if(!U){let v=O("button","sw-entry");v.type="button";let I=O("span","sw-entry-label"),H=O("ha-icon","sw-entry-icon");W(H,"aria-hidden","true");let V=O("span","sw-high"),ie=O("span","sw-low"),ge=O("span","sw-range"),Ne=O("span","sw-range-fill"),Ve=O("span","sw-range-point");W(ge,"aria-hidden","true"),ge.append(Ne,Ve),v.append(I,H,V,ie,ge),d.forecast.appendChild(v),U=d.entries[R]={el:v,label:I,icon:H,high:V,low:ie,range:ge,fill:Ne,point:Ve},v.addEventListener("click",ve=>{ve.stopPropagation(),d.selected=R,d.selectedDate=d.records[R]?.datetime,d.render(!0),d.layout==="strip"&&d.moreInfo(ve,d.entity)})}let Y=F(P.temperature),oe=F(P.templow),Ae=d.date(P.date,"key")===Ee?d.labels.today:d.date(P.date,"day"),Me=d.period==="hourly"?d.date(P.date,"hour"):Ae+(d.period==="twice_daily"?`
`+(P.is_daytime===!1?d.labels.night:d.labels.day):"");Z(U.label,Me),d.icon(U.icon,P.condition),Z(U.high,d.format(Y,d.precision)+(Y===null?"":"°")),Z(U.low,d.period==="hourly"?"":d.format(oe,d.precision)+(oe===null?"":"°")),U.low.hidden=d.period==="hourly"&&d.layout!=="ranges",U.el.hidden=!1;let De=Y!==null&&oe!==null&&Y!==oe;U.fill.hidden=!De,U.point.hidden=De||Y===null,U.fill.style.left=(Math.min(Y??0,oe??0)-te)/We*100+"%",U.fill.style.width=Math.abs((Y??0)-(oe??0))/We*100+"%",U.point.style.left=((Y??0)-te)/We*100+"%",W(U.el,"aria-pressed",R===d.selected),W(U.el,"aria-label",d.date(P.date,"full")+(d.period==="hourly"?" "+d.date(P.date,"hour"):d.period==="twice_daily"?" "+(P.is_daytime===!1?d.labels.night:d.labels.day):"")+" · "+d.conditionName(P.condition)+" · "+d.labels.maximum+" "+U.high.textContent+(d.period==="hourly"?"":" · "+d.labels.minimum+" "+U.low.textContent)+" "+ae)}),d.entries.slice(le.length).forEach(P=>{P.el.hidden=!0}),d.forecast.hidden=!le.length,d.status.hidden=!!le.length,Z(d.status,d.labels[d.phase]||d.labels.empty),d.detail.hidden=d.layout==="strip"||d.options.show_details===!1||!le.length,le.length){let P=le[d.selected];Z(d.detailTitle,(d.period==="hourly"?d.date(P.date,"hour"):d.date(P.date,"full"))+(d.period==="twice_daily"?" · "+(P.is_daytime===!1?d.labels.night:d.labels.day):"")+" · "+d.conditionName(P.condition));let R={precipitation_probability:{icon:"water-outline",unit:"%",name:d.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:d.weather?.attributes?.precipitation_unit||"",name:d.labels.precipitation,precision:1},wind_speed:{icon:"weather-windy",unit:d.weather?.attributes?.wind_speed_unit||"",name:d.labels.wind_speed}};for(let[U,Y]of Object.entries(R)){let oe=d.detailNodes[U];if(!oe){let Me=O("span","sw-detail-metric"),De=O("ha-icon"),v=O("span");W(De,"icon","mdi:"+Y.icon),W(De,"aria-hidden","true"),Me.append(De,v),C.appendChild(Me),oe=d.detailNodes[U]={el:Me,value:v}}let Ae=F(P[U]);oe.el.hidden=Ae===null,Z(oe.value,d.format(Ae,Y.precision)+(Ae===null||!Y.unit?"":" "+Y.unit)),W(oe.el,"aria-label",Y.name+" · "+oe.value.textContent),W(oe.el,"title",Y.name)}}},d}function ea(e){pn.get(e)?.dispose(),pn.delete(e)}function ta(e,t,n){let i=pn.get(e),r=!i;i||(i=_s(e),pn.set(e,i));let a=i.layout,o=i.options?.show_clock;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,F(i.options.count)??(i.layout==="strip"?3:6)))),i.precision=Math.floor(Math.max(0,Math.min(1,F(i.options.precision)??0)));let s=Et(n),l=n.locale?.number_format,u=n.config?.time_zone||"UTC",p=[s,l,u,n.locale?.time_format].join("|");i.formatKey!==p&&(i.formatters.clear(),i.formatKey=p),i.language=s,i.numberFormat=l,i.timeZone=u;let c=s.toLowerCase().startsWith("fr");(!i.labels||i.french!==c)&&(i.french=c,i.labels=c?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let f=i.options.entity||t.entity,m=n.connection;(i.entity!==f||i.connection!==m)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=f,i.connection=m,i.period=null,m?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[f];let g=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,x])=>g&x).map(([x])=>x),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),dn(i,n,t),(r||a!==i.layout||o!==t.show_clock)&&i.scheduleClock()}var na=`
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

`;var mn=new WeakMap;function ks(e,t){let n=F(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function ia(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let r of e){let a=F(r.lu??r.lc),o=a===null?Date.parse(r.last_updated||r.last_changed):a*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:t(r.s??r.state)}))}return i?n:n.sort((r,a)=>r.time-a.time)}function Ss(e,t,n,{directionEntity:i,speedEntity:r,offset:a=0,speedFactor:o=null,calmThreshold:s=0}){let l=ia(e?.[i],C=>ks(C,a)),u=r?ia(e?.[r],F):[],p=Array(16).fill(0),c=Array.from({length:16},()=>Array(4).fill(0)),f=Array(16).fill(0),m=Array(16).fill(null),g=0,x=0,h=t,y=null,_=null,S=0,E=0;for(;h<n;){for(;g<l.length&&l[g].time<=h;)y=l[g++].value;for(;x<u.length&&u[x].time<=h;)_=u[x++].value;let C=Math.min(n,l[g]?.time??n,u[x]?.time??n),M=C-h;if(!r||_!==null&&_>=0){if(r&&_<=s)S+=M;else if(y!==null){let d=Math.round(y/22.5)%16;if(p[d]+=M,E+=M,r&&M>0&&(f[d]+=_*M,m[d]=Math.max(m[d]??_,_),o!==null)){let j=_*o;c[d][j<5?0:j<10?1:j<20?2:3]+=M}}}h=C}let L=E?p.indexOf(Math.max(...p)):null;return{bins:p,speedBins:c,speedTotals:f,speedMaxima:m,wind:E,calm:S,covered:E+S,dominant:L,start:t,end:n}}function As(e){let t=cn(e,na),n=O("div","swr-card"),i=O("div","swr-toolbar"),r=O("div","swr-tabs");W(r,"role","group"),i.append(r);let a=O("div","swr-chart"),o=O("svg","swr-svg",!0);W(o,"viewBox","0 0 320 320"),W(o,"role","group");for(let w of[39,79,118]){let A=O("circle","swr-grid",!0);W(A,"cx",160),W(A,"cy",160),W(A,"r",w),o.append(A)}let s=O("path","swr-grid",!0);W(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(w,A)=>{let z=O("path","swr-band swr-band-"+A,!0);return W(z,"aria-hidden",!0),o.append(z),z})),u=Array.from({length:16},()=>{let w=O("path","swr-sector",!0);return W(w,"role","button"),o.append(w),w}),p=[[160,22],[298,160],[160,298],[22,160]].map(([w,A])=>{let z=O("text","swr-cardinal",!0);return W(z,"x",w),W(z,"y",A),o.append(z),z}),c=O("div","swr-tooltip");W(c,"role","status"),c.hidden=!0,a.append(o,c);let f=O("div","swr-legend");W(f,"role","img");let m=["< 5","5–10","10–20","≥ 20"].map((w,A)=>{let z=O("div","swr-legend-item"),T=O("span","swr-swatch swr-band-"+A),B=O("span");return W(T,"aria-hidden",!0),Z(B,w),z.append(T,B),f.append(z),B}),g=O("div","swr-legend-unit");Z(g,"km/h"),f.append(g);let x=O("div","swr-status");W(x,"role","status");let h=O("div","swr-footer"),y=O("div"),_=O("div","swr-frequency"),S=O("div","swr-calm"),E=O("div","swr-label"),L=O("div","swr-value");y.append(E,L);let C=O("div","swr-label"),M=O("div","swr-value");_.append(C,M);let d=O("div","swr-label"),j=O("div","swr-value");S.append(d,j),h.append(y,_,S),n.append(i,a,f,x,h),t.append(n);let b={host:t,canvas:n,toolbar:i,tabs:r,chart:a,svg:o,sectors:u,bands:l,cardinals:p,tooltip:c,legend:f,legendLabels:m,status:x,footer:h,dominantLabel:E,dominantValue:L,frequencyLabel:C,frequencyValue:M,calm:S,calmLabel:d,calmValue:j,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};b.clearTimer=()=>{clearTimeout(b.timer),b.timer=null},b.active=()=>!b.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let N=b.active();return b.resize=new ResizeObserver(()=>{let w=b.active();N!==w&&(N=w,w?b.load():b.clearTimer())}),b.resize.observe(t),b.schedule=()=>{if(b.clearTimer(),b.active()&&b.directionEntity&&typeof b.hass.callWS=="function"){let w=b.cache.get(b.period),A=b.retryAt||(w?.loadedAt||Date.now())+b.refresh*1e3,z=b.inFlight?b.refresh*1e3:Math.max(1e3,A-Date.now());b.timer=setTimeout(()=>{b.active()&&b.load()},z)}},b.dispose=()=>{b.disposed=!0,b.generation++,b.clearTimer(),b.cache.clear(),b.resize.disconnect(),b.connection?.removeEventListener?.("ready",b.retryHistory),document.removeEventListener("visibilitychange",b.visibility),t.remove()},b.retryHistory=()=>{b.phase!=="error"||b.disposed||(b.retryAt=0,b.load())},b.visibility=()=>{document.hidden?b.clearTimer():b.active()&&b.load()},document.addEventListener("visibilitychange",b.visibility),n.addEventListener("click",w=>{w.stopPropagation()}),a.addEventListener("click",w=>{u.includes(w.target)||(b.selected=null,b.hovered=null,b.render())}),u.forEach((w,A)=>{let z=()=>{b.hovered=null,b.selected=b.selected===A?null:A,b.render()};w.addEventListener("pointerenter",T=>{T.pointerType!=="touch"&&(b.hovered=A,b.render())}),w.addEventListener("pointerleave",()=>{b.hovered=null,b.render()}),w.addEventListener("click",T=>{T.stopPropagation(),z()}),w.addEventListener("keydown",T=>{T.key==="Enter"||T.key===" "?(T.preventDefault(),T.stopPropagation(),z()):T.key==="Escape"&&(b.selected=null,b.hovered=null,b.render())})}),b.load=async()=>{if(b.clearTimer(),!b.active())return;if(!b.directionEntity||typeof b.hass.callWS!="function"){b.phase="configuration",b.render();return}let w=b.period,A=b.cache.get(w);if(A&&Date.now()-A.loadedAt<b.refresh*1e3){b.phase="ready",b.render(),b.schedule();return}if(b.retryAt>Date.now()){b.render(),b.schedule();return}if(b.inFlight){b.schedule();return}let z=++b.generation,T=Date.now(),B=T-w*36e5;b.inFlight=!0,b.phase=A?"ready":"loading",b.render();try{let X=await b.hass.callWS({type:"history/history_during_period",start_time:new Date(B).toISOString(),end_time:new Date(T).toISOString(),entity_ids:[...new Set([b.directionEntity,b.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(b.disposed||z!==b.generation)return;b.cache.set(w,{data:Ss(X,B,T,b),loadedAt:Date.now()}),b.retryAt=0,b.phase="ready"}catch{if(b.disposed||z!==b.generation)return;b.phase="error",b.retryAt=Date.now()+b.refresh*1e3}finally{!b.disposed&&z===b.generation&&(b.inFlight=!1,b.render(),b.schedule())}},b.format=w=>b.number.format(w),b.duration=(w,A=!1)=>{let z=Math.round(w/6e4);return z<60?b.format(z)+" min":b.format(Math.floor(z/60))+" h"+(z%60?" "+(A?b.format(z%60).padStart(2,b.format(0)):b.format(z%60)+" min"):"")},b.sectorPath=(w,A,z=6)=>{let T=(G,K)=>{let J=(K-90)*Math.PI/180;return[160+G*Math.cos(J),160+G*Math.sin(J)].map(ae=>ae.toFixed(2)).join(" ")},B=w*22.5-9.5,X=w*22.5+9.5;return"M "+T(z,B)+" L "+T(A,B)+" A "+A.toFixed(2)+" "+A.toFixed(2)+" 0 0 1 "+T(A,X)+" L "+T(z,X)+" A "+z.toFixed(2)+" "+z.toFixed(2)+" 0 0 0 "+T(z,B)+" Z"},b.render=()=>{if(b.disposed)return;let w=[b.phase,b.period,b.cache.get(b.period)?.loadedAt,b.selected,b.hovered,b.formatKey,b.inFlight,b.showPeriodButtons].join("|");if(b.renderKey===w)return;b.renderKey=w,i.hidden=!b.showPeriodButtons,Z(E,b.labels.dominant),Z(C,b.labels.frequency),Z(d,b.labels.calmShort),S.hidden=!b.speedEntity,W(h,"data-has-calm",!!b.speedEntity),W(r,"aria-label",b.labels.period),W(o,"aria-label",b.labels.rose),[1,24,168].forEach((G,K)=>{let J=b.tabNodes[K];J||(J=O("button","swr-tab"),J.type="button",r.append(J),b.tabNodes[K]=J,J.addEventListener("click",ae=>{ae.stopPropagation(),b.period!==G&&(b.period=G,b.selected=null,b.hovered=null,b.generation++,b.inFlight=!1,b.retryAt=0,b.load())})),Z(J,b.labels.tabs[K]),W(J,"aria-pressed",b.period===G)}),p.forEach((G,K)=>Z(G,b.labels.cardinals[K]));let A=b.cache.get(b.period),z=A?.data,T=b.phase==="ready"&&z?.wind>0;a.hidden=!T,x.hidden=T,c.hidden=!0;let B=T&&b.speedEntity&&b.speedFactor!==null;if(f.hidden=!B,W(o,"data-speed-bands",!!B),W(f,"aria-label",b.labels.speedBands),W(n,"aria-busy",!!b.inFlight),Z(x,b.phase==="ready"?z?.calm>0?b.labels.calm:b.labels.empty:b.labels[b.phase]||b.labels.loading),Z(L,T?b.labels.directions[z.dominant]:b.phase==="ready"&&z?.calm>0?b.labels.calmShort:"—"),Z(M,T?b.format(z.bins[z.dominant]/z.wind*100)+" %":"—"),Z(j,b.speedEntity&&b.phase==="ready"&&z?.covered>0?b.duration(z.calm,!0):"—"),W(h,"title",z&&b.phase==="ready"?b.labels.coverage+" "+b.duration(z.covered)+" / "+b.duration(z.end-z.start)+(b.speedEntity?" · "+b.labels.calmShort+" "+(z.covered>0?b.duration(z.calm):"—"):""):""),W(h,"aria-description",h.getAttribute("title")),!T)return;let X=b.formatKey+"|"+b.speedUnit+"|"+!!B;if(b.chartData!==z||b.chartKey!==X){b.chartData=z,b.chartKey=X;let G=Math.max(...z.bins);b.sectorDetails=u.map((K,J)=>{let ae=z.bins[J],Ee=ae/z.wind*100,ne=b.labels.directions[J]+" · "+b.format(Ee)+" %",se=b.speedEntity&&ae?`
`+b.labels.mean+" : "+b.format(z.speedTotals[J]/ae)+(b.speedUnit?" "+b.speedUnit:"")+`
`+b.labels.maximum+" : "+b.format(z.speedMaxima[J])+(b.speedUnit?" "+b.speedUnit:""):"",le=ne+" · "+b.duration(ae)+se,te=0,he=We=>Math.sqrt(36+13888*We/G);return l[J].forEach((We,P)=>{let R=B?z.speedBins[J][P]:0;W(We,"d",R?b.sectorPath(J,he(te+R),he(te)):""),te+=R}),W(K,"d",ae?b.sectorPath(J,Math.sqrt(36+13888*ae/G)):""),W(K,"tabindex",ae?0:-1),W(K,"aria-hidden",!ae),W(K,"aria-label",le),se?ne+`
`+b.labels.duration+" : "+b.duration(ae)+se:le})}u.forEach((G,K)=>{W(G,"aria-pressed",b.selected===K),(b.hovered??b.selected)===K&&z.bins[K]&&(Z(c,b.sectorDetails[K]),c.hidden=!1)})},b}function ra(e){mn.get(e)?.dispose(),mn.delete(e)}function aa(e,t,n){let i=mn.get(e);i||(i=As(e),mn.set(e,i)),i.hass=n;let r=t,a=r.direction_entity||t.entity,o=r.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,u=F(r.direction_offset)??0,p=Math.max(0,F(r.calm_threshold)??0),c=Math.max(60,F(r.refresh_interval)??300),f=[1,24,168].includes(Number(r.hours))?Number(r.hours):24,m=r.show_period_buttons!==!1,g=[a,o,s,u,p].join("|"),x=i.connection!==n.connection;x&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==g||x)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=g,i.connection=n.connection,i.loadKey=null),i.directionEntity=a,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.offset=u,i.calmThreshold=p,i.refresh=c,(!i.period||i.defaultPeriod!==f||!m&&i.period!==f)&&(i.period=f,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=f,i.showPeriodButtons=m;let h=Et(n),y=h.toLowerCase().startsWith("fr"),_=n.locale?.number_format,S=h+"|"+_;i.formatKey!==S&&(i.number=un(n,{maximumFractionDigits:1}),i.formatKey=S),(!i.labels||i.french!==y)&&(i.french=y,i.labels=y?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"});let E=r.color;if(i.colorInput!==E){i.colorInput=E;let C=$(E,null);C?i.canvas.style.setProperty("--swr-accent",C):i.canvas.style.removeProperty("--swr-accent")}let L=g+"|"+f+"|"+c;i.active()?i.loadKey!==L||!i.timer&&!i.inFlight?(i.loadKey=L,i.load()):i.render():i.clearTimer(),dn(i,n,t)}var Cs={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},zt=new Map,Mt=(e,t,n)=>Math.min(n,Math.max(t,e));function Lt(e,t,n){let i=Math.floor(Mt(F(n)??0,0,6)),r=e.locale?.number_format,a=r==="system"?void 0:Cs[r]??e.locale?.language??e.language,o=JSON.stringify([a,r,i]);return zt.has(o)||(zt.size>=48&&zt.clear(),zt.set(o,new Intl.NumberFormat(a,{useGrouping:r!=="none",minimumFractionDigits:i,maximumFractionDigits:i}))),zt.get(o).format(Object.is(t,-0)?0:t)}var oa=`:host {display:block; min-width:0}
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
`;var fn=[1,2,3,4,5,6];function ee(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Nt(e,t){e.textContent!==t&&(e.textContent=t)}function pe(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&ee(i,"class",t),i}function la(e){let t=pe("style");t.textContent=oa;let n=pe("ha-card"),i=pe("div","sf-canvas");ee(i,"role","group");let r=pe("svg","sf-wires",!0);ee(r,"aria-hidden",!0),i.append(r),n.append(i),e.replaceChildren(t,n);let a={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o=c=>{c.key==="Tab"&&ee(i,"data-sf-keyboard","")},s=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",o,!0),document.addEventListener("pointerdown",s,!0),a.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let l=typeof IntersectionObserver!="function",u=c=>{let f=(c.animation?.currentTime??0)%1e3/1e3;return c.motionDirection<0?1-f:f},p=(c,f)=>{c.animation.currentTime=Math.min((c.motionDirection<0?1-f:f)*1e3,999.9999)};a.updateMotion=c=>{if(!c.direction||c.hidden||!c.length||!c.speed){c.particles.forEach(y=>{ee(y.flow,"display","none"),a.motionPreference?.matches?(y.animation?.cancel(),y.animation=null):y.animation&&y.animation.playState!=="paused"&&y.animation.pause()});return}if(!a.motionPreference?.matches&&(!l||document.hidden)){for(let{animation:y}of c.particles)y&&y.playState!=="paused"&&y.pause();return}let f=Math.min(c.demand,Math.max(1,Math.floor(c.length/14))),m=c.count!==f||c.spacedLength!==c.length,g=c.particles[0]?.animation?u(c.particles[0]):0;for(;c.particles.length<f;){let y=pe("g","sf-flow",!0),_=pe("path","sf-arrow",!0);ee(_,"d","M-3 -3 L0 0 L-3 3"),y.appendChild(_),y.style.setProperty("offset-path",c.motion),c.group.appendChild(y),c.particles.push({flow:y})}let x=c.direction<0?"reverse":"normal",h=c.speed/c.length;c.particles.forEach((y,_)=>{if(ee(y.flow,"display",_<f?"inline":"none"),a.motionPreference?.matches){y.animation?.cancel(),y.animation=null;let E=(_+.5)/f*100+"%";y.flow.style.getPropertyValue("offset-distance")!==E&&y.flow.style.setProperty("offset-distance",E);return}if(_>=f){y.animation&&y.animation.playState!=="paused"&&y.animation.pause();return}y.flow.style.getPropertyValue("offset-distance")!=="0%"&&y.flow.style.setProperty("offset-distance","0%");let S=m||!y.animation?(g+_/f)%1:u(y);y.animation?(y.motionDirection!==c.direction||m)&&(y.motionDirection!==c.direction&&y.animation.effect.updateTiming({direction:x}),y.motionDirection=c.direction,p(y,S)):(y.animation=y.flow.animate([{offsetDistance:"0%"},{offsetDistance:"100%"}],{duration:1e3,iterations:1/0,easing:"linear",direction:x}),y.motionDirection=c.direction,y.rate=null,p(y,S)),y.rate!==h&&(y.animation.updatePlaybackRate(h),y.rate=h),y.animation.playState==="paused"&&y.animation.play()}),c.count=f,c.spacedLength=c.length},a.motionChanged=()=>Object.values(a.edges).forEach(a.updateMotion),a.motionPreference?.addEventListener("change",a.motionChanged),a.fitValues=c=>{typeof requestAnimationFrame=="function"&&((c===void 0?fn:[c]).forEach(f=>a.fitTargets.add(f)),a.fitFrame===void 0&&(a.fitFrame=requestAnimationFrame(()=>{delete a.fitFrame;let f=[...a.fitTargets].filter(x=>!a.nodes[x].el.hidden),m=f.map(x=>a.nodes[x]);a.fitTargets.clear(),m.forEach(x=>{x.number.style.fontSize=""});let g=m.map(x=>{let h=x.number.getBoundingClientRect().width,y=x.value.parentElement.getBoundingClientRect().width-x.unit.getBoundingClientRect().width-2;return h>y&&y>0?parseFloat(getComputedStyle(x.value).fontSize)*y/h:null});m.forEach((x,h)=>{g[h]!==null&&(x.number.style.fontSize=g[h]+"px")}),a.updateLeftConnections(f)})))},a.updateLeftConnections=(c=[1,2,3])=>{if(!a.center)return;let f=c.filter(y=>[1,2,3].includes(y)&&!a.edges[y].hidden&&(y===2||i.classList.contains("sf-narrow")));if(!f.length)return;let{x:m,y:g}=a.center,x=i.getBoundingClientRect().left;f.map(y=>{let _=a.nodes[y],S=y===2?g:a.center[y],E=(_.unit.textContent?_.unit:_.number).getBoundingClientRect().right,L=Math.min(m-10,E-x+12);return[y,y===2?[[L,g],[m,g]]:[[L,S],[m,S],[m,g]]]}).forEach(([y,_])=>a.route(y,_))},a.draw=()=>{let c=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",c);let f=i.getBoundingClientRect();if(!f.width||!f.height)return;let m=f.width-(c?8:0);i.classList.toggle("sf-narrow",m<460),i.classList.toggle("sf-small",m<352);let g=C=>{let M=a.nodes[C].el.getBoundingClientRect();return{left:M.left-f.left,right:M.right-f.left,top:M.top-f.top,bottom:M.bottom-f.top,cx:(M.left+M.right)/2-f.left,cy:(M.top+M.bottom)/2-f.top}},x=g(1),h=g(3),y=g(5),_=f.width/2,S=f.height*a.middlePosition/100;a.center={x:_,y:S,1:x.cy,3:h.cy},ee(r,"viewBox","0 0 "+f.width+" "+f.height);let E=a.route=(C,M)=>{let d=a.edges[C],j=M.map((z,T)=>(T?"L":"M")+z.join(" ")).join(" ");if(d.line.getAttribute("d")===j)return;let b=d.length&&d.points?.length===M.length&&d.points.slice(1).every((z,T)=>z[0]===M[T+1][0]&&z[1]===M[T+1][1]),N=d.particles[0],w=b&&N?.animation?(1-u(N))*d.length:null;ee(d.line,"d",j);let A='path("'+j+'")';d.motion=A,d.particles.forEach(z=>z.flow.style.setProperty("offset-path",A)),d.length=M.slice(1).reduce((z,T,B)=>z+Math.hypot(T[0]-M[B][0],T[1]-M[B][1]),0),d.points=M,d.start=M[0][0],w!==null&&d.length&&p(N,Math.max(0,Math.min(1,1-w/d.length))),a.updateMotion(d)},L=i.classList.contains("sf-narrow");!a.edges[1].hidden&&!L&&E(1,[[_,x.bottom],[_,S]]),a.updateLeftConnections(),a.edges[5].hidden||E(5,[[_,S],[y.left,S]]),!a.edges[3].hidden&&!L&&E(3,[[_,h.top],[_,S]]);for(let C of[4,6]){if(a.edges[C].hidden)continue;let M=g(C);if(C===4){let d=a.nodes[C],j=Math.max(0,d.label.getBoundingClientRect().top-f.top-M.top),b=Math.max(d.number.getBoundingClientRect().bottom,d.unit.textContent.trim()?d.unit.getBoundingClientRect().bottom:-1/0,d.secondary.textContent.trim()?d.secondary.getBoundingClientRect().bottom:-1/0)-f.top,N=Math.max(0,M.bottom-b-j);E(C,[[M.cx,M.bottom-N],[M.cx,y.top-N]])}else E(C,[[M.cx,M.top],[M.cx,y.bottom]])}a.fitValues(),ee(a.junction,"cx",_),ee(a.junction,"cy",S)};for(let c of fn){let f=pe("div","sf-node sf-slot-"+c),m=pe("span","sf-icon"),g=pe("ha-icon");g.setAttribute("aria-hidden","true"),m.appendChild(g),m.appendChild(pe("ha-ripple"));let x=pe("span","sf-content"),h=pe("span","sf-label"),y=pe("span","sf-value"),_=pe("span"),S=pe("span","sf-unit");y.append(_,S);let E=pe("span","sf-secondary");for(let M of[f,y,E])M.dataset.pinIndex=String(c);x.append(h,y,E),f.append(m,x),i.appendChild(f),a.nodes[c]={el:f,icon:g,label:h,value:y,number:_,unit:S,secondary:E,iconBox:m};let L=pe("path","sf-line",!0),C=pe("g","sf-edge",!0);C.appendChild(L),r.appendChild(C),a.edges[c]={group:C,line:L,particles:[]}}return a.junction=pe("circle","sf-junction",!0),ee(a.junction,"r",3),r.appendChild(a.junction),typeof ResizeObserver=="function"&&(a.observer=new ResizeObserver(a.draw),a.observer.observe(i)),typeof IntersectionObserver=="function"&&(a.visibilityObserver=new IntersectionObserver(c=>{let{intersectionRect:f}=c.at(-1),m=f.width>0&&f.height>0;l!==m&&(l=m,a.motionChanged())},{threshold:Number.EPSILON}),a.visibilityObserver.observe(n)),document.addEventListener("visibilitychange",a.motionChanged),a.dispose=()=>{a.observer?.disconnect(),a.visibilityObserver?.disconnect(),a.visibilityObserver?.takeRecords(),document.removeEventListener("visibilitychange",a.motionChanged),a.fitFrame!==void 0&&cancelAnimationFrame(a.fitFrame),a.motionPreference?.removeEventListener("change",a.motionChanged),document.removeEventListener("keydown",o,!0),document.removeEventListener("pointerdown",s,!0),Object.values(a.edges).forEach(c=>c.particles.forEach(f=>f.animation?.cancel()))},a}var hn=new WeakMap,Es=["imports","solar","discharges","exports","charges"],zs=["#4F91C5","#D29A36","#246B50"],Ms=/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/;function Ls(e){let t={};for(let i of Es){let r=e[i]??[];if(!Array.isArray(r)||r.some(a=>typeof a!="string"||a.length>200||!Ms.test(a)))return null;t[i]=[...new Set(r)]}let n=Object.values(t).flat();return!n.length||n.length>16||new Set(n).size!==n.length?null:{groups:t,ids:n}}function Ns(e,t){if(!e||!t||e.ids.some(p=>!Number.isFinite(t.get(p))||t.get(p)<0))return null;let n=p=>e.groups[p].reduce((c,f)=>c+t.get(f),0),i=n("imports"),r=n("discharges"),a=i+n("solar")+r-n("exports")-n("charges");if(!(a>0)||!Number.isFinite(a))return null;let o=Math.min(i,a),s=Math.max(0,a-o),l=Math.min(r,s),u=Math.max(0,s-l);return{total:a,values:[o,u,l],selfSufficiency:100*s/a}}function Ps(e){let t=k("style");t.textContent=sa;let n=k("ha-card"),i=k("div","seb-bar"),r=k("div","seb-tooltip"),a=k("span","seb-empty");i.setAttribute("role","group"),r.setAttribute("role","tooltip"),r.id="seb-tooltip",a.textContent="—";let o=k("span","seb-alert");n.append(i,r,a,o),e.replaceChildren(t,n);let s={card:n,bar:i,tooltip:r,empty:a,alert:o,buttons:[],active:null,timer:null},l=()=>{r.hidden=!0,s.active=null};s.show=c=>{let f=s.buttons[c];if(!s.balance||f.hidden)return l();s.active=c,r.textContent=f.getAttribute("aria-label"),r.hidden=!1};for(let c=0;c<3;c++){let f=k("button","seb-segment"),m=k("span","seb-label");f.setAttribute("aria-describedby",r.id),f.append(m),i.append(f),f.addEventListener("pointerenter",g=>{g.pointerType!=="touch"&&s.show(c)}),f.addEventListener("pointerleave",g=>{g.pointerType!=="touch"&&e.activeElement!==f&&l()}),f.addEventListener("focus",()=>s.show(c)),f.addEventListener("blur",l),f.addEventListener("click",g=>{g.stopPropagation(),s.show(c)}),s.buttons.push(f)}let u=c=>{c.composedPath().includes(n)||l()},p=()=>{clearTimeout(s.timer),document.hidden||gn(s)};return document.addEventListener("pointerdown",u),document.addEventListener("visibilitychange",p),n.addEventListener("keydown",c=>{c.key==="Escape"&&l()}),s.dispose=()=>{s.disposed=!0,clearTimeout(s.timer),document.removeEventListener("pointerdown",u),document.removeEventListener("visibilitychange",p)},l(),s}function ca(e){let{hass:t,config:n,balance:i}=e,r=(t.locale?.language||t.language||"").startsWith("fr"),a=r?["Réseau","Solaire","Batterie"]:["Grid","Solar","Battery"];if(e.bar.setAttribute("aria-label",n.name||(r?"Répartition de la consommation maison":"House energy balance")),e.empty.hidden=!!i,e.bar.hidden=!i,!i){e.tooltip.hidden=!0,e.active=null;return}for(let[o,s]of i.values.entries()){let l=Lt(t,100*s/i.total,1)+" %",u=n.segments?.[o]||{},p=e.buttons[o];p.hidden=s<=0,p.style.flexGrow=String(100*s/i.total),p.style.setProperty("--seb-color",u.color||zs[o]),p.setAttribute("aria-label",(u.name||a[o])+" · "+Lt(t,s,1)+" "+(n.unit||"kWh")+" · "+l),p.firstElementChild.textContent=l}e.active!==null&&e.show(e.active)}function gn(e){clearTimeout(e.timer);let{hass:t,sources:n,config:i}=e,r=i.time_zone||t.config?.time_zone||"UTC",a=Date.now(),o;try{o=_e(a,r)}catch{o=null}let s=JSON.stringify([n?.groups,r,o,t.user?.id]),l=t.connection||t;if((e.key!==s||e.connection!==l)&&Object.assign(e,{key:s,connection:l,request:null,balance:null}),ca(e),!n||o===null||document.hidden||typeof t.callWS!="function")return;let u=Yt(t,n.ids,r,a);e.request!==u&&(e.request=u,u.then(p=>{if(!(e.disposed||e.request!==u||e.key!==s)){if(_e(Date.now(),r)!==o)return gn(e);e.balance=Ns(n,p),ca(e)}})),e.timer=setTimeout(()=>gn(e),6e4-a%6e4+10)}function mi(e,t,n){let i=hn.get(e);(!i||i.card.parentNode!==e)&&(fi(e),i=Ps(e),hn.set(e,i)),i.config=t,i.hass=n,i.sources=Ls(t);let r=[...new Set([t.entity,...i.sources?.ids??[],...Object.keys(t.alert_manager?.entities||{})].filter(Boolean))],a=de(n,t,r);i.alert.replaceChildren(...a?[a]:[]),xe(i.card,n,t,r),gn(i)}function fi(e){hn.get(e)?.dispose(),hn.delete(e)}var bn=new WeakMap,pa=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function Ts(e,t){if(typeof e!="string")return;if(pa.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function da(e,t,n,i,r){let a=n[i],o=Ts(a,r),s=o&&e.states?.[o],l=typeof a=="string"&&pa.test(a.trim()),u=t[i+"_unit"],p,c="";if(l){let f=F(s?.state),m=f===null?null:F(f*(F(t[i+"_scale"])??1));if(m!==null){let g=t[i+"_precision"]??e.entities?.[o]?.display_precision??s.attributes?.suggested_display_precision??s.attributes?.display_precision;p=Lt(e,m,g),c=String(u??s.attributes?.unit_of_measurement??"")}else{let g=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),x=(e.locale?.language||e.language||"").startsWith("fr");p=g?i==="primary"?"—":x?"Indisponible":"Unavailable":s.state}}else{let f=t[i];p=String((f&&typeof f=="object"?f.text:f)??"").trim(),p?c=String(u??""):i==="primary"&&(p="—")}return{entity:o,state:s,direct:l,value:p,unit:c}}function js(e,t,n,i,r){let a=t.flow_entity?e.states?.[t.flow_entity]:i.direct?i.state:void 0,o=F(a?.state),s=F(t.flow_scale)??(t.flow_entity?1:F(t.primary_scale)??1),l=o===null?null:F(o*s*(t.invert_flow===!0?-1:1)),u=String(t.flow_unit??(t.flow_entity?a?.attributes?.unit_of_measurement:t.primary_unit??i.state?.attributes?.unit_of_measurement)??"").trim(),p=Math.max(0,F(t.deadband??n.deadband)??0),c=t.animate===!1||l===null||Math.abs(l)<=p?0:Math.sign(l),f=(_,S)=>F(t.animation?.[_])??F(n.animation?.[_])??S,m=Mt(Math.floor(f("max_arrows",5)),1,12),g=Math.max(1,f("reference",1e4)),x=u==="kW"?1e3:u==="MW"?1e6:1,h=1+(m-1)*Math.min(1,Math.abs(l??0)*x/g),y=r===void 0||Math.abs(h-r)>.6?Math.round(h):r;return{direction:c,demand:Mt(y,1,m),speed:Math.max(1,f("speed",24))}}function hi(e,t,n,i,r,a){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:r[a+"tap_action"]??o,hold_action:r[a+"hold_action"]??o,double_tap_action:r[a+"double_tap_action"]??{action:"none"}};Q(e,t,n,i,s);let l=Object.values(s).some(u=>(u?.action??u)!=="none");return ee(e,"aria-disabled",!l),ee(e,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function ua(e,t,n,i){let r=n.alert_manager?.show_badge===!1?null:Dt(t,n,i),a=r?JSON.stringify([r.id,r.state,r.icon,r.color,r.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==a&&(e.badgeKey=a,e.badge?.remove(),e.badge=r&&de(t,n,i),e.badge&&e.iconBox.append(e.badge))}function ma(e,t,n,i=t){let r=bn.get(e);(!r||r.host.parentNode!==e)&&(yn(e),r=la(e),bn.set(e,r));let a=r.hass,o=r.config===t&&r.original===i&&a&&a.language===n.language&&a.locale===n.locale&&a.entities===n.entities&&a.user===n.user&&a.connection===n.connection;r.config=t,r.original=i,r.hass=n;let s=t.slots||{},l=x=>!!(s[x]&&s[x].enabled!==!1),u=(n.locale?.language||n.language||"").startsWith("fr"),p=l(1)||l(4),c=l(3)||l(6),f=p===c?50:p?75:25,m=Mt(F(t.height)??310,280,600),g=!r.drawn||f!==r.middlePosition||m!==r.height;r.middlePosition=f,r.height=m,r.host.style.setProperty("--sf-full-height",m+"px"),ee(r.host,"data-sf-rows",1+Number(p)+Number(c)),r.canvas.style.setProperty("--sf-middle-position",f+"%"),ee(r.canvas,"aria-label",t.name||(u?"Flux":"Flows"));for(let x of fn){let h=r.nodes[x],y=r.edges[x],_=s[x]||{},S=i.slots?.[x]||_,E=!l(x),L=E||[4,6].includes(x)&&!l(5);if((h.el.hidden!==E||y.hidden!==L)&&(g=!0),h.el.hidden=E,y.hidden=L,ee(y.group,"display",L?"none":"inline"),E){y.wasHidden=!0,r.updateMotion(y);continue}if(o&&h.sourceIds&&h.sourceIds.every((B,X)=>n.states?.[B]===h.sourceStates[X])){ua(h,n,t,h.sourceIds);continue}let C=da(n,_,S,"primary",t.entity),M=da(n,_,S,"secondary",t.entity),d=M.value+(M.unit?" "+M.unit:""),j=String(_.name??C.state?.attributes?.friendly_name??(u?"Emplacement ":"Slot ")+x),b=$(_.color,"var(--secondary-text-color, #676767)"),N=_.icon||C.state?.attributes?.icon||"mdi:flash",w=js(n,_,t,C,y.demand),A=y.wasHidden!==L||y.direction!==w.direction||y.speed!==w.speed||y.demand!==w.demand;Object.assign(y,w,{wasHidden:L}),h.el.style.getPropertyValue("--sf-color")!==b&&(h.el.style.setProperty("--sf-color",b),y.group.style.setProperty("--sf-color",b)),(h.number.textContent!==C.value||h.unit.textContent!==(C.unit?" "+C.unit:""))&&r.fitValues(x),x===4&&h.secondary.textContent!==d&&(g=!0),Nt(h.label,j),Nt(h.number,C.value),Nt(h.unit,C.unit?" "+C.unit:""),Nt(h.secondary,d),ee(h.secondary,"title",d),ee(h.icon,"icon",N),ee(y.group,"data-direction",w.direction),A&&r.updateMotion(y);let z=[...new Set([C.entity,M.entity,_.flow_entity].filter(Boolean))];h.sourceIds=z,h.sourceStates=z.map(B=>n.states?.[B]),ua(h,n,t,z),ee(h.el,"aria-label",[j,C.value+(C.unit?" "+C.unit:""),d].filter(Boolean).join(" · ")),ee(h.value,"aria-label",(u?"Ouvrir les détails":"Show details")+" · "+j),hi(h.el,n,e.host,C.entity,_,""),hi(h.value,n,e.host,C.entity,_,"primary_");let T=hi(h.secondary,n,e.host,M.entity,_,"secondary_");h.secondary.classList.toggle("sf-detail",!!d&&T),d||ee(h.secondary,"tabindex",-1)}xe(r.host,n,t,ce(i)),ee(r.junction,"display",[1,2,3,5].some(l)?"inline":"none"),g&&r.draw(),r.drawn=!0}function yn(e){bn.get(e)?.dispose(),bn.delete(e),fi(e)}var Pt=new Map;function jt(e,t){let n=JSON.stringify([e,t]);return Pt.has(n)||(Pt.size>=32&&Pt.clear(),Pt.set(n,new Intl.DateTimeFormat(e,t))),Pt.get(n)}function fa(e,t){let n=jt("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});return Object.fromEntries(n.formatToParts(e).filter(i=>i.type!=="literal").map(i=>[i.type,Number(i.value)]))}function xn(e,t,n){return _e(e,n,t)}var vn=(e,t)=>jt("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}).format(e),Tt=new Map;function ha(e,t){let n=vn(e,t),i=t+";"+n;return Tt.has(i)||(Tt.size>=8&&Tt.clear(),Tt.set(i,{today:n,tomorrow:vn(xn(e,1,t),t),cutoff:xn(e,0,t),first:xn(e,-7,t),last:xn(e,366,t)})),Tt.get(i)}var et=e=>["true","yes","on","1"].includes(String(e).trim().toLowerCase());function Is(e){if(!Array.isArray(e))throw Error("Invalid calendar response");let t=n=>Date.parse(typeof n=="string"?n:n?.dateTime);return e.map(n=>{let i=t(n.start),r=t(n.end);return{start:i,end:r,station:String(n.summary??"").trim().toLowerCase(),seconds:Math.round((r-i)/1e3),manual:["manual run","run once"].includes(String(n.description??"").trim().toLowerCase())}}).filter(n=>Number.isFinite(n.start)&&n.end>=n.start).sort((n,i)=>n.start-i.start)}var ga=new WeakMap;function ba(e,t){let n=e.connection??e,i=t.calendar||t.entity,r=t.logging_entity,a=t.logging_attribute||"logging_enabled",o=JSON.stringify([i,r,a]),s=ga.get(n);if(s||ga.set(n,s=new Map),s.has(o))return s.get(o);let l=new Set,u=new Map,p,c=0,f=!1,m=null,g,x,h=[],y={status:"loading",add(S){l.add(S),p??=setInterval(_,6e4)},remove(S){l.delete(S),!l.size&&(clearInterval(p),p=void 0,c++,s.get(o)===y&&s.delete(o))},read(S,E=Date.now()){let L=S.states?.[i];if(!L||["unavailable","unknown"].includes(L.state)){c++,f=!1,m=null,x=void 0,h=[],u.clear(),y.status=L?"unavailable":"missing";return}let C=S.config?.time_zone||"UTC",M=ha(E,C),d=et(S.states?.[r]?.attributes?.[a]),j=JSON.stringify([C,M.today,d]),b=E-m;if(g===j&&(f||m!==null&&b<(y.status==="error"?6e4:3e4)))return;let N=JSON.stringify([j,Object.keys(S.states).filter(z=>z===i||z.includes("opensprinkler")).sort().map(z=>[z,S.states[z]?.last_updated])]);if(y.status==="ready"&&x===N&&b<9e5)return;x=N,g=j,f=!0,m=E,y.status="loading";let w=++c,A=new URLSearchParams({start:new Date(M.first).toISOString(),end:new Date(M.last).toISOString()});Promise.resolve().then(()=>S.callApi("get","calendars/"+encodeURIComponent(i)+"?"+A)).then(z=>{w===c&&(h=Is(z),y.status="ready")}).catch(()=>{w===c&&(h=[],y.status="error")}).finally(()=>{w===c&&(f=!1,u.clear(),_())})},view(S,E,L,C){let M=[...new Set((Array.isArray(S)?S:[]).map(N=>String(N).trim().toLowerCase()).filter(Boolean))].sort(),d=ha(E,L),j=JSON.stringify([M,d.cutoff,C]);if(!u.has(j)){let N=h.filter(A=>M.includes(A.station)),w=C?N.filter(A=>A.start>=d.first&&A.end<=d.cutoff&&A.end-A.start>=6e4).reverse():[];u.size>=32&&u.clear(),u.set(j,{stationEvents:N,history:w})}let b=u.get(j);return{history:b.history,next:b.stationEvents.find(N=>N.start>=E),today:d.today,tomorrow:d.tomorrow}}};function _(){for(let S of[...l])S()}return s.set(o,y),y}function ya(e){let t=Math.floor(e/3600),n=[Math.floor(e/60)%60,e%60].map(i=>String(i).padStart(2,"0")).join(":");return t?String(t).padStart(2,"0")+":"+n:n}function gi(e,t,n,i){let r=fa(e,n).year===fa(t,n).year?{}:{year:"numeric"};return jt(i,{timeZone:n,day:"numeric",month:"short",...r}).format(e)}var tt=new WeakMap,wn={action:"more-info"},va=Vt+`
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
`;function me(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function bi(e){e.reader?.remove(e.refresh),e.reader=void 0}function It(e){let t=tt.get(e);if(t){tt.delete(e),bi(t),t.delegated&&Kt(e);for(let n of t.routeEvents??[])window.removeEventListener(n,t.refresh);Pe(t,!0)}}function wa(e,t){let n=tt.get(e);if(n&&n.kind===t)return n;It(e);let i=k("style");i.textContent=va;let r=k("ha-card","equipment "+t);return e.replaceChildren(i,r),n={kind:t,card:r,root:e},tt.set(e,n),n}function _a(e,t,n){let i=[...new Set([...ce(t),t.calendar,...[...Array.isArray(t.lights)?t.lights:[],...Array.isArray(t.scenes)?t.scenes:[]].map(a=>yi(a).entity)].filter(Boolean))];e.badge??=k("span","badge-slot",e.card);let r=de(n,t,i);e.badge.replaceChildren(...r?[r]:[]),xe(e.card,n,t,i)}function ka(e,t,n,i){let r=tt.get(e);if(r?.kind!==i&&(It(e),r={kind:i,delegated:!0,root:e},tt.set(e,r)),r.raw!==t){r.raw=t;let a=t.sub_buttons??t.sub_button,s=(Array.isArray(a)?a:[...a?.main??[],...a?.bottom??[]]).flatMap(l=>l?.buttons??[l]).map(yi);i==="weekdays"&&s.forEach((l,u)=>{s[u]={...l,show_icon:l.show_icon??!!l.entity}}),i==="animation"&&!s.length&&t.entity?.startsWith("switch.")&&s.push({entity:t.entity,type:"switch"}),i==="animation"&&(r.animations=s.map(l=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(l.css_class)?l.css_class:null),s.forEach((l,u)=>{r.animations[u]&&(s[u]={...l,type:"switch",tap_action:l.tap_action??{action:"none"}})})),r.compact={...t,controls:"none",sub_buttons:s,show_icon:i==="weekdays"?!1:t.show_icon,show_state:i==="weekdays"?!1:t.show_state}}if(i==="animation"&&t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(r.compact.state=Aa(n,t)),$t(e,r.compact,n),(!r.style?.isConnected||r.style.parentNode!==e)&&(r.style=k("style","",e),r.style.textContent=va),e.querySelector("ha-card")?.classList.add(i),i==="weekdays")for(let a of e.querySelectorAll(".subs .sub[data-pin-index]")){let o=r.compact.sub_buttons[Number(a.dataset.pinIndex)-1],s=n.states?.[o?.entity??t.entity]?.state;s==="on"||s==="off"?a.setAttribute("aria-pressed",String(s==="on")):a.removeAttribute("aria-pressed")}r.animations&&r.animations.forEach((a,o)=>{if(!a)return;let s=e.querySelector('[data-pin-index="'+(o+1)+'"]');s&&(s.setAttribute("aria-checked",String(a==="hue-animation-stop")),s.disabled=a==="hue-animation-disabled")})}function Sa(e,t){let n=e.available==null?!0:et(e.available),i=et(e.selected);if(e.status!=null)try{let r=typeof e.status=="string"?JSON.parse(e.status):e.status;n=et(r?.available),i=et(r?.selected)}catch{n=i=!1}return{available:n&&!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||String(e.entity).startsWith("scene.")),selected:i}}function Os(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function Fs(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function Aa(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return ke(e,n,i);let r=e.states?.[n],a=r?.attributes?.brightness;return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(r?.state)||!Number.isFinite(a)||a<=0?ke(e,n):e.formatEntityAttributeValue?.(r,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(a,255)/255)}function Ws(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function Ca(e,t,n){let i=k("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let r=t==="light"?ue("mdi:lightbulb"):null;r&&i.append(r);let a=k("span","name",i),o=t==="light"?k("span","state",i):null;return{button:i,name:a,state:o,icon:r,mode:t}}function Ea(e,t,n,i){let r=i.states?.[n.entity],{available:a,selected:o}=Sa(n,r),s=n.name??r?.attributes?.friendly_name??n.entity??"";q(e.name,s),e.button.disabled=!a,e.button.setAttribute("aria-label",s);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",Os(n.palette)),e.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:wn;else{e.state.hidden=n.show_state===!1,q(e.state,Aa(i,n));let u=r?.attributes?.rgb_color;e.icon.icon=n.icon||r?.attributes?.icon||"mdi:lightbulb",e.icon.style.color=r?.state==="on"&&Array.isArray(u)&&u.length===3&&u.every(p=>Number.isFinite(p)&&p>=0&&p<=255)?"rgb("+u.join(",")+")":"",e.button.setAttribute("aria-pressed",String(r?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:wn}Q(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function za(e,t){let n=k("div","brightness",e),i=k("button","preset-main",n),r=ue("mdi:lightbulb");k("span","icon",i).append(r);let a=k("span","name",i),o=k("output","",i),s=k("input","",n);s.type="range",s.min="0",s.max="100",s.step="1",s.dataset.pinIndex="1";let l={wrap:n,button:i,name:a,out:o,input:s,icon:r};return s.addEventListener("pointerdown",()=>{l.dragging=!0}),s.addEventListener("pointercancel",()=>{l.dragging=!1,_n(l,t,l.config,l.hass)}),s.addEventListener("input",()=>{s.style.setProperty("--brightness",s.value+"%"),q(o,s.value+" %")}),s.addEventListener("change",()=>{l.dragging=!1;let u=Ws(l.config.entity,s.value);!s.disabled&&u&&Se(l.hass,t,l.config.entity,u,s)===!1&&_n(l,t,l.config,l.hass)}),s.addEventListener("pointerup",()=>{l.dragging=!1}),s.addEventListener("blur",()=>{l.dragging=!1}),l}function _n(e,t,n,i){e.hass=i,e.config=n;let r=i.states?.[n.entity],a=Fs(r),{available:o}=Sa(n,r),s=r?.attributes?.supported_color_modes;e.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(u=>u==="onoff"||u==="unknown"),e.wrap.style.setProperty("--accent",$(n.color)),e.icon.icon=n.icon||r?.attributes?.icon||"mdi:lightbulb";let l=n.name??r?.attributes?.friendly_name??n.entity??"";q(e.name,l),e.dragging||(e.input.value=String(a??0),e.input.style.setProperty("--brightness",e.input.value+"%"),q(e.out,a==null?"—":a+" %")),e.input.setAttribute("aria-label",me(i,"Luminosité","Brightness")+" · "+l),Q(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??wn})}function yi(e){return typeof e=="string"?{entity:e}:e??{}}function Ds(e,t,n){let i=e.root.host;e.group||(e.group=k("div","group",e.card),e.cells=new Map),t.entity?(e.brightness??=za(e.group,i),e.group.prepend(e.brightness.wrap),_n(e.brightness,i,t,n)):e.brightness&&(e.brightness.wrap.remove(),e.brightness=void 0);let r=t.entity?1:0;for(let[a,o]of[["lights","light"],["scenes","scene"]]){let s=Array.isArray(t[a])?t[a].map(yi):[];e[a]||(e[a]=k("div","grid "+a,e.group));let l=e[a];l.hidden=!s.length,s.forEach((u,p)=>{let c=a+p,f=e.cells.get(c);f?f.button.dataset.pinIndex=String(++r):(f=Ca(l,o,++r),e.cells.set(c,f)),f.button.hidden=!we(n,u.visibility,u.entity),Ea(f,i,u,n)});for(let[u,p]of e.cells)u.startsWith(a)&&Number(u.slice(a.length))>=s.length&&(p.button.remove(),e.cells.delete(u))}}function Ma(e,t,n){let i=t.mode||"light";if(i==="animation"){ka(e,t,n,"animation");return}let r=wa(e,"hue-"+i),a=e.host;i==="brightness"?(r.control??=za(r.card,a),_n(r.control,a,t,n)):i==="popup"?Ds(r,t,n):(r.tile??=Ca(r.card,i==="scene"?"scene":"light"),Ea(r.tile,a,t,n)),_a(r,t,n)}function Rs(e,t){let n=e.root.host;return!t.popup||n.editMode||n.preview?!0:window.location.hash===t.popup}function qs(e,t){if(!!t.popup==!!e.routeEvents)return;let n=["hashchange","popstate","location-changed"];if(t.popup){for(let i of n)window.addEventListener(i,e.refresh);e.routeEvents=n}else{for(let i of e.routeEvents)window.removeEventListener(i,e.refresh);e.routeEvents=void 0}}function xa(e,t,n){return jt(n,{timeZone:t,hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(e)}function Bs(e,t,n,i,r){let a=Date.now(),o=i.config?.time_zone||"UTC",s=i.language??i.locale?.language??"fr",l=et(i.states?.[n.logging_entity]?.attributes?.[n.logging_attribute||"logging_enabled"]),{next:u,history:p,today:c,tomorrow:f}=r.view(n.stations,a,o,l),m=r.status,g=m==="ready";if(t==="history"){if(e.data!==p||e.locale!==s||e.tz!==o){e.table??=k("table","table-card",e.card),e.table.setAttribute("aria-label",me(i,"Historique des arrosages","Irrigation history"));let x=k("tbody");for(let h of p){let y=k("tr","",x);for(let _ of[gi(h.start,a,o,s),xa(h.start,o,s),h.manual?me(i,"Manuel / commande HA","Manual / HA command"):me(i,"Programme automatique","Scheduled program"),ya(h.seconds)])q(k("td","",y),_)}e.table.replaceChildren(x),e.data=p,e.locale=s,e.tz=o}}else{e.button||(e.button=k("button","preset-main frame",e.card),t==="next"&&(e.icon=ue("mdi:calendar-clock"),k("span","icon",e.button).append(e.icon)),e.title=k("span","name",e.button),e.reading=k("span","reading",e.button),e.sub=k("span","state",e.reading),e.value=k("strong","",e.reading));let x=n.calendar||n.entity;if(Q(e.button,i,e.root.host,x,{...n,tap_action:n.tap_action??(x?wn:{action:"none"})}),t==="next"){e.button.style.setProperty("--accent",$(n.color,g?"#29958a":"#818181")),q(e.title,me(i,"Prochain arrosage prévu","Next irrigation"));let h=g&&u?vn(u.start,o):null;q(e.sub,h===null?"":h===c?me(i,"Aujourd’hui","Today"):h===f?me(i,"Demain","Tomorrow"):gi(u.start,a,o,s)),q(e.value,g?u?xa(u.start,o,s):me(i,"Aucun prévu","None scheduled"):m==="loading"?me(i,"Chargement…","Loading…"):me(i,"Indisponible","Unavailable"))}else{let h=g?l?me(i,"Aucun arrosage sur les 7 derniers jours","No irrigation in the last 7 days"):me(i,"Journalisation désactivée","Logging disabled"):m==="loading"?me(i,"Chargement de l’historique…","Loading history…"):m==="missing"?me(i,"Calendrier introuvable","Calendar not found"):me(i,"Calendrier indisponible","Calendar unavailable"),y=g?l?me(i,"Les commandes manuelles apparaissent le lendemain","Manual commands appear the following day"):me(i,"Activer les logs dans OpenSprinkler","Enable logging in OpenSprinkler"):m==="loading"?me(i,"Lecture du calendrier","Reading calendar"):m==="missing"?x:me(i,"Historique temporairement indisponible","History temporarily unavailable");q(e.title,h),q(e.sub,y),q(e.value,"")}}Pe(e,t==="history"?g&&!!p.length:t==="empty"?!g||!p.length:!0),_a(e,n,i)}function xi(e,t,n){let i=t.role||"next";if(i==="weekdays"){ka(e,t,n,"weekdays");return}let r=wa(e,"irrigation-"+i);if(r.hass=n,r.config=t,r.refresh??=()=>{e.host.isConnected&&tt.get(e)===r&&xi(e,r.config,e.host.hass??r.hass)},qs(r,t),!Rs(r,t)){bi(r),Pe(r,!1);return}let a=ba(n,t);r.reader!==a&&(bi(r),r.reader=a,a.add(r.refresh)),r.reader.read(n),Bs(r,i,t,n,r.reader)}var La=Symbol("signature-reaction-dispatched"),vi=Symbol("signature-reaction-is-current"),Na=e=>/\{[\{%#]/.test(e);function Pa(e,t,n,i,r){let a=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),u=new Set,p=[],c=[],f=new Map,m=new Set,g=v=>{let I=Number(v);return Number.isFinite(I)&&I>0?Math.min(I,86400)*1e3:0},x=()=>a.location.pathname+a.location.search+a.location.hash,h=v=>v===!0||v===1||["true","on","yes","1"].includes(String(v).trim().toLowerCase()),y=v=>typeof v=="string"?v.trim()||null:Number.isFinite(v)?v:null,_=(v,I)=>!I||Object.entries(I).every(([H,V])=>V&&typeof V=="object"&&!Array.isArray(V)?_(v?.[H],V):JSON.stringify(v?.[H])===JSON.stringify(V)),S={capture:!0,passive:!0},E=!1,L,C=o.now(),M=!1,d,j,b=!1,N=v=>{let I=v.host,H=I.hass??v.hass,V=I._config??v.config;return I.isConnected&&!I.editMode&&!I.preview&&H?.connection===e&&H?.user?.id===t&&!!H?.user?.is_admin===v.admin&&V?.reactions===v.options},w=()=>{if(j&&N(j))return j;j=void 0;for(let v of u)if(N(v)){j=v;break}return j},A=()=>!E&&!M&&e.connected!==!1&&!!w(),z=(v,I)=>{v.warning!==I&&(v.warning=I,i.console.warn("Signature Reactions [règle "+v.number+"]: "+I))},T=v=>{if(v)try{Promise.resolve(v()).catch(()=>{})}catch{}},B=v=>{l(v.delayTimer),v.delayTimer=void 0,v.generation++;for(let I of[...m])I.entry===v&&I.cancel()},X=(v,I,H)=>{let V=f.get(v);V||(V={active:!0,callbacks:new Set([H])},f.set(v,V),Promise.resolve(e.subscribeMessage(ie=>{if(V.active&&!E)for(let ge of V.callbacks)ge(ie)},I)).then(ie=>{V.active?V.unsubscribe=ie:T(ie)}).catch(()=>{if(!(!V.active||E))for(let ie of p)ie.subscription===v&&z(ie,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),V.callbacks.add(H)},G=v=>{v.defaultPrevented||v.detail?.[La]?.()},K=(v,I,H)=>{let V=w();if(!A()||!V||!v?.action||v.action==="none"||v.action==="navigate"&&!le(v.navigation_path))return;let ie={action:"tap",config:{entity:V.config.entity,tap_action:v}},ge=x();ie[vi]=()=>A()&&N(V)&&x()===ge&&(!H||H()),I&&(ie[La]=I),V.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:ie}))},J=v=>typeof v=="string"?Na(v):v&&typeof v=="object"&&Object.values(v).some(J),ae=async(v,I,H,V)=>{if(!V)return I;let ie=!1,ge=v.data,Ne=async ve=>Array.isArray(ve)?Promise.all(ve.map(Ne)):ve&&typeof ve=="object"?Object.fromEntries(await Promise.all(Object.entries(ve).map(async([He,fe])=>[He,await Ne(fe)]))):typeof ve!="string"||!Na(ve)?ve:new Promise(He=>{let fe={active:!0,entry:v};m.add(fe);let yt=Re=>{fe.active&&(fe.active=!1,l(fe.timer),m.delete(fe),T(fe.unsubscribe),He(Re))};fe.cancel=()=>{ie=!0,yt(void 0)},fe.timer=s(fe.cancel,1e4),Promise.resolve(e.subscribeMessage(Re=>{Re?.error||!A()||H!==v.generation?fe.cancel():yt(Re?.result)},{type:"render_template",template:ve,variables:{event:{data:ge},user_id:t},report_errors:!0})).then(Re=>{fe.active?fe.unsubscribe=Re:T(Re)}).catch(fe.cancel)}),Ve=await Ne(I);return ie?(A()&&H===v.generation&&z(v,"paramètre Jinja invalide ou indisponible ; action annulée."),null):Ve},Ee=()=>{d&&(l(d.timer),d=null)},ne=()=>{for(let v of c)d&&(l(v.idleTimer),v.idleTimer=void 0),!v.idleTimer&&!v.idleFired&&!d&&!E&&(v.idleTimer=s(()=>{if(v.idleTimer=void 0,o.now()<C+v.idleAfter){ne();return}A()&&(v.idleFired=!0,b=!0,he(v,{}))},Math.max(0,C+v.idleAfter-o.now())))},se=()=>{let v=d;if(!(!v||!A())){if(Ee(),!v.expected||x()===v.expected){let I=v.entry.generation;K(v.action,void 0,()=>v.entry.generation===I)}C=o.now(),ne()}},le=v=>{if(typeof v!="string"||!v||!/^(\/|\?|#)/.test(v)||v.startsWith("//"))return null;try{let I=new URL(v,a.location.href);return I.origin===a.location.origin?I.pathname+I.search+I.hash:null}catch{return null}},te=async v=>{if(!A())return;let{rule:I}=v,H=v.generation,V=await ae(v,I.action,H,v.actionTemplate),ie=v.returnAfter||I.return_on_false,ge=ie&&(I.return_mode==="action"||!!I.return_action),Ne=ge?await ae(v,I.return_action,H,v.returnTemplate):null;if(!A()||H!==v.generation||!V||ge&&!Ne)return;let Ve=V.action==="navigate"?le(V.navigation_path):null;if(V.action==="navigate"&&!Ve){z(v,"destination interne invalide.");return}let ve=ie?d?.entry===v?d.origin:x():void 0,He=v.returnAfter,fe=()=>H===v.generation;if(!ie){K(V,void 0,fe),C=o.now(),ne();return}let yt=!1;K(V,()=>{if(yt||!A()||H!==v.generation)return;if(yt=!0,!Ve&&!ge){z(v,"le retour précédent nécessite une action de navigation.");return}let Re=ge?Ne:{action:"navigate",navigation_path:ve,navigation_replace:!0};Ee(),d={entry:v,origin:ve,expected:Ve,action:Re,deadline:He?o.now()+He:0},He&&(d.timer=s(se,He)),C=o.now(),ne()},fe)},he=(v,I)=>{if(!A())return;B(v),v.data=I;let H=v.generation,V=v.delay;V?v.delayTimer=s(()=>{v.generation===H&&te(v)},V):te(v)},We=(v,I)=>{if(I?.error){B(v),v.seeded=!1,v.initial=!1,z(v,"template invalide ; aucune action exécutée.");return}let H=v.onChange?y(I?.result):h(I?.result),V=H!==null&&H!==!1,ie=v.value,ge=v.seeded,Ne=v.initial!==!1;v.initial=!1,(V||!v.onChange)&&(v.value=H),v.seeded=!0,A()&&(V&&(ge?H!==ie:Ne&&v.rule.fire_on_load===!0)&&he(v,{}),V||(B(v),v.rule.return_on_false&&d?.entry===v&&se()))},P=()=>{A()&&d?.expected&&x()!==d.expected&&(Ee(),C=o.now(),ne())},R=v=>{if(!(v.isTrusted===!1||!A())&&(C=o.now(),b)){b=!1;for(let I of c)I.idleFired=!1;ne()}},U=()=>{M=!0;for(let v of p)v.seeded=!1,v.initial=!1,B(v)},Y=()=>{M=!1;for(let v of p)v.seeded=!1;d?.deadline&&(l(d.timer),d.timer=s(se,Math.max(0,d.deadline-o.now()))),C=o.now(),ne()},oe=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],Ae={add(v){l(L),u.add(v),Me&&v.host.addEventListener("hass-action",G),d?.deadline&&d.deadline<=o.now()&&(l(d.timer),d.timer=s(se,0)),d||ne()},remove(v,I){u.delete(v),Me&&v.host.removeEventListener("hass-action",G),j===v&&(j=void 0),u.size||(l(L),I?Ae.dispose():L=s(()=>Ae.dispose(),2e4))},dispose(){if(!E){E=!0,l(L),Ee();for(let v of p)B(v),l(v.idleTimer);for(let v of f.values())v.active=!1,T(v.unsubscribe);for(let v of[...m])v.cancel();if(c.length)for(let v of oe)a.removeEventListener(v,R,S);Me&&(a.removeEventListener("location-changed",P),a.removeEventListener("popstate",P),a.removeEventListener("hashchange",P)),e.removeEventListener?.("disconnected",U),e.removeEventListener?.("ready",Y);for(let v of u)v.host.removeEventListener("hass-action",G);u.clear(),j=void 0,r()}}};for(let v of n){let I=v.trigger==="idle"?g(v.seconds):0,H={rule:v,number:p.length+1,generation:0,seeded:!1,onChange:v.on_change===!0,delay:g(v.delay),returnAfter:g(v.return_after),idleAfter:I,actionTemplate:J(v.action),returnTemplate:J(v.return_action)};p.push(H),v.trigger==="idle"&&c.push(H)}let Me=p.some(v=>v.returnAfter||v.rule.return_on_false),De=!1;if(Ae.start=v=>{if(!(E||De)){if(v.hass.user?.id!==t){Ae.dispose();return}De=!0;for(let I of p)if(I.rule.trigger!=="idle"){if(I.rule.trigger==="template"){if(typeof I.rule.template!="string"||!I.rule.template.trim())continue;I.subscription="template:"+I.rule.template,X(I.subscription,{type:"render_template",template:I.rule.template,variables:{user_id:t},report_errors:!0},H=>We(I,H));continue}v.hass.user?.is_admin&&(I.subscription="event:"+I.rule.event_type,X(I.subscription,{type:"subscribe_events",event_type:I.rule.event_type},H=>{A()&&w()?.hass.user?.is_admin&&_(H?.data,I.rule.event_data)&&he(I,H.data||{})}))}}},c.length)for(let v of oe)a.addEventListener(v,R,S);return Me&&(a.addEventListener("location-changed",P),a.addEventListener("popstate",P),a.addEventListener("hashchange",P)),e.addEventListener?.("disconnected",U),e.addEventListener?.("ready",Y),Ae}var Ta=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:r=()=>{}})=>{let a=t.startsWith("fr"),o=a?"Code requis":"PIN required",s=a?"Code PIN":"PIN",l=a?"Valider":"Confirm",u=a?"Afficher le code":"Show PIN",p=document.createElement("dialog");p.className="signature-pin-dialog",p.setAttribute("aria-label",o),p.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(w=>'<button type="button" data-digit="'+w+'">'+w+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let c=p.querySelector("form"),f=p.querySelector("input"),m=p.querySelector(".signature-pin-error"),g=p.querySelector("[data-reveal]"),x=p.querySelector("[data-clear]"),h=[...p.querySelectorAll("[data-digit]")],y=p.querySelector('button[type="submit"]');p.querySelector("h2").textContent=o,f.setAttribute("aria-label",s),f.placeholder=s,p.querySelector("[data-close]").setAttribute("aria-label",a?"Annuler":"Cancel"),x.setAttribute("aria-label",a?"Effacer le code":"Clear PIN"),g.setAttribute("aria-label",u),y.setAttribute("aria-label",l),f.inputMode="none",f.readOnly=!0;let _=!1,S=!1,E=!1,L=()=>/^[0-9]+$/.test(f.value),C=()=>{f.disabled=g.disabled=_||S,h.forEach(w=>{w.disabled=_||S}),x.disabled=_||S||!f.value,y.disabled=_||S||!L()},M=()=>{f.type="password",g.setAttribute("aria-pressed","false"),g.setAttribute("aria-label",u)},d=()=>{E||(E=!0,f.value="",M(),p.open&&p.close(),p.remove(),r())},j=w=>{!_&&!S&&!E&&(f.value+=w,C(),f.focus())};h.forEach(w=>w.addEventListener("click",()=>j(w.dataset.digit))),x.addEventListener("click",()=>{f.value="",C(),f.focus()}),f.addEventListener("input",C),g.addEventListener("click",()=>{let w=f.type==="password";f.type=w?"text":"password",g.setAttribute("aria-pressed",String(w)),g.setAttribute("aria-label",w?a?"Masquer le code":"Hide PIN":u),f.focus()}),p.addEventListener("keydown",w=>{if(w.key==="Escape"){w.preventDefault(),w.stopPropagation(),d();return}_||S||w.ctrlKey||w.metaKey||w.altKey||(/^[0-9]$/.test(w.key)?(w.preventDefault(),j(w.key)):["Backspace","Delete"].includes(w.key)?(w.preventDefault(),f.value=w.key==="Delete"?"":f.value.slice(0,-1),C()):w.key==="Enter"&&w.target===f&&(w.preventDefault(),y.disabled||c.requestSubmit()))}),p.querySelector("[data-close]").addEventListener("click",d);let b=w=>{let{left:A,right:z,top:T,bottom:B}=p.getBoundingClientRect();return w.target===p&&(w.clientX<A||w.clientX>z||w.clientY<T||w.clientY>B)},N=!1;p.addEventListener("pointerdown",w=>{N=b(w)}),p.addEventListener("pointercancel",()=>{N=!1}),p.addEventListener("click",w=>{let A=N&&b(w);N=!1,A&&(w.preventDefault(),w.stopPropagation(),d())}),p.addEventListener("cancel",w=>{w.preventDefault(),d()}),p.addEventListener("close",d),c.addEventListener("submit",async w=>{if(w.preventDefault(),E||_||S||!L()||!c.reportValidity())return;if(!n()){f.value="",m.textContent=a?"Cette commande n’est plus disponible.":"This control is no longer available.",m.hidden=!1,S=!0,C();return}_=!0,m.hidden=!0;let A=f.value;f.value="",M(),C();try{let z=await i(A);if(E)return;z?(m.textContent=z,m.hidden=!1):d()}catch{if(E)return;m.textContent=a?"La commande a échoué. Réessayez.":"Action failed. Try again.",m.hidden=!1}finally{_=!1,E||(C(),f.focus())}}),C(),e.append(p);try{p.showModal(),f.focus()}catch{d()}return{dialog:p,dismiss:d}},wi=`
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
`;var Ot=new WeakMap,ja=["hass-action","hass-more-info"];function Ia(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function _i(e,t){let n=0,i=!0;for(let r=t;r;r=r.parentNode??r.host)if(!n&&r.dataset?.pinIndex&&(n=Number(r.dataset.pinIndex)||0),(r.hidden||r.disabled||r.getAttribute?.("aria-disabled")==="true")&&(i=!1),r===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var Vs=[...new Set([...wi.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function Hs(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let a of Vs)t.style.setProperty(a,n.getPropertyValue(a));let i=t.attachShadow({mode:"open"}),r=document.createElement("style");return r.textContent=wi,i.append(r),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function Us(e,t,n,i){let{host:r,options:a,user:o}=e,{index:s,available:l}=_i(r,t);if(!l)return;if(!Ia(a,o,s))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:u,wrapper:p}=Hs(r),c=e.hass.language||e.hass.locale?.language||"en",f=c.startsWith("fr"),m=a.code_hash??(/^[0-9]+$/.test(String(a.code??""))?mt(String(a.code)):null),g={};return e.pending=g,new Promise((x,h)=>{let y=()=>{let E=_i(r,t);return Ot.get(r)===e&&e.pending===g&&E.available&&E.index===s&&(!i||i())&&(!r.hass||r.hass.user?.id===o&&r.hass.connection===e.connection)};g.current=y;let S=Ta({root:u,lang:c,available:y,onDismiss:()=>{e.pending===g&&(e.pending=void 0),p.remove(),x()},onSubmit:E=>{if(typeof m!="string"||!/^[a-f0-9]{64}$/i.test(m))return f?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(mt(E)!==m.toLowerCase())return f?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!y())return f?"Commande expirée.":"Action expired.";try{x(n())}catch(L){h(L)}}});g.dismiss=S.dismiss})}function ki(e){let t=Ot.get(e);if(t){Ot.delete(e),t.pending?.dismiss();for(let n of ja)e.removeEventListener(n,t.intercept,!0)}}function Oa(e,t,n){let i=t.pin??t.signature_pin,r=Ot.get(e);if(r&&r.config===t&&r.user===n.user?.id&&r.connection===n.connection){r.hass=n;return}if(ki(e),!i||i.enabled===!1)return;let a=new WeakSet,o={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(a.delete(s))return;let l=s.composedPath()[0],{index:u}=_i(e,l);if(!Ia(i,o.user,u))return;s.preventDefault(),s.stopImmediatePropagation();let p=structuredClone(s.detail);if(p&&typeof p=="object")for(let c of Object.getOwnPropertySymbols(s.detail))p[c]=s.detail[c];Us(o,l,()=>{let c=new CustomEvent(s.type,{detail:p,bubbles:!0,composed:!0,cancelable:!0});a.add(c),l.dispatchEvent(c)},p?.[vi])},Ot.set(e,o);for(let s of ja)e.addEventListener(s,o.intercept,!0)}var kn=new WeakMap,Fa=new WeakMap,Wa=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function Si(e){return Array.isArray(e)?e.map(Si):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,Si(e[t])])):e}function $s(e,t,n){let i=new Map;for(let r of Array.isArray(e.rules)?e.rules:[]){if(!r||r.enabled===!1||!Wa(r.users,t)||r.trigger==="event"&&(!n||typeof r.event_type!="string"||!r.event_type.trim())||!["event","template","idle"].includes(r.trigger)||!r.action?.action||r.trigger==="template"&&(typeof r.template!="string"||!r.template.trim())||r.trigger==="idle"&&!(Number(r.seconds)>0&&Number.isFinite(Number(r.seconds))))continue;let{id:a,name:o,users:s,enabled:l,...u}=r;u.return_mode==="previous"&&delete u.return_action,(u.return_mode==="previous"||u.return_action)&&delete u.return_mode;let p=JSON.stringify(Si(u));i.has(p)||i.set(p,u)}return i}function Ai(e,t){let n=kn.get(e);n&&(kn.delete(e),n.session?.remove(n,t))}function Da(e){Ai(e,!1)}function Ra(e,t,n){let i=t?.reactions,r=n?.user?.id,a=!!n?.user?.is_admin,o=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!r||!o||!Wa(i.users,r)){Ai(e,!0);return}let s=kn.get(e);if(s&&s.connection===o&&s.user===r&&s.admin===a&&s.options===i){s.config=t,s.hass=n;return}let l=$s(i,r,a),u=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===r&&s.admin===a&&s.signature===u){Object.assign(s,{config:t,options:i,hass:n});return}Ai(e,!0);let p={host:e,hass:n,config:t,options:i,user:r,admin:a,connection:o,signature:u};if(kn.set(e,p),!l.size)return;let c=Fa.get(o);c||Fa.set(o,c=new Map);let f=JSON.stringify([r,u]),m=c.get(f);if(!m){let g=e.ownerDocument?.defaultView||window;m=Pa(o,r,[...l.values()],g,()=>{c.get(f)===m&&c.delete(f)}),c.set(f,m)}p.session=m,m.add(p),m.start(p)}var Ks={daily_history:Mi,compact:$t,square:Di,activities:Rn,room:pr,panel:mr,header:Xr,navigation:Yr,weather:ta,wind_rose:aa,flow:ma,energy_balance:mi,hue:Ma,irrigation:xi},Js={daily_history:zn,compact:Kt,activities:Zi,room:tn,panel:tn,header:ln,navigation:ln,weather:ea,wind_rose:ra,flow:yn,energy_balance:yn,hue:It,irrigation:It},Zs=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Gs(e){let t=["header","navigation"].includes(e.layout)?ui(e):void 0,n=new Set([...ce(e),...Wt(e,t)]),i=new Set,r=!1;function a(o){if(!(!o||typeof o!="object")){o.condition==="location"&&(r=!0),o.condition==="screen"&&typeof o.media_query=="string"&&i.add(o.media_query);for(let[s,l]of Object.entries(o))["pin","reactions","signature_pin","signature_reactions"].includes(s)||(Zs(l)?n.add(l):typeof l=="object"&&a(l))}}return a(e),{ids:[...n],queries:i,location:r}}var Ci=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static getConfigElement(){return document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){let r=[...n,...i,...Object.keys(t?.states??{})],a=r.find(o=>o.startsWith("sensor."))??r[0];return a?{layout:"compact",entity:a}:{layout:"activities",items:[]}}setConfig(t){hr(t),this._stop();let n=Gn(t);n!==this._layout&&this.shadowRoot.replaceChildren(),this._config=t,this._layout=n,this._fields=Xi(t),this._watch=Gs(t),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){return{square:2,room:2,panel:3,wind_rose:4,flow:5}[this._layout]??1}getGridOptions(){return gr(this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),Da(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],Js[this._layout]?.(this.shadowRoot),ki(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this._last,i=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r){if(this._stop(),this._connection=t.connection,this._templates=Yi(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()}),this._templateChanged=!0,!["activities","header","navigation"].includes(this._layout)){let o=()=>{this._dirty=!0,this._schedule()};this._listeners.push(Ei(this._config,t.connection,o))}if(this._layout!=="activities")for(let o of this._watch.queries){let s=matchMedia(o),l=()=>{this._dirty=!0,this._schedule()};s.addEventListener("change",l),this._listeners.push(()=>s.removeEventListener("change",l))}}if(Oa(this,this._config,t),Ra(this,this._config,t),!r&&!i&&n&&t.connection===n.connection&&t.language===n.language&&t.locale===n.locale&&t.themes===n.themes&&t.user===n.user&&t.entities===n.entities&&t.config===n.config&&t.localize===n.localize&&(!this._watch.location||t.states===n.states)&&this._watch.ids.every(o=>t.states[o]===n.states[o]))return;this._templateChanged&&(this._templateChanged=!1,this._renderConfig=this._fields.length?structuredClone(this._templates.config):this._config,this._fields.length&&In(this._config,this._renderConfig));let a=this._renderConfig.styles||"";a!==this._styles&&(this._styles=a,(a||this._sheet)&&(this._sheet??=new CSSStyleSheet,this._sheet.replaceSync(a),this.shadowRoot.adoptedStyleSheets=a?[this._sheet]:[])),this._last=t,Ks[this._layout](this.shadowRoot,this._renderConfig,t,this._config)}};customElements.get("signature-card")||customElements.define("signature-card",Ci);var qa=window.customCards??=[];qa.some(e=>e.type==="signature-card")||qa.push({type:"signature-card",name:"Signature",description:"Tiles, activities, dashboard navigation, weather and energy flows.",preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards"});
