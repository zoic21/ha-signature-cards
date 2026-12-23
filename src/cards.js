import {upgradeAppearance} from './appearance.js';

export const cards = {
  compact: ['Compact', 'Compact', 'État et commandes sur une ligne.', 'State and controls on one line.'],
  thermostat: ['Thermostat', 'Thermostat', 'Consigne graduée et température de la pièce.', 'Graduated setpoint and room temperature.'],
  schedule: ['Planning', 'Schedule', 'Semaine de chauffage et détail des créneaux par jour.', 'Weekly heating schedule with daily time slots.'],
  heating: ['Chauffage', 'Heating', 'Comparer et régler les consignes, plannings et profils par pièce.', 'Compare and edit setpoints, schedules and profiles by room.'],
  cover: ['Volet', 'Cover', 'Position graduée et commandes d’ouverture du volet.', 'Graduated position and cover controls.'],
  gauge: ['Jauge', 'Gauge', 'Mesure en lecture seule sur un cadran gradué.', 'Read-only measurement on a graduated dial.'],
  details: ['Détails', 'Details', 'Mesures et états en sections, avec des détails repliables.', 'Readings and states in sections, with collapsible details.'],
  humidifier: ['Humidificateur', 'Humidifier', 'Consigne graduée et lumière multicolore facultative.', 'Graduated humidity setpoint and optional multicolor light.'],
  printer: ['Imprimante 3D', '3D Printer', 'Caméra, progression, températures et filaments AMS.', 'Camera, progress, temperatures, and AMS filaments.'],
  square: ['Carré', 'Square', 'Tuile de grille pour une mesure ou un état.', 'Grid tile for a measurement or state.'],
  room: ['Pièce', 'Room', 'Mesures et commandes d’une pièce.', 'Room measurements and controls.'],
  panel: ['Panneau', 'Panel', 'Plusieurs mesures ou un lecteur multimédia.', 'Multiple readings or a media player.'],
  activities: ['Activités', 'Activities', 'Carrousel ou résumé des équipements actifs.', 'Carousel or summary of active devices.'],
  header: ['En-tête', 'Header', 'Titre de page ou de section avec raccourcis.', 'Page or section title with shortcuts.'],
  navigation: ['Navigation', 'Navigation', 'Barre de navigation entre les vues.', 'Navigation bar between dashboard views.'],
  weather: ['Météo', 'Weather', 'Conditions et prévisions météo.', 'Current weather and forecasts.'],
  wind_rose: ['Rose des vents', 'Wind Rose', 'Historique des directions et vitesses du vent.', 'History of wind directions and speeds.'],
  flow: ['Flux', 'Flow', 'Schéma des flux instantanés.', 'Diagram of instantaneous flows.'],
  hue: ['Hue', 'Hue', 'Commandes de lumières, scènes et animations.', 'Light, scene and animation controls.'],
};

export const cardTag = kind => 'signature-' + kind.replaceAll('_', '-');
const kindsByType = new Map(Object.keys(cards).map(kind => ['custom:' + cardTag(kind), kind]));
export const cardKind = config => kindsByType.get(config?.type);
export const cardEntityDomains = {thermostat:'climate', schedule:'schedule', cover:'cover', humidifier:'humidifier', printer:'sensor'};

const entityId = id => typeof id === 'string' && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(id);

export const roomMeasurementClasses = {
  temperature_entity:'room-temperature',
  humidity_entity:'room-humidity',
};

export function normalizeCardConfig(config, kind) {
  config = upgradeAppearance(config, kind);
  if (kind !== 'room' || !Object.keys(roomMeasurementClasses).some(key => Object.hasOwn(config,key))) return config;
  // Older picker defaults stored the sources at the root. Keep configured button order and actions.
  const next = {...config, sub_buttons:[...(config.sub_buttons ?? [])]};
  for (const [key, css_class] of Object.entries(roomMeasurementClasses)) {
    if (entityId(config[key]) && !next.sub_buttons.some(b => String(b?.css_class ?? '').split(/\s+/).includes(css_class))) {
      next.sub_buttons.push({entity:config[key], css_class});
    }
    delete next[key];
  }
  return next;
}

export function stubConfig(kind, hass, entities = [], fallback = []) {
  const states = hass?.states ?? {};
  const ids = [...new Set([...entities, ...fallback, ...Object.keys(states)])].filter(entityId);
  const domain = name => ids.find(id => id.startsWith(name + '.'));
  const byClass = name => ids.find(id => states[id]?.attributes?.device_class === name);
  const withEntity = entity => entity ? {entity} : {};
  if (kind === 'printer') return withEntity(ids.find(id => id.startsWith('sensor.') && /_print_status$/.test(id)));
  if (cardEntityDomains[kind]) return withEntity(domain(cardEntityDomains[kind]));
  switch (kind) {
    case 'compact': return withEntity(entities.find(entityId) ?? domain('sensor') ?? ids[0]);
    case 'gauge': return withEntity(ids.find(id => {
      const reading = states[id]?.state;
      return typeof reading === 'string' && reading.trim() && Number.isFinite(Number(reading));
    }) ?? domain('sensor') ?? ids[0]);
    case 'details': {
      const entity = domain('sensor') ?? ids[0];
      return entity ? {sections:[{items:[{entity}]}]} : {};
    }
    case 'square':
    case 'panel': return withEntity(domain('sensor') ?? ids[0]);
    case 'room': {
      const sub_buttons = [];
      for (const measurement of ['temperature','humidity']) {
        const entity = byClass(measurement);
        if (entity) sub_buttons.push({entity, css_class:roomMeasurementClasses[measurement + '_entity']});
      }
      return {sub_buttons};
    }
    case 'heating': {
      const entity = domain('climate');
      return {items:entity ? [{entity}] : []};
    }
    case 'activities': {
      const entity = domain('media_player') ?? ids[0];
      return {items: entity ? [{entity}] : []};
    }
    case 'header': return {name: 'Section', variant:'section'};
    case 'navigation': {
      const path = globalThis.location?.pathname;
      return {items:[{name:hass?.language?.startsWith('fr') ? 'Accueil' : 'Home', icon:'mdi:home', tap_action:{action:'navigate',navigation_path: path && path !== '/' ? path : '/lovelace/0'}}]};
    }
    case 'weather': return withEntity(domain('weather'));
    case 'wind_rose': return withEntity(ids.find(id => id.startsWith('sensor.') && /wind.*(direction|bearing)|direction.*vent/.test(id)));
    case 'flow': {
      const power = byClass('power');
      return power ? {slots:{2:{primary:power}}} : {};
    }
    case 'hue': return withEntity(domain('light'));
  }
}

export function validSectionItem(item) {
  return item?.entity ? entityId(item.entity) : !!(item?.name && item.tap_action);
}

export function validateConfig(config, expectedKind = cardKind(config)) {
  const kind = cardKind(config);
  if (!kind || kind !== expectedKind) throw Error('Signature Cards: invalid card type.');
  if (config.entity && !entityId(config.entity)) throw Error('Signature Cards: invalid entity.');
  const domain = cardEntityDomains[kind];
  if (domain && config.entity && !config.entity.startsWith(domain + '.')) throw Error(`Signature Cards: a ${domain} entity is required.`);
  if (kind === 'heating') {
    const domains = {entity:'climate',schedule_entity:'schedule',profiles_entity:'input_text',
      order_entity:'input_text',automation_entity:'automation'};
    if (!Array.isArray(config.items) || config.items.some(item => !item?.entity ||
        Object.entries(domains).some(([field,prefix]) => item[field] != null &&
          (!entityId(item[field]) || !item[field].startsWith(prefix+'.'))) ||
        (item.profiles_entity && item.profiles_entity === item.order_entity))) {
      throw Error('Signature Cards: each heating room needs a climate entity and distinct, valid optional helpers.');
    }
  }
  if (kind === 'humidifier' && config.light_entity && (!entityId(config.light_entity) || !config.light_entity.startsWith('light.'))) {
    throw Error('Signature Cards: the optional light must be a light entity.');
  }
  if (kind === 'printer') {
    for (const [field,pattern] of [
      ['camera_entity',/^(camera|image)\.[a-z0-9_]+$/], ['light_entity',/^light\.[a-z0-9_]+$/],
    ]) {
      if (config[field] && !pattern.test(config[field])) throw Error(`Signature Cards: invalid printer ${field}.`);
    }
    if (config.ams_tray_entities != null && (!Array.isArray(config.ams_tray_entities) || !config.ams_tray_entities.every(entityId))) {
      throw Error('Signature Cards: AMS trays must be a list of entities.');
    }
  }
  if (['thermostat','cover','schedule'].includes(kind) && config.automation_entity && !entityId(config.automation_entity)) {
    throw Error('Signature Cards: invalid automation entity.');
  }
  if (['schedule','thermostat'].includes(kind) && config.profiles_entity &&
      (!entityId(config.profiles_entity) || !config.profiles_entity.startsWith('input_text.'))) {
    throw Error('Signature Cards: optional input_text profiles entity expected.');
  }
  if (['schedule','thermostat'].includes(kind) && config.order_entity &&
      (!entityId(config.order_entity) || !config.order_entity.startsWith('input_text.') || config.order_entity === config.profiles_entity)) {
    throw Error('Signature Cards: last order requires an input_text distinct from the profiles helper.');
  }
  if (kind === 'schedule' && config.climate_entity && (!entityId(config.climate_entity) || !config.climate_entity.startsWith('climate.'))) {
    throw Error('Signature Cards: optional climate entity expected.');
  }
  if (kind === 'thermostat') {
    if (config.schedule_entity && (!entityId(config.schedule_entity) || !config.schedule_entity.startsWith('schedule.'))) {
      throw Error('Signature Cards: optional schedule entity expected.');
    }
    if (config.mode_entity && !entityId(config.mode_entity)) throw Error('Signature Cards: invalid mode entity.');
    if (config.climate_controls != null && typeof config.climate_controls !== 'boolean') {
      throw Error('Signature Cards: climate controls must be a boolean.');
    }
    if (config.mode_buttons != null && (!Array.isArray(config.mode_buttons) || config.mode_buttons.some(button =>
      !button || typeof button !== 'object' || Array.isArray(button) || (button.name != null && typeof button.name !== 'string')))) {
      throw Error('Signature Cards: mode buttons must be a list of objects.');
    }
  }
  if (kind === 'gauge') {
    const {min = 0, max = 100, information, badge} = config;
    if (!Number.isFinite(min) || !Number.isFinite(max) || max <= min || !Number.isFinite(max - min)) {
      throw Error('Signature Cards: gauge bounds must be finite numbers, with the maximum greater than the minimum.');
    }
    if (information != null && (!Array.isArray(information) || information.length > 3
        || information.some(item => !entityId(item?.entity)))) {
      throw Error('Signature Cards: a gauge accepts up to three secondary readings with an entity.');
    }
    if (badge?.entity && !entityId(badge.entity)) throw Error('Signature Cards: invalid gauge badge entity.');
  }
  if (['gauge','details','printer'].includes(kind) && config.sections != null
      && (!Array.isArray(config.sections) || config.sections.some(section =>
        !Array.isArray(section?.items) || (section.collapsible && !section.name) || section.items.some(item => !validSectionItem(item))))) {
    throw Error('Signature Cards: sections require reading entities or named actions.');
  }
  if (config.range) {
    const {entity, min, max, step = 1, end_value} = config.range;
    if (!['compact','hue'].includes(kind) || !/^(?:input_text|input_number|number)\.[a-z0-9_]+$/.test(entity)
        || ![min,max,step].every(Number.isFinite) || step <= 0 || min >= max
        || (end_value != null && (!entity.startsWith('input_text.') || typeof end_value !== 'string'
          || !end_value.length || !Number.isInteger((max - min) / step))))
      throw Error('Signature Cards: invalid range control.');
  }
  if (kind === 'hue' && config.mode === 'scene_grid' && config.items != null &&
      (!Array.isArray(config.items) || config.items.some(item => !/^scene\.[a-z0-9_]+$/.test(item?.entity)))) {
    throw Error('Signature Cards: each Hue grid item needs a scene entity.');
  }
  if (kind === 'activities' && (!Array.isArray(config.items) || config.items.some(item => !entityId(item?.entity)))) {
    throw Error('Signature Cards: items must be a list of objects with an entity.');
  }
  if (kind === 'navigation' && config.items && !Array.isArray(config.items)) throw Error('Signature Cards: navigation items must be a list.');
}

export function gridOptions(kind, config = {}) {
  if (kind === 'square') {
    return {columns:6, rows:2, min_columns:3, min_rows:2};
  }
  if (['thermostat','cover'].includes(kind)) return {columns:6, rows:'auto', min_columns:4, min_rows:1};
  if (['gauge','details','printer'].includes(kind)) return {columns:12, rows:'auto', min_columns:4, min_rows:1};
  if (kind === 'room') return {columns:6, rows:'auto', min_columns:3, min_rows:1};
  if (kind === 'panel' && config.variant === 'room_header' && !config.entity?.startsWith('media_player.')) {
    return {columns:'full', rows:'auto', min_columns:3, min_rows:1};
  }
  const compact = kind === 'compact' && !(config.compact_mode === 'metrics' || config.commands_only || config.range || config.multiline || config.control_layout === 'stacked' || config.sub_button_layout === 'below'
    || (Array.isArray(config.sub_buttons) && config.sub_buttons.some(item => /^bottom-/.test(item?.group_name ?? ''))));
  const fixed = compact || kind === 'activities'
    || (kind === 'weather' && (config.presentation ?? 'strip') === 'strip');
  return {columns:12, rows:fixed ? 1 : 'auto', min_columns:kind === 'activities' ? 4 : 3, min_rows:1};
}
