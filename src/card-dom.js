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

// Parse emphasis as text nodes. The same label may also carry a separate swatch.
export function secondaryText(element, value, bold, pattern = /\*\*([^*\n]+)\*\*/g) {
  const next = String(value ?? '');
  if (element._secondaryText === next && element._secondaryBold === bold) return;
  element._secondaryText = next;
  element._secondaryBold = bold;
  if (!bold || !next.includes('**')) {
    element.textContent = next;
    return;
  }
  element.replaceChildren(...next.split(pattern).map((part,index) => {
    if (index % 2 === 0) return document.createTextNode(part);
    const strong = node('strong');
    strong.textContent = part;
    return strong;
  }));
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
