/*! Signature Cards v1.1.0 | GPL-3.0-only */
var xi={blue:"#2196f3","light-blue":"#03a9f4",indigo:"#7986cb",amber:"#ffc107",orange:"#ff9800",green:"#4caf50",red:"#f44336",grey:"#9e9e9e",teal:"#009688",purple:"#9c27b0",cyan:"#00bcd4",pink:"#e91e63",yellow:"#ffeb3b"};function Z(e,t="var(--blue-color, #2196f3)"){if(typeof e!="string"||!e.trim())return t;let n=e.trim(),i=n.toLowerCase();return Object.hasOwn(xi,i)?`var(--${i}-color, ${xi[i]})`:globalThis.CSS?.supports("color",n)?n:t}function T(e){if(typeof e!="number"&&(typeof e!="string"||!e.trim()))return null;let t=Number(e);return Number.isFinite(t)?t:null}function Aa(e){if(typeof e!="string")return null;let t=e.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];if(t)return t.length===3&&(t=Array.from(t,r=>r+r).join("")),t.match(/../g).map(r=>Number.parseInt(r,16));let n=e.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);if(!n)return null;let i=n.slice(1).map(Number);return i.every(r=>r<=255)?i.map(Math.round):null}function Ca(e,t){if(e?.enabled===!1||!Array.isArray(e?.values))return null;let n=[];for(let o of e.values){let s=T(o?.value),l=Aa(o?.color);s!==null&&l&&n.push({at:s,rgb:l})}if(!n.length)return null;n.sort((o,s)=>o.at-s.at);let i=T(t);if(i===null)return"var(--secondary-text-color, #888)";let r=o=>`rgb(${o.join(", ")})`,a=n[0];for(let o of n.slice(1)){if(i<=o.at){if(e.transition==="hard"||i<=a.at)return r(a.rgb);let s=(i-a.at)/(o.at-a.at);return r(a.rgb.map((l,d)=>Math.round(l+s*(o.rgb[d]-l))))}a=o}return r(a.rgb)}function ke(e,t,n,i){let r=n.states?.[i],a=t.color_thresholds,o=n.states?.[a?.entity||i],s=a?.attribute?o?.attributes?.[a.attribute]:o?.state,l=Ca(a,s),d=Z(t.color),c=l||Z(t.background||t.color);e.style.color=l||Z(t.icon_color,d),e.style.backgroundColor=l&&a.background===!1||t.show_background===!1?"transparent":`color-mix(in srgb, ${c} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;let p=!r||["unknown","unavailable"].includes(r.state),f=T(t.icon_opacity);i&&p&&(f=T(t.icon_opacity_unavailable)??f),e.style.opacity=f===null?"":String(Math.max(0,Math.min(1,f)));let h=Z(t.icon_border_color,"");e.style.boxShadow=h?`inset 0 0 0 2px ${h}`:""}var Ea=/^[a-z0-9_]+\.[a-z0-9_]+$/,za=/^(entity|entity_id|entities|entity_ids|primary|secondary|items|sub_buttons)$|_entity$/,Ma={active:"sensor.alert_manager_main_active",pending:"sensor.alert_manager_main_pending"},Na={active:"mdi:exclamation",pending:"mdi:clock-outline"},La={active:"var(--red-color, #f44336)",pending:"var(--orange-color, #ff9800)"},_n="var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)))",kn=new WeakMap,vi=new WeakMap,vn=new WeakMap;function An(e){return typeof e=="string"&&Ea.test(e)}function ie(e){if(!e||typeof e!="object")return[];let t=kn.get(e);if(t)return t;let n=new Set;function i(a){An(a)&&n.add(a)}function r(a,o){if(typeof a=="string"){if(za.test(o)&&i(a),/\{[\{%]|\$\{/.test(a)){for(let s of a.matchAll(/['"]([a-z0-9_]+\.[a-z0-9_]+)['"]/g))i(s[1]);for(let s of a.matchAll(/\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g))i(s[1])}}else if(Array.isArray(a))for(let s of a)r(s,o);else if(a&&typeof a=="object")for(let[s,l]of Object.entries(a))if(s==="alert_manager")for(let d of Object.keys(l?.entities||{}))i(d);else["cards","card","pin","signature_pin","reactions","signature_reactions"].includes(s)||r(l,s)}return i(e.entity),r(e,""),t=Object.freeze([...n]),kn.set(e,t),t}function Sn(e,t){let n=e?.sensors?.[t];return An(n)?n:Ma[t]}function ut(e,t){if(t===void 0)return e;if(!t||typeof t!="object")return t;let n={...e,...t};for(let i of["sensors","colors","icons","entities"])e?.[i]&&t[i]&&(n[i]={...e[i],...t[i]});return n}function jt(e){let t=e?.alert_manager,n=e?.layout==="activities"&&Array.isArray(e.items)?e.items.map(r=>ut(t,r?.alert_manager)):[t],i=new Set;for(let r of n)r!==!1&&(i.add(Sn(r,"active")),i.add(Sn(r,"pending")));return[...i]}var wi={records:new Map,truncated:!1};function Pa(e,t,n){let i=t.states?.[n],r=e.get(n);if(!i)return e.delete(n),wi;if(r?.source===i)return r.index;let a=Number(i.state);if(!Number.isInteger(a)||a<=0)return e.delete(n),wi;let o=i.attributes?.alerts_revision;if(o!=null&&r?.revision===o&&r.count===a&&r.source.last_changed===i.last_changed)return r.source=i,r.index;let s=new Map,l=i.attributes?.alerts;if(Array.isArray(l))for(let p of l){if(typeof p?.id!="string"||!An(p.entity_id))continue;let[f,h]=p.id.split(":");if(!f||!h)continue;let b=f==="rule"?null:f,y={id:p.id,pack:b,rule:b?null:h},m=s.get(p.entity_id);m?m.push(y):s.set(p.entity_id,[y])}let d=Number(i.attributes?.alerts_omitted)>0,c={records:s,truncated:d};return e.set(n,{source:i,revision:o,count:a,index:c}),c}function wn(e,t){return e!=null&&Object.hasOwn(e,t)?e[t]:void 0}function ja(e,t,n,i){let r=wn(n?.entities,t);if(r?.exclude===!0)return null;let a=null;for(let l of e){if(Array.isArray(r?.exclude)&&r.exclude.includes(l.pack??l.rule))continue;let d,c;if(l.pack){if(!Object.hasOwn(n?.packs||{},l.pack)&&!Object.hasOwn(r?.packs||{},l.pack))continue;d=wn(n?.packs,l.pack),c=wn(r?.packs,l.pack)}let p=[c,r,d,n];i==="pending"&&p.find(f=>f?.ignore_pending!=null)?.ignore_pending===!0||(!a||l.id<a.record.id)&&(a={record:l,policies:p})}if(!a)return null;let o=La[i],s=Na[i];for(let l of a.policies.reverse()){o=Z(l?.colors?.[i],o);let d=l?.icons?.[i];typeof d=="string"&&/^[a-z][a-z0-9_-]*:[a-z0-9_-]+$/i.test(d)&&(s=d)}return{id:a.record.id,entity:t,state:i,icon:s,color:o}}function Tt(e,t,n=ie(t)){let i=t?.alert_manager;if(i===!1||!n.length||!e)return null;let r=e.connection||e,a=vi.get(r);a||vi.set(r,a=new Map);let o=!1;for(let s of["active","pending"]){let l=Pa(a,e,Sn(i,s));o||=l.truncated;for(let d of n){let c=l.records.get(d);if(!c)continue;let p=ja(c,d,i,s);if(p)return{...p,truncated:o}}}return null}function re(e,t,n){if(t?.alert_manager?.show_badge===!1)return null;let i=Tt(e,t,n);if(!i)return null;let r=(e.locale?.language||e.language||"").toLowerCase().startsWith("fr"),a=i.state==="active"?r?"Alerte active":"Active alert":r?"Alerte en attente":"Pending alert",o=document.createElement("span");o.className="signature-alert-badge",o.setAttribute("data-am-state",i.state),o.setAttribute("role","img"),o.setAttribute("aria-label",a),o.title=i.truncated?a+(r?" · Liste des alertes partielle":" · Partial alert list"):a,o.style.cssText="position:absolute;top:-3px;right:-3px;width:16px;height:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid currentColor;border-radius:50%;pointer-events:none;z-index:2",o.style.background=`var(--signature-alert-badge-background, ${_n})`,o.style.boxShadow=`0 0 0 2px ${_n}`,o.style.color=t?.alert_manager?.color_badge===!1?"var(--signature-alert-badge-neutral-color, var(--primary-text-color, #000))":i.color;let s=document.createElement("ha-icon");return s.setAttribute("icon",i.icon),s.setAttribute("aria-hidden","true"),s.style.cssText="--mdc-icon-size:12px;width:12px;height:12px;display:flex;color:inherit",o.append(s),o}function ge(e,t,n,i){let r=n?.alert_manager?.color_card===!0?Tt(t,n,i):null,a=vn.get(e);if(!r){a&&e.style.backgroundColor===a.applied&&(e.style.backgroundColor=a.original),vn.delete(e);return}let o=a&&e.style.backgroundColor===a.applied?a.original:e.style.backgroundColor;e.style.backgroundColor=`color-mix(in srgb, ${r.color} 16%, ${_n})`,vn.set(e,{original:o,applied:e.style.backgroundColor})}function Cn(e,t){!e||!t||typeof e!="object"||typeof t!="object"||(kn.set(t,Object.freeze([...new Set([...ie(e),...ie(t)])])),Array.isArray(e.items)&&e.items.forEach((n,i)=>Cn(n,t.items?.[i])))}function Ae(e,t,n){let i=e?.states?.[t];if(!i)return"—";if(n){let r=i.attributes[n];return r==null?"—":e.formatEntityAttributeValue?.(i,n)??String(r)}return typeof e.formatEntityState=="function"?e.formatEntityState(i):[i.state,i.attributes.unit_of_measurement].filter(r=>r!=null&&r!=="").join(" ")}function de(e){let t=document.createElement("ha-icon");return t.icon=e,t.setAttribute("aria-hidden","true"),t}function It(e){if(typeof e!="string"||!e.trim()||/[\u0000-\u001f]/.test(e))return null;try{let t=new URL(e,document.baseURI);return/^(https?:)$/.test(t.protocol)?t.href:null}catch{return null}}function _i(e,t,n){let i=e?.states?.[t];if(n.icon||i?.attributes.icon||!i)return de(n.icon||i?.attributes.icon||"mdi:help-circle-outline");let r=document.createElement("ha-state-icon");return r.hass=e,r.stateObj=i,r.setAttribute("aria-hidden","true"),r}function Ne(e,t,n={}){let i=n.illustration||n.image,r=typeof i=="object"&&i?i:{image:i},a=e?.themes?.darkMode,o=a==null?null:a?r.image_dark:r.image_light,s=e?.states?.[t]?.attributes.entity_picture,l=r.media_artwork===!0&&It(s),d=l||It(o)||It(r.image)||!i&&!n.icon&&It(s);if(!d)return _i(e,t,n);let c=Math.min(16,Math.max(1,Math.trunc(Number(r.columns))||1)),p=Math.min(16,Math.max(1,Math.trunc(Number(r.rows))||1)),f=a?r.index_dark??r.index:r.index,h=Number(f??0),b=!l&&(c>1||p>1);if(b&&(!Number.isInteger(h)||h<0||h>=p*c||f==="")){let v=document.createElement("span");return v.dataset.artwork="empty",v.setAttribute("aria-hidden","true"),v}let y=document.createElement("img");y.alt="",y.draggable=!1,y.decoding="async";let m=document.createElement("span");if(m.dataset.artwork=b?"atlas":"image",m.setAttribute("aria-hidden","true"),m.style.cssText="display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center;width:100%;height:100%;pointer-events:none",y.addEventListener("error",()=>m.replaceChildren(_i(e,t,n)),{once:!0}),b){let v=(k,_)=>_===1?0:Math.max(-50,Math.min(50,Number(k)||0));y.style.cssText="position:absolute;max-width:none;max-height:none;object-fit:fill",Object.assign(y.style,{width:c*100+"%",height:p*100+"%",left:-(h%c*100+v(a?r.offset_x_dark??r.offset_x:r.offset_x,c))+"%",top:-(Math.floor(h/c)*100+v(a?r.offset_y_dark??r.offset_y:r.offset_y,p))+"%"})}else y.style.cssText="width:100%;height:100%;object-fit:contain;display:block";return y.src=d,m.append(y),m}function ye(e,t,n,i={action:"more-info"},r){let a=typeof i=="string"?{action:i}:i;if(!a||a.action==="none")return;(r?.getRootNode?.().host===t?r:t).dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:n,tap_action:a},action:"tap"},bubbles:!0,composed:!0,cancelable:!0}))}var En=new WeakMap;function Q(e,t,n,i,r={}){let a=En.get(e);if(a){Object.assign(a,{hass:t,host:n,entityId:i,config:r});return}let o={hass:t,host:n,entityId:i,config:r};En.set(e,o);let s,l,d,c=!1,p=!1,f=m=>{let v=o.config[m+"_action"];return v&&v!=="none"&&v.action!=="none"},h=m=>{e.isConnected&&ye(o.hass,o.host,o.entityId,o.config[m+"_action"],e)},b=m=>{for(let v of m.composedPath()){if(v===e)break;if(v?.matches?.("button,input,select,textarea,a,[role=button],[role=slider]")||En.has(v))return!0}return!1},y=()=>{clearTimeout(s),d=null};e.addEventListener("pointerdown",m=>{b(m)||m.button!==0||m.isPrimary===!1||(y(),p=c=!1,d=[m.clientX,m.clientY],f("hold")&&(s=setTimeout(()=>{clearTimeout(l),l=null,c=!0,h("hold")},500)))}),e.addEventListener("pointermove",m=>{d&&Math.hypot(m.clientX-d[0],m.clientY-d[1])>8&&(p=!0,y())});for(let m of["pointercancel","pointerleave"])e.addEventListener(m,()=>{d&&(p=!0),y()});e.addEventListener("pointerup",y),e.addEventListener("contextmenu",m=>{!b(m)&&f("hold")&&m.preventDefault()}),e.addEventListener("click",m=>{if(!b(m)){if(m.stopPropagation(),c||p){c=p=!1;return}if(!f("double_tap")||m.detail===0){h("tap");return}l!=null?(clearTimeout(l),l=null,h("double_tap")):l=setTimeout(()=>{l=null,h("tap")},260)}}),e.tagName!=="BUTTON"&&e.tagName!=="A"&&(e.hasAttribute("role")||e.setAttribute("role","button"),e.hasAttribute("tabindex")||(e.tabIndex=0),e.addEventListener("keydown",m=>{!b(m)&&!m.repeat&&(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),m.stopPropagation(),h("tap"))}))}var Ta=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;function Pe(e,t,n){let i=e.states?.[t],r=n?i?.attributes?.[n]:i?.state,a=T(r)!==null,o=String(Ae(e,t,n)??"—"),s=a&&!n?String(i?.attributes?.unit_of_measurement??""):"",l=s&&o.endsWith(s)?o.slice(0,-s.length).trimEnd():o,d=s&&!o.endsWith(s)?`${o} ${s}`:o;return{value:l,unit:s,text:d,numeric:a}}function je(e,t,n){if(t==null)return{text:"",entity:void 0};if(typeof t!="object"){let a=String(t);return Ta.test(a)?{text:Pe(e,a).text,entity:a}:{text:a}}let i=t.entity||n,r=t.text==null?Pe(e,i,t.attribute).text:String(t.text);return t.name&&(r=`${t.name} · ${r}`),{text:`${t.prefix??""}${r}${t.suffix??""}`,entity:i}}var Ia=new Set(["switch","light","fan","input_boolean","automation","humidifier","siren"]),Oa={number:"number",input_number:"number",climate:"climate",cover:"cover",media_player:"media",select:"select",input_select:"select"};function Ot(e){let t=e.entity?.split(".")[0],n=Oa[t]||(Ia.has(t)?"toggle":"none");return e.controls===!1||e.controls==="none"?"none":!e.controls||["auto","native"].includes(e.controls)||e.controls===n?n:"none"}function Fa(e,t=!1,n="°C"){let i=e?.attributes||{};if(t&&!ki(e))return null;let r=T(t?i.temperature:e?.state),a=T(t?i.min_temp:i.min),o=T(t?i.max_temp:i.max),s=T(t?i.target_temp_step??(n==="°F"?1:.5):i.step);if([r,a,o,s].includes(null)||s<=0||a>o||["unavailable","unknown"].includes(e?.state))return null;let l=d=>Math.min(o,Math.max(a,Number((r+d*s).toFixed(10))));return{value:r,down:l(-1),up:l(1)}}function ki(e){let t=e?.attributes?.supported_features;return t==null?e?.attributes?.temperature!=null:t&1?!(e?.state==="heat_cool"&&t&2):!1}function pt(e,t,n){return(e.locale?.language||e.language||"").startsWith("fr")?t:n}function Ke(e,t){e.setAttribute("aria-label",t),e.title=t}function zn(e,t="control"){let n=document.createElement("button");return n.type="button",n.className=t,e.append(n),n}function Te(e,t){return!!((e?.attributes?.supported_features||0)&t)}function Ft(e,t,n){let i=t.entity,r=i?.split(".")[0],a=Ot(t),o=[],s,l,d,c,p,f=()=>ye(s,n,i,{action:"more-info"}),h=(m,v={})=>ye(s,n,i,{action:"perform-action",perform_action:`${r}.${m}`,target:{entity_id:i},data:v}),b=m=>{s=m,l=s.states?.[i],d=!l||["unknown","unavailable"].includes(l.state);for(let v of o)v();e.hidden=![...e.children].some(v=>!v.hidden)};function y(m,v,k,_,C,u){let A=zn(e);return A.append(de(m)),A.addEventListener("click",_),o.push(()=>{Ke(A,pt(s,v,k)),A.hidden=u?!u():!1,A.disabled=d||(C?!C():!1)}),A}if(a==="toggle"){let m=zn(e,"switch");m.setAttribute("role","switch"),m.addEventListener("click",()=>ye(s,n,i,{action:"toggle"})),o.push(()=>{Ke(m,l?.attributes?.friendly_name||t.name||i),m.setAttribute("aria-checked",String(l?.state==="on")),m.disabled=d})}else if(["number","climate"].includes(a)){let k=function(u){if(c||!p||p[u]===p.value)return;c={before:p.value,timer:setTimeout(()=>{c=void 0,b(s)},5e3)};let A=p[u];b(s),h(m?"set_temperature":"set_value",m?{temperature:A}:{value:A})},m=a==="climate",v=()=>m?s.config?.unit_system?.temperature||"°C":l?.attributes?.unit_of_measurement;o.push(()=>{p=Fa(l,m,v()),c&&c.before!==p?.value&&(clearTimeout(c.timer),c=void 0)});let _=()=>!m||ki(l);y("mdi:minus","Diminuer","Decrease",()=>k("down"),()=>p&&p.down!==p.value&&!c,_);let C=zn(e);C.addEventListener("click",f),o.push(()=>{C.hidden=!_();let u=p?.value;C.textContent=u==null?"—":`${new Intl.NumberFormat(s.locale?.language||s.language,{maximumFractionDigits:10}).format(u)}${v()?` ${v()}`:""}`,Ke(C,`${pt(s,"Détails","Details")} · ${C.textContent}`)}),y("mdi:plus","Augmenter","Increase",()=>k("up"),()=>p&&p.up!==p.value&&!c,_)}else if(a==="cover"){let v=function(k){if(l?.attributes?.assumed_state)return!0;let _=T(l?.attributes?.current_position);return k?l?.state!=="opening"&&(_===null?l?.state!=="open":_<100):l?.state!=="closing"&&(_===null?l?.state!=="closed":_>0)},m=k=>Te(l,k);y("mdi:chevron-up","Ouvrir","Open",()=>h("open_cover"),()=>v(!0),()=>m(1)),y("mdi:stop","Arrêter","Stop",()=>h("stop_cover"),null,()=>m(8)),y("mdi:chevron-down","Fermer","Close",()=>h("close_cover"),()=>v(!1),()=>m(2))}else if(a==="media"){let m=()=>l?.state==="playing",v=()=>["off","standby"].includes(l?.state),k=t.hide||{},_=()=>v()?"turn_on":"turn_off";y("mdi:power","Marche / arrêt","Power",()=>h(_()),null,()=>!k.power_button&&Te(l,v()?128:256)),y("mdi:skip-previous","Précédent","Previous",()=>h("media_previous_track"),()=>!v(),()=>!k.previous_button&&Te(l,16)),y("mdi:skip-next","Suivant","Next",()=>h("media_next_track"),()=>!v(),()=>!k.next_button&&Te(l,32));let C=()=>m()?Te(l,1)?"media_pause":"media_stop":"media_play",u=y("mdi:play","Lecture","Play",()=>h(C()),()=>!v(),()=>!k.play_pause_button&&Te(l,m()?4097:16384));o.push(()=>{let E=C(),g={media_pause:"pause",media_stop:"stop",media_play:"play"}[E];u.firstChild.icon=`mdi:${g}`;let O=E==="media_stop"?pt(s,"Arrêter","Stop"):m()?"Pause":pt(s,"Lecture","Play");Ke(u,O)});let A=y("mdi:volume-high","Couper le son","Mute",()=>h("volume_mute",{is_volume_muted:!l?.attributes?.is_volume_muted}),()=>!v(),()=>!k.volume_button&&Te(l,8));o.push(()=>{let E=l?.attributes?.is_volume_muted===!0;A.firstChild.icon=E?"mdi:volume-off":"mdi:volume-high",A.setAttribute("aria-pressed",String(E)),E&&Ke(A,pt(s,"Rétablir le son","Unmute"))});let P=()=>!k.volume_button&&Te(l,1024)&&!Te(l,4);y("mdi:volume-minus","Baisser le volume","Volume down",()=>h("volume_down"),()=>!v(),P),y("mdi:volume-plus","Monter le volume","Volume up",()=>h("volume_up"),()=>!v(),P);let w=document.createElement("input");w.type="range",w.min="0",w.max="100",w.step="1",e.append(w),w.addEventListener("change",()=>h("volume_set",{volume_level:Number(w.value)/100})),o.push(()=>{let E=T(l?.attributes?.volume_level);w.hidden=k.volume_button===!0||!Te(l,4),w.disabled=d||v()||E===null,w.matches(":active")||(w.value=String(Math.round((E??0)*100))),Ke(w,"Volume"),w.setAttribute("aria-valuetext",`${w.value} %`)})}else if(a==="select"){let m=document.createElement("select");e.append(m),m.addEventListener("change",()=>h("select_option",{option:m.value}));let v;o.push(()=>{let k=l?.attributes?.options||[],_=JSON.stringify(k);_!==v&&(m.replaceChildren(...k.map(C=>new Option(C,C))),v=_),Ke(m,t.name||l?.attributes?.friendly_name||i),m.value=l?.state??"",m.disabled=d||!k.length})}return{update:b,dispose(){clearTimeout(c?.timer)}}}var Rt=`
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
`;function Ra(e,t){return(Array.isArray(t)?t:[t]).flatMap(i=>{let r=typeof i=="string"&&e.states?.[i];return r?[i,r.state]:[i]})}function Mn(e,t){let n=e.states?.[t]?.state??t;return typeof n!="number"&&typeof n!="string"||String(n).trim()===""?NaN:Number(n)}var qa=new Set(["state","numeric_state","and","or","not","user","screen","location","view_columns"]);function mt(e){return typeof e?.condition=="string"&&(!qa.has(e.condition)||e.condition==="numeric_state"&&typeof e.value_template=="string")}function qt(e,t){if(e.condition==="time"&&Array.isArray(e.weekdays)){let{weekdays:c,...p}=e;return c.length&&(p.weekday=c),p}if(e.condition!=="numeric_state"||typeof e.value_template!="string")return e;let{entity:n,entity_id:i,value_template:r,...a}=e,o=i??n??t,l="{% set value = "+(e.attribute?"state.attributes.get("+JSON.stringify(e.attribute)+")":"state.state")+" %}{% set entity_id = state.entity_id %}"+r,d=c=>({...a,entity_id:c,value_template:l});return Array.isArray(o)?{condition:"or",conditions:o.map(d)}:d(o)}function Ba(e){return e.includes(!1)?!1:e.includes(void 0)?void 0:!0}function Wa(e){return e.includes(!0)?!0:e.includes(void 0)?void 0:!1}function Si(e,t,n,i){if(!t||typeof t!="object")return;if(t.enabled===!1)return!0;let r=t.condition??"state";if(mt(t))return i?.(t);if(["and","or","not"].includes(r)){if(!Array.isArray(t.conditions))return;let o=t.conditions.filter(l=>l?.enabled!==!1).map(l=>Si(e,l,n,i));if(r==="and")return Ba(o);let s=Wa(o);return r==="not"&&s!==void 0?!s:s}if(r==="view_columns")return!0;if(r==="user")return Array.isArray(t.users)&&t.users.includes(e.user?.id);if(r==="screen")return typeof t.media_query=="string"&&!!globalThis.matchMedia?.(t.media_query).matches;if(r==="location"){let o=e.user?.id,s=o&&Object.values(e.states??{}).find(l=>l.entity_id?.startsWith("person.")&&l.attributes?.user_id===o);return!!s&&Array.isArray(t.locations)&&t.locations.includes(s.state)}let a=t.entity??t.entity_id??n;if(r==="state"){if(typeof a!="string")return;let o=e.states?.[a],s=o&&t.attribute?o.attributes?.[t.attribute]:o?.state??"unavailable";if(t.state==null&&t.state_not==null)return;let l=Ra(e,t.state??t.state_not).some(d=>s!=null&&d!=null&&String(s)===String(d));return t.state!=null?l:!l}if(r==="numeric_state"){if(t.above==null&&t.below==null)return;let o=t.below==null?1/0:Mn(e,t.below),s=t.above==null?-1/0:Mn(e,t.above);return(Array.isArray(a)?a:[a]).some(l=>{let d=e.states?.[l],c=Mn(e,t.attribute?d?.attributes?.[t.attribute]:d?.state);return Number.isFinite(c)&&c>s&&c<o})}}function we(e,t,n,i){return t==null?!0:Array.isArray(t)&&t.every(r=>Si(e,r,n,i)===!0)}var Wt=new WeakMap,Bt={action:"more-info"},Ai={action:"none"},Da=new Set(["on","open","opening","closing","cleaning","true","home","playing","locked","unlocked","occupied","available","running","active","connected","online","mowing","edgecut","starting","heat","cool","dry","heat_cool","fan_only","auto","alarm","error"]);function Va(e,t,n){if(typeof e.icon_color=="string"&&e.icon_color.trim()||n==="media")return e;if(n==="climate"){let a={heating:"orange",preheating:"orange",cooling:"blue"}[t?.attributes?.hvac_action];return{...e,icon_color:a||(t?.state==="off"?"var(--secondary-text-color)":e.color)}}let i=t?.state??"";return!(/\d/.test(i)||String(t?.attributes?.unit_of_measurement??"").includes("°"))&&Da.has(i)?e:{...e,icon_color:"var(--primary-text-color, #202124)"}}function Ha(e,t){let{fill:n,entity:i}=t;if(!n||n.enabled===!1||!["none","toggle"].includes(Ot(t)))return null;let r=e.states?.[i],a=T(r?.state),o=n.reference_entity&&e.states?.[n.reference_entity],s=T(n.reference_entity?o?.state:n.max);return n.reference_entity&&(r?.attributes?.unit_of_measurement??"")!==(o?.attributes?.unit_of_measurement??"")||a===null||s===null||s<=0?null:Math.min(100,Math.max(0,a/s*100))}function ae(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function ft(e,t){e.textContent!==t&&(e.textContent=t)}function Ua(e,t,n){if(!n||!t.includes("**")){ft(e,t);return}if(e.dataset.boldText===t&&e.querySelector("strong"))return;e.dataset.boldText=t;let i=t.split(/(\*\*[^*]+\*\*)/g);e.replaceChildren(...i.map(r=>{if(!r.startsWith("**")||!r.endsWith("**"))return document.createTextNode(r);let a=ae("strong");return a.textContent=r.slice(2,-2),a}))}function $a(e){let t=e.sub_buttons??e.sub_button;return(Array.isArray(t)?t:[...t?.main||[],...t?.bottom||[]]).flatMap(r=>Array.isArray(r?.buttons)?r.buttons:[r]).filter(Boolean).map((r,a)=>{let o=typeof r=="string"?{entity:r}:r,s=e.sub_button_styles?.[o.css_class]??e.sub_button_styles?.[a+1];return{...o,...s}})}function Ka(e,t,n,i,r,a){let o=n.entity||r.entity,s=n.type==="mode_badge"&&r.show_icon!==!1,l=n.type==="switch"||n.type==="toggle",d=ae("button",s?"mode-badge":l?"switch":"sub",s?t:e);d.dataset.pinIndex=String(a+1);let c=!l&&!s&&(n.icon||n.show_icon===!0||!n.show_state&&!n.name)?ae("span","sub-icon",d):null,p=l?null:ae("span","",d),f;return d.classList.toggle("flat",!!n&&(n.show_background===!1||n.color_thresholds?.background===!1)),l&&d.setAttribute("role","switch"),h=>{if(d.hidden=!we(h,n.visibility??n.conditions,o),d.hidden)return;let b=h.states?.[o],y=Pe(h,o,n.attribute),m=n.name??(n.show_name||s?b?.attributes?.friendly_name:"");s&&!n.name&&(m=b?.state==="on"?"Auto":b?.state==="off"?(h.language||"").startsWith("fr")?"Manuel":"Manual":"—");let v=n.show_state??(!c&&!m&&!l),k=[n.show_name===!1?"":m,v?y.text:""].filter(Boolean).join(" "),_=String(k||m||b?.attributes?.friendly_name||o||"—");if(d.setAttribute("aria-label",_),d.title=_,p&&ft(p,s?_.charAt(0):k),l&&d.setAttribute("aria-checked",String(b?.state==="on"||b?.state==="locked")),c){let u=n.icon||b?.attributes?.icon;(!c.firstChild||u!==f)&&(c.replaceChildren(u?de(u):Ne(h,o,{})),f=u),c.firstChild?.localName==="ha-state-icon"&&(c.firstChild.hass=h,c.firstChild.stateObj=b),(n.color||n.icon_color||n.color_thresholds)&&(ke(c,{...n,show_background:!1},h,o),n.color_thresholds&&n.color_thresholds.background!==!1&&n.show_background!==!1&&(d.style.backgroundColor=`color-mix(in srgb, ${c.style.color} 16%, var(--surface))`))}s&&n.background&&(d.style.backgroundColor=Z(n.background,"")),s&&n.color&&(d.style.color=Z(n.color,""));let C=l||s?{action:"toggle"}:o?Bt:Ai;Q(d,h,i,o,{...n,tap_action:n.tap_action??C})}}function Ja(e,t){let n=ae("style");n.textContent=Rt;let i=ae("ha-card");e.replaceChildren(n,i);let r=ae("div","gauge",i),a=ae("button","main",i),o=ae("div","identity",i),s=ae("span","icon-box",o),l=ae("span","icon",s),d=ae("span","words",o),c=ae("span","name",d),p=ae("button","secondary",d),f=t.value_style==="button"&&!!t.entity,h=ae(t.entity?"button":"span","value",i),b=ae("span","reading",h),y=ae("span","unit",h),m=ae("div","subs",i),v=ae("div","controls",i);t.sub_buttons_position==="end"&&i.append(m);let k=Ft(v,t,e.host),_=$a(t).map((w,E)=>Ka(m,s,w,e.host,t,E)),C=ie(t),u,A;function P(w){let E=t.entity,g=w.states?.[E],O=Ot(t),S=t.compact_mode==="value",M=t.name??g?.attributes?.friendly_name??E??"—",z=!!E||[t.tap_action,t.hold_action,t.double_tap_action].some(Boolean),R=t.tap_action??(E?Bt:Ai);a.hidden=!z,a.setAttribute("aria-label",String(M)),Q(a,w,e.host,E,{...t,tap_action:R}),i.style.setProperty("--accent",Z(t.color)),i.dataset.controlKind=O,i.classList.toggle("no-hover",t.hover===!1),i.classList.toggle("tinted",String(t.color_background).toLowerCase()==="true"),i.style.borderColor=Z(t.border_color,"");let U=T(t.flat_button_padding);U!==null&&i.style.setProperty("--flat-padding",`${Math.max(0,Math.min(8,U))}px`);let le=Ha(w,t);r.hidden=le===null,le!==null&&i.style.setProperty("--fill",`${le}%`),c.hidden=t.show_name===!1,c.classList.toggle("two-lines",t.name_lines===2||!S),ft(c,String(M));let K=Pe(w,E,t.attribute);if(t.state!=null){let G=String(t.state),ue=G.match(/^([−+-]?[\d\s.,]+)\s+([^\d].*)$/);K={text:G,value:ue?ue[1].trim():G,unit:ue?.[2]||"",numeric:T(G)!==null||!!ue}}h.hidden=!S||t.show_state===!1||O==="number"||O==="climate"||!E&&t.state==null,h.classList.toggle("button",f),h.classList.toggle("flat",t.value_background===!1),h.classList.toggle("textual",!K.numeric&&!/^\d+:\d\d(:\d\d)?$/.test(K.value)),E&&(Q(h,w,e.host,E,{tap_action:Bt}),h.setAttribute("aria-label",`${M} · ${K.text}`)),ft(b,K.value),ft(y,K.unit),y.hidden=!K.unit;let W=je(w,t.secondary,E);t.secondary==null&&!S&&t.show_state!==!1&&(E||t.state!=null)&&(W.text=O==="media"&&g?.attributes?.media_title?[g.attributes.media_title,g.attributes.media_artist].filter(Boolean).join(" · "):K.text),p.hidden=!W.text,p.classList.toggle("multiline",t.multiline===!0),p.classList.toggle("action",!!W.entity),p.tabIndex=W.entity?0:-1,W.entity&&Q(p,w,e.host,W.entity,{tap_action:Bt}),Ua(p,W.text,t.secondary_bold);let $=[!!g,g?.attributes?.entity_picture,g?.attributes?.icon,w.themes?.darkMode];(!u||$.some((G,ue)=>G!==u[ue]))&&(l.replaceChildren(Ne(w,E,t)),u=$),l.firstChild?.localName==="ha-state-icon"&&(l.firstChild.hass=w,l.firstChild.stateObj=g),ke(l,Va(t,g,O),w,E),l.hidden=t.show_icon===!1,A?.remove(),A=re(w,t,C),A?(s.append(A),s.style.minWidth=l.hidden?"16px":""):s.style.minWidth="",s.hidden=l.hidden&&!A;for(let G of _)G(w);m.hidden=![...m.children].some(G=>!G.hidden),k.update(w),ge(i,w,t,C)}return{config:t,card:i,update:P,dispose:k.dispose}}function Dt(e,t,n){let i=Wt.get(e);(!i||i.config!==t||i.card.parentNode!==e)&&(i?.dispose(),i=Ja(e,t),Wt.set(e,i)),i.update(n)}function Vt(e){Wt.get(e)?.dispose(),Wt.delete(e)}var Ga=`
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
`,Ci=new WeakMap;function pe(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function Za(e){let t=Ci.get(e);if(t?.card.parentNode===e)return t;let n=document.createElement("style");n.textContent=Ga;let i=pe("ha-card","square"),r=pe("button","surface"),a=pe("div","body"),o=pe("span","main-icon"),s=pe("div","title"),l=pe("button","value"),d=pe("span","number"),c=pe("span","unit");l.append(d,c);let p=pe("button","secondary"),f=pe("span","art");f.setAttribute("aria-hidden","true");let h=pe("div","footer"),b=pe("div","buttons"),y=pe("span","alert");h.append(p,b),a.append(o,s,l,f,h),i.append(r,a,y),e.replaceChildren(n,i);let m={card:i,body:a,surface:r,icon:o,title:s,value:l,number:d,unit:c,secondary:p,art:f,buttons:b,alert:y,subViews:new Map};return Ci.set(e,m),m}function Ht(e,t){let n=t==null?"":String(t);e.textContent!==n&&(e.textContent=n)}function Xa(e,t,n){if(e._signatureText===t&&e._signatureBold===n)return;e._signatureText=t,e._signatureBold=n;let r=(n?String(t).split(/(\*\*[^*\n]+\*\*)/g):[String(t)]).map((a,o)=>{if(o%2===0)return document.createTextNode(a);let s=document.createElement("strong");return s.textContent=a.slice(2,-2),s});e.replaceChildren(...r)}function Nn(e,t,n,i){let r=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,t.states?.[n]?.attributes?.entity_picture,t.states?.[n]?.attributes?.icon,!!t.states?.[n]]);e._signatureArt!==r&&(e.replaceChildren(Ne(t,n,i)),e._signatureArt=r);let a=e.firstElementChild;return a?.localName==="ha-state-icon"&&(a.hass=t,a.stateObj=t.states?.[n]),a}function Ya(e){let t=e.sub_buttons;return Array.isArray(t)?t.map((n,i)=>{let r=typeof n=="string"?{entity:n}:n;if(!r||typeof r!="object")return null;let a=e.sub_button_styles||{};return{...a[r.css_class]??a[i+1]??{},...r,entity:r.entity||e.entity,index:i}}).filter(Boolean):[]}function Qa(e,t){if(e.auto_height||e.controls==="measure"||t.length!==1)return!1;let[n]=t,i=n.show_name===!0||n.name&&n.show_name!==!1;return n.type==="badge"&&!i&&!n.show_state&&!n.show_attribute&&!n.attribute}function eo(e){return e.type==="switch"&&!e.tap_action?{...e,tap_action:{action:"toggle"}}:e}function to(e,t,n,i){let{buttons:r,card:a,subViews:o}=e,s=Ya(n),l=s.filter(h=>we(i,h.visibility??h.conditions,h.entity)),d=new Set(l.map(h=>h.index));for(let[h,b]of o)d.has(h)||(b.element.remove(),o.delete(h));let c=null;for(let h of l){let b=o.get(h.index);if(!b){let E=pe("button","sub"),g=pe("span","sub-icon"),O=pe("span","sub-label"),S=pe("span","sub-alert");E.append(g,O,S),b={element:E,icon:g,label:O,badge:S},o.set(h.index,b)}let{element:y,icon:m,label:v,badge:k}=b;y.dataset.position=String(h.index+1),y.dataset.pinIndex=String(h.index+1),(y.previousElementSibling!==c||y.parentNode!==r)&&r.insertBefore(y,c?c.nextElementSibling:r.firstElementChild),c=y;let _=i.states?.[h.entity],C=h.type==="switch",u=h.name??_?.attributes?.friendly_name??h.entity??"",A=[];(h.show_name===!0||h.name&&h.show_name!==!1)&&A.push(u),(h.show_state||h.attribute||h.show_attribute)&&A.push(Pe(i,h.entity,h.attribute).text);let P=A.join(" · ");Ht(v,P),v.hidden=!P||C,y.setAttribute("aria-label",[u,...A.filter(E=>E!==u)].filter(Boolean).join(" · ")),y.title=y.getAttribute("aria-label"),y.classList.toggle("switch",C),C?(y.setAttribute("role","switch"),y.setAttribute("aria-checked",["on","locked","open"].includes(_?.state)?"true":"false")):(y.removeAttribute("role"),y.removeAttribute("aria-checked")),m.hidden=h.show_icon===!1||C,m.hidden||Nn(m,i,h.entity,{icon:h.icon}),ke(y,{...h,color:h.color??n.color},i,h.entity);let w=re(i,n,h.entity?[h.entity]:[]);k.replaceChildren(...w?[w]:[]),Q(y,i,t.host,h.entity,eo(h))}r.hidden=l.length===0;let p=n.controls==="measure",f=Qa(n,s);r.classList.toggle("measure",p),r.classList.toggle("corner",f),a.classList.toggle("has-buttons",l.length>0),a.classList.toggle("has-corner",f&&l.length>0),a.classList.toggle("reserve-detail",p&&n.reserve_measure_detail===!0)}var Ei={tap_action:{action:"more-info"}};function zi(e,t,n){let i=Za(e),{card:r,surface:a,icon:o,title:s,value:l,number:d,unit:c,secondary:p,art:f,alert:h}=i,b=t.entity,y=n.states?.[b],m=t.name??y?.attributes?.friendly_name??b??"",v=je(n,t.secondary,b),k=v.text.trim()!=="",_=t.state==null?Pe(n,b,t.attribute):{value:String(t.state),unit:"",text:String(t.state)},C=t.unit??_.unit,u=t.illustration||t.image,A=!1;if(u){let g=Nn(f,n,b,t);A=!!g&&(g.localName==="img"||!!g.querySelector("img"))}f.hidden=!A,o.hidden=t.show_icon===!1||t.show_icon!==!0&&!!u,o.hidden||(Nn(o,n,b,{icon:t.icon}),ke(o,t,n,b)),r.classList.toggle("no-icon",o.hidden),r.classList.toggle("illustrated",A),r.classList.toggle("auto",t.auto_height===!0),r.classList.toggle("no-hover",t.hover===!1),r.classList.toggle("multiline",t.multiline===!0),r.classList.toggle("tint",String(t.color_background).toLowerCase()==="true"),r.classList.toggle("center-value",t.center_value_without_secondary===!0&&!k&&!t.auto_height&&!A&&t.controls!=="measure"),r.style.setProperty("--dp-accent",Z(t.color));let P=Z(t.border_color,"");r.style.boxShadow=P?"inset 0 0 0 2px "+P:"",Ht(s,m),s.hidden=t.show_name===!1,s.title=m,Ht(d,_.value),Ht(c,C),l.hidden=t.show_state===!1||_.value==="",l.title=[_.value,C].filter(Boolean).join(" "),l.setAttribute("aria-label",[m,l.title].filter(Boolean).join(" · ")),Q(l,n,e.host,b,Ei),p.hidden=!k,Xa(p,v.text,t.secondary_bold===!0),p.title=v.text,p.disabled=!v.entity,p.style.pointerEvents=v.entity?"":"none",v.entity&&Q(p,n,e.host,v.entity,Ei),a.setAttribute("aria-label",m),Q(a,n,e.host,b,t),to(i,e,t,n);let w=ie(t),E=re(n,t,w);h.classList.toggle("on-icon",!o.hidden),h.replaceChildren(...E?[E]:[]),ge(r,n,t,w)}var ht=new WeakMap,Ce={pause:1,volume:4,turn_on:128,turn_off:256,play:16384},Pn=new Set(["off","standby"]),Pi=new Set(["switch","light","input_boolean","fan","remote"]),Mi={fr:["Activités","Aucune activité","Activité précédente","Activité suivante","Allumer","Éteindre","Lire","Mettre en pause","Volume"],en:["Activities","No activities","Previous activity","Next activity","Turn on","Turn off","Play","Pause","Volume"]},no=`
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
`;function xe(e,t){let n=document.createElement(e);return n.className=t,e==="button"&&(n.type="button"),n}function jn(e){return!!e&&!["unknown","unavailable"].includes(e.state)}function qe(e,t){return(Number(e?.attributes?.supported_features)&t)!==0}function io(e,t){if(e.control&&e.control!=="auto")return e.control;let n=e.entity.split(".")[0];if(Pi.has(n))return"power";if(n!=="media_player")return"none";let i=t?.attributes?.device_class;return i==="receiver"&&qe(t,Ce.volume)?"volume":["tv","projector"].includes(i)&&qe(t,Ce.turn_on|Ce.turn_off)?"power":qe(t,Ce.play|Ce.pause)?"play_pause":qe(t,Ce.volume)?"volume":qe(t,Ce.turn_on|Ce.turn_off)?"power":"none"}function ji(e,t,n){if(!jn(t))return;let i=e.entity.split(".")[0],r=Pn.has(t.state);if(n==="power"){let a=r?"turn_on":"turn_off";if(Pi.has(i)||i==="media_player"&&qe(t,Ce[a]))return i+"."+a}if(i==="media_player"){if(n==="volume"&&qe(t,Ce.volume))return"media_player.volume_set";if(n==="play_pause"){let a=t.state==="playing"||t.state==="buffering";if(qe(t,a?Ce.pause:Ce.play))return a?"media_player.media_pause":"media_player.media_play"}}}function ro(e){let t=Math.floor(e);if(typeof e!="number"||!Number.isFinite(t)||t<0)return"";let n=i=>String(i).padStart(2,"0");return t>=3600?Math.floor(t/3600)+":"+n(Math.floor(t/60)%60)+":"+n(t%60):Math.floor(t/60)+":"+n(t%60)}function ao(e,t,n,i){if(t.secondary===!1)return"";if(t.secondary!=null)return je(e,t.secondary,t.entity).text;if(!jn(n))return Ae(e,t.entity);let r=n.attributes;return i==="volume"&&r.source?r.source:t.entity.startsWith("media_player.")&&!Pn.has(n.state)&&r.media_title?[r.media_title,ro(r.media_position)].filter(Boolean).join(" · "):Ae(e,t.entity)}function Ni(e,t){let{current:n,host:i}=e,r=ji(n.item,n.entity,n.mode);if(!r)return;let a={action:"perform-action",perform_action:r,target:{entity_id:n.item.entity}};r.endsWith(".volume_set")&&(a.data={volume_level:t/100}),ye(n.hass,i,n.item.entity,a,t==null?e.command:e.input)}function oo(e){let t=xe("article","activity"),n=xe("button","main"),i=xe("span","art"),r=xe("span","copy"),a=xe("span","name"),o=xe("span","detail");r.append(a,o),n.append(i,r);let s=xe("button","command"),l=de("mdi:power");s.append(l);let d=xe("label","volume"),c=xe("input","level"),p=xe("output","percentage");c.type="range",c.min=0,c.max=100,c.step=1,p.setAttribute("aria-hidden","true"),d.append(c,p),t.append(n,s,d);let f={el:t,host:e,main:n,art:i,name:a,detail:o,command:s,glyph:l,volume:d,input:c,output:p};s.addEventListener("click",()=>Ni(f)),c.addEventListener("pointerdown",()=>{clearTimeout(f.reconcile),f.dragging=!0});for(let h of["pointerup","pointercancel","lostpointercapture","blur"])c.addEventListener(h,()=>{f.dragging=!1});return c.addEventListener("input",()=>{p.textContent=c.value+" %"}),c.addEventListener("change",()=>{Ni(f,Number(c.value)),clearTimeout(f.reconcile),f.reconcile=setTimeout(()=>{!f.dragging&&f.el.isConnected&&f.serverLevel!=null&&(c.value=String(f.serverLevel),p.textContent=f.serverLevel+" %")},2e3)}),f}function so(e,t,n,i,r){let a=e.current?.hass,o=e.policyParent!==n||e.policyItem!==t;if(!o&&a&&a.connection===i.connection&&a.locale===i.locale&&a.themes===i.themes&&a.entities===i.entities&&a.config===i.config&&a.localize===i.localize&&a.language===i.language&&e.ids.every(h=>a.states?.[h]===i.states?.[h])&&e.alertSensors.every(h=>a.states?.[h]===i.states?.[h]))return;let s=i.states?.[t.entity],l=io(t,s);e.current={hass:i,item:t,entity:s,mode:l};let d=t.name??s?.attributes?.friendly_name??t.entity;e.el.setAttribute("aria-label",d),e.name.textContent=d,e.detail.textContent=ao(i,t,s,l),e.main.title=[d,e.detail.textContent].filter(Boolean).join(" · "),Q(e.main,i,e.host,t.entity,t);let c=JSON.stringify([t.entity,t.illustration||t.image,t.icon,s?.attributes?.entity_picture,s?.attributes?.icon,i.themes?.darkMode,!!s]);if(e.artKey!==c){let h=Ne(i,t.entity,t);e.artwork?e.artwork.replaceWith(h):e.art.append(h),e.artwork=h,e.artKey=c}else e.artwork.localName==="ha-state-icon"&&(e.artwork.hass=i,e.artwork.stateObj=s);o&&(e.policyParent=n,e.policyItem=t,e.policy={alert_manager:ut(n.alert_manager,t.alert_manager)},e.alertSensors=jt(e.policy),e.ids=ie(t));let p=e.alertSensors.map(h=>i.states?.[h]);if(o||e.lang!==r||p.some((h,b)=>e.sources[b]!==h)){let h=re(i,e.policy,e.ids);e.badge?.remove(),h&&e.art.append(h),e.badge=h,e.sources=p,e.lang=r,ge(e.el,i,e.policy,e.ids)}let f=ji(t,s,l);if(e.command.hidden=!["power","play_pause"].includes(l),e.volume.hidden=l!=="volume",!e.command.hidden){let h=["playing","buffering"].includes(s?.state),b=jn(s)&&!Pn.has(s.state);e.glyph.icon=l==="power"?"mdi:power":h?"mdi:pause":"mdi:play",e.command.dataset.mode=l,e.command.disabled=!f;let y=l==="power"?r[b?5:4]:r[h?7:6];e.command.title=y+" · "+d,e.command.setAttribute("aria-label",e.command.title),l==="power"?e.command.setAttribute("aria-pressed",String(b)):e.command.removeAttribute("aria-pressed")}if(l==="volume"){let h=s?.attributes?.volume_level,b=typeof h=="number"&&Number.isFinite(h),y=b?Math.round(Math.max(0,Math.min(1,h))*100):null;e.input.disabled=!f||!b,e.input.setAttribute("aria-label",r[8]+" · "+d);let m=y!==e.serverLevel;e.serverLevel=y,!e.dragging&&m&&(e.input.value=String(y??0),e.output.textContent=b?y+" %":"—")}}function Ln(e){let{rail:t,prev:n,next:i}=e,r=t.scrollWidth>t.clientWidth+1;n.hidden=i.hidden=!r;let a=Math.abs(t.scrollLeft);n.disabled=a<=1,i.disabled=a>=t.scrollWidth-t.clientWidth-1}function Li(e,t){let{rail:n}=e,i=n.firstElementChild?.getBoundingClientRect().width;if(!i)return;let r=getComputedStyle(n).direction==="rtl"?-1:1;n.scrollBy({left:t*r*(i+7),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function lo(e){let t=document.createElement("style");t.textContent=no;let n=xe("div","carousel"),i=xe("div","rail");i.tabIndex=0,i.setAttribute("role","region");let r=xe("button","step"),a=xe("button","step"),o=xe("div","empty");r.append(de("mdi:chevron-left")),a.append(de("mdi:chevron-right")),r.hidden=a.hidden=!0,n.append(r,i,a,o),e.replaceChildren(t,n);let s={root:e,frame:n,rail:i,prev:r,next:a,empty:o,rows:new Map,subscriptions:new Map};return r.addEventListener("click",()=>Li(s,-1)),a.addEventListener("click",()=>Li(s,1)),i.addEventListener("scroll",()=>Ln(s),{passive:!0}),s.observer=new ResizeObserver(()=>Ln(s)),s.observer.observe(i),ht.set(e,s),s}function Ti(e){for(let t of e.subscriptions.values())t.disposed=!0,t.stop?.();e.subscriptions.clear()}function co(e,t,n){if(e.config===t&&e.connection===n.connection)return;e.connection!==n.connection&&Ti(e);let i=new Map;e.itemRules=new WeakMap,e.config=t,e.connection=n.connection;function r(){e.refreshPending||(e.refreshPending=!0,queueMicrotask(()=>{e.refreshPending=!1,ht.get(e.root)===e&&Tn(e.root,e.config,e.hass)}))}function a(o,s,l){if(!o||o.enabled===!1)return;let d=o.condition==="screen"&&typeof o.media_query=="string",c=mt(o)&&n.connection?.subscribeMessage;if(!d&&!c){Array.isArray(o.conditions)&&o.conditions.forEach(y=>a(y,s,l));return}let p=d?o:qt(o,s.entity),f=JSON.stringify(p),h=i.get(f)??e.subscriptions.get(f),b=h??{};if(i.set(f,b),l.set(o,b),!h)if(d){let y=matchMedia(o.media_query);y.addEventListener("change",r),b.stop=()=>y.removeEventListener("change",r)}else n.connection.subscribeMessage(y=>{if(b.disposed)return;let m=typeof y.result=="boolean"?y.result:void 0;b.result!==m&&(b.result=m,r())},{type:"subscribe_condition",condition:p}).then(y=>{if(b.disposed)return y();b.stop=y}).catch(()=>{})}for(let o of t.items??[])if(Array.isArray(o?.visibility)){let s=new Map;e.itemRules.set(o,s),o.visibility.forEach(l=>a(l,o,s))}for(let[o,s]of e.subscriptions)i.has(o)||(s.disposed=!0,s.stop?.());e.subscriptions=i}function Ii(e,t){let n=e.root.host;if(t&&!n.hidden)e.ownsHidden=!0,n.hidden=!0;else if(!t&&e.ownsHidden)e.ownsHidden=!1,n.hidden=!1;else return;n.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:!n.hidden},bubbles:!0,composed:!0}))}function Oi(e){let t=ht.get(e);if(t){ht.delete(e),Ti(t),t.observer.disconnect();for(let n of t.rows.values())clearTimeout(n.reconcile);Ii(t,!1)}}function Tn(e,t,n){let i=ht.get(e)??lo(e);i.hass=n,co(i,t,n);let r=String(n.language??n.locale?.language??"en").toLowerCase().split("-")[0],a=Mi[r]??Mi.en;i.prev.setAttribute("aria-label",a[2]),i.next.setAttribute("aria-label",a[3]),i.rail.setAttribute("aria-label",t.name??a[0]);let o=new Map;for(let[l,d]of(t.items??[]).entries())typeof d?.entity=="string"&&we(n,d.visibility,d.entity,c=>i.itemRules.get(d)?.get(c)?.result)&&o.set(l,d);for(let[l,d]of i.rows)o.has(l)||(clearTimeout(d.reconcile),d.el.remove(),i.rows.delete(l));let s=null;for(let[l,d]of o){let c=i.rows.get(l);c||(c=oo(e.host),c.el.dataset.pinIndex=String(l+1),i.rows.set(l,c),i.rail.insertBefore(c.el,s?s.nextElementSibling:i.rail.firstElementChild)),so(c,d,t,n,a),s=c.el}i.rail.hidden=!o.size,i.empty.hidden=!!o.size,i.empty.textContent=a[1],Ii(i,!o.size&&t.hide_empty===!0&&!e.host.editMode&&!e.host.preview),Ln(i)}var Fi=new WeakMap,uo=new Set(["tap_action","hold_action","double_tap_action","visibility","alert_manager","pin","signature_pin","reactions","signature_reactions"]),po=e=>typeof e=="string"&&/{[{%#]/.test(e);function Ri(e){let t=[];function n(i,r,a){if(po(i))t.push({path:r,template:i,entity:a});else if(i&&typeof i=="object"){let o=e.layout==="flow"&&r.at(-2)==="slots"?i.primary:null,s=typeof o=="string"&&o.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1],l=i.entity||s||a;for(let[d,c]of Object.entries(i))d!=="entity"&&!uo.has(d)&&n(c,[...r,d],l)}}return n(e,[],e.entity),t}function mo(e,t,n){let i=Fi.get(e);i||Fi.set(e,i=new Map);let r=JSON.stringify([t.template,t.entity||""]),a=i.get(r);if(!a){a={listeners:new Set,value:""},i.set(r,a);let o={type:"render_template",template:t.template,strict:!1,report_errors:!0};t.entity&&(o.variables={entity:t.entity,config:{entity:t.entity}}),a.subscription=Promise.resolve().then(()=>e.subscribeMessage(s=>{let l=s.error?"":s.result??"";if(l!==a.value){a.value=l;for(let d of a.listeners)d(l)}},o)).catch(()=>{})}return a.listeners.add(n),n(a.value),()=>{a.listeners.delete(n),a.listeners.size||(i.delete(r),a.subscription.then(o=>o?.()).catch(()=>{}))}}function qi(e,t,n,i){if(!t.length)return{config:e,dispose(){}};let r=structuredClone(e),a=[];for(let o of t){let s=o.path.slice(0,-1).reduce((p,f)=>p[f],r),l=o.path.at(-1),d=[...new Set(Array.from(o.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g),p=>p[1]||p[2]))],c=l==="secondary"&&d.length===1;s[l]=c?{text:"",entity:d[0]}:"",n?.subscribeMessage&&a.push(mo(n,o,p=>{(c?s[l].text:s[l])!==p&&(s[l]=c?{text:p,entity:d[0]}:p,i())}))}return{config:r,dispose(){for(let o of a)o()}}}var tt={tiles:["compact","square","room","panel"],activities:["activities"],structure:["header","navigation"],weather:["weather","wind_rose"],flow:["flow","energy_balance"]},On=e=>Object.keys(tt).find(t=>tt[t].includes(e))??"tiles",Ut=e=>e?.layout??"compact";function Fn(e){let t=Ut(e);return["compact","panel"].includes(t)&&["hue","irrigation"].includes(e?.preset)?e.preset:t}var In=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function Bi(e){let t=Ut(e);if(!e||!Object.values(tt).some(n=>n.includes(t)))throw Error("Signature Cards: unknown layout.");if(e.preset&&!["hue","irrigation"].includes(e.preset))throw Error("Signature Cards: unknown equipment preset.");if(e.preset&&!["compact","panel"].includes(t))throw Error("Signature Cards: equipment presets use compact or panel.");if(e.entity&&!In(e.entity))throw Error("Signature Cards: invalid entity.");if(!e.preset){if((t==="square"||t==="compact"&&e.state==null&&!e.name)&&!In(e.entity))throw Error("Signature Cards: choose an entity.");if(t==="activities"&&(!Array.isArray(e.items)||e.items.some(n=>!In(n?.entity))))throw Error("Signature Cards: items must be a list of objects with an entity.");if(t==="navigation"&&e.items&&!Array.isArray(e.items))throw Error("Signature Cards: navigation items must be a list.")}}function Wi(e){let t=Fn(e);return t==="square"?{columns:6,rows:2,min_columns:3,min_rows:2}:t==="room"?{columns:6,rows:"auto",min_columns:3,min_rows:1}:{columns:12,rows:["compact","activities","energy_balance"].includes(t)||t==="weather"&&(e.presentation??"strip")==="strip"?1:"auto",min_columns:t==="activities"?4:3,min_rows:1}}var Di={family:["Famille","Family"],preset:["Préréglage","Preset"],path:["Chemin ou #popup","View path or #popup"],variant:["Présentation","Presentation"],room_mode:["Disposition","Arrangement"],room_control_columns:["Colonnes de commandes","Control columns"],temperature_entity:["Température","Temperature"],humidity_entity:["Humidité","Humidity"],media_layout:["Lecteur média","Media layout"],information:["Informations","Readings"],media_progress:["Progression de lecture","Playback progress"],footer_width:["Largeur de la barre (px)","Bar width (px)"],footer_bottom_offset:["Marge inférieure (px)","Bottom offset (px)"],mobile_margin:["Marge mobile (px)","Mobile margin (px)"],mode:["Mode éclairage","Light mode"],role:["Vue arrosage","Irrigation view"],calendar:["Calendrier","Calendar"],stations:["Stations","Stations"],popup:["Popup associée","Linked popup"],logging_entity:["Entité de journalisation","Logging entity"],logging_attribute:["Attribut du journal","Logging attribute"],selected:["Sélection","Selected"],palette:["Palette","Palette"],lights:["Lumières","Lights"],scenes:["Scènes","Scenes"],pin:["Protection par code PIN","PIN protection"],reactions:["Réactions","Reactions"],links:["Destinations","Destinations"],addLink:["Ajouter une destination","Add destination"],newLink:["Nouvelle destination","New destination"]},ne=(e,t,n)=>[e,t,n],Vi=[ne("tiles","Tuiles et équipements","Tiles and equipment"),ne("activities","Activités","Activities"),ne("structure","Structure du dashboard","Dashboard structure"),ne("weather","Météo","Weather"),ne("flow","Flux et bilans","Flows and balances")],Hi=[ne("compact","Compact","Compact"),ne("square","Carré","Square"),ne("room","Pièce","Room"),ne("panel","Panneau","Panel"),ne("activities","Carrousel","Carousel"),ne("header","En-tête","Header"),ne("navigation","Barre de navigation","Navigation bar"),ne("weather","Prévisions","Forecast"),ne("wind_rose","Rose des vents","Wind rose"),ne("flow","Schéma de flux","Flow diagram"),ne("energy_balance","Bilan journalier","Daily balance")],Ui=[ne("default","Aucun","None"),ne("hue","Éclairage Hue","Hue lighting"),ne("irrigation","Arrosage","Irrigation")],nt=(...e)=>e.map(t=>Array.isArray(t)?ne(...t):ne(t,t,t)),$i={room_mode:nt(["classic","Classique","Classic"],["illustrated","Illustrée","Illustrated"]),media_layout:nt(["classic","Classique","Classic"],["aligned","Aligné","Aligned"],["expanded","Étendu","Expanded"]),mode:nt(["light","Lumière","Light"],["brightness","Luminosité","Brightness"],["scene","Scène","Scene"],["animation","Animation","Animation"],["popup","Groupe de lumières","Light group"]),role:nt(["next","Prochain départ","Next start"],["history","Historique","History"],["empty","État du calendrier","Calendar status"],["weekdays","Jours de la semaine","Weekdays"])};function Ki(e){switch(e.preset||e.layout){case"room":return["room_mode","temperature_entity","humidity_entity","room_control_columns"];case"panel":return[["variant",nt(["classic","Classique","Classic"],["heading","Titre","Heading"],["strip","Bandeau","Strip"])],"information","media_layout","media_progress"];case"header":return[["variant",nt(["page","Page","Page"],["section","Section","Section"])]];case"navigation":return["footer_width","footer_bottom_offset","mobile_margin"];case"irrigation":return["role","calendar","stations","popup","logging_entity","logging_attribute"];case"hue":return["mode",...e.mode==="popup"?["lights","scenes"]:e.mode==="scene"?["palette","selected"]:[]];default:return[]}}function it(e){if(typeof e!="string"||!/^[0-9]*$/.test(e))throw new Error("Invalid numeric PIN");let t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i=Array.from(e,o=>o.charCodeAt(0)),r=i.length*8;for(i.push(128);i.length%64!==56;)i.push(0);for(let o=7;o>=0;o--)i.push(Math.floor(r/2**(8*o))&255);let a=(o,s)=>o>>>s|o<<32-s;for(let o=0;o<i.length;o+=64){let s=new Uint32Array(64);for(let m=0;m<16;m++){let v=o+m*4;s[m]=i[v]<<24|i[v+1]<<16|i[v+2]<<8|i[v+3]}for(let m=16;m<64;m++){let v=s[m-15],k=s[m-2],_=a(v,7)^a(v,18)^v>>>3,C=a(k,17)^a(k,19)^k>>>10;s[m]=s[m-16]+_+s[m-7]+C>>>0}let[l,d,c,p,f,h,b,y]=n;for(let m=0;m<64;m++){let v=a(f,6)^a(f,11)^a(f,25),k=f&h^~f&b,_=y+v+k+t[m]+s[m]>>>0,C=a(l,2)^a(l,13)^a(l,22),u=l&d^l&c^d&c,A=C+u>>>0;y=b,b=h,h=f,f=p+_>>>0,p=c,c=d,d=l,l=_+A>>>0}[l,d,c,p,f,h,b,y].forEach((m,v)=>{n[v]=n[v]+m>>>0})}return n.map(o=>o.toString(16).padStart(8,"0")).join("")}var fo={en:{enabled:"Protect actions with a PIN",scope:"Protected actions",card:"Whole card",buttons:"Sub-buttons only",sub_buttons:"Sub-buttons (empty for all)",users:"Home Assistant accounts (empty for everyone)",code:"New PIN",save:"Save PIN",replace:"Replace PIN",present:"A PIN is configured.",missing:"Set a PIN to allow protected actions.",invalid:"Use digits only.",button:"Sub-button"},fr:{enabled:"Protéger les actions par un PIN",scope:"Actions à protéger",card:"Toute la carte",buttons:"Sous-boutons uniquement",sub_buttons:"Sous-boutons (vide pour tous)",users:"Comptes Home Assistant (vide pour tout le monde)",code:"Nouveau code PIN",save:"Enregistrer le code",replace:"Remplacer le code",present:"Un code PIN est défini.",missing:"Définissez un code pour autoriser les actions protégées.",invalid:"Utilisez uniquement des chiffres.",button:"Sous-bouton"}};function ho(e,t){let n={...e&&typeof e=="object"?e:{},...t};return!n.code_hash&&/^[0-9]+$/.test(String(n.code??""))&&(n.code_hash=it(String(n.code))),delete n.code,delete n.new_code,n}function Ji(e,t){let n=new Map(e.map(i=>[i.value,i]));for(let i of t)n.has(i)||n.set(i,{value:i,label:i});return[...n.values()]}var Gi=e=>Array.isArray(e)?e.map(String):[],Rn=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._input&&this._value?.code_hash!==t?.code_hash&&(this._input.value=""),this._value=t,this._render()}set cardConfig(t){this._cardConfig=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}disconnectedCallback(){this._input&&(this._input.value="")}_build(){let t=document.createElement("ha-form");t.computeLabel=d=>d.label,t.addEventListener("value-changed",d=>{if(d.stopPropagation(),d.target!==t)return;let c={};for(let p of t.schema){let f=p.name,h=d.detail.value[f]??(p.selector.select?.multiple?[]:t.data[f]);JSON.stringify(h)!==JSON.stringify(t.data[f])&&(c[f]=h)}Object.keys(c).length&&this._emit(c)}),this._form=t;let n=document.createElement("label"),i=document.createElement("span"),r=document.createElement("input");r.type="password",r.autocomplete="new-password",r.inputMode="numeric",r.addEventListener("input",()=>this._updateCode()),n.append(i,r);let a=document.createElement("button");a.type="button",a.addEventListener("click",()=>{if(!/^[0-9]+$/.test(r.value))return;let d=it(r.value);r.value="",this._emit({code_hash:d})});let o=document.createElement("span");o.setAttribute("role","status");let s=document.createElement("div");s.append(n,a,o);let l=document.createElement("style");l.textContent=":host{display:block}div{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:end}div[hidden]{display:none}label{display:grid;gap:4px}input,button{box-sizing:border-box;min-height:44px;border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;color:var(--primary-text-color);background:var(--secondary-background-color);font:inherit}input{width:100%}button{cursor:pointer}button:disabled{opacity:.55}span[role=status]{grid-column:1/-1;color:var(--secondary-text-color);font-size:.875em}",this.shadowRoot.append(l,t,s),Object.assign(this,{_controls:s,_input:r,_inputLabel:i,_save:a,_status:o})}_emit(t){this._value=ho(this._value,t),this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._value},bubbles:!0,composed:!0}))}_loadUsers(){let t=this._hass,n=t.user?.id;if(this._connection===t.connection&&this._user===n&&this._admin===t.user?.is_admin||(this._connection=t.connection,this._user=n,this._admin=t.user?.is_admin,this._users=[],!this._admin||!t.callWS))return;let i=t.connection;t.callWS({type:"config/auth/list"}).then(r=>{this._connection!==i||this._user!==n||!this._admin||(this._users=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{})}_updateCode(){let t=!!(this._value?.code_hash||this._value?.code!=null),n=this._input.value;this._save.disabled=!/^[0-9]+$/.test(n),this._save.textContent=t?this._words.replace:this._words.save,this._status.textContent=n&&this._save.disabled?this._words.invalid:t?this._words.present:this._words.missing}_render(){if(!this.isConnected||!this._hass)return;this._form||this._build();let t=this._form,n=this._value||{},i=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",r=this._words=fo[i],a=!!this._value&&n.enabled!==!1,o=[{name:"enabled",label:r.enabled,selector:{boolean:{}}}],s={enabled:a};if(a){this._loadUsers();let d=n.scope==="sub_buttons"?"sub_buttons":"card";if(o.push({name:"scope",label:r.scope,selector:{select:{options:[{value:"card",label:r.card},{value:"sub_buttons",label:r.buttons}]}}}),s.scope=d,d==="sub_buttons"){let f=this._cardConfig||{},h=f.sub_buttons??f.items??f.sub_button,y=(Array.isArray(h)?h:[...h?.main||[],...h?.bottom||[]]).flatMap(m=>m?.buttons??m?.group??[m]).map((m,v)=>{let k=typeof m=="string"?m:m?.entity,_=m?.name||this._hass.states?.[k]?.attributes?.friendly_name||k||r.button;return{value:String(v+1),label:v+1+" · "+_}});s.sub_buttons=Gi(n.sub_buttons),o.push({name:"sub_buttons",label:r.sub_buttons,selector:{select:{multiple:!0,custom_value:!0,options:Ji(y,s.sub_buttons)}}})}let c=this._hass.user,p=this._users?.length?this._users:c?.id?[{value:c.id,label:c.name||c.id}]:[];s.users=Gi(n.users),o.push({name:"users",label:r.users,selector:{select:{multiple:!0,custom_value:!0,options:Ji(p,s.users)}}})}let l=JSON.stringify(o);l!==this._signature&&(this._signature=l,t.schema=o),JSON.stringify(s)!==JSON.stringify(t.data)&&(t.data=s),t.hass=this._hass,this._controls.hidden=!a,a||(this._input.value=""),this._inputLabel.textContent=r.code,this._updateCode()}};customElements.get("signature-pin-editor")||customElements.define("signature-pin-editor",Rn);var go={en:{enabled:"Enable reactions",rule_enabled:"Enable rule",users:"Home Assistant accounts (empty for everyone)",name:"Rule name",trigger:"Trigger",template:"Jinja template",event:"Home Assistant event (administrators)",idle:"Inactivity",event_type:"Event type",event_data:"Event data filter",seconds:"Seconds without interaction",action:"Action",on_change:"Trigger on every change of value",fire_on_load:"Trigger on the first active result",delay:"Delay before the action",return_after:"Return after",return_on_false:"Return when the template becomes inactive",return_mode:"Return destination",previous:"Previous page",custom:"Custom action",return_action:"Return action",add:"Add a rule",remove:"Remove",up:"Move up",down:"Move down",rule:"Rule"},fr:{enabled:"Activer les réactions",rule_enabled:"Activer la règle",users:"Comptes Home Assistant (vide pour tout le monde)",name:"Nom de la règle",trigger:"Déclencheur",template:"Expression Jinja",event:"Événement Home Assistant (administrateurs)",idle:"Inactivité",event_type:"Nom de l’événement",event_data:"Filtre des données de l’événement",seconds:"Secondes sans interaction",action:"Action",on_change:"Déclencher à chaque nouvelle valeur",fire_on_load:"Déclencher dès le premier résultat actif",delay:"Délai avant l’action",return_after:"Revenir après",return_on_false:"Revenir lorsque le template devient inactif",return_mode:"Destination du retour",previous:"Page précédente",custom:"Action personnalisée",return_action:"Action de retour",add:"Ajouter une règle",remove:"Supprimer",up:"Monter",down:"Descendre",rule:"Règle"}},$t=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function me(e,t,n){return{name:e,label:t,selector:n}}var Zi=e=>({select:{options:e}}),Xi={ui_action:{default_action:"none"}},qn=e=>({number:{min:e,max:86400,mode:"box",unit_of_measurement:"s"}});function tr(e,t,n){let i=new Map(t.map(r=>[r.value,r]));for(let r of Array.isArray(n)?n:[])i.has(r)||i.set(r,{value:r,label:r});return me("users",e.users,{select:{multiple:!0,custom_value:!0,options:[...i.values()]}})}function bo(e,t,n){let i=[me("enabled",t.rule_enabled,{boolean:{}}),me("name",t.name,{text:{}}),tr(t,n,e.users),me("trigger",t.trigger,Zi(["template","event","idle"].map(r=>({value:r,label:t[r]}))))];return e.trigger==="template"&&i.push(me("template",t.template,{template:{}}),me("on_change",t.on_change,{boolean:{}}),me("fire_on_load",t.fire_on_load,{boolean:{}})),e.trigger==="event"&&i.push(me("event_type",t.event_type,{text:{}}),me("event_data",t.event_data,{object:{}})),e.trigger==="idle"&&i.push(me("seconds",t.seconds,qn(1))),i.push(me("action",t.action,Xi),me("delay",t.delay,qn(0)),me("return_after",t.return_after,qn(0))),e.trigger==="template"&&i.push(me("return_on_false",t.return_on_false,{boolean:{}})),(Number(e.return_after)>0||e.return_on_false||e.return_action||e.return_mode==="action")&&(i.push(me("return_mode",t.return_mode,Zi([{value:"previous",label:t.previous},{value:"action",label:t.custom}]))),nr(e)==="action"&&i.push(me("return_action",t.return_action,Xi))),i}function nr(e){return e.return_mode==="previous"?"previous":e.return_mode==="action"||e.return_action?"action":"previous"}function Yi(e,t,n,i){$t(e.schema,n)||(e.schema=n);let r={};for(let{name:a}of n)i[a]!==void 0&&(r[a]=i[a]);$t(e.data,r)||(e.data=r),e.hass=t}function Qi(e){let t=document.createElement("ha-form");return t.computeLabel=n=>n.label,t.addEventListener("value-changed",n=>{if(n.stopPropagation(),n.target!==t||!n.detail?.value)return;let i={};for(let{name:r}of t.schema){let a=n.detail.value[r];$t(a,t.data[r])||(i[r]=a)}Object.keys(i).length&&e(i)}),t}function er(e,t){let n={...e};for(let[i,r]of Object.entries(t))r===void 0||r===""||r===null?delete n[i]:n[i]=r;return n}var Bn=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._rows=[],this._accounts=[]}set value(t){this._value=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){this._render()}_emit(t){$t(this._value,t)||(this._value=t,this._render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t},bubbles:!0,composed:!0})))}_rules(){return Array.isArray(this._value?.rules)?this._value.rules:[]}_updateRules(t){this._emit({...this._value,rules:t})}_build(){let t=document.createElement("style");t.textContent=":host{display:block}details{margin:8px 0;padding:8px;border:1px solid var(--divider-color,#888);border-radius:8px}summary{cursor:pointer;min-height:32px;line-height:32px}button{cursor:pointer;font:inherit;color:var(--primary-text-color);background:var(--secondary-background-color);border:1px solid var(--divider-color,#888);border-radius:8px;padding:4px 12px;min-height:40px}button:disabled{opacity:.5}.actions{display:flex;flex-wrap:wrap;gap:4px;margin-block:8px}",this._global=Qi(n=>this._emit(er(this._value,n))),this._list=document.createElement("div"),this._add=document.createElement("button"),this._add.type="button",this._add.addEventListener("click",()=>{this._updateRules([...this._rules(),{trigger:"template",template:"{{ false }}",action:{action:"none"}}]),this._rows.at(-1).row.open=!0}),this.shadowRoot.append(t,this._global,this._list,this._add)}_createRow(){let t=document.createElement("details"),n=document.createElement("summary"),i={row:t,summary:n};i.form=Qi(a=>{let o=[...this._rules()],s=this._rows.indexOf(i);s<0||(o[s]=er(o[s],a),this._updateRules(o))});let r=document.createElement("div");r.className="actions";for(let a of["up","down","remove"]){let o=document.createElement("button");o.type="button",o.addEventListener("click",()=>{let s=[...this._rules()],l=this._rows.indexOf(i);if(l<0)return;let d=l+(a==="up"?-1:1);a==="remove"?s.splice(l,1):d>=0&&d<s.length&&([s[l],s[d]]=[s[d],s[l]]),this._updateRules(s),a!=="remove"&&(i.row.open=!1,this._rows[d].row.open=!0,this._rows[d].summary.focus())}),r.append(o),i[a]=o}t.append(n,i.form,r),this._list.append(t),this._rows.push(i)}_loadAccounts(){let{user:t,connection:n,callWS:i}=this._hass;this._identity===t?.id&&this._admin===t?.is_admin&&this._connection===n||(Object.assign(this,{_identity:t?.id,_admin:t?.is_admin,_connection:n}),this._accounts=t?.id?[{value:t.id,label:t.name||t.id}]:[],!(!t?.is_admin||!i)&&this._hass.callWS({type:"config/auth/list"}).then(r=>{this._identity!==t.id||this._connection!==n||!this._admin||(this._accounts=r.filter(a=>a.is_active!==!1&&!a.system_generated).map(a=>({value:a.id,label:a.name||a.id})),this._render())}).catch(()=>{}))}_render(){if(!this.isConnected||!this._hass)return;this._global||this._build();let t=String(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=go[t],i=!!this._value&&this._value.enabled!==!1,r=[me("enabled",n.enabled,{boolean:{}})];if(i&&(this._loadAccounts(),r.push(tr(n,this._accounts,this._value.users))),Yi(this._global,this._hass,r,{...this._value,enabled:i}),this._list.hidden=this._add.hidden=!i,this._add.textContent=n.add,!i)return;let a=this._rules();for(;this._rows.length<a.length;)this._createRow();for(;this._rows.length>a.length;)this._rows.pop().row.remove();a.forEach((o,s)=>{let l=o||{},d=this._rows[s];d.summary.textContent=l.name||n.rule+" "+(s+1)+(l.trigger?" · "+(n[l.trigger]||l.trigger):"");for(let c of["up","down","remove"])d[c].textContent=n[c];d.up.disabled=s===0,d.down.disabled=s===a.length-1,Yi(d.form,this._hass,bo(l,n,this._accounts),{...l,enabled:l.enabled!==!1,return_mode:nr(l)})})}};customElements.get("signature-reactions-editor")||customElements.define("signature-reactions-editor",Bn);var Vn=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),Kt=e=>!!(e&&typeof e=="object"&&!Array.isArray(e)),Jt=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),yo=(e,t)=>Object.hasOwn(e??{},t),Wn=e=>e==null||e==="",Hn={text:{}},at={entity:{}},xo={entity:{multiple:!0}},ot={boolean:{}},Dn={ui_action:{}},Ee=(e,t,n=1)=>({number:{mode:"box",...e==null?{}:{min:e},...t==null?{}:{max:t},step:n}}),rt=(e,t=!1)=>({choices:e,multiple:t}),F=(e,t,n,i=Hn,r={})=>({name:e,fr:t,en:n,selector:i,...r}),Un=[["apparent_temperature","Ressenti","Feels like"],["humidity","Humidité","Humidity"],["pressure","Pression","Pressure"],["wind_speed","Vent","Wind speed"],["wind_gust_speed","Rafales","Wind gusts"],["wind_bearing","Direction du vent","Wind direction"],["precipitation","Précipitations","Precipitation"],["uv_index","Indice UV","UV index"]],vo=new Set(Un.map(([e])=>e));function Be(e,t,n,i,r){return{id:e,fr:t,en:n,scope:i,fields:r}}var gt=[],wo=[["Haut gauche","Top left"],["Milieu gauche","Middle left"],["Bas gauche","Bottom left"],["Haut droite","Top right"],["Milieu droite","Middle right"],["Bas droite","Bottom right"]],_o=[F("enabled","Afficher cet emplacement","Show this slot",ot,{kind:"slot_enabled"}),F("name","Nom","Name"),F("icon","Icône","Icon",{icon:{}}),F("color","Couleur","Color"),F("primary_entity","Entité principale","Primary entity",at,{key:"primary",kind:"entity_src"}),F("primary_text","Valeur principale en texte ou modèle","Primary text or template",Hn,{key:"primary",kind:"text_src"}),F("primary_unit","Unité principale","Primary unit"),F("primary_precision","Décimales de la valeur principale","Primary decimals",Ee(0,6)),F("secondary_entity","Entité secondaire","Secondary entity",at,{key:"secondary",kind:"entity_src"}),F("secondary_text","Valeur secondaire en texte ou modèle","Secondary text or template",Hn,{key:"secondary",kind:"text_src"}),F("secondary_unit","Unité secondaire","Secondary unit"),F("secondary_precision","Décimales de la valeur secondaire","Secondary decimals",Ee(0,6)),F("flow_entity","Entité contrôlant les flèches","Entity controlling arrows",at),F("flow_unit","Unité du flux","Flow unit"),F("invert_flow","Inverser le sens du flux","Reverse flow direction",ot,{fallback:!1}),F("animate","Animer les flèches","Animate arrows",ot,{fallback:!0}),F("tap_action","Appui sur le bloc","Slot tap action",Dn),F("primary_tap_action","Appui sur la valeur principale","Primary tap action",Dn),F("secondary_tap_action","Appui sur la valeur secondaire","Secondary tap action",Dn)],ko=[["imports","Import depuis le réseau","Grid imports"],["solar","Production solaire","Solar generation"],["discharges","Décharge des batteries","Battery discharge"],["charges","Charge des batteries","Battery charging"],["exports","Injection vers le réseau","Grid exports"]];function So(e){switch(e){case"flow":return[Be("main","","",gt,[F("height","Hauteur à trois rangées (px)","Three-row height (px)",Ee(280,600)),F("deadband","Seuil minimal d’animation","Animation deadband",Ee(0,null,"any"))]),...wo.map(([t,n],i)=>Be("slot"+(i+1),i+1+" · "+t,i+1+" · "+n,["slots",String(i+1)],_o))];case"energy_balance":return[Be("main","","",gt,[...ko.map(([t,n,i])=>F(t,n,i,xo)),F("unit","Unité des compteurs","Counter unit"),F("time_zone","Fuseau horaire","Time zone")]),...[["Réseau","Grid"],["Solaire","Solar"],["Batterie","Battery"]].map(([t,n],i)=>Be("segment"+i,t,n,["segments",i],[F("name","Libellé","Label"),F("color","Couleur","Color")]))];case"weather":return[Be("main","","",gt,[F("presentation","Présentation météo","Forecast display",rt([["strip","Bandeau tablette","Tablet strip"],["ribbon","Ruban de prévisions","Forecast ribbon"],["ranges","Plages de température","Temperature ranges"],["summary","Synthèse","Summary"]]),{fallback:"strip"}),F("forecast_type","Période","Forecast type",rt([["auto","Automatique","Automatic"],["daily","Jours","Daily"],["hourly","Heures","Hourly"],["twice_daily","Jour et nuit","Day and night"]]),{auto:"auto"}),F("count","Nombre de prévisions","Number of forecasts",Ee(1,12)),F("precision","Décimales des prévisions","Forecast decimals",Ee(0,1)),F("show_clock","Afficher l’heure et la date","Show clock and date",ot,{fallback:!0,when:t=>(t.presentation??"strip")==="strip"}),F("show_current","Conditions actuelles","Current conditions",rt([["auto","Automatique","Automatic"],["yes","Afficher","Show"],["no","Masquer","Hide"]]),{kind:"tri",when:t=>(t.presentation??"strip")!=="strip"}),F("show_details","Afficher le détail sélectionné","Show selected forecast detail",ot,{fallback:!0,when:t=>(t.presentation??"strip")!=="strip"})]),Be("metrics","Mesures actuelles","Current measurements",gt,[F("current_precision","Décimales de la température actuelle","Current temperature decimals",Ee(0,2)),F("metric_mode","Sélection des mesures","Metric selection",rt([["auto","Automatique","Automatic"],["list","Liste personnalisée","Custom list"]]),{key:"current_metrics",kind:"metric_mode"}),F("current_metrics","Mesures affichées","Visible measurements",rt(Un,!0),{when:t=>Array.isArray(t.current_metrics)})]),...[["temperature","Température","Temperature"],["condition","Conditions météo","Weather condition"],...Un].map(([t,n,i])=>Be("local"+t,"Source locale · "+n,"Local source · "+i,["local",t],[F("entity","Entité","Entity",at),F("attribute","Attribut","Attribute"),F("unit","Unité","Unit"),F("scale","Multiplicateur","Multiplier",Ee(null,null,"any")),F("precision","Décimales","Decimal places",Ee(0,2))]))];case"wind_rose":return[Be("main","","",gt,[F("direction_entity","Autre entité de direction (facultatif)","Override direction entity (optional)",at),F("speed_entity","Entité de vitesse du vent","Wind speed entity",at),F("hours","Période initiale","Initial period",rt([["1","1 heure","1 hour"],["24","1 jour","1 day"],["168","1 semaine","1 week"]]),{kind:"numeric_choice",fallback:24}),F("show_period_buttons","Afficher les boutons de période","Show period buttons",ot,{fallback:!0}),F("direction_offset","Correction de direction (°)","Direction offset (°)",Ee(null,null,"any")),F("calm_threshold","Seuil de calme","Calm threshold",Ee(0,null,"any"),{when:t=>!!t.speed_entity}),F("refresh_interval","Actualisation de l’historique (secondes)","History refresh (seconds)",Ee(60,null)),F("color","Couleur des secteurs","Sector color")])];default:return[]}}function Kn(e,t){return t.reduce((n,i)=>n?.[i],e)}function ir(e,t){let n=Kn(e,t);return t[0]==="local"&&typeof n=="string"?{entity:n}:n??{}}function rr(e,t,n){if(!t.length)return n;let[i,...r]=t,a=rr(e?.[i],r,n),o=Array.isArray(e)||typeof i=="number"?[...Array.isArray(e)?e:[]]:{...e};return a===void 0&&!Array.isArray(o)?delete o[i]:o[i]=a,o}function Ao(e,t,n){let i=e[t.key??t.name];switch(t.kind){case"slot_enabled":return n&&i!==!1;case"tri":return i===void 0?"auto":i?"yes":"no";case"entity_src":return Jt(i)?i:void 0;case"text_src":return Jt(i)?void 0:i;case"metric_mode":return Array.isArray(i)?"list":"auto";case"numeric_choice":return String(i??t.fallback);default:return i??t.auto??t.fallback}}function ar(e,t){let n={},i=ir(e,t.scope);for(let r of t.fields){if(r.when&&!r.when(e))continue;let a=Ao(i,r,Kn(e,t.scope)!=null);a!==void 0&&(n[r.name]=a)}return n}function Co(e,t,n){let i=Kn(e,t.scope),r=ar(e,t),a={...ir(e,t.scope)},o=!1;for(let l of t.fields){if(l.when&&!l.when(e))continue;let d=l.key??l.name,c=n[l.name];if(Vn(r[l.name],c)||!yo(n,l.name)&&(l.fallback!==void 0||l.auto||["metric_mode","tri","slot_enabled"].includes(l.kind)))continue;let p=c;l.kind==="tri"?p=c==="yes"?!0:c==="no"?!1:void 0:l.kind==="metric_mode"?p=c==="list"?[]:void 0:l.kind==="numeric_choice"?p=Wn(c)?void 0:Number(c):l.auto&&c===l.auto&&(p=void 0),l.kind==="entity_src"&&!Jt(p)&&(p=void 0),!(l.kind==="text_src"&&Wn(p)&&Jt(a[d]))&&(d==="current_metrics"&&l.name==="current_metrics"&&Array.isArray(c)&&(p=[...c,...(e.current_metrics??[]).filter(f=>!vo.has(f)&&!c.includes(f))]),Wn(p)?delete a[d]:a[d]=p,o=!0)}if(!o)return e;t.scope[0]==="local"&&!Kt(i)&&Object.keys(a).every(l=>l==="entity")&&(a=a.entity),Kt(a)&&!Object.keys(a).length&&(a=void 0);let s=rr(e,t.scope,a);return t.scope.length&&Kt(s[t.scope[0]])&&!Object.keys(s[t.scope[0]]).length&&delete s[t.scope[0]],Vn(e,s)?e:s}var Eo=":host { display:block } details { margin:6px 0; border:1px solid var(--divider-color); border-radius:12px; padding:0 12px } summary { min-height:42px; display:list-item; align-content:center; cursor:pointer; font:inherit } ha-form { display:block; margin:4px 0 10px } summary:focus-visible { outline:2px solid var(--primary-color) }";function zo(e,t){let n=e.selector;return n.choices&&(n={select:{mode:"dropdown",multiple:n.multiple,options:n.choices.map(([i,r,a])=>({value:i,label:t==="fr"?r:a}))}}),{name:e.name,label:e[t],selector:n}}var $n=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}set value(t){this._value=t,this.render()}get value(){return this._value}set hass(t){this._hass=t,this.render()}connectedCallback(){this.render()}render(){if(!this.isConnected||!this._hass||!this._value)return;let t=(this._hass.language||this._hass.locale?.language||"en").startsWith("fr")?"fr":"en",n=this._value.layout;if(this.layout!==n||this.language!==t){this.layout=n,this.language=t,this.groups=[];let i=document.createElement("style");i.textContent=Eo,this.shadowRoot.replaceChildren(i);for(let r of So(n))this.addSection(r)}for(let i of this.groups)this.refreshSection(i)}addSection(t){let n=this.shadowRoot,i={sec:t};if(t.id!=="main"){n=document.createElement("details");let r=document.createElement("summary");r.textContent=t[this.language],n.append(r),this.shadowRoot.append(n),n.addEventListener("toggle",()=>this.refreshSection(i)),i.details=n}i.parent=n,this.groups.push(i)}refreshSection(t){let{sec:n,parent:i,details:r}=t;if(r&&(r.hidden=this.layout==="weather"&&(this._value.presentation??"strip")==="strip",r.hidden||!r.open))return;if(!t.form){let d=document.createElement("ha-form");d.computeLabel=c=>c.label,d.addEventListener("value-changed",c=>{if(c.target!==d||(c.stopPropagation(),!Kt(c.detail?.value)))return;let p=Co(this._value,n,c.detail.value);p!==this._value&&(this._value=p,this.render(),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:p},bubbles:!0,composed:!0})))}),i.append(d),t.form=d}let a=t.form,o=n.fields.filter(d=>!d.when||d.when(this._value)),s=o.map(d=>d.name).join("|");s!==t.schemaKey&&(a.schema=o.map(d=>zo(d,this.language)),t.schemaKey=s);let l=ar(this._value,n);a.hass=this._hass,Vn(a.data,l)||(a.data=l)}};customElements.get("signature-data-editor")||customElements.define("signature-data-editor",$n);var Ge=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),We=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),lr=["off","idle","standby","unknown","unavailable"],Mo=[{condition:"state",state_not:lr}];function Gn(e){return e?.length?Ge(e,Mo)?"active":Ge(e,[{condition:"state",state:"on"}])?"on":Ge(e,[{condition:"state",state:"playing"}])?"playing":"custom":"always"}function cr(e){return e.illustration!==void 0?"illustration":"image"}function Zn(e,t){switch(t){case"family":return On(Ut(e));case"preset":return e.preset??"default";case"layout":return e.layout??"compact";case"alert_badge":return e.alert_manager!==!1&&e.alert_manager?.show_badge!==!1;case"image_url":{let n=e[cr(e)];return We(n)?n.image:n}case"secondary_text":return We(e.secondary)?e.secondary.text:e.secondary;case"secondary_entity":return e.secondary?.entity;case"secondary_attribute":return e.secondary?.attribute;case"visibility_preset":return Gn(e.visibility);case"square_mode":return e.controls==="measure"?"measure":"default";case"controls":return e.controls===!1?"none":["native",void 0].includes(e.controls)?"auto":e.controls;case"type":case"compact_mode":return e[t]??"default";case"value_style":return e[t]??"text";case"control":return e[t]??"auto";default:return e[t]}}function Je(e,t,n){n==null||n===""?delete e[t]:e[t]=n}function dr(e,t,n,i){if(Ge(Zn(e,t),n))return e;let r={...e};switch(t){case"family":return dr(e,"layout",tt[n]?.[0]??"compact",i);case"preset":if(n==="default")delete r.preset;else{r.preset=n;let a=n==="hue"?"light.":"calendar.",o=Object.keys(i?.states||{}).find(s=>s.startsWith(a));o&&!r.entity?.startsWith(a)&&(r.entity=o),n==="irrigation"&&!r.calendar&&o&&(r.calendar=o)}break;case"layout":if(r.layout=n,["compact","panel"].includes(n)||delete r.preset,n==="navigation"&&!Array.isArray(r.items)&&(r.items=[{name:"Home",icon:"mdi:home",path:"/lovelace/0"}]),n==="activities"&&Array.isArray(r.items)&&(r.items=r.items.filter(a=>a?.entity)),n==="weather"&&!r.entity?.startsWith("weather.")&&(r.entity=Object.keys(i?.states||{}).find(a=>a.startsWith("weather."))),n==="wind_rose"&&!r.entity?.startsWith("sensor.")&&(r.entity=Object.keys(i?.states||{}).find(a=>a.startsWith("sensor.")&&/wind|direction/.test(a))),n==="activities"&&!Array.isArray(r.items)&&(r.items=r.entity?[{entity:r.entity}]:[]),["compact","square"].includes(n)&&!r.entity){let a=r.items?.find(o=>o?.entity)?.entity??Object.keys(i?.states||{}).find(o=>o.startsWith("sensor."))??Object.keys(i?.states||{})[0];a&&(r.entity=a)}break;case"alert_badge":{n===!0&&e.alert_manager===!1?delete r.alert_manager:r.alert_manager={...We(e.alert_manager)?e.alert_manager:{},show_badge:n};break}case"image_url":{let a=cr(e);We(e[a])?(r[a]={...e[a]},Je(r[a],"image",n)):Je(r,a,n);break}case"secondary_entity":case"secondary_attribute":case"secondary_text":{if(!We(e.secondary)&&t==="secondary_text")Je(r,"secondary",n);else{let a=We(e.secondary)?{...e.secondary}:{};Je(a,t.slice(10),n),Object.keys(a).length?r.secondary=a:delete r.secondary}break}case"square_mode":Je(r,"controls",n==="measure"?"measure":void 0);break;case"visibility_preset":n==="always"?delete r.visibility:n==="active"?r.visibility=[{condition:"state",state_not:[...lr]}]:(n==="on"||n==="playing")&&(r.visibility=[{condition:"state",state:n}]);break;default:Je(r,t,n)}return r}var Zt={...Di,layout:["Présentation","Layout"],entity:["Entité","Entity"],name:["Nom","Name"],icon:["Icône","Icon"],alert_badge:["Afficher le badge d’alerte","Show alert badge"],hide_empty:["Masquer le carrousel vide","Hide empty carousel"],secondary_text:["Texte secondaire ou entité","Secondary text or entity"],secondary_entity:["Entité secondaire","Secondary entity"],secondary_attribute:["Attribut secondaire","Secondary attribute"],image_url:["URL de l’illustration","Artwork URL"],compact_mode:["Disposition","Arrangement"],controls:["Commandes","Controls"],value_style:["Style de la valeur","Value style"],square_mode:["Disposition","Arrangement"],auto_height:["Hauteur automatique","Automatic height"],color:["Couleur","Color"],control:["Commande intégrée","Inline control"],visibility_preset:["Afficher cette activité","Show this activity"],type:["Type de sous-bouton","Sub-button type"],show_state:["Afficher l’état","Show state"],tap_action:["Appui","Tap"],hold_action:["Appui long","Hold"],double_tap_action:["Double appui","Double tap"],actions:["Actions","Actions"],appearance:["Apparence","Appearance"],items:["Activités","Activities"],sub_buttons:["Sous-boutons","Sub-buttons"],addItem:["Ajouter une activité","Add activity"],addSub:["Ajouter un sous-bouton","Add sub-button"],newItem:["Nouvelle activité","New activity"],newSub:["Nouveau sous-bouton","New sub-button"],remove:["Supprimer","Remove"],up:["Monter","Move up"],down:["Descendre","Move down"]},ur={...$i,family:Vi,preset:Ui,layout:[["compact","Compact","Compact"],["square","Carré","Square"],["activities","Activités","Activities"]],controls:[["auto","Automatiques","Automatic"],["none","Aucune","None"],["toggle","Interrupteur","Switch"],["number","Nombre","Number"],["cover","Volet","Cover"],["climate","Thermostat","Thermostat"],["media","Lecteur multimédia","Media player"],["select","Liste","Select"]],compact_mode:[["default","Standard","Standard"],["value","Valeur en grand","Large value"]],value_style:[["text","Texte","Text"],["button","Bouton","Button"]],square_mode:[["default","Standard","Standard"],["measure","Mesure","Measurement"]],control:[["auto","Automatique","Automatic"],["none","Aucune","None"],["power","Marche / arrêt","Power"],["play_pause","Lecture / pause","Play / pause"],["volume","Volume","Volume"]],visibility_preset:[["always","Toujours","Always"],["active","Quand elle est active","When active"],["on","Quand elle est allumée","When on"],["playing","Pendant la lecture","While playing"]],type:[["default","Standard","Standard"],["switch","Interrupteur","Switch"]]};function or(e,t,n){let i=n??ur[e],r;return i?r={select:{mode:"dropdown",options:i.map(([a,o,s])=>({value:a,label:t?s:o}))}}:["entity","secondary_entity","calendar"].includes(e)||e.endsWith("_entity")?r={entity:{}}:["room_control_columns","footer_width","footer_bottom_offset","mobile_margin"].includes(e)?r={number:{mode:"box",min:0}}:e==="stations"?r={select:{options:[],custom_value:!0,multiple:!0}}:e==="lights"?r={entity:{domain:"light",multiple:!0}}:["information","scenes","palette"].includes(e)?r={object:{}}:e==="icon"?r={icon:{}}:["alert_badge","hide_empty","auto_height","show_state","media_progress"].includes(e)?r={boolean:{}}:e.endsWith("_action")?r={ui_action:{}}:r={text:{}},{name:e,label:Zt[e][t],selector:r}}var sr=e=>typeof e=="string"?{entity:e}:e||{},Jn=["tap_action","hold_action","double_tap_action"],Gt;function No(){return customElements.get("ha-form")?Promise.resolve():(Gt||(Gt=(async()=>{if(await(await(await window.loadCardHelpers()).createCardElement({type:"entities",entities:[]})).constructor.getConfigElement(),!customElements.get("ha-form"))throw new Error("Home Assistant form unavailable")})().finally(()=>{Gt=void 0})),Gt)}var Xn=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._forms=[]}setConfig(t){this._config=t,this._render()}set hass(t){let n=(t?.language||t?.locale?.language||"en").startsWith("fr")?0:1;if(this._hass=t,n!==this._language&&(this._structure=void 0),this._language=n,!this._structure)this._render();else{for(let{form:i}of this._forms)i.hass=t;this._custom?.forEach(({element:i})=>{i.hass=t})}}connectedCallback(){this._loadError=!1,this._render()}_loadForm(){this._loading||this._loadError||(this._loading=!0,No().then(()=>{this._loading=!1,this._render()},()=>{if(this._loading=!1,this._loadError=!0,!this.isConnected)return;let t=document.createElement("p");t.setAttribute("role","alert"),t.textContent=this._language?"The Home Assistant form could not be loaded.":"Le formulaire Home Assistant n’a pas pu être chargé.",this.shadowRoot.replaceChildren(t),this._button(this.shadowRoot,this._language?"Retry":"Réessayer",()=>{this._loadError=!1,this._render()})}))}_emit(t){Ge(this._config,t)||(this._config=t,this._render(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0})))}_details(t,n,i){let r=document.createElement("details");r.dataset.key=i,r.open=this._open.has(i);let a=document.createElement("summary");return a.textContent=n,r.append(a),t.append(r),r}_form(t,n,i,r){let a=document.createElement("ha-form");a.hass=this._hass,a.schema=n.map(o=>Array.isArray(o)?or(o[0],this._language,o[1]):or(o,this._language)),a.computeLabel=o=>o.label,a.addEventListener("value-changed",o=>{if(o.stopPropagation(),o.target!==a||!o.detail?.value)return;let s=i(),l=s;for(let{name:d}of a.schema){let c=Zn(s,d),p=o.detail.value[d];p===void 0&&(c===void 0||!Object.hasOwn(a.data,d))||c==null&&(p===""||p===!1)||Ge(c,p)||(l=dr(l,d,p,this._hass))}l!==s&&r(l)}),this._forms.push({form:a,read:i}),t.append(a)}_button(t,n,i,{icon:r,disabled:a}={}){let o=document.createElement("button");if(o.type="button",o.disabled=!!a,o.title=n,r){o.setAttribute("aria-label",n);let s=document.createElement("ha-icon");s.icon=r,o.append(s)}else o.textContent=n;o.addEventListener("click",i),t.append(o)}_list(t,n){let i=n==="items"&&this._config.layout==="navigation",r=n==="items"&&!i,a=this._config[n]||[];if(!Array.isArray(a)||a.some(c=>c?.buttons)||!r&&!this._config[n]&&this._config.sub_button)return;let o=c=>Zt[c][this._language],s=document.createElement("section"),l=document.createElement("h3");l.textContent=o(i?"links":n),s.append(l),t.append(s);let d=this._draft?.key===n;for(let c=0;c<a.length+ +!!d;c++){let p=c>=a.length,f=()=>sr(p?this._draft?.item:this._config[n]?.[c]),h=f(),b=o(i?"newLink":r?"newItem":"newSub"),y=this._details(s,h.name||this._hass.states?.[h.entity]?.attributes.friendly_name||h.entity||b,n+c);y.firstElementChild.dataset.row=String(c),p&&(y.open=!0);let m=u=>{if(p&&!(i?u.path||u.tap_action:u.entity)){this._draft.item=u,this._render();return}if(r&&!u.entity)return;let A=[...this._config[n]||[]];A[c]=u,p&&(this._draft=void 0),this._emit({...this._config,[n]:A})},v=this._config.layout==="square"?["badge","Badge","Badge"]:["mode_badge","Badge de mode","Mode badge"],k=i?["name","icon","path","entity"]:r?["entity","name","control","icon","image_url"]:["entity","name",["type",[...ur.type,v]],"icon","show_state"];r&&Gn(h.visibility)!=="custom"&&k.push("visibility_preset"),this._form(y,k,f,m),this._form(this._details(y,o("actions"),n+c+"actions"),Jn,f,m);let _=document.createElement("div");_.className="tools",y.append(_);let C=u=>{if(p){this._draft=void 0,this._render();return}let A=[...this._config[n]],[P]=A.splice(c,1);u&&A.splice(c+u,0,P),this._structure=void 0,this._emit({...this._config,[n]:A})};p||(this._button(_,o("up"),()=>C(-1),{icon:"mdi:arrow-up",disabled:c===0}),this._button(_,o("down"),()=>C(1),{icon:"mdi:arrow-down",disabled:c===a.length-1})),this._button(_,o("remove"),()=>C(0),{icon:"mdi:delete-outline"})}this._button(s,o(i?"addLink":r?"addItem":"addSub"),()=>{this._draft={key:n,item:{}},this._render()},{disabled:!!d})}_component(t,n,i){let r=document.createElement(n),a=i&&"signature_"+i;r.addEventListener("value-changed",o=>{if(o.target!==r)return;if(o.stopPropagation(),!i){this._emit(o.detail.value);return}let s={...this._config};delete s[a],Je(s,i,o.detail.value),this._emit(s)}),this._custom.push({element:r,option:i,alias:a}),t.append(r)}_render(){if(!this._config||!this._hass||!this.isConnected)return;if(!customElements.get("ha-form")){this._loadForm();return}let t=this._config,n=t.layout||"compact",i=n==="activities",r=n==="navigation",a=i||r?"items":"sub_buttons",o=On(n),s=!t.preset&&["compact","square"].includes(n),l=["weather","flow"].includes(o);this._draft&&this._draft.key!==a&&(this._draft=void 0);let d=t[a],c=JSON.stringify([this._language,n,t.preset,t.mode,We(t.secondary),Array.isArray(d)?d.map(h=>[!!h?.buttons,Gn(h?.visibility)==="custom"]):typeof d,!!t.sub_button,!!this._draft]),p=()=>this._config,f=h=>this._emit(h);if(this._structure!==c){this._open=new Set([...this.shadowRoot.querySelectorAll("details[open]")].map(v=>v.dataset.key)),this._structure=c,this._forms=[],this._custom=[];let h=document.createElement("style");h.textContent=":host{display:block;color:var(--primary-text-color)}ha-form,section,details{display:block;margin-block:8px}details{border:1px solid var(--divider-color);border-radius:12px;padding:8px 12px}summary{cursor:pointer;min-height:32px;line-height:32px}h3{font-size:1rem;font-weight:600;margin:16px 0 4px}.tools{display:flex;gap:4px;justify-content:flex-end}button{min-height:40px;padding:4px 12px;border:0;border-radius:12px;background:var(--secondary-background-color);color:var(--primary-text-color);font:inherit;cursor:pointer}button:disabled{opacity:.42;cursor:default}button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color)}button ha-icon{--mdc-icon-size:18px}";let b=document.createElement("div");this.shadowRoot.replaceChildren(h,b);let y=v=>Zt[v][this._language];this._form(b,["family",...i?[]:[["layout",Hi.filter(([v])=>tt[o].includes(v))]]],p,f),["compact","panel"].includes(n)&&this._form(b,["preset"],p,f),this._form(b,i?["name","hide_empty","alert_badge"]:r||n==="flow"||n==="energy_balance"?["name","alert_badge"]:["entity","name","icon","alert_badge"],p,f);let m=Ki(t);if(m.length&&this._form(b,m,p,f),l&&this._component(b,"signature-data-editor"),s){let v=n==="square"?["square_mode","auto_height"]:["compact_mode","value_style","controls"];this._form(b,v,p,f);let k=this._details(b,y("appearance"),"appearance"),_=We(t.secondary)?["secondary_entity","secondary_attribute","secondary_text"]:["secondary_text"];this._form(k,["image_url","color",..._],p,f),this._form(this._details(b,y("actions"),"actions"),Jn,p,f)}!s&&!i&&!r&&!l&&(this._form(this._details(b,y("appearance"),"appearance"),["image_url","color"],p,f),this._form(this._details(b,y("actions"),"actions"),Jn,p,f)),l||this._list(b,a);for(let v of["pin","reactions"]){let k=this._details(b,y(v),v),_=()=>{!k.open||k.children.length>1||(this._component(k,"signature-"+v+"-editor",v),this._refreshCustom())};k.addEventListener("toggle",_),_()}}for(let{form:h,read:b}of this._forms){let y={},m=b();for(let{name:v}of h.schema){let k=Zn(m,v);k!==void 0&&(y[v]=k)}Ge(h.data,y)||(h.data=y)}this._refreshCustom();for(let h of this.shadowRoot.querySelectorAll("summary[data-row]")){let b=sr(d?.[Number(h.dataset.row)]||this._draft?.item);h.textContent=b.name||this._hass.states?.[b.entity]?.attributes.friendly_name||b.entity||Zt[r?"newLink":i?"newItem":"newSub"][this._language]}}_refreshCustom(){this._custom?.forEach(({element:t,option:n,alias:i})=>{t.hass=this._hass,n&&(t.cardConfig=this._config),t.value=n?this._config[n]??this._config[i]:this._config})}};customElements.get("signature-card-editor")||customElements.define("signature-card-editor",Xn);var pr=`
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
`;var Xt=new WeakMap,mr={action:"none"},fr={action:"more-info"};function be(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function Yn(e,t){e.textContent!==t&&(e.textContent=t)}function st(e,t,n,i){let r=Number(e??t);return Number.isFinite(r)?Math.min(i,Math.max(n,r)):t}function Lo(e){return{width:st(e.footer_width,420,120,2400),bottom:st(e.footer_bottom_offset,16,0,500),margin:st(e.mobile_margin,24,0,48),blur:st(e.blur,18,0,32),opacity:st(e.opacity,45,0,100)}}function Po(e){return e.tap_action!==void 0?e.tap_action?.action==="navigate"?e.tap_action.navigation_path:void 0:e.path}function jo(e,t){let n=new URL(t),i=o=>o.replace(/\/+$/,"")||"/",r=i(n.pathname),a=-1;for(let[o,s]of e.entries()){let l=Po(s);if(typeof l!="string"||!l.startsWith("/")||l.startsWith("//"))continue;let d=i(new URL(l,n).pathname);if(d===r)return o;a<0&&d.split("/")[1]&&d.split("/")[1]===r.split("/")[1]&&(a=o)}return a}function hr(e){return Array.isArray(e)?e.flatMap(t=>typeof t=="string"?[{entity:t}]:!t||typeof t!="object"?[]:Array.isArray(t.group)?hr(t.group).map(n=>({...n,visibility:[...t.visibility||[],...n.visibility||[]]})):[t]):[]}function To(e){let n=e.layout==="navigation"?e.items??e.sub_button?.bottom:e.sub_buttons??e.sub_button?.main??e.sub_button,i=e.sub_button_styles||{};return hr(n).map((r,a)=>{let o={...i[r.css_class]??i[a+1],...r},s=o.tap_action??(o.path?{action:"navigate",navigation_path:o.path}:o.entity?fr:mr);return{...o,tap_action:s}})}function Io(e){for(let t=e;t;t=t.parentElement||t.getRootNode()?.host)if(t.localName==="ha-panel-lovelace")return t}function gr(e){if(!e.visible)return;let t=jo(e.visible,window.location.href);for(let[n,i]of e.visible.entries()){let r=e.rows[i.index].control;n===t?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")}}function Oo(e){let t=()=>gr(e),n=["location-changed","popstate","hashchange"];for(let r of n)window.addEventListener(r,t);e.stopRoutes=()=>{for(let r of n)window.removeEventListener(r,t)};let i=Io(e.root.host);if(i){let r=()=>{let a=i.getBoundingClientRect();e.card.style.setProperty("--panel-left",a.left+"px"),e.card.style.setProperty("--panel-width",a.width+"px")};r(),e.observer=new ResizeObserver(r),e.observer.observe(i)}}function Fo(e,t,n){let i=be("style");i.textContent=pr;let r=t==="navigation",a=be("ha-card",r?"structure-nav":"structure-header"),o=be(r?"nav":"div",r?"":n,a),s={root:e,card:a,frame:o,rows:[],rules:new Map,layout:t,variant:n};if(!r){let l=be(n==="section"?"h2":"h1","heading",o);s.heading=be("button","",l),s.headingArt=be("span","glyph",s.heading),s.headingText=be("span","label",s.heading),s.headingAlert=be("span","status",s.heading)}return s.group=be("div","group",o),r&&(s.empty=be("span","empty",o)),e.replaceChildren(i,a),Xt.set(e,s),r&&Oo(s),s}function Ro(e){let t=be("button","item",e.group),n=be("span","glyph",t),i=be("span","caption",t),r=be("span","status",t);return{control:t,art:n,caption:i,badge:r}}function qo(e,t,n){if(!n){t.wrapper&&(t.wrapper.replaceWith(t.control),t.chevron.remove(),t.wrapper=t.select=t.chevron=t._options=void 0,t.control.classList.remove("select-face")),t.control.removeAttribute("tabindex");return}if(t.select)return;let i=be("div","item select-item");t.control.replaceWith(i),i.append(t.control),t.wrapper=i,t.control.classList.add("select-face"),t.chevron=de("mdi:chevron-down"),t.chevron.className="chevron",t.control.append(t.chevron),t.select=be("select","",i),t.select.addEventListener("change",()=>{let{entity:r}=t.item,a=r.split(".")[0],o=t.select.value;t.select.value=e.hass.states?.[r]?.state??"",ye(e.hass,e.root.host,r,{action:"perform-action",perform_action:a+".select_option",target:{entity_id:r},data:{option:o}},t.select)})}function br(e,t,n,i){let r=t.states?.[n],a=i.icon??r?.attributes?.icon,o=i.show_icon!==!1&&!!(a||n);e.hidden=!o,o&&((e._icon!==a||e._entity!==n||!e.firstChild)&&(e._icon=a,e._entity=n,e.replaceChildren(a?de(a):Ne(t,n,{}))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=r))}function yr(e,t,n,i){let r=[...new Set([i,...Object.keys(n?.entities||{})].filter(Boolean))],a=r.length&&re(t,{alert_manager:n},r);e.hidden=!a,!a&&e.firstChild&&e.replaceChildren(),a&&e.replaceChildren(a)}function Bo(e,t,n,i,r){let{hass:a,root:o,config:s}=e,l=n.entity,d=a.states?.[l],c=!i&&/^(input_select|select)\./.test(l)&&(n.type==="select"||n.select_attribute==="options");qo(e,t,c),t.item=n,t.control.dataset.pinIndex=String(r+1),t.select&&(t.select.dataset.pinIndex=t.control.dataset.pinIndex);let p=n.name??d?.attributes?.friendly_name??"",f=n.show_state||n.show_attribute||n.attribute||c?Ae(a,l,n.attribute):"",h=[n.show_name===!0||!i&&n.show_name!==!1&&n.name?p:"",f].filter(Boolean).join(" · ");Yn(t.caption,h),t.caption.hidden=!h;let b=[p||(i?n.path||n.tap_action?.navigation_path:l)||"",f].filter(Boolean).join(" · ")||n.icon||"—";if(t.control.setAttribute("aria-label",b),t.control.title=b,br(t.art,a,l,n),t.control.classList.toggle("metric",e.variant==="section"&&n.type==="metric"),c){let y=d?.attributes?.options||[];t._options!==y&&(t.select.replaceChildren(...y.map(m=>new Option(m,m))),t._options=y),t.select.value=d?.state??"",t.select.setAttribute("aria-label",b),t.select.disabled=!y.length,t.control.tabIndex=-1,t.control.setAttribute("aria-hidden","true")}else t.control.removeAttribute("aria-hidden");if(!i){ke(t.art,{...n,show_background:!1},a,l),!n.color&&!n.icon_color&&!n.color_thresholds&&(t.art.style.color="");let y=n.color_thresholds?t.art.style.color:Z(n.background||n.color,""),m=t.wrapper||t.control;m.style.backgroundColor=n.show_background===!1||n.color_thresholds?.background===!1?"transparent":y?`color-mix(in srgb, ${y} 16%, var(--surface))`:"",m.style.opacity=n.opacity==null?"":String(st(n.opacity,1,0,1))}Q(t.control,a,o.host,l,n),t.control.disabled=c||n.tap_action?.action==="none"&&!n.hold_action&&!n.double_tap_action,yr(t.badge,a,ut(s.alert_manager,n.alert_manager),l)}function Wo(e,t){if(e.connection!==e.hass.connection){for(let a of e.rules.values())a.release();e.rules.clear(),e.connection=e.hass.connection}let n=new Map;function i(a,o){if(!a||a.enabled===!1)return;if(!mt(a)){if(Array.isArray(a.conditions))for(let c of a.conditions)i(c,o);return}let s=qt(a,o),l=JSON.stringify(s);if(n.set(a,l),e.rules.has(l)||!e.connection?.subscribeMessage)return;let d={active:!0,release(){this.active=!1,this.stop?.()}};e.rules.set(l,d),Promise.resolve(e.connection.subscribeMessage(c=>{!d.active||c.result===d.result||(d.result=c.result,queueMicrotask(()=>{d.active&&e.root.host.isConnected&&xr(e)}))},{type:"subscribe_condition",condition:s})).then(c=>{d.active?d.stop=c:c()}).catch(()=>{})}for(let a of t)if(Array.isArray(a.visibility))for(let o of a.visibility)i(o,a.entity);let r=new Set(n.values());for(let[a,o]of e.rules)r.has(a)||(o.release(),e.rules.delete(a));return n}function xr(e){let{hass:t,config:n,card:i}=e,r=e.layout==="navigation";e.itemsConfig!==n&&(e.items=To(n),e.itemsConfig=n);let a=e.items,o=Wo(e,a),s=[];for(a.forEach((l,d)=>{let c=e.rows[d]??(e.rows[d]=Ro(e)),p=we(t,l.visibility,l.entity,f=>e.rules.get(o.get(f))?.result);p&&Bo(e,c,l,r,d),(c.wrapper||c.control).hidden=!p,p&&s.push({...l,index:d})});e.rows.length>a.length;){let l=e.rows.pop();(l.wrapper||l.control).remove()}if(e.group.hidden=!s.length,e.visible=s,r){e.frame.setAttribute("aria-label",n.name||"Navigation");let l=!!(e.root.host.editMode||e.root.host.preview);i.classList.toggle("inline",l),i.hidden=!s.length&&!l,e.empty.hidden=!!s.length,!s.length&&l&&Yn(e.empty,(t.language||"en").startsWith("fr")?"Ajouter une destination":"Add a destination");let d=Lo(n);for(let[c,p]of Object.entries(d))i.style.setProperty("--"+c,c==="opacity"?p+"%":p+"px");gr(e)}else{let l=n.entity,d=n.name??t.states?.[l]?.attributes?.friendly_name??l??"";Yn(e.headingText,String(d)),e.heading.setAttribute("aria-label",String(d)),br(e.headingArt,t,l,n),!n.icon&&n.show_icon!==!0&&e.variant==="page"&&(e.headingArt.hidden=!0),(n.color||n.icon_color||n.color_thresholds||n.icon_opacity_unavailable!=null)&&ke(e.headingArt,{...n,show_background:!1},t,l);let c=n.tap_action??(l?fr:mr);e.heading.disabled=c.action==="none"&&!n.hold_action&&!n.double_tap_action,Q(e.heading,t,e.root.host,l,{...n,tap_action:c}),yr(e.headingAlert,t,n.alert_manager,l)}}function vr(e,t,n,i){let r=i==="header"&&t.variant==="section"?"section":"page",a=Xt.get(e);(!a||a.layout!==i||a.variant!==r||a.card.parentNode!==e)&&(Yt(e),a=Fo(e,i,r)),a.config=t,a.hass=n,xr(a)}var wr=(e,t,n)=>vr(e,t,n,"header"),_r=(e,t,n)=>vr(e,t,n,"navigation");function Yt(e){let t=Xt.get(e);if(t){Xt.delete(e),t.stopRoutes?.(),t.observer?.disconnect();for(let n of t.rules.values())n.release()}}var kr=new WeakMap,Qt=new Map;function Ze(e,t){let n=Qt.get(t);n||(n=new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}),Qt.size>=32&&Qt.clear(),Qt.set(t,n));let i=s=>Object.fromEntries(n.formatToParts(s).filter(l=>l.type!=="literal").map(l=>[l.type,Number(l.value)])),r=i(e),a=Date.UTC(r.year,r.month-1,r.day),o=a;for(let s=0;s<3;s++){let l=i(o),d=Date.UTC(l.year,l.month-1,l.day,l.hour,l.minute,l.second)-o,c=a-d;if(c===o)break;o=c}return o}function en(e,t,n,i=Date.now()){let r=[...new Set(t)].sort();if(!r.length||r.length>16||typeof e?.callWS!="function")return Promise.resolve(null);let a;try{a=Ze(i,n)}catch{return Promise.resolve(null)}let o=e.connection||e,s=kr.get(o);s||kr.set(o,s=new Map);let l=JSON.stringify([e.user?.id,n,a,r]),d=s.get(l);if(d&&(d.pending||i-d.at<6e4))return d.promise;s.size>=128&&s.delete(s.keys().next().value);let c={at:i,pending:!0},p={type:"recorder/statistics_during_period",start_time:new Date(a).toISOString(),end_time:new Date(i).toISOString(),statistic_ids:r,period:"5minute",types:["change"]};return c.promise=Promise.resolve().then(()=>e.callWS(p)).then(f=>{let h=new Map;for(let b of r){let y=null;for(let m of Array.isArray(f?.[b])?f[b]:[]){let v=new Date(m.start).getTime();v>=a&&v<i&&Number.isFinite(m.change)&&(y=(y??0)+m.change)}h.set(b,y)}return h}).catch(()=>null).finally(()=>{c.pending=!1}),s.set(l,c),c.promise}function Qn(e){return!Array.isArray(e)||!e.every(t=>typeof t=="string"&&t.trim())?null:[...new Set(e.map(t=>t.trim()))]}function bt(e){if(!e)return null;let t=Qn(e.statistic_ids),n=Qn(e.subtract_statistic_ids??[]),i=Qn(e.part_statistic_ids??[]),r=e.operation??"sum",a=e.factor??1;if(!t?.length||!n||!i||!Number.isFinite(a)||a<=0||n.some(s=>t.includes(s))||!["sum","remaining_percentage"].includes(r)||(r==="remaining_percentage"?!i.length||i.some(s=>!t.includes(s)):i.length))return null;let o=[...new Set([...t,...n,...i])];return o.length>16?null:{total:t,subtract:n,part:i,operation:r,ids:o,factor:e.negate===!0?-a:a}}function ei(e,t){if(!e||!t||e.ids.some(r=>!Number.isFinite(t.get(r))))return null;let n=r=>r.reduce((a,o)=>a+t.get(o),0),i=n(e.total)-n(e.subtract);if(e.operation==="remaining_percentage"){if(i<=0)return null;i=Math.max(0,Math.min(100,100*(1-n(e.part)/i)))}return i*e.factor}var Sr=`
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
.panel.strip .body {grid-template-columns:minmax(0,1fr)}
.strip .metric {position:relative}.strip .inline-commands {margin-top:4px}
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
  .panel.strip .metrics {display:grid;gap:6px}
  .strip .metric {display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center}
  .strip .metric .inline-commands {grid-column:2;grid-row:1/4}
}
@container(max-width:300px){.room,.panel:not(.expanded){--art:min(var(--signature-illustration-size,80px),25cqw)}.metrics{gap:4px}}
`;var xt=new WeakMap,Xe={action:"more-info"},Ie={action:"none"},vt=e=>e===!0||e==="true",Do=e=>["off","idle","standby","closed","unknown","unavailable"].includes(e),nn=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function H(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function De(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function Cr(e,t,n){if(t=String(t??""),!(e._value===t&&e._bold===n)){if(e._value=t,e._bold=n,!n){De(e,t);return}e.replaceChildren(...t.split(/\*\*(.+?)\*\*/g).map((i,r)=>{if(!(r%2))return document.createTextNode(i);let a=H("strong");return a.textContent=i,a}))}}function lt(e,t,n,i,r){let a=i?.tap_action??r;e.disabled=(!a||a.action==="none")&&!i?.hold_action&&!i?.double_tap_action,Q(e,t.hass,t.root.host,n,{...i,tap_action:a||Ie})}function Er(e){let t=e.sub_button||{},n=e.sub_buttons??(Array.isArray(t)?t:[...t.main||[],...t.bottom||[]]);return Array.isArray(n)?n.flatMap(r=>Array.isArray(r?.buttons)?r.buttons:[r]).map((r,a)=>{let o=typeof r=="string"?{entity:r}:r;if(!o||typeof o!="object")return null;let s=e.sub_button_styles?.[o.css_class]??e.sub_button_styles?.[a+1];return{...o,...s,entity:o.entity||e.entity,index:a+1}}).filter(Boolean):[]}function wt(e,t){return String(e.css_class||"").split(/\s+/).includes(t)}function Vo(e,t){let n=Er(e).filter(f=>we(t,f.visibility??f.conditions,f.entity)),i=n.find(f=>wt(f,"room-temperature")),r=n.find(f=>wt(f,"room-humidity")),a=e.room_mode==="illustrated"||!e.room_mode&&!!(e.illustration||e.image),o=(f,h,b)=>f?{...f,label:"",cls:b}:h?{entity:h,label:"",cls:b}:null,s=o(i,e.temperature_entity,"room-temperature"),l=o(r,e.humidity_entity,"room-humidity"),c=(e.state!=null||e.entity&&(e.show_state??!s))&&e.show_state!==!1?{...e,label:"",cls:"state",icon:null}:null,p=c?[c]:[s,a?null:l].filter(Boolean);return{illustrated:a,metrics:p,buttons:n.filter(f=>f!==i&&f!==r)}}function Ho(e,t){let n=e.title||(e.variant==="heading"?e.name:""),i=e.primary_enabled==null||vt(e.primary_enabled),r=[];i&&e.show_state!==!1&&(e.entity||e.state!=null||e.statistics)&&r.push({...e,label:n&&e.show_name!==!1&&n!==e.name?e.name:"",icon:e.metric_icon,primary:!0,slot:1,tap_action:e.value_tap_action});for(let[a,o]of(Array.isArray(e.information)?e.information:[]).entries())if(o&&typeof o=="object"&&(o.enabled==null||vt(o.enabled))&&we(t,o.visibility,o.entity)&&r.push({...o,label:o.name,slot:a+2}),r.filter(s=>!s.primary).length===2)break;return r}function zr(e,t){let n=e.states[t.entity],i=n?.attributes||{},r=["playing","paused","buffering"].includes(n?.state)||n?.state==="on"&&i.media_title&&i.media_title!==i.source,a=t.state??(r&&(i.media_title||i.app_name)||Ae(e,t.entity)),o=[r&&(i.media_artist||i.media_series_title),i.source,je(e,t.secondary,t.entity).text],s=new Set([String(a).trim().toLowerCase()]),l=o.flatMap(d=>d?String(d).split("·"):[]).map(d=>d.trim()).filter(d=>{let c=d.toLowerCase();return!d||s.has(c)?!1:(s.add(c),!0)}).join(" · ");return{active:!!r,title:a,detail:l}}function ti(e,t,n,i){let r=t.states[n],a=JSON.stringify([n,i.icon,i.image,i.illustration,t.themes?.darkMode,r?.attributes?.icon,r?.attributes?.entity_picture]);a!==e._artKey&&(e._artKey=a,e.replaceChildren(Ne(t,n,i))),e.firstChild?.localName==="ha-state-icon"&&(e.firstChild.hass=t,e.firstChild.stateObj=r)}function Uo(e){let t=H("style");t.textContent=Sr;let n=H("ha-card"),i=H("button","surface",n),r=H("div","body",n),a=H("div","header",r),o=H("div","glyph",a),s=H("div","name",a),l=H("div","metrics",r),d=H("button","detail",r),c=H("div","art",r),p=H("div","art-inner",c),f=H("button","art-trigger",c),h=H("div","badges",a),b=H("div","alert",r),y=H("div","footer",n),m=H("div","commands",y),v=H("div","native",y),k=H("div","progress",n),_=H("span","elapsed",k),C=H("progress","",k),u=H("span","total",k),A={root:e,card:n,surface:i,body:r,header:a,glyph:o,name:s,metrics:l,detail:d,artwork:c,artInner:p,artButton:f,badges:h,alert:b,footer:y,commands:m,native:v,progress:k,elapsed:_,bar:C,total:u,rows:new Map,subs:new Map};return e.replaceChildren(t,n),xt.set(e,A),A}function Mr(e,t,n,i){let r=xt.get(e);(!r||r.card.parentNode!==e)&&(rn(e),r=Uo(e)),r.config=t,r.hass=n;let a=r.card;a.className=i,a.classList.toggle("multiline",!!t.multiline),a.classList.toggle("no-hover",t.hover===!1||t.room_hover===!1),a.style.setProperty("--accent",Z(t.color));let o=Z(t.border_color,"");a.style.boxShadow=o?"inset 0 0 0 2px "+o:"";let s="";vt(t.color_background)&&(s="color-mix(in srgb,var(--accent) 16%,var(--surface))"),a.style.setProperty("--base-background",s||"var(--surface)"),a.style.backgroundColor="var(--base-background)";let l=ie(t),d=re(n,t,l);return r.alert.replaceChildren(...d?[d]:[]),r.badges.classList.toggle("with-alert",!!d),ge(a,n,t,l),lt(r.surface,r,t.entity,t,nn(t.entity)?Xe:Ie),r.surface.setAttribute("aria-label",t.title||t.name||n.states[t.entity]?.attributes.friendly_name||t.entity||"Signature"),r}function Nr(e,t,n){let{config:i,hass:r}=e;De(e.name,t),e.glyph.hidden=!n,n&&(ti(e.glyph,r,i.entity,{icon:i.icon}),ke(e.glyph,i,r,i.entity)),e.header.hidden=!t&&!n&&e.badges.hidden}function Lr(e,t,n){let{hass:i,config:r}=e;if(n){ti(e.artInner,i,r.entity,t);let s=e.artInner.firstChild;n=s?.dataset.artwork&&s.dataset.artwork!=="empty"}e.artwork.hidden=!n,e.body.classList.toggle("has-art",!!n);let a=T(t?.illustration?.width_ratio);e.card.style.setProperty("--art-ratio",a>0&&a<=1?a:1);let o=n?e.body:e.header;return e.badges.parentNode!==o&&o.append(e.badges),!!n}function $o(e){let t=H("div","metric"),n=H("div","label",t),i=H("button","value",t),r=H("span","metric-icon",i),a=H("span","number",i),o=H("span","unit",i),s=H("button","detail",t),l=H("div","inline-commands",t);return{el:t,label:n,value:i,glyph:r,number:a,unit:o,detail:s,inline:l}}function Ko(e,t){let n=String(e??"").trim();if(t)return{value:n,unit:t};let i=n.match(/^([+\-−]?[\d .,\u00a0\u202f]+)\s*([\p{L}°%€$£][^\d\s]*)$/u);return i?{value:i[1].trim(),unit:i[2]}:{value:n,unit:""}}function Ar(e,t,n){let i=Math.max(0,Math.min(6,Math.trunc(T(t.decimals)??2)));return{value:n===null?"—":new Intl.NumberFormat(e.locale?.language||e.language,{minimumFractionDigits:i,maximumFractionDigits:i}).format(n),unit:n===null?"":t.unit||""}}function yt(e,t,n,i){let{hass:r}=t,a;n.statistics?a=Ar(r,n.statistics,ei(bt(n.statistics),i)):a=n.state!=null?Ko(n.state,n.unit):Pe(r,n.entity,n.attribute),De(e.number,a.value),De(e.unit,n.unit??a.unit);let o=n.tap_action??(nn(n.entity)?Xe:Ie);lt(e.value,t,n.entity,{...n,tap_action:o,hold_action:n.hold_action??(nn(n.entity)?Xe:Ie)},o),e.value.setAttribute("aria-label",[n.label,a.value,n.unit??a.unit].filter(Boolean).join(" "));let s=je(r,n.secondary,n.entity);if(n.secondary_statistics&&n.statistics){let l=Ar(r,n.secondary_statistics,ei(bt(n.secondary_statistics),e.secondaryValid?i:null));s.text=[l.value,l.unit].filter(Boolean).join(" ")}Cr(e.detail,s.text,t.config.secondary_bold),e.detail.hidden=!s.text,lt(e.detail,t,s.entity||n.entity,{},s.entity?Xe:o),n.index?(e.value.dataset.pinIndex=n.index,e.detail.dataset.pinIndex=n.index):(delete e.value.dataset.pinIndex,delete e.detail.dataset.pinIndex)}function Pr(e,t,n){let{hass:i}=t;if(e.el.className="metric "+(n.cls||""),De(e.label,n.label),e.label.hidden=!n.label,e.glyph.hidden=!n.icon,n.icon&&(e.glyph._icon!==n.icon&&(e.glyph._icon=n.icon,e.glyph.replaceChildren(de(n.icon))),ke(e.glyph,{...n,show_background:!1},i,n.entity)),e.item=n,!n.statistics){e.request=null,yt(e,t,n,null);return}let r=bt(n.statistics),a=bt(n.secondary_statistics);if(!r){e.request=null,yt(e,t,n,null);return}let o=n.statistics.time_zone||i.config?.time_zone||"UTC",s=[...new Set([...r.ids,...a?.ids||[]])];e.secondaryValid=!!a&&s.length<=16&&(!n.secondary_statistics.time_zone||n.secondary_statistics.time_zone===o);let l=e.secondaryValid?s:r.ids,d=Date.now(),c;try{c=Ze(d,o)}catch{e.request=null,yt(e,t,n,null);return}let p=en(i,l,o,d);e.request!==p&&(e.request=p,e.changes=null,p.then(f=>{if(!(e.request!==p||!e.el.isConnected||xt.get(t.root)!==t)){if(Ze(Date.now(),o)!==c){Pr(e,t,e.item);return}e.changes=f,yt(e,t,e.item,f)}})),yt(e,t,n,e.changes)}function jr(e,t,n){e.children[n]!==t&&e.insertBefore(t,e.children[n]||null)}function Tr(e,t){let n=new Set;t.forEach((i,r)=>{let a=i.slot??i.cls??r;n.add(a);let o=e.rows.get(a);o||e.rows.set(a,o=$o(e)),jr(e.metrics,o.el,r),Pr(o,e,i)});for(let[i,r]of e.rows)n.has(i)||(r.request=null,r.el.remove(),e.rows.delete(i));e.metrics.hidden=t.length===0}function Jo(e,t){let n=t.sub_button_type==="select"||t.type==="select";if(n){let o=H("select","sub selector"),s={el:o,selector:n};return o.addEventListener("change",()=>{let l=s.item;if(o.disabled||!l)return;let d=l.entity.split(".")[0],c=d==="media_player"?"select_source":"select_option";ye(e.hass,e.root.host,l.entity,{action:"perform-action",perform_action:d+"."+c,target:{entity_id:l.entity},data:{[c==="select_source"?"source":"option"]:o.value}},o)}),s}let i=H("button","sub"),r=H("span","glyph",i),a=H("span","caption",i);return{el:i,glyph:r,caption:a,selector:!1}}function Go(e,t,n){let{hass:i}=t,r=e.el,a=i.states[n.entity],o=n.name??a?.attributes.friendly_name??n.entity??"",s=n.disabled!=null&&n.disabled!==!1&&n.disabled!=="false";if(e.item=n,r.dataset.pinIndex=n.index,r.setAttribute("aria-label",o||"Commande"),r.title=o,e.selector){let v=n.entity?.startsWith("media_player."),k=a?.attributes[v?"source_list":"options"]||[],_=JSON.stringify(k);_!==e.list&&(r.replaceChildren(...k.map(C=>new Option(C,C))),e.list=_),r.value=(v?a?.attributes.source:a?.state)??"",r.disabled=s||!k.length||!["media_player","select","input_select"].includes(n.entity?.split(".")[0]);return}let l=n.active==null?!!a&&!Do(a.state):vt(n.active),d=n.type==="badge"||wt(n,"room-status"),c=n.type==="switch"?"switch":"button";r.className=["sub",n.type||"",l?"active":""].join(" "),r.setAttribute("role",c),c==="switch"?r.setAttribute("aria-checked",String(l)):r.removeAttribute("aria-checked");let p=[];!d&&(n.show_name||n.name&&n.show_name!==!1||n.type==="command")&&p.push(o),!d&&(n.show_state||n.show_attribute||n.attribute)&&p.push(Ae(i,n.entity,n.attribute)),De(e.caption,p.join(" ")),e.caption.hidden=!p.length,e.glyph.hidden=n.show_icon===!1,ti(e.glyph,i,n.entity,{icon:n.icon});let f=t.config.room_auto_colors!==!1&&l&&a?.attributes?.rgb_color,h=Array.isArray(f)&&f.length===3&&f.every(Number.isFinite)?"rgb("+f.join(",")+")":void 0,b=n.color||h||(l?t.config.color:"var(--secondary-text-color)");r.style.setProperty("--accent",Z(b)),ke(e.glyph,{...n,color:b,show_background:!d&&n.show_background!==!1},i,n.entity);let y=Z(n.icon_outline_color,"");e.glyph.style.webkitTextStroke=y?"1.5px "+y:"";let m=c==="switch"?{action:"toggle"}:nn(n.entity)?Xe:Ie;lt(r,t,n.entity,n,m),s&&(r.disabled=!0),r.dataset.disabled=String(s),s&&Q(r,i,t.root.host,n.entity,{tap_action:Ie,hold_action:Ie,double_tap_action:Ie})}function Ir(e,t,n){let i=new Set,r=new Map;for(let a of t){let o=n(a,r);if(!o)continue;let s=a.index;i.add(s);let l=e.subs.get(s),d=a.sub_button_type==="select"||a.type==="select";(!l||l.selector!==d)&&(l?.el.remove(),l=Jo(e,a),e.subs.set(s,l));let c=r.get(o)||0;jr(o,l.el,c),Go(l,e,a),r.set(o,c+1)}for(let[a,o]of e.subs)i.has(a)||(o.el.remove(),e.subs.delete(a));return e.commands.hidden=!r.get(e.commands),e.badges.hidden=!r.get(e.badges),r}function Or(e,t){let n=e.config,i=t?JSON.stringify([n.entity,n.hide]):"";e.controlKey!==i&&(e.nativeControls?.dispose(),e.nativeControls=null,e.native.replaceChildren(),e.controlKey=i,t&&(e.nativeControls=Ft(e.native,{entity:n.entity,controls:"media",hide:n.hide},e.root.host))),e.nativeControls?.update(e.hass),t||(e.native.hidden=!0)}function Zo(e,t=Date.now()){let n=e?.attributes;if(!n||!Number.isFinite(n.media_duration)||n.media_duration<=0||!Number.isFinite(n.media_position)||n.media_position<0)return null;let i=Date.parse(n.media_position_updated_at),r=e.state==="playing"&&Number.isFinite(i),a=Math.min(n.media_duration,n.media_position+(r?Math.max(0,t-i)/1e3:0));return{position:Math.floor(a),duration:Math.floor(n.media_duration),ticking:r&&a<n.media_duration}}function tn(e){let t=Math.floor(e/3600),n=Math.floor(e/60)%60,i=String(e%60).padStart(2,"0");return(t?t+":"+String(n).padStart(2,"0"):n)+":"+i}function ni(e,t){let n=e.config,r=t&&n.media_layout==="aligned"&&n.media_progress===!0&&zr(e.hass,n).active?Zo(e.hass.states[n.entity]):null,a=t?null:T(n.progress?.value);e.progress.hidden=!r&&a===null,e.elapsed.hidden=e.total.hidden=!r,r?(De(e.elapsed,tn(r.position)),De(e.total,tn(r.duration)),e.bar.max=Math.max(1,r.duration),e.bar.value=r.position,e.bar.setAttribute("aria-label",tn(r.position)+" / "+tn(r.duration))):a!==null&&(e.bar.max=100,e.bar.value=Math.max(0,Math.min(100,a)),e.bar.setAttribute("aria-label",e.bar.value+" %")),e.bar.style.accentColor=Z(n.progress?.color,"var(--accent)"),r?.ticking&&!e.tick?e.tick=setInterval(()=>{e.root.host.isConnected?ni(e,!0):(clearInterval(e.tick),e.tick=null)},1e3):!r?.ticking&&e.tick&&(clearInterval(e.tick),e.tick=null)}function Fr(e,t,n){let i=Mr(e,t,n,"room"),r=Vo(t,n),a=Math.max(1,Math.min(6,Math.round(T(t.room_control_columns)??4)));i.card.style.setProperty("--columns",a),i.card.classList.toggle("illustrated",r.illustrated),i.card.classList.toggle("state-value",vt(t.room_state_as_value)),Lr(i,t,r.illustrated&&!!(t.illustration||t.image)),i.artButton.hidden=!0;let o=Z(t.icon_border_color,"");i.artInner.style.boxShadow=o?"inset 0 0 0 2px "+o:"",Tr(i,r.metrics);let s=je(n,t.secondary,t.entity);Cr(i.detail,s.text,t.secondary_bold),i.detail.hidden=!s.text,lt(i.detail,i,s.entity,{},s.entity?Xe:Ie);let l=t.room_measures_position==="header"&&!r.illustrated&&!s.text&&!r.metrics.some(f=>f.cls==="state");i.metrics.classList.toggle("in-header",l),i.header.classList.toggle("with-metrics",l);let d=Ir(i,r.buttons,f=>f.type==="badge"||wt(f,"room-status")?i.badges:i.commands),c=Math.ceil((d.get(i.commands)||0)/a),p=Math.max(0,c-(l?2:1))*48;i.card.style.minHeight=r.illustrated?"calc(max(148px,var(--art) + 68px) + "+p+"px)":(s.text?180:156)+p+"px",i.footer.classList.toggle("divider",t.room_show_divider!==!1),i.footer.hidden=i.commands.hidden,Nr(i,t.name??n.states[t.entity]?.attributes.friendly_name??"",!r.illustrated&&t.show_icon!==!1),Or(i,!1),ni(i,!1)}function Rr(e,t,n){let i=Mr(e,t,n,"panel"),r=t.entity?.startsWith("media_player."),a=!r&&["heading","strip"].includes(t.variant)?t.variant:"classic";i.card.classList.add(a),i.card.style.minHeight="",i.card.classList.toggle("media",!!r),i.detail.hidden=!0,i.header.classList.remove("with-metrics"),i.metrics.classList.remove("in-header"),i.footer.classList.remove("divider");let o=t,s;if(r){let f=["expanded","aligned"].includes(t.media_layout)?t.media_layout:"classic";i.card.classList.add(f);let h=zr(n,t),b=n.states[t.entity]?.attributes.entity_picture,y=f==="classic"||h.active;y?f==="expanded"&&(o={...t,illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!0}}):o={...t,icon:"mdi:speaker",illustration:{...typeof t.illustration=="object"?t.illustration:{image:t.illustration||t.image},media_artwork:!1}};let m=y&&o.illustration?.media_artwork===!0&&typeof b=="string"&&/^(?:\/(?!\/)|https?:\/\/)/i.test(b)&&!/[\x00-\x1f\x7f]/.test(b)?b:"";i.card.classList.toggle("art-tint",!!m),i.card.style.setProperty("--media-image",m?"url("+JSON.stringify(m)+")":"none"),s=[{entity:t.entity,state:h.title,secondary:h.detail,tap_action:t.value_tap_action,slot:1}]}else s=Ho(t,n);let l=!!(o.illustration||o.image);Lr(i,o,a!=="strip"&&l),i.artButton.hidden=!0,Tr(i,s);let d=Er(t).filter(f=>we(n,f.visibility??f.conditions,f.entity)),c=r&&d.find(f=>wt(f,"signature-media-open"));c&&!i.artwork.hidden?(i.artButton.hidden=!1,i.artButton.dataset.pinIndex=c.index,i.artButton.setAttribute("aria-label",c.name||"Détails"),lt(i.artButton,i,c.entity,c,Xe)):delete i.artButton.dataset.pinIndex,Ir(i,d,(f,h)=>f===c&&!i.artwork.hidden?null:f.type==="badge"?i.badges:a==="strip"&&f.column?i.rows.get(Number(f.column))?.inline:(h.get(i.commands)||0)<3?i.commands:null);let p=t.title||(t.show_name!==!1||a==="heading"?t.name??n.states[t.entity]?.attributes.friendly_name:"");Nr(i,p,!1),Or(i,r),ni(i,r),i.footer.hidden=i.commands.hidden&&i.native.hidden}function rn(e){let t=xt.get(e);if(t){xt.delete(e);for(let n of t.rows.values())n.request=null;clearInterval(t.tick),t.nativeControls?.dispose()}}function I(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function X(e,t){let n=String(t);e.textContent!==n&&(e.textContent=n)}function j(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&I(i,"class",t),i}function an(e,t){let n=j("style");n.textContent=t;let i=j("ha-card");return e.replaceChildren(n,i),i}function on(e,t,n){let i=new Set(ie(n));for(let o of Object.values(n.local||{})){let s=typeof o=="string"?o:o?.entity;s&&i.add(s)}let r=[...i],a=re(t,n,r);a?(e.badge||(e.badge=j("span","signature-weather-badge"),e.host.append(e.badge)),e.badge.replaceChildren(a)):e.badge&&(e.badge.remove(),e.badge=void 0),ge(e.host,t,n,r)}var _t=e=>e.locale?.language||e.language||globalThis.navigator?.language||"en",Xo={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"};function sn(e,t){let n=e.locale?.number_format,i=n==="system"?void 0:Xo[n]??_t(e);return new Intl.NumberFormat(i,{...t,useGrouping:n!=="none"})}var qr=`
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
`;var ln=new WeakMap,ii=e=>e&&!["unknown","unavailable"].includes(e.state);function Yo(e,t,n,i,r,a=r(i)){let o=Math.floor(i.getTime()/36e5)*36e5,s=e.filter(d=>d&&d.datetime!=null).map(d=>({...d,date:new Date(d.datetime)})).filter(d=>Number.isFinite(d.date.getTime())&&(t==="hourly"?d.date.getTime()>=o:r(d.date)>=a)).sort((d,c)=>d.date-c.date).slice(0,n),l=s.flatMap(d=>[T(d.temperature),T(d.templow)]).filter(d=>d!==null);return{records:s,minimum:l.length?Math.min(...l)-1:0,maximum:l.length?Math.max(...l)+1:1}}function Qo(e){let t=an(e,qr),n=j("div","sw-canvas"),i=j("div","sw-clock"),r=j("time"),a=j("span");i.append(r,a),i.hidden=!0;let o=j("div","sw-current"),s=j("ha-icon","sw-current-icon");s.setAttribute("aria-hidden","true");let l=j("div"),d=j("div","sw-name"),c=j("div","sw-condition");l.append(d,c);let p=j("button","sw-current-temperature");p.type="button";let f=j("span"),h=j("span","sw-current-unit");p.append(f,h),o.append(s,l,p);let b=j("div","sw-current-metrics"),y=j("div","sw-toolbar"),m=j("div","sw-tabs");I(m,"role","group"),y.appendChild(m);let v=j("div","sw-forecast"),k=j("div","sw-status");I(k,"role","status");let _=j("div","sw-detail");I(_,"aria-live","polite");let C=j("span","sw-detail-title");_.appendChild(C),n.append(i,o,b,y,v,k,_),t.appendChild(n);let u={host:t,canvas:n,current:o,currentIcon:s,name:d,condition:c,temperature:p,temperatureValue:f,temperatureUnit:h,metrics:b,toolbar:y,tabs:m,forecast:v,status:k,detail:_,detailTitle:C,entries:[],metricNodes:{},detailNodes:{},tabNodes:{},forecasts:{},selected:0,formatters:new Map};u.moreInfo=(w,E)=>{w.stopPropagation(),E&&ye(u.hass,e.host,E,{action:"more-info"},w.currentTarget)},p.addEventListener("click",w=>u.moreInfo(w,u.temperatureEntity)),u.stopSubscription=()=>{let w=u.subscription;w&&(w.active=!1,w.unsubscribe&&Promise.resolve(w.unsubscribe()).catch(()=>{}),u.subscription=null)},u.dispose=()=>{u.disposed=!0,u.stopSubscription(),clearTimeout(u.clockTimer),document.removeEventListener("visibilitychange",u.visibility),t.remove()},u.scheduleClock=()=>{if(clearTimeout(u.clockTimer),u.disposed||document.hidden)return;let w=u.layout==="strip"&&u.options.show_clock!==!1?6e4:36e5;u.clockTimer=setTimeout(()=>{u.render(!0),u.scheduleClock()},w-Date.now()%w+20)},u.visibility=()=>{document.hidden||u.render(!0),u.scheduleClock()},document.addEventListener("visibilitychange",u.visibility),u.subscribe=()=>{u.phase==="error"&&u.weather!==u.failedWeather&&(u.subscriptionKey=null);let w=[u.connection,u.entity,u.period,!!ii(u.weather),u.types.includes(u.period)];if(u.subscriptionKey&&w.every((g,O)=>g===u.subscriptionKey[O]))return;if(u.stopSubscription(),u.subscriptionKey=w,u.phase=ii(u.weather)?u.types.includes(u.period)?"loading":"unsupported":"unavailable",u.phase!=="loading"||!u.connection?.subscribeMessage){u.phase==="loading"&&(u.phase="unavailable");return}let E=u.subscription={active:!0};u.connection.subscribeMessage(g=>{!E.active||u.disposed||(u.forecasts[u.period]=Array.isArray(g.forecast)?g.forecast:[],u.recordInputs=null,u.phase="ready",u.render(!0))},{type:"weather/subscribe_forecast",forecast_type:u.period,entity_id:u.entity}).then(g=>{E.active?E.unsubscribe=g:Promise.resolve(g()).catch(()=>{})}).catch(()=>{!E.active||u.disposed||(u.forecasts[u.period]=[],u.failedWeather=u.weather,u.phase="error",u.render(!0))})},u.readCurrent=w=>{let E=u.options.local?.[w],g=typeof E=="string"?{entity:E}:E||{},O=E!==void 0?u.hass.states[g.entity]:u.weather,S=ii(O)?E!==void 0?g.attribute?O.attributes?.[g.attribute]:O.state:w==="condition"?O.state:O.attributes?.[w]:null,M=w==="temperature"||w==="apparent_temperature"?"temperature_unit":w==="wind_speed"||w==="wind_gust_speed"?"wind_speed_unit":w==="precipitation"?"precipitation_unit":w==="pressure"?"pressure_unit":"",z={humidity:"%",uv_index:"",wind_bearing:"°"},R=g.unit??(E!==void 0&&!g.attribute?O?.attributes?.unit_of_measurement:null)??O?.attributes?.[M]??z[w]??u.weather?.attributes?.[M]??"",U=w==="condition"?S==null?null:String(S):w==="wind_bearing"&&T(S)===null&&S!=null&&String(S).trim()?String(S):T(S);return{value:U===null||typeof U=="string"?U:U*(T(g.scale)??1),unit:R,entity:E!==void 0?g.entity:u.entity,precision:g.precision}},u.format=(w,E=0)=>{if(w===null)return"—";E=Math.floor(Math.max(0,Math.min(2,T(E)??0)));let g="number|"+E;return u.formatters.has(g)||u.formatters.set(g,sn(u.hass,{minimumFractionDigits:E,maximumFractionDigits:E})),u.formatters.get(g).format(Object.is(w,-0)?0:w)},u.date=(w,E)=>{let g="date|"+E;return u.formatters.has(g)||u.formatters.set(g,new Intl.DateTimeFormat(E==="key"?"en-CA":u.language,{timeZone:u.timeZone,...E==="key"?{year:"numeric",month:"2-digit",day:"2-digit"}:E==="hour"?{hour:"numeric",minute:"2-digit",...["12","24"].includes(u.hass.locale?.time_format)?{hourCycle:u.hass.locale.time_format==="12"?"h12":"h23"}:{}}:E==="shortdate"?{weekday:"short",day:"numeric",month:"short"}:E==="full"?{weekday:"long",day:"numeric",month:"short"}:{weekday:"short"}})),u.formatters.get(g).format(w)},u.conditionName=w=>w?u.hass.localize?.("component.weather.entity_component._.state."+w)||u.labels.conditions[w]||w:u.labels.unavailable;let A={"clear-night":"weather-night",cloudy:"weather-cloudy",exceptional:"alert-circle-outline",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant"};u.icon=(w,E)=>{I(w,"icon","mdi:"+(A[E]||"weather-cloudy")),w.style.color=["sunny","partlycloudy","clear-night"].includes(E)?"var(--sw-sun)":["rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy"].includes(E)?"var(--sw-rain)":"var(--sw-cloud)"};let P={apparent_temperature:"thermometer",humidity:"water-percent",pressure:"gauge",wind_speed:"weather-windy",wind_gust_speed:"weather-windy",wind_bearing:"compass-outline",precipitation:"weather-rainy",uv_index:"sun-wireless-outline"};return u.render=(w=!1)=>{if(u.disposed)return;let E=Object.values(u.options.local||{}).map(N=>u.hass.states[typeof N=="string"?N:N?.entity]),g=new Date,O=[u.optionsKey,u.weather,u.language,u.numberFormat,u.timeZone,u.hass.locale?.time_format,u.forecasts[u.period],u.period,u.phase,u.selected,Math.floor(g.getTime()/36e5),...E];if(!w&&u.inputs&&O.length===u.inputs.length&&O.every((N,q)=>N===u.inputs[q]))return;u.inputs=O,i.hidden=u.layout!=="strip"||u.options.show_clock===!1,i.hidden||(X(r,u.date(g,"hour")),r.dateTime=g.toISOString(),X(a,u.date(g,"shortdate")));let S=u.layout!=="strip"&&(u.options.show_current??(u.layout==="summary"||Object.keys(u.options.local||{}).length>0));if(u.current.hidden=!S,I(n,"data-layout",u.layout),I(n,"aria-label",u.options.name||u.configName||u.labels.weather),S){let N=u.readCurrent("temperature"),q=u.readCurrent("condition");X(u.name,u.options.name||u.configName||u.weather?.attributes?.friendly_name||u.labels.weather),X(u.condition,u.conditionName(q.value)),u.icon(u.currentIcon,q.value),X(u.temperatureValue,u.format(N.value,N.precision??u.options.current_precision??1)),X(u.temperatureUnit,N.value===null?"":N.unit),u.temperatureEntity=N.entity,I(u.temperature,"aria-label",u.labels.temperature+" · "+u.temperatureValue.textContent+" "+u.temperatureUnit.textContent)}let M=Array.isArray(u.options.current_metrics)?u.options.current_metrics:Object.keys(u.options.local||{}).filter(N=>P[N]);!M.length&&!Array.isArray(u.options.current_metrics)&&M.push("humidity","wind_speed");let z=new Set(M.filter(N=>P[N])),R=[...z].join("|");Object.entries(u.metricNodes).forEach(([N,q])=>{q.el.hidden=!S||!z.has(N)});for(let N of z){let q=u.metricNodes[N];if(!q){let J=j("button","sw-metric");J.type="button";let Y=j("ha-icon");I(Y,"icon","mdi:"+P[N]),I(Y,"aria-hidden","true");let ve=j("span");J.append(Y,ve),u.metrics.appendChild(J),q=u.metricNodes[N]={el:J,value:ve},J.addEventListener("click",fe=>u.moreInfo(fe,q.entity))}let B=u.readCurrent(N);q.el.hidden=!S||u.options.local?.[N]===void 0&&B.value===null,q.entity=B.entity,X(q.value,typeof B.value=="string"?B.value:u.format(B.value,B.precision??(N==="precipitation"?1:0))+(B.value===null||!B.unit?"":" "+B.unit)),I(q.el,"aria-label",u.labels[N]+" · "+q.value.textContent),I(q.el,"title",u.labels[N]),u.metricOrder!==R&&u.metrics.appendChild(q.el)}u.metricOrder=R,u.metrics.hidden=!S||!Object.values(u.metricNodes).some(N=>!N.el.hidden);for(let[N,q]of Object.entries(u.tabNodes))q.hidden=u.layout!=="summary"||!u.types.includes(N);for(let N of u.types){if(!u.tabNodes[N]){let B=j("button","sw-tab");B.type="button",u.tabs.appendChild(B),u.tabNodes[N]=B,B.addEventListener("click",J=>{J.stopPropagation(),u.period!==N&&(u.period=N,u.selected=0,u.selectedDate=null,u.subscribe(),u.render(!0))})}let q=u.tabNodes[N];X(q,u.labels[N]),I(q,"aria-pressed",u.period===N),q.hidden=u.layout!=="summary"}u.tabs.hidden=u.layout!=="summary"||u.types.length<2,u.toolbar.hidden=u.tabs.hidden,I(u.tabs,"aria-label",u.labels.forecast);let U=u.weather?.attributes?.temperature_unit||u.hass.config?.unit_system?.temperature||"",le=u.date(g,"key"),K=[u.forecasts[u.period],u.period,u.timeZone,u.count,Math.floor(g.getTime()/36e5),["loading","ready"].includes(u.phase)];if(!u.recordInputs||K.some((N,q)=>N!==u.recordInputs[q])){let N=K[5]?u.forecasts[u.period]||[]:[];u.recordCache=Yo(N,u.period,u.count,g,q=>u.date(q,"key"),le),u.recordInputs=K}let{records:W,minimum:$,maximum:G}=u.recordCache;if(u.selectedDate){let N=W.findIndex(q=>q.datetime===u.selectedDate);u.selected=N<0?0:N}u.selected=Math.min(u.selected,Math.max(0,W.length-1)),u.selectedDate=W[u.selected]?.datetime||null,u.records=W;let ue=G-$;if(W.forEach((N,q)=>{let B=u.entries[q];if(!B){let Me=j("button","sw-entry");Me.type="button";let ct=j("span","sw-entry-label"),et=j("ha-icon","sw-entry-icon");I(et,"aria-hidden","true");let Oe=j("span","sw-high"),He=j("span","sw-low"),Ue=j("span","sw-range"),x=j("span","sw-range-fill"),L=j("span","sw-range-point");I(Ue,"aria-hidden","true"),Ue.append(x,L),Me.append(ct,et,Oe,He,Ue),u.forecast.appendChild(Me),B=u.entries[q]={el:Me,label:ct,icon:et,high:Oe,low:He,range:Ue,fill:x,point:L},Me.addEventListener("click",D=>{D.stopPropagation(),u.selected=q,u.selectedDate=u.records[q]?.datetime,u.render(!0),u.layout==="strip"&&u.moreInfo(D,u.entity)})}let J=T(N.temperature),Y=T(N.templow),ve=u.date(N.date,"key")===le?u.labels.today:u.date(N.date,"day"),fe=u.period==="hourly"?u.date(N.date,"hour"):ve+(u.period==="twice_daily"?`
`+(N.is_daytime===!1?u.labels.night:u.labels.day):"");X(B.label,fe),u.icon(B.icon,N.condition),X(B.high,u.format(J,u.precision)+(J===null?"":"°")),X(B.low,u.period==="hourly"?"":u.format(Y,u.precision)+(Y===null?"":"°")),B.low.hidden=u.period==="hourly"&&u.layout!=="ranges",B.el.hidden=!1;let _e=J!==null&&Y!==null&&J!==Y;B.fill.hidden=!_e,B.point.hidden=_e||J===null,B.fill.style.left=(Math.min(J??0,Y??0)-$)/ue*100+"%",B.fill.style.width=Math.abs((J??0)-(Y??0))/ue*100+"%",B.point.style.left=((J??0)-$)/ue*100+"%",I(B.el,"aria-pressed",q===u.selected),I(B.el,"aria-label",u.date(N.date,"full")+(u.period==="hourly"?" "+u.date(N.date,"hour"):u.period==="twice_daily"?" "+(N.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(N.condition)+" · "+u.labels.maximum+" "+B.high.textContent+(u.period==="hourly"?"":" · "+u.labels.minimum+" "+B.low.textContent)+" "+U)}),u.entries.slice(W.length).forEach(N=>{N.el.hidden=!0}),u.forecast.hidden=!W.length,u.status.hidden=!!W.length,X(u.status,u.labels[u.phase]||u.labels.empty),u.detail.hidden=u.layout==="strip"||u.options.show_details===!1||!W.length,W.length){let N=W[u.selected];X(u.detailTitle,(u.period==="hourly"?u.date(N.date,"hour"):u.date(N.date,"full"))+(u.period==="twice_daily"?" · "+(N.is_daytime===!1?u.labels.night:u.labels.day):"")+" · "+u.conditionName(N.condition));let q={precipitation_probability:{icon:"water-outline",unit:"%",name:u.labels.rain_probability},precipitation:{icon:"weather-rainy",unit:u.weather?.attributes?.precipitation_unit||"",name:u.labels.precipitation,precision:1},wind_speed:{icon:"weather-windy",unit:u.weather?.attributes?.wind_speed_unit||"",name:u.labels.wind_speed}};for(let[B,J]of Object.entries(q)){let Y=u.detailNodes[B];if(!Y){let fe=j("span","sw-detail-metric"),_e=j("ha-icon"),Me=j("span");I(_e,"icon","mdi:"+J.icon),I(_e,"aria-hidden","true"),fe.append(_e,Me),_.appendChild(fe),Y=u.detailNodes[B]={el:fe,value:Me}}let ve=T(N[B]);Y.el.hidden=ve===null,X(Y.value,u.format(ve,J.precision)+(ve===null||!J.unit?"":" "+J.unit)),I(Y.el,"aria-label",J.name+" · "+Y.value.textContent),I(Y.el,"title",J.name)}}},u}function Br(e){ln.get(e)?.dispose(),ln.delete(e)}function Wr(e,t,n){let i=ln.get(e),r=!i;i||(i=Qo(e),ln.set(e,i));let a=i.layout,o=i.options?.show_clock;i.hass=n,i.options=t,i.configName=t.name,i.layout=["strip","ribbon","ranges","summary"].includes(t.presentation)?t.presentation:"strip",i.count=Math.floor(Math.max(1,Math.min(12,T(i.options.count)??(i.layout==="strip"?3:6)))),i.precision=Math.floor(Math.max(0,Math.min(1,T(i.options.precision)??0)));let s=_t(n),l=n.locale?.number_format,d=n.config?.time_zone||"UTC",c=[s,l,d,n.locale?.time_format].join("|");i.formatKey!==c&&(i.formatters.clear(),i.formatKey=c),i.language=s,i.numberFormat=l,i.timeZone=d;let p=s.toLowerCase().startsWith("fr");(!i.labels||i.french!==p)&&(i.french=p,i.labels=p?{weather:"Météo",forecast:"Prévisions",daily:"Jours",hourly:"Heures",twice_daily:"Jour / Nuit",today:"Auj.",day:"Jour",night:"Nuit",temperature:"Température",apparent_temperature:"Ressenti",humidity:"Humidité",pressure:"Pression",wind_speed:"Vent",wind_gust_speed:"Rafales",wind_bearing:"Direction du vent",precipitation:"Pluie",uv_index:"UV",rain_probability:"Risque de pluie",minimum:"Minimum",maximum:"Maximum",loading:"Chargement des prévisions…",ready:"Aucune prévision disponible",empty:"Aucune prévision disponible",unavailable:"Météo indisponible",unsupported:"Ce type de prévision n’est pas pris en charge",error:"Prévisions indisponibles",conditions:{"clear-night":"Ciel dégagé",cloudy:"Nuageux",exceptional:"Exceptionnel",fog:"Brouillard",hail:"Grêle",lightning:"Orage","lightning-rainy":"Pluie et orage",partlycloudy:"Éclaircies",pouring:"Forte pluie",rainy:"Pluie",snowy:"Neige","snowy-rainy":"Pluie et neige",sunny:"Ensoleillé",windy:"Venteux","windy-variant":"Nuageux et venteux"}}:{weather:"Weather",forecast:"Forecast",daily:"Days",hourly:"Hours",twice_daily:"Day / Night",today:"Today",day:"Day",night:"Night",temperature:"Temperature",apparent_temperature:"Feels like",humidity:"Humidity",pressure:"Pressure",wind_speed:"Wind",wind_gust_speed:"Gusts",wind_bearing:"Wind direction",precipitation:"Rain",uv_index:"UV",rain_probability:"Chance of rain",minimum:"Minimum",maximum:"Maximum",loading:"Loading forecast…",ready:"No forecast available",empty:"No forecast available",unavailable:"Weather unavailable",unsupported:"This forecast type is not supported",error:"Forecast unavailable",conditions:{"clear-night":"Clear night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorm","lightning-rainy":"Rain and thunderstorm",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Snow and rain",sunny:"Sunny",windy:"Windy","windy-variant":"Cloudy and windy"}});let f=i.options.entity||t.entity,h=n.connection;(i.entity!==f||i.connection!==h)&&(i.stopSubscription(),i.subscriptionKey=null,i.forecasts={},i.selected=0,i.selectedDate=null,i.entity=f,i.connection=h,i.period=null),i.weather=n.states[f];let b=Number(i.weather?.attributes?.supported_features)||0;i.types=[["daily",1],["twice_daily",4],["hourly",2]].filter(([,y])=>b&y).map(([y])=>y),(!i.period||i.configuredType!==i.options.forecast_type||!i.options.forecast_type&&!i.types.includes(i.period))&&(i.period=i.options.forecast_type||i.types[0]||"daily",i.selected=0,i.selectedDate=null),i.configuredType=i.options.forecast_type,i.optionsKey=t,i.subscribe(),i.render(),on(i,n,t),(r||a!==i.layout||o!==t.show_clock)&&i.scheduleClock()}var Dr=`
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

`;var cn=new WeakMap;function es(e,t){let n=T(e);if(n===null&&typeof e=="string"){let i=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"].indexOf(e.trim().toUpperCase().replaceAll("O","W"));i>=0&&(n=i*22.5)}return n===null?null:((n+t)%360+360)%360}function Vr(e,t){if(!Array.isArray(e))return[];let n=[],i=!0;for(let r of e){let a=T(r.lu??r.lc),o=a===null?Date.parse(r.last_updated||r.last_changed):a*1e3;Number.isFinite(o)&&(n.length&&n[n.length-1].time>o&&(i=!1),n.push({time:o,value:t(r.s??r.state)}))}return i?n:n.sort((r,a)=>r.time-a.time)}function ts(e,t,n,{directionEntity:i,speedEntity:r,offset:a=0,speedFactor:o=null,calmThreshold:s=0}){let l=Vr(e?.[i],A=>es(A,a)),d=r?Vr(e?.[r],T):[],c=Array(16).fill(0),p=Array.from({length:16},()=>Array(4).fill(0)),f=Array(16).fill(0),h=Array(16).fill(null),b=0,y=0,m=t,v=null,k=null,_=0,C=0;for(;m<n;){for(;b<l.length&&l[b].time<=m;)v=l[b++].value;for(;y<d.length&&d[y].time<=m;)k=d[y++].value;let A=Math.min(n,l[b]?.time??n,d[y]?.time??n),P=A-m;if(!r||k!==null&&k>=0){if(r&&k<=s)_+=P;else if(v!==null){let w=Math.round(v/22.5)%16;if(c[w]+=P,C+=P,r&&P>0&&(f[w]+=k*P,h[w]=Math.max(h[w]??k,k),o!==null)){let E=k*o;p[w][E<5?0:E<10?1:E<20?2:3]+=P}}}m=A}let u=C?c.indexOf(Math.max(...c)):null;return{bins:c,speedBins:p,speedTotals:f,speedMaxima:h,wind:C,calm:_,covered:C+_,dominant:u,start:t,end:n}}function ns(e){let t=an(e,Dr),n=j("div","swr-card"),i=j("div","swr-toolbar"),r=j("div","swr-tabs");I(r,"role","group"),i.append(r);let a=j("div","swr-chart"),o=j("svg","swr-svg",!0);I(o,"viewBox","0 0 320 320"),I(o,"role","group");for(let S of[39,79,118]){let M=j("circle","swr-grid",!0);I(M,"cx",160),I(M,"cy",160),I(M,"r",S),o.append(M)}let s=j("path","swr-grid",!0);I(s,"d","M 160 42 V 278 M 42 160 H 278"),o.append(s);let l=Array.from({length:16},()=>Array.from({length:4},(S,M)=>{let z=j("path","swr-band swr-band-"+M,!0);return I(z,"aria-hidden",!0),o.append(z),z})),d=Array.from({length:16},()=>{let S=j("path","swr-sector",!0);return I(S,"role","button"),o.append(S),S}),c=[[160,22],[298,160],[160,298],[22,160]].map(([S,M])=>{let z=j("text","swr-cardinal",!0);return I(z,"x",S),I(z,"y",M),o.append(z),z}),p=j("div","swr-tooltip");I(p,"role","status"),p.hidden=!0,a.append(o,p);let f=j("div","swr-legend");I(f,"role","img");let h=["< 5","5–10","10–20","≥ 20"].map((S,M)=>{let z=j("div","swr-legend-item"),R=j("span","swr-swatch swr-band-"+M),U=j("span");return I(R,"aria-hidden",!0),X(U,S),z.append(R,U),f.append(z),U}),b=j("div","swr-legend-unit");X(b,"km/h"),f.append(b);let y=j("div","swr-status");I(y,"role","status");let m=j("div","swr-footer"),v=j("div"),k=j("div","swr-frequency"),_=j("div","swr-calm"),C=j("div","swr-label"),u=j("div","swr-value");v.append(C,u);let A=j("div","swr-label"),P=j("div","swr-value");k.append(A,P);let w=j("div","swr-label"),E=j("div","swr-value");_.append(w,E),m.append(v,k,_),n.append(i,a,f,y,m),t.append(n);let g={host:t,canvas:n,toolbar:i,tabs:r,chart:a,svg:o,sectors:d,bands:l,cardinals:c,tooltip:p,legend:f,legendLabels:h,status:y,footer:m,dominantLabel:C,dominantValue:u,frequencyLabel:A,frequencyValue:P,calm:_,calmLabel:w,calmValue:E,cache:new Map,tabNodes:[],selected:null,hovered:null,generation:0};g.clearTimer=()=>{clearTimeout(g.timer),g.timer=null},g.active=()=>!g.disposed&&t.isConnected&&!document.hidden&&t.getClientRects().length>0;let O=g.active();return g.resize=new ResizeObserver(()=>{let S=g.active();O!==S&&(O=S,S?g.load():g.clearTimer())}),g.resize.observe(t),g.schedule=()=>{if(g.clearTimer(),g.active()&&g.directionEntity&&typeof g.hass.callWS=="function"){let S=g.cache.get(g.period),M=g.retryAt||(S?.loadedAt||Date.now())+g.refresh*1e3,z=g.inFlight?g.refresh*1e3:Math.max(1e3,M-Date.now());g.timer=setTimeout(()=>{g.active()&&g.load()},z)}},g.dispose=()=>{g.disposed=!0,g.generation++,g.clearTimer(),g.cache.clear(),g.resize.disconnect(),document.removeEventListener("visibilitychange",g.visibility),t.remove()},g.visibility=()=>{document.hidden?g.clearTimer():g.active()&&g.load()},document.addEventListener("visibilitychange",g.visibility),n.addEventListener("click",S=>{S.stopPropagation()}),a.addEventListener("click",S=>{d.includes(S.target)||(g.selected=null,g.hovered=null,g.render())}),d.forEach((S,M)=>{let z=()=>{g.hovered=null,g.selected=g.selected===M?null:M,g.render()};S.addEventListener("pointerenter",R=>{R.pointerType!=="touch"&&(g.hovered=M,g.render())}),S.addEventListener("pointerleave",()=>{g.hovered=null,g.render()}),S.addEventListener("click",R=>{R.stopPropagation(),z()}),S.addEventListener("keydown",R=>{R.key==="Enter"||R.key===" "?(R.preventDefault(),R.stopPropagation(),z()):R.key==="Escape"&&(g.selected=null,g.hovered=null,g.render())})}),g.load=async()=>{if(g.clearTimer(),!g.active())return;if(!g.directionEntity||typeof g.hass.callWS!="function"){g.phase="configuration",g.render();return}let S=g.period,M=g.cache.get(S);if(M&&Date.now()-M.loadedAt<g.refresh*1e3){g.phase="ready",g.render(),g.schedule();return}if(g.retryAt>Date.now()){g.render(),g.schedule();return}if(g.inFlight){g.schedule();return}let z=++g.generation,R=Date.now(),U=R-S*36e5;g.inFlight=!0,g.phase=M?"ready":"loading",g.render();try{let le=await g.hass.callWS({type:"history/history_during_period",start_time:new Date(U).toISOString(),end_time:new Date(R).toISOString(),entity_ids:[...new Set([g.directionEntity,g.speedEntity].filter(Boolean))],include_start_time_state:!0,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(g.disposed||z!==g.generation)return;g.cache.set(S,{data:ts(le,U,R,g),loadedAt:Date.now()}),g.retryAt=0,g.phase="ready"}catch{if(g.disposed||z!==g.generation)return;g.phase="error",g.retryAt=Date.now()+g.refresh*1e3}finally{!g.disposed&&z===g.generation&&(g.inFlight=!1,g.render(),g.schedule())}},g.format=S=>g.number.format(S),g.duration=(S,M=!1)=>{let z=Math.round(S/6e4);return z<60?g.format(z)+" min":g.format(Math.floor(z/60))+" h"+(z%60?" "+(M?g.format(z%60).padStart(2,g.format(0)):g.format(z%60)+" min"):"")},g.sectorPath=(S,M,z=6)=>{let R=(K,W)=>{let $=(W-90)*Math.PI/180;return[160+K*Math.cos($),160+K*Math.sin($)].map(G=>G.toFixed(2)).join(" ")},U=S*22.5-9.5,le=S*22.5+9.5;return"M "+R(z,U)+" L "+R(M,U)+" A "+M.toFixed(2)+" "+M.toFixed(2)+" 0 0 1 "+R(M,le)+" L "+R(z,le)+" A "+z.toFixed(2)+" "+z.toFixed(2)+" 0 0 0 "+R(z,U)+" Z"},g.render=()=>{if(g.disposed)return;let S=[g.phase,g.period,g.cache.get(g.period)?.loadedAt,g.selected,g.hovered,g.formatKey,g.inFlight,g.showPeriodButtons].join("|");if(g.renderKey===S)return;g.renderKey=S,i.hidden=!g.showPeriodButtons,X(C,g.labels.dominant),X(A,g.labels.frequency),X(w,g.labels.calmShort),_.hidden=!g.speedEntity,I(m,"data-has-calm",!!g.speedEntity),I(r,"aria-label",g.labels.period),I(o,"aria-label",g.labels.rose),[1,24,168].forEach((K,W)=>{let $=g.tabNodes[W];$||($=j("button","swr-tab"),$.type="button",r.append($),g.tabNodes[W]=$,$.addEventListener("click",G=>{G.stopPropagation(),g.period!==K&&(g.period=K,g.selected=null,g.hovered=null,g.generation++,g.inFlight=!1,g.retryAt=0,g.load())})),X($,g.labels.tabs[W]),I($,"aria-pressed",g.period===K)}),c.forEach((K,W)=>X(K,g.labels.cardinals[W]));let M=g.cache.get(g.period),z=M?.data,R=g.phase==="ready"&&z?.wind>0;a.hidden=!R,y.hidden=R,p.hidden=!0;let U=R&&g.speedEntity&&g.speedFactor!==null;if(f.hidden=!U,I(o,"data-speed-bands",!!U),I(f,"aria-label",g.labels.speedBands),I(n,"aria-busy",!!g.inFlight),X(y,g.phase==="ready"?z?.calm>0?g.labels.calm:g.labels.empty:g.labels[g.phase]||g.labels.loading),X(u,R?g.labels.directions[z.dominant]:g.phase==="ready"&&z?.calm>0?g.labels.calmShort:"—"),X(P,R?g.format(z.bins[z.dominant]/z.wind*100)+" %":"—"),X(E,g.speedEntity&&g.phase==="ready"&&z?.covered>0?g.duration(z.calm,!0):"—"),I(m,"title",z&&g.phase==="ready"?g.labels.coverage+" "+g.duration(z.covered)+" / "+g.duration(z.end-z.start)+(g.speedEntity?" · "+g.labels.calmShort+" "+(z.covered>0?g.duration(z.calm):"—"):""):""),I(m,"aria-description",m.getAttribute("title")),!R)return;let le=g.formatKey+"|"+g.speedUnit+"|"+!!U;if(g.chartData!==z||g.chartKey!==le){g.chartData=z,g.chartKey=le;let K=Math.max(...z.bins);g.sectorDetails=d.map((W,$)=>{let G=z.bins[$],ue=G/z.wind*100,N=g.labels.directions[$]+" · "+g.format(ue)+" %",q=g.speedEntity&&G?`
`+g.labels.mean+" : "+g.format(z.speedTotals[$]/G)+(g.speedUnit?" "+g.speedUnit:"")+`
`+g.labels.maximum+" : "+g.format(z.speedMaxima[$])+(g.speedUnit?" "+g.speedUnit:""):"",B=N+" · "+g.duration(G)+q,J=0,Y=ve=>Math.sqrt(36+13888*ve/K);return l[$].forEach((ve,fe)=>{let _e=U?z.speedBins[$][fe]:0;I(ve,"d",_e?g.sectorPath($,Y(J+_e),Y(J)):""),J+=_e}),I(W,"d",G?g.sectorPath($,Math.sqrt(36+13888*G/K)):""),I(W,"tabindex",G?0:-1),I(W,"aria-hidden",!G),I(W,"aria-label",B),q?N+`
`+g.labels.duration+" : "+g.duration(G)+q:B})}d.forEach((K,W)=>{I(K,"aria-pressed",g.selected===W),(g.hovered??g.selected)===W&&z.bins[W]&&(X(p,g.sectorDetails[W]),p.hidden=!1)})},g}function Hr(e){cn.get(e)?.dispose(),cn.delete(e)}function Ur(e,t,n){let i=cn.get(e);i||(i=ns(e),cn.set(e,i)),i.hass=n;let r=t,a=r.direction_entity||t.entity,o=r.speed_entity||null,s=String(n.states[o]?.attributes?.unit_of_measurement||"").trim(),l={"km/h":1,kmh:1,kph:1,"m/s":3.6,mph:1.609344,"mi/h":1.609344,kn:1.852,kt:1.852,knots:1.852}[s.toLowerCase()]??null,d=T(r.direction_offset)??0,c=Math.max(0,T(r.calm_threshold)??0),p=Math.max(60,T(r.refresh_interval)??300),f=[1,24,168].includes(Number(r.hours))?Number(r.hours):24,h=r.show_period_buttons!==!1,b=[a,o,s,d,c].join("|");(i.dataKey!==b||i.connection!==n.connection)&&(i.generation++,i.inFlight=!1,i.retryAt=0,i.cache.clear(),i.selected=null,i.hovered=null,i.renderKey=null,i.dataKey=b,i.connection=n.connection,i.loadKey=null),i.directionEntity=a,i.speedEntity=o,i.speedUnit=s,i.speedFactor=l,i.offset=d,i.calmThreshold=c,i.refresh=p,(!i.period||i.defaultPeriod!==f||!h&&i.period!==f)&&(i.period=f,i.selected=null,i.hovered=null,i.generation++,i.inFlight=!1,i.retryAt=0,i.loadKey=null),i.defaultPeriod=f,i.showPeriodButtons=h;let y=_t(n),m=y.toLowerCase().startsWith("fr"),v=n.locale?.number_format,k=y+"|"+v;i.formatKey!==k&&(i.number=sn(n,{maximumFractionDigits:1}),i.formatKey=k),(!i.labels||i.french!==m)&&(i.french=m,i.labels=m?{dominant:"Dominant",frequency:"Fréquence",period:"Période",tabs:["1 h","1 jour","1 semaine"],cardinals:["N","E","S","O"],speedBands:"Durée par plage de vitesse en km/h : moins de 5, de 5 à moins de 10, de 10 à moins de 20, 20 ou plus",duration:"Durée",mean:"Moyenne",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"],rose:"Rose des vents : provenance du vent, fréquences par durée hors calme",coverage:"Données exploitables :",loading:"Chargement de l’historique…",empty:"Aucun historique exploitable",calm:"Vent calme sur la période enregistrée",calmShort:"Calme",error:"Historique indisponible",configuration:"Configurez une entité de direction du vent"}:{dominant:"Dominant",frequency:"Frequency",period:"Period",tabs:["1 h","1 day","1 week"],cardinals:["N","E","S","W"],speedBands:"Duration by speed range in km/h: below 5, 5 to below 10, 10 to below 20, 20 or above",duration:"Duration",mean:"Mean",maximum:"Maximum",directions:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],rose:"Wind rose: wind origin, time-weighted frequencies excluding calm",coverage:"Usable history:",loading:"Loading history…",empty:"No usable history",calm:"Calm wind during the recorded period",calmShort:"Calm",error:"History unavailable",configuration:"Configure a wind direction entity"});let _=r.color;if(i.colorInput!==_){i.colorInput=_;let u=Z(_,null);u?i.canvas.style.setProperty("--swr-accent",u):i.canvas.style.removeProperty("--swr-accent")}let C=b+"|"+f+"|"+p;i.active()?i.loadKey!==C||!i.timer&&!i.inFlight?(i.loadKey=C,i.load()):i.render():i.clearTimer(),on(i,n,t)}var is={comma_decimal:"en-US",decimal_comma:"de",space_comma:"fr",quote_decimal:"de-CH",none:"en-US"},kt=new Map,St=(e,t,n)=>Math.min(n,Math.max(t,e));function At(e,t,n){let i=Math.floor(St(T(n)??0,0,6)),r=e.locale?.number_format,a=r==="system"?void 0:is[r]??e.locale?.language??e.language,o=JSON.stringify([a,r,i]);return kt.has(o)||(kt.size>=48&&kt.clear(),kt.set(o,new Intl.NumberFormat(a,{useGrouping:r!=="none",minimumFractionDigits:i,maximumFractionDigits:i}))),kt.get(o).format(Object.is(t,-0)?0:t)}var $r=`:host {display:block; min-width:0}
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
`,Kr=`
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
`;var dn=[1,2,3,4,5,6];function ee(e,t,n){let i=String(n);e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Ct(e,t){e.textContent!==t&&(e.textContent=t)}function oe(e,t,n=!1){let i=n?document.createElementNS("http://www.w3.org/2000/svg",e):document.createElement(e);return t&&ee(i,"class",t),i}function Jr(e){let t=oe("style");t.textContent=$r;let n=oe("ha-card"),i=oe("div","sf-canvas");ee(i,"role","group");let r=oe("svg","sf-wires",!0);ee(r,"aria-hidden",!0),i.append(r),n.append(i),e.replaceChildren(t,n);let a={host:n,canvas:i,nodes:{},edges:{},fitTargets:new Set,middlePosition:50},o=c=>{c.key==="Tab"&&ee(i,"data-sf-keyboard","")},s=()=>i.removeAttribute("data-sf-keyboard");document.addEventListener("keydown",o,!0),document.addEventListener("pointerdown",s,!0),a.motionPreference=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");let l=c=>{let p=(c.animation?.currentTime??0)%1e3/1e3;return c.motionDirection<0?1-p:p},d=(c,p)=>{c.animation.currentTime=Math.min((c.motionDirection<0?1-p:p)*1e3,999.9999)};a.updateMotion=c=>{if(!c.direction||c.hidden||!c.length||!c.speed){c.particles.forEach(m=>{ee(m.flow,"display","none"),a.motionPreference?.matches?(m.animation?.cancel(),m.animation=null):m.animation&&m.animation.playState!=="paused"&&m.animation.pause()});return}let p=Math.min(c.demand,Math.max(1,Math.floor(c.length/14))),f=c.count!==p||c.spacedLength!==c.length,h=c.particles[0]?.animation?l(c.particles[0]):0;for(;c.particles.length<p;){let m=oe("g","sf-flow",!0),v=oe("path","sf-arrow",!0);ee(v,"d","M-3 -3 L0 0 L-3 3"),m.appendChild(v),m.style.setProperty("offset-path",c.motion),c.group.appendChild(m),c.particles.push({flow:m})}let b=c.direction<0?"reverse":"normal",y=c.speed/c.length;c.particles.forEach((m,v)=>{if(ee(m.flow,"display",v<p?"inline":"none"),a.motionPreference?.matches){m.animation?.cancel(),m.animation=null;let _=(v+.5)/p*100+"%";m.flow.style.getPropertyValue("offset-distance")!==_&&m.flow.style.setProperty("offset-distance",_);return}if(v>=p){m.animation&&m.animation.playState!=="paused"&&m.animation.pause();return}m.flow.style.getPropertyValue("offset-distance")!=="0%"&&m.flow.style.setProperty("offset-distance","0%");let k=f||!m.animation?(h+v/p)%1:l(m);m.animation?(m.motionDirection!==c.direction||f)&&(m.motionDirection!==c.direction&&m.animation.effect.updateTiming({direction:b}),m.motionDirection=c.direction,d(m,k)):(m.animation=m.flow.animate([{offsetDistance:"0%"},{offsetDistance:"100%"}],{duration:1e3,iterations:1/0,easing:"linear",direction:b}),m.motionDirection=c.direction,m.rate=null,d(m,k)),m.rate!==y&&(m.animation.updatePlaybackRate(y),m.rate=y),m.animation.playState==="paused"&&m.animation.play()}),c.count=p,c.spacedLength=c.length},a.motionChanged=()=>Object.values(a.edges).forEach(a.updateMotion),a.motionPreference?.addEventListener("change",a.motionChanged),a.fitValues=c=>{typeof requestAnimationFrame=="function"&&((c===void 0?dn:[c]).forEach(p=>a.fitTargets.add(p)),a.fitFrame===void 0&&(a.fitFrame=requestAnimationFrame(()=>{delete a.fitFrame;let p=[...a.fitTargets].filter(b=>!a.nodes[b].el.hidden),f=p.map(b=>a.nodes[b]);a.fitTargets.clear(),f.forEach(b=>{b.number.style.fontSize=""});let h=f.map(b=>{let y=b.number.getBoundingClientRect().width,m=b.value.parentElement.getBoundingClientRect().width-b.unit.getBoundingClientRect().width-2;return y>m&&m>0?parseFloat(getComputedStyle(b.value).fontSize)*m/y:null});f.forEach((b,y)=>{h[y]!==null&&(b.number.style.fontSize=h[y]+"px")}),a.updateLeftConnections(p)})))},a.updateLeftConnections=(c=[1,2,3])=>{if(!a.center)return;let p=c.filter(m=>[1,2,3].includes(m)&&!a.edges[m].hidden&&(m===2||i.classList.contains("sf-narrow")));if(!p.length)return;let{x:f,y:h}=a.center,b=i.getBoundingClientRect().left;p.map(m=>{let v=a.nodes[m],k=m===2?h:a.center[m],_=(v.unit.textContent?v.unit:v.number).getBoundingClientRect().right,C=Math.min(f-10,_-b+12);return[m,m===2?[[C,h],[f,h]]:[[C,k],[f,k],[f,h]]]}).forEach(([m,v])=>a.route(m,v))},a.draw=()=>{let c=n.getBoundingClientRect().width<490;n.toggleAttribute("data-compact",c);let p=i.getBoundingClientRect();if(!p.width||!p.height)return;let f=p.width-(c?8:0);i.classList.toggle("sf-narrow",f<460),i.classList.toggle("sf-small",f<352);let h=u=>{let A=a.nodes[u].el.getBoundingClientRect();return{left:A.left-p.left,right:A.right-p.left,top:A.top-p.top,bottom:A.bottom-p.top,cx:(A.left+A.right)/2-p.left,cy:(A.top+A.bottom)/2-p.top}},b=h(1),y=h(3),m=h(5),v=p.width/2,k=p.height*a.middlePosition/100;a.center={x:v,y:k,1:b.cy,3:y.cy},ee(r,"viewBox","0 0 "+p.width+" "+p.height);let _=a.route=(u,A)=>{let P=a.edges[u],w=A.map((M,z)=>(z?"L":"M")+M.join(" ")).join(" ");if(P.line.getAttribute("d")===w)return;let E=P.length&&P.points?.length===A.length&&P.points.slice(1).every((M,z)=>M[0]===A[z+1][0]&&M[1]===A[z+1][1]),g=P.particles[0],O=E&&g?.animation?(1-l(g))*P.length:null;ee(P.line,"d",w);let S='path("'+w+'")';P.motion=S,P.particles.forEach(M=>M.flow.style.setProperty("offset-path",S)),P.length=A.slice(1).reduce((M,z,R)=>M+Math.hypot(z[0]-A[R][0],z[1]-A[R][1]),0),P.points=A,P.start=A[0][0],O!==null&&P.length&&d(g,Math.max(0,Math.min(1,1-O/P.length))),a.updateMotion(P)},C=i.classList.contains("sf-narrow");!a.edges[1].hidden&&!C&&_(1,[[v,b.bottom],[v,k]]),a.updateLeftConnections(),a.edges[5].hidden||_(5,[[v,k],[m.left,k]]),!a.edges[3].hidden&&!C&&_(3,[[v,y.top],[v,k]]);for(let u of[4,6]){if(a.edges[u].hidden)continue;let A=h(u);if(u===4){let P=a.nodes[u],w=Math.max(0,P.label.getBoundingClientRect().top-p.top-A.top),E=Math.max(P.number.getBoundingClientRect().bottom,P.unit.textContent.trim()?P.unit.getBoundingClientRect().bottom:-1/0,P.secondary.textContent.trim()?P.secondary.getBoundingClientRect().bottom:-1/0)-p.top,g=Math.max(0,A.bottom-E-w);_(u,[[A.cx,A.bottom-g],[A.cx,m.top-g]])}else _(u,[[A.cx,A.top],[A.cx,m.bottom]])}a.fitValues(),ee(a.junction,"cx",v),ee(a.junction,"cy",k)};for(let c of dn){let p=oe("div","sf-node sf-slot-"+c),f=oe("span","sf-icon"),h=oe("ha-icon");h.setAttribute("aria-hidden","true"),f.appendChild(h),f.appendChild(oe("ha-ripple"));let b=oe("span","sf-content"),y=oe("span","sf-label"),m=oe("span","sf-value"),v=oe("span"),k=oe("span","sf-unit");m.append(v,k);let _=oe("span","sf-secondary");b.append(y,m,_),p.append(f,b),i.appendChild(p),a.nodes[c]={el:p,icon:h,label:y,value:m,number:v,unit:k,secondary:_,iconBox:f};let C=oe("path","sf-line",!0),u=oe("g","sf-edge",!0);u.appendChild(C),r.appendChild(u),a.edges[c]={group:u,line:C,particles:[]}}return a.junction=oe("circle","sf-junction",!0),ee(a.junction,"r",3),r.appendChild(a.junction),typeof ResizeObserver=="function"&&(a.observer=new ResizeObserver(a.draw),a.observer.observe(i)),a.dispose=()=>{a.observer?.disconnect(),a.fitFrame!==void 0&&cancelAnimationFrame(a.fitFrame),a.motionPreference?.removeEventListener("change",a.motionChanged),document.removeEventListener("keydown",o,!0),document.removeEventListener("pointerdown",s,!0),Object.values(a.edges).forEach(c=>c.particles.forEach(p=>p.animation?.cancel()))},a}var un=new WeakMap,rs=["imports","solar","discharges","exports","charges"],as=["#4F91C5","#D29A36","#246B50"],os=/^[a-zA-Z0-9_]+[.:][a-zA-Z0-9_.:-]+$/;function ss(e){let t={};for(let i of rs){let r=e[i]??[];if(!Array.isArray(r)||r.some(a=>typeof a!="string"||a.length>200||!os.test(a)))return null;t[i]=[...new Set(r)]}let n=Object.values(t).flat();return!n.length||n.length>16||new Set(n).size!==n.length?null:{groups:t,ids:n}}function ls(e,t){if(!e||!t||e.ids.some(c=>!Number.isFinite(t.get(c))||t.get(c)<0))return null;let n=c=>e.groups[c].reduce((p,f)=>p+t.get(f),0),i=n("imports"),r=n("discharges"),a=i+n("solar")+r-n("exports")-n("charges");if(!(a>0)||!Number.isFinite(a))return null;let o=Math.min(i,a),s=Math.max(0,a-o),l=Math.min(r,s),d=Math.max(0,s-l);return{total:a,values:[o,d,l],selfSufficiency:100*s/a}}function Ve(e,t){let n=document.createElement(e);return t&&(n.className=t),n}function cs(e){let t=Ve("style");t.textContent=Kr;let n=Ve("ha-card"),i=Ve("div","seb-bar"),r=Ve("div","seb-tooltip"),a=Ve("span","seb-empty");i.setAttribute("role","group"),r.setAttribute("role","tooltip"),r.id="seb-tooltip",a.textContent="—";let o=Ve("span","seb-alert");n.append(i,r,a,o),e.replaceChildren(t,n);let s={card:n,bar:i,tooltip:r,empty:a,alert:o,buttons:[],active:null,timer:null},l=()=>{r.hidden=!0,s.active=null};s.show=p=>{let f=s.buttons[p];if(!s.balance||f.hidden)return l();s.active=p,r.textContent=f.getAttribute("aria-label"),r.hidden=!1};for(let p=0;p<3;p++){let f=Ve("button","seb-segment"),h=Ve("span","seb-label");f.type="button",f.setAttribute("aria-describedby",r.id),f.append(h),i.append(f),f.addEventListener("pointerenter",b=>{b.pointerType!=="touch"&&s.show(p)}),f.addEventListener("pointerleave",b=>{b.pointerType!=="touch"&&e.activeElement!==f&&l()}),f.addEventListener("focus",()=>s.show(p)),f.addEventListener("blur",l),f.addEventListener("click",b=>{b.stopPropagation(),s.show(p)}),s.buttons.push(f)}let d=p=>{p.composedPath().includes(n)||l()},c=()=>{clearTimeout(s.timer),document.hidden||pn(s)};return document.addEventListener("pointerdown",d),document.addEventListener("visibilitychange",c),n.addEventListener("keydown",p=>{p.key==="Escape"&&l()}),s.dispose=()=>{s.disposed=!0,clearTimeout(s.timer),document.removeEventListener("pointerdown",d),document.removeEventListener("visibilitychange",c)},l(),s}function Gr(e){let{hass:t,config:n,balance:i}=e,r=(t.locale?.language||t.language||"").startsWith("fr"),a=r?["Réseau","Solaire","Batterie"]:["Grid","Solar","Battery"];if(e.bar.setAttribute("aria-label",n.name||(r?"Répartition de la consommation maison":"House energy balance")),e.empty.hidden=!!i,e.bar.hidden=!i,!i){e.tooltip.hidden=!0,e.active=null;return}for(let[o,s]of i.values.entries()){let l=At(t,100*s/i.total,1)+" %",d=n.segments?.[o]||{},c=e.buttons[o];c.hidden=s<=0,c.style.flexGrow=String(100*s/i.total),c.style.setProperty("--seb-color",d.color||as[o]),c.setAttribute("aria-label",(d.name||a[o])+" · "+At(t,s,1)+" "+(n.unit||"kWh")+" · "+l),c.firstElementChild.textContent=l}e.active!==null&&e.show(e.active)}function pn(e){clearTimeout(e.timer);let{hass:t,sources:n,config:i}=e,r=i.time_zone||t.config?.time_zone||"UTC",a=Date.now(),o;try{o=Ze(a,r)}catch{o=null}let s=JSON.stringify([n?.groups,r,o,t.user?.id]),l=t.connection||t;if((e.key!==s||e.connection!==l)&&Object.assign(e,{key:s,connection:l,request:null,balance:null}),Gr(e),!n||o===null||document.hidden||typeof t.callWS!="function")return;let d=en(t,n.ids,r,a);e.request!==d&&(e.request=d,d.then(c=>{if(!(e.disposed||e.request!==d||e.key!==s)){if(Ze(Date.now(),r)!==o)return pn(e);e.balance=ls(n,c),Gr(e)}})),e.timer=setTimeout(()=>pn(e),6e4-a%6e4+10)}function ri(e,t,n){let i=un.get(e);(!i||i.card.parentNode!==e)&&(ai(e),i=cs(e),un.set(e,i)),i.config=t,i.hass=n,i.sources=ss(t);let r=[...new Set([t.entity,...i.sources?.ids??[],...Object.keys(t.alert_manager?.entities||{})].filter(Boolean))],a=re(n,t,r);i.alert.replaceChildren(...a?[a]:[]),ge(i.card,n,t,r),pn(i)}function ai(e){un.get(e)?.dispose(),un.delete(e)}var mn=new WeakMap,Xr=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;function ds(e,t){if(typeof e!="string")return;if(Xr.test(e.trim()))return e.trim();if(!/{[{%#]/.test(e))return;let n=e.match(/(['"])([a-z_][a-z0-9_]*\.[a-z0-9_]+)\1|\bstates\.([a-z_][a-z0-9_]*\.[a-z0-9_]+)\b|\b(?:states|state_attr|is_state|is_state_attr|has_value)\s*\(\s*(entity)\s*[,)]/);return n?.[2]||n?.[3]||n?.[4]&&t}function Zr(e,t,n,i,r){let a=n[i],o=ds(a,r),s=o&&e.states?.[o],l=typeof a=="string"&&Xr.test(a.trim()),d=t[i+"_unit"],c,p="";if(l){let f=T(s?.state),h=f===null?null:T(f*(T(t[i+"_scale"])??1));if(h!==null){let b=t[i+"_precision"]??e.entities?.[o]?.display_precision??s.attributes?.suggested_display_precision??s.attributes?.display_precision;c=At(e,h,b),p=String(d??s.attributes?.unit_of_measurement??"")}else{let b=!s||["","unknown","unavailable","NaN","Infinity","-Infinity"].includes(s.state),y=(e.locale?.language||e.language||"").startsWith("fr");c=b?i==="primary"?"—":y?"Indisponible":"Unavailable":s.state}}else{let f=t[i];c=String((f&&typeof f=="object"?f.text:f)??"").trim(),c?p=String(d??""):i==="primary"&&(c="—")}return{entity:o,state:s,direct:l,value:c,unit:p}}function us(e,t,n,i,r){let a=t.flow_entity?e.states?.[t.flow_entity]:i.direct?i.state:void 0,o=T(a?.state),s=T(t.flow_scale)??(t.flow_entity?1:T(t.primary_scale)??1),l=o===null?null:T(o*s*(t.invert_flow===!0?-1:1)),d=String(t.flow_unit??(t.flow_entity?a?.attributes?.unit_of_measurement:t.primary_unit??i.state?.attributes?.unit_of_measurement)??"").trim(),c=Math.max(0,T(t.deadband??n.deadband)??0),p=t.animate===!1||l===null||Math.abs(l)<=c?0:Math.sign(l),f=(k,_)=>T(t.animation?.[k])??T(n.animation?.[k])??_,h=St(Math.floor(f("max_arrows",5)),1,12),b=Math.max(1,f("reference",1e4)),y=d==="kW"?1e3:d==="MW"?1e6:1,m=1+(h-1)*Math.min(1,Math.abs(l??0)*y/b),v=r===void 0||Math.abs(m-r)>.6?Math.round(m):r;return{direction:p,demand:St(v,1,h),speed:Math.max(1,f("speed",24))}}function oi(e,t,n,i,r,a,o){let s=i?{action:"more-info"}:{action:"none"},l={tap_action:r[a+"tap_action"]??s,hold_action:r[a+"hold_action"]??s,double_tap_action:r[a+"double_tap_action"]??{action:"none"}};e.dataset.pinIndex=String(o),Q(e,t,n,i,l);let d=Object.values(l).some(c=>(c?.action??c)!=="none");return ee(e,"aria-disabled",!d),ee(e,"tabindex",(l.tap_action.action??l.tap_action)==="none"?-1:0),d}function ps(e,t,n,i){let r=n.alert_manager?.show_badge===!1?null:Tt(t,n,i),a=r?JSON.stringify([r.id,r.state,r.icon,r.color,r.truncated,n.alert_manager?.color_badge,t.locale?.language,t.language]):null;e.badgeKey!==a&&(e.badgeKey=a,e.badge?.remove(),e.badge=r&&re(t,n,i),e.badge&&e.iconBox.append(e.badge))}function Yr(e,t,n,i=t){let r=mn.get(e);(!r||r.host.parentNode!==e)&&(fn(e),r=Jr(e),mn.set(e,r));let a=t.slots||{},o=h=>!!(a[h]&&a[h].enabled!==!1),s=(n.locale?.language||n.language||"").startsWith("fr"),l=o(1)||o(4),d=o(3)||o(6),c=l===d?50:l?75:25,p=St(T(t.height)??310,280,600),f=!r.drawn||c!==r.middlePosition||p!==r.height;r.middlePosition=c,r.height=p,r.host.style.setProperty("--sf-full-height",p+"px"),ee(r.host,"data-sf-rows",1+Number(l)+Number(d)),r.canvas.style.setProperty("--sf-middle-position",c+"%"),ee(r.canvas,"aria-label",t.name||(s?"Flux":"Flows"));for(let h of dn){let b=r.nodes[h],y=r.edges[h],m=a[h]||{},v=i.slots?.[h]||m,k=!o(h),_=k||[4,6].includes(h)&&!o(5);if((b.el.hidden!==k||y.hidden!==_)&&(f=!0),b.el.hidden=k,y.hidden=_,ee(y.group,"display",_?"none":"inline"),k){y.wasHidden=!0,r.updateMotion(y);continue}let C=Zr(n,m,v,"primary",t.entity),u=Zr(n,m,v,"secondary",t.entity),A=u.value+(u.unit?" "+u.unit:""),P=String(m.name??C.state?.attributes?.friendly_name??(s?"Emplacement ":"Slot ")+h),w=Z(m.color,"var(--secondary-text-color, #676767)"),E=m.icon||C.state?.attributes?.icon||"mdi:flash",g=us(n,m,t,C,y.demand),O=y.wasHidden!==_||y.direction!==g.direction||y.speed!==g.speed||y.demand!==g.demand;Object.assign(y,g,{wasHidden:_}),b.el.style.getPropertyValue("--sf-color")!==w&&(b.el.style.setProperty("--sf-color",w),y.group.style.setProperty("--sf-color",w)),(b.number.textContent!==C.value||b.unit.textContent!==(C.unit?" "+C.unit:""))&&r.fitValues(h),h===4&&b.secondary.textContent!==A&&(f=!0),Ct(b.label,P),Ct(b.number,C.value),Ct(b.unit,C.unit?" "+C.unit:""),Ct(b.secondary,A),b.secondary.title=A,ee(b.icon,"icon",E),ee(y.group,"data-direction",g.direction),O&&r.updateMotion(y);let S=[...new Set([C.entity,u.entity,m.flow_entity].filter(Boolean))];ps(b,n,t,S),ee(b.el,"aria-label",[P,C.value+(C.unit?" "+C.unit:""),A].filter(Boolean).join(" · ")),ee(b.value,"aria-label",(s?"Ouvrir les détails":"Show details")+" · "+P),oi(b.el,n,e.host,C.entity,m,"",h),oi(b.value,n,e.host,C.entity,m,"primary_",h);let M=oi(b.secondary,n,e.host,u.entity,m,"secondary_",h);b.secondary.classList.toggle("sf-detail",!!A&&M),A||ee(b.secondary,"tabindex",-1)}ge(r.host,n,t,ie(i)),ee(r.junction,"display",[1,2,3,5].some(o)?"inline":"none"),f&&r.draw(),r.drawn=!0}function fn(e){mn.get(e)?.dispose(),mn.delete(e),ai(e)}var Et=new Map;function Mt(e,t){let n=JSON.stringify([e,t]);return Et.has(n)||(Et.size>=32&&Et.clear(),Et.set(n,new Intl.DateTimeFormat(e,t))),Et.get(n)}function gn(e,t){let n=Mt("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});return Object.fromEntries(n.formatToParts(e).filter(i=>i.type!=="literal").map(i=>[i.type,Number(i.value)]))}function hn(e,t,n){let i=gn(e,n),r=Date.UTC(i.year,i.month-1,i.day+t),a=r;for(let o=0;o<3;o++){let s=gn(a,n);a=r-(Date.UTC(s.year,s.month-1,s.day,s.hour,s.minute,s.second)-a)}return a}var bn=(e,t)=>Mt("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}).format(e),zt=new Map;function Qr(e,t){let n=bn(e,t),i=t+";"+n;return zt.has(i)||(zt.size>=8&&zt.clear(),zt.set(i,{today:n,tomorrow:bn(hn(e,1,t),t),cutoff:hn(e,0,t),first:hn(e,-7,t),last:hn(e,366,t)})),zt.get(i)}var Ye=e=>["true","yes","on","1"].includes(String(e).trim().toLowerCase());function ms(e){if(!Array.isArray(e))throw Error("Invalid calendar response");let t=n=>Date.parse(typeof n=="string"?n:n?.dateTime);return e.map(n=>{let i=t(n.start),r=t(n.end);return{start:i,end:r,station:String(n.summary??"").trim().toLowerCase(),seconds:Math.round((r-i)/1e3),manual:["manual run","run once"].includes(String(n.description??"").trim().toLowerCase())}}).filter(n=>Number.isFinite(n.start)&&n.end>=n.start).sort((n,i)=>n.start-i.start)}var ea=new WeakMap;function ta(e,t){let n=e.connection??e,i=t.calendar||t.entity,r=t.logging_entity,a=t.logging_attribute||"logging_enabled",o=JSON.stringify([i,r,a]),s=ea.get(n);if(s||ea.set(n,s=new Map),s.has(o))return s.get(o);let l=new Set,d=new Map,c,p=0,f=!1,h=null,b,y,m=[],v={status:"loading",add(_){l.add(_),c??=setInterval(k,6e4)},remove(_){l.delete(_),!l.size&&(clearInterval(c),c=void 0,p++,s.get(o)===v&&s.delete(o))},read(_,C=Date.now()){let u=_.states?.[i];if(!u||["unavailable","unknown"].includes(u.state)){p++,f=!1,h=null,y=void 0,m=[],d.clear(),v.status=u?"unavailable":"missing";return}let A=_.config?.time_zone||"UTC",P=Qr(C,A),w=Ye(_.states?.[r]?.attributes?.[a]),E=JSON.stringify([A,P.today,w]),g=C-h;if(b===E&&(f||h!==null&&g<(v.status==="error"?6e4:3e4)))return;let O=JSON.stringify([E,Object.keys(_.states).filter(z=>z===i||z.includes("opensprinkler")).sort().map(z=>[z,_.states[z]?.last_updated])]);if(v.status==="ready"&&y===O&&g<9e5)return;y=O,b=E,f=!0,h=C,v.status="loading";let S=++p,M=new URLSearchParams({start:new Date(P.first).toISOString(),end:new Date(P.last).toISOString()});Promise.resolve().then(()=>_.callApi("get","calendars/"+encodeURIComponent(i)+"?"+M)).then(z=>{S===p&&(m=ms(z),v.status="ready")}).catch(()=>{S===p&&(m=[],v.status="error")}).finally(()=>{S===p&&(f=!1,d.clear(),k())})},view(_,C,u,A){let P=[...new Set((Array.isArray(_)?_:[]).map(O=>String(O).trim().toLowerCase()).filter(Boolean))].sort(),w=Qr(C,u),E=JSON.stringify([P,w.cutoff,A]);if(!d.has(E)){let O=m.filter(M=>P.includes(M.station)),S=A?O.filter(M=>M.start>=w.first&&M.end<=w.cutoff&&M.end-M.start>=6e4).reverse():[];d.size>=32&&d.clear(),d.set(E,{stationEvents:O,history:S})}let g=d.get(E);return{history:g.history,next:g.stationEvents.find(O=>O.start>=C),today:w.today,tomorrow:w.tomorrow}}};function k(){for(let _ of[...l])_()}return s.set(o,v),v}function na(e){let t=Math.floor(e/3600),n=[Math.floor(e/60)%60,e%60].map(i=>String(i).padStart(2,"0")).join(":");return t?String(t).padStart(2,"0")+":"+n:n}function si(e,t,n,i){let r=gn(e,n).year===gn(t,n).year?{}:{year:"numeric"};return Mt(i,{timeZone:n,day:"numeric",month:"short",...r}).format(e)}var Qe=new WeakMap,yn={action:"more-info"},ra=Rt+`
:host([hidden]),[hidden]{display:none!important}
ha-card.equipment{display:block;position:relative;padding:0;min-height:0}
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
.group{padding:10px;display:grid;gap:8px}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;min-width:0}
.grid .hue-tile{border:1px solid var(--divider-color)}
.irrigation-next{display:flex;align-items:center;gap:10px}
.irrigation-next .reading{margin-inline-start:auto;display:grid;text-align:end;white-space:pre}
.irrigation-next .reading strong{font-size:var(--signature-compact-value-font-size,20px)}
.table-card{width:100%;border-spacing:0;font-size:var(--signature-secondary-font-size,13px)}
.table-card td{padding:8px 6px;border-top:1px solid var(--divider-color)}
.table-card td:last-child{text-align:end}
.table-card td:nth-child(3){overflow-wrap:anywhere}
.weekdays ha-card,ha-card.weekdays{display:flex;padding:12px;gap:6px;align-items:stretch}
ha-card.weekdays .identity{width:100%;min-width:100%;pointer-events:none}
ha-card.weekdays .subs{width:100%;display:flex;justify-content:space-between}
ha-card.weekdays .sub{flex:1 1 36px;min-height:44px}
@media(pointer:coarse){ha-card.weekdays .sub{min-width:44px}}
`;function te(e,t,n){let i=document.createElement(e);return t&&(i.className=t),e==="button"&&(i.type="button"),n?.append(i),i}function ze(e,t){let n=String(t??"");e.textContent!==n&&(e.textContent=n)}function se(e,t,n){return String(e.language??e.locale?.language??"fr").startsWith("fr")?t:n}function ci(e,t,n){t&&!n.hidden||!t&&e.hidden&&!n.hidden||n.hidden!==!t&&(n.hidden=!t,e.hidden=!t,e.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:t},bubbles:!0,composed:!0})))}function li(e){e.reader?.remove(e.refresh),e.reader=void 0}function Nt(e){let t=Qe.get(e);if(t){Qe.delete(e),li(t),t.delegated&&Vt(e);for(let n of t.routeEvents??[])window.removeEventListener(n,t.refresh);ci(e.host,!0,t)}}function aa(e,t){let n=Qe.get(e);if(n&&n.kind===t)return n;Nt(e);let i=te("style");i.textContent=ra;let r=te("ha-card","equipment");return e.replaceChildren(i,r),n={kind:t,card:r,root:e},Qe.set(e,n),n}function oa(e,t,n){let i=[...new Set([...ie(t),t.calendar,...[...Array.isArray(t.lights)?t.lights:[],...Array.isArray(t.scenes)?t.scenes:[]].map(a=>ui(a).entity)].filter(Boolean))];e.badge??=te("span","badge-slot",e.card);let r=re(n,t,i);e.badge.replaceChildren(...r?[r]:[]),ge(e.card,n,t,i)}function sa(e,t,n,i){let r=Qe.get(e);if(r?.kind!==i&&(Nt(e),r={kind:i,delegated:!0,root:e},Qe.set(e,r)),r.raw!==t){r.raw=t;let a=t.sub_buttons??t.sub_button,s=(Array.isArray(a)?a:[...a?.main??[],...a?.bottom??[]]).flatMap(l=>l?.buttons??[l]).map(ui);i==="animation"&&!s.length&&t.entity?.startsWith("switch.")&&s.push({entity:t.entity,type:"switch"}),i==="animation"&&(r.animations=s.map(l=>["hue-animation-start","hue-animation-stop","hue-animation-disabled"].includes(l.css_class)?l.css_class:null),s.forEach((l,d)=>{r.animations[d]&&(s[d]={...l,type:"switch",tap_action:l.tap_action??{action:"none"}})})),r.compact={...t,controls:"none",sub_buttons:s,show_icon:i==="weekdays"?!1:t.show_icon,show_state:i==="weekdays"?!1:t.show_state}}Dt(e,r.compact,n),(!r.style?.isConnected||r.style.parentNode!==e)&&(r.style=te("style","",e),r.style.textContent=ra),e.querySelector("ha-card")?.classList.add(i),r.animations&&r.animations.forEach((a,o)=>{if(!a)return;let s=e.querySelector('[data-pin-index="'+(o+1)+'"]');s&&(s.setAttribute("aria-checked",String(a==="hue-animation-stop")),s.disabled=a==="hue-animation-disabled")})}function la(e,t){let n=e.available==null?!0:Ye(e.available),i=Ye(e.selected);if(e.status!=null)try{let r=typeof e.status=="string"?JSON.parse(e.status):e.status;n=Ye(r?.available),i=Ye(r?.selected)}catch{n=i=!1}return{available:n&&!!t&&t.state!=="unavailable"&&(t.state!=="unknown"||String(e.entity).startsWith("scene.")),selected:i}}function fs(e){let t=(Array.isArray(e)?e:String(e??"").split(",")).map(n=>String(n).trim());return t.length===3&&t.every(n=>/^#[\da-f]{6}$/i.test(n))?"linear-gradient(115deg,"+t.join(",")+")":"none"}function hs(e){if(!e||["unknown","unavailable"].includes(e.state))return null;if(e.state==="off")return 0;let t=e.attributes.brightness;return typeof t=="number"&&Number.isFinite(t)?Math.round(Math.max(0,Math.min(255,t))*100/255):null}function gs(e,t){let n=Number(t);if(!/^light\.[a-z0-9_]+$/.test(e)||!Number.isInteger(n)||n<0||n>100)return;let i={entity_id:e};return n===0?{action:"perform-action",perform_action:"light.turn_off",target:i}:{action:"perform-action",perform_action:"light.turn_on",data:{brightness_pct:n},target:i}}function ca(e,t,n){let i=te("button","hue-tile "+t,e);n&&(i.dataset.pinIndex=String(n));let r=t==="light"?de("mdi:lightbulb"):null;r&&i.append(r);let a=te("span","name",i),o=t==="light"?te("span","state",i):null;return{button:i,name:a,state:o,icon:r,mode:t}}function da(e,t,n,i){let r=i.states?.[n.entity],{available:a,selected:o}=la(n,r),s=n.name??r?.attributes?.friendly_name??n.entity??"";ze(e.name,s),e.button.disabled=!a,e.button.setAttribute("aria-label",s);let l;if(e.mode==="scene")e.button.style.setProperty("--palette",fs(n.palette)),e.button.setAttribute("aria-pressed",String(o)),l=n.entity?.startsWith("scene.")?{action:"perform-action",perform_action:"scene.turn_on",target:{entity_id:n.entity}}:yn;else{ze(e.state,Ae(i,n.entity));let d=r?.attributes?.rgb_color;e.icon.icon=n.icon||r?.attributes?.icon||"mdi:lightbulb",e.icon.style.color=r?.state==="on"&&Array.isArray(d)&&d.length===3&&d.every(c=>Number.isFinite(c)&&c>=0&&c<=255)?"rgb("+d.join(",")+")":"",e.button.setAttribute("aria-pressed",String(r?.state==="on")),l=n.entity?.startsWith("light.")?{action:"toggle"}:yn}Q(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??l})}function ua(e,t){let n=te("div","brightness",e),i=te("button","preset-main",n),r=de("mdi:brightness-6");i.append(r);let a=te("span","name",i),o=te("output","",i),s=te("input","",n);s.type="range",s.min="0",s.max="100",s.step="1",s.dataset.pinIndex="1";let l={wrap:n,button:i,name:a,out:o,input:s};return s.addEventListener("pointerdown",()=>{l.dragging=!0}),s.addEventListener("pointercancel",()=>{l.dragging=!1,di(l,t,l.config,l.hass)}),s.addEventListener("input",()=>{ze(o,s.value+" %")}),s.addEventListener("change",()=>{l.dragging=!1;let d=gs(l.config.entity,s.value);!s.disabled&&d&&ye(l.hass,t,l.config.entity,d,s)}),s.addEventListener("pointerup",()=>{l.dragging=!1}),s.addEventListener("blur",()=>{l.dragging=!1}),l}function di(e,t,n,i){e.hass=i,e.config=n;let r=i.states?.[n.entity],a=hs(r),{available:o}=la(n,r),s=r?.attributes?.supported_color_modes;e.input.disabled=!o||!String(n.entity).startsWith("light.")||Array.isArray(s)&&s.length>0&&s.every(d=>d==="onoff"||d==="unknown"),e.wrap.style.setProperty("--accent",Z(n.color));let l=n.name??r?.attributes?.friendly_name??n.entity??"";ze(e.name,l),e.dragging||(e.input.value=String(a??0),ze(e.out,a==null?"—":a+" %")),e.input.setAttribute("aria-label",se(i,"Luminosité","Brightness")+" · "+l),Q(e.button,i,t,n.entity,{...n,tap_action:n.tap_action??yn})}function ui(e){return typeof e=="string"?{entity:e}:e??{}}function bs(e,t,n){let i=e.root.host;e.group||(e.group=te("div","group",e.card),e.cells=new Map),t.entity?(e.brightness??=ua(e.group,i),e.group.prepend(e.brightness.wrap),di(e.brightness,i,t,n)):e.brightness&&(e.brightness.wrap.remove(),e.brightness=void 0);let r=t.entity?1:0;for(let[a,o]of[["lights","light"],["scenes","scene"]]){let s=Array.isArray(t[a])?t[a].map(ui):[];e[a]||(e[a]=te("div","grid",e.group));let l=e[a];l.hidden=!s.length,s.forEach((d,c)=>{let p=a+c,f=e.cells.get(p);f?f.button.dataset.pinIndex=String(++r):(f=ca(l,o,++r),e.cells.set(p,f)),f.button.hidden=!we(n,d.visibility,d.entity),da(f,i,d,n)});for(let[d,c]of e.cells)d.startsWith(a)&&Number(d.slice(a.length))>=s.length&&(c.button.remove(),e.cells.delete(d))}}function pa(e,t,n){let i=t.mode||"light";if(i==="animation"){sa(e,t,n,"animation");return}let r=aa(e,"hue-"+i),a=e.host;i==="brightness"?(r.control??=ua(r.card,a),di(r.control,a,t,n)):i==="popup"?bs(r,t,n):(r.tile??=ca(r.card,i==="scene"?"scene":"light"),da(r.tile,a,t,n)),oa(r,t,n)}function ys(e,t){let n=e.root.host;return!t.popup||n.editMode||n.preview?!0:window.location.hash===t.popup}function xs(e,t){if(!!t.popup==!!e.routeEvents)return;let n=["hashchange","popstate","location-changed"];if(t.popup){for(let i of n)window.addEventListener(i,e.refresh);e.routeEvents=n}else{for(let i of e.routeEvents)window.removeEventListener(i,e.refresh);e.routeEvents=void 0}}function ia(e,t,n){return Mt(n,{timeZone:t,hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(e)}function vs(e,t,n,i,r){let a=Date.now(),o=i.config?.time_zone||"UTC",s=i.language??i.locale?.language??"fr",l=Ye(i.states?.[n.logging_entity]?.attributes?.[n.logging_attribute||"logging_enabled"]),{next:d,history:c,today:p,tomorrow:f}=r.view(n.stations,a,o,l),h=r.status,b=h==="ready";if(t==="history"){if(e.data!==c||e.locale!==s||e.tz!==o){e.table??=te("table","table-card",e.card),e.table.setAttribute("aria-label",se(i,"Historique des arrosages","Irrigation history"));let y=te("tbody");for(let m of c){let v=te("tr","",y);for(let k of[si(m.start,a,o,s),ia(m.start,o,s),m.manual?se(i,"Manuel / commande HA","Manual / HA command"):se(i,"Programme automatique","Scheduled program"),na(m.seconds)])ze(te("td","",v),k)}e.table.replaceChildren(y),e.data=c,e.locale=s,e.tz=o}}else{e.button||(e.button=te("button","preset-main frame",e.card),t==="next"&&(e.button.classList.add("irrigation-next"),e.icon=de("mdi:calendar-clock"),e.button.append(e.icon)),e.title=te("span","name",e.button),e.reading=te("span","reading",e.button),e.sub=te("span","state",e.reading),e.value=te("strong","",e.reading));let y=n.calendar||n.entity;if(Q(e.button,i,e.root.host,y,{...n,tap_action:n.tap_action??(y?yn:{action:"none"})}),t==="next"){ze(e.title,n.name??se(i,"Prochain arrosage prévu","Next irrigation"));let m=b&&d?bn(d.start,o):null;ze(e.sub,m===null?"":m===p?se(i,"Aujourd’hui","Today"):m===f?se(i,"Demain","Tomorrow"):si(d.start,a,o,s)),ze(e.value,b?d?ia(d.start,o,s):se(i,"Aucun prévu","None scheduled"):h==="loading"?se(i,"Chargement…","Loading…"):se(i,"Indisponible","Unavailable"))}else{let m=b?l?se(i,"Aucun arrosage sur les 7 derniers jours","No irrigation in the last 7 days"):se(i,"Journalisation désactivée","Logging disabled"):h==="loading"?se(i,"Chargement de l’historique…","Loading history…"):h==="missing"?se(i,"Calendrier introuvable","Calendar not found"):se(i,"Calendrier indisponible","Calendar unavailable"),v=b?l?se(i,"Les commandes manuelles apparaissent le lendemain","Manual commands appear the following day"):se(i,"Activer les logs dans OpenSprinkler","Enable logging in OpenSprinkler"):h==="loading"?se(i,"Lecture du calendrier","Reading calendar"):h==="missing"?y:se(i,"Historique temporairement indisponible","History temporarily unavailable");ze(e.title,n.name??m),ze(e.sub,v),ze(e.value,"")}}ci(e.root.host,t==="history"?b&&!!c.length:t==="empty"?!b||!c.length:!0,e),oa(e,n,i)}function pi(e,t,n){let i=t.role||"next";if(i==="weekdays"){sa(e,t,n,"weekdays");return}let r=aa(e,"irrigation-"+i);if(r.hass=n,r.config=t,r.refresh??=()=>{e.host.isConnected&&Qe.get(e)===r&&pi(e,r.config,e.host.hass??r.hass)},xs(r,t),!ys(r,t)){li(r),ci(e.host,!1,r);return}let a=ta(n,t);r.reader!==a&&(li(r),r.reader=a,a.add(r.refresh)),r.reader.read(n),vs(r,i,t,n,r.reader)}var ma=({root:e,lang:t,available:n=()=>!0,onSubmit:i,onDismiss:r=()=>{}})=>{let a=t.startsWith("fr"),o=a?"Code requis":"PIN required",s=a?"Code PIN":"PIN",l=a?"Valider":"Confirm",d=a?"Afficher le code":"Show PIN",c=document.createElement("dialog");c.className="signature-pin-dialog",c.setAttribute("aria-label",o),c.innerHTML='<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'+[1,2,3,4,5,6,7,8,9].map(S=>'<button type="button" data-digit="'+S+'">'+S+"</button>").join("")+'<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';let p=c.querySelector("form"),f=c.querySelector("input"),h=c.querySelector(".signature-pin-error"),b=c.querySelector("[data-reveal]"),y=c.querySelector("[data-clear]"),m=[...c.querySelectorAll("[data-digit]")],v=c.querySelector('button[type="submit"]');c.querySelector("h2").textContent=o,f.setAttribute("aria-label",s),f.placeholder=s,c.querySelector("[data-close]").setAttribute("aria-label",a?"Annuler":"Cancel"),y.setAttribute("aria-label",a?"Effacer le code":"Clear PIN"),b.setAttribute("aria-label",d),v.setAttribute("aria-label",l),f.inputMode="none",f.readOnly=!0;let k=!1,_=!1,C=!1,u=()=>/^[0-9]+$/.test(f.value),A=()=>{f.disabled=b.disabled=k||_,m.forEach(S=>{S.disabled=k||_}),y.disabled=k||_||!f.value,v.disabled=k||_||!u()},P=()=>{f.type="password",b.setAttribute("aria-pressed","false"),b.setAttribute("aria-label",d)},w=()=>{C||(C=!0,f.value="",P(),c.open&&c.close(),c.remove(),r())},E=S=>{!k&&!_&&!C&&(f.value+=S,A(),f.focus())};m.forEach(S=>S.addEventListener("click",()=>E(S.dataset.digit))),y.addEventListener("click",()=>{f.value="",A(),f.focus()}),f.addEventListener("input",A),b.addEventListener("click",()=>{let S=f.type==="password";f.type=S?"text":"password",b.setAttribute("aria-pressed",String(S)),b.setAttribute("aria-label",S?a?"Masquer le code":"Hide PIN":d),f.focus()}),c.addEventListener("keydown",S=>{k||_||S.ctrlKey||S.metaKey||S.altKey||(/^[0-9]$/.test(S.key)?(S.preventDefault(),E(S.key)):["Backspace","Delete"].includes(S.key)?(S.preventDefault(),f.value=S.key==="Delete"?"":f.value.slice(0,-1),A()):S.key==="Enter"&&S.target===f&&(S.preventDefault(),v.disabled||p.requestSubmit()))}),c.querySelector("[data-close]").addEventListener("click",w);let g=S=>{let{left:M,right:z,top:R,bottom:U}=c.getBoundingClientRect();return S.target===c&&(S.clientX<M||S.clientX>z||S.clientY<R||S.clientY>U)},O=!1;c.addEventListener("pointerdown",S=>{O=g(S)}),c.addEventListener("pointercancel",()=>{O=!1}),c.addEventListener("click",S=>{let M=O&&g(S);O=!1,M&&(S.preventDefault(),S.stopPropagation(),w())}),c.addEventListener("cancel",S=>{S.preventDefault(),w()}),c.addEventListener("close",w),p.addEventListener("submit",async S=>{if(S.preventDefault(),C||k||_||!u()||!p.reportValidity())return;if(!n()){f.value="",h.textContent=a?"Cette commande n’est plus disponible.":"This control is no longer available.",h.hidden=!1,_=!0,A();return}k=!0,h.hidden=!0;let M=f.value;f.value="",P(),A();try{let z=await i(M);if(C)return;z?(h.textContent=z,h.hidden=!1):w()}catch{if(C)return;h.textContent=a?"La commande a échoué. Réessayez.":"Action failed. Try again.",h.hidden=!1}finally{k=!1,C||(A(),f.focus())}}),A(),e.append(c);try{c.showModal(),f.focus()}catch{w()}return{dialog:c,dismiss:w}},mi=`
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
`;var Lt=new WeakMap,fa=["hass-action","hass-more-info"];function ha(e,t,n){return!e||e.enabled===!1||Array.isArray(e.users)&&e.users.length&&t&&!e.users.includes(t)?!1:e.scope!=="sub_buttons"?!0:n>0&&(!Array.isArray(e.sub_buttons)||!e.sub_buttons.length||e.sub_buttons.some(i=>String(i)===String(n)))}function fi(e,t){let n=0,i=!0;for(let r=t;r;r=r.parentNode??r.host)if(!n&&r.dataset?.pinIndex&&(n=Number(r.dataset.pinIndex)||0),(r.hidden||r.disabled||r.getAttribute?.("aria-disabled")==="true")&&(i=!1),r===e)return{index:n,available:i&&e.isConnected};return{index:0,available:!1}}var ws=[...new Set([...mi.matchAll(/var\((--[\w-]+)/g)].map(e=>e[1]))];function _s(e){let t=document.createElement("div");t.style.display="contents";let n=getComputedStyle(e);for(let a of ws)t.style.setProperty(a,n.getPropertyValue(a));let i=t.attachShadow({mode:"open"}),r=document.createElement("style");return r.textContent=mi,i.append(r),e.ownerDocument.body.append(t),{root:i,wrapper:t}}function ks(e,t,n){let{host:i,options:r,user:a}=e,{index:o,available:s}=fi(i,t);if(!s)return;if(!ha(r,a,o))return n();if(e.pending)return;let{root:l,wrapper:d}=_s(i),c=e.hass.language||e.hass.locale?.language||"en",p=c.startsWith("fr"),f=r.code_hash??(/^[0-9]+$/.test(String(r.code??""))?it(String(r.code)):null),h={};return e.pending=h,new Promise((b,y)=>{let m=()=>{let _=fi(i,t);return Lt.get(i)===e&&e.pending===h&&_.available&&_.index===o&&(!i.hass||i.hass.user?.id===a&&i.hass.connection===e.connection)},k=ma({root:l,lang:c,available:m,onDismiss:()=>{e.pending===h&&(e.pending=void 0),d.remove(),b()},onSubmit:_=>{if(typeof f!="string"||!/^[a-f0-9]{64}$/i.test(f))return p?"Configurez un code PIN dans les réglages de la carte.":"Configure a PIN in the card settings.";if(it(_)!==f.toLowerCase())return p?"Code incorrect. Réessayez.":"Incorrect PIN. Try again.";if(!m())return p?"Commande expirée.":"Action expired.";try{b(n())}catch(C){y(C)}}});h.dismiss=k.dismiss})}function hi(e){let t=Lt.get(e);if(t){Lt.delete(e),t.pending?.dismiss();for(let n of fa)e.removeEventListener(n,t.intercept,!0)}}function ga(e,t,n){let i=t.pin??t.signature_pin,r=Lt.get(e);if(r&&r.config===t&&r.user===n.user?.id&&r.connection===n.connection){r.hass=n;return}if(hi(e),!i||i.enabled===!1)return;let a=new WeakSet,o={host:e,options:i,config:t,hass:n,user:n.user?.id,connection:n.connection};o.intercept=s=>{if(a.delete(s))return;let l=s.composedPath()[0],{index:d}=fi(e,l);if(!ha(i,o.user,d)||(s.preventDefault(),s.stopImmediatePropagation(),o.pending))return;let c=structuredClone(s.detail);if(c&&typeof c=="object")for(let p of Object.getOwnPropertySymbols(s.detail))c[p]=s.detail[p];ks(o,l,()=>{let p=new CustomEvent(s.type,{detail:c,bubbles:!0,composed:!0,cancelable:!0});a.add(p),l.dispatchEvent(p)})},Lt.set(e,o);for(let s of fa)e.addEventListener(s,o.intercept,!0)}var ba=Symbol("signature-reaction-dispatched"),ya=e=>/\{[\{%#]/.test(e);function xa(e,t,n,i,r){let a=i,o=i.Date,s=i.setTimeout.bind(i),l=i.clearTimeout.bind(i),d=new Set,c=[],p=[],f=new Map,h=new Set,b=x=>{let L=Number(x);return Number.isFinite(L)&&L>0?Math.min(L,86400)*1e3:0},y=()=>a.location.pathname+a.location.search+a.location.hash,m=x=>x===!0||x===1||["true","on","yes","1"].includes(String(x).trim().toLowerCase()),v=x=>typeof x=="string"?x.trim()||null:Number.isFinite(x)?x:null,k=(x,L)=>!L||Object.entries(L).every(([D,V])=>V&&typeof V=="object"&&!Array.isArray(V)?k(x?.[D],V):JSON.stringify(x?.[D])===JSON.stringify(V)),_={capture:!0,passive:!0},C=!1,u,A=o.now(),P=!1,w,E,g=!1,O=x=>{let L=x.host,D=L.hass??x.hass,V=L._config??x.config;return L.isConnected&&!L.editMode&&!L.preview&&D?.connection===e&&D?.user?.id===t&&!!D?.user?.is_admin===x.admin&&V?.reactions===x.options},S=()=>{if(E&&O(E))return E;E=void 0;for(let x of d)if(O(x)){E=x;break}return E},M=()=>!C&&!P&&e.connected!==!1&&!!S(),z=(x,L)=>{x.warning!==L&&(x.warning=L,i.console.warn("Signature Reactions [règle "+x.number+"]: "+L))},R=x=>{if(x)try{Promise.resolve(x()).catch(()=>{})}catch{}},U=x=>{l(x.delayTimer),x.delayTimer=void 0,x.generation++;for(let L of[...h])L.entry===x&&L.cancel()},le=(x,L,D)=>{let V=f.get(x);V||(V={active:!0,callbacks:new Set([D])},f.set(x,V),Promise.resolve(e.subscribeMessage(he=>{if(V.active&&!C)for(let Le of V.callbacks)Le(he)},L)).then(he=>{V.active?V.unsubscribe=he:R(he)}).catch(()=>{if(!(!V.active||C))for(let he of c)he.subscription===x&&z(he,"abonnement refusé ou indisponible ; vérifier la configuration et les droits.")})),V.callbacks.add(D)},K=x=>{x.defaultPrevented||x.detail?.[ba]?.()},W=(x,L)=>{let D=S();if(!M()||!D||!x?.action||x.action==="none"||x.action==="navigate"&&!B(x.navigation_path))return;let V={action:"tap",config:{entity:D.config.entity,tap_action:x}};L&&(V[ba]=L),D.host.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,cancelable:!0,detail:V}))},$=x=>typeof x=="string"?ya(x):x&&typeof x=="object"&&Object.values(x).some($),G=async(x,L,D,V)=>{if(!V)return L;let he=!1,Le=x.data,Fe=async Se=>Array.isArray(Se)?Promise.all(Se.map(Fe)):Se&&typeof Se=="object"?Object.fromEntries(await Promise.all(Object.entries(Se).map(async([Re,ce])=>[Re,await Fe(ce)]))):typeof Se!="string"||!ya(Se)?Se:new Promise(Re=>{let ce={active:!0,entry:x};h.add(ce);let Pt=$e=>{ce.active&&(ce.active=!1,l(ce.timer),h.delete(ce),R(ce.unsubscribe),Re($e))};ce.cancel=()=>{he=!0,Pt(void 0)},ce.timer=s(ce.cancel,1e4),Promise.resolve(e.subscribeMessage($e=>{$e?.error||!M()||D!==x.generation?ce.cancel():Pt($e?.result)},{type:"render_template",template:Se,variables:{event:{data:Le},user_id:t},report_errors:!0})).then($e=>{ce.active?ce.unsubscribe=$e:R($e)}).catch(ce.cancel)}),dt=await Fe(L);return he?(M()&&D===x.generation&&z(x,"paramètre Jinja invalide ou indisponible ; action annulée."),null):dt},ue=()=>{w&&(l(w.timer),w=null)},N=()=>{for(let x of p)w&&(l(x.idleTimer),x.idleTimer=void 0),!x.idleTimer&&!x.idleFired&&!w&&!C&&(x.idleTimer=s(()=>{if(x.idleTimer=void 0,o.now()<A+x.idleAfter){N();return}M()&&(x.idleFired=!0,g=!0,Y(x,{}))},Math.max(0,A+x.idleAfter-o.now())))},q=()=>{let x=w;!x||!M()||(ue(),(!x.expected||y()===x.expected)&&W(x.action),A=o.now(),N())},B=x=>{if(typeof x!="string"||!x||!/^(\/|\?|#)/.test(x)||x.startsWith("//"))return null;try{let L=new URL(x,a.location.href);return L.origin===a.location.origin?L.pathname+L.search+L.hash:null}catch{return null}},J=async x=>{if(!M())return;let{rule:L}=x,D=x.generation,V=await G(x,L.action,D,x.actionTemplate),he=x.returnAfter||L.return_on_false,Le=he&&(L.return_mode==="action"||!!L.return_action),Fe=Le?await G(x,L.return_action,D,x.returnTemplate):null;if(!M()||D!==x.generation||!V||Le&&!Fe)return;let dt=V.action==="navigate"?B(V.navigation_path):null;if(V.action==="navigate"&&!dt){z(x,"destination interne invalide.");return}let Se=he?w?.entry===x?w.origin:y():void 0,Re=x.returnAfter;if(!he){W(V),A=o.now(),N();return}let ce=!1;W(V,()=>{if(ce||!M()||D!==x.generation)return;if(ce=!0,!dt&&!Le){z(x,"le retour précédent nécessite une action de navigation.");return}let Pt=Le?Fe:{action:"navigate",navigation_path:Se,navigation_replace:!0};ue(),w={entry:x,origin:Se,expected:dt,action:Pt,deadline:Re?o.now()+Re:0},Re&&(w.timer=s(q,Re)),A=o.now(),N()})},Y=(x,L)=>{if(!M())return;U(x),x.data=L;let D=x.generation,V=x.delay;V?x.delayTimer=s(()=>{x.generation===D&&J(x)},V):J(x)},ve=(x,L)=>{if(L?.error){U(x),x.seeded=!1,x.initial=!1,z(x,"template invalide ; aucune action exécutée.");return}let D=x.onChange?v(L?.result):m(L?.result),V=D!==null&&D!==!1,he=x.value,Le=x.seeded,Fe=x.initial!==!1;x.initial=!1,(V||!x.onChange)&&(x.value=D),x.seeded=!0,M()&&(V&&(Le?D!==he:Fe&&x.rule.fire_on_load===!0)&&Y(x,{}),V||(U(x),x.rule.return_on_false&&w?.entry===x&&q()))},fe=()=>{M()&&w?.expected&&y()!==w.expected&&(ue(),A=o.now(),N())},_e=x=>{if(!(x.isTrusted===!1||!M())&&(A=o.now(),g)){g=!1;for(let L of p)L.idleFired=!1;N()}},Me=()=>{P=!0;for(let x of c)x.seeded=!1,x.initial=!1,U(x)},ct=()=>{P=!1;for(let x of c)x.seeded=!1;w?.deadline&&(l(w.timer),w.timer=s(q,Math.max(0,w.deadline-o.now()))),A=o.now(),N()},et=["pointerdown","pointermove","keydown","touchstart","touchmove","wheel","scroll"],Oe={add(x){l(u),d.add(x),He&&x.host.addEventListener("hass-action",K),w?.deadline&&w.deadline<=o.now()&&(l(w.timer),w.timer=s(q,0)),w||N()},remove(x,L){d.delete(x),He&&x.host.removeEventListener("hass-action",K),E===x&&(E=void 0),d.size||(l(u),L?Oe.dispose():u=s(()=>Oe.dispose(),2e4))},dispose(){if(!C){C=!0,l(u),ue();for(let x of c)U(x),l(x.idleTimer);for(let x of f.values())x.active=!1,R(x.unsubscribe);for(let x of[...h])x.cancel();if(p.length)for(let x of et)a.removeEventListener(x,_e,_);He&&(a.removeEventListener("location-changed",fe),a.removeEventListener("popstate",fe),a.removeEventListener("hashchange",fe)),e.removeEventListener?.("disconnected",Me),e.removeEventListener?.("ready",ct);for(let x of d)x.host.removeEventListener("hass-action",K);d.clear(),E=void 0,r()}}};for(let x of n){let L=x.trigger==="idle"?b(x.seconds):0,D={rule:x,number:c.length+1,generation:0,seeded:!1,onChange:x.on_change===!0,delay:b(x.delay),returnAfter:b(x.return_after),idleAfter:L,actionTemplate:$(x.action),returnTemplate:$(x.return_action)};c.push(D),x.trigger==="idle"&&p.push(D)}let He=c.some(x=>x.returnAfter||x.rule.return_on_false),Ue=!1;if(Oe.start=x=>{if(!(C||Ue)){if(x.hass.user?.id!==t){Oe.dispose();return}Ue=!0;for(let L of c)if(L.rule.trigger!=="idle"){if(L.rule.trigger==="template"){if(typeof L.rule.template!="string"||!L.rule.template.trim())continue;L.subscription="template:"+L.rule.template,le(L.subscription,{type:"render_template",template:L.rule.template,variables:{user_id:t},report_errors:!0},D=>ve(L,D));continue}x.hass.user?.is_admin&&(L.subscription="event:"+L.rule.event_type,le(L.subscription,{type:"subscribe_events",event_type:L.rule.event_type},D=>{M()&&S()?.hass.user?.is_admin&&k(D?.data,L.rule.event_data)&&Y(L,D.data||{})}))}}},p.length)for(let x of et)a.addEventListener(x,_e,_);return He&&(a.addEventListener("location-changed",fe),a.addEventListener("popstate",fe),a.addEventListener("hashchange",fe)),e.addEventListener?.("disconnected",Me),e.addEventListener?.("ready",ct),Oe}var xn=new WeakMap,va=new WeakMap,wa=(e,t)=>!Array.isArray(e)||!e.length||e.includes(t);function gi(e){return Array.isArray(e)?e.map(gi):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(t=>[t,gi(e[t])])):e}function Ss(e,t,n){let i=new Map;for(let r of Array.isArray(e.rules)?e.rules:[]){if(!r||r.enabled===!1||!wa(r.users,t)||r.trigger==="event"&&(!n||typeof r.event_type!="string"||!r.event_type.trim())||!["event","template","idle"].includes(r.trigger)||!r.action?.action||r.trigger==="template"&&(typeof r.template!="string"||!r.template.trim())||r.trigger==="idle"&&!(Number(r.seconds)>0&&Number.isFinite(Number(r.seconds))))continue;let{id:a,name:o,users:s,enabled:l,...d}=r;d.return_mode==="previous"&&delete d.return_action,(d.return_mode==="previous"||d.return_action)&&delete d.return_mode;let c=JSON.stringify(gi(d));i.has(c)||i.set(c,d)}return i}function bi(e,t){let n=xn.get(e);n&&(xn.delete(e),n.session?.remove(n,t))}function _a(e){bi(e,!1)}function ka(e,t,n){let i=t?.reactions,r=n?.user?.id,a=!!n?.user?.is_admin,o=n?.connection;if(!e.isConnected||e.editMode||e.preview||!i||i.enabled===!1||!r||!o||!wa(i.users,r)){bi(e,!0);return}let s=xn.get(e);if(s&&s.connection===o&&s.user===r&&s.admin===a&&s.options===i){s.config=t,s.hass=n;return}let l=Ss(i,r,a),d=JSON.stringify([...l.keys()]);if(s&&s.connection===o&&s.user===r&&s.admin===a&&s.signature===d){Object.assign(s,{config:t,options:i,hass:n});return}bi(e,!0);let c={host:e,hass:n,config:t,options:i,user:r,admin:a,connection:o,signature:d};if(xn.set(e,c),!l.size)return;let p=va.get(o);p||va.set(o,p=new Map);let f=JSON.stringify([r,d]),h=p.get(f);if(!h){let b=e.ownerDocument?.defaultView||window;h=xa(o,r,[...l.values()],b,()=>{p.get(f)===h&&p.delete(f)}),p.set(f,h)}c.session=h,h.add(c),h.start(c)}var As={compact:Dt,square:zi,activities:Tn,room:Fr,panel:Rr,header:wr,navigation:_r,weather:Wr,wind_rose:Ur,flow:Yr,energy_balance:ri,hue:pa,irrigation:pi},Cs={compact:Vt,activities:Oi,room:rn,panel:rn,header:Yt,navigation:Yt,weather:Br,wind_rose:Hr,flow:fn,energy_balance:fn,hue:Nt,irrigation:Nt},Es=e=>typeof e=="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function zs(e){let t=new Set([...ie(e),...jt(e)]),n=new Set,i=!1;function r(a){if(!(!a||typeof a!="object")){a.condition==="location"&&(i=!0),a.condition==="screen"&&typeof a.media_query=="string"&&n.add(a.media_query);for(let[o,s]of Object.entries(a))["pin","reactions","signature_pin","signature_reactions"].includes(o)||(Es(s)?t.add(s):typeof s=="object"&&r(s))}}return r(e),{ids:[...t],queries:n,location:i}}var yi=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._listeners=[]}static getConfigElement(){return document.createElement("signature-card-editor")}static getStubConfig(t,n=[],i=[]){let r=[...n,...i,...Object.keys(t?.states??{})],a=r.find(o=>o.startsWith("sensor."))??r[0];return a?{layout:"compact",entity:a}:{layout:"activities",items:[]}}setConfig(t){Bi(t),this._stop();let n=Fn(t);n!==this._layout&&this.shadowRoot.replaceChildren(),this._config=t,this._layout=n,this._fields=Ri(t),this._watch=zs(t),this._last=null,this._schedule()}get connectedWhileHidden(){return!0}get editMode(){return this._editMode}set editMode(t){this._editMode!==t&&(this._editMode=t,this._dirty=!0,this._schedule())}get preview(){return this._preview}set preview(t){this._preview!==t&&(this._preview=t,this._dirty=!0,this._schedule())}get hass(){return this._hass}set hass(t){this._hass=t,this._schedule()}getCardSize(){return{square:2,room:2,panel:3,wind_rose:4,flow:5}[this._layout]??1}getGridOptions(){return Wi(this._config)}connectedCallback(){this._last=null,this._schedule()}disconnectedCallback(){this._stop(),_a(this)}_stop(){this._templates?.dispose(),this._templates=null;for(let t of this._listeners)t();this._listeners=[],Cs[this._layout]?.(this.shadowRoot),hi(this)}_schedule(){!this.isConnected||this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this._scheduled=!1,this.isConnected&&this._config&&this._hass&&this._update()}))}_update(){let t=this._hass,n=this._last,i=this._dirty;this._dirty=!1;let r=!this._templates||this._connection!==t.connection;if(r&&(this._stop(),this._connection=t.connection,this._templates=qi(this._config,this._fields,t.connection,()=>{this._dirty=this._templateChanged=!0,this._schedule()}),this._templateChanged=!0,this._layout!=="activities"))for(let a of this._watch.queries){let o=matchMedia(a),s=()=>{this._dirty=!0,this._schedule()};o.addEventListener("change",s),this._listeners.push(()=>o.removeEventListener("change",s))}ga(this,this._config,t),ka(this,this._config,t),!(!r&&!i&&n&&t.connection===n.connection&&t.language===n.language&&t.locale===n.locale&&t.themes===n.themes&&t.user===n.user&&t.entities===n.entities&&t.config===n.config&&t.localize===n.localize&&(!this._watch.location||t.states===n.states)&&this._watch.ids.every(a=>t.states[a]===n.states[a]))&&(this._templateChanged&&(this._templateChanged=!1,this._renderConfig=this._fields.length?structuredClone(this._templates.config):this._config,this._fields.length&&Cn(this._config,this._renderConfig)),this._last=t,As[this._layout](this.shadowRoot,this._renderConfig,t,this._config))}};customElements.get("signature-card")||customElements.define("signature-card",yi);var Sa=window.customCards??=[];Sa.some(e=>e.type==="signature-card")||Sa.push({type:"signature-card",name:"Signature",description:"Tiles, activities, dashboard navigation, weather and energy flows.",preview:!0,documentationURL:"https://github.com/zoic21/ha-signature-cards"});
