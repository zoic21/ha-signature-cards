import { node } from './card-dom.js';

export function mountGraduatedRuler(card, {intervals = 10, majorEvery = 5, labels = false, markColor} = {}) {
  const scale = node('div', 'scale', card);
  const ticks = node('div', 'ticks', scale);
  ticks.setAttribute('aria-hidden', 'true');
  const graduations = node('div', 'graduations', ticks);
  const marks = Array.from({length:intervals + 1}, (_, index) => {
    const mark = node('span', 'mark', graduations);
    mark.style.setProperty('--mark', (index / intervals * 100) + '%');
    if (markColor) mark.style.backgroundColor = markColor(index / intervals);
    mark.toggleAttribute('data-major', index % majorEvery === 0);
    return mark;
  });
  node('span', 'knob', ticks);
  const input = node('input', 'ruler', scale);
  input.type = 'range';
  if (labels) {
    const captions = node('div', 'ruler-labels', scale);
    captions.setAttribute('aria-hidden', 'true');
    for (let index = 0; index <= intervals; index += majorEvery) {
      node('span', '', captions).textContent = String(index / intervals * 100);
    }
  }

  return {
    scale,
    input,
    setBounds(min, max, step) {
      input.min = String(min);
      input.max = String(max);
      input.step = String(step);
    },
    paint(value, caption, editing) {
      if (!editing) input.value = String(value);
      const min = Number(input.min);
      const max = Number(input.max);
      const position = Math.min(1, Math.max(0, (value - min) / (max - min)));
      scale.style.setProperty('--position', (position * 100) + '%');
      if (!markColor) marks.forEach((mark, index) => mark.toggleAttribute('data-reached', index / intervals <= position));
      input.setAttribute('aria-valuetext', caption);
    },
  };
}
