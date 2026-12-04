// Home Assistant dashboard conditions that can be resolved from the client snapshot.
function stateValues(hass, value) {
  const values = Array.isArray(value) ? value : [value];
  return values.flatMap(entry => {
    const linkedState = typeof entry === "string" && hass.states?.[entry];
    return linkedState ? [entry, linkedState.state] : [entry];
  });
}

function numeric(hass, value) {
  const raw = hass.states?.[value]?.state ?? value;
  if ((typeof raw !== "number" && typeof raw !== "string") || String(raw).trim() === "") return NaN;
  return Number(raw);
}

const localTypes = new Set(["state", "numeric_state", "and", "or", "not", "user", "screen", "location", "view_columns"]);
export function isServerCondition(rule) {
  return typeof rule?.condition === "string" &&
    (!localTypes.has(rule.condition) || (rule.condition === "numeric_state" && typeof rule.value_template === "string"));
}

// Lovelace uses "weekdays" and allows an implicit item entity. Core's condition
// endpoint accepts "weekday" and requires explicit entity_id for numeric rules.
export function serverCondition(rule, defaultEntity) {
  if (rule.condition === "time" && Array.isArray(rule.weekdays)) {
    const { weekdays, ...condition } = rule;
    if (weekdays.length) condition.weekday = weekdays;
    return condition;
  }
  if (rule.condition !== "numeric_state" || typeof rule.value_template !== "string") return rule;
  const { entity, entity_id, value_template, ...options } = rule;
  const ids = entity_id ?? entity ?? defaultEntity;
  const value = rule.attribute ? "state.attributes.get(" + JSON.stringify(rule.attribute) + ")" : "state.state";
  // Core supplies the state object. Existing Bubble templates can also read
  // "value" and "entity_id", including when the selected source is an attribute.
  const template = "{% set value = " + value + " %}{% set entity_id = state.entity_id %}" + value_template;
  const forEntity = id => ({ ...options, entity_id: id, value_template: template });
  return Array.isArray(ids) ? { condition: "or", conditions: ids.map(forEntity) } : forEntity(ids);
}

// undefined means unknown, and must stay unknown even under NOT.
function everyResult(results) {
  return results.includes(false) ? false : results.includes(undefined) ? undefined : true;
}

function someResult(results) {
  return results.includes(true) ? true : results.includes(undefined) ? undefined : false;
}

function evaluate(hass, rule, defaultEntity, remote) {
  if (!rule || typeof rule !== "object") return undefined;
  if (rule.enabled === false) return true;
  const type = rule.condition ?? "state";
  if (isServerCondition(rule)) return remote?.(rule);
  if (["and", "or", "not"].includes(type)) {
    if (!Array.isArray(rule.conditions)) return undefined;
    const values = rule.conditions.filter(child => child?.enabled !== false)
      .map(child => evaluate(hass, child, defaultEntity, remote));
    if (type === "and") return everyResult(values);
    const any = someResult(values);
    return type === "not" && any !== undefined ? !any : any;
  }
  // An item has no Lovelace view-column context. Bubble Group uses the same neutral result.
  if (type === "view_columns") return true;
  if (type === "user") return Array.isArray(rule.users) && rule.users.includes(hass.user?.id);
  if (type === "screen") return typeof rule.media_query === "string" && !!globalThis.matchMedia?.(rule.media_query).matches;
  if (type === "location") {
    const userId = hass.user?.id;
    const person = userId && Object.values(hass.states ?? {}).find(s =>
      s.entity_id?.startsWith("person.") && s.attributes?.user_id === userId);
    return !!person && Array.isArray(rule.locations) && rule.locations.includes(person.state);
  }
  const ids = rule.entity ?? rule.entity_id ?? defaultEntity;
  if (type === "state") {
    if (typeof ids !== "string") return undefined;
    const entity = hass.states?.[ids];
    const actual = entity && rule.attribute ? entity.attributes?.[rule.attribute] : entity?.state ?? "unavailable";
    if (rule.state == null && rule.state_not == null) return undefined;
    const matches = stateValues(hass, rule.state ?? rule.state_not)
      .some(target => actual != null && target != null && String(actual) === String(target));
    return rule.state != null ? matches : !matches;
  }
  if (type === "numeric_state") {
    if (rule.above == null && rule.below == null) return undefined;
    const below = rule.below == null ? Infinity : numeric(hass, rule.below);
    const above = rule.above == null ? -Infinity : numeric(hass, rule.above);
    return (Array.isArray(ids) ? ids : [ids]).some(id => {
      const entity = hass.states?.[id];
      const actual = numeric(hass, rule.attribute ? entity?.attributes?.[rule.attribute] : entity?.state);
      return Number.isFinite(actual) && actual > above && actual < below;
    });
  }
  return undefined;
}

export function matchesVisibility(hass, conditions, entityId, remote) {
  if (conditions == null) return true;
  return Array.isArray(conditions) && conditions.every(rule => evaluate(hass, rule, entityId, remote) === true);
}
