/*! Signature Cards v1.1.0 | GPL-3.0-only */
var ki={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function G(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(ki,i)?`var(--${i}-color, ${ki[i]})`:globalThis.CSS?.supports("color",n)?n:t}function j(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Ta(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,r=>r+r).join("")),t.match(/../g).map(r=>Number.parseInt(r,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(r=>r<=255)?i.map(Math.round):null}function ja(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=[];for(let o of e.values){let s=j(o?.value),l=Ta(o?.color);s!==null&&l&&n.push({at:s,rgb:l})}if(!n.length)return null;n.sort((o,s)=>o.at-s.at);let i=j(t);if(i===null)return"var(--secondary-text-color, #888)";let r=o=>`rgb(${o.join(", ")})`,a=n[0];for(let o of n.slice(1)){if(i<=o.at){if(e.transition==="hard"||i<=a.at)return r(a.rgb);let s=(i-a.at)/(o.at-a.at);return r(a.rgb.map((l,u)=>Math.round(l+s*(o.rgb[u]-l))))}a=o}return r(a.rgb)}function ke(e,t,n,i){let r=n.states?.[i],a=t.color_thresholds,o=n.states?.[a?.entity||i],s=a?.attribute?o?.attributes?.[a.attribute]:o?.state,l=ja(a,s),u=G(t.color),c=l||G(t.background||t.color);e.style.color=l||G(t.icon_color,u),e.style.backgroundColor=l&&a.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${c} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let p=!r||["unknown","unavailable"].includes(r.state),g=j(t.icon_opacity);i&&p&&(g=j(t.icon_opacity_unavailable)??g),e.style.opacity=g===null?"":String(Math.max(0,Math.min(1,g)));let f=G(t.icon_border_color,"");e.style.boxShadow=f?`inset 0 0 0 2px ${f}`:""}var Ia=/^[a-z0-9_]+\.[a-z0-9_]+$/,Oa=/^(entity|entity_id|entities|entity_ids|primary|secondary|items|sub_buttons|statistic_ids|subtract_statistic_ids|part_statistic_ids)$|_entity$/,Fa={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},Ra={active:"mdi:exclamation",pending:"mdi:clock-outline"},qa={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},_n="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",kn=new WeakMap,Si=new WeakMap,vn=new WeakMap;function An(e){return typeof e=="string"&&Ia.test(e)}function re(e){if(!e||typeof e!="object")return[];let t=kn.get(e);if(t)return t;let n=new Set;function i(a){An(a)&&n.add(a)}function r(a,o){if(typeof a=="string"){if(Oa.test(o)&&i(a),/\{[\{%]|\$\{/.test(a)){for(let s of a.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of a.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(a))for(let s of a)r(s,o);else if(a&&typeof a=="object")for(let[s,l]of Object.entries(a))if(s==="alert_manager")for(let u of Object.keys(l?.entities||{}))i(u);else["cards","card","pin","signature_pin","reactions","signature_reactions"].includes(s)||r(l,s)}return i(e.entity),r(e,""),t=Object.freeze([...n]),kn.set(e,t),t}function Sn(e,t){let n=e?.sensors?.[t];return An(n)?n:Fa[t]}function gt(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function It(e,t){let n=e?.alert_manager,i=t??(e?.layout==="activities"&&Array.isArray(e.items)?e.items:void 0),r=i?i.map(o=>gt(n,o?.alert_manager)):[];(!i||e.layout==="header")&&r.push(n);let a=new Set;for(let o of r)o!==!1&&(a.add(Sn(o,"active")),a.add(Sn(o,"pending")));return[...a]}var Ai={records:new Map,truncated:!1};function Ba(e,t,n){let i=t.states?.[n],r=e.get(n);if(!i)return e.delete(n),Ai;if(r?.source===i)return r.index;let a=Number(i.state);if(!Number.isInteger(a)||a<=0)return e.delete(n),Ai;let o=i.attributes?.alerts_revision;if(o!=null&&r?.revision===o&&r.count===a&&r.source.last_changed===i.last_changed)return r.source=i,r.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let p of l){if(typeof p?.id!="string"||!An(p.entity_id))continue;let[g,f]=p.id.split(":");if(!g||!f)continue;let b=g==="rule"?null:g,y={id:p.id,pack:b,rule:b?null:f},m=s.get(p.entity_id);m?m.push(y):s.set(p.entity_id,[y])}let u=Number(i.attributes?.alerts_omitted)>0,c={records:s,truncated:u};return e.set(n,{source:i,revision:o,count:a,index:c}),c}function wn(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function Wa(e,t,n,i){let r=wn(n?.entities,t);if(r?.exclude===!0)return null;let a=null;for(let l of e){if(Array.isArray(r?.exclude)&&r.exclude.includes(l.pack??l.rule))continue;let u,c;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(r?.packs||{},l.pack))continue;u=wn(n?.packs,l.pack),c=wn(r?.packs,l.pack)}let p=[c,r,u,n];i==="pending"&&p.find(g=>g?.ignore_pending!=null)?.ignore_pending===!0||(!a||l.id<a.record.id)&&(a={record:l,policies:p})}if(!a)return null;let o=qa[i],s=Ra[i];for(let l of a.policies.reverse()){o=G(l?.colors?.[i],o);let u=l?.icons?.[i];typeof u=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(u)&&(s=u)}return{id:a.record.id,entity:t,state:i,icon:s,color:o}}function Ot(e,t,n=re(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let r=e.connection||e,a=Si.get(r);a||Si.set(r,a=new Map);let o=!1;for(let s of["active","pending"]){let l=Ba(a,e,Sn(i,s));o||=l.truncated;for(let u of n){let c=l.records.get(u);if(!c)continue;let p=Wa(c,u,i,s);if(p)return{...p,truncated:o}}}return null}function ae(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=Ot(e,t,n);if(!i)return null;let r=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),a=i.state==="active"?r?"Alerte active":"Active alert":r?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",a),o.title=i.truncated?a+(r?" · Liste des alertes partielle":" · Partial alert list"):a,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${_n})`,o.style.boxShadow=`0 0 0 2px ${_n}`,o.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function ge(e,t,n,i){let r=n?.alert_manager?.color_card===!0?Ot(t,n,i):null,a=vn.get(e);if(!r){a&&e.style.backgroundColor===a.applied&&(e.style.backgroundColor=a.original),vn.delete(e);return}let o=a&&e.style.backgroundColor===a.applied?a.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${r.color} 16%, ${_n})`,vn.set(e,{original:o,applied:e.style.backgroundColor})}function Cn(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(kn.set(t,Object.freeze([...new Set([...re(e),...re(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>Cn(n,t.items?.[i])))}function Se(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let r=i.attributes[n];return r==null?"—":e.formatEntityAttributeValue?.(i,n)??String(r)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(r=>r!=null&&r!=="").join(" ")}function ue(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function Ft(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function Ci(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return ue(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let r=document.createElement("ha-state-icon");return r.hass=e,r.stateObj=i,r.setAttribute("aria-hidden","true"),r}function Ne(e,t,n={}){let i=n.illustration||n.image,r=typeof i=="object"&&i?i:{image:i},a=e?.themes?.darkMode,o=a==null?null:a?r.image_dark:r.image_light,s=e?.states?.[t]?.attributes.entity_picture,l=r.media_artwork===!0&&Ft(s),u=l||Ft(o)||Ft(r.image)||!i&&!n.icon&&Ft(s);if(!u)return Ci(e,t,n);let c=Math.min(16,Math.max(1,Math.trunc(Number(r.columns))||1)),p=Math.min(16,Math.max(1,Math.trunc(Number(r.rows))||1)),g=a?r.index_dark??r.index:r.index,f=Number(g??0),b=!l&&(c>1||p>1);if(b&&(!Number.isInteger(f)||f<0||f>=p*c||g==="")){let v=document.createElement("span");return v.dataset.artwork="empty",v.setAttribute("aria-hidden","true"),v}let y=document.createElement("img");y.alt="",y.draggable=!1,y.decoding="async";let m=document.createElement("span");if(m.dataset.artwork=b?"atlas":"image",m.setAttribute("aria-hidden","true"),m.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",y.addEventListener("error",()=>m.replaceChildren(Ci(e,t,n)),{once:!0}),b){let v=(_,k)=>k===1?0:Math.max(-50,Math.min(50,Number(_)||0));y.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(y.style,{width:c*100+"%",height:p*100+"%",left:-(f%c*100+v(a?r.offset_x_dark??r.offset_x:r.offset_x,c))+"%",top:-(Math.floor(f/c)*100+v(a?r.offset_y_dark??r.offset_y:r.offset_y,p))+"%"})}else y.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return y.src=u,m.append(y),m}function ye(e,t,n,i={action:"more-info"},r){let a=typeof i=="string"?{action:i}:i;if(!a||a.action==="none")return;(r?.getRootNode?.().host===t?r:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:a},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var En=new WeakMap;function Q(e,t,n,i,r={}){let a=En.get(e);if(a){Object.assign(a,{hass:t,host:n,entityId:i,config:r});return}let o={hass:t,host:n,entityId:i,config:r};En.set(e,o);let s,l,u,c=!1,p=!1,g=m=>{let v=o.config[m+"_action"];return v&&v!=="none"&&v.action!=="none"},f=m=>{e.isConnected&&ye(o.hass,o.host,o.entityId,o.config[m+"_action"],e)},b=m=>{for(let v of m.composedPath()){if(v===e)break;if(v?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||En.has(v))return!0}return!1},y=()=>{clearTimeout(s),u=null};e.addEventListener("pointerdown",m=>{b(m)||m.button!==0||m.isPrimary===!1||(y(),p=c=!1,u=[m.clientX,m.clientY],g("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,c=!0,f("hold")},500)))}),e.addEventListener("pointermove",m=>{u&&Math.hypot(m.clientX-u[0],m.clientY-u[1])>8&&(p=!0,y())});for(let m of["pointercancel","pointerleave"])e.addEventListener(m,()=>{u&&(p=!0),y()});e.addEventListener("pointerup",y),e.addEventListener("contextmenu",m=>{!b(m)&&g("hold")&&m.preventDefault()}),e.addEventListener("click",m=>{if(!b(m)){if(m.stopPropagation(),c||p){c=p=!1;return}if(!g("double_tap")||m.detail===0){f("tap");return}l!=null?(clearTimeout(l),l=null,f("double_tap")):l=setTimeout(()=>{l=null,f("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",m=>{!b(m)&&!m.repeat&&(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),m.stopPropagation(),f("tap"))}))}var Da=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function Pe(e,t,n){let i=e.states?.[t],r=n?i?.attributes?.[n]:i?.state,a=j(r)!==null,o=String(Se(e,t,n)??"—"),s=a&&!n?String(i?.attributes?.unit_of_measurement??""):"",l=s&&o.endsWith(s)?o.slice(0,-s.length).trimEnd():o,u=s&&!o.endsWith(s)?`${o} ${s}`:o;return{value:l,unit:s,text:u,numeric:a}}function Te(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let a=String(t);return Da.test(a)?{text:Pe(e,a).text,entity:a}:{text:a}}let i=t.entity||n,r=t.text==null?Pe(e,i,t.attribute).text:String(t.text);return t.name&&(r=`${t.name} · ${r}`),{text:`${t.prefix??""}${r}${t.suffix??""}`,entity:i}}var Va=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),Ha={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Rt(e){let t=e.entity?.split(".")[0],n=Ha[t]||(Va.has(t)?"toggle":"none");return e.controls===!1||e.controls==="none"?"none":!e.controls||["auto","native"].includes(e.controls)||e.controls===n?n:"none"}function Ua(e,t=!1,n="°C"){let i=e?.attributes||{};if(t&&!Ei(e))return null;let r=j(t?i.temperature:e?.state),a=j(t?i.min_temp:i.min),o=j(t?i.max_temp:i.max),s=j(t?i.target_temp_step??(n==="°F"?1:.5):i.step);if([r,a,o,s].includes(null)||s<=0||a>o||["unavailable","unknown"].includes(e?.state))return null;let l=u=>Math.min(o,Math.max(a,Number((r+u*s).toFixed(10))));return{value:r,down:l(-1),up:l(1)}}function Ei(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function bt(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function Ze(e,t){e.setAttribute("aria-label",t),e.title=t}function zn(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function je(e,t){return!!((e?.attributes?.supported_features||0)&t)}function qt(e,t,n){let i=t.entity,r=i?.split(".")[0],a=Rt(t),o=[],s,l,u,c,p,g=()=>ye(s,n,i,{action:"more-info"}),f=(m,v={})=>ye(s,n,i,{action:"perform-action",perform_action:`${r}.${m}`,target:{entity_id:i},data:v}),b=m=>{s=m,l=s.states?.[i],u=!l||["unknown","unavailable"].includes(l.state);for(let v of o)v();e.hidden=![...e.children].some(v=>!v.hidden)};function y(m,v,_,k,C,d){let A=zn(e);return A.append(ue(m)),A.addEventListener("click",k),o.push(()=>{Ze(A,bt(s,v,_)),A.hidden=d?!d():!1,A.disabled=u||(C?!C():!1)}),A}if(a==="toggle"){let m=zn(e,"switch");m.setAttribute("role","switch"),m.addEventListener("click",()=>ye(s,n,i,{action:"toggle"})),o.push(()=>{Ze(m,l?.attributes?.friendly_name||t.name||i),m.setAttribute("aria-checked",String(l?.state==="on")),m.disabled=u})}else if(["number","climate"].includes(a)){let _=function(d){if(c||!p||p[d]===p.value)return;c={before:p.value,timer:setTimeout(()=>{c=void 0,b(s)},5e3)};let A=p[d];b(s),f(m?"set_temperature":"set_value",m?{temperature:A}:{value:A})},m=a==="climate",v=()=>m?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{p=Ua(l,m,v()),c&&c.before!==p?.value&&(clearTimeout(c.timer),c=void 0)});let k=()=>!m||Ei(l);y("mdi:minus","Diminuer","Decrease",()=>_("down"),()=>p&&p.down!==p.value&&!c,k);let C=zn(e);C.addEventListener("click",g),o.push(()=>{C.hidden=!k();let d=p?.value;C.textContent=d==null?"—":`${new Intl.NumberFormat(s.locale?.language||s.language,{maximumFractionDigits:10}).format(d)}${v()?` ${v()}`:""}`,Ze(C,`${bt(s,"Détails","Details")} · ${C.textContent}`)}),y("mdi:plus","Augmenter","Increase",()=>_("up"),()=>p&&p.up!==p.value&&!c,k)}else if(a==="cover"){let v=function(_){if(l?.attributes?.assumed_state)return!0;let k=j(l?.attributes?.current_position);return _?l?.state!=="opening"&&(k===null?l?.state!=="open":k<100):l?.state!=="closing"&&(k===null?l?.state!=="closed":k>0)},m=_=>je(l,_);y("mdi:chevron-up","Ouvrir","Open",()=>f("open_cover"),()=>v(!0),()=>m(1)),y("mdi:stop","Arrêter","Stop",()=>f("stop_cover"),null,()=>m(8)),y("mdi:chevron-down","Fermer","Close",()=>f("close_cover"),()=>v(!1),()=>m(2))}else if(a==="media"){let m=()=>l?.state==="playing",v=()=>["off","standby"].includes(l?.state),_=t.hide||{},k=()=>v()?"turn_on":"turn_off";y("mdi:power","Marche / arrêt","Power",()=>f(k()),null,()=>!_.power_button&&je(l,v()?128:256)),y("mdi:skip-previous","Précédent","Previous",()=>f("media_previous_track"),()=>!v(),()=>!_.previous_button&&je(l,16)),y("mdi:skip-next","Suivant","Next",()=>f("media_next_track"),()=>!v(),()=>!_.next_button&&je(l,32));let C=()=>m()?je(l,1)?"media_pause":"media_stop":"media_play",d=y("mdi:play","Lecture","Play",()=>f(C()),()=>!v(),()=>!_.play_pause_button&&je(l,m()?4097:16384));o.push(()=>{let E=C(),h={media_pause:"pause",media_stop:"stop",media_play:"play"}[E];d.firstChild.icon=`mdi:${h}`;let O=E==="media_stop"?bt(s,"Arrêter","Stop"):m()?"Pause":bt(s,"Lecture","Play");Ze(d,O)});let A=y("mdi:volume-high","Couper le son","Mute",()=>f("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!v(),()=>!_.volume_button&&je(l,8));o.push(()=>{let E=l?.attributes?.is_volume_muted===!0;A.firstChild.icon=E?"mdi:volume-off":"mdi:volume-high",A.setAttribute("aria-pressed",String(E)),E&&Ze(A,bt(s,"Rétablir le son","Unmute"))});let P=()=>!_.volume_button&&je(l,1024)&&!je(l,4);y("mdi:volume-minus","Baisser le volume","Volume down",()=>f("volume_down"),()=>!v(),P),y("mdi:volume-plus","Monter le volume","Volume up",()=>f("volume_up"),()=>!v(),P);let w=document.createElement("input");w.type="range",w.min="0",w.max="100",w.step="1",e.append(w),w.addEventListener("change",()=>f("volume_set",{volume_level:Number(w.value)/100})),o.push(()=>{let E=j(l?.attributes?.volume_level);w.hidden=_.volume_button===!0||!je(l,4),w.disabled=u||v()||E===null,w.matches(":active")||(w.value=String(Math.round((E??0)*100))),Ze(w,"Volume"),w.setAttribute("aria-valuetext",`${w.value} %`)})}else if(a==="select"){let m=document.createElement("select");e.append(m),m.addEventListener("change",()=>f("select_option",{option:m.value}));let v;o.push(()=>{let _=l?.attributes?.options||[],k=JSON.stringify(_);k!==v&&(m.replaceChildren(..._.map(C=>new Option(C,C))),v=k),Ze(m,t.name||l?.attributes?.friendly_name||i),m.value=l?.state??"",m.disabled=u||!_.length})}return{update:b,dispose(){clearTimeout(c?.timer)}}}var Bt=`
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
`;function $a(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let r=typeof i=="string"&&e.states?.[i];return r?[i,r.state]:[i]})}function Mn(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var Ka=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function yt(e){return typeof e?.condition=="string"&&(!Ka.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function Wt(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:c,...p}=e;return c.length&&(p.weekday=c),p}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:r,...a}=e,o=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+r,u=c=>({...a,entity_id:c,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(u)}:u(o)}function Ja(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function Za(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function zi(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let r=t.condition??"state";if(yt(t))return i?.(t);if(["and","or","not"].includes(r)){if(!Array.isArray(t.conditions))return;let o=t.conditions.filter(l=>l?.enabled!==!1).map(l=>zi(e,l,n,i));if(r==="and")return Ja(o);let s=Za(o);return r==="not"&&s!==void 0?!s:s}if(r==="view_columns")return!0;if(r==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(r==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(r==="location"){let o=e.user?.id,s=o&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(t.locations)&&t.locations.includes(s.state)}let a=t.entity??t.entity_id??n;if(r==="state"){if(typeof a!="string")return;let o=e.states?.[a],s=o&&t.attribute?o.attributes?.[t.attribute]:o?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=$a(e,t.state??t.state_not).some(u=>s!=null&&u!=null&&String(s)===String(u));return t.state!=null?l:!l}if(r==="numeric_state"){if(t.above==null&&t.below==null)return;let o=t.below==null?1/0:Mn(e,t.below),s=t.above==null?-1/0:Mn(e,t.above);return(Array.isArray(a)?a:[a]).some(l=>{let u=e.states?.[l],c=Mn(e,t.attribute?u?.attributes?.[t.attribute]:u?.state);return Number.isFinite(c)&&c>s&&c<o})}}function we(e,t,n,i){return t==null?!0:Array.isArray(t)&&t.every(r=>zi(e,r,n,i)===!0)}var Vt=new WeakMap,Dt={action:"more-info"},Mi={action:"none"},Ga=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function Xa(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let a={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:a||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&Ga.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function Ya(e,t){let{fill:n,entity:i}=t;if(!n||n.enabled===!1||!["none","toggle"].includes(Rt(t)))return null;let r=e.states?.[i],a=j(r?.state),o=n.reference_entity&&e.states?.[n.reference_entity],s=j(n.reference_entity?o?.state:n.max);return n.reference_entity&&(r?.attributes?.unit_of_measurement??"")!==(o?.attributes?.unit_of_measurement??"")||a===null||s===null||s<=0?null:Math.min(100,Math.max(0,a/s*100))}function oe(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function xt(e,t){e.textContent!==t&&(e.textContent=t)}function Qa(e,t,n){if(!n||!t.includes("**")){xt(e,t);return}if(e.dataset.boldText===t&&e.querySelector("strong"))return;e.dataset.boldText=t;let i=t.split(/(\*\*[^*]+\*\*)/g);e.replaceChildren(...i.map(r=>{if(!r.startsWith("**")||!r.endsWith("**"))return document.createTextNode(r);let a=oe("strong");return a.textContent=r.slice(2,-2),a}))}function eo(e){let t=e.sub_buttons??e.sub_button;return(Array.isArray(t)?t:[...t?.main||[],...t?.bottom||[]]).flatMap(r=>Array.isArray(r?.buttons)?r.buttons:[r]).filter(Boolean).map((r,a)=>{let o=typeof r=="string"?{entity:r}:r,s=e.sub_button_styles?.[o.css_class]??e.sub_button_styles?.[a+1];return{...o,...s}})}function to(e,t,n,i,r,a){let o=n.entity||r.entity,s=n.type==="mode_badge"&&r.show_icon!==!1,l=n.type==="switch"||n.type==="toggle",u=oe("button",s?"mode-badge":l?"switch":"sub",s?t:e);u.dataset.pinIndex=String(a+1);let c=!l&&!s&&(n.icon||n.show_icon===!0||!n.show_state&&!n.name)?oe("span","sub-icon",u):null,p=l?null:oe("span","",u),g;return u.classList.toggle("flat",!!n&&(n.show_background===!1||n.color_thresholds?.background===!1)),l&&u.setAttribute("role","switch"),f=>{if(u.hidden=!we(f,n.visibility??n.conditions,o),u.hidden)return;let b=f.states?.[o],y=Pe(f,o,n.attribute),m=n.name??(n.show_name||s?b?.attributes?.friendly_name:"");s&&!n.name&&(m=b?.state==="on"?"Auto":b?.state==="off"?(f.language||"").startsWith("fr")?"Manuel":"Manual":"—");let v=n.show_state??(!c&&!m&&!l),_=[n.show_name===!1?"":m,v?y.text:""].filter(Boolean).join(" "),k=String(_||m||b?.attributes?.friendly_name||o||"—");if(u.setAttribute("aria-label",k),u.title=k,p&&xt(p,s?k.charAt(0):_),l&&u.setAttribute("aria-checked",String(b?.state==="on"||b?.state==="locked")),c){let d=n.icon||b?.attributes?.icon;(!c.firstChild||d!==g)&&(c.replaceChildren(d?ue(d):Ne(f,o,{})),g=d),c.firstChild?.localName==="ha-state-icon"&&(c.firstChild.hass=f,c.firstChild.stateObj=b),(n.color||n.icon_color||n.color_thresholds)&&(ke(c,{...n,show_background:!1},f,o),n.color_thresholds&&n.color_thresholds.background!==!1&&n.show_background!==!1&&(u.style.backgroundColor=`color-mix(in srgb, ${c.style.color} 16%, var(--surface))`))}s&&n.background&&(u.style.backgroundColor=G(n.background,"")),s&&n.color&&(u.style.color=G(n.color,""));let C=l||s?{action:"toggle"}:o?Dt:Mi;Q(u,f,i,o,{...n,tap_action:n.tap_action??C})}}function no(e,t){let n=oe("style");n.textContent=Bt;let i=oe("ha-card");e.replaceChildren(n,i);let r=oe("div","gauge",i),a=oe("button","main",i),o=oe("div","identity",i),s=oe("span","icon-box",o),l=oe("span","icon",s),u=oe("span","words",o),c=oe("span","name",u),p=oe("button","secondary",u),g=t.value_style==="button"&&!!t.entity,f=oe(t.entity?"button":"span","value",i),b=oe("span","reading",f),y=oe("span","unit",f),m=oe("div","subs",i),v=oe("div","controls",i);t.sub_buttons_position==="end"&&i.append(m);let _=qt(v,t,e.host),k=eo(t).map((w,E)=>to(m,s,w,e.host,t,E)),C=re(t),d,A;function P(w){let E=t.entity,h=w.states?.[E],O=Rt(t),S=t.compact_mode==="value",M=t.name??h?.attributes?.friendly_name??E??"—",z=!!E||[t.tap_action,t.hold_action,t.double_tap_action].some(Boolean),R=t.tap_action??(E?Dt:Mi);a.hidden=!z,a.setAttribute("aria-label",String(M)),Q(a,w,e.host,E,{...t,tap_action:R}),i.style.setProperty("--accent",G(t.color)),i.dataset.controlKind=O,i.classList.toggle("no-hover",t.hover===!1),i.classList.toggle("tinted",String(t.color_background).toLowerCase()==="true"),i.style.borderColor=G(t.border_color,"");let U=j(t.flat_button_padding);U!==null&&i.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,U))}px`);let ce=Ya(w,t);r.hidden=ce===null,ce!==null&&i.style.setProperty("--fill",`${ce}%`),c.hidden=t.show_name===!1,c.classList.toggle("two-lines",t.name_lines===2||!S),xt(c,String(M));let K=Pe(w,E,t.attribute);if(t.state!=null){let Z=String(t.state),pe=Z.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);K={text:Z,value:pe?pe[1].trim():Z,unit:pe?.[2]||"",numeric:j(Z)!==null||!!pe}}f.hidden=!S||t.show_state===!1||O==="number"||O==="climate"||!E&&t.state==null,f.classList.toggle("button",g),f.classList.toggle("flat",t.value_background===!1),f.classList.toggle("textual",!K.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(K.value)),E&&(Q(f,w,e.host,E,{tap_action:Dt}),f.setAttribute("aria-label",`${M} · ${K.text}`)),xt(b,K.value),xt(y,K.unit),y.hidden=!K.unit;let W=Te(w,t.secondary,E);t.secondary==null&&!S&&t.show_state!==!1&&(E||t.state!=null)&&(W.text=O==="media"&&h?.attributes?.media_title?[h.attributes.media_title,h.attributes.media_artist].filter(Boolean).join(" · "):K.text),p.hidden=!W.text,p.classList.toggle("multiline",t.multiline===!0),p.classList.toggle("action",!!W.entity),p.tabIndex=W.entity?0:-1,W.entity&&Q(p,w,e.host,W.entity,{tap_action:Dt}),Qa(p,W.text,t.secondary_bold);let $=[!!h,h?.attributes?.entity_picture,h?.attributes?.icon,w.themes?.darkMode];(!d||$.some((Z,pe)=>Z!==d[pe]))&&(l.replaceChildren(Ne(w,E,t)),d=$),l.firstChild?.localName==="ha-state-icon"&&(l.firstChild.hass=w,l.firstChild.stateObj=h),ke(l,Xa(t,h,O),w,E),l.hidden=t.show_icon===!1,A?.remove(),A=ae(w,t,C),A?(s.append(A),s.style.minWidth=l.hidden?"16px":""):s.style.minWidth="",s.hidden=l.hidden&&!A;for(let Z of k)Z(w);m.hidden=![...m.children].some(Z=>!Z.hidden),_.update(w),ge(i,w,t,C)}return{config:t,card:i,update:P,dispose:_.dispose}}function Ht(e,t,n){let i=Vt.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=no(e,t),Vt.set(e,i)),i.update(n)}function Ut(e){Vt.get(e)?.dispose(),Vt.delete(e)}var io=`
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
`,Li=new WeakMap;function me(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function ro(e){let t=Li.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=io;let i=me("ha-card","square"),r=me("button","surface"),a=me("div","body"),o=me("span","main-icon"),s=me("div","title"),l=me("button","value"),u=me("span","number"),c=me("span","unit");l.append(u,c);let p=me("button","secondary"),g=me("span","art");g.setAttribute("aria-hidden","true");let f=me("div","footer"),b=me("div","buttons"),y=me("span","alert");f.append(p,b),a.append(o,s,l,g,f),i.append(r,a,y),e.replaceChildren(n,i);let m={card:i,body:a,surface:r,icon:o,title:s,value:l,number:u,unit:c,secondary:p,art:g,buttons:b,alert:y,subViews:new Map};return Li.set(e,m),m}function $t(e,t){let n=t==null?"":String(t);e.textContent!==n&&(e.textContent=n)}function ao(e,t,n){if(e._signatureText===t&&e._signatureBold===n)return;e._signatureText=t,e._signatureBold=n;let r=(n?String(t).split(/(\*\*[^*\n]+\*\*)/g):[String(t)]).map((a,o)=>{if(o%2===0)return document.createTextNode(a);let s=document.createElement("strong");return s.textContent=a.slice(2,-2),s});e.replaceChildren(...r)}function Ln(e,t,n,i){let r=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,t.states?.[n]?.attributes?.entity_picture,t.states?.[n]?.attributes?.icon,!!t.states?.[n]]);e._signatureArt!==r&&(e.replaceChildren(Ne(t,n,i)),e._signatureArt=r);let a=e.firstElementChild;return a?.localName==="ha-state-icon"&&(a.hass=t,a.stateObj=t.states?.[n]),a}function oo(e){let t=e.sub_buttons;return Array.isArray(t)?t.map((n,i)=>{let r=typeof n=="string"?{entity:n}:n;if(!r||typeof r!="object")return null;let a=e.sub_button_styles||{};return{...a[r.css_class]??a[i+1]??{},...r,entity:r.entity||e.entity,index:i}}).filter(Boolean):[]}function so(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.show_attribute&&!n.attribute}function lo(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function co(e,t,n,i){let{buttons:r,card:a,subViews:o}=e,s=oo(n),l=s.filter(f=>we(i,f.visibility??f.conditions,f.entity)),u=new Set(l.map(f=>f.index));for(let[f,b]of o)u.has(f)||(b.element.remove(),o.delete(f));let c=null;for(let f of l){let b=o.get(f.index);if(!b){let E=me("button","sub"),h=me("span","sub-icon"),O=me("span","sub-label"),S=me("span","sub-alert");E.append(h,O,S),b={element:E,icon:h,label:O,badge:S},o.set(f.index,b)}let{element:y,icon:m,label:v,badge:_}=b;y.dataset.position=String(f.index+1),y.dataset.pinIndex=String(f.index+1),(y.previousElementSibling!==c||y.parentNode!==r)&&r.insertBefore(y,c?c.nextElementSibling:r.firstElementChild),c=y;let k=i.states?.[f.entity],C=f.type==="switch",d=f.name??k?.attributes?.friendly_name??f.entity??"",A=[];(f.show_name===!0||f.name&&f.show_name!==!1)&&A.push(d),(f.show_state||f.attribute||f.show_attribute)&&A.push(Pe(i,f.entity,f.attribute).text);let P=A.join(" · ");$t(v,P),v.hidden=!P||C,y.setAttribute("aria-label",[d,...A.filter(E=>E!==d)].filter(Boolean).join(" · ")),y.title=y.getAttribute("aria-label"),y.classList.toggle("switch",C),C?(y.setAttribute("role","switch"),y.setAttribute("aria-checked",["on","locked","open"].includes(k?.state)?"true":"false")):(y.removeAttribute("role"),y.removeAttribute("aria-checked")),m.hidden=f.show_icon===!1||C,m.hidden||Ln(m,i,f.entity,{icon:f.icon}),ke(y,{...f,color:f.color??n.color},i,f.entity);let w=ae(i,n,f.entity?[f.entity]:[]);_.replaceChildren(...w?[w]:[]),Q(y,i,t.host,f.entity,lo(f))}r.hidden=l.length===0;let p=n.controls==="measure",g=so(n,s);r.classList.toggle("measure",p),r.classList.toggle("corner",g),a.classList.toggle("has-buttons",l.length>0),a.classList.toggle("has-corner",g&&l.length>0),a.classList.toggle("reserve-detail",p&&n.reserve_measure_detail===!0)}var Ni={tap_action:{action:"more-info"}};function Pi(e,t,n){let i=ro(e),{card:r,surface:a,icon:o,title:s,value:l,number:u,unit:c,secondary:p,art:g,alert:f}=i,b=t.entity,y=n.states?.[b],m=t.name??y?.attributes?.friendly_name??b??"",v=Te(n,t.secondary,b),_=v.text.trim()!=="",k=t.state==null?Pe(n,b,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},C=t.unit??k.unit,d=t.illustration||t.image,A=!1;if(d){let h=Ln(g,n,b,t);A=!!h&&(h.localName==="img"||!!h.querySelector("img"))}g.hidden=!A,o.hidden=t.show_icon===!1||t.show_icon!==!0&&!!d,o.hidden||(Ln(o,n,b,{icon:t.icon}),ke(o,t,n,b)),r.classList.toggle("no-icon",o.hidden),r.classList.toggle("illustrated",A),r.classList.toggle("auto",t.auto_height===!0),r.classList.toggle("no-hover",t.hover===!1),r.classList.toggle("multiline",t.multiline===!0),r.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),r.classList.toggle("center-value",t.center_value_without_secondary===!0&&!_&&!t.auto_height&&!A&&t.controls!=="measure"),r.style.setProperty("--dp-accent",G(t.color));let P=G(t.border_color,"");r.style.boxShadow=P?"inset 0 0 0 2px "+P:"",$t(s,m),s.hidden=t.show_name===!1,s.title=m,$t(u,k.value),$t(c,C),l.hidden=t.show_state===!1||k.value==="",l.title=[k.value,C].filter(Boolean).join(" "),l.setAttribute("aria-label",[m,l.title].filter(Boolean).join(" · ")),Q(l,n,e.host,b,Ni),p.hidden=!_,ao(p,v.text,t.secondary_bold===!0),p.title=v.text,p.disabled=!v.entity,p.style.pointerEvents=v.entity?"":"none",v.entity&&Q(p,n,e.host,v.entity,Ni),a.setAttribute("aria-label",m),Q(a,n,e.host,b,t),co(i,e,t,n);let w=re(t),E=ae(n,t,w);f.classList.toggle("on-icon",!o.hidden),f.replaceChildren(...E?[E]:[]),ge(r,n,t,w)}var vt=new WeakMap,Ee={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},Pn=new Set(["off","standby"]),Oi=new Set(["switch","light","input_boolean","fan","remote"]),Ti={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},uo=`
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
`;function xe(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function Tn(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function We(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function po(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(Oi.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&We(t,Ee.volume)?"volume":["tv","projector"].includes(i)&&We(t,Ee.turn_on|Ee.turn_off)?"power":We(t,Ee.play|Ee.pause)?"play_pause":We(t,Ee.volume)?"volume":We(t,Ee.turn_on|Ee.turn_off)?"power":"none"}function Fi(e,t,n){if(!Tn(t))return;let i=e.entity.split(".")[0],r=Pn.has(t.state);if(n==="power"){let a=r?"turn_on":"turn_off";if(Oi.has(i)||i==="media_player"&&We(t,Ee[a]))return i+"."+a}if(i==="media_player"){if(n==="volume"&&We(t,Ee.volume))return"media_player.volume_set";if(n==="play_pause"){let a=t.state==="playing"||t.state==="buffering";if(We(t,a?Ee.pause:Ee.play))return a?"media_player.media_pause":"media_player.media_play"}}}function mo(e){let t=Math.floor(e);if(typeof e!="number"||!Number.isFinite(t)||t<0)return"";let n=i=>String(i).padStart(2,"0");return t>=3600?Math.floor(t/3600)+":"+n(Math.floor(t/60)%60)+":"+n(t%60):Math.floor(t/60)+":"+n(t%60)}function fo(e,t,n,i){if(t.secondary===!1)return"";if(t.secondary!=null)return Te(e,t.secondary,t.entity).text;if(!Tn(n))return Se(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!Pn.has(n.state)&&r.media_title?[r.media_title,mo(r.media_position)].filter(Boolean).join(" · "):Se(e,t.entity)}function ji(e,t){let{current:n,host:i}=e,r=Fi(n.item,n.entity,n.mode);if(!r)return;let a={action:"perform-action",perform_action:r,target:{entity_id:n.item.entity}};r.endsWith(".volume_set")&&(a.data={volume_level:t/100}),ye(n.hass,i,n.item.entity,a,t==null?e.command:e.input)}function ho(e){let t=xe("article","activity"),n=xe("button","main"),i=xe("span","art"),r=xe("span","copy"),a=xe("span","name"),o=xe("span","detail");r.append(a,o),n.append(i,r);let s=xe("button","command"),l=ue("mdi:power");s.append(l);let u=xe("label","volume"),c=xe("input","level"),p=xe("output","percentage");c.type="range",c.min=0,c.max=100,c.step=1,p.setAttribute("aria-hidden","true"),u.append(c,p),t.append(n,s,u);let g={el:t,host:e,main:n,art:i,name:a,detail:o,command:s,glyph:l,volume:u,input:c,output:p};s.addEventListener("click",()=>ji(g)),c.addEventListener("pointerdown",()=>{clearTimeout(g.reconcile),g.dragging=!0});for(let f of["pointerup","pointercancel","lostpointercapture","blur"])c.addEventListener(f,()=>{g.dragging=!1});return c.addEventListener("input",()=>{p.textContent=c.value+" %"}),c.addEventListener("change",()=>{ji(g,Number(c.value)),clearTimeout(g.reconcile),g.reconcile=setTimeout(()=>{!g.dragging&&g.el.isConnected&&g.serverLevel!=null&&(c.value=String(g.serverLevel),p.textContent=g.serverLevel+" %")},2e3)}),g}function go(e,t,n,i,r){let a=e.current?.hass,o=e.policyParent!==n||e.policyItem!==t;if(!o&&a&&a.connection===i.connection&&a.locale===i.locale&&a.themes===i.themes&&a.entities===i.entities&&a.config===i.config&&a.localize===i.localize&&a.language===i.language&&e.ids.every(f=>a.states?.[f]===i.states?.[f])&&e.alertSensors.every(f=>a.states?.[f]===i.states?.[f]))return;let s=i.states?.[t.entity],l=po(t,s);e.current={hass:i,item:t,entity:s,mode:l};let u=t.name??s?.attributes?.friendly_name??t.entity;e.el.setAttribute("aria-label",u),e.name.textContent=u,e.detail.textContent=fo(i,t,s,l),e.main.title=[u,e.detail.textContent].filter(Boolean).join(" · "),Q(e.main,i,e.host,t.entity,t);let c=JSON.stringify([t.entity,t.illustration||t.image,t.icon,s?.attributes?.entity_picture,s?.attributes?.icon,i.themes?.darkMode,!!s]);if(e.artKey!==c){let f=Ne(i,t.entity,t);e.artwork?e.artwork.replaceWith(f):e.art.append(f),e.artwork=f,e.artKey=c}else e.artwork.localName==="ha-state-icon"&&(e.artwork.hass=i,e.artwork.stateObj=s);o&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:gt(n.alert_manager,t.alert_manager)},e.alertSensors=It(e.policy),e.ids=re(t));let p=e.alertSensors.map(f=>i.states?.[f]);if(o||e.lang!==r||p.some((f,b)=>e.sources[b]!==f)){let f=ae(i,e.policy,e.ids);e.badge?.remove(),f&&e.art.append(f),e.badge=f,e.sources=p,e.lang=r,ge(e.el,i,e.policy,e.ids)}let g=Fi(t,s,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let f=["playing","buffering"].includes(s?.state),b=Tn(s)&&!Pn.has(s.state);e.glyph.icon=l==="power"?"mdi:power":f?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!g;let y=l==="power"?r[b?5:4]:r[f?7:6];e.command.title=y+" · "+u,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(b)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let f=s?.attributes?.volume_level,b=typeof f=="number"&&Number.isFinite(f),y=b?Math.round(Math.max(0,Math.min(1,f))*100):null;e.input.disabled=!g||!b,e.input.setAttribute("aria-label",r[8]+" · "+u);let m=y!==e.serverLevel;e.serverLevel=y,!e.dragging&&m&&(e.input.value=String(y??0),e.output.textContent=b?y+" %":"—")}}function Nn(e){let{rail:t,prev:n,next:i}=e,r=t.scrollWidth>t.clientWidth+1;n.hidden=i.hidden=!r;let a=Math.abs(t.scrollLeft);n.disabled=a<=1,i.disabled=a>=t.scrollWidth-t.clientWidth-1}function Ii(e,t){let{rail:n}=e,i=n.firstElementChild?.getBoundingClientRect().width;if(!i)return;let r=getComputedStyle(n).direction==="rtl"?-1:1;n.scrollBy({left:t*r*(i+7),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function bo(e){let t=document.createElement("style");t.textContent=uo;let n=xe("div","carousel"),i=xe("div","rail");i.tabIndex=0,i.setAttribute("role","region");let r=xe("button","step"),a=xe("button","step"),o=xe("div","empty");r.append(ue("mdi:chevron-left")),a.append(ue("mdi:chevron-right")),r.hidden=a.hidden=!0,n.append(r,i,a,o),e.replaceChildren(t,n);let s={root:e,frame:n,rail:i,prev:r,next:a,empty:o,rows:new Map,subscriptions:new Map};return r.addEventListener("click",()=>Ii(s,-1)),a.addEventListener("click",()=>Ii(s,1)),i.addEventListener("scroll",()=>Nn(s),{passive:!0}),s.observer=new ResizeObserver(()=>Nn(s)),s.observer.observe(i),vt.set(e,s),s}function Ri(e){for(let t of e.subscriptions.values())t.disposed=!0,t.stop?.();e.subscriptions.clear()}function yo(e,t,n){if(e.config===t&&e.connection===n.connection)return;e.connection!==n.connection&&Ri(e);let i=new Map;e.itemRules=new WeakMap,e.config=t,e.connection=n.connection;function r(){e.refreshPending||(e.refreshPending=!0,queueMicrotask(()=>{e.refreshPending=!1,vt.get(e.root)===e&&jn(e.root,e.config,e.hass)}))}function a(o,s,l){if(!o||o.enabled===!1)return;let u=o.condition==="screen"&&typeof o.media_query=="string",c=yt(o)&&n.connection?.subscribeMessage;if(!u&&!c){Array.isArray(o.conditions)&&o.conditions.forEach(y=>a(y,s,l));return}let p=u?o:Wt(o,s.entity),g=JSON.stringify(p),f=i.get(g)??e.subscriptions.get(g),b=f??{};if(i.set(g,b),l.set(o,b),!f)if(u){let y=matchMedia(o.media_query);y.addEventListener("change",r),b.stop=()=>y.removeEventListener("change",r)}else n.connection.subscribeMessage(y=>{if(b.disposed)return;let m=typeof y.result=="boolean"?y.result:void 0;b.result!==m&&(b.result=m,r())},{type:"subscribe_condition",condition:p}).then(y=>{if(b.disposed)return y();b.stop=y}).catch(()=>{})}for(let o of t.items??[])if(Array.isArray(o?.visibility)){let s=new Map;e.itemRules.set(o,s),o.visibility.forEach(l=>a(l,o,s))}for(let[o,s]of e.subscriptions)i.has(o)||(s.disposed=!0,s.stop?.());e.subscriptions=i}function qi(e,t){let n=e.root.host;if(t&&!n.hidden)e.ownsHidden=!0,n.hidden=!0;else if(!t&&e.ownsHidden)e.ownsHidden=!1,n.hidden=!1;else return;n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:!n.hidden},bubbles:!0,composed:!0}))}function Bi(e){let t=vt.get(e);if(t){vt.delete(e),Ri(t),t.observer.disconnect();for(let n of t.rows.values())clearTimeout(n.reconcile);qi(t,!1)}}function jn(e,t,n){let i=vt.get(e)??bo(e);i.hass=n,yo(i,t,n);let r=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],a=Ti[r]??Ti.en;i.prev.setAttribute("aria-label",a[2]),i.next.setAttribute("aria-label",a[3]),i.rail.setAttribute("aria-label",t.name??a[0]);let o=new Map;for(let[l,u]of(t.items??[]).entries())typeof u?.entity=="string"&&we(n,u.visibility,u.entity,c=>i.itemRules.get(u)?.get(c)?.result)&&o.set(l,u);for(let[l,u]of i.rows)o.has(l)||(clearTimeout(u.reconcile),u.el.remove(),i.rows.delete(l));let s=null;for(let[l,u]of o){let c=i.rows.get(l);c||(c=ho(e.host),c.el.dataset.pinIndex=String(l+1),i.rows.set(l,c),i.rail.insertBefore(c.el,s?s.nextElementSibling:i.rail.firstElementChild)),go(c,u,t,n,a),s=c.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=a[1],qi(i,!o.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview),Nn(i)}var Wi=new WeakMap,xo=new Set(["tap_action","hold_action","double_tap_action","visibility","alert_manager","pin","signature_pin","reactions","signature_reactions"]),vo=e=>typeof e=="string"&&/{[{%#]/.test(e);function Di(e){let t=[];function n(i,r,a){if(vo(i))t.push({path:r,template:i,entity:a});else if(i&&typeof i=="object"){let o=e.layout==="flow"&&r.at(-2)==="slots"?i.primary:null,s=typeof o=="string"&&o.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],l=i.entity||s||a;for(let[u,c]of Object.entries(i))u!=="entity"&&!xo.has(u)&&n(c,[...r,u],l)}}return n(e,[],e.entity),t}function wo(e,t,n){let i=Wi.get(e);i||Wi.set(e,i=new Map);let r=JSON.stringify([t.template,t.entity||""]),a=i.get(r);if(!a){a={listeners:new Set,value:""},i.set(r,a);let o={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(o.variables={entity:t.entity,config:{entity:t.entity}}),a.subscription=Promise.resolve().then(()=>e.subscribeMessage(s=>{let l=s.error?"":s.result??"";if(l!==a.value){a.value=l;for(let u of a.listeners)u(l)}},o)).catch(()=>{})}return a.listeners.add(n),n(a.value),()=>{a.listeners.delete(n),a.listeners.size||(i.delete(r),a.subscription.then(o=>o?.()).catch(()=>{}))}}function Vi(e,t,n,i){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),a=[];for(let o of t){let s=o.path.slice(0,-1).reduce((p,g)=>p[g],r),l=o.path.at(-1),u=[...new Set(Array.from(o.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),p=>p[1]||p[2]))],c=l==="secondary"&&u.length===1;s[l]=c?{text:"",entity:u[0]}:"",n?.subscribeMessage&&a.push(wo(n,o,p=>{(c?s[l].text:s[l])!==p&&(s[l]=c?{text:p,entity:u[0]}:p,i())}))}return{config:r,dispose(){for(let o of a)o()}}}var Hi=new WeakMap;function De(e,t){Hi.set(e,t),JSON.stringify(e.data)!==JSON.stringify(t)&&(e.data=structuredClone(t))}function tt(e){return Hi.get(e)??{}}var nt={tiles:["compact","square","room","panel"],activities:["activities"],structure:["header","navigation"],weather:["weather","wind_rose"],flow:["flow","energy_balance"]},On=e=>Object.keys(nt).find(t=>nt[t].includes(e))??"tiles",Kt=e=>e?.layout??"compact";function Fn(e){let t=Kt(e);return["compact","panel"].includes(t)&&["hue","irrigation"].includes(e?.preset)?e.preset:t}var In=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Ui(e){let t=Kt(e);if(!e||!Object.values(nt).some(n=>n.includes(t)))throw Error("Signature Cards: unknown layout.");if(e.preset&&!["hue","irrigation"].includes(e.preset))throw Error("Signature Cards: unknown equipment preset.");if(e.preset&&!["compact","panel"].includes(t))throw Error("Signature Cards: equipment presets use compact or panel.");if(e.entity&&!In(e.entity))throw Error("Signature Cards: invalid entity.");if(!e.preset){if((t==="square"||t==="compact"&&e.state==null&&!e.name)&&!In(e.entity))throw Error("Signature Cards: choose an entity.");if(t==="activities"&&(!Array.isArray(e.items)||e.items.some(n=>!In(n?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(t==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}}function $i(e){let t=Fn(e);return t==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:t==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:["compact","activities","energy_balance"].includes(t)||t==="weather"&&(e.presentation??"strip")==="strip"?1:"auto",min_columns:t==="activities"?4:3,min_rows:1}}var Ki={family:["Famille","Family"],preset:["Préréglage","Preset"],path:["Chemin ou #popup","View path or #popup"],variant:["Présentation","Presentation"],room_mode:["Disposition","Arrangement"],room_control_columns:["Colonnes de commandes","Control columns"],temperature_entity:["Température","Temperature"],humidity_entity:["Humidité","Humidity"],media_layout:["Lecteur média","Media layout"],information:["Informations","Readings"],media_progress:["Progression de lecture","Playback progress"],footer_width:["Largeur de la barre (px)","Bar width (px)"],footer_bottom_offset:["Marge inférieure (px)","Bottom offset (px)"],mobile_margin:["Marge mobile (px)","Mobile margin (px)"],mode:["Mode éclairage","Light mode"],role:["Vue arrosage","Irrigation view"],calendar:["Calendrier","Calendar"],stations:["Stations","Stations"],popup:["Popup associée","Linked popup"],logging_entity:["Entité de journalisation","Logging entity"],logging_attribute:["Attribut du journal","Logging attribute"],selected:["Sélection","Selected"],palette:["Palette","Palette"],lights:["Lumières","Lights"],scenes:["Scènes","Scenes"],pin:["Protection par code PIN","PIN protection"],reactions:["Réactions","Reactions"],links:["Destinations","Destinations"],addLink:["Ajouter une destination","Add destination"],newLink:["Nouvelle destination","New destination"]},ne=(e,t,n)=>[e,t,n],Ji=[ne("tiles","Tuiles et équipements","Tiles and equipment"),ne("activities","Activités","Activities"),ne("structure","Structure du dashboard","Dashboard structure"),ne("weather","Météo","Weather"),ne("flow","Flux et bilans","Flows and balances")],Zi=[ne("compact","Compact","Compact"),ne("square","Carré","Square"),ne("room","Pièce","Room"),ne("panel","Panneau","Panel"),ne("activities","Carrousel","Carousel"),ne("header","En-tête","Header"),ne("navigation","Barre de navigation","Navigation bar"),ne("weather","Prévisions","Forecast"),ne("wind_rose","Rose des vents","Wind rose"),ne("flow","Schéma de flux","Flow diagram"),ne("energy_balance","Bilan journalier","Daily balance")],Gi=[ne("default","Aucun","None"),ne("hue","Éclairage Hue","Hue lighting"),ne("irrigation","Arrosage","Irrigation")],it=(...e)=>e.map(t=>Array.isArray(t)?ne(...t):ne(t,t,t)),Xi={room_mode:it(["classic","Classique","Classic"],["illustrated","Illustrée","Illustrated"]),media_layout:it(["classic","Classique","Classic"],["aligned","Aligné","Aligned"],["expanded","Étendu","Expanded"]),mode:it(["light","Lumière","Light"],["brightness","Luminosité","Brightness"],["scene","Scène","Scene"],["animation","Animation","Animation"],["popup","Groupe de lumières","Light group"]),role:it(["next","Prochain départ","Next start"],["history","Historique","History"],["empty","État du calendrier","Calendar status"],["weekdays","Jours de la semaine","Weekdays"])};function Yi(e){switch(e.preset||e.layout){case"room":return["room_mode","temperature_entity","humidity_entity","room_control_columns"];case"panel":return[["variant",it(["classic","Classique","Classic"],["heading","Titre","Heading"],["strip","Bandeau","Strip"])],"information","media_layout","media_progress"];case"header":return[["variant",it(["page","Page","Page"],["section","Section","Section"])]];case"navigation":return["footer_width","footer_bottom_offset","mobile_margin"];case"irrigation":return["role","calendar","stations","popup","logging_entity","logging_attribute"];case"hue":return["mode",...e.mode==="popup"?["lights","scenes"]:e.mode==="scene"?["palette","selected"]:[]];default:return[]}}function rt(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,o=>o.charCodeAt(0)),r=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(r/2**(8*o))&255);let a=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let m=0;m<16;m++){let v=o+m*4;s[m]=i[v]<<24|i[v+1]<<16|i[v+2]<<8|i[v+3]}for(let m=16;m<64;m++){let v=s[m-15],_=s[m-2],k=a(v,7)^a(v,18)^v>>>3,C=a(_,17)^a(_,19)^_>>>10;s[m]=s[m-16]+k+s[m-7]+C>>>0}let[l,u,c,p,g,f,b,y]=n;for(let m=0;m<64;m++){let v=a(g,6)^a(g,11)^a(g,25),_=g&f^~g&b,k=y+v+_+t[m]+s[m]>>>0,C=a(l,2)^a(l,13)^a(l,22),d=l&u^l&c^u&c,A=C+d>>>0;y=b,b=f,f=g,g=p+k>>>0,p=c,c=u,u=l,l=k+A>>>0}[l,u,c,p,g,f,b,y].forEach((m,v)=>{n[v]=n[v]+m>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var _o={en:{enabled:"Protect actions with a PIN",scope:"Protected actions",card:"Whole card",buttons:"Sub-buttons only",sub_buttons:"Sub-buttons (empty for all)",users:"Home Assistant accounts (empty for everyone)",code:"New PIN",save:"Save PIN",replace:"Replace PIN",present:"A PIN is configured.",missing:"Set a PIN to allow protected actions.",invalid:"Use digits only.",button:"Sub-button"},fr:{enabled:"Protéger les actions par un PIN",scope:"Actions à protéger",card:"Toute la carte",buttons:"Sous-boutons uniquement",sub_buttons:"Sous-boutons (vide pour tous)",users:"Comptes Home Assistant (vide pour tout le monde)",code:"Nouveau code PIN",save:"Enregistrer le code",replace:"Remplacer le code",present:"Un code PIN est défini.",missing:"Définissez un code pour autoriser les actions protégées.",invalid:"Utilisez uniquement des chiffres.",button:"Sous-bouton"}};function ko(e,t){let n={...e&&typeof e=="object"?e:{},...t};return!n.code_hash&&/^[0-9]+$/.test(String(n.code??""))&&(n.code_hash=rt(String(n.code))),delete n.code,delete n.new_code,n}function Qi(e,t){let n=new Map(e.map(i=>[i.value,i]));for(let i of t)n.has(i)||n.set(i,{value:i,label:i});return[...n.values()]}var er=e=>Array.isArray(e)?e.map(String):[],Rn=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._input&&this._value?.code_hash!==t?.code_hash&&(this._input.value=""),this._value=t,this._render()}set cardConfig(t){this._cardConfig=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}disconnectedCallback(){this._input&&(this._input.value="")}_build(){let t=document.createElement("ha-form");t.computeLabel=u=>u.label,t.addEventListener("value-changed",u=>{if(u.stopPropagation(),u.target!==t)return;let c={},p=tt(t);for(let g of t.schema){let f=g.name,b=u.detail.value[f]??(g.selector.select?.multiple?[]:p[f]);JSON.stringify(b)!==JSON.stringify(p[f])&&(c[f]=b)}Object.keys(c).length&&this._emit(c)}),this._form=t;let n=document.createElement("label"),i=document.createElement("span"),r=document.createElement("input");r.type="password",r.autocomplete="new-password",r.inputMode="numeric",r.addEventListener("input",()=>this._updateCode()),n.append(i,r);let a=document.createElement("button");a.type="button",a.addEventListener("click",()=>{if(!/^[0-9]+$/.test(r.value))return;let u=rt(r.value);r.value="",this._emit({code_hash:u})});let o=document.createElement("span");o.setAttribute("role","status");let s=document.createElement("div");s.append(n,a,o);let l=document.createElement("style");l.textContent=":host{display:block}div{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:end}div[hidden]{display:none}label{display:grid;gap:4px}input,button{box-sizing:border-box;min-height:44px;border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;color:var(--primary-text-color);background:var(--secondary-background-color);font:inherit}input{width:100%}button{cursor:pointer}button:disabled{opacity:.55}span[role=status]{grid-column:1/-1;color:var(--secondary-text-color);font-size:.875em}",this.shadowRoot.append(l,t,s),Object.assign(this,{_controls:s,_input:r,_inputLabel:i,_save:a,_status:o})}_emit(t){this._value=ko(this._value,t),this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._value},bubbles:!0,composed:!0}))}_loadUsers(){let t=this._hass,n=t.user?.id;if(this._connection===t.connection&&this._user===n&&this._admin===t.user?.is_admin||(this._connection=t.connection,this._user=n,this._admin=t.user?.is_admin,this._users=[],!this._admin||!t.callWS))return;let i=t.connection;t.callWS({type:"config/auth/list"}).then(r=>{this._connection!==i||this._user!==n||!this._admin||(this._users=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{})}_updateCode(){let t=!!(this._value?.code_hash||this._value?.code!=null),n=this._input.value;this._save.disabled=!/^[0-9]+$/.test(n),this._save.textContent=t?this._words.replace:this._words.save,this._status.textContent=n&&this._save.disabled?this._words.invalid:t?this._words.present:this._words.missing}_render(){if(!this.isConnected||!this._hass)return;this._form||this._build();let t=this._form,n=this._value||{},i=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",r=this._words=_o[i],a=!!this._value&&n.enabled!==!1,o=[{name:"enabled",label:r.enabled,selector:{boolean:{}}}],s={enabled:a};if(a){this._loadUsers();let u=n.scope==="sub_buttons"?"sub_buttons":"card";if(o.push({name:"scope",label:r.scope,selector:{select:{options:[{value:"card",label:r.card},{value:"sub_buttons",label:r.buttons}]}}}),s.scope=u,u==="sub_buttons"){let g=this._cardConfig||{},f=g.sub_buttons??g.items??g.sub_button,y=(Array.isArray(f)?f:[...f?.main||[],...f?.bottom||[]]).flatMap(m=>m?.buttons??m?.group??[m]).map((m,v)=>{let _=typeof m=="string"?m:m?.entity,k=m?.name||this._hass.states?.[_]?.attributes?.friendly_name||_||r.button;return{value:String(v+1),label:v+1+" · "+k}});s.sub_buttons=er(n.sub_buttons),o.push({name:"sub_buttons",label:r.sub_buttons,selector:{select:{multiple:!0,custom_value:!0,options:Qi(y,s.sub_buttons)}}})}let c=this._hass.user,p=this._users?.length?this._users:c?.id?[{value:c.id,label:c.name||c.id}]:[];s.users=er(n.users),o.push({name:"users",label:r.users,selector:{select:{multiple:!0,custom_value:!0,options:Qi(p,s.users)}}})}let l=JSON.stringify(o);l!==this._signature&&(this._signature=l,t.schema=o),De(t,s),t.hass=this._hass,this._controls.hidden=!a,a||(this._input.value=""),this._inputLabel.textContent=r.code,this._updateCode()}};customElements.get("signature-pin-editor")||customElements.define("signature-pin-editor",Rn);var So={en:{enabled:"Enable reactions",rule_enabled:"Enable rule",users:"Home Assistant accounts (empty for everyone)",name:"Rule name",trigger:"Trigger",template:"Jinja template",event:"Home Assistant event (administrators)",idle:"Inactivity",event_type:"Event type",event_data:"Event data filter",seconds:"Seconds without interaction",action:"Action",on_change:"Trigger on every change of value",fire_on_load:"Trigger on the first active result",delay:"Delay before the action",return_after:"Return after",return_on_false:"Return when the template becomes inactive",return_mode:"Return destination",previous:"Previous page",custom:"Custom action",return_action:"Return action",add:"Add a rule",remove:"Remove",up:"Move up",down:"Move down",rule:"Rule"},fr:{enabled:"Activer les réactions",rule_enabled:"Activer la règle",users:"Comptes Home Assistant (vide pour tout le monde)",name:"Nom de la règle",trigger:"Déclencheur",template:"Expression Jinja",event:"Événement Home Assistant (administrateurs)",idle:"Inactivité",event_type:"Nom de l’événement",event_data:"Filtre des données de l’événement",seconds:"Secondes sans interaction",action:"Action",on_change:"Déclencher à chaque nouvelle valeur",fire_on_load:"Déclencher dès le premier résultat actif",delay:"Délai avant l’action",return_after:"Revenir après",return_on_false:"Revenir lorsque le template devient inactif",return_mode:"Destination du retour",previous:"Page précédente",custom:"Action personnalisée",return_action:"Action de retour",add:"Ajouter une règle",remove:"Supprimer",up:"Monter",down:"Descendre",rule:"Règle"}},Wn=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function fe(e,t,n){return{name:e,label:t,selector:n}}var tr=e=>({select:{options:e}}),nr={ui_action:{default_action:"none"}},qn=e=>({number:{min:e,max:86400,mode:"box",unit_of_measurement:"s"}});function or(e,t,n){let i=new Map(t.map(r=>[r.value,r]));for(let r of Array.isArray(n)?n:[])i.has(r)||i.set(r,{value:r,label:r});return fe("users",e.users,{select:{multiple:!0,custom_value:!0,options:[...i.values()]}})}function Ao(e,t,n){let i=[fe("enabled",t.rule_enabled,{boolean:{}}),fe("name",t.name,{text:{}}),or(t,n,e.users),fe("trigger",t.trigger,tr(["template","event","idle"].map(r=>({value:r,label:t[r]}))))];return e.trigger==="template"&&i.push(fe("template",t.template,{template:{}}),fe("on_change",t.on_change,{boolean:{}}),fe("fire_on_load",t.fire_on_load,{boolean:{}})),e.trigger==="event"&&i.push(fe("event_type",t.event_type,{text:{}}),fe("event_data",t.event_data,{object:{}})),e.trigger==="idle"&&i.push(fe("seconds",t.seconds,qn(1))),i.push(fe("action",t.action,nr),fe("delay",t.delay,qn(0)),fe("return_after",t.return_after,qn(0))),e.trigger==="template"&&i.push(fe("return_on_false",t.return_on_false,{boolean:{}})),(Number(e.return_after)>0||e.return_on_false||e.return_action||e.return_mode==="action")&&(i.push(fe("return_mode",t.return_mode,tr([{value:"previous",label:t.previous},{value:"action",label:t.custom}]))),sr(e)==="action"&&i.push(fe("return_action",t.return_action,nr))),i}function sr(e){return e.return_mode==="previous"?"previous":e.return_mode==="action"||e.return_action?"action":"previous"}function ir(e,t,n,i){Wn(e.schema,n)||(e.schema=n);let r={};for(let{name:a}of n)i[a]!==void 0&&(r[a]=i[a]);De(e,r),e.hass=t}function rr(e){let t=document.createElement("ha-form");return t.computeLabel=n=>n.label,t.addEventListener("value-changed",n=>{if(n.stopPropagation(),n.target!==t||!n.detail?.value)return;let i={},r=tt(t);for(let{name:a}of t.schema){let o=n.detail.value[a];Wn(o,r[a])||(i[a]=o)}Object.keys(i).length&&e(i)}),t}function ar(e,t){let n={...e};for(let[i,r]of Object.entries(t))r===void 0||r===""||r===null?delete n[i]:n[i]=r;return n}var Bn=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._accounts=[]}set value(t){this._value=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}_emit(t){Wn(this._value,t)||(this._value=t,this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t},bubbles:!0,composed:!0})))}_rules(){return Array.isArray(this._value?.rules)?this._value.rules:[]}_updateRules(t){this._emit({...this._value,rules:t})}_build(){let t=document.createElement("style");t.textContent=":host{display:block}details{margin:8px 0;padding:8px;border:1px solid var(--divider-color,#888);border-radius:8px}summary{cursor:pointer;min-height:32px;line-height:32px}button{cursor:pointer;font:inherit;color:var(--primary-text-color);background:var(--secondary-background-color);border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;min-height:40px}button:disabled{opacity:.5}.actions{display:flex;flex-wrap:wrap;gap:4px;margin-block:8px}",this._global=rr(n=>this._emit(ar(this._value,n))),this._list=document.createElement("div"),this._add=document.createElement("button"),this._add.type="button",this._add.addEventListener("click",()=>{this._updateRules([...this._rules(),{trigger:"template",template:"{{ false }}",action:{action:"none"}}]),this._rows.at(-1).row.open=!0}),this.shadowRoot.append(t,this._global,this._list,this._add)}_createRow(){let t=document.createElement("details"),n=document.createElement("summary"),i={row:t,summary:n};i.form=rr(a=>{let o=[...this._rules()],s=this._rows.indexOf(i);s<0||(o[s]=ar(o[s],a),this._updateRules(o))});let r=document.createElement("div");r.className="actions";for(let a of["up","down","remove"]){let o=document.createElement("button");o.type="button",o.addEventListener("click",()=>{let s=[...this._rules()],l=this._rows.indexOf(i);if(l<0)return;let u=l+(a==="up"?-1:1);a==="remove"?s.splice(l,1):u>=0&&u<s.length&&([s[l],s[u]]=[s[u],s[l]]),this._updateRules(s),a!=="remove"&&(i.row.open=!1,this._rows[u].row.open=!0,this._rows[u].summary.focus())}),r.append(o),i[a]=o}t.append(n,i.form,r),this._list.append(t),this._rows.push(i)}_loadAccounts(){let{user:t,connection:n,callWS:i}=this._hass;this._identity===t?.id&&this._admin===t?.is_admin&&this._connection===n||(Object.assign(this,{_identity:t?.id,_admin:t?.is_admin,_connection:n}),this._accounts=t?.id?[{value:t.id,label:t.name||t.id}]:[],!(!t?.is_admin||!i)&&this._hass.callWS({type:"config/auth/list"}).then(r=>{this._identity!==t.id||this._connection!==n||!this._admin||(this._accounts=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{}))}_render(){if(!this.isConnected||!this._hass)return;this._global||this._build();let t=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=So[t],i=!!this._value&&this._value.enabled!==!1,r=[fe("enabled",n.enabled,{boolean:{}})];if(i&&(this._loadAccounts(),r.push(or(n,this._accounts,this._value.users))),ir(this._global,this._hass,r,{...this._value,enabled:i}),this._list.hidden=this._add.hidden=!i,this._add.textContent=n.add,!i)return;let a=this._rules();for(;this._rows.length<a.length;)this._createRow();for(;this._rows.length>a.length;)this._rows.pop().row.remove();a.forEach((o,s)=>{let l=o||{},u=this._rows[s];u.summary.textContent=l.name||n.rule+" "+(s+1)+(l.trigger?" · "+(n[l.trigger]||l.trigger):"");for(let c of["up","down","remove"])u[c].textContent=n[c];u.up.disabled=s===0,u.down.disabled=s===a.length-1,ir(u.form,this._hass,Ao(l,n,this._accounts),{...l,enabled:l.enabled!==!1,return_mode:sr(l)})})}};customElements.get("signature-reactions-editor")||customElements.define("signature-reactions-editor",Bn);var lr=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),Jt=e=>!!(e&&typeof e=="object"&&!Array.isArray(e)),Zt=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),Co=(e,t)=>Object.hasOwn(e??{},t),Dn=e=>e==null||e==="",Hn={text:{}},ot={entity:{}},Eo={entity:{multiple:!0}},st={boolean:{}},Vn={ui_action:{}},ze=(e,t,n=1)=>({number:{mode:"box",...e==null?{}:{min:e},...t==null?{}:{max:t},step:n}}),at=(e,t=!1)=>({choices:e,multiple:t}),F=(e,t,n,i=Hn,r={})=>({name:e,fr:t,en:n,selector:i,...r}),Un=[["apparent_temperature","Ressenti","Feels like"],["humidity","Humidité","Humidity"],["pressure","Pression","Pressure"],["wind_speed","Vent","Wind speed"],["wind_gust_speed","Rafales","Wind gusts"],["wind_bearing","Direction du vent","Wind direction"],["precipitation","Précipitations","Precipitation"],["uv_index","Indice UV","UV index"]],zo=new Set(Un.map(([e])=>e));function Ve(e,t,n,i,r){return{id:e,fr:t,en:n,scope:i,fields:r}}var wt=[],Mo=[["Haut gauche","Top left"],["Milieu gauche","Middle left"],["Bas gauche","Bottom left"],["Haut droite","Top right"],["Milieu droite","Middle right"],["Bas droite","Bottom right"]],Lo=[F("enabled","Afficher cet emplacement","Show this slot",st,{kind:"slot_enabled"}),F("name","Nom","Name"),F("icon","Icône","Icon",{icon:{}}),F("color","Couleur","Color"),F("primary_entity","Entité principale","Primary entity",ot,{key:"primary",kind:"entity_src"}),F("primary_text","Valeur principale en texte ou modèle","Primary text or template",Hn,{key:"primary",kind:"text_src"}),F("primary_unit","Unité principale","Primary unit"),F("primary_precision","Décimales de la valeur principale","Primary decimals",ze(0,6)),F("secondary_entity","Entité secondaire","Secondary entity",ot,{key:"secondary",kind:"entity_src"}),F("secondary_text","Valeur secondaire en texte ou modèle","Secondary text or template",Hn,{key:"secondary",kind:"text_src"}),F("secondary_unit","Unité secondaire","Secondary unit"),F("secondary_precision","Décimales de la valeur secondaire","Secondary decimals",ze(0,6)),F("flow_entity","Entité contrôlant les flèches","Entity controlling arrows",ot),F("flow_unit","Unité du flux","Flow unit"),F("invert_flow","Inverser le sens du flux","Reverse flow direction",st,{fallback:!1}),F("animate","Animer les flèches","Animate arrows",st,{fallback:!0}),F("tap_action","Appui sur le bloc","Slot tap action",Vn),F("primary_tap_action","Appui sur la valeur principale","Primary tap action",Vn),F("secondary_tap_action","Appui sur la valeur secondaire","Secondary tap action",Vn)],No=[["imports","Import depuis le réseau","Grid imports"],["solar","Production solaire","Solar generation"],["discharges","Décharge des batteries","Battery discharge"],["charges","Charge des batteries","Battery charging"],["exports","Injection vers le réseau","Grid exports"]];function Po(e){switch(e){case"flow":return[Ve("main","","",wt,[F("height","Hauteur à trois rangées (px)","Three-row height (px)",ze(280,600)),F("deadband","Seuil minimal d’animation","Animation deadband",ze(0,null,"any"))]),...Mo.map(([t,n],i)=>Ve("slot"+(i+1),i+1+" · "+t,i+1+" · "+n,["slots",String(i+1)],Lo))];case"energy_balance":return[Ve("main","","",wt,[...No.map(([t,n,i])=>F(t,n,i,Eo)),F("unit","Unité des compteurs","Counter unit"),F("time_zone","Fuseau horaire","Time zone")]),...[["Réseau","Grid"],["Solaire","Solar"],["Batterie","Battery"]].map(([t,n],i)=>Ve("segment"+i,t,n,["segments",i],[F("name","Libellé","Label"),F("color","Couleur","Color")]))];case"weather":return[Ve("main","","",wt,[F("presentation","Présentation météo","Forecast display",at([["strip","Bandeau tablette","Tablet strip"],["ribbon","Ruban de prévisions","Forecast ribbon"],["ranges","Plages de température","Temperature ranges"],["summary","Synthèse","Summary"]]),{fallback:"strip"}),F("forecast_type","Période","Forecast type",at([["auto","Automatique","Automatic"],["daily","Jours","Daily"],["hourly","Heures","Hourly"],["twice_daily","Jour et nuit","Day and night"]]),{auto:"auto"}),F("count","Nombre de prévisions","Number of forecasts",ze(1,12)),F("precision","Décimales des prévisions","Forecast decimals",ze(0,1)),F("show_clock","Afficher l’heure et la date","Show clock and date",st,{fallback:!0,when:t=>(t.presentation??"strip")==="strip"}),F("show_current","Conditions actuelles","Current conditions",at([["auto","Automatique","Automatic"],["yes","Afficher","Show"],["no","Masquer","Hide"]]),{kind:"tri",when:t=>(t.presentation??"strip")!=="strip"}),F("show_details","Afficher le détail sélectionné","Show selected forecast detail",st,{fallback:!0,when:t=>(t.presentation??"strip")!=="strip"})]),Ve("metrics","Mesures actuelles","Current measurements",wt,[F("current_precision","Décimales de la température actuelle","Current temperature decimals",ze(0,2)),F("metric_mode","Sélection des mesures","Metric selection",at([["auto","Automatique","Automatic"],["list","Liste personnalisée","Custom list"]]),{key:"current_metrics",kind:"metric_mode"}),F("current_metrics","Mesures affichées","Visible measurements",at(Un,!0),{when:t=>Array.isArray(t.current_metrics)})]),...[["temperature","Température","Temperature"],["condition","Conditions météo","Weather condition"],...Un].map(([t,n,i])=>Ve("local"+t,"Source locale · "+n,"Local source · "+i,["local",t],[F("entity","Entité","Entity",ot),F("attribute","Attribut","Attribute"),F("unit","Unité","Unit"),F("scale","Multiplicateur","Multiplier",ze(null,null,"any")),F("precision","Décimales","Decimal places",ze(0,2))]))];case"wind_rose":return[Ve("main","","",wt,[F("direction_entity","Autre entité de direction (facultatif)","Override direction entity (optional)",ot),F("speed_entity","Entité de vitesse du vent","Wind speed entity",ot),F("hours","Période initiale","Initial period",at([["1","1 heure","1 hour"],["24","1 jour","1 day"],["168","1 semaine","1 week"]]),{kind:"numeric_choice",fallback:24}),F("show_period_buttons","Afficher les boutons de période","Show period buttons",st,{fallback:!0}),F("direction_offset","Correction de direction (°)","Direction offset (°)",ze(null,null,"any")),F("calm_threshold","Seuil de calme","Calm threshold",ze(0,null,"any"),{when:t=>!!t.speed_entity}),F("refresh_interval","Actualisation de l’historique (secondes)","History refresh (seconds)",ze(60,null)),F("color","Couleur des secteurs","Sector color")])];default:return[]}}function Kn(e,t){return t.reduce((n,i)=>n?.[i],e)}function cr(e,t){let n=Kn(e,t);return t[0]==="local"&&typeof n=="string"?{entity:n}:n??{}}function dr(e,t,n){if(!t.length)return n;let[i,...r]=t,a=dr(e?.[i],r,n),o=Array.isArray(e)||typeof i=="number"?[...Array.isArray(e)?e:[]]:{...e};return a===void 0&&!Array.isArray(o)?delete o[i]:o[i]=a,o}function To(e,t,n){let i=e[t.key??t.name];switch(t.kind){case"slot_enabled":return n&&i!==!1;case"tri":return i===void 0?"auto":i?"yes":"no";case"entity_src":return Zt(i)?i:void 0;case"text_src":return Zt(i)?void 0:i;case"metric_mode":return Array.isArray(i)?"list":"auto";case"numeric_choice":return String(i??t.fallback);default:return i??t.auto??t.fallback}}function ur(e,t){let n={},i=cr(e,t.scope);for(let r of t.fields){if(r.when&&!r.when(e))continue;let a=To(i,r,Kn(e,t.scope)!=null);a!==void 0&&(n[r.name]=a)}return n}function jo(e,t,n){let i=Kn(e,t.scope),r=ur(e,t),a={...cr(e,t.scope)},o=!1;for(let l of t.fields){if(l.when&&!l.when(e))continue;let u=l.key??l.name,c=n[l.name];if(lr(r[l.name],c)||!Co(n,l.name)&&(l.fallback!==void 0||l.auto||["metric_mode","tri","slot_enabled"].includes(l.kind)))continue;let p=c;l.kind==="tri"?p=c==="yes"?!0:c==="no"?!1:void 0:l.kind==="metric_mode"?p=c==="list"?[]:void 0:l.kind==="numeric_choice"?p=Dn(c)?void 0:Number(c):l.auto&&c===l.auto&&(p=void 0),l.kind==="entity_src"&&!Zt(p)&&(p=void 0),!(l.kind==="text_src"&&Dn(p)&&Zt(a[u]))&&(u==="current_metrics"&&l.name==="current_metrics"&&Array.isArray(c)&&(p=[...c,...(e.current_metrics??[]).filter(g=>!zo.has(g)&&!c.includes(g))]),Dn(p)?delete a[u]:a[u]=p,o=!0)}if(!o)return e;t.scope[0]==="local"&&!Jt(i)&&Object.keys(a).every(l=>l==="entity")&&(a=a.entity),Jt(a)&&!Object.keys(a).length&&(a=void 0);let s=dr(e,t.scope,a);return t.scope.length&&Jt(s[t.scope[0]])&&!Object.keys(s[t.scope[0]]).length&&delete s[t.scope[0]],lr(e,s)?e:s}var Io=":host { display:block } details { margin:6px 0; border:1px solid var(--divider-color); border-radius:12px; padding:0 12px } summary { min-height:42px; display:list-item; align-content:center; cursor:pointer; font:inherit } ha-form { display:block; margin:4px 0 10px } summary:focus-visible { outline:2px solid var(--primary-color) }";function Oo(e,t){let n=e.selector;return n.choices&&(n={select:{mode:"dropdown",multiple:n.multiple,options:n.choices.map(([i,r,a])=>({value:i,label:t==="fr"?r:a}))}}),{name:e.name,label:e[t],selector:n}}var $n=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._value=t,this.render()}get value(){return this._value}set hass(t){this._hass=t,this.render()}connectedCallback(){this.render()}render(){if(!this.isConnected||!this._hass||!this._value)return;let t=(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=this._value.layout;if(this.layout!==n||this.language!==t){this.layout=n,this.language=t,this.groups=[];let i=document.createElement("style");i.textContent=Io,this.shadowRoot.replaceChildren(i);for(let r of Po(n))this.addSection(r)}for(let i of this.groups)this.refreshSection(i)}addSection(t){let n=this.shadowRoot,i={sec:t};if(t.id!=="main"){n=document.createElement("details");let r=document.createElement("summary");r.textContent=t[this.language],n.append(r),this.shadowRoot.append(n),n.addEventListener("toggle",()=>this.refreshSection(i)),i.details=n}i.parent=n,this.groups.push(i)}refreshSection(t){let{sec:n,parent:i,details:r}=t;if(r&&(r.hidden=this.layout==="weather"&&(this._value.presentation??"strip")==="strip",r.hidden||!r.open))return;if(!t.form){let u=document.createElement("ha-form");u.computeLabel=c=>c.label,u.addEventListener("value-changed",c=>{if(c.target!==u||(c.stopPropagation(),!Jt(c.detail?.value)))return;let p=jo(this._value,n,c.detail.value);p!==this._value&&(this._value=p,this.render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:p},bubbles:!0,composed:!0})))}),i.append(u),t.form=u}let a=t.form,o=n.fields.filter(u=>!u.when||u.when(this._value)),s=o.map(u=>u.name).join("|");s!==t.schemaKey&&(a.schema=o.map(u=>Oo(u,this.language)),t.schemaKey=s);let l=ur(this._value,n);a.hass=this._hass,De(a,l)}};customElements.get("signature-data-editor")||customElements.define("signature-data-editor",$n);var lt=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),He=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),fr=["off","idle","standby","unknown","unavailable"],Fo=[{condition:"state",state_not:fr}];function Zn(e){return e?.length?lt(e,Fo)?"active":lt(e,[{condition:"state",state:"on"}])?"on":lt(e,[{condition:"state",state:"playing"}])?"playing":"custom":"always"}function hr(e){return e.illustration!==void 0?"illustration":"image"}function Gn(e,t){switch(t){case"family":return On(Kt(e));case"preset":return e.preset??"default";case"layout":return e.layout??"compact";case"alert_badge":return e.alert_manager!==!1&&e.alert_manager?.show_badge!==!1;case"image_url":{let n=e[hr(e)];return He(n)?n.image:n}case"secondary_text":return He(e.secondary)?e.secondary.text:e.secondary;case"secondary_entity":return e.secondary?.entity;case"secondary_attribute":return e.secondary?.attribute;case"visibility_preset":return Zn(e.visibility);case"square_mode":return e.controls==="measure"?"measure":"default";case"controls":return e.controls===!1?"none":["native",void 0].includes(e.controls)?"auto":e.controls;case"type":case"compact_mode":return e[t]??"default";case"value_style":return e[t]??"text";case"control":return e[t]??"auto";default:return e[t]}}function Ge(e,t,n){n==null||n===""?delete e[t]:e[t]=n}function gr(e,t,n,i){if(lt(Gn(e,t),n))return e;let r={...e};switch(t){case"family":return gr(e,"layout",nt[n]?.[0]??"compact",i);case"preset":if(n==="default")delete r.preset;else{r.preset=n;let a=n==="hue"?"light.":"calendar.",o=Object.keys(i?.states||{}).find(s=>s.startsWith(a));o&&!r.entity?.startsWith(a)&&(r.entity=o),n==="irrigation"&&!r.calendar&&o&&(r.calendar=o)}break;case"layout":if(r.layout=n,["compact","panel"].includes(n)||delete r.preset,n==="navigation"&&!Array.isArray(r.items)&&(r.items=[{name:"Home",icon:"mdi:home",path:"/lovelace/0"}]),n==="activities"&&Array.isArray(r.items)&&(r.items=r.items.filter(a=>a?.entity)),n==="weather"&&!r.entity?.startsWith("weather.")&&(r.entity=Object.keys(i?.states||{}).find(a=>a.startsWith("weather."))),n==="wind_rose"&&!r.entity?.startsWith("sensor.")&&(r.entity=Object.keys(i?.states||{}).find(a=>a.startsWith("sensor.")&&/wind|direction/.test(a))),n==="activities"&&!Array.isArray(r.items)&&(r.items=r.entity?[{entity:r.entity}]:[]),["compact","square"].includes(n)&&!r.entity){let a=r.items?.find(o=>o?.entity)?.entity??Object.keys(i?.states||{}).find(o=>o.startsWith("sensor."))??Object.keys(i?.states||{})[0];a&&(r.entity=a)}break;case"alert_badge":{n===!0&&e.alert_manager===!1?delete r.alert_manager:r.alert_manager={...He(e.alert_manager)?e.alert_manager:{},show_badge:n};break}case"image_url":{let a=hr(e);He(e[a])?(r[a]={...e[a]},Ge(r[a],"image",n)):Ge(r,a,n);break}case"secondary_entity":case"secondary_attribute":case"secondary_text":{if(!He(e.secondary)&&t==="secondary_text")Ge(r,"secondary",n);else{let a=He(e.secondary)?{...e.secondary}:{};Ge(a,t.slice(10),n),Object.keys(a).length?r.secondary=a:delete r.secondary}break}case"square_mode":Ge(r,"controls",n==="measure"?"measure":void 0);break;case"visibility_preset":n==="always"?delete r.visibility:n==="active"?r.visibility=[{condition:"state",state_not:[...fr]}]:(n==="on"||n==="playing")&&(r.visibility=[{condition:"state",state:n}]);break;default:Ge(r,t,n)}return r}var Xt={...Ki,layout:["Présentation","Layout"],entity:["Entité","Entity"],name:["Nom","Name"],icon:["Icône","Icon"],alert_badge:["Afficher le badge d’alerte","Show alert badge"],hide_empty:["Masquer le carrousel vide","Hide empty carousel"],secondary_text:["Texte secondaire ou entité","Secondary text or entity"],secondary_entity:["Entité secondaire","Secondary entity"],secondary_attribute:["Attribut secondaire","Secondary attribute"],image_url:["URL de l’illustration","Artwork URL"],compact_mode:["Disposition","Arrangement"],controls:["Commandes","Controls"],value_style:["Style de la valeur","Value style"],square_mode:["Disposition","Arrangement"],auto_height:["Hauteur automatique","Automatic height"],color:["Couleur","Color"],control:["Commande intégrée","Inline control"],visibility_preset:["Afficher cette activité","Show this activity"],type:["Type de sous-bouton","Sub-button type"],show_state:["Afficher l’état","Show state"],tap_action:["Appui","Tap"],hold_action:["Appui long","Hold"],double_tap_action:["Double appui","Double tap"],actions:["Actions","Actions"],appearance:["Apparence","Appearance"],items:["Activités","Activities"],sub_buttons:["Sous-boutons","Sub-buttons"],addItem:["Ajouter une activité","Add activity"],addSub:["Ajouter un sous-bouton","Add sub-button"],newItem:["Nouvelle activité","New activity"],newSub:["Nouveau sous-bouton","New sub-button"],remove:["Supprimer","Remove"],up:["Monter","Move up"],down:["Descendre","Move down"]},br={...Xi,family:Ji,preset:Gi,layout:[["compact","Compact","Compact"],["square","Carré","Square"],["activities","Activités","Activities"]],controls:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["toggle","Interrupteur","Switch"],["number","Nombre","Number"],["cover","Volet","Cover"],["climate","Thermostat","Thermostat"],["media","Lecteur multimédia","Media player"],["select","Liste","Select"]],compact_mode:[["default","Standard","Standard"],["value","Valeur en grand","Large value"]],value_style:[["text","Texte","Text"],["button","Bouton","Button"]],square_mode:[["default","Standard","Standard"],["measure","Mesure","Measurement"]],control:[["auto","Automatique","Automatic"],["none","Aucune","None"],["power","Marche / arrêt","Power"],["play_pause","Lecture / pause","Play / pause"],["volume","Volume","Volume"]],visibility_preset:[["always","Toujours","Always"],["active","Quand elle est active","When active"],["on","Quand elle est allumée","When on"],["playing","Pendant la lecture","While playing"]],type:[["default","Standard","Standard"],["switch","Interrupteur","Switch"]]};function pr(e,t,n){let i=n??br[e],r;return i?r={select:{mode:"dropdown",options:i.map(([a,o,s])=>({value:a,label:t?s:o}))}}:["entity","secondary_entity","calendar"].includes(e)||e.endsWith("_entity")?r={entity:{}}:["room_control_columns","footer_width","footer_bottom_offset","mobile_margin"].includes(e)?r={number:{mode:"box",min:0}}:e==="stations"?r={select:{options:[],custom_value:!0,multiple:!0}}:e==="lights"?r={entity:{domain:"light",multiple:!0}}:["information","scenes","palette"].includes(e)?r={object:{}}:e==="icon"?r={icon:{}}:["alert_badge","hide_empty","auto_height","show_state","media_progress"].includes(e)?r={boolean:{}}:e.endsWith("_action")?r={ui_action:{}}:r={text:{}},{name:e,label:Xt[e][t],selector:r}}var mr=e=>typeof e=="string"?{entity:e}:e||{},Jn=["tap_action","hold_action","double_tap_action"],Gt;function Ro(){return customElements.get("ha-form")?Promise.resolve():(Gt||(Gt=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement(),!customElements.get("ha-form"))throw new Error("Home Assistant form unavailable")})().finally(()=>{Gt=void 0})),Gt)}var Xn=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._forms=[]}setConfig(t){this._config=t,this._render()}set hass(t){let n=(t?.language||t?.locale?.language||"en").startsWith("fr")?0:1;if(this._hass=t,n!==this._language&&(this._structure=void 0),this._language=n,!this._structure)this._render();else{for(let{form:i}of this._forms)i.hass=t;this._custom?.forEach(({element:i})=>{i.hass=t})}}connectedCallback(){this._loadError=!1,this._render()}_loadForm(){this._loading||this._loadError||(this._loading=!0,Ro().then(()=>{this._loading=!1,this._render()},()=>{if(this._loading=!1,this._loadError=!0,!this.isConnected)return;let t=document.createElement("p");t.setAttribute("role","alert"),t.textContent=this._language?"The Home Assistant form could not be loaded.":"Le formulaire Home Assistant n’a pas pu être chargé.",this.shadowRoot.replaceChildren(t),this._button(this.shadowRoot,this._language?"Retry":"Réessayer",()=>{this._loadError=!1,this._render()})}))}_emit(t){lt(this._config,t)||(this._config=t,this._render(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0})))}_details(t,n,i){let r=document.createElement("details");r.dataset.key=i,r.open=this._open.has(i);let a=document.createElement("summary");return a.textContent=n,r.append(a),t.append(r),r}_form(t,n,i,r){let a=document.createElement("ha-form");a.hass=this._hass,a.schema=n.map(o=>Array.isArray(o)?pr(o[0],this._language,o[1]):pr(o,this._language)),a.computeLabel=o=>o.label,a.addEventListener("value-changed",o=>{if(o.stopPropagation(),o.target!==a||!o.detail?.value)return;let s=i(),l=s;for(let{name:u}of a.schema){let c=Gn(s,u),p=o.detail.value[u];p===void 0&&(c===void 0||!Object.hasOwn(tt(a),u))||c==null&&(p===""||p===!1)||lt(c,p)||(l=gr(l,u,p,this._hass))}l!==s&&r(l)}),this._forms.push({form:a,read:i}),t.append(a)}_button(t,n,i,{icon:r,disabled:a}={}){let o=document.createElement("button");if(o.type="button",o.disabled=!!a,o.title=n,r){o.setAttribute("aria-label",n);let s=document.createElement("ha-icon");s.icon=r,o.append(s)}else o.textContent=n;o.addEventListener("click",i),t.append(o)}_list(t,n){let i=n==="items"&&this._config.layout==="navigation",r=n==="items"&&!i,a=this._config[n]||[];if(!Array.isArray(a)||a.some(c=>c?.buttons)||!r&&!this._config[n]&&this._config.sub_button)return;let o=c=>Xt[c][this._language],s=document.createElement("section"),l=document.createElement("h3");l.textContent=o(i?"links":n),s.append(l),t.append(s);let u=this._draft?.key===n;for(let c=0;c<a.length+ +!!u;c++){let p=c>=a.length,g=()=>mr(p?this._draft?.item:this._config[n]?.[c]),f=g(),b=o(i?"newLink":r?"newItem":"newSub"),y=this._details(s,f.name||this._hass.states?.[f.entity]?.attributes.friendly_name||f.entity||b,n+c);y.firstElementChild.dataset.row=String(c),p&&(y.open=!0);let m=d=>{if(p&&!(i?d.path||d.tap_action:d.entity)){this._draft.item=d,this._render();return}if(r&&!d.entity)return;let A=[...this._config[n]||[]];A[c]=d,p&&(this._draft=void 0),this._emit({...this._config,[n]:A})},v=this._config.layout==="square"?["badge","Badge","Badge"]:["mode_badge","Badge de mode","Mode badge"],_=i?["name","icon","path","entity"]:r?["entity","name","control","icon","image_url"]:["entity","name",["type",[...br.type,v]],"icon","show_state"];r&&Zn(f.visibility)!=="custom"&&_.push("visibility_preset"),this._form(y,_,g,m),this._form(this._details(y,o("actions"),n+c+"actions"),Jn,g,m);let k=document.createElement("div");k.className="tools",y.append(k);let C=d=>{if(p){this._draft=void 0,this._render();return}let A=[...this._config[n]],[P]=A.splice(c,1);d&&A.splice(c+d,0,P),this._structure=void 0,this._emit({...this._config,[n]:A})};p||(this._button(k,o("up"),()=>C(-1),{icon:"mdi:arrow-up",disabled:c===0}),this._button(k,o("down"),()=>C(1),{icon:"mdi:arrow-down",disabled:c===a.length-1})),this._button(k,o("remove"),()=>C(0),{icon:"mdi:delete-outline"})}this._button(s,o(i?"addLink":r?"addItem":"addSub"),()=>{this._draft={key:n,item:{}},this._render()},{disabled:!!u})}_component(t,n,i){let r=document.createElement(n),a=i&&"signature_"+i;r.addEventListener("value-changed",o=>{if(o.target!==r)return;if(o.stopPropagation(),!i){this._emit(o.detail.value);return}let s={...this._config};delete s[a],Ge(s,i,o.detail.value),this._emit(s)}),this._custom.push({element:r,option:i,alias:a}),t.append(r)}_render(){if(!this._config||!this._hass||!this.isConnected)return;if(!customElements.get("ha-form")){this._loadForm();return}let t=this._config,n=t.layout||"compact",i=n==="activities",r=n==="navigation",a=i||r?"items":"sub_buttons",o=On(n),s=!t.preset&&["compact","square"].includes(n),l=["weather","flow"].includes(o);this._draft&&this._draft.key!==a&&(this._draft=void 0);let u=t[a],c=JSON.stringify([this._language,n,t.preset,t.mode,He(t.secondary),Array.isArray(u)?u.map(f=>[!!f?.buttons,Zn(f?.visibility)==="custom"]):typeof u,!!t.sub_button,!!this._draft]),p=()=>this._config,g=f=>this._emit(f);if(this._structure!==c){this._open=new Set([...this.shadowRoot.querySelectorAll("details[open]")].map(v=>v.dataset.key)),this._structure=c,this._forms=[],this._custom=[];let f=document.createElement("style");f.textContent=":host{display:block;color:var(--primary-text-color)}ha-form,section,details{display:block;margin-block:8px}details{border:1px solid var(--divider-color);border-radius:12px;padding:8px 12px}summary{cursor:pointer;min-height:32px;line-height:32px}h3{font-size:1rem;font-weight:600;margin:16px 0 4px}.tools{display:flex;gap:4px;justify-content:flex-end}button{min-height:40px;padding:4px 12px;border:0;border-radius:12px;background:var(--secondary-background-color);color:var(--primary-text-color);font:inherit;cursor:pointer}button:disabled{opacity:.42;cursor:default}button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color)}button ha-icon{--mdc-icon-size:18px}";let b=document.createElement("div");this.shadowRoot.replaceChildren(f,b);let y=v=>Xt[v][this._language];this._form(b,["family",...i?[]:[["layout",Zi.filter(([v])=>nt[o].includes(v))]]],p,g),["compact","panel"].includes(n)&&this._form(b,["preset"],p,g),this._form(b,i?["name","hide_empty","alert_badge"]:r||n==="flow"||n==="energy_balance"?["name","alert_badge"]:["entity","name","icon","alert_badge"],p,g);let m=Yi(t);if(m.length&&this._form(b,m,p,g),l&&this._component(b,"signature-data-editor"),s){let v=n==="square"?["square_mode","auto_height"]:["compact_mode","value_style","controls"];this._form(b,v,p,g);let _=this._details(b,y("appearance"),"appearance"),k=He(t.secondary)?["secondary_entity","secondary_attribute","secondary_text"]:["secondary_text"];this._form(_,["image_url","color",...k],p,g),this._form(this._details(b,y("actions"),"actions"),Jn,p,g)}!s&&!i&&!r&&!l&&(this._form(this._details(b,y("appearance"),"appearance"),["image_url","color"],p,g),this._form(this._details(b,y("actions"),"actions"),Jn,p,g)),l||this._list(b,a);for(let v of["pin","reactions"]){let _=this._details(b,y(v),v),k=()=>{!_.open||_.children.length>1||(this._component(_,"signature-"+v+"-editor",v),this._refreshCustom())};_.addEventListener("toggle",k),k()}}for(let{form:f,read:b}of this._forms){let y={},m=b();for(let{name:v}of f.schema){let _=Gn(m,v);_!==void 0&&(y[v]=_)}De(f,y)}this._refreshCustom();for(let f of this.shadowRoot.querySelectorAll("summary[data-row]")){let b=mr(u?.[Number(f.dataset.row)]||this._draft?.item);f.textContent=b.name||this._hass.states?.[b.entity]?.attributes.friendly_name||b.entity||Xt[r?"newLink":i?"newItem":"newSub"][this._language]}}_refreshCustom(){this._custom?.forEach(({element:t,option:n,alias:i})=>{t.hass=this._hass,n&&(t.cardConfig=this._config),t.value=n?this._config[n]??this._config[i]:this._config})}};customElements.get("signature-card-editor")||customElements.define("signature-card-editor",Xn);var yr=`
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
`;var Yt=new WeakMap,xr={action:"none"},vr={action:"more-info"};function be(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function Yn(e,t){e.textContent!==t&&(e.textContent=t)}function ct(e,t,n,i){let r=Number(e??t);return Number.isFinite(r)?Math.min(i,Math.max(n,r)):t}function qo(e){return{width:ct(e.footer_width,420,120,2400),bottom:ct(e.footer_bottom_offset,16,0,500),margin:ct(e.mobile_margin,24,0,48),blur:ct(e.blur,18,0,32),opacity:ct(e.opacity,45,0,100)}}function Bo(e){return e.tap_action!==void 0?e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0:e.path}function Wo(e,t){let n=new URL(t),i=o=>o.replace(/\/+$/,"")||"/",r=i(n.pathname),a=-1;for(let[o,s]of e.entries()){let l=Bo(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let u=i(new URL(l,n).pathname);if(u===r)return o;a<0&&u.split("/")[1]&&u.split("/")[1]===r.split("/")[1]&&(a=o)}return a}function wr(e){return Array.isArray(e)?e.flatMap(t=>typeof t=="string"?[{entity:t}]:!t||typeof t!="object"?[]:Array.isArray(t.group)?wr(t.group).map(n=>({...n,visibility:[...t.visibility||[],...n.visibility||[]]})):[t]):[]}function Qn(e){let n=e.layout==="navigation"?e.items??e.sub_button?.bottom:e.sub_buttons??e.sub_button?.main??e.sub_button,i=e.sub_button_styles||{};return wr(n).map((r,a)=>{let o={...i[r.css_class]??i[a+1],...r},s=o.tap_action??(o.path?{action:"navigate",navigation_path:o.path}:o.entity?vr:xr);return{...o,tap_action:s}})}function Do(e){for(let t=e;t;t=t.parentElement||t.getRootNode()?.host)if(t.localName==="ha-panel-lovelace")return t}function _r(e){if(!e.visible)return;let t=Wo(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let r=e.rows[i.index].control;n===t?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")}}function Vo(e){let t=()=>_r(e),n=["location-changed","popstate","hashchange"];for(let r of n)window.addEventListener(r,t);e.stopRoutes=()=>{for(let r of n)window.removeEventListener(r,t)};let i=Do(e.root.host);if(i){let r=()=>{let a=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",a.left+"px"),e.card.style.setProperty("--panel-width",a.width+"px")};r(),e.observer=new ResizeObserver(r),e.observer.observe(i)}}function Ho(e,t,n){let i=be("style");i.textContent=yr;let r=t==="navigation",a=be("ha-card",r?"structure-nav":"structure-header"),o=be(r?"nav":"div",r?"":n,a),s={root:e,card:a,frame:o,rows:[],rules:new Map,layout:t,variant:n};if(!r){let l=be(n==="section"?"h2":"h1","heading",o);s.heading=be("button","",l),s.headingArt=be("span","glyph",s.heading),s.headingText=be("span","label",s.heading),s.headingAlert=be("span","status",s.heading)}return s.group=be("div","group",o),r&&(s.empty=be("span","empty",o)),e.replaceChildren(i,a),Yt.set(e,s),r&&Vo(s),s}function Uo(e){let t=be("button","item",e.group),n=be("span","glyph",t),i=be("span","caption",t),r=be("span","status",t);return{control:t,art:n,caption:i,badge:r}}function $o(e,t,n){if(!n){t.wrapper&&(t.wrapper.replaceWith(t.control),t.chevron.remove(),t.wrapper=t.select=t.chevron=t._options=void 0,t.control.classList.remove("select-face")),t.control.removeAttribute("tabindex");return}if(t.select)return;let i=be("div","item select-item");t.control.replaceWith(i),i.append(t.control),t.wrapper=i,t.control.classList.add("select-face"),t.chevron=ue("mdi:chevron-down"),t.chevron.className="chevron",t.control.append(t.chevron),t.select=be("select","",i),t.select.addEventListener("change",()=>{let{entity:r}=t.item,a=r.split(".")[0],o=t.select.value;t.select.value=e.hass.states?.[r]?.state??"",ye(e.hass,e.root.host,r,{action:"perform-action",perform_action:a+".select_option",target:{entity_id:r},data:{option:o}},t.select)})}function kr(e,t,n,i){let r=t.states?.[n],a=i.icon??r?.attributes?.icon,o=i.show_icon!==!1&&!!(a||n);e.hidden=!o,o&&((e._icon!==a||e._entity!==n||!e.firstChild)&&(e._icon=a,e._entity=n,e.replaceChildren(a?ue(a):Ne(t,n,{}))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=r))}function Sr(e,t,n,i){let r=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],a=r.length&&ae(t,{alert_manager:n},r);e.hidden=!a,!a&&e.firstChild&&e.replaceChildren(),a&&e.replaceChildren(a)}function Ko(e,t,n,i,r){let{hass:a,root:o,config:s}=e,l=n.entity,u=a.states?.[l],c=!i&&/^(input_select|select)\./.test(l)&&(n.type==="select"||n.select_attribute==="options");$o(e,t,c),t.item=n,t.control.dataset.pinIndex=String(r+1),t.select&&(t.select.dataset.pinIndex=t.control.dataset.pinIndex);let p=n.name??u?.attributes?.friendly_name??"",g=n.show_state||n.show_attribute||n.attribute||c?Se(a,l,n.attribute):"",f=[n.show_name===!0||!i&&n.show_name!==!1&&n.name?p:"",g].filter(Boolean).join(" · ");Yn(t.caption,f),t.caption.hidden=!f;let b=[p||(i?n.path||n.tap_action?.navigation_path:l)||"",g].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",b),t.control.title=b,kr(t.art,a,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),c){let y=u?.attributes?.options||[];t._options!==y&&(t.select.replaceChildren(...y.map(m=>new Option(m,m))),t._options=y),t.select.value=u?.state??"",t.select.setAttribute("aria-label",b),t.select.disabled=!y.length,t.control.tabIndex=-1,t.control.setAttribute("aria-hidden","true")}else t.control.removeAttribute("aria-hidden");if(!i){ke(t.art,{...n,show_background:!1},a,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let y=n.color_thresholds?t.art.style.color:G(n.background||n.color,""),m=t.wrapper||t.control;m.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":y?`color-mix(in srgb, ${y} 16%, var(--surface))`:"",m.style.opacity=n.opacity==null?"":String(ct(n.opacity,1,0,1))}Q(t.control,a,o.host,l,n),t.control.disabled=c||n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action,Sr(t.badge,a,gt(s.alert_manager,n.alert_manager),l)}function Jo(e,t){if(e.connection!==e.hass.connection){for(let a of e.rules.values())a.release();e.rules.clear(),e.connection=e.hass.connection}let n=new Map;function i(a,o){if(!a||a.enabled===!1)return;if(!yt(a)){if(Array.isArray(a.conditions))for(let c of a.conditions)i(c,o);return}let s=Wt(a,o),l=JSON.stringify(s);if(n.set(a,l),e.rules.has(l)||!e.connection?.subscribeMessage)return;let u={active:!0,release(){this.active=!1,this.stop?.()}};e.rules.set(l,u),Promise.resolve(e.connection.subscribeMessage(c=>{!u.active||c.result===u.result||(u.result=c.result,queueMicrotask(()=>{u.active&&e.root.host.isConnected&&Ar(e)}))},{type:"subscribe_condition",condition:s})).then(c=>{u.active?u.stop=c:c()}).catch(()=>{})}for(let a of t)if(Array.isArray(a.visibility))for(let o of a.visibility)i(o,a.entity);let r=new Set(n.values());for(let[a,o]of e.rules)r.has(a)||(o.release(),e.rules.delete(a));return n}function Ar(e){let{hass:t,config:n,card:i}=e,r=e.layout==="navigation";e.itemsConfig!==n&&(e.items=Qn(n),e.itemsConfig=n);let a=e.items,o=Jo(e,a),s=[];for(a.forEach((l,u)=>{let c=e.rows[u]??(e.rows[u]=Uo(e)),p=we(t,l.visibility,l.entity,g=>e.rules.get(o.get(g))?.result);p&&Ko(e,c,l,r,u),(c.wrapper||c.control).hidden=!p,p&&s.push({...l,index:u})});e.rows.length>a.length;){let l=e.rows.pop();(l.wrapper||l.control).remove()}if(e.group.hidden=!s.length,e.visible=s,r){e.frame.setAttribute("aria-label",n.name||"Navigation");let l=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",l),i.hidden=!s.length&&!l,e.empty.hidden=!!s.length,!s.length&&l&&Yn(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let u=qo(n);for(let[c,p]of Object.entries(u))i.style.setProperty("--"+c,c==="opacity"?p+"%":p+"px");_r(e)}else{let l=n.entity,u=n.name??t.states?.[l]?.attributes?.friendly_name??l??"";Yn(e.headingText,String(u)),e.heading.setAttribute("aria-label",String(u)),kr(e.headingArt,t,l,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.icon_opacity_unavailable!=null)&&ke(e.headingArt,{...n,show_background:!1},t,l);let c=n.tap_action??(l?vr:xr);e.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,Q(e.heading,t,e.root.host,l,{...n,tap_action:c}),Sr(e.headingAlert,t,n.alert_manager,l)}}function Cr(e,t,n,i){let r=i==="header"&&t.variant==="section"?"section":"page",a=Yt.get(e);(!a||a.layout!==i||a.variant!==r||a.card.parentNode!==e)&&(Qt(e),a=Ho(e,i,r)),a.config=t,a.hass=n,Ar(a)}var Er=(e,t,n)=>Cr(e,t,n,"header"),zr=(e,t,n)=>Cr(e,t,n,"navigation");function Qt(e){let t=Yt.get(e);if(t){Yt.delete(e),t.stopRoutes?.(),t.observer?.disconnect();for(let n of t.rules.values())n.release()}}var en=new Map,ei=36e5,Zo=24*ei;function Ie(e,t,n=0){let i=en.get(t);i||(i={formatter:new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}),dates:new Map},en.size>=32&&en.clear(),en.set(t,i));let r=l=>{let u=i.formatter.formatToParts(l),c=p=>Number(u.find(g=>g.type===p).value);return Date.UTC(c("year"),c("month")-1,c("day"))},a=r(e)+n*Zo;if(i.dates.has(a))return i.dates.get(a);let o=(a-36*ei)/1e3,s=(a+36*ei)/1e3;for(;o+1<s;){let l=Math.floor((o+s)/2);r(l*1e3)<a?o=l:s=l}return i.dates.size>=64&&i.dates.clear(),i.dates.set(a,s*1e3),s*1e3}var Mr=new WeakMap;function tn(e,t,n,i=Date.now()){let r=[...new Set(t)].sort();if(!r.length||r.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let a;try{a=Ie(i,n)}catch{return Promise.resolve(null)}let o=e.connection||e,s=Mr.get(o);s||Mr.set(o,s=new Map);let l=JSON.stringify([e.user?.id,n,a,r]),u=s.get(l);if(u&&(u.pending||i-u.at<6e4))return u.promise;s.size>=128&&s.delete(s.keys().next().value);let c={at:i,pending:!0},p={type:"recorder/statistics_during_period",start_time:new Date(a).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:r,period:"5minute",types:["change"]};return c.promise=Promise.resolve().then(()=>e.callWS(p)).then(g=>{let f=new Map;for(let b of r){let y=null;for(let m of Array.isArray(g?.[b])?g[b]:[]){let v=new Date(m.start).getTime();v>=a&&v<i&&Number.isFinite(m.change)&&(y=(y??0)+m.change)}f.set(b,y)}return f}).catch(()=>null).finally(()=>{c.pending=!1}),s.set(l,c),c.promise}function ti(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.length<=200&&/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/.test(t))?null:[...new Set(e)]}function dt(e){if(!e)return null;let t=ti(e.statistic_ids),n=ti(e.subtract_statistic_ids??[]),i=ti(e.part_statistic_ids??[]),r=e.operation??"sum",a=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(a)||a<=0||n.some(s=>t.includes(s))||!["sum","remaining_percentage"].includes(r)||(r==="remaining_percentage"?!i.length||i.some(s=>!t.includes(s)):i.length))return null;let o=[...new Set([...t,...n,...i])];return o.length>16?null:{total:t,subtract:n,part:i,operation:r,ids:o,factor:e.negate===!0?-a:a}}function ni(e,t){if(!e||!t||e.ids.some(a=>!Number.isFinite(t.get(a))))return null;let n=a=>a.reduce((o,s)=>o+t.get(s),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}let r=i*e.factor;return Number.isFinite(r)?r:null}var Lr=`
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
.heading .name {font-size:clamp(20px,4cqw,26px)}
.heading .number {font-size:18px}.heading .value {min-height:44px;align-items:center}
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
  .panel.strip {padding-block:13px}
  .panel.strip .metrics {display:grid;gap:4px}
  .strip .metric {grid-template-columns:minmax(0,1fr) auto;grid-template-rows:16px minmax(36px,max-content);gap:4px}
  .strip .label,.strip .value {grid-column:1}
  .strip .detail {grid-row:1;grid-column:2;justify-self:end}
  .strip .inline-commands {grid-row:2}
}
@container(max-width:300px){.room,.panel:not(.expanded){--art:min(var(--signature-illustration-size,80px),25cqw)}.metrics{gap:4px}}
`;var _t=new WeakMap,Xe={action:"more-info"},Fe={action:"none"},kt=e=>e===!0||e==="true",Go=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),rn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function H(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function Ue(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function Pr(e,t,n){if(t=String(t??""),!(e._value===t&&e._bold===n)){if(e._value=t,e._bold=n,!n){Ue(e,t);return}e.replaceChildren(...t.split(/\*\*(.+?)\*\*/g).map((i,r)=>{if(!(r%2))return document.createTextNode(i);let a=H("strong");return a.textContent=i,a}))}}function pt(e,t,n,i,r){let a=i?.tap_action??r;e.disabled=(!a||a.action==="none")&&!i?.hold_action&&!i?.double_tap_action,Q(e,t.hass,t.root.host,n,{...i,tap_action:a||Fe})}function Tr(e){let t=e.sub_button||{},n=e.sub_buttons??(Array.isArray(t)?t:[...t.main||[],...t.bottom||[]]);return Array.isArray(n)?n.flatMap(r=>Array.isArray(r?.buttons)?r.buttons:[r]).map((r,a)=>{let o=typeof r=="string"?{entity:r}:r;if(!o||typeof o!="object")return null;let s=e.sub_button_styles?.[o.css_class]??e.sub_button_styles?.[a+1];return{...o,...s,entity:o.entity||e.entity,index:a+1}}).filter(Boolean):[]}function St(e,t){return String(e.css_class||"").split(/\s+/).includes(t)}function Xo(e,t){let n=Tr(e).filter(g=>we(t,g.visibility??g.conditions,g.entity)),i=n.find(g=>St(g,"room-temperature")),r=n.find(g=>St(g,"room-humidity")),a=e.room_mode==="illustrated"||!e.room_mode&&!!(e.illustration||e.image),o=(g,f,b)=>g?{...g,label:"",cls:b}:f?{entity:f,label:"",cls:b}:null,s=o(i,e.temperature_entity,"room-temperature"),l=o(r,e.humidity_entity,"room-humidity"),c=(e.state!=null||e.entity&&(e.show_state??!s))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null,p=c?[c]:[s,a?null:l].filter(Boolean);return{illustrated:a,metrics:p,buttons:n.filter(g=>g!==i&&g!==r)}}function Yo(e,t){let n=e.title||(e.variant==="heading"?e.name:""),i=e.primary_enabled==null||kt(e.primary_enabled),r=[];if(i&&e.show_state!==!1&&(e.entity||e.state!=null||e.statistics)){let a=e.name??t.states[e.entity]?.attributes.friendly_name,o=e.show_name!==!1&&(e.variant==="strip"||n&&n!==a);r.push({...e,label:o?a:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action})}for(let[a,o]of(Array.isArray(e.information)?e.information:[]).entries())if(o&&typeof o=="object"&&(o.enabled==null||kt(o.enabled))&&we(t,o.visibility,o.entity)&&r.push({...o,label:o.name,slot:a+2}),r.filter(s=>!s.primary).length===2)break;return r}function jr(e,t){let n=e.states[t.entity],i=n?.attributes||{},r=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,a=t.state??(r&&(i.media_title||i.app_name)||Se(e,t.entity)),o=[r&&(i.media_artist||i.media_series_title),i.source,Te(e,t.secondary,t.entity).text],s=new Set([String(a).trim().toLowerCase()]),l=o.flatMap(u=>u?String(u).split("·"):[]).map(u=>u.trim()).filter(u=>{let c=u.toLowerCase();return!u||s.has(c)?!1:(s.add(c),!0)}).join(" · ");return{active:!!r,title:a,detail:l}}function ii(e,t,n,i){let r=t.states[n],a=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,r?.attributes?.icon,r?.attributes?.entity_picture]);a!==e._artKey&&(e._artKey=a,e.replaceChildren(Ne(t,n,i))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=r)}function Qo(e){let t=H("style");t.textContent=Lr;let n=H("ha-card"),i=H("button","surface",n),r=H("div","body",n),a=H("div","header",r),o=H("div","glyph",a),s=H("div","name",a),l=H("div","metrics",r),u=H("button","detail",r),c=H("div","art",r),p=H("div","art-inner",c),g=H("button","art-trigger",c),f=H("div","badges",a),b=H("div","alert",r),y=H("div","footer",n),m=H("div","commands",y),v=H("div","native",y),_=H("div","progress",n),k=H("span","elapsed",_),C=H("progress","",_),d=H("span","total",_),A={root:e,card:n,surface:i,body:r,header:a,glyph:o,name:s,metrics:l,detail:u,artwork:c,artInner:p,artButton:g,badges:f,alert:b,footer:y,commands:m,native:v,progress:_,elapsed:k,bar:C,total:d,rows:new Map,subs:new Map};return e.replaceChildren(t,n),_t.set(e,A),A}function Ir(e,t,n,i){let r=_t.get(e);(!r||r.card.parentNode!==e)&&(an(e),r=Qo(e)),r.config=t,r.hass=n;let a=r.card;a.className=i,a.classList.toggle("multiline",!!t.multiline),a.classList.toggle("no-hover",t.hover===!1||t.room_hover===!1),a.style.setProperty("--accent",G(t.color));let o=G(t.border_color,"");a.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";kt(t.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),a.style.setProperty("--base-background",s||"var(--surface)"),a.style.backgroundColor="var(--base-background)";let l=re(t),u=ae(n,t,l);return r.alert.replaceChildren(...u?[u]:[]),r.badges.classList.toggle("with-alert",!!u),ge(a,n,t,l),pt(r.surface,r,t.entity,t,rn(t.entity)?Xe:Fe),r.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),r}function Or(e,t,n){let{config:i,hass:r}=e;Ue(e.name,t),e.glyph.hidden=!n,n&&(ii(e.glyph,r,i.entity,{icon:i.icon}),ke(e.glyph,i,r,i.entity)),e.header.hidden=!t&&!n&&e.badges.hidden}function Fr(e,t,n){let{hass:i,config:r}=e;if(n){ii(e.artInner,i,r.entity,t);let s=e.artInner.firstChild;n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let a=j(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",a>0&&a<=1?a:1);let o=n?e.body:e.header;return e.badges.parentNode!==o&&o.append(e.badges),!!n}function es(e){let t=H("div","metric"),n=H("div","label",t),i=H("button","value",t),r=H("span","metric-icon",i),a=H("span","number",i),o=H("span","unit",i),s=H("button","detail",t),l=H("div","inline-commands",t);return{el:t,label:n,value:i,glyph:r,number:a,unit:o,detail:s,inline:l}}function ts(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function Nr(e,t,n){let i=Math.max(0,Math.min(6,Math.trunc(j(t.decimals)??2)));return{value:n===null?"—":new Intl.NumberFormat(e.locale?.language||e.language,{minimumFractionDigits:i,maximumFractionDigits:i}).format(n),unit:n===null?"":t.unit||""}}function ut(e,t,n,i){let{hass:r}=t,a;n.statistics?a=Nr(r,n.statistics,ni(dt(n.statistics),i)):a=n.state!=null?ts(n.state,n.unit):Pe(r,n.entity,n.attribute),Ue(e.number,a.value),Ue(e.unit,n.unit??a.unit);let o=n.tap_action??(rn(n.entity)?Xe:Fe);pt(e.value,t,n.entity,{...n,tap_action:o,hold_action:n.hold_action??(rn(n.entity)?Xe:Fe)},o),e.value.setAttribute("aria-label",[n.label,a.value,n.unit??a.unit].filter(Boolean).join(" "));let s=Te(r,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let l=Nr(r,n.secondary_statistics,ni(dt(n.secondary_statistics),e.secondaryValid?i:null));s.text=[l.value,l.unit].filter(Boolean).join(" ")}Pr(e.detail,s.text,t.config.secondary_bold),e.detail.hidden=!s.text,pt(e.detail,t,s.entity||n.entity,{},s.entity?Xe:o),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function ri(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),Ue(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(ue(n.icon))),ke(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,ut(e,t,n,null);return}let r=dt(n.statistics),a=dt(n.secondary_statistics);if(!r){e.request=null,ut(e,t,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...r.ids,...a?.ids||[]])];e.secondaryValid=!!a&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=e.secondaryValid?s:r.ids,u=Date.now(),c;try{c=Ie(u,o)}catch{e.request=null,ut(e,t,n,null);return}let p=JSON.stringify([i.user?.id,o,c,l]),g=i.connection||i;if((e.statisticsKey!==p||e.connection!==g)&&(e.statisticsKey=p,e.connection=g,e.changes=null),document.hidden){ut(e,t,n,e.changes);return}let f=tn(i,l,o,u);e.request!==f&&(e.request=f,f.then(b=>{if(!(e.request!==f||!e.el.isConnected||_t.get(t.root)!==t)){if(Ie(Date.now(),o)!==c){ri(e,t,e.item);return}e.changes=b,ut(e,t,e.item,b)}})),ut(e,t,n,e.changes)}function ns(e){let t=[...e.rows.values()].some(n=>dt(n.item?.statistics));t!==!!e.refreshStatistics&&(t?(e.refreshStatistics=()=>{if(clearTimeout(e.statisticsTimer),!document.hidden){for(let n of e.rows.values())n.item.statistics&&ri(n,e,n.item);e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10)}},document.addEventListener("visibilitychange",e.refreshStatistics),document.hidden||(e.statisticsTimer=setTimeout(e.refreshStatistics,6e4-Date.now()%6e4+10))):Rr(e))}function Rr(e){clearTimeout(e.statisticsTimer),e.refreshStatistics&&document.removeEventListener("visibilitychange",e.refreshStatistics),e.refreshStatistics=null}function qr(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function Br(e,t){let n=new Set;t.forEach((i,r)=>{let a=i.slot??i.cls??r;n.add(a);let o=e.rows.get(a);o||e.rows.set(a,o=es(e)),qr(e.metrics,o.el,r),ri(o,e,i)});for(let[i,r]of e.rows)n.has(i)||(r.request=null,r.el.remove(),e.rows.delete(i));ns(e),e.metrics.hidden=t.length===0}function is(e,t){let n=t.sub_button_type==="select"||t.type==="select";if(n){let o=H("select","sub selector"),s={el:o,selector:n};return o.addEventListener("change",()=>{let l=s.item;if(o.disabled||!l)return;let u=l.entity.split(".")[0],c=u==="media_player"?"select_source":"select_option";ye(e.hass,e.root.host,l.entity,{action:"perform-action",perform_action:u+"."+c,target:{entity_id:l.entity},data:{[c==="select_source"?"source":"option"]:o.value}},o)}),s}let i=H("button","sub"),r=H("span","glyph",i),a=H("span","caption",i);return{el:i,glyph:r,caption:a,selector:!1}}function rs(e,t,n){let{hass:i}=t,r=e.el,a=i.states[n.entity],o=n.name??a?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,r.dataset.pinIndex=n.index,r.setAttribute("aria-label",o||"Commande"),r.title=o,e.selector){let v=n.entity?.startsWith("media_player."),_=a?.attributes[v?"source_list":"options"]||[],k=JSON.stringify(_);k!==e.list&&(r.replaceChildren(..._.map(C=>new Option(C,C))),e.list=k),r.value=(v?a?.attributes.source:a?.state)??"",r.disabled=s||!_.length||!["media_player","select","input_select"].includes(n.entity?.split(".")[0]);return}let l=n.active==null?!!a&&!Go(a.state):kt(n.active),u=n.type==="badge"||St(n,"room-status"),c=n.type==="switch"?"switch":"button";r.className=["sub",n.type||"",l?"active":""].join(" "),r.setAttribute("role",c),c==="switch"?r.setAttribute("aria-checked",String(l)):r.removeAttribute("aria-checked");let p=[];!u&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&p.push(o),!u&&(n.show_state||n.show_attribute||n.attribute)&&p.push(Se(i,n.entity,n.attribute)),Ue(e.caption,p.join(" ")),e.caption.hidden=!p.length,e.glyph.hidden=n.show_icon===!1,ii(e.glyph,i,n.entity,{icon:n.icon});let g=t.config.room_auto_colors!==!1&&l&&a?.attributes?.rgb_color,f=Array.isArray(g)&&g.length===3&&g.every(Number.isFinite)?"rgb("+g.join(",")+")":void 0,b=n.color||f||(l?t.config.color:"var(--secondary-text-color)");r.style.setProperty("--accent",G(b)),ke(e.glyph,{...n,color:b,show_background:!u&&n.show_background!==!1},i,n.entity);let y=G(n.icon_outline_color,"");e.glyph.style.webkitTextStroke=y?"1.5px "+y:"";let m=c==="switch"?{action:"toggle"}:rn(n.entity)?Xe:Fe;pt(r,t,n.entity,n,m),s&&(r.disabled=!0),r.dataset.disabled=String(s),s&&Q(r,i,t.root.host,n.entity,{tap_action:Fe,hold_action:Fe,double_tap_action:Fe})}function Wr(e,t,n){let i=new Set,r=new Map;for(let a of t){let o=n(a,r);if(!o)continue;let s=a.index;i.add(s);let l=e.subs.get(s),u=a.sub_button_type==="select"||a.type==="select";(!l||l.selector!==u)&&(l?.el.remove(),l=is(e,a),e.subs.set(s,l));let c=r.get(o)||0;qr(o,l.el,c),rs(l,e,a),r.set(o,c+1)}for(let[a,o]of e.subs)i.has(a)||(o.el.remove(),e.subs.delete(a));return e.commands.hidden=!r.get(e.commands),e.badges.hidden=!r.get(e.badges),r}function Dr(e,t){let n=e.config,i=t?JSON.stringify([n.entity,n.hide]):"";e.controlKey!==i&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=i,t&&(e.nativeControls=qt(e.native,{entity:n.entity,controls:"media",hide:n.hide},e.root.host))),e.nativeControls?.update(e.hass),t||(e.native.hidden=!0)}function as(e,t=Date.now()){let n=e?.attributes;if(!n||!Number.isFinite(n.media_duration)||n.media_duration<=0||!Number.isFinite(n.media_position)||n.media_position<0)return null;let i=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(i),a=Math.min(n.media_duration,n.media_position+(r?Math.max(0,t-i)/1e3:0));return{position:Math.floor(a),duration:Math.floor(n.media_duration),ticking:r&&a<n.media_duration}}function nn(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60,i=String(e%60).padStart(2,"0");return(t?t+":"+String(n).padStart(2,"0"):n)+":"+i}function ai(e,t){let n=e.config,r=t&&n.media_layout==="aligned"&&n.media_progress===!0&&jr(e.hass,n).active?as(e.hass.states[n.entity]):null,a=t?null:j(n.progress?.value);e.progress.hidden=!r&&a===null,e.elapsed.hidden=e.total.hidden=!r,r?(Ue(e.elapsed,nn(r.position)),Ue(e.total,nn(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",nn(r.position)+" / "+nn(r.duration))):a!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,a)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=G(n.progress?.color,"var(--accent)"),r?.ticking&&!e.tick?e.tick=setInterval(()=>{e.root.host.isConnected?ai(e,!0):(clearInterval(e.tick),e.tick=null)},1e3):!r?.ticking&&e.tick&&(clearInterval(e.tick),e.tick=null)}function Vr(e,t,n){let i=Ir(e,t,n,"room"),r=Xo(t,n),a=Math.max(1,Math.min(6,Math.round(j(t.room_control_columns)??4)));i.card.style.setProperty("--columns",a),i.card.classList.toggle("illustrated",r.illustrated),i.card.classList.toggle("state-value",kt(t.room_state_as_value)),Fr(i,t,r.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0;let o=G(t.icon_border_color,"");i.artInner.style.boxShadow=o?"inset 0 0 0 2px "+o:"",Br(i,r.metrics);let s=Te(n,t.secondary,t.entity);Pr(i.detail,s.text,t.secondary_bold),i.detail.hidden=!s.text,pt(i.detail,i,s.entity,{},s.entity?Xe:Fe);let l=t.room_measures_position==="header"&&!r.illustrated&&!s.text&&!r.metrics.some(g=>g.cls==="state");i.metrics.classList.toggle("in-header",l),i.header.classList.toggle("with-metrics",l);let u=Wr(i,r.buttons,g=>g.type==="badge"||St(g,"room-status")?i.badges:i.commands),c=Math.ceil((u.get(i.commands)||0)/a),p=Math.max(0,c-(l?2:1))*48;i.card.style.minHeight=r.illustrated?"calc(max(148px,var(--art) + 68px) + "+p+"px)":(s.text?180:156)+p+"px",i.footer.classList.toggle("divider",t.room_show_divider!==!1),i.footer.hidden=i.commands.hidden,Or(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!r.illustrated&&t.show_icon!==!1),Dr(i,!1),ai(i,!1)}function Hr(e,t,n){let i=Ir(e,t,n,"panel"),r=t.entity?.startsWith("media_player."),a=!r&&["heading","strip"].includes(t.variant)?t.variant:"classic";i.card.classList.add(a),i.card.style.minHeight="",i.card.classList.toggle("media",!!r),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=t,s;if(r){let g=["expanded","aligned"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(g);let f=jr(n,t),b=n.states[t.entity]?.attributes.entity_picture,y=g==="classic"||f.active;y?g==="expanded"&&(o={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}}):o={...t,icon:"mdi:speaker",illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!1}};let m=y&&o.illustration?.media_artwork===!0&&typeof b=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(b)&&!/[\x00-\x1f\x7f]/.test(b)?b:"";i.card.classList.toggle("art-tint",!!m),i.card.style.setProperty("--media-image",m?"url("+JSON.stringify(m)+")":"none"),s=[{entity:t.entity,state:f.title,secondary:f.detail,tap_action:t.value_tap_action,slot:1}]}else s=Yo(t,n);let l=!!(o.illustration||o.image);Fr(i,o,a!=="strip"&&l),i.artButton.hidden=!0,Br(i,s);let u=Tr(t).filter(g=>we(n,g.visibility??g.conditions,g.entity)),c=r&&u.find(g=>St(g,"signature-media-open"));c&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=c.index,i.artButton.setAttribute("aria-label",c.name||"Détails"),pt(i.artButton,i,c.entity,c,Xe)):delete i.artButton.dataset.pinIndex,Wr(i,u,(g,f)=>g===c&&!i.artwork.hidden?null:g.type==="badge"?i.badges:a==="strip"&&g.column?i.rows.get(Number(g.column))?.inline:(f.get(i.commands)||0)<3?i.commands:null);let p=t.title||(t.show_name!==!1||a==="heading"?t.name??n.states[t.entity]?.attributes.friendly_name:"");Or(i,a==="strip"?t.title:p,!1),Dr(i,r),ai(i,r),i.footer.hidden=i.commands.hidden&&i.native.hidden}function an(e){let t=_t.get(e);if(t){_t.delete(e),Rr(t);for(let n of t.rows.values())n.request=null;clearInterval(t.tick),t.nativeControls?.dispose()}}function I(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function X(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function T(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&I(i,"class",t),i}function on(e,t){let n=T("style");n.textContent=t;let i=T("ha-card");return e.replaceChildren(n,i),i}function sn(e,t,n){let i=new Set(re(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let r=[...i],a=ae(t,n,r);a?(e.badge||(e.badge=T("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(a)):e.badge&&(e.badge.remove(),e.badge=void 0),ge(e.host,t,n,r)}var At=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en",os={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"};function ln(e,t){let n=e.locale?.number_format,i=n==="system"?void 0:os[n]??At(e);return new Intl.NumberFormat(i,{...t,useGrouping:n!=="none"})}var Ur=`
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
`;var cn=new WeakMap,oi=e=>e&&!["unknown","unavailable"].includes(e.state);function ss(e,t,n,i,r,a=r(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=e.filter(u=>u&&u.datetime!=null).map(u=>({...u,date:new Date(u.datetime)})).filter(u=>Number.isFinite(u.date.getTime())&&(t==="hourly"?u.date.getTime()>=o:r(u.date)>=a)).sort((u,c)=>u.date-c.date).slice(0,n),l=s.flatMap(u=>[j(u.temperature),j(u.templow)]).filter(u=>u!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function ls(e){let t=on(e,Ur),n=T("div","sw-canvas"),i=T("div","sw-clock"),r=T("time"),a=T("span");i.append(r,a),i.hidden=!0;let o=T("div","sw-current"),s=T("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=T("div"),u=T("div","sw-name"),c=T("div","sw-condition");l.append(u,c);let p=T("button","sw-current-temperature");p.type="button";let g=T("span"),f=T("span","sw-current-unit");p.append(g,f),o.append(s,l,p);let b=T("div","sw-current-metrics"),y=T("div","sw-toolbar"),m=T("div","sw-tabs");I(m,"role","group"),y.appendChild(m);let v=T("div","sw-forecast"),_=T("div","sw-status");I(_,"role","status");let k=T("div","sw-detail");I(k,"aria-live","polite");let C=T("span","sw-detail-title");k.appendChild(C),n.append(i,o,b,y,v,_,k),t.appendChild(n);let d={host:t,canvas:n,current:o,currentIcon:s,name:u,condition:c,temperature:p,temperatureValue:g,temperatureUnit:f,metrics:b,toolbar:y,tabs:m,forecast:v,status:_,detail:k,detailTitle:C,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};d.moreInfo=(w,E)=>{w.stopPropagation(),E&&ye(d.hass,e.host,E,{action:"more-info"},w.currentTarget)},p.addEventListener("click",w=>d.moreInfo(w,d.temperatureEntity)),d.stopSubscription=()=>{let w=d.subscription;w&&(w.active=!1,w.unsubscribe&&Promise.resolve(w.unsubscribe()).catch(()=>{}),d.subscription=null)},d.dispose=()=>{d.disposed=!0,d.stopSubscription(),d.connection?.removeEventListener?.("ready",d.retryForecast),clearTimeout(d.clockTimer),document.removeEventListener("visibilitychange",d.visibility),t.remove()},d.scheduleClock=()=>{if(clearTimeout(d.clockTimer),d.disposed||document.hidden)return;let w=d.layout==="strip"&&d.options.show_clock!==!1?6e4:36e5;d.clockTimer=setTimeout(()=>{d.render(!0),d.scheduleClock()},w-Date.now()%w+20)},d.visibility=()=>{document.hidden||d.render(!0),d.scheduleClock()},document.addEventListener("visibilitychange",d.visibility),d.retryForecast=()=>{d.phase!=="error"||d.disposed||(d.subscriptionKey=null,d.subscribe(),d.render())},d.subscribe=()=>{d.phase==="error"&&d.weather!==d.failedWeather&&(d.subscriptionKey=null);let w=[d.connection,d.entity,d.period,!!oi(d.weather),d.types.includes(d.period)];if(d.subscriptionKey&&w.every((h,O)=>h===d.subscriptionKey[O]))return;if(d.stopSubscription(),d.subscriptionKey=w,d.phase=oi(d.weather)?d.types.includes(d.period)?"loading":"unsupported":"unavailable",d.phase==="unavailable"?d.forecasts={}:d.phase==="unsupported"&&delete d.forecasts[d.period],d.phase!=="loading"||!d.connection?.subscribeMessage){d.phase==="loading"&&(d.phase="unavailable");return}let E=d.subscription={active:!0};d.connection.subscribeMessage(h=>{!E.active||d.disposed||(d.forecasts[d.period]=Array.isArray(h.forecast)?h.forecast:[],d.recordInputs=null,d.phase="ready",d.render(!0))},{type:"weather/subscribe_forecast",forecast_type:d.period,entity_id:d.entity}).then(h=>{E.active?E.unsubscribe=h:Promise.resolve(h()).catch(()=>{})}).catch(()=>{!E.active||d.disposed||(d.forecasts[d.period]=[],d.failedWeather=d.weather,d.phase="error",d.render(!0))})},d.readCurrent=w=>{let E=d.options.local?.[w],h=typeof E=="string"?{entity:E}:E||{},O=E!==void 0?d.hass.states[h.entity]:d.weather,S=oi(O)?E!==void 0?h.attribute?O.attributes?.[h.attribute]:O.state:w==="condition"?O.state:O.attributes?.[w]:null,M=w==="temperature"||w==="apparent_temperature"?"temperature_unit":w==="wind_speed"||w==="wind_gust_speed"?"wind_speed_unit":w==="precipitation"?"precipitation_unit":w==="pressure"?"pressure_unit":"",z={humidity:"%",uv_index:"",wind_bearing:"°"},R=h.unit??(E!==void 0&&!h.attribute?O?.attributes?.unit_of_measurement:null)??O?.attributes?.[M]??z[w]??d.weather?.attributes?.[M]??"",U=w==="condition"?S==null?null:String(S):w==="wind_bearing"&&j(S)===null&&S!=null&&String(S).trim()?String(S):j(S);return{value:U===null||typeof U=="string"?U:U*(j(h.scale)??1),unit:R,entity:E!==void 0?h.entity:d.entity,precision:h.precision}},d.format=(w,E=0)=>{if(w===null)return"—";E=Math.floor(Math.max(0,Math.min(2,j(E)??0)));let h="number|"+E;return d.formatters.has(h)||d.formatters.set(h,ln(d.hass,{minimumFractionDigits:E,maximumFractionDigits:E})),d.formatters.get(h).format(Object.is(w,-0)?0:w)},d.date=(w,E)=>{let h="date|"+E;return d.formatters.has(h)||d.formatters.set(h,new Intl.DateTimeFormat(E==="key"?"en-CA":d.language,{timeZone:d.timeZone,...E==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:E==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(d.hass.locale?.time_format)?{hourCycle:d.hass.locale.time_format==="12"?"h12":"h23"}:{}}:E==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:E==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),d.formatters.get(h).format(w)},d.conditionName=w=>w?d.hass.localize?.("component.weather.entity_component._.state."+w)||d.labels.conditions[w]||w:d.labels.unavailable;let A={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};d.icon=(w,E)=>{I(w,"icon","mdi:"+(A[E]||"weather-cloudy")),w.style.color=["sunny","partlycloudy","clear-night"].includes(E)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(E)?"var(--sw-rain)":"var(--sw-cloud)"};let P={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return d.render=(w=!1)=>{if(d.disposed)return;let E=Object.values(d.options.local||{}).map(L=>d.hass.states[typeof L=="string"?L:L?.entity]),h=new Date,O=[d.optionsKey,d.weather,d.language,d.numberFormat,d.timeZone,d.hass.locale?.time_format,d.hass.config?.unit_system?.temperature,d.forecasts[d.period],d.period,d.phase,d.selected,Math.floor(h.getTime()/36e5),...E];if(!w&&d.inputs&&O.length===d.inputs.length&&O.every((L,q)=>L===d.inputs[q]))return;d.inputs=O,i.hidden=d.layout!=="strip"||d.options.show_clock===!1,i.hidden||(X(r,d.date(h,"hour")),r.dateTime=h.toISOString(),X(a,d.date(h,"shortdate")));let S=d.layout!=="strip"&&(d.options.show_current??(d.layout==="summary"||Object.keys(d.options.local||{}).length>0));if(d.current.hidden=!S,I(n,"data-layout",d.layout),I(n,"aria-label",d.options.name||d.configName||d.labels.weather),S){let L=d.readCurrent("temperature"),q=d.readCurrent("condition");X(d.name,d.options.name||d.configName||d.weather?.attributes?.friendly_name||d.labels.weather),X(d.condition,d.conditionName(q.value)),d.icon(d.currentIcon,q.value),X(d.temperatureValue,d.format(L.value,L.precision??d.options.current_precision??1)),X(d.temperatureUnit,L.value===null?"":L.unit),d.temperatureEntity=L.entity,I(d.temperature,"aria-label",d.labels.temperature+" · "+d.temperatureValue.textContent+" "+d.temperatureUnit.textContent)}let M=Array.isArray(d.options.current_metrics)?d.options.current_metrics:Object.keys(d.options.local||{}).filter(L=>P[L]);!M.length&&!Array.isArray(d.options.current_metrics)&&M.push("humidity","wind_speed");let z=new Set(M.filter(L=>P[L])),R=[...z].join("|");Object.entries(d.metricNodes).forEach(([L,q])=>{q.el.hidden=!S||!z.has(L)});for(let L of z){let q=d.metricNodes[L];if(!q){let J=T("button","sw-metric");J.type="button";let Y=T("ha-icon");I(Y,"icon","mdi:"+P[L]),I(Y,"aria-hidden","true");let ve=T("span");J.append(Y,ve),d.metrics.appendChild(J),q=d.metricNodes[L]={el:J,value:ve},J.addEventListener("click",he=>d.moreInfo(he,q.entity))}let B=d.readCurrent(L);q.el.hidden=!S||d.options.local?.[L]===void 0&&B.value===null,q.entity=B.entity,X(q.value,typeof B.value=="string"?B.value:d.format(B.value,B.precision??(L==="precipitation"?1:0))+(B.value===null||!B.unit?"":" "+B.unit)),I(q.el,"aria-label",d.labels[L]+" · "+q.value.textContent),I(q.el,"title",d.labels[L]),d.metricOrder!==R&&d.metrics.appendChild(q.el)}d.metricOrder=R,d.metrics.hidden=!S||!Object.values(d.metricNodes).some(L=>!L.el.hidden);for(let[L,q]of Object.entries(d.tabNodes))q.hidden=d.layout!=="summary"||!d.types.includes(L);for(let L of d.types){if(!d.tabNodes[L]){let B=T("button","sw-tab");B.type="button",d.tabs.appendChild(B),d.tabNodes[L]=B,B.addEventListener("click",J=>{J.stopPropagation(),d.period!==L&&(d.period=L,d.selected=0,d.selectedDate=null,d.subscribe(),d.render(!0))})}let q=d.tabNodes[L];X(q,d.labels[L]),I(q,"aria-pressed",d.period===L),q.hidden=d.layout!=="summary"}d.tabs.hidden=d.layout!=="summary"||d.types.length<2,d.toolbar.hidden=d.tabs.hidden,I(d.tabs,"aria-label",d.labels.forecast);let U=d.weather?.attributes?.temperature_unit||d.hass.config?.unit_system?.temperature||"",ce=d.date(h,"key"),K=[d.forecasts[d.period],d.period,d.timeZone,d.count,Math.floor(h.getTime()/36e5),["loading","ready"].includes(d.phase)];if(!d.recordInputs||K.some((L,q)=>L!==d.recordInputs[q])){let L=K[5]?d.forecasts[d.period]||[]:[];d.recordCache=ss(L,d.period,d.count,h,q=>d.date(q,"key"),ce),d.recordInputs=K}let{records:W,minimum:$,maximum:Z}=d.recordCache;if(d.selectedDate){let L=W.findIndex(q=>q.datetime===d.selectedDate);d.selected=L<0?0:L}d.selected=Math.min(d.selected,Math.max(0,W.length-1)),d.selectedDate=W[d.selected]?.datetime||null,d.records=W;let pe=Z-$;if(W.forEach((L,q)=>{let B=d.entries[q];if(!B){let Le=T("button","sw-entry");Le.type="button";let mt=T("span","sw-entry-label"),et=T("ha-icon","sw-entry-icon");I(et,"aria-hidden","true");let Re=T("span","sw-high"),Ke=T("span","sw-low"),Je=T("span","sw-range"),x=T("span","sw-range-fill"),N=T("span","sw-range-point");I(Je,"aria-hidden","true"),Je.append(x,N),Le.append(mt,et,Re,Ke,Je),d.forecast.appendChild(Le),B=d.entries[q]={el:Le,label:mt,icon:et,high:Re,low:Ke,range:Je,fill:x,point:N},Le.addEventListener("click",D=>{D.stopPropagation(),d.selected=q,d.selectedDate=d.records[q]?.datetime,d.render(!0),d.layout==="strip"&&d.moreInfo(D,d.entity)})}let J=j(L.temperature),Y=j(L.templow),ve=d.date(L.date,"key")===ce?d.labels.today:d.date(L.date,"day"),he=d.period==="hourly"?d.date(L.date,"hour"):ve+(d.period==="twice_daily"?`
`+(L.is_daytime===!1?d.labels.night:d.labels.day):"");X(B.label,he),d.icon(B.icon,L.condition),X(B.high,d.format(J,d.precision)+(J===null?"":"°")),X(B.low,d.period==="hourly"?"":d.format(Y,d.precision)+(Y===null?"":"°")),B.low.hidden=d.period==="hourly"&&d.layout!=="ranges",B.el.hidden=!1;let _e=J!==null&&Y!==null&&J!==Y;B.fill.hidden=!_e,B.point.hidden=_e||J===null,B.fill.style.left=(Math.min(J??0,Y??0)-$)/pe*100+"%",B.fill.style.width=Math.abs((J??0)-(Y??0))/pe*100+"%",B.point.style.left=((J??0)-$)/pe*100+"%",I(B.el,"aria-pressed",q===d.selected),I(B.el,"aria-label",d.date(L.date,"full")+(d.period==="hourly"?" "+d.date(L.date,"hour"):d.period==="twice_daily"?" "+(L.is_daytime===!1?d.labels.night:d.labels.day):"")+" · "+d.conditionName(L.condition)+" · "+d.labels.maximum+" "+B.high.textContent+(d.period==="hourly"?"":" · "+d.labels.minimum+" "+B.low.textContent)+" "+U)}),d.entries.slice(W.length).forEach(L=>{L.el.hidden=!0}),d.forecast.hidden=!W.length,d.status.hidden=!!W.length,X(d.status,d.labels[d.phase]||d.labels.empty),d.detail.hidden=d.layout==="strip"||d.options.show_details===!1||!W.length,W.length){let L=W[d.selected];X(d.detailTitle,(d.period==="hourly"?d.date(L.date,"hour"):d.date(L.date,"full"))+(d.period==="twice_daily"?" · "+(L.is_daytime===!1?d.labels.night:d.labels.day):"")+" · "+d.conditionName(L.condition));let q={precipitation_probability:{icon:"water-outline",unit:"%",name:d.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:d.weather?.attributes?.precipitation_unit||"",name:d.labels.precipitation,precision:1},wind_speed:{icon:"weather-windy",unit:d.weather?.attributes?.wind_speed_unit||"",name:d.labels.wind_speed}};for(let[B,J]of Object.entries(q)){let Y=d.detailNodes[B];if(!Y){let he=T("span","sw-detail-metric"),_e=T("ha-icon"),Le=T("span");I(_e,"icon","mdi:"+J.icon),I(_e,"aria-hidden","true"),he.append(_e,Le),k.appendChild(he),Y=d.detailNodes[B]={el:he,value:Le}}let ve=j(L[B]);Y.el.hidden=ve===null,X(Y.value,d.format(ve,J.precision)+(ve===null||!J.unit?"":" "+J.unit)),I(Y.el,"aria-label",J.name+" · "+Y.value.textContent),I(Y.el,"title",J.name)}}},d}function $r(e){cn.get(e)?.dispose(),cn.delete(e)}function Kr(e,t,n){let i=cn.get(e),r=!i;i||(i=ls(e),cn.set(e,i));let a=i.layout,o=i.options?.show_clock;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,j(i.options.count)??(i.layout==="strip"?3:6)))),i.precision=Math.floor(Math.max(0,Math.min(1,j(i.options.precision)??0)));let s=At(n),l=n.locale?.number_format,u=n.config?.time_zone||"UTC",c=[s,l,u,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=s,i.numberFormat=l,i.timeZone=u;let p=s.toLowerCase().startsWith("fr");(!i.labels||i.french!==p)&&(i.french=p,i.labels=p?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let g=i.options.entity||t.entity,f=n.connection;(i.entity!==g||i.connection!==f)&&(i.connection?.removeEventListener?.("ready",i.retryForecast),i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=g,i.connection=f,i.period=null,f?.addEventListener?.("ready",i.retryForecast)),i.weather=n.states[g];let b=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,y])=>b&y).map(([y])=>y),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),sn(i,n,t),(r||a!==i.layout||o!==t.show_clock)&&i.scheduleClock()}var Jr=`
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

`;var dn=new WeakMap;function cs(e,t){let n=j(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function Zr(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let r of e){let a=j(r.lu??r.lc),o=a===null?Date.parse(r.last_updated||r.last_changed):a*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:t(r.s??r.state)}))}return i?n:n.sort((r,a)=>r.time-a.time)}function ds(e,t,n,{directionEntity:i,speedEntity:r,offset:a=0,speedFactor:o=null,calmThreshold:s=0}){let l=Zr(e?.[i],A=>cs(A,a)),u=r?Zr(e?.[r],j):[],c=Array(16).fill(0),p=Array.from({length:16},()=>Array(4).fill(0)),g=Array(16).fill(0),f=Array(16).fill(null),b=0,y=0,m=t,v=null,_=null,k=0,C=0;for(;m<n;){for(;b<l.length&&l[b].time<=m;)v=l[b++].value;for(;y<u.length&&u[y].time<=m;)_=u[y++].value;let A=Math.min(n,l[b]?.time??n,u[y]?.time??n),P=A-m;if(!r||_!==null&&_>=0){if(r&&_<=s)k+=P;else if(v!==null){let w=Math.round(v/22.5)%16;if(c[w]+=P,C+=P,r&&P>0&&(g[w]+=_*P,f[w]=Math.max(f[w]??_,_),o!==null)){let E=_*o;p[w][E<5?0:E<10?1:E<20?2:3]+=P}}}m=A}let d=C?c.indexOf(Math.max(...c)):null;return{bins:c,speedBins:p,speedTotals:g,speedMaxima:f,wind:C,calm:k,covered:C+k,dominant:d,start:t,end:n}}function us(e){let t=on(e,Jr),n=T("div","swr-card"),i=T("div","swr-toolbar"),r=T("div","swr-tabs");I(r,"role","group"),i.append(r);let a=T("div","swr-chart"),o=T("svg","swr-svg",!0);I(o,"viewBox","0 0 320 320"),I(o,"role","group");for(let S of[39,79,118]){let M=T("circle","swr-grid",!0);I(M,"cx",160),I(M,"cy",160),I(M,"r",S),o.append(M)}let s=T("path","swr-grid",!0);I(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(S,M)=>{let z=T("path","swr-band swr-band-"+M,!0);return I(z,"aria-hidden",!0),o.append(z),z})),u=Array.from({length:16},()=>{let S=T("path","swr-sector",!0);return I(S,"role","button"),o.append(S),S}),c=[[160,22],[298,160],[160,298],[22,160]].map(([S,M])=>{let z=T("text","swr-cardinal",!0);return I(z,"x",S),I(z,"y",M),o.append(z),z}),p=T("div","swr-tooltip");I(p,"role","status"),p.hidden=!0,a.append(o,p);let g=T("div","swr-legend");I(g,"role","img");let f=["< 5","5–10","10–20","≥ 20"].map((S,M)=>{let z=T("div","swr-legend-item"),R=T("span","swr-swatch swr-band-"+M),U=T("span");return I(R,"aria-hidden",!0),X(U,S),z.append(R,U),g.append(z),U}),b=T("div","swr-legend-unit");X(b,"km/h"),g.append(b);let y=T("div","swr-status");I(y,"role","status");let m=T("div","swr-footer"),v=T("div"),_=T("div","swr-frequency"),k=T("div","swr-calm"),C=T("div","swr-label"),d=T("div","swr-value");v.append(C,d);let A=T("div","swr-label"),P=T("div","swr-value");_.append(A,P);let w=T("div","swr-label"),E=T("div","swr-value");k.append(w,E),m.append(v,_,k),n.append(i,a,g,y,m),t.append(n);let h={host:t,canvas:n,toolbar:i,tabs:r,chart:a,svg:o,sectors:u,bands:l,cardinals:c,tooltip:p,legend:g,legendLabels:f,status:y,footer:m,dominantLabel:C,dominantValue:d,frequencyLabel:A,frequencyValue:P,calm:k,calmLabel:w,calmValue:E,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};h.clearTimer=()=>{clearTimeout(h.timer),h.timer=null},h.active=()=>!h.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let O=h.active();return h.resize=new ResizeObserver(()=>{let S=h.active();O!==S&&(O=S,S?h.load():h.clearTimer())}),h.resize.observe(t),h.schedule=()=>{if(h.clearTimer(),h.active()&&h.directionEntity&&typeof h.hass.callWS=="function"){let S=h.cache.get(h.period),M=h.retryAt||(S?.loadedAt||Date.now())+h.refresh*1e3,z=h.inFlight?h.refresh*1e3:Math.max(1e3,M-Date.now());h.timer=setTimeout(()=>{h.active()&&h.load()},z)}},h.dispose=()=>{h.disposed=!0,h.generation++,h.clearTimer(),h.cache.clear(),h.resize.disconnect(),h.connection?.removeEventListener?.("ready",h.retryHistory),document.removeEventListener("visibilitychange",h.visibility),t.remove()},h.retryHistory=()=>{h.phase!=="error"||h.disposed||(h.retryAt=0,h.load())},h.visibility=()=>{document.hidden?h.clearTimer():h.active()&&h.load()},document.addEventListener("visibilitychange",h.visibility),n.addEventListener("click",S=>{S.stopPropagation()}),a.addEventListener("click",S=>{u.includes(S.target)||(h.selected=null,h.hovered=null,h.render())}),u.forEach((S,M)=>{let z=()=>{h.hovered=null,h.selected=h.selected===M?null:M,h.render()};S.addEventListener("pointerenter",R=>{R.pointerType!=="touch"&&(h.hovered=M,h.render())}),S.addEventListener("pointerleave",()=>{h.hovered=null,h.render()}),S.addEventListener("click",R=>{R.stopPropagation(),z()}),S.addEventListener("keydown",R=>{R.key==="Enter"||R.key===" "?(R.preventDefault(),R.stopPropagation(),z()):R.key==="Escape"&&(h.selected=null,h.hovered=null,h.render())})}),h.load=async()=>{if(h.clearTimer(),!h.active())return;if(!h.directionEntity||typeof h.hass.callWS!="function"){h.phase="configuration",h.render();return}let S=h.period,M=h.cache.get(S);if(M&&Date.now()-M.loadedAt<h.refresh*1e3){h.phase="ready",h.render(),h.schedule();return}if(h.retryAt>Date.now()){h.render(),h.schedule();return}if(h.inFlight){h.schedule();return}let z=++h.generation,R=Date.now(),U=R-S*36e5;h.inFlight=!0,h.phase=M?"ready":"loading",h.render();try{let ce=await h.hass.callWS({type:"history/history_during_period",start_time:new Date(U).toISOString(),end_time:new Date(R).toISOString(),entity_ids:[...new Set([h.directionEntity,h.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(h.disposed||z!==h.generation)return;h.cache.set(S,{data:ds(ce,U,R,h),loadedAt:Date.now()}),h.retryAt=0,h.phase="ready"}catch{if(h.disposed||z!==h.generation)return;h.phase="error",h.retryAt=Date.now()+h.refresh*1e3}finally{!h.disposed&&z===h.generation&&(h.inFlight=!1,h.render(),h.schedule())}},h.format=S=>h.number.format(S),h.duration=(S,M=!1)=>{let z=Math.round(S/6e4);return z<60?h.format(z)+" min":h.format(Math.floor(z/60))+" h"+(z%60?" "+(M?h.format(z%60).padStart(2,h.format(0)):h.format(z%60)+" min"):"")},h.sectorPath=(S,M,z=6)=>{let R=(K,W)=>{let $=(W-90)*Math.PI/180;return[160+K*Math.cos($),160+K*Math.sin($)].map(Z=>Z.toFixed(2)).join(" ")},U=S*22.5-9.5,ce=S*22.5+9.5;return"M "+R(z,U)+" L "+R(M,U)+" A "+M.toFixed(2)+" "+M.toFixed(2)+" 0 0 1 "+R(M,ce)+" L "+R(z,ce)+" A "+z.toFixed(2)+" "+z.toFixed(2)+" 0 0 0 "+R(z,U)+" Z"},h.render=()=>{if(h.disposed)return;let S=[h.phase,h.period,h.cache.get(h.period)?.loadedAt,h.selected,h.hovered,h.formatKey,h.inFlight,h.showPeriodButtons].join("|");if(h.renderKey===S)return;h.renderKey=S,i.hidden=!h.showPeriodButtons,X(C,h.labels.dominant),X(A,h.labels.frequency),X(w,h.labels.calmShort),k.hidden=!h.speedEntity,I(m,"data-has-calm",!!h.speedEntity),I(r,"aria-label",h.labels.period),I(o,"aria-label",h.labels.rose),[1,24,168].forEach((K,W)=>{let $=h.tabNodes[W];$||($=T("button","swr-tab"),$.type="button",r.append($),h.tabNodes[W]=$,$.addEventListener("click",Z=>{Z.stopPropagation(),h.period!==K&&(h.period=K,h.selected=null,h.hovered=null,h.generation++,h.inFlight=!1,h.retryAt=0,h.load())})),X($,h.labels.tabs[W]),I($,"aria-pressed",h.period===K)}),c.forEach((K,W)=>X(K,h.labels.cardinals[W]));let M=h.cache.get(h.period),z=M?.data,R=h.phase==="ready"&&z?.wind>0;a.hidden=!R,y.hidden=R,p.hidden=!0;let U=R&&h.speedEntity&&h.speedFactor!==null;if(g.hidden=!U,I(o,"data-speed-bands",!!U),I(g,"aria-label",h.labels.speedBands),I(n,"aria-busy",!!h.inFlight),X(y,h.phase==="ready"?z?.calm>0?h.labels.calm:h.labels.empty:h.labels[h.phase]||h.labels.loading),X(d,R?h.labels.directions[z.dominant]:h.phase==="ready"&&z?.calm>0?h.labels.calmShort:"—"),X(P,R?h.format(z.bins[z.dominant]/z.wind*100)+" %":"—"),X(E,h.speedEntity&&h.phase==="ready"&&z?.covered>0?h.duration(z.calm,!0):"—"),I(m,"title",z&&h.phase==="ready"?h.labels.coverage+" "+h.duration(z.covered)+" / "+h.duration(z.end-z.start)+(h.speedEntity?" · "+h.labels.calmShort+" "+(z.covered>0?h.duration(z.calm):"—"):""):""),I(m,"aria-description",m.getAttribute("title")),!R)return;let ce=h.formatKey+"|"+h.speedUnit+"|"+!!U;if(h.chartData!==z||h.chartKey!==ce){h.chartData=z,h.chartKey=ce;let K=Math.max(...z.bins);h.sectorDetails=u.map((W,$)=>{let Z=z.bins[$],pe=Z/z.wind*100,L=h.labels.directions[$]+" · "+h.format(pe)+" %",q=h.speedEntity&&Z?`
`+h.labels.mean+" : "+h.format(z.speedTotals[$]/Z)+(h.speedUnit?" "+h.speedUnit:"")+`
`+h.labels.maximum+" : "+h.format(z.speedMaxima[$])+(h.speedUnit?" "+h.speedUnit:""):"",B=L+" · "+h.duration(Z)+q,J=0,Y=ve=>Math.sqrt(36+13888*ve/K);return l[$].forEach((ve,he)=>{let _e=U?z.speedBins[$][he]:0;I(ve,"d",_e?h.sectorPath($,Y(J+_e),Y(J)):""),J+=_e}),I(W,"d",Z?h.sectorPath($,Math.sqrt(36+13888*Z/K)):""),I(W,"tabindex",Z?0:-1),I(W,"aria-hidden",!Z),I(W,"aria-label",B),q?L+`
`+h.labels.duration+" : "+h.duration(Z)+q:B})}u.forEach((K,W)=>{I(K,"aria-pressed",h.selected===W),(h.hovered??h.selected)===W&&z.bins[W]&&(X(p,h.sectorDetails[W]),p.hidden=!1)})},h}function Gr(e){dn.get(e)?.dispose(),dn.delete(e)}function Xr(e,t,n){let i=dn.get(e);i||(i=us(e),dn.set(e,i)),i.hass=n;let r=t,a=r.direction_entity||t.entity,o=r.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,u=j(r.direction_offset)??0,c=Math.max(0,j(r.calm_threshold)??0),p=Math.max(60,j(r.refresh_interval)??300),g=[1,24,168].includes(Number(r.hours))?Number(r.hours):24,f=r.show_period_buttons!==!1,b=[a,o,s,u,c].join("|"),y=i.connection!==n.connection;y&&(i.connection?.removeEventListener?.("ready",i.retryHistory),n.connection?.addEventListener?.("ready",i.retryHistory)),(i.dataKey!==b||y)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=b,i.connection=n.connection,i.loadKey=null),i.directionEntity=a,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.offset=u,i.calmThreshold=c,i.refresh=p,(!i.period||i.defaultPeriod!==g||!f&&i.period!==g)&&(i.period=g,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=g,i.showPeriodButtons=f;let m=At(n),v=m.toLowerCase().startsWith("fr"),_=n.locale?.number_format,k=m+"|"+_;i.formatKey!==k&&(i.number=ln(n,{maximumFractionDigits:1}),i.formatKey=k),(!i.labels||i.french!==v)&&(i.french=v,i.labels=v?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"});let C=r.color;if(i.colorInput!==C){i.colorInput=C;let A=G(C,null);A?i.canvas.style.setProperty("--swr-accent",A):i.canvas.style.removeProperty("--swr-accent")}let d=b+"|"+g+"|"+p;i.active()?i.loadKey!==d||!i.timer&&!i.inFlight?(i.loadKey=d,i.load()):i.render():i.clearTimer(),sn(i,n,t)}var ps={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},Ct=new Map,Et=(e,t,n)=>Math.min(n,Math.max(t,e));function zt(e,t,n){let i=Math.floor(Et(j(n)??0,0,6)),r=e.locale?.number_format,a=r==="system"?void 0:ps[r]??e.locale?.language??e.language,o=JSON.stringify([a,r,i]);return Ct.has(o)||(Ct.size>=48&&Ct.clear(),Ct.set(o,new Intl.NumberFormat(a,{useGrouping:r!=="none",minimumFractionDigits:i,maximumFractionDigits:i}))),Ct.get(o).format(Object.is(t,-0)?0:t)}var Yr=`:host {display:block; min-width:0}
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
`,Qr=`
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
`;var un=[1,2,3,4,5,6];function ee(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Mt(e,t){e.textContent!==t&&(e.textContent=t)}function se(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&ee(i,"class",t),i}function ea(e){let t=se("style");t.textContent=Yr;let n=se("ha-card"),i=se("div","sf-canvas");ee(i,"role","group");let r=se("svg","sf-wires",!0);ee(r,"aria-hidden",!0),i.append(r),n.append(i),e.replaceChildren(t,n);let a={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o=c=>{c.key==="Tab"&&ee(i,"data-sf-keyboard","")},s=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",o,!0),document.addEventListener("pointerdown",s,!0),a.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let l=c=>{let p=(c.animation?.currentTime??0)%1e3/1e3;return c.motionDirection<0?1-p:p},u=(c,p)=>{c.animation.currentTime=Math.min((c.motionDirection<0?1-p:p)*1e3,999.9999)};a.updateMotion=c=>{if(!c.direction||c.hidden||!c.length||!c.speed){c.particles.forEach(m=>{ee(m.flow,"display","none"),a.motionPreference?.matches?(m.animation?.cancel(),m.animation=null):m.animation&&m.animation.playState!=="paused"&&m.animation.pause()});return}let p=Math.min(c.demand,Math.max(1,Math.floor(c.length/14))),g=c.count!==p||c.spacedLength!==c.length,f=c.particles[0]?.animation?l(c.particles[0]):0;for(;c.particles.length<p;){let m=se("g","sf-flow",!0),v=se("path","sf-arrow",!0);ee(v,"d","M-3 -3 L0 0 L-3 3"),m.appendChild(v),m.style.setProperty("offset-path",c.motion),c.group.appendChild(m),c.particles.push({flow:m})}let b=c.direction<0?"reverse":"normal",y=c.speed/c.length;c.particles.forEach((m,v)=>{if(ee(m.flow,"display",v<p?"inline":"none"),a.motionPreference?.matches){m.animation?.cancel(),m.animation=null;let k=(v+.5)/p*100+"%";m.flow.style.getPropertyValue("offset-distance")!==k&&m.flow.style.setProperty("offset-distance",k);return}if(v>=p){m.animation&&m.animation.playState!=="paused"&&m.animation.pause();return}m.flow.style.getPropertyValue("offset-distance")!=="0%"&&m.flow.style.setProperty("offset-distance","0%");let _=g||!m.animation?(f+v/p)%1:l(m);m.animation?(m.motionDirection!==c.direction||g)&&(m.motionDirection!==c.direction&&m.animation.effect.updateTiming({direction:b}),m.motionDirection=c.direction,u(m,_)):(m.animation=m.flow.animate([{offsetDistance:"0%"},{offsetDistance:"100%"}],{duration:1e3,iterations:1/0,easing:"linear",direction:b}),m.motionDirection=c.direction,m.rate=null,u(m,_)),m.rate!==y&&(m.animation.updatePlaybackRate(y),m.rate=y),m.animation.playState==="paused"&&m.animation.play()}),c.count=p,c.spacedLength=c.length},a.motionChanged=()=>Object.values(a.edges).forEach(a.updateMotion),a.motionPreference?.addEventListener("change",a.motionChanged),a.fitValues=c=>{typeof requestAnimationFrame=="function"&&((c===void 0?un:[c]).forEach(p=>a.fitTargets.add(p)),a.fitFrame===void 0&&(a.fitFrame=requestAnimationFrame(()=>{delete a.fitFrame;let p=[...a.fitTargets].filter(b=>!a.nodes[b].el.hidden),g=p.map(b=>a.nodes[b]);a.fitTargets.clear(),g.forEach(b=>{b.number.style.fontSize=""});let f=g.map(b=>{let y=b.number.getBoundingClientRect().width,m=b.value.parentElement.getBoundingClientRect().width-b.unit.getBoundingClientRect().width-2;return y>m&&m>0?parseFloat(getComputedStyle(b.value).fontSize)*m/y:null});g.forEach((b,y)=>{f[y]!==null&&(b.number.style.fontSize=f[y]+"px")}),a.updateLeftConnections(p)})))},a.updateLeftConnections=(c=[1,2,3])=>{if(!a.center)return;let p=c.filter(m=>[1,2,3].includes(m)&&!a.edges[m].hidden&&(m===2||i.classList.contains("sf-narrow")));if(!p.length)return;let{x:g,y:f}=a.center,b=i.getBoundingClientRect().left;p.map(m=>{let v=a.nodes[m],_=m===2?f:a.center[m],k=(v.unit.textContent?v.unit:v.number).getBoundingClientRect().right,C=Math.min(g-10,k-b+12);return[m,m===2?[[C,f],[g,f]]:[[C,_],[g,_],[g,f]]]}).forEach(([m,v])=>a.route(m,v))},a.draw=()=>{let c=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",c);let p=i.getBoundingClientRect();if(!p.width||!p.height)return;let g=p.width-(c?8:0);i.classList.toggle("sf-narrow",g<460),i.classList.toggle("sf-small",g<352);let f=d=>{let A=a.nodes[d].el.getBoundingClientRect();return{left:A.left-p.left,right:A.right-p.left,top:A.top-p.top,bottom:A.bottom-p.top,cx:(A.left+A.right)/2-p.left,cy:(A.top+A.bottom)/2-p.top}},b=f(1),y=f(3),m=f(5),v=p.width/2,_=p.height*a.middlePosition/100;a.center={x:v,y:_,1:b.cy,3:y.cy},ee(r,"viewBox","0 0 "+p.width+" "+p.height);let k=a.route=(d,A)=>{let P=a.edges[d],w=A.map((M,z)=>(z?"L":"M")+M.join(" ")).join(" ");if(P.line.getAttribute("d")===w)return;let E=P.length&&P.points?.length===A.length&&P.points.slice(1).every((M,z)=>M[0]===A[z+1][0]&&M[1]===A[z+1][1]),h=P.particles[0],O=E&&h?.animation?(1-l(h))*P.length:null;ee(P.line,"d",w);let S='path("'+w+'")';P.motion=S,P.particles.forEach(M=>M.flow.style.setProperty("offset-path",S)),P.length=A.slice(1).reduce((M,z,R)=>M+Math.hypot(z[0]-A[R][0],z[1]-A[R][1]),0),P.points=A,P.start=A[0][0],O!==null&&P.length&&u(h,Math.max(0,Math.min(1,1-O/P.length))),a.updateMotion(P)},C=i.classList.contains("sf-narrow");!a.edges[1].hidden&&!C&&k(1,[[v,b.bottom],[v,_]]),a.updateLeftConnections(),a.edges[5].hidden||k(5,[[v,_],[m.left,_]]),!a.edges[3].hidden&&!C&&k(3,[[v,y.top],[v,_]]);for(let d of[4,6]){if(a.edges[d].hidden)continue;let A=f(d);if(d===4){let P=a.nodes[d],w=Math.max(0,P.label.getBoundingClientRect().top-p.top-A.top),E=Math.max(P.number.getBoundingClientRect().bottom,P.unit.textContent.trim()?P.unit.getBoundingClientRect().bottom:-1/0,P.secondary.textContent.trim()?P.secondary.getBoundingClientRect().bottom:-1/0)-p.top,h=Math.max(0,A.bottom-E-w);k(d,[[A.cx,A.bottom-h],[A.cx,m.top-h]])}else k(d,[[A.cx,A.top],[A.cx,m.bottom]])}a.fitValues(),ee(a.junction,"cx",v),ee(a.junction,"cy",_)};for(let c of un){let p=se("div","sf-node sf-slot-"+c),g=se("span","sf-icon"),f=se("ha-icon");f.setAttribute("aria-hidden","true"),g.appendChild(f),g.appendChild(se("ha-ripple"));let b=se("span","sf-content"),y=se("span","sf-label"),m=se("span","sf-value"),v=se("span"),_=se("span","sf-unit");m.append(v,_);let k=se("span","sf-secondary");b.append(y,m,k),p.append(g,b),i.appendChild(p),a.nodes[c]={el:p,icon:f,label:y,value:m,number:v,unit:_,secondary:k,iconBox:g};let C=se("path","sf-line",!0),d=se("g","sf-edge",!0);d.appendChild(C),r.appendChild(d),a.edges[c]={group:d,line:C,particles:[]}}return a.junction=se("circle","sf-junction",!0),ee(a.junction,"r",3),r.appendChild(a.junction),typeof ResizeObserver=="function"&&(a.observer=new ResizeObserver(a.draw),a.observer.observe(i)),a.dispose=()=>{a.observer?.disconnect(),a.fitFrame!==void 0&&cancelAnimationFrame(a.fitFrame),a.motionPreference?.removeEventListener("change",a.motionChanged),document.removeEventListener("keydown",o,!0),document.removeEventListener("pointerdown",s,!0),Object.values(a.edges).forEach(c=>c.particles.forEach(p=>p.animation?.cancel()))},a}var pn=new WeakMap,ms=["imports","solar","discharges","exports","charges"],fs=["#4F91C5","#D29A36","#246B50"],hs=/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/;function gs(e){let t={};for(let i of ms){let r=e[i]??[];if(!Array.isArray(r)||r.some(a=>typeof a!="string"||a.length>200||!hs.test(a)))return null;t[i]=[...new Set(r)]}let n=Object.values(t).flat();return!n.length||n.length>16||new Set(n).size!==n.length?null:{groups:t,ids:n}}function bs(e,t){if(!e||!t||e.ids.some(c=>!Number.isFinite(t.get(c))||t.get(c)<0))return null;let n=c=>e.groups[c].reduce((p,g)=>p+t.get(g),0),i=n("imports"),r=n("discharges"),a=i+n("solar")+r-n("exports")-n("charges");if(!(a>0)||!Number.isFinite(a))return null;let o=Math.min(i,a),s=Math.max(0,a-o),l=Math.min(r,s),u=Math.max(0,s-l);return{total:a,values:[o,u,l],selfSufficiency:100*s/a}}function $e(e,t){let n=document.createElement(e);return t&&(n.className=t),n}function ys(e){let t=$e("style");t.textContent=Qr;let n=$e("ha-card"),i=$e("div","seb-bar"),r=$e("div","seb-tooltip"),a=$e("span","seb-empty");i.setAttribute("role","group"),r.setAttribute("role","tooltip"),r.id="seb-tooltip",a.textContent="—";let o=$e("span","seb-alert");n.append(i,r,a,o),e.replaceChildren(t,n);let s={card:n,bar:i,tooltip:r,empty:a,alert:o,buttons:[],active:null,timer:null},l=()=>{r.hidden=!0,s.active=null};s.show=p=>{let g=s.buttons[p];if(!s.balance||g.hidden)return l();s.active=p,r.textContent=g.getAttribute("aria-label"),r.hidden=!1};for(let p=0;p<3;p++){let g=$e("button","seb-segment"),f=$e("span","seb-label");g.type="button",g.setAttribute("aria-describedby",r.id),g.append(f),i.append(g),g.addEventListener("pointerenter",b=>{b.pointerType!=="touch"&&s.show(p)}),g.addEventListener("pointerleave",b=>{b.pointerType!=="touch"&&e.activeElement!==g&&l()}),g.addEventListener("focus",()=>s.show(p)),g.addEventListener("blur",l),g.addEventListener("click",b=>{b.stopPropagation(),s.show(p)}),s.buttons.push(g)}let u=p=>{p.composedPath().includes(n)||l()},c=()=>{clearTimeout(s.timer),document.hidden||mn(s)};return document.addEventListener("pointerdown",u),document.addEventListener("visibilitychange",c),n.addEventListener("keydown",p=>{p.key==="Escape"&&l()}),s.dispose=()=>{s.disposed=!0,clearTimeout(s.timer),document.removeEventListener("pointerdown",u),document.removeEventListener("visibilitychange",c)},l(),s}function ta(e){let{hass:t,config:n,balance:i}=e,r=(t.locale?.language||t.language||"").startsWith("fr"),a=r?["Réseau","Solaire","Batterie"]:["Grid","Solar","Battery"];if(e.bar.setAttribute("aria-label",n.name||(r?"Répartition de la consommation maison":"House energy balance")),e.empty.hidden=!!i,e.bar.hidden=!i,!i){e.tooltip.hidden=!0,e.active=null;return}for(let[o,s]of i.values.entries()){let l=zt(t,100*s/i.total,1)+" %",u=n.segments?.[o]||{},c=e.buttons[o];c.hidden=s<=0,c.style.flexGrow=String(100*s/i.total),c.style.setProperty("--seb-color",u.color||fs[o]),c.setAttribute("aria-label",(u.name||a[o])+" · "+zt(t,s,1)+" "+(n.unit||"kWh")+" · "+l),c.firstElementChild.textContent=l}e.active!==null&&e.show(e.active)}function mn(e){clearTimeout(e.timer);let{hass:t,sources:n,config:i}=e,r=i.time_zone||t.config?.time_zone||"UTC",a=Date.now(),o;try{o=Ie(a,r)}catch{o=null}let s=JSON.stringify([n?.groups,r,o,t.user?.id]),l=t.connection||t;if((e.key!==s||e.connection!==l)&&Object.assign(e,{key:s,connection:l,request:null,balance:null}),ta(e),!n||o===null||document.hidden||typeof t.callWS!="function")return;let u=tn(t,n.ids,r,a);e.request!==u&&(e.request=u,u.then(c=>{if(!(e.disposed||e.request!==u||e.key!==s)){if(Ie(Date.now(),r)!==o)return mn(e);e.balance=bs(n,c),ta(e)}})),e.timer=setTimeout(()=>mn(e),6e4-a%6e4+10)}function si(e,t,n){let i=pn.get(e);(!i||i.card.parentNode!==e)&&(li(e),i=ys(e),pn.set(e,i)),i.config=t,i.hass=n,i.sources=gs(t);let r=[...new Set([t.entity,...i.sources?.ids??[],...Object.keys(t.alert_manager?.entities||{})].filter(Boolean))],a=ae(n,t,r);i.alert.replaceChildren(...a?[a]:[]),ge(i.card,n,t,r),mn(i)}function li(e){pn.get(e)?.dispose(),pn.delete(e)}var fn=new WeakMap,ia=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function xs(e,t){if(typeof e!="string")return;if(ia.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function na(e,t,n,i,r){let a=n[i],o=xs(a,r),s=o&&e.states?.[o],l=typeof a=="string"&&ia.test(a.trim()),u=t[i+"_unit"],c,p="";if(l){let g=j(s?.state),f=g===null?null:j(g*(j(t[i+"_scale"])??1));if(f!==null){let b=t[i+"_precision"]??e.entities?.[o]?.display_precision??s.attributes?.suggested_display_precision??s.attributes?.display_precision;c=zt(e,f,b),p=String(u??s.attributes?.unit_of_measurement??"")}else{let b=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),y=(e.locale?.language||e.language||"").startsWith("fr");c=b?i==="primary"?"—":y?"Indisponible":"Unavailable":s.state}}else{let g=t[i];c=String((g&&typeof g=="object"?g.text:g)??"").trim(),c?p=String(u??""):i==="primary"&&(c="—")}return{entity:o,state:s,direct:l,value:c,unit:p}}function vs(e,t,n,i,r){let a=t.flow_entity?e.states?.[t.flow_entity]:i.direct?i.state:void 0,o=j(a?.state),s=j(t.flow_scale)??(t.flow_entity?1:j(t.primary_scale)??1),l=o===null?null:j(o*s*(t.invert_flow===!0?-1:1)),u=String(t.flow_unit??(t.flow_entity?a?.attributes?.unit_of_measurement:t.primary_unit??i.state?.attributes?.unit_of_measurement)??"").trim(),c=Math.max(0,j(t.deadband??n.deadband)??0),p=t.animate===!1||l===null||Math.abs(l)<=c?0:Math.sign(l),g=(_,k)=>j(t.animation?.[_])??j(n.animation?.[_])??k,f=Et(Math.floor(g("max_arrows",5)),1,12),b=Math.max(1,g("reference",1e4)),y=u==="kW"?1e3:u==="MW"?1e6:1,m=1+(f-1)*Math.min(1,Math.abs(l??0)*y/b),v=r===void 0||Math.abs(m-r)>.6?Math.round(m):r;return{direction:p,demand:Et(v,1,f),speed:Math.max(1,g("speed",24))}}function ci(e,t,n,i,r,a,o){let s=i?{action:"more-info"}:{action:"none"},l={tap_action:r[a+"tap_action"]??s,hold_action:r[a+"hold_action"]??s,double_tap_action:r[a+"double_tap_action"]??{action:"none"}};e.dataset.pinIndex=String(o),Q(e,t,n,i,l);let u=Object.values(l).some(c=>(c?.action??c)!=="none");return ee(e,"aria-disabled",!u),ee(e,"tabindex",(l.tap_action.action??l.tap_action)==="none"?-1:0),u}function ws(e,t,n,i){let r=n.alert_manager?.show_badge===!1?null:Ot(t,n,i),a=r?JSON.stringify([r.id,r.state,r.icon,r.color,r.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==a&&(e.badgeKey=a,e.badge?.remove(),e.badge=r&&ae(t,n,i),e.badge&&e.iconBox.append(e.badge))}function ra(e,t,n,i=t){let r=fn.get(e);(!r||r.host.parentNode!==e)&&(hn(e),r=ea(e),fn.set(e,r));let a=t.slots||{},o=f=>!!(a[f]&&a[f].enabled!==!1),s=(n.locale?.language||n.language||"").startsWith("fr"),l=o(1)||o(4),u=o(3)||o(6),c=l===u?50:l?75:25,p=Et(j(t.height)??310,280,600),g=!r.drawn||c!==r.middlePosition||p!==r.height;r.middlePosition=c,r.height=p,r.host.style.setProperty("--sf-full-height",p+"px"),ee(r.host,"data-sf-rows",1+Number(l)+Number(u)),r.canvas.style.setProperty("--sf-middle-position",c+"%"),ee(r.canvas,"aria-label",t.name||(s?"Flux":"Flows"));for(let f of un){let b=r.nodes[f],y=r.edges[f],m=a[f]||{},v=i.slots?.[f]||m,_=!o(f),k=_||[4,6].includes(f)&&!o(5);if((b.el.hidden!==_||y.hidden!==k)&&(g=!0),b.el.hidden=_,y.hidden=k,ee(y.group,"display",k?"none":"inline"),_){y.wasHidden=!0,r.updateMotion(y);continue}let C=na(n,m,v,"primary",t.entity),d=na(n,m,v,"secondary",t.entity),A=d.value+(d.unit?" "+d.unit:""),P=String(m.name??C.state?.attributes?.friendly_name??(s?"Emplacement ":"Slot ")+f),w=G(m.color,"var(--secondary-text-color, #676767)"),E=m.icon||C.state?.attributes?.icon||"mdi:flash",h=vs(n,m,t,C,y.demand),O=y.wasHidden!==k||y.direction!==h.direction||y.speed!==h.speed||y.demand!==h.demand;Object.assign(y,h,{wasHidden:k}),b.el.style.getPropertyValue("--sf-color")!==w&&(b.el.style.setProperty("--sf-color",w),y.group.style.setProperty("--sf-color",w)),(b.number.textContent!==C.value||b.unit.textContent!==(C.unit?" "+C.unit:""))&&r.fitValues(f),f===4&&b.secondary.textContent!==A&&(g=!0),Mt(b.label,P),Mt(b.number,C.value),Mt(b.unit,C.unit?" "+C.unit:""),Mt(b.secondary,A),b.secondary.title=A,ee(b.icon,"icon",E),ee(y.group,"data-direction",h.direction),O&&r.updateMotion(y);let S=[...new Set([C.entity,d.entity,m.flow_entity].filter(Boolean))];ws(b,n,t,S),ee(b.el,"aria-label",[P,C.value+(C.unit?" "+C.unit:""),A].filter(Boolean).join(" · ")),ee(b.value,"aria-label",(s?"Ouvrir les détails":"Show details")+" · "+P),ci(b.el,n,e.host,C.entity,m,"",f),ci(b.value,n,e.host,C.entity,m,"primary_",f);let M=ci(b.secondary,n,e.host,d.entity,m,"secondary_",f);b.secondary.classList.toggle("sf-detail",!!A&&M),A||ee(b.secondary,"tabindex",-1)}ge(r.host,n,t,re(i)),ee(r.junction,"display",[1,2,3,5].some(o)?"inline":"none"),g&&r.draw(),r.drawn=!0}function hn(e){fn.get(e)?.dispose(),fn.delete(e),li(e)}var Lt=new Map;function Pt(e,t){let n=JSON.stringify([e,t]);return Lt.has(n)||(Lt.size>=32&&Lt.clear(),Lt.set(n,new Intl.DateTimeFormat(e,t))),Lt.get(n)}function aa(e,t){let n=Pt("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});return Object.fromEntries(n.formatToParts(e).filter(i=>i.type!=="literal").map(i=>[i.type,Number(i.value)]))}function gn(e,t,n){return Ie(e,n,t)}var bn=(e,t)=>Pt("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}).format(e),Nt=new Map;function oa(e,t){let n=bn(e,t),i=t+";"+n;return Nt.has(i)||(Nt.size>=8&&Nt.clear(),Nt.set(i,{today:n,tomorrow:bn(gn(e,1,t),t),cutoff:gn(e,0,t),first:gn(e,-7,t),last:gn(e,366,t)})),Nt.get(i)}var Ye=e=>["true","yes","on","1"].includes(String(e).trim().toLowerCase());function _s(e){if(!Array.isArray(e))throw Error("Invalid calendar response");let t=n=>Date.parse(typeof n=="string"?n:n?.dateTime);return e.map(n=>{let i=t(n.start),r=t(n.end);return{start:i,end:r,station:String(n.summary??"").trim().toLowerCase(),seconds:Math.round((r-i)/1e3),manual:["manual run","run once"].includes(String(n.description??"").trim().toLowerCase())}}).filter(n=>Number.isFinite(n.start)&&n.end>=n.start).sort((n,i)=>n.start-i.start)}var sa=new WeakMap;function la(e,t){let n=e.connection??e,i=t.calendar||t.entity,r=t.logging_entity,a=t.logging_attribute||"logging_enabled",o=JSON.stringify([i,r,a]),s=sa.get(n);if(s||sa.set(n,s=new Map),s.has(o))return s.get(o);let l=new Set,u=new Map,c,p=0,g=!1,f=null,b,y,m=[],v={status:"loading",add(k){l.add(k),c??=setInterval(_,6e4)},remove(k){l.delete(k),!l.size&&(clearInterval(c),c=void 0,p++,s.get(o)===v&&s.delete(o))},read(k,C=Date.now()){let d=k.states?.[i];if(!d||["unavailable","unknown"].includes(d.state)){p++,g=!1,f=null,y=void 0,m=[],u.clear(),v.status=d?"unavailable":"missing";return}let A=k.config?.time_zone||"UTC",P=oa(C,A),w=Ye(k.states?.[r]?.attributes?.[a]),E=JSON.stringify([A,P.today,w]),h=C-f;if(b===E&&(g||f!==null&&h<(v.status==="error"?6e4:3e4)))return;let O=JSON.stringify([E,Object.keys(k.states).filter(z=>z===i||z.includes("opensprinkler")).sort().map(z=>[z,k.states[z]?.last_updated])]);if(v.status==="ready"&&y===O&&h<9e5)return;y=O,b=E,g=!0,f=C,v.status="loading";let S=++p,M=new URLSearchParams({start:new Date(P.first).toISOString(),end:new Date(P.last).toISOString()});Promise.resolve().then(()=>k.callApi("get","calendars/"+encodeURIComponent(i)+"?"+M)).then(z=>{S===p&&(m=_s(z),v.status="ready")}).catch(()=>{S===p&&(m=[],v.status="error")}).finally(()=>{S===p&&(g=!1,u.clear(),_())})},view(k,C,d,A){let P=[...new Set((Array.isArray(k)?k:[]).map(O=>String(O).trim().toLowerCase()).filter(Boolean))].sort(),w=oa(C,d),E=JSON.stringify([P,w.cutoff,A]);if(!u.has(E)){let O=m.filter(M=>P.includes(M.station)),S=A?O.filter(M=>M.start>=w.first&&M.end<=w.cutoff&&M.end-M.start>=6e4).reverse():[];u.size>=32&&u.clear(),u.set(E,{stationEvents:O,history:S})}let h=u.get(E);return{history:h.history,next:h.stationEvents.find(O=>O.start>=C),today:w.today,tomorrow:w.tomorrow}}};function _(){for(let k of[...l])k()}return s.set(o,v),v}function ca(e){let t=Math.floor(e/3600),n=[Math.floor(e/60)%60,e%60].map(i=>String(i).padStart(2,"0")).join(":");return t?String(t).padStart(2,"0")+":"+n:n}function di(e,t,n,i){let r=aa(e,n).year===aa(t,n).year?{}:{year:"numeric"};return Pt(i,{timeZone:n,day:"numeric",month:"short",...r}).format(e)}var Qe=new WeakMap,yn={action:"more-info"},ua=Bt+`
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
.brightness{display:grid;align-content:start;height:104px;padding:0 10px 10px;gap:2px}
.brightness .preset-main{min-height:54px;display:flex;align-items:center;gap:10px}
.brightness output{margin-inline-start:auto;font-size:var(--signature-compact-value-font-size,20px)}
.brightness input{display:block;width:100%;min-height:36px;margin:0;accent-color:var(--accent)}
.group{padding:10px;display:grid;gap:8px;container-type:inline-size}
.grid{display:grid;gap:6px;min-width:0}
.grid.lights{grid-template-columns:repeat(4,minmax(0,1fr))}
.grid.scenes{grid-template-columns:repeat(2,minmax(0,1fr))}
@container(max-width:320px){.grid.lights{grid-template-columns:repeat(3,minmax(0,1fr))}}
.grid .hue-tile{border:1px solid var(--divider-color)}
.irrigation-next .frame{min-height:54px;padding-block:4px;display:flex;align-items:center;gap:10px}
.irrigation-next .reading{margin-inline-start:auto;display:grid;text-align:end;white-space:pre;line-height:1.15}
.irrigation-empty .reading{color:var(--secondary-text-color);line-height:1.25}
.irrigation-next .reading strong{font-size:var(--signature-compact-value-font-size,20px)}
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
ha-card.weekdays .sub[aria-pressed=true]:not(.flat){background:color-mix(in srgb,var(--accent) 18%,var(--surface));color:var(--accent)}
@media(pointer:coarse){ha-card.weekdays .sub{flex-basis:44px;min-width:44px;min-height:44px}}
`;function te(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function Me(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function le(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function pi(e,t,n){t&&!n.hidden||!t&&e.hidden&&!n.hidden||n.hidden!==!t&&(n.hidden=!t,e.hidden=!t,e.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}function ui(e){e.reader?.remove(e.refresh),e.reader=void 0}function Tt(e){let t=Qe.get(e);if(t){Qe.delete(e),ui(t),t.delegated&&Ut(e);for(let n of t.routeEvents??[])window.removeEventListener(n,t.refresh);pi(e.host,!0,t)}}function pa(e,t){let n=Qe.get(e);if(n&&n.kind===t)return n;Tt(e);let i=te("style");i.textContent=ua;let r=te("ha-card","equipment "+t);return e.replaceChildren(i,r),n={kind:t,card:r,root:e},Qe.set(e,n),n}function ma(e,t,n){let i=[...new Set([...re(t),t.calendar,...[...Array.isArray(t.lights)?t.lights:[],...Array.isArray(t.scenes)?t.scenes:[]].map(a=>fi(a).entity)].filter(Boolean))];e.badge??=te("span","badge-slot",e.card);let r=ae(n,t,i);e.badge.replaceChildren(...r?[r]:[]),ge(e.card,n,t,i)}function fa(e,t,n,i){let r=Qe.get(e);if(r?.kind!==i&&(Tt(e),r={kind:i,delegated:!0,root:e},Qe.set(e,r)),r.raw!==t){r.raw=t;let a=t.sub_buttons??t.sub_button,s=(Array.isArray(a)?a:[...a?.main??[],...a?.bottom??[]]).flatMap(l=>l?.buttons??[l]).map(fi);i==="animation"&&!s.length&&t.entity?.startsWith("switch.")&&s.push({entity:t.entity,type:"switch"}),i==="animation"&&(r.animations=s.map(l=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(l.css_class)?l.css_class:null),s.forEach((l,u)=>{r.animations[u]&&(s[u]={...l,type:"switch",tap_action:l.tap_action??{action:"none"}})})),r.compact={...t,controls:"none",sub_buttons:s,show_icon:i==="weekdays"?!1:t.show_icon,show_state:i==="weekdays"?!1:t.show_state}}if(i==="animation"&&t.entity?.startsWith("light.")&&t.state==null&&!t.attribute&&(r.compact.state=ga(n,t)),Ht(e,r.compact,n),(!r.style?.isConnected||r.style.parentNode!==e)&&(r.style=te("style","",e),r.style.textContent=ua),e.querySelector("ha-card")?.classList.add(i),i==="weekdays")for(let a of e.querySelectorAll(".subs .sub[data-pin-index]")){let o=r.compact.sub_buttons[Number(a.dataset.pinIndex)-1],s=n.states?.[o?.entity??t.entity]?.state;s==="on"||s==="off"?a.setAttribute("aria-pressed",String(s==="on")):a.removeAttribute("aria-pressed")}r.animations&&r.animations.forEach((a,o)=>{if(!a)return;let s=e.querySelector('[data-pin-index="'+(o+1)+'"]');s&&(s.setAttribute("aria-checked",String(a==="hue-animation-stop")),s.disabled=a==="hue-animation-disabled")})}function ha(e,t){let n=e.available==null?!0:Ye(e.available),i=Ye(e.selected);if(e.status!=null)try{let r=typeof e.status=="string"?JSON.parse(e.status):e.status;n=Ye(r?.available),i=Ye(r?.selected)}catch{n=i=!1}return{available:n&&!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||String(e.entity).startsWith("scene.")),selected:i}}function ks(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function Ss(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function ga(e,t){let{entity:n,attribute:i}=t;if(t.state!=null)return String(t.state);if(i)return Se(e,n,i);let r=e.states?.[n],a=r?.attributes?.brightness;return!n?.startsWith("light.")||t.show_state===!0||!["on","off"].includes(r?.state)||!Number.isFinite(a)||a<=0?Se(e,n):e.formatEntityAttributeValue?.(r,"brightness")??new Intl.NumberFormat(e.locale?.language??e.language,{style:"percent",maximumFractionDigits:0}).format(Math.min(a,255)/255)}function As(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function ba(e,t,n){let i=te("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let r=t==="light"?ue("mdi:lightbulb"):null;r&&i.append(r);let a=te("span","name",i),o=t==="light"?te("span","state",i):null;return{button:i,name:a,state:o,icon:r,mode:t}}function ya(e,t,n,i){let r=i.states?.[n.entity],{available:a,selected:o}=ha(n,r),s=n.name??r?.attributes?.friendly_name??n.entity??"";Me(e.name,s),e.button.disabled=!a,e.button.setAttribute("aria-label",s);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",ks(n.palette)),e.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:yn;else{e.state.hidden=n.show_state===!1,Me(e.state,ga(i,n));let u=r?.attributes?.rgb_color;e.icon.icon=n.icon||r?.attributes?.icon||"mdi:lightbulb",e.icon.style.color=r?.state==="on"&&Array.isArray(u)&&u.length===3&&u.every(c=>Number.isFinite(c)&&c>=0&&c<=255)?"rgb("+u.join(",")+")":"",e.button.setAttribute("aria-pressed",String(r?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:yn}Q(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function xa(e,t){let n=te("div","brightness",e),i=te("button","preset-main",n),r=ue("mdi:brightness-6");i.append(r);let a=te("span","name",i),o=te("output","",i),s=te("input","",n);s.type="range",s.min="0",s.max="100",s.step="1",s.dataset.pinIndex="1";let l={wrap:n,button:i,name:a,out:o,input:s};return s.addEventListener("pointerdown",()=>{l.dragging=!0}),s.addEventListener("pointercancel",()=>{l.dragging=!1,mi(l,t,l.config,l.hass)}),s.addEventListener("input",()=>{Me(o,s.value+" %")}),s.addEventListener("change",()=>{l.dragging=!1;let u=As(l.config.entity,s.value);!s.disabled&&u&&ye(l.hass,t,l.config.entity,u,s)}),s.addEventListener("pointerup",()=>{l.dragging=!1}),s.addEventListener("blur",()=>{l.dragging=!1}),l}function mi(e,t,n,i){e.hass=i,e.config=n;let r=i.states?.[n.entity],a=Ss(r),{available:o}=ha(n,r),s=r?.attributes?.supported_color_modes;e.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(u=>u==="onoff"||u==="unknown"),e.wrap.style.setProperty("--accent",G(n.color));let l=n.name??r?.attributes?.friendly_name??n.entity??"";Me(e.name,l),e.dragging||(e.input.value=String(a??0),Me(e.out,a==null?"—":a+" %")),e.input.setAttribute("aria-label",le(i,"Luminosité","Brightness")+" · "+l),Q(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??yn})}function fi(e){return typeof e=="string"?{entity:e}:e??{}}function Cs(e,t,n){let i=e.root.host;e.group||(e.group=te("div","group",e.card),e.cells=new Map),t.entity?(e.brightness??=xa(e.group,i),e.group.prepend(e.brightness.wrap),mi(e.brightness,i,t,n)):e.brightness&&(e.brightness.wrap.remove(),e.brightness=void 0);let r=t.entity?1:0;for(let[a,o]of[["lights","light"],["scenes","scene"]]){let s=Array.isArray(t[a])?t[a].map(fi):[];e[a]||(e[a]=te("div","grid "+a,e.group));let l=e[a];l.hidden=!s.length,s.forEach((u,c)=>{let p=a+c,g=e.cells.get(p);g?g.button.dataset.pinIndex=String(++r):(g=ba(l,o,++r),e.cells.set(p,g)),g.button.hidden=!we(n,u.visibility,u.entity),ya(g,i,u,n)});for(let[u,c]of e.cells)u.startsWith(a)&&Number(u.slice(a.length))>=s.length&&(c.button.remove(),e.cells.delete(u))}}function va(e,t,n){let i=t.mode||"light";if(i==="animation"){fa(e,t,n,"animation");return}let r=pa(e,"hue-"+i),a=e.host;i==="brightness"?(r.control??=xa(r.card,a),mi(r.control,a,t,n)):i==="popup"?Cs(r,t,n):(r.tile??=ba(r.card,i==="scene"?"scene":"light"),ya(r.tile,a,t,n)),ma(r,t,n)}function Es(e,t){let n=e.root.host;return!t.popup||n.editMode||n.preview?!0:window.location.hash===t.popup}function zs(e,t){if(!!t.popup==!!e.routeEvents)return;let n=["hashchange","popstate","location-changed"];if(t.popup){for(let i of n)window.addEventListener(i,e.refresh);e.routeEvents=n}else{for(let i of e.routeEvents)window.removeEventListener(i,e.refresh);e.routeEvents=void 0}}function da(e,t,n){return Pt(n,{timeZone:t,hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(e)}function Ms(e,t,n,i,r){let a=Date.now(),o=i.config?.time_zone||"UTC",s=i.language??i.locale?.language??"fr",l=Ye(i.states?.[n.logging_entity]?.attributes?.[n.logging_attribute||"logging_enabled"]),{next:u,history:c,today:p,tomorrow:g}=r.view(n.stations,a,o,l),f=r.status,b=f==="ready";if(t==="history"){if(e.data!==c||e.locale!==s||e.tz!==o){e.table??=te("table","table-card",e.card),e.table.setAttribute("aria-label",le(i,"Historique des arrosages","Irrigation history"));let y=te("tbody");for(let m of c){let v=te("tr","",y);for(let _ of[di(m.start,a,o,s),da(m.start,o,s),m.manual?le(i,"Manuel / commande HA","Manual / HA command"):le(i,"Programme automatique","Scheduled program"),ca(m.seconds)])Me(te("td","",v),_)}e.table.replaceChildren(y),e.data=c,e.locale=s,e.tz=o}}else{e.button||(e.button=te("button","preset-main frame",e.card),t==="next"&&(e.icon=ue("mdi:calendar-clock"),e.button.append(e.icon)),e.title=te("span","name",e.button),e.reading=te("span","reading",e.button),e.sub=te("span","state",e.reading),e.value=te("strong","",e.reading));let y=n.calendar||n.entity;if(Q(e.button,i,e.root.host,y,{...n,tap_action:n.tap_action??(y?yn:{action:"none"})}),t==="next"){Me(e.title,le(i,"Prochain arrosage prévu","Next irrigation"));let m=b&&u?bn(u.start,o):null;Me(e.sub,m===null?"":m===p?le(i,"Aujourd’hui","Today"):m===g?le(i,"Demain","Tomorrow"):di(u.start,a,o,s)),Me(e.value,b?u?da(u.start,o,s):le(i,"Aucun prévu","None scheduled"):f==="loading"?le(i,"Chargement…","Loading…"):le(i,"Indisponible","Unavailable"))}else{let m=b?l?le(i,"Aucun arrosage sur les 7 derniers jours","No irrigation in the last 7 days"):le(i,"Journalisation désactivée","Logging disabled"):f==="loading"?le(i,"Chargement de l’historique…","Loading history…"):f==="missing"?le(i,"Calendrier introuvable","Calendar not found"):le(i,"Calendrier indisponible","Calendar unavailable"),v=b?l?le(i,"Les commandes manuelles apparaissent le lendemain","Manual commands appear the following day"):le(i,"Activer les logs dans OpenSprinkler","Enable logging in OpenSprinkler"):f==="loading"?le(i,"Lecture du calendrier","Reading calendar"):f==="missing"?y:le(i,"Historique temporairement indisponible","History temporarily unavailable");Me(e.title,m),Me(e.sub,v),Me(e.value,"")}}pi(e.root.host,t==="history"?b&&!!c.length:t==="empty"?!b||!c.length:!0,e),ma(e,n,i)}function hi(e,t,n){let i=t.role||"next";if(i==="weekdays"){fa(e,t,n,"weekdays");return}let r=pa(e,"irrigation-"+i);if(r.hass=n,r.config=t,r.refresh??=()=>{e.host.isConnected&&Qe.get(e)===r&&hi(e,r.config,e.host.hass??r.hass)},zs(r,t),!Es(r,t)){ui(r),pi(e.host,!1,r);return}let a=la(n,t);r.reader!==a&&(ui(r),r.reader=a,a.add(r.refresh)),r.reader.read(n),Ms(r,i,t,n,r.reader)}var wa=Symbol("signature-reaction-dispatched"),gi=Symbol("signature-reaction-is-current"),_a=e=>/\{[\{%#]/.test(e);function ka(e,t,n,i,r){let a=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),u=new Set,c=[],p=[],g=new Map,f=new Set,b=x=>{let N=Number(x);return Number.isFinite(N)&&N>0?Math.min(N,86400)*1e3:0},y=()=>a.location.pathname+a.location.search+a.location.hash,m=x=>x===!0||x===1||["true","on","yes","1"].includes(String(x).trim().toLowerCase()),v=x=>typeof x=="string"?x.trim()||null:Number.isFinite(x)?x:null,_=(x,N)=>!N||Object.entries(N).every(([D,V])=>V&&typeof V=="object"&&!Array.isArray(V)?_(x?.[D],V):JSON.stringify(x?.[D])===JSON.stringify(V)),k={capture:!0,passive:!0},C=!1,d,A=o.now(),P=!1,w,E,h=!1,O=x=>{let N=x.host,D=N.hass??x.hass,V=N._config??x.config;return N.isConnected&&!N.editMode&&!N.preview&&D?.connection===e&&D?.user?.id===t&&!!D?.user?.is_admin===x.admin&&V?.reactions===x.options},S=()=>{if(E&&O(E))return E;E=void 0;for(let x of u)if(O(x)){E=x;break}return E},M=()=>!C&&!P&&e.connected!==!1&&!!S(),z=(x,N)=>{x.warning!==N&&(x.warning=N,i.console.warn("Signature Reactions [règle "+x.number+"]: "+N))},R=x=>{if(x)try{Promise.resolve(x()).catch(()=>{})}catch{}},U=x=>{l(x.delayTimer),x.delayTimer=void 0,x.generation++;for(let N of[...f])N.entry===x&&N.cancel()},ce=(x,N,D)=>{let V=g.get(x);V||(V={active:!0,callbacks:new Set([D])},g.set(x,V),Promise.resolve(e.subscribeMessage(ie=>{if(V.active&&!C)for(let Ae of V.callbacks)Ae(ie)},N)).then(ie=>{V.active?V.unsubscribe=ie:R(ie)}).catch(()=>{if(!(!V.active||C))for(let ie of c)ie.subscription===x&&z(ie,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),V.callbacks.add(D)},K=x=>{x.defaultPrevented||x.detail?.[wa]?.()},W=(x,N,D)=>{let V=S();if(!M()||!V||!x?.action||x.action==="none"||x.action==="navigate"&&!B(x.navigation_path))return;let ie={action:"tap",config:{entity:V.config.entity,tap_action:x}},Ae=y();ie[gi]=()=>M()&&O(V)&&y()===Ae&&(!D||D()),N&&(ie[wa]=N),V.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:ie}))},$=x=>typeof x=="string"?_a(x):x&&typeof x=="object"&&Object.values(x).some($),Z=async(x,N,D,V)=>{if(!V)return N;let ie=!1,Ae=x.data,qe=async Ce=>Array.isArray(Ce)?Promise.all(Ce.map(qe)):Ce&&typeof Ce=="object"?Object.fromEntries(await Promise.all(Object.entries(Ce).map(async([Be,de])=>[Be,await qe(de)]))):typeof Ce!="string"||!_a(Ce)?Ce:new Promise(Be=>{let de={active:!0,entry:x};f.add(de);let ht=Oe=>{de.active&&(de.active=!1,l(de.timer),f.delete(de),R(de.unsubscribe),Be(Oe))};de.cancel=()=>{ie=!0,ht(void 0)},de.timer=s(de.cancel,1e4),Promise.resolve(e.subscribeMessage(Oe=>{Oe?.error||!M()||D!==x.generation?de.cancel():ht(Oe?.result)},{type:"render_template",template:Ce,variables:{event:{data:Ae},user_id:t},report_errors:!0})).then(Oe=>{de.active?de.unsubscribe=Oe:R(Oe)}).catch(de.cancel)}),ft=await qe(N);return ie?(M()&&D===x.generation&&z(x,"paramètre Jinja invalide ou indisponible ; action annulée."),null):ft},pe=()=>{w&&(l(w.timer),w=null)},L=()=>{for(let x of p)w&&(l(x.idleTimer),x.idleTimer=void 0),!x.idleTimer&&!x.idleFired&&!w&&!C&&(x.idleTimer=s(()=>{if(x.idleTimer=void 0,o.now()<A+x.idleAfter){L();return}M()&&(x.idleFired=!0,h=!0,Y(x,{}))},Math.max(0,A+x.idleAfter-o.now())))},q=()=>{let x=w;if(!(!x||!M())){if(pe(),!x.expected||y()===x.expected){let N=x.entry.generation;W(x.action,void 0,()=>x.entry.generation===N)}A=o.now(),L()}},B=x=>{if(typeof x!="string"||!x||!/^(\/|\?|#)/.test(x)||x.startsWith("//"))return null;try{let N=new URL(x,a.location.href);return N.origin===a.location.origin?N.pathname+N.search+N.hash:null}catch{return null}},J=async x=>{if(!M())return;let{rule:N}=x,D=x.generation,V=await Z(x,N.action,D,x.actionTemplate),ie=x.returnAfter||N.return_on_false,Ae=ie&&(N.return_mode==="action"||!!N.return_action),qe=Ae?await Z(x,N.return_action,D,x.returnTemplate):null;if(!M()||D!==x.generation||!V||Ae&&!qe)return;let ft=V.action==="navigate"?B(V.navigation_path):null;if(V.action==="navigate"&&!ft){z(x,"destination interne invalide.");return}let Ce=ie?w?.entry===x?w.origin:y():void 0,Be=x.returnAfter,de=()=>D===x.generation;if(!ie){W(V,void 0,de),A=o.now(),L();return}let ht=!1;W(V,()=>{if(ht||!M()||D!==x.generation)return;if(ht=!0,!ft&&!Ae){z(x,"le retour précédent nécessite une action de navigation.");return}let Oe=Ae?qe:{action:"navigate",navigation_path:Ce,navigation_replace:!0};pe(),w={entry:x,origin:Ce,expected:ft,action:Oe,deadline:Be?o.now()+Be:0},Be&&(w.timer=s(q,Be)),A=o.now(),L()},de)},Y=(x,N)=>{if(!M())return;U(x),x.data=N;let D=x.generation,V=x.delay;V?x.delayTimer=s(()=>{x.generation===D&&J(x)},V):J(x)},ve=(x,N)=>{if(N?.error){U(x),x.seeded=!1,x.initial=!1,z(x,"template invalide ; aucune action exécutée.");return}let D=x.onChange?v(N?.result):m(N?.result),V=D!==null&&D!==!1,ie=x.value,Ae=x.seeded,qe=x.initial!==!1;x.initial=!1,(V||!x.onChange)&&(x.value=D),x.seeded=!0,M()&&(V&&(Ae?D!==ie:qe&&x.rule.fire_on_load===!0)&&Y(x,{}),V||(U(x),x.rule.return_on_false&&w?.entry===x&&q()))},he=()=>{M()&&w?.expected&&y()!==w.expected&&(pe(),A=o.now(),L())},_e=x=>{if(!(x.isTrusted===!1||!M())&&(A=o.now(),h)){h=!1;for(let N of p)N.idleFired=!1;L()}},Le=()=>{P=!0;for(let x of c)x.seeded=!1,x.initial=!1,U(x)},mt=()=>{P=!1;for(let x of c)x.seeded=!1;w?.deadline&&(l(w.timer),w.timer=s(q,Math.max(0,w.deadline-o.now()))),A=o.now(),L()},et=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],Re={add(x){l(d),u.add(x),Ke&&x.host.addEventListener("hass-action",K),w?.deadline&&w.deadline<=o.now()&&(l(w.timer),w.timer=s(q,0)),w||L()},remove(x,N){u.delete(x),Ke&&x.host.removeEventListener("hass-action",K),E===x&&(E=void 0),u.size||(l(d),N?Re.dispose():d=s(()=>Re.dispose(),2e4))},dispose(){if(!C){C=!0,l(d),pe();for(let x of c)U(x),l(x.idleTimer);for(let x of g.values())x.active=!1,R(x.unsubscribe);for(let x of[...f])x.cancel();if(p.length)for(let x of et)a.removeEventListener(x,_e,k);Ke&&(a.removeEventListener("location-changed",he),a.removeEventListener("popstate",he),a.removeEventListener("hashchange",he)),e.removeEventListener?.("disconnected",Le),e.removeEventListener?.("ready",mt);for(let x of u)x.host.removeEventListener("hass-action",K);u.clear(),E=void 0,r()}}};for(let x of n){let N=x.trigger==="idle"?b(x.seconds):0,D={rule:x,number:c.length+1,generation:0,seeded:!1,onChange:x.on_change===!0,delay:b(x.delay),returnAfter:b(x.return_after),idleAfter:N,actionTemplate:$(x.action),returnTemplate:$(x.return_action)};c.push(D),x.trigger==="idle"&&p.push(D)}let Ke=c.some(x=>x.returnAfter||x.rule.return_on_false),Je=!1;if(Re.start=x=>{if(!(C||Je)){if(x.hass.user?.id!==t){Re.dispose();return}Je=!0;for(let N of c)if(N.rule.trigger!=="idle"){if(N.rule.trigger==="template"){if(typeof N.rule.template!="string"||!N.rule.template.trim())continue;N.subscription="template:"+N.rule.template,ce(N.subscription,{type:"render_template",template:N.rule.template,variables:{user_id:t},report_errors:!0},D=>ve(N,D));continue}x.hass.user?.is_admin&&(N.subscription="event:"+N.rule.event_type,ce(N.subscription,{type:"subscribe_events",event_type:N.rule.event_type},D=>{M()&&S()?.hass.user?.is_admin&&_(D?.data,N.rule.event_data)&&Y(N,D.data||{})}))}}},p.length)for(let x of et)a.addEventListener(x,_e,k);return Ke&&(a.addEventListener("location-changed",he),a.addEventListener("popstate",he),a.addEventListener("hashchange",he)),e.addEventListener?.("disconnected",Le),e.addEventListener?.("ready",mt),Re}var Sa=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:r=()=>{}})=>{let a=t.startsWith("fr"),o=a?"Code requis":"PIN required",s=a?"Code PIN":"PIN",l=a?"Valider":"Confirm",u=a?"Afficher le code":"Show PIN",c=document.createElement("dialog");c.className="signature-pin-dialog",c.setAttribute("aria-label",o),c.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(S=>'<button type="button" data-digit="'+S+'">'+S+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let p=c.querySelector("form"),g=c.querySelector("input"),f=c.querySelector(".signature-pin-error"),b=c.querySelector("[data-reveal]"),y=c.querySelector("[data-clear]"),m=[...c.querySelectorAll("[data-digit]")],v=c.querySelector('button[type="submit"]');c.querySelector("h2").textContent=o,g.setAttribute("aria-label",s),g.placeholder=s,c.querySelector("[data-close]").setAttribute("aria-label",a?"Annuler":"Cancel"),y.setAttribute("aria-label",a?"Effacer le code":"Clear PIN"),b.setAttribute("aria-label",u),v.setAttribute("aria-label",l),g.inputMode="none",g.readOnly=!0;let _=!1,k=!1,C=!1,d=()=>/^[0-9]+$/.test(g.value),A=()=>{g.disabled=b.disabled=_||k,m.forEach(S=>{S.disabled=_||k}),y.disabled=_||k||!g.value,v.disabled=_||k||!d()},P=()=>{g.type="password",b.setAttribute("aria-pressed","false"),b.setAttribute("aria-label",u)},w=()=>{C||(C=!0,g.value="",P(),c.open&&c.close(),c.remove(),r())},E=S=>{!_&&!k&&!C&&(g.value+=S,A(),g.focus())};m.forEach(S=>S.addEventListener("click",()=>E(S.dataset.digit))),y.addEventListener("click",()=>{g.value="",A(),g.focus()}),g.addEventListener("input",A),b.addEventListener("click",()=>{let S=g.type==="password";g.type=S?"text":"password",b.setAttribute("aria-pressed",String(S)),b.setAttribute("aria-label",S?a?"Masquer le code":"Hide PIN":u),g.focus()}),c.addEventListener("keydown",S=>{if(S.key==="Escape"){S.preventDefault(),S.stopPropagation(),w();return}_||k||S.ctrlKey||S.metaKey||S.altKey||(/^[0-9]$/.test(S.key)?(S.preventDefault(),E(S.key)):["Backspace","Delete"].includes(S.key)?(S.preventDefault(),g.value=S.key==="Delete"?"":g.value.slice(0,-1),A()):S.key==="Enter"&&S.target===g&&(S.preventDefault(),v.disabled||p.requestSubmit()))}),c.querySelector("[data-close]").addEventListener("click",w);let h=S=>{let{left:M,right:z,top:R,bottom:U}=c.getBoundingClientRect();return S.target===c&&(S.clientX<M||S.clientX>z||S.clientY<R||S.clientY>U)},O=!1;c.addEventListener("pointerdown",S=>{O=h(S)}),c.addEventListener("pointercancel",()=>{O=!1}),c.addEventListener("click",S=>{let M=O&&h(S);O=!1,M&&(S.preventDefault(),S.stopPropagation(),w())}),c.addEventListener("cancel",S=>{S.preventDefault(),w()}),c.addEventListener("close",w),p.addEventListener("submit",async S=>{if(S.preventDefault(),C||_||k||!d()||!p.reportValidity())return;if(!n()){g.value="",f.textContent=a?"Cette commande n’est plus disponible.":"This control is no longer available.",f.hidden=!1,k=!0,A();return}_=!0,f.hidden=!0;let M=g.value;g.value="",P(),A();try{let z=await i(M);if(C)return;z?(f.textContent=z,f.hidden=!1):w()}catch{if(C)return;f.textContent=a?"La commande a échoué. Réessayez.":"Action failed. Try again.",f.hidden=!1}finally{_=!1,C||(A(),g.focus())}}),A(),e.append(c);try{c.showModal(),g.focus()}catch{w()}return{dialog:c,dismiss:w}},bi=`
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
`;var jt=new WeakMap,Aa=["hass-action","hass-more-info"];function Ca(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function yi(e,t){let n=0,i=!0;for(let r=t;r;r=r.parentNode??r.host)if(!n&&r.dataset?.pinIndex&&(n=Number(r.dataset.pinIndex)||0),(r.hidden||r.disabled||r.getAttribute?.("aria-disabled")==="true")&&(i=!1),r===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var Ls=[...new Set([...bi.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function Ns(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let a of Ls)t.style.setProperty(a,n.getPropertyValue(a));let i=t.attachShadow({mode:"open"}),r=document.createElement("style");return r.textContent=bi,i.append(r),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function Ps(e,t,n,i){let{host:r,options:a,user:o}=e,{index:s,available:l}=yi(r,t);if(!l)return;if(!Ca(a,o,s))return n();if(e.pending){if(!e.pending.current||e.pending.current())return;e.pending.dismiss()}let{root:u,wrapper:c}=Ns(r),p=e.hass.language||e.hass.locale?.language||"en",g=p.startsWith("fr"),f=a.code_hash??(/^[0-9]+$/.test(String(a.code??""))?rt(String(a.code)):null),b={};return e.pending=b,new Promise((y,m)=>{let v=()=>{let C=yi(r,t);return jt.get(r)===e&&e.pending===b&&C.available&&C.index===s&&(!i||i())&&(!r.hass||r.hass.user?.id===o&&r.hass.connection===e.connection)};b.current=v;let k=Sa({root:u,lang:p,available:v,onDismiss:()=>{e.pending===b&&(e.pending=void 0),c.remove(),y()},onSubmit:C=>{if(typeof f!="string"||!/^[a-f0-9]{64}$/i.test(f))return g?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(rt(C)!==f.toLowerCase())return g?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!v())return g?"Commande expirée.":"Action expired.";try{y(n())}catch(d){m(d)}}});b.dismiss=k.dismiss})}function xi(e){let t=jt.get(e);if(t){jt.delete(e),t.pending?.dismiss();for(let n of Aa)e.removeEventListener(n,t.intercept,!0)}}function Ea(e,t,n){let i=t.pin??t.signature_pin,r=jt.get(e);if(r&&r.config===t&&r.user===n.user?.id&&r.connection===n.connection){r.hass=n;return}if(xi(e),!i||i.enabled===!1)return;let a=new WeakSet,o={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(a.delete(s))return;let l=s.composedPath()[0],{index:u}=yi(e,l);if(!Ca(i,o.user,u))return;s.preventDefault(),s.stopImmediatePropagation();let c=structuredClone(s.detail);if(c&&typeof c=="object")for(let p of Object.getOwnPropertySymbols(s.detail))c[p]=s.detail[p];Ps(o,l,()=>{let p=new CustomEvent(s.type,{detail:c,bubbles:!0,composed:!0,cancelable:!0});a.add(p),l.dispatchEvent(p)},c?.[gi])},jt.set(e,o);for(let s of Aa)e.addEventListener(s,o.intercept,!0)}var xn=new WeakMap,za=new WeakMap,Ma=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function vi(e){return Array.isArray(e)?e.map(vi):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,vi(e[t])])):e}function Ts(e,t,n){let i=new Map;for(let r of Array.isArray(e.rules)?e.rules:[]){if(!r||r.enabled===!1||!Ma(r.users,t)||r.trigger==="event"&&(!n||typeof r.event_type!="string"||!r.event_type.trim())||!["event","template","idle"].includes(r.trigger)||!r.action?.action||r.trigger==="template"&&(typeof r.template!="string"||!r.template.trim())||r.trigger==="idle"&&!(Number(r.seconds)>0&&Number.isFinite(Number(r.seconds))))continue;let{id:a,name:o,users:s,enabled:l,...u}=r;u.return_mode==="previous"&&delete u.return_action,(u.return_mode==="previous"||u.return_action)&&delete u.return_mode;let c=JSON.stringify(vi(u));i.has(c)||i.set(c,u)}return i}function wi(e,t){let n=xn.get(e);n&&(xn.delete(e),n.session?.remove(n,t))}function La(e){wi(e,!1)}function Na(e,t,n){let i=t?.reactions,r=n?.user?.id,a=!!n?.user?.is_admin,o=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!r||!o||!Ma(i.users,r)){wi(e,!0);return}let s=xn.get(e);if(s&&s.connection===o&&s.user===r&&s.admin===a&&s.options===i){s.config=t,s.hass=n;return}let l=Ts(i,r,a),u=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===r&&s.admin===a&&s.signature===u){Object.assign(s,{config:t,options:i,hass:n});return}wi(e,!0);let c={host:e,hass:n,config:t,options:i,user:r,admin:a,connection:o,signature:u};if(xn.set(e,c),!l.size)return;let p=za.get(o);p||za.set(o,p=new Map);let g=JSON.stringify([r,u]),f=p.get(g);if(!f){let b=e.ownerDocument?.defaultView||window;f=ka(o,r,[...l.values()],b,()=>{p.get(g)===f&&p.delete(g)}),p.set(g,f)}c.session=f,f.add(c),f.start(c)}var js={compact:Ht,square:Pi,activities:jn,room:Vr,panel:Hr,header:Er,navigation:zr,weather:Kr,wind_rose:Xr,flow:ra,energy_balance:si,hue:va,irrigation:hi},Is={compact:Ut,activities:Bi,room:an,panel:an,header:Qt,navigation:Qt,weather:$r,wind_rose:Gr,flow:hn,energy_balance:hn,hue:Tt,irrigation:Tt},Os=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Fs(e){let t=["header","navigation"].includes(e.layout)?Qn(e):void 0,n=new Set([...re(e),...It(e,t)]),i=new Set,r=!1;function a(o){if(!(!o||typeof o!="object")){o.condition==="location"&&(r=!0),o.condition==="screen"&&typeof o.media_query=="string"&&i.add(o.media_query);for(let[s,l]of Object.entries(o))["pin","reactions","signature_pin","signature_reactions"].includes(s)||(Os(l)?n.add(l):typeof l=="object"&&a(l))}}return a(e),{ids:[...n],queries:i,location:r}}var _i=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static getConfigElement(){return document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){let r=[...n,...i,...Object.keys(t?.states??{})],a=r.find(o=>o.startsWith("sensor."))??r[0];return a?{layout:"compact",entity:a}:{layout:"activities",items:[]}}setConfig(t){Ui(t),this._stop();let n=Fn(t);n!==this._layout&&this.shadowRoot.replaceChildren(),this._config=t,this._layout=n,this._fields=Di(t),this._watch=Fs(t),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){return{square:2,room:2,panel:3,wind_rose:4,flow:5}[this._layout]??1}getGridOptions(){return $i(this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),La(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],Is[this._layout]?.(this.shadowRoot),xi(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this._last,i=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r&&(this._stop(),this._connection=t.connection,this._templates=Vi(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()}),this._templateChanged=!0,this._layout!=="activities"))for(let a of this._watch.queries){let o=matchMedia(a),s=()=>{this._dirty=!0,this._schedule()};o.addEventListener("change",s),this._listeners.push(()=>o.removeEventListener("change",s))}Ea(this,this._config,t),Na(this,this._config,t),!(!r&&!i&&n&&t.connection===n.connection&&t.language===n.language&&t.locale===n.locale&&t.themes===n.themes&&t.user===n.user&&t.entities===n.entities&&t.config===n.config&&t.localize===n.localize&&(!this._watch.location||t.states===n.states)&&this._watch.ids.every(a=>t.states[a]===n.states[a]))&&(this._templateChanged&&(this._templateChanged=!1,this._renderConfig=this._fields.length?structuredClone(this._templates.config):this._config,this._fields.length&&Cn(this._config,this._renderConfig)),this._last=t,js[this._layout](this.shadowRoot,this._renderConfig,t,this._config))}};customElements.get("signature-card")||customElements.define("signature-card",_i);var Pa=window.customCards??=[];Pa.some(e=>e.type==="signature-card")||Pa.push({type:"signature-card",name:"Signature",description:"Tiles, activities, dashboard navigation, weather and energy flows.",preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards"});
