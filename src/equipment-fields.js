// Fields specific to equipment and structure cards.
export const equipmentLabels = {
  path:['Destination (vue ou #popup)','Destination (view or #popup)'],
  variant:['Style','Style'], room_control_columns:['Colonnes de commandes','Control columns'],
  temperature_entity:['Température','Temperature'], humidity_entity:['Humidité','Humidity'], media_layout:['Lecteur média','Media layout'],
  information:['Informations','Readings'], media_progress:['Progression de lecture','Playback progress'],
  media_short_name:['Nom court sous 400 px','Short name below 400 px'],
  mode:['Mode éclairage','Light mode'], palette:['Palette','Palette'],
  pin:['Protection par code PIN','PIN protection'], reactions:['Réactions','Reactions'], links:['Destinations','Destinations'],
  scenes:['Scènes','Scenes'], addScene:['Ajouter une scène','Add a scene'], newScene:['Nouvelle scène','New scene'],
  brightness_style:['Style du curseur','Slider style'],
  show_power_switch:['Afficher l’interrupteur marche/arrêt','Show power switch'],
  addLink:['Ajouter une destination','Add destination'], newLink:['Nouvelle destination','New destination'],
};
const choice = (value,fr,en) => [value,fr,en];
const opt = (...values) => values.map(v=>Array.isArray(v)?choice(...v):choice(v,v,v));
export const equipmentChoices = {
  media_layout: opt(['classic','Classique','Classic'],['aligned','Aligné','Aligned'],['adaptive','Adaptatif','Adaptive'],
    ['tv','Télévision','Television'],['amplifier','Amplificateur','Amplifier'],['expanded','Étendu','Expanded']),
  brightness_style: opt(['solid','Barre pleine','Filled bar'],['graduated','Réglette graduée','Graduated ruler']),
  mode: opt(['light','Lumière','Light'],['brightness','Luminosité','Brightness'],['scene','Scène','Scene'],['scene_grid','Grille de scènes à pastilles','Scene swatch grid'],['animation','Animation','Animation']),
};
export function equipmentFields(kind, config) {
  switch(kind) {
    case 'room': return ['room_control_columns'];
    case 'panel':
      if (config.entity?.startsWith('media_player.')) {
        if (config.media_layout === 'amplifier') return ['media_layout','media_short_name'];
        return ['aligned','adaptive'].includes(config.media_layout) ? ['media_layout','media_progress'] : ['media_layout'];
      }
      return [['variant',opt(['classic','Classique','Classic'],['strip','Bandeau','Strip'],
        ['room_header','En-tête de pièce','Room header'])],'information'];
    case 'header': return [['variant',opt(['page','Page','Page'],['section','Section','Section'])]];
    case 'hue': {
      const fields = {
        light:['light_reading'], brightness:['brightness_style','show_power_switch'],
        scene:['palette','selection_entity','selection_light'], scene_grid:['selection_entity','selection_light'],
      };
      return ['mode', ...(fields[config.mode ?? 'light'] ?? [])];
    }
    default:return [];
  }
}
