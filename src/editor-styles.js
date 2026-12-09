export const editorStyles = `
  :host {
    display: block;
    min-width: 0;
    color: var(--primary-text-color);
  }
  ha-form, section, signature-data-editor {
    display: block;
    margin-block: 0 12px;
  }
  h3 {
    margin: 0 0 6px;
    font-size: .9rem;
    font-weight: 600;
  }
  details {
    min-width: 0;
    margin: 0;
    border-block-end: 1px solid var(--divider-color);
  }
  summary {
    display: flex;
    align-items: center;
    gap: 8px;
    box-sizing: border-box;
    min-height: 44px;
    padding-block: 8px;
    list-style: none;
    overflow-wrap: anywhere;
    cursor: pointer;
  }
  summary::-webkit-details-marker { display: none; }
  summary::after {
    content: "";
    flex: none;
    width: 7px;
    height: 7px;
    margin-inline: auto 5px;
    border-inline-end: 2px solid currentColor;
    border-block-end: 2px solid currentColor;
    color: var(--secondary-text-color);
    transform: translateY(-2px) rotate(45deg);
  }
  details[open] > summary::after { transform: translateY(2px) rotate(225deg); }
  summary ha-icon {
    --mdc-icon-size: 18px;
    flex: none;
    color: var(--secondary-text-color);
  }
  .editor-options {
    margin-block-start: 14px;
    border-block-start: 1px solid var(--divider-color);
  }
  .editor-options > details > summary { font-weight: 600; }
  details[open] { padding-block-end: 8px; }
  details > details { margin-inline-start: 10px; }
  details > details:last-child { border-block-end: 0; }
  section > details:first-of-type { border-block-start: 1px solid var(--divider-color); }
  section > button { margin-block-start: 8px; }
  .reading-error { margin: -4px 0 12px; color: var(--error-color); }
  .tools {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 4px;
    margin-block: 6px;
  }
  button {
    min-height: 44px;
    padding: 5px 12px;
    border: 0;
    border-radius: 9px;
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
    font: inherit;
    cursor: pointer;
  }
  button:disabled { opacity: .42; cursor: default; }
  button:focus-visible, summary:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: -2px;
  }
  button ha-icon { --mdc-icon-size: 18px; }
`;

export const contentEditorStyles = `
  .content-editor { min-width: 0; }
  .content-editor [hidden] { display: none; }
  .content-header, .content-tabs, .content-group-heading, .content-link, .content-back,
  .content-add, .content-tools { display: flex; align-items: center; gap: 8px; }
  .content-header { padding-block: 4px 10px; }
  .content-header ha-icon {
    color: var(--primary-color); background: color-mix(in srgb,var(--primary-color) 10%,transparent);
    padding: 7px; border-radius: 9px; --mdc-icon-size: 19px;
  }
  .content-header h2, .content-title { margin: 0; font-size: 1.1rem; font-weight: 600; }
  .content-tabs { gap: 12px; border-block-end: 1px solid var(--divider-color); }
  .content-tabs button {
    background: transparent; padding-inline: 5px; border-radius: 0;
    border-block-end: 2px solid transparent; color: var(--secondary-text-color);
  }
  .content-tabs button[aria-pressed=true] { border-color: var(--primary-color); color: var(--primary-color); }
  .content-panel { padding-block: 10px; display: grid; gap: 12px; }
  .content-group, .content-panel ha-form, .content-panel h3, .content-panel h4 { margin: 0; }
  .content-group-heading { justify-content: space-between; }
  .content-group-heading h3, .content-title, .content-label, .content-path { overflow-wrap: anywhere; min-width: 0; }
  .content-edit-group, .content-link, .content-back, .content-add { background: transparent; }
  .content-edit-group { min-width: 44px; color: var(--secondary-text-color); }
  .content-list { border: 1px solid var(--divider-color); border-radius: 12px; overflow: hidden; min-width: 0; }
  .content-list > button + button { border-block-start: 1px solid var(--divider-color); }
  .content-list > button { border-radius: 0; }
  .content-link { width: 100%; text-align: start; padding: 7px 10px; }
  .content-link .content-label { flex: 1; }
  .content-link small { max-width: 48%; overflow-wrap: anywhere; text-align: end; }
  .content-link small, .content-link ha-icon, .content-path { color: var(--secondary-text-color); }
  .content-link ha-icon { flex: none; }
  .content-back, .content-add { color: var(--primary-color); font-weight: 500; }
  .content-back { justify-self: start; padding-inline: 0 8px; }
  .content-list .content-add { width: 100%; }
  .content-panel > .content-add { justify-content: center; border: 1px dashed var(--divider-color); }
  .content-path { font-size: .85rem; margin-block-end: -8px; }
  .content-panel h4 { margin-block-end: 6px; font-size: .9rem; }
  .content-tools { flex-wrap: wrap; border-block-start: 1px solid var(--divider-color); padding-block-start: 10px; }
`;
