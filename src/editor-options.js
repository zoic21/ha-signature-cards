const field = (fr,en,selector={text:{}}) => ({fr,en,selector});
const toggle = (fr,en) => field(fr,en,{boolean:{}});
const number = (fr,en,min,max,step=1) => field(fr,en,{number:{mode:'box',...(min==null?{}:{min}),...(max==null?{}:{max}),step}});
const block = (fr,en) => field(fr,en,{object:{}});
const source = (fr,en) => field(fr,en,{entity:{}});
const template = (fr,en) => field(fr,en,{text:{multiline:true}});
const select = (fr,en,options) => ({fr,en,options});
export const options = {
  show_name:toggle('Afficher le nom','Show name'),
  show_icon:toggle('Afficher l’icône','Show icon'),
  show_background:toggle('Afficher le fond','Show background'),
  hover:toggle('Effet au survol','Hover effect'),
  state:template('Valeur personnalisée ou Jinja','Custom value or Jinja'),
  precision:number('Décimales','Decimal places',0,6),
  fixed_precision:toggle('Garder les zéros après la virgule','Keep trailing zeros'),
  numeric_only:toggle('Afficher un tiret si la valeur est indisponible','Use a dash for unavailable readings'),
  icon_color:field('Couleur de l’icône','Icon color'),
  background:field('Couleur du fond','Background color'),
  border_color:field('Couleur de bordure','Border color'),
  icon_border_color:field('Couleur de bordure de l’icône','Icon border color'),
  icon_opacity:number('Opacité de l’icône','Icon opacity',0,1,.05),
  icon_opacity_unavailable:number('Opacité si indisponible','Unavailable opacity',0,1,.05),
  opacity:number('Opacité','Opacity',0,1,.05),
  color_background:toggle('Teinter le fond','Tint the background'),
  multiline:toggle('Texte sur plusieurs lignes','Wrap text'),
  secondary_bold:toggle('Autoriser le gras dans le texte secondaire','Allow bold secondary text'),
  value_background:toggle('Afficher le fond de la valeur','Show value background'),
  name_lines:number('Lignes du nom','Name lines',1,2),
  flat_button_padding:number('Marge des commandes sans fond (px)','Flat control padding (px)',0,8),
  subtitle:template('Libellé secondaire','Subtitle'),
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
  icon_rgb_outline:toggle('Contour pour les couleurs peu contrastées','Outline low-contrast colors'),
  text_value_size:number('Taille de la valeur textuelle (px)','Text value size (px)',10,32),
  secondary_swatch_attribute:field('Attribut de couleur du texte secondaire','Secondary color attribute'),
  secondary_swatch_empty_attribute:field('Attribut signalant l’absence de couleur','Attribute signaling that the color is absent'),
  secondary_prefix:field('Préfixe secondaire','Secondary prefix'), secondary_suffix:field('Suffixe secondaire','Secondary suffix'),
  title:field('Titre','Title'), title_detail:field('Texte à côté du titre','Text next to title'),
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
  column:number('Colonne','Column',1,6),
  active:template('État actif ou Jinja','Active state or Jinja'),
  disabled:template('Désactivation ou Jinja','Disabled state or Jinja'),
  selection_entity:source('Entité indiquant la scène active','Active scene entity'),
  selection_light:source('Lumière associée','Associated light'),
  selection_value:field('État attendu pour cette scène','Expected value for this scene'),
  light_reading:select('Valeur de la lumière','Light reading',[
    ['default','État de la lumière','Light state'],['brightness','Luminosité en %','Brightness percentage']]),
  enabled:toggle('Activer','Enabled'),
  range:block('Curseur','Slider'), fill:block('Remplissage proportionnel','Proportional fill'),
  color_thresholds:block('Seuils de couleur','Color thresholds'), icon_actions:block('Actions de l’icône','Icon actions'),
  illustration:block('Illustration avancée','Advanced artwork'), statistics:block('Statistiques','Statistics'),
  secondary_statistics:block('Statistiques secondaires','Secondary statistics'), hide:block('Commandes multimédias masquées','Hidden media controls'),
  alert_manager:block('Sources, style et exceptions des alertes','Alert sources, appearance and overrides'),
  min:number('Minimum','Minimum',null,null,'any'), max:number('Maximum','Maximum',null,null,'any'),
  step:number('Pas','Step',0.000001,null,'any'), unit:field('Unité','Unit'),
  label:field('Libellé accessible','Accessible label'), end_value:field('Libellé du dernier cran','Final step label'),
  reference_entity:source('Entité de référence','Reference entity'), value:number('Valeur','Value',null,null,'any'),
  transition:select('Transition','Transition',[['smooth','Progressive','Smooth'],['hard','Par paliers','Stepped']]),
  threshold_background:toggle('Teinter le fond','Tint the background'),
};
const appearance=['show_name','show_icon','show_state','state','image_url','color','icon_color','icon_opacity','icon_opacity_unavailable','hover'];
const numeric=['attribute','precision','color_thresholds'];
const secondary=['secondary_entity','secondary_attribute','secondary_text','secondary_prefix','secondary_suffix'];
export const fieldsFor = {
  compact:[...appearance,...numeric,...secondary,'icon_rgb','icon_rgb_outline','icon_border_color','border_color','color_background','name_lines','multiline','secondary_bold','value_background','text_value_size','secondary_swatch_attribute','secondary_swatch_empty_attribute'],
  square:[...appearance,...numeric,...secondary,'art_align','card_only_action','border_color','color_background','progress_max'],
  room:[...appearance,'border_color'],
  panel:[...appearance,...numeric,...secondary,'title','title_detail','metric_icon','muted','statistics','secondary_statistics','hide'],
  header:['show_icon','color','icon_color','icon_opacity','header_buttons'],
  hue:['show_name','show_icon','show_state','state','color','icon_color'],
};
