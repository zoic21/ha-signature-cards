import { node, text } from './card-dom.js';

const sweep = 135;
const intervals = 36;
const clampAngle = angle => Math.max(-sweep, Math.min(sweep, angle));
const circle = radius => Array.from({length:intervals + 1}, (_, index) => {
  const angle = 2 * Math.PI * index / intervals;
  return `${50 + radius * Math.cos(angle)}% ${50 + radius * Math.sin(angle)}%`;
});
const hitArea = `polygon(evenodd,${[...circle(50), ...circle(27.5)].join(',')})`;

export function mountThermostatDial(card, stopEditing) {
  const meter = node('div', 'dial-meter', card);
  const face = node('div', 'dial-face', meter);
  const scale = node('div', 'scale dial-scale', face);
  const ticks = node('div', 'ticks dial-ticks', scale);
  ticks.setAttribute('aria-hidden', 'true');
  const marks = Array.from({length: intervals + 1}, (_, index) => {
    const mark = node('span', 'dial-mark', ticks);
    mark.style.setProperty('--tick-angle', ((2 * index / intervals - 1) * sweep) + 'deg');
    mark.toggleAttribute('data-major', index % 6 === 0);
    return mark;
  });
  const orbit = node('span', 'dial-orbit', ticks);
  node('span', 'dial-knob', orbit);
  const input = node('input', 'ruler dial-input', scale);
  input.type = 'range';
  // Keep the native input for the keyboard and handle touch exclusively on the arc.
  const hit = node('div', 'dial-hit', scale);
  hit.setAttribute('aria-hidden', 'true');
  hit.style.clipPath = hitArea;
  const bounds = node('div', 'dial-bounds', meter);
  bounds.setAttribute('aria-hidden', 'true');
  const lower = node('span', null, bounds);
  const upper = node('span', null, bounds);

  let drag;
  function endDrag() {
    const pointer = drag?.id;
    drag = undefined;
    if (pointer != null && hit.hasPointerCapture(pointer)) hit.releasePointerCapture(pointer);
  }
  function position(event) {
    const rect = face.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    return {angle: Math.atan2(x, -y) * 180 / Math.PI, distance: Math.hypot(x, y) / (rect.width / 2)};
  }
  function preview(angle) {
    const min = Number(input.min);
    const max = Number(input.max);
    // Let the range input apply the thermostat's step and decimal precision.
    input.valueAsNumber = min + (angle + sweep) / (2 * sweep) * (max - min);
    input.dispatchEvent(new Event('input'));
  }
  hit.addEventListener('pointerdown', event => {
    if (input.disabled || !event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    const {angle, distance} = position(event);
    if (distance < .55 || distance > 1.16) return;
    input.focus({preventScroll:true});
    hit.setPointerCapture(event.pointerId);
    drag = {id:event.pointerId, angle, rotation:clampAngle(angle)};
    preview(drag.rotation);
  });
  hit.addEventListener('pointermove', event => {
    if (input.disabled || drag?.id !== event.pointerId) return;
    const {angle, distance} = position(event);
    if (distance < .35) return;
    // Unwrap the angle across the bottom so dragging past an end cannot jump to the other.
    const delta = (angle - drag.angle + 540) % 360 - 180;
    drag.rotation = clampAngle(drag.rotation + delta);
    drag.angle = angle;
    preview(drag.rotation);
  });
  hit.addEventListener('pointerup', event => {
    if (drag?.id !== event.pointerId) return;
    endDrag();
    if (!input.disabled) input.dispatchEvent(new Event('change'));
  });
  input.addEventListener('blur', endDrag);
  for (const name of ['pointercancel', 'lostpointercapture']) {
    hit.addEventListener(name, event => {
      if (drag?.id !== event.pointerId) return;
      endDrag();
      stopEditing();
    });
  }

  return {
    face, scale, input,
    setBounds(min, max, step) {
      endDrag();
      input.min = String(min);
      input.max = String(max);
      input.step = String(step);
    },
    setLabels(min, max) {
      text(lower, min);
      text(upper, max);
    },
    paint(value, caption, editing) {
      if (!editing) input.value = String(value);
      const min = Number(input.min);
      const max = Number(input.max);
      const fraction = Math.max(0, Math.min(1, (value - min) / (max - min)));
      scale.style.setProperty('--dial-angle', ((2 * fraction - 1) * sweep) + 'deg');
      marks.forEach((mark, index) => mark.toggleAttribute('data-reached', index / intervals <= fraction));
      input.setAttribute('aria-valuetext', caption);
    },
  };
}
