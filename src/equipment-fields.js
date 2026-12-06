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
  selected:['Sélection','Selected'], palette:['Palette','Palette'], lights:['Lumières','Lights'], scenes:['Scènes','Scenes'],
  pin:['Protection par code PIN','PIN protection'], reactions:['Réactions','Reactions'], links:['Destinations','Destinations'],
  addLink:['Ajouter une destination','Add destination'], newLink:['Nouvelle destination','New destination'],
};
const choice = (value,fr,en) => [value,fr,en];
const opt = (...values) => values.map(v=>Array.isArray(v)?choice(...v):choice(v,v,v));
export const equipmentChoices = {
  room_mode: opt(['classic','Classique','Classic'],['illustrated','Illustrée','Illustrated']),
  media_layout: opt(['classic','Classique','Classic'],['aligned','Aligné','Aligned'],['expanded','Étendu','Expanded']),
  mode: opt(['light','Lumière','Light'],['brightness','Luminosité','Brightness'],['scene','Scène','Scene'],['animation','Animation','Animation'],['popup','Groupe de lumières','Light group']),
  role: opt(['next','Prochain départ','Next start'],['history','Historique','History'],['empty','État du calendrier','Calendar status'],['weekdays','Jours de la semaine','Weekdays']),
};
export function equipmentFields(kind, config) {
  switch(kind) {
    case 'room': return ['room_mode','room_control_columns'];
    case 'panel':
      if (config.entity?.startsWith('media_player.')) return config.media_layout === 'aligned' ? ['media_layout','media_progress'] : ['media_layout'];
      return [['variant',opt(['classic','Classique','Classic'],['heading','Titre','Heading'],['strip','Bandeau','Strip'])],'information'];
    case 'header': return [['variant',opt(['page','Page','Page'],['section','Section','Section'])]];
    case 'navigation': return ['footer_width','footer_bottom_offset','mobile_margin'];
    case 'irrigation': return config.role === 'weekdays' ? ['role'] : ['role','calendar','stations','popup','logging_entity','logging_attribute'];
    case 'hue': return ['mode',...(config.mode === 'popup'? ['lights','scenes'] : config.mode === 'scene' ? ['palette','selected'] : [])];
    default:return [];
  }
}
