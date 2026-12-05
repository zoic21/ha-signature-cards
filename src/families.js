export const families = {
  tiles: ['compact','square','room','panel'],
  activities: ['activities'],
  structure: ['header','navigation'],
  weather: ['weather','wind_rose'],
  flow: ['flow','energy_balance','daily_history'],
};

export const familyOf = layout => Object.keys(families).find(key => families[key].includes(layout)) ?? 'tiles';
export const layoutOf = config => config?.layout ?? 'compact';
export function rendererOf(config) {
  const layout = layoutOf(config);
  if (['compact','panel'].includes(layout) && ['hue','irrigation'].includes(config?.preset)) return config.preset;
  return layout;
}

const entityId = id => typeof id === 'string' && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(id);
export function validateConfig(config) {
  const layout = layoutOf(config);
  if (!config || !Object.values(families).some(list => list.includes(layout))) throw Error('Signature Cards: unknown layout.');
  if (config.preset && !['hue','irrigation'].includes(config.preset)) throw Error('Signature Cards: unknown equipment preset.');
  if (config.preset && !['compact','panel'].includes(layout)) throw Error('Signature Cards: equipment presets use compact or panel.');
  if (config.entity && !entityId(config.entity)) throw Error('Signature Cards: invalid entity.');
  if (config.styles != null && typeof config.styles !== 'string') throw Error('Signature Cards: styles must be CSS text.');
  if (config.range) {
    const {entity, min, max, step = 1, end_value} = config.range;
    if (layout !== 'compact' || !/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(entity)
        || ![min,max,step].every(Number.isFinite) || step <= 0 || min >= max
        || (end_value != null && (!entity.startsWith('input_text.') || typeof end_value !== 'string'
          || !end_value.length || !Number.isInteger((max - min) / step))))
      throw Error('Signature Cards: invalid range control.');
  }
  if (config.preset) return;
  if (['square','daily_history'].includes(layout) || (layout === 'compact' && config.state == null && !config.name && !config.commands_only)) {
    if (!entityId(config.entity)) throw Error('Signature Cards: choose an entity.');
  }
  if (layout === 'activities' && (!Array.isArray(config.items) || config.items.some(item => !entityId(item?.entity)))) {
    throw Error('Signature Cards: items must be a list of objects with an entity.');
  }
  if (layout === 'navigation' && config.items && !Array.isArray(config.items)) throw Error('Signature Cards: navigation items must be a list.');
}

export function gridOptions(config) {
  const kind = rendererOf(config);
  if (kind === 'square') return {columns:6, rows:2, min_columns:3, min_rows:2};
  if (kind === 'room') return {columns:6, rows:'auto', min_columns:3, min_rows:1};
  const compact = kind === 'compact' && !(config.commands_only || config.range || config.multiline
    || (config.layout === 'compact' && Array.isArray(config.sub_buttons) && config.sub_buttons.some(item => /^bottom-/.test(item?.group_name ?? ''))));
  const fixed = compact || ['activities','energy_balance'].includes(kind)
    || (kind === 'weather' && (config.presentation ?? 'strip') === 'strip');
  return {columns:12, rows:fixed ? 1 : 'auto', min_columns:kind === 'activities' ? 4 : 3, min_rows:1};
}
