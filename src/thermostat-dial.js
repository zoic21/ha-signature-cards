import { node } from './card-dom.js';
import { dialSweep, dialIntervals as intervals, mountDialScale } from './dial-scale.js';
const clampAngle = (angle, sweep) => Math.max(-sweep, Math.min(sweep, angle));
const circle = radius => Array.from({length:intervals + 1}, (_, index) => {
  const angle = 2 * Math.PI * index / intervals;
  return `${50 + radius * Math.cos(angle)}% ${50 + radius * Math.sin(angle)}%`;
});
const hitArea = `polygon(evenodd,${[...circle(50), ...circle(27.5)].join(',')})`;

export function mountThermostatDial(parent, stopEditing) {
  const meter = node('div', 'dial-meter', parent);
  const face = node('div', 'dial-face', meter);
  const {scale, ticks, paintDial} = mountDialScale(face);
  const orbit = node('span', 'dial-orbit', ticks);
  node('span', 'dial-knob', orbit);
  const input = node('input', 'ruler dial-input', scale);
  input.type = 'range';
  // Keep the native input for the keyboard and handle touch exclusively on the arc.
  const hit = node('div', 'dial-hit', scale);
  hit.setAttribute('aria-hidden', 'true');
  hit.style.clipPath = hitArea;
  // Keep the arc a touch click target beside the step buttons. Pointer events commit the change.
  hit.addEventListener('click', event => event.stopPropagation());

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
  function preview() {
    const min = Number(input.min);
    const max = Number(input.max);
    const {rotation, sweep} = drag;
    // Let the range input apply the thermostat's step and decimal precision.
    input.valueAsNumber = min + (rotation + sweep) / (2 * sweep) * (max - min);
    input.dispatchEvent(new Event('input'));
  }
  hit.addEventListener('pointerdown', event => {
    if (input.disabled || !event.isPrimary || event.button !== 0) return;
    const {angle, distance} = position(event);
    if (distance < .55 || distance > 1.16) return;
    const sweep = Number.parseFloat(getComputedStyle(face).getPropertyValue('--dial-sweep')) || dialSweep;
    // Allow a small touch margin at the end ticks, but never start a drag in the bottom gap.
    if (Math.abs(angle) > sweep + 6) return;
    event.preventDefault();
    input.focus({preventScroll:true});
    hit.setPointerCapture(event.pointerId);
    drag = {id:event.pointerId, angle, sweep, rotation:clampAngle(angle, sweep)};
    preview();
  });
  hit.addEventListener('pointermove', event => {
    if (input.disabled || drag?.id !== event.pointerId) return;
    const {angle, distance} = position(event);
    if (distance < .35) return;
    // Unwrap the angle across the bottom so dragging past an end cannot jump to the other.
    const delta = (angle - drag.angle + 540) % 360 - 180;
    drag.rotation = clampAngle(drag.rotation + delta, drag.sweep);
    drag.angle = angle;
    preview();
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
    paint(value, caption, editing) {
      if (!editing) input.value = String(value);
      const min = Number(input.min);
      const max = Number(input.max);
      const fraction = Math.max(0, Math.min(1, (value - min) / (max - min)));
      orbit.style.setProperty('--dial-rotation', String(2 * fraction - 1));
      paintDial(fraction);
      input.setAttribute('aria-valuetext', caption);
    },
  };
}
