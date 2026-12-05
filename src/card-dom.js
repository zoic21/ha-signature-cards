export function node(tag, className, parent) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (tag === 'button') element.type = 'button';
  parent?.append(element);
  return element;
}

export function text(element, value) {
  const next = String(value ?? '');
  if (element.textContent !== next) element.textContent = next;
}

// Lovelace can hide a host independently. Only undo visibility changes made by this view.
export function setCardVisible(view, visible) {
  const host = view.root.host;
  if (visible ? !view.ownsHidden : host.hidden) return;
  view.ownsHidden = !visible;
  host.hidden = !visible;
  host.dispatchEvent(new CustomEvent('card-visibility-changed', {
    detail: {value: visible}, bubbles: true, composed: true,
  }));
}
