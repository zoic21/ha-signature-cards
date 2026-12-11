import {collectEntityIds} from './alerts.js';
import {stateStyleRule} from './state-styles.js';
import {cardKind} from './cards.js';
// Home Assistant owns the Jinja environment. Cards with identical text and entity
// share the live server subscription and release it when the last card leaves.
const pools = new WeakMap();
const recentResults = new WeakMap();
const resultLifetime = 60_000;
const resultLimit = 1024;
const actionKeys = new Set(["tap_action", "hold_action", "double_tap_action", "pause_action", "resume_action", "stop_action", "visibility", "alert_manager", "pin", "reactions"]);
const hasTemplate = value => typeof value === "string" && /{[{%#]/.test(value);

export function compileTemplates(config, styles) {
  const flow = cardKind(config) === "flow";
  const fields = [];
  function visit(value, path, entity) {
    if (hasTemplate(value)) {
      fields.push({ path, template: value, entity });
    } else if (value && typeof value === "object") {
      const primary = flow && path.at(-2) === "slots" ? value.primary : null;
      const source = typeof primary === "string" && primary.match(/(?:^|['"])([a-z0-9_]+\.[a-z0-9_]+)(?:$|['"])/)?.[1];
      const current = value.entity || source || entity;
      if (styles && value.state_styles) {
        const rule = stateStyleRule(value.state_styles, path, current);
        if (rule) styles.push(rule);
      }
      for (const [key, child] of Object.entries(value)) {
        if (key !== "entity" && key !== "state_styles" && !actionKeys.has(key)) visit(child, [...path, key], current);
      }
    }
  }
  visit(config, [], config.entity);
  return fields;
}

function acquire(connection, field, listener, precision = "") {
  let pool = pools.get(connection);
  if (!pool) pools.set(connection, pool = new Map());
  const key = JSON.stringify([field.template, field.entity || "", precision]);
  let entry = pool.get(key);
  if (!entry) {
    const cached = recentResults.get(connection)?.get(key);
    recentResults.get(connection)?.delete(key);
    entry = { listeners: new Set(), value: cached?.expires > Date.now() ? cached.value : "" };
    pool.set(key, entry);
    const message = { type: "render_template", template: field.template, strict: false, report_errors: true };
    if (field.entity) message.variables = { entity: field.entity, config: { entity: field.entity } };
    entry.subscription = Promise.resolve().then(() => connection.subscribeMessage(result => {
      if (!entry.listeners.size) return;
      entry.received = !result.error;
      const next = result.error ? "" : result.result ?? "";
      if (next === entry.value) return;
      entry.value = next;
      for (const notify of entry.listeners) notify(next);
    }, message)).catch(() => undefined);
  }
  entry.listeners.add(listener);
  if (entry.received || entry.value !== "") listener(entry.value);
  return () => {
    entry.listeners.delete(listener);
    if (!entry.listeners.size) {
      pool.delete(key);
      // Revisit a view without showing empty values while HA starts new subscriptions.
      if (entry.received) {
        let recent = recentResults.get(connection);
        if (!recent) recentResults.set(connection, recent = new Map());
        recent.set(key, { value: entry.value, expires: Date.now() + resultLifetime });
        if (recent.size > resultLimit) recent.delete(recent.keys().next().value);
      }
      entry.subscription.then(unsubscribe => unsubscribe?.()).catch(() => {});
    }
  };
}

export function watchTemplates(config, fields, connection, update, registry) {
  if (!fields.length) return { config, dispose() {} };
  const rendered = structuredClone(config);
  const releases = [];
  const roundedFields = [];
  for (const field of fields) {
    const target = field.path.slice(0, -1).reduce((object, key) => object[key], rendered);
    const key = field.path.at(-1);
    // Preserve the more-info target when a detail is derived from exactly one entity.
    const sources = [...new Set(Array.from(field.template.matchAll(/(?:states|state_attr|is_state|is_state_attr)\(\s*['"]([a-z0-9_]+\.[a-z0-9_]+)['"]|\bstates\.([a-z0-9_]+\.[a-z0-9_]+)/g), match => match[1] || match[2]))];
    const linked = ['secondary','value_secondary'].includes(key) && sources.length === 1;
    target[key] = linked ? { text: "", entity: sources[0] } : "";
    if (!connection?.subscribeMessage) continue;
    const receive = value => {
      if ((linked ? target[key].text : target[key]) === value) return;
      target[key] = linked ? { text: value, entity: sources[0] } : value;
      update();
    };
    if (/\b(?:rounded|with_unit)\s*=\s*(?:true|True)\b/.test(field.template)) {
      // HA watches the sensor state. A registry edit alone must also refresh its rendered number.
      const ids = collectEntityIds({entity:field.entity, template:field.template});
      let previous, release;
      const sync = entries => {
        const precision = JSON.stringify(ids.map(id => entries?.[id]?.display_precision));
        if (previous === precision) return;
        previous = precision;
        release?.();
        release = acquire(connection, field, receive, precision);
      };
      sync(registry);
      roundedFields.push(sync);
      releases.push(() => release());
    } else releases.push(acquire(connection, field, receive));
  }
  return {
    config:rendered,
    refreshPrecision:roundedFields.length ? entries => roundedFields.forEach(sync => sync(entries)) : undefined,
    dispose() { for (const release of releases) release(); },
  };
}
