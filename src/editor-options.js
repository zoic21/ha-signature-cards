const field = (fr,en,selector={text:{}}) => ({fr,en,selector});
const toggle = (fr,en) => field(fr,en,{boolean:{}});
const number = (fr,en,min,max,step=1) => field(fr,en,{number:{mode:'box',...(min==null?{}:{min}),...(max==null?{}:{max}),step}});
const block = (fr,en) => field(fr,en,{object:{}});
const source = (fr,en) => field(fr,en,{entity:{}});
const template = (fr,en) => field(fr,en,{text:{multiline:true}});
const select = (fr,en,options) => ({fr,en,options});
export const actionFields = ['tap_action','hold_action','double_tap_action'];
export const options = {
  show_name:toggle('Afficher le nom','Show name'),
  show_icon:toggle('Afficher l’icône','Show icon'),
  show_background:toggle('Afficher le fond','Show background'),
  hover:toggle('Effet au survol','Hover effect'),
  state:template('Valeur personnalisée ou Jinja','Custom value or Jinja'),
  numeric_only:toggle('Afficher un tiret si la valeur est indisponible','Use a dash for unavailable readings'),
  state_styles:block('Apparence par état','Appearance by state'),
  icon_color:field('Couleur de l’icône','Icon color'),
  background:field('Couleur du fond','Background color'),
  border_color:field('Couleur de bordure','Border color'),
  icon_opacity:number('Opacité de l’icône','Icon opacity',0,1,.05),
  dim_unavailable_icon:toggle('Atténuer l’icône si l’entité est indisponible','Dim icon when entity is unavailable'),
  opacity:number('Opacité','Opacity',0,1,.05),
  color_background:toggle('Teinter le fond','Tint the background'),
  multiline:toggle('Texte sur plusieurs lignes','Wrap text'),
  compact_header:toggle('En-tête compact','Compact header'),
  icon_position:select('Position de l’icône','Icon position',[
    ['top_left','En haut à gauche','Top left'],['bottom_right','En bas à droite','Bottom right']]),
  value_alignment:select('Alignement de la valeur','Value alignment',[
    ['left','À gauche','Left'],['right','À droite','Right']]),
  secondary_bold:toggle('Autoriser le gras dans le texte secondaire','Allow bold secondary text'),
  name_lines:number('Lignes du nom','Name lines',1,2),
  flat_button_padding:number('Marge des commandes sans fond (px)','Flat control padding (px)',0,8),
  layout:field('Disposition','Layout'),
  sections_position:select('Position des sections','Section position',[
    ['below','Sous la jauge','Below the gauge'],['side','À côté de la jauge','Beside the gauge']]),
  collapsible:toggle('Section repliable','Collapsible section'),
  subtitle:template('Libellé secondaire','Subtitle'),
  value_secondary_text:template('Texte sous la valeur','Text below the value'),
  subtitle_position:select('Position du libellé secondaire','Subtitle position',[
    ['below','En dessous','Below'],['inline','Sur la même ligne','Inline']]),
  presence_indicators:toggle('Afficher les avatars et leur point de présence','Show avatars and presence indicators'),
  commands_only:toggle('Afficher uniquement les commandes','Show commands only'),
  sub_button_columns:number('Colonnes de commandes','Control columns',1,12),
  sub_button_layout:select('Disposition des boutons','Button layout',[
    ['inline','En ligne','Inline'],['below','Sous la valeur','Below'],['responsive','Sous la valeur sur petit écran','Below on narrow screens']]),
  control_layout:select('Disposition des commandes intégrées','Built-in control layout',[
    ['inline','En ligne','Inline'],['stacked','Sous le titre','Below the title']]),
  sub_buttons_position:select('Ordre des commandes','Control order',[
    ['start','Avant les commandes intégrées','Before built-in controls'],['end','Après les commandes intégrées','After built-in controls']]),
  art_align:select('Cadrage de l’illustration','Artwork alignment',[['default','Par défaut','Default'],['center','Centrée','Centered']]),
  card_only_action:toggle('Utiliser l’action de la carte entière','Use only the card action'),
  progress_max:number('Maximum de la progression','Progress maximum',0.01,null,'any'),
  icon_rgb:toggle('Reprendre la couleur de la lumière','Use the light color'),
  text_value_size:number('Taille de la valeur textuelle (px)','Text value size (px)',10,32),
  show_spool_color:toggle('Afficher la couleur de la bobine','Show spool color'),
  title:field('Titre','Title'), title_detail:field('Texte à côté du titre','Text next to title'),
  title_size:select('Taille du titre','Title size',[
    ['standard','Standard','Standard'],['large','Grand adaptatif','Large adaptive']]),
  light_entity:field('Lumière (facultative)','Light (optional)',{entity:{filter:[{domain:'light'}]}}),
  job_entity:source('Nom du fichier ou de la tâche','Print name or filename'),
  camera_entity:field('Caméra','Camera',{entity:{filter:[{domain:['camera','image']}]}}),
  stage_entity:source('Étape actuelle','Current stage'),
  start_time_entity:source('Heure de début','Start time'),
  filament_weight_entity:source('Poids de filament prévu','Planned filament weight'),
  progress_entity:source('Progression (%)','Progress (%)'),
  remaining_time_entity:source('Temps restant','Remaining time'),
  end_time_entity:source('Heure de fin estimée','Estimated end time'),
  elapsed_time_entity:source('Temps écoulé','Elapsed time'),
  nozzle_entity:source('Température de la buse','Nozzle temperature'),
  bed_entity:source('Température du plateau','Bed temperature'),
  chamber_entity:source('Température de l’enceinte','Chamber temperature'),
  nozzle_target_entity:source('Température cible de la buse','Nozzle target temperature'),
  bed_target_entity:source('Température cible du plateau','Bed target temperature'),
  chamber_target_entity:source('Température cible de l’enceinte','Chamber target temperature'),
  layer_entity:source('Couche en cours','Current layer'),
  total_layers_entity:source('Nombre total de couches','Total layers'),
  ams_humidity_entity:source('Humidité AMS','AMS humidity'),
  ams_tray_entities:field('Bobines dans l’ordre des emplacements','Spools in slot order',{entity:{multiple:true,filter:[{domain:'sensor'}]}}),
  pause_action:field('Mettre en pause','Pause',{ui_action:{}}),
  resume_action:field('Reprendre','Resume',{ui_action:{}}),
  stop_action:field('Arrêter','Stop',{ui_action:{}}),
  mode_entity:source('Entité indiquant le mode actif','Entity indicating the active mode'),
  order_entity:field('Dernier ordre (texte JSON, facultatif)','Last order (JSON text, optional)',{entity:{filter:[{domain:'input_text'}]}}),
  profiles_entity:field('Profils de chauffage (texte JSON)','Heating profiles (JSON text)',{entity:{filter:[{domain:'input_text'}]}}),
  schedule_entity:field('Planning (facultatif)','Schedule (optional)',{entity:{filter:[{domain:'schedule'}]}}),
  climate_entity:field('Thermostat (facultatif)','Thermostat (optional)',{entity:{filter:[{domain:'climate'}]}}),
  temperature_home:number('Confort','Comfort',null,null,'any'),
  temperature_idle:number('Éco','Eco',null,null,'any'),
  temperature_night:number('Nuit','Night',null,null,'any'),
  temperature_away:number('Absent','Away',null,null,'any'),
  temperature_humide:number('Humidité','Humidity',null,null,'any'),
  mode_state:template('État du mode calculé en Jinja (facultatif)','Mode state computed with Jinja (optional)'),
  climate_controls:toggle('Commandes de climatisation','Air conditioning controls'),
  muted:toggle('Masquer le fond du panneau','Hide panel background'),
  metric_icon:field('Icône de la valeur','Reading icon',{icon:{}}),
  value_tap_action:field('Appui sur la valeur','Value tap',{ui_action:{}}),
  header_buttons:select('Style des boutons','Button style',[['standard','Pastilles','Pills'],['tiles','Tuiles','Tiles']]),
  feedback_entity:source('Horodatage du retour visuel','Feedback timestamp'),
  feedback_seconds:number('Durée du retour visuel (s)','Feedback duration (s)',1),
  feedback_color:field('Couleur du retour visuel','Feedback color'),
  badge_start:template('Compteur à gauche','Badge at start'), badge_end:template('Compteur à droite','Badge at end'),
  badge_start_color:field('Couleur du compteur à gauche','Start badge color'), badge_end_color:field('Couleur du compteur à droite','End badge color'),
  group_name:field('Groupe de commandes','Control group'),
  width:number('Largeur (px)','Width (px)',1),
  active:template('État actif ou Jinja','Active state or Jinja'),
  disabled:template('Désactivation ou Jinja','Disabled state or Jinja'),
  selection_entity:source('Entité indiquant la scène active','Active scene entity'),
  selection_light:source('Lumière associée','Associated light'),
  light_reading:select('Valeur de la lumière','Light reading',[
    ['default','État de la lumière','Light state'],['brightness','Luminosité en %','Brightness percentage']]),
  enabled:toggle('Activer','Enabled'),
  range:block('Curseur','Slider'), fill:block('Remplissage proportionnel','Proportional fill'),
  color_thresholds:block('Seuils de couleur','Color thresholds'), icon_actions:block('Actions de l’icône','Icon actions'),
  hide:block('Commandes multimédias masquées','Hidden media controls'),
  min:number('Minimum','Minimum',null,null,'any'), max:number('Maximum','Maximum',null,null,'any'),
  step:number('Pas','Step',0.000001,null,'any'), unit:field('Unité','Unit'),
  label:field('Libellé accessible','Accessible label'), end_value:field('Libellé du dernier cran','Final step label'),
  dial:toggle('Cadran à couleur progressive','Dial with progressive shading'),
  graduated:toggle('Réglette graduée','Graduated ruler'),
  reference_entity:source('Entité de référence','Reference entity'), value:number('Valeur','Value',null,null,'any'),
  show_percentage:toggle('Pourcentage sous le nom si la ligne est libre','Show percentage if the secondary line is free'),
  min_percentage:number('Pourcentage minimum (%)','Minimum percentage (%)',0,null,'any'),
  empty_color:field('Couleur si valeur ≤ 0 ou indisponible','Color when value is ≤ 0 or unavailable'),
  threshold_mode:select('Rendu des seuils','Threshold mode',[['smooth','Progressif','Smooth'],['hard','Par paliers','Stepped'],['off','Désactivé','Disabled']]),
  threshold_background:toggle('Teinter le fond','Tint the background'),
};
const iconAppearance = ['show_icon','color','icon_color','icon_opacity','dim_unavailable_icon'];
const valueAppearance = ['show_name','show_state','state','image_url','hover'];
const numeric = ['attribute','color_thresholds'];
const secondary = ['secondary_entity','secondary_text'];

export function appearanceFields(kind, config) {
  switch (kind) {
    case 'compact':
      return [...valueAppearance,...iconAppearance,...numeric,...secondary,'icon_rgb','color_background',
        'name_lines','multiline','secondary_bold','text_value_size','show_spool_color',
        ...(config.compact_mode === 'value' ? ['value_secondary_entity','value_secondary_text'] : [])];
    case 'square': {
      const standard = config.auto_height === true && config.controls !== 'measure' && !config.illustration && !config.image;
      const cornerIcon = config.show_icon !== false && config.icon_position === 'bottom_right';
      return [...valueAppearance,...iconAppearance,'color_thresholds',...secondary,'art_align','card_only_action','progress_max','value_alignment',
        ...(standard && config.show_icon !== false ? ['icon_position'] : []),
        ...(standard && !cornerIcon ? ['compact_header'] : [])];
    }
    case 'thermostat':
    case 'cover':
    case 'humidifier':
      return ['color','icon_color'];
    case 'room':
      return ['image_url','border_color',...(!config.illustration && !config.image ? iconAppearance : ['color'])];
    case 'panel':
      if (config.entity?.startsWith('media_player.')) {
        return ['show_name','image_url','title','color','icon_color','icon_opacity','hover',...secondary,'hide'];
      }
      return ['show_name','show_state','state','image_url','hover','color','icon_color','icon_opacity',
        'color_thresholds','title',...(!['strip','room_header'].includes(config.variant) ? ['subtitle','subtitle_position'] : []),
        ...(config.variant !== 'strip' ? ['title_size'] : []),
        'title_detail','metric_icon','muted',...secondary];
    case 'header':
      return ['show_icon','color','icon_color','icon_opacity','header_buttons'];
    case 'hue':
      if (['scene','scene_grid'].includes(config.mode)) return [];
      if (config.mode === 'brightness') return ['color'];
      if (config.mode === 'animation') return ['show_state','show_icon','color','icon_color'];
      return ['show_state','color','icon_color'];
    default:
      return [];
  }
}
