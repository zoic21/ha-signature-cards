import { graduatedTileStyles } from './graduated-tile-styles.js';

export const thermostatStyles = graduatedTileStyles + `
ha-card[data-state=heating] { --device-tone:light-dark(#a64239,#ec9382) }
ha-card[data-state=cooling] { --device-tone:light-dark(#26679d,#8fbfe4) }
ha-card[data-state=idle] { --device-tone:light-dark(#267060,#75b9a7) }
.current { color:var(--quiet); font-size:var(--signature-caption-font-size,11px); font-weight:400; line-height:1; white-space:nowrap }
.step ha-icon { transform:translateY(-5px) }
ha-card:has(.mode-footer) { grid-template-rows:1fr auto auto auto; padding-bottom:7px }
.mode-footer {
  margin-inline:4px; padding-top:3px;
  border-top:1px solid color-mix(in srgb,var(--ink) 9%,transparent);
}
.mode-controls { display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); position:relative }
.mode-controls::before {
  content:""; position:absolute; inset:6px 0; border-radius:11px;
  background:color-mix(in srgb,var(--ink) 5%,var(--surface)); pointer-events:none;
}
.mode-button {
  position:relative; display:grid; place-items:center stretch; min-height:44px; padding:9px 3px;
  border-radius:10px; color:var(--quiet); font-size:var(--signature-caption-font-size,12px); line-height:1.15;
}
.mode-button span {
  display:grid; place-items:center; min-height:26px; padding:4px; border-radius:8px; overflow-wrap:anywhere;
}
.mode-controls:has(> :nth-child(3)) {
  grid-auto-flow:row; grid-template-columns:repeat(auto-fit,minmax(min(100%,55px),1fr)); gap:0 4px;
}
.mode-button[aria-pressed=true] span {
  background:color-mix(in srgb,var(--ink) 14%,var(--surface));
  color:var(--ink); font-weight:var(--signature-font-weight-semibold,600);
}
ha-card[data-dial] {
  --dial-surface:color-mix(in srgb,var(--ink) 4%,var(--surface));
  --dial-tick:color-mix(in srgb,var(--ink) 22%,var(--surface));
  grid-template-rows:minmax(44px,1fr) auto auto; padding:6px 10px 9px;
}
ha-card[data-dial]:has(.mode-footer) { grid-template-rows:minmax(44px,1fr) auto auto auto }
[data-dial] .heading { min-height:44px; padding-inline:5px; gap:9px }
[data-dial] .icon { width:30px; height:30px; --mdc-icon-size:16px }
[data-dial] .mode-toggle { width:44px; height:44px }
.dial-heading { display:grid; min-width:0; gap:3px }
.dial-activity { color:var(--quiet); font-size:var(--signature-caption-font-size,11px) }
.dial-meter { width:min(100%,150px); margin:4px auto 0 }
.dial-face { position:relative; isolation:isolate; aspect-ratio:1 }
.dial-face .readings {
  position:absolute; inset:17%; align-content:center; justify-items:center; gap:4px;
  border:1px solid color-mix(in srgb,var(--ink) 10%,var(--surface));
  border-radius:50%; background:var(--dial-surface); pointer-events:none;
}
.dial-face .setpoint { font-size:clamp(16px,16cqi,28px); letter-spacing:-.05em }
.dial-face .unit { font-size:.45em; vertical-align:baseline }
.dial-face .current { font-size:var(--signature-caption-font-size,12px) }
.dial-scale { position:absolute; inset:0; height:auto; margin:0; z-index:1; border-radius:50% }
.dial-scale:has(input:focus-visible) { border-radius:50% }
.dial-input { pointer-events:none }
.dial-hit { position:absolute; inset:0; touch-action:none; cursor:pointer }
.dial-scale:has(input:disabled) .dial-hit { pointer-events:none }
.dial-ticks { inset:0 }
.dial-ticks > .dial-mark,.dial-ticks > .dial-orbit { inset:0; transform:rotate(var(--tick-angle,var(--dial-angle))) }
.dial-mark::before {
  content:""; position:absolute; left:50%; top:8px; transform:translateX(-50%);
  width:2px; height:6px; border-radius:2px; background:var(--dial-tick);
}
.dial-mark[data-major]::before { top:6px; height:9px }
.dial-mark[data-reached]::before { background:var(--tone) }
.dial-knob {
  position:absolute; left:50%; top:1px; transform:translateX(-50%);
  width:19px; height:19px; border:1.5px solid var(--tone); border-radius:50%;
  background:radial-gradient(circle,var(--tone) 0 2.4px,var(--surface) 3.1px);
  box-shadow:0 0 0 3px var(--surface),0 2px 6px rgb(0 0 0 / 19%);
}
.dial-bounds {
  display:flex; justify-content:space-between; gap:5px; width:64%; margin:-9px auto 0;
  color:var(--quiet); font-size:var(--signature-caption-font-size,11px); white-space:nowrap; line-height:1.2;
}
.dial-meter:has(.dial-scale[hidden]) .dial-bounds { visibility:hidden }
[data-dial] .controls { grid-template-columns:repeat(2,44px); justify-content:center; margin-top:4px }
[data-dial] .step {
  position:relative; isolation:isolate; min-width:44px; --mdc-icon-size:16px;
}
[data-dial] .step::before {
  content:""; position:absolute; inset:6px 0; z-index:-1;
  border-radius:10px 0 0 10px; background:var(--dial-surface);
}
[data-dial] .step + .step::before {
  border-inline-start:1px solid color-mix(in srgb,var(--ink) 10%,var(--surface)); border-radius:0 10px 10px 0;
}
[data-dial] .step:active { background:transparent }
[data-dial] .step:active::before { background:color-mix(in srgb,var(--ink) 11%,var(--surface)) }
[data-dial] .step ha-icon { transform:none }
@container (max-width:120px) {
  ha-card[data-dial] { padding-inline:6px }
  [data-dial] .heading { padding-inline:1px; gap:7px }
  [data-dial] .icon { width:25px; height:25px }
  [data-dial] .mode-toggle { width:32px }
}
@media(forced-colors:active) {
  .mode-button[aria-pressed=true] span { border:1px solid ButtonText }
  .dial-ticks { display:block; forced-color-adjust:none }
  .dial-scale .dial-input { opacity:0 }
  .dial-mark::before { background:GrayText }
  .dial-mark[data-reached]::before { background:Highlight }
  .dial-knob { border-color:Highlight; background:Canvas; box-shadow:none }
  [data-dial] .step::before { border:1px solid ButtonText }
}
`;
