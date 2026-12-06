# Choisir et configurer une carte Signature

Dans **Ajouter une carte**, choisissez la carte Signature voulue. En YAML, son champ `type` ouvre aussi l’éditeur correspondant.

Pour convertir une carte Signature 1.x, repérez son ancien `layout`. Si elle contient `preset: hue` ou `preset: irrigation`, utilisez la ligne du préréglage. Remplacez le champ `type` et retirez `layout` et `preset` de la carte. Gardez ses entités, actions, styles et variantes.

| Carte dans le sélecteur | Type YAML | Configuration 1.x |
| --- | --- | --- |
| Signature Compact | `custom:signature-compact` | `compact` ou absence de `layout` |
| Signature Carré | `custom:signature-square` | `square` |
| Signature Pièce | `custom:signature-room` | `room` |
| Signature Panneau | `custom:signature-panel` | `panel` |
| Signature Activités | `custom:signature-activities` | `activities` |
| Signature En-tête | `custom:signature-header` | `header` |
| Signature Navigation | `custom:signature-navigation` | `navigation` |
| Signature Météo | `custom:signature-weather` | `weather` |
| Signature Rose des vents | `custom:signature-wind-rose` | `wind_rose` |
| Signature Flux | `custom:signature-flow` | `flow` |
| Signature Bilan énergétique | `custom:signature-energy-balance` | `energy_balance` |
| Signature Historique journalier | `custom:signature-daily-history` | `daily_history` |
| Signature Hue | `custom:signature-hue` | `preset: hue` |
| Signature Arrosage | `custom:signature-irrigation` | `preset: irrigation` |

L’éditeur permet d’ajouter et d’ordonner les activités, les destinations de navigation et les sous-boutons. Pour ouvrir une vue ou une popup depuis un sous-bouton, donnez-lui un nom ou une icône et configurez son appui. L’entité est facultative. Pour modifier un ensemble avancé, comme une planche d’illustrations, ouvrez **Afficher l’éditeur de code** sur la même carte.

## Tuiles et équipements

### Compact

Choisissez `compact_mode: value` pour aligner la valeur à droite. En mode `default`, l’état apparaît sous le nom. Le réglage `controls: auto` adapte les commandes au domaine. Un interrupteur peut présenter une bascule et un `input_number` ses boutons − et +. `controls: none` masque les commandes intégrées.

```yaml
type: custom:signature-compact
compact_mode: value
entity: sensor.lab_humidity
name: Humidité
icon: mdi:water-percent
```

### Carré

Une tuile Carré présente une mesure, son unité et une ligne secondaire facultative. Dans **Apparence**, choisissez son **Entité secondaire**, ou renseignez **Texte secondaire personnalisé** pour afficher un libellé. `controls: measure` réserve les coins de droite aux deux premiers sous-boutons. `auto_height: true` laisse la hauteur suivre le contenu. Pour réutiliser une illustration, renseignez `image` ou donnez à `illustration` un fichier, un nombre de lignes et de colonnes et un index à partir de zéro. [Exemples d’illustrations et de seuils de couleur](cartes.md)

```yaml
type: custom:signature-square
entity: sensor.lab_temperature
name: Intérieur
icon: mdi:home-thermometer
secondary:
  entity: sensor.lab_humidity
```

### Pièce

La disposition `classic` présente la température, l’humidité et des sous-boutons. La disposition `illustrated` accorde la place principale à l’illustration et à la température. Si vous voulez mettre l’état de l’entité principale au premier plan, activez `show_state` et, pour l’agrandir, `room_state_as_value`. Ajustez `room_control_columns` de 1 à 6 pour répartir les commandes. Une rangée supplémentaire augmente la hauteur de la carte. Les champs `temperature_entity` et `humidity_entity` priment sur les anciens sous-boutons `room-temperature` et `room-humidity`. L’éditeur y affiche la source utilisée par une ancienne carte. Dans l’éditeur, les réglages de la mesure et son capteur sont réunis sous Température ou Humidité. Le paramètre historique `show_state: false` masque la valeur.

```yaml
type: custom:signature-room
name: Salon
icon: mdi:sofa
room_mode: classic
temperature_entity: sensor.lab_temperature
humidity_entity: sensor.lab_humidity
room_control_columns: 3
sub_buttons:
  - entity: light.qa_hue
    icon: mdi:lightbulb
    tap_action:
      action: toggle
```

### Panneau

Pour plusieurs mesures, configurez l’entité principale et jusqu’à deux entrées supplémentaires dans `information`. Chaque entrée accepte par exemple `entity`, `name`, `unit` ou `tap_action`. Appliquez `precision: 1` à la carte ou à une entrée pour limiter les décimales de l’état numérique de son entité. `primary_enabled: false` masque la mesure principale. `variant` accepte `classic`, `heading` pour ajouter un titre, ou `strip` pour un bandeau. Une mesure peut aussi lire les variations cumulées du jour via `statistics.statistic_ids` et soustraire des compteurs via `subtract_statistic_ids`. Utilisez des compteurs que Recorder suit dans une même unité.

Avec un `media_player`, choisissez `media_layout: classic`, `aligned` ou `expanded`. La disposition alignée peut ajouter la position et la durée transmises par l’appareil avec `media_progress: true`. La pochette suit `entity_picture` si la source en fournit une. Les commandes dépendent des capacités déclarées par le lecteur.

```yaml
type: custom:signature-panel
entity: media_player.lab_stream
name: Apple TV Salon
media_layout: aligned
media_progress: true
illustration:
  media_artwork: true
```

## Hue et Arrosage

Choisissez **Signature Hue** ou **Signature Arrosage**, puis sélectionnez le mode ou la vue dans l’éditeur.

| Carte | Mode ou rôle | Contenu |
| --- | --- | --- |
| Hue | `mode: light` | Tuile lumière avec son état et sa bascule |
| Hue | `mode: brightness` | Curseur de luminosité pour une entité `light` |
| Hue | `mode: scene` | Tuile d’activation de scène, avec palette et indication de sélection configurables |
| Hue | `mode: animation` | Ligne de commandes d’animation à relier aux actions de votre installation |
| Hue | `mode: popup` | Groupe de lumières et de scènes affiché dans la carte avec les listes `lights` et `scenes`. Peut aussi être placé dans une popup existante |
| Arrosage | `role: zone` | Tuile illustrée et popup intégrée pour les mesures, l’arrosage OpenSprinkler, le programme et l’historique |
| Arrosage | `role: next` | Date et heure du prochain démarrage de l’une des stations suivies |
| Arrosage | `role: history` | Historique des arrosages terminés, lorsque la journalisation est activée |
| Arrosage | `role: empty` | État du calendrier et motif d’absence d’historique |
| Arrosage | `role: weekdays` | Ligne de commandes pour les jours choisis, alimentée par vos sous-boutons |

```yaml
type: custom:signature-hue
mode: brightness
entity: light.qa_hue
name: Éclairage du salon
```

```yaml
type: custom:signature-irrigation
role: zone
name: Potager
tile_layout: square
entity: sensor.qa_soil_moisture
conductivity_entity: sensor.qa_soil_ec
illustration: /local/plants/potager.webp
calendar: calendar.qa_garden
stations:
  - Potager
logging_entity: switch.qa_opensprinkler
station_entity: switch.qa_station_enabled
running_entity: binary_sensor.qa_station_running
program_entity: switch.qa_program_enabled
duration_entity: number.qa_station_duration
offset_entity: number.qa_start_offset
start_mode_entity: select.qa_start_mode
restriction_entity: select.qa_restriction
weather_entity: switch.qa_weather
day_entities:
  - switch.qa_monday
  - switch.qa_tuesday
  - switch.qa_wednesday
  - switch.qa_thursday
  - switch.qa_friday
  - switch.qa_saturday
  - switch.qa_sunday
supplement_entity: input_boolean.qa_supplement
threshold_entity: input_number.qa_moisture_threshold
```

La tuile ouvre sa propre fenêtre. Renseignez `entity` pour l’humidité et ajoutez `conductivity_entity` quand un capteur EC est disponible. Les mesures proviennent de Recorder et les traits pointillés indiquent les démarrages du capteur binaire `running_entity`. Renseignez le commutateur de station OpenSprinkler dans `station_entity` pour les commandes 5, 20 et 30 minutes. Les autres entités pilotent le programme et le complément. Déclarez `day_entities` du lundi au dimanche, avec `null` pour un jour à omettre.

Le format `tile_layout: square` présente l’humidité en grand et le prochain arrosage en bas. Le popup affiche par défaut une barre par jour sur les 30 derniers jours terminés et la moyenne quotidienne, calculée sur la période entière, jours sans arrosage compris.

Pour l’arrosage, utilisez le nom d’événement du calendrier dans `stations`. Le rapprochement ignore la casse. Le rôle `next` lit les dates futures. Le rôle `history` lit les sept jours précédant le début du jour courant pour les arrosages d’au moins une minute. Il nécessite une `logging_entity` dont l’attribut `logging_enabled` indique que la journalisation est active. Vous pouvez choisir un autre attribut avec `logging_attribute`. Le rôle `empty` peut accompagner `history` pour expliquer l’absence de données. Le champ facultatif `popup: "#jardin"` limite les vues calendrier à l’ouverture de ce fragment dans l’URL. Omettez ce champ pour les garder visibles sur la page.

Dans un popup composé de plusieurs cartes, utilisez `role: history` avec `history_presentation: bars` pour retrouver le bilan quotidien, les durées et le détail des arrosages. La période initiale est de 30 jours terminés et le bloc affiche aussi les états vides et indisponibles. Avec `show_period_selector: false`, la période reste fixée à la valeur de `history_days`. Donnez la même valeur `history_days: 30` à la carte `role: next` du popup pour partager la lecture du calendrier. Renseignez `name` pour choisir le libellé et `station_entity` pour afficher l’état suspendu de la zone.

## Activités

Choisissez **Carrousel** ou **Résumé compact** (`presentation: chips`) selon l’espace disponible. Le résumé affiche les illustrations, un compteur de débordement et une action de surface.

Le carrousel occupe une seule ligne de **52 px**. Sur un écran tactile, faites glisser la rangée horizontalement. Avec un pointeur, les flèches permettent d’atteindre les éléments hors champ. La largeur de chaque tuile suit son contenu, dans la limite de la largeur du carrousel. Appuyer sur une tuile ouvre la fiche de son entité par défaut. On peut commander l’appareil depuis sa tuile même si aucune popup n’est installée.

```yaml
type: custom:signature-activities
hide_empty: true
items:
  - entity: media_player.lab_tv
    name: Télévision
    control: power
  - entity: media_player.lab_stream
    name: Apple TV Salon
    control: play_pause
    visibility:
      - condition: state
        state: [playing, paused]
  - entity: media_player.lab_amp
    name: Amplificateur
    control: volume
```

Laissez `control` en mode `auto` pour suivre les capacités de l’entité, ou choisissez `power`, `play_pause`, `volume` ou `none`. En mode explicite, une commande indisponible est désactivée. Les filtres `visibility` s’appliquent à chaque élément. Le formulaire de chaque activité propose les conditions de Home Assistant, des informations automatiques ou personnalisées, et un bouton indépendant de l’action au toucher de la tuile. Choisissez `control: action` avec `command.icon`, `command.name` et `command.tap_action` pour personnaliser ce bouton. La section Actions configure l’appui sur la tuile.

Chaque entrée d’`information` peut afficher une entité ou un attribut, avec un préfixe facultatif. Le format `time` affiche l’heure locale d’un capteur horodaté. Le champ `text` accepte un texte ou un modèle Jinja.

```yaml
  - entity: sensor.printer_state
    name: Imprimante
    information:
      - entity: sensor.print_progress
      - entity: sensor.print_finish
        format: time
        prefix: "Fin "
    tap_action:
      action: navigate
      navigation_path: /lovelace/printer
```

`hide_empty: true` libère la ligne lorsque tous les éléments sont masqués. Le carrousel et le bandeau météo compact occupent chacun 52 px. La variante météo avec un emplacement de message adapte sa hauteur sur les écrans étroits. La place restante dépend des marges du tableau de bord, de sa barre de navigation et de la taille de l’écran.

## Structure du dashboard

### En-tête

Utilisez `variant: page` pour le titre principal et ses commandes, ou `variant: section` pour un intertitre. Ajoutez vos états et raccourcis dans `sub_buttons`. Ils peuvent ouvrir une fiche entité, utiliser une action Home Assistant ou mener à un fragment de popup déjà configuré.

```yaml
type: custom:signature-header
variant: section
name: Confort
icon: mdi:home-thermometer
sub_buttons:
  - entity: sensor.lab_temperature
    show_state: true
```

### Barre de navigation

Ajoutez la barre aux vues où vous souhaitez la retrouver. Chaque destination de `items` a un `path` ou une `tap_action`. Un chemin absolu permet de souligner la vue courante. `footer_width`, `footer_bottom_offset` et `mobile_margin` ajustent la largeur et les marges en pixels. Dans **Destinations**, le sélecteur propose les vues de votre tableau de bord et accepte aussi une adresse saisie, comme `#activites`.

Une barre flottante visible réserve automatiquement la place nécessaire en bas de sa vue, y compris dans une disposition à plusieurs colonnes, pour laisser la dernière carte défiler au-dessus du menu.

```yaml
type: custom:signature-navigation
footer_width: 420
items:
  - name: Maison
    icon: mdi:home
    path: /signature-families/maison
  - name: Détails
    icon: mdi:view-dashboard
    path: /signature-families/signature
```

## Météo

### Prévisions

Choisissez une entité `weather` qui fournit les prévisions voulues. Le **Bandeau tablette** (`strip`) affiche l’heure, la date et trois prévisions par défaut sur 52 px. `show_clock: false` laisse toute la place aux prévisions. Pour reprendre les messages de la tablette, choisissez une **Entité du message** (`message_entity`). Avec cette option, jusqu’à 800 px de largeur, le bandeau place les températures sous le jour et adapte sa hauteur pour garder les trois emplacements visibles. Lorsqu’elle contient du texte, le bandeau l’affiche à côté de deux prévisions. Dès que le message est vide ou indisponible, le bandeau retrouve son nombre de prévisions habituel. Le **Ruban** (`ribbon`), les **Plages de température** (`ranges`) et la **Synthèse** (`summary`) permettent de sélectionner une prévision et de consulter son détail.

```yaml
type: custom:signature-weather
entity: weather.qa_forecast
presentation: strip
forecast_type: daily
count: 3
show_clock: true
```

`forecast_type` accepte `daily`, `hourly` et `twice_daily` selon les capacités de l’intégration. `count` va de 1 à 12. Dans les trois vues détaillées, `show_current` et `show_details` gèrent les zones complémentaires. Pour afficher les mesures de votre station, choisissez par exemple `sensor.lab_temperature` comme source locale de température et `sensor.lab_humidity` comme source d’humidité. Les sources `local` enrichissent les conditions actuelles. Les prévisions proviennent de l’entité météo.

### Rose des vents

La rose répartit le temps observé entre seize secteurs. Fournissez une direction enregistrée en degrés ou en points cardinaux, et éventuellement une entité de vitesse. Cette dernière permet de distinguer le calme et de détailler les vitesses. Utilisez `direction_offset` pour corriger l’orientation du capteur.

```yaml
type: custom:signature-wind-rose
name: Vent du jardin
entity: input_number.qa_direction
speed_entity: sensor.qa_wind_speed
hours: 24
show_period_buttons: true
```

Les périodes proposées sont 1 h, 24 h et 7 jours (`hours: 168`). Les données viennent de l’historique Home Assistant. Un capteur exclu de l’historique ou récemment créé peut laisser la période vide ou partielle.

## Flux et bilans

### Schéma de flux

Activez les emplacements souhaités dans l’éditeur, ou définissez-les sous `slots`. Les numéros 1, 2 et 3 correspondent à la colonne de gauche, du haut vers le bas. Les numéros 4, 5 et 6 suivent le même ordre à droite. Le centre relie les branches. Les branches 4 et 6 rejoignent la branche 5 lorsqu’elle est présente.

```yaml
type: custom:signature-flow
name: Énergie
deadband: 5
slots:
  "2":
    name: Réseau
    icon: mdi:transmission-tower
    primary: sensor.qa_power
  "5":
    name: Maison
    icon: mdi:home
    primary: sensor.qa_power
```

Cet exemple utilise la même puissance synthétique aux deux extrémités. Affectez les capteurs correspondant à vos points de mesure. Chaque position accepte une mesure `primary`, une valeur `secondary` et des actions. `flow_entity` peut fournir le sens de circulation indépendamment du texte affiché. `invert_flow` inverse le sens et `deadband` arrête les flèches autour de zéro. `height` règle la hauteur du schéma à trois rangées entre 280 et 600 px.

### Bilan journalier

Indiquez les **compteurs d’énergie cumulée** que Home Assistant suit dans Recorder. Renseignez seulement les groupes dont vous disposez. Tous les compteurs d’un bilan doivent utiliser la même unité. `unit` personnalise le libellé affiché.

```yaml
type: custom:signature-energy-balance
name: Consommation du jour
unit: kWh
imports: [sensor.qa_grid_energy]
solar: [sensor.qa_solar_energy]
```

L’exemple utilise les deux sources du tableau de bord de test. Pour une installation avec revente ou batterie, ajoutez les groupes correspondants, `exports`, `charges` et `discharges`. La carte lit les variations de cinq minutes depuis minuit dans le fuseau de l’installation. La consommation totale correspond aux imports, à la production et aux décharges, diminués des exports et des charges. La barre répartit le résultat entre réseau, solaire et batterie. Une statistique manquante, un total nul ou une configuration invalide donnent « — ». Le bilan accepte jusqu’à seize sources distinctes et une source ne peut compter dans deux groupes.

### Historique journalier

Indiquez un capteur cumulatif suivi par Recorder. Le tableau affiche la variation de chaque jour et permet de déplier les lignes supplémentaires. Le champ `popup` limite les requêtes à l’ouverture du fragment indiqué.

```yaml
type: custom:signature-daily-history
entity: sensor.compteur_eau
name: Consommation d’eau
days: 14
visible_rows: 5
value_label: Volume
unit: L
```

## Badges, PIN et réactions

- **Badges d’alerte.** L’option **Badge Alert Manager** indique une alerte active ou en attente sur l’entité concernée. Le carrousel peut ainsi signaler une alerte sur un équipement précis. Renseignez des capteurs personnalisés si vos sources diffèrent de `sensor.alert_manager_main_active` et `sensor.alert_manager_main_pending`. La carte dédiée d’Alert Manager permet de consulter et gérer les règles. [Paramètres et priorité des badges](cartes.md)
- **PIN.** Ouvrez **Protection par code PIN**, choisissez les actions protégées et les utilisateurs, puis définissez le code dans l’éditeur. Un sous-bouton est identifié par sa position initiale, à partir de 1. L’éditeur stocke l’empreinte du code. Le contrôle se fait sur ce tableau de bord. Les permissions des comptes et des services se configurent dans Home Assistant.
- **Réactions.** Une carte peut déclencher une action Home Assistant à partir d’un événement, d’un changement de modèle ou d’une période d’inactivité. Les règles s’appliquent aux utilisateurs choisis lorsque la carte est montée dans le navigateur, hors édition et aperçu. Les déclencheurs du bus d’événements nécessitent un compte administrateur. Pour une action qui doit s’exécuter pendant que le tableau de bord est fermé, créez une automatisation dans Home Assistant.

Retrouvez la correspondance avec les modules Bubble et les scénarios essayés dans le [guide de migration](migration-1.1.md) et le [rapport de validation 1.1](validation-1.1.md).
