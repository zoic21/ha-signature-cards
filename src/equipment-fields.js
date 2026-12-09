// Fields specific to equipment and structure cards.
export const equipmentLabels = {
  path:['Destination (vue ou #popup)','Destination (view or #popup)'],
  variant:['Style','Style'], room_control_columns:['Colonnes de commandes','Control columns'],
  temperature_entity:['Température','Temperature'], humidity_entity:['Humidité','Humidity'], media_layout:['Lecteur média','Media layout'],
  information:['Informations','Readings'], media_progress:['Progression de lecture','Playback progress'],
  mode:['Mode éclairage','Light mode'], palette:['Palette','Palette'],
  pin:['Protection par code PIN','PIN protection'], reactions:['Réactions','Reactions'], links:['Destinations','Destinations'],
  addLink:['Ajouter une destination','Add destination'], newLink:['Nouvelle destination','New destination'],
};
const choice = (value,fr,en) => [value,fr,en];
const opt = (...values) => values.map(v=>Array.isArray(v)?choice(...v):choice(v,v,v));
export const equipmentChoices = {
  media_layout: opt(['classic','Classique','Classic'],['aligned','Aligné','Aligned'],['expanded','Étendu','Expanded']),
  mode: opt(['light','Lumière','Light'],['brightness','Luminosité','Brightness'],['scene','Scène','Scene'],['animation','Animation','Animation']),
};
export function equipmentFields(kind, config) {
  switch(kind) {
    case 'room': return ['room_control_columns'];
    case 'panel':
      if (config.entity?.startsWith('media_player.')) return config.media_layout === 'aligned' ? ['media_layout','media_progress'] : ['media_layout'];
      return [['variant',opt(['classic','Classique','Classic'],['strip','Bandeau','Strip'],
        ['room_header','En-tête de pièce','Room header'])],'information'];
    case 'header': return [['variant',opt(['page','Page','Page'],['section','Section','Section'])]];
    case 'hue': return ['mode',...(config.mode === 'scene' ? ['palette','selection_entity','selection_light'] : config.mode === 'light' ? ['light_reading'] : [])];
    default:return [];
  }
}
