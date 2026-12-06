export const cards = {
  compact: ['Compact', 'Compact', 'État et commandes sur une ligne.', 'State and controls on one line.'],
  square: ['Carré', 'Square', 'Tuile de grille pour une mesure ou un état.', 'Grid tile for a measurement or state.'],
  room: ['Pièce', 'Room', 'Mesures et commandes d’une pièce.', 'Room measurements and controls.'],
  panel: ['Panneau', 'Panel', 'Plusieurs mesures ou un lecteur multimédia.', 'Multiple readings or a media player.'],
  activities: ['Activités', 'Activities', 'Carrousel ou résumé des équipements actifs.', 'Carousel or summary of active devices.'],
  header: ['En-tête', 'Header', 'Titre de page ou de section avec raccourcis.', 'Page or section title with shortcuts.'],
  navigation: ['Navigation', 'Navigation', 'Barre de navigation entre les vues.', 'Navigation bar between dashboard views.'],
  weather: ['Météo', 'Weather', 'Conditions et prévisions météo.', 'Current weather and forecasts.'],
  wind_rose: ['Rose des vents', 'Wind Rose', 'Historique des directions et vitesses du vent.', 'History of wind directions and speeds.'],
  flow: ['Flux', 'Flow', 'Schéma des flux instantanés.', 'Diagram of instantaneous flows.'],
  energy_balance: ['Bilan énergétique', 'Energy Balance', 'Répartition de la consommation du jour.', 'Breakdown of today’s energy consumption.'],
  daily_history: ['Historique journalier', 'Daily History', 'Variations quotidiennes d’un compteur.', 'Daily changes of a cumulative sensor.'],
  hue: ['Hue', 'Hue', 'Commandes de lumières, scènes et animations.', 'Light, scene and animation controls.'],
  irrigation: ['Arrosage', 'Irrigation', 'Programme et historique des arrosages.', 'Irrigation schedule and history.'],
};

export const cardTag = kind => 'signature-' + kind.replaceAll('_', '-');
const kindsByType = new Map(Object.keys(cards).map(kind => ['custom:' + cardTag(kind), kind]));
export const cardKind = config => kindsByType.get(config?.type);

const entityId = id => typeof id === 'string' && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(id);

export function stubConfig(kind, hass, entities = [], fallback = []) {
  const states = hass?.states ?? {};
  const ids = [...new Set([...entities, ...fallback, ...Object.keys(states)])].filter(entityId);
  const domain = name => ids.find(id => id.startsWith(name + '.'));
  const byClass = name => ids.find(id => states[id]?.attributes?.device_class === name);
  const withEntity = (entity, key = 'entity') => entity ? {[key]:entity} : {};
  const cumulative = id => id.startsWith('sensor.') && ['total', 'total_increasing'].includes(states[id]?.attributes?.state_class);
  switch (kind) {
    case 'compact': return withEntity(entities.find(entityId) ?? domain('sensor') ?? ids[0]);
    case 'square':
    case 'panel': return withEntity(domain('sensor') ?? ids[0]);
    case 'room': return {...withEntity(byClass('temperature'), 'temperature_entity'), ...withEntity(byClass('humidity'), 'humidity_entity')};
    case 'activities': {
      const entity = domain('media_player') ?? ids[0];
      return {items: entity ? [{entity}] : []};
    }
    case 'header': return {name: 'Section', variant:'section'};
    case 'navigation': {
      const path = globalThis.location?.pathname;
      return {items:[{name:hass?.language?.startsWith('fr') ? 'Accueil' : 'Home', icon:'mdi:home', path:path && path !== '/' ? path : '/lovelace/0'}]};
    }
    case 'weather': return withEntity(domain('weather'));
    case 'wind_rose': return withEntity(ids.find(id => id.startsWith('sensor.') && /wind.*(direction|bearing)|direction.*vent/.test(id)));
    case 'flow': {
      const power = byClass('power');
      return power ? {slots:{2:{primary:power}}} : {};
    }
    case 'energy_balance': {
      const energy = ids.find(id => cumulative(id) && states[id].attributes.device_class === 'energy');
      return energy ? {imports:[energy]} : {};
    }
    case 'daily_history': return withEntity(ids.find(cumulative));
    case 'hue': return withEntity(domain('light'));
    case 'irrigation': return {role:'zone', ...withEntity(byClass('moisture') ?? byClass('humidity')), ...withEntity(domain('calendar'), 'calendar')};
  }
}

export function validateConfig(config, expectedKind = cardKind(config)) {
  const kind = cardKind(config);
  if (!kind || kind !== expectedKind) throw Error('Signature Cards: invalid card type.');
  if (config.entity && !entityId(config.entity)) throw Error('Signature Cards: invalid entity.');
  if (config.styles != null && typeof config.styles !== 'string') throw Error('Signature Cards: styles must be CSS text.');
  if (config.range) {
    const {entity, min, max, step = 1, end_value} = config.range;
    if (!['compact','hue','irrigation'].includes(kind) || !/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(entity)
        || ![min,max,step].every(Number.isFinite) || step <= 0 || min >= max
        || (end_value != null && (!entity.startsWith('input_text.') || typeof end_value !== 'string'
          || !end_value.length || !Number.isInteger((max - min) / step))))
      throw Error('Signature Cards: invalid range control.');
  }
  if (kind === 'activities' && (!Array.isArray(config.items) || config.items.some(item => !entityId(item?.entity)))) {
    throw Error('Signature Cards: items must be a list of objects with an entity.');
  }
  if (kind === 'navigation' && config.items && !Array.isArray(config.items)) throw Error('Signature Cards: navigation items must be a list.');
  if (kind === 'irrigation' && config.role === 'zone' && config.day_entities != null
      && (!Array.isArray(config.day_entities) || config.day_entities.length > 7 || config.day_entities.some(id => id != null && !entityId(id)))) {
    throw Error('Signature Cards: day_entities must contain up to seven entity IDs in Monday–Sunday order.');
  }
}

export function gridOptions(kind, config = {}) {
  if (kind === 'square' || (kind === 'irrigation' && config.role === 'zone' && config.tile_layout === 'square')) {
    return {columns:6, rows:2, min_columns:3, min_rows:2};
  }
  if (kind === 'room') return {columns:6, rows:'auto', min_columns:3, min_rows:1};
  const compact = kind === 'compact' && !(config.commands_only || config.range || config.multiline
    || (Array.isArray(config.sub_buttons) && config.sub_buttons.some(item => /^bottom-/.test(item?.group_name ?? ''))));
  const fixed = compact || (kind === 'irrigation' && config.role === 'zone') || ['activities','energy_balance'].includes(kind)
    || (kind === 'weather' && (config.presentation ?? 'strip') === 'strip');
  return {columns:12, rows:fixed ? 1 : 'auto', min_columns:kind === 'activities' ? 4 : 3, min_rows:1};
}
