// Port of Signature Reactions 2.1.0. Configuration objects are immutable in Lovelace.
// A session survives a short route handoff; disconnected carriers never dispatch actions.
import { createReactionsSession } from "./reactions-session.js";

const links = new WeakMap();
const sessionsByConnection = new WeakMap();
const allowed = (users, id) =>
  !Array.isArray(users) || !users.length || users.includes(id);

function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map((key) => [key, canonical(value[key])]),
    );
  }
  return value;
}

function prepareRules(options, userId, admin) {
  const unique = new Map();
  for (const raw of Array.isArray(options.rules) ? options.rules : []) {
    if (!raw || raw.enabled === false || !allowed(raw.users, userId)) continue;
    // Bus access is administrative. Filter before inspecting its event name or payload.
    if (
      raw.trigger === "event" &&
      (!admin || typeof raw.event_type !== "string" || !raw.event_type.trim())
    )
      continue;
    if (
      !["event", "template", "idle"].includes(raw.trigger) ||
      !raw.action?.action
    )
      continue;
    if (
      raw.trigger === "template" &&
      (typeof raw.template !== "string" || !raw.template.trim())
    )
      continue;
    if (
      raw.trigger === "idle" &&
      !(Number(raw.seconds) > 0 && Number.isFinite(Number(raw.seconds)))
    )
      continue;
    const { id, name, users, enabled, ...rule } = raw;
    if (rule.return_mode === "previous") delete rule.return_action;
    if (rule.return_mode === "previous" || rule.return_action)
      delete rule.return_mode;
    const signature = JSON.stringify(canonical(rule));
    if (!unique.has(signature)) unique.set(signature, rule);
  }
  return unique;
}

function detach(host, immediate) {
  const link = links.get(host);
  if (!link) return;
  links.delete(host);
  link.session?.remove(link, immediate);
}

export function disposeReactions(host) {
  detach(host, false);
}

export function updateReactions(host, config, hass) {
  const options = config?.reactions;
  const user = hass?.user?.id;
  const admin = !!hass?.user?.is_admin;
  const connection = hass?.connection;
  if (
    !host.isConnected ||
    host.editMode ||
    host.preview ||
    !options ||
    options.enabled === false ||
    !user ||
    !connection ||
    !allowed(options.users, user)
  ) {
    detach(host, true);
    return;
  }
  const old = links.get(host);
  if (
    old &&
    old.connection === connection &&
    old.user === user &&
    old.admin === admin &&
    old.options === options
  ) {
    old.config = config;
    old.hass = hass;
    return;
  }
  const rules = prepareRules(options, user, admin);
  const signature = JSON.stringify([...rules.keys()]);
  if (
    old &&
    old.connection === connection &&
    old.user === user &&
    old.admin === admin &&
    old.signature === signature
  ) {
    Object.assign(old, { config, options, hass });
    return;
  }
  detach(host, true);
  const link = {
    host,
    hass,
    config,
    options,
    user,
    admin,
    connection,
    signature,
  };
  links.set(host, link);
  if (!rules.size) return;
  let sessions = sessionsByConnection.get(connection);
  if (!sessions) sessionsByConnection.set(connection, (sessions = new Map()));
  const key = JSON.stringify([user, signature]);
  let session = sessions.get(key);
  if (!session) {
    const win = host.ownerDocument?.defaultView || window;
    session = createReactionsSession(
      connection,
      user,
      [...rules.values()],
      win,
      () => {
        if (sessions.get(key) === session) sessions.delete(key);
      },
    );
    sessions.set(key, session);
  }
  link.session = session;
  session.add(link);
  session.start(link);
}
