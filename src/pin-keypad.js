// Local numeric keypad owned exclusively by Signature PIN.
export const createPinKeypad = ({root, lang,
  available = () => true, onSubmit, onDismiss = () => {}}) => {
  const fr = lang.startsWith('fr');
  const title = fr ? 'Code requis' : 'PIN required';
  const label = fr ? 'Code PIN' : 'PIN';
  const submitLabel = fr ? 'Valider' : 'Confirm';
  const showLabel = fr ? 'Afficher le code' : 'Show PIN';
  const dialog = document.createElement('dialog');
  dialog.className = 'signature-pin-dialog';
  dialog.setAttribute('aria-label', title);
  dialog.innerHTML = '<form><div class="signature-pin-header"><button type="button" data-close aria-label="Annuler">×</button><h2></h2></div><div class="signature-pin-field"><input type="password" placeholder="Code" autocomplete="off" required><button type="button" data-reveal aria-label="Afficher le code" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="signature-pin-slash" d="m3 3 18 18"/></svg></button></div><p class="signature-pin-error" role="alert" hidden></p><div class="signature-pin-keypad">'
    + [1,2,3,4,5,6,7,8,9].map(digit => '<button type="button" data-digit="'+digit+'">'+digit+'</button>').join('')
    + '<button type="button" data-clear aria-label="Effacer le code">×</button><button type="button" data-digit="0">0</button><button type="submit" aria-label="Valider">✓</button></div></form>';
  const form = dialog.querySelector('form'), input = dialog.querySelector('input');
  const error = dialog.querySelector('.signature-pin-error');
  const reveal = dialog.querySelector('[data-reveal]'), clear = dialog.querySelector('[data-clear]');
  const digits = [...dialog.querySelectorAll('[data-digit]')];
  const submit = dialog.querySelector('button[type="submit"]');
  dialog.querySelector('h2').textContent = title;
  input.setAttribute('aria-label', label);
  input.placeholder = label;
  dialog.querySelector('[data-close]').setAttribute('aria-label', fr ? 'Annuler' : 'Cancel');
  clear.setAttribute('aria-label', fr ? 'Effacer le code' : 'Clear PIN');
  reveal.setAttribute('aria-label', showLabel);
  submit.setAttribute('aria-label', submitLabel);
  input.inputMode = 'none';
  input.readOnly = true;
  let pending = false, locked = false, closed = false;
  const valid = () => /^[0-9]+$/.test(input.value);
  const sync = () => {
    input.disabled = reveal.disabled = pending || locked;
    digits.forEach(button => { button.disabled = pending || locked; });
    clear.disabled = pending || locked || !input.value;
    submit.disabled = pending || locked || !valid();
  };
  const mask = () => {
    input.type = 'password'; reveal.setAttribute('aria-pressed', 'false');
    reveal.setAttribute('aria-label', showLabel);
  };
  const dismiss = () => {
    if (closed) return;
    closed = true; input.value = ''; mask();
    if (dialog.open) dialog.close();
    dialog.remove(); onDismiss();
  };
  const enter = digit => { if (!pending && !locked && !closed) { input.value += digit; sync(); input.focus(); } };
  digits.forEach(button => button.addEventListener('click', () => enter(button.dataset.digit)));
  clear.addEventListener('click', () => { input.value = ''; sync(); input.focus(); });
  input.addEventListener('input', sync);
  reveal.addEventListener('click', () => {
    const visible = input.type === 'password';
    input.type = visible ? 'text' : 'password';
    reveal.setAttribute('aria-pressed', String(visible));
    reveal.setAttribute('aria-label', visible ? (fr ? 'Masquer le code' : 'Hide PIN') : showLabel);
    input.focus();
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault(); event.stopPropagation(); dismiss(); return;
    }
    if (pending || locked || event.ctrlKey || event.metaKey || event.altKey) return;
    if (/^[0-9]$/.test(event.key)) { event.preventDefault(); enter(event.key); }
    else if (['Backspace','Delete'].includes(event.key)) {
      event.preventDefault(); input.value = event.key === 'Delete' ? '' : input.value.slice(0,-1); sync();
    } else if (event.key === 'Enter' && event.target === input) {
      event.preventDefault(); if (!submit.disabled) form.requestSubmit();
    }
  });
  dialog.querySelector('[data-close]').addEventListener('click', dismiss);
  // Backdrop events target the dialog too; its padding must stay interactive.
  const onBackdrop = event => {
    const {left, right, top, bottom} = dialog.getBoundingClientRect();
    return event.target === dialog && (event.clientX < left || event.clientX > right ||
      event.clientY < top || event.clientY > bottom);
  };
  let backdropPress = false;
  dialog.addEventListener('pointerdown', event => { backdropPress = onBackdrop(event); });
  dialog.addEventListener('pointercancel', () => { backdropPress = false; });
  dialog.addEventListener('click', event => {
    const dismissBackdrop = backdropPress && onBackdrop(event);
    backdropPress = false;
    // A gesture starting inside the keypad and ending outside is not a dismissal.
    if (!dismissBackdrop) return;
    event.preventDefault(); event.stopPropagation(); dismiss();
  });
  dialog.addEventListener('cancel', event => { event.preventDefault(); dismiss(); });
  dialog.addEventListener('close', dismiss);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (closed || pending || locked || !valid() || !form.reportValidity()) return;
    if (!available()) {
      input.value = ''; error.textContent = fr ? 'Cette commande n’est plus disponible.' : 'This control is no longer available.';
      error.hidden = false; locked = true; sync(); return;
    }
    pending = true; error.hidden = true;
    const code = input.value;
    input.value = ''; mask(); sync();
    try {
      const message = await onSubmit(code);
      if (closed) return;
      if (message) { error.textContent = message; error.hidden = false; }
      else dismiss();
    } catch (_) {
      if (closed) return;
      error.textContent = fr ? 'La commande a échoué. Réessayez.' : 'Action failed. Try again.';
      error.hidden = false;
    } finally {
      pending = false;
      if (!closed) { sync(); input.focus(); }
    }
  });
  sync(); root.append(dialog);
  // Readonly numeric input avoids the tablet OS keyboard.
  try { dialog.showModal(); input.focus(); }
  catch (_) { dismiss(); }
  return {dialog, dismiss};
};

export const keypadStyle = `
.signature-pin-dialog {
  box-sizing: border-box;
  position: fixed;
  inset: 0;
  margin: auto;
  width: min(420px, calc(100vw - 24px));
  max-height: calc(100dvh - 24px);
  overflow: auto;
  padding: 24px;
  color: var(--primary-text-color, #212121);
  background: var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff)));
  border: 1px solid var(--signature-card-border-color, var(--divider-color, #ddd));
  border-radius: calc(var(--signature-card-border-radius, 22px) + 10px);
  box-shadow: var(--signature-card-box-shadow, var(--ha-card-box-shadow, 0 8px 32px rgb(0 0 0 / .2)));
  font-family: var(--signature-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
}
.signature-pin-dialog::backdrop { background: rgb(0 0 0 / .45); }
.signature-pin-dialog form { display: grid; gap: 24px; margin: 0; }
.signature-pin-header { display: flex; align-items: center; gap: 8px; }
.signature-pin-dialog h2 {
  margin: 0;
  font-size: var(--signature-title-font-size, 22px);
  font-weight: var(--signature-font-weight-semibold, 600);
  line-height: 1.3;
}
.signature-pin-dialog button {
  display: inline-grid;
  place-items: center;
  box-sizing: border-box;
  min-width: 44px;
  min-height: 44px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}
.signature-pin-dialog button:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 2px; }
.signature-pin-dialog button:disabled { opacity: .4; cursor: default; }
.signature-pin-header button { font-size: 32px; flex: 0 0 44px; }
.signature-pin-field {
  display: flex;
  align-items: center;
  min-height: 68px;
  padding: 0 12px 0 16px;
  background: var(--signature-control-background, var(--secondary-background-color, #f3f3f3));
  border-radius: 4px 4px 0 0;
  border-bottom: 1px solid var(--secondary-text-color, #777);
}
.signature-pin-field:focus-within { border-bottom-color: var(--primary-color, #03a9f4); }
.signature-pin-dialog input {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  height: 64px;
  padding: 0;
  font: inherit;
  font-size: 20px;
  color: var(--primary-text-color, #212121);
  background: transparent;
  border: 0;
  outline: 0;
}
.signature-pin-dialog input[readonly] { caret-color: transparent; }
.signature-pin-dialog input::placeholder { color: var(--secondary-text-color, #777); opacity: 1; }
.signature-pin-field button { color: var(--secondary-text-color, #777); flex: 0 0 44px; }
.signature-pin-field svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 2; }
.signature-pin-slash { display: none; }
[data-reveal][aria-pressed="true"] .signature-pin-slash { display: initial; }
.signature-pin-keypad {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px 16px;
  justify-items: center;
  justify-self: center;
  width: 100%;
  max-width: 320px;
  padding: 8px 0;
}
.signature-pin-keypad button {
  width: clamp(52px, 18vw, 72px);
  height: clamp(52px, 18vw, 72px);
  background: var(--signature-control-background, var(--secondary-background-color, #f3f3f3));
  font-size: 30px;
  font-weight: 500;
  user-select: none;
}
.signature-pin-keypad button:active:not(:disabled) { filter: brightness(.92); }
.signature-pin-keypad button[type="submit"] {
  background: color-mix(in srgb, var(--success-color, #43a047) 18%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, #fff))));
  color: var(--success-color, #43a047);
}
.signature-pin-error { margin: 0; color: var(--error-color, #db4437); font-size: var(--signature-secondary-font-size, 13px); line-height: 1.3; }
.signature-pin-error[hidden] { display: none; }
`;
