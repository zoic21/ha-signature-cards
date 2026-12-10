import { readingCardStyles } from './reading-sections.js';

export const printerStyles = readingCardStyles + `
.printer {
  --tone:var(--blue-color,light-dark(#1f678e,#8fc9ed));
  --line:color-mix(in srgb,var(--ink) 12%,var(--surface));
  --control:color-mix(in srgb,var(--ink) 7%,var(--surface));
  --accent-surface:color-mix(in srgb,var(--tone) 16%,var(--surface));
  --warning:var(--warning-color,light-dark(#805410,#efbe73));
  --destructive:var(--error-color,light-dark(#9e3737,#ffaeae));
  container-type:inline-size;
  align-content:start;
  gap:16px;
  padding:16px;
  line-height:1.35;
}
.printer :where(h2,h3,dl,dd,ul) { margin:0 }
:where(.printer) button { appearance:none; padding:0; border:0; font:inherit; color:inherit; cursor:pointer }
:where(.printer button.entity-info) { background:none; text-align:start; border-radius:4px }
.printer-header { display:flex; align-items:center; gap:9px; min-width:0 }
.device-icon {
  position:relative; display:grid; place-items:center; flex:0 0 42px; height:42px;
  border-radius:var(--signature-icon-border-radius,13px);
  color:var(--tone); background:var(--accent-surface); --mdc-icon-size:21px;
}
.device-icon .model-preview { position:absolute; inset:0; border-radius:inherit; background:var(--control) }
.model-preview img { display:block; width:100%; height:100%; object-fit:contain; border-radius:inherit }
.device { flex:1; min-width:0; overflow-wrap:anywhere }
.device h2 { font-size:var(--signature-name-font-size,14px); font-weight:var(--signature-font-weight-semibold,600) }
.device .job { max-width:100%; overflow-wrap:anywhere; font-size:var(--signature-secondary-font-size,13px); color:var(--quiet) }
.status {
  display:inline-grid; grid-template-columns:6px auto; align-items:center; column-gap:5px;
  flex:none; padding:5px 10px; border-radius:99px;
  background:var(--accent-surface); color:var(--tone); font-size:var(--signature-caption-font-size,12px); font-weight:var(--signature-font-weight-semibold,600);
}
.status::before { content:''; height:6px; border-radius:50%; background:currentColor }
[data-status=pause] .status { background:var(--control); color:var(--warning) }
:is([data-status=idle],[data-status=offline],[data-status=unavailable],[data-status=unknown]) .status {
  color:var(--quiet); background:var(--control);
}
[data-status=failed] .status { color:var(--destructive); background:var(--control) }
.printer button:disabled { cursor:default; opacity:.5 }
.printer button:focus-visible { outline:2px solid var(--primary-color,#2196f3); outline-offset:2px }
.printer .camera {
  display:grid; place-items:center; position:relative; overflow:hidden; width:100%;
  aspect-ratio:16 / 9; border-radius:14px; background:var(--control);
}
.camera img { display:block; width:100%; height:100%; object-fit:cover; position:absolute; inset:0 }
.camera-empty { display:grid; justify-items:center; gap:5px; color:var(--quiet); font-size:var(--signature-caption-font-size,12px) }
.camera-empty ha-icon { --mdc-icon-size:24px }
.camera-zoom {
  display:flex; align-items:center; gap:4px; position:absolute; inset:auto 8px 8px auto;
  padding:5px 7px; border-radius:7px; background:#14191de8; color:#f7fafc; font-size:var(--signature-legend-font-size,11px);
}
.camera-zoom ha-icon { --mdc-icon-size:13px }
.camera:disabled .camera-zoom { display:none }
.progress { display:grid; gap:8px; min-width:0 }
.progress-values { display:flex; align-items:flex-end; justify-content:space-between; flex-wrap:wrap; gap:6px 12px }
.progress-values > button { display:grid; gap:3px }
.label,.timings,.humidity,.slot { color:var(--quiet); font-size:var(--signature-caption-font-size,12px) }
.percent { font-size:42px; line-height:1; letter-spacing:-.03em; font-weight:var(--signature-font-weight-bold,700) }
.percent small { font-size:18px; font-weight:var(--signature-font-weight-medium,500); color:var(--quiet); letter-spacing:normal }
.remaining { margin-inline-start:auto; text-align:end; padding-bottom:2px }
.remaining strong { font-size:21px; line-height:1.15; font-weight:var(--signature-font-weight-semibold,600) }
.progress progress { display:block; appearance:none; width:100%; height:6px; border:0; border-radius:99px; overflow:hidden; background:var(--line) }
.progress progress::-webkit-progress-bar { background:var(--line) }
.progress progress::-webkit-progress-value { background:var(--tone); border-radius:99px }
.progress progress::-moz-progress-bar { background:var(--tone); border-radius:99px }
.timings { display:flex; flex-wrap:wrap; justify-content:flex-end; gap:3px 9px }
.stage { order:-1; color:var(--tone); margin-inline-end:auto; font-size:var(--signature-legend-font-size,11px); font-weight:var(--signature-font-weight-bold,700); overflow-wrap:anywhere }
.print-result {
  display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr);
  padding-block:9px; border-radius:12px; background:var(--control);
}
.print-result > button { display:grid; align-content:space-between; gap:2px; min-width:0; padding-inline:8px; border-radius:0 }
.print-result > button:not([hidden]) ~ button:not([hidden]) { border-inline-start:1px solid var(--line) }
.result-value { font-size:19px; font-weight:var(--signature-font-weight-semibold,600); overflow-wrap:anywhere }
.measures { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:0 12px; padding-block:4px; border-block:1px solid var(--line) }
.measures > div { display:grid; gap:1px; min-width:0; padding-block:6px }
.measures > div:nth-child(even) { padding-inline-start:8px }
.measures dd { font-size:23px; font-weight:var(--signature-font-weight-semibold,600); overflow-wrap:anywhere }
.measures small { color:var(--quiet); font-size:var(--signature-secondary-font-size,13px); font-weight:var(--signature-font-weight-medium,500) }
.measures :is(.measured,.target,.total) { white-space:nowrap }
.measures :is(.target,.total) { margin-inline-start:3px }
.ams { display:grid; gap:8px }
.ams-header { display:flex; justify-content:space-between; align-items:center; gap:8px }
.ams-header h3 { font-size:var(--signature-name-font-size,14px); font-weight:var(--signature-font-weight-semibold,600) }
.spools { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:7px; padding:0; list-style:none }
.spool { display:grid; min-height:39px; min-width:0; border:1px solid var(--line); border-radius:10px; font-size:var(--signature-caption-font-size,12px) }
.spool-info { display:grid; align-content:start; gap:4px; padding:6px 7px; border-radius:inherit }
.spool-heading { display:grid; grid-template-columns:auto auto minmax(0,1fr); align-items:baseline; gap:5px }
.slot { font-size:var(--signature-legend-font-size,11px) }
.spool[data-active] { border-color:var(--tone) }
.material { overflow-wrap:anywhere; min-width:0 }
.spool-amounts { display:flex; align-items:baseline; flex-wrap:wrap; justify-content:space-between; gap:1px 5px }
.spool-percent { font-size:var(--signature-name-font-size,14px); font-weight:var(--signature-font-weight-semibold,600) }
.spool-weight { margin-inline-start:auto; color:var(--quiet); font-size:var(--signature-legend-font-size,11px); white-space:nowrap }
.swatch { width:10px; height:10px; border-radius:50%; align-self:center; background:var(--spool,var(--line)); border:1px solid var(--line) }
.spool:not([data-kind=spool]) .swatch { background:transparent; color:var(--quiet); border:1px dashed currentColor }
.spool:not([data-kind=spool]) .material { color:var(--quiet) }
.controls { display:flex; flex-wrap:wrap; gap:7px }
.printer .command {
  display:inline-flex; flex:1 1 74px; align-items:center; justify-content:center; gap:4px;
  min-height:44px; padding:5px; border-radius:var(--signature-control-border-radius,14px); background:var(--control); font-size:var(--signature-caption-font-size,12px); font-weight:var(--signature-font-weight-semibold,600);
}
.command ha-icon { --mdc-icon-size:15px }
.printer .pause { background:var(--accent-surface); color:var(--tone) }
.printer .stop { color:var(--destructive) }
.printer .light[aria-pressed=true] { background:color-mix(in srgb,var(--warning) 22%,var(--surface)) }
.light[aria-pressed=true] ha-icon { color:color-mix(in srgb,var(--warning) 46%,var(--ink)) }
@container (max-width:275px) {
  .printer-header { gap:6px }
  .device-icon { flex-basis:34px; height:34px; --mdc-icon-size:18px }
  .status { padding-inline:8px }
  .percent { font-size:34px }
  .remaining strong { font-size:18px }
  .spool-info { padding-inline:5px }
}
`;
