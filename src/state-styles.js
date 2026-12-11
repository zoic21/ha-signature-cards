// States select presentation only. Actions and entity bindings always come from the card.
const properties = new Set(['color','icon_color','background','icon']);

export function stateStyleRule(options, path, entity) {
  if (!options?.states || !entity && !options.entity) return null;
  const states = new Map();
  for (const [state, style] of Object.entries(options.states)) {
    if (!style || typeof style !== 'object') continue;
    const entries = Object.entries(style).filter(([key,value]) => properties.has(key) && typeof value === 'string');
    if (entries.length) states.set(state, Object.fromEntries(entries));
  }
  return states.size ? {entity:options.entity || entity, path, states} : null;
}

export function updateStateStyles(rules, hass) {
  let changed = false;
  for (const rule of rules) {
    const state = hass.states[rule.entity]?.state ?? 'unknown';
    const selected = rule.states.get(state);
    if (selected !== rule.selected) {
      rule.selected = selected;
      changed = true;
    }
  }
  return changed;
}

export function applyStateStyles(config, rules) {
  for (const {path,selected} of rules) {
    if (selected) Object.assign(path.reduce((node,key) => node[key], config), selected);
  }
}
