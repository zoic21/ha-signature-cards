import { node } from './card-dom.js';

export const dialSweep = 135;
export const dialIntervals = 36;

export function mountDialScale(face, intervals = dialIntervals, majorEvery = 6) {
  const scale = node('div', 'scale dial-scale', face);
  const ticks = node('div', 'ticks dial-ticks', scale);
  ticks.setAttribute('aria-hidden', 'true');
  const marks = Array.from({length:intervals + 1}, (_, index) => {
    const mark = node('span', 'dial-mark', ticks);
    mark.style.setProperty('--dial-rotation', String(2 * index / intervals - 1));
    mark.toggleAttribute('data-major', index % majorEvery === 0);
    return mark;
  });
  return {
    scale, ticks,
    paintDial(fraction) {
      marks.forEach((mark, index) => mark.toggleAttribute('data-reached', fraction !== null && index / intervals <= fraction));
    },
  };
}

export const dialScaleStyles = `
.dial-scale { position:absolute; inset:0; height:auto; margin:0; z-index:1; border-radius:50% }
.dial-ticks { position:absolute; inset:0; pointer-events:none; direction:ltr }
.dial-ticks > .dial-mark,.dial-ticks > .dial-orbit {
  position:absolute; inset:0; transform:rotate(calc(var(--dial-rotation,0) * var(--dial-sweep,${dialSweep}deg)));
}
.dial-mark::before {
  content:""; position:absolute; left:50%; top:8px; transform:translateX(-50%);
  width:2px; height:6px; border-radius:2px; background:var(--dial-tick);
}
.dial-mark[data-major]::before { top:6px; height:9px }
.dial-mark[data-reached]::before { background:var(--tone) }
@media(forced-colors:active) {
  .dial-ticks { display:block; forced-color-adjust:none }
  .dial-mark::before { background:GrayText }
  .dial-mark[data-reached]::before { background:Highlight }
}
`;
