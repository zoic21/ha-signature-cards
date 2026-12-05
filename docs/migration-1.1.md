# Migrer les modules Bubble vers Signature Cards 1.1

Une installation de **Signature Cards** fournit un seul type de carte, `custom:signature-card`. Dans l’éditeur, la famille sert à trouver une présentation. En YAML, `layout` choisit cette présentation, `preset` adapte une tuile à un équipement et les blocs `pin` et `reactions` s’appliquent à la carte qui les porte.

Les cartes Signature 1.0 en `layout: compact`, `square` ou `activities` gardent leur configuration. Les exemples et le réglage de leurs badges Alert Manager figurent dans le [guide des cartes de base](cartes.md). La mise à jour conserve aussi le raccourci historique sans `layout` pour une Compact. Les cartes Bubble existantes continuent à utiliser leur ressource et leurs modules jusqu’à ce que vous les remplaciez dans la vue.

## Correspondance des douze modules

| Module Bubble | Configuration Signature | Ce qu’il faut transférer ou vérifier |
|---|---|---|
| `signature_room` | `layout: room` | Choisir `room_mode: classic` ou `illustrated`. Reporter l’illustration, `temperature_entity`, `humidity_entity` et la liste `sub_buttons`. Les anciens sous-boutons identifiés par `room-temperature` et `room-humidity` sont aussi reconnus. La pièce illustrée met en avant la température. |
| `signature_panel` | `layout: panel` | Reporter la mesure principale et jusqu’à deux mesures supplémentaires visibles dans `information`. Reprendre `variant: classic`, `heading` ou `strip`. Pour un lecteur, reprendre `entity`, `media_layout`, `media_progress` et ses commandes. Les statistiques journalières dépendent des variations enregistrées par Recorder. |
| `signature_header` | `layout: header` | Un ancien bouton de titre devient `variant: page` et un `separator` devient `variant: section`. Placer les pastilles dans `sub_buttons`. Conserver noms, icônes, actions et éventuels `sub_button_styles`. |
| `signature_navigation` | `layout: navigation` | Transférer les anciens `sub_button.bottom` vers `items`, dans le même ordre. Utiliser `path` ou une `tap_action` de navigation. Reprendre `footer_width`, `footer_bottom_offset`, `mobile_margin`, `blur` et `opacity` selon le besoin. La carte place elle-même la barre flottante. Elle sélectionne d’abord la vue exacte, puis le premier lien du même tableau de bord. |
| `signature_weather` | `layout: weather` | Renommer le choix d’affichage de l’ancien bloc en `presentation: ribbon`, `ranges` ou `summary`. Le défaut Signature est `strip`, bandeau compact avec horloge facultative. Pour conserver le défaut Bubble, indiquer explicitement `presentation: ribbon`. Reprendre `entity`, `forecast_type`, `count` et les sources `local` utilisées. |
| `signature_wind_rose` | `layout: wind_rose` | Conserver la direction dans `entity` ou `direction_entity`, et la vitesse facultative dans `speed_entity`. Reporter la période `hours` (1, 24 ou 168), l’orientation et le seuil de calme. Il faut un historique de direction pour tracer la rose. |
| `signature_flow` | `layout: flow` | Remonter `slots` et conserver les positions numérotées de 1 à 6, y compris les trous. Copier les entités, unités, échelles et actions de chaque position. Pour une valeur principale en Jinja, fournir `flow_entity` si la branche doit être animée par une mesure signée. |
| `signature_energy_balance` | `layout: energy_balance` | Remonter les listes `imports`, `solar`, `discharges`, `exports`, `charges`, ainsi que `segments`, `time_zone` et `unit`. Employer des compteurs d’énergie de même unité, avec des statistiques Recorder depuis minuit. Limite de 16 sources distinctes et un seul groupe par source. |
| `signature_hue` | `layout: compact` ou `panel`, `preset: hue` | Choisir le `mode` existant parmi `light`, `brightness`, `scene`, `animation` et `popup`. Reprendre les entités et les actions. Une scène personnalisée peut garder sa `palette` et son `status`. Le mode `popup` construit un contenu à partir de `lights` et `scenes`. |
| `signature_irrigation` | `layout: compact` ou `panel`, `preset: irrigation` | Reprendre `role: next`, `history`, `empty` ou `weekdays`. Pour les vues calendrier, transférer `calendar`, `stations`, et, pour l’historique, la source `logging_entity` et éventuellement `logging_attribute`. Garder `popup` pour limiter l’affichage au fragment correspondant. Les jours utilisent leurs sous-boutons et actions. |
| `signature_pin` | Bloc `pin` | Reporter le hachage et, le cas échéant, les utilisateurs et les numéros des commandes à protéger. L’alias historique `signature_pin` est également lu. |
| `signature_reactions` | Bloc `reactions` | Renommer le bloc et conserver `rules`, les filtres par compte, les temporisations et les actions. Placer la même configuration sur les vues qui doivent maintenir la réaction pendant une navigation. |

## Trois transformations de YAML

Les identifiants ci-dessous sont fictifs. L’éditeur ne convertit pas une carte Bubble existante. Créez la nouvelle carte à côté de l’ancienne sur une vue de test. Pour une barre flottante, affichez une seule variante à la fois sur la vue afin de pouvoir utiliser ses boutons.

**Prévisions météo.** L’ancien `layout` décrit le dessin des prévisions. Le nouveau `layout` choisit la carte, et `presentation` choisit le dessin.

**Avant**

```yaml
type: custom:bubble-card
card_type: button
button_type: state
entity: weather.maison
modules: [signature_weather]
signature_weather:
  layout: ribbon
  forecast_type: daily
  count: 6
```

**Après**

```yaml
type: custom:signature-card
layout: weather
entity: weather.maison
presentation: ribbon
forecast_type: daily
count: 6
```

**Navigation.** Le nom de chaque destination reste disponible aux lecteurs d’écran. Un chemin absolu pointe vers une vue du tableau de bord.

**Avant**

```yaml
type: custom:bubble-card
card_type: sub-buttons
footer_mode: true
footer_width: 420
modules: [signature_navigation]
sub_button:
  main: []
  bottom:
    - name: Maison
      icon: mdi:home
      show_name: false
      tap_action: {action: navigate, navigation_path: /lovelace/maison}
    - name: Étage
      icon: mdi:home-floor-1
      show_name: false
      tap_action: {action: navigate, navigation_path: /dashboard-etage/accueil}
```

**Après**

```yaml
type: custom:signature-card
layout: navigation
footer_width: 420
items:
  - {name: Maison, icon: 'mdi:home', path: /lovelace/maison}
  - {name: Étage, icon: 'mdi:home-floor-1', path: /dashboard-etage/accueil}
```

**Flux et popup existante.** Les positions 1 et 5 conservent leur emplacement et l’action Solaire ouvre la même popup. Les guillemets autour de `'#production-details'` sont indispensables en YAML.

**Avant**

```yaml
type: custom:bubble-card
card_type: button
button_type: state
entity: sensor.puissance_solaire
modules: [signature_flow]
signature_flow:
  slots:
    1:
      name: Solaire
      icon: mdi:white-balance-sunny
      primary: sensor.puissance_solaire
      tap_action: {action: navigate, navigation_path: '#production-details'}
    5: {name: Maison, primary: sensor.puissance_maison, icon: 'mdi:home-outline'}
```

**Après**

```yaml
type: custom:signature-card
layout: flow
slots:
  1:
    name: Solaire
    icon: mdi:white-balance-sunny
    primary: sensor.puissance_solaire
    tap_action: {action: navigate, navigation_path: '#production-details'}
  5: {name: Maison, primary: sensor.puissance_maison, icon: 'mdi:home-outline'}
```

### Garder les popups et le tableau de bord actuel

Une destination `#production-details` modifie le fragment de la vue. Pour retrouver le panneau existant, conservez Bubble Card et la carte Bubble `card_type: pop-up` portant ce même `hash` dans la vue. Le carrousel `activities` peut assurer les commandes rapides pendant que la popup présente les panneaux complets. Le préréglage Hue en mode `popup` affiche sa grille d’éclairage et de scènes dans le conteneur choisi. L’option `popup` d’Irrigation conditionne l’affichage de la carte au fragment courant. Ces deux réglages supposent que le conteneur voulu existe déjà si vous souhaitez une fenêtre superposée.

Les actions de surface autrefois sous `button_action` se placent dans `tap_action`, `hold_action` ou `double_tap_action` lorsque la présentation propose cette action. Les listes de commandes et les actions de position Flux gardent leur propre cible. Reprenez les illustrations et les options de style documentées. Les sélecteurs DOM, le CSS et les expressions JavaScript Bubble `${…}` dépendent du rendu Bubble. Pour les libellés dynamiques Signature, utilisez les champs compatibles Jinja. Conservez l’intégration Alert Manager pour les badges et sa carte dédiée pour le détail des alertes.

## Protéger une commande par PIN

Dans l’éditeur de la carte, activez la protection, choisissez sa portée, puis enregistrez votre propre code numérique. L’éditeur enregistre `code_hash`, l’empreinte SHA-256 en 64 chiffres hexadécimaux. Un ancien champ `code` numérique reste lisible. Dans une ancienne configuration manuelle, les guillemets préservent les zéros initiaux. À la modification des options PIN dans l’éditeur, le code en clair peut être remplacé par son empreinte.

| Réglage | Effet |
|---|---|
| `scope: card` ou portée omise | Demande le PIN pour chaque action protégée sur la carte, y compris une ouverture des détails. |
| `scope: sub_buttons` | Cible les commandes numérotées. `sub_buttons: [2]` cible la deuxième. Une liste vide ou absente vise toutes les commandes numérotées. La surface de la carte reste accessible. Vérifiez la numérotation après un réordonnancement. |
| `users` | Liste d’identifiants de comptes Home Assistant auxquels demander le code. Une liste vide ou absente couvre tous les comptes. Un même compte utilisé sur téléphone et tablette reçoit la même protection. |
| `enabled: false` | Désactive le contrôle sur cette carte. Avec une protection active et un hachage absent ou incorrectement configuré, la commande protégée reste bloquée. |

Exemple de migration d’un `signature_pin` existant. Le hachage public ci-dessous correspond à **0073**, uniquement pour reproduire l’exemple. Remplacez-le dans l’éditeur avant d’utiliser la carte sur votre tableau de bord.

```yaml
type: custom:signature-card
layout: header
name: Maison
sub_buttons:
  - entity: sensor.temperature_salon
    show_state: true
    tap_action: {action: more-info}
  - entity: input_boolean.mode_invites
    name: Invités
    show_name: true
    tap_action: {action: toggle}
pin:
  scope: sub_buttons
  sub_buttons: [2]
  code_hash: '48447a7c808cfe4565663c30d03ed17dd376b809e65a54de7eb95a6853fe23bb'
```

Une validation autorise la commande demandée une fois. Le clavier agit dans le navigateur, où le hachage de la configuration est accessible. Un utilisateur disposant des droits Home Assistant peut appeler le même service depuis une autre carte ou un autre client. Utilisez les droits du compte et les protections du dispositif pour contrôler l’accès réel. Un code requis par une alarme côté Home Assistant doit toujours être fourni à l’intégration concernée.

## Migrer les réactions du tableau de bord

Une réaction s’exécute dans le navigateur de l’utilisateur qui consulte la carte. Pour qu’une action puisse s’exécuter tablette éteinte ou tableau de bord fermé, créez une automatisation côté Home Assistant. Gardez une seule implémentation active de chaque règle pendant la comparaison avec Bubble pour éviter les doubles actions.

| Déclencheur | Quand il s’exécute |
|---|---|
| `template` | Home Assistant évalue le modèle Jinja avec la variable `user_id`. Par défaut, le premier résultat initialise l’état, puis un passage de faux à vrai déclenche l’action. `fire_on_load: true` autorise le déclenchement si le premier résultat est actif. `on_change: true` réagit à une nouvelle valeur texte ou numérique. |
| `event` | Un compte administrateur peut écouter `event_type` sur le bus HA et restreindre les événements avec `event_data`. Pour un compte non administrateur, la règle événement est ignorée avant l’abonnement. |
| `idle` | `seconds` indique le temps d’inactivité dans ce navigateur. Une nouvelle interaction réarme la détection. |

Les filtres `users` de la carte (sous `reactions`) et de chaque règle se cumulent. `enabled: false` peut désactiver le bloc ou une règle. La carte ignore les règles en aperçu et en édition. Un jeu de règles identique est partagé sur la même connexion et pour le même compte. Lors d’un changement de vue, une carte équivalente dispose de 20 secondes pour reprendre la session. Pendant l’absence de carte active, aucune nouvelle action n’est envoyée. Une déconnexion suspend le traitement, et la première valeur du modèle après reconnexion sert à resynchroniser son état.

Exemple à placer sur l’en-tête du tableau de bord. Au prochain passage à l’état ouvert, la tablette affiche la vue Entrée. La fermeture du portail ou l’expiration de la minute déclenche le retour. Pour maintenir ce retour, placez le même bloc `reactions` sur une carte de la vue Entrée. Remplacez l’identifiant fictif par l’ID du compte connecté sur la tablette.

```yaml
type: custom:signature-card
layout: header
name: Maison
reactions:
  users: [ID_COMPTE_TABLETTE]
  rules:
    - trigger: template
      template: "{{ is_state('binary_sensor.portail_ouvert', 'on') }}"
      action:
        action: navigate
        navigation_path: /lovelace/entree
      return_after: 60
      return_on_false: true
```

`delay` retarde l’action et `return_after` programme son retour, en secondes, dans la limite de 86 400. Pour une navigation, la destination de retour par défaut est l’adresse précédant la réaction, fragment compris. Si l’utilisateur quitte manuellement la destination attendue, le retour en attente s’annule. Pour effectuer une autre opération au retour, fournissez `return_action` au format d’une action Home Assistant. Une commande interrompue au clavier PIN ne programme aucun retour.
