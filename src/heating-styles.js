import {calendarStyles,dialogStyles} from './schedule-styles.js';

export const heatingStyles = `${calendarStyles}
${dialogStyles}
.heating { padding:16px; --warm:var(--signature-heating-color,light-dark(#b84a16,#ffad7a)); --blue:var(--primary-color,#2681bc) }
.header { gap:10px; padding:0 0 15px; flex-wrap:wrap }
.header .icon { color:var(--warm); background:color-mix(in srgb,var(--warm) 11%,var(--surface)); width:42px; height:42px }
.title { min-width:138px; margin:0 }
.title .name { letter-spacing:-.15px }
.tab ha-icon { flex:none }
.title .caption { margin-top:3px }
.tabs,.tab,.days,.tools,.identity,.disc,.legend,.legend > span,.resume { display:flex; align-items:center }
.tabs { padding:4px; background:var(--control); border-radius:var(--radius); gap:3px }
.tab,.days button { border-radius:calc(var(--radius) - 3px); flex:1 0 auto; white-space:nowrap; justify-content:center; padding:0 12px; min-height:38px; gap:6px; color:var(--quiet); font-weight:var(--emphasis); --mdc-icon-size:17px }
.tab[aria-pressed=true] { color:var(--ink); background:var(--surface); box-shadow:0 1px 5px #0001 }
.body { border-top:1px solid var(--line) }
.empty { padding:14px 0 0; color:var(--quiet) }
.row { display:grid; width:100%; align-items:center; gap:10px; min-height:62px; padding:6px 8px; text-align:start; border-bottom:1px solid var(--line) }
.row:last-child { border-bottom:0 }
.row > ha-icon { color:var(--quiet); --mdc-icon-size:16px; justify-self:end }
.current { grid-template-columns:minmax(155px,1.05fr) 70px 84px minmax(110px,.78fr) minmax(142px,1.65fr) 16px }
.headings { min-height:42px; font-size:var(--small); color:var(--quiet); font-weight:var(--emphasis) }
.number { text-align:center; font-variant-numeric:tabular-nums }
.identity { min-width:0; gap:9px; font-weight:var(--emphasis); font-size:var(--name-size) }
.disc { width:32px; height:32px; flex:none; background:var(--control); color:var(--quiet); border-radius:11px; justify-content:center; --mdc-icon-size:18px }
.measured { font-size:15px }
.measured .humidity { display:block; margin-top:2px; font-size:var(--signature-legend-font-size,11px); color:var(--quiet); white-space:nowrap }
.target { display:flex; align-items:center; justify-self:center; font-size:16px; font-weight:var(--emphasis); position:relative }
.flame { display:flex; position:absolute; inset-inline-start:calc(100% + 2px); color:var(--warm); --mdc-icon-size:16px }
.reason { display:grid; min-width:0; gap:3px; justify-items:start }
.reason .caption { font-size:var(--signature-legend-font-size,11px); padding-inline-start:5px }
.badge { max-width:100%; overflow-wrap:anywhere; padding:5px 8px; border-radius:10px; font-size:var(--small); font-weight:var(--emphasis); color:color-mix(in srgb,var(--tone,var(--quiet)) 50%,var(--ink)); background:color-mix(in srgb,var(--tone,var(--quiet)) 17%,var(--surface)) }
.badge[data-source=manual] { --tone:var(--pink-color,#c874a9) }
.badge[data-source=override],.badge[data-tone=home] { color:var(--warm) }
.track { height:16px; align-items:stretch }
.segment { min-width:0; flex:none; overflow:hidden; display:grid; place-items:center; font-size:12px; font-weight:var(--emphasis); white-space:nowrap }
.legend { justify-content:flex-end; padding:14px 6px 0; gap:7px 15px; flex-wrap:wrap; color:var(--quiet); font-size:var(--small) }
.legend > span { gap:6px }
.dot { height:11px; width:11px; border-radius:4px }
.tools { flex-wrap:wrap; padding:12px 0 2px; justify-content:space-between; gap:8px }
select,.resume { min-height:40px; border-radius:11px; padding:0 10px; background:var(--control) }
select { max-width:100%; cursor:pointer }
option { color:var(--ink); background:var(--surface) }
.days { gap:2px }
.days button { padding:0 10px }
.days [aria-pressed=true] { color:var(--ink); background:color-mix(in srgb,var(--blue) 17%,var(--surface)); font-weight:var(--emphasis) }
.program { grid-template-columns:minmax(150px,22%) 1fr 16px }
.program .track { height:28px }
.program [data-tone=night] { --segment-ink:white }
.program .temperature {
  position:relative; z-index:1; padding-inline:3px; border-radius:4px; background:inherit;
  color:var(--signature-schedule-label-color,var(--segment-ink,#192430));
}
/* In browsers without contrast-color(), black and white have equal contrast near L* 49.4. */
@supports (color:lch(from red calc(100 * sign(49.4 - l)) 0 0)) {
  .program .temperature { --segment-ink:lch(from var(--segment-bg) calc(100 * sign(49.4 - l)) 0 0) }
}
@supports (color:contrast-color(red)) {
  .program .temperature { --segment-ink:contrast-color(var(--segment-bg)) }
}
.matrix { grid-template-columns:minmax(166px,2.4fr) repeat(6,minmax(0,1fr)) 16px; gap:4px }
.matrix.headings { min-height:48px }
.matrix .number { min-width:0 }
.matrix [data-tone=avance_h] { --tone:var(--quiet) }
.profile-label {
  display:inline-flex; align-items:center; justify-content:center; gap:5px; width:min(94px,100%); min-height:28px;
  border-radius:10px; font-size:calc(var(--small) + .5px); --mdc-icon-size:16px;
  color:color-mix(in srgb,var(--tone) 55%,var(--ink)); background:color-mix(in srgb,var(--tone) 15%,var(--surface));
}
.profile-label ha-icon { flex:none; color:color-mix(in srgb,var(--tone) 82%,var(--ink)) }
[data-tone=home] .profile-label { color:color-mix(in srgb,var(--warm) 90%,var(--ink)); background:color-mix(in srgb,var(--tone) 19%,var(--surface)) }
[data-tone=avance_h] .profile-label { color:color-mix(in srgb,var(--quiet) 90%,var(--ink)); background:var(--control) }
button.matrix .number {
  font-size:var(--name-size); font-weight:var(--signature-font-weight-medium,500);
  color:color-mix(in srgb,var(--tone,var(--quiet)) 58%,var(--ink));
}
button.matrix [data-tone=home] { color:color-mix(in srgb,var(--warm) 92%,var(--ink)) }
button.matrix [data-tone=night] { color:light-dark(color-mix(in srgb,var(--tone) 68%,var(--ink)),color-mix(in srgb,var(--tone) 55%,var(--ink))) }
button.matrix [data-tone=away] { color:color-mix(in srgb,var(--tone) 70%,var(--ink)) }
@container (max-width:860px) {
  .profile-label { gap:3px; font-size:var(--small); --mdc-icon-size:14px }
}
.profile-picker { display:none }
.history-tools,.history-keys,.history-footer,.history-back,.history-periods,.history-message {
  display:flex; align-items:center; gap:8px;
}
.history-tools { padding-block:12px 6px }
.history-room { min-width:0; text-overflow:ellipsis }
.history-back { flex:none; width:40px; min-height:40px; justify-content:center; border-radius:11px; background:var(--control); --mdc-icon-size:18px }
.history-periods { margin-inline-start:auto; gap:2px; padding:3px; border-radius:var(--radius); background:var(--control); flex:none }
.history-periods button { min-height:34px; padding:0 12px; font-size:var(--small) }
.history-periods button[aria-pressed=true] { background:var(--surface); color:var(--ink); box-shadow:0 1px 5px #0001 }
.history-row { grid-template-columns:minmax(150px,22%) minmax(0,1fr) 108px 16px }
.history-axis { position:relative; height:18px; direction:ltr; font-size:var(--small); white-space:nowrap }
.history-axis > span { position:absolute; transform:translateX(-50%) }
.history-axis > span:first-child { transform:none }
.history-axis > span:last-child { transform:translateX(-100%) }
.history-total { display:flex; gap:8px; align-items:center; justify-content:flex-end; font-weight:var(--emphasis) }
.history-total .caption { min-width:38px; text-align:end; font-weight:400 }
.heat-track { display:flex; width:100%; overflow:hidden; border-radius:5px; height:17px; direction:ltr }
.heat-track > span { flex:none }
.heat-0 { background:color-mix(in srgb,var(--ink) 8%,var(--surface)) }
.heat-1 { background:light-dark(#dc7336,#f49e65) }
.heat-2 { background:repeating-linear-gradient(120deg,var(--line) 0 3px,var(--quiet) 3px 4px) }
.history-note { padding:9px 0; text-align:end }
.history-keys { flex-wrap:wrap; gap:6px 24px; padding:4px 0 8px }
.history-key { display:flex; align-items:center; gap:7px; color:var(--quiet); font-size:var(--small); min-height:40px }
.history-key .sample { display:block; width:19px; border-top:2px solid light-dark(#13877e,#61d1be) }
.target-key .sample { border-color:light-dark(#dc7336,#f49e65); border-top-style:dashed }
.humidity .sample { border-top:1px solid light-dark(#579ad5,#8bc5ff) }
.history-key[aria-pressed=false] { text-decoration:line-through; opacity:.65 }
.reading { font-weight:var(--emphasis); color:var(--ink); font-size:var(--name-size); white-space:nowrap }
.history-chart { display:block; min-width:0; width:100%; --ha-card-background:var(--surface) }
.history-footer { flex-wrap:wrap; padding:14px 0 3px; font-size:var(--small); color:var(--quiet) }
.history-footer ha-icon { color:var(--warm); --mdc-icon-size:16px }
.history-footer .caption { margin-inline-start:auto }
.history-message { justify-content:center; flex-wrap:wrap; padding:24px 0; color:var(--quiet) }
.current:has(+ .manual-actions) { border-bottom:0 }
.manual-actions { padding:0 8px 8px }
.manual-actions:not(:last-child) { border-bottom:1px solid var(--line) }
.resume { gap:6px; font-size:var(--small); font-weight:var(--emphasis); --mdc-icon-size:16px }
@media(hover:hover) { button.row:hover:not(:disabled) { background:var(--control) } }
@container (max-width:780px) {
  .heating { padding:12px }
  .row { padding-inline:4px; gap:6px }
  .current { grid-template-columns:minmax(144px,1fr) 62px 76px minmax(95px,.75fr) minmax(120px,1.25fr) 14px }
  .matrix { gap:2px; grid-template-columns:154px repeat(6,minmax(0,1fr)) 14px }
  .identity { font-size:13px; gap:6px }
  .disc { width:28px; height:28px; --mdc-icon-size:16px }
  .tab { padding:0 8px }
  .days button { padding:0 8px }
}
@container (max-width:680px) {
  .tabs,.tools select,.days { width:100% }
  .tab,.days button { flex:1; padding:0 2px }
  .current { grid-template-columns:minmax(125px,1fr) 65px 76px minmax(88px,.75fr) 14px }
  .current .track,.current .axis,.today { display:none }
  .matrix { grid-template-columns:1fr 86px 16px }
  .other { display:none }
  .profile-picker { display:block; margin-top:12px; width:100% }
  .program { grid-template-columns:135px 1fr 14px }
  .program .disc { display:none }
  .program .segment { overflow:visible }
  .program .temperature { display:none }
  .legend { justify-content:flex-start }
  .history-row { grid-template-columns:minmax(98px,28%) minmax(0,1fr) 56px 14px }
  .history-total { flex-direction:column; gap:1px; align-items:flex-end }
  .history-row .disc,.history-axis > span:nth-child(even) { display:none }
  .history-tools select { width:auto; flex:0 1 auto }
  .history-periods { width:auto }
  .history-periods button { padding:0 10px }
  .history-keys { justify-content:space-between; gap:4px }
  .history-key { display:grid; grid-template-columns:auto 1fr; gap:2px 5px }
  .history-key .sample { width:13px }
  .history-key .reading { grid-column:2 }
}
@container (max-width:510px) {
  .tab ha-icon { display:none !important }
  .history-periods button { padding:0 7px }
  .history-tools { gap:5px }
  .history-back { width:34px }
  .history-row { grid-template-columns:minmax(82px,30%) minmax(0,1fr) 51px 12px; min-height:54px }
  .history-row.headings { min-height:36px }
  .history-axis,.history-row .identity,.history-row .caption { font-size:11.5px }
  .history-row .identity { font-size:12px }
}
@container (max-width:470px) {
  .heating { padding:12px 9px }
  .current { grid-template-columns:minmax(0,1fr) 56px 68px 14px; gap:4px; padding-block:9px }
  .current .identity { grid-area:1/1 }
  .current .disc { display:none }
  .current .measured { grid-area:1/2/3/3 }
  .current .target { grid-area:1/3/3/4 }
  .current > ha-icon { grid-area:1/4/3/5; --mdc-icon-size:14px }
  .current .reason { grid-area:2/1; display:flex; align-items:center; flex-wrap:wrap; gap:4px }
  .current.headings .reason { display:none }
  .badge { padding:3px 6px; font-size:11px }
  .reason .caption { padding:0 }
  .measured,.target { font-size:14px }
  .flame { --mdc-icon-size:13px }
  .program { grid-template-columns:1fr 16px; gap:7px; padding-block:10px }
  .program .track { grid-area:2/1/3/3; height:19px }
  .program.headings .axis { grid-area:1/1/2/3 }
  .program.headings > span:first-child { display:none }
  .manual-actions { padding-inline:4px }
}
@container (max-width:365px) {
  .tab { font-size:11px; padding-inline:1px }
  .tabs { gap:1px }
  .history-row { grid-template-columns:minmax(74px,29%) minmax(0,1fr) 46px; gap:5px }
  .history-row > ha-icon,.history-axis.week span:nth-child(3) { display:none !important }
  .history-periods button { padding:0 5px }
  .history-key,.history-total { font-size:11px }
  .history-key .reading { font-size:13px }
  .history-key .sample { width:10px }
  .headings,.days button { font-size:12px }
  .header { gap:6px }
  .current { grid-template-columns:minmax(0,1fr) 52px 63px 12px }
  .current > ha-icon { --mdc-icon-size:12px }
}
@media (pointer:coarse) {
  .tab,.days button,.resume,select,.history-back,.history-key { min-height:44px }
  select { font-size:16px }
}
`;
