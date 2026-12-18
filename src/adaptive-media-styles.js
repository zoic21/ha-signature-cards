import {graduatedSliderStyles} from './graduated-tile-styles.js';

export const adaptiveMediaStyles = () => graduatedSliderStyles + `
.panel.media.adaptive {
  --art:56px;--key:36px;--space:5px;--tone:var(--accent);
  grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto auto auto;
  min-height:0;padding:9px 11px 3px;gap:0 8px;align-items:center;
}
.adaptive .body {
  grid-area:1/1/2/-1;min-height:56px;grid-template-rows:auto auto;gap:2px 11px;align-content:center;
}
.adaptive .name {font-size:var(--signature-caption-font-size,12px);color:var(--muted);line-height:16px;letter-spacing:-.08px}
.adaptive .art {grid-row:1/3;border-radius:11px}
.adaptive .art-inner {display:grid;place-items:center;--mdc-icon-size:32px}
.adaptive .metric .number {font-size:var(--signature-value-unit-font-size,16px);line-height:1.25;letter-spacing:-.42px}
.adaptive .metric .detail {line-height:max(16px,1.2em);letter-spacing:-.16px;margin-top:2px}
.adaptive .progress {grid-area:2/1/3/-1;gap:9px;min-height:16px;padding-top:4px;line-height:12px;font-variant-numeric:tabular-nums}
.adaptive .footer,.adaptive .native {display:contents}
.adaptive .commands {grid-area:4/1/5/-1;flex-wrap:wrap}
.media-keys,.media-volume {display:flex;align-items:center;gap:var(--space);min-width:0;min-height:40px}
.media-keys {grid-area:3/2;justify-content:end}
.media-keys button {width:var(--key);height:var(--key);border-radius:calc(var(--key) / 3);color:var(--muted);--mdc-icon-size:20px}
.media-keys .playback,.media-keys .volume-toggle[aria-expanded=true] {
  --mdc-icon-size:22px;color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,var(--surface))
}
.media-volume {grid-area:3/1;color:var(--muted);--mdc-icon-size:20px;gap:4px}
.media-volume>ha-icon,.media-volume button:first-child {width:32px;min-width:0;margin-inline-start:-4px;flex:none;display:grid;place-items:center;background:transparent}
.media-volume.graduated .scale {margin:0;flex:1;min-width:0;--knob:24px;height:40px}
.media-volume.graduated .mark {height:8px}
.media-volume.graduated .mark[data-major] {height:14px}
.media-volume.graduated .knob {box-shadow:0 2px 5px rgb(0 0 0 / .17)}
.media-volume .scale input.ruler {width:100%;min-width:0}
.media-volume output {font-size:var(--signature-caption-font-size,12px);text-align:end;min-width:35px;margin-inline-end:4px;white-space:nowrap;font-variant-numeric:tabular-nums}
@media (forced-colors:none) { .media-volume .ruler:disabled {opacity:0} }

/* Match the Compact row and its 36px icon column without moving the transport buttons. */
.panel.media.adaptive.media-idle {--art:44px;min-height:56px;padding-block:5px;padding-inline-start:9px;column-gap:6px}
.media-idle .body {grid-area:1/1;min-height:44px;grid-template-columns:36px minmax(0,1fr);gap:0 10px}
.media-idle .body:not(.has-art) {grid-template-columns:minmax(0,1fr)}
.media-idle .body.has-art :is(.header,.metrics) {grid-column:2}
.media-idle .art {grid-column:1}
.media-idle .header {container-type:inline-size;align-self:end}
.panel.media-idle .metrics {align-self:start}
.media-idle .name {font-size:var(--signature-name-font-size,14px);line-height:1.35;letter-spacing:-.2px;color:var(--ink)}
@container(max-width:102px) {
  .media-idle .name {font-size:clamp(12px,13.4cqw,14px)}
}
.media-idle .metric .number {font-size:var(--signature-secondary-font-size,13px);line-height:1.25;letter-spacing:-.16px;color:var(--muted);font-weight:400}
.media-idle .media-keys {grid-area:1/2}
.media-idle .media-volume {grid-area:2/1/3/-1;margin-top:4px;gap:7px}
.media-idle .media-volume .scale {--knob:26px}
.media-idle .media-volume output {margin:0}
.panel.media.adaptive.media-idle:not(.amplifier):has(.media-volume:not([hidden])) {padding-bottom:4px}
.panel.media.tv.media-idle .art:has([data-artwork="image"]) {--art:36px;border-radius:9px}
/* Keep the receiver's source, volume and power on one row, including when idle. */
.panel.media.amplifier:has(.media-volume:not([hidden])) {
  grid-template-columns:var(--receiver-label,min(154px,42cqw)) minmax(0,1fr) auto;
}
.amplifier .media-volume {grid-area:1/2;margin:0;gap:4px}
.amplifier .media-volume .scale {--knob:24px}
.amplifier .media-volume output {color:var(--ink);font-weight:500}
.amplifier:has(.media-volume:not([hidden])) .media-keys {grid-column:3}
.amplifier .short-name {display:var(--short-display,none)}
.amplifier .name:not(.short-name) {display:var(--full-display,block)}
@container(width < 400px) {
  .amplifier:has(.short-name) {--short-display:block;--full-display:none;--receiver-label:104px}
}
@container(max-width:365px) {
  .panel.media.adaptive {--art:50px;--key:34px;--space:3px;padding-inline:9px}
  .amplifier .media-volume {gap:2px}
  .amplifier .media-volume .scale {--knob:20px}
  .amplifier .media-volume .mark:nth-child(even) {display:none}
  .amplifier .media-volume output {font-size:11px;min-width:31px}
  .media-idle .metric .number {font-size:12px}
  .adaptive:not(.media-idle) .media-volume output {display:none}
}
@container(max-width:332px) {
  .panel.media.adaptive {--key:32px}
  .panel.media.adaptive.media-idle {column-gap:4px}
  .media-idle .metric .number {font-size:11.5px;letter-spacing:-.32px}
  .media-volume>ha-icon,.media-volume button:first-child {width:27px}
  .amplifier .media-volume button {width:30px}
}
@container(max-width:295px) {
  .panel.media.adaptive {--key:30px;--space:2px;padding-inline:7px}
  .panel.media.adaptive.media-idle {--art:35px;padding-inline-start:7px}
  .media-idle .body.has-art {grid-template-columns:35px minmax(0,1fr);column-gap:6px}
}
`;
