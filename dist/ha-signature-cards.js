/*! Signature Cards v1.2.0 | GPL-3.0-only */
function _(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function q(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function $e(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var Pt=new Map,wn=36e5,Ia=24*wn;function Ae(e,t,n=0){let i=Pt.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},Pt.size>=32&&Pt.clear(),Pt.set(t,i));let r=l=>{let p=i.formatter.formatToParts(l),c=u=>Number(p.find(h=>h.type===u).value);return Date.UTC(c("year"),c("month")-1,c("day"))},a=r(e)+n*Ia;if(i.dates.has(a))return i.dates.get(a);let o=(a-36*wn)/1e3,s=(a+36*wn)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);r(l*1e3)<a?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(a,s*1e3),s*1e3}var mt=new WeakMap,Oa=`
:host{display:block;color:var(--primary-text-color)}
table{width:100%;border-spacing:0;font:inherit;font-size:13px;font-variant-numeric:tabular-nums}
caption{text-align:start;font-weight:600;font-size:14px}
.heading{display:flex;align-items:center;justify-content:space-between;min-height:34px}
th,td{padding:5px 6px;text-align:start}th:last-child,td:last-child{text-align:end}
button{color:inherit;background:var(--secondary-background-color);border:0;border-radius:50%;min-width:34px;min-height:34px;cursor:pointer}
[hidden]{display:none!important}.message{text-align:center!important}
`;async function Fa(e,t,n){let i=e.config?.time_zone||"UTC",r=Math.min(366,Math.max(1,Math.trunc(Number(t.days)||30))),a=Ae(n,i),o=Ae(n,i,1-r),s=m=>new Date(m).toISOString(),l={types:["change"]};t.units&&(l.units=t.units);let[p,c]=await Promise.all([o===a?{}:e.callWS({type:"recorder/statistics_during_period",statistic_ids:[t.entity],period:"day",start_time:s(o),end_time:s(a-1),...l}),e.callWS({type:"recorder/statistic_during_period",statistic_id:t.entity,fixed_period:{start_time:s(a),end_time:s(n)},...l})]),h=(p[t.entity]||[]).map(({start:m,change:g})=>({start:typeof m=="number"?m:Date.parse(m),change:g})).filter(m=>m.start>=o&&m.start<a);return h.push({start:a,change:c.change}),h.filter(m=>Number.isFinite(m.change)&&(!t.positive_only||m.change>0)).sort((m,g)=>g.start-m.start)}function Da(e){let t=_("style");t.textContent=Oa;let n=_("table","history"),i=_("caption","",n),r=_("div","heading",i),a=_("span","title",r),o=_("button","toggle",r),s=_("tr","",_("thead","",n)),l=_("th","",s),p=_("th","",s);l.scope=p.scope="col";let c=_("tbody","",n);e.replaceChildren(t,n);let u={root:e,expanded:!1};function h(){let{hass:g,config:y,rows:f}=u,x=g.locale?.language||g.language||"en",k=x.startsWith("fr");q(a,y.name||g.states?.[y.entity]?.attributes.friendly_name||y.entity),q(l,y.date_label||"Date"),q(p,y.value_label||(k?"Variation":"Change"));let A=Math.max(1,Math.trunc(+y.visible_rows||5));if(o.hidden=!f||f.length<=A,o.textContent=u.expanded?"⌃":"⌄",o.setAttribute("aria-expanded",String(u.expanded)),o.setAttribute("aria-label",u.expanded?k?"Replier":"Collapse":k?"Tout afficher":"Show all"),c.replaceChildren(),!f?.length){let N=_("td","message",_("tr","",c));N.colSpan=2,q(N,u.failed?k?"Historique indisponible":"History unavailable":f?k?"Aucun historique":"No history":k?"Chargement de l’historique…":"Loading history…");return}let z=new Intl.DateTimeFormat(x,{timeZone:g.config?.time_zone||"UTC",day:"numeric",month:"short",year:"numeric"}),M=new Intl.NumberFormat(x,{minimumFractionDigits:2,maximumFractionDigits:2}),S=y.unit??g.states?.[y.entity]?.attributes.unit_of_measurement??"";for(let N of u.expanded?f:f.slice(0,A)){let d=_("tr","",c);q(_("td","",d),z.format(N.start));let I=N.change>0&&N.change<.005?"<"+M.format(.01):M.format(N.change);q(_("td","",d),[I,S].filter(Boolean).join(" "))}}async function m(){if(clearTimeout(u.timer),!u.config||u.config.popup&&!e.host.preview&&!e.host.editMode&&location.hash!==u.config.popup||u.pending)return;let g=Date.now(),y=g-(u.lastRead||0),f=u.hass.states?.[u.config.entity]?.last_updated,x=u.failed?6e4:f!==u.stamp?3e4:3e5;if(y<x){u.timer=setTimeout(m,x-y);return}u.pending=!0,u.lastRead=g,u.stamp=f;try{u.rows=await Fa(u.hass,u.config,g),u.failed=!1}catch{u.rows=[],u.failed=!0}mt.get(e)===u&&(u.pending=!1,h(),m())}o.addEventListener("click",()=>{u.expanded=!u.expanded,h()});for(let g of["hashchange","location-changed","popstate"])window.addEventListener(g,m);return u.paint=h,u.refresh=m,u.dispose=()=>{clearTimeout(u.timer);for(let g of["hashchange","location-changed","popstate"])window.removeEventListener(g,m)},mt.set(e,u),u}function _n(e){mt.get(e)?.dispose(),mt.delete(e)}function vi(e,t,n){let i=mt.get(e);(!i||i.config!==t)&&(_n(e),i=Da(e)),i.config=t,i.hass=n,i.paint(),i.refresh()}var wi={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function Z(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(wi,i)?`var(--${i}-color, ${wi[i]})`:globalThis.CSS?.supports("color",n)?n:t}function F(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Wa(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,r=>r+r).join("")),t.match(/../g).map(r=>Number.parseInt(r,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(r=>r<=255)?i.map(Math.round):null}function Ra(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=[];for(let o of e.values){let s=F(o?.value),l=Wa(o?.color);s!==null&&l&&n.push({at:s,rgb:l})}if(!n.length)return null;n.sort((o,s)=>o.at-s.at);let i=F(t);if(i===null)return"var(--secondary-text-color, #888)";let r=o=>`rgb(${o.join(", ")})`,a=n[0];for(let o of n.slice(1)){if(i<=o.at){if(e.transition==="hard"||i<=a.at)return r(a.rgb);let s=(i-a.at)/(o.at-a.at);return r(a.rgb.map((l,p)=>Math.round(l+s*(o.rgb[p]-l))))}a=o}return r(a.rgb)}function Ce(e,t,n,i){let r=n.states?.[i],a=t.color_thresholds,o=n.states?.[a?.entity||i],s=a?.attribute?o?.attributes?.[a.attribute]:o?.state,l=Ra(a,s),p=Z(t.color),c=l||Z(t.background||t.color);e.style.color=l||Z(t.icon_color,p),e.style.backgroundColor=l&&a.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${c} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let u=!r||["unknown","unavailable"].includes(r.state),h=F(t.icon_opacity);i&&u&&(h=F(t.icon_opacity_unavailable)??h),e.style.opacity=h===null?"":String(Math.max(0,Math.min(1,h)));let m=Z(t.icon_border_color,"");e.style.boxShadow=m?`inset 0 0 0 2px ${m}`:""}var qa=/^[a-z0-9_]+\.[a-z0-9_]+$/,Ba=/^(entity|entity_id|entities|entity_ids|primary|secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,Va={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},Ha={active:"mdi:exclamation",pending:"mdi:clock-outline"},Ua={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},An="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",Cn=new WeakMap,_i=new WeakMap,kn=new WeakMap;function zn(e){return typeof e=="string"&&qa.test(e)}function se(e){if(!e||typeof e!="object")return[];let t=Cn.get(e);if(t)return t;let n=new Set;function i(a){zn(a)&&n.add(a)}function r(a,o){if(typeof a=="string"){if(Ba.test(o)&&i(a),/\{[\{%]|\$\{/.test(a)){for(let s of a.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of a.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(a))for(let s of a)r(s,o);else if(a&&typeof a=="object")for(let[s,l]of Object.entries(a))if(s==="alert_manager")for(let p of Object.keys(l?.entities||{}))i(p);else["cards","card","pin","signature_pin","reactions","signature_reactions"].includes(s)||r(l,s)}return i(e.entity),r(e,""),t=Object.freeze([...n]),Cn.set(e,t),t}function En(e,t){let n=e?.sensors?.[t];return zn(n)?n:Va[t]}function ft(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function Tt(e,t){let n=e?.alert_manager,i=t??(e?.layout==="activities"&&Array.isArray(e.items)?e.items:void 0),r=i?i.map(o=>ft(n,o?.alert_manager)):[];(!i||e.layout==="header")&&r.push(n);let a=new Set;for(let o of r)o!==!1&&(a.add(En(o,"active")),a.add(En(o,"pending")));return[...a]}var ki={records:new Map,truncated:!1};function $a(e,t,n){let i=t.states?.[n],r=e.get(n);if(!i)return e.delete(n),ki;if(r?.source===i)return r.index;let a=Number(i.state);if(!Number.isInteger(a)||a<=0)return e.delete(n),ki;let o=i.attributes?.alerts_revision;if(o!=null&&r?.revision===o&&r.count===a&&r.source.last_changed===i.last_changed)return r.source=i,r.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let u of l){if(typeof u?.id!="string"||!zn(u.entity_id))continue;let[h,m]=u.id.split(":");if(!h||!m)continue;let g=h==="rule"?null:h,y={id:u.id,pack:g,rule:g?null:m},f=s.get(u.entity_id);f?f.push(y):s.set(u.entity_id,[y])}let p=Number(i.attributes?.alerts_omitted)>0,c={records:s,truncated:p};return e.set(n,{source:i,revision:o,count:a,index:c}),c}function Sn(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function Ka(e,t,n,i){let r=Sn(n?.entities,t);if(r?.exclude===!0)return null;let a=null;for(let l of e){if(Array.isArray(r?.exclude)&&r.exclude.includes(l.pack??l.rule))continue;let p,c;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(r?.packs||{},l.pack))continue;p=Sn(n?.packs,l.pack),c=Sn(r?.packs,l.pack)}let u=[c,r,p,n];i==="pending"&&u.find(h=>h?.ignore_pending!=null)?.ignore_pending===!0||(!a||l.id<a.record.id)&&(a={record:l,policies:u})}if(!a)return null;let o=Ua[i],s=Ha[i];for(let l of a.policies.reverse()){o=Z(l?.colors?.[i],o);let p=l?.icons?.[i];typeof p=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(p)&&(s=p)}return{id:a.record.id,entity:t,state:i,icon:s,color:o}}function jt(e,t,n=se(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let r=e.connection||e,a=_i.get(r);a||_i.set(r,a=new Map);let o=!1;for(let s of["active","pending"]){let l=$a(a,e,En(i,s));o||=l.truncated;for(let p of n){let c=l.records.get(p);if(!c)continue;let u=Ka(c,p,i,s);if(u)return{...u,truncated:o}}}return null}function le(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=jt(e,t,n);if(!i)return null;let r=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),a=i.state==="active"?r?"Alerte active":"Active alert":r?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",a),o.title=i.truncated?a+(r?" · Liste des alertes partielle":" · Partial alert list"):a,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${An})`,o.style.boxShadow=`0 0 0 2px ${An}`,o.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function xe(e,t,n,i){let r=n?.alert_manager?.color_card===!0?jt(t,n,i):null,a=kn.get(e);if(!r){a&&e.style.backgroundColor===a.applied&&(e.style.backgroundColor=a.original),kn.delete(e);return}let o=a&&e.style.backgroundColor===a.applied?a.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${r.color} 16%, ${An})`,kn.set(e,{original:o,applied:e.style.backgroundColor})}function Mn(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(Cn.set(t,Object.freeze([...new Set([...se(e),...se(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>Mn(n,t.items?.[i])))}function Ee(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let r=i.attributes[n];return r==null?"—":e.formatEntityAttributeValue?.(i,n)??String(r)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(r=>r!=null&&r!=="").join(" ")}function de(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function It(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function Si(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return de(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let r=document.createElement("ha-state-icon");return r.hass=e,r.stateObj=i,r.setAttribute("aria-hidden","true"),r}function Ne(e,t,n={}){let i=n.illustration||n.image,r=typeof i=="object"&&i?i:{image:i},a=e?.themes?.darkMode,o=a==null?null:a?r.image_dark:r.image_light,s=e?.states?.[t]?.attributes.entity_picture,l=r.media_artwork===!0&&It(s),p=l||It(o)||It(r.image)||!i&&!n.icon&&It(s);if(!p)return Si(e,t,n);let c=Math.min(16,Math.max(1,Math.trunc(Number(r.columns))||1)),u=Math.min(16,Math.max(1,Math.trunc(Number(r.rows))||1)),h=a?r.index_dark??r.index:r.index,m=Number(h??0),g=!l&&(c>1||u>1);if(g&&(!Number.isInteger(m)||m<0||m>=u*c||h==="")){let x=document.createElement("span");return x.dataset.artwork="empty",x.setAttribute("aria-hidden","true"),x}let y=document.createElement("img");y.alt="",y.draggable=!1,y.decoding="async";let f=document.createElement("span");if(f.dataset.artwork=g?"atlas":"image",f.setAttribute("aria-hidden","true"),f.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",y.addEventListener("error",()=>f.replaceChildren(Si(e,t,n)),{once:!0}),g){let x=(k,A)=>A===1?0:Math.max(-50,Math.min(50,Number(k)||0));y.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(y.style,{width:c*100+"%",height:u*100+"%",left:-(m%c*100+x(a?r.offset_x_dark??r.offset_x:r.offset_x,c))+"%",top:-(Math.floor(m/c)*100+x(a?r.offset_y_dark??r.offset_y:r.offset_y,u))+"%"})}else y.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return y.src=p,f.append(y),f}function ge(e,t,n,i={action:"more-info"},r){let a=typeof i=="string"?{action:i}:i;return!a||a.action==="none"?void 0:(r?.getRootNode?.().host===t?r:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:a},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var Ln=new WeakMap;function Q(e,t,n,i,r={}){let a=Ln.get(e);if(a){Object.assign(a,{hass:t,host:n,entityId:i,config:r});return}let o={hass:t,host:n,entityId:i,config:r};Ln.set(e,o);let s,l,p,c=!1,u=!1,h=f=>{let x=o.config[f+"_action"];return x&&x!=="none"&&x.action!=="none"},m=f=>{e.isConnected&&ge(o.hass,o.host,o.entityId,o.config[f+"_action"],e)},g=f=>{for(let x of f.composedPath()){if(x===e)break;if(x?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||Ln.has(x))return!0}return!1},y=()=>{clearTimeout(s),p=null};e.addEventListener("pointerdown",f=>{g(f)||f.button!==0||f.isPrimary===!1||(y(),u=c=!1,p=[f.clientX,f.clientY],h("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,c=!0,m("hold")},500)))}),e.addEventListener("pointermove",f=>{p&&Math.hypot(f.clientX-p[0],f.clientY-p[1])>8&&(u=!0,y())});for(let f of["pointercancel","pointerleave"])e.addEventListener(f,()=>{p&&(u=!0),y()});e.addEventListener("pointerup",y),e.addEventListener("contextmenu",f=>{!g(f)&&h("hold")&&f.preventDefault()}),e.addEventListener("click",f=>{if(!g(f)){if(f.stopPropagation(),c||u){c=u=!1;return}if(!h("double_tap")||f.detail===0){m("tap");return}l!=null?(clearTimeout(l),l=null,m("double_tap")):l=setTimeout(()=>{l=null,m("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",f=>{!g(f)&&!f.repeat&&(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),f.stopPropagation(),m("tap"))}))}function Ot(e){let t=_("select","sub selector"),n,i,r;t.addEventListener("change",()=>{if(!n||t.disabled)return;let{hass:o,id:s,domain:l,media:p}=n,c=t.value;t.value=r,ge(o,e,s,{action:"perform-action",perform_action:l+(p?".select_source":".select_option"),target:{entity_id:s},data:p?{source:c}:{option:c}},t)});function a(o,s,l,p=!1){let c=s?.split(".")[0],u=c==="media_player";n={hass:o,id:s,domain:c,media:u};let h=o.states?.[s],m=h?.attributes?.[u?"source_list":"options"]||[],g=JSON.stringify(m);g!==i&&(t.replaceChildren(...m.map(y=>new Option(y,y))),i=g),r=(u?h?.attributes.source:h?.state)??"",t.value=r,t.disabled=p||!m.length||!["select","input_select","media_player"].includes(c)||["unknown","unavailable"].includes(h?.state),t.setAttribute("aria-label",l||h?.attributes?.friendly_name||s)}return{el:t,update:a}}var Ja=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function Te(e,t,n){let i=e.states?.[t],r=n?i?.attributes?.[n]:i?.state,a=F(r)!==null,o=String(Ee(e,t,n)??"—"),s=a&&!n?String(i?.attributes?.unit_of_measurement??""):"",l=s&&o.endsWith(s)?o.slice(0,-s.length).trimEnd():o,p=s&&!o.endsWith(s)?`${o} ${s}`:o;return{value:l,unit:s,text:p,numeric:a}}function je(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let a=String(t);return Ja.test(a)?{text:Te(e,a).text,entity:a}:{text:a}}let i=t.entity||n,r=t.text==null?Te(e,i,t.attribute).text:String(t.text);return t.name&&(r=`${t.name} · ${r}`),{text:`${t.prefix??""}${r}${t.suffix??""}`,entity:i}}var Za=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),Ga={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Ft(e){let t=e.entity?.split(".")[0],n=Ga[t]||(Za.has(t)?"toggle":"none");return e.controls===!1||e.controls==="none"?"none":!e.controls||["auto","native"].includes(e.controls)||e.controls===n?n:"none"}function Xa(e,t=!1,n="°C"){let i=e?.attributes||{};if(t&&!Ai(e))return null;let r=F(t?i.temperature:e?.state),a=F(t?i.min_temp:i.min),o=F(t?i.max_temp:i.max),s=F(t?i.target_temp_step??(n==="°F"?1:.5):i.step);if([r,a,o,s].includes(null)||s<=0||a>o||["unavailable","unknown"].includes(e?.state))return null;let l=p=>Math.min(o,Math.max(a,Number((r+p*s).toFixed(10))));return{value:r,down:l(-1),up:l(1)}}function Ai(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function ht(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function Ke(e,t){e.setAttribute("aria-label",t),e.title=t}function Nn(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function Ie(e,t){return!!((e?.attributes?.supported_features||0)&t)}function Dt(e,t,n){let i=t.entity,r=i?.split(".")[0],a=Ft(t),o=[],s,l,p,c,u,h=()=>ge(s,n,i,{action:"more-info"}),m=(f,x={})=>ge(s,n,i,{action:"perform-action",perform_action:`${r}.${f}`,target:{entity_id:i},data:x}),g=f=>{s=f,l=s.states?.[i],p=!l||["unknown","unavailable"].includes(l.state);for(let x of o)x();e.hidden=![...e.children].some(x=>!x.hidden)};function y(f,x,k,A,z,M){let S=Nn(e);return S.append(de(f)),S.addEventListener("click",A),o.push(()=>{Ke(S,ht(s,x,k)),S.hidden=M?!M():!1,S.disabled=p||(z?!z():!1)}),S}if(a==="toggle"){let f=Nn(e,"switch");f.setAttribute("role","switch"),f.addEventListener("click",()=>ge(s,n,i,{action:"toggle"})),o.push(()=>{Ke(f,l?.attributes?.friendly_name||t.name||i),f.setAttribute("aria-checked",String(l?.state==="on")),f.disabled=p})}else if(["number","climate"].includes(a)){let k=function(M){if(c||!u||u[M]===u.value)return;c={before:u.value,timer:setTimeout(()=>{c=void 0,g(s)},5e3)};let S=u[M];g(s),m(f?"set_temperature":"set_value",f?{temperature:S}:{value:S})},f=a==="climate",x=()=>f?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{u=Xa(l,f,x()),c&&c.before!==u?.value&&(clearTimeout(c.timer),c=void 0)});let A=()=>!f||Ai(l);y("mdi:minus","Diminuer","Decrease",()=>k("down"),()=>u&&u.down!==u.value&&!c,A);let z=Nn(e);z.addEventListener("click",h),o.push(()=>{z.hidden=!A();let M=u?.value;z.textContent=M==null?"—":`${new Intl.NumberFormat(s.locale?.language||s.language,{maximumFractionDigits:10}).format(M)}${x()?` ${x()}`:""}`,Ke(z,`${ht(s,"Détails","Details")} · ${z.textContent}`)}),y("mdi:plus","Augmenter","Increase",()=>k("up"),()=>u&&u.up!==u.value&&!c,A)}else if(a==="cover"){let x=function(k){if(l?.attributes?.assumed_state)return!0;let A=F(l?.attributes?.current_position);return k?l?.state!=="opening"&&(A===null?l?.state!=="open":A<100):l?.state!=="closing"&&(A===null?l?.state!=="closed":A>0)},f=k=>Ie(l,k);y("mdi:chevron-up","Ouvrir","Open",()=>m("open_cover"),()=>x(!0),()=>f(1)),y("mdi:stop","Arrêter","Stop",()=>m("stop_cover"),null,()=>f(8)),y("mdi:chevron-down","Fermer","Close",()=>m("close_cover"),()=>x(!1),()=>f(2))}else if(a==="media"){let f=()=>l?.state==="playing",x=()=>["off","standby"].includes(l?.state),k=t.hide||{},A=()=>x()?"turn_on":"turn_off";y("mdi:power","Marche / arrêt","Power",()=>m(A()),null,()=>!k.power_button&&Ie(l,x()?128:256)),y("mdi:skip-previous","Précédent","Previous",()=>m("media_previous_track"),()=>!x(),()=>!k.previous_button&&Ie(l,16)),y("mdi:skip-next","Suivant","Next",()=>m("media_next_track"),()=>!x(),()=>!k.next_button&&Ie(l,32));let z=()=>f()?Ie(l,1)?"media_pause":"media_stop":"media_play",M=y("mdi:play","Lecture","Play",()=>m(z()),()=>!x(),()=>!k.play_pause_button&&Ie(l,f()?4097:16384));o.push(()=>{let I=z(),b={media_pause:"pause",media_stop:"stop",media_play:"play"}[I];M.firstChild.icon=`mdi:${b}`;let L=I==="media_stop"?ht(s,"Arrêter","Stop"):f()?"Pause":ht(s,"Lecture","Play");Ke(M,L)});let S=y("mdi:volume-high","Couper le son","Mute",()=>m("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!x(),()=>!k.volume_button&&Ie(l,8));o.push(()=>{let I=l?.attributes?.is_volume_muted===!0;S.firstChild.icon=I?"mdi:volume-off":"mdi:volume-high",S.setAttribute("aria-pressed",String(I)),I&&Ke(S,ht(s,"Rétablir le son","Unmute"))});let N=()=>!k.volume_button&&Ie(l,1024)&&!Ie(l,4);y("mdi:volume-minus","Baisser le volume","Volume down",()=>m("volume_down"),()=>!x(),N),y("mdi:volume-plus","Monter le volume","Volume up",()=>m("volume_up"),()=>!x(),N);let d=document.createElement("input");d.type="range",d.min="0",d.max="100",d.step="1",e.append(d),d.addEventListener("change",()=>{m("volume_set",{volume_level:Number(d.value)/100})===!1&&(d.value=String(Math.round((F(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let I=F(l?.attributes?.volume_level);d.hidden=k.volume_button===!0||!Ie(l,4),d.disabled=p||x()||I===null,d.matches(":active")||(d.value=String(Math.round((I??0)*100))),Ke(d,"Volume"),d.setAttribute("aria-valuetext",`${d.value} %`)})}else if(a==="select"){let f=document.createElement("select");e.append(f),f.addEventListener("change",()=>{m("select_option",{option:f.value})===!1&&(f.value=l?.state??"")});let x;o.push(()=>{let k=l?.attributes?.options||[],A=JSON.stringify(k);A!==x&&(f.replaceChildren(...k.map(z=>new Option(z,z))),x=A),Ke(f,t.name||l?.attributes?.friendly_name||i),f.value=l?.state??"",f.disabled=p||!k.length})}return{update:g,dispose(){clearTimeout(c?.timer)}}}function Ci(e,t,n){let{entity:i,min:r,max:a,step:o=1,end_value:s,unit:l=""}=t,p=_("div","range",e),c=_("output","range-value",p),u=_("input","range-input",p),h=_("span","range-error",p);h.hidden=!0,h.setAttribute("role","alert"),u.type="range",u.min=r,u.max=s==null?a:a+o,u.step=o;let m,g,y=!1,f;function x(z){let M=z==null?"—":z===s?s:[z,l].filter(S=>S!=="").join(" ");p.style.setProperty("--range-fill",(Number(u.value)-r)/(Number(u.max)-r)*100+"%"),q(c,M),u.setAttribute("aria-valuetext",M)}let k=()=>s!=null&&Number(u.value)>a?s:u.value;function A(z){m=z;let M=m.states?.[i],S=M?.state;if(g!==void 0&&S===g&&(clearTimeout(f),g=void 0),u.disabled=!M||["unknown","unavailable"].includes(S)||g!==void 0,u.setAttribute("aria-label",t.label||M?.attributes?.friendly_name||i),g!==void 0||y)return;let N=S!=null&&S!==""&&Number.isFinite(Number(S));u.value=s!=null&&S===s?u.max:N?Math.min(Number(S),a):r,x(s!=null&&S===s||N?S:null)}u.addEventListener("input",()=>{y=!0,h.hidden=!0,x(k())});for(let z of["blur","pointercancel"])u.addEventListener(z,()=>{y=!1,A(m)});return u.addEventListener("change",()=>{y=!1;let z=k();if(z===m.states[i]?.state){A(m);return}let M=i.split(".")[0];if(ge(m,n,i,{action:"perform-action",perform_action:M+".set_value",target:{entity_id:i},data:{value:M==="input_text"?z:Number(z)}},u)===!1){A(m);return}g=z,u.disabled=!0,f=setTimeout(()=>{g=void 0,q(h,(m.language||"").startsWith("fr")?"Valeur non confirmée.":"Value not confirmed."),h.hidden=!1,A(m)},8e3)}),{update:A,dispose(){clearTimeout(f)}}}var Wt=`
:host { display:block; min-width:0; container-type:inline-size; }
* { box-sizing:border-box; }
[hidden] { display:none !important; }
ha-card {
  --radius:var(--signature-card-border-radius,22px);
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
ha-card.tinted { background:color-mix(in srgb,var(--accent) 16%,var(--surface)); }
.gauge { position:absolute; inset:0; border-radius:inherit; overflow:hidden; pointer-events:none; z-index:-1; }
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
.main { position:absolute; inset:0; width:100%; border-radius:inherit; z-index:0; }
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
.secondary.multiline { white-space:normal; }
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
.control,.sub,select { display:inline-flex; align-items:center; justify-content:center; gap:4px; min-width:36px; min-height:36px; max-width:100%; border:0; background:var(--command); border-radius:var(--pill); padding-inline:6px; }
.control ha-icon,.sub ha-icon { --mdc-icon-size:18px; }
.sub { white-space:nowrap; overflow:hidden; }
.sub.flat { background:transparent; padding-inline:var(--flat-padding,4px); }
.switch { width:52px; min-width:52px; height:34px; background:transparent; display:grid; place-items:center; }
.switch::before,.switch::after { content:''; grid-area:1/1; }
.switch::before { width:48px; height:28px; border-radius:20px; background:color-mix(in srgb,currentColor 24%,var(--surface)); }
.switch::after { background:var(--signature-switch-thumb-color,#fff); height:22px; width:22px; border-radius:50%; transform:translateX(-10px); box-shadow:0 1px 3px #0003; }
.switch[aria-checked=true]::before { background:var(--accent); }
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
input[type=range] { width:clamp(50px,15vw,80px); margin:0; accent-color:var(--accent); }
.mode-badge { position:absolute; z-index:2; inset-inline-start:-4px; bottom:-4px; width:14px; height:14px; background:var(--surface); color:var(--primary-text-color); border:1px solid currentColor; border-radius:50%; font-size:10px; font-weight:700; pointer-events:auto; }
.mode-badge::after { content:''; position:absolute; inset:-15px; border-radius:50%; }
`;function Ya(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let r=typeof i=="string"&&e.states?.[i];return r?[i,r.state]:[i]})}function Pn(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var Qa=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function gt(e){return typeof e?.condition=="string"&&(!Qa.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function Rt(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:c,...u}=e;return c.length&&(u.weekday=c),u}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:r,...a}=e,o=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+r,p=c=>({...a,entity_id:c,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(p)}:p(o)}function eo(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function to(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function Ei(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let r=t.condition??"state";if(gt(t))return i?.(t);if(["and","or","not"].includes(r)){if(!Array.isArray(t.conditions))return;let o=t.conditions.filter(l=>l?.enabled!==!1).map(l=>Ei(e,l,n,i));if(r==="and")return eo(o);let s=to(o);return r==="not"&&s!==void 0?!s:s}if(r==="view_columns")return!0;if(r==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(r==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(r==="location"){let o=e.user?.id,s=o&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(t.locations)&&t.locations.includes(s.state)}let a=t.entity??t.entity_id??n;if(r==="state"){if(typeof a!="string")return;let o=e.states?.[a],s=o&&t.attribute?o.attributes?.[t.attribute]:o?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=Ya(e,t.state??t.state_not).some(p=>s!=null&&p!=null&&String(s)===String(p));return t.state!=null?l:!l}if(r==="numeric_state"){if(t.above==null&&t.below==null)return;let o=t.below==null?1/0:Pn(e,t.below),s=t.above==null?-1/0:Pn(e,t.above);return(Array.isArray(a)?a:[a]).some(l=>{let p=e.states?.[l],c=Pn(e,t.attribute?p?.attributes?.[t.attribute]:p?.state);return Number.isFinite(c)&&c>s&&c<o})}}function _e(e,t,n,i){return t==null?!0:Array.isArray(t)&&t.every(r=>Ei(e,r,n,i)===!0)}var Bt=new WeakMap,qt={action:"more-info"},zi={action:"none"},no=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function io(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let a={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:a||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&no.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function ro(e,t){let{fill:n,entity:i}=t;if(!n||n.enabled===!1||!["none","toggle"].includes(Ft(t)))return null;let r=e.states?.[i],a=F(r?.state),o=n.reference_entity&&e.states?.[n.reference_entity],s=F(n.reference_entity?o?.state:n.max);return n.reference_entity&&(r?.attributes?.unit_of_measurement??"")!==(o?.attributes?.unit_of_measurement??"")||a===null||s===null||s<=0?null:Math.min(100,Math.max(0,a/s*100))}function ao(e,t,n){if(!n||!t.includes("**")){q(e,t);return}if(e.dataset.boldText===t&&e.querySelector("strong"))return;e.dataset.boldText=t;let i=t.split(/(\*\*[^*]+\*\*)/g);e.replaceChildren(...i.map(r=>{if(!r.startsWith("**")||!r.endsWith("**"))return document.createTextNode(r);let a=_("strong");return a.textContent=r.slice(2,-2),a}))}function oo(e){let t=e.sub_buttons??e.sub_button;return(Array.isArray(t)?t:[...t?.main||[],...t?.bottom||[]]).flatMap(r=>Array.isArray(r?.buttons)?r.buttons:[r]).filter(Boolean).map((r,a)=>{let o=typeof r=="string"?{entity:r}:r,s=e.sub_button_styles?.[o.css_class]??e.sub_button_styles?.[a+1];return{...o,...s}})}function so(e,t,n,i,r,a){let o=n.entity||r.entity;if(n.type==="select"){let m=Ot(i);return e.append(m.el),m.el.dataset.pinIndex=String(a+1),m.el.dataset.classes=n.css_class||"",g=>{m.el.hidden=!_e(g,n.visibility??n.conditions,o),m.update(g,o,n.name)}}let s=n.type==="mode_badge"&&r.show_icon!==!1,l=n.type==="switch"||n.type==="toggle",p=_("button",s?"mode-badge":l?"switch":"sub",s?t:e);p.dataset.classes=n.css_class||"",p.dataset.pinIndex=String(a+1);let c=!l&&!s&&(n.icon||n.show_icon===!0||!n.show_state&&!n.name)?_("span","sub-icon",p):null,u=l?null:_("span","caption",p),h;return p.classList.toggle("flat",!!n&&(n.show_background===!1||n.color_thresholds?.background===!1)),l&&p.setAttribute("role","switch"),m=>{if(p.hidden=!_e(m,n.visibility??n.conditions,o),p.hidden)return;let g=m.states?.[o],y=Te(m,o,n.attribute),f=n.name??(n.show_name||s?g?.attributes?.friendly_name:"");s&&!n.name&&(f=g?.state==="on"?"Auto":g?.state==="off"?(m.language||"").startsWith("fr")?"Manuel":"Manual":"—");let x=n.show_state??(!c&&!f&&!l),k=[n.show_name===!1?"":f,x?y.text:""].filter(Boolean).join(" "),A=String(k||f||g?.attributes?.friendly_name||o||"—");if(p.setAttribute("aria-label",A),p.title=A,u&&q(u,s?A.charAt(0):k),l&&p.setAttribute("aria-checked",String(g?.state==="on"||g?.state==="locked")),c){let M=n.icon||g?.attributes?.icon;(!c.firstChild||M!==h)&&(c.replaceChildren(M?de(M):Ne(m,o,{})),h=M),c.firstChild?.localName==="ha-state-icon"&&(c.firstChild.hass=m,c.firstChild.stateObj=g),(n.color||n.icon_color||n.color_thresholds)&&(Ce(c,{...n,show_background:!1},m,o),n.color_thresholds&&n.color_thresholds.background!==!1&&n.show_background!==!1&&(p.style.backgroundColor=`color-mix(in srgb, ${c.style.color} 16%, var(--surface))`))}s&&n.background&&(p.style.backgroundColor=Z(n.background,"")),s&&n.color&&(p.style.color=Z(n.color,""));let z=l||s?{action:"toggle"}:o?qt:zi;Q(p,m,i,o,{...n,tap_action:n.tap_action??z})}}function lo(e,t){let n=_("style");n.textContent=Wt;let i=_("ha-card");e.replaceChildren(n,i);let r=_("div","gauge",i),a=_("button","main",i),o=_("div","identity",i),s=_("span","icon-box",o),l=_(t.icon_actions?"button":"span","icon",s),p=_("span","words",o),c=_("span","name",p),u=_("button","secondary",p),h=t.value_style==="button"&&!!t.entity,m=_(t.entity?"button":"span","value",i),g=_("span","reading",m),y=_("span","unit",m),f=_("div","subs",i),x=_("div","controls",i);t.sub_buttons_position==="end"&&i.append(f);let k=t.range&&Ci(i,t.range,e.host),A=Dt(x,t,e.host),z=oo(t),M=new Map;function S(w){if(!w)return f;if(!M.has(w)){let C=_("div","lane",f);C.dataset.group=w,M.set(w,C)}return M.get(w)}let N=z.map((w,C)=>so(S(w.group_name),s,w,e.host,t,C)),d=se(t),I,b;function L(w){let C=t.entity,E=w.states?.[C],O=Ft(t),U=t.compact_mode==="value",X=t.name??E?.attributes?.friendly_name??C??"—",ee=!!C||[t.tap_action,t.hold_action,t.double_tap_action].some(Boolean),$=t.tap_action??(C?qt:zi);a.hidden=!ee,a.setAttribute("aria-label",String(X)),Q(a,w,e.host,C,{...t,tap_action:$}),i.style.setProperty("--accent",Z(t.color)),i.dataset.controlKind=O,i.classList.toggle("no-hover",t.hover===!1),i.classList.toggle("tinted",String(t.color_background).toLowerCase()==="true"),i.style.borderColor=Z(t.border_color,"");let J=F(t.flat_button_padding);J!==null&&i.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,J))}px`);let ie=ro(w,t);r.hidden=ie===null,ie!==null&&i.style.setProperty("--fill",`${ie}%`),c.hidden=t.show_name===!1,c.classList.toggle("two-lines",t.name_lines===2||!U),q(c,String(X));let me=Te(w,C,t.attribute);if(t.state!=null){let K=String(t.state),ce=K.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);me={text:K,value:ce?ce[1].trim():K,unit:ce?.[2]||"",numeric:F(K)!==null||!!ce}}m.hidden=!U||t.show_state===!1||O==="number"||O==="climate"||!C&&t.state==null,m.classList.toggle("button",h),m.classList.toggle("flat",t.value_background===!1),m.classList.toggle("textual",!me.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(me.value)),C&&(Q(m,w,e.host,C,{tap_action:qt}),m.setAttribute("aria-label",`${X} · ${me.text}`)),q(g,me.value),q(y,me.unit),y.hidden=!me.unit;let re=je(w,t.secondary,C);t.secondary==null&&!U&&t.show_state!==!1&&(C||t.state!=null)&&(re.text=O==="media"&&E?.attributes?.media_title?[E.attributes.media_title,E.attributes.media_artist].filter(Boolean).join(" · "):me.text),u.hidden=!re.text,u.classList.toggle("multiline",t.multiline===!0),u.classList.toggle("action",!!re.entity),u.tabIndex=re.entity?0:-1,re.entity&&Q(u,w,e.host,re.entity,{tap_action:qt}),ao(u,re.text,t.secondary_bold),o.hidden=!!t.commands_only,t.icon_actions&&(l.setAttribute("aria-label",t.icon_actions.label||X),Q(l,w,e.host,C,t.icon_actions));let ve=[!!E,E?.attributes?.entity_picture,E?.attributes?.icon,w.themes?.darkMode];(!I||ve.some((K,ce)=>K!==I[ce]))&&(l.replaceChildren(Ne(w,C,t)),I=ve),l.firstChild?.localName==="ha-state-icon"&&(l.firstChild.hass=w,l.firstChild.stateObj=E),Ce(l,io(t,E,O),w,C),l.hidden=t.show_icon===!1,b?.remove(),b=le(w,t,d),b?(s.append(b),s.style.minWidth=l.hidden?"16px":""):s.style.minWidth="",s.hidden=l.hidden&&!b;for(let K of N)K(w);for(let K of M.values())K.hidden=![...K.children].some(ce=>!ce.hidden);f.hidden=![...f.children].some(K=>!K.hidden),k?.update(w),A.update(w),xe(i,w,t,d)}return{config:t,card:i,update:L,dispose(){A.dispose(),k?.dispose()}}}function Vt(e,t,n){let i=Bt.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=lo(e,t),Bt.set(e,i)),i.update(n)}function Ht(e){Bt.get(e)?.dispose(),Bt.delete(e)}var co=`
:host { display:block; min-width:0; height:100% }
* { box-sizing:border-box }
ha-card {
  --square-surface:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));
  display:block; position:relative; isolation:isolate; height:100%; min-height:120px;
  background:var(--square-surface); color:var(--primary-text-color);
  border:1px solid var(--signature-card-border-color,color-mix(in srgb,var(--primary-text-color) 5%,transparent));
  border-radius:var(--signature-card-border-radius,22px);
  box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0 / .035)));
  font-family:var(--signature-font-family,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif);
}
ha-card.tint { background:color-mix(in srgb,var(--dp-accent) 16%,var(--square-surface)) }
button { margin:0; padding:0; border:0; font:inherit; color:inherit; background:none; cursor:pointer; text-align:start; touch-action:manipulation }
button:focus-visible { outline:2px solid var(--primary-color,#03a9f4); outline-offset:-2px }
.surface { position:absolute; inset:0; width:100%; height:100%; border-radius:inherit }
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
`,Mi=new WeakMap;function be(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function uo(e){let t=Mi.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=co;let i=be("ha-card","square"),r=be("button","surface"),a=be("div","body"),o=be("span","main-icon"),s=be("div","title"),l=be("button","value"),p=be("span","number"),c=be("span","unit");l.append(p,c);let u=be("button","secondary"),h=be("span","art");h.setAttribute("aria-hidden","true");let m=be("div","footer"),g=be("div","buttons"),y=be("span","alert");m.append(u,g),a.append(o,s,l,h,m),i.append(r,a,y),e.replaceChildren(n,i);let f={card:i,body:a,surface:r,icon:o,title:s,value:l,number:p,unit:c,secondary:u,art:h,buttons:g,alert:y,subViews:new Map};return Mi.set(e,f),f}function Ut(e,t){let n=t==null?"":String(t);e.textContent!==n&&(e.textContent=n)}function po(e,t,n){if(e._signatureText===t&&e._signatureBold===n)return;e._signatureText=t,e._signatureBold=n;let r=(n?String(t).split(/(\*\*[^*\n]+\*\*)/g):[String(t)]).map((a,o)=>{if(o%2===0)return document.createTextNode(a);let s=document.createElement("strong");return s.textContent=a.slice(2,-2),s});e.replaceChildren(...r)}function Tn(e,t,n,i){let r=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,t.states?.[n]?.attributes?.entity_picture,t.states?.[n]?.attributes?.icon,!!t.states?.[n]]);e._signatureArt!==r&&(e.replaceChildren(Ne(t,n,i)),e._signatureArt=r);let a=e.firstElementChild;return a?.localName==="ha-state-icon"&&(a.hass=t,a.stateObj=t.states?.[n]),a}function mo(e){let t=e.sub_buttons;return Array.isArray(t)?t.map((n,i)=>{let r=typeof n=="string"?{entity:n}:n;if(!r||typeof r!="object")return null;let a=e.sub_button_styles||{};return{...a[r.css_class]??a[i+1]??{},...r,entity:r.entity||e.entity,index:i}}).filter(Boolean):[]}function fo(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.show_attribute&&!n.attribute}function ho(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function go(e,t,n,i){let{buttons:r,card:a,subViews:o}=e,s=mo(n),l=s.filter(m=>_e(i,m.visibility??m.conditions,m.entity)),p=new Set(l.map(m=>m.index));for(let[m,g]of o)p.has(m)||(g.element.remove(),o.delete(m));let c=null;for(let m of l){let g=o.get(m.index);if(!g){let I=be("button","sub"),b=be("span","sub-icon"),L=be("span","sub-label"),w=be("span","sub-alert");I.append(b,L,w),g={element:I,icon:b,label:L,badge:w},o.set(m.index,g)}let{element:y,icon:f,label:x,badge:k}=g;y.dataset.position=String(m.index+1),y.dataset.pinIndex=String(m.index+1),(y.previousElementSibling!==c||y.parentNode!==r)&&r.insertBefore(y,c?c.nextElementSibling:r.firstElementChild),c=y;let A=i.states?.[m.entity],z=m.type==="switch",M=m.name??A?.attributes?.friendly_name??m.entity??"",S=[];(m.show_name===!0||m.name&&m.show_name!==!1)&&S.push(M),(m.show_state||m.attribute||m.show_attribute)&&S.push(Te(i,m.entity,m.attribute).text);let N=S.join(" · ");Ut(x,N),x.hidden=!N||z,y.setAttribute("aria-label",[M,...S.filter(I=>I!==M)].filter(Boolean).join(" · ")),y.title=y.getAttribute("aria-label"),y.classList.toggle("switch",z),z?(y.setAttribute("role","switch"),y.setAttribute("aria-checked",["on","locked","open"].includes(A?.state)?"true":"false")):(y.removeAttribute("role"),y.removeAttribute("aria-checked")),f.hidden=m.show_icon===!1||z,f.hidden||Tn(f,i,m.entity,{icon:m.icon}),Ce(y,{...m,color:m.color??n.color},i,m.entity);let d=le(i,n,m.entity?[m.entity]:[]);k.replaceChildren(...d?[d]:[]),Q(y,i,t.host,m.entity,ho(m))}r.toggleAttribute("hidden",l.length===0);let u=n.controls==="measure",h=fo(n,s);r.classList.toggle("measure",u),r.classList.toggle("corner",h),a.classList.toggle("has-buttons",l.length>0),a.classList.toggle("has-corner",h&&l.length>0),a.classList.toggle("reserve-detail",u&&n.reserve_measure_detail===!0)}var Li={tap_action:{action:"more-info"}};function Ni(e,t,n){let i=uo(e),{card:r,surface:a,icon:o,title:s,value:l,number:p,unit:c,secondary:u,art:h,alert:m}=i,g=t.entity,y=n.states?.[g],f=t.name??y?.attributes?.friendly_name??g??"",x=je(n,t.secondary,g),k=x.text.trim()!=="",A=t.state==null?Te(n,g,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},z=t.unit??A.unit,M=t.illustration||t.image,S=!1;if(M){let w=Tn(h,n,g,t);S=!!w&&(w.localName==="img"||!!w.querySelector("img"))}h.toggleAttribute("hidden",!S),o.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!M),o.hidden||(Tn(o,n,g,{icon:t.icon}),Ce(o,t,n,g)),r.classList.toggle("no-icon",o.hidden),r.classList.toggle("illustrated",S),r.classList.toggle("auto",t.auto_height===!0),r.classList.toggle("no-hover",t.hover===!1),r.classList.toggle("multiline",t.multiline===!0),r.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),r.classList.toggle("center-value",t.center_value_without_secondary===!0&&!k&&!t.auto_height&&!S&&t.controls!=="measure"),r.style.setProperty("--dp-accent",Z(t.color));let N=Z(t.border_color,"");r.style.boxShadow=N?"inset 0 0 0 2px "+N:"",Ut(s,f),s.toggleAttribute("hidden",t.show_name===!1),s.title!==f&&(s.title=f),Ut(p,A.value),Ut(c,z),l.toggleAttribute("hidden",t.show_state===!1||A.value==="");let d=[A.value,z].filter(Boolean).join(" ");l.title!==d&&(l.title=d);let I=[f,d].filter(Boolean).join(" · ");l.ariaLabel!==I&&(l.ariaLabel=I),Q(l,n,e.host,g,Li),u.toggleAttribute("hidden",!k),po(u,x.text,t.secondary_bold===!0),u.title!==x.text&&(u.title=x.text),u.toggleAttribute("disabled",!x.entity),u.style.pointerEvents=x.entity?"":"none",x.entity&&Q(u,n,e.host,x.entity,Li),a.ariaLabel!==f&&(a.ariaLabel=f),Q(a,n,e.host,g,t),go(i,e,t,n);let b=se(t),L=le(n,t,b);m.classList.toggle("on-icon",!o.hidden),m.replaceChildren(...L?[L]:[]),xe(r,n,t,b)}function $t(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,r=Date.parse(n.media_position_updated_at),a=e.state==="playing"&&Number.isFinite(r),o=Math.min(i??1/0,n.media_position+(a?Math.max(0,t-r)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:a&&(i===null||o<i)}}function Je(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var bt=new WeakMap,Me={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},Kt=new Set(["off","standby"]),Ii=new Set(["switch","light","input_boolean","fan","remote"]),Pi={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},bo=`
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
`;function Jt(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function He(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function yo(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(Ii.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&He(t,Me.volume)?"volume":["tv","projector"].includes(i)&&He(t,Me.turn_on|Me.turn_off)?"power":He(t,Me.play|Me.pause)?"play_pause":He(t,Me.volume)?"volume":He(t,Me.turn_on|Me.turn_off)?"power":"none"}function Oi(e,t,n){if(!Jt(t))return;let i=e.entity.split(".")[0],r=Kt.has(t.state);if(n==="power"){let a=r?"turn_on":"turn_off";if(Ii.has(i)||i==="media_player"&&He(t,Me[a]))return i+"."+a}if(i==="media_player"){if(n==="volume"&&He(t,Me.volume))return"media_player.volume_set";if(n==="play_pause"){let a=t.state==="playing"||t.state==="buffering";if(He(t,a?Me.pause:Me.play))return a?"media_player.media_pause":"media_player.media_play"}}}function Fi(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!Jt(t)||Kt.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:$t(t)}function xo(e,t,n,i,r=Fi(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return je(e,t.secondary,t.entity).text;if(!Jt(n))return Ee(e,t.entity);let a=n.attributes;return i==="volume"&&a.source?a.source:t.entity.startsWith("media_player.")&&!Kt.has(n.state)&&a.media_title?r?a.media_title+" · "+Je(r.position):a.media_title:Ee(e,t.entity)}function Di(e){let{hass:t,item:n,entity:i,mode:r}=e.current,a=Fi(n,i,r);e.ticking=!!a?.ticking;let o=xo(t,n,i,r,a);e.detail.textContent!==o&&(e.detail.textContent=o),e.main.title=[e.name.textContent,o].filter(Boolean).join(" · ")}function Wi(e){let t=!document.hidden&&Array.from(e.rows.values()).some(n=>n.ticking);t&&!e.clock?e.clock=setInterval(e.tick,1e3):!t&&e.clock&&(clearInterval(e.clock),e.clock=void 0)}function Ti(e,t){let{current:n,host:i}=e,r=Oi(n.item,n.entity,n.mode);if(!r)return;let a={action:"perform-action",perform_action:r,target:{entity_id:n.item.entity}};r.endsWith(".volume_set")&&(a.data={volume_level:t/100}),ge(n.hass,i,n.item.entity,a,t==null?e.command:e.input)}function vo(e){let t=_("article","activity"),n=_("button","main"),i=_("span","art"),r=_("span","copy"),a=_("span","name"),o=_("span","detail");r.append(a,o),n.append(i,r);let s=_("button","command"),l=de("mdi:power");s.append(l);let p=_("label","volume"),c=_("input","level"),u=_("output","percentage");c.type="range",c.min=0,c.max=100,c.step=1,u.setAttribute("aria-hidden","true"),p.append(c,u),t.append(n,s,p);let h={el:t,host:e,main:n,art:i,name:a,detail:o,command:s,glyph:l,volume:p,input:c,output:u};s.addEventListener("click",()=>Ti(h)),c.addEventListener("pointerdown",()=>{clearTimeout(h.reconcile),h.dragging=!0});for(let m of["pointerup","pointercancel","lostpointercapture","blur"])c.addEventListener(m,()=>{h.dragging=!1});return c.addEventListener("input",()=>{u.textContent=c.value+" %"}),c.addEventListener("change",()=>{Ti(h,Number(c.value)),clearTimeout(h.reconcile),h.reconcile=setTimeout(()=>{!h.dragging&&h.el.isConnected&&h.serverLevel!=null&&(c.value=String(h.serverLevel),u.textContent=h.serverLevel+" %")},2e3)}),h}function wo(e,t,n,i,r){let a=e.current?.hass,o=e.policyParent!==n||e.policyItem!==t;if(!o&&a&&a.connection===i.connection&&a.locale===i.locale&&a.themes===i.themes&&a.entities===i.entities&&a.config===i.config&&a.localize===i.localize&&a.language===i.language&&e.ids.every(m=>a.states?.[m]===i.states?.[m])&&e.alertSensors.every(m=>a.states?.[m]===i.states?.[m]))return;let s=i.states?.[t.entity],l=yo(t,s);e.current={hass:i,item:t,entity:s,mode:l};let p=t.name??s?.attributes?.friendly_name??t.entity;e.el.setAttribute("aria-label",p),e.name.textContent=p,Di(e),Q(e.main,i,e.host,t.entity,t);let c=JSON.stringify([t.entity,t.illustration||t.image,t.icon,s?.attributes?.entity_picture,s?.attributes?.icon,i.themes?.darkMode,!!s]);if(e.artKey!==c){let m=Ne(i,t.entity,t);e.artwork?e.artwork.replaceWith(m):e.art.append(m),e.artwork=m,e.artKey=c}else e.artwork.localName==="ha-state-icon"&&(e.artwork.hass=i,e.artwork.stateObj=s);o&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:ft(n.alert_manager,t.alert_manager)},e.alertSensors=Tt(e.policy),e.ids=se(t));let u=e.alertSensors.map(m=>i.states?.[m]);if(o||e.lang!==r||u.some((m,g)=>e.sources[g]!==m)){let m=le(i,e.policy,e.ids);e.badge?.remove(),m&&e.art.append(m),e.badge=m,e.sources=u,e.lang=r,xe(e.el,i,e.policy,e.ids)}let h=Oi(t,s,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let m=["playing","buffering"].includes(s?.state),g=Jt(s)&&!Kt.has(s.state);e.glyph.icon=l==="power"?"mdi:power":m?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!h;let y=l==="power"?r[g?5:4]:r[m?7:6];e.command.title=y+" · "+p,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(g)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let m=s?.attributes?.volume_level,g=typeof m=="number"&&Number.isFinite(m),y=g?Math.round(Math.max(0,Math.min(1,m))*100):null;e.input.disabled=!h||!g,e.input.setAttribute("aria-label",r[8]+" · "+p);let f=y!==e.serverLevel;e.serverLevel=y,!e.dragging&&f&&(e.input.value=String(y??0),e.output.textContent=g?y+" %":"—")}}function _o(e,t){e.hidden=!t,e.textContent=t?"+"+t:""}function jn(e){let{rail:t,prev:n,next:i}=e;if(e.chips){let o=[...t.children],s=o.map(m=>m.getBoundingClientRect().width),l=s.reduce((m,g)=>m+g,0)+Math.max(0,s.length-1)*8,p=e.frame.clientWidth-18-28,c=l>p?Math.max(36,e.count.offsetWidth)+8:0,u=0,h=0;s.forEach((m,g)=>{u+=m+(g?8:0);let y=u>p-c;o[g].style.visibility=y?"hidden":"",y&&h++}),_o(e.count,h),n.hidden=i.hidden=!0;return}let r=t.scrollWidth>t.clientWidth+1;n.hidden=i.hidden=!r;let a=Math.abs(t.scrollLeft);n.disabled=a<=1,i.disabled=a>=t.scrollWidth-t.clientWidth-1}function ji(e,t){let{rail:n}=e,i=n.firstElementChild?.getBoundingClientRect().width;if(!i)return;let r=getComputedStyle(n).direction==="rtl"?-1:1;n.scrollBy({left:t*r*(i+7),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function ko(e){let t=document.createElement("style");t.textContent=bo;let n=_("div","carousel"),i=_("div","rail");i.tabIndex=0,i.setAttribute("role","region");let r=_("button","step"),a=_("button","step"),o=_("div","empty");r.append(de("mdi:chevron-left")),a.append(de("mdi:chevron-right")),r.hidden=a.hidden=!0,n.append(r,i,a,o);let s=_("span","chip-tail",n),l=_("span","chip-count",s);s.append(de("mdi:chevron-right"));let p=_("button","chip-link",n);e.replaceChildren(t,n);let c={root:e,frame:n,rail:i,prev:r,next:a,empty:o,tail:s,count:l,link:p,rows:new Map,subscriptions:new Map};return r.addEventListener("click",()=>ji(c,-1)),a.addEventListener("click",()=>ji(c,1)),i.addEventListener("scroll",()=>jn(c),{passive:!0}),c.tick=()=>{if(!document.hidden)for(let u of c.rows.values())u.ticking&&Di(u);Wi(c)},document.addEventListener("visibilitychange",c.tick),c.observer=new ResizeObserver(()=>jn(c)),c.observer.observe(i),bt.set(e,c),c}function Ri(e){for(let t of e.subscriptions.values())t.disposed=!0,t.stop?.();e.subscriptions.clear()}function So(e,t,n){if(e.config===t&&e.connection===n.connection)return;e.connection!==n.connection&&Ri(e);let i=new Map;e.itemRules=new WeakMap,e.config=t,e.connection=n.connection;function r(){e.refreshPending||(e.refreshPending=!0,queueMicrotask(()=>{e.refreshPending=!1,bt.get(e.root)===e&&In(e.root,e.config,e.hass)}))}function a(o,s,l){if(!o||o.enabled===!1)return;let p=o.condition==="screen"&&typeof o.media_query=="string",c=gt(o)&&n.connection?.subscribeMessage;if(!p&&!c){Array.isArray(o.conditions)&&o.conditions.forEach(y=>a(y,s,l));return}let u=p?o:Rt(o,s.entity),h=JSON.stringify(u),m=i.get(h)??e.subscriptions.get(h),g=m??{};if(i.set(h,g),l.set(o,g),!m)if(p){let y=matchMedia(o.media_query);y.addEventListener("change",r),g.stop=()=>y.removeEventListener("change",r)}else n.connection.subscribeMessage(y=>{if(g.disposed)return;let f=typeof y.result=="boolean"?y.result:void 0;g.result!==f&&(g.result=f,r())},{type:"subscribe_condition",condition:u}).then(y=>{if(g.disposed)return y();g.stop=y}).catch(()=>{})}for(let o of t.items??[])if(Array.isArray(o?.visibility)){let s=new Map;e.itemRules.set(o,s),o.visibility.forEach(l=>a(l,o,s))}for(let[o,s]of e.subscriptions)i.has(o)||(s.disposed=!0,s.stop?.());e.subscriptions=i}function qi(e){let t=bt.get(e);if(t){bt.delete(e),Ri(t),t.observer.disconnect(),document.removeEventListener("visibilitychange",t.tick),clearInterval(t.clock);for(let n of t.rows.values())clearTimeout(n.reconcile);$e(t,!0)}}function In(e,t,n){let i=bt.get(e)??ko(e);i.hass=n,So(i,t,n);let r=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],a=Pi[r]??Pi.en;i.prev.setAttribute("aria-label",a[2]),i.next.setAttribute("aria-label",a[3]),i.rail.setAttribute("aria-label",t.name??a[0]),i.chips=t.presentation==="chips",i.frame.classList.toggle("chips",i.chips),i.link.hidden=i.tail.hidden=!i.chips,i.rail.inert=i.chips,i.chips&&(i.link.setAttribute("aria-label",t.name||a[0]),Q(i.link,n,e.host,t.entity,t));let o=new Map;for(let[p,c]of(t.items??[]).entries())typeof c?.entity=="string"&&_e(n,c.visibility,c.entity,u=>i.itemRules.get(c)?.get(u)?.result)&&o.set(p,c);for(let[p,c]of i.rows)o.has(p)||(clearTimeout(c.reconcile),i.observer.unobserve(c.el),c.el.remove(),i.rows.delete(p));let s=null;for(let[p,c]of o){let u=i.rows.get(p);u||(u=vo(e.host),u.el.dataset.pinIndex=String(p+1),i.rows.set(p,u),i.observer.observe(u.el),i.rail.insertBefore(u.el,s?s.nextElementSibling:i.rail.firstElementChild)),i.chips||(u.el.style.visibility=""),wo(u,c,t,n,a),s=u.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=a[1];let l=!o.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;$e(i,!l),jn(i),Wi(i)}var Bi=new WeakMap,Ao=new Set(["tap_action","hold_action","double_tap_action","visibility","alert_manager","pin","signature_pin","reactions","signature_reactions"]),Co=e=>typeof e=="string"&&/{[{%#]/.test(e);function Vi(e){let t=[];function n(i,r,a){if(Co(i))t.push({path:r,template:i,entity:a});else if(i&&typeof i=="object"){let o=e.layout==="flow"&&r.at(-2)==="slots"?i.primary:null,s=typeof o=="string"&&o.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],l=i.entity||s||a;for(let[p,c]of Object.entries(i))p!=="entity"&&!Ao.has(p)&&n(c,[...r,p],l)}}return n(e,[],e.entity),t}function Eo(e,t,n){let i=Bi.get(e);i||Bi.set(e,i=new Map);let r=JSON.stringify([t.template,t.entity||""]),a=i.get(r);if(!a){a={listeners:new Set,value:""},i.set(r,a);let o={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(o.variables={entity:t.entity,config:{entity:t.entity}}),a.subscription=Promise.resolve().then(()=>e.subscribeMessage(s=>{let l=s.error?"":s.result??"";if(l!==a.value){a.value=l;for(let p of a.listeners)p(l)}},o)).catch(()=>{})}return a.listeners.add(n),n(a.value),()=>{a.listeners.delete(n),a.listeners.size||(i.delete(r),a.subscription.then(o=>o?.()).catch(()=>{}))}}function Hi(e,t,n,i){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),a=[];for(let o of t){let s=o.path.slice(0,-1).reduce((u,h)=>u[h],r),l=o.path.at(-1),p=[...new Set(Array.from(o.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),u=>u[1]||u[2]))],c=l==="secondary"&&p.length===1;s[l]=c?{text:"",entity:p[0]}:"",n?.subscribeMessage&&a.push(Eo(n,o,u=>{(c?s[l].text:s[l])!==u&&(s[l]=c?{text:u,entity:p[0]}:u,i())}))}return{config:r,dispose(){for(let o of a)o()}}}var Ui=new WeakMap;function Ue(e,t){Ui.set(e,t),JSON.stringify(e.data)!==JSON.stringify(t)&&(e.data=structuredClone(t))}function tt(e){return Ui.get(e)??{}}var nt={tiles:["compact","square","room","panel"],activities:["activities"],structure:["header","navigation"],weather:["weather","wind_rose"],flow:["flow","energy_balance","daily_history"]},Fn=e=>Object.keys(nt).find(t=>nt[t].includes(e))??"tiles",yt=e=>e?.layout??"compact";function Dn(e){let t=yt(e);return["compact","panel"].includes(t)&&["hue","irrigation"].includes(e?.preset)?e.preset:t}var On=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function $i(e){let t=yt(e);if(!e||!Object.values(nt).some(n=>n.includes(t)))throw Error("Signature Cards: unknown layout.");if(e.preset&&!["hue","irrigation"].includes(e.preset))throw Error("Signature Cards: unknown equipment preset.");if(e.preset&&!["compact","panel"].includes(t))throw Error("Signature Cards: equipment presets use compact or panel.");if(e.entity&&!On(e.entity))throw Error("Signature Cards: invalid entity.");if(e.styles!=null&&typeof e.styles!="string")throw Error("Signature Cards: styles must be CSS text.");if(e.range){let{entity:n,min:i,max:r,step:a=1,end_value:o}=e.range;if(t!=="compact"||!/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(n)||![i,r,a].every(Number.isFinite)||a<=0||i>=r||o!=null&&(!n.startsWith("input_text.")||typeof o!="string"||!o.length||!Number.isInteger((r-i)/a)))throw Error("Signature Cards: invalid range control.")}if(!e.preset){if((["square","daily_history"].includes(t)||t==="compact"&&e.state==null&&!e.name&&!e.commands_only)&&!On(e.entity))throw Error("Signature Cards: choose an entity.");if(t==="activities"&&(!Array.isArray(e.items)||e.items.some(n=>!On(n?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(t==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}}function Ki(e){let t=Dn(e);return t==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:t==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:["compact","activities","energy_balance"].includes(t)||t==="weather"&&(e.presentation??"strip")==="strip"?1:"auto",min_columns:t==="activities"?4:3,min_rows:1}}var Ji={family:["Famille","Family"],preset:["Préréglage","Preset"],path:["Destination (vue ou #popup)","Destination (view or #popup)"],variant:["Style","Style"],room_mode:["Disposition","Arrangement"],room_control_columns:["Colonnes de commandes","Control columns"],temperature_entity:["Température","Temperature"],humidity_entity:["Humidité","Humidity"],media_layout:["Lecteur média","Media layout"],information:["Informations","Readings"],media_progress:["Progression de lecture","Playback progress"],footer_width:["Largeur de la barre (px)","Bar width (px)"],footer_bottom_offset:["Marge inférieure (px)","Bottom offset (px)"],mobile_margin:["Marge mobile (px)","Mobile margin (px)"],mode:["Mode éclairage","Light mode"],role:["Vue arrosage","Irrigation view"],calendar:["Calendrier","Calendar"],stations:["Stations","Stations"],popup:["Popup associée","Linked popup"],logging_entity:["Entité de journalisation","Logging entity"],logging_attribute:["Attribut du journal","Logging attribute"],selected:["Sélection","Selected"],palette:["Palette","Palette"],lights:["Lumières","Lights"],scenes:["Scènes","Scenes"],pin:["Protection par code PIN","PIN protection"],reactions:["Réactions","Reactions"],links:["Destinations","Destinations"],addLink:["Ajouter une destination","Add destination"],newLink:["Nouvelle destination","New destination"]},ae=(e,t,n)=>[e,t,n],Zi=[ae("tiles","Tuiles et équipements","Tiles and equipment"),ae("activities","Activités","Activities"),ae("structure","Structure du dashboard","Dashboard structure"),ae("weather","Météo","Weather"),ae("flow","Flux et bilans","Flows and balances")],Gi=[ae("compact","Compact","Compact"),ae("square","Carré","Square"),ae("room","Pièce","Room"),ae("panel","Panneau","Panel"),ae("activities","Carrousel","Carousel"),ae("header","En-tête","Header"),ae("navigation","Barre de navigation","Navigation bar"),ae("weather","Prévisions","Forecast"),ae("wind_rose","Rose des vents","Wind rose"),ae("daily_history","Historique journalier","Daily history"),ae("flow","Schéma de flux","Flow diagram"),ae("energy_balance","Bilan journalier","Daily balance")],Xi=[ae("default","Aucun","None"),ae("hue","Éclairage Hue","Hue lighting"),ae("irrigation","Arrosage","Irrigation")],it=(...e)=>e.map(t=>Array.isArray(t)?ae(...t):ae(t,t,t)),Yi={room_mode:it(["classic","Classique","Classic"],["illustrated","Illustrée","Illustrated"]),media_layout:it(["classic","Classique","Classic"],["aligned","Aligné","Aligned"],["expanded","Étendu","Expanded"]),mode:it(["light","Lumière","Light"],["brightness","Luminosité","Brightness"],["scene","Scène","Scene"],["animation","Animation","Animation"],["popup","Groupe de lumières","Light group"]),role:it(["next","Prochain départ","Next start"],["history","Historique","History"],["empty","État du calendrier","Calendar status"],["weekdays","Jours de la semaine","Weekdays"])};function Qi(e){switch(e.preset||e.layout){case"room":return["room_mode","temperature_entity","humidity_entity","room_control_columns"];case"panel":return e.entity?.startsWith("media_player.")?e.media_layout==="aligned"?["media_layout","media_progress"]:["media_layout"]:[["variant",it(["classic","Classique","Classic"],["heading","Titre","Heading"],["strip","Bandeau","Strip"])],"information"];case"header":return[["variant",it(["page","Page","Page"],["section","Section","Section"])]];case"navigation":return["footer_width","footer_bottom_offset","mobile_margin"];case"irrigation":return e.role==="weekdays"?["role"]:["role","calendar","stations","popup","logging_entity","logging_attribute"];case"hue":return["mode",...e.mode==="popup"?["lights","scenes"]:e.mode==="scene"?["palette","selected"]:[]];default:return[]}}function rt(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,o=>o.charCodeAt(0)),r=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(r/2**(8*o))&255);let a=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let f=0;f<16;f++){let x=o+f*4;s[f]=i[x]<<24|i[x+1]<<16|i[x+2]<<8|i[x+3]}for(let f=16;f<64;f++){let x=s[f-15],k=s[f-2],A=a(x,7)^a(x,18)^x>>>3,z=a(k,17)^a(k,19)^k>>>10;s[f]=s[f-16]+A+s[f-7]+z>>>0}let[l,p,c,u,h,m,g,y]=n;for(let f=0;f<64;f++){let x=a(h,6)^a(h,11)^a(h,25),k=h&m^~h&g,A=y+x+k+t[f]+s[f]>>>0,z=a(l,2)^a(l,13)^a(l,22),M=l&p^l&c^p&c,S=z+M>>>0;y=g,g=m,m=h,h=u+A>>>0,u=c,c=p,p=l,l=A+S>>>0}[l,p,c,u,h,m,g,y].forEach((f,x)=>{n[x]=n[x]+f>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var zo={en:{enabled:"Protect actions with a PIN",scope:"Protected actions",card:"Whole card",buttons:"Sub-buttons only",sub_buttons:"Sub-buttons (empty for all)",users:"Home Assistant accounts (empty for everyone)",code:"New PIN",save:"Save PIN",replace:"Replace PIN",present:"A PIN is configured.",missing:"Set a PIN to allow protected actions.",invalid:"Use digits only.",button:"Sub-button"},fr:{enabled:"Protéger les actions par un PIN",scope:"Actions à protéger",card:"Toute la carte",buttons:"Sous-boutons uniquement",sub_buttons:"Sous-boutons (vide pour tous)",users:"Comptes Home Assistant (vide pour tout le monde)",code:"Nouveau code PIN",save:"Enregistrer le code",replace:"Remplacer le code",present:"Un code PIN est défini.",missing:"Définissez un code pour autoriser les actions protégées.",invalid:"Utilisez uniquement des chiffres.",button:"Sous-bouton"}};function Mo(e,t){let n={...e&&typeof e=="object"?e:{},...t};return!n.code_hash&&/^[0-9]+$/.test(String(n.code??""))&&(n.code_hash=rt(String(n.code))),delete n.code,delete n.new_code,n}function er(e,t){let n=new Map(e.map(i=>[i.value,i]));for(let i of t)n.has(i)||n.set(i,{value:i,label:i});return[...n.values()]}var tr=e=>Array.isArray(e)?e.map(String):[],Wn=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._input&&this._value?.code_hash!==t?.code_hash&&(this._input.value=""),this._value=t,this._render()}set cardConfig(t){this._cardConfig=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}disconnectedCallback(){this._input&&(this._input.value="")}_build(){let t=document.createElement("ha-form");t.computeLabel=p=>p.label,t.addEventListener("value-changed",p=>{if(p.stopPropagation(),p.target!==t)return;let c={},u=tt(t);for(let h of t.schema){let m=h.name,g=p.detail.value[m]??(h.selector.select?.multiple?[]:u[m]);JSON.stringify(g)!==JSON.stringify(u[m])&&(c[m]=g)}Object.keys(c).length&&this._emit(c)}),this._form=t;let n=document.createElement("label"),i=document.createElement("span"),r=document.createElement("input");r.type="password",r.autocomplete="new-password",r.inputMode="numeric",r.addEventListener("input",()=>this._updateCode()),n.append(i,r);let a=document.createElement("button");a.type="button",a.addEventListener("click",()=>{if(!/^[0-9]+$/.test(r.value))return;let p=rt(r.value);r.value="",this._emit({code_hash:p})});let o=document.createElement("span");o.setAttribute("role","status");let s=document.createElement("div");s.append(n,a,o);let l=document.createElement("style");l.textContent=":host{display:block}div{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:end}div[hidden]{display:none}label{display:grid;gap:4px}input,button{box-sizing:border-box;min-height:44px;border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;color:var(--primary-text-color);background:var(--secondary-background-color);font:inherit}input{width:100%}button{cursor:pointer}button:disabled{opacity:.55}span[role=status]{grid-column:1/-1;color:var(--secondary-text-color);font-size:.875em}",this.shadowRoot.append(l,t,s),Object.assign(this,{_controls:s,_input:r,_inputLabel:i,_save:a,_status:o})}_emit(t){this._value=Mo(this._value,t),this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._value},bubbles:!0,composed:!0}))}_loadUsers(){let t=this._hass,n=t.user?.id;if(this._connection===t.connection&&this._user===n&&this._admin===t.user?.is_admin||(this._connection=t.connection,this._user=n,this._admin=t.user?.is_admin,this._users=[],!this._admin||!t.callWS))return;let i=t.connection;t.callWS({type:"config/auth/list"}).then(r=>{this._connection!==i||this._user!==n||!this._admin||(this._users=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{})}_updateCode(){let t=!!(this._value?.code_hash||this._value?.code!=null),n=this._input.value;this._save.disabled=!/^[0-9]+$/.test(n),this._save.textContent=t?this._words.replace:this._words.save,this._status.textContent=n&&this._save.disabled?this._words.invalid:t?this._words.present:this._words.missing}_render(){if(!this.isConnected||!this._hass)return;this._form||this._build();let t=this._form,n=this._value||{},i=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",r=this._words=zo[i],a=!!this._value&&n.enabled!==!1,o=[{name:"enabled",label:r.enabled,selector:{boolean:{}}}],s={enabled:a};if(a){this._loadUsers();let p=n.scope==="sub_buttons"?"sub_buttons":"card";if(o.push({name:"scope",label:r.scope,selector:{select:{options:[{value:"card",label:r.card},{value:"sub_buttons",label:r.buttons}]}}}),s.scope=p,p==="sub_buttons"){let h=this._cardConfig||{},m=h.sub_buttons??h.items??h.sub_button,y=(Array.isArray(m)?m:[...m?.main||[],...m?.bottom||[]]).flatMap(f=>f?.buttons??f?.group??[f]).map((f,x)=>{let k=typeof f=="string"?f:f?.entity,A=f?.name||this._hass.states?.[k]?.attributes?.friendly_name||k||r.button;return{value:String(x+1),label:x+1+" · "+A}});s.sub_buttons=tr(n.sub_buttons),o.push({name:"sub_buttons",label:r.sub_buttons,selector:{select:{multiple:!0,custom_value:!0,options:er(y,s.sub_buttons)}}})}let c=this._hass.user,u=this._users?.length?this._users:c?.id?[{value:c.id,label:c.name||c.id}]:[];s.users=tr(n.users),o.push({name:"users",label:r.users,selector:{select:{multiple:!0,custom_value:!0,options:er(u,s.users)}}})}let l=JSON.stringify(o);l!==this._signature&&(this._signature=l,t.schema=o),Ue(t,s),t.hass=this._hass,this._controls.hidden=!a,a||(this._input.value=""),this._inputLabel.textContent=r.code,this._updateCode()}};customElements.get("signature-pin-editor")||customElements.define("signature-pin-editor",Wn);var Lo={en:{enabled:"Enable reactions",rule_enabled:"Enable rule",users:"Home Assistant accounts (empty for everyone)",name:"Rule name",trigger:"Trigger",template:"Jinja template",event:"Home Assistant event (administrators)",idle:"Inactivity",event_type:"Event type",event_data:"Event data filter",seconds:"Seconds without interaction",action:"Action",on_change:"Trigger on every change of value",fire_on_load:"Trigger on the first active result",delay:"Delay before the action",return_after:"Return after",return_on_false:"Return when the template becomes inactive",return_mode:"Return destination",previous:"Previous page",custom:"Custom action",return_action:"Return action",add:"Add a rule",remove:"Remove",up:"Move up",down:"Move down",rule:"Rule"},fr:{enabled:"Activer les réactions",rule_enabled:"Activer la règle",users:"Comptes Home Assistant (vide pour tout le monde)",name:"Nom de la règle",trigger:"Déclencheur",template:"Expression Jinja",event:"Événement Home Assistant (administrateurs)",idle:"Inactivité",event_type:"Nom de l’événement",event_data:"Filtre des données de l’événement",seconds:"Secondes sans interaction",action:"Action",on_change:"Déclencher à chaque nouvelle valeur",fire_on_load:"Déclencher dès le premier résultat actif",delay:"Délai avant l’action",return_after:"Revenir après",return_on_false:"Revenir lorsque le template devient inactif",return_mode:"Destination du retour",previous:"Page précédente",custom:"Action personnalisée",return_action:"Action de retour",add:"Ajouter une règle",remove:"Supprimer",up:"Monter",down:"Descendre",rule:"Règle"}},Bn=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function ye(e,t,n){return{name:e,label:t,selector:n}}var nr=e=>({select:{options:e}}),ir={ui_action:{default_action:"none"}},Rn=e=>({number:{min:e,max:86400,mode:"box",unit_of_measurement:"s"}});function sr(e,t,n){let i=new Map(t.map(r=>[r.value,r]));for(let r of Array.isArray(n)?n:[])i.has(r)||i.set(r,{value:r,label:r});return ye("users",e.users,{select:{multiple:!0,custom_value:!0,options:[...i.values()]}})}function No(e,t,n){let i=[ye("enabled",t.rule_enabled,{boolean:{}}),ye("name",t.name,{text:{}}),sr(t,n,e.users),ye("trigger",t.trigger,nr(["template","event","idle"].map(r=>({value:r,label:t[r]}))))];return e.trigger==="template"&&i.push(ye("template",t.template,{template:{}}),ye("on_change",t.on_change,{boolean:{}}),ye("fire_on_load",t.fire_on_load,{boolean:{}})),e.trigger==="event"&&i.push(ye("event_type",t.event_type,{text:{}}),ye("event_data",t.event_data,{object:{}})),e.trigger==="idle"&&i.push(ye("seconds",t.seconds,Rn(1))),i.push(ye("action",t.action,ir),ye("delay",t.delay,Rn(0)),ye("return_after",t.return_after,Rn(0))),e.trigger==="template"&&i.push(ye("return_on_false",t.return_on_false,{boolean:{}})),(Number(e.return_after)>0||e.return_on_false||e.return_action||e.return_mode==="action")&&(i.push(ye("return_mode",t.return_mode,nr([{value:"previous",label:t.previous},{value:"action",label:t.custom}]))),lr(e)==="action"&&i.push(ye("return_action",t.return_action,ir))),i}function lr(e){return e.return_mode==="previous"?"previous":e.return_mode==="action"||e.return_action?"action":"previous"}function rr(e,t,n,i){Bn(e.schema,n)||(e.schema=n);let r={};for(let{name:a}of n)i[a]!==void 0&&(r[a]=i[a]);Ue(e,r),e.hass=t}function ar(e){let t=document.createElement("ha-form");return t.computeLabel=n=>n.label,t.addEventListener("value-changed",n=>{if(n.stopPropagation(),n.target!==t||!n.detail?.value)return;let i={},r=tt(t);for(let{name:a}of t.schema){let o=n.detail.value[a];Bn(o,r[a])||(i[a]=o)}Object.keys(i).length&&e(i)}),t}function or(e,t){let n={...e};for(let[i,r]of Object.entries(t))r===void 0||r===""||r===null?delete n[i]:n[i]=r;return n}var qn=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._accounts=[]}set value(t){this._value=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}_emit(t){Bn(this._value,t)||(this._value=t,this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t},bubbles:!0,composed:!0})))}_rules(){return Array.isArray(this._value?.rules)?this._value.rules:[]}_updateRules(t){this._emit({...this._value,rules:t})}_build(){let t=document.createElement("style");t.textContent=":host{display:block}details{margin:8px 0;padding:8px;border:1px solid var(--divider-color,#888);border-radius:8px}summary{cursor:pointer;min-height:32px;line-height:32px}button{cursor:pointer;font:inherit;color:var(--primary-text-color);background:var(--secondary-background-color);border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;min-height:40px}button:disabled{opacity:.5}.actions{display:flex;flex-wrap:wrap;gap:4px;margin-block:8px}",this._global=ar(n=>this._emit(or(this._value,n))),this._list=document.createElement("div"),this._add=document.createElement("button"),this._add.type="button",this._add.addEventListener("click",()=>{this._updateRules([...this._rules(),{trigger:"template",template:"{{ false }}",action:{action:"none"}}]),this._rows.at(-1).row.open=!0}),this.shadowRoot.append(t,this._global,this._list,this._add)}_createRow(){let t=document.createElement("details"),n=document.createElement("summary"),i={row:t,summary:n};i.form=ar(a=>{let o=[...this._rules()],s=this._rows.indexOf(i);s<0||(o[s]=or(o[s],a),this._updateRules(o))});let r=document.createElement("div");r.className="actions";for(let a of["up","down","remove"]){let o=document.createElement("button");o.type="button",o.addEventListener("click",()=>{let s=[...this._rules()],l=this._rows.indexOf(i);if(l<0)return;let p=l+(a==="up"?-1:1);a==="remove"?s.splice(l,1):p>=0&&p<s.length&&([s[l],s[p]]=[s[p],s[l]]),this._updateRules(s),a!=="remove"&&(i.row.open=!1,this._rows[p].row.open=!0,this._rows[p].summary.focus())}),r.append(o),i[a]=o}t.append(n,i.form,r),this._list.append(t),this._rows.push(i)}_loadAccounts(){let{user:t,connection:n,callWS:i}=this._hass;this._identity===t?.id&&this._admin===t?.is_admin&&this._connection===n||(Object.assign(this,{_identity:t?.id,_admin:t?.is_admin,_connection:n}),this._accounts=t?.id?[{value:t.id,label:t.name||t.id}]:[],!(!t?.is_admin||!i)&&this._hass.callWS({type:"config/auth/list"}).then(r=>{this._identity!==t.id||this._connection!==n||!this._admin||(this._accounts=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{}))}_render(){if(!this.isConnected||!this._hass)return;this._global||this._build();let t=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=Lo[t],i=!!this._value&&this._value.enabled!==!1,r=[ye("enabled",n.enabled,{boolean:{}})];if(i&&(this._loadAccounts(),r.push(sr(n,this._accounts,this._value.users))),rr(this._global,this._hass,r,{...this._value,enabled:i}),this._list.hidden=this._add.hidden=!i,this._add.textContent=n.add,!i)return;let a=this._rules();for(;this._rows.length<a.length;)this._createRow();for(;this._rows.length>a.length;)this._rows.pop().row.remove();a.forEach((o,s)=>{let l=o||{},p=this._rows[s];p.summary.textContent=l.name||n.rule+" "+(s+1)+(l.trigger?" · "+(n[l.trigger]||l.trigger):"");for(let c of["up","down","remove"])p[c].textContent=n[c];p.up.disabled=s===0,p.down.disabled=s===a.length-1,rr(p.form,this._hass,No(l,n,this._accounts),{...l,enabled:l.enabled!==!1,return_mode:lr(l)})})}};customElements.get("signature-reactions-editor")||customElements.define("signature-reactions-editor",qn);var cr=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),Zt=e=>!!(e&&typeof e=="object"&&!Array.isArray(e)),Gt=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),Po=(e,t)=>Object.hasOwn(e??{},t),Vn=e=>e==null||e==="",Un={text:{}},st={entity:{}},To={entity:{multiple:!0}},Ze={boolean:{}},Hn={ui_action:{}},Se=(e,t,n=1)=>({number:{mode:"box",...e==null?{}:{min:e},...t==null?{}:{max:t},step:n}}),at=(e,t=!1)=>({choices:e,multiple:t}),W=(e,t,n,i=Un,r={})=>({name:e,fr:t,en:n,selector:i,...r}),$n=[["apparent_temperature","Ressenti","Feels like"],["humidity","Humidité","Humidity"],["pressure","Pression","Pressure"],["wind_speed","Vent","Wind speed"],["wind_gust_speed","Rafales","Wind gusts"],["wind_bearing","Direction du vent","Wind direction"],["precipitation","Précipitations","Precipitation"],["uv_index","Indice UV","UV index"]],jo=new Set($n.map(([e])=>e));function We(e,t,n,i,r){return{id:e,fr:t,en:n,scope:i,fields:r}}var ot=[],Io=[["Haut gauche","Top left"],["Milieu gauche","Middle left"],["Bas gauche","Bottom left"],["Haut droite","Top right"],["Milieu droite","Middle right"],["Bas droite","Bottom right"]],Oo=[W("enabled","Afficher cet emplacement","Show this slot",Ze,{kind:"slot_enabled"}),W("name","Nom","Name"),W("icon","Icône","Icon",{icon:{}}),W("color","Couleur","Color"),W("primary_entity","Entité principale","Primary entity",st,{key:"primary",kind:"entity_src"}),W("primary_text","Valeur principale en texte ou modèle","Primary text or template",Un,{key:"primary",kind:"text_src"}),W("primary_unit","Unité principale","Primary unit"),W("primary_precision","Décimales de la valeur principale","Primary decimals",Se(0,6)),W("secondary_entity","Entité secondaire","Secondary entity",st,{key:"secondary",kind:"entity_src"}),W("secondary_text","Valeur secondaire en texte ou modèle","Secondary text or template",Un,{key:"secondary",kind:"text_src"}),W("secondary_unit","Unité secondaire","Secondary unit"),W("secondary_precision","Décimales de la valeur secondaire","Secondary decimals",Se(0,6)),W("flow_entity","Entité contrôlant les flèches","Entity controlling arrows",st),W("flow_unit","Unité du flux","Flow unit"),W("invert_flow","Inverser le sens du flux","Reverse flow direction",Ze,{fallback:!1}),W("animate","Animer les flèches","Animate arrows",Ze,{fallback:!0}),W("tap_action","Appui sur le bloc","Slot tap action",Hn),W("primary_tap_action","Appui sur la valeur principale","Primary tap action",Hn),W("secondary_tap_action","Appui sur la valeur secondaire","Secondary tap action",Hn)],Fo=[["imports","Import depuis le réseau","Grid imports"],["solar","Production solaire","Solar generation"],["discharges","Décharge des batteries","Battery discharge"],["charges","Charge des batteries","Battery charging"],["exports","Injection vers le réseau","Grid exports"]];function Do(e){switch(e){case"flow":return[We("main","","",ot,[W("height","Hauteur à trois rangées (px)","Three-row height (px)",Se(280,600)),W("deadband","Seuil minimal d’animation","Animation deadband",Se(0,null,"any"))]),...Io.map(([t,n],i)=>We("slot"+(i+1),i+1+" · "+t,i+1+" · "+n,["slots",String(i+1)],Oo))];case"daily_history":return[We("main","","",ot,[W("days","Nombre de jours","Days",Se(1,366)),W("visible_rows","Lignes visibles","Visible rows",Se(1,366)),W("positive_only","Valeurs positives uniquement","Positive values only",Ze),W("value_label","Titre de la colonne","Value column title"),W("unit","Unité","Unit")])];case"energy_balance":return[We("main","","",ot,[...Fo.map(([t,n,i])=>W(t,n,i,To)),W("unit","Unité des compteurs","Counter unit"),W("time_zone","Fuseau horaire","Time zone")]),...[["Réseau","Grid"],["Solaire","Solar"],["Batterie","Battery"]].map(([t,n],i)=>We("segment"+i,t,n,["segments",i],[W("name","Libellé","Label"),W("color","Couleur","Color")]))];case"weather":return[We("main","","",ot,[W("presentation","Présentation météo","Forecast display",at([["strip","Bandeau tablette","Tablet strip"],["ribbon","Ruban de prévisions","Forecast ribbon"],["ranges","Plages de température","Temperature ranges"],["summary","Synthèse","Summary"]]),{fallback:"strip"}),W("forecast_type","Période","Forecast type",at([["auto","Automatique","Automatic"],["daily","Jours","Daily"],["hourly","Heures","Hourly"],["twice_daily","Jour et nuit","Day and night"]]),{auto:"auto"}),W("count","Nombre de prévisions","Number of forecasts",Se(1,12)),W("precision","Décimales des prévisions","Forecast decimals",Se(0,1)),W("message_entity","Entité du message (facultatif)","Message entity (optional)",{entity:{domain:["input_text","text","sensor"]}},{when:t=>(t.presentation??"strip")==="strip"}),W("show_clock","Afficher l’heure et la date","Show clock and date",Ze,{fallback:!0,when:t=>(t.presentation??"strip")==="strip"}),W("show_current","Conditions actuelles","Current conditions",at([["auto","Automatique","Automatic"],["yes","Afficher","Show"],["no","Masquer","Hide"]]),{kind:"tri",when:t=>(t.presentation??"strip")!=="strip"}),W("show_details","Afficher le détail sélectionné","Show selected forecast detail",Ze,{fallback:!0,when:t=>(t.presentation??"strip")!=="strip"})]),We("metrics","Mesures actuelles","Current measurements",ot,[W("current_precision","Décimales de la température actuelle","Current temperature decimals",Se(0,2)),W("metric_mode","Sélection des mesures","Metric selection",at([["auto","Automatique","Automatic"],["list","Liste personnalisée","Custom list"]]),{key:"current_metrics",kind:"metric_mode"}),W("current_metrics","Mesures affichées","Visible measurements",at($n,!0),{when:t=>Array.isArray(t.current_metrics)})]),...[["temperature","Température","Temperature"],["condition","Conditions météo","Weather condition"],...$n].map(([t,n,i])=>We("local"+t,"Source locale · "+n,"Local source · "+i,["local",t],[W("entity","Entité","Entity",st),W("attribute","Attribut","Attribute"),W("unit","Unité","Unit"),W("scale","Multiplicateur","Multiplier",Se(null,null,"any")),W("precision","Décimales","Decimal places",Se(0,2))]))];case"wind_rose":return[We("main","","",ot,[W("direction_entity","Autre entité de direction (facultatif)","Override direction entity (optional)",st),W("speed_entity","Entité de vitesse du vent","Wind speed entity",st),W("hours","Période initiale","Initial period",at([["1","1 heure","1 hour"],["24","1 jour","1 day"],["168","1 semaine","1 week"]]),{kind:"numeric_choice",fallback:24}),W("show_period_buttons","Afficher les boutons de période","Show period buttons",Ze,{fallback:!0}),W("direction_offset","Correction de direction (°)","Direction offset (°)",Se(null,null,"any")),W("calm_threshold","Seuil de calme","Calm threshold",Se(0,null,"any"),{when:t=>!!t.speed_entity}),W("refresh_interval","Actualisation de l’historique (secondes)","History refresh (seconds)",Se(60,null)),W("color","Couleur des secteurs","Sector color")])];default:return[]}}function Jn(e,t){return t.reduce((n,i)=>n?.[i],e)}function dr(e,t){let n=Jn(e,t);return t[0]==="local"&&typeof n=="string"?{entity:n}:n??{}}function ur(e,t,n){if(!t.length)return n;let[i,...r]=t,a=ur(e?.[i],r,n),o=Array.isArray(e)||typeof i=="number"?[...Array.isArray(e)?e:[]]:{...e};return a===void 0&&!Array.isArray(o)?delete o[i]:o[i]=a,o}function Wo(e,t,n){let i=e[t.key??t.name];switch(t.kind){case"slot_enabled":return n&&i!==!1;case"tri":return i===void 0?"auto":i?"yes":"no";case"entity_src":return Gt(i)?i:void 0;case"text_src":return Gt(i)?void 0:i;case"metric_mode":return Array.isArray(i)?"list":"auto";case"numeric_choice":return String(i??t.fallback);default:return i??t.auto??t.fallback}}function pr(e,t){let n={},i=dr(e,t.scope);for(let r of t.fields){if(r.when&&!r.when(e))continue;let a=Wo(i,r,Jn(e,t.scope)!=null);a!==void 0&&(n[r.name]=a)}return n}function Ro(e,t,n){let i=Jn(e,t.scope),r=pr(e,t),a={...dr(e,t.scope)},o=!1;for(let l of t.fields){if(l.when&&!l.when(e))continue;let p=l.key??l.name,c=n[l.name];if(cr(r[l.name],c)||!Po(n,l.name)&&(l.fallback!==void 0||l.auto||["metric_mode","tri","slot_enabled"].includes(l.kind)))continue;let u=c;l.kind==="tri"?u=c==="yes"?!0:c==="no"?!1:void 0:l.kind==="metric_mode"?u=c==="list"?[]:void 0:l.kind==="numeric_choice"?u=Vn(c)?void 0:Number(c):l.auto&&c===l.auto&&(u=void 0),l.kind==="entity_src"&&!Gt(u)&&(u=void 0),!(l.kind==="text_src"&&Vn(u)&&Gt(a[p]))&&(p==="current_metrics"&&l.name==="current_metrics"&&Array.isArray(c)&&(u=[...c,...(e.current_metrics??[]).filter(h=>!jo.has(h)&&!c.includes(h))]),Vn(u)?delete a[p]:a[p]=u,o=!0)}if(!o)return e;t.scope[0]==="local"&&!Zt(i)&&Object.keys(a).every(l=>l==="entity")&&(a=a.entity),Zt(a)&&!Object.keys(a).length&&(a=void 0);let s=ur(e,t.scope,a);return t.scope.length&&Zt(s[t.scope[0]])&&!Object.keys(s[t.scope[0]]).length&&delete s[t.scope[0]],cr(e,s)?e:s}var qo=":host { display:block } details { margin:6px 0; border:1px solid var(--divider-color); border-radius:12px; padding:0 12px } summary { min-height:42px; display:list-item; align-content:center; cursor:pointer; font:inherit } ha-form { display:block; margin:4px 0 10px } summary:focus-visible { outline:2px solid var(--primary-color) }";function Bo(e,t){let n=e.selector;return n.choices&&(n={select:{mode:"dropdown",multiple:n.multiple,options:n.choices.map(([i,r,a])=>({value:i,label:t==="fr"?r:a}))}}),{name:e.name,label:e[t],selector:n}}var Kn=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._value=t,this.render()}get value(){return this._value}set hass(t){this._hass=t,this.render()}connectedCallback(){this.render()}render(){if(!this.isConnected||!this._hass||!this._value)return;let t=(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=this._value.layout;if(this.layout!==n||this.language!==t){this.layout=n,this.language=t,this.groups=[];let i=document.createElement("style");i.textContent=qo,this.shadowRoot.replaceChildren(i);for(let r of Do(n))this.addSection(r)}for(let i of this.groups)this.refreshSection(i)}addSection(t){let n=this.shadowRoot,i={sec:t};if(t.id!=="main"){n=document.createElement("details");let r=document.createElement("summary");r.textContent=t[this.language],n.append(r),this.shadowRoot.append(n),n.addEventListener("toggle",()=>this.refreshSection(i)),i.details=n}i.parent=n,this.groups.push(i)}refreshSection(t){let{sec:n,parent:i,details:r}=t;if(r&&(r.hidden=this.layout==="weather"&&(this._value.presentation??"strip")==="strip",r.hidden||!r.open))return;if(!t.form){let p=document.createElement("ha-form");p.computeLabel=c=>c.label,p.addEventListener("value-changed",c=>{if(c.target!==p||(c.stopPropagation(),!Zt(c.detail?.value)))return;let u=Ro(this._value,n,c.detail.value);u!==this._value&&(this._value=u,this.render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:u},bubbles:!0,composed:!0})))}),i.append(p),t.form=p}let a=t.form,o=n.fields.filter(p=>!p.when||p.when(this._value)),s=o.map(p=>p.name).join("|");s!==t.schemaKey&&(a.schema=o.map(p=>Bo(p,this.language)),t.schemaKey=s);let l=pr(this._value,n);a.hass=this._hass,Ue(a,l)}};customElements.get("signature-data-editor")||customElements.define("signature-data-editor",Kn);var Xe=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),Ge=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),Qt=e=>typeof e=="string"&&/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(e),hr=["off","idle","standby","unknown","unavailable"],Vo=[{condition:"state",state_not:hr}];function Gn(e){return e?.length?Xe(e,Vo)?"active":Xe(e,[{condition:"state",state:"on"}])?"on":Xe(e,[{condition:"state",state:"playing"}])?"playing":"custom":"always"}function gr(e){return e.illustration!==void 0?"illustration":"image"}function Xn(e,t){switch(t){case"family":return Fn(yt(e));case"preset":return e.preset??"default";case"layout":return e.layout??"compact";case"alert_badge":return e.alert_manager!==!1&&e.alert_manager?.show_badge!==!1;case"image_url":{let n=e[gr(e)];return Ge(n)?n.image:n}case"secondary_text":return Ge(e.secondary)?e.secondary.text:Qt(e.secondary)?void 0:e.secondary;case"secondary_entity":return Qt(e.secondary)?e.secondary:e.secondary?.entity;case"path":return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:e.path;case"room_mode":return e.room_mode??(e.illustration||e.image?"illustrated":"classic");case"variant":return e.variant??(e.layout==="header"?"page":"classic");case"media_layout":return e.media_layout??"classic";case"mode":return e.mode??"light";case"role":return e.role??"next";case"secondary_attribute":return e.secondary?.attribute;case"visibility_preset":return Gn(e.visibility);case"square_mode":return e.controls==="measure"?"measure":"default";case"controls":return e.controls===!1?"none":["native",void 0].includes(e.controls)?"auto":e.controls;case"type":case"compact_mode":return e[t]??"default";case"value_style":return e[t]??"text";case"control":return e[t]??"auto";default:return e[t]}}function Pe(e,t,n){n==null||n===""?delete e[t]:e[t]=n}function br(e,t,n,i){if(Xe(Xn(e,t),n))return e;let r={...e};switch(t){case"family":return br(e,"layout",nt[n]?.[0]??"compact",i);case"preset":if(n==="default")delete r.preset;else{r.preset=n;let a=n==="hue"?"light.":"calendar.",o=Object.keys(i?.states||{}).find(s=>s.startsWith(a));o&&!r.entity?.startsWith(a)&&(r.entity=o),n==="irrigation"&&!r.calendar&&o&&(r.calendar=o)}break;case"layout":if(r.layout=n,["compact","panel"].includes(n)||delete r.preset,n==="navigation"&&!Array.isArray(r.items)){let a=globalThis.location?.pathname,o=(i?.language||i?.locale?.language||"").startsWith("fr");r.items=[{name:o?"Accueil":"Home",icon:"mdi:home",path:a&&a!=="/"?a:"/lovelace/0"}]}if(n==="activities"&&Array.isArray(r.items)&&(r.items=r.items.filter(a=>a?.entity)),n==="daily_history"&&!r.entity&&(r.entity=Object.keys(i?.states||{}).find(a=>a.startsWith("sensor."))),n==="weather"&&!r.entity?.startsWith("weather.")&&(r.entity=Object.keys(i?.states||{}).find(a=>a.startsWith("weather."))),n==="wind_rose"&&!r.entity?.startsWith("sensor.")&&(r.entity=Object.keys(i?.states||{}).find(a=>a.startsWith("sensor.")&&/wind|direction/.test(a))),n==="activities"&&!Array.isArray(r.items)&&(r.items=r.entity?[{entity:r.entity}]:[]),["compact","square"].includes(n)&&!r.entity){let a=r.items?.find(o=>o?.entity)?.entity??Object.keys(i?.states||{}).find(o=>o.startsWith("sensor."))??Object.keys(i?.states||{})[0];a&&(r.entity=a)}break;case"alert_badge":{n===!0&&e.alert_manager===!1?delete r.alert_manager:r.alert_manager={...Ge(e.alert_manager)?e.alert_manager:{},show_badge:n};break}case"image_url":{let a=gr(e);Ge(e[a])?(r[a]={...e[a]},Pe(r[a],"image",n)):Pe(r,a,n);break}case"path":e.tap_action?.action==="navigate"?(r.tap_action={...e.tap_action},Pe(r.tap_action,"navigation_path",n),Object.hasOwn(e,"path")&&Pe(r,"path",n)):Pe(r,"path",n);break;case"secondary_entity":case"secondary_attribute":case"secondary_text":{if(!Ge(e.secondary)&&t==="secondary_text"&&!Qt(e.secondary))Pe(r,"secondary",n);else{let a=Ge(e.secondary)?{...e.secondary}:{};Qt(e.secondary)?a.entity=e.secondary:e.secondary!=null&&!Ge(e.secondary)&&(a.text=e.secondary),Pe(a,t.slice(10),n),Object.keys(a).length?r.secondary=a:delete r.secondary}break}case"square_mode":Pe(r,"controls",n==="measure"?"measure":void 0);break;case"visibility_preset":n==="always"?delete r.visibility:n==="active"?r.visibility=[{condition:"state",state_not:[...hr]}]:(n==="on"||n==="playing")&&(r.visibility=[{condition:"state",state:n}]);break;default:Pe(r,t,n)}return r}var Yt={...Ji,styles:["CSS personnalisé","Custom CSS"],layout:["Présentation","Layout"],entity:["Entité","Entity"],name:["Nom","Name"],icon:["Icône","Icon"],alert_badge:["Afficher le badge d’alerte","Show alert badge"],hide_empty:["Masquer le carrousel vide","Hide empty carousel"],secondary_text:["Texte secondaire personnalisé","Custom secondary text"],secondary_entity:["Entité secondaire","Secondary entity"],secondary_attribute:["Attribut secondaire","Secondary attribute"],image_url:["URL de l’illustration","Artwork URL"],compact_mode:["Disposition","Arrangement"],controls:["Commandes","Controls"],value_style:["Style de la valeur","Value style"],square_mode:["Disposition","Arrangement"],auto_height:["Hauteur automatique","Automatic height"],color:["Couleur","Color"],control:["Commande intégrée","Inline control"],visibility_preset:["Afficher cette activité","Show this activity"],type:["Type de sous-bouton","Sub-button type"],show_state:["Afficher l’état","Show state"],tap_action:["Appui","Tap"],hold_action:["Appui long","Hold"],double_tap_action:["Double appui","Double tap"],actions:["Actions","Actions"],appearance:["Apparence","Appearance"],items:["Activités","Activities"],sub_buttons:["Sous-boutons","Sub-buttons"],addItem:["Ajouter une activité","Add activity"],addSub:["Ajouter un sous-bouton","Add sub-button"],newItem:["Nouvelle activité","New activity"],newSub:["Nouveau sous-bouton","New sub-button"],remove:["Supprimer","Remove"],up:["Monter","Move up"],down:["Descendre","Move down"]},yr={...Yi,family:Zi,preset:Xi,layout:[["compact","Compact","Compact"],["square","Carré","Square"],["activities","Activités","Activities"]],controls:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["toggle","Interrupteur","Switch"],["number","Nombre","Number"],["cover","Volet","Cover"],["climate","Thermostat","Thermostat"],["media","Lecteur multimédia","Media player"],["select","Liste","Select"]],compact_mode:[["default","Standard","Standard"],["value","Valeur en grand","Large value"]],value_style:[["text","Texte","Text"],["button","Bouton","Button"]],square_mode:[["default","Standard","Standard"],["measure","Mesure","Measurement"]],control:[["auto","Automatique","Automatic"],["none","Aucune","None"],["power","Marche / arrêt","Power"],["play_pause","Lecture / pause","Play / pause"],["volume","Volume","Volume"]],visibility_preset:[["always","Toujours","Always"],["active","Quand elle est active","When active"],["on","Quand elle est allumée","When on"],["playing","Pendant la lecture","While playing"]],type:[["default","Standard","Standard"],["switch","Interrupteur","Switch"]]};function mr(e,t,n){let i=n??yr[e],r;return i?r={select:{mode:"dropdown",options:i.map(([a,o,s])=>({value:a,label:t?s:o}))}}:e==="styles"?r={text:{multiline:!0}}:e==="path"?r={navigation:{}}:e==="calendar"?r={entity:{domain:"calendar"}}:e==="entity"||e.endsWith("_entity")?r={entity:{}}:e==="room_control_columns"?r={number:{mode:"box",min:1,max:6,step:1}}:["footer_width","footer_bottom_offset","mobile_margin"].includes(e)?r={number:{mode:"box",min:0}}:e==="stations"?r={select:{options:[],custom_value:!0,multiple:!0}}:e==="lights"?r={entity:{domain:"light",multiple:!0}}:["information","scenes","palette"].includes(e)?r={object:{}}:e==="icon"?r={icon:{}}:["alert_badge","hide_empty","auto_height","show_state","media_progress"].includes(e)?r={boolean:{}}:e.endsWith("_action")?r={ui_action:{}}:r={text:{}},{name:e,label:Yt[e][t],selector:r}}var fr=e=>typeof e=="string"?{entity:e}:e||{},Zn=["tap_action","hold_action","double_tap_action"],Xt;function Ho(){return customElements.get("ha-form")?Promise.resolve():(Xt||(Xt=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement(),!customElements.get("ha-form"))throw new Error("Home Assistant form unavailable")})().finally(()=>{Xt=void 0})),Xt)}var Yn=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._forms=[],this._itemLists=new Map}setConfig(t){Xe(this._config,t)||(this._itemLists.clear(),this._draft=void 0),this._config=t,this._render()}set hass(t){let n=(t?.language||t?.locale?.language||"en").startsWith("fr")?0:1;if(this._hass=t,n!==this._language&&(this._structure=void 0),this._language=n,!this._structure)this._render();else{for(let{form:i}of this._forms)i.hass=t;this._custom?.forEach(({element:i})=>{i.hass=t})}}connectedCallback(){this._loadError=!1,this._render()}_loadForm(){this._loading||this._loadError||(this._loading=!0,Ho().then(()=>{this._loading=!1,this._render()},()=>{if(this._loading=!1,this._loadError=!0,!this.isConnected)return;let t=document.createElement("p");t.setAttribute("role","alert"),t.textContent=this._language?"The Home Assistant form could not be loaded.":"Le formulaire Home Assistant n’a pas pu être chargé.",this.shadowRoot.replaceChildren(t),this._button(this.shadowRoot,this._language?"Retry":"Réessayer",()=>{this._loadError=!1,this._render()})}))}_emit(t){if(!Xe(this._config,t)){if(t.layout!==this._config.layout){let n=yt(this._config);["navigation","activities"].includes(n)&&this._itemLists.set(n,this._config.items),this._itemLists.has(t.layout)&&(t={...t},Pe(t,"items",this._itemLists.get(t.layout)))}this._config=t,this._render(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}}_details(t,n,i){let r=document.createElement("details");r.dataset.key=i,r.open=this._open.has(i);let a=document.createElement("summary");return a.textContent=n,r.append(a),t.append(r),r}_form(t,n,i,r){let a=document.createElement("ha-form");a.hass=this._hass,a.schema=n.map(o=>Array.isArray(o)?mr(o[0],this._language,o[1]):mr(o,this._language)),a.computeLabel=o=>o.label,a.addEventListener("value-changed",o=>{if(o.stopPropagation(),o.target!==a||!o.detail?.value)return;let s=i(),l=s;for(let{name:p}of a.schema){let c=Xn(s,p),u=o.detail.value[p];u===void 0&&(c===void 0||!Object.hasOwn(tt(a),p))||c==null&&(u===""||u===!1)||Xe(c,u)||(l=br(l,p,u,this._hass))}l!==s&&r(l)}),this._forms.push({form:a,read:i}),t.append(a)}_button(t,n,i,{icon:r,disabled:a}={}){let o=document.createElement("button");if(o.type="button",o.disabled=!!a,o.title=n,r){o.setAttribute("aria-label",n);let s=document.createElement("ha-icon");s.icon=r,o.append(s)}else o.textContent=n;o.addEventListener("click",i),t.append(o)}_list(t,n){let i=n==="items"&&this._config.layout==="navigation",r=n==="items"&&!i,a=this._config[n]||[];if(!Array.isArray(a)||a.some(c=>c?.buttons||c?.group)||!r&&!this._config[n]&&this._config.sub_button)return;let o=c=>Yt[c][this._language],s=document.createElement("section"),l=document.createElement("h3");l.textContent=o(i?"links":n),s.append(l),t.append(s);let p=r&&this._draft;for(let c=0;c<a.length+ +!!p;c++){let u=c>=a.length,h=()=>fr(u?this._draft:this._config[n]?.[c]),m=h(),g=o(i?"newLink":r?"newItem":"newSub"),y=this._details(s,m.name||this._hass.states?.[m.entity]?.attributes.friendly_name||m.entity||g,n+c);y.firstElementChild.dataset.row=String(c),u&&(y.open=!0);let f=M=>{if(r&&!M.entity){u&&(this._draft=M,this._render());return}let S=[...this._config[n]||[]];S[c]=M,u&&(this._draft=void 0),this._emit({...this._config,[n]:S})},x=this._config.layout==="square"?["badge","Badge","Badge"]:["mode_badge","Badge de mode","Mode badge"],k=i?["name","icon",...!m.tap_action||m.tap_action.action==="navigate"?["path"]:[],"entity"]:r?["entity","name","control","icon","image_url"]:["entity","name",["type",[...yr.type,x]],"icon","show_state"];r&&Gn(m.visibility)!=="custom"&&k.push("visibility_preset"),this._form(y,k,h,f),this._form(this._details(y,o("actions"),n+c+"actions"),Zn,h,f);let A=document.createElement("div");A.className="tools",y.append(A);let z=M=>{if(u){this._draft=void 0,this._render();return}let S=[...this._config[n]],[N]=S.splice(c,1);M&&S.splice(c+M,0,N),this._structure=void 0,this._emit({...this._config,[n]:S})};u||(this._button(A,o("up"),()=>z(-1),{icon:"mdi:arrow-up",disabled:c===0}),this._button(A,o("down"),()=>z(1),{icon:"mdi:arrow-down",disabled:c===a.length-1})),this._button(A,o("remove"),()=>z(0),{icon:"mdi:delete-outline"})}this._button(s,o(i?"addLink":r?"addItem":"addSub"),()=>{if(r)this._draft={},this._render();else{let c=[...this._config[n]||[],{}];this._emit({...this._config,[n]:c});let u=this.shadowRoot.querySelector('summary[data-row="'+(c.length-1)+'"]');u&&(u.parentElement.open=!0,u.focus())}},{disabled:!!p})}_component(t,n,i){let r=document.createElement(n),a=i&&"signature_"+i;r.addEventListener("value-changed",o=>{if(o.target!==r)return;if(o.stopPropagation(),!i){this._emit(o.detail.value);return}let s={...this._config};delete s[a],Pe(s,i,o.detail.value),this._emit(s)}),this._custom.push({element:r,option:i,alias:a}),t.append(r)}_render(){if(!this._config||!this._hass||!this.isConnected)return;if(!customElements.get("ha-form")){this._loadForm();return}let t=this._config,n=t.layout||"compact",i=n==="activities",r=n==="navigation",a=i||r?"items":"sub_buttons",o=Fn(n),s=!t.preset&&["compact","square"].includes(n),l=["weather","flow"].includes(o);i||(this._draft=void 0);let p=t[a],c=JSON.stringify([this._language,n,t.preset,t.mode,t.role,t.media_layout,t.entity?.startsWith("media_player."),Array.isArray(p)?p.map(m=>[!!(m?.buttons||m?.group),Gn(m?.visibility)==="custom",r&&!!m?.tap_action&&m.tap_action.action!=="navigate"]):typeof p,!!t.sub_button,!!this._draft]),u=()=>this._config,h=m=>this._emit(m);if(this._structure!==c){this._open=new Set([...this.shadowRoot.querySelectorAll("details[open]")].map(k=>k.dataset.key)),this._structure=c,this._forms=[],this._custom=[];let m=document.createElement("style");m.textContent=":host{display:block;color:var(--primary-text-color)}ha-form,section,details{display:block;margin-block:8px}details{border:1px solid var(--divider-color);border-radius:12px;padding:8px 12px}summary{cursor:pointer;min-height:32px;line-height:32px}h3{font-size:1rem;font-weight:600;margin:16px 0 4px}.tools{display:flex;gap:4px;justify-content:flex-end}button{min-height:40px;padding:4px 12px;border:0;border-radius:12px;background:var(--secondary-background-color);color:var(--primary-text-color);font:inherit;cursor:pointer}button:disabled{opacity:.42;cursor:default}button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color)}button ha-icon{--mdc-icon-size:18px}";let g=document.createElement("div");this.shadowRoot.replaceChildren(m,g);let y=k=>Yt[k][this._language];this._form(g,["family",...i?[]:[["layout",Gi.filter(([k])=>nt[o].includes(k))]]],u,h),["compact","panel"].includes(n)&&this._form(g,["preset"],u,h),this._form(g,i?["name","hide_empty","alert_badge"]:r||n==="flow"||n==="energy_balance"?["name","alert_badge"]:["entity","name","icon","alert_badge"],u,h);let f=Qi(t);if(f.length&&this._form(g,f,u,h),l&&this._component(g,"signature-data-editor"),s){let k=n==="square"?["square_mode","auto_height"]:["compact_mode","value_style","controls"];this._form(g,k,u,h);let A=this._details(g,y("appearance"),"appearance");this._form(A,["image_url","color","secondary_entity","secondary_attribute","secondary_text"],u,h),this._form(this._details(g,y("actions"),"actions"),Zn,u,h)}!s&&!i&&!r&&!l&&(this._form(this._details(g,y("appearance"),"appearance"),["image_url","color"],u,h),this._form(this._details(g,y("actions"),"actions"),Zn,u,h));let x=!t.preset||t.preset==="hue"&&t.mode==="animation"||t.preset==="irrigation"&&t.role==="weekdays";!l&&x&&this._list(g,a),this._form(this._details(g,y("styles"),"styles"),["styles"],u,h);for(let k of["pin","reactions"]){let A=this._details(g,y(k),k),z=()=>{!A.open||A.children.length>1||(this._component(A,"signature-"+k+"-editor",k),this._refreshCustom())};A.addEventListener("toggle",z),z()}}for(let{form:m,read:g}of this._forms){let y={},f=g();for(let{name:x}of m.schema){let k=Xn(f,x);k!==void 0&&(y[x]=k)}Ue(m,y)}this._refreshCustom();for(let m of this.shadowRoot.querySelectorAll("summary[data-row]")){let g=fr(p?.[Number(m.dataset.row)]||this._draft);m.textContent=g.name||this._hass.states?.[g.entity]?.attributes.friendly_name||g.entity||Yt[r?"newLink":i?"newItem":"newSub"][this._language]}}_refreshCustom(){this._custom?.forEach(({element:t,option:n,alias:i})=>{t.hass=this._hass,n&&(t.cardConfig=this._config),t.value=n?this._config[n]??this._config[i]:this._config})}};customElements.get("signature-card-editor")||customElements.define("signature-card-editor",Yn);var xr=`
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
.heading button {text-align:inherit;display:flex;align-items:center;min-width:0;max-width:100%;border-radius:8px}
.heading .label {color:inherit;overflow-wrap:anywhere;white-space:normal}
.glyph {flex:none;display:inline-flex;align-items:center;justify-content:center;position:relative}
.heading .glyph {margin-inline-end:9px}
.heading .status {position:relative;display:inline-flex;width:12px;flex:none}
.group {min-width:0;display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.item {position:relative;display:inline-flex;align-items:center;justify-content:center;gap:6px;max-width:100%;min-width:0}
.item .caption {min-width:0;overflow-wrap:anywhere;color:var(--primary-text-color)}
.item .status {position:absolute;inset-block-start:2px;inset-inline-end:2px}
.item select {position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
.structure-header .item {
  background:var(--ha-card-background,var(--card-background-color,var(--secondary-background-color)));
  border-radius:var(--signature-header-button-border-radius,24px);color:var(--primary-text-color);
  height:44px;padding:0 14px;font-size:var(--signature-secondary-font-size,13px);
  font-weight:var(--signature-font-weight-normal,400);
}
.structure-header .select-item {padding:0!important}
.structure-header .select-item .select-face {width:100%;height:100%;background:transparent;border-radius:inherit}
.chevron {--mdc-icon-size:16px}
.page {display:grid;grid-template-columns:minmax(0,1fr) auto;gap:16px;align-items:center;padding:6px 0}
.page .heading {font-size:var(--signature-header-font-size,38px);font-weight:var(--signature-font-weight-bold,700);line-height:1.15;letter-spacing:-1.2px}
.page .group {justify-content:flex-end}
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
  .page {display:flex;flex-wrap:wrap;column-gap:8px;row-gap:12px}
  .page .heading {flex:100000 0 auto;width:max-content;max-width:100%}
  .page .group {flex:0 1 auto;width:max-content;max-width:100%;justify-content:flex-end}
  .page .item {flex:0 0 auto;min-width:0;padding-inline:9px;gap:4px}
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
`;var en=new WeakMap,vr={action:"none"},wr={action:"more-info"};function lt(e,t,n,i){let r=Number(e??t);return Number.isFinite(r)?Math.min(i,Math.max(n,r)):t}function Uo(e){return{width:lt(e.footer_width,420,120,2400),bottom:lt(e.footer_bottom_offset,16,0,500),margin:lt(e.mobile_margin,24,0,48),blur:lt(e.blur,18,0,32),opacity:lt(e.opacity,45,0,100)}}function $o(e){return e.tap_action!==void 0?e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0:e.path}function Ko(e,t){let n=new URL(t),i=o=>o.replace(/\/+$/,"")||"/",r=i(n.pathname),a=-1;for(let[o,s]of e.entries()){let l=$o(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let p=i(new URL(l,n).pathname);if(p===r)return o;a<0&&p.split("/")[1]&&p.split("/")[1]===r.split("/")[1]&&(a=o)}return a}function _r(e){return Array.isArray(e)?e.flatMap(t=>typeof t=="string"?[{entity:t}]:!t||typeof t!="object"?[]:Array.isArray(t.group)?_r(t.group).map(n=>({...n,visibility:[...t.visibility||[],...n.visibility||[]]})):[t]):[]}function Qn(e){let n=e.layout==="navigation"?e.items??e.sub_button?.bottom:e.sub_buttons??e.sub_button?.main??e.sub_button,i=e.sub_button_styles||{};return _r(n).map((r,a)=>{let o={...i[r.css_class]??i[a+1],...r},s=o.tap_action??(o.path?{action:"navigate",navigation_path:o.path}:o.entity?wr:vr);return{...o,tap_action:s}})}function Jo(e){for(let t=e;t;t=t.parentElement||t.getRootNode()?.host)if(t.localName==="ha-panel-lovelace")return t}function kr(e){if(!e.visible)return;let t=Ko(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let r=e.rows[i.index].control;n===t?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")}}function Zo(e){let t=()=>kr(e),n=["location-changed","popstate","hashchange"];for(let r of n)window.addEventListener(r,t);e.stopRoutes=()=>{for(let r of n)window.removeEventListener(r,t)};let i=Jo(e.root.host);if(i){let r=()=>{let a=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",a.left+"px"),e.card.style.setProperty("--panel-width",a.width+"px")};r(),e.observer=new ResizeObserver(r),e.observer.observe(i)}}function Go(e,t,n){let i=_("style");i.textContent=xr;let r=t==="navigation",a=_("ha-card",r?"structure-nav":"structure-header"),o=_(r?"nav":"div",r?"":n,a),s={root:e,card:a,frame:o,rows:[],rules:new Map,layout:t,variant:n};if(!r){let l=_(n==="section"?"h2":"h1","heading",o);s.heading=_("button","",l),s.headingArt=_("span","glyph",s.heading),s.headingText=_("span","label",s.heading),s.headingAlert=_("span","status",s.heading)}return s.group=_("div","group",o),r&&(s.empty=_("span","empty",o)),e.replaceChildren(i,a),en.set(e,s),r&&Zo(s),s}function Xo(e){let t=_("button","item",e.group),n=_("span","glyph",t),i=_("span","caption",t),r=_("span","status",t);return{control:t,art:n,caption:i,badge:r}}function Yo(e,t,n){if(!n){t.wrapper&&(t.wrapper.replaceWith(t.control),t.chevron.remove(),t.wrapper=t.select=t.chevron=t._options=void 0,t.control.classList.remove("select-face")),t.control.removeAttribute("tabindex");return}if(t.select)return;let i=_("div","item select-item");t.control.replaceWith(i),i.append(t.control),t.wrapper=i,t.control.classList.add("select-face"),t.chevron=de("mdi:chevron-down"),t.chevron.className="chevron",t.control.append(t.chevron),t.select=_("select","",i),t.select.addEventListener("change",()=>{let{entity:r}=t.item,a=r.split(".")[0],o=t.select.value;t.select.value=e.hass.states?.[r]?.state??"",ge(e.hass,e.root.host,r,{action:"perform-action",perform_action:a+".select_option",target:{entity_id:r},data:{option:o}},t.select)})}function Sr(e,t,n,i){let r=t.states?.[n],a=i.icon??r?.attributes?.icon,o=i.show_icon!==!1&&!!(a||n);e.hidden=!o,o&&((e._icon!==a||e._entity!==n||!e.firstChild)&&(e._icon=a,e._entity=n,e.replaceChildren(a?de(a):Ne(t,n,{}))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=r))}function Ar(e,t,n,i){let r=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],a=r.length&&le(t,{alert_manager:n},r);e.hidden=!a,!a&&e.firstChild&&e.replaceChildren(),a&&e.replaceChildren(a)}function Qo(e,t,n,i,r){let{hass:a,root:o,config:s}=e,l=n.entity,p=a.states?.[l],c=!i&&/^(input_select|select)\./.test(l)&&(n.type==="select"||n.select_attribute==="options");Yo(e,t,c),t.item=n,t.control.dataset.pinIndex=String(r+1);let u=t.wrapper||t.control;if(u.dataset.classes=n.css_class||"",n.feedback_entity){let f=Date.parse(a.states?.[n.feedback_entity]?.state),x=f+(Number(n.feedback_seconds)||3)*1e3-Date.now();clearTimeout(t.feedbackTimer);let k=Number.isFinite(f)&&f<=Date.now()&&x>0;u.toggleAttribute("data-feedback",k),k&&(t.feedbackTimer=setTimeout(()=>u.removeAttribute("data-feedback"),x))}else u.removeAttribute("data-feedback");t.select&&(t.select.dataset.pinIndex=t.control.dataset.pinIndex);let h=n.name??p?.attributes?.friendly_name??"",m=n.show_state||n.show_attribute||n.attribute||c?Ee(a,l,n.attribute):"",g=[n.show_name===!0||!i&&n.show_name!==!1&&n.name?h:"",m].filter(Boolean).join(" · ");q(t.caption,g),t.caption.hidden=!g;let y=[h||(i?n.path||n.tap_action?.navigation_path:l)||"",m].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",y),t.control.title=y,Sr(t.art,a,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),c){let f=p?.attributes?.options||[];t._options!==f&&(t.select.replaceChildren(...f.map(x=>new Option(x,x))),t._options=f),t.select.value=p?.state??"",t.select.setAttribute("aria-label",y),t.select.disabled=!f.length,t.control.tabIndex=-1,t.control.setAttribute("aria-hidden","true")}else t.control.removeAttribute("aria-hidden");if(!i){Ce(t.art,{...n,show_background:!1},a,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let f=n.color_thresholds?t.art.style.color:Z(n.background||n.color,""),x=t.wrapper||t.control;x.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":typeof n.background=="string"&&n.background.startsWith("color-mix(")?n.background:f?`color-mix(in srgb, ${f} 16%, var(--surface))`:"",x.style.opacity=n.opacity==null?"":String(lt(n.opacity,1,0,1))}Q(t.control,a,o.host,l,n),t.control.disabled=c||n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action,Ar(t.badge,a,ft(s.alert_manager,n.alert_manager),l)}function es(e,t){if(e.connection!==e.hass.connection){for(let a of e.rules.values())a.release();e.rules.clear(),e.connection=e.hass.connection}let n=new Map;function i(a,o){if(!a||a.enabled===!1)return;if(!gt(a)){if(Array.isArray(a.conditions))for(let c of a.conditions)i(c,o);return}let s=Rt(a,o),l=JSON.stringify(s);if(n.set(a,l),e.rules.has(l)||!e.connection?.subscribeMessage)return;let p={active:!0,release(){this.active=!1,this.stop?.()}};e.rules.set(l,p),Promise.resolve(e.connection.subscribeMessage(c=>{!p.active||c.result===p.result||(p.result=c.result,queueMicrotask(()=>{p.active&&e.root.host.isConnected&&Cr(e)}))},{type:"subscribe_condition",condition:s})).then(c=>{p.active?p.stop=c:c()}).catch(()=>{})}for(let a of t)if(Array.isArray(a.visibility))for(let o of a.visibility)i(o,a.entity);let r=new Set(n.values());for(let[a,o]of e.rules)r.has(a)||(o.release(),e.rules.delete(a));return n}function Cr(e){let{hass:t,config:n,card:i}=e,r=e.layout==="navigation";e.itemsConfig!==n&&(e.items=Qn(n),e.itemsConfig=n);let a=e.items,o=es(e,a),s=[];for(a.forEach((l,p)=>{let c=e.rows[p]??(e.rows[p]=Xo(e)),u=_e(t,l.visibility,l.entity,h=>e.rules.get(o.get(h))?.result);u&&Qo(e,c,l,r,p),(c.wrapper||c.control).hidden=!u,u&&s.push({...l,index:p})});e.rows.length>a.length;){let l=e.rows.pop();clearTimeout(l.feedbackTimer),(l.wrapper||l.control).remove()}if(e.group.hidden=!s.length,e.visible=s,r){e.frame.setAttribute("aria-label",n.name||"Navigation");let l=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",l),i.hidden=!s.length&&!l,e.empty.hidden=!!s.length,!s.length&&l&&q(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let p=Uo(n);for(let[c,u]of Object.entries(p))i.style.setProperty("--"+c,c==="opacity"?u+"%":u+"px");kr(e)}else{let l=n.entity,p=n.name??t.states?.[l]?.attributes?.friendly_name??l??"";q(e.headingText,String(p)),e.heading.setAttribute("aria-label",String(p)),Sr(e.headingArt,t,l,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.icon_opacity_unavailable!=null)&&Ce(e.headingArt,{...n,show_background:!1},t,l);let c=n.tap_action??(l?wr:vr);e.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,Q(e.heading,t,e.root.host,l,{...n,tap_action:c}),Ar(e.headingAlert,t,n.alert_manager,l)}}function Er(e,t,n,i){let r=i==="header"&&t.variant==="section"?"section":"page",a=en.get(e);(!a||a.layout!==i||a.variant!==r||a.card.parentNode!==e)&&(tn(e),a=Go(e,i,r)),a.config=t,a.hass=n,Cr(a)}var zr=(e,t,n)=>Er(e,t,n,"header"),Mr=(e,t,n)=>Er(e,t,n,"navigation");function tn(e){let t=en.get(e);if(t){en.delete(e);for(let n of t.rows)clearTimeout(n.feedbackTimer);t.stopRoutes?.(),t.observer?.disconnect();for(let n of t.rules.values())n.release()}}var Lr=new WeakMap;function nn(e,t,n,i=Date.now()){let r=[...new Set(t)].sort();if(!r.length||r.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let a;try{a=Ae(i,n)}catch{return Promise.resolve(null)}let o=e.connection||e,s=Lr.get(o);s||Lr.set(o,s=new Map);let l=JSON.stringify([e.user?.id,n,a,r]),p=s.get(l);if(p&&(p.pending||i-p.at<6e4))return p.promise;s.size>=128&&s.delete(s.keys().next().value);let c={at:i,pending:!0},u={type:"recorder/statistics_during_period",start_time:new Date(a).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:r,period:"5minute",types:["change"]};return c.promise=Promise.resolve().then(()=>e.callWS(u)).then(h=>{let m=new Map;for(let g of r){let y=null;for(let f of Array.isArray(h?.[g])?h[g]:[]){let x=new Date(f.start).getTime();x>=a&&x<i&&Number.isFinite(f.change)&&(y=(y??0)+f.change)}m.set(g,y)}return m}).catch(()=>null).finally(()=>{c.pending=!1}),s.set(l,c),c.promise}function ei(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function ct(e){if(!e)return null;let t=ei(e.statistic_ids),n=ei(e.subtract_statistic_ids??[]),i=ei(e.part_statistic_ids??[]),r=e.operation??"sum",a=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(a)||a<=0||n.some(s=>t.includes(s))||!["sum","remaining_percentage"].includes(r)||(r==="remaining_percentage"?!i.length||i.some(s=>!t.includes(s)):i.length))return null;let o=[...new Set([...t,...n,...i])];return o.length>16?null:{total:t,subtract:n,part:i,operation:r,ids:o,factor:e.negate===!0?-a:a}}function ti(e,t){if(!e||!t||e.ids.some(a=>!Number.isFinite(t.get(a))))return null;let n=a=>a.reduce((o,s)=>o+t.get(s),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let r=i*e.factor;return Number.isFinite(r)?r:null}var Nr=`
:host {display:block;min-width:0;container-type:inline-size}
* {box-sizing:border-box}
[hidden] {display:none!important}
ha-card {
  --surface:var(--signature-card-background,var(--ha-card-background,var(--card-background-color,#fff)));
  --ink:var(--primary-text-color,#202124);
  --muted:var(--secondary-text-color,#72777c);
  --control-surface:var(--signature-control-background,color-mix(in srgb,var(--ink) 6%,var(--surface)));
  --art:var(--signature-illustration-size,80px);
  display:grid;position:relative;min-width:0;isolation:isolate;color:var(--ink);
  background:var(--surface);border:1px solid var(--signature-card-border-color,color-mix(in srgb,var(--ink) 5%,transparent));
  border-radius:var(--signature-card-border-radius,22px);box-shadow:var(--signature-card-box-shadow,var(--ha-card-box-shadow,0 2px 10px rgb(0 0 0/.035)));
  font-family:var(--signature-font-family,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif);
}
button,select,input {font:inherit;color:inherit}
button {border:0;background:transparent;padding:0;cursor:pointer;touch-action:manipulation}
button:focus-visible,select:focus-visible,input:focus-visible {outline:2px solid var(--primary-color,#2196f3);outline-offset:-2px}
.surface {position:absolute;inset:0;border-radius:inherit;width:100%;height:100%;z-index:0}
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
.sub[role=switch] {padding-inline:6px}
.sub[role=switch]::after {content:"";width:21px;height:12px;border-radius:10px;background:radial-gradient(circle at 6px 6px,white 4px,transparent 4.5px),var(--muted)}
.sub[role=switch][aria-checked=true]::after {background:radial-gradient(circle at 15px 6px,white 4px,transparent 4.5px),var(--accent)}
.progress {display:flex;gap:7px;align-items:center;font-size:11px;color:var(--muted)}
progress {flex:1;min-width:0;width:100%;height:4px;accent-color:var(--accent);border:0;border-radius:99px;overflow:hidden}
progress::-webkit-progress-bar {background:var(--control-surface)}
progress::-webkit-progress-value {background:var(--accent);border-radius:inherit}
.room {min-height:156px;padding:8px;gap:5px}
.room.illustrated {padding-block:6px;gap:3px;min-height:max(148px,calc(var(--art) + 68px))}
.room .body {padding:2px 4px;align-items:center}
.room.illustrated .body {padding-block:0;grid-template-rows:minmax(38px,auto) minmax(32px,1fr) auto;row-gap:2px}
.room.illustrated .header {align-self:start;transform:translateY(5px)}
.room.illustrated .room-temperature .number {font-size:clamp(20px,14cqw,var(--signature-temperature-font-size,30px))}
.room.illustrated {--art:min(var(--signature-illustration-size,80px),max(0px,100cqw - 112px))}
.room .name {white-space:normal;overflow-wrap:anywhere}
.room .metrics {justify-content:flex-start;gap:8px}
.room .metric {flex:0 1 auto}
.room .room-humidity .number,.room .state .number {font-size:17px}
.room.state-value .state .number {font-size:var(--signature-value-font-size,28px)}
.room .footer {align-self:end;width:100%;padding-top:5px}
.room .footer.divider {border-top:1px solid var(--divider-color,color-mix(in srgb,var(--ink) 12%,transparent))}
.room .commands {display:grid;width:100%;grid-template-columns:repeat(var(--columns,4),minmax(0,1fr));gap:4px;align-items:center}
.room .commands .sub {min-width:0;height:44px;min-height:44px;background:transparent;overflow:hidden}
.room .commands .sub .glyph {height:36px;width:36px;max-width:100%;border-radius:50%}
.room .commands .command .glyph {height:24px;width:24px}
.room .metrics.in-header {grid-row:1;align-self:start;justify-self:end}
.room .header.with-metrics {padding-right:clamp(48px,24cqw,110px)}
.room .body>.detail {grid-row:3;grid-column:1/-1}
.panel {min-height:118px;padding:10px 12px;gap:3px}
.panel .body {min-height:0}
.panel .metrics {align-self:center}
.panel.heading {min-height:100px;padding:8px 18px}
.heading .body {grid-template-rows:minmax(32px,max-content) auto auto;gap:0 8px;align-content:center}
.heading .name {font-size:calc(var(--signature-name-font-size,14px) + 12px);white-space:normal;overflow-wrap:anywhere}
.heading .body:has(.header[hidden]) .label {line-height:20px}
.heading .value {min-height:44px;align-items:center;font-weight:400;color:var(--muted)}
.heading .number {font-size:calc(var(--signature-secondary-font-size,13px) + 3px)}
@container(min-width:521px) and (max-width:760px) {
  .panel.heading {min-height:114px}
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
.panel.media.aligned {min-height:132px;--art:76px}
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
  .panel.heading {padding-inline:12px}
  .heading .body {grid-template-rows:minmax(28px,max-content) auto auto}
  .heading .name {font-size:calc(var(--signature-name-font-size,14px) + 8px)}
  .panel.strip {padding-block:13px}
  .panel.strip .metrics {display:grid;gap:4px}
  .strip .metric {grid-template-columns:minmax(0,1fr) auto;grid-template-rows:16px minmax(36px,max-content);gap:4px}
  .strip .label,.strip .value {grid-column:1}
  .strip .detail {grid-row:1;grid-column:2;justify-self:end}
  .strip .inline-commands {grid-row:2}
}
@container(max-width:300px){.room:not(.illustrated),.panel:not(.expanded){--art:min(var(--signature-illustration-size,80px),25cqw)}.metrics{gap:4px}}
`;var xt=new WeakMap,Ye={action:"more-info"},Re={action:"none"},vt=e=>e===!0||e==="true",ts=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),rn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Tr(e,t,n){if(t=String(t??""),!(e._value===t&&e._bold===n)){if(e._value=t,e._bold=n,!n){q(e,t);return}e.replaceChildren(...t.split(/\*\*(.+?)\*\*/g).map((i,r)=>{if(!(r%2))return document.createTextNode(i);let a=_("strong");return a.textContent=i,a}))}}function ut(e,t,n,i,r){let a=i?.tap_action??r;e.disabled=(!a||a.action==="none")&&!i?.hold_action&&!i?.double_tap_action,Q(e,t.hass,t.root.host,n,{...i,tap_action:a||Re})}function jr(e){let t=e.sub_button||{},n=e.sub_buttons??(Array.isArray(t)?t:[...t.main||[],...t.bottom||[]]);return Array.isArray(n)?n.flatMap(r=>Array.isArray(r?.buttons)?r.buttons:[r]).map((r,a)=>{let o=typeof r=="string"?{entity:r}:r;if(!o||typeof o!="object")return null;let s=e.sub_button_styles?.[o.css_class]??e.sub_button_styles?.[a+1];return{...o,...s,entity:o.entity||e.entity,index:a+1}}).filter(Boolean):[]}function wt(e,t){return String(e.css_class||"").split(/\s+/).includes(t)}function ns(e,t){let n=jr(e).filter(h=>_e(t,h.visibility??h.conditions,h.entity)),i=n.find(h=>wt(h,"room-temperature")),r=n.find(h=>wt(h,"room-humidity")),a=e.room_mode==="illustrated"||!e.room_mode&&!!(e.illustration||e.image),o=(h,m,g)=>h?{...h,label:"",cls:g}:m?{entity:m,label:"",cls:g}:null,s=o(i,e.temperature_entity,"room-temperature"),l=o(r,e.humidity_entity,"room-humidity"),c=(e.state!=null||e.entity&&(e.show_state??!s))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null,u=c?[c]:[s,a?null:l].filter(Boolean);return{illustrated:a,metrics:u,buttons:n.filter(h=>h!==i&&h!==r)}}function is(e,t){let n=e.primary_enabled==null||vt(e.primary_enabled),i=[];if(n&&e.show_state!==!1&&(e.entity||e.state!=null||e.statistics)){let r=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.variant==="heading"&&!e.title||e.title&&e.title!==r);i.push({...e,label:a?r:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[r,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||vt(a.enabled))&&_e(t,a.visibility,a.entity)&&i.push({...a,label:a.name,slot:r+2}),i.filter(o=>!o.primary).length===2)break;return i}function Ir(e,t){let n=e.states[t.entity],i=n?.attributes||{},r=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,a=t.state??(r&&(i.media_title||i.app_name)||Ee(e,t.entity)),o=[r&&(i.media_artist||i.media_series_title),i.source,je(e,t.secondary,t.entity).text],s=new Set([String(a).trim().toLowerCase()]),l=o.flatMap(p=>p?String(p).split("·"):[]).map(p=>p.trim()).filter(p=>{let c=p.toLowerCase();return!p||s.has(c)?!1:(s.add(c),!0)}).join(" · ");return{active:!!r,title:a,detail:l}}function ni(e,t,n,i){let r=t.states[n],a=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,r?.attributes?.icon,r?.attributes?.entity_picture]);a!==e._artKey&&(e._artKey=a,e.replaceChildren(Ne(t,n,i))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=r)}function rs(e){let t=_("style");t.textContent=Nr;let n=_("ha-card"),i=_("button","surface",n),r=_("div","body",n),a=_("div","header",r),o=_("div","glyph",a),s=_("div","name",a),l=_("div","metrics",r),p=_("button","detail",r),c=_("div","art",r),u=_("div","art-inner",c),h=_("button","art-trigger",c),m=_("div","badges",a),g=_("div","alert",r),y=_("div","footer",n),f=_("div","commands",y),x=_("div","native",y),k=_("div","progress",n),A=_("span","elapsed",k),z=_("progress","",k),M=_("span","total",k),S={root:e,card:n,surface:i,body:r,header:a,glyph:o,name:s,metrics:l,detail:p,artwork:c,artInner:u,artButton:h,badges:m,alert:g,footer:y,commands:f,native:x,progress:k,elapsed:A,bar:z,total:M,rows:new Map,subs:new Map};return e.replaceChildren(t,n),xt.set(e,S),S}function Or(e,t,n,i){let r=xt.get(e);(!r||r.card.parentNode!==e)&&(an(e),r=rs(e)),r.config=t,r.hass=n;let a=r.card;a.className=i,a.classList.toggle("multiline",!!t.multiline),a.classList.toggle("no-hover",t.hover===!1||t.room_hover===!1),a.style.setProperty("--accent",Z(t.color));let o=Z(t.border_color,"");a.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";vt(t.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),a.style.setProperty("--base-background",s||"var(--surface)"),a.style.backgroundColor="var(--base-background)";let l=se(t),p=le(n,t,l);return r.alert.replaceChildren(...p?[p]:[]),r.badges.classList.toggle("with-alert",!!p),xe(a,n,t,l),ut(r.surface,r,t.entity,t,rn(t.entity)?Ye:Re),r.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),r}function Fr(e,t,n){let{config:i,hass:r}=e;q(e.name,t),e.glyph.hidden=!n,n&&(ni(e.glyph,r,i.entity,{icon:i.icon}),Ce(e.glyph,i,r,i.entity)),e.header.hidden=!t&&!n&&e.badges.hidden}function Dr(e,t,n){let{hass:i,config:r}=e;if(n){ni(e.artInner,i,r.entity,t);let s=e.artInner.firstChild;n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let a=F(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",a>0&&a<=1?a:1);let o=n?e.body:e.header;return e.badges.parentNode!==o&&o.append(e.badges),!!n}function as(e){let t=_("div","metric"),n=_("div","label",t),i=_("button","value",t),r=_("span","metric-icon",i),a=_("span","number",i),o=_("span","unit",i),s=_("button","detail",t),l=_("div","inline-commands",t);return{el:t,label:n,value:i,glyph:r,number:a,unit:o,detail:s,inline:l}}function os(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function Pr(e,t,n){let i=Math.max(0,Math.min(6,Math.trunc(F(t.decimals)??2)));return{value:n===null?"—":new Intl.NumberFormat(e.locale?.language||e.language,{minimumFractionDigits:i,maximumFractionDigits:i}).format(n),unit:n===null?"":t.unit||""}}function dt(e,t,n,i){let{hass:r}=t,a;n.statistics?a=Pr(r,n.statistics,ti(ct(n.statistics),i)):a=n.state!=null?os(n.state,n.unit):Te(r,n.entity,n.attribute),q(e.number,a.value),q(e.unit,n.unit??a.unit);let o=n.tap_action??(rn(n.entity)?Ye:Re);ut(e.value,t,n.entity,{...n,tap_action:o,hold_action:n.hold_action??(rn(n.entity)?Ye:Re)},o),e.value.setAttribute("aria-label",[n.label,a.value,n.unit??a.unit].filter(Boolean).join(" "));let s=je(r,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let l=Pr(r,n.secondary_statistics,ti(ct(n.secondary_statistics),e.secondaryValid?i:null));s.text=[l.value,l.unit].filter(Boolean).join(" ")}Tr(e.detail,s.text,t.config.secondary_bold),e.detail.hidden=!s.text,ut(e.detail,t,s.entity||n.entity,{},s.entity?Ye:o),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function ii(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),q(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(de(n.icon))),Ce(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,dt(e,t,n,null);return}let r=ct(n.statistics),a=ct(n.secondary_statistics);if(!r){e.request=null,dt(e,t,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...r.ids,...a?.ids||[]])];e.secondaryValid=!!a&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=e.secondaryValid?s:r.ids,p=Date.now(),c;try{c=Ae(p,o)}catch{e.request=null,dt(e,t,n,null);return}let u=JSON.stringify([i.user?.id,o,c,l]),h=i.connection||i;if((e.statisticsKey!==u||e.connection!==h)&&(e.statisticsKey=u,e.connection=h,e.changes=null),document.hidden){dt(e,t,n,e.changes);return}let m=nn(i,l,o,p);e.request!==m&&(e.request=m,m.then(g=>{if(!(e.request!==m||!e.el.isConnected||xt.get(t.root)!==t)){if(Ae(Date.now(),o)!==c){ii(e,t,e.item);return}e.changes=g,dt(e,t,e.item,g)}})),dt(e,t,n,e.changes)}function ss(e){let t=[...e.rows.values()].some(n=>ct(n.item?.statistics));t!==!!e.refreshStatistics&&(t?(e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!document.hidden){for(let n of e.rows.values())n.item.statistics&&ii(n,e,n.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics),document.hidden||(e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10))):Wr(e))}function Wr(e){clearTimeout(e.statisticsTimer),e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function Rr(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function qr(e,t){let n=new Set;t.forEach((i,r)=>{let a=i.slot??i.cls??r;n.add(a);let o=e.rows.get(a);o||e.rows.set(a,o=as(e)),Rr(e.metrics,o.el,r),ii(o,e,i)});for(let[i,r]of e.rows)n.has(i)||(r.request=null,r.el.remove(),e.rows.delete(i));ss(e),e.metrics.hidden=t.length===0}function ls(e,t){let n=t.sub_button_type==="select"||t.type==="select";if(n)return{...Ot(e.root.host),selector:n};let i=_("button","sub"),r=_("span","glyph",i),a=_("span","caption",i);return{el:i,glyph:r,caption:a,selector:!1}}function cs(e,t,n){let{hass:i}=t,r=e.el,a=i.states[n.entity],o=n.name??a?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,r.dataset.classes=n.css_class||"",r.dataset.pinIndex=n.index,r.setAttribute("aria-label",o||"Commande"),r.title=o,e.selector){e.update(i,n.entity,o,s);return}let l=n.active==null?!!a&&!ts(a.state):vt(n.active),p=n.type==="badge"||wt(n,"room-status"),c=n.type==="switch"?"switch":"button";r.className=["sub",n.type||"",l?"active":""].join(" "),r.setAttribute("role",c),c==="switch"?r.setAttribute("aria-checked",String(l)):r.removeAttribute("aria-checked");let u=[];!p&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&u.push(o),!p&&(n.show_state||n.show_attribute||n.attribute)&&u.push(Ee(i,n.entity,n.attribute)),q(e.caption,u.join(" ")),e.caption.hidden=!u.length,e.glyph.hidden=n.show_icon===!1,ni(e.glyph,i,n.entity,{icon:n.icon});let h=t.config.room_auto_colors!==!1&&l&&a?.attributes?.rgb_color,m=Array.isArray(h)&&h.length===3&&h.every(Number.isFinite)?"rgb("+h.join(",")+")":void 0,g=n.color||m||(l?t.config.color:"var(--secondary-text-color)");r.style.setProperty("--accent",Z(g)),Ce(e.glyph,{...n,color:g,show_background:!p&&n.show_background!==!1},i,n.entity);let y=Z(n.icon_outline_color,"");e.glyph.style.webkitTextStroke=y?"1.5px "+y:"";let f=c==="switch"?{action:"toggle"}:rn(n.entity)?Ye:Re;ut(r,t,n.entity,n,f),s&&(r.disabled=!0),r.dataset.disabled=String(s),s&&Q(r,i,t.root.host,n.entity,{tap_action:Re,hold_action:Re,double_tap_action:Re})}function Br(e,t,n){let i=new Set,r=new Map;for(let a of t){let o=n(a,r);if(!o)continue;let s=a.index;i.add(s);let l=e.subs.get(s),p=a.sub_button_type==="select"||a.type==="select";(!l||l.selector!==p)&&(l?.el.remove(),l=ls(e,a),e.subs.set(s,l));let c=r.get(o)||0;Rr(o,l.el,c),cs(l,e,a),r.set(o,c+1)}for(let[a,o]of e.subs)i.has(a)||(o.el.remove(),e.subs.delete(a));return e.commands.hidden=!r.get(e.commands),e.badges.hidden=!r.get(e.badges),r}function Vr(e,t){let n=e.config,i=t?JSON.stringify([n.entity,n.hide]):"";e.controlKey!==i&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=i,t&&(e.nativeControls=Dt(e.native,{entity:n.entity,controls:"media",hide:n.hide},e.root.host))),e.nativeControls?.update(e.hass),t||(e.native.hidden=!0)}function ri(e,t){let n=e.config,r=t&&n.media_layout==="aligned"&&n.media_progress===!0&&Ir(e.hass,n).active?$t(e.hass.states[n.entity]):null,a=r?.duration!=null?r:null,o=t?null:F(n.progress?.value);e.progress.hidden=!a&&o===null,e.elapsed.hidden=e.total.hidden=!a,a?(q(e.elapsed,Je(a.position)),q(e.total,Je(a.duration)),e.bar.max=Math.max(1,a.duration),e.bar.value=a.position,e.bar.setAttribute("aria-label",Je(a.position)+" / "+Je(a.duration))):o!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,o)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=Z(n.progress?.color,"var(--accent)"),a?.ticking&&!e.tick?e.tick=setInterval(()=>{e.root.host.isConnected?ri(e,!0):(clearInterval(e.tick),e.tick=null)},1e3):!a?.ticking&&e.tick&&(clearInterval(e.tick),e.tick=null)}function Hr(e,t,n){let i=Or(e,t,n,"room"),r=ns(t,n),a=Math.max(1,Math.min(6,Math.round(F(t.room_control_columns)??4)));i.card.style.setProperty("--columns",a),i.card.classList.toggle("illustrated",r.illustrated),i.card.classList.toggle("state-value",vt(t.room_state_as_value)),Dr(i,t,r.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0;let o=Z(t.icon_border_color,"");i.artInner.style.boxShadow=o?"inset 0 0 0 2px "+o:"",qr(i,r.metrics);let s=je(n,t.secondary,t.entity);Tr(i.detail,s.text,t.secondary_bold),i.detail.hidden=!s.text,ut(i.detail,i,s.entity,{},s.entity?Ye:Re);let l=t.room_measures_position==="header"&&!r.illustrated&&!s.text&&!r.metrics.some(h=>h.cls==="state");i.metrics.classList.toggle("in-header",l),i.header.classList.toggle("with-metrics",l);let p=Br(i,r.buttons,h=>h.type==="badge"||wt(h,"room-status")?i.badges:i.commands),c=Math.ceil((p.get(i.commands)||0)/a),u=Math.max(0,c-(l?2:1))*48;i.card.style.minHeight=r.illustrated?"calc(max(148px,var(--art) + 68px) + "+u+"px)":(s.text?180:156)+u+"px",i.footer.classList.toggle("divider",t.room_show_divider!==!1),i.footer.hidden=i.commands.hidden,Fr(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!r.illustrated&&t.show_icon!==!1),Vr(i,!1),ri(i,!1)}function Ur(e,t,n){let i=Or(e,t,n,"panel"),r=t.entity?.startsWith("media_player."),a=!r&&["heading","strip"].includes(t.variant)?t.variant:"classic";i.card.classList.add(a),i.card.style.minHeight="",i.card.classList.toggle("media",!!r),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=t,s;if(r){let m=["expanded","aligned"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(m);let g=Ir(n,t),y=n.states[t.entity]?.attributes.entity_picture,f=m==="classic"||g.active;f?m==="expanded"&&(o={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}}):o={...t,icon:"mdi:speaker",illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!1}};let x=f&&o.illustration?.media_artwork===!0&&typeof y=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(y)&&!/[\x00-\x1f\x7f]/.test(y)?y:"";i.card.classList.toggle("art-tint",!!x),i.card.style.setProperty("--media-image",x?"url("+JSON.stringify(x)+")":"none"),s=[{entity:t.entity,state:g.title,secondary:g.detail,tap_action:t.value_tap_action,slot:1}]}else s=is(t,n);let l=!!(o.illustration||o.image);Dr(i,o,a!=="strip"&&l),i.artButton.hidden=!0,qr(i,s);let p=jr(t).filter(m=>_e(n,m.visibility??m.conditions,m.entity)),c=r&&p.find(m=>wt(m,"signature-media-open"));c&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=c.index,i.artButton.setAttribute("aria-label",c.name||"Détails"),ut(i.artButton,i,c.entity,c,Ye)):delete i.artButton.dataset.pinIndex,Br(i,p,(m,g)=>m===c&&!i.artwork.hidden?null:m.type==="badge"?i.badges:a==="strip"&&m.column?i.rows.get(Number(m.column))?.inline:(g.get(i.commands)||0)<3?i.commands:null);let u=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",h=a==="classic"||a==="heading"&&!s.some(m=>m.primary);Fr(i,t.title||(h?u:""),!1),Vr(i,r),ri(i,r),i.footer.hidden=i.commands.hidden&&i.native.hidden}function an(e){let t=xt.get(e);if(t){xt.delete(e),Wr(t);for(let n of t.rows.values())n.request=null;clearInterval(t.tick),t.nativeControls?.dispose()}}function D(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function G(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function j(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&D(i,"class",t),i}function on(e,t){let n=j("style");n.textContent=t;let i=j("ha-card");return e.replaceChildren(n,i),i}function sn(e,t,n){let i=new Set(se(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let r=[...i],a=le(t,n,r);a?(e.badge||(e.badge=j("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(a)):e.badge&&(e.badge.remove(),e.badge=void 0),xe(e.host,t,n,r)}var _t=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en",ds={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"};function ln(e,t){let n=e.locale?.number_format,i=n==="system"?void 0:ds[n]??_t(e);return new Intl.NumberFormat(i,{...t,useGrouping:n!=="none"})}var $r=`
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
`;var cn=new WeakMap,ai=e=>e&&!["unknown","unavailable"].includes(e.state);function us(e,t,n,i,r,a=r(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=e.filter(p=>p&&p.datetime!=null).map(p=>({...p,date:new Date(p.datetime)})).filter(p=>Number.isFinite(p.date.getTime())&&(t==="hourly"?p.date.getTime()>=o:r(p.date)>=a)).sort((p,c)=>p.date-c.date).slice(0,n),l=s.flatMap(p=>[F(p.temperature),F(p.templow)]).filter(p=>p!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function ps(e){let t=on(e,$r),n=j("div","sw-canvas"),i=j("div","sw-clock"),r=j("time"),a=j("span");i.append(r,a),i.hidden=!0;let o=j("div","sw-current"),s=j("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=j("div"),p=j("div","sw-name"),c=j("div","sw-condition");l.append(p,c);let u=j("button","sw-current-temperature");u.type="button";let h=j("span"),m=j("span","sw-current-unit");u.append(h,m),o.append(s,l,u);let g=j("div","sw-current-metrics"),y=j("div","sw-toolbar"),f=j("div","sw-tabs");D(f,"role","group"),y.appendChild(f);let x=j("div","sw-forecast"),k=j("div","sw-status");D(k,"role","status");let A=j("div","sw-message"),z=j("ha-icon"),M=j("span");D(A,"role","status"),D(z,"aria-hidden","true"),A.append(z,M),A.hidden=!0;let S=j("div","sw-detail");D(S,"aria-live","polite");let N=j("span","sw-detail-title");S.appendChild(N),n.append(i,o,g,y,x,k,A,S),t.appendChild(n);let d={host:t,canvas:n,current:o,currentIcon:s,name:p,condition:c,temperature:u,temperatureValue:h,temperatureUnit:m,metrics:g,toolbar:y,tabs:f,forecast:x,status:k,detail:S,detailTitle:N,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};d.moreInfo=(L,w)=>{L.stopPropagation(),w&&ge(d.hass,e.host,w,{action:"more-info"},L.currentTarget)},u.addEventListener("click",L=>d.moreInfo(L,d.temperatureEntity)),d.stopSubscription=()=>{let L=d.subscription;L&&(L.active=!1,L.unsubscribe&&Promise.resolve(L.unsubscribe()).catch(()=>{}),d.subscription=null)},d.dispose=()=>{d.disposed=!0,d.stopSubscription(),d.connection?.removeEventListener?.("ready",d.retryForecast),clearTimeout(d.clockTimer),document.removeEventListener("visibilitychange",d.visibility),t.remove()},d.scheduleClock=()=>{if(clearTimeout(d.clockTimer),d.disposed||document.hidden)return;let L=d.layout==="strip"&&d.options.show_clock!==!1?6e4:36e5;d.clockTimer=setTimeout(()=>{d.render(!0),d.scheduleClock()},L-Date.now()%L+20)},d.visibility=()=>{document.hidden||d.render(!0),d.scheduleClock()},document.addEventListener("visibilitychange",d.visibility),d.retryForecast=()=>{d.phase!=="error"||d.disposed||(d.subscriptionKey=null,d.subscribe(),d.render())},d.subscribe=()=>{d.phase==="error"&&d.weather!==d.failedWeather&&(d.subscriptionKey=null);let L=[d.connection,d.entity,d.period,!!ai(d.weather),d.types.includes(d.period)];if(d.subscriptionKey&&L.every((C,E)=>C===d.subscriptionKey[E]))return;if(d.stopSubscription(),d.subscriptionKey=L,d.phase=ai(d.weather)?d.types.includes(d.period)?"loading":"unsupported":"unavailable",d.phase==="unavailable"?d.forecasts={}:d.phase==="unsupported"&&delete d.forecasts[d.period],d.phase!=="loading"||!d.connection?.subscribeMessage){d.phase==="loading"&&(d.phase="unavailable");return}let w=d.subscription={active:!0};d.connection.subscribeMessage(C=>{!w.active||d.disposed||(d.forecasts[d.period]=Array.isArray(C.forecast)?C.forecast:[],d.recordInputs=null,d.phase="ready",d.render(!0))},{type:"weather/subscribe_forecast",forecast_type:d.period,entity_id:d.entity}).then(C=>{w.active?w.unsubscribe=C:Promise.resolve(C()).catch(()=>{})}).catch(()=>{!w.active||d.disposed||(d.forecasts[d.period]=[],d.failedWeather=d.weather,d.phase="error",d.render(!0))})},d.readCurrent=L=>{let w=d.options.local?.[L],C=typeof w=="string"?{entity:w}:w||{},E=w!==void 0?d.hass.states[C.entity]:d.weather,O=ai(E)?w!==void 0?C.attribute?E.attributes?.[C.attribute]:E.state:L==="condition"?E.state:E.attributes?.[L]:null,U=L==="temperature"||L==="apparent_temperature"?"temperature_unit":L==="wind_speed"||L==="wind_gust_speed"?"wind_speed_unit":L==="precipitation"?"precipitation_unit":L==="pressure"?"pressure_unit":"",X={humidity:"%",uv_index:"",wind_bearing:"°"},ee=C.unit??(w!==void 0&&!C.attribute?E?.attributes?.unit_of_measurement:null)??E?.attributes?.[U]??X[L]??d.weather?.attributes?.[U]??"",$=L==="condition"?O==null?null:String(O):L==="wind_bearing"&&F(O)===null&&O!=null&&String(O).trim()?String(O):F(O);return{value:$===null||typeof $=="string"?$:$*(F(C.scale)??1),unit:ee,entity:w!==void 0?C.entity:d.entity,precision:C.precision}},d.format=(L,w=0)=>{if(L===null)return"—";w=Math.floor(Math.max(0,Math.min(2,F(w)??0)));let C="number|"+w;return d.formatters.has(C)||d.formatters.set(C,ln(d.hass,{minimumFractionDigits:w,maximumFractionDigits:w})),d.formatters.get(C).format(Object.is(L,-0)?0:L)},d.date=(L,w)=>{let C="date|"+w;return d.formatters.has(C)||d.formatters.set(C,new Intl.DateTimeFormat(w==="key"?"en-CA":d.language,{timeZone:d.timeZone,...w==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:w==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(d.hass.locale?.time_format)?{hourCycle:d.hass.locale.time_format==="12"?"h12":"h23"}:{}}:w==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:w==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),d.formatters.get(C).format(L)},d.conditionName=L=>L?d.hass.localize?.("component.weather.entity_component._.state."+L)||d.labels.conditions[L]||L:d.labels.unavailable;let I={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};d.icon=(L,w)=>{D(L,"icon","mdi:"+(I[w]||"weather-cloudy")),L.style.color=["sunny","partlycloudy","clear-night"].includes(w)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(w)?"var(--sw-rain)":"var(--sw-cloud)"};let b={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return d.render=(L=!1)=>{if(d.disposed)return;let w=Object.values(d.options.local||{}).map(P=>d.hass.states[typeof P=="string"?P:P?.entity]),C=new Date,E=d.layout==="strip"&&d.options.message_entity?d.hass.states[d.options.message_entity]?.state?.trim():"",O=E&&E!=="unknown"&&E!=="unavailable"?E:"",U=[O,d.optionsKey,d.weather,d.language,d.numberFormat,d.timeZone,d.hass.locale?.time_format,d.hass.config?.unit_system?.temperature,d.forecasts[d.period],d.period,d.phase,d.selected,Math.floor(C.getTime()/36e5),...w];if(!L&&d.inputs&&U.length===d.inputs.length&&U.every((P,R)=>P===d.inputs[R]))return;if(d.inputs=U,A.hidden=!O,G(M,O),O){A.title=O;let R=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(O)?"mdi:cake-variant-outline":"mdi:message-text-outline";z.icon!==R&&(z.icon=R)}i.hidden=d.layout!=="strip"||d.options.show_clock===!1,i.hidden||(G(r,d.date(C,"hour")),r.dateTime=C.toISOString(),G(a,d.date(C,"shortdate")));let X=d.layout!=="strip"&&(d.options.show_current??(d.layout==="summary"||Object.keys(d.options.local||{}).length>0));if(d.current.hidden=!X,D(n,"data-layout",d.layout),D(n,"aria-label",d.options.name||d.configName||d.labels.weather),X){let P=d.readCurrent("temperature"),R=d.readCurrent("condition");G(d.name,d.options.name||d.configName||d.weather?.attributes?.friendly_name||d.labels.weather),G(d.condition,d.conditionName(R.value)),d.icon(d.currentIcon,R.value),G(d.temperatureValue,d.format(P.value,P.precision??d.options.current_precision??1)),G(d.temperatureUnit,P.value===null?"":P.unit),d.temperatureEntity=P.entity,D(d.temperature,"aria-label",d.labels.temperature+" · "+d.temperatureValue.textContent+" "+d.temperatureUnit.textContent)}let ee=Array.isArray(d.options.current_metrics)?d.options.current_metrics:Object.keys(d.options.local||{}).filter(P=>b[P]);!ee.length&&!Array.isArray(d.options.current_metrics)&&ee.push("humidity","wind_speed");let $=new Set(ee.filter(P=>b[P])),J=[...$].join("|");Object.entries(d.metricNodes).forEach(([P,R])=>{R.el.hidden=!X||!$.has(P)});for(let P of $){let R=d.metricNodes[P];if(!R){let Y=j("button","sw-metric");Y.type="button";let oe=j("ha-icon");D(oe,"icon","mdi:"+b[P]),D(oe,"aria-hidden","true");let ke=j("span");Y.append(oe,ke),d.metrics.appendChild(Y),R=d.metricNodes[P]={el:Y,value:ke},Y.addEventListener("click",ze=>d.moreInfo(ze,R.entity))}let H=d.readCurrent(P);R.el.hidden=!X||d.options.local?.[P]===void 0&&H.value===null,R.entity=H.entity,G(R.value,typeof H.value=="string"?H.value:d.format(H.value,H.precision??(P==="precipitation"?1:0))+(H.value===null||!H.unit?"":" "+H.unit)),D(R.el,"aria-label",d.labels[P]+" · "+R.value.textContent),D(R.el,"title",d.labels[P]),d.metricOrder!==J&&d.metrics.appendChild(R.el)}d.metricOrder=J,d.metrics.hidden=!X||!Object.values(d.metricNodes).some(P=>!P.el.hidden);for(let[P,R]of Object.entries(d.tabNodes))R.hidden=d.layout!=="summary"||!d.types.includes(P);for(let P of d.types){if(!d.tabNodes[P]){let H=j("button","sw-tab");H.type="button",d.tabs.appendChild(H),d.tabNodes[P]=H,H.addEventListener("click",Y=>{Y.stopPropagation(),d.period!==P&&(d.period=P,d.selected=0,d.selectedDate=null,d.subscribe(),d.render(!0))})}let R=d.tabNodes[P];G(R,d.labels[P]),D(R,"aria-pressed",d.period===P),R.hidden=d.layout!=="summary"}d.tabs.hidden=d.layout!=="summary"||d.types.length<2,d.toolbar.hidden=d.tabs.hidden,D(d.tabs,"aria-label",d.labels.forecast);let ie=d.weather?.attributes?.temperature_unit||d.hass.config?.unit_system?.temperature||"",me=d.date(C,"key"),re=O?Math.min(d.count,2):d.count,ve=[d.forecasts[d.period],d.period,d.timeZone,re,Math.floor(C.getTime()/36e5),["loading","ready"].includes(d.phase)];if(!d.recordInputs||ve.some((P,R)=>P!==d.recordInputs[R])){let P=ve[5]?d.forecasts[d.period]||[]:[];d.recordCache=us(P,d.period,re,C,R=>d.date(R,"key"),me),d.recordInputs=ve}let{records:K,minimum:ce,maximum:qe}=d.recordCache;if(d.selectedDate){let P=K.findIndex(R=>R.datetime===d.selectedDate);d.selected=P<0?0:P}d.selected=Math.min(d.selected,Math.max(0,K.length-1)),d.selectedDate=K[d.selected]?.datetime||null,d.records=K;let Oe=qe-ce;if(K.forEach((P,R)=>{let H=d.entries[R];if(!H){let v=j("button","sw-entry");v.type="button";let T=j("span","sw-entry-label"),V=j("ha-icon","sw-entry-icon");D(V,"aria-hidden","true");let B=j("span","sw-high"),ne=j("span","sw-low"),he=j("span","sw-range"),Le=j("span","sw-range-fill"),Be=j("span","sw-range-point");D(he,"aria-hidden","true"),he.append(Le,Be),v.append(T,V,B,ne,he),d.forecast.appendChild(v),H=d.entries[R]={el:v,label:T,icon:V,high:B,low:ne,range:he,fill:Le,point:Be},v.addEventListener("click",we=>{we.stopPropagation(),d.selected=R,d.selectedDate=d.records[R]?.datetime,d.render(!0),d.layout==="strip"&&d.moreInfo(we,d.entity)})}let Y=F(P.temperature),oe=F(P.templow),ke=d.date(P.date,"key")===me?d.labels.today:d.date(P.date,"day"),ze=d.period==="hourly"?d.date(P.date,"hour"):ke+(d.period==="twice_daily"?`
`+(P.is_daytime===!1?d.labels.night:d.labels.day):"");G(H.label,ze),d.icon(H.icon,P.condition),G(H.high,d.format(Y,d.precision)+(Y===null?"":"°")),G(H.low,d.period==="hourly"?"":d.format(oe,d.precision)+(oe===null?"":"°")),H.low.hidden=d.period==="hourly"&&d.layout!=="ranges",H.el.hidden=!1;let Fe=Y!==null&&oe!==null&&Y!==oe;H.fill.hidden=!Fe,H.point.hidden=Fe||Y===null,H.fill.style.left=(Math.min(Y??0,oe??0)-ce)/Oe*100+"%",H.fill.style.width=Math.abs((Y??0)-(oe??0))/Oe*100+"%",H.point.style.left=((Y??0)-ce)/Oe*100+"%",D(H.el,"aria-pressed",R===d.selected),D(H.el,"aria-label",d.date(P.date,"full")+(d.period==="hourly"?" "+d.date(P.date,"hour"):d.period==="twice_daily"?" "+(P.is_daytime===!1?d.labels.night:d.labels.day):"")+" · "+d.conditionName(P.condition)+" · "+d.labels.maximum+" "+H.high.textContent+(d.period==="hourly"?"":" · "+d.labels.minimum+" "+H.low.textContent)+" "+ie)}),d.entries.slice(K.length).forEach(P=>{P.el.hidden=!0}),d.forecast.hidden=!K.length,d.status.hidden=!!K.length,G(d.status,d.labels[d.phase]||d.labels.empty),d.detail.hidden=d.layout==="strip"||d.options.show_details===!1||!K.length,K.length){let P=K[d.selected];G(d.detailTitle,(d.period==="hourly"?d.date(P.date,"hour"):d.date(P.date,"full"))+(d.period==="twice_daily"?" · "+(P.is_daytime===!1?d.labels.night:d.labels.day):"")+" · "+d.conditionName(P.condition));let R={precipitation_probability:{icon:"water-outline",unit:"%",name:d.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:d.weather?.attributes?.precipitation_unit||"",name:d.labels.precipitation,precision:1},wind_speed:{icon:"weather-windy",unit:d.weather?.attributes?.wind_speed_unit||"",name:d.labels.wind_speed}};for(let[H,Y]of Object.entries(R)){let oe=d.detailNodes[H];if(!oe){let ze=j("span","sw-detail-metric"),Fe=j("ha-icon"),v=j("span");D(Fe,"icon","mdi:"+Y.icon),D(Fe,"aria-hidden","true"),ze.append(Fe,v),S.appendChild(ze),oe=d.detailNodes[H]={el:ze,value:v}}let ke=F(P[H]);oe.el.hidden=ke===null,G(oe.value,d.format(ke,Y.precision)+(ke===null||!Y.unit?"":" "+Y.unit)),D(oe.el,"aria-label",Y.name+" · "+oe.value.textContent),D(oe.el,"title",Y.name)}}},d}function Kr(e){cn.get(e)?.dispose(),cn.delete(e)}function Jr(e,t,n){let i=cn.get(e),r=!i;i||(i=ps(e),cn.set(e,i));let a=i.layout,o=i.options?.show_clock;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,F(i.options.count)??(i.layout==="strip"?3:6)))),i.precision=Math.floor(Math.max(0,Math.min(1,F(i.options.precision)??0)));let s=_t(n),l=n.locale?.number_format,p=n.config?.time_zone||"UTC",c=[s,l,p,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=s,i.numberFormat=l,i.timeZone=p;let u=s.toLowerCase().startsWith("fr");(!i.labels||i.french!==u)&&(i.french=u,i.labels=u?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let h=i.options.entity||t.entity,m=n.connection;(i.entity!==h||i.connection!==m)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=h,i.connection=m,i.period=null,m?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[h];let g=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,y])=>g&y).map(([y])=>y),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),sn(i,n,t),(r||a!==i.layout||o!==t.show_clock)&&i.scheduleClock()}var Zr=`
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

`;var dn=new WeakMap;function ms(e,t){let n=F(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function Gr(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let r of e){let a=F(r.lu??r.lc),o=a===null?Date.parse(r.last_updated||r.last_changed):a*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:t(r.s??r.state)}))}return i?n:n.sort((r,a)=>r.time-a.time)}function fs(e,t,n,{directionEntity:i,speedEntity:r,offset:a=0,speedFactor:o=null,calmThreshold:s=0}){let l=Gr(e?.[i],S=>ms(S,a)),p=r?Gr(e?.[r],F):[],c=Array(16).fill(0),u=Array.from({length:16},()=>Array(4).fill(0)),h=Array(16).fill(0),m=Array(16).fill(null),g=0,y=0,f=t,x=null,k=null,A=0,z=0;for(;f<n;){for(;g<l.length&&l[g].time<=f;)x=l[g++].value;for(;y<p.length&&p[y].time<=f;)k=p[y++].value;let S=Math.min(n,l[g]?.time??n,p[y]?.time??n),N=S-f;if(!r||k!==null&&k>=0){if(r&&k<=s)A+=N;else if(x!==null){let d=Math.round(x/22.5)%16;if(c[d]+=N,z+=N,r&&N>0&&(h[d]+=k*N,m[d]=Math.max(m[d]??k,k),o!==null)){let I=k*o;u[d][I<5?0:I<10?1:I<20?2:3]+=N}}}f=S}let M=z?c.indexOf(Math.max(...c)):null;return{bins:c,speedBins:u,speedTotals:h,speedMaxima:m,wind:z,calm:A,covered:z+A,dominant:M,start:t,end:n}}function hs(e){let t=on(e,Zr),n=j("div","swr-card"),i=j("div","swr-toolbar"),r=j("div","swr-tabs");D(r,"role","group"),i.append(r);let a=j("div","swr-chart"),o=j("svg","swr-svg",!0);D(o,"viewBox","0 0 320 320"),D(o,"role","group");for(let w of[39,79,118]){let C=j("circle","swr-grid",!0);D(C,"cx",160),D(C,"cy",160),D(C,"r",w),o.append(C)}let s=j("path","swr-grid",!0);D(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(w,C)=>{let E=j("path","swr-band swr-band-"+C,!0);return D(E,"aria-hidden",!0),o.append(E),E})),p=Array.from({length:16},()=>{let w=j("path","swr-sector",!0);return D(w,"role","button"),o.append(w),w}),c=[[160,22],[298,160],[160,298],[22,160]].map(([w,C])=>{let E=j("text","swr-cardinal",!0);return D(E,"x",w),D(E,"y",C),o.append(E),E}),u=j("div","swr-tooltip");D(u,"role","status"),u.hidden=!0,a.append(o,u);let h=j("div","swr-legend");D(h,"role","img");let m=["< 5","5–10","10–20","≥ 20"].map((w,C)=>{let E=j("div","swr-legend-item"),O=j("span","swr-swatch swr-band-"+C),U=j("span");return D(O,"aria-hidden",!0),G(U,w),E.append(O,U),h.append(E),U}),g=j("div","swr-legend-unit");G(g,"km/h"),h.append(g);let y=j("div","swr-status");D(y,"role","status");let f=j("div","swr-footer"),x=j("div"),k=j("div","swr-frequency"),A=j("div","swr-calm"),z=j("div","swr-label"),M=j("div","swr-value");x.append(z,M);let S=j("div","swr-label"),N=j("div","swr-value");k.append(S,N);let d=j("div","swr-label"),I=j("div","swr-value");A.append(d,I),f.append(x,k,A),n.append(i,a,h,y,f),t.append(n);let b={host:t,canvas:n,toolbar:i,tabs:r,chart:a,svg:o,sectors:p,bands:l,cardinals:c,tooltip:u,legend:h,legendLabels:m,status:y,footer:f,dominantLabel:z,dominantValue:M,frequencyLabel:S,frequencyValue:N,calm:A,calmLabel:d,calmValue:I,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};b.clearTimer=()=>{clearTimeout(b.timer),b.timer=null},b.active=()=>!b.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let L=b.active();return b.resize=new ResizeObserver(()=>{let w=b.active();L!==w&&(L=w,w?b.load():b.clearTimer())}),b.resize.observe(t),b.schedule=()=>{if(b.clearTimer(),b.active()&&b.directionEntity&&typeof b.hass.callWS=="function"){let w=b.cache.get(b.period),C=b.retryAt||(w?.loadedAt||Date.now())+b.refresh*1e3,E=b.inFlight?b.refresh*1e3:Math.max(1e3,C-Date.now());b.timer=setTimeout(()=>{b.active()&&b.load()},E)}},b.dispose=()=>{b.disposed=!0,b.generation++,b.clearTimer(),b.cache.clear(),b.resize.disconnect(),b.connection?.removeEventListener?.("ready",b.retryHistory),document.removeEventListener("visibilitychange",b.visibility),t.remove()},b.retryHistory=()=>{b.phase!=="error"||b.disposed||(b.retryAt=0,b.load())},b.visibility=()=>{document.hidden?b.clearTimer():b.active()&&b.load()},document.addEventListener("visibilitychange",b.visibility),n.addEventListener("click",w=>{w.stopPropagation()}),a.addEventListener("click",w=>{p.includes(w.target)||(b.selected=null,b.hovered=null,b.render())}),p.forEach((w,C)=>{let E=()=>{b.hovered=null,b.selected=b.selected===C?null:C,b.render()};w.addEventListener("pointerenter",O=>{O.pointerType!=="touch"&&(b.hovered=C,b.render())}),w.addEventListener("pointerleave",()=>{b.hovered=null,b.render()}),w.addEventListener("click",O=>{O.stopPropagation(),E()}),w.addEventListener("keydown",O=>{O.key==="Enter"||O.key===" "?(O.preventDefault(),O.stopPropagation(),E()):O.key==="Escape"&&(b.selected=null,b.hovered=null,b.render())})}),b.load=async()=>{if(b.clearTimer(),!b.active())return;if(!b.directionEntity||typeof b.hass.callWS!="function"){b.phase="configuration",b.render();return}let w=b.period,C=b.cache.get(w);if(C&&Date.now()-C.loadedAt<b.refresh*1e3){b.phase="ready",b.render(),b.schedule();return}if(b.retryAt>Date.now()){b.render(),b.schedule();return}if(b.inFlight){b.schedule();return}let E=++b.generation,O=Date.now(),U=O-w*36e5;b.inFlight=!0,b.phase=C?"ready":"loading",b.render();try{let X=await b.hass.callWS({type:"history/history_during_period",start_time:new Date(U).toISOString(),end_time:new Date(O).toISOString(),entity_ids:[...new Set([b.directionEntity,b.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(b.disposed||E!==b.generation)return;b.cache.set(w,{data:fs(X,U,O,b),loadedAt:Date.now()}),b.retryAt=0,b.phase="ready"}catch{if(b.disposed||E!==b.generation)return;b.phase="error",b.retryAt=Date.now()+b.refresh*1e3}finally{!b.disposed&&E===b.generation&&(b.inFlight=!1,b.render(),b.schedule())}},b.format=w=>b.number.format(w),b.duration=(w,C=!1)=>{let E=Math.round(w/6e4);return E<60?b.format(E)+" min":b.format(Math.floor(E/60))+" h"+(E%60?" "+(C?b.format(E%60).padStart(2,b.format(0)):b.format(E%60)+" min"):"")},b.sectorPath=(w,C,E=6)=>{let O=(ee,$)=>{let J=($-90)*Math.PI/180;return[160+ee*Math.cos(J),160+ee*Math.sin(J)].map(ie=>ie.toFixed(2)).join(" ")},U=w*22.5-9.5,X=w*22.5+9.5;return"M "+O(E,U)+" L "+O(C,U)+" A "+C.toFixed(2)+" "+C.toFixed(2)+" 0 0 1 "+O(C,X)+" L "+O(E,X)+" A "+E.toFixed(2)+" "+E.toFixed(2)+" 0 0 0 "+O(E,U)+" Z"},b.render=()=>{if(b.disposed)return;let w=[b.phase,b.period,b.cache.get(b.period)?.loadedAt,b.selected,b.hovered,b.formatKey,b.inFlight,b.showPeriodButtons].join("|");if(b.renderKey===w)return;b.renderKey=w,i.hidden=!b.showPeriodButtons,G(z,b.labels.dominant),G(S,b.labels.frequency),G(d,b.labels.calmShort),A.hidden=!b.speedEntity,D(f,"data-has-calm",!!b.speedEntity),D(r,"aria-label",b.labels.period),D(o,"aria-label",b.labels.rose),[1,24,168].forEach((ee,$)=>{let J=b.tabNodes[$];J||(J=j("button","swr-tab"),J.type="button",r.append(J),b.tabNodes[$]=J,J.addEventListener("click",ie=>{ie.stopPropagation(),b.period!==ee&&(b.period=ee,b.selected=null,b.hovered=null,b.generation++,b.inFlight=!1,b.retryAt=0,b.load())})),G(J,b.labels.tabs[$]),D(J,"aria-pressed",b.period===ee)}),c.forEach((ee,$)=>G(ee,b.labels.cardinals[$]));let C=b.cache.get(b.period),E=C?.data,O=b.phase==="ready"&&E?.wind>0;a.hidden=!O,y.hidden=O,u.hidden=!0;let U=O&&b.speedEntity&&b.speedFactor!==null;if(h.hidden=!U,D(o,"data-speed-bands",!!U),D(h,"aria-label",b.labels.speedBands),D(n,"aria-busy",!!b.inFlight),G(y,b.phase==="ready"?E?.calm>0?b.labels.calm:b.labels.empty:b.labels[b.phase]||b.labels.loading),G(M,O?b.labels.directions[E.dominant]:b.phase==="ready"&&E?.calm>0?b.labels.calmShort:"—"),G(N,O?b.format(E.bins[E.dominant]/E.wind*100)+" %":"—"),G(I,b.speedEntity&&b.phase==="ready"&&E?.covered>0?b.duration(E.calm,!0):"—"),D(f,"title",E&&b.phase==="ready"?b.labels.coverage+" "+b.duration(E.covered)+" / "+b.duration(E.end-E.start)+(b.speedEntity?" · "+b.labels.calmShort+" "+(E.covered>0?b.duration(E.calm):"—"):""):""),D(f,"aria-description",f.getAttribute("title")),!O)return;let X=b.formatKey+"|"+b.speedUnit+"|"+!!U;if(b.chartData!==E||b.chartKey!==X){b.chartData=E,b.chartKey=X;let ee=Math.max(...E.bins);b.sectorDetails=p.map(($,J)=>{let ie=E.bins[J],me=ie/E.wind*100,re=b.labels.directions[J]+" · "+b.format(me)+" %",ve=b.speedEntity&&ie?`
`+b.labels.mean+" : "+b.format(E.speedTotals[J]/ie)+(b.speedUnit?" "+b.speedUnit:"")+`
`+b.labels.maximum+" : "+b.format(E.speedMaxima[J])+(b.speedUnit?" "+b.speedUnit:""):"",K=re+" · "+b.duration(ie)+ve,ce=0,qe=Oe=>Math.sqrt(36+13888*Oe/ee);return l[J].forEach((Oe,P)=>{let R=U?E.speedBins[J][P]:0;D(Oe,"d",R?b.sectorPath(J,qe(ce+R),qe(ce)):""),ce+=R}),D($,"d",ie?b.sectorPath(J,Math.sqrt(36+13888*ie/ee)):""),D($,"tabindex",ie?0:-1),D($,"aria-hidden",!ie),D($,"aria-label",K),ve?re+`
`+b.labels.duration+" : "+b.duration(ie)+ve:K})}p.forEach((ee,$)=>{D(ee,"aria-pressed",b.selected===$),(b.hovered??b.selected)===$&&E.bins[$]&&(G(u,b.sectorDetails[$]),u.hidden=!1)})},b}function Xr(e){dn.get(e)?.dispose(),dn.delete(e)}function Yr(e,t,n){let i=dn.get(e);i||(i=hs(e),dn.set(e,i)),i.hass=n;let r=t,a=r.direction_entity||t.entity,o=r.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,p=F(r.direction_offset)??0,c=Math.max(0,F(r.calm_threshold)??0),u=Math.max(60,F(r.refresh_interval)??300),h=[1,24,168].includes(Number(r.hours))?Number(r.hours):24,m=r.show_period_buttons!==!1,g=[a,o,s,p,c].join("|"),y=i.connection!==n.connection;y&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==g||y)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=g,i.connection=n.connection,i.loadKey=null),i.directionEntity=a,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.offset=p,i.calmThreshold=c,i.refresh=u,(!i.period||i.defaultPeriod!==h||!m&&i.period!==h)&&(i.period=h,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=h,i.showPeriodButtons=m;let f=_t(n),x=f.toLowerCase().startsWith("fr"),k=n.locale?.number_format,A=f+"|"+k;i.formatKey!==A&&(i.number=ln(n,{maximumFractionDigits:1}),i.formatKey=A),(!i.labels||i.french!==x)&&(i.french=x,i.labels=x?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"});let z=r.color;if(i.colorInput!==z){i.colorInput=z;let S=Z(z,null);S?i.canvas.style.setProperty("--swr-accent",S):i.canvas.style.removeProperty("--swr-accent")}let M=g+"|"+h+"|"+u;i.active()?i.loadKey!==M||!i.timer&&!i.inFlight?(i.loadKey=M,i.load()):i.render():i.clearTimer(),sn(i,n,t)}var gs={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},kt=new Map,St=(e,t,n)=>Math.min(n,Math.max(t,e));function At(e,t,n){let i=Math.floor(St(F(n)??0,0,6)),r=e.locale?.number_format,a=r==="system"?void 0:gs[r]??e.locale?.language??e.language,o=JSON.stringify([a,r,i]);return kt.has(o)||(kt.size>=48&&kt.clear(),kt.set(o,new Intl.NumberFormat(a,{useGrouping:r!=="none",minimumFractionDigits:i,maximumFractionDigits:i}))),kt.get(o).format(Object.is(t,-0)?0:t)}var Qr=`:host {display:block; min-width:0}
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
`,ea=`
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
`;var un=[1,2,3,4,5,6];function te(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Ct(e,t){e.textContent!==t&&(e.textContent=t)}function ue(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&te(i,"class",t),i}function ta(e){let t=ue("style");t.textContent=Qr;let n=ue("ha-card"),i=ue("div","sf-canvas");te(i,"role","group");let r=ue("svg","sf-wires",!0);te(r,"aria-hidden",!0),i.append(r),n.append(i),e.replaceChildren(t,n);let a={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o=c=>{c.key==="Tab"&&te(i,"data-sf-keyboard","")},s=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",o,!0),document.addEventListener("pointerdown",s,!0),a.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let l=c=>{let u=(c.animation?.currentTime??0)%1e3/1e3;return c.motionDirection<0?1-u:u},p=(c,u)=>{c.animation.currentTime=Math.min((c.motionDirection<0?1-u:u)*1e3,999.9999)};a.updateMotion=c=>{if(!c.direction||c.hidden||!c.length||!c.speed){c.particles.forEach(f=>{te(f.flow,"display","none"),a.motionPreference?.matches?(f.animation?.cancel(),f.animation=null):f.animation&&f.animation.playState!=="paused"&&f.animation.pause()});return}let u=Math.min(c.demand,Math.max(1,Math.floor(c.length/14))),h=c.count!==u||c.spacedLength!==c.length,m=c.particles[0]?.animation?l(c.particles[0]):0;for(;c.particles.length<u;){let f=ue("g","sf-flow",!0),x=ue("path","sf-arrow",!0);te(x,"d","M-3 -3 L0 0 L-3 3"),f.appendChild(x),f.style.setProperty("offset-path",c.motion),c.group.appendChild(f),c.particles.push({flow:f})}let g=c.direction<0?"reverse":"normal",y=c.speed/c.length;c.particles.forEach((f,x)=>{if(te(f.flow,"display",x<u?"inline":"none"),a.motionPreference?.matches){f.animation?.cancel(),f.animation=null;let A=(x+.5)/u*100+"%";f.flow.style.getPropertyValue("offset-distance")!==A&&f.flow.style.setProperty("offset-distance",A);return}if(x>=u){f.animation&&f.animation.playState!=="paused"&&f.animation.pause();return}f.flow.style.getPropertyValue("offset-distance")!=="0%"&&f.flow.style.setProperty("offset-distance","0%");let k=h||!f.animation?(m+x/u)%1:l(f);f.animation?(f.motionDirection!==c.direction||h)&&(f.motionDirection!==c.direction&&f.animation.effect.updateTiming({direction:g}),f.motionDirection=c.direction,p(f,k)):(f.animation=f.flow.animate([{offsetDistance:"0%"},{offsetDistance:"100%"}],{duration:1e3,iterations:1/0,easing:"linear",direction:g}),f.motionDirection=c.direction,f.rate=null,p(f,k)),f.rate!==y&&(f.animation.updatePlaybackRate(y),f.rate=y),f.animation.playState==="paused"&&f.animation.play()}),c.count=u,c.spacedLength=c.length},a.motionChanged=()=>Object.values(a.edges).forEach(a.updateMotion),a.motionPreference?.addEventListener("change",a.motionChanged),a.fitValues=c=>{typeof requestAnimationFrame=="function"&&((c===void 0?un:[c]).forEach(u=>a.fitTargets.add(u)),a.fitFrame===void 0&&(a.fitFrame=requestAnimationFrame(()=>{delete a.fitFrame;let u=[...a.fitTargets].filter(g=>!a.nodes[g].el.hidden),h=u.map(g=>a.nodes[g]);a.fitTargets.clear(),h.forEach(g=>{g.number.style.fontSize=""});let m=h.map(g=>{let y=g.number.getBoundingClientRect().width,f=g.value.parentElement.getBoundingClientRect().width-g.unit.getBoundingClientRect().width-2;return y>f&&f>0?parseFloat(getComputedStyle(g.value).fontSize)*f/y:null});h.forEach((g,y)=>{m[y]!==null&&(g.number.style.fontSize=m[y]+"px")}),a.updateLeftConnections(u)})))},a.updateLeftConnections=(c=[1,2,3])=>{if(!a.center)return;let u=c.filter(f=>[1,2,3].includes(f)&&!a.edges[f].hidden&&(f===2||i.classList.contains("sf-narrow")));if(!u.length)return;let{x:h,y:m}=a.center,g=i.getBoundingClientRect().left;u.map(f=>{let x=a.nodes[f],k=f===2?m:a.center[f],A=(x.unit.textContent?x.unit:x.number).getBoundingClientRect().right,z=Math.min(h-10,A-g+12);return[f,f===2?[[z,m],[h,m]]:[[z,k],[h,k],[h,m]]]}).forEach(([f,x])=>a.route(f,x))},a.draw=()=>{let c=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",c);let u=i.getBoundingClientRect();if(!u.width||!u.height)return;let h=u.width-(c?8:0);i.classList.toggle("sf-narrow",h<460),i.classList.toggle("sf-small",h<352);let m=M=>{let S=a.nodes[M].el.getBoundingClientRect();return{left:S.left-u.left,right:S.right-u.left,top:S.top-u.top,bottom:S.bottom-u.top,cx:(S.left+S.right)/2-u.left,cy:(S.top+S.bottom)/2-u.top}},g=m(1),y=m(3),f=m(5),x=u.width/2,k=u.height*a.middlePosition/100;a.center={x,y:k,1:g.cy,3:y.cy},te(r,"viewBox","0 0 "+u.width+" "+u.height);let A=a.route=(M,S)=>{let N=a.edges[M],d=S.map((C,E)=>(E?"L":"M")+C.join(" ")).join(" ");if(N.line.getAttribute("d")===d)return;let I=N.length&&N.points?.length===S.length&&N.points.slice(1).every((C,E)=>C[0]===S[E+1][0]&&C[1]===S[E+1][1]),b=N.particles[0],L=I&&b?.animation?(1-l(b))*N.length:null;te(N.line,"d",d);let w='path("'+d+'")';N.motion=w,N.particles.forEach(C=>C.flow.style.setProperty("offset-path",w)),N.length=S.slice(1).reduce((C,E,O)=>C+Math.hypot(E[0]-S[O][0],E[1]-S[O][1]),0),N.points=S,N.start=S[0][0],L!==null&&N.length&&p(b,Math.max(0,Math.min(1,1-L/N.length))),a.updateMotion(N)},z=i.classList.contains("sf-narrow");!a.edges[1].hidden&&!z&&A(1,[[x,g.bottom],[x,k]]),a.updateLeftConnections(),a.edges[5].hidden||A(5,[[x,k],[f.left,k]]),!a.edges[3].hidden&&!z&&A(3,[[x,y.top],[x,k]]);for(let M of[4,6]){if(a.edges[M].hidden)continue;let S=m(M);if(M===4){let N=a.nodes[M],d=Math.max(0,N.label.getBoundingClientRect().top-u.top-S.top),I=Math.max(N.number.getBoundingClientRect().bottom,N.unit.textContent.trim()?N.unit.getBoundingClientRect().bottom:-1/0,N.secondary.textContent.trim()?N.secondary.getBoundingClientRect().bottom:-1/0)-u.top,b=Math.max(0,S.bottom-I-d);A(M,[[S.cx,S.bottom-b],[S.cx,f.top-b]])}else A(M,[[S.cx,S.top],[S.cx,f.bottom]])}a.fitValues(),te(a.junction,"cx",x),te(a.junction,"cy",k)};for(let c of un){let u=ue("div","sf-node sf-slot-"+c),h=ue("span","sf-icon"),m=ue("ha-icon");m.setAttribute("aria-hidden","true"),h.appendChild(m),h.appendChild(ue("ha-ripple"));let g=ue("span","sf-content"),y=ue("span","sf-label"),f=ue("span","sf-value"),x=ue("span"),k=ue("span","sf-unit");f.append(x,k);let A=ue("span","sf-secondary");for(let S of[u,f,A])S.dataset.pinIndex=String(c);g.append(y,f,A),u.append(h,g),i.appendChild(u),a.nodes[c]={el:u,icon:m,label:y,value:f,number:x,unit:k,secondary:A,iconBox:h};let z=ue("path","sf-line",!0),M=ue("g","sf-edge",!0);M.appendChild(z),r.appendChild(M),a.edges[c]={group:M,line:z,particles:[]}}return a.junction=ue("circle","sf-junction",!0),te(a.junction,"r",3),r.appendChild(a.junction),typeof ResizeObserver=="function"&&(a.observer=new ResizeObserver(a.draw),a.observer.observe(i)),a.dispose=()=>{a.observer?.disconnect(),a.fitFrame!==void 0&&cancelAnimationFrame(a.fitFrame),a.motionPreference?.removeEventListener("change",a.motionChanged),document.removeEventListener("keydown",o,!0),document.removeEventListener("pointerdown",s,!0),Object.values(a.edges).forEach(c=>c.particles.forEach(u=>u.animation?.cancel()))},a}var pn=new WeakMap,bs=["imports","solar","discharges","exports","charges"],ys=["#4F91C5","#D29A36","#246B50"],xs=/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/;function vs(e){let t={};for(let i of bs){let r=e[i]??[];if(!Array.isArray(r)||r.some(a=>typeof a!="string"||a.length>200||!xs.test(a)))return null;t[i]=[...new Set(r)]}let n=Object.values(t).flat();return!n.length||n.length>16||new Set(n).size!==n.length?null:{groups:t,ids:n}}function ws(e,t){if(!e||!t||e.ids.some(c=>!Number.isFinite(t.get(c))||t.get(c)<0))return null;let n=c=>e.groups[c].reduce((u,h)=>u+t.get(h),0),i=n("imports"),r=n("discharges"),a=i+n("solar")+r-n("exports")-n("charges");if(!(a>0)||!Number.isFinite(a))return null;let o=Math.min(i,a),s=Math.max(0,a-o),l=Math.min(r,s),p=Math.max(0,s-l);return{total:a,values:[o,p,l],selfSufficiency:100*s/a}}function _s(e){let t=_("style");t.textContent=ea;let n=_("ha-card"),i=_("div","seb-bar"),r=_("div","seb-tooltip"),a=_("span","seb-empty");i.setAttribute("role","group"),r.setAttribute("role","tooltip"),r.id="seb-tooltip",a.textContent="—";let o=_("span","seb-alert");n.append(i,r,a,o),e.replaceChildren(t,n);let s={card:n,bar:i,tooltip:r,empty:a,alert:o,buttons:[],active:null,timer:null},l=()=>{r.hidden=!0,s.active=null};s.show=u=>{let h=s.buttons[u];if(!s.balance||h.hidden)return l();s.active=u,r.textContent=h.getAttribute("aria-label"),r.hidden=!1};for(let u=0;u<3;u++){let h=_("button","seb-segment"),m=_("span","seb-label");h.setAttribute("aria-describedby",r.id),h.append(m),i.append(h),h.addEventListener("pointerenter",g=>{g.pointerType!=="touch"&&s.show(u)}),h.addEventListener("pointerleave",g=>{g.pointerType!=="touch"&&e.activeElement!==h&&l()}),h.addEventListener("focus",()=>s.show(u)),h.addEventListener("blur",l),h.addEventListener("click",g=>{g.stopPropagation(),s.show(u)}),s.buttons.push(h)}let p=u=>{u.composedPath().includes(n)||l()},c=()=>{clearTimeout(s.timer),document.hidden||mn(s)};return document.addEventListener("pointerdown",p),document.addEventListener("visibilitychange",c),n.addEventListener("keydown",u=>{u.key==="Escape"&&l()}),s.dispose=()=>{s.disposed=!0,clearTimeout(s.timer),document.removeEventListener("pointerdown",p),document.removeEventListener("visibilitychange",c)},l(),s}function na(e){let{hass:t,config:n,balance:i}=e,r=(t.locale?.language||t.language||"").startsWith("fr"),a=r?["Réseau","Solaire","Batterie"]:["Grid","Solar","Battery"];if(e.bar.setAttribute("aria-label",n.name||(r?"Répartition de la consommation maison":"House energy balance")),e.empty.hidden=!!i,e.bar.hidden=!i,!i){e.tooltip.hidden=!0,e.active=null;return}for(let[o,s]of i.values.entries()){let l=At(t,100*s/i.total,1)+" %",p=n.segments?.[o]||{},c=e.buttons[o];c.hidden=s<=0,c.style.flexGrow=String(100*s/i.total),c.style.setProperty("--seb-color",p.color||ys[o]),c.setAttribute("aria-label",(p.name||a[o])+" · "+At(t,s,1)+" "+(n.unit||"kWh")+" · "+l),c.firstElementChild.textContent=l}e.active!==null&&e.show(e.active)}function mn(e){clearTimeout(e.timer);let{hass:t,sources:n,config:i}=e,r=i.time_zone||t.config?.time_zone||"UTC",a=Date.now(),o;try{o=Ae(a,r)}catch{o=null}let s=JSON.stringify([n?.groups,r,o,t.user?.id]),l=t.connection||t;if((e.key!==s||e.connection!==l)&&Object.assign(e,{key:s,connection:l,request:null,balance:null}),na(e),!n||o===null||document.hidden||typeof t.callWS!="function")return;let p=nn(t,n.ids,r,a);e.request!==p&&(e.request=p,p.then(c=>{if(!(e.disposed||e.request!==p||e.key!==s)){if(Ae(Date.now(),r)!==o)return mn(e);e.balance=ws(n,c),na(e)}})),e.timer=setTimeout(()=>mn(e),6e4-a%6e4+10)}function oi(e,t,n){let i=pn.get(e);(!i||i.card.parentNode!==e)&&(si(e),i=_s(e),pn.set(e,i)),i.config=t,i.hass=n,i.sources=vs(t);let r=[...new Set([t.entity,...i.sources?.ids??[],...Object.keys(t.alert_manager?.entities||{})].filter(Boolean))],a=le(n,t,r);i.alert.replaceChildren(...a?[a]:[]),xe(i.card,n,t,r),mn(i)}function si(e){pn.get(e)?.dispose(),pn.delete(e)}var fn=new WeakMap,aa=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function ks(e,t){if(typeof e!="string")return;if(aa.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function ia(e,t,n,i,r){let a=n[i],o=ks(a,r),s=o&&e.states?.[o],l=typeof a=="string"&&aa.test(a.trim()),p=t[i+"_unit"],c,u="";if(l){let h=F(s?.state),m=h===null?null:F(h*(F(t[i+"_scale"])??1));if(m!==null){let g=t[i+"_precision"]??e.entities?.[o]?.display_precision??s.attributes?.suggested_display_precision??s.attributes?.display_precision;c=At(e,m,g),u=String(p??s.attributes?.unit_of_measurement??"")}else{let g=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),y=(e.locale?.language||e.language||"").startsWith("fr");c=g?i==="primary"?"—":y?"Indisponible":"Unavailable":s.state}}else{let h=t[i];c=String((h&&typeof h=="object"?h.text:h)??"").trim(),c?u=String(p??""):i==="primary"&&(c="—")}return{entity:o,state:s,direct:l,value:c,unit:u}}function Ss(e,t,n,i,r){let a=t.flow_entity?e.states?.[t.flow_entity]:i.direct?i.state:void 0,o=F(a?.state),s=F(t.flow_scale)??(t.flow_entity?1:F(t.primary_scale)??1),l=o===null?null:F(o*s*(t.invert_flow===!0?-1:1)),p=String(t.flow_unit??(t.flow_entity?a?.attributes?.unit_of_measurement:t.primary_unit??i.state?.attributes?.unit_of_measurement)??"").trim(),c=Math.max(0,F(t.deadband??n.deadband)??0),u=t.animate===!1||l===null||Math.abs(l)<=c?0:Math.sign(l),h=(k,A)=>F(t.animation?.[k])??F(n.animation?.[k])??A,m=St(Math.floor(h("max_arrows",5)),1,12),g=Math.max(1,h("reference",1e4)),y=p==="kW"?1e3:p==="MW"?1e6:1,f=1+(m-1)*Math.min(1,Math.abs(l??0)*y/g),x=r===void 0||Math.abs(f-r)>.6?Math.round(f):r;return{direction:u,demand:St(x,1,m),speed:Math.max(1,h("speed",24))}}function li(e,t,n,i,r,a){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:r[a+"tap_action"]??o,hold_action:r[a+"hold_action"]??o,double_tap_action:r[a+"double_tap_action"]??{action:"none"}};Q(e,t,n,i,s);let l=Object.values(s).some(p=>(p?.action??p)!=="none");return te(e,"aria-disabled",!l),te(e,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function ra(e,t,n,i){let r=n.alert_manager?.show_badge===!1?null:jt(t,n,i),a=r?JSON.stringify([r.id,r.state,r.icon,r.color,r.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==a&&(e.badgeKey=a,e.badge?.remove(),e.badge=r&&le(t,n,i),e.badge&&e.iconBox.append(e.badge))}function oa(e,t,n,i=t){let r=fn.get(e);(!r||r.host.parentNode!==e)&&(hn(e),r=ta(e),fn.set(e,r));let a=r.hass,o=r.config===t&&r.original===i&&a&&a.language===n.language&&a.locale===n.locale&&a.entities===n.entities&&a.user===n.user&&a.connection===n.connection;r.config=t,r.original=i,r.hass=n;let s=t.slots||{},l=y=>!!(s[y]&&s[y].enabled!==!1),p=(n.locale?.language||n.language||"").startsWith("fr"),c=l(1)||l(4),u=l(3)||l(6),h=c===u?50:c?75:25,m=St(F(t.height)??310,280,600),g=!r.drawn||h!==r.middlePosition||m!==r.height;r.middlePosition=h,r.height=m,r.host.style.setProperty("--sf-full-height",m+"px"),te(r.host,"data-sf-rows",1+Number(c)+Number(u)),r.canvas.style.setProperty("--sf-middle-position",h+"%"),te(r.canvas,"aria-label",t.name||(p?"Flux":"Flows"));for(let y of un){let f=r.nodes[y],x=r.edges[y],k=s[y]||{},A=i.slots?.[y]||k,z=!l(y),M=z||[4,6].includes(y)&&!l(5);if((f.el.hidden!==z||x.hidden!==M)&&(g=!0),f.el.hidden=z,x.hidden=M,te(x.group,"display",M?"none":"inline"),z){x.wasHidden=!0,r.updateMotion(x);continue}if(o&&f.sourceIds&&f.sourceIds.every((U,X)=>n.states?.[U]===f.sourceStates[X])){ra(f,n,t,f.sourceIds);continue}let S=ia(n,k,A,"primary",t.entity),N=ia(n,k,A,"secondary",t.entity),d=N.value+(N.unit?" "+N.unit:""),I=String(k.name??S.state?.attributes?.friendly_name??(p?"Emplacement ":"Slot ")+y),b=Z(k.color,"var(--secondary-text-color, #676767)"),L=k.icon||S.state?.attributes?.icon||"mdi:flash",w=Ss(n,k,t,S,x.demand),C=x.wasHidden!==M||x.direction!==w.direction||x.speed!==w.speed||x.demand!==w.demand;Object.assign(x,w,{wasHidden:M}),f.el.style.getPropertyValue("--sf-color")!==b&&(f.el.style.setProperty("--sf-color",b),x.group.style.setProperty("--sf-color",b)),(f.number.textContent!==S.value||f.unit.textContent!==(S.unit?" "+S.unit:""))&&r.fitValues(y),y===4&&f.secondary.textContent!==d&&(g=!0),Ct(f.label,I),Ct(f.number,S.value),Ct(f.unit,S.unit?" "+S.unit:""),Ct(f.secondary,d),te(f.secondary,"title",d),te(f.icon,"icon",L),te(x.group,"data-direction",w.direction),C&&r.updateMotion(x);let E=[...new Set([S.entity,N.entity,k.flow_entity].filter(Boolean))];f.sourceIds=E,f.sourceStates=E.map(U=>n.states?.[U]),ra(f,n,t,E),te(f.el,"aria-label",[I,S.value+(S.unit?" "+S.unit:""),d].filter(Boolean).join(" · ")),te(f.value,"aria-label",(p?"Ouvrir les détails":"Show details")+" · "+I),li(f.el,n,e.host,S.entity,k,""),li(f.value,n,e.host,S.entity,k,"primary_");let O=li(f.secondary,n,e.host,N.entity,k,"secondary_");f.secondary.classList.toggle("sf-detail",!!d&&O),d||te(f.secondary,"tabindex",-1)}xe(r.host,n,t,se(i)),te(r.junction,"display",[1,2,3,5].some(l)?"inline":"none"),g&&r.draw(),r.drawn=!0}function hn(e){fn.get(e)?.dispose(),fn.delete(e),si(e)}var Et=new Map;function Mt(e,t){let n=JSON.stringify([e,t]);return Et.has(n)||(Et.size>=32&&Et.clear(),Et.set(n,new Intl.DateTimeFormat(e,t))),Et.get(n)}function sa(e,t){let n=Mt("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});return Object.fromEntries(n.formatToParts(e).filter(i=>i.type!=="literal").map(i=>[i.type,Number(i.value)]))}function gn(e,t,n){return Ae(e,n,t)}var bn=(e,t)=>Mt("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}).format(e),zt=new Map;function la(e,t){let n=bn(e,t),i=t+";"+n;return zt.has(i)||(zt.size>=8&&zt.clear(),zt.set(i,{today:n,tomorrow:bn(gn(e,1,t),t),cutoff:gn(e,0,t),first:gn(e,-7,t),last:gn(e,366,t)})),zt.get(i)}var Qe=e=>["true","yes","on","1"].includes(String(e).trim().toLowerCase());function As(e){if(!Array.isArray(e))throw Error("Invalid calendar response");let t=n=>Date.parse(typeof n=="string"?n:n?.dateTime);return e.map(n=>{let i=t(n.start),r=t(n.end);return{start:i,end:r,station:String(n.summary??"").trim().toLowerCase(),seconds:Math.round((r-i)/1e3),manual:["manual run","run once"].includes(String(n.description??"").trim().toLowerCase())}}).filter(n=>Number.isFinite(n.start)&&n.end>=n.start).sort((n,i)=>n.start-i.start)}var ca=new WeakMap;function da(e,t){let n=e.connection??e,i=t.calendar||t.entity,r=t.logging_entity,a=t.logging_attribute||"logging_enabled",o=JSON.stringify([i,r,a]),s=ca.get(n);if(s||ca.set(n,s=new Map),s.has(o))return s.get(o);let l=new Set,p=new Map,c,u=0,h=!1,m=null,g,y,f=[],x={status:"loading",add(A){l.add(A),c??=setInterval(k,6e4)},remove(A){l.delete(A),!l.size&&(clearInterval(c),c=void 0,u++,s.get(o)===x&&s.delete(o))},read(A,z=Date.now()){let M=A.states?.[i];if(!M||["unavailable","unknown"].includes(M.state)){u++,h=!1,m=null,y=void 0,f=[],p.clear(),x.status=M?"unavailable":"missing";return}let S=A.config?.time_zone||"UTC",N=la(z,S),d=Qe(A.states?.[r]?.attributes?.[a]),I=JSON.stringify([S,N.today,d]),b=z-m;if(g===I&&(h||m!==null&&b<(x.status==="error"?6e4:3e4)))return;let L=JSON.stringify([I,Object.keys(A.states).filter(E=>E===i||E.includes("opensprinkler")).sort().map(E=>[E,A.states[E]?.last_updated])]);if(x.status==="ready"&&y===L&&b<9e5)return;y=L,g=I,h=!0,m=z,x.status="loading";let w=++u,C=new URLSearchParams({start:new Date(N.first).toISOString(),end:new Date(N.last).toISOString()});Promise.resolve().then(()=>A.callApi("get","calendars/"+encodeURIComponent(i)+"?"+C)).then(E=>{w===u&&(f=As(E),x.status="ready")}).catch(()=>{w===u&&(f=[],x.status="error")}).finally(()=>{w===u&&(h=!1,p.clear(),k())})},view(A,z,M,S){let N=[...new Set((Array.isArray(A)?A:[]).map(L=>String(L).trim().toLowerCase()).filter(Boolean))].sort(),d=la(z,M),I=JSON.stringify([N,d.cutoff,S]);if(!p.has(I)){let L=f.filter(C=>N.includes(C.station)),w=S?L.filter(C=>C.start>=d.first&&C.end<=d.cutoff&&C.end-C.start>=6e4).reverse():[];p.size>=32&&p.clear(),p.set(I,{stationEvents:L,history:w})}let b=p.get(I);return{history:b.history,next:b.stationEvents.find(L=>L.start>=z),today:d.today,tomorrow:d.tomorrow}}};function k(){for(let A of[...l])A()}return s.set(o,x),x}function ua(e){let t=Math.floor(e/3600),n=[Math.floor(e/60)%60,e%60].map(i=>String(i).padStart(2,"0")).join(":");return t?String(t).padStart(2,"0")+":"+n:n}function ci(e,t,n,i){let r=sa(e,n).year===sa(t,n).year?{}:{year:"numeric"};return Mt(i,{timeZone:n,day:"numeric",month:"short",...r}).format(e)}var et=new WeakMap,yn={action:"more-info"},ma=Wt+`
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
`;function pe(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function di(e){e.reader?.remove(e.refresh),e.reader=void 0}function Lt(e){let t=et.get(e);if(t){et.delete(e),di(t),t.delegated&&Ht(e);for(let n of t.routeEvents??[])window.removeEventListener(n,t.refresh);$e(t,!0)}}function fa(e,t){let n=et.get(e);if(n&&n.kind===t)return n;Lt(e);let i=_("style");i.textContent=ma;let r=_("ha-card","equipment "+t);return e.replaceChildren(i,r),n={kind:t,card:r,root:e},et.set(e,n),n}function ha(e,t,n){let i=[...new Set([...se(t),t.calendar,...[...Array.isArray(t.lights)?t.lights:[],...Array.isArray(t.scenes)?t.scenes:[]].map(a=>ui(a).entity)].filter(Boolean))];e.badge??=_("span","badge-slot",e.card);let r=le(n,t,i);e.badge.replaceChildren(...r?[r]:[]),xe(e.card,n,t,i)}function ga(e,t,n,i){let r=et.get(e);if(r?.kind!==i&&(Lt(e),r={kind:i,delegated:!0,root:e},et.set(e,r)),r.raw!==t){r.raw=t;let a=t.sub_buttons??t.sub_button,s=(Array.isArray(a)?a:[...a?.main??[],...a?.bottom??[]]).flatMap(l=>l?.buttons??[l]).map(ui);i==="weekdays"&&s.forEach((l,p)=>{s[p]={...l,show_icon:l.show_icon??!!l.entity}}),i==="animation"&&!s.length&&t.entity?.startsWith("switch.")&&s.push({entity:t.entity,type:"switch"}),i==="animation"&&(r.animations=s.map(l=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(l.css_class)?l.css_class:null),s.forEach((l,p)=>{r.animations[p]&&(s[p]={...l,type:"switch",tap_action:l.tap_action??{action:"none"}})})),r.compact={...t,controls:"none",sub_buttons:s,show_icon:i==="weekdays"?!1:t.show_icon,show_state:i==="weekdays"?!1:t.show_state}}if(i==="animation"&&t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(r.compact.state=ya(n,t)),Vt(e,r.compact,n),(!r.style?.isConnected||r.style.parentNode!==e)&&(r.style=_("style","",e),r.style.textContent=ma),e.querySelector("ha-card")?.classList.add(i),i==="weekdays")for(let a of e.querySelectorAll(".subs .sub[data-pin-index]")){let o=r.compact.sub_buttons[Number(a.dataset.pinIndex)-1],s=n.states?.[o?.entity??t.entity]?.state;s==="on"||s==="off"?a.setAttribute("aria-pressed",String(s==="on")):a.removeAttribute("aria-pressed")}r.animations&&r.animations.forEach((a,o)=>{if(!a)return;let s=e.querySelector('[data-pin-index="'+(o+1)+'"]');s&&(s.setAttribute("aria-checked",String(a==="hue-animation-stop")),s.disabled=a==="hue-animation-disabled")})}function ba(e,t){let n=e.available==null?!0:Qe(e.available),i=Qe(e.selected);if(e.status!=null)try{let r=typeof e.status=="string"?JSON.parse(e.status):e.status;n=Qe(r?.available),i=Qe(r?.selected)}catch{n=i=!1}return{available:n&&!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||String(e.entity).startsWith("scene.")),selected:i}}function Cs(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function Es(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function ya(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return Ee(e,n,i);let r=e.states?.[n],a=r?.attributes?.brightness;return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(r?.state)||!Number.isFinite(a)||a<=0?Ee(e,n):e.formatEntityAttributeValue?.(r,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(a,255)/255)}function zs(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function xa(e,t,n){let i=_("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let r=t==="light"?de("mdi:lightbulb"):null;r&&i.append(r);let a=_("span","name",i),o=t==="light"?_("span","state",i):null;return{button:i,name:a,state:o,icon:r,mode:t}}function va(e,t,n,i){let r=i.states?.[n.entity],{available:a,selected:o}=ba(n,r),s=n.name??r?.attributes?.friendly_name??n.entity??"";q(e.name,s),e.button.disabled=!a,e.button.setAttribute("aria-label",s);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",Cs(n.palette)),e.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:yn;else{e.state.hidden=n.show_state===!1,q(e.state,ya(i,n));let p=r?.attributes?.rgb_color;e.icon.icon=n.icon||r?.attributes?.icon||"mdi:lightbulb",e.icon.style.color=r?.state==="on"&&Array.isArray(p)&&p.length===3&&p.every(c=>Number.isFinite(c)&&c>=0&&c<=255)?"rgb("+p.join(",")+")":"",e.button.setAttribute("aria-pressed",String(r?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:yn}Q(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function wa(e,t){let n=_("div","brightness",e),i=_("button","preset-main",n),r=de("mdi:lightbulb");_("span","icon",i).append(r);let a=_("span","name",i),o=_("output","",i),s=_("input","",n);s.type="range",s.min="0",s.max="100",s.step="1",s.dataset.pinIndex="1";let l={wrap:n,button:i,name:a,out:o,input:s,icon:r};return s.addEventListener("pointerdown",()=>{l.dragging=!0}),s.addEventListener("pointercancel",()=>{l.dragging=!1,xn(l,t,l.config,l.hass)}),s.addEventListener("input",()=>{s.style.setProperty("--brightness",s.value+"%"),q(o,s.value+" %")}),s.addEventListener("change",()=>{l.dragging=!1;let p=zs(l.config.entity,s.value);!s.disabled&&p&&ge(l.hass,t,l.config.entity,p,s)===!1&&xn(l,t,l.config,l.hass)}),s.addEventListener("pointerup",()=>{l.dragging=!1}),s.addEventListener("blur",()=>{l.dragging=!1}),l}function xn(e,t,n,i){e.hass=i,e.config=n;let r=i.states?.[n.entity],a=Es(r),{available:o}=ba(n,r),s=r?.attributes?.supported_color_modes;e.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(p=>p==="onoff"||p==="unknown"),e.wrap.style.setProperty("--accent",Z(n.color)),e.icon.icon=n.icon||r?.attributes?.icon||"mdi:lightbulb";let l=n.name??r?.attributes?.friendly_name??n.entity??"";q(e.name,l),e.dragging||(e.input.value=String(a??0),e.input.style.setProperty("--brightness",e.input.value+"%"),q(e.out,a==null?"—":a+" %")),e.input.setAttribute("aria-label",pe(i,"Luminosité","Brightness")+" · "+l),Q(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??yn})}function ui(e){return typeof e=="string"?{entity:e}:e??{}}function Ms(e,t,n){let i=e.root.host;e.group||(e.group=_("div","group",e.card),e.cells=new Map),t.entity?(e.brightness??=wa(e.group,i),e.group.prepend(e.brightness.wrap),xn(e.brightness,i,t,n)):e.brightness&&(e.brightness.wrap.remove(),e.brightness=void 0);let r=t.entity?1:0;for(let[a,o]of[["lights","light"],["scenes","scene"]]){let s=Array.isArray(t[a])?t[a].map(ui):[];e[a]||(e[a]=_("div","grid "+a,e.group));let l=e[a];l.hidden=!s.length,s.forEach((p,c)=>{let u=a+c,h=e.cells.get(u);h?h.button.dataset.pinIndex=String(++r):(h=xa(l,o,++r),e.cells.set(u,h)),h.button.hidden=!_e(n,p.visibility,p.entity),va(h,i,p,n)});for(let[p,c]of e.cells)p.startsWith(a)&&Number(p.slice(a.length))>=s.length&&(c.button.remove(),e.cells.delete(p))}}function _a(e,t,n){let i=t.mode||"light";if(i==="animation"){ga(e,t,n,"animation");return}let r=fa(e,"hue-"+i),a=e.host;i==="brightness"?(r.control??=wa(r.card,a),xn(r.control,a,t,n)):i==="popup"?Ms(r,t,n):(r.tile??=xa(r.card,i==="scene"?"scene":"light"),va(r.tile,a,t,n)),ha(r,t,n)}function Ls(e,t){let n=e.root.host;return!t.popup||n.editMode||n.preview?!0:window.location.hash===t.popup}function Ns(e,t){if(!!t.popup==!!e.routeEvents)return;let n=["hashchange","popstate","location-changed"];if(t.popup){for(let i of n)window.addEventListener(i,e.refresh);e.routeEvents=n}else{for(let i of e.routeEvents)window.removeEventListener(i,e.refresh);e.routeEvents=void 0}}function pa(e,t,n){return Mt(n,{timeZone:t,hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(e)}function Ps(e,t,n,i,r){let a=Date.now(),o=i.config?.time_zone||"UTC",s=i.language??i.locale?.language??"fr",l=Qe(i.states?.[n.logging_entity]?.attributes?.[n.logging_attribute||"logging_enabled"]),{next:p,history:c,today:u,tomorrow:h}=r.view(n.stations,a,o,l),m=r.status,g=m==="ready";if(t==="history"){if(e.data!==c||e.locale!==s||e.tz!==o){e.table??=_("table","table-card",e.card),e.table.setAttribute("aria-label",pe(i,"Historique des arrosages","Irrigation history"));let y=_("tbody");for(let f of c){let x=_("tr","",y);for(let k of[ci(f.start,a,o,s),pa(f.start,o,s),f.manual?pe(i,"Manuel / commande HA","Manual / HA command"):pe(i,"Programme automatique","Scheduled program"),ua(f.seconds)])q(_("td","",x),k)}e.table.replaceChildren(y),e.data=c,e.locale=s,e.tz=o}}else{e.button||(e.button=_("button","preset-main frame",e.card),t==="next"&&(e.icon=de("mdi:calendar-clock"),_("span","icon",e.button).append(e.icon)),e.title=_("span","name",e.button),e.reading=_("span","reading",e.button),e.sub=_("span","state",e.reading),e.value=_("strong","",e.reading));let y=n.calendar||n.entity;if(Q(e.button,i,e.root.host,y,{...n,tap_action:n.tap_action??(y?yn:{action:"none"})}),t==="next"){e.button.style.setProperty("--accent",Z(n.color,g?"#29958a":"#818181")),q(e.title,pe(i,"Prochain arrosage prévu","Next irrigation"));let f=g&&p?bn(p.start,o):null;q(e.sub,f===null?"":f===u?pe(i,"Aujourd’hui","Today"):f===h?pe(i,"Demain","Tomorrow"):ci(p.start,a,o,s)),q(e.value,g?p?pa(p.start,o,s):pe(i,"Aucun prévu","None scheduled"):m==="loading"?pe(i,"Chargement…","Loading…"):pe(i,"Indisponible","Unavailable"))}else{let f=g?l?pe(i,"Aucun arrosage sur les 7 derniers jours","No irrigation in the last 7 days"):pe(i,"Journalisation désactivée","Logging disabled"):m==="loading"?pe(i,"Chargement de l’historique…","Loading history…"):m==="missing"?pe(i,"Calendrier introuvable","Calendar not found"):pe(i,"Calendrier indisponible","Calendar unavailable"),x=g?l?pe(i,"Les commandes manuelles apparaissent le lendemain","Manual commands appear the following day"):pe(i,"Activer les logs dans OpenSprinkler","Enable logging in OpenSprinkler"):m==="loading"?pe(i,"Lecture du calendrier","Reading calendar"):m==="missing"?y:pe(i,"Historique temporairement indisponible","History temporarily unavailable");q(e.title,f),q(e.sub,x),q(e.value,"")}}$e(e,t==="history"?g&&!!c.length:t==="empty"?!g||!c.length:!0),ha(e,n,i)}function pi(e,t,n){let i=t.role||"next";if(i==="weekdays"){ga(e,t,n,"weekdays");return}let r=fa(e,"irrigation-"+i);if(r.hass=n,r.config=t,r.refresh??=()=>{e.host.isConnected&&et.get(e)===r&&pi(e,r.config,e.host.hass??r.hass)},Ns(r,t),!Ls(r,t)){di(r),$e(r,!1);return}let a=da(n,t);r.reader!==a&&(di(r),r.reader=a,a.add(r.refresh)),r.reader.read(n),Ps(r,i,t,n,r.reader)}var ka=Symbol("signature-reaction-dispatched"),mi=Symbol("signature-reaction-is-current"),Sa=e=>/\{[\{%#]/.test(e);function Aa(e,t,n,i,r){let a=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),p=new Set,c=[],u=[],h=new Map,m=new Set,g=v=>{let T=Number(v);return Number.isFinite(T)&&T>0?Math.min(T,86400)*1e3:0},y=()=>a.location.pathname+a.location.search+a.location.hash,f=v=>v===!0||v===1||["true","on","yes","1"].includes(String(v).trim().toLowerCase()),x=v=>typeof v=="string"?v.trim()||null:Number.isFinite(v)?v:null,k=(v,T)=>!T||Object.entries(T).every(([V,B])=>B&&typeof B=="object"&&!Array.isArray(B)?k(v?.[V],B):JSON.stringify(v?.[V])===JSON.stringify(B)),A={capture:!0,passive:!0},z=!1,M,S=o.now(),N=!1,d,I,b=!1,L=v=>{let T=v.host,V=T.hass??v.hass,B=T._config??v.config;return T.isConnected&&!T.editMode&&!T.preview&&V?.connection===e&&V?.user?.id===t&&!!V?.user?.is_admin===v.admin&&B?.reactions===v.options},w=()=>{if(I&&L(I))return I;I=void 0;for(let v of p)if(L(v)){I=v;break}return I},C=()=>!z&&!N&&e.connected!==!1&&!!w(),E=(v,T)=>{v.warning!==T&&(v.warning=T,i.console.warn("Signature Reactions [règle "+v.number+"]: "+T))},O=v=>{if(v)try{Promise.resolve(v()).catch(()=>{})}catch{}},U=v=>{l(v.delayTimer),v.delayTimer=void 0,v.generation++;for(let T of[...m])T.entry===v&&T.cancel()},X=(v,T,V)=>{let B=h.get(v);B||(B={active:!0,callbacks:new Set([V])},h.set(v,B),Promise.resolve(e.subscribeMessage(ne=>{if(B.active&&!z)for(let he of B.callbacks)he(ne)},T)).then(ne=>{B.active?B.unsubscribe=ne:O(ne)}).catch(()=>{if(!(!B.active||z))for(let ne of c)ne.subscription===v&&E(ne,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),B.callbacks.add(V)},ee=v=>{v.defaultPrevented||v.detail?.[ka]?.()},$=(v,T,V)=>{let B=w();if(!C()||!B||!v?.action||v.action==="none"||v.action==="navigate"&&!K(v.navigation_path))return;let ne={action:"tap",config:{entity:B.config.entity,tap_action:v}},he=y();ne[mi]=()=>C()&&L(B)&&y()===he&&(!V||V()),T&&(ne[ka]=T),B.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:ne}))},J=v=>typeof v=="string"?Sa(v):v&&typeof v=="object"&&Object.values(v).some(J),ie=async(v,T,V,B)=>{if(!B)return T;let ne=!1,he=v.data,Le=async we=>Array.isArray(we)?Promise.all(we.map(Le)):we&&typeof we=="object"?Object.fromEntries(await Promise.all(Object.entries(we).map(async([Ve,fe])=>[Ve,await Le(fe)]))):typeof we!="string"||!Sa(we)?we:new Promise(Ve=>{let fe={active:!0,entry:v};m.add(fe);let pt=De=>{fe.active&&(fe.active=!1,l(fe.timer),m.delete(fe),O(fe.unsubscribe),Ve(De))};fe.cancel=()=>{ne=!0,pt(void 0)},fe.timer=s(fe.cancel,1e4),Promise.resolve(e.subscribeMessage(De=>{De?.error||!C()||V!==v.generation?fe.cancel():pt(De?.result)},{type:"render_template",template:we,variables:{event:{data:he},user_id:t},report_errors:!0})).then(De=>{fe.active?fe.unsubscribe=De:O(De)}).catch(fe.cancel)}),Be=await Le(T);return ne?(C()&&V===v.generation&&E(v,"paramètre Jinja invalide ou indisponible ; action annulée."),null):Be},me=()=>{d&&(l(d.timer),d=null)},re=()=>{for(let v of u)d&&(l(v.idleTimer),v.idleTimer=void 0),!v.idleTimer&&!v.idleFired&&!d&&!z&&(v.idleTimer=s(()=>{if(v.idleTimer=void 0,o.now()<S+v.idleAfter){re();return}C()&&(v.idleFired=!0,b=!0,qe(v,{}))},Math.max(0,S+v.idleAfter-o.now())))},ve=()=>{let v=d;if(!(!v||!C())){if(me(),!v.expected||y()===v.expected){let T=v.entry.generation;$(v.action,void 0,()=>v.entry.generation===T)}S=o.now(),re()}},K=v=>{if(typeof v!="string"||!v||!/^(\/|\?|#)/.test(v)||v.startsWith("//"))return null;try{let T=new URL(v,a.location.href);return T.origin===a.location.origin?T.pathname+T.search+T.hash:null}catch{return null}},ce=async v=>{if(!C())return;let{rule:T}=v,V=v.generation,B=await ie(v,T.action,V,v.actionTemplate),ne=v.returnAfter||T.return_on_false,he=ne&&(T.return_mode==="action"||!!T.return_action),Le=he?await ie(v,T.return_action,V,v.returnTemplate):null;if(!C()||V!==v.generation||!B||he&&!Le)return;let Be=B.action==="navigate"?K(B.navigation_path):null;if(B.action==="navigate"&&!Be){E(v,"destination interne invalide.");return}let we=ne?d?.entry===v?d.origin:y():void 0,Ve=v.returnAfter,fe=()=>V===v.generation;if(!ne){$(B,void 0,fe),S=o.now(),re();return}let pt=!1;$(B,()=>{if(pt||!C()||V!==v.generation)return;if(pt=!0,!Be&&!he){E(v,"le retour précédent nécessite une action de navigation.");return}let De=he?Le:{action:"navigate",navigation_path:we,navigation_replace:!0};me(),d={entry:v,origin:we,expected:Be,action:De,deadline:Ve?o.now()+Ve:0},Ve&&(d.timer=s(ve,Ve)),S=o.now(),re()},fe)},qe=(v,T)=>{if(!C())return;U(v),v.data=T;let V=v.generation,B=v.delay;B?v.delayTimer=s(()=>{v.generation===V&&ce(v)},B):ce(v)},Oe=(v,T)=>{if(T?.error){U(v),v.seeded=!1,v.initial=!1,E(v,"template invalide ; aucune action exécutée.");return}let V=v.onChange?x(T?.result):f(T?.result),B=V!==null&&V!==!1,ne=v.value,he=v.seeded,Le=v.initial!==!1;v.initial=!1,(B||!v.onChange)&&(v.value=V),v.seeded=!0,C()&&(B&&(he?V!==ne:Le&&v.rule.fire_on_load===!0)&&qe(v,{}),B||(U(v),v.rule.return_on_false&&d?.entry===v&&ve()))},P=()=>{C()&&d?.expected&&y()!==d.expected&&(me(),S=o.now(),re())},R=v=>{if(!(v.isTrusted===!1||!C())&&(S=o.now(),b)){b=!1;for(let T of u)T.idleFired=!1;re()}},H=()=>{N=!0;for(let v of c)v.seeded=!1,v.initial=!1,U(v)},Y=()=>{N=!1;for(let v of c)v.seeded=!1;d?.deadline&&(l(d.timer),d.timer=s(ve,Math.max(0,d.deadline-o.now()))),S=o.now(),re()},oe=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],ke={add(v){l(M),p.add(v),ze&&v.host.addEventListener("hass-action",ee),d?.deadline&&d.deadline<=o.now()&&(l(d.timer),d.timer=s(ve,0)),d||re()},remove(v,T){p.delete(v),ze&&v.host.removeEventListener("hass-action",ee),I===v&&(I=void 0),p.size||(l(M),T?ke.dispose():M=s(()=>ke.dispose(),2e4))},dispose(){if(!z){z=!0,l(M),me();for(let v of c)U(v),l(v.idleTimer);for(let v of h.values())v.active=!1,O(v.unsubscribe);for(let v of[...m])v.cancel();if(u.length)for(let v of oe)a.removeEventListener(v,R,A);ze&&(a.removeEventListener("location-changed",P),a.removeEventListener("popstate",P),a.removeEventListener("hashchange",P)),e.removeEventListener?.("disconnected",H),e.removeEventListener?.("ready",Y);for(let v of p)v.host.removeEventListener("hass-action",ee);p.clear(),I=void 0,r()}}};for(let v of n){let T=v.trigger==="idle"?g(v.seconds):0,V={rule:v,number:c.length+1,generation:0,seeded:!1,onChange:v.on_change===!0,delay:g(v.delay),returnAfter:g(v.return_after),idleAfter:T,actionTemplate:J(v.action),returnTemplate:J(v.return_action)};c.push(V),v.trigger==="idle"&&u.push(V)}let ze=c.some(v=>v.returnAfter||v.rule.return_on_false),Fe=!1;if(ke.start=v=>{if(!(z||Fe)){if(v.hass.user?.id!==t){ke.dispose();return}Fe=!0;for(let T of c)if(T.rule.trigger!=="idle"){if(T.rule.trigger==="template"){if(typeof T.rule.template!="string"||!T.rule.template.trim())continue;T.subscription="template:"+T.rule.template,X(T.subscription,{type:"render_template",template:T.rule.template,variables:{user_id:t},report_errors:!0},V=>Oe(T,V));continue}v.hass.user?.is_admin&&(T.subscription="event:"+T.rule.event_type,X(T.subscription,{type:"subscribe_events",event_type:T.rule.event_type},V=>{C()&&w()?.hass.user?.is_admin&&k(V?.data,T.rule.event_data)&&qe(T,V.data||{})}))}}},u.length)for(let v of oe)a.addEventListener(v,R,A);return ze&&(a.addEventListener("location-changed",P),a.addEventListener("popstate",P),a.addEventListener("hashchange",P)),e.addEventListener?.("disconnected",H),e.addEventListener?.("ready",Y),ke}var Ca=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:r=()=>{}})=>{let a=t.startsWith("fr"),o=a?"Code requis":"PIN required",s=a?"Code PIN":"PIN",l=a?"Valider":"Confirm",p=a?"Afficher le code":"Show PIN",c=document.createElement("dialog");c.className="signature-pin-dialog",c.setAttribute("aria-label",o),c.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(w=>'<button type="button" data-digit="'+w+'">'+w+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let u=c.querySelector("form"),h=c.querySelector("input"),m=c.querySelector(".signature-pin-error"),g=c.querySelector("[data-reveal]"),y=c.querySelector("[data-clear]"),f=[...c.querySelectorAll("[data-digit]")],x=c.querySelector('button[type="submit"]');c.querySelector("h2").textContent=o,h.setAttribute("aria-label",s),h.placeholder=s,c.querySelector("[data-close]").setAttribute("aria-label",a?"Annuler":"Cancel"),y.setAttribute("aria-label",a?"Effacer le code":"Clear PIN"),g.setAttribute("aria-label",p),x.setAttribute("aria-label",l),h.inputMode="none",h.readOnly=!0;let k=!1,A=!1,z=!1,M=()=>/^[0-9]+$/.test(h.value),S=()=>{h.disabled=g.disabled=k||A,f.forEach(w=>{w.disabled=k||A}),y.disabled=k||A||!h.value,x.disabled=k||A||!M()},N=()=>{h.type="password",g.setAttribute("aria-pressed","false"),g.setAttribute("aria-label",p)},d=()=>{z||(z=!0,h.value="",N(),c.open&&c.close(),c.remove(),r())},I=w=>{!k&&!A&&!z&&(h.value+=w,S(),h.focus())};f.forEach(w=>w.addEventListener("click",()=>I(w.dataset.digit))),y.addEventListener("click",()=>{h.value="",S(),h.focus()}),h.addEventListener("input",S),g.addEventListener("click",()=>{let w=h.type==="password";h.type=w?"text":"password",g.setAttribute("aria-pressed",String(w)),g.setAttribute("aria-label",w?a?"Masquer le code":"Hide PIN":p),h.focus()}),c.addEventListener("keydown",w=>{if(w.key==="Escape"){w.preventDefault(),w.stopPropagation(),d();return}k||A||w.ctrlKey||w.metaKey||w.altKey||(/^[0-9]$/.test(w.key)?(w.preventDefault(),I(w.key)):["Backspace","Delete"].includes(w.key)?(w.preventDefault(),h.value=w.key==="Delete"?"":h.value.slice(0,-1),S()):w.key==="Enter"&&w.target===h&&(w.preventDefault(),x.disabled||u.requestSubmit()))}),c.querySelector("[data-close]").addEventListener("click",d);let b=w=>{let{left:C,right:E,top:O,bottom:U}=c.getBoundingClientRect();return w.target===c&&(w.clientX<C||w.clientX>E||w.clientY<O||w.clientY>U)},L=!1;c.addEventListener("pointerdown",w=>{L=b(w)}),c.addEventListener("pointercancel",()=>{L=!1}),c.addEventListener("click",w=>{let C=L&&b(w);L=!1,C&&(w.preventDefault(),w.stopPropagation(),d())}),c.addEventListener("cancel",w=>{w.preventDefault(),d()}),c.addEventListener("close",d),u.addEventListener("submit",async w=>{if(w.preventDefault(),z||k||A||!M()||!u.reportValidity())return;if(!n()){h.value="",m.textContent=a?"Cette commande n’est plus disponible.":"This control is no longer available.",m.hidden=!1,A=!0,S();return}k=!0,m.hidden=!0;let C=h.value;h.value="",N(),S();try{let E=await i(C);if(z)return;E?(m.textContent=E,m.hidden=!1):d()}catch{if(z)return;m.textContent=a?"La commande a échoué. Réessayez.":"Action failed. Try again.",m.hidden=!1}finally{k=!1,z||(S(),h.focus())}}),S(),e.append(c);try{c.showModal(),h.focus()}catch{d()}return{dialog:c,dismiss:d}},fi=`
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
`;var Nt=new WeakMap,Ea=["hass-action","hass-more-info"];function za(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function hi(e,t){let n=0,i=!0;for(let r=t;r;r=r.parentNode??r.host)if(!n&&r.dataset?.pinIndex&&(n=Number(r.dataset.pinIndex)||0),(r.hidden||r.disabled||r.getAttribute?.("aria-disabled")==="true")&&(i=!1),r===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var Ts=[...new Set([...fi.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function js(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let a of Ts)t.style.setProperty(a,n.getPropertyValue(a));let i=t.attachShadow({mode:"open"}),r=document.createElement("style");return r.textContent=fi,i.append(r),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function Is(e,t,n,i){let{host:r,options:a,user:o}=e,{index:s,available:l}=hi(r,t);if(!l)return;if(!za(a,o,s))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:p,wrapper:c}=js(r),u=e.hass.language||e.hass.locale?.language||"en",h=u.startsWith("fr"),m=a.code_hash??(/^[0-9]+$/.test(String(a.code??""))?rt(String(a.code)):null),g={};return e.pending=g,new Promise((y,f)=>{let x=()=>{let z=hi(r,t);return Nt.get(r)===e&&e.pending===g&&z.available&&z.index===s&&(!i||i())&&(!r.hass||r.hass.user?.id===o&&r.hass.connection===e.connection)};g.current=x;let A=Ca({root:p,lang:u,available:x,onDismiss:()=>{e.pending===g&&(e.pending=void 0),c.remove(),y()},onSubmit:z=>{if(typeof m!="string"||!/^[a-f0-9]{64}$/i.test(m))return h?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(rt(z)!==m.toLowerCase())return h?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!x())return h?"Commande expirée.":"Action expired.";try{y(n())}catch(M){f(M)}}});g.dismiss=A.dismiss})}function gi(e){let t=Nt.get(e);if(t){Nt.delete(e),t.pending?.dismiss();for(let n of Ea)e.removeEventListener(n,t.intercept,!0)}}function Ma(e,t,n){let i=t.pin??t.signature_pin,r=Nt.get(e);if(r&&r.config===t&&r.user===n.user?.id&&r.connection===n.connection){r.hass=n;return}if(gi(e),!i||i.enabled===!1)return;let a=new WeakSet,o={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(a.delete(s))return;let l=s.composedPath()[0],{index:p}=hi(e,l);if(!za(i,o.user,p))return;s.preventDefault(),s.stopImmediatePropagation();let c=structuredClone(s.detail);if(c&&typeof c=="object")for(let u of Object.getOwnPropertySymbols(s.detail))c[u]=s.detail[u];Is(o,l,()=>{let u=new CustomEvent(s.type,{detail:c,bubbles:!0,composed:!0,cancelable:!0});a.add(u),l.dispatchEvent(u)},c?.[mi])},Nt.set(e,o);for(let s of Ea)e.addEventListener(s,o.intercept,!0)}var vn=new WeakMap,La=new WeakMap,Na=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function bi(e){return Array.isArray(e)?e.map(bi):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,bi(e[t])])):e}function Os(e,t,n){let i=new Map;for(let r of Array.isArray(e.rules)?e.rules:[]){if(!r||r.enabled===!1||!Na(r.users,t)||r.trigger==="event"&&(!n||typeof r.event_type!="string"||!r.event_type.trim())||!["event","template","idle"].includes(r.trigger)||!r.action?.action||r.trigger==="template"&&(typeof r.template!="string"||!r.template.trim())||r.trigger==="idle"&&!(Number(r.seconds)>0&&Number.isFinite(Number(r.seconds))))continue;let{id:a,name:o,users:s,enabled:l,...p}=r;p.return_mode==="previous"&&delete p.return_action,(p.return_mode==="previous"||p.return_action)&&delete p.return_mode;let c=JSON.stringify(bi(p));i.has(c)||i.set(c,p)}return i}function yi(e,t){let n=vn.get(e);n&&(vn.delete(e),n.session?.remove(n,t))}function Pa(e){yi(e,!1)}function Ta(e,t,n){let i=t?.reactions,r=n?.user?.id,a=!!n?.user?.is_admin,o=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!r||!o||!Na(i.users,r)){yi(e,!0);return}let s=vn.get(e);if(s&&s.connection===o&&s.user===r&&s.admin===a&&s.options===i){s.config=t,s.hass=n;return}let l=Os(i,r,a),p=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===r&&s.admin===a&&s.signature===p){Object.assign(s,{config:t,options:i,hass:n});return}yi(e,!0);let c={host:e,hass:n,config:t,options:i,user:r,admin:a,connection:o,signature:p};if(vn.set(e,c),!l.size)return;let u=La.get(o);u||La.set(o,u=new Map);let h=JSON.stringify([r,p]),m=u.get(h);if(!m){let g=e.ownerDocument?.defaultView||window;m=Aa(o,r,[...l.values()],g,()=>{u.get(h)===m&&u.delete(h)}),u.set(h,m)}c.session=m,m.add(c),m.start(c)}var Fs={daily_history:vi,compact:Vt,square:Ni,activities:In,room:Hr,panel:Ur,header:zr,navigation:Mr,weather:Jr,wind_rose:Yr,flow:oa,energy_balance:oi,hue:_a,irrigation:pi},Ds={daily_history:_n,compact:Ht,activities:qi,room:an,panel:an,header:tn,navigation:tn,weather:Kr,wind_rose:Xr,flow:hn,energy_balance:hn,hue:Lt,irrigation:Lt},Ws=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Rs(e){let t=["header","navigation"].includes(e.layout)?Qn(e):void 0,n=new Set([...se(e),...Tt(e,t)]),i=new Set,r=!1;function a(o){if(!(!o||typeof o!="object")){o.condition==="location"&&(r=!0),o.condition==="screen"&&typeof o.media_query=="string"&&i.add(o.media_query);for(let[s,l]of Object.entries(o))["pin","reactions","signature_pin","signature_reactions"].includes(s)||(Ws(l)?n.add(l):typeof l=="object"&&a(l))}}return a(e),{ids:[...n],queries:i,location:r}}var xi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static getConfigElement(){return document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){let r=[...n,...i,...Object.keys(t?.states??{})],a=r.find(o=>o.startsWith("sensor."))??r[0];return a?{layout:"compact",entity:a}:{layout:"activities",items:[]}}setConfig(t){$i(t),this._stop();let n=Dn(t);n!==this._layout&&this.shadowRoot.replaceChildren(),this._config=t,this._layout=n,this._fields=Vi(t),this._watch=Rs(t),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){return{square:2,room:2,panel:3,wind_rose:4,flow:5}[this._layout]??1}getGridOptions(){return Ki(this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),Pa(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],Ds[this._layout]?.(this.shadowRoot),gi(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this._last,i=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r&&(this._stop(),this._connection=t.connection,this._templates=Hi(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()}),this._templateChanged=!0,this._layout!=="activities"))for(let o of this._watch.queries){let s=matchMedia(o),l=()=>{this._dirty=!0,this._schedule()};s.addEventListener("change",l),this._listeners.push(()=>s.removeEventListener("change",l))}if(Ma(this,this._config,t),Ta(this,this._config,t),!r&&!i&&n&&t.connection===n.connection&&t.language===n.language&&t.locale===n.locale&&t.themes===n.themes&&t.user===n.user&&t.entities===n.entities&&t.config===n.config&&t.localize===n.localize&&(!this._watch.location||t.states===n.states)&&this._watch.ids.every(o=>t.states[o]===n.states[o]))return;this._templateChanged&&(this._templateChanged=!1,this._renderConfig=this._fields.length?structuredClone(this._templates.config):this._config,this._fields.length&&Mn(this._config,this._renderConfig));let a=this._renderConfig.styles||"";a!==this._styles&&(this._styles=a,(a||this._sheet)&&(this._sheet??=new CSSStyleSheet,this._sheet.replaceSync(a),this.shadowRoot.adoptedStyleSheets=a?[this._sheet]:[])),this._last=t,Fs[this._layout](this.shadowRoot,this._renderConfig,t,this._config)}};customElements.get("signature-card")||customElements.define("signature-card",xi);var ja=window.customCards??=[];ja.some(e=>e.type==="signature-card")||ja.push({type:"signature-card",name:"Signature",description:"Tiles, activities, dashboard navigation, weather and energy flows.",preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards"});
