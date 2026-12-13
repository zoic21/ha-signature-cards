import {cardStyle} from './card-style.js';

export const scheduleStyles = `
:host { display:block; min-width:0; container-type:inline-size }
:host([hidden]),[hidden] { display:none !important }
* { box-sizing:border-box }
ha-card {
  --surface:${cardStyle.background}; --ink:var(--primary-text-color,light-dark(#202124,#e8ebee));
  --quiet:var(--secondary-text-color,light-dark(#60636b,#acb5bf));
  --control:var(--signature-control-background,color-mix(in srgb,var(--ink) 5%,var(--surface)));
  --line:var(--signature-divider-color,color-mix(in srgb,var(--ink) 8%,transparent));
  --radius:var(--signature-control-border-radius,14px);
  --emphasis:var(--signature-font-weight-semibold,600);
  --small:var(--signature-caption-font-size,12px);
  --name-size:var(--signature-name-font-size,14px);
  display:block; padding:12px; min-width:0; overflow-wrap:anywhere; color:var(--ink); background:var(--surface);
  border:${cardStyle.border}; border-radius:${cardStyle.radius}; box-shadow:${cardStyle.shadow};
  font:var(--signature-font-weight-normal,400) var(--signature-secondary-font-size,13px)/1.3 ${cardStyle.fontFamily};
  font-variant-numeric:tabular-nums;
}
button,input,select { color:inherit; font:inherit; padding:0; margin:0; min-width:0; border:0; background:none }
button { cursor:pointer; touch-action:manipulation }
button:disabled { cursor:default }
button:active:not(:disabled) { background:var(--control) }
:is(button,input,select):focus-visible { outline:2px solid var(--primary-color,#2196f3); outline-offset:-2px }
strong,.name,legend { font-size:var(--name-size); font-weight:var(--emphasis) }
.caption,.hours,.axis,.weekday { color:var(--quiet); font-size:var(--small) }
.caption,.setpoint strong { display:block }
.header,.bar,.edit-footer,.slot-actions,.check { display:flex; align-items:center; gap:8px }
.header { gap:6px; padding-inline-start:2px }
.title { flex:1; min-width:0; margin-inline-start:4px }
.icon,.icon-button { display:grid; place-items:center; width:36px; height:36px; border-radius:var(--signature-icon-border-radius,12px); flex:none }
.icon { --mdc-icon-size:22px; background:var(--control); color:var(--ink) }
.icon-button { color:var(--quiet); --mdc-icon-size:18px }
.close { background:var(--control) }
.setpoint { text-align:end; margin-inline:4px }
.setpoint strong { white-space:nowrap; font-size:var(--signature-compact-value-font-size,20px); font-weight:var(--signature-font-weight-medium,500) }
.summary { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); margin:13px 0 12px; padding:10px 0; border-radius:var(--radius); background:var(--control); text-align:center }
.summary > div { display:grid; gap:3px; align-content:start; padding:0 6px }
.next { border-inline-start:1px solid var(--line) }
.notice:not(:empty) { padding:14px 6px 6px; text-align:center; color:var(--quiet) }
.view-switch { display:grid; grid-template-columns:repeat(2,1fr); gap:3px; padding:3px; margin-bottom:9px; background:var(--control); border-radius:var(--radius) }
.view-switch button { min-height:34px; border-radius:calc(var(--radius) - 3px); color:var(--quiet) }
.view-switch [aria-pressed=true] { background:var(--surface); color:var(--ink); font-weight:var(--emphasis); box-shadow:var(--signature-control-box-shadow,0 1px 4px rgb(0 0 0 / .06)) }
.week { --day:45px }
.axis { display:flex; justify-content:space-between; margin-inline:calc(var(--day) + 8px) 8px; font-size:var(--signature-legend-font-size,11px); direction:ltr }
.day { display:grid; grid-template-columns:var(--day) minmax(0,1fr); align-items:center; min-height:32px; width:100%; padding-inline:8px; border-radius:calc(var(--radius) - 3px); text-align:start }
.day[aria-pressed=true],.slot[aria-current] { background:var(--control) }
.week[data-editing] .day[aria-pressed=false] { display:none }
.day[aria-pressed=true] .weekday,.slot[aria-current] .hours { color:var(--ink); font-weight:var(--emphasis) }
.track { display:flex; height:13px; position:relative; isolation:isolate; direction:ltr }
[data-tone=home] { --tone:var(--signature-weather-warm-color,#e9ac70) }
[data-tone=idle] { --tone:var(--signature-wind-rose-color,#4db6ac) }
[data-tone=night] { --tone:var(--indigo-color,#8297d2) }
[data-tone=away] { --tone:var(--blue-grey-color,#8397a1) }
[data-tone=humidite] { --tone:var(--signature-weather-cool-color,#8bc3d2) }
[data-tone=fixed] { --tone:var(--deep-purple-color,#b18bc4) }
[data-tone=custom] { --tone:var(--blue-color,#5497cd) }
[data-tone=gap] { --tone:color-mix(in srgb,var(--ink) 11%,var(--surface)) }
.segment,.dot { background:var(--tone) }
.segment:first-child { border-radius:5px 0 0 5px }
.segment:has(+ .marker),.segment:last-child { border-radius:0 5px 5px 0 }
.segment:only-child,.segment:first-child:has(+ .marker) { border-radius:5px }
.segment + .segment { box-shadow:inset 1px 0 var(--surface) }
.marker { position:absolute; top:-3px; bottom:-3px; width:2px; margin-left:-1px; border-radius:2px; background:var(--ink); box-shadow:0 0 0 1px var(--surface) }
.marker::before { content:""; position:absolute; top:-1px; left:-2px; width:6px; height:6px; background:var(--ink); border-radius:50% }
.week-grid {
  display:grid; grid-template-columns:29px repeat(7,minmax(0,1fr)); gap:6px 4px;
  grid-template-rows:32px clamp(240px,42dvh,396px); direction:ltr;
  font-size:var(--signature-legend-font-size,11px); color:var(--quiet)
}
.week-grid::before { content:""; grid-area:1/1 }
.week-scale { grid-row:2; grid-column:1; position:relative }
.week-scale span { position:absolute; right:3px; transform:translateY(-50%); white-space:nowrap }
.week-day { grid-row:1; font-size:var(--small); border-radius:10px }
.week-day[data-today] { background:var(--control); color:var(--ink); font-weight:var(--emphasis) }
.week-column { grid-row:2; position:relative; isolation:isolate }
.week-column::after { content:""; position:absolute; inset:0; pointer-events:none; background:linear-gradient(to bottom,var(--line) 1px,transparent 1px) 0 0/100% 12.5%; opacity:.55 }
.week-slot {
  position:absolute; inset-inline:0; width:100%; overflow:hidden; container-type:size;
  display:grid; grid-template-columns:minmax(0,1fr); place-items:center; border-radius:6px; border-block:1px solid var(--surface);
  color:var(--ink); background:color-mix(in srgb,var(--tone) 32%,var(--surface));
  font-weight:var(--emphasis); white-space:nowrap;
}
.week-slot[data-tone=gap] { background:var(--control) }
.week-slot[aria-pressed=true] { box-shadow:inset 0 0 0 2px var(--tone); background:color-mix(in srgb,var(--tone) 50%,var(--surface)) }
.week-slot[data-tone=gap][aria-pressed=true] { --tone:var(--quiet); background:var(--control) }
.week-slot span { max-width:100%; overflow:hidden; text-overflow:ellipsis }
.week-slot span:only-child { font-size:clamp(10px,27cqi,var(--signature-legend-font-size,11px)) }
.week-short { display:none }
@container (width < 59px) {
  .week-value:has(+ .week-short) { display:none }
  .week-short { display:block }
}
@container (width < 34px) { .week-slot span { font-size:10px } }
@container (height < 17px) or (width < 28px) { .week-slot span { display:none } }
.week-now { position:absolute; width:100%; height:2px; margin-top:-1px; border-radius:2px; background:var(--ink); box-shadow:0 0 0 1px var(--surface); pointer-events:none }
.week-now[data-midpoint] { width:5px }
.week-now::before { content:""; position:absolute; left:-2px; top:-2px; width:6px; height:6px; border-radius:50%; background:var(--ink) }
.week-legend,.week-legend > span { display:flex; align-items:center; gap:5px }
.week-legend { flex-wrap:wrap; justify-content:center; gap:5px 13px; margin:16px 0 11px; font-size:var(--small); color:var(--quiet) }
.calendar:not([hidden]) ~ .detail { padding-top:9px }
.calendar:not([hidden]) ~ .detail .slot { background:var(--control); min-height:52px; border-radius:var(--radius) }
.hours strong { display:block; color:var(--ink); margin-bottom:2px }
.detail { margin-top:9px; padding-top:6px; border-top:1px solid var(--line) }
.bar { justify-content:space-between; min-height:36px; padding-inline-start:8px; margin-bottom:2px }
.slot { display:grid; width:100%; grid-template-columns:9px minmax(99px,auto) 1fr auto; align-items:center; gap:9px; min-height:40px; padding:5px 9px; text-align:start; border-radius:calc(var(--radius) - 3px) }
.dot { height:9px; width:9px; border-radius:50% }
.profile { justify-self:end; text-align:end; font-weight:var(--signature-font-weight-medium,500) }
.slot ha-icon { color:var(--quiet); --mdc-icon-size:15px }
.editing { padding:4px }
fieldset { margin:0; padding:0; border:0; min-width:0; display:grid; gap:8px }
legend { padding:6px 0 12px }
.times,.targets { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px }
.field { display:grid; min-width:0; gap:4px }
.field > span { font-size:var(--small); color:var(--quiet) }
.field :is(select,input),.edit-footer button { border-radius:var(--radius); min-height:42px; background:var(--control); padding-inline:12px; width:100%; font-size:16px }
.field option { background:var(--surface); color:var(--ink) }
.check { min-height:36px; cursor:pointer }
.check input { width:17px; height:17px; accent-color:var(--primary-color,#2196f3) }
.slot-actions { justify-content:space-between }
.slot-actions button { min-height:36px; padding-inline:6px; color:var(--quiet); border-radius:10px }
.slot-actions .delete { color:var(--error-color,light-dark(#a64239,#ec9382)) }
.pending-action { color:var(--quiet) }
.validation { color:var(--primary-text-color,var(--ink)); font-weight:var(--emphasis) }
.pending-action:empty,.validation:empty,.slot-actions:empty { display:none }
.edit-footer button { font-size:var(--name-size); font-weight:var(--emphasis) }
.edit-footer .save { background:color-mix(in srgb,var(--signature-wind-rose-color,#4db6ac) 25%,var(--surface)) }
.edit-footer button:disabled,.icon-button:disabled { opacity:.45 }
@media (pointer:coarse) {
  .day { min-height:38px }
  .view-switch button { min-height:38px }
  .slot,.check,.icon-button { min-height:var(--signature-control-touch-height,44px) }
}
@media (max-height:650px) {
  .summary { margin:7px 0; padding:6px 0 }
  .view-switch { margin-bottom:4px }
  .week-grid { grid-template-rows:32px clamp(200px,calc(100dvh - 350px),265px) }
  .week-legend { margin:10px 0 6px }
  .calendar:not([hidden]) ~ .detail { margin-top:5px; padding-top:5px }
}
@container (max-width:359px) {
  ha-card { padding:10px 8px }
  .header { gap:3px }
  .setpoint strong { font-size:var(--name-size) }
  .title .caption { display:none }
  .slot { gap:6px; padding-inline:6px }
  .week { --day:36px }
  .week-grid { column-gap:3px; grid-template-columns:25px repeat(7,minmax(0,1fr)) }
}
@container (max-width:270px) {
  .week-grid { column-gap:2px; grid-template-columns:23px repeat(7,minmax(0,1fr)) }
  .week-day { font-size:10px; white-space:nowrap; overflow:hidden }
  .header { flex-wrap:wrap }
  .title { flex-basis:50% }
  .slot { grid-template-columns:9px 1fr auto }
  .profile { grid-column:2; justify-self:start; text-align:start }
  .slot ha-icon { grid-column:3; grid-row:1/3 }
  .summary,.targets,.times { grid-template-columns:1fr; gap:8px }
  .next { border:0 }
  .edit-footer { flex-wrap:wrap }
}
`;
