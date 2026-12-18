import { node } from './card-dom.js';

export function mountGraduatedRuler(card, {intervals = 10, majorEvery = 5, labels = false, markColor} = {}) {
  const scale = node('div', 'scale', card);
  const ticks = node('div', 'ticks', scale);
  ticks.setAttribute('aria-hidden', 'true');
  const graduations = node('div', 'graduations', ticks);
  const captions = labels && node('div', 'ruler-labels', scale);
  if (captions) captions.setAttribute('aria-hidden', 'true');
  const marks = Array.from({length:intervals + 1}, (_, index) => {
    const mark = node('span', 'mark', graduations);
    const position = index / intervals;
    mark.style.setProperty('--mark', (position * 100) + '%');
    if (markColor) mark.style.backgroundColor = markColor(position);
    const caption = typeof labels === 'function' ? labels(index)
      : index % majorEvery === 0 ? position * 100 : null;
    mark.toggleAttribute('data-major', caption != null);
    if (captions && caption != null) {
      const label = node('span', '', captions);
      label.textContent = String(caption);
      label.style.insetInlineStart = (position * 100) + '%';
      if (position > 0 && position < 1 && Math.min(position,1-position) < .1) {
        mark.dataset.nearEdge = label.dataset.nearEdge = '';
      }
    }
    return mark;
  });
  node('span', 'knob', ticks);
  const input = node('input', 'ruler', scale);
  input.type = 'range';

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
