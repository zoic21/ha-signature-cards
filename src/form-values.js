// Home Assistant may update ha-form.data before delivering value-changed.
// Keep the last value rendered by the editor separate from that mutable object.
const rendered = new WeakMap();

export function setFormValues(form, values) {
  rendered.set(form, values);
  if (JSON.stringify(form.data) !== JSON.stringify(values)) form.data = structuredClone(values);
}

export function renderedFormValues(form) {
  return rendered.get(form) ?? {};
}
