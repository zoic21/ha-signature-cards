# Configurer les cartes Signature

Dans **Ajouter une carte**, choisissez **Signature Compact**, **Signature Carré** ou **Signature Activités**. Les exemples utilisent des entités fictives. Retrouvez les autres types dans le [guide des cartes](familles.md).

| Présentation | Usage | Encombrement proposé dans une vue Sections |
|---|---|---|
| `compact` | Ligne d’état, mesure, interrupteur ou consigne | 12 colonnes, 1 rangée. La ligne standard mesure 56 px et peut grandir si les commandes se replient. |
| `square` | Mesure principale avec légende, illustration et commandes facultatives | 6 colonnes, 2 rangées. Hauteur minimale de 120 px en mode standard. |
| `activities` | Plusieurs équipements avec une commande directe par activité | 12 colonnes, 1 rangée. Le carrousel occupe 52 px. |

À 220 px de large ou moins, une Compact avec commandes numériques, climatiques, de volet ou de média donne la priorité au nom et aux commandes. Si aucun sous-bouton ni badge n’est visible, l’illustration principale s’efface.

## Compact

Cette carte affiche la puissance d’une pompe. La jauge représente sa part de la puissance totale. Le pourcentage apparaît sous le nom dès que la part atteint 5 %. Un appui sur la petite valeur ouvre les détails du capteur et le commutateur commande la pompe.

```yaml
type: custom:signature-compact
entity: sensor.example_pump_power
name: Pompe
icon: mdi:water-pump
color: blue
compact_mode: value
value_style: button
fill:
  reference_entity: sensor.example_total_power
  show_percentage: true
  min_percentage: 5
  empty_color: grey
sub_buttons:
  - entity: switch.example_pump
    type: switch
```

| Réglage | Effet |
|---|---|
| `compact_mode: default` ou `value` | Place l’état sous le nom ou la valeur à droite. `name_lines: 2` autorise deux lignes pour le titre en mode valeur. |
| `compact_mode: metrics` | Place les sous-boutons de mesure dans un bandeau sous le titre, en deux colonnes par défaut. Le réglage `sub_button_columns` change le nombre de colonnes. Une action d’ouverture sur la tuile affiche un chevron. |
| `value_style` | Affiche la valeur en texte (par défaut), en pastille avec fond (`button`) ou sans fond (`button_flat`). |
| `icon_rgb: true` | Reprend la couleur de la lumière. Un contour automatique aide à distinguer les couleurs peu contrastées. |
| `show_spool_color: true` | Affiche la couleur de la bobine à côté du texte secondaire, d’après les attributs `color` et `empty` du capteur AMS. |
| `value_secondary` | En mode `value`, ajoute une ligne sous la mesure à droite. Accepte un texte, un modèle ou un bloc avec `entity` et éventuellement `text`. Avec une entité, un appui ouvre sa fiche. |
| `fill.max` ou `fill.reference_entity` | Borne fixe positive ou capteur de référence dans la même unité. La référence a priorité. Une valeur indisponible ou des unités différentes masquent la jauge. Les extrémités visuelles sont limitées à 0 et 100 %. |
| `fill.dial: true` | Remplace la barre par un cadran gradué autour de l’icône pour les mesures et interrupteurs. La part de la mesure dans le total détermine l’intensité du violet. Activez aussi `color_background: true` sur la carte pour nuancer le fond. Le réglage se trouve dans **Remplissage proportionnel**. |
| `fill.show_percentage` | Affiche le pourcentage arrondi sous le nom, y compris avec `show_state: false`. La valeur réelle peut dépasser 100 %. Un champ `secondary` explicite reste prioritaire. Désactivé par défaut. |
| `fill.min_percentage` | Seuil inclusif en pourcentage, appliqué avant l’arrondi. Par défaut, 0 affiche aussi les valeurs nulles. En dessous du seuil, seule la barre reste visible. |
| `fill.empty_color` | Couleur facultative de l’accent et de l’icône quand la mesure est négative, nulle ou indisponible. Une référence invalide masque le pourcentage et la jauge sans modifier la couleur d’une mesure positive. |
| Commandes par défaut | Sélectionne les commandes du domaine. Un interrupteur obtient une bascule, un `number` ou `input_number` un réglage −/+, un volet ses commandes de mouvement, un thermostat sa consigne simple, un lecteur ses commandes média et un sélecteur sa liste. Les commandes média et volets dépendent des capacités déclarées. |
| `controls: false` | Affiche l’équipement en lecture seule pour les commandes intégrées. Les actions de surface et les sous-boutons configurés restent disponibles. |
| `controls: humidity` | Affiche les boutons −/+ et le pourcentage cible d’un `humidifier`. Pour ajouter un interrupteur sur la même carte, configurez un sous-bouton `type: switch` et `sub_buttons_position: end`. |
| `sub_buttons` | Liste de sous-boutons avec `entity`, `name`, `icon`, `show_icon`, `show_name`, `show_state`, `attribute`, actions ou `visibility`. `type: switch` crée une bascule. `type: mode_badge` place l’initiale du mode sur l’icône principale visible. |
| `sub_buttons` | Placez les couleurs et les options directement dans l’entrée du sous-bouton. `flat_button_padding` règle le retrait des boutons sans fond. `sub_buttons_position: end` place le groupe après les commandes du domaine. |
| `sub_buttons[].subtitle_position: inline` | Pour un sous-bouton `type: select`, place le `subtitle` avant la valeur et le chevron, sur la même ligne. La position par défaut reste sous la valeur. |

Avec le cadran, un sous-bouton d’état sans fond, sans icône et sans groupe rejoint la ligne sous le nom. S’il mesure l’entité principale, il affiche la valeur et l’unité séparément. Les actions du sous-bouton sont conservées. Les sélecteurs et les interrupteurs restent à droite. La couleur d’un interrupteur continue d’indiquer son état, même si la puissance est nulle. Le seuil `min_percentage` masque uniquement le texte du pourcentage. Une référence nulle ou indisponible laisse la mesure visible sans graduations actives.

Les limites et le pas d’une commande numérique proviennent de l’entité. Après un changement, le contrôle attend la nouvelle valeur ou cinq secondes avant d’accepter un nouvel ajustement. Les réglages de température à deux consignes et l’inclinaison des lames ne disposent pas de commandes dédiées dans cette version. Vous pouvez les ouvrir via `more-info` lorsque l’intégration les expose.

## Square

Cette tuile présente une température et permet d’ouvrir les détails du capteur d’humidité en touchant sa légende. `image` accepte une URL ou un chemin `/local/…` correspondant à votre dossier `www` dans Home Assistant.

```yaml
type: custom:signature-square
entity: sensor.example_temperature
name: Intérieur
image: /local/illustrations/house.webp
secondary:
  entity: sensor.example_humidity
```

La valeur utilise le format local de Home Assistant, avec une unité distincte. `attribute` lit un attribut de l’entité principale et `unit` permet de préciser l’unité affichée. `show_icon: true` conserve une icône à côté du nom avec une illustration. `auto_height: true` adapte la hauteur au contenu. `center_value_without_secondary: true` centre davantage la valeur sur une tuile standard dépourvue d’illustration et de secondaire.

Dans **Apparence**, **Alignement de la valeur** permet d’aligner la valeur et son unité à droite avec `value_alignment: right`. L’alignement par défaut est à gauche.

**En-tête compact** (`compact_header: true`) utilise une icône plus petite et laisse les noms longs revenir à la ligne. Ce réglage s’applique aux tuiles standard en hauteur automatique, sans illustration. Sur une tuile étroite, la valeur et l’unité adaptent leur taille. L’unité peut passer sur la ligne suivante pour laisser la valeur lisible.

**Position de l’icône** permet de choisir **En bas à droite** (`icon_position: bottom_right`) sur les mêmes tuiles. Le nom occupe la première ligne et l’icône partage la seconde avec la valeur. Avec l’alignement à gauche, la valeur et l’unité commencent au bord gauche. Sur une tuile très étroite, l’unité peut passer sous le chiffre.

```yaml
type: custom:signature-square
entity: sensor.example_temperature
name: Température
icon: mdi:thermometer
auto_height: true
compact_header: true
value_alignment: right
```

`sub_buttons` accepte une liste. Avec `controls: measure`, la première commande se place en haut à droite et la deuxième en bas à droite. Un seul sous-bouton `type: badge` sans texte, valeur ni attribut peut occuper le coin d’une tuile de hauteur fixe. Le type `switch` garde une commande de bascule. Ces boutons s’ajoutent au badge automatique d’Alert Manager.

### Couleurs et illustrations

Les couleurs de palette, par exemple `green`, suivent le thème. `color`, `icon_color`, `color_background`, et `border_color` personnalisent Compact et Square. `dim_unavailable_icon: true` applique une opacité de 40 % à une icône dont l’entité est indisponible. Ce bloc remplace la couleur manuelle de l’icône selon la mesure et laisse le fond transparent.

```yaml
color_thresholds:
  background: false
  values:
    - { value: 15, color: '#2196f3' }
    - { value: 21, color: '#4caf50' }
    - { value: 28, color: '#ff9800' }
```

Les seuils sont actifs dès que des valeurs sont définies. L’éditeur propose un seul choix de rendu. Le mode progressif interpole les canaux RVB par défaut, le mode désactivé conserve les valeurs avec `enabled: false`, et `transition: hard` utilise des paliers selon la convention de Bubble, où la couleur du seuil supérieur s’applique une fois ce seuil strictement dépassé. `entity` et `attribute` dans `color_thresholds` changent la source de mesure. Les points acceptent `#RGB`, `#RRGGBB` et `rgb(…)`. Une lecture inconnue donne une icône de couleur neutre. Retirez `background: false` pour obtenir le fond teinté à 16 %.

Pour choisir une case d’une planche contenant plusieurs images, utilisez `illustration`. L’index commence à 0 et parcourt les colonnes de gauche à droite, puis les lignes du haut vers le bas. L’exemple choisit la troisième case du fichier clair et la quatrième du fichier sombre.

```yaml
illustration:
  image: /local/illustrations/equipment.webp
  image_dark: /local/illustrations/equipment-dark.webp
  columns: 4
  rows: 2
  index: 2
  index_dark: 3
```

`image_light` permet une autre variante claire. Un index hors de la grille laisse la case vide. `media_artwork: true` dans `illustration` donne la priorité à la pochette `entity_picture` si elle est disponible. Sans illustration configurée, un appareil peut utiliser sa pochette ou son icône Home Assistant. Conservez vos images dans votre installation ou fournissez leur URL HTTP(S).

## Activités

Cet exemple regroupe la télévision, le lecteur et l’amplificateur. Chaque activité définit sa commande et sa visibilité au même endroit. Le téléviseur et l’amplificateur disparaissent lorsqu’ils sont éteints. Le lecteur apparaît pendant la lecture ou la pause, ce qui laisse la commande Reprendre accessible.

```yaml
type: custom:signature-activities
hide_empty: true
items:
  - entity: media_player.example_tv
    name: Télévision
    control: power
    visibility:
      - condition: state
        state_not: ['off', 'standby', 'unknown', 'unavailable']
  - entity: media_player.example_player
    name: Lecteur
    control: play_pause
    visibility:
      - condition: state
        state: ['playing', 'paused', 'buffering']
  - entity: media_player.example_receiver
    name: Amplificateur
    control: volume
    visibility:
      - condition: state
        state_not: ['off', 'standby', 'unknown', 'unavailable']
```

- `control: auto` choisit une commande d’après le domaine, la classe et les capacités de l’appareil. Les modes explicites sont `power`, `play_pause`, `volume` et `none`. Un mode forcé dont le service est indisponible apparaît désactivé.
- `secondary` remplace la deuxième ligne. Le lecteur affiche normalement son titre et la dernière position transmise par Home Assistant. Pour le volume, la source de l’amplificateur s’affiche si elle est connue. `secondary: false` masque cette ligne dans le carrousel. Le volume est envoyé au relâchement du curseur.
- `visibility` porte sur l’activité. Les règles `state` et `numeric_state` peuvent utiliser implicitement son entité. Les conditions locales comprennent les combinaisons `and`, `or`, `not`, l’utilisateur et les requêtes d’écran. Pour les autres types serveur du carrousel, le résultat dépend de la prise en charge de `subscribe_condition` par Home Assistant. Une condition sans résultat ne rend pas l’activité visible. Omettez `visibility` pour garder une commande d’allumage accessible quand l’appareil est éteint.
- `hide_empty: true` masque la carte lorsqu’aucune activité n’est visible, hors aperçu ou édition. Sinon, le message « Aucune activité » occupe la rangée.
- Le téléphone laisse entrevoir l’activité suivante. Sur un écran plus large, deux ou trois activités se partagent la rangée. Le défilement horizontal donne accès aux suivantes. Des flèches apparaissent en cas de débordement avec un pointeur précis. Le clavier permet de parcourir les commandes avec Tab, de les actionner avec Entrée ou Espace et de régler le curseur avec les flèches.

## Alert Manager

Les badges sont activés par défaut pour les règles personnalisées. La carte lit les lignes `attributes.alerts` des capteurs `sensor.alert_manager_main_active` et `sensor.alert_manager_main_pending`. Une alerte active a priorité sur une alerte en attente. À priorité égale, l’entité principale précède les autres entités configurées. Pour une même entité, l’identifiant d’alerte détermine l’ordre.

Le badge d’une tuile peut donc venir de son secondaire, d’un sous-bouton ou d’une entité explicitement nommée dans `target.entity_id` d’une action. Dans Activités, chaque équipement porte son propre badge. Une action ciblant une zone entière ou un appareil ne permet pas de déduire toutes ses entités. Ajoutez une entité à `alert_manager.entities` si vous souhaitez la suivre explicitement.

Le badge reprend par défaut l’icône et la couleur du [type d’alerte dans Alert Manager](https://github.com/zoic21/ha_alert_manager/blob/main/frontend-src/utils/constants.js). Une mise à jour disponible affiche `mdi:update` en bleu, une batterie faible affiche `mdi:battery-low` en ambre. Une alerte en attente garde l’horloge orange. Les réglages `icons` et `colors` remplacent ces valeurs indépendamment. Si vous activez `color_card`, la teinte suit aussi la couleur de l’alerte.

Pour surveiller les mises à jour d’une extension, ajoutez son entité de mise à jour à la carte.

```yaml
alert_manager:
  entities:
    update.example:
      packs:
        update_available: {}
```

L’exemple suivant personnalise les icônes et les couleurs pour toute la carte.

```yaml
alert_manager:
  ignore_pending: false
  color_card: false
  packs:
    battery: {}
  entities:
    sensor.example_auxiliary: {}
    sensor.example_temperature:
      exclude: [battery]
  colors:
    active: red
    pending: amber
  icons:
    active: mdi:alert-circle
    pending: mdi:clock-outline
```

| Réglage | Utilisation |
|---|---|
| `alert_manager: false` | Désactive le suivi pour cette carte. Sans intégration, la carte continue d’afficher et de commander ses entités. |
| `sensors.active`, `sensors.pending` | Permettent de pointer vers vos capteurs si leurs identifiants diffèrent des valeurs par défaut. |
| `show_badge`, `color_badge`, `color_card` | Affichent le badge, utilisent sa couleur d’état et teintent aussi la surface. Les valeurs par défaut sont respectivement `true`, `true`, `false`. |
| `ignore_pending: true` | Affiche uniquement les alertes actives. Les acquittements sont gérés dans Alert Manager. |
| `packs` | Active les packs par clé d’identifiant. `battery: {}` est un exemple. Utilisez l’identifiant fourni par votre intégration. |
| `entities.<entity_id>` | `{}` ajoute une entité, `exclude: true` l’exclut et `exclude: [identifiant]` écarte certaines règles ou certains packs pour cette entité. |
| `colors`, `icons`, `ignore_pending` | Peuvent être définis globalement, par pack, par entité ou par pack pour l’entité. La priorité va du pack propre à l’entité à l’entité, puis au pack global et à la carte. |

Le badge reflète les alertes effectivement publiées. Si `alerts_omitted` est positif, une entité absente de la liste peut avoir une alerte qui ne figure pas sur la tuile. Le survol d’un badge connu peut signaler une liste partielle. Pour consulter l’ensemble des alertes ou en acquitter une, ouvrez la carte dédiée d’Alert Manager.

## Apparence selon l’état d’une entité

Une carte ou un sous-bouton peut remplacer `icon`, `icon_color`, `color` ou `background` selon l’état exact d’une entité. Les propriétés habituelles donnent l’apparence de base. Pour une entité absente, la carte utilise l’état `unknown`.

```yaml
type: custom:signature-compact
entity: binary_sensor.fenetre
icon: mdi:help-circle-outline
icon_color: "#818181"
state_styles:
  states:
    "on":
      icon: mdi:window-open-variant
      icon_color: "#E1463E"
    "off":
      icon: mdi:window-closed-variant
      icon_color: "#36993B"
```

Par défaut, la règle suit l’entité de la carte ou du sous-bouton. Pour suivre un autre capteur, renseignez `state_styles.entity`. Le navigateur applique ces règles à chaque changement d’état. Les expressions Jinja restent disponibles pour les calculs, les attributs ou les conditions qui combinent plusieurs capteurs.

## Actions et textes dynamiques

`tap_action`, `hold_action` et `double_tap_action` acceptent les actions de tableau de bord Home Assistant. Un tap ouvre les détails par défaut. Un appui sur une commande agit sur cette commande. La valeur Square et la petite pastille de valeur Compact ouvrent les détails de l’entité principale. Un secondaire lié à une entité ouvre ses propres détails sur ces deux présentations. Une navigation vers une ancienne popup reste possible si la popup Bubble existe dans la vue.

```yaml
tap_action:
  action: more-info
hold_action:
  action: navigate
  navigation_path: '#equipment'
```

Pour les textes fixes, `secondary` accepte une chaîne. Pour une valeur liée, utilisez un identifiant d’entité ou un objet avec `entity`, `attribute`, `name`, `prefix` ou `suffix`. Une légende avec `secondary_bold: true` interprète les segments `**en gras**` sur les tuiles. Les champs de présentation peuvent aussi contenir un modèle Jinja rendu par le serveur. La variable `entity` désigne l’entité dans le contexte du champ. L’exemple affiche la température mesurée uniquement quand elle est connue.

```yaml
secondary: >-
  {% set reading = state_attr(entity, 'current_temperature') %}
  {{ ('Mesurée · ' ~ reading ~ ' °C') if reading is number else 'Mesure indisponible' }}
```

Les identifiants d’entité, les blocs d’actions, les paramètres d’Alert Manager et la visibilité ont leurs propres mécanismes. Les expressions JavaScript `${…}` Bubble et le CSS Bubble ne sont pas interprétés par Signature Cards.

## Migrer un tableau de bord Bubble

| Configuration actuelle | Équivalent Signature ou démarche |
|---|---|
| `modules: [signature_compact]` et options sous `signature_compact` | Choisir `custom:signature-compact`, remonter les options prises en charge au premier niveau, conserver `entity`, `name` et `icon`. |
| `modules: [signature_square]` et options sous `signature_square` | Choisir `custom:signature-square`, remonter les réglages et garder `illustration`, `secondary` et `color_thresholds` selon les formats ci-dessus. |
| `button_type`, `card_type`, `card_layout`, `button_action.tap_action` | Choisir le type de carte, régler les `controls` nécessaires et déplacer l’action de surface vers `tap_action`. Le dimensionnement global relève de `grid_options` dans une vue Sections. |
| `sub_button.main` et `sub_button.bottom` | Utiliser une liste `sub_buttons` avec une entrée par commande. Compact lit aussi la structure historique, mais l’affichage regroupe les commandes sur la ligne. Pour Square et l’éditeur, employer `sub_buttons`. |
| `signature_group` avec résumé et popup | Reprendre les équipements, leur ordre et leurs conditions dans `items`, puis choisir une commande directe par activité. Pour retrouver les panneaux détaillés, conserver la popup existante et son action de navigation. |
| Module d’accompagnement `alert_manager` | Retirer le module de présentation Bubble de la nouvelle carte. Transférer les réglages de badge utiles dans `alert_manager` ou conserver les valeurs par défaut. L’intégration Alert Manager fournit toujours les données. |
| Header, Room, Panel, Flow, Weather, Wind Rose et Navigation | Sélectionner la présentation correspondante dans les familles Tuiles, Structure, Météo ou Flux. |
| Hue | Choisir `custom:signature-hue` et sélectionner le mode d’éclairage. |
| PIN et Reactions | Ajouter `pin` ou `reactions` à la carte qui porte la commande ou la règle. Les portées et exemples figurent dans le [guide de migration 1.1](migration-1.1.md). |

Pour une migration progressive, ajoutez d’abord la carte Signature à côté de son équivalent Bubble. Comparez le même état, les actions secondaires, les conditions de visibilité et les badges, puis remplacez la carte sur votre vue habituelle. Les deux ressources peuvent coexister.
