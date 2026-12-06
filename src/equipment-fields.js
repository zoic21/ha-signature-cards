// Fields specific to equipment and structure cards.
export const equipmentLabels = {
  path:['Destination (vue ou #popup)','Destination (view or #popup)'],
  variant:['Style','Style'], room_mode:['Disposition','Arrangement'], room_control_columns:['Colonnes de commandes','Control columns'],
  temperature_entity:['Température','Temperature'], humidity_entity:['Humidité','Humidity'], media_layout:['Lecteur média','Media layout'],
  information:['Informations','Readings'], media_progress:['Progression de lecture','Playback progress'],
  footer_width:['Largeur de la barre (px)','Bar width (px)'], footer_bottom_offset:['Marge inférieure (px)','Bottom offset (px)'],
  mobile_margin:['Marge mobile (px)','Mobile margin (px)'], mode:['Mode éclairage','Light mode'],
  role:['Vue arrosage','Irrigation view'], calendar:['Calendrier','Calendar'], stations:['Stations','Stations'], popup:['Popup associée','Linked popup'],
  logging_entity:['Entité de journalisation','Logging entity'], logging_attribute:['Attribut du journal','Logging attribute'],
  zone:['Sous-titre de la zone','Zone subtitle'],
  tile_layout:['Format de la tuile','Tile layout'],
  history_presentation:['Présentation de l’historique','History presentation'],
  history_days:['Période maximale du calendrier','Calendar window'],
  show_period_selector:['Afficher les choix de période du graphique','Show chart period choices'],
  conductivity_entity:['Conductivité du sol (EC)','Soil conductivity (EC)'],
  station_entity:['Interrupteur de la station OpenSprinkler','OpenSprinkler station switch'],
  running_entity:['Arrosage en cours','Watering in progress'],
  duration_entity:['Durée du programme','Program duration'],
  offset_entity:['Décalage du départ','Start offset'],
  start_mode_entity:['Type de départ','Start mode'],
  program_entity:['Activation du programme','Program enabled'],
  restriction_entity:['Restriction','Restriction'],
  day_entities:['Jours du programme (lun. à dim.)','Program days (Mon–Sun)'],
  weather_entity:['Adaptation à la météo','Weather adjustment'],
  supplement_entity:['Arrosage complémentaire','Supplemental watering'],
  threshold_entity:['Seuil d’humidité','Moisture threshold'],
  selected:['Sélection','Selected'], palette:['Palette','Palette'], lights:['Lumières','Lights'], scenes:['Scènes','Scenes'],
  pin:['Protection par code PIN','PIN protection'], reactions:['Réactions','Reactions'], links:['Destinations','Destinations'],
  addLink:['Ajouter une destination','Add destination'], newLink:['Nouvelle destination','New destination'],
};
const choice = (value,fr,en) => [value,fr,en];
const opt = (...values) => values.map(v=>Array.isArray(v)?choice(...v):choice(v,v,v));
export const equipmentChoices = {
  tile_layout: opt(['compact','Compact','Compact'],['square','Carré','Square']),
  history_presentation: opt(['table','Tableau','Table'],['bars','Barres quotidiennes','Daily bars']),
  history_days: opt(['7','7 jours','7 days'],['30','30 jours','30 days']),
  room_mode: opt(['classic','Classique','Classic'],['illustrated','Illustrée','Illustrated']),
  media_layout: opt(['classic','Classique','Classic'],['aligned','Aligné','Aligned'],['expanded','Étendu','Expanded']),
  mode: opt(['light','Lumière','Light'],['brightness','Luminosité','Brightness'],['scene','Scène','Scene'],['animation','Animation','Animation'],['popup','Groupe de lumières','Light group']),
  role: opt(['zone','Zone avec popup','Zone with dialog'],['next','Prochain départ','Next start'],['history','Historique','History'],['empty','État du calendrier','Calendar status'],['weekdays','Jours de la semaine','Weekdays']),
};
export const zoneFields = {
  zoneData: ['zone','conductivity_entity','calendar','stations','logging_entity','logging_attribute'],
  zoneSchedule: ['station_entity','running_entity','weather_entity','program_entity','duration_entity','offset_entity','start_mode_entity','restriction_entity','day_entities','supplement_entity','threshold_entity'],
};
export function equipmentFields(kind, config) {
  switch(kind) {
    case 'room': return ['room_mode','room_control_columns'];
    case 'panel':
      if (config.entity?.startsWith('media_player.')) return config.media_layout === 'aligned' ? ['media_layout','media_progress'] : ['media_layout'];
      return [['variant',opt(['classic','Classique','Classic'],['heading','Titre','Heading'],['strip','Bandeau','Strip'])],'information'];
    case 'header': return [['variant',opt(['page','Page','Page'],['section','Section','Section'])]];
    case 'navigation': return ['footer_width','footer_bottom_offset','mobile_margin'];
    case 'irrigation':
      if (['weekdays','zone'].includes(config.role)) return ['role'];
      return ['role','calendar','stations','popup','logging_entity','logging_attribute','history_days',
        ...(config.role === 'history' ? ['history_presentation',...(config.history_presentation === 'bars' ? ['show_period_selector'] : [])] : []),
        ...(!config.role || config.role === 'next' ? ['station_entity'] : [])];
    case 'hue': return ['mode',...(config.mode === 'popup'? ['lights','scenes'] : config.mode === 'scene' ? ['palette','selected'] : [])];
    default:return [];
  }
}
