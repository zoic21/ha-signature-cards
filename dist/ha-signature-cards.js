/*! Signature Cards v1.1.0 | GPL-3.0-only */
function A(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function K(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function $e(e,t){let n=e.root.host;(t?!e.ownsHidden:n.hidden)||(e.ownsHidden=!t,n.hidden=!t,n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}var bi={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function Z(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(bi,i)?`var(--${i}-color, ${bi[i]})`:globalThis.CSS?.supports("color",n)?n:t}function F(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function La(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,r=>r+r).join("")),t.match(/../g).map(r=>Number.parseInt(r,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(r=>r<=255)?i.map(Math.round):null}function Na(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=[];for(let o of e.values){let s=F(o?.value),l=La(o?.color);s!==null&&l&&n.push({at:s,rgb:l})}if(!n.length)return null;n.sort((o,s)=>o.at-s.at);let i=F(t);if(i===null)return"var(--secondary-text-color, #888)";let r=o=>`rgb(${o.join(", ")})`,a=n[0];for(let o of n.slice(1)){if(i<=o.at){if(e.transition==="hard"||i<=a.at)return r(a.rgb);let s=(i-a.at)/(o.at-a.at);return r(a.rgb.map((l,u)=>Math.round(l+s*(o.rgb[u]-l))))}a=o}return r(a.rgb)}function _e(e,t,n,i){let r=n.states?.[i],a=t.color_thresholds,o=n.states?.[a?.entity||i],s=a?.attribute?o?.attributes?.[a.attribute]:o?.state,l=Na(a,s),u=Z(t.color),c=l||Z(t.background||t.color);e.style.color=l||Z(t.icon_color,u),e.style.backgroundColor=l&&a.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${c} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let p=!r||["unknown","unavailable"].includes(r.state),h=F(t.icon_opacity);i&&p&&(h=F(t.icon_opacity_unavailable)??h),e.style.opacity=h===null?"":String(Math.max(0,Math.min(1,h)));let f=Z(t.icon_border_color,"");e.style.boxShadow=f?`inset 0 0 0 2px ${f}`:""}var Pa=/^[a-z0-9_]+\.[a-z0-9_]+$/,Ta=/^(entity|entity_id|entities|entity_ids|primary|secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,Ia={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},ja={active:"mdi:exclamation",pending:"mdi:clock-outline"},Oa={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},wn="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",_n=new WeakMap,yi=new WeakMap,xn=new WeakMap;function Sn(e){return typeof e=="string"&&Pa.test(e)}function ae(e){if(!e||typeof e!="object")return[];let t=_n.get(e);if(t)return t;let n=new Set;function i(a){Sn(a)&&n.add(a)}function r(a,o){if(typeof a=="string"){if(Ta.test(o)&&i(a),/\{[\{%]|\$\{/.test(a)){for(let s of a.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of a.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(a))for(let s of a)r(s,o);else if(a&&typeof a=="object")for(let[s,l]of Object.entries(a))if(s==="alert_manager")for(let u of Object.keys(l?.entities||{}))i(u);else["cards","card","pin","signature_pin","reactions","signature_reactions"].includes(s)||r(l,s)}return i(e.entity),r(e,""),t=Object.freeze([...n]),_n.set(e,t),t}function kn(e,t){let n=e?.sensors?.[t];return Sn(n)?n:Ia[t]}function pt(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function Nt(e,t){let n=e?.alert_manager,i=t??(e?.layout==="activities"&&Array.isArray(e.items)?e.items:void 0),r=i?i.map(o=>pt(n,o?.alert_manager)):[];(!i||e.layout==="header")&&r.push(n);let a=new Set;for(let o of r)o!==!1&&(a.add(kn(o,"active")),a.add(kn(o,"pending")));return[...a]}var xi={records:new Map,truncated:!1};function Fa(e,t,n){let i=t.states?.[n],r=e.get(n);if(!i)return e.delete(n),xi;if(r?.source===i)return r.index;let a=Number(i.state);if(!Number.isInteger(a)||a<=0)return e.delete(n),xi;let o=i.attributes?.alerts_revision;if(o!=null&&r?.revision===o&&r.count===a&&r.source.last_changed===i.last_changed)return r.source=i,r.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let p of l){if(typeof p?.id!="string"||!Sn(p.entity_id))continue;let[h,f]=p.id.split(":");if(!h||!f)continue;let b=h==="rule"?null:h,y={id:p.id,pack:b,rule:b?null:f},m=s.get(p.entity_id);m?m.push(y):s.set(p.entity_id,[y])}let u=Number(i.attributes?.alerts_omitted)>0,c={records:s,truncated:u};return e.set(n,{source:i,revision:o,count:a,index:c}),c}function vn(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function Ra(e,t,n,i){let r=vn(n?.entities,t);if(r?.exclude===!0)return null;let a=null;for(let l of e){if(Array.isArray(r?.exclude)&&r.exclude.includes(l.pack??l.rule))continue;let u,c;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(r?.packs||{},l.pack))continue;u=vn(n?.packs,l.pack),c=vn(r?.packs,l.pack)}let p=[c,r,u,n];i==="pending"&&p.find(h=>h?.ignore_pending!=null)?.ignore_pending===!0||(!a||l.id<a.record.id)&&(a={record:l,policies:p})}if(!a)return null;let o=Oa[i],s=ja[i];for(let l of a.policies.reverse()){o=Z(l?.colors?.[i],o);let u=l?.icons?.[i];typeof u=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(u)&&(s=u)}return{id:a.record.id,entity:t,state:i,icon:s,color:o}}function Pt(e,t,n=ae(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let r=e.connection||e,a=yi.get(r);a||yi.set(r,a=new Map);let o=!1;for(let s of["active","pending"]){let l=Fa(a,e,kn(i,s));o||=l.truncated;for(let u of n){let c=l.records.get(u);if(!c)continue;let p=Ra(c,u,i,s);if(p)return{...p,truncated:o}}}return null}function oe(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=Pt(e,t,n);if(!i)return null;let r=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),a=i.state==="active"?r?"Alerte active":"Active alert":r?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",a),o.title=i.truncated?a+(r?" · Liste des alertes partielle":" · Partial alert list"):a,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${wn})`,o.style.boxShadow=`0 0 0 2px ${wn}`,o.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function ge(e,t,n,i){let r=n?.alert_manager?.color_card===!0?Pt(t,n,i):null,a=xn.get(e);if(!r){a&&e.style.backgroundColor===a.applied&&(e.style.backgroundColor=a.original),xn.delete(e);return}let o=a&&e.style.backgroundColor===a.applied?a.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${r.color} 16%, ${wn})`,xn.set(e,{original:o,applied:e.style.backgroundColor})}function An(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(_n.set(t,Object.freeze([...new Set([...ae(e),...ae(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>An(n,t.items?.[i])))}function ke(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let r=i.attributes[n];return r==null?"—":e.formatEntityAttributeValue?.(i,n)??String(r)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(r=>r!=null&&r!=="").join(" ")}function de(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function Tt(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function vi(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return de(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let r=document.createElement("ha-state-icon");return r.hass=e,r.stateObj=i,r.setAttribute("aria-hidden","true"),r}function Me(e,t,n={}){let i=n.illustration||n.image,r=typeof i=="object"&&i?i:{image:i},a=e?.themes?.darkMode,o=a==null?null:a?r.image_dark:r.image_light,s=e?.states?.[t]?.attributes.entity_picture,l=r.media_artwork===!0&&Tt(s),u=l||Tt(o)||Tt(r.image)||!i&&!n.icon&&Tt(s);if(!u)return vi(e,t,n);let c=Math.min(16,Math.max(1,Math.trunc(Number(r.columns))||1)),p=Math.min(16,Math.max(1,Math.trunc(Number(r.rows))||1)),h=a?r.index_dark??r.index:r.index,f=Number(h??0),b=!l&&(c>1||p>1);if(b&&(!Number.isInteger(f)||f<0||f>=p*c||h==="")){let v=document.createElement("span");return v.dataset.artwork="empty",v.setAttribute("aria-hidden","true"),v}let y=document.createElement("img");y.alt="",y.draggable=!1,y.decoding="async";let m=document.createElement("span");if(m.dataset.artwork=b?"atlas":"image",m.setAttribute("aria-hidden","true"),m.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",y.addEventListener("error",()=>m.replaceChildren(vi(e,t,n)),{once:!0}),b){let v=(_,S)=>S===1?0:Math.max(-50,Math.min(50,Number(_)||0));y.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(y.style,{width:c*100+"%",height:p*100+"%",left:-(f%c*100+v(a?r.offset_x_dark??r.offset_x:r.offset_x,c))+"%",top:-(Math.floor(f/c)*100+v(a?r.offset_y_dark??r.offset_y:r.offset_y,p))+"%"})}else y.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return y.src=u,m.append(y),m}function ye(e,t,n,i={action:"more-info"},r){let a=typeof i=="string"?{action:i}:i;return!a||a.action==="none"?void 0:(r?.getRootNode?.().host===t?r:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:a},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var Cn=new WeakMap;function te(e,t,n,i,r={}){let a=Cn.get(e);if(a){Object.assign(a,{hass:t,host:n,entityId:i,config:r});return}let o={hass:t,host:n,entityId:i,config:r};Cn.set(e,o);let s,l,u,c=!1,p=!1,h=m=>{let v=o.config[m+"_action"];return v&&v!=="none"&&v.action!=="none"},f=m=>{e.isConnected&&ye(o.hass,o.host,o.entityId,o.config[m+"_action"],e)},b=m=>{for(let v of m.composedPath()){if(v===e)break;if(v?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||Cn.has(v))return!0}return!1},y=()=>{clearTimeout(s),u=null};e.addEventListener("pointerdown",m=>{b(m)||m.button!==0||m.isPrimary===!1||(y(),p=c=!1,u=[m.clientX,m.clientY],h("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,c=!0,f("hold")},500)))}),e.addEventListener("pointermove",m=>{u&&Math.hypot(m.clientX-u[0],m.clientY-u[1])>8&&(p=!0,y())});for(let m of["pointercancel","pointerleave"])e.addEventListener(m,()=>{u&&(p=!0),y()});e.addEventListener("pointerup",y),e.addEventListener("contextmenu",m=>{!b(m)&&h("hold")&&m.preventDefault()}),e.addEventListener("click",m=>{if(!b(m)){if(m.stopPropagation(),c||p){c=p=!1;return}if(!h("double_tap")||m.detail===0){f("tap");return}l!=null?(clearTimeout(l),l=null,f("double_tap")):l=setTimeout(()=>{l=null,f("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",m=>{!b(m)&&!m.repeat&&(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),m.stopPropagation(),f("tap"))}))}var Wa=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function Pe(e,t,n){let i=e.states?.[t],r=n?i?.attributes?.[n]:i?.state,a=F(r)!==null,o=String(ke(e,t,n)??"—"),s=a&&!n?String(i?.attributes?.unit_of_measurement??""):"",l=s&&o.endsWith(s)?o.slice(0,-s.length).trimEnd():o,u=s&&!o.endsWith(s)?`${o} ${s}`:o;return{value:l,unit:s,text:u,numeric:a}}function Te(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let a=String(t);return Wa.test(a)?{text:Pe(e,a).text,entity:a}:{text:a}}let i=t.entity||n,r=t.text==null?Pe(e,i,t.attribute).text:String(t.text);return t.name&&(r=`${t.name} · ${r}`),{text:`${t.prefix??""}${r}${t.suffix??""}`,entity:i}}var Da=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),qa={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function It(e){let t=e.entity?.split(".")[0],n=qa[t]||(Da.has(t)?"toggle":"none");return e.controls===!1||e.controls==="none"?"none":!e.controls||["auto","native"].includes(e.controls)||e.controls===n?n:"none"}function Ba(e,t=!1,n="°C"){let i=e?.attributes||{};if(t&&!wi(e))return null;let r=F(t?i.temperature:e?.state),a=F(t?i.min_temp:i.min),o=F(t?i.max_temp:i.max),s=F(t?i.target_temp_step??(n==="°F"?1:.5):i.step);if([r,a,o,s].includes(null)||s<=0||a>o||["unavailable","unknown"].includes(e?.state))return null;let l=u=>Math.min(o,Math.max(a,Number((r+u*s).toFixed(10))));return{value:r,down:l(-1),up:l(1)}}function wi(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function mt(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function Ke(e,t){e.setAttribute("aria-label",t),e.title=t}function En(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function Ie(e,t){return!!((e?.attributes?.supported_features||0)&t)}function jt(e,t,n){let i=t.entity,r=i?.split(".")[0],a=It(t),o=[],s,l,u,c,p,h=()=>ye(s,n,i,{action:"more-info"}),f=(m,v={})=>ye(s,n,i,{action:"perform-action",perform_action:`${r}.${m}`,target:{entity_id:i},data:v}),b=m=>{s=m,l=s.states?.[i],u=!l||["unknown","unavailable"].includes(l.state);for(let v of o)v();e.hidden=![...e.children].some(v=>!v.hidden)};function y(m,v,_,S,z,M){let k=En(e);return k.append(de(m)),k.addEventListener("click",S),o.push(()=>{Ke(k,mt(s,v,_)),k.hidden=M?!M():!1,k.disabled=u||(z?!z():!1)}),k}if(a==="toggle"){let m=En(e,"switch");m.setAttribute("role","switch"),m.addEventListener("click",()=>ye(s,n,i,{action:"toggle"})),o.push(()=>{Ke(m,l?.attributes?.friendly_name||t.name||i),m.setAttribute("aria-checked",String(l?.state==="on")),m.disabled=u})}else if(["number","climate"].includes(a)){let _=function(M){if(c||!p||p[M]===p.value)return;c={before:p.value,timer:setTimeout(()=>{c=void 0,b(s)},5e3)};let k=p[M];b(s),f(m?"set_temperature":"set_value",m?{temperature:k}:{value:k})},m=a==="climate",v=()=>m?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{p=Ba(l,m,v()),c&&c.before!==p?.value&&(clearTimeout(c.timer),c=void 0)});let S=()=>!m||wi(l);y("mdi:minus","Diminuer","Decrease",()=>_("down"),()=>p&&p.down!==p.value&&!c,S);let z=En(e);z.addEventListener("click",h),o.push(()=>{z.hidden=!S();let M=p?.value;z.textContent=M==null?"—":`${new Intl.NumberFormat(s.locale?.language||s.language,{maximumFractionDigits:10}).format(M)}${v()?` ${v()}`:""}`,Ke(z,`${mt(s,"Détails","Details")} · ${z.textContent}`)}),y("mdi:plus","Augmenter","Increase",()=>_("up"),()=>p&&p.up!==p.value&&!c,S)}else if(a==="cover"){let v=function(_){if(l?.attributes?.assumed_state)return!0;let S=F(l?.attributes?.current_position);return _?l?.state!=="opening"&&(S===null?l?.state!=="open":S<100):l?.state!=="closing"&&(S===null?l?.state!=="closed":S>0)},m=_=>Ie(l,_);y("mdi:chevron-up","Ouvrir","Open",()=>f("open_cover"),()=>v(!0),()=>m(1)),y("mdi:stop","Arrêter","Stop",()=>f("stop_cover"),null,()=>m(8)),y("mdi:chevron-down","Fermer","Close",()=>f("close_cover"),()=>v(!1),()=>m(2))}else if(a==="media"){let m=()=>l?.state==="playing",v=()=>["off","standby"].includes(l?.state),_=t.hide||{},S=()=>v()?"turn_on":"turn_off";y("mdi:power","Marche / arrêt","Power",()=>f(S()),null,()=>!_.power_button&&Ie(l,v()?128:256)),y("mdi:skip-previous","Précédent","Previous",()=>f("media_previous_track"),()=>!v(),()=>!_.previous_button&&Ie(l,16)),y("mdi:skip-next","Suivant","Next",()=>f("media_next_track"),()=>!v(),()=>!_.next_button&&Ie(l,32));let z=()=>m()?Ie(l,1)?"media_pause":"media_stop":"media_play",M=y("mdi:play","Lecture","Play",()=>f(z()),()=>!v(),()=>!_.play_pause_button&&Ie(l,m()?4097:16384));o.push(()=>{let P=z(),g={media_pause:"pause",media_stop:"stop",media_play:"play"}[P];M.firstChild.icon=`mdi:${g}`;let L=P==="media_stop"?mt(s,"Arrêter","Stop"):m()?"Pause":mt(s,"Lecture","Play");Ke(M,L)});let k=y("mdi:volume-high","Couper le son","Mute",()=>f("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!v(),()=>!_.volume_button&&Ie(l,8));o.push(()=>{let P=l?.attributes?.is_volume_muted===!0;k.firstChild.icon=P?"mdi:volume-off":"mdi:volume-high",k.setAttribute("aria-pressed",String(P)),P&&Ke(k,mt(s,"Rétablir le son","Unmute"))});let j=()=>!_.volume_button&&Ie(l,1024)&&!Ie(l,4);y("mdi:volume-minus","Baisser le volume","Volume down",()=>f("volume_down"),()=>!v(),j),y("mdi:volume-plus","Monter le volume","Volume up",()=>f("volume_up"),()=>!v(),j);let d=document.createElement("input");d.type="range",d.min="0",d.max="100",d.step="1",e.append(d),d.addEventListener("change",()=>{f("volume_set",{volume_level:Number(d.value)/100})===!1&&(d.value=String(Math.round((F(l?.attributes.volume_level)??0)*100)))}),o.push(()=>{let P=F(l?.attributes?.volume_level);d.hidden=_.volume_button===!0||!Ie(l,4),d.disabled=u||v()||P===null,d.matches(":active")||(d.value=String(Math.round((P??0)*100))),Ke(d,"Volume"),d.setAttribute("aria-valuetext",`${d.value} %`)})}else if(a==="select"){let m=document.createElement("select");e.append(m),m.addEventListener("change",()=>{f("select_option",{option:m.value})===!1&&(m.value=l?.state??"")});let v;o.push(()=>{let _=l?.attributes?.options||[],S=JSON.stringify(_);S!==v&&(m.replaceChildren(..._.map(z=>new Option(z,z))),v=S),Ke(m,t.name||l?.attributes?.friendly_name||i),m.value=l?.state??"",m.disabled=u||!_.length})}return{update:b,dispose(){clearTimeout(c?.timer)}}}var Ot=`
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
`;function Va(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let r=typeof i=="string"&&e.states?.[i];return r?[i,r.state]:[i]})}function zn(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var Ha=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function ft(e){return typeof e?.condition=="string"&&(!Ha.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function Ft(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:c,...p}=e;return c.length&&(p.weekday=c),p}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:r,...a}=e,o=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+r,u=c=>({...a,entity_id:c,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(u)}:u(o)}function Ua(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function $a(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function _i(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let r=t.condition??"state";if(ft(t))return i?.(t);if(["and","or","not"].includes(r)){if(!Array.isArray(t.conditions))return;let o=t.conditions.filter(l=>l?.enabled!==!1).map(l=>_i(e,l,n,i));if(r==="and")return Ua(o);let s=$a(o);return r==="not"&&s!==void 0?!s:s}if(r==="view_columns")return!0;if(r==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(r==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(r==="location"){let o=e.user?.id,s=o&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(t.locations)&&t.locations.includes(s.state)}let a=t.entity??t.entity_id??n;if(r==="state"){if(typeof a!="string")return;let o=e.states?.[a],s=o&&t.attribute?o.attributes?.[t.attribute]:o?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=Va(e,t.state??t.state_not).some(u=>s!=null&&u!=null&&String(s)===String(u));return t.state!=null?l:!l}if(r==="numeric_state"){if(t.above==null&&t.below==null)return;let o=t.below==null?1/0:zn(e,t.below),s=t.above==null?-1/0:zn(e,t.above);return(Array.isArray(a)?a:[a]).some(l=>{let u=e.states?.[l],c=zn(e,t.attribute?u?.attributes?.[t.attribute]:u?.state);return Number.isFinite(c)&&c>s&&c<o})}}function we(e,t,n,i){return t==null?!0:Array.isArray(t)&&t.every(r=>_i(e,r,n,i)===!0)}var Wt=new WeakMap,Rt={action:"more-info"},ki={action:"none"},Ka=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function Ja(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let a={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:a||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&Ka.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function Za(e,t){let{fill:n,entity:i}=t;if(!n||n.enabled===!1||!["none","toggle"].includes(It(t)))return null;let r=e.states?.[i],a=F(r?.state),o=n.reference_entity&&e.states?.[n.reference_entity],s=F(n.reference_entity?o?.state:n.max);return n.reference_entity&&(r?.attributes?.unit_of_measurement??"")!==(o?.attributes?.unit_of_measurement??"")||a===null||s===null||s<=0?null:Math.min(100,Math.max(0,a/s*100))}function Ga(e,t,n){if(!n||!t.includes("**")){K(e,t);return}if(e.dataset.boldText===t&&e.querySelector("strong"))return;e.dataset.boldText=t;let i=t.split(/(\*\*[^*]+\*\*)/g);e.replaceChildren(...i.map(r=>{if(!r.startsWith("**")||!r.endsWith("**"))return document.createTextNode(r);let a=A("strong");return a.textContent=r.slice(2,-2),a}))}function Xa(e){let t=e.sub_buttons??e.sub_button;return(Array.isArray(t)?t:[...t?.main||[],...t?.bottom||[]]).flatMap(r=>Array.isArray(r?.buttons)?r.buttons:[r]).filter(Boolean).map((r,a)=>{let o=typeof r=="string"?{entity:r}:r,s=e.sub_button_styles?.[o.css_class]??e.sub_button_styles?.[a+1];return{...o,...s}})}function Ya(e,t,n,i,r,a){let o=n.entity||r.entity,s=n.type==="mode_badge"&&r.show_icon!==!1,l=n.type==="switch"||n.type==="toggle",u=A("button",s?"mode-badge":l?"switch":"sub",s?t:e);u.dataset.pinIndex=String(a+1);let c=!l&&!s&&(n.icon||n.show_icon===!0||!n.show_state&&!n.name)?A("span","sub-icon",u):null,p=l?null:A("span","",u),h;return u.classList.toggle("flat",!!n&&(n.show_background===!1||n.color_thresholds?.background===!1)),l&&u.setAttribute("role","switch"),f=>{if(u.hidden=!we(f,n.visibility??n.conditions,o),u.hidden)return;let b=f.states?.[o],y=Pe(f,o,n.attribute),m=n.name??(n.show_name||s?b?.attributes?.friendly_name:"");s&&!n.name&&(m=b?.state==="on"?"Auto":b?.state==="off"?(f.language||"").startsWith("fr")?"Manuel":"Manual":"—");let v=n.show_state??(!c&&!m&&!l),_=[n.show_name===!1?"":m,v?y.text:""].filter(Boolean).join(" "),S=String(_||m||b?.attributes?.friendly_name||o||"—");if(u.setAttribute("aria-label",S),u.title=S,p&&K(p,s?S.charAt(0):_),l&&u.setAttribute("aria-checked",String(b?.state==="on"||b?.state==="locked")),c){let M=n.icon||b?.attributes?.icon;(!c.firstChild||M!==h)&&(c.replaceChildren(M?de(M):Me(f,o,{})),h=M),c.firstChild?.localName==="ha-state-icon"&&(c.firstChild.hass=f,c.firstChild.stateObj=b),(n.color||n.icon_color||n.color_thresholds)&&(_e(c,{...n,show_background:!1},f,o),n.color_thresholds&&n.color_thresholds.background!==!1&&n.show_background!==!1&&(u.style.backgroundColor=`color-mix(in srgb, ${c.style.color} 16%, var(--surface))`))}s&&n.background&&(u.style.backgroundColor=Z(n.background,"")),s&&n.color&&(u.style.color=Z(n.color,""));let z=l||s?{action:"toggle"}:o?Rt:ki;te(u,f,i,o,{...n,tap_action:n.tap_action??z})}}function Qa(e,t){let n=A("style");n.textContent=Ot;let i=A("ha-card");e.replaceChildren(n,i);let r=A("div","gauge",i),a=A("button","main",i),o=A("div","identity",i),s=A("span","icon-box",o),l=A("span","icon",s),u=A("span","words",o),c=A("span","name",u),p=A("button","secondary",u),h=t.value_style==="button"&&!!t.entity,f=A(t.entity?"button":"span","value",i),b=A("span","reading",f),y=A("span","unit",f),m=A("div","subs",i),v=A("div","controls",i);t.sub_buttons_position==="end"&&i.append(m);let _=jt(v,t,e.host),S=Xa(t).map((d,P)=>Ya(m,s,d,e.host,t,P)),z=ae(t),M,k;function j(d){let P=t.entity,g=d.states?.[P],L=It(t),w=t.compact_mode==="value",C=t.name??g?.attributes?.friendly_name??P??"—",E=!!P||[t.tap_action,t.hold_action,t.double_tap_action].some(Boolean),O=t.tap_action??(P?Rt:ki);a.hidden=!E,a.setAttribute("aria-label",String(C)),te(a,d,e.host,P,{...t,tap_action:O}),i.style.setProperty("--accent",Z(t.color)),i.dataset.controlKind=L,i.classList.toggle("no-hover",t.hover===!1),i.classList.toggle("tinted",String(t.color_background).toLowerCase()==="true"),i.style.borderColor=Z(t.border_color,"");let U=F(t.flat_button_padding);U!==null&&i.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,U))}px`);let Q=Za(d,t);r.hidden=Q===null,Q!==null&&i.style.setProperty("--fill",`${Q}%`),c.hidden=t.show_name===!1,c.classList.toggle("two-lines",t.name_lines===2||!w),K(c,String(C));let $=Pe(d,P,t.attribute);if(t.state!=null){let G=String(t.state),he=G.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);$={text:G,value:he?he[1].trim():G,unit:he?.[2]||"",numeric:F(G)!==null||!!he}}f.hidden=!w||t.show_state===!1||L==="number"||L==="climate"||!P&&t.state==null,f.classList.toggle("button",h),f.classList.toggle("flat",t.value_background===!1),f.classList.toggle("textual",!$.numeric&&!/^\d+:\d\d(:\d\d)?$/.test($.value)),P&&(te(f,d,e.host,P,{tap_action:Rt}),f.setAttribute("aria-label",`${C} · ${$.text}`)),K(b,$.value),K(y,$.unit),y.hidden=!$.unit;let H=Te(d,t.secondary,P);t.secondary==null&&!w&&t.show_state!==!1&&(P||t.state!=null)&&(H.text=L==="media"&&g?.attributes?.media_title?[g.attributes.media_title,g.attributes.media_artist].filter(Boolean).join(" · "):$.text),p.hidden=!H.text,p.classList.toggle("multiline",t.multiline===!0),p.classList.toggle("action",!!H.entity),p.tabIndex=H.entity?0:-1,H.entity&&te(p,d,e.host,H.entity,{tap_action:Rt}),Ga(p,H.text,t.secondary_bold);let J=[!!g,g?.attributes?.entity_picture,g?.attributes?.icon,d.themes?.darkMode];(!M||J.some((G,he)=>G!==M[he]))&&(l.replaceChildren(Me(d,P,t)),M=J),l.firstChild?.localName==="ha-state-icon"&&(l.firstChild.hass=d,l.firstChild.stateObj=g),_e(l,Ja(t,g,L),d,P),l.hidden=t.show_icon===!1,k?.remove(),k=oe(d,t,z),k?(s.append(k),s.style.minWidth=l.hidden?"16px":""):s.style.minWidth="",s.hidden=l.hidden&&!k;for(let G of S)G(d);m.hidden=![...m.children].some(G=>!G.hidden),_.update(d),ge(i,d,t,z)}return{config:t,card:i,update:j,dispose:_.dispose}}function Dt(e,t,n){let i=Wt.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Qa(e,t),Wt.set(e,i)),i.update(n)}function qt(e){Wt.get(e)?.dispose(),Wt.delete(e)}var eo=`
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
`,Si=new WeakMap;function me(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function to(e){let t=Si.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=eo;let i=me("ha-card","square"),r=me("button","surface"),a=me("div","body"),o=me("span","main-icon"),s=me("div","title"),l=me("button","value"),u=me("span","number"),c=me("span","unit");l.append(u,c);let p=me("button","secondary"),h=me("span","art");h.setAttribute("aria-hidden","true");let f=me("div","footer"),b=me("div","buttons"),y=me("span","alert");f.append(p,b),a.append(o,s,l,h,f),i.append(r,a,y),e.replaceChildren(n,i);let m={card:i,body:a,surface:r,icon:o,title:s,value:l,number:u,unit:c,secondary:p,art:h,buttons:b,alert:y,subViews:new Map};return Si.set(e,m),m}function Bt(e,t){let n=t==null?"":String(t);e.textContent!==n&&(e.textContent=n)}function no(e,t,n){if(e._signatureText===t&&e._signatureBold===n)return;e._signatureText=t,e._signatureBold=n;let r=(n?String(t).split(/(\*\*[^*\n]+\*\*)/g):[String(t)]).map((a,o)=>{if(o%2===0)return document.createTextNode(a);let s=document.createElement("strong");return s.textContent=a.slice(2,-2),s});e.replaceChildren(...r)}function Mn(e,t,n,i){let r=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,t.states?.[n]?.attributes?.entity_picture,t.states?.[n]?.attributes?.icon,!!t.states?.[n]]);e._signatureArt!==r&&(e.replaceChildren(Me(t,n,i)),e._signatureArt=r);let a=e.firstElementChild;return a?.localName==="ha-state-icon"&&(a.hass=t,a.stateObj=t.states?.[n]),a}function io(e){let t=e.sub_buttons;return Array.isArray(t)?t.map((n,i)=>{let r=typeof n=="string"?{entity:n}:n;if(!r||typeof r!="object")return null;let a=e.sub_button_styles||{};return{...a[r.css_class]??a[i+1]??{},...r,entity:r.entity||e.entity,index:i}}).filter(Boolean):[]}function ro(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.show_attribute&&!n.attribute}function ao(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function oo(e,t,n,i){let{buttons:r,card:a,subViews:o}=e,s=io(n),l=s.filter(f=>we(i,f.visibility??f.conditions,f.entity)),u=new Set(l.map(f=>f.index));for(let[f,b]of o)u.has(f)||(b.element.remove(),o.delete(f));let c=null;for(let f of l){let b=o.get(f.index);if(!b){let P=me("button","sub"),g=me("span","sub-icon"),L=me("span","sub-label"),w=me("span","sub-alert");P.append(g,L,w),b={element:P,icon:g,label:L,badge:w},o.set(f.index,b)}let{element:y,icon:m,label:v,badge:_}=b;y.dataset.position=String(f.index+1),y.dataset.pinIndex=String(f.index+1),(y.previousElementSibling!==c||y.parentNode!==r)&&r.insertBefore(y,c?c.nextElementSibling:r.firstElementChild),c=y;let S=i.states?.[f.entity],z=f.type==="switch",M=f.name??S?.attributes?.friendly_name??f.entity??"",k=[];(f.show_name===!0||f.name&&f.show_name!==!1)&&k.push(M),(f.show_state||f.attribute||f.show_attribute)&&k.push(Pe(i,f.entity,f.attribute).text);let j=k.join(" · ");Bt(v,j),v.hidden=!j||z,y.setAttribute("aria-label",[M,...k.filter(P=>P!==M)].filter(Boolean).join(" · ")),y.title=y.getAttribute("aria-label"),y.classList.toggle("switch",z),z?(y.setAttribute("role","switch"),y.setAttribute("aria-checked",["on","locked","open"].includes(S?.state)?"true":"false")):(y.removeAttribute("role"),y.removeAttribute("aria-checked")),m.hidden=f.show_icon===!1||z,m.hidden||Mn(m,i,f.entity,{icon:f.icon}),_e(y,{...f,color:f.color??n.color},i,f.entity);let d=oe(i,n,f.entity?[f.entity]:[]);_.replaceChildren(...d?[d]:[]),te(y,i,t.host,f.entity,ao(f))}r.toggleAttribute("hidden",l.length===0);let p=n.controls==="measure",h=ro(n,s);r.classList.toggle("measure",p),r.classList.toggle("corner",h),a.classList.toggle("has-buttons",l.length>0),a.classList.toggle("has-corner",h&&l.length>0),a.classList.toggle("reserve-detail",p&&n.reserve_measure_detail===!0)}var Ai={tap_action:{action:"more-info"}};function Ci(e,t,n){let i=to(e),{card:r,surface:a,icon:o,title:s,value:l,number:u,unit:c,secondary:p,art:h,alert:f}=i,b=t.entity,y=n.states?.[b],m=t.name??y?.attributes?.friendly_name??b??"",v=Te(n,t.secondary,b),_=v.text.trim()!=="",S=t.state==null?Pe(n,b,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},z=t.unit??S.unit,M=t.illustration||t.image,k=!1;if(M){let w=Mn(h,n,b,t);k=!!w&&(w.localName==="img"||!!w.querySelector("img"))}h.toggleAttribute("hidden",!k),o.toggleAttribute("hidden",t.show_icon===!1||t.show_icon!==!0&&!!M),o.hidden||(Mn(o,n,b,{icon:t.icon}),_e(o,t,n,b)),r.classList.toggle("no-icon",o.hidden),r.classList.toggle("illustrated",k),r.classList.toggle("auto",t.auto_height===!0),r.classList.toggle("no-hover",t.hover===!1),r.classList.toggle("multiline",t.multiline===!0),r.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),r.classList.toggle("center-value",t.center_value_without_secondary===!0&&!_&&!t.auto_height&&!k&&t.controls!=="measure"),r.style.setProperty("--dp-accent",Z(t.color));let j=Z(t.border_color,"");r.style.boxShadow=j?"inset 0 0 0 2px "+j:"",Bt(s,m),s.toggleAttribute("hidden",t.show_name===!1),s.title!==m&&(s.title=m),Bt(u,S.value),Bt(c,z),l.toggleAttribute("hidden",t.show_state===!1||S.value==="");let d=[S.value,z].filter(Boolean).join(" ");l.title!==d&&(l.title=d);let P=[m,d].filter(Boolean).join(" · ");l.ariaLabel!==P&&(l.ariaLabel=P),te(l,n,e.host,b,Ai),p.toggleAttribute("hidden",!_),no(p,v.text,t.secondary_bold===!0),p.title!==v.text&&(p.title=v.text),p.toggleAttribute("disabled",!v.entity),p.style.pointerEvents=v.entity?"":"none",v.entity&&te(p,n,e.host,v.entity,Ai),a.ariaLabel!==m&&(a.ariaLabel=m),te(a,n,e.host,b,t),oo(i,e,t,n);let g=ae(t),L=oe(n,t,g);f.classList.toggle("on-icon",!o.hidden),f.replaceChildren(...L?[L]:[]),ge(r,n,t,g)}function Vt(e,t=Date.now()){let n=e?.attributes;if(!Number.isFinite(n?.media_position)||n.media_position<0)return null;let i=Number.isFinite(n.media_duration)&&n.media_duration>0?n.media_duration:null,r=Date.parse(n.media_position_updated_at),a=e.state==="playing"&&Number.isFinite(r),o=Math.min(i??1/0,n.media_position+(a?Math.max(0,t-r)/1e3:0));return{position:Math.floor(o),duration:i===null?null:Math.floor(i),ticking:a&&(i===null||o<i)}}function Je(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60;return(t?t+":"+String(n).padStart(2,"0"):String(n))+":"+String(e%60).padStart(2,"0")}var ht=new WeakMap,Ce={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},Ht=new Set(["off","standby"]),Li=new Set(["switch","light","input_boolean","fan","remote"]),Ei={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},so=`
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
@media(pointer:coarse){.step {display:none}}
`;function Ut(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function Ve(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function lo(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(Li.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&Ve(t,Ce.volume)?"volume":["tv","projector"].includes(i)&&Ve(t,Ce.turn_on|Ce.turn_off)?"power":Ve(t,Ce.play|Ce.pause)?"play_pause":Ve(t,Ce.volume)?"volume":Ve(t,Ce.turn_on|Ce.turn_off)?"power":"none"}function Ni(e,t,n){if(!Ut(t))return;let i=e.entity.split(".")[0],r=Ht.has(t.state);if(n==="power"){let a=r?"turn_on":"turn_off";if(Li.has(i)||i==="media_player"&&Ve(t,Ce[a]))return i+"."+a}if(i==="media_player"){if(n==="volume"&&Ve(t,Ce.volume))return"media_player.volume_set";if(n==="play_pause"){let a=t.state==="playing"||t.state==="buffering";if(Ve(t,a?Ce.pause:Ce.play))return a?"media_player.media_pause":"media_player.media_play"}}}function Pi(e,t,n){return e.secondary!=null||!e.entity.startsWith("media_player.")||!Ut(t)||Ht.has(t.state)||!t.attributes.media_title||n==="volume"&&t.attributes.source?null:Vt(t)}function co(e,t,n,i,r=Pi(t,n,i)){if(t.secondary===!1)return"";if(t.secondary!=null)return Te(e,t.secondary,t.entity).text;if(!Ut(n))return ke(e,t.entity);let a=n.attributes;return i==="volume"&&a.source?a.source:t.entity.startsWith("media_player.")&&!Ht.has(n.state)&&a.media_title?r?a.media_title+" · "+Je(r.position):a.media_title:ke(e,t.entity)}function Ti(e){let{hass:t,item:n,entity:i,mode:r}=e.current,a=Pi(n,i,r);e.ticking=!!a?.ticking;let o=co(t,n,i,r,a);e.detail.textContent!==o&&(e.detail.textContent=o),e.main.title=[e.name.textContent,o].filter(Boolean).join(" · ")}function Ii(e){let t=!document.hidden&&Array.from(e.rows.values()).some(n=>n.ticking);t&&!e.clock?e.clock=setInterval(e.tick,1e3):!t&&e.clock&&(clearInterval(e.clock),e.clock=void 0)}function zi(e,t){let{current:n,host:i}=e,r=Ni(n.item,n.entity,n.mode);if(!r)return;let a={action:"perform-action",perform_action:r,target:{entity_id:n.item.entity}};r.endsWith(".volume_set")&&(a.data={volume_level:t/100}),ye(n.hass,i,n.item.entity,a,t==null?e.command:e.input)}function uo(e){let t=A("article","activity"),n=A("button","main"),i=A("span","art"),r=A("span","copy"),a=A("span","name"),o=A("span","detail");r.append(a,o),n.append(i,r);let s=A("button","command"),l=de("mdi:power");s.append(l);let u=A("label","volume"),c=A("input","level"),p=A("output","percentage");c.type="range",c.min=0,c.max=100,c.step=1,p.setAttribute("aria-hidden","true"),u.append(c,p),t.append(n,s,u);let h={el:t,host:e,main:n,art:i,name:a,detail:o,command:s,glyph:l,volume:u,input:c,output:p};s.addEventListener("click",()=>zi(h)),c.addEventListener("pointerdown",()=>{clearTimeout(h.reconcile),h.dragging=!0});for(let f of["pointerup","pointercancel","lostpointercapture","blur"])c.addEventListener(f,()=>{h.dragging=!1});return c.addEventListener("input",()=>{p.textContent=c.value+" %"}),c.addEventListener("change",()=>{zi(h,Number(c.value)),clearTimeout(h.reconcile),h.reconcile=setTimeout(()=>{!h.dragging&&h.el.isConnected&&h.serverLevel!=null&&(c.value=String(h.serverLevel),p.textContent=h.serverLevel+" %")},2e3)}),h}function po(e,t,n,i,r){let a=e.current?.hass,o=e.policyParent!==n||e.policyItem!==t;if(!o&&a&&a.connection===i.connection&&a.locale===i.locale&&a.themes===i.themes&&a.entities===i.entities&&a.config===i.config&&a.localize===i.localize&&a.language===i.language&&e.ids.every(f=>a.states?.[f]===i.states?.[f])&&e.alertSensors.every(f=>a.states?.[f]===i.states?.[f]))return;let s=i.states?.[t.entity],l=lo(t,s);e.current={hass:i,item:t,entity:s,mode:l};let u=t.name??s?.attributes?.friendly_name??t.entity;e.el.setAttribute("aria-label",u),e.name.textContent=u,Ti(e),te(e.main,i,e.host,t.entity,t);let c=JSON.stringify([t.entity,t.illustration||t.image,t.icon,s?.attributes?.entity_picture,s?.attributes?.icon,i.themes?.darkMode,!!s]);if(e.artKey!==c){let f=Me(i,t.entity,t);e.artwork?e.artwork.replaceWith(f):e.art.append(f),e.artwork=f,e.artKey=c}else e.artwork.localName==="ha-state-icon"&&(e.artwork.hass=i,e.artwork.stateObj=s);o&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:pt(n.alert_manager,t.alert_manager)},e.alertSensors=Nt(e.policy),e.ids=ae(t));let p=e.alertSensors.map(f=>i.states?.[f]);if(o||e.lang!==r||p.some((f,b)=>e.sources[b]!==f)){let f=oe(i,e.policy,e.ids);e.badge?.remove(),f&&e.art.append(f),e.badge=f,e.sources=p,e.lang=r,ge(e.el,i,e.policy,e.ids)}let h=Ni(t,s,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let f=["playing","buffering"].includes(s?.state),b=Ut(s)&&!Ht.has(s.state);e.glyph.icon=l==="power"?"mdi:power":f?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!h;let y=l==="power"?r[b?5:4]:r[f?7:6];e.command.title=y+" · "+u,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(b)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let f=s?.attributes?.volume_level,b=typeof f=="number"&&Number.isFinite(f),y=b?Math.round(Math.max(0,Math.min(1,f))*100):null;e.input.disabled=!h||!b,e.input.setAttribute("aria-label",r[8]+" · "+u);let m=y!==e.serverLevel;e.serverLevel=y,!e.dragging&&m&&(e.input.value=String(y??0),e.output.textContent=b?y+" %":"—")}}function Ln(e){let{rail:t,prev:n,next:i}=e,r=t.scrollWidth>t.clientWidth+1;n.hidden=i.hidden=!r;let a=Math.abs(t.scrollLeft);n.disabled=a<=1,i.disabled=a>=t.scrollWidth-t.clientWidth-1}function Mi(e,t){let{rail:n}=e,i=n.firstElementChild?.getBoundingClientRect().width;if(!i)return;let r=getComputedStyle(n).direction==="rtl"?-1:1;n.scrollBy({left:t*r*(i+7),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function mo(e){let t=document.createElement("style");t.textContent=so;let n=A("div","carousel"),i=A("div","rail");i.tabIndex=0,i.setAttribute("role","region");let r=A("button","step"),a=A("button","step"),o=A("div","empty");r.append(de("mdi:chevron-left")),a.append(de("mdi:chevron-right")),r.hidden=a.hidden=!0,n.append(r,i,a,o),e.replaceChildren(t,n);let s={root:e,frame:n,rail:i,prev:r,next:a,empty:o,rows:new Map,subscriptions:new Map};return r.addEventListener("click",()=>Mi(s,-1)),a.addEventListener("click",()=>Mi(s,1)),i.addEventListener("scroll",()=>Ln(s),{passive:!0}),s.tick=()=>{if(!document.hidden)for(let l of s.rows.values())l.ticking&&Ti(l);Ii(s)},document.addEventListener("visibilitychange",s.tick),s.observer=new ResizeObserver(()=>Ln(s)),s.observer.observe(i),ht.set(e,s),s}function ji(e){for(let t of e.subscriptions.values())t.disposed=!0,t.stop?.();e.subscriptions.clear()}function fo(e,t,n){if(e.config===t&&e.connection===n.connection)return;e.connection!==n.connection&&ji(e);let i=new Map;e.itemRules=new WeakMap,e.config=t,e.connection=n.connection;function r(){e.refreshPending||(e.refreshPending=!0,queueMicrotask(()=>{e.refreshPending=!1,ht.get(e.root)===e&&Nn(e.root,e.config,e.hass)}))}function a(o,s,l){if(!o||o.enabled===!1)return;let u=o.condition==="screen"&&typeof o.media_query=="string",c=ft(o)&&n.connection?.subscribeMessage;if(!u&&!c){Array.isArray(o.conditions)&&o.conditions.forEach(y=>a(y,s,l));return}let p=u?o:Ft(o,s.entity),h=JSON.stringify(p),f=i.get(h)??e.subscriptions.get(h),b=f??{};if(i.set(h,b),l.set(o,b),!f)if(u){let y=matchMedia(o.media_query);y.addEventListener("change",r),b.stop=()=>y.removeEventListener("change",r)}else n.connection.subscribeMessage(y=>{if(b.disposed)return;let m=typeof y.result=="boolean"?y.result:void 0;b.result!==m&&(b.result=m,r())},{type:"subscribe_condition",condition:p}).then(y=>{if(b.disposed)return y();b.stop=y}).catch(()=>{})}for(let o of t.items??[])if(Array.isArray(o?.visibility)){let s=new Map;e.itemRules.set(o,s),o.visibility.forEach(l=>a(l,o,s))}for(let[o,s]of e.subscriptions)i.has(o)||(s.disposed=!0,s.stop?.());e.subscriptions=i}function Oi(e){let t=ht.get(e);if(t){ht.delete(e),ji(t),t.observer.disconnect(),document.removeEventListener("visibilitychange",t.tick),clearInterval(t.clock);for(let n of t.rows.values())clearTimeout(n.reconcile);$e(t,!0)}}function Nn(e,t,n){let i=ht.get(e)??mo(e);i.hass=n,fo(i,t,n);let r=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],a=Ei[r]??Ei.en;i.prev.setAttribute("aria-label",a[2]),i.next.setAttribute("aria-label",a[3]),i.rail.setAttribute("aria-label",t.name??a[0]);let o=new Map;for(let[u,c]of(t.items??[]).entries())typeof c?.entity=="string"&&we(n,c.visibility,c.entity,p=>i.itemRules.get(c)?.get(p)?.result)&&o.set(u,c);for(let[u,c]of i.rows)o.has(u)||(clearTimeout(c.reconcile),c.el.remove(),i.rows.delete(u));let s=null;for(let[u,c]of o){let p=i.rows.get(u);p||(p=uo(e.host),p.el.dataset.pinIndex=String(u+1),i.rows.set(u,p),i.rail.insertBefore(p.el,s?s.nextElementSibling:i.rail.firstElementChild)),po(p,c,t,n,a),s=p.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=a[1];let l=!o.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview;$e(i,!l),Ln(i),Ii(i)}var Fi=new WeakMap,ho=new Set(["tap_action","hold_action","double_tap_action","visibility","alert_manager","pin","signature_pin","reactions","signature_reactions"]),go=e=>typeof e=="string"&&/{[{%#]/.test(e);function Ri(e){let t=[];function n(i,r,a){if(go(i))t.push({path:r,template:i,entity:a});else if(i&&typeof i=="object"){let o=e.layout==="flow"&&r.at(-2)==="slots"?i.primary:null,s=typeof o=="string"&&o.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],l=i.entity||s||a;for(let[u,c]of Object.entries(i))u!=="entity"&&!ho.has(u)&&n(c,[...r,u],l)}}return n(e,[],e.entity),t}function bo(e,t,n){let i=Fi.get(e);i||Fi.set(e,i=new Map);let r=JSON.stringify([t.template,t.entity||""]),a=i.get(r);if(!a){a={listeners:new Set,value:""},i.set(r,a);let o={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(o.variables={entity:t.entity,config:{entity:t.entity}}),a.subscription=Promise.resolve().then(()=>e.subscribeMessage(s=>{let l=s.error?"":s.result??"";if(l!==a.value){a.value=l;for(let u of a.listeners)u(l)}},o)).catch(()=>{})}return a.listeners.add(n),n(a.value),()=>{a.listeners.delete(n),a.listeners.size||(i.delete(r),a.subscription.then(o=>o?.()).catch(()=>{}))}}function Wi(e,t,n,i){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),a=[];for(let o of t){let s=o.path.slice(0,-1).reduce((p,h)=>p[h],r),l=o.path.at(-1),u=[...new Set(Array.from(o.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),p=>p[1]||p[2]))],c=l==="secondary"&&u.length===1;s[l]=c?{text:"",entity:u[0]}:"",n?.subscribeMessage&&a.push(bo(n,o,p=>{(c?s[l].text:s[l])!==p&&(s[l]=c?{text:p,entity:u[0]}:p,i())}))}return{config:r,dispose(){for(let o of a)o()}}}var Di=new WeakMap;function He(e,t){Di.set(e,t),JSON.stringify(e.data)!==JSON.stringify(t)&&(e.data=structuredClone(t))}function et(e){return Di.get(e)??{}}var tt={tiles:["compact","square","room","panel"],activities:["activities"],structure:["header","navigation"],weather:["weather","wind_rose"],flow:["flow","energy_balance"]},Tn=e=>Object.keys(tt).find(t=>tt[t].includes(e))??"tiles",gt=e=>e?.layout??"compact";function In(e){let t=gt(e);return["compact","panel"].includes(t)&&["hue","irrigation"].includes(e?.preset)?e.preset:t}var Pn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function qi(e){let t=gt(e);if(!e||!Object.values(tt).some(n=>n.includes(t)))throw Error("Signature Cards: unknown layout.");if(e.preset&&!["hue","irrigation"].includes(e.preset))throw Error("Signature Cards: unknown equipment preset.");if(e.preset&&!["compact","panel"].includes(t))throw Error("Signature Cards: equipment presets use compact or panel.");if(e.entity&&!Pn(e.entity))throw Error("Signature Cards: invalid entity.");if(!e.preset){if((t==="square"||t==="compact"&&e.state==null&&!e.name)&&!Pn(e.entity))throw Error("Signature Cards: choose an entity.");if(t==="activities"&&(!Array.isArray(e.items)||e.items.some(n=>!Pn(n?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(t==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}}function Bi(e){let t=In(e);return t==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:t==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:["compact","activities","energy_balance"].includes(t)||t==="weather"&&(e.presentation??"strip")==="strip"?1:"auto",min_columns:t==="activities"?4:3,min_rows:1}}var Vi={family:["Famille","Family"],preset:["Préréglage","Preset"],path:["Destination (vue ou #popup)","Destination (view or #popup)"],variant:["Style","Style"],room_mode:["Disposition","Arrangement"],room_control_columns:["Colonnes de commandes","Control columns"],temperature_entity:["Température","Temperature"],humidity_entity:["Humidité","Humidity"],media_layout:["Lecteur média","Media layout"],information:["Informations","Readings"],media_progress:["Progression de lecture","Playback progress"],footer_width:["Largeur de la barre (px)","Bar width (px)"],footer_bottom_offset:["Marge inférieure (px)","Bottom offset (px)"],mobile_margin:["Marge mobile (px)","Mobile margin (px)"],mode:["Mode éclairage","Light mode"],role:["Vue arrosage","Irrigation view"],calendar:["Calendrier","Calendar"],stations:["Stations","Stations"],popup:["Popup associée","Linked popup"],logging_entity:["Entité de journalisation","Logging entity"],logging_attribute:["Attribut du journal","Logging attribute"],selected:["Sélection","Selected"],palette:["Palette","Palette"],lights:["Lumières","Lights"],scenes:["Scènes","Scenes"],pin:["Protection par code PIN","PIN protection"],reactions:["Réactions","Reactions"],links:["Destinations","Destinations"],addLink:["Ajouter une destination","Add destination"],newLink:["Nouvelle destination","New destination"]},re=(e,t,n)=>[e,t,n],Hi=[re("tiles","Tuiles et équipements","Tiles and equipment"),re("activities","Activités","Activities"),re("structure","Structure du dashboard","Dashboard structure"),re("weather","Météo","Weather"),re("flow","Flux et bilans","Flows and balances")],Ui=[re("compact","Compact","Compact"),re("square","Carré","Square"),re("room","Pièce","Room"),re("panel","Panneau","Panel"),re("activities","Carrousel","Carousel"),re("header","En-tête","Header"),re("navigation","Barre de navigation","Navigation bar"),re("weather","Prévisions","Forecast"),re("wind_rose","Rose des vents","Wind rose"),re("flow","Schéma de flux","Flow diagram"),re("energy_balance","Bilan journalier","Daily balance")],$i=[re("default","Aucun","None"),re("hue","Éclairage Hue","Hue lighting"),re("irrigation","Arrosage","Irrigation")],nt=(...e)=>e.map(t=>Array.isArray(t)?re(...t):re(t,t,t)),Ki={room_mode:nt(["classic","Classique","Classic"],["illustrated","Illustrée","Illustrated"]),media_layout:nt(["classic","Classique","Classic"],["aligned","Aligné","Aligned"],["expanded","Étendu","Expanded"]),mode:nt(["light","Lumière","Light"],["brightness","Luminosité","Brightness"],["scene","Scène","Scene"],["animation","Animation","Animation"],["popup","Groupe de lumières","Light group"]),role:nt(["next","Prochain départ","Next start"],["history","Historique","History"],["empty","État du calendrier","Calendar status"],["weekdays","Jours de la semaine","Weekdays"])};function Ji(e){switch(e.preset||e.layout){case"room":return["room_mode","temperature_entity","humidity_entity","room_control_columns"];case"panel":return e.entity?.startsWith("media_player.")?e.media_layout==="aligned"?["media_layout","media_progress"]:["media_layout"]:[["variant",nt(["classic","Classique","Classic"],["heading","Titre","Heading"],["strip","Bandeau","Strip"])],"information"];case"header":return[["variant",nt(["page","Page","Page"],["section","Section","Section"])]];case"navigation":return["footer_width","footer_bottom_offset","mobile_margin"];case"irrigation":return e.role==="weekdays"?["role"]:["role","calendar","stations","popup","logging_entity","logging_attribute"];case"hue":return["mode",...e.mode==="popup"?["lights","scenes"]:e.mode==="scene"?["palette","selected"]:[]];default:return[]}}function it(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,o=>o.charCodeAt(0)),r=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(r/2**(8*o))&255);let a=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let m=0;m<16;m++){let v=o+m*4;s[m]=i[v]<<24|i[v+1]<<16|i[v+2]<<8|i[v+3]}for(let m=16;m<64;m++){let v=s[m-15],_=s[m-2],S=a(v,7)^a(v,18)^v>>>3,z=a(_,17)^a(_,19)^_>>>10;s[m]=s[m-16]+S+s[m-7]+z>>>0}let[l,u,c,p,h,f,b,y]=n;for(let m=0;m<64;m++){let v=a(h,6)^a(h,11)^a(h,25),_=h&f^~h&b,S=y+v+_+t[m]+s[m]>>>0,z=a(l,2)^a(l,13)^a(l,22),M=l&u^l&c^u&c,k=z+M>>>0;y=b,b=f,f=h,h=p+S>>>0,p=c,c=u,u=l,l=S+k>>>0}[l,u,c,p,h,f,b,y].forEach((m,v)=>{n[v]=n[v]+m>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var yo={en:{enabled:"Protect actions with a PIN",scope:"Protected actions",card:"Whole card",buttons:"Sub-buttons only",sub_buttons:"Sub-buttons (empty for all)",users:"Home Assistant accounts (empty for everyone)",code:"New PIN",save:"Save PIN",replace:"Replace PIN",present:"A PIN is configured.",missing:"Set a PIN to allow protected actions.",invalid:"Use digits only.",button:"Sub-button"},fr:{enabled:"Protéger les actions par un PIN",scope:"Actions à protéger",card:"Toute la carte",buttons:"Sous-boutons uniquement",sub_buttons:"Sous-boutons (vide pour tous)",users:"Comptes Home Assistant (vide pour tout le monde)",code:"Nouveau code PIN",save:"Enregistrer le code",replace:"Remplacer le code",present:"Un code PIN est défini.",missing:"Définissez un code pour autoriser les actions protégées.",invalid:"Utilisez uniquement des chiffres.",button:"Sous-bouton"}};function xo(e,t){let n={...e&&typeof e=="object"?e:{},...t};return!n.code_hash&&/^[0-9]+$/.test(String(n.code??""))&&(n.code_hash=it(String(n.code))),delete n.code,delete n.new_code,n}function Zi(e,t){let n=new Map(e.map(i=>[i.value,i]));for(let i of t)n.has(i)||n.set(i,{value:i,label:i});return[...n.values()]}var Gi=e=>Array.isArray(e)?e.map(String):[],jn=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._input&&this._value?.code_hash!==t?.code_hash&&(this._input.value=""),this._value=t,this._render()}set cardConfig(t){this._cardConfig=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}disconnectedCallback(){this._input&&(this._input.value="")}_build(){let t=document.createElement("ha-form");t.computeLabel=u=>u.label,t.addEventListener("value-changed",u=>{if(u.stopPropagation(),u.target!==t)return;let c={},p=et(t);for(let h of t.schema){let f=h.name,b=u.detail.value[f]??(h.selector.select?.multiple?[]:p[f]);JSON.stringify(b)!==JSON.stringify(p[f])&&(c[f]=b)}Object.keys(c).length&&this._emit(c)}),this._form=t;let n=document.createElement("label"),i=document.createElement("span"),r=document.createElement("input");r.type="password",r.autocomplete="new-password",r.inputMode="numeric",r.addEventListener("input",()=>this._updateCode()),n.append(i,r);let a=document.createElement("button");a.type="button",a.addEventListener("click",()=>{if(!/^[0-9]+$/.test(r.value))return;let u=it(r.value);r.value="",this._emit({code_hash:u})});let o=document.createElement("span");o.setAttribute("role","status");let s=document.createElement("div");s.append(n,a,o);let l=document.createElement("style");l.textContent=":host{display:block}div{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:end}div[hidden]{display:none}label{display:grid;gap:4px}input,button{box-sizing:border-box;min-height:44px;border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;color:var(--primary-text-color);background:var(--secondary-background-color);font:inherit}input{width:100%}button{cursor:pointer}button:disabled{opacity:.55}span[role=status]{grid-column:1/-1;color:var(--secondary-text-color);font-size:.875em}",this.shadowRoot.append(l,t,s),Object.assign(this,{_controls:s,_input:r,_inputLabel:i,_save:a,_status:o})}_emit(t){this._value=xo(this._value,t),this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._value},bubbles:!0,composed:!0}))}_loadUsers(){let t=this._hass,n=t.user?.id;if(this._connection===t.connection&&this._user===n&&this._admin===t.user?.is_admin||(this._connection=t.connection,this._user=n,this._admin=t.user?.is_admin,this._users=[],!this._admin||!t.callWS))return;let i=t.connection;t.callWS({type:"config/auth/list"}).then(r=>{this._connection!==i||this._user!==n||!this._admin||(this._users=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{})}_updateCode(){let t=!!(this._value?.code_hash||this._value?.code!=null),n=this._input.value;this._save.disabled=!/^[0-9]+$/.test(n),this._save.textContent=t?this._words.replace:this._words.save,this._status.textContent=n&&this._save.disabled?this._words.invalid:t?this._words.present:this._words.missing}_render(){if(!this.isConnected||!this._hass)return;this._form||this._build();let t=this._form,n=this._value||{},i=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",r=this._words=yo[i],a=!!this._value&&n.enabled!==!1,o=[{name:"enabled",label:r.enabled,selector:{boolean:{}}}],s={enabled:a};if(a){this._loadUsers();let u=n.scope==="sub_buttons"?"sub_buttons":"card";if(o.push({name:"scope",label:r.scope,selector:{select:{options:[{value:"card",label:r.card},{value:"sub_buttons",label:r.buttons}]}}}),s.scope=u,u==="sub_buttons"){let h=this._cardConfig||{},f=h.sub_buttons??h.items??h.sub_button,y=(Array.isArray(f)?f:[...f?.main||[],...f?.bottom||[]]).flatMap(m=>m?.buttons??m?.group??[m]).map((m,v)=>{let _=typeof m=="string"?m:m?.entity,S=m?.name||this._hass.states?.[_]?.attributes?.friendly_name||_||r.button;return{value:String(v+1),label:v+1+" · "+S}});s.sub_buttons=Gi(n.sub_buttons),o.push({name:"sub_buttons",label:r.sub_buttons,selector:{select:{multiple:!0,custom_value:!0,options:Zi(y,s.sub_buttons)}}})}let c=this._hass.user,p=this._users?.length?this._users:c?.id?[{value:c.id,label:c.name||c.id}]:[];s.users=Gi(n.users),o.push({name:"users",label:r.users,selector:{select:{multiple:!0,custom_value:!0,options:Zi(p,s.users)}}})}let l=JSON.stringify(o);l!==this._signature&&(this._signature=l,t.schema=o),He(t,s),t.hass=this._hass,this._controls.hidden=!a,a||(this._input.value=""),this._inputLabel.textContent=r.code,this._updateCode()}};customElements.get("signature-pin-editor")||customElements.define("signature-pin-editor",jn);var vo={en:{enabled:"Enable reactions",rule_enabled:"Enable rule",users:"Home Assistant accounts (empty for everyone)",name:"Rule name",trigger:"Trigger",template:"Jinja template",event:"Home Assistant event (administrators)",idle:"Inactivity",event_type:"Event type",event_data:"Event data filter",seconds:"Seconds without interaction",action:"Action",on_change:"Trigger on every change of value",fire_on_load:"Trigger on the first active result",delay:"Delay before the action",return_after:"Return after",return_on_false:"Return when the template becomes inactive",return_mode:"Return destination",previous:"Previous page",custom:"Custom action",return_action:"Return action",add:"Add a rule",remove:"Remove",up:"Move up",down:"Move down",rule:"Rule"},fr:{enabled:"Activer les réactions",rule_enabled:"Activer la règle",users:"Comptes Home Assistant (vide pour tout le monde)",name:"Nom de la règle",trigger:"Déclencheur",template:"Expression Jinja",event:"Événement Home Assistant (administrateurs)",idle:"Inactivité",event_type:"Nom de l’événement",event_data:"Filtre des données de l’événement",seconds:"Secondes sans interaction",action:"Action",on_change:"Déclencher à chaque nouvelle valeur",fire_on_load:"Déclencher dès le premier résultat actif",delay:"Délai avant l’action",return_after:"Revenir après",return_on_false:"Revenir lorsque le template devient inactif",return_mode:"Destination du retour",previous:"Page précédente",custom:"Action personnalisée",return_action:"Action de retour",add:"Ajouter une règle",remove:"Supprimer",up:"Monter",down:"Descendre",rule:"Règle"}},Rn=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function fe(e,t,n){return{name:e,label:t,selector:n}}var Xi=e=>({select:{options:e}}),Yi={ui_action:{default_action:"none"}},On=e=>({number:{min:e,max:86400,mode:"box",unit_of_measurement:"s"}});function nr(e,t,n){let i=new Map(t.map(r=>[r.value,r]));for(let r of Array.isArray(n)?n:[])i.has(r)||i.set(r,{value:r,label:r});return fe("users",e.users,{select:{multiple:!0,custom_value:!0,options:[...i.values()]}})}function wo(e,t,n){let i=[fe("enabled",t.rule_enabled,{boolean:{}}),fe("name",t.name,{text:{}}),nr(t,n,e.users),fe("trigger",t.trigger,Xi(["template","event","idle"].map(r=>({value:r,label:t[r]}))))];return e.trigger==="template"&&i.push(fe("template",t.template,{template:{}}),fe("on_change",t.on_change,{boolean:{}}),fe("fire_on_load",t.fire_on_load,{boolean:{}})),e.trigger==="event"&&i.push(fe("event_type",t.event_type,{text:{}}),fe("event_data",t.event_data,{object:{}})),e.trigger==="idle"&&i.push(fe("seconds",t.seconds,On(1))),i.push(fe("action",t.action,Yi),fe("delay",t.delay,On(0)),fe("return_after",t.return_after,On(0))),e.trigger==="template"&&i.push(fe("return_on_false",t.return_on_false,{boolean:{}})),(Number(e.return_after)>0||e.return_on_false||e.return_action||e.return_mode==="action")&&(i.push(fe("return_mode",t.return_mode,Xi([{value:"previous",label:t.previous},{value:"action",label:t.custom}]))),ir(e)==="action"&&i.push(fe("return_action",t.return_action,Yi))),i}function ir(e){return e.return_mode==="previous"?"previous":e.return_mode==="action"||e.return_action?"action":"previous"}function Qi(e,t,n,i){Rn(e.schema,n)||(e.schema=n);let r={};for(let{name:a}of n)i[a]!==void 0&&(r[a]=i[a]);He(e,r),e.hass=t}function er(e){let t=document.createElement("ha-form");return t.computeLabel=n=>n.label,t.addEventListener("value-changed",n=>{if(n.stopPropagation(),n.target!==t||!n.detail?.value)return;let i={},r=et(t);for(let{name:a}of t.schema){let o=n.detail.value[a];Rn(o,r[a])||(i[a]=o)}Object.keys(i).length&&e(i)}),t}function tr(e,t){let n={...e};for(let[i,r]of Object.entries(t))r===void 0||r===""||r===null?delete n[i]:n[i]=r;return n}var Fn=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._accounts=[]}set value(t){this._value=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}_emit(t){Rn(this._value,t)||(this._value=t,this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t},bubbles:!0,composed:!0})))}_rules(){return Array.isArray(this._value?.rules)?this._value.rules:[]}_updateRules(t){this._emit({...this._value,rules:t})}_build(){let t=document.createElement("style");t.textContent=":host{display:block}details{margin:8px 0;padding:8px;border:1px solid var(--divider-color,#888);border-radius:8px}summary{cursor:pointer;min-height:32px;line-height:32px}button{cursor:pointer;font:inherit;color:var(--primary-text-color);background:var(--secondary-background-color);border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;min-height:40px}button:disabled{opacity:.5}.actions{display:flex;flex-wrap:wrap;gap:4px;margin-block:8px}",this._global=er(n=>this._emit(tr(this._value,n))),this._list=document.createElement("div"),this._add=document.createElement("button"),this._add.type="button",this._add.addEventListener("click",()=>{this._updateRules([...this._rules(),{trigger:"template",template:"{{ false }}",action:{action:"none"}}]),this._rows.at(-1).row.open=!0}),this.shadowRoot.append(t,this._global,this._list,this._add)}_createRow(){let t=document.createElement("details"),n=document.createElement("summary"),i={row:t,summary:n};i.form=er(a=>{let o=[...this._rules()],s=this._rows.indexOf(i);s<0||(o[s]=tr(o[s],a),this._updateRules(o))});let r=document.createElement("div");r.className="actions";for(let a of["up","down","remove"]){let o=document.createElement("button");o.type="button",o.addEventListener("click",()=>{let s=[...this._rules()],l=this._rows.indexOf(i);if(l<0)return;let u=l+(a==="up"?-1:1);a==="remove"?s.splice(l,1):u>=0&&u<s.length&&([s[l],s[u]]=[s[u],s[l]]),this._updateRules(s),a!=="remove"&&(i.row.open=!1,this._rows[u].row.open=!0,this._rows[u].summary.focus())}),r.append(o),i[a]=o}t.append(n,i.form,r),this._list.append(t),this._rows.push(i)}_loadAccounts(){let{user:t,connection:n,callWS:i}=this._hass;this._identity===t?.id&&this._admin===t?.is_admin&&this._connection===n||(Object.assign(this,{_identity:t?.id,_admin:t?.is_admin,_connection:n}),this._accounts=t?.id?[{value:t.id,label:t.name||t.id}]:[],!(!t?.is_admin||!i)&&this._hass.callWS({type:"config/auth/list"}).then(r=>{this._identity!==t.id||this._connection!==n||!this._admin||(this._accounts=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{}))}_render(){if(!this.isConnected||!this._hass)return;this._global||this._build();let t=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=vo[t],i=!!this._value&&this._value.enabled!==!1,r=[fe("enabled",n.enabled,{boolean:{}})];if(i&&(this._loadAccounts(),r.push(nr(n,this._accounts,this._value.users))),Qi(this._global,this._hass,r,{...this._value,enabled:i}),this._list.hidden=this._add.hidden=!i,this._add.textContent=n.add,!i)return;let a=this._rules();for(;this._rows.length<a.length;)this._createRow();for(;this._rows.length>a.length;)this._rows.pop().row.remove();a.forEach((o,s)=>{let l=o||{},u=this._rows[s];u.summary.textContent=l.name||n.rule+" "+(s+1)+(l.trigger?" · "+(n[l.trigger]||l.trigger):"");for(let c of["up","down","remove"])u[c].textContent=n[c];u.up.disabled=s===0,u.down.disabled=s===a.length-1,Qi(u.form,this._hass,wo(l,n,this._accounts),{...l,enabled:l.enabled!==!1,return_mode:ir(l)})})}};customElements.get("signature-reactions-editor")||customElements.define("signature-reactions-editor",Fn);var rr=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),$t=e=>!!(e&&typeof e=="object"&&!Array.isArray(e)),Kt=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),_o=(e,t)=>Object.hasOwn(e??{},t),Wn=e=>e==null||e==="",qn={text:{}},at={entity:{}},ko={entity:{multiple:!0}},ot={boolean:{}},Dn={ui_action:{}},Ee=(e,t,n=1)=>({number:{mode:"box",...e==null?{}:{min:e},...t==null?{}:{max:t},step:n}}),rt=(e,t=!1)=>({choices:e,multiple:t}),W=(e,t,n,i=qn,r={})=>({name:e,fr:t,en:n,selector:i,...r}),Bn=[["apparent_temperature","Ressenti","Feels like"],["humidity","Humidité","Humidity"],["pressure","Pression","Pressure"],["wind_speed","Vent","Wind speed"],["wind_gust_speed","Rafales","Wind gusts"],["wind_bearing","Direction du vent","Wind direction"],["precipitation","Précipitations","Precipitation"],["uv_index","Indice UV","UV index"]],So=new Set(Bn.map(([e])=>e));function Ue(e,t,n,i,r){return{id:e,fr:t,en:n,scope:i,fields:r}}var bt=[],Ao=[["Haut gauche","Top left"],["Milieu gauche","Middle left"],["Bas gauche","Bottom left"],["Haut droite","Top right"],["Milieu droite","Middle right"],["Bas droite","Bottom right"]],Co=[W("enabled","Afficher cet emplacement","Show this slot",ot,{kind:"slot_enabled"}),W("name","Nom","Name"),W("icon","Icône","Icon",{icon:{}}),W("color","Couleur","Color"),W("primary_entity","Entité principale","Primary entity",at,{key:"primary",kind:"entity_src"}),W("primary_text","Valeur principale en texte ou modèle","Primary text or template",qn,{key:"primary",kind:"text_src"}),W("primary_unit","Unité principale","Primary unit"),W("primary_precision","Décimales de la valeur principale","Primary decimals",Ee(0,6)),W("secondary_entity","Entité secondaire","Secondary entity",at,{key:"secondary",kind:"entity_src"}),W("secondary_text","Valeur secondaire en texte ou modèle","Secondary text or template",qn,{key:"secondary",kind:"text_src"}),W("secondary_unit","Unité secondaire","Secondary unit"),W("secondary_precision","Décimales de la valeur secondaire","Secondary decimals",Ee(0,6)),W("flow_entity","Entité contrôlant les flèches","Entity controlling arrows",at),W("flow_unit","Unité du flux","Flow unit"),W("invert_flow","Inverser le sens du flux","Reverse flow direction",ot,{fallback:!1}),W("animate","Animer les flèches","Animate arrows",ot,{fallback:!0}),W("tap_action","Appui sur le bloc","Slot tap action",Dn),W("primary_tap_action","Appui sur la valeur principale","Primary tap action",Dn),W("secondary_tap_action","Appui sur la valeur secondaire","Secondary tap action",Dn)],Eo=[["imports","Import depuis le réseau","Grid imports"],["solar","Production solaire","Solar generation"],["discharges","Décharge des batteries","Battery discharge"],["charges","Charge des batteries","Battery charging"],["exports","Injection vers le réseau","Grid exports"]];function zo(e){switch(e){case"flow":return[Ue("main","","",bt,[W("height","Hauteur à trois rangées (px)","Three-row height (px)",Ee(280,600)),W("deadband","Seuil minimal d’animation","Animation deadband",Ee(0,null,"any"))]),...Ao.map(([t,n],i)=>Ue("slot"+(i+1),i+1+" · "+t,i+1+" · "+n,["slots",String(i+1)],Co))];case"energy_balance":return[Ue("main","","",bt,[...Eo.map(([t,n,i])=>W(t,n,i,ko)),W("unit","Unité des compteurs","Counter unit"),W("time_zone","Fuseau horaire","Time zone")]),...[["Réseau","Grid"],["Solaire","Solar"],["Batterie","Battery"]].map(([t,n],i)=>Ue("segment"+i,t,n,["segments",i],[W("name","Libellé","Label"),W("color","Couleur","Color")]))];case"weather":return[Ue("main","","",bt,[W("presentation","Présentation météo","Forecast display",rt([["strip","Bandeau tablette","Tablet strip"],["ribbon","Ruban de prévisions","Forecast ribbon"],["ranges","Plages de température","Temperature ranges"],["summary","Synthèse","Summary"]]),{fallback:"strip"}),W("forecast_type","Période","Forecast type",rt([["auto","Automatique","Automatic"],["daily","Jours","Daily"],["hourly","Heures","Hourly"],["twice_daily","Jour et nuit","Day and night"]]),{auto:"auto"}),W("count","Nombre de prévisions","Number of forecasts",Ee(1,12)),W("precision","Décimales des prévisions","Forecast decimals",Ee(0,1)),W("message_entity","Entité du message (facultatif)","Message entity (optional)",{entity:{domain:["input_text","text","sensor"]}},{when:t=>(t.presentation??"strip")==="strip"}),W("show_clock","Afficher l’heure et la date","Show clock and date",ot,{fallback:!0,when:t=>(t.presentation??"strip")==="strip"}),W("show_current","Conditions actuelles","Current conditions",rt([["auto","Automatique","Automatic"],["yes","Afficher","Show"],["no","Masquer","Hide"]]),{kind:"tri",when:t=>(t.presentation??"strip")!=="strip"}),W("show_details","Afficher le détail sélectionné","Show selected forecast detail",ot,{fallback:!0,when:t=>(t.presentation??"strip")!=="strip"})]),Ue("metrics","Mesures actuelles","Current measurements",bt,[W("current_precision","Décimales de la température actuelle","Current temperature decimals",Ee(0,2)),W("metric_mode","Sélection des mesures","Metric selection",rt([["auto","Automatique","Automatic"],["list","Liste personnalisée","Custom list"]]),{key:"current_metrics",kind:"metric_mode"}),W("current_metrics","Mesures affichées","Visible measurements",rt(Bn,!0),{when:t=>Array.isArray(t.current_metrics)})]),...[["temperature","Température","Temperature"],["condition","Conditions météo","Weather condition"],...Bn].map(([t,n,i])=>Ue("local"+t,"Source locale · "+n,"Local source · "+i,["local",t],[W("entity","Entité","Entity",at),W("attribute","Attribut","Attribute"),W("unit","Unité","Unit"),W("scale","Multiplicateur","Multiplier",Ee(null,null,"any")),W("precision","Décimales","Decimal places",Ee(0,2))]))];case"wind_rose":return[Ue("main","","",bt,[W("direction_entity","Autre entité de direction (facultatif)","Override direction entity (optional)",at),W("speed_entity","Entité de vitesse du vent","Wind speed entity",at),W("hours","Période initiale","Initial period",rt([["1","1 heure","1 hour"],["24","1 jour","1 day"],["168","1 semaine","1 week"]]),{kind:"numeric_choice",fallback:24}),W("show_period_buttons","Afficher les boutons de période","Show period buttons",ot,{fallback:!0}),W("direction_offset","Correction de direction (°)","Direction offset (°)",Ee(null,null,"any")),W("calm_threshold","Seuil de calme","Calm threshold",Ee(0,null,"any"),{when:t=>!!t.speed_entity}),W("refresh_interval","Actualisation de l’historique (secondes)","History refresh (seconds)",Ee(60,null)),W("color","Couleur des secteurs","Sector color")])];default:return[]}}function Hn(e,t){return t.reduce((n,i)=>n?.[i],e)}function ar(e,t){let n=Hn(e,t);return t[0]==="local"&&typeof n=="string"?{entity:n}:n??{}}function or(e,t,n){if(!t.length)return n;let[i,...r]=t,a=or(e?.[i],r,n),o=Array.isArray(e)||typeof i=="number"?[...Array.isArray(e)?e:[]]:{...e};return a===void 0&&!Array.isArray(o)?delete o[i]:o[i]=a,o}function Mo(e,t,n){let i=e[t.key??t.name];switch(t.kind){case"slot_enabled":return n&&i!==!1;case"tri":return i===void 0?"auto":i?"yes":"no";case"entity_src":return Kt(i)?i:void 0;case"text_src":return Kt(i)?void 0:i;case"metric_mode":return Array.isArray(i)?"list":"auto";case"numeric_choice":return String(i??t.fallback);default:return i??t.auto??t.fallback}}function sr(e,t){let n={},i=ar(e,t.scope);for(let r of t.fields){if(r.when&&!r.when(e))continue;let a=Mo(i,r,Hn(e,t.scope)!=null);a!==void 0&&(n[r.name]=a)}return n}function Lo(e,t,n){let i=Hn(e,t.scope),r=sr(e,t),a={...ar(e,t.scope)},o=!1;for(let l of t.fields){if(l.when&&!l.when(e))continue;let u=l.key??l.name,c=n[l.name];if(rr(r[l.name],c)||!_o(n,l.name)&&(l.fallback!==void 0||l.auto||["metric_mode","tri","slot_enabled"].includes(l.kind)))continue;let p=c;l.kind==="tri"?p=c==="yes"?!0:c==="no"?!1:void 0:l.kind==="metric_mode"?p=c==="list"?[]:void 0:l.kind==="numeric_choice"?p=Wn(c)?void 0:Number(c):l.auto&&c===l.auto&&(p=void 0),l.kind==="entity_src"&&!Kt(p)&&(p=void 0),!(l.kind==="text_src"&&Wn(p)&&Kt(a[u]))&&(u==="current_metrics"&&l.name==="current_metrics"&&Array.isArray(c)&&(p=[...c,...(e.current_metrics??[]).filter(h=>!So.has(h)&&!c.includes(h))]),Wn(p)?delete a[u]:a[u]=p,o=!0)}if(!o)return e;t.scope[0]==="local"&&!$t(i)&&Object.keys(a).every(l=>l==="entity")&&(a=a.entity),$t(a)&&!Object.keys(a).length&&(a=void 0);let s=or(e,t.scope,a);return t.scope.length&&$t(s[t.scope[0]])&&!Object.keys(s[t.scope[0]]).length&&delete s[t.scope[0]],rr(e,s)?e:s}var No=":host { display:block } details { margin:6px 0; border:1px solid var(--divider-color); border-radius:12px; padding:0 12px } summary { min-height:42px; display:list-item; align-content:center; cursor:pointer; font:inherit } ha-form { display:block; margin:4px 0 10px } summary:focus-visible { outline:2px solid var(--primary-color) }";function Po(e,t){let n=e.selector;return n.choices&&(n={select:{mode:"dropdown",multiple:n.multiple,options:n.choices.map(([i,r,a])=>({value:i,label:t==="fr"?r:a}))}}),{name:e.name,label:e[t],selector:n}}var Vn=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._value=t,this.render()}get value(){return this._value}set hass(t){this._hass=t,this.render()}connectedCallback(){this.render()}render(){if(!this.isConnected||!this._hass||!this._value)return;let t=(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=this._value.layout;if(this.layout!==n||this.language!==t){this.layout=n,this.language=t,this.groups=[];let i=document.createElement("style");i.textContent=No,this.shadowRoot.replaceChildren(i);for(let r of zo(n))this.addSection(r)}for(let i of this.groups)this.refreshSection(i)}addSection(t){let n=this.shadowRoot,i={sec:t};if(t.id!=="main"){n=document.createElement("details");let r=document.createElement("summary");r.textContent=t[this.language],n.append(r),this.shadowRoot.append(n),n.addEventListener("toggle",()=>this.refreshSection(i)),i.details=n}i.parent=n,this.groups.push(i)}refreshSection(t){let{sec:n,parent:i,details:r}=t;if(r&&(r.hidden=this.layout==="weather"&&(this._value.presentation??"strip")==="strip",r.hidden||!r.open))return;if(!t.form){let u=document.createElement("ha-form");u.computeLabel=c=>c.label,u.addEventListener("value-changed",c=>{if(c.target!==u||(c.stopPropagation(),!$t(c.detail?.value)))return;let p=Lo(this._value,n,c.detail.value);p!==this._value&&(this._value=p,this.render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:p},bubbles:!0,composed:!0})))}),i.append(u),t.form=u}let a=t.form,o=n.fields.filter(u=>!u.when||u.when(this._value)),s=o.map(u=>u.name).join("|");s!==t.schemaKey&&(a.schema=o.map(u=>Po(u,this.language)),t.schemaKey=s);let l=sr(this._value,n);a.hass=this._hass,He(a,l)}};customElements.get("signature-data-editor")||customElements.define("signature-data-editor",Vn);var Ge=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),Ze=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),Gt=e=>typeof e=="string"&&/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/.test(e),dr=["off","idle","standby","unknown","unavailable"],To=[{condition:"state",state_not:dr}];function $n(e){return e?.length?Ge(e,To)?"active":Ge(e,[{condition:"state",state:"on"}])?"on":Ge(e,[{condition:"state",state:"playing"}])?"playing":"custom":"always"}function ur(e){return e.illustration!==void 0?"illustration":"image"}function Kn(e,t){switch(t){case"family":return Tn(gt(e));case"preset":return e.preset??"default";case"layout":return e.layout??"compact";case"alert_badge":return e.alert_manager!==!1&&e.alert_manager?.show_badge!==!1;case"image_url":{let n=e[ur(e)];return Ze(n)?n.image:n}case"secondary_text":return Ze(e.secondary)?e.secondary.text:Gt(e.secondary)?void 0:e.secondary;case"secondary_entity":return Gt(e.secondary)?e.secondary:e.secondary?.entity;case"path":return e.tap_action?.action==="navigate"?e.tap_action.navigation_path:e.path;case"room_mode":return e.room_mode??(e.illustration||e.image?"illustrated":"classic");case"variant":return e.variant??(e.layout==="header"?"page":"classic");case"media_layout":return e.media_layout??"classic";case"mode":return e.mode??"light";case"role":return e.role??"next";case"secondary_attribute":return e.secondary?.attribute;case"visibility_preset":return $n(e.visibility);case"square_mode":return e.controls==="measure"?"measure":"default";case"controls":return e.controls===!1?"none":["native",void 0].includes(e.controls)?"auto":e.controls;case"type":case"compact_mode":return e[t]??"default";case"value_style":return e[t]??"text";case"control":return e[t]??"auto";default:return e[t]}}function Le(e,t,n){n==null||n===""?delete e[t]:e[t]=n}function pr(e,t,n,i){if(Ge(Kn(e,t),n))return e;let r={...e};switch(t){case"family":return pr(e,"layout",tt[n]?.[0]??"compact",i);case"preset":if(n==="default")delete r.preset;else{r.preset=n;let a=n==="hue"?"light.":"calendar.",o=Object.keys(i?.states||{}).find(s=>s.startsWith(a));o&&!r.entity?.startsWith(a)&&(r.entity=o),n==="irrigation"&&!r.calendar&&o&&(r.calendar=o)}break;case"layout":if(r.layout=n,["compact","panel"].includes(n)||delete r.preset,n==="navigation"&&!Array.isArray(r.items)){let a=globalThis.location?.pathname,o=(i?.language||i?.locale?.language||"").startsWith("fr");r.items=[{name:o?"Accueil":"Home",icon:"mdi:home",path:a&&a!=="/"?a:"/lovelace/0"}]}if(n==="activities"&&Array.isArray(r.items)&&(r.items=r.items.filter(a=>a?.entity)),n==="weather"&&!r.entity?.startsWith("weather.")&&(r.entity=Object.keys(i?.states||{}).find(a=>a.startsWith("weather."))),n==="wind_rose"&&!r.entity?.startsWith("sensor.")&&(r.entity=Object.keys(i?.states||{}).find(a=>a.startsWith("sensor.")&&/wind|direction/.test(a))),n==="activities"&&!Array.isArray(r.items)&&(r.items=r.entity?[{entity:r.entity}]:[]),["compact","square"].includes(n)&&!r.entity){let a=r.items?.find(o=>o?.entity)?.entity??Object.keys(i?.states||{}).find(o=>o.startsWith("sensor."))??Object.keys(i?.states||{})[0];a&&(r.entity=a)}break;case"alert_badge":{n===!0&&e.alert_manager===!1?delete r.alert_manager:r.alert_manager={...Ze(e.alert_manager)?e.alert_manager:{},show_badge:n};break}case"image_url":{let a=ur(e);Ze(e[a])?(r[a]={...e[a]},Le(r[a],"image",n)):Le(r,a,n);break}case"path":e.tap_action?.action==="navigate"?(r.tap_action={...e.tap_action},Le(r.tap_action,"navigation_path",n),Object.hasOwn(e,"path")&&Le(r,"path",n)):Le(r,"path",n);break;case"secondary_entity":case"secondary_attribute":case"secondary_text":{if(!Ze(e.secondary)&&t==="secondary_text"&&!Gt(e.secondary))Le(r,"secondary",n);else{let a=Ze(e.secondary)?{...e.secondary}:{};Gt(e.secondary)?a.entity=e.secondary:e.secondary!=null&&!Ze(e.secondary)&&(a.text=e.secondary),Le(a,t.slice(10),n),Object.keys(a).length?r.secondary=a:delete r.secondary}break}case"square_mode":Le(r,"controls",n==="measure"?"measure":void 0);break;case"visibility_preset":n==="always"?delete r.visibility:n==="active"?r.visibility=[{condition:"state",state_not:[...dr]}]:(n==="on"||n==="playing")&&(r.visibility=[{condition:"state",state:n}]);break;default:Le(r,t,n)}return r}var Zt={...Vi,layout:["Présentation","Layout"],entity:["Entité","Entity"],name:["Nom","Name"],icon:["Icône","Icon"],alert_badge:["Afficher le badge d’alerte","Show alert badge"],hide_empty:["Masquer le carrousel vide","Hide empty carousel"],secondary_text:["Texte secondaire personnalisé","Custom secondary text"],secondary_entity:["Entité secondaire","Secondary entity"],secondary_attribute:["Attribut secondaire","Secondary attribute"],image_url:["URL de l’illustration","Artwork URL"],compact_mode:["Disposition","Arrangement"],controls:["Commandes","Controls"],value_style:["Style de la valeur","Value style"],square_mode:["Disposition","Arrangement"],auto_height:["Hauteur automatique","Automatic height"],color:["Couleur","Color"],control:["Commande intégrée","Inline control"],visibility_preset:["Afficher cette activité","Show this activity"],type:["Type de sous-bouton","Sub-button type"],show_state:["Afficher l’état","Show state"],tap_action:["Appui","Tap"],hold_action:["Appui long","Hold"],double_tap_action:["Double appui","Double tap"],actions:["Actions","Actions"],appearance:["Apparence","Appearance"],items:["Activités","Activities"],sub_buttons:["Sous-boutons","Sub-buttons"],addItem:["Ajouter une activité","Add activity"],addSub:["Ajouter un sous-bouton","Add sub-button"],newItem:["Nouvelle activité","New activity"],newSub:["Nouveau sous-bouton","New sub-button"],remove:["Supprimer","Remove"],up:["Monter","Move up"],down:["Descendre","Move down"]},mr={...Ki,family:Hi,preset:$i,layout:[["compact","Compact","Compact"],["square","Carré","Square"],["activities","Activités","Activities"]],controls:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["toggle","Interrupteur","Switch"],["number","Nombre","Number"],["cover","Volet","Cover"],["climate","Thermostat","Thermostat"],["media","Lecteur multimédia","Media player"],["select","Liste","Select"]],compact_mode:[["default","Standard","Standard"],["value","Valeur en grand","Large value"]],value_style:[["text","Texte","Text"],["button","Bouton","Button"]],square_mode:[["default","Standard","Standard"],["measure","Mesure","Measurement"]],control:[["auto","Automatique","Automatic"],["none","Aucune","None"],["power","Marche / arrêt","Power"],["play_pause","Lecture / pause","Play / pause"],["volume","Volume","Volume"]],visibility_preset:[["always","Toujours","Always"],["active","Quand elle est active","When active"],["on","Quand elle est allumée","When on"],["playing","Pendant la lecture","While playing"]],type:[["default","Standard","Standard"],["switch","Interrupteur","Switch"]]};function lr(e,t,n){let i=n??mr[e],r;return i?r={select:{mode:"dropdown",options:i.map(([a,o,s])=>({value:a,label:t?s:o}))}}:e==="path"?r={navigation:{}}:e==="calendar"?r={entity:{domain:"calendar"}}:e==="entity"||e.endsWith("_entity")?r={entity:{}}:e==="room_control_columns"?r={number:{mode:"box",min:1,max:6,step:1}}:["footer_width","footer_bottom_offset","mobile_margin"].includes(e)?r={number:{mode:"box",min:0}}:e==="stations"?r={select:{options:[],custom_value:!0,multiple:!0}}:e==="lights"?r={entity:{domain:"light",multiple:!0}}:["information","scenes","palette"].includes(e)?r={object:{}}:e==="icon"?r={icon:{}}:["alert_badge","hide_empty","auto_height","show_state","media_progress"].includes(e)?r={boolean:{}}:e.endsWith("_action")?r={ui_action:{}}:r={text:{}},{name:e,label:Zt[e][t],selector:r}}var cr=e=>typeof e=="string"?{entity:e}:e||{},Un=["tap_action","hold_action","double_tap_action"],Jt;function Io(){return customElements.get("ha-form")?Promise.resolve():(Jt||(Jt=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement(),!customElements.get("ha-form"))throw new Error("Home Assistant form unavailable")})().finally(()=>{Jt=void 0})),Jt)}var Jn=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._forms=[],this._itemLists=new Map}setConfig(t){Ge(this._config,t)||(this._itemLists.clear(),this._draft=void 0),this._config=t,this._render()}set hass(t){let n=(t?.language||t?.locale?.language||"en").startsWith("fr")?0:1;if(this._hass=t,n!==this._language&&(this._structure=void 0),this._language=n,!this._structure)this._render();else{for(let{form:i}of this._forms)i.hass=t;this._custom?.forEach(({element:i})=>{i.hass=t})}}connectedCallback(){this._loadError=!1,this._render()}_loadForm(){this._loading||this._loadError||(this._loading=!0,Io().then(()=>{this._loading=!1,this._render()},()=>{if(this._loading=!1,this._loadError=!0,!this.isConnected)return;let t=document.createElement("p");t.setAttribute("role","alert"),t.textContent=this._language?"The Home Assistant form could not be loaded.":"Le formulaire Home Assistant n’a pas pu être chargé.",this.shadowRoot.replaceChildren(t),this._button(this.shadowRoot,this._language?"Retry":"Réessayer",()=>{this._loadError=!1,this._render()})}))}_emit(t){if(!Ge(this._config,t)){if(t.layout!==this._config.layout){let n=gt(this._config);["navigation","activities"].includes(n)&&this._itemLists.set(n,this._config.items),this._itemLists.has(t.layout)&&(t={...t},Le(t,"items",this._itemLists.get(t.layout)))}this._config=t,this._render(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}}_details(t,n,i){let r=document.createElement("details");r.dataset.key=i,r.open=this._open.has(i);let a=document.createElement("summary");return a.textContent=n,r.append(a),t.append(r),r}_form(t,n,i,r){let a=document.createElement("ha-form");a.hass=this._hass,a.schema=n.map(o=>Array.isArray(o)?lr(o[0],this._language,o[1]):lr(o,this._language)),a.computeLabel=o=>o.label,a.addEventListener("value-changed",o=>{if(o.stopPropagation(),o.target!==a||!o.detail?.value)return;let s=i(),l=s;for(let{name:u}of a.schema){let c=Kn(s,u),p=o.detail.value[u];p===void 0&&(c===void 0||!Object.hasOwn(et(a),u))||c==null&&(p===""||p===!1)||Ge(c,p)||(l=pr(l,u,p,this._hass))}l!==s&&r(l)}),this._forms.push({form:a,read:i}),t.append(a)}_button(t,n,i,{icon:r,disabled:a}={}){let o=document.createElement("button");if(o.type="button",o.disabled=!!a,o.title=n,r){o.setAttribute("aria-label",n);let s=document.createElement("ha-icon");s.icon=r,o.append(s)}else o.textContent=n;o.addEventListener("click",i),t.append(o)}_list(t,n){let i=n==="items"&&this._config.layout==="navigation",r=n==="items"&&!i,a=this._config[n]||[];if(!Array.isArray(a)||a.some(c=>c?.buttons||c?.group)||!r&&!this._config[n]&&this._config.sub_button)return;let o=c=>Zt[c][this._language],s=document.createElement("section"),l=document.createElement("h3");l.textContent=o(i?"links":n),s.append(l),t.append(s);let u=r&&this._draft;for(let c=0;c<a.length+ +!!u;c++){let p=c>=a.length,h=()=>cr(p?this._draft:this._config[n]?.[c]),f=h(),b=o(i?"newLink":r?"newItem":"newSub"),y=this._details(s,f.name||this._hass.states?.[f.entity]?.attributes.friendly_name||f.entity||b,n+c);y.firstElementChild.dataset.row=String(c),p&&(y.open=!0);let m=M=>{if(r&&!M.entity){p&&(this._draft=M,this._render());return}let k=[...this._config[n]||[]];k[c]=M,p&&(this._draft=void 0),this._emit({...this._config,[n]:k})},v=this._config.layout==="square"?["badge","Badge","Badge"]:["mode_badge","Badge de mode","Mode badge"],_=i?["name","icon",...!f.tap_action||f.tap_action.action==="navigate"?["path"]:[],"entity"]:r?["entity","name","control","icon","image_url"]:["entity","name",["type",[...mr.type,v]],"icon","show_state"];r&&$n(f.visibility)!=="custom"&&_.push("visibility_preset"),this._form(y,_,h,m),this._form(this._details(y,o("actions"),n+c+"actions"),Un,h,m);let S=document.createElement("div");S.className="tools",y.append(S);let z=M=>{if(p){this._draft=void 0,this._render();return}let k=[...this._config[n]],[j]=k.splice(c,1);M&&k.splice(c+M,0,j),this._structure=void 0,this._emit({...this._config,[n]:k})};p||(this._button(S,o("up"),()=>z(-1),{icon:"mdi:arrow-up",disabled:c===0}),this._button(S,o("down"),()=>z(1),{icon:"mdi:arrow-down",disabled:c===a.length-1})),this._button(S,o("remove"),()=>z(0),{icon:"mdi:delete-outline"})}this._button(s,o(i?"addLink":r?"addItem":"addSub"),()=>{if(r)this._draft={},this._render();else{let c=[...this._config[n]||[],{}];this._emit({...this._config,[n]:c});let p=this.shadowRoot.querySelector('summary[data-row="'+(c.length-1)+'"]');p&&(p.parentElement.open=!0,p.focus())}},{disabled:!!u})}_component(t,n,i){let r=document.createElement(n),a=i&&"signature_"+i;r.addEventListener("value-changed",o=>{if(o.target!==r)return;if(o.stopPropagation(),!i){this._emit(o.detail.value);return}let s={...this._config};delete s[a],Le(s,i,o.detail.value),this._emit(s)}),this._custom.push({element:r,option:i,alias:a}),t.append(r)}_render(){if(!this._config||!this._hass||!this.isConnected)return;if(!customElements.get("ha-form")){this._loadForm();return}let t=this._config,n=t.layout||"compact",i=n==="activities",r=n==="navigation",a=i||r?"items":"sub_buttons",o=Tn(n),s=!t.preset&&["compact","square"].includes(n),l=["weather","flow"].includes(o);i||(this._draft=void 0);let u=t[a],c=JSON.stringify([this._language,n,t.preset,t.mode,t.role,t.media_layout,t.entity?.startsWith("media_player."),Array.isArray(u)?u.map(f=>[!!(f?.buttons||f?.group),$n(f?.visibility)==="custom",r&&!!f?.tap_action&&f.tap_action.action!=="navigate"]):typeof u,!!t.sub_button,!!this._draft]),p=()=>this._config,h=f=>this._emit(f);if(this._structure!==c){this._open=new Set([...this.shadowRoot.querySelectorAll("details[open]")].map(_=>_.dataset.key)),this._structure=c,this._forms=[],this._custom=[];let f=document.createElement("style");f.textContent=":host{display:block;color:var(--primary-text-color)}ha-form,section,details{display:block;margin-block:8px}details{border:1px solid var(--divider-color);border-radius:12px;padding:8px 12px}summary{cursor:pointer;min-height:32px;line-height:32px}h3{font-size:1rem;font-weight:600;margin:16px 0 4px}.tools{display:flex;gap:4px;justify-content:flex-end}button{min-height:40px;padding:4px 12px;border:0;border-radius:12px;background:var(--secondary-background-color);color:var(--primary-text-color);font:inherit;cursor:pointer}button:disabled{opacity:.42;cursor:default}button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color)}button ha-icon{--mdc-icon-size:18px}";let b=document.createElement("div");this.shadowRoot.replaceChildren(f,b);let y=_=>Zt[_][this._language];this._form(b,["family",...i?[]:[["layout",Ui.filter(([_])=>tt[o].includes(_))]]],p,h),["compact","panel"].includes(n)&&this._form(b,["preset"],p,h),this._form(b,i?["name","hide_empty","alert_badge"]:r||n==="flow"||n==="energy_balance"?["name","alert_badge"]:["entity","name","icon","alert_badge"],p,h);let m=Ji(t);if(m.length&&this._form(b,m,p,h),l&&this._component(b,"signature-data-editor"),s){let _=n==="square"?["square_mode","auto_height"]:["compact_mode","value_style","controls"];this._form(b,_,p,h);let S=this._details(b,y("appearance"),"appearance");this._form(S,["image_url","color","secondary_entity","secondary_attribute","secondary_text"],p,h),this._form(this._details(b,y("actions"),"actions"),Un,p,h)}!s&&!i&&!r&&!l&&(this._form(this._details(b,y("appearance"),"appearance"),["image_url","color"],p,h),this._form(this._details(b,y("actions"),"actions"),Un,p,h));let v=!t.preset||t.preset==="hue"&&t.mode==="animation"||t.preset==="irrigation"&&t.role==="weekdays";!l&&v&&this._list(b,a);for(let _ of["pin","reactions"]){let S=this._details(b,y(_),_),z=()=>{!S.open||S.children.length>1||(this._component(S,"signature-"+_+"-editor",_),this._refreshCustom())};S.addEventListener("toggle",z),z()}}for(let{form:f,read:b}of this._forms){let y={},m=b();for(let{name:v}of f.schema){let _=Kn(m,v);_!==void 0&&(y[v]=_)}He(f,y)}this._refreshCustom();for(let f of this.shadowRoot.querySelectorAll("summary[data-row]")){let b=cr(u?.[Number(f.dataset.row)]||this._draft);f.textContent=b.name||this._hass.states?.[b.entity]?.attributes.friendly_name||b.entity||Zt[r?"newLink":i?"newItem":"newSub"][this._language]}}_refreshCustom(){this._custom?.forEach(({element:t,option:n,alias:i})=>{t.hass=this._hass,n&&(t.cardConfig=this._config),t.value=n?this._config[n]??this._config[i]:this._config})}};customElements.get("signature-card-editor")||customElements.define("signature-card-editor",Jn);var fr=`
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
  .page {display:flex;flex-wrap:wrap;column-gap:24px;row-gap:12px}
  .page .heading {flex:100000 0 auto;width:max-content;max-width:100%}
  .page .group {flex:1 0 auto;width:max-content;max-width:100%;justify-content:space-between}
  .page .item {flex:1 0 0;min-width:fit-content}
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
`;var Xt=new WeakMap,hr={action:"none"},gr={action:"more-info"};function st(e,t,n,i){let r=Number(e??t);return Number.isFinite(r)?Math.min(i,Math.max(n,r)):t}function jo(e){return{width:st(e.footer_width,420,120,2400),bottom:st(e.footer_bottom_offset,16,0,500),margin:st(e.mobile_margin,24,0,48),blur:st(e.blur,18,0,32),opacity:st(e.opacity,45,0,100)}}function Oo(e){return e.tap_action!==void 0?e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0:e.path}function Fo(e,t){let n=new URL(t),i=o=>o.replace(/\/+$/,"")||"/",r=i(n.pathname),a=-1;for(let[o,s]of e.entries()){let l=Oo(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let u=i(new URL(l,n).pathname);if(u===r)return o;a<0&&u.split("/")[1]&&u.split("/")[1]===r.split("/")[1]&&(a=o)}return a}function br(e){return Array.isArray(e)?e.flatMap(t=>typeof t=="string"?[{entity:t}]:!t||typeof t!="object"?[]:Array.isArray(t.group)?br(t.group).map(n=>({...n,visibility:[...t.visibility||[],...n.visibility||[]]})):[t]):[]}function Zn(e){let n=e.layout==="navigation"?e.items??e.sub_button?.bottom:e.sub_buttons??e.sub_button?.main??e.sub_button,i=e.sub_button_styles||{};return br(n).map((r,a)=>{let o={...i[r.css_class]??i[a+1],...r},s=o.tap_action??(o.path?{action:"navigate",navigation_path:o.path}:o.entity?gr:hr);return{...o,tap_action:s}})}function Ro(e){for(let t=e;t;t=t.parentElement||t.getRootNode()?.host)if(t.localName==="ha-panel-lovelace")return t}function yr(e){if(!e.visible)return;let t=Fo(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let r=e.rows[i.index].control;n===t?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")}}function Wo(e){let t=()=>yr(e),n=["location-changed","popstate","hashchange"];for(let r of n)window.addEventListener(r,t);e.stopRoutes=()=>{for(let r of n)window.removeEventListener(r,t)};let i=Ro(e.root.host);if(i){let r=()=>{let a=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",a.left+"px"),e.card.style.setProperty("--panel-width",a.width+"px")};r(),e.observer=new ResizeObserver(r),e.observer.observe(i)}}function Do(e,t,n){let i=A("style");i.textContent=fr;let r=t==="navigation",a=A("ha-card",r?"structure-nav":"structure-header"),o=A(r?"nav":"div",r?"":n,a),s={root:e,card:a,frame:o,rows:[],rules:new Map,layout:t,variant:n};if(!r){let l=A(n==="section"?"h2":"h1","heading",o);s.heading=A("button","",l),s.headingArt=A("span","glyph",s.heading),s.headingText=A("span","label",s.heading),s.headingAlert=A("span","status",s.heading)}return s.group=A("div","group",o),r&&(s.empty=A("span","empty",o)),e.replaceChildren(i,a),Xt.set(e,s),r&&Wo(s),s}function qo(e){let t=A("button","item",e.group),n=A("span","glyph",t),i=A("span","caption",t),r=A("span","status",t);return{control:t,art:n,caption:i,badge:r}}function Bo(e,t,n){if(!n){t.wrapper&&(t.wrapper.replaceWith(t.control),t.chevron.remove(),t.wrapper=t.select=t.chevron=t._options=void 0,t.control.classList.remove("select-face")),t.control.removeAttribute("tabindex");return}if(t.select)return;let i=A("div","item select-item");t.control.replaceWith(i),i.append(t.control),t.wrapper=i,t.control.classList.add("select-face"),t.chevron=de("mdi:chevron-down"),t.chevron.className="chevron",t.control.append(t.chevron),t.select=A("select","",i),t.select.addEventListener("change",()=>{let{entity:r}=t.item,a=r.split(".")[0],o=t.select.value;t.select.value=e.hass.states?.[r]?.state??"",ye(e.hass,e.root.host,r,{action:"perform-action",perform_action:a+".select_option",target:{entity_id:r},data:{option:o}},t.select)})}function xr(e,t,n,i){let r=t.states?.[n],a=i.icon??r?.attributes?.icon,o=i.show_icon!==!1&&!!(a||n);e.hidden=!o,o&&((e._icon!==a||e._entity!==n||!e.firstChild)&&(e._icon=a,e._entity=n,e.replaceChildren(a?de(a):Me(t,n,{}))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=r))}function vr(e,t,n,i){let r=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],a=r.length&&oe(t,{alert_manager:n},r);e.hidden=!a,!a&&e.firstChild&&e.replaceChildren(),a&&e.replaceChildren(a)}function Vo(e,t,n,i,r){let{hass:a,root:o,config:s}=e,l=n.entity,u=a.states?.[l],c=!i&&/^(input_select|select)\./.test(l)&&(n.type==="select"||n.select_attribute==="options");Bo(e,t,c),t.item=n,t.control.dataset.pinIndex=String(r+1),t.select&&(t.select.dataset.pinIndex=t.control.dataset.pinIndex);let p=n.name??u?.attributes?.friendly_name??"",h=n.show_state||n.show_attribute||n.attribute||c?ke(a,l,n.attribute):"",f=[n.show_name===!0||!i&&n.show_name!==!1&&n.name?p:"",h].filter(Boolean).join(" · ");K(t.caption,f),t.caption.hidden=!f;let b=[p||(i?n.path||n.tap_action?.navigation_path:l)||"",h].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",b),t.control.title=b,xr(t.art,a,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),c){let y=u?.attributes?.options||[];t._options!==y&&(t.select.replaceChildren(...y.map(m=>new Option(m,m))),t._options=y),t.select.value=u?.state??"",t.select.setAttribute("aria-label",b),t.select.disabled=!y.length,t.control.tabIndex=-1,t.control.setAttribute("aria-hidden","true")}else t.control.removeAttribute("aria-hidden");if(!i){_e(t.art,{...n,show_background:!1},a,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let y=n.color_thresholds?t.art.style.color:Z(n.background||n.color,""),m=t.wrapper||t.control;m.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":y?`color-mix(in srgb, ${y} 16%, var(--surface))`:"",m.style.opacity=n.opacity==null?"":String(st(n.opacity,1,0,1))}te(t.control,a,o.host,l,n),t.control.disabled=c||n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action,vr(t.badge,a,pt(s.alert_manager,n.alert_manager),l)}function Ho(e,t){if(e.connection!==e.hass.connection){for(let a of e.rules.values())a.release();e.rules.clear(),e.connection=e.hass.connection}let n=new Map;function i(a,o){if(!a||a.enabled===!1)return;if(!ft(a)){if(Array.isArray(a.conditions))for(let c of a.conditions)i(c,o);return}let s=Ft(a,o),l=JSON.stringify(s);if(n.set(a,l),e.rules.has(l)||!e.connection?.subscribeMessage)return;let u={active:!0,release(){this.active=!1,this.stop?.()}};e.rules.set(l,u),Promise.resolve(e.connection.subscribeMessage(c=>{!u.active||c.result===u.result||(u.result=c.result,queueMicrotask(()=>{u.active&&e.root.host.isConnected&&wr(e)}))},{type:"subscribe_condition",condition:s})).then(c=>{u.active?u.stop=c:c()}).catch(()=>{})}for(let a of t)if(Array.isArray(a.visibility))for(let o of a.visibility)i(o,a.entity);let r=new Set(n.values());for(let[a,o]of e.rules)r.has(a)||(o.release(),e.rules.delete(a));return n}function wr(e){let{hass:t,config:n,card:i}=e,r=e.layout==="navigation";e.itemsConfig!==n&&(e.items=Zn(n),e.itemsConfig=n);let a=e.items,o=Ho(e,a),s=[];for(a.forEach((l,u)=>{let c=e.rows[u]??(e.rows[u]=qo(e)),p=we(t,l.visibility,l.entity,h=>e.rules.get(o.get(h))?.result);p&&Vo(e,c,l,r,u),(c.wrapper||c.control).hidden=!p,p&&s.push({...l,index:u})});e.rows.length>a.length;){let l=e.rows.pop();(l.wrapper||l.control).remove()}if(e.group.hidden=!s.length,e.visible=s,r){e.frame.setAttribute("aria-label",n.name||"Navigation");let l=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",l),i.hidden=!s.length&&!l,e.empty.hidden=!!s.length,!s.length&&l&&K(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let u=jo(n);for(let[c,p]of Object.entries(u))i.style.setProperty("--"+c,c==="opacity"?p+"%":p+"px");yr(e)}else{let l=n.entity,u=n.name??t.states?.[l]?.attributes?.friendly_name??l??"";K(e.headingText,String(u)),e.heading.setAttribute("aria-label",String(u)),xr(e.headingArt,t,l,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.icon_opacity_unavailable!=null)&&_e(e.headingArt,{...n,show_background:!1},t,l);let c=n.tap_action??(l?gr:hr);e.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,te(e.heading,t,e.root.host,l,{...n,tap_action:c}),vr(e.headingAlert,t,n.alert_manager,l)}}function _r(e,t,n,i){let r=i==="header"&&t.variant==="section"?"section":"page",a=Xt.get(e);(!a||a.layout!==i||a.variant!==r||a.card.parentNode!==e)&&(Yt(e),a=Do(e,i,r)),a.config=t,a.hass=n,wr(a)}var kr=(e,t,n)=>_r(e,t,n,"header"),Sr=(e,t,n)=>_r(e,t,n,"navigation");function Yt(e){let t=Xt.get(e);if(t){Xt.delete(e),t.stopRoutes?.(),t.observer?.disconnect();for(let n of t.rules.values())n.release()}}var Qt=new Map,Gn=36e5,Uo=24*Gn;function je(e,t,n=0){let i=Qt.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},Qt.size>=32&&Qt.clear(),Qt.set(t,i));let r=l=>{let u=i.formatter.formatToParts(l),c=p=>Number(u.find(h=>h.type===p).value);return Date.UTC(c("year"),c("month")-1,c("day"))},a=r(e)+n*Uo;if(i.dates.has(a))return i.dates.get(a);let o=(a-36*Gn)/1e3,s=(a+36*Gn)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);r(l*1e3)<a?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(a,s*1e3),s*1e3}var Ar=new WeakMap;function en(e,t,n,i=Date.now()){let r=[...new Set(t)].sort();if(!r.length||r.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let a;try{a=je(i,n)}catch{return Promise.resolve(null)}let o=e.connection||e,s=Ar.get(o);s||Ar.set(o,s=new Map);let l=JSON.stringify([e.user?.id,n,a,r]),u=s.get(l);if(u&&(u.pending||i-u.at<6e4))return u.promise;s.size>=128&&s.delete(s.keys().next().value);let c={at:i,pending:!0},p={type:"recorder/statistics_during_period",start_time:new Date(a).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:r,period:"5minute",types:["change"]};return c.promise=Promise.resolve().then(()=>e.callWS(p)).then(h=>{let f=new Map;for(let b of r){let y=null;for(let m of Array.isArray(h?.[b])?h[b]:[]){let v=new Date(m.start).getTime();v>=a&&v<i&&Number.isFinite(m.change)&&(y=(y??0)+m.change)}f.set(b,y)}return f}).catch(()=>null).finally(()=>{c.pending=!1}),s.set(l,c),c.promise}function Xn(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function lt(e){if(!e)return null;let t=Xn(e.statistic_ids),n=Xn(e.subtract_statistic_ids??[]),i=Xn(e.part_statistic_ids??[]),r=e.operation??"sum",a=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(a)||a<=0||n.some(s=>t.includes(s))||!["sum","remaining_percentage"].includes(r)||(r==="remaining_percentage"?!i.length||i.some(s=>!t.includes(s)):i.length))return null;let o=[...new Set([...t,...n,...i])];return o.length>16?null:{total:t,subtract:n,part:i,operation:r,ids:o,factor:e.negate===!0?-a:a}}function Yn(e,t){if(!e||!t||e.ids.some(a=>!Number.isFinite(t.get(a))))return null;let n=a=>a.reduce((o,s)=>o+t.get(s),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let r=i*e.factor;return Number.isFinite(r)?r:null}var Cr=`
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
.room.illustrated .body {padding-block:0}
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
@container(max-width:300px){.room,.panel:not(.expanded){--art:min(var(--signature-illustration-size,80px),25cqw)}.metrics{gap:4px}}
`;var yt=new WeakMap,Xe={action:"more-info"},We={action:"none"},xt=e=>e===!0||e==="true",$o=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),tn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function zr(e,t,n){if(t=String(t??""),!(e._value===t&&e._bold===n)){if(e._value=t,e._bold=n,!n){K(e,t);return}e.replaceChildren(...t.split(/\*\*(.+?)\*\*/g).map((i,r)=>{if(!(r%2))return document.createTextNode(i);let a=A("strong");return a.textContent=i,a}))}}function dt(e,t,n,i,r){let a=i?.tap_action??r;e.disabled=(!a||a.action==="none")&&!i?.hold_action&&!i?.double_tap_action,te(e,t.hass,t.root.host,n,{...i,tap_action:a||We})}function Mr(e){let t=e.sub_button||{},n=e.sub_buttons??(Array.isArray(t)?t:[...t.main||[],...t.bottom||[]]);return Array.isArray(n)?n.flatMap(r=>Array.isArray(r?.buttons)?r.buttons:[r]).map((r,a)=>{let o=typeof r=="string"?{entity:r}:r;if(!o||typeof o!="object")return null;let s=e.sub_button_styles?.[o.css_class]??e.sub_button_styles?.[a+1];return{...o,...s,entity:o.entity||e.entity,index:a+1}}).filter(Boolean):[]}function vt(e,t){return String(e.css_class||"").split(/\s+/).includes(t)}function Ko(e,t){let n=Mr(e).filter(h=>we(t,h.visibility??h.conditions,h.entity)),i=n.find(h=>vt(h,"room-temperature")),r=n.find(h=>vt(h,"room-humidity")),a=e.room_mode==="illustrated"||!e.room_mode&&!!(e.illustration||e.image),o=(h,f,b)=>h?{...h,label:"",cls:b}:f?{entity:f,label:"",cls:b}:null,s=o(i,e.temperature_entity,"room-temperature"),l=o(r,e.humidity_entity,"room-humidity"),c=(e.state!=null||e.entity&&(e.show_state??!s))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null,p=c?[c]:[s,a?null:l].filter(Boolean);return{illustrated:a,metrics:p,buttons:n.filter(h=>h!==i&&h!==r)}}function Jo(e,t){let n=e.primary_enabled==null||xt(e.primary_enabled),i=[];if(n&&e.show_state!==!1&&(e.entity||e.state!=null||e.statistics)){let r=e.name??t.states[e.entity]?.attributes.friendly_name,a=e.show_name!==!1&&(e.variant==="strip"||e.variant==="heading"&&!e.title||e.title&&e.title!==r);i.push({...e,label:a?r:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[r,a]of(Array.isArray(e.information)?e.information:[]).entries())if(a&&typeof a=="object"&&(a.enabled==null||xt(a.enabled))&&we(t,a.visibility,a.entity)&&i.push({...a,label:a.name,slot:r+2}),i.filter(o=>!o.primary).length===2)break;return i}function Lr(e,t){let n=e.states[t.entity],i=n?.attributes||{},r=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,a=t.state??(r&&(i.media_title||i.app_name)||ke(e,t.entity)),o=[r&&(i.media_artist||i.media_series_title),i.source,Te(e,t.secondary,t.entity).text],s=new Set([String(a).trim().toLowerCase()]),l=o.flatMap(u=>u?String(u).split("·"):[]).map(u=>u.trim()).filter(u=>{let c=u.toLowerCase();return!u||s.has(c)?!1:(s.add(c),!0)}).join(" · ");return{active:!!r,title:a,detail:l}}function Qn(e,t,n,i){let r=t.states[n],a=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,r?.attributes?.icon,r?.attributes?.entity_picture]);a!==e._artKey&&(e._artKey=a,e.replaceChildren(Me(t,n,i))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=r)}function Zo(e){let t=A("style");t.textContent=Cr;let n=A("ha-card"),i=A("button","surface",n),r=A("div","body",n),a=A("div","header",r),o=A("div","glyph",a),s=A("div","name",a),l=A("div","metrics",r),u=A("button","detail",r),c=A("div","art",r),p=A("div","art-inner",c),h=A("button","art-trigger",c),f=A("div","badges",a),b=A("div","alert",r),y=A("div","footer",n),m=A("div","commands",y),v=A("div","native",y),_=A("div","progress",n),S=A("span","elapsed",_),z=A("progress","",_),M=A("span","total",_),k={root:e,card:n,surface:i,body:r,header:a,glyph:o,name:s,metrics:l,detail:u,artwork:c,artInner:p,artButton:h,badges:f,alert:b,footer:y,commands:m,native:v,progress:_,elapsed:S,bar:z,total:M,rows:new Map,subs:new Map};return e.replaceChildren(t,n),yt.set(e,k),k}function Nr(e,t,n,i){let r=yt.get(e);(!r||r.card.parentNode!==e)&&(nn(e),r=Zo(e)),r.config=t,r.hass=n;let a=r.card;a.className=i,a.classList.toggle("multiline",!!t.multiline),a.classList.toggle("no-hover",t.hover===!1||t.room_hover===!1),a.style.setProperty("--accent",Z(t.color));let o=Z(t.border_color,"");a.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";xt(t.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),a.style.setProperty("--base-background",s||"var(--surface)"),a.style.backgroundColor="var(--base-background)";let l=ae(t),u=oe(n,t,l);return r.alert.replaceChildren(...u?[u]:[]),r.badges.classList.toggle("with-alert",!!u),ge(a,n,t,l),dt(r.surface,r,t.entity,t,tn(t.entity)?Xe:We),r.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),r}function Pr(e,t,n){let{config:i,hass:r}=e;K(e.name,t),e.glyph.hidden=!n,n&&(Qn(e.glyph,r,i.entity,{icon:i.icon}),_e(e.glyph,i,r,i.entity)),e.header.hidden=!t&&!n&&e.badges.hidden}function Tr(e,t,n){let{hass:i,config:r}=e;if(n){Qn(e.artInner,i,r.entity,t);let s=e.artInner.firstChild;n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let a=F(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",a>0&&a<=1?a:1);let o=n?e.body:e.header;return e.badges.parentNode!==o&&o.append(e.badges),!!n}function Go(e){let t=A("div","metric"),n=A("div","label",t),i=A("button","value",t),r=A("span","metric-icon",i),a=A("span","number",i),o=A("span","unit",i),s=A("button","detail",t),l=A("div","inline-commands",t);return{el:t,label:n,value:i,glyph:r,number:a,unit:o,detail:s,inline:l}}function Xo(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function Er(e,t,n){let i=Math.max(0,Math.min(6,Math.trunc(F(t.decimals)??2)));return{value:n===null?"—":new Intl.NumberFormat(e.locale?.language||e.language,{minimumFractionDigits:i,maximumFractionDigits:i}).format(n),unit:n===null?"":t.unit||""}}function ct(e,t,n,i){let{hass:r}=t,a;n.statistics?a=Er(r,n.statistics,Yn(lt(n.statistics),i)):a=n.state!=null?Xo(n.state,n.unit):Pe(r,n.entity,n.attribute),K(e.number,a.value),K(e.unit,n.unit??a.unit);let o=n.tap_action??(tn(n.entity)?Xe:We);dt(e.value,t,n.entity,{...n,tap_action:o,hold_action:n.hold_action??(tn(n.entity)?Xe:We)},o),e.value.setAttribute("aria-label",[n.label,a.value,n.unit??a.unit].filter(Boolean).join(" "));let s=Te(r,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let l=Er(r,n.secondary_statistics,Yn(lt(n.secondary_statistics),e.secondaryValid?i:null));s.text=[l.value,l.unit].filter(Boolean).join(" ")}zr(e.detail,s.text,t.config.secondary_bold),e.detail.hidden=!s.text,dt(e.detail,t,s.entity||n.entity,{},s.entity?Xe:o),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function ei(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),K(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(de(n.icon))),_e(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,ct(e,t,n,null);return}let r=lt(n.statistics),a=lt(n.secondary_statistics);if(!r){e.request=null,ct(e,t,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...r.ids,...a?.ids||[]])];e.secondaryValid=!!a&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=e.secondaryValid?s:r.ids,u=Date.now(),c;try{c=je(u,o)}catch{e.request=null,ct(e,t,n,null);return}let p=JSON.stringify([i.user?.id,o,c,l]),h=i.connection||i;if((e.statisticsKey!==p||e.connection!==h)&&(e.statisticsKey=p,e.connection=h,e.changes=null),document.hidden){ct(e,t,n,e.changes);return}let f=en(i,l,o,u);e.request!==f&&(e.request=f,f.then(b=>{if(!(e.request!==f||!e.el.isConnected||yt.get(t.root)!==t)){if(je(Date.now(),o)!==c){ei(e,t,e.item);return}e.changes=b,ct(e,t,e.item,b)}})),ct(e,t,n,e.changes)}function Yo(e){let t=[...e.rows.values()].some(n=>lt(n.item?.statistics));t!==!!e.refreshStatistics&&(t?(e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!document.hidden){for(let n of e.rows.values())n.item.statistics&&ei(n,e,n.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics),document.hidden||(e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10))):Ir(e))}function Ir(e){clearTimeout(e.statisticsTimer),e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function jr(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function Or(e,t){let n=new Set;t.forEach((i,r)=>{let a=i.slot??i.cls??r;n.add(a);let o=e.rows.get(a);o||e.rows.set(a,o=Go(e)),jr(e.metrics,o.el,r),ei(o,e,i)});for(let[i,r]of e.rows)n.has(i)||(r.request=null,r.el.remove(),e.rows.delete(i));Yo(e),e.metrics.hidden=t.length===0}function Qo(e,t){let n=t.sub_button_type==="select"||t.type==="select";if(n){let o=A("select","sub selector"),s={el:o,selector:n};return o.addEventListener("change",()=>{let l=s.item;if(o.disabled||!l)return;let u=l.entity.split(".")[0],c=u==="media_player"?"select_source":"select_option";if(ye(e.hass,e.root.host,l.entity,{action:"perform-action",perform_action:u+"."+c,target:{entity_id:l.entity},data:{[c==="select_source"?"source":"option"]:o.value}},o)===!1){let h=e.hass.states[l.entity];o.value=(u==="media_player"?h?.attributes.source:h?.state)??""}}),s}let i=A("button","sub"),r=A("span","glyph",i),a=A("span","caption",i);return{el:i,glyph:r,caption:a,selector:!1}}function es(e,t,n){let{hass:i}=t,r=e.el,a=i.states[n.entity],o=n.name??a?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,r.dataset.pinIndex=n.index,r.setAttribute("aria-label",o||"Commande"),r.title=o,e.selector){let v=n.entity?.startsWith("media_player."),_=a?.attributes[v?"source_list":"options"]||[],S=JSON.stringify(_);S!==e.list&&(r.replaceChildren(..._.map(z=>new Option(z,z))),e.list=S),r.value=(v?a?.attributes.source:a?.state)??"",r.disabled=s||!_.length||!["media_player","select","input_select"].includes(n.entity?.split(".")[0]);return}let l=n.active==null?!!a&&!$o(a.state):xt(n.active),u=n.type==="badge"||vt(n,"room-status"),c=n.type==="switch"?"switch":"button";r.className=["sub",n.type||"",l?"active":""].join(" "),r.setAttribute("role",c),c==="switch"?r.setAttribute("aria-checked",String(l)):r.removeAttribute("aria-checked");let p=[];!u&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&p.push(o),!u&&(n.show_state||n.show_attribute||n.attribute)&&p.push(ke(i,n.entity,n.attribute)),K(e.caption,p.join(" ")),e.caption.hidden=!p.length,e.glyph.hidden=n.show_icon===!1,Qn(e.glyph,i,n.entity,{icon:n.icon});let h=t.config.room_auto_colors!==!1&&l&&a?.attributes?.rgb_color,f=Array.isArray(h)&&h.length===3&&h.every(Number.isFinite)?"rgb("+h.join(",")+")":void 0,b=n.color||f||(l?t.config.color:"var(--secondary-text-color)");r.style.setProperty("--accent",Z(b)),_e(e.glyph,{...n,color:b,show_background:!u&&n.show_background!==!1},i,n.entity);let y=Z(n.icon_outline_color,"");e.glyph.style.webkitTextStroke=y?"1.5px "+y:"";let m=c==="switch"?{action:"toggle"}:tn(n.entity)?Xe:We;dt(r,t,n.entity,n,m),s&&(r.disabled=!0),r.dataset.disabled=String(s),s&&te(r,i,t.root.host,n.entity,{tap_action:We,hold_action:We,double_tap_action:We})}function Fr(e,t,n){let i=new Set,r=new Map;for(let a of t){let o=n(a,r);if(!o)continue;let s=a.index;i.add(s);let l=e.subs.get(s),u=a.sub_button_type==="select"||a.type==="select";(!l||l.selector!==u)&&(l?.el.remove(),l=Qo(e,a),e.subs.set(s,l));let c=r.get(o)||0;jr(o,l.el,c),es(l,e,a),r.set(o,c+1)}for(let[a,o]of e.subs)i.has(a)||(o.el.remove(),e.subs.delete(a));return e.commands.hidden=!r.get(e.commands),e.badges.hidden=!r.get(e.badges),r}function Rr(e,t){let n=e.config,i=t?JSON.stringify([n.entity,n.hide]):"";e.controlKey!==i&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=i,t&&(e.nativeControls=jt(e.native,{entity:n.entity,controls:"media",hide:n.hide},e.root.host))),e.nativeControls?.update(e.hass),t||(e.native.hidden=!0)}function ti(e,t){let n=e.config,r=t&&n.media_layout==="aligned"&&n.media_progress===!0&&Lr(e.hass,n).active?Vt(e.hass.states[n.entity]):null,a=r?.duration!=null?r:null,o=t?null:F(n.progress?.value);e.progress.hidden=!a&&o===null,e.elapsed.hidden=e.total.hidden=!a,a?(K(e.elapsed,Je(a.position)),K(e.total,Je(a.duration)),e.bar.max=Math.max(1,a.duration),e.bar.value=a.position,e.bar.setAttribute("aria-label",Je(a.position)+" / "+Je(a.duration))):o!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,o)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=Z(n.progress?.color,"var(--accent)"),a?.ticking&&!e.tick?e.tick=setInterval(()=>{e.root.host.isConnected?ti(e,!0):(clearInterval(e.tick),e.tick=null)},1e3):!a?.ticking&&e.tick&&(clearInterval(e.tick),e.tick=null)}function Wr(e,t,n){let i=Nr(e,t,n,"room"),r=Ko(t,n),a=Math.max(1,Math.min(6,Math.round(F(t.room_control_columns)??4)));i.card.style.setProperty("--columns",a),i.card.classList.toggle("illustrated",r.illustrated),i.card.classList.toggle("state-value",xt(t.room_state_as_value)),Tr(i,t,r.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0;let o=Z(t.icon_border_color,"");i.artInner.style.boxShadow=o?"inset 0 0 0 2px "+o:"",Or(i,r.metrics);let s=Te(n,t.secondary,t.entity);zr(i.detail,s.text,t.secondary_bold),i.detail.hidden=!s.text,dt(i.detail,i,s.entity,{},s.entity?Xe:We);let l=t.room_measures_position==="header"&&!r.illustrated&&!s.text&&!r.metrics.some(h=>h.cls==="state");i.metrics.classList.toggle("in-header",l),i.header.classList.toggle("with-metrics",l);let u=Fr(i,r.buttons,h=>h.type==="badge"||vt(h,"room-status")?i.badges:i.commands),c=Math.ceil((u.get(i.commands)||0)/a),p=Math.max(0,c-(l?2:1))*48;i.card.style.minHeight=r.illustrated?"calc(max(148px,var(--art) + 68px) + "+p+"px)":(s.text?180:156)+p+"px",i.footer.classList.toggle("divider",t.room_show_divider!==!1),i.footer.hidden=i.commands.hidden,Pr(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!r.illustrated&&t.show_icon!==!1),Rr(i,!1),ti(i,!1)}function Dr(e,t,n){let i=Nr(e,t,n,"panel"),r=t.entity?.startsWith("media_player."),a=!r&&["heading","strip"].includes(t.variant)?t.variant:"classic";i.card.classList.add(a),i.card.style.minHeight="",i.card.classList.toggle("media",!!r),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=t,s;if(r){let f=["expanded","aligned"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(f);let b=Lr(n,t),y=n.states[t.entity]?.attributes.entity_picture,m=f==="classic"||b.active;m?f==="expanded"&&(o={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}}):o={...t,icon:"mdi:speaker",illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!1}};let v=m&&o.illustration?.media_artwork===!0&&typeof y=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(y)&&!/[\x00-\x1f\x7f]/.test(y)?y:"";i.card.classList.toggle("art-tint",!!v),i.card.style.setProperty("--media-image",v?"url("+JSON.stringify(v)+")":"none"),s=[{entity:t.entity,state:b.title,secondary:b.detail,tap_action:t.value_tap_action,slot:1}]}else s=Jo(t,n);let l=!!(o.illustration||o.image);Tr(i,o,a!=="strip"&&l),i.artButton.hidden=!0,Or(i,s);let u=Mr(t).filter(f=>we(n,f.visibility??f.conditions,f.entity)),c=r&&u.find(f=>vt(f,"signature-media-open"));c&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=c.index,i.artButton.setAttribute("aria-label",c.name||"Détails"),dt(i.artButton,i,c.entity,c,Xe)):delete i.artButton.dataset.pinIndex,Fr(i,u,(f,b)=>f===c&&!i.artwork.hidden?null:f.type==="badge"?i.badges:a==="strip"&&f.column?i.rows.get(Number(f.column))?.inline:(b.get(i.commands)||0)<3?i.commands:null);let p=t.show_name!==!1?t.name??n.states[t.entity]?.attributes.friendly_name:"",h=a==="classic"||a==="heading"&&!s.some(f=>f.primary);Pr(i,t.title||(h?p:""),!1),Rr(i,r),ti(i,r),i.footer.hidden=i.commands.hidden&&i.native.hidden}function nn(e){let t=yt.get(e);if(t){yt.delete(e),Ir(t);for(let n of t.rows.values())n.request=null;clearInterval(t.tick),t.nativeControls?.dispose()}}function R(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function X(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function I(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&R(i,"class",t),i}function rn(e,t){let n=I("style");n.textContent=t;let i=I("ha-card");return e.replaceChildren(n,i),i}function an(e,t,n){let i=new Set(ae(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let r=[...i],a=oe(t,n,r);a?(e.badge||(e.badge=I("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(a)):e.badge&&(e.badge.remove(),e.badge=void 0),ge(e.host,t,n,r)}var wt=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en",ts={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"};function on(e,t){let n=e.locale?.number_format,i=n==="system"?void 0:ts[n]??wt(e);return new Intl.NumberFormat(i,{...t,useGrouping:n!=="none"})}var qr=`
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
`;var sn=new WeakMap,ni=e=>e&&!["unknown","unavailable"].includes(e.state);function ns(e,t,n,i,r,a=r(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=e.filter(u=>u&&u.datetime!=null).map(u=>({...u,date:new Date(u.datetime)})).filter(u=>Number.isFinite(u.date.getTime())&&(t==="hourly"?u.date.getTime()>=o:r(u.date)>=a)).sort((u,c)=>u.date-c.date).slice(0,n),l=s.flatMap(u=>[F(u.temperature),F(u.templow)]).filter(u=>u!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function is(e){let t=rn(e,qr),n=I("div","sw-canvas"),i=I("div","sw-clock"),r=I("time"),a=I("span");i.append(r,a),i.hidden=!0;let o=I("div","sw-current"),s=I("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=I("div"),u=I("div","sw-name"),c=I("div","sw-condition");l.append(u,c);let p=I("button","sw-current-temperature");p.type="button";let h=I("span"),f=I("span","sw-current-unit");p.append(h,f),o.append(s,l,p);let b=I("div","sw-current-metrics"),y=I("div","sw-toolbar"),m=I("div","sw-tabs");R(m,"role","group"),y.appendChild(m);let v=I("div","sw-forecast"),_=I("div","sw-status");R(_,"role","status");let S=I("div","sw-message"),z=I("ha-icon"),M=I("span");R(S,"role","status"),R(z,"aria-hidden","true"),S.append(z,M),S.hidden=!0;let k=I("div","sw-detail");R(k,"aria-live","polite");let j=I("span","sw-detail-title");k.appendChild(j),n.append(i,o,b,y,v,_,S,k),t.appendChild(n);let d={host:t,canvas:n,current:o,currentIcon:s,name:u,condition:c,temperature:p,temperatureValue:h,temperatureUnit:f,metrics:b,toolbar:y,tabs:m,forecast:v,status:_,detail:k,detailTitle:j,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};d.moreInfo=(L,w)=>{L.stopPropagation(),w&&ye(d.hass,e.host,w,{action:"more-info"},L.currentTarget)},p.addEventListener("click",L=>d.moreInfo(L,d.temperatureEntity)),d.stopSubscription=()=>{let L=d.subscription;L&&(L.active=!1,L.unsubscribe&&Promise.resolve(L.unsubscribe()).catch(()=>{}),d.subscription=null)},d.dispose=()=>{d.disposed=!0,d.stopSubscription(),d.connection?.removeEventListener?.("ready",d.retryForecast),clearTimeout(d.clockTimer),document.removeEventListener("visibilitychange",d.visibility),t.remove()},d.scheduleClock=()=>{if(clearTimeout(d.clockTimer),d.disposed||document.hidden)return;let L=d.layout==="strip"&&d.options.show_clock!==!1?6e4:36e5;d.clockTimer=setTimeout(()=>{d.render(!0),d.scheduleClock()},L-Date.now()%L+20)},d.visibility=()=>{document.hidden||d.render(!0),d.scheduleClock()},document.addEventListener("visibilitychange",d.visibility),d.retryForecast=()=>{d.phase!=="error"||d.disposed||(d.subscriptionKey=null,d.subscribe(),d.render())},d.subscribe=()=>{d.phase==="error"&&d.weather!==d.failedWeather&&(d.subscriptionKey=null);let L=[d.connection,d.entity,d.period,!!ni(d.weather),d.types.includes(d.period)];if(d.subscriptionKey&&L.every((C,E)=>C===d.subscriptionKey[E]))return;if(d.stopSubscription(),d.subscriptionKey=L,d.phase=ni(d.weather)?d.types.includes(d.period)?"loading":"unsupported":"unavailable",d.phase==="unavailable"?d.forecasts={}:d.phase==="unsupported"&&delete d.forecasts[d.period],d.phase!=="loading"||!d.connection?.subscribeMessage){d.phase==="loading"&&(d.phase="unavailable");return}let w=d.subscription={active:!0};d.connection.subscribeMessage(C=>{!w.active||d.disposed||(d.forecasts[d.period]=Array.isArray(C.forecast)?C.forecast:[],d.recordInputs=null,d.phase="ready",d.render(!0))},{type:"weather/subscribe_forecast",forecast_type:d.period,entity_id:d.entity}).then(C=>{w.active?w.unsubscribe=C:Promise.resolve(C()).catch(()=>{})}).catch(()=>{!w.active||d.disposed||(d.forecasts[d.period]=[],d.failedWeather=d.weather,d.phase="error",d.render(!0))})},d.readCurrent=L=>{let w=d.options.local?.[L],C=typeof w=="string"?{entity:w}:w||{},E=w!==void 0?d.hass.states[C.entity]:d.weather,O=ni(E)?w!==void 0?C.attribute?E.attributes?.[C.attribute]:E.state:L==="condition"?E.state:E.attributes?.[L]:null,U=L==="temperature"||L==="apparent_temperature"?"temperature_unit":L==="wind_speed"||L==="wind_gust_speed"?"wind_speed_unit":L==="precipitation"?"precipitation_unit":L==="pressure"?"pressure_unit":"",Q={humidity:"%",uv_index:"",wind_bearing:"°"},$=C.unit??(w!==void 0&&!C.attribute?E?.attributes?.unit_of_measurement:null)??E?.attributes?.[U]??Q[L]??d.weather?.attributes?.[U]??"",H=L==="condition"?O==null?null:String(O):L==="wind_bearing"&&F(O)===null&&O!=null&&String(O).trim()?String(O):F(O);return{value:H===null||typeof H=="string"?H:H*(F(C.scale)??1),unit:$,entity:w!==void 0?C.entity:d.entity,precision:C.precision}},d.format=(L,w=0)=>{if(L===null)return"—";w=Math.floor(Math.max(0,Math.min(2,F(w)??0)));let C="number|"+w;return d.formatters.has(C)||d.formatters.set(C,on(d.hass,{minimumFractionDigits:w,maximumFractionDigits:w})),d.formatters.get(C).format(Object.is(L,-0)?0:L)},d.date=(L,w)=>{let C="date|"+w;return d.formatters.has(C)||d.formatters.set(C,new Intl.DateTimeFormat(w==="key"?"en-CA":d.language,{timeZone:d.timeZone,...w==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:w==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(d.hass.locale?.time_format)?{hourCycle:d.hass.locale.time_format==="12"?"h12":"h23"}:{}}:w==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:w==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),d.formatters.get(C).format(L)},d.conditionName=L=>L?d.hass.localize?.("component.weather.entity_component._.state."+L)||d.labels.conditions[L]||L:d.labels.unavailable;let P={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};d.icon=(L,w)=>{R(L,"icon","mdi:"+(P[w]||"weather-cloudy")),L.style.color=["sunny","partlycloudy","clear-night"].includes(w)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(w)?"var(--sw-rain)":"var(--sw-cloud)"};let g={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return d.render=(L=!1)=>{if(d.disposed)return;let w=Object.values(d.options.local||{}).map(N=>d.hass.states[typeof N=="string"?N:N?.entity]),C=new Date,E=d.layout==="strip"&&d.options.message_entity?d.hass.states[d.options.message_entity]?.state?.trim():"",O=E&&E!=="unknown"&&E!=="unavailable"?E:"",U=[O,d.optionsKey,d.weather,d.language,d.numberFormat,d.timeZone,d.hass.locale?.time_format,d.hass.config?.unit_system?.temperature,d.forecasts[d.period],d.period,d.phase,d.selected,Math.floor(C.getTime()/36e5),...w];if(!L&&d.inputs&&U.length===d.inputs.length&&U.every((N,D)=>N===d.inputs[D]))return;if(d.inputs=U,S.hidden=!O,X(M,O),O){S.title=O;let D=/^(?:anniversaires? de |birthdays? (?:of |for ))/i.test(O)?"mdi:cake-variant-outline":"mdi:message-text-outline";z.icon!==D&&(z.icon=D)}i.hidden=d.layout!=="strip"||d.options.show_clock===!1,i.hidden||(X(r,d.date(C,"hour")),r.dateTime=C.toISOString(),X(a,d.date(C,"shortdate")));let Q=d.layout!=="strip"&&(d.options.show_current??(d.layout==="summary"||Object.keys(d.options.local||{}).length>0));if(d.current.hidden=!Q,R(n,"data-layout",d.layout),R(n,"aria-label",d.options.name||d.configName||d.labels.weather),Q){let N=d.readCurrent("temperature"),D=d.readCurrent("condition");X(d.name,d.options.name||d.configName||d.weather?.attributes?.friendly_name||d.labels.weather),X(d.condition,d.conditionName(D.value)),d.icon(d.currentIcon,D.value),X(d.temperatureValue,d.format(N.value,N.precision??d.options.current_precision??1)),X(d.temperatureUnit,N.value===null?"":N.unit),d.temperatureEntity=N.entity,R(d.temperature,"aria-label",d.labels.temperature+" · "+d.temperatureValue.textContent+" "+d.temperatureUnit.textContent)}let $=Array.isArray(d.options.current_metrics)?d.options.current_metrics:Object.keys(d.options.local||{}).filter(N=>g[N]);!$.length&&!Array.isArray(d.options.current_metrics)&&$.push("humidity","wind_speed");let H=new Set($.filter(N=>g[N])),J=[...H].join("|");Object.entries(d.metricNodes).forEach(([N,D])=>{D.el.hidden=!Q||!H.has(N)});for(let N of H){let D=d.metricNodes[N];if(!D){let Y=I("button","sw-metric");Y.type="button";let ie=I("ha-icon");R(ie,"icon","mdi:"+g[N]),R(ie,"aria-hidden","true");let ve=I("span");Y.append(ie,ve),d.metrics.appendChild(Y),D=d.metricNodes[N]={el:Y,value:ve},Y.addEventListener("click",Ae=>d.moreInfo(Ae,D.entity))}let V=d.readCurrent(N);D.el.hidden=!Q||d.options.local?.[N]===void 0&&V.value===null,D.entity=V.entity,X(D.value,typeof V.value=="string"?V.value:d.format(V.value,V.precision??(N==="precipitation"?1:0))+(V.value===null||!V.unit?"":" "+V.unit)),R(D.el,"aria-label",d.labels[N]+" · "+D.value.textContent),R(D.el,"title",d.labels[N]),d.metricOrder!==J&&d.metrics.appendChild(D.el)}d.metricOrder=J,d.metrics.hidden=!Q||!Object.values(d.metricNodes).some(N=>!N.el.hidden);for(let[N,D]of Object.entries(d.tabNodes))D.hidden=d.layout!=="summary"||!d.types.includes(N);for(let N of d.types){if(!d.tabNodes[N]){let V=I("button","sw-tab");V.type="button",d.tabs.appendChild(V),d.tabNodes[N]=V,V.addEventListener("click",Y=>{Y.stopPropagation(),d.period!==N&&(d.period=N,d.selected=0,d.selectedDate=null,d.subscribe(),d.render(!0))})}let D=d.tabNodes[N];X(D,d.labels[N]),R(D,"aria-pressed",d.period===N),D.hidden=d.layout!=="summary"}d.tabs.hidden=d.layout!=="summary"||d.types.length<2,d.toolbar.hidden=d.tabs.hidden,R(d.tabs,"aria-label",d.labels.forecast);let G=d.weather?.attributes?.temperature_unit||d.hass.config?.unit_system?.temperature||"",he=d.date(C,"key"),xe=O?Math.min(d.count,2):d.count,Se=[d.forecasts[d.period],d.period,d.timeZone,xe,Math.floor(C.getTime()/36e5),["loading","ready"].includes(d.phase)];if(!d.recordInputs||Se.some((N,D)=>N!==d.recordInputs[D])){let N=Se[5]?d.forecasts[d.period]||[]:[];d.recordCache=ns(N,d.period,xe,C,D=>d.date(D,"key"),he),d.recordInputs=Se}let{records:ue,minimum:Ne,maximum:De}=d.recordCache;if(d.selectedDate){let N=ue.findIndex(D=>D.datetime===d.selectedDate);d.selected=N<0?0:N}d.selected=Math.min(d.selected,Math.max(0,ue.length-1)),d.selectedDate=ue[d.selected]?.datetime||null,d.records=ue;let Oe=De-Ne;if(ue.forEach((N,D)=>{let V=d.entries[D];if(!V){let x=I("button","sw-entry");x.type="button";let T=I("span","sw-entry-label"),B=I("ha-icon","sw-entry-icon");R(B,"aria-hidden","true");let q=I("span","sw-high"),ne=I("span","sw-low"),pe=I("span","sw-range"),ze=I("span","sw-range-fill"),qe=I("span","sw-range-point");R(pe,"aria-hidden","true"),pe.append(ze,qe),x.append(T,B,q,ne,pe),d.forecast.appendChild(x),V=d.entries[D]={el:x,label:T,icon:B,high:q,low:ne,range:pe,fill:ze,point:qe},x.addEventListener("click",be=>{be.stopPropagation(),d.selected=D,d.selectedDate=d.records[D]?.datetime,d.render(!0),d.layout==="strip"&&d.moreInfo(be,d.entity)})}let Y=F(N.temperature),ie=F(N.templow),ve=d.date(N.date,"key")===he?d.labels.today:d.date(N.date,"day"),Ae=d.period==="hourly"?d.date(N.date,"hour"):ve+(d.period==="twice_daily"?`
`+(N.is_daytime===!1?d.labels.night:d.labels.day):"");X(V.label,Ae),d.icon(V.icon,N.condition),X(V.high,d.format(Y,d.precision)+(Y===null?"":"°")),X(V.low,d.period==="hourly"?"":d.format(ie,d.precision)+(ie===null?"":"°")),V.low.hidden=d.period==="hourly"&&d.layout!=="ranges",V.el.hidden=!1;let Fe=Y!==null&&ie!==null&&Y!==ie;V.fill.hidden=!Fe,V.point.hidden=Fe||Y===null,V.fill.style.left=(Math.min(Y??0,ie??0)-Ne)/Oe*100+"%",V.fill.style.width=Math.abs((Y??0)-(ie??0))/Oe*100+"%",V.point.style.left=((Y??0)-Ne)/Oe*100+"%",R(V.el,"aria-pressed",D===d.selected),R(V.el,"aria-label",d.date(N.date,"full")+(d.period==="hourly"?" "+d.date(N.date,"hour"):d.period==="twice_daily"?" "+(N.is_daytime===!1?d.labels.night:d.labels.day):"")+" · "+d.conditionName(N.condition)+" · "+d.labels.maximum+" "+V.high.textContent+(d.period==="hourly"?"":" · "+d.labels.minimum+" "+V.low.textContent)+" "+G)}),d.entries.slice(ue.length).forEach(N=>{N.el.hidden=!0}),d.forecast.hidden=!ue.length,d.status.hidden=!!ue.length,X(d.status,d.labels[d.phase]||d.labels.empty),d.detail.hidden=d.layout==="strip"||d.options.show_details===!1||!ue.length,ue.length){let N=ue[d.selected];X(d.detailTitle,(d.period==="hourly"?d.date(N.date,"hour"):d.date(N.date,"full"))+(d.period==="twice_daily"?" · "+(N.is_daytime===!1?d.labels.night:d.labels.day):"")+" · "+d.conditionName(N.condition));let D={precipitation_probability:{icon:"water-outline",unit:"%",name:d.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:d.weather?.attributes?.precipitation_unit||"",name:d.labels.precipitation,precision:1},wind_speed:{icon:"weather-windy",unit:d.weather?.attributes?.wind_speed_unit||"",name:d.labels.wind_speed}};for(let[V,Y]of Object.entries(D)){let ie=d.detailNodes[V];if(!ie){let Ae=I("span","sw-detail-metric"),Fe=I("ha-icon"),x=I("span");R(Fe,"icon","mdi:"+Y.icon),R(Fe,"aria-hidden","true"),Ae.append(Fe,x),k.appendChild(Ae),ie=d.detailNodes[V]={el:Ae,value:x}}let ve=F(N[V]);ie.el.hidden=ve===null,X(ie.value,d.format(ve,Y.precision)+(ve===null||!Y.unit?"":" "+Y.unit)),R(ie.el,"aria-label",Y.name+" · "+ie.value.textContent),R(ie.el,"title",Y.name)}}},d}function Br(e){sn.get(e)?.dispose(),sn.delete(e)}function Vr(e,t,n){let i=sn.get(e),r=!i;i||(i=is(e),sn.set(e,i));let a=i.layout,o=i.options?.show_clock;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,F(i.options.count)??(i.layout==="strip"?3:6)))),i.precision=Math.floor(Math.max(0,Math.min(1,F(i.options.precision)??0)));let s=wt(n),l=n.locale?.number_format,u=n.config?.time_zone||"UTC",c=[s,l,u,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=s,i.numberFormat=l,i.timeZone=u;let p=s.toLowerCase().startsWith("fr");(!i.labels||i.french!==p)&&(i.french=p,i.labels=p?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let h=i.options.entity||t.entity,f=n.connection;(i.entity!==h||i.connection!==f)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=h,i.connection=f,i.period=null,f?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[h];let b=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,y])=>b&y).map(([y])=>y),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),an(i,n,t),(r||a!==i.layout||o!==t.show_clock)&&i.scheduleClock()}var Hr=`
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

`;var ln=new WeakMap;function rs(e,t){let n=F(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function Ur(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let r of e){let a=F(r.lu??r.lc),o=a===null?Date.parse(r.last_updated||r.last_changed):a*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:t(r.s??r.state)}))}return i?n:n.sort((r,a)=>r.time-a.time)}function as(e,t,n,{directionEntity:i,speedEntity:r,offset:a=0,speedFactor:o=null,calmThreshold:s=0}){let l=Ur(e?.[i],k=>rs(k,a)),u=r?Ur(e?.[r],F):[],c=Array(16).fill(0),p=Array.from({length:16},()=>Array(4).fill(0)),h=Array(16).fill(0),f=Array(16).fill(null),b=0,y=0,m=t,v=null,_=null,S=0,z=0;for(;m<n;){for(;b<l.length&&l[b].time<=m;)v=l[b++].value;for(;y<u.length&&u[y].time<=m;)_=u[y++].value;let k=Math.min(n,l[b]?.time??n,u[y]?.time??n),j=k-m;if(!r||_!==null&&_>=0){if(r&&_<=s)S+=j;else if(v!==null){let d=Math.round(v/22.5)%16;if(c[d]+=j,z+=j,r&&j>0&&(h[d]+=_*j,f[d]=Math.max(f[d]??_,_),o!==null)){let P=_*o;p[d][P<5?0:P<10?1:P<20?2:3]+=j}}}m=k}let M=z?c.indexOf(Math.max(...c)):null;return{bins:c,speedBins:p,speedTotals:h,speedMaxima:f,wind:z,calm:S,covered:z+S,dominant:M,start:t,end:n}}function os(e){let t=rn(e,Hr),n=I("div","swr-card"),i=I("div","swr-toolbar"),r=I("div","swr-tabs");R(r,"role","group"),i.append(r);let a=I("div","swr-chart"),o=I("svg","swr-svg",!0);R(o,"viewBox","0 0 320 320"),R(o,"role","group");for(let w of[39,79,118]){let C=I("circle","swr-grid",!0);R(C,"cx",160),R(C,"cy",160),R(C,"r",w),o.append(C)}let s=I("path","swr-grid",!0);R(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(w,C)=>{let E=I("path","swr-band swr-band-"+C,!0);return R(E,"aria-hidden",!0),o.append(E),E})),u=Array.from({length:16},()=>{let w=I("path","swr-sector",!0);return R(w,"role","button"),o.append(w),w}),c=[[160,22],[298,160],[160,298],[22,160]].map(([w,C])=>{let E=I("text","swr-cardinal",!0);return R(E,"x",w),R(E,"y",C),o.append(E),E}),p=I("div","swr-tooltip");R(p,"role","status"),p.hidden=!0,a.append(o,p);let h=I("div","swr-legend");R(h,"role","img");let f=["< 5","5–10","10–20","≥ 20"].map((w,C)=>{let E=I("div","swr-legend-item"),O=I("span","swr-swatch swr-band-"+C),U=I("span");return R(O,"aria-hidden",!0),X(U,w),E.append(O,U),h.append(E),U}),b=I("div","swr-legend-unit");X(b,"km/h"),h.append(b);let y=I("div","swr-status");R(y,"role","status");let m=I("div","swr-footer"),v=I("div"),_=I("div","swr-frequency"),S=I("div","swr-calm"),z=I("div","swr-label"),M=I("div","swr-value");v.append(z,M);let k=I("div","swr-label"),j=I("div","swr-value");_.append(k,j);let d=I("div","swr-label"),P=I("div","swr-value");S.append(d,P),m.append(v,_,S),n.append(i,a,h,y,m),t.append(n);let g={host:t,canvas:n,toolbar:i,tabs:r,chart:a,svg:o,sectors:u,bands:l,cardinals:c,tooltip:p,legend:h,legendLabels:f,status:y,footer:m,dominantLabel:z,dominantValue:M,frequencyLabel:k,frequencyValue:j,calm:S,calmLabel:d,calmValue:P,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};g.clearTimer=()=>{clearTimeout(g.timer),g.timer=null},g.active=()=>!g.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let L=g.active();return g.resize=new ResizeObserver(()=>{let w=g.active();L!==w&&(L=w,w?g.load():g.clearTimer())}),g.resize.observe(t),g.schedule=()=>{if(g.clearTimer(),g.active()&&g.directionEntity&&typeof g.hass.callWS=="function"){let w=g.cache.get(g.period),C=g.retryAt||(w?.loadedAt||Date.now())+g.refresh*1e3,E=g.inFlight?g.refresh*1e3:Math.max(1e3,C-Date.now());g.timer=setTimeout(()=>{g.active()&&g.load()},E)}},g.dispose=()=>{g.disposed=!0,g.generation++,g.clearTimer(),g.cache.clear(),g.resize.disconnect(),g.connection?.removeEventListener?.("ready",g.retryHistory),document.removeEventListener("visibilitychange",g.visibility),t.remove()},g.retryHistory=()=>{g.phase!=="error"||g.disposed||(g.retryAt=0,g.load())},g.visibility=()=>{document.hidden?g.clearTimer():g.active()&&g.load()},document.addEventListener("visibilitychange",g.visibility),n.addEventListener("click",w=>{w.stopPropagation()}),a.addEventListener("click",w=>{u.includes(w.target)||(g.selected=null,g.hovered=null,g.render())}),u.forEach((w,C)=>{let E=()=>{g.hovered=null,g.selected=g.selected===C?null:C,g.render()};w.addEventListener("pointerenter",O=>{O.pointerType!=="touch"&&(g.hovered=C,g.render())}),w.addEventListener("pointerleave",()=>{g.hovered=null,g.render()}),w.addEventListener("click",O=>{O.stopPropagation(),E()}),w.addEventListener("keydown",O=>{O.key==="Enter"||O.key===" "?(O.preventDefault(),O.stopPropagation(),E()):O.key==="Escape"&&(g.selected=null,g.hovered=null,g.render())})}),g.load=async()=>{if(g.clearTimer(),!g.active())return;if(!g.directionEntity||typeof g.hass.callWS!="function"){g.phase="configuration",g.render();return}let w=g.period,C=g.cache.get(w);if(C&&Date.now()-C.loadedAt<g.refresh*1e3){g.phase="ready",g.render(),g.schedule();return}if(g.retryAt>Date.now()){g.render(),g.schedule();return}if(g.inFlight){g.schedule();return}let E=++g.generation,O=Date.now(),U=O-w*36e5;g.inFlight=!0,g.phase=C?"ready":"loading",g.render();try{let Q=await g.hass.callWS({type:"history/history_during_period",start_time:new Date(U).toISOString(),end_time:new Date(O).toISOString(),entity_ids:[...new Set([g.directionEntity,g.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(g.disposed||E!==g.generation)return;g.cache.set(w,{data:as(Q,U,O,g),loadedAt:Date.now()}),g.retryAt=0,g.phase="ready"}catch{if(g.disposed||E!==g.generation)return;g.phase="error",g.retryAt=Date.now()+g.refresh*1e3}finally{!g.disposed&&E===g.generation&&(g.inFlight=!1,g.render(),g.schedule())}},g.format=w=>g.number.format(w),g.duration=(w,C=!1)=>{let E=Math.round(w/6e4);return E<60?g.format(E)+" min":g.format(Math.floor(E/60))+" h"+(E%60?" "+(C?g.format(E%60).padStart(2,g.format(0)):g.format(E%60)+" min"):"")},g.sectorPath=(w,C,E=6)=>{let O=($,H)=>{let J=(H-90)*Math.PI/180;return[160+$*Math.cos(J),160+$*Math.sin(J)].map(G=>G.toFixed(2)).join(" ")},U=w*22.5-9.5,Q=w*22.5+9.5;return"M "+O(E,U)+" L "+O(C,U)+" A "+C.toFixed(2)+" "+C.toFixed(2)+" 0 0 1 "+O(C,Q)+" L "+O(E,Q)+" A "+E.toFixed(2)+" "+E.toFixed(2)+" 0 0 0 "+O(E,U)+" Z"},g.render=()=>{if(g.disposed)return;let w=[g.phase,g.period,g.cache.get(g.period)?.loadedAt,g.selected,g.hovered,g.formatKey,g.inFlight,g.showPeriodButtons].join("|");if(g.renderKey===w)return;g.renderKey=w,i.hidden=!g.showPeriodButtons,X(z,g.labels.dominant),X(k,g.labels.frequency),X(d,g.labels.calmShort),S.hidden=!g.speedEntity,R(m,"data-has-calm",!!g.speedEntity),R(r,"aria-label",g.labels.period),R(o,"aria-label",g.labels.rose),[1,24,168].forEach(($,H)=>{let J=g.tabNodes[H];J||(J=I("button","swr-tab"),J.type="button",r.append(J),g.tabNodes[H]=J,J.addEventListener("click",G=>{G.stopPropagation(),g.period!==$&&(g.period=$,g.selected=null,g.hovered=null,g.generation++,g.inFlight=!1,g.retryAt=0,g.load())})),X(J,g.labels.tabs[H]),R(J,"aria-pressed",g.period===$)}),c.forEach(($,H)=>X($,g.labels.cardinals[H]));let C=g.cache.get(g.period),E=C?.data,O=g.phase==="ready"&&E?.wind>0;a.hidden=!O,y.hidden=O,p.hidden=!0;let U=O&&g.speedEntity&&g.speedFactor!==null;if(h.hidden=!U,R(o,"data-speed-bands",!!U),R(h,"aria-label",g.labels.speedBands),R(n,"aria-busy",!!g.inFlight),X(y,g.phase==="ready"?E?.calm>0?g.labels.calm:g.labels.empty:g.labels[g.phase]||g.labels.loading),X(M,O?g.labels.directions[E.dominant]:g.phase==="ready"&&E?.calm>0?g.labels.calmShort:"—"),X(j,O?g.format(E.bins[E.dominant]/E.wind*100)+" %":"—"),X(P,g.speedEntity&&g.phase==="ready"&&E?.covered>0?g.duration(E.calm,!0):"—"),R(m,"title",E&&g.phase==="ready"?g.labels.coverage+" "+g.duration(E.covered)+" / "+g.duration(E.end-E.start)+(g.speedEntity?" · "+g.labels.calmShort+" "+(E.covered>0?g.duration(E.calm):"—"):""):""),R(m,"aria-description",m.getAttribute("title")),!O)return;let Q=g.formatKey+"|"+g.speedUnit+"|"+!!U;if(g.chartData!==E||g.chartKey!==Q){g.chartData=E,g.chartKey=Q;let $=Math.max(...E.bins);g.sectorDetails=u.map((H,J)=>{let G=E.bins[J],he=G/E.wind*100,xe=g.labels.directions[J]+" · "+g.format(he)+" %",Se=g.speedEntity&&G?`
`+g.labels.mean+" : "+g.format(E.speedTotals[J]/G)+(g.speedUnit?" "+g.speedUnit:"")+`
`+g.labels.maximum+" : "+g.format(E.speedMaxima[J])+(g.speedUnit?" "+g.speedUnit:""):"",ue=xe+" · "+g.duration(G)+Se,Ne=0,De=Oe=>Math.sqrt(36+13888*Oe/$);return l[J].forEach((Oe,N)=>{let D=U?E.speedBins[J][N]:0;R(Oe,"d",D?g.sectorPath(J,De(Ne+D),De(Ne)):""),Ne+=D}),R(H,"d",G?g.sectorPath(J,Math.sqrt(36+13888*G/$)):""),R(H,"tabindex",G?0:-1),R(H,"aria-hidden",!G),R(H,"aria-label",ue),Se?xe+`
`+g.labels.duration+" : "+g.duration(G)+Se:ue})}u.forEach(($,H)=>{R($,"aria-pressed",g.selected===H),(g.hovered??g.selected)===H&&E.bins[H]&&(X(p,g.sectorDetails[H]),p.hidden=!1)})},g}function $r(e){ln.get(e)?.dispose(),ln.delete(e)}function Kr(e,t,n){let i=ln.get(e);i||(i=os(e),ln.set(e,i)),i.hass=n;let r=t,a=r.direction_entity||t.entity,o=r.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,u=F(r.direction_offset)??0,c=Math.max(0,F(r.calm_threshold)??0),p=Math.max(60,F(r.refresh_interval)??300),h=[1,24,168].includes(Number(r.hours))?Number(r.hours):24,f=r.show_period_buttons!==!1,b=[a,o,s,u,c].join("|"),y=i.connection!==n.connection;y&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==b||y)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=b,i.connection=n.connection,i.loadKey=null),i.directionEntity=a,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.offset=u,i.calmThreshold=c,i.refresh=p,(!i.period||i.defaultPeriod!==h||!f&&i.period!==h)&&(i.period=h,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=h,i.showPeriodButtons=f;let m=wt(n),v=m.toLowerCase().startsWith("fr"),_=n.locale?.number_format,S=m+"|"+_;i.formatKey!==S&&(i.number=on(n,{maximumFractionDigits:1}),i.formatKey=S),(!i.labels||i.french!==v)&&(i.french=v,i.labels=v?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"});let z=r.color;if(i.colorInput!==z){i.colorInput=z;let k=Z(z,null);k?i.canvas.style.setProperty("--swr-accent",k):i.canvas.style.removeProperty("--swr-accent")}let M=b+"|"+h+"|"+p;i.active()?i.loadKey!==M||!i.timer&&!i.inFlight?(i.loadKey=M,i.load()):i.render():i.clearTimer(),an(i,n,t)}var ss={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},_t=new Map,kt=(e,t,n)=>Math.min(n,Math.max(t,e));function St(e,t,n){let i=Math.floor(kt(F(n)??0,0,6)),r=e.locale?.number_format,a=r==="system"?void 0:ss[r]??e.locale?.language??e.language,o=JSON.stringify([a,r,i]);return _t.has(o)||(_t.size>=48&&_t.clear(),_t.set(o,new Intl.NumberFormat(a,{useGrouping:r!=="none",minimumFractionDigits:i,maximumFractionDigits:i}))),_t.get(o).format(Object.is(t,-0)?0:t)}var Jr=`:host {display:block; min-width:0}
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
`,Zr=`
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
`;var cn=[1,2,3,4,5,6];function ee(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function At(e,t){e.textContent!==t&&(e.textContent=t)}function se(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&ee(i,"class",t),i}function Gr(e){let t=se("style");t.textContent=Jr;let n=se("ha-card"),i=se("div","sf-canvas");ee(i,"role","group");let r=se("svg","sf-wires",!0);ee(r,"aria-hidden",!0),i.append(r),n.append(i),e.replaceChildren(t,n);let a={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o=c=>{c.key==="Tab"&&ee(i,"data-sf-keyboard","")},s=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",o,!0),document.addEventListener("pointerdown",s,!0),a.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let l=c=>{let p=(c.animation?.currentTime??0)%1e3/1e3;return c.motionDirection<0?1-p:p},u=(c,p)=>{c.animation.currentTime=Math.min((c.motionDirection<0?1-p:p)*1e3,999.9999)};a.updateMotion=c=>{if(!c.direction||c.hidden||!c.length||!c.speed){c.particles.forEach(m=>{ee(m.flow,"display","none"),a.motionPreference?.matches?(m.animation?.cancel(),m.animation=null):m.animation&&m.animation.playState!=="paused"&&m.animation.pause()});return}let p=Math.min(c.demand,Math.max(1,Math.floor(c.length/14))),h=c.count!==p||c.spacedLength!==c.length,f=c.particles[0]?.animation?l(c.particles[0]):0;for(;c.particles.length<p;){let m=se("g","sf-flow",!0),v=se("path","sf-arrow",!0);ee(v,"d","M-3 -3 L0 0 L-3 3"),m.appendChild(v),m.style.setProperty("offset-path",c.motion),c.group.appendChild(m),c.particles.push({flow:m})}let b=c.direction<0?"reverse":"normal",y=c.speed/c.length;c.particles.forEach((m,v)=>{if(ee(m.flow,"display",v<p?"inline":"none"),a.motionPreference?.matches){m.animation?.cancel(),m.animation=null;let S=(v+.5)/p*100+"%";m.flow.style.getPropertyValue("offset-distance")!==S&&m.flow.style.setProperty("offset-distance",S);return}if(v>=p){m.animation&&m.animation.playState!=="paused"&&m.animation.pause();return}m.flow.style.getPropertyValue("offset-distance")!=="0%"&&m.flow.style.setProperty("offset-distance","0%");let _=h||!m.animation?(f+v/p)%1:l(m);m.animation?(m.motionDirection!==c.direction||h)&&(m.motionDirection!==c.direction&&m.animation.effect.updateTiming({direction:b}),m.motionDirection=c.direction,u(m,_)):(m.animation=m.flow.animate([{offsetDistance:"0%"},{offsetDistance:"100%"}],{duration:1e3,iterations:1/0,easing:"linear",direction:b}),m.motionDirection=c.direction,m.rate=null,u(m,_)),m.rate!==y&&(m.animation.updatePlaybackRate(y),m.rate=y),m.animation.playState==="paused"&&m.animation.play()}),c.count=p,c.spacedLength=c.length},a.motionChanged=()=>Object.values(a.edges).forEach(a.updateMotion),a.motionPreference?.addEventListener("change",a.motionChanged),a.fitValues=c=>{typeof requestAnimationFrame=="function"&&((c===void 0?cn:[c]).forEach(p=>a.fitTargets.add(p)),a.fitFrame===void 0&&(a.fitFrame=requestAnimationFrame(()=>{delete a.fitFrame;let p=[...a.fitTargets].filter(b=>!a.nodes[b].el.hidden),h=p.map(b=>a.nodes[b]);a.fitTargets.clear(),h.forEach(b=>{b.number.style.fontSize=""});let f=h.map(b=>{let y=b.number.getBoundingClientRect().width,m=b.value.parentElement.getBoundingClientRect().width-b.unit.getBoundingClientRect().width-2;return y>m&&m>0?parseFloat(getComputedStyle(b.value).fontSize)*m/y:null});h.forEach((b,y)=>{f[y]!==null&&(b.number.style.fontSize=f[y]+"px")}),a.updateLeftConnections(p)})))},a.updateLeftConnections=(c=[1,2,3])=>{if(!a.center)return;let p=c.filter(m=>[1,2,3].includes(m)&&!a.edges[m].hidden&&(m===2||i.classList.contains("sf-narrow")));if(!p.length)return;let{x:h,y:f}=a.center,b=i.getBoundingClientRect().left;p.map(m=>{let v=a.nodes[m],_=m===2?f:a.center[m],S=(v.unit.textContent?v.unit:v.number).getBoundingClientRect().right,z=Math.min(h-10,S-b+12);return[m,m===2?[[z,f],[h,f]]:[[z,_],[h,_],[h,f]]]}).forEach(([m,v])=>a.route(m,v))},a.draw=()=>{let c=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",c);let p=i.getBoundingClientRect();if(!p.width||!p.height)return;let h=p.width-(c?8:0);i.classList.toggle("sf-narrow",h<460),i.classList.toggle("sf-small",h<352);let f=M=>{let k=a.nodes[M].el.getBoundingClientRect();return{left:k.left-p.left,right:k.right-p.left,top:k.top-p.top,bottom:k.bottom-p.top,cx:(k.left+k.right)/2-p.left,cy:(k.top+k.bottom)/2-p.top}},b=f(1),y=f(3),m=f(5),v=p.width/2,_=p.height*a.middlePosition/100;a.center={x:v,y:_,1:b.cy,3:y.cy},ee(r,"viewBox","0 0 "+p.width+" "+p.height);let S=a.route=(M,k)=>{let j=a.edges[M],d=k.map((C,E)=>(E?"L":"M")+C.join(" ")).join(" ");if(j.line.getAttribute("d")===d)return;let P=j.length&&j.points?.length===k.length&&j.points.slice(1).every((C,E)=>C[0]===k[E+1][0]&&C[1]===k[E+1][1]),g=j.particles[0],L=P&&g?.animation?(1-l(g))*j.length:null;ee(j.line,"d",d);let w='path("'+d+'")';j.motion=w,j.particles.forEach(C=>C.flow.style.setProperty("offset-path",w)),j.length=k.slice(1).reduce((C,E,O)=>C+Math.hypot(E[0]-k[O][0],E[1]-k[O][1]),0),j.points=k,j.start=k[0][0],L!==null&&j.length&&u(g,Math.max(0,Math.min(1,1-L/j.length))),a.updateMotion(j)},z=i.classList.contains("sf-narrow");!a.edges[1].hidden&&!z&&S(1,[[v,b.bottom],[v,_]]),a.updateLeftConnections(),a.edges[5].hidden||S(5,[[v,_],[m.left,_]]),!a.edges[3].hidden&&!z&&S(3,[[v,y.top],[v,_]]);for(let M of[4,6]){if(a.edges[M].hidden)continue;let k=f(M);if(M===4){let j=a.nodes[M],d=Math.max(0,j.label.getBoundingClientRect().top-p.top-k.top),P=Math.max(j.number.getBoundingClientRect().bottom,j.unit.textContent.trim()?j.unit.getBoundingClientRect().bottom:-1/0,j.secondary.textContent.trim()?j.secondary.getBoundingClientRect().bottom:-1/0)-p.top,g=Math.max(0,k.bottom-P-d);S(M,[[k.cx,k.bottom-g],[k.cx,m.top-g]])}else S(M,[[k.cx,k.top],[k.cx,m.bottom]])}a.fitValues(),ee(a.junction,"cx",v),ee(a.junction,"cy",_)};for(let c of cn){let p=se("div","sf-node sf-slot-"+c),h=se("span","sf-icon"),f=se("ha-icon");f.setAttribute("aria-hidden","true"),h.appendChild(f),h.appendChild(se("ha-ripple"));let b=se("span","sf-content"),y=se("span","sf-label"),m=se("span","sf-value"),v=se("span"),_=se("span","sf-unit");m.append(v,_);let S=se("span","sf-secondary");for(let k of[p,m,S])k.dataset.pinIndex=String(c);b.append(y,m,S),p.append(h,b),i.appendChild(p),a.nodes[c]={el:p,icon:f,label:y,value:m,number:v,unit:_,secondary:S,iconBox:h};let z=se("path","sf-line",!0),M=se("g","sf-edge",!0);M.appendChild(z),r.appendChild(M),a.edges[c]={group:M,line:z,particles:[]}}return a.junction=se("circle","sf-junction",!0),ee(a.junction,"r",3),r.appendChild(a.junction),typeof ResizeObserver=="function"&&(a.observer=new ResizeObserver(a.draw),a.observer.observe(i)),a.dispose=()=>{a.observer?.disconnect(),a.fitFrame!==void 0&&cancelAnimationFrame(a.fitFrame),a.motionPreference?.removeEventListener("change",a.motionChanged),document.removeEventListener("keydown",o,!0),document.removeEventListener("pointerdown",s,!0),Object.values(a.edges).forEach(c=>c.particles.forEach(p=>p.animation?.cancel()))},a}var dn=new WeakMap,ls=["imports","solar","discharges","exports","charges"],cs=["#4F91C5","#D29A36","#246B50"],ds=/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/;function us(e){let t={};for(let i of ls){let r=e[i]??[];if(!Array.isArray(r)||r.some(a=>typeof a!="string"||a.length>200||!ds.test(a)))return null;t[i]=[...new Set(r)]}let n=Object.values(t).flat();return!n.length||n.length>16||new Set(n).size!==n.length?null:{groups:t,ids:n}}function ps(e,t){if(!e||!t||e.ids.some(c=>!Number.isFinite(t.get(c))||t.get(c)<0))return null;let n=c=>e.groups[c].reduce((p,h)=>p+t.get(h),0),i=n("imports"),r=n("discharges"),a=i+n("solar")+r-n("exports")-n("charges");if(!(a>0)||!Number.isFinite(a))return null;let o=Math.min(i,a),s=Math.max(0,a-o),l=Math.min(r,s),u=Math.max(0,s-l);return{total:a,values:[o,u,l],selfSufficiency:100*s/a}}function ms(e){let t=A("style");t.textContent=Zr;let n=A("ha-card"),i=A("div","seb-bar"),r=A("div","seb-tooltip"),a=A("span","seb-empty");i.setAttribute("role","group"),r.setAttribute("role","tooltip"),r.id="seb-tooltip",a.textContent="—";let o=A("span","seb-alert");n.append(i,r,a,o),e.replaceChildren(t,n);let s={card:n,bar:i,tooltip:r,empty:a,alert:o,buttons:[],active:null,timer:null},l=()=>{r.hidden=!0,s.active=null};s.show=p=>{let h=s.buttons[p];if(!s.balance||h.hidden)return l();s.active=p,r.textContent=h.getAttribute("aria-label"),r.hidden=!1};for(let p=0;p<3;p++){let h=A("button","seb-segment"),f=A("span","seb-label");h.setAttribute("aria-describedby",r.id),h.append(f),i.append(h),h.addEventListener("pointerenter",b=>{b.pointerType!=="touch"&&s.show(p)}),h.addEventListener("pointerleave",b=>{b.pointerType!=="touch"&&e.activeElement!==h&&l()}),h.addEventListener("focus",()=>s.show(p)),h.addEventListener("blur",l),h.addEventListener("click",b=>{b.stopPropagation(),s.show(p)}),s.buttons.push(h)}let u=p=>{p.composedPath().includes(n)||l()},c=()=>{clearTimeout(s.timer),document.hidden||un(s)};return document.addEventListener("pointerdown",u),document.addEventListener("visibilitychange",c),n.addEventListener("keydown",p=>{p.key==="Escape"&&l()}),s.dispose=()=>{s.disposed=!0,clearTimeout(s.timer),document.removeEventListener("pointerdown",u),document.removeEventListener("visibilitychange",c)},l(),s}function Xr(e){let{hass:t,config:n,balance:i}=e,r=(t.locale?.language||t.language||"").startsWith("fr"),a=r?["Réseau","Solaire","Batterie"]:["Grid","Solar","Battery"];if(e.bar.setAttribute("aria-label",n.name||(r?"Répartition de la consommation maison":"House energy balance")),e.empty.hidden=!!i,e.bar.hidden=!i,!i){e.tooltip.hidden=!0,e.active=null;return}for(let[o,s]of i.values.entries()){let l=St(t,100*s/i.total,1)+" %",u=n.segments?.[o]||{},c=e.buttons[o];c.hidden=s<=0,c.style.flexGrow=String(100*s/i.total),c.style.setProperty("--seb-color",u.color||cs[o]),c.setAttribute("aria-label",(u.name||a[o])+" · "+St(t,s,1)+" "+(n.unit||"kWh")+" · "+l),c.firstElementChild.textContent=l}e.active!==null&&e.show(e.active)}function un(e){clearTimeout(e.timer);let{hass:t,sources:n,config:i}=e,r=i.time_zone||t.config?.time_zone||"UTC",a=Date.now(),o;try{o=je(a,r)}catch{o=null}let s=JSON.stringify([n?.groups,r,o,t.user?.id]),l=t.connection||t;if((e.key!==s||e.connection!==l)&&Object.assign(e,{key:s,connection:l,request:null,balance:null}),Xr(e),!n||o===null||document.hidden||typeof t.callWS!="function")return;let u=en(t,n.ids,r,a);e.request!==u&&(e.request=u,u.then(c=>{if(!(e.disposed||e.request!==u||e.key!==s)){if(je(Date.now(),r)!==o)return un(e);e.balance=ps(n,c),Xr(e)}})),e.timer=setTimeout(()=>un(e),6e4-a%6e4+10)}function ii(e,t,n){let i=dn.get(e);(!i||i.card.parentNode!==e)&&(ri(e),i=ms(e),dn.set(e,i)),i.config=t,i.hass=n,i.sources=us(t);let r=[...new Set([t.entity,...i.sources?.ids??[],...Object.keys(t.alert_manager?.entities||{})].filter(Boolean))],a=oe(n,t,r);i.alert.replaceChildren(...a?[a]:[]),ge(i.card,n,t,r),un(i)}function ri(e){dn.get(e)?.dispose(),dn.delete(e)}var pn=new WeakMap,ea=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function fs(e,t){if(typeof e!="string")return;if(ea.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function Yr(e,t,n,i,r){let a=n[i],o=fs(a,r),s=o&&e.states?.[o],l=typeof a=="string"&&ea.test(a.trim()),u=t[i+"_unit"],c,p="";if(l){let h=F(s?.state),f=h===null?null:F(h*(F(t[i+"_scale"])??1));if(f!==null){let b=t[i+"_precision"]??e.entities?.[o]?.display_precision??s.attributes?.suggested_display_precision??s.attributes?.display_precision;c=St(e,f,b),p=String(u??s.attributes?.unit_of_measurement??"")}else{let b=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),y=(e.locale?.language||e.language||"").startsWith("fr");c=b?i==="primary"?"—":y?"Indisponible":"Unavailable":s.state}}else{let h=t[i];c=String((h&&typeof h=="object"?h.text:h)??"").trim(),c?p=String(u??""):i==="primary"&&(c="—")}return{entity:o,state:s,direct:l,value:c,unit:p}}function hs(e,t,n,i,r){let a=t.flow_entity?e.states?.[t.flow_entity]:i.direct?i.state:void 0,o=F(a?.state),s=F(t.flow_scale)??(t.flow_entity?1:F(t.primary_scale)??1),l=o===null?null:F(o*s*(t.invert_flow===!0?-1:1)),u=String(t.flow_unit??(t.flow_entity?a?.attributes?.unit_of_measurement:t.primary_unit??i.state?.attributes?.unit_of_measurement)??"").trim(),c=Math.max(0,F(t.deadband??n.deadband)??0),p=t.animate===!1||l===null||Math.abs(l)<=c?0:Math.sign(l),h=(_,S)=>F(t.animation?.[_])??F(n.animation?.[_])??S,f=kt(Math.floor(h("max_arrows",5)),1,12),b=Math.max(1,h("reference",1e4)),y=u==="kW"?1e3:u==="MW"?1e6:1,m=1+(f-1)*Math.min(1,Math.abs(l??0)*y/b),v=r===void 0||Math.abs(m-r)>.6?Math.round(m):r;return{direction:p,demand:kt(v,1,f),speed:Math.max(1,h("speed",24))}}function ai(e,t,n,i,r,a){let o=i?{action:"more-info"}:{action:"none"},s={tap_action:r[a+"tap_action"]??o,hold_action:r[a+"hold_action"]??o,double_tap_action:r[a+"double_tap_action"]??{action:"none"}};te(e,t,n,i,s);let l=Object.values(s).some(u=>(u?.action??u)!=="none");return ee(e,"aria-disabled",!l),ee(e,"tabindex",(s.tap_action.action??s.tap_action)==="none"?-1:0),l}function Qr(e,t,n,i){let r=n.alert_manager?.show_badge===!1?null:Pt(t,n,i),a=r?JSON.stringify([r.id,r.state,r.icon,r.color,r.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==a&&(e.badgeKey=a,e.badge?.remove(),e.badge=r&&oe(t,n,i),e.badge&&e.iconBox.append(e.badge))}function ta(e,t,n,i=t){let r=pn.get(e);(!r||r.host.parentNode!==e)&&(mn(e),r=Gr(e),pn.set(e,r));let a=r.hass,o=r.config===t&&r.original===i&&a&&a.language===n.language&&a.locale===n.locale&&a.entities===n.entities&&a.user===n.user&&a.connection===n.connection;r.config=t,r.original=i,r.hass=n;let s=t.slots||{},l=y=>!!(s[y]&&s[y].enabled!==!1),u=(n.locale?.language||n.language||"").startsWith("fr"),c=l(1)||l(4),p=l(3)||l(6),h=c===p?50:c?75:25,f=kt(F(t.height)??310,280,600),b=!r.drawn||h!==r.middlePosition||f!==r.height;r.middlePosition=h,r.height=f,r.host.style.setProperty("--sf-full-height",f+"px"),ee(r.host,"data-sf-rows",1+Number(c)+Number(p)),r.canvas.style.setProperty("--sf-middle-position",h+"%"),ee(r.canvas,"aria-label",t.name||(u?"Flux":"Flows"));for(let y of cn){let m=r.nodes[y],v=r.edges[y],_=s[y]||{},S=i.slots?.[y]||_,z=!l(y),M=z||[4,6].includes(y)&&!l(5);if((m.el.hidden!==z||v.hidden!==M)&&(b=!0),m.el.hidden=z,v.hidden=M,ee(v.group,"display",M?"none":"inline"),z){v.wasHidden=!0,r.updateMotion(v);continue}if(o&&m.sourceIds&&m.sourceIds.every((U,Q)=>n.states?.[U]===m.sourceStates[Q])){Qr(m,n,t,m.sourceIds);continue}let k=Yr(n,_,S,"primary",t.entity),j=Yr(n,_,S,"secondary",t.entity),d=j.value+(j.unit?" "+j.unit:""),P=String(_.name??k.state?.attributes?.friendly_name??(u?"Emplacement ":"Slot ")+y),g=Z(_.color,"var(--secondary-text-color, #676767)"),L=_.icon||k.state?.attributes?.icon||"mdi:flash",w=hs(n,_,t,k,v.demand),C=v.wasHidden!==M||v.direction!==w.direction||v.speed!==w.speed||v.demand!==w.demand;Object.assign(v,w,{wasHidden:M}),m.el.style.getPropertyValue("--sf-color")!==g&&(m.el.style.setProperty("--sf-color",g),v.group.style.setProperty("--sf-color",g)),(m.number.textContent!==k.value||m.unit.textContent!==(k.unit?" "+k.unit:""))&&r.fitValues(y),y===4&&m.secondary.textContent!==d&&(b=!0),At(m.label,P),At(m.number,k.value),At(m.unit,k.unit?" "+k.unit:""),At(m.secondary,d),ee(m.secondary,"title",d),ee(m.icon,"icon",L),ee(v.group,"data-direction",w.direction),C&&r.updateMotion(v);let E=[...new Set([k.entity,j.entity,_.flow_entity].filter(Boolean))];m.sourceIds=E,m.sourceStates=E.map(U=>n.states?.[U]),Qr(m,n,t,E),ee(m.el,"aria-label",[P,k.value+(k.unit?" "+k.unit:""),d].filter(Boolean).join(" · ")),ee(m.value,"aria-label",(u?"Ouvrir les détails":"Show details")+" · "+P),ai(m.el,n,e.host,k.entity,_,""),ai(m.value,n,e.host,k.entity,_,"primary_");let O=ai(m.secondary,n,e.host,j.entity,_,"secondary_");m.secondary.classList.toggle("sf-detail",!!d&&O),d||ee(m.secondary,"tabindex",-1)}ge(r.host,n,t,ae(i)),ee(r.junction,"display",[1,2,3,5].some(l)?"inline":"none"),b&&r.draw(),r.drawn=!0}function mn(e){pn.get(e)?.dispose(),pn.delete(e),ri(e)}var Ct=new Map;function zt(e,t){let n=JSON.stringify([e,t]);return Ct.has(n)||(Ct.size>=32&&Ct.clear(),Ct.set(n,new Intl.DateTimeFormat(e,t))),Ct.get(n)}function na(e,t){let n=zt("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});return Object.fromEntries(n.formatToParts(e).filter(i=>i.type!=="literal").map(i=>[i.type,Number(i.value)]))}function fn(e,t,n){return je(e,n,t)}var hn=(e,t)=>zt("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}).format(e),Et=new Map;function ia(e,t){let n=hn(e,t),i=t+";"+n;return Et.has(i)||(Et.size>=8&&Et.clear(),Et.set(i,{today:n,tomorrow:hn(fn(e,1,t),t),cutoff:fn(e,0,t),first:fn(e,-7,t),last:fn(e,366,t)})),Et.get(i)}var Ye=e=>["true","yes","on","1"].includes(String(e).trim().toLowerCase());function gs(e){if(!Array.isArray(e))throw Error("Invalid calendar response");let t=n=>Date.parse(typeof n=="string"?n:n?.dateTime);return e.map(n=>{let i=t(n.start),r=t(n.end);return{start:i,end:r,station:String(n.summary??"").trim().toLowerCase(),seconds:Math.round((r-i)/1e3),manual:["manual run","run once"].includes(String(n.description??"").trim().toLowerCase())}}).filter(n=>Number.isFinite(n.start)&&n.end>=n.start).sort((n,i)=>n.start-i.start)}var ra=new WeakMap;function aa(e,t){let n=e.connection??e,i=t.calendar||t.entity,r=t.logging_entity,a=t.logging_attribute||"logging_enabled",o=JSON.stringify([i,r,a]),s=ra.get(n);if(s||ra.set(n,s=new Map),s.has(o))return s.get(o);let l=new Set,u=new Map,c,p=0,h=!1,f=null,b,y,m=[],v={status:"loading",add(S){l.add(S),c??=setInterval(_,6e4)},remove(S){l.delete(S),!l.size&&(clearInterval(c),c=void 0,p++,s.get(o)===v&&s.delete(o))},read(S,z=Date.now()){let M=S.states?.[i];if(!M||["unavailable","unknown"].includes(M.state)){p++,h=!1,f=null,y=void 0,m=[],u.clear(),v.status=M?"unavailable":"missing";return}let k=S.config?.time_zone||"UTC",j=ia(z,k),d=Ye(S.states?.[r]?.attributes?.[a]),P=JSON.stringify([k,j.today,d]),g=z-f;if(b===P&&(h||f!==null&&g<(v.status==="error"?6e4:3e4)))return;let L=JSON.stringify([P,Object.keys(S.states).filter(E=>E===i||E.includes("opensprinkler")).sort().map(E=>[E,S.states[E]?.last_updated])]);if(v.status==="ready"&&y===L&&g<9e5)return;y=L,b=P,h=!0,f=z,v.status="loading";let w=++p,C=new URLSearchParams({start:new Date(j.first).toISOString(),end:new Date(j.last).toISOString()});Promise.resolve().then(()=>S.callApi("get","calendars/"+encodeURIComponent(i)+"?"+C)).then(E=>{w===p&&(m=gs(E),v.status="ready")}).catch(()=>{w===p&&(m=[],v.status="error")}).finally(()=>{w===p&&(h=!1,u.clear(),_())})},view(S,z,M,k){let j=[...new Set((Array.isArray(S)?S:[]).map(L=>String(L).trim().toLowerCase()).filter(Boolean))].sort(),d=ia(z,M),P=JSON.stringify([j,d.cutoff,k]);if(!u.has(P)){let L=m.filter(C=>j.includes(C.station)),w=k?L.filter(C=>C.start>=d.first&&C.end<=d.cutoff&&C.end-C.start>=6e4).reverse():[];u.size>=32&&u.clear(),u.set(P,{stationEvents:L,history:w})}let g=u.get(P);return{history:g.history,next:g.stationEvents.find(L=>L.start>=z),today:d.today,tomorrow:d.tomorrow}}};function _(){for(let S of[...l])S()}return s.set(o,v),v}function oa(e){let t=Math.floor(e/3600),n=[Math.floor(e/60)%60,e%60].map(i=>String(i).padStart(2,"0")).join(":");return t?String(t).padStart(2,"0")+":"+n:n}function oi(e,t,n,i){let r=na(e,n).year===na(t,n).year?{}:{year:"numeric"};return zt(i,{timeZone:n,day:"numeric",month:"short",...r}).format(e)}var Qe=new WeakMap,gn={action:"more-info"},la=Ot+`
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
`;function le(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function si(e){e.reader?.remove(e.refresh),e.reader=void 0}function Mt(e){let t=Qe.get(e);if(t){Qe.delete(e),si(t),t.delegated&&qt(e);for(let n of t.routeEvents??[])window.removeEventListener(n,t.refresh);$e(t,!0)}}function ca(e,t){let n=Qe.get(e);if(n&&n.kind===t)return n;Mt(e);let i=A("style");i.textContent=la;let r=A("ha-card","equipment "+t);return e.replaceChildren(i,r),n={kind:t,card:r,root:e},Qe.set(e,n),n}function da(e,t,n){let i=[...new Set([...ae(t),t.calendar,...[...Array.isArray(t.lights)?t.lights:[],...Array.isArray(t.scenes)?t.scenes:[]].map(a=>li(a).entity)].filter(Boolean))];e.badge??=A("span","badge-slot",e.card);let r=oe(n,t,i);e.badge.replaceChildren(...r?[r]:[]),ge(e.card,n,t,i)}function ua(e,t,n,i){let r=Qe.get(e);if(r?.kind!==i&&(Mt(e),r={kind:i,delegated:!0,root:e},Qe.set(e,r)),r.raw!==t){r.raw=t;let a=t.sub_buttons??t.sub_button,s=(Array.isArray(a)?a:[...a?.main??[],...a?.bottom??[]]).flatMap(l=>l?.buttons??[l]).map(li);i==="weekdays"&&s.forEach((l,u)=>{s[u]={...l,show_icon:l.show_icon??!!l.entity}}),i==="animation"&&!s.length&&t.entity?.startsWith("switch.")&&s.push({entity:t.entity,type:"switch"}),i==="animation"&&(r.animations=s.map(l=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(l.css_class)?l.css_class:null),s.forEach((l,u)=>{r.animations[u]&&(s[u]={...l,type:"switch",tap_action:l.tap_action??{action:"none"}})})),r.compact={...t,controls:"none",sub_buttons:s,show_icon:i==="weekdays"?!1:t.show_icon,show_state:i==="weekdays"?!1:t.show_state}}if(i==="animation"&&t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(r.compact.state=ma(n,t)),Dt(e,r.compact,n),(!r.style?.isConnected||r.style.parentNode!==e)&&(r.style=A("style","",e),r.style.textContent=la),e.querySelector("ha-card")?.classList.add(i),i==="weekdays")for(let a of e.querySelectorAll(".subs .sub[data-pin-index]")){let o=r.compact.sub_buttons[Number(a.dataset.pinIndex)-1],s=n.states?.[o?.entity??t.entity]?.state;s==="on"||s==="off"?a.setAttribute("aria-pressed",String(s==="on")):a.removeAttribute("aria-pressed")}r.animations&&r.animations.forEach((a,o)=>{if(!a)return;let s=e.querySelector('[data-pin-index="'+(o+1)+'"]');s&&(s.setAttribute("aria-checked",String(a==="hue-animation-stop")),s.disabled=a==="hue-animation-disabled")})}function pa(e,t){let n=e.available==null?!0:Ye(e.available),i=Ye(e.selected);if(e.status!=null)try{let r=typeof e.status=="string"?JSON.parse(e.status):e.status;n=Ye(r?.available),i=Ye(r?.selected)}catch{n=i=!1}return{available:n&&!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||String(e.entity).startsWith("scene.")),selected:i}}function bs(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function ys(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function ma(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return ke(e,n,i);let r=e.states?.[n],a=r?.attributes?.brightness;return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(r?.state)||!Number.isFinite(a)||a<=0?ke(e,n):e.formatEntityAttributeValue?.(r,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(a,255)/255)}function xs(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function fa(e,t,n){let i=A("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let r=t==="light"?de("mdi:lightbulb"):null;r&&i.append(r);let a=A("span","name",i),o=t==="light"?A("span","state",i):null;return{button:i,name:a,state:o,icon:r,mode:t}}function ha(e,t,n,i){let r=i.states?.[n.entity],{available:a,selected:o}=pa(n,r),s=n.name??r?.attributes?.friendly_name??n.entity??"";K(e.name,s),e.button.disabled=!a,e.button.setAttribute("aria-label",s);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",bs(n.palette)),e.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:gn;else{e.state.hidden=n.show_state===!1,K(e.state,ma(i,n));let u=r?.attributes?.rgb_color;e.icon.icon=n.icon||r?.attributes?.icon||"mdi:lightbulb",e.icon.style.color=r?.state==="on"&&Array.isArray(u)&&u.length===3&&u.every(c=>Number.isFinite(c)&&c>=0&&c<=255)?"rgb("+u.join(",")+")":"",e.button.setAttribute("aria-pressed",String(r?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:gn}te(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function ga(e,t){let n=A("div","brightness",e),i=A("button","preset-main",n),r=de("mdi:lightbulb");A("span","icon",i).append(r);let a=A("span","name",i),o=A("output","",i),s=A("input","",n);s.type="range",s.min="0",s.max="100",s.step="1",s.dataset.pinIndex="1";let l={wrap:n,button:i,name:a,out:o,input:s,icon:r};return s.addEventListener("pointerdown",()=>{l.dragging=!0}),s.addEventListener("pointercancel",()=>{l.dragging=!1,bn(l,t,l.config,l.hass)}),s.addEventListener("input",()=>{s.style.setProperty("--brightness",s.value+"%"),K(o,s.value+" %")}),s.addEventListener("change",()=>{l.dragging=!1;let u=xs(l.config.entity,s.value);!s.disabled&&u&&ye(l.hass,t,l.config.entity,u,s)===!1&&bn(l,t,l.config,l.hass)}),s.addEventListener("pointerup",()=>{l.dragging=!1}),s.addEventListener("blur",()=>{l.dragging=!1}),l}function bn(e,t,n,i){e.hass=i,e.config=n;let r=i.states?.[n.entity],a=ys(r),{available:o}=pa(n,r),s=r?.attributes?.supported_color_modes;e.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(u=>u==="onoff"||u==="unknown"),e.wrap.style.setProperty("--accent",Z(n.color)),e.icon.icon=n.icon||r?.attributes?.icon||"mdi:lightbulb";let l=n.name??r?.attributes?.friendly_name??n.entity??"";K(e.name,l),e.dragging||(e.input.value=String(a??0),e.input.style.setProperty("--brightness",e.input.value+"%"),K(e.out,a==null?"—":a+" %")),e.input.setAttribute("aria-label",le(i,"Luminosité","Brightness")+" · "+l),te(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??gn})}function li(e){return typeof e=="string"?{entity:e}:e??{}}function vs(e,t,n){let i=e.root.host;e.group||(e.group=A("div","group",e.card),e.cells=new Map),t.entity?(e.brightness??=ga(e.group,i),e.group.prepend(e.brightness.wrap),bn(e.brightness,i,t,n)):e.brightness&&(e.brightness.wrap.remove(),e.brightness=void 0);let r=t.entity?1:0;for(let[a,o]of[["lights","light"],["scenes","scene"]]){let s=Array.isArray(t[a])?t[a].map(li):[];e[a]||(e[a]=A("div","grid "+a,e.group));let l=e[a];l.hidden=!s.length,s.forEach((u,c)=>{let p=a+c,h=e.cells.get(p);h?h.button.dataset.pinIndex=String(++r):(h=fa(l,o,++r),e.cells.set(p,h)),h.button.hidden=!we(n,u.visibility,u.entity),ha(h,i,u,n)});for(let[u,c]of e.cells)u.startsWith(a)&&Number(u.slice(a.length))>=s.length&&(c.button.remove(),e.cells.delete(u))}}function ba(e,t,n){let i=t.mode||"light";if(i==="animation"){ua(e,t,n,"animation");return}let r=ca(e,"hue-"+i),a=e.host;i==="brightness"?(r.control??=ga(r.card,a),bn(r.control,a,t,n)):i==="popup"?vs(r,t,n):(r.tile??=fa(r.card,i==="scene"?"scene":"light"),ha(r.tile,a,t,n)),da(r,t,n)}function ws(e,t){let n=e.root.host;return!t.popup||n.editMode||n.preview?!0:window.location.hash===t.popup}function _s(e,t){if(!!t.popup==!!e.routeEvents)return;let n=["hashchange","popstate","location-changed"];if(t.popup){for(let i of n)window.addEventListener(i,e.refresh);e.routeEvents=n}else{for(let i of e.routeEvents)window.removeEventListener(i,e.refresh);e.routeEvents=void 0}}function sa(e,t,n){return zt(n,{timeZone:t,hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(e)}function ks(e,t,n,i,r){let a=Date.now(),o=i.config?.time_zone||"UTC",s=i.language??i.locale?.language??"fr",l=Ye(i.states?.[n.logging_entity]?.attributes?.[n.logging_attribute||"logging_enabled"]),{next:u,history:c,today:p,tomorrow:h}=r.view(n.stations,a,o,l),f=r.status,b=f==="ready";if(t==="history"){if(e.data!==c||e.locale!==s||e.tz!==o){e.table??=A("table","table-card",e.card),e.table.setAttribute("aria-label",le(i,"Historique des arrosages","Irrigation history"));let y=A("tbody");for(let m of c){let v=A("tr","",y);for(let _ of[oi(m.start,a,o,s),sa(m.start,o,s),m.manual?le(i,"Manuel / commande HA","Manual / HA command"):le(i,"Programme automatique","Scheduled program"),oa(m.seconds)])K(A("td","",v),_)}e.table.replaceChildren(y),e.data=c,e.locale=s,e.tz=o}}else{e.button||(e.button=A("button","preset-main frame",e.card),t==="next"&&(e.icon=de("mdi:calendar-clock"),A("span","icon",e.button).append(e.icon)),e.title=A("span","name",e.button),e.reading=A("span","reading",e.button),e.sub=A("span","state",e.reading),e.value=A("strong","",e.reading));let y=n.calendar||n.entity;if(te(e.button,i,e.root.host,y,{...n,tap_action:n.tap_action??(y?gn:{action:"none"})}),t==="next"){e.button.style.setProperty("--accent",Z(n.color,b?"#29958a":"#818181")),K(e.title,le(i,"Prochain arrosage prévu","Next irrigation"));let m=b&&u?hn(u.start,o):null;K(e.sub,m===null?"":m===p?le(i,"Aujourd’hui","Today"):m===h?le(i,"Demain","Tomorrow"):oi(u.start,a,o,s)),K(e.value,b?u?sa(u.start,o,s):le(i,"Aucun prévu","None scheduled"):f==="loading"?le(i,"Chargement…","Loading…"):le(i,"Indisponible","Unavailable"))}else{let m=b?l?le(i,"Aucun arrosage sur les 7 derniers jours","No irrigation in the last 7 days"):le(i,"Journalisation désactivée","Logging disabled"):f==="loading"?le(i,"Chargement de l’historique…","Loading history…"):f==="missing"?le(i,"Calendrier introuvable","Calendar not found"):le(i,"Calendrier indisponible","Calendar unavailable"),v=b?l?le(i,"Les commandes manuelles apparaissent le lendemain","Manual commands appear the following day"):le(i,"Activer les logs dans OpenSprinkler","Enable logging in OpenSprinkler"):f==="loading"?le(i,"Lecture du calendrier","Reading calendar"):f==="missing"?y:le(i,"Historique temporairement indisponible","History temporarily unavailable");K(e.title,m),K(e.sub,v),K(e.value,"")}}$e(e,t==="history"?b&&!!c.length:t==="empty"?!b||!c.length:!0),da(e,n,i)}function ci(e,t,n){let i=t.role||"next";if(i==="weekdays"){ua(e,t,n,"weekdays");return}let r=ca(e,"irrigation-"+i);if(r.hass=n,r.config=t,r.refresh??=()=>{e.host.isConnected&&Qe.get(e)===r&&ci(e,r.config,e.host.hass??r.hass)},_s(r,t),!ws(r,t)){si(r),$e(r,!1);return}let a=aa(n,t);r.reader!==a&&(si(r),r.reader=a,a.add(r.refresh)),r.reader.read(n),ks(r,i,t,n,r.reader)}var ya=Symbol("signature-reaction-dispatched"),di=Symbol("signature-reaction-is-current"),xa=e=>/\{[\{%#]/.test(e);function va(e,t,n,i,r){let a=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),u=new Set,c=[],p=[],h=new Map,f=new Set,b=x=>{let T=Number(x);return Number.isFinite(T)&&T>0?Math.min(T,86400)*1e3:0},y=()=>a.location.pathname+a.location.search+a.location.hash,m=x=>x===!0||x===1||["true","on","yes","1"].includes(String(x).trim().toLowerCase()),v=x=>typeof x=="string"?x.trim()||null:Number.isFinite(x)?x:null,_=(x,T)=>!T||Object.entries(T).every(([B,q])=>q&&typeof q=="object"&&!Array.isArray(q)?_(x?.[B],q):JSON.stringify(x?.[B])===JSON.stringify(q)),S={capture:!0,passive:!0},z=!1,M,k=o.now(),j=!1,d,P,g=!1,L=x=>{let T=x.host,B=T.hass??x.hass,q=T._config??x.config;return T.isConnected&&!T.editMode&&!T.preview&&B?.connection===e&&B?.user?.id===t&&!!B?.user?.is_admin===x.admin&&q?.reactions===x.options},w=()=>{if(P&&L(P))return P;P=void 0;for(let x of u)if(L(x)){P=x;break}return P},C=()=>!z&&!j&&e.connected!==!1&&!!w(),E=(x,T)=>{x.warning!==T&&(x.warning=T,i.console.warn("Signature Reactions [règle "+x.number+"]: "+T))},O=x=>{if(x)try{Promise.resolve(x()).catch(()=>{})}catch{}},U=x=>{l(x.delayTimer),x.delayTimer=void 0,x.generation++;for(let T of[...f])T.entry===x&&T.cancel()},Q=(x,T,B)=>{let q=h.get(x);q||(q={active:!0,callbacks:new Set([B])},h.set(x,q),Promise.resolve(e.subscribeMessage(ne=>{if(q.active&&!z)for(let pe of q.callbacks)pe(ne)},T)).then(ne=>{q.active?q.unsubscribe=ne:O(ne)}).catch(()=>{if(!(!q.active||z))for(let ne of c)ne.subscription===x&&E(ne,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),q.callbacks.add(B)},$=x=>{x.defaultPrevented||x.detail?.[ya]?.()},H=(x,T,B)=>{let q=w();if(!C()||!q||!x?.action||x.action==="none"||x.action==="navigate"&&!ue(x.navigation_path))return;let ne={action:"tap",config:{entity:q.config.entity,tap_action:x}},pe=y();ne[di]=()=>C()&&L(q)&&y()===pe&&(!B||B()),T&&(ne[ya]=T),q.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:ne}))},J=x=>typeof x=="string"?xa(x):x&&typeof x=="object"&&Object.values(x).some(J),G=async(x,T,B,q)=>{if(!q)return T;let ne=!1,pe=x.data,ze=async be=>Array.isArray(be)?Promise.all(be.map(ze)):be&&typeof be=="object"?Object.fromEntries(await Promise.all(Object.entries(be).map(async([Be,ce])=>[Be,await ze(ce)]))):typeof be!="string"||!xa(be)?be:new Promise(Be=>{let ce={active:!0,entry:x};f.add(ce);let ut=Re=>{ce.active&&(ce.active=!1,l(ce.timer),f.delete(ce),O(ce.unsubscribe),Be(Re))};ce.cancel=()=>{ne=!0,ut(void 0)},ce.timer=s(ce.cancel,1e4),Promise.resolve(e.subscribeMessage(Re=>{Re?.error||!C()||B!==x.generation?ce.cancel():ut(Re?.result)},{type:"render_template",template:be,variables:{event:{data:pe},user_id:t},report_errors:!0})).then(Re=>{ce.active?ce.unsubscribe=Re:O(Re)}).catch(ce.cancel)}),qe=await ze(T);return ne?(C()&&B===x.generation&&E(x,"paramètre Jinja invalide ou indisponible ; action annulée."),null):qe},he=()=>{d&&(l(d.timer),d=null)},xe=()=>{for(let x of p)d&&(l(x.idleTimer),x.idleTimer=void 0),!x.idleTimer&&!x.idleFired&&!d&&!z&&(x.idleTimer=s(()=>{if(x.idleTimer=void 0,o.now()<k+x.idleAfter){xe();return}C()&&(x.idleFired=!0,g=!0,De(x,{}))},Math.max(0,k+x.idleAfter-o.now())))},Se=()=>{let x=d;if(!(!x||!C())){if(he(),!x.expected||y()===x.expected){let T=x.entry.generation;H(x.action,void 0,()=>x.entry.generation===T)}k=o.now(),xe()}},ue=x=>{if(typeof x!="string"||!x||!/^(\/|\?|#)/.test(x)||x.startsWith("//"))return null;try{let T=new URL(x,a.location.href);return T.origin===a.location.origin?T.pathname+T.search+T.hash:null}catch{return null}},Ne=async x=>{if(!C())return;let{rule:T}=x,B=x.generation,q=await G(x,T.action,B,x.actionTemplate),ne=x.returnAfter||T.return_on_false,pe=ne&&(T.return_mode==="action"||!!T.return_action),ze=pe?await G(x,T.return_action,B,x.returnTemplate):null;if(!C()||B!==x.generation||!q||pe&&!ze)return;let qe=q.action==="navigate"?ue(q.navigation_path):null;if(q.action==="navigate"&&!qe){E(x,"destination interne invalide.");return}let be=ne?d?.entry===x?d.origin:y():void 0,Be=x.returnAfter,ce=()=>B===x.generation;if(!ne){H(q,void 0,ce),k=o.now(),xe();return}let ut=!1;H(q,()=>{if(ut||!C()||B!==x.generation)return;if(ut=!0,!qe&&!pe){E(x,"le retour précédent nécessite une action de navigation.");return}let Re=pe?ze:{action:"navigate",navigation_path:be,navigation_replace:!0};he(),d={entry:x,origin:be,expected:qe,action:Re,deadline:Be?o.now()+Be:0},Be&&(d.timer=s(Se,Be)),k=o.now(),xe()},ce)},De=(x,T)=>{if(!C())return;U(x),x.data=T;let B=x.generation,q=x.delay;q?x.delayTimer=s(()=>{x.generation===B&&Ne(x)},q):Ne(x)},Oe=(x,T)=>{if(T?.error){U(x),x.seeded=!1,x.initial=!1,E(x,"template invalide ; aucune action exécutée.");return}let B=x.onChange?v(T?.result):m(T?.result),q=B!==null&&B!==!1,ne=x.value,pe=x.seeded,ze=x.initial!==!1;x.initial=!1,(q||!x.onChange)&&(x.value=B),x.seeded=!0,C()&&(q&&(pe?B!==ne:ze&&x.rule.fire_on_load===!0)&&De(x,{}),q||(U(x),x.rule.return_on_false&&d?.entry===x&&Se()))},N=()=>{C()&&d?.expected&&y()!==d.expected&&(he(),k=o.now(),xe())},D=x=>{if(!(x.isTrusted===!1||!C())&&(k=o.now(),g)){g=!1;for(let T of p)T.idleFired=!1;xe()}},V=()=>{j=!0;for(let x of c)x.seeded=!1,x.initial=!1,U(x)},Y=()=>{j=!1;for(let x of c)x.seeded=!1;d?.deadline&&(l(d.timer),d.timer=s(Se,Math.max(0,d.deadline-o.now()))),k=o.now(),xe()},ie=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],ve={add(x){l(M),u.add(x),Ae&&x.host.addEventListener("hass-action",$),d?.deadline&&d.deadline<=o.now()&&(l(d.timer),d.timer=s(Se,0)),d||xe()},remove(x,T){u.delete(x),Ae&&x.host.removeEventListener("hass-action",$),P===x&&(P=void 0),u.size||(l(M),T?ve.dispose():M=s(()=>ve.dispose(),2e4))},dispose(){if(!z){z=!0,l(M),he();for(let x of c)U(x),l(x.idleTimer);for(let x of h.values())x.active=!1,O(x.unsubscribe);for(let x of[...f])x.cancel();if(p.length)for(let x of ie)a.removeEventListener(x,D,S);Ae&&(a.removeEventListener("location-changed",N),a.removeEventListener("popstate",N),a.removeEventListener("hashchange",N)),e.removeEventListener?.("disconnected",V),e.removeEventListener?.("ready",Y);for(let x of u)x.host.removeEventListener("hass-action",$);u.clear(),P=void 0,r()}}};for(let x of n){let T=x.trigger==="idle"?b(x.seconds):0,B={rule:x,number:c.length+1,generation:0,seeded:!1,onChange:x.on_change===!0,delay:b(x.delay),returnAfter:b(x.return_after),idleAfter:T,actionTemplate:J(x.action),returnTemplate:J(x.return_action)};c.push(B),x.trigger==="idle"&&p.push(B)}let Ae=c.some(x=>x.returnAfter||x.rule.return_on_false),Fe=!1;if(ve.start=x=>{if(!(z||Fe)){if(x.hass.user?.id!==t){ve.dispose();return}Fe=!0;for(let T of c)if(T.rule.trigger!=="idle"){if(T.rule.trigger==="template"){if(typeof T.rule.template!="string"||!T.rule.template.trim())continue;T.subscription="template:"+T.rule.template,Q(T.subscription,{type:"render_template",template:T.rule.template,variables:{user_id:t},report_errors:!0},B=>Oe(T,B));continue}x.hass.user?.is_admin&&(T.subscription="event:"+T.rule.event_type,Q(T.subscription,{type:"subscribe_events",event_type:T.rule.event_type},B=>{C()&&w()?.hass.user?.is_admin&&_(B?.data,T.rule.event_data)&&De(T,B.data||{})}))}}},p.length)for(let x of ie)a.addEventListener(x,D,S);return Ae&&(a.addEventListener("location-changed",N),a.addEventListener("popstate",N),a.addEventListener("hashchange",N)),e.addEventListener?.("disconnected",V),e.addEventListener?.("ready",Y),ve}var wa=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:r=()=>{}})=>{let a=t.startsWith("fr"),o=a?"Code requis":"PIN required",s=a?"Code PIN":"PIN",l=a?"Valider":"Confirm",u=a?"Afficher le code":"Show PIN",c=document.createElement("dialog");c.className="signature-pin-dialog",c.setAttribute("aria-label",o),c.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(w=>'<button type="button" data-digit="'+w+'">'+w+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let p=c.querySelector("form"),h=c.querySelector("input"),f=c.querySelector(".signature-pin-error"),b=c.querySelector("[data-reveal]"),y=c.querySelector("[data-clear]"),m=[...c.querySelectorAll("[data-digit]")],v=c.querySelector('button[type="submit"]');c.querySelector("h2").textContent=o,h.setAttribute("aria-label",s),h.placeholder=s,c.querySelector("[data-close]").setAttribute("aria-label",a?"Annuler":"Cancel"),y.setAttribute("aria-label",a?"Effacer le code":"Clear PIN"),b.setAttribute("aria-label",u),v.setAttribute("aria-label",l),h.inputMode="none",h.readOnly=!0;let _=!1,S=!1,z=!1,M=()=>/^[0-9]+$/.test(h.value),k=()=>{h.disabled=b.disabled=_||S,m.forEach(w=>{w.disabled=_||S}),y.disabled=_||S||!h.value,v.disabled=_||S||!M()},j=()=>{h.type="password",b.setAttribute("aria-pressed","false"),b.setAttribute("aria-label",u)},d=()=>{z||(z=!0,h.value="",j(),c.open&&c.close(),c.remove(),r())},P=w=>{!_&&!S&&!z&&(h.value+=w,k(),h.focus())};m.forEach(w=>w.addEventListener("click",()=>P(w.dataset.digit))),y.addEventListener("click",()=>{h.value="",k(),h.focus()}),h.addEventListener("input",k),b.addEventListener("click",()=>{let w=h.type==="password";h.type=w?"text":"password",b.setAttribute("aria-pressed",String(w)),b.setAttribute("aria-label",w?a?"Masquer le code":"Hide PIN":u),h.focus()}),c.addEventListener("keydown",w=>{if(w.key==="Escape"){w.preventDefault(),w.stopPropagation(),d();return}_||S||w.ctrlKey||w.metaKey||w.altKey||(/^[0-9]$/.test(w.key)?(w.preventDefault(),P(w.key)):["Backspace","Delete"].includes(w.key)?(w.preventDefault(),h.value=w.key==="Delete"?"":h.value.slice(0,-1),k()):w.key==="Enter"&&w.target===h&&(w.preventDefault(),v.disabled||p.requestSubmit()))}),c.querySelector("[data-close]").addEventListener("click",d);let g=w=>{let{left:C,right:E,top:O,bottom:U}=c.getBoundingClientRect();return w.target===c&&(w.clientX<C||w.clientX>E||w.clientY<O||w.clientY>U)},L=!1;c.addEventListener("pointerdown",w=>{L=g(w)}),c.addEventListener("pointercancel",()=>{L=!1}),c.addEventListener("click",w=>{let C=L&&g(w);L=!1,C&&(w.preventDefault(),w.stopPropagation(),d())}),c.addEventListener("cancel",w=>{w.preventDefault(),d()}),c.addEventListener("close",d),p.addEventListener("submit",async w=>{if(w.preventDefault(),z||_||S||!M()||!p.reportValidity())return;if(!n()){h.value="",f.textContent=a?"Cette commande n’est plus disponible.":"This control is no longer available.",f.hidden=!1,S=!0,k();return}_=!0,f.hidden=!0;let C=h.value;h.value="",j(),k();try{let E=await i(C);if(z)return;E?(f.textContent=E,f.hidden=!1):d()}catch{if(z)return;f.textContent=a?"La commande a échoué. Réessayez.":"Action failed. Try again.",f.hidden=!1}finally{_=!1,z||(k(),h.focus())}}),k(),e.append(c);try{c.showModal(),h.focus()}catch{d()}return{dialog:c,dismiss:d}},ui=`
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
`;var Lt=new WeakMap,_a=["hass-action","hass-more-info"];function ka(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function pi(e,t){let n=0,i=!0;for(let r=t;r;r=r.parentNode??r.host)if(!n&&r.dataset?.pinIndex&&(n=Number(r.dataset.pinIndex)||0),(r.hidden||r.disabled||r.getAttribute?.("aria-disabled")==="true")&&(i=!1),r===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var Ss=[...new Set([...ui.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function As(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let a of Ss)t.style.setProperty(a,n.getPropertyValue(a));let i=t.attachShadow({mode:"open"}),r=document.createElement("style");return r.textContent=ui,i.append(r),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function Cs(e,t,n,i){let{host:r,options:a,user:o}=e,{index:s,available:l}=pi(r,t);if(!l)return;if(!ka(a,o,s))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:u,wrapper:c}=As(r),p=e.hass.language||e.hass.locale?.language||"en",h=p.startsWith("fr"),f=a.code_hash??(/^[0-9]+$/.test(String(a.code??""))?it(String(a.code)):null),b={};return e.pending=b,new Promise((y,m)=>{let v=()=>{let z=pi(r,t);return Lt.get(r)===e&&e.pending===b&&z.available&&z.index===s&&(!i||i())&&(!r.hass||r.hass.user?.id===o&&r.hass.connection===e.connection)};b.current=v;let S=wa({root:u,lang:p,available:v,onDismiss:()=>{e.pending===b&&(e.pending=void 0),c.remove(),y()},onSubmit:z=>{if(typeof f!="string"||!/^[a-f0-9]{64}$/i.test(f))return h?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(it(z)!==f.toLowerCase())return h?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!v())return h?"Commande expirée.":"Action expired.";try{y(n())}catch(M){m(M)}}});b.dismiss=S.dismiss})}function mi(e){let t=Lt.get(e);if(t){Lt.delete(e),t.pending?.dismiss();for(let n of _a)e.removeEventListener(n,t.intercept,!0)}}function Sa(e,t,n){let i=t.pin??t.signature_pin,r=Lt.get(e);if(r&&r.config===t&&r.user===n.user?.id&&r.connection===n.connection){r.hass=n;return}if(mi(e),!i||i.enabled===!1)return;let a=new WeakSet,o={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(a.delete(s))return;let l=s.composedPath()[0],{index:u}=pi(e,l);if(!ka(i,o.user,u))return;s.preventDefault(),s.stopImmediatePropagation();let c=structuredClone(s.detail);if(c&&typeof c=="object")for(let p of Object.getOwnPropertySymbols(s.detail))c[p]=s.detail[p];Cs(o,l,()=>{let p=new CustomEvent(s.type,{detail:c,bubbles:!0,composed:!0,cancelable:!0});a.add(p),l.dispatchEvent(p)},c?.[di])},Lt.set(e,o);for(let s of _a)e.addEventListener(s,o.intercept,!0)}var yn=new WeakMap,Aa=new WeakMap,Ca=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function fi(e){return Array.isArray(e)?e.map(fi):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,fi(e[t])])):e}function Es(e,t,n){let i=new Map;for(let r of Array.isArray(e.rules)?e.rules:[]){if(!r||r.enabled===!1||!Ca(r.users,t)||r.trigger==="event"&&(!n||typeof r.event_type!="string"||!r.event_type.trim())||!["event","template","idle"].includes(r.trigger)||!r.action?.action||r.trigger==="template"&&(typeof r.template!="string"||!r.template.trim())||r.trigger==="idle"&&!(Number(r.seconds)>0&&Number.isFinite(Number(r.seconds))))continue;let{id:a,name:o,users:s,enabled:l,...u}=r;u.return_mode==="previous"&&delete u.return_action,(u.return_mode==="previous"||u.return_action)&&delete u.return_mode;let c=JSON.stringify(fi(u));i.has(c)||i.set(c,u)}return i}function hi(e,t){let n=yn.get(e);n&&(yn.delete(e),n.session?.remove(n,t))}function Ea(e){hi(e,!1)}function za(e,t,n){let i=t?.reactions,r=n?.user?.id,a=!!n?.user?.is_admin,o=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!r||!o||!Ca(i.users,r)){hi(e,!0);return}let s=yn.get(e);if(s&&s.connection===o&&s.user===r&&s.admin===a&&s.options===i){s.config=t,s.hass=n;return}let l=Es(i,r,a),u=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===r&&s.admin===a&&s.signature===u){Object.assign(s,{config:t,options:i,hass:n});return}hi(e,!0);let c={host:e,hass:n,config:t,options:i,user:r,admin:a,connection:o,signature:u};if(yn.set(e,c),!l.size)return;let p=Aa.get(o);p||Aa.set(o,p=new Map);let h=JSON.stringify([r,u]),f=p.get(h);if(!f){let b=e.ownerDocument?.defaultView||window;f=va(o,r,[...l.values()],b,()=>{p.get(h)===f&&p.delete(h)}),p.set(h,f)}c.session=f,f.add(c),f.start(c)}var zs={compact:Dt,square:Ci,activities:Nn,room:Wr,panel:Dr,header:kr,navigation:Sr,weather:Vr,wind_rose:Kr,flow:ta,energy_balance:ii,hue:ba,irrigation:ci},Ms={compact:qt,activities:Oi,room:nn,panel:nn,header:Yt,navigation:Yt,weather:Br,wind_rose:$r,flow:mn,energy_balance:mn,hue:Mt,irrigation:Mt},Ls=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Ns(e){let t=["header","navigation"].includes(e.layout)?Zn(e):void 0,n=new Set([...ae(e),...Nt(e,t)]),i=new Set,r=!1;function a(o){if(!(!o||typeof o!="object")){o.condition==="location"&&(r=!0),o.condition==="screen"&&typeof o.media_query=="string"&&i.add(o.media_query);for(let[s,l]of Object.entries(o))["pin","reactions","signature_pin","signature_reactions"].includes(s)||(Ls(l)?n.add(l):typeof l=="object"&&a(l))}}return a(e),{ids:[...n],queries:i,location:r}}var gi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static getConfigElement(){return document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){let r=[...n,...i,...Object.keys(t?.states??{})],a=r.find(o=>o.startsWith("sensor."))??r[0];return a?{layout:"compact",entity:a}:{layout:"activities",items:[]}}setConfig(t){qi(t),this._stop();let n=In(t);n!==this._layout&&this.shadowRoot.replaceChildren(),this._config=t,this._layout=n,this._fields=Ri(t),this._watch=Ns(t),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){return{square:2,room:2,panel:3,wind_rose:4,flow:5}[this._layout]??1}getGridOptions(){return Bi(this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),Ea(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],Ms[this._layout]?.(this.shadowRoot),mi(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this._last,i=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r&&(this._stop(),this._connection=t.connection,this._templates=Wi(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()}),this._templateChanged=!0,this._layout!=="activities"))for(let a of this._watch.queries){let o=matchMedia(a),s=()=>{this._dirty=!0,this._schedule()};o.addEventListener("change",s),this._listeners.push(()=>o.removeEventListener("change",s))}Sa(this,this._config,t),za(this,this._config,t),!(!r&&!i&&n&&t.connection===n.connection&&t.language===n.language&&t.locale===n.locale&&t.themes===n.themes&&t.user===n.user&&t.entities===n.entities&&t.config===n.config&&t.localize===n.localize&&(!this._watch.location||t.states===n.states)&&this._watch.ids.every(a=>t.states[a]===n.states[a]))&&(this._templateChanged&&(this._templateChanged=!1,this._renderConfig=this._fields.length?structuredClone(this._templates.config):this._config,this._fields.length&&An(this._config,this._renderConfig)),this._last=t,zs[this._layout](this.shadowRoot,this._renderConfig,t,this._config))}};customElements.get("signature-card")||customElements.define("signature-card",gi);var Ma=window.customCards??=[];Ma.some(e=>e.type==="signature-card")||Ma.push({type:"signature-card",name:"Signature",description:"Tiles, activities, dashboard navigation, weather and energy flows.",preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards"});
