import { cardStyle } from './card-style.js';
import { readingCardStyles } from './reading-sections.js';

export const printerStyles = readingCardStyles + `
.printer {
  --surface:${cardStyle.background};
  --ink:var(--primary-text-color,#202124);
  --quiet:var(--secondary-text-color,#59595d);
  --tone:var(--blue-color,light-dark(#1f678e,#8fc9ed));
  --line:color-mix(in srgb,var(--ink) 12%,var(--surface));
  --control:color-mix(in srgb,var(--ink) 7%,var(--surface));
  --accent-surface:color-mix(in srgb,var(--tone) 16%,var(--surface));
  --warning:var(--warning-color,light-dark(#805410,#efbe73));
  --destructive:var(--error-color,light-dark(#9e3737,#ffaeae));
  container-type:inline-size;
  display:grid; align-content:start; gap:var(--vertical-stack-card-gap,8px);
  color:var(--ink); font-family:${cardStyle.fontFamily}; font-variant-numeric:tabular-nums; line-height:1.35;
}
.printer :where(h2,h3,ul) { margin:0 }
:where(.printer) button { appearance:none; padding:0; border:0; font:inherit; color:inherit; cursor:pointer }
:where(.printer button.entity-info) { background:none; text-align:start; border-radius:4px }
.printer button:disabled { cursor:default; opacity:.5 }
.printer button:focus-visible { outline:2px solid var(--primary-color,#2196f3); outline-offset:2px }
.printer-header { grid-template-columns:minmax(0,1fr) auto; align-items:start; gap:8px }
.device { grid-column:1; min-width:0; overflow-wrap:anywhere }
.device h2,.temperatures h3,.ams-header h3 {
  font-size:var(--signature-name-font-size,14px); font-weight:var(--signature-font-weight-semibold,600);
}
.status::before { content:'·'; margin:0 .28em }
[data-status=pause] .status { color:var(--warning) }
[data-status=failed] .status { color:var(--destructive) }
.device .job { max-width:100%; overflow-wrap:anywhere; font-size:var(--signature-secondary-font-size,13px); color:var(--quiet) }
.device-icon {
  grid-column:2; grid-row:1 / span 2; align-self:center;
  display:grid; place-items:center; position:relative; width:clamp(34px,11cqi,64px); aspect-ratio:1;
  color:var(--quiet); --mdc-icon-size:24px;
}
.device-icon .model-preview { position:absolute; inset:0 }
.model-preview img { display:block; width:100%; height:100%; object-fit:contain }
.summary-values,.measures,.print-result {
  display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); align-items:start; gap:8px;
}
.summary-values { grid-column:1 }
.printer-header:has(.summary-values[hidden]) .device-icon { grid-row:1 }
.completion,.remaining,.print-result > button { display:grid; min-width:0 }
.label,.eta,.timings,.humidity,.slot { color:var(--quiet); font-size:var(--signature-caption-font-size,12px) }
.summary-values strong,.summary-values .measured,.result-value {
  font-size:var(--signature-compact-value-font-size,20px); font-weight:var(--signature-font-weight-medium,500); line-height:1.2;
}
.summary-values small,.measures small {
  color:var(--quiet); font-size:var(--signature-secondary-font-size,13px); font-weight:var(--signature-font-weight-normal,400);
}
.schedule { min-width:0 }
.timings,.print-result { grid-column:1 / -1 }
.timings { display:flex; flex-wrap:wrap; gap:4px 10px }
.result-value,.schedule,.timings { overflow-wrap:anywhere }
.camera-frame { position:relative; min-width:0 }
.printer .camera {
  display:grid; place-items:center; position:relative; overflow:hidden; width:100%;
  aspect-ratio:16 / 9; border-radius:${cardStyle.radius}; background:var(--control);
}
.camera img { display:block; width:100%; height:100%; object-fit:cover; position:absolute; inset:0 }
.camera-empty { display:grid; justify-items:center; gap:5px; color:var(--quiet); font-size:var(--signature-caption-font-size,12px) }
.camera-empty ha-icon { --mdc-icon-size:24px }
.camera-tools {
  display:flex; align-items:center; gap:6px; position:absolute; inset:auto 8px 8px auto; pointer-events:none;
}
.camera-tools .command.light,.camera-zoom {
  display:flex; align-items:center; justify-content:center; gap:4px;
  min-height:32px; border-radius:99px; background:#14191de8; color:#f7fafc;
}
.camera-tools .command.light { order:-1; pointer-events:auto; width:32px; padding:0; border-radius:50% }
.camera-tools .light[aria-pressed=true] ha-icon { color:#ffca58 }
.camera-tools .command.light span { display:none }
.camera-zoom { padding-inline:9px; font-size:var(--signature-legend-font-size,11px) }
.camera-zoom ha-icon { --mdc-icon-size:14px }
.camera:disabled + .camera-tools .camera-zoom { display:none }
.temperatures { gap:6px }
.measure-value { display:flex; align-items:baseline; flex-wrap:wrap; column-gap:3px }
.measures .measured { font-size:var(--signature-compact-value-font-size,20px); font-weight:var(--signature-font-weight-medium,500) }
.measure-value > * { white-space:nowrap }
.ams { display:grid; gap:6px }
.ams-header { display:flex; justify-content:space-between; align-items:center; gap:8px; padding:2px 3px; color:var(--quiet) }
.ams-header h3 { display:flex; align-items:center; gap:6px; --mdc-icon-size:16px }
.spools { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:7px; padding:0; list-style:none }
.spools:empty { display:none }
.spool {
  display:grid; min-width:0; border:${cardStyle.border}; border-radius:${cardStyle.radius};
  background:var(--surface); box-shadow:${cardStyle.shadow}; font-size:var(--signature-caption-font-size,12px);
}
.spool-info { display:grid; align-content:start; gap:4px; padding:8px 11px; border-radius:inherit }
.spool-heading { display:grid; grid-template-columns:auto auto minmax(0,1fr); align-items:baseline; gap:4px }
.slot { font-size:var(--signature-legend-font-size,11px) }
.slot::after { content:' ·' }
.spool[data-active] { border-color:var(--tone) }
.material { overflow-wrap:anywhere; min-width:0 }
.spool-amounts { display:flex; align-items:baseline; flex-wrap:wrap; justify-content:space-between; gap:1px 5px }
.spool-percent { font-size:var(--signature-name-font-size,14px); font-weight:var(--signature-font-weight-semibold,600) }
.spool-weight { margin-inline-start:auto; color:var(--quiet); font-size:var(--signature-legend-font-size,11px); white-space:nowrap }
.swatch { width:10px; height:10px; border-radius:50%; align-self:center; background:var(--spool,var(--line)); border:1px solid var(--line) }
.spool:not([data-kind=spool]) .swatch { background:transparent; color:var(--quiet); border:1px dashed currentColor }
.spool:not([data-kind=spool]) .material { color:var(--quiet) }
.controls { display:flex; flex-wrap:wrap; gap:7px }
.controls .command {
  display:inline-flex; flex:1 1 74px; align-items:center; justify-content:center; gap:4px;
  min-height:44px; padding:5px; border-radius:var(--signature-control-border-radius,14px); background:var(--control);
  font-size:var(--signature-caption-font-size,12px); font-weight:var(--signature-font-weight-semibold,600);
}
.command ha-icon { --mdc-icon-size:16px }
.controls .pause { background:var(--accent-surface); color:var(--tone) }
.controls .stop { color:var(--destructive) }
.controls .light[aria-pressed=true] { background:color-mix(in srgb,var(--warning) 22%,var(--surface)) }
.controls .light[aria-pressed=true] ha-icon { color:color-mix(in srgb,var(--warning) 46%,var(--ink)) }
@container (max-width:320px) {
  .printer-header,.temperatures { padding:10px }
  .summary-values,.measures { gap:6px }
  .measures { grid-auto-columns:auto }
  .summary-values strong,.summary-values .measured,.measures .measured { font-size:var(--signature-value-unit-font-size,16px) }
  .spool-info { padding:7px 8px }
}
@container (max-width:255px) {
  .device-icon { grid-row:1 }
  .summary-values { grid-column:1 / -1 }
  .measures { grid-auto-flow:row; grid-template-columns:repeat(auto-fit,minmax(min(88px,100%),1fr)) }
}
@media (pointer:coarse) {
  .camera-tools .command.light { width:44px; height:44px }
  .camera-zoom { min-height:44px }
}

/* Combined printer: status and live metrics, camera with readings, AMS in tray order. */
.combined { gap:var(--vertical-stack-card-gap,12px); grid-template-columns:minmax(0,1fr) }
.combined .printer-header { padding:clamp(11px,3.8cqi,18px); gap:clamp(10px,3cqi,15px) }
.combined .device { align-self:center }
.combined .device-icon { grid-row:1; width:clamp(40px,12cqi,60px) }
.combined .device h2 {
  display:flex; flex-wrap:wrap; align-items:center; gap:4px 10px;
  font-size:clamp(16px,4.7cqi,20px); letter-spacing:-.4px;
}
.combined .device .job {
  display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:2;
  overflow:hidden; border-radius:0; margin-block-start:4px; font-size:clamp(12px,3.35cqi,14px);
}
.print-badge {
  --state-color:var(--tone);
  display:inline-flex; align-items:center; flex-wrap:wrap; padding:4px 9px;
  font-size:clamp(11px,3cqi,13px); letter-spacing:normal; line-height:1.35;
  border-radius:20px; color:color-mix(in srgb,var(--state-color) 72%,var(--ink));
  background:color-mix(in srgb,var(--state-color) 12%,var(--surface));
}
.print-badge:not(:has(> button:not([hidden]))) { display:none }
[data-status=finish] .print-badge { --state-color:var(--success-color,#199765) }
[data-status=pause] .print-badge { --state-color:var(--warning) }
:is([data-status=failed],[data-status=canceled]) .print-badge { --state-color:var(--destructive) }
:is([data-status=idle],[data-status=unavailable],[data-status=offline],[data-status=unknown]) .print-badge { --state-color:var(--quiet) }
.print-badge .status { color:inherit }
.print-badge .status::before { content:''; display:inline-block; background:currentColor; width:.55em; height:.55em; margin:0 .45em .08em 0; border-radius:50% }
[data-status=finish] .print-badge .status::before {
  width:.71em; height:.35em; border:solid currentColor; border-width:0 0 2px 2px;
  background:none; border-radius:0; transform:translateY(-.1em) rotate(-45deg);
}
.print-badge .completion { display:flex; align-items:center }
.print-badge .status:not([hidden]) + .completion::before { content:'·'; margin:0 .32em }
.print-badge .completion strong { font-weight:inherit }
.print-badge .label { display:none }
.combined .progress {
  grid-column:1 / -1; width:100%; height:5px; appearance:none; overflow:hidden;
  background:var(--line); color:var(--tone); border:0; border-radius:6px;
}
.combined .progress::-webkit-progress-bar { background:transparent }
.combined .progress::-webkit-progress-value { background:currentColor; border-radius:6px }
.combined .progress::-moz-progress-bar { background:currentColor; border-radius:6px }
.combined .summary-values {
  grid-column:1 / -1; grid-auto-columns:minmax(0,auto); gap:7px; justify-content:space-between;
}
.combined .progress[hidden] + .summary-values { border-top:1px solid var(--line); padding-block-start:11px }
.combined .schedule,.combined .print-result { display:contents }
.combined .eta { display:grid; order:-1; color:inherit }
.combined .layer { order:1; display:grid }
.combined .summary-values :is(.eta,.remaining,.layer,.print-result > button) { min-width:0; gap:3px; overflow-wrap:anywhere }
.combined .summary-values :is(strong,.measured) {
  font-size:clamp(14px,4cqi,18px); font-weight:var(--signature-font-weight-semibold,600); letter-spacing:-.25px;
}
.combined .summary-values .label { font-size:clamp(11px,3.05cqi,13px) }
.combined .camera-panel { padding:0; gap:0; overflow:hidden }
.combined .camera { border-radius:0; aspect-ratio:2.1 }
.combined .camera:focus-visible { outline-offset:-3px }
.combined .camera-tools { border-radius:32px; background:#14191def; gap:0; bottom:10px; right:10px }
.combined .camera-tools .light,.combined .camera-zoom { background:none; min-height:38px; min-width:38px }
.combined .camera-zoom { font-size:12px; font-weight:500; padding-inline:11px 14px; gap:7px; position:relative }
.combined .camera-zoom ha-icon { --mdc-icon-size:16px }
.combined .camera-tools:has(.light:not([hidden])) .camera-zoom::before {
  content:''; position:absolute; inset:24% auto 24% 0; width:1px; background:#ffffff55;
}
.combined .temperatures { padding:clamp(11px,3cqi,15px) 0 }
.combined .measures { gap:0; grid-auto-columns:minmax(0,1fr) }
.combined .temperature {
  padding:0 4px; display:grid; grid-template-columns:minmax(0,1fr);
  justify-items:center; row-gap:4px; position:relative;
}
.temperature-heading { display:flex; align-items:center; gap:5px; color:var(--quiet) }
.temperature-heading ha-icon { display:inline-flex; --mdc-icon-size:clamp(15px,3.8cqi,18px) }
.temperature-heading .label { font-size:clamp(12px,3cqi,13px); font-weight:500 }
.combined .temperature .measure-value {
  justify-content:center; column-gap:clamp(3px,1.05cqi,6px); font-variant-numeric:proportional-nums;
}
.combined .temperature .measured {
  font-size:clamp(16px,4.7cqi,20px); font-weight:var(--signature-font-weight-semibold,600);
  line-height:1.2; letter-spacing:-.3px;
}
.combined .temperature .measured small { font-size:clamp(11px,2.9cqi,13px); letter-spacing:normal }
.combined .temperature .target small {
  font-size:clamp(11px,3.2cqi,13px); color:color-mix(in srgb,var(--quiet) 90%,var(--surface));
}
.combined .temperature + .temperature::before,.combined .spool::before {
  position:absolute; content:''; inset:6% auto 6% 0; width:1px; background:var(--line);
}
.combined .ams { padding:clamp(10px,2.5cqi,13px) clamp(11px,3.8cqi,18px); gap:8px }
.combined .ams-header { padding:0; color:var(--ink) }
.combined .ams-header h3 { font-size:16px; --mdc-icon-size:19px }
.combined .humidity { display:flex; gap:5px; align-items:center; --mdc-icon-size:16px }
.combined .spools { grid-template-columns:repeat(var(--trays),minmax(0,1fr)); gap:14px 0; margin-inline:-6px }
.combined .spool { border:none; background:none; box-shadow:none; border-radius:6px; position:relative }
.combined .spool:nth-child(4n+1)::before { display:none }
.combined .spool-info {
  min-width:0; padding:0 clamp(3px,1cqi,6px); text-align:center; grid-template-rows:1fr auto; gap:3px;
}
.combined .spool-heading { grid-template-columns:minmax(0,1fr); align-content:start; gap:2px; position:relative }
.combined .slot { justify-self:center; font-size:13px; font-weight:600; color:var(--ink); padding:1px 6px; border-radius:20px }
.combined .slot::after { content:none }
.combined [data-active] .slot { background:var(--accent-surface); color:var(--tone) }
.combined [data-active] .slot::before { content:''; display:inline-block; width:6px; height:6px; border-radius:50%; margin:0 4px 1px 0; background:currentColor }
.reel { width:min(100%,clamp(50px,17.5cqi,86px)); display:block; justify-self:center; margin:2px 0 4px }
.spool:not([data-unknown]) .unknown-winding { display:none }
.spool[data-unknown] .slot::after { content:' ?' }
.combined .spool:not([data-kind=spool]) .reel { visibility:hidden }
.combined .spool:not([data-kind=spool]) .spool-heading::after {
  content:'—'; position:absolute; top:calc(22px + clamp(25px,8cqi,40px)); left:50%; transform:translate(-50%,-50%);
  width:40px; height:40px; border-radius:50%; border:1px dashed var(--line); display:grid; place-items:center; color:var(--quiet);
}
.combined .material,.combined .color-name { overflow-wrap:anywhere; line-height:1.22; text-wrap:balance }
.combined .material { font-size:clamp(11px,3.1cqi,14px); font-weight:600 }
.combined .color-name { font-size:clamp(10px,2.85cqi,12px); color:var(--quiet) }
.combined .spool-amounts {
  container-type:inline-size; gap:0 4px; justify-content:center;
  line-height:1.2; font-variant-numeric:proportional-nums;
}
.combined .spool-percent { font-size:clamp(13px,16cqi,18px); letter-spacing:-.25px; white-space:nowrap }
.combined .spool-weight { margin:0; font-size:clamp(10px,11cqi,12px) }
@container (min-width:100px) {
  .combined .spool-percent:not([hidden]) + .spool-weight::before { content:'·'; margin-inline-end:4px }
}
@container (max-width:76px) {
  .combined .spool-percent { flex-basis:100% }
}
.combined [data-low] .spool-percent { color:color-mix(in srgb,var(--warning-color,#ec810e) 72%,var(--ink)) }
@container (max-width:435px) {
  .measures:has([data-long-values]) [data-shared-unit] .measured small { display:none }
}
@container (max-width:360px) {
  .combined .device h2 { gap:4px 6px }
  .combined .camera-tools { bottom:7px; right:7px }
  .combined .camera-zoom { font-size:11px; padding-inline:8px; gap:4px }
  .combined .camera { aspect-ratio:1.9 }
}
@container (max-width:350px) {
  .temperature[data-shared-unit] .measured small { display:none }
}
@container (max-width:320px) {
  .combined .camera-zoom span { display:none }
  .combined .device h2 { font-size:15px }
  .print-badge { padding:4px 6px }
  .combined .temperature { padding-inline:1px }
}
@container (max-width:299px) {
  .combined .summary-values { grid-template-columns:repeat(2,minmax(0,1fr)); grid-auto-flow:row }
  .temperature-heading ha-icon { display:none }
  .combined .measures { grid-auto-flow:row; grid-template-columns:repeat(auto-fit,minmax(min(75px,100%),1fr)) }
}
@container (max-width:279px) {
  .combined .spools { grid-template-columns:repeat(2,minmax(0,1fr)) }
  .combined .spool:nth-child(odd)::before { display:none }
}
@media (pointer:coarse) {
  .combined .camera-zoom,.combined .camera-tools .light { min-height:44px; min-width:44px }
}
`;
