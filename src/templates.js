// Home Assistant owns the Jinja environment. Cards with identical text and entity
// share the live server subscription and release it when the last card leaves.
const pools = new WeakMap();
const actionKeys = new Set(["tap_action", "hold_action", "double_tap_action", "visibility", "alert_manager", "pin", "signature_pin", "reactions", "signature_reactions"]);
const hasTemplate = value => typeof value === "string" && /{[{%#]/.test(value);

export function compileTemplates(config) {
  const fields = [];
  function visit(value, path, entity) {
    if (hasTemplate(value)) {
      fields.push({ path, template: value, entity });
    } else if (value && typeof value === "object") {
      const primary = config.layout === "flow" && path.at(-2) === "slots" ? value.primary : null;
      const source = typeof primary === "string" && primary.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1];
      const current = value.entity || source || entity;
      for (const [key, child] of Object.entries(value)) {
        if (key !== "entity" && !actionKeys.has(key)) visit(child, [...path, key], current);
      }
    }
  }
  visit(config, [], config.entity);
  return fields;
}

function acquire(connection, field, listener) {
  let pool = pools.get(connection);
  if (!pool) pools.set(connection, pool = new Map());
  const key = JSON.stringify([field.template, field.entity || ""]);
  let entry = pool.get(key);
  if (!entry) {
    entry = { listeners: new Set(), value: "" };
    pool.set(key, entry);
    const message = { type: "render_template", template: field.template, strict: false, report_errors: true };
    if (field.entity) message.variables = { entity: field.entity, config: { entity: field.entity } };
    entry.subscription = Promise.resolve().then(() => connection.subscribeMessage(result => {
      const next = result.error ? "" : result.result ?? "";
      if (next === entry.value) return;
      entry.value = next;
      for (const notify of entry.listeners) notify(next);
    }, message)).catch(() => undefined);
  }
  entry.listeners.add(listener);
  listener(entry.value);
  return () => {
    entry.listeners.delete(listener);
    if (!entry.listeners.size) {
      pool.delete(key);
      entry.subscription.then(unsubscribe => unsubscribe?.()).catch(() => {});
    }
  };
}

export function watchTemplates(config, fields, connection, update) {
  if (!fields.length) return { config, dispose() {} };
  const rendered = structuredClone(config);
  const releases = [];
  for (const field of fields) {
    const target = field.path.slice(0, -1).reduce((object, key) => object[key], rendered);
    const key = field.path.at(-1);
    // Preserve the more-info target when a detail is derived from exactly one entity.
    const sources = [...new Set(Array.from(field.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g), match => match[1] || match[2]))];
    const linked = key === "secondary" && sources.length === 1;
    target[key] = linked ? { text: "", entity: sources[0] } : "";
    if (connection?.subscribeMessage) releases.push(acquire(connection, field, value => {
      if ((linked ? target[key].text : target[key]) === value) return;
      target[key] = linked ? { text: value, entity: sources[0] } : value;
      update();
    }));
  }
  return { config: rendered, dispose() { for (const release of releases) release(); } };
}
