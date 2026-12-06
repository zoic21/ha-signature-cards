import { selectorStyles } from './entity-select.js';

export const zoneStyles = `
:host {
  display: block;
  --surface: var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)));
  --edge: var(--signature-card-border-color, color-mix(in srgb, currentColor 5%, transparent));
  --control: var(--signature-control-background, color-mix(in srgb, currentColor 5%, var(--surface)));
  --radius: var(--signature-card-border-radius, 22px);
  --control-radius: var(--signature-control-border-radius, 14px);
  --touch: var(--signature-control-touch-height, 44px);
  --inset: 10px;
  color: var(--primary-text-color);
  font: var(--signature-name-font-size, 14px)/1.2 var(--signature-font-family, -apple-system, BlinkMacSystemFont, Roboto, sans-serif);
}
[hidden] { display: none !important; }
*, *::before, *::after { box-sizing: border-box; }
button, select { font: inherit; color: inherit; border: 0; background: none; }
button, select, summary { cursor: pointer; }
button:disabled, select:disabled { opacity: .48; cursor: default; }
:is(button, select, summary):focus-visible { outline: 2px solid var(--primary-color, #2196f3); outline-offset: -2px; }
h2, h3, p { margin: 0; }
h3, .name { font-size: inherit; font-weight: var(--signature-font-weight-semibold, 600); }
small, .muted, .subtitle { color: var(--secondary-text-color); }
small { font-size: var(--signature-caption-font-size, 12px); }
.subtitle { font-size: var(--signature-secondary-font-size, 13px); overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
ha-card, .section { background: var(--surface); border: 1px solid var(--edge); border-radius: var(--radius); }
ha-card { display: block; position: relative; overflow: hidden; box-shadow: var(--signature-card-box-shadow, var(--ha-card-box-shadow)); }
.access { isolation: isolate; position: relative; display: flex; gap: 8px; align-items: center; justify-content: space-between;
  width: 100%; min-height: 54px; padding: 5px 9px; text-align: start; border-radius: calc(var(--radius) - 1px); }
.identity { display: grid; min-width: 0; gap: 2px; }
.name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.access ha-icon { flex: 0 0 auto; --mdc-icon-size: 18px; color: var(--secondary-text-color); }
.badge { position: absolute; z-index: 1; inset-block-start: 2px; inset-inline-end: 2px; pointer-events: none; }
.art { position: absolute; z-index: -1; overflow: hidden; inset-inline-end: 20px; inset-block-start: 0; width: min(112px, 30%); height: 100%;
  mask-image: linear-gradient(to right, transparent, #000 19%); }
.art img { object-position: right center; }
.irrigation-zone:not(.square) .access:has(.art:not([hidden])) .identity { max-width: 78%; }
.square { display: flex; min-height: 120px; }
.square .access { display: grid; flex: 1; min-height: 118px; padding: 9px; }
.square .identity { align-self: stretch; grid-template-rows: auto minmax(0, 1fr) auto; align-items: center; }
.square .name {
  font-size: calc(var(--signature-caption-font-size, 12px) + 1px);
  font-weight: var(--signature-font-weight-medium, 500); letter-spacing: -.2px; line-height: 20px;
}
.square .subtitle { font-size: var(--signature-caption-font-size, 12px); }
.tile-moisture {
  font-size: var(--signature-value-font-size, 28px); font-weight: var(--signature-font-weight-medium, 500);
  font-variant-numeric: tabular-nums; letter-spacing: -.7px; white-space: nowrap;
}
.tile-unit {
  margin-inline-start: 4px; font-size: var(--signature-value-unit-font-size, 16px);
  font-weight: var(--signature-font-weight-normal, 400); letter-spacing: 0; color: var(--secondary-text-color);
}
.tile-unit:empty { display: none; }
.square .art {
  width: min(var(--signature-illustration-size, 80px), 50%); height: min(80px, 66%);
  inset-inline-end: 9px; inset-block-start: 50%; translate: 0 -50%; mask-image: none;
}
dialog { padding: 0; width: min(560px, calc(100vw - 24px)); max-width: none; max-height: calc(100dvh - 24px);
  color: inherit; background: var(--primary-background-color, var(--surface)); border: 1px solid var(--edge); border-radius: var(--radius);
  box-shadow: 0 10px 38px #0005; overflow: auto; overscroll-behavior: contain; }
dialog::backdrop { background: #0008; }
.content { display: grid; gap: 8px; padding: 0 var(--inset) max(var(--inset), env(safe-area-inset-bottom)); container-type: inline-size; }
.grip { margin: 0 auto; width: 56px; height: 14px; display: grid; place-items: center; border-radius: var(--control-radius); }
.grip::before { content: ''; width: 32px; height: 4px; background: var(--secondary-text-color); opacity: .45; border-radius: 2px; }
.section { min-width: 0; padding-inline: var(--inset); }
.hero { position: relative; isolation: isolate; overflow: hidden; display: grid; align-content: space-between; gap: 6px; min-height: 110px; padding-block: 8px; }
.hero h2 { font-size: 24px; letter-spacing: -.3px; margin-block-end: 2px; }
.hero .art { width: min(150px, 42%); height: 75px; inset-inline-end: 0; inset-block-start: 50%; translate: 0 -50%; }
.readings { display: flex; align-items: end; }
.metric { min-width: 0; padding-inline: 8px; }
.metric:first-child { padding-inline-start: 0; }
.metric + .metric { border-inline-start: 1px solid var(--divider-color, var(--edge)); }
.metric strong { display: block; font-size: var(--signature-compact-value-font-size, 20px); font-weight: 600; margin-block-start: 3px; }
.metric.next { flex: 1; }
.metric.next strong { font-size: 16px; }
.manual, .row, .graph-heading { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
.manual { min-height: 56px; padding-block: 5px; }
.buttons { display: flex; gap: 4px; flex-wrap: wrap; justify-content: end; }
.control { min-height: var(--touch); display: inline-flex; align-items: center; justify-content: center; gap: 4px;
  padding-inline: 7px; border-radius: var(--control-radius); background: var(--control); border-block: 2px solid transparent;
  background-clip: padding-box; white-space: nowrap; font-size: var(--signature-secondary-font-size, 13px); }
.control ha-icon { --mdc-icon-size: 16px; color: var(--accent); }
.row { min-height: var(--touch); }
.switch { min-width: var(--touch); min-height: var(--touch); display: grid; place-items: center; padding: 0; }
.switch::before { content: ''; grid-area: 1/1; width: 42px; height: 24px; border-radius: 12px; background: var(--disabled-color, #777); }
.switch::after { content: ''; grid-area: 1/1; width: 20px; height: 20px; border-radius: 50%; background: var(--signature-switch-thumb-color,#fff); transform: translateX(-9px); }
.switch[aria-checked=true]::before { background: var(--accent); }
.switch[aria-checked=true]::after { transform: translateX(9px); }
.program { display: grid; gap: 4px; }
.steppers { display: grid; grid-template-columns: repeat(auto-fit, minmax(145px, 1fr)); gap: 8px; }
.stepper { min-width: 0; padding: 5px 5px 0; background: var(--control); border-radius: var(--control-radius); }
.step-label { min-height: 19px; display: flex; align-items: center; margin-inline: 2px; gap: 3px; color: var(--secondary-text-color); font-size: var(--signature-caption-font-size, 12px); }
.step-label > span { flex: none; }
.steppers:has(.selector) .step-label { min-height: var(--touch); }
.step { display: grid; grid-template-columns: minmax(36px, 1fr) max-content minmax(36px, 1fr); align-items: center; text-align: center; }
.step button { min-height: var(--touch); color: var(--secondary-text-color); padding: 0; font-size: 20px; }
.step output { font-variant-numeric: tabular-nums; font-size: 18px; font-weight: 600; }
.days { display: grid; grid-template-columns: repeat(auto-fit, minmax(var(--touch), 1fr)); gap: 4px; }
.day { min-height: var(--touch); padding: 0; border-radius: var(--control-radius); border-block-width: 4px; color: var(--secondary-text-color); }
.day[aria-pressed=true] { color: var(--primary-text-color); background-color: color-mix(in srgb, var(--accent) 23%, var(--surface)); }
.row + .row, .restriction { border-block-start: 1px solid var(--divider-color, var(--edge)); }
.options .row .control { margin-inline-start: auto; }
.charts { padding-block: 0 8px; }
.chart { position: relative; }
.chart canvas { display: block; width: 100%; height: 30px; }
.chart-label { display: flex; gap: 6px; align-items: center; margin-block: 5px 2px; }
.chart-label ha-icon { --mdc-icon-size: 16px; color: var(--chart-color); }
.charts .graph-heading .chart-label { margin: 0; }
.chart-message { margin-block: 2px; min-height: 28px; display: grid; align-content: center; }
.axis { display: flex; justify-content: space-between; gap: 2px; margin-block-start: 4px; }
.axis small { white-space: nowrap; }
.history { padding-block-end: 8px; }
.history-body { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 9px; align-items: end; }
.history-body .metric { padding-inline: 0; }
.history-body .metric + .metric { padding-inline-start: 8px; }
.history-plot { grid-column: 1/-1; }
.bars { display: flex; align-items: stretch; height: 36px; gap: 2px; position: relative; }
.bars.has-mean::after {
  content: ''; pointer-events: none; position: absolute; inset-inline: 0; inset-block-end: var(--mean);
  border-block-start: 1px dashed var(--secondary-text-color);
}
.bar { display: flex; align-items: end; justify-content: center; flex: 1; min-width: 0; }
.bar i { width: 100%; max-width: 16px; height: var(--fill); min-height: 2px; background: var(--accent); border-radius: 3px; }
.bar.empty i { opacity: .25; }
details { margin-block-start: 4px; }
summary { min-height: 36px; align-content: center; color: var(--secondary-text-color); font-size: var(--signature-secondary-font-size, 13px); }
.history-list { list-style: none; padding: 0; margin: 0; font-size: var(--signature-caption-font-size, 12px); }
.history-list li { display: flex; justify-content: space-between; gap: 6px; padding-block: 8px; border-block-start: 1px solid var(--divider-color, var(--edge)); }
@container (max-width: 365px) { .content .days { gap: 2px; } }
@container (max-width: 335px) {
  .manual h3 { max-width: 7em; }
}
@media (max-width: 600px) {
  dialog { width: 100%; margin: auto 0 0; max-height: calc(100dvh - max(12px, env(safe-area-inset-top))); border-radius: var(--radius) var(--radius) 0 0; }
}
${selectorStyles}
.section .selector {
  flex: 0 1 auto; min-height: var(--touch);
  font-size: var(--signature-secondary-font-size, 13px);
}
.section .selector .select-face {
  background: var(--control); background-clip: padding-box; border-block: 4px solid transparent;
}
.step-label .selector { font-size: inherit; color: var(--primary-text-color); }
.section .step-label .select-face { background-color: var(--surface); padding-inline: 4px; }
`;
