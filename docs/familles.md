# Choisir et configurer une carte Signature

Dans **Ajouter une carte**, choisissez la carte Signature voulue. En YAML, son champ `type` ouvre aussi l’éditeur correspondant.

Pour convertir une carte Signature 1.x, repérez son ancien `layout`. Si elle contient `preset: hue`, utilisez la ligne du préréglage. Remplacez le champ `type` et retirez `layout` et `preset` de la carte. Gardez ses entités, actions, styles et variantes.

| Carte dans le sélecteur | Type YAML | Configuration 1.x |
| --- | --- | --- |
| Signature Compact | `custom:signature-compact` | `compact` ou absence de `layout` |
| Signature Thermostat | `custom:signature-thermostat` | Ajout ultérieur |
| Signature Planning | `custom:signature-schedule` | Ajout ultérieur |
| Signature Chauffage | `custom:signature-heating` | Ajout ultérieur |
| Signature Volet | `custom:signature-cover` | Ajout ultérieur |
| Signature Humidificateur | `custom:signature-humidifier` | Ajout ultérieur |
| Signature Imprimante 3D | `custom:signature-printer` | Ajout ultérieur |
| Signature Carré | `custom:signature-square` | `square` |
| Signature Pièce | `custom:signature-room` | `room` |
| Signature Panneau | `custom:signature-panel` | `panel` |
| Signature Activités | `custom:signature-activities` | `activities` |
| Signature En-tête | `custom:signature-header` | `header` |
| Signature Navigation | `custom:signature-navigation` | `navigation` |
| Signature Météo | `custom:signature-weather` | `weather` |
| Signature Rose des vents | `custom:signature-wind-rose` | `wind_rose` |
| Signature Flux | `custom:signature-flow` | `flow` |
| Signature Hue | `custom:signature-hue` | `preset: hue` |

Les 18 éditeurs s’ouvrent sur **Contenu**. Touchez une activité, une destination, un sous-bouton, une mesure ou un emplacement de flux pour modifier ses réglages. **Apparence** regroupe les réglages visuels de la carte. Pour ouvrir une vue ou une popup depuis un sous-bouton, donnez-lui un nom ou une icône et configurez son appui. L’entité est facultative. Pour modifier un ensemble avancé, comme une planche d’illustrations, ouvrez **Afficher l’éditeur de code** sur la même carte.

## Tuiles et équipements

### Compact

Choisissez `compact_mode: value` pour aligner la valeur à droite. En mode `default`, l’état apparaît sous le nom. Le mode **Mesures** (`compact_mode: metrics`) ajoute un bandeau avec le libellé, la valeur et l’unité de chaque sous-bouton lié à un capteur. Par défaut, la carte adapte les commandes au domaine. Un interrupteur peut présenter une bascule et un `input_number` ses boutons − et +. `controls: false` masque les commandes intégrées.

```yaml
type: custom:signature-compact
compact_mode: value
entity: sensor.lab_humidity
name: Humidité
icon: mdi:water-percent
```

### Chauffage

Ajoutez **Signature Chauffage** pour comparer les pièces. Dans **Contenu**, ajoutez une pièce par thermostat. Le thermostat suffit pour afficher la température mesurée, la consigne et l’état de chauffe communiqué par l’appareil.

```yaml
type: custom:signature-heating
name: Chauffage
items:
  - entity: climate.lab_lounge
    name: Salon
    icon: mdi:sofa-outline
    schedule_entity: schedule.lab_lounge
    profiles_entity: input_text.lab_lounge_profiles
    order_entity: input_text.lab_lounge_order
    automation_entity: automation.lab_lounge
    resume_action:
      action: perform-action
      perform_action: script.lab_lounge_resume
  - entity: climate.lab_office
    name: Bureau
```

- **Consignes** affiche les valeurs réelles du thermostat. Dans la colonne **Mesure**, l’humidité relative apparaît en petit sous la température quand le thermostat fournit `current_humidity`. Touchez la ligne d’une pièce, y compris sa mini-frise, pour ouvrir la fiche native du thermostat dans Home Assistant. Vous pouvez y régler la consigne selon vos droits. En mode manuel, le bouton **Reprendre Auto** apparaît sous la ligne si vous avez configuré `resume_action`. Seul ce bouton déclenche cette action.
- **Plannings** compare les pièces pour un jour donné ou affiche la semaine d’une seule pièce. Chaque ouverture de l’onglet relit les plannings en conservant le jour et la pièce sélectionnés. Si une lecture échoue, **Réessayer** recharge uniquement les plannings manquants. Touchez une plage colorée pour modifier directement ses horaires ou son profil si vous en avez les droits. Le nom de la pièce, le jour ou le chevron ouvre la liste des créneaux de la journée.
- **Profils** compare les températures par pièce. Les en-têtes reprennent les icônes de l’éditeur et les températures suivent la couleur du profil. La feuille distingue **Éco** du parasol de **Vacances**. La colonne **Avance** reste grise et indique le délai d’anticipation du retour en heures. Sur téléphone, sélectionnez la colonne à comparer. Ouvrez la ligne pour modifier les profils de la pièce avec le même éditeur que sur **Signature Planning**. Tout utilisateur autorisé à modifier l’assistant Texte `profiles_entity` de la pièce peut enregistrer les profils en °C, même si le planning est en lecture seule ou indisponible. Les réglages de secours `temperature_*` sont ceux du planning individuel.
- **Historique** compare les cycles de chauffe des pièces sur les **6 dernières heures**, les **24 dernières heures** (par défaut) ou les **7 derniers jours**. Touchez une pièce pour afficher la température mesurée, la consigne en pointillés et les périodes de chauffe. L’humidité est visible par défaut en bleu clair, sur une échelle en pourcentage à droite, lorsque le thermostat la fournit. Touchez les libellés pour masquer ou réafficher les courbes. La flèche de retour et le sélecteur de pièce conservent la période choisie.

L’onglet lit l’historique des thermostats enregistré par Home Assistant (Recorder). Le temps de chauffe correspond aux états `heating` et `preheating` de l’attribut `hvac_action`. Les périodes sans état connu sont hachurées dans la vue d’ensemble et exclues du calcul du pourcentage. Ces durées indiquent l’activité déclarée par chaque thermostat et ne mesurent pas la consommation d’énergie.

Pour les courbes détaillées, chargez la ressource [Statistics Graph Chart Card](https://github.com/cataseven/Statistics-Graph-Chart-Card) dans Home Assistant (version testée 2026.12.3). Sans cette ressource, les bandes de chauffe et les durées restent disponibles. Aucun capteur supplémentaire ni changement de configuration de la carte n’est nécessaire.

Les champs après `entity` sont facultatifs. `order_entity` est une mémoire JSON en lecture seule pour la carte. Exemple d’ordre confirmé au format `mode;température` (ou `off` à l’arrêt).

```json
{"order":"heat;20.5","manual":false,"pending":false,"source":"override","profile":"home","entity":"switch.lab_occupancy"}
```

Une automatisation peut indiquer le nom de la règle appliquée dans le champ `rule` du dernier ordre.

```json
{"order":"heat;19","manual":false,"pending":false,"source":"rule","profile":"fixed","rule":"Séchage du linge"}
```

La pastille de la pièce et celle du planning affichent alors **Séchage du linge**, avec la couleur du profil demandé ou celle d’une température fixe. Si le nom manque ou est vide, la pastille affiche **Règle**. Le planning prévu reste visible.

Pendant la confirmation (`pending: true`), une petite horloge apparaît à droite du profil demandé ou du nom de la règle. La colonne **Consigne** continue d’afficher la valeur renvoyée par le thermostat. L’horloge disparaît dès que l’automatisation confirme l’ordre. Si l’ordre ne précise ni profil ni origine exploitable, la carte affiche **En attente** avec l’horloge. Une reprise automatique différée (`resume: true`) affiche **En attente** sans horloge.

La source peut être `schedule`, `rule`, `override`, `humidity`, `window`, `away`, `night`, `vacation`, `anticipation` ou `manual`. Un forçage peut préciser l’entité à nommer. `manual` et la désactivation de l’automatisation indiquent le mode manuel. Un ordre confirmé qui diverge de l’appareil indique une reprise manuelle. Si une ancienne mémoire ne précise pas l’origine d’une consigne conforme, la colonne affiche un tiret. Les cartes Thermostat et Planning existantes restent utilisables séparément.

### Thermostat

La carte affiche la consigne au-dessus de la température actuelle. Réglez la consigne avec le curseur gradué ou les boutons − et +. Les bornes, le pas et l’unité viennent de Home Assistant. Appuyez sur le nom pour ouvrir la fiche de l’équipement, notamment pour régler une plage de températures. Le champ facultatif `automation_entity` affiche un badge A ou M selon l’état d’une entité de mode automatique.

```yaml
type: custom:signature-thermostat
entity: climate.lab_lounge
name: Séjour
automation_entity: input_boolean.lab_lounge_auto
schedule_entity: schedule.lab_lounge
profiles_entity: input_text.lounge_heating_profiles
order_entity: input_text.lab_lounge_order
```

Dans **Contenu → Planning**, choisissez un assistant Planning de Home Assistant. Un bouton calendrier apparaît à droite du nom sur la réglette et sur le cadran. Il ouvre **Signature Planning** sans quitter la vue ni changer la consigne. Les créneaux sont chargés à l’ouverture. Retirez `schedule_entity` pour masquer le bouton.

Dans **Contenu**, ouvrez **Consigne** et choisissez **Cadran circulaire** (`variant: dial`) pour régler la consigne en tournant le curseur ou avec les boutons − et +. Le cadran affiche la consigne au-dessus de la température actuelle. Sur les cartes étroites, les boutons se placent aux coins inférieurs du cadran. La réglette reste la variante par défaut.

Activez **Commandes de climatisation** (`climate_controls: true`) pour afficher les modes **Off**, **Froid** et **Chaud** pris en charge par l’équipement, puis la ventilation par paliers. Les boutons − et + parcourent les vitesses déclarées par Home Assistant. La vitesse affichée suit l’état confirmé par l’entité et les boutons de ventilation sont désactivés à l’arrêt. Cette option est désactivée par défaut.

Sur Thermostat et Volet, ouvrez **Contenu → Badge Auto / Manuel** pour ajouter une action à l’icône et au badge. Le badge lit l’entité `automation_entity` par défaut. Le champ `mode_badge.state` accepte aussi un état calculé en Jinja, par exemple `Auto` ou `Manuel`. Le champ `mode_badge.tap_action` configure l’appui.

Sous **Modes**, choisissez **Ajouter un mode**. Le bouton de réglage à côté du titre **Modes** permet de choisir la source du mode actif. Indiquez son nom, la valeur qui le marque comme actif et l’action à exécuter. Les boutons s’affichent sous la réglette. Pour afficher aussi le badge A/M, renseignez `mode_badge` explicitement. La carte met en évidence le mode confirmé par Home Assistant. Appuyer sur le mode déjà actif conserve l’état courant.

`mode_entity` choisit l’entité qui indique le mode. Par défaut, la carte lit `automation_entity` si elle est renseignée, puis l’entité du thermostat. `mode_state` permet de fournir à la place une valeur calculée en Jinja, par exemple pour déterminer si la consigne suit un scénario de chauffage.

```yaml
type: custom:signature-thermostat
entity: climate.lab_lounge
name: Séjour
mode_entity: input_boolean.lab_lounge_auto
mode_buttons:
  - name: Auto
    state: 'on'
    tap_action:
      action: perform-action
      perform_action: input_boolean.turn_on
      target:
        entity_id: input_boolean.lab_lounge_auto
  - name: Manuel
    state: 'off'
    tap_action:
      action: perform-action
      perform_action: input_boolean.turn_off
      target:
        entity_id: input_boolean.lab_lounge_auto
```

La carte occupe par défaut une demi-largeur dans une vue Sections.

### Planning

Le bouton calendrier du thermostat ouvre directement le détail du jour sous les sept frises. Vous pouvez aussi ajouter **Signature Planning** à votre tableau de bord. Seul l’assistant `schedule` est nécessaire. Le thermostat facultatif indique sa consigne actuelle dans l’en-tête. Le programme peut prévoir une autre température si une automatisation applique une dérogation.

```yaml
type: custom:signature-schedule
entity: schedule.lab_lounge
name: Séjour
climate_entity: climate.lab_lounge
profiles_entity: input_text.lounge_heating_profiles
order_entity: input_text.lab_lounge_order
automation_entity: input_boolean.lab_lounge_auto
temperature_home: 21
temperature_idle: 19
temperature_night: 17
temperature_away: 16
```

Une pastille affiche l’heure de Home Assistant au-dessus de la frise. Un trait fin indique sa position sur la ligne du jour. Touchez le nom d’un jour pour lire ses créneaux. Le résumé indique le profil prévu maintenant et le prochain changement de profil ou de plage, même après minuit. Une zone grise « Hors plage » correspond à un assistant inactif. L’automatisation décide alors de la consigne à appliquer.

La carte lit `data.target` dans chaque créneau. Elle affiche les nombres en degrés et les profils `home` (Confort), `idle` (Éco), `night` (Nuit) et `away` (Absent). Les autres valeurs restent visibles telles quelles.

Le profil **Humidité** a été retiré du tableau, des éditeurs et des choix de nouveaux créneaux. Un ancien créneau `humidite` reste lisible et peut conserver sa cible quand vous modifiez ses horaires. La carte continue de lire `temperature_humide` et préserve la clé `humidite` déjà présente dans l’assistant lors d’un enregistrement. Les anciens ordres `source: humidity` gardent leur libellé.

### Origine de la consigne

Sous le nom de la pièce, la pastille indique la raison de la consigne et reprend la couleur du profil demandé. **Planning · Nuit** indique que le créneau a choisi le profil Nuit. **Mode Nuit** indique que le mode de la maison l’a imposé. Une petite horloge accompagne le libellé pendant la confirmation de l’ordre. **Prévu maintenant** reste le programme de la semaine, y compris pendant un réglage manuel, un forçage ou les vacances.

Dans **Contenu → Planning** du thermostat, choisissez **Dernier ordre** (`order_entity`), le même assistant Texte que dans **Signature Chauffage**. La carte le consulte en lecture seule. Gardez-le distinct de `profiles_entity`. La fenêtre reprend aussi l’entité du mode automatique du thermostat, si elle est renseignée. Depuis **Signature Chauffage**, la fenêtre utilise directement les réglages de la pièce.

Sur une carte **Signature Planning** indépendante, indiquez aussi `climate_entity` et, si nécessaire, `automation_entity`. Sans thermostat ou sans `order_entity`, le sous-titre habituel reste affiché. Si la mémoire configurée ne permet pas d’identifier la raison, la carte affiche **Origine indisponible**. Une correspondance de température avec un profil ne suffit pas à en déduire la cause.

### Températures partagées avec le chauffage

Dans **Contenu → Planning**, le champ facultatif **Profils de chauffage** associe un assistant Texte à la pièce. Dans Signature Planning, il est accessible directement dans le contenu. Configurez la même entité `profiles_entity` sur les deux cartes et dans une automatisation qui lit ce format. Les plannings continuent à stocker le nom du profil ou une température fixe.

```json
{"home":21,"idle":19,"night":17,"away":16}
```

- Créez un assistant Texte dédié à la pièce, de longueur maximale 255, sans valeur initiale. Gardez-le distinct de toute mémoire de commande. Les températures sont en °C, de 10 à 25 par pas de 0,5.
- En l’absence d’une valeur valide, la carte utilise le champ correspondant parmi `temperature_home`, `temperature_idle`, `temperature_night` et `temperature_away`. Alignez ces valeurs de secours avec celles du blueprint. Sans assistant configuré, la carte conserve son fonctionnement habituel.
- Dans le planning, touchez **Profils** à côté du jour. Réglez les quatre températures puis touchez **Enregistrer**. Le premier enregistrement remplit un assistant vide. La carte envoie uniquement `input_text.set_value`. Les autres clés JSON sont conservées. Si le texte est illisible ou si l’entité est indisponible, la carte bloque l’écriture.
- Une modification s’applique à tous les créneaux utilisant ce profil dans la pièce. L’automatisation décide de la consigne à envoyer. Les créneaux **Fixe** gardent leur valeur.

### Vacances et anticipation par pièce

Dans **Planning → Profils**, renseignez directement la température **Vacances** de la pièce, de 10 à 25 °C par pas de 0,5 °C. Un champ vide conserve le profil Absent. Le premier appui sur **+** propose 17 °C au maximum, sans dépasser la température du profil Absent.

L’anticipation apparaît dès que la température est valide. Elle se règle de 0 à 24 h par pas de 30 min. La carte propose 2 h pour une nouvelle consigne. Avec **0 h**, la pièce garde la consigne Vacances jusqu’au retour prévu.

La carte enregistre deux clés facultatives dans le même assistant Texte. Les six valeurs ci-dessous tiennent dans 100 caractères.

```json
{"home":21,"idle":19,"night":17,"away":18,"vacances":17,"avance_h":2.5}
```

Le blueprint de chauffage détermine quand appliquer le profil. Dans cet exemple, si la maison est en mode Absent et que la date de retour est dans le futur, la pièce passe à 17 °C puis reprend son planning 2 h 30 avant le retour. Sans date de retour valide dans le futur, le profil Absent reste applicable.

Pour retirer ce réglage, effacez la température **Vacances** et enregistrez. La carte retire `vacances` et `avance_h` de l’assistant de cette pièce. Les autres profils et les créneaux de la semaine restent inchangés.

### Édition des créneaux

Seuls les administrateurs peuvent modifier les créneaux d’un planning créé dans l’interface de Home Assistant. Les créneaux des plannings YAML restent en lecture seule pour tous. L’aperçu et le mode édition du tableau de bord bloquent aussi les changements de profils.

- Touchez une plage sur la frise ou dans la liste pour ouvrir son éditeur. Une zone grise ouvre la création d’un créneau limité à cette période libre. Rien ne change avant de toucher **Enregistrer**.
- Choisissez le profil sur sa tuile. **Fixe** permet de saisir une température ou de la régler avec les boutons − et +. Pour terminer à minuit, choisissez **24** dans **Fin**. Les minutes passent à **00**.
- Chaque créneau créé ou modifié doit avoir un profil ou une température fixe. Les anciens créneaux sans `target` restent visibles. Choisissez leur profil avant de les modifier, de les diviser ou de les copier. Vous pouvez aussi les supprimer pour laisser la période libre.
- Pour insérer Éco de 8 h à 17 h dans une journée Confort, réglez **Début** sur **08:00** et **Fin** sur **17:00**, puis touchez **Éco**. Avec **Garder Confort avant et après**, la frise affiche les trois créneaux avant l’enregistrement.
- Si vous déplacez une seule limite commune, **Ajuster les créneaux voisins** déplace aussi la limite du créneau adjacent. Vous pouvez également diviser ou supprimer la plage sélectionnée après confirmation.
- Touchez **+** sur une période libre pour ajouter un créneau. Pour couvrir la nuit, créez un créneau jusqu’à minuit et un autre le lendemain.
- Le bouton de copie remplace les créneaux des jours sélectionnés par ceux du jour affiché. La frise montre le résultat avant enregistrement.
- **Enregistrer** relit le planning avant de mettre à jour l’assistant natif. Si quelqu’un a modifié le planning entre-temps, la carte conserve votre brouillon et bloque l’enregistrement. Touchez **Annuler** pour abandonner le brouillon et charger la dernière version. Si la lecture échoue, touchez **Réessayer**. Un changement du créneau actif peut provoquer une reprise automatique selon vos règles.

La carte utilise les commandes WebSocket de l’interface Home Assistant pour les assistants modifiables. Si le planning ne peut pas être associé à son identifiant interne, la carte tente une lecture avec `schedule.get_schedule`. Elle ne commande jamais le thermostat et ne remplace aucune automatisation.

### Volet

Choisissez une entité `cover`. La flèche de gauche ferme le volet et la flèche de droite l’ouvre. Pour les volets qui indiquent leur position et acceptent une consigne en pourcentage, la réglette permet de choisir une ouverture de 0 à 100 %. Si le volet peut s’arrêter pendant un mouvement, appuyez sur le pourcentage au centre pour l’arrêter. Les volets sans position mesurée affichent leur état.

```yaml
type: custom:signature-cover
entity: cover.lab_lounge
name: Séjour
subtitle: Petit volet
automation_entity: input_boolean.lab_lounge_cover_auto
```

Dans **Contenu**, ouvrez **Consigne** et choisissez **Volet illustré** (`variant: illustrated`) pour afficher les lames du volet à sa position actuelle. Faites glisser le volet dans l’illustration pour régler sa position lorsque l’équipement le permet. Les flèches encadrent la position sous l’illustration.

La carte occupe par défaut une demi-largeur dans une vue Sections.

### Humidificateur

La réglette règle la consigne d’humidité selon les bornes et le pas exposés par l’entité `humidifier`. L’interrupteur à côté du nom commande l’humidificateur. Appuyez sur le nom pour ouvrir sa fiche Home Assistant.

Dans l’éditeur, **Lumière (facultative)** ajoute sous la réglette un interrupteur indépendant et, si la lampe prend en charge les couleurs, des pastilles et un sélecteur de couleur libre. Choisir une couleur allume la lampe.

```yaml
type: custom:signature-humidifier
entity: humidifier.couloir_diffuseur_humidificateur
name: Diffuseur
light_entity: light.couloir_diffuseur_lumiere
```

### Imprimante 3D

Dans **Contenu → Variante**, **Classique** conserve la présentation d’origine. **Combinée** (`variant: combined`) affiche l’état et le pourcentage dans une pastille, une barre de progression, puis l’heure de fin prévue, le temps restant, le filament prévu et les couches disponibles. La caméra et les températures partagent une carte. À la fin du tirage, la durée remplace le temps restant et la barre disparaît.

Sous la caméra, la variante combinée affiche la mesure en gros et la cible en gris après la barre oblique, par exemple **54 °C** / 55 °C. La cible reste visible même hors impression. Une consigne de 0 °C (32 °F) affiche **Arrêt**. Si la consigne est indisponible, seule la mesure apparaît. Sur les écrans étroits, la carte peut afficher une seule fois l’unité commune aux deux valeurs.

Dans la variante combinée, les bobines SVG reprennent la couleur et le niveau de chaque emplacement, jusqu’à quatre par rangée. Le diamètre de l’enroulement évolue selon la quantité restante. L’emplacement actif est signalé par une pastille et un point. Le pourcentage prend la couleur d’avertissement à 5 % ou moins. Un point d’interrogation signale un niveau inconnu, même si le poids est fourni. Un emplacement vide indique **Vide** et une entité indisponible affiche un tiret.

**Signature Imprimante 3D** réunit le suivi et les commandes de l’imprimante sur une carte. Renseignez le capteur d’état d’impression dans **Contenu**, puis ajoutez les capteurs de progression, de température et de couche. Le résumé regroupe le pourcentage, le temps restant, l’heure de fin estimée et la couche. Une étape distincte de l’état d’impression s’affiche en complément. Sous la caméra, la buse, le plateau et l’enceinte partagent une rangée. Après une impression terminée, le bilan utilise l’heure de fin, la durée et le poids de filament prévu qui sont disponibles. Sans capteur de durée, la carte estime la durée à partir des horodatages de début et de fin.

La carte affiche un aperçu si une entité `camera` ou `image` est renseignée. Un appui ouvre la fiche native de l’entité, avec le flux vidéo si la caméra le propose. Pour l’AMS, sélectionnez les capteurs de bobines dans l’ordre des emplacements. La carte affiche leur nom, leur couleur et la bobine active. Elle ajoute le pourcentage restant (`remain`) et le poids estimé, issu de `remaining_weight_g` ou calculé à partir de `tray_weight` et du pourcentage disponible. Le capteur d’humidité de l’AMS est facultatif.

Avec un capteur d’état issu de l’intégration Bambu Lab, la carte utilise automatiquement les boutons Pause, Reprendre et Arrêter du même appareil lorsque Home Assistant les expose. Dans **Actions**, les actions renseignées remplacent ces commandes. L’action Arrêter demande une confirmation par défaut. La bascule de l’éclairage se place à côté d’**Agrandir** sur la caméra. Si seule la lumière est configurée, elle reste accessible dans les commandes. Dans **Contenu**, ajoutez une section repliable si vous souhaitez afficher d’autres mesures ou actions sous la vue d’ensemble.

Un appui sur une donnée ouvre la fiche Home Assistant de son entité. La température mesurée et la cible ouvrent chacune leur capteur, comme la couche actuelle et le total. La durée estimée ouvre le capteur d’heure de début. Chaque bobine ouvre la fiche de son emplacement AMS. Un appui long sur **Lumière** ouvre la fiche de l’éclairage.

Si Bambu Lab fournit l’entité **Image du modèle**, son aperçu s’affiche à la place de l’icône dans l’en-tête. Appuyez sur la vignette pour ouvrir l’image dans Home Assistant. En l’absence d’aperçu ou lorsque l’imprimante est au repos, la carte affiche l’icône configurée.

Exemple à adapter aux identifiants de votre imprimante Bambu Lab.

```yaml
type: custom:signature-printer
variant: combined
name: Bambu Lab H2S
entity: sensor.h2s_print_status
job_entity: sensor.h2s_task_name
camera_entity: camera.h2s_camera
stage_entity: sensor.h2s_current_stage
progress_entity: sensor.h2s_print_progress
remaining_time_entity: sensor.h2s_remaining_time
start_time_entity: sensor.h2s_start_time
end_time_entity: sensor.h2s_end_time
elapsed_time_entity: sensor.h2s_print_elapsed_time
filament_weight_entity: sensor.h2s_print_weight
nozzle_entity: sensor.h2s_nozzle_temperature
nozzle_target_entity: sensor.h2s_target_nozzle_temperature
bed_entity: sensor.h2s_bed_temperature
bed_target_entity: sensor.h2s_target_bed_temperature
chamber_entity: sensor.h2s_chamber_temperature
chamber_target_entity: sensor.h2s_target_chamber_temperature
layer_entity: sensor.h2s_current_layer
total_layers_entity: sensor.h2s_total_layer_count
ams_humidity_entity: sensor.h2s_ams_humidity
ams_tray_entities:
  - sensor.h2s_ams_tray_1
  - sensor.h2s_ams_tray_2
  - sensor.h2s_ams_tray_3
  - sensor.h2s_ams_tray_4
light_entity: light.h2s_chamber_light
pause_action:
  action: perform-action
  perform_action: button.press
  target:
    entity_id: button.h2s_pause
resume_action:
  action: perform-action
  perform_action: button.press
  target:
    entity_id: button.h2s_resume
stop_action:
  action: perform-action
  perform_action: button.press
  target:
    entity_id: button.h2s_stop
```

Dans une popup Bubble, ajoutez cette carte après l’en-tête de la popup dans sa pile verticale. Renseignez le hash de la popup comme destination de l’action `navigate` de la tuile qui l’ouvre.

### Jauge

La jauge affiche une entité numérique sur un cadran en lecture seule. Par défaut, les bornes sont `0` et `100` et la valeur suit la précision d’affichage de l’entité dans Home Assistant. L’unité vient du capteur ou de `unit`. `attribute` permet de lire un attribut numérique. Une valeur indisponible affiche un tiret et un cadran neutre. Une valeur hors échelle reste lisible et le cadran s’arrête à sa borne.

Dans l’éditeur, **Mesures sous la jauge** permet d’ajouter jusqu’à trois mesures, de sélectionner leur capteur, de régler leur affichage et leur action, puis de les réordonner. Ouvrez **Pastille d’état** dans **Contenu** pour régler son entité et son action.

La pastille `badge` et les trois mesures au maximum de `information` sont facultatives. La pastille peut afficher l’état de son entité ou un texte personnalisé dans `name`. Configurez `badge.tap_action` pour ouvrir sa fiche avec `more-info`. Les mesures acceptent notamment `name` et `unit`. Un `tap_action` configuré agit sur l’en-tête. Configurez `value_tap_action` pour le cadran et `information[].tap_action` pour une mesure. Une action `more-info` ouvre la fiche du capteur correspondant.

```yaml
type: custom:signature-gauge
entity: sensor.lab_boiler_modulation
name: Chaudière
label: Modulation demandée
icon: mdi:water-boiler
color: amber
badge:
  entity: binary_sensor.lab_boiler_flame
  name: "{{ 'Brûleur actif' if is_state(entity, 'on') else 'Brûleur arrêté' }}"
  color: amber
information:
  - entity: sensor.lab_boiler_flow
    name: Départ
  - entity: sensor.lab_boiler_target
    name: Cible
  - entity: sensor.lab_boiler_return
    name: Retour
```

Les `sections` facultatives regroupent des mesures sous le cadran, sur la même surface. Une section contient ses lignes dans `items`. Utilisez `layout: inline` pour aligner les mesures et `collapsible: true` avec un `name` pour des détails repliés à l’ouverture. Une ligne accepte `entity`, `name`, `unit` et un `state` personnalisé. `color` affiche un voyant. Une ligne nommée peut aussi ouvrir une fiche ou une vue avec `tap_action`.

Dans **Apparence → Position des sections**, choisissez **À côté de la jauge** (`sections_position: side`). Sous 270 px, les sections se placent sous le cadran.

`show_name: false` masque le titre et l’icône de la jauge tout en laissant visibles le sous-titre, la pastille d’état et les alertes éventuelles.

Une section peut afficher une `icon` et une `color`. Pour une section nommée non repliable, `layout: tile` place les mesures sous le titre en masquant les libellés de leurs lignes. Les libellés restent disponibles pour les lecteurs d’écran sur les mesures interactives.

```yaml
sections:
  - layout: inline
    items:
      - entity: sensor.lab_boiler_pressure
        name: Pression
  - name: Compteurs et diagnostic
    collapsible: true
    items:
      - entity: sensor.lab_boiler_starts
        name: Démarrages
```

### Détails

Utilisez `show_name: false` pour masquer l’en-tête, par exemple si une seule section repliable porte déjà le titre de la carte.

Utilisez **Signature Détails** pour afficher des mesures, des états et des raccourcis dans des sections. Le champ `sections` utilise le même format que celui de la jauge. Dans **Contenu**, touchez une ligne pour régler son entité, son format et son action. Le bouton de réglage à côté du titre de chaque section permet de choisir sa disposition et de la rendre repliable si elle a un titre. Les commandes de déplacement et de suppression agissent sur la ligne ou la section ouverte. Dans **Apparence**, réglez le titre de la carte, son icône et sa couleur. Les sections repliables démarrent fermées.

```yaml
type: custom:signature-details
name: Circuit & eau chaude
icon: mdi:water-thermometer
color: blue
sections:
  - layout: inline
    items:
      - entity: sensor.lab_boiler_pressure
        name: Pression
        tap_action:
          action: more-info
  - name: Compteurs et diagnostic
    collapsible: true
    items:
      - entity: sensor.lab_boiler_starts
        name: Démarrages
```

### Carré

Une tuile Carré présente une mesure, son unité et une ligne secondaire facultative. Dans **Apparence → Valeurs et libellés**, choisissez son **Entité secondaire**, ou renseignez **Texte secondaire personnalisé** pour afficher un libellé. `controls: measure` réserve les coins de droite aux deux premiers sous-boutons. `auto_height: true` laisse la hauteur suivre le contenu. Pour réutiliser une illustration, renseignez `image` ou donnez à `illustration` un fichier, un nombre de lignes et de colonnes et un index à partir de zéro. [Exemples d’illustrations et de seuils de couleur](cartes.md)

```yaml
type: custom:signature-square
entity: sensor.lab_temperature
name: Intérieur
icon: mdi:home-thermometer
secondary:
  entity: sensor.lab_humidity
```

### Pièce

Une pièce présente la température, l’humidité et des sous-boutons. Une illustration met en avant la température. Configurez les capteurs dans des sous-boutons avec `css_class: room-temperature` ou `css_class: room-humidity`. L’éditeur les regroupe dans les sections Température et Humidité. Ajustez `room_control_columns` de 1 à 6 pour répartir les commandes.

```yaml
type: custom:signature-room
name: Salon
icon: mdi:sofa
room_control_columns: 3
sub_buttons:
  - entity: sensor.lab_temperature
    css_class: room-temperature
  - entity: sensor.lab_humidity
    css_class: room-humidity
  - entity: light.qa_hue
    icon: mdi:lightbulb
    tap_action:
      action: toggle
```

### Panneau

Le style **En-tête de pièce** (`variant: room_header`) occupe toute la largeur de la section. À partir de 600 px de largeur de carte, l’illustration et le titre se placent à gauche, les mesures et les raccourcis à droite. En dessous, le panneau reprend la disposition classique sur deux lignes. Dans une vue à deux colonnes, donnez à la section une portée de deux colonnes et à la carte la largeur complète avec une hauteur automatique.

Dans un panneau classique de mesures, ouvrez **Apparence → Valeurs et libellés → Taille du titre**. Le réglage **Grand adaptatif** (`title_size: large`) agrandit le titre de 18 à 24 px selon la largeur de la carte. Un titre long peut prendre deux lignes. **Standard** conserve la taille habituelle.

Dans **Valeurs et libellés**, renseignez aussi **Libellé secondaire** (`subtitle`) pour afficher un texte sous le titre, au-dessus des mesures. Ce texte accepte Jinja pour suivre l’état d’un équipement.
Choisissez **Sur la même ligne** (`subtitle_position: inline`) pour afficher ce texte après le titre, séparé par un point médian. Sous 330 px de largeur de carte, il repasse sous le titre.

Pour plusieurs mesures, configurez l’entité principale et jusqu’à deux entrées supplémentaires dans `information`. Chaque entrée accepte par exemple `entity`, `name`, `unit` ou `tap_action`. Chaque mesure utilise la précision d’affichage de son entité dans Home Assistant. Pour un cumul Recorder avec plusieurs sources ou une conversion, la carte affiche au plus deux décimales. `show_state: false` masque la mesure principale. Le style par défaut est **Classique** (`classic`). Sélectionnez **Bandeau** (`strip`) pour la présentation en bandeau. Une mesure peut aussi lire les variations cumulées du jour via `statistics.statistic_ids` et soustraire des compteurs via `subtract_statistic_ids`. Utilisez des compteurs que Recorder suit dans une même unité.

Avec un `media_player`, choisissez `media_layout: classic`, `aligned`, `adaptive`, `tv`, `amplifier` ou `expanded`. Les dispositions **Aligné** et **Adaptatif** affichent la progression avec `media_progress: true` lorsque le lecteur transmet la position et la durée. La pochette suit `entity_picture` si la source en fournit une. Les commandes dépendent des capacités déclarées par le lecteur et des options `hide`.

En mode **Adaptatif**, le lecteur conserve le titre, la pochette et les commandes de volume pendant la lecture et la pause. Au repos, il reprend l’illustration de l’appareil et aligne le nom et l’état sur les tuiles Signature Compact. Avec le volume replié, sa hauteur par défaut est de 56 px. Touchez le haut-parleur pour afficher ou masquer le réglage du volume. La touche Échap le referme aussi. Si l’appareil ne permet que le réglage par pas, les boutons − et + remplacent la réglette.

```yaml
type: custom:signature-panel
entity: media_player.lab_stream
name: Apple TV Salon
media_layout: adaptive
media_progress: true
illustration:
  media_artwork: true
```

Pour un téléviseur relié à un amplificateur, deux présentations conservent une hauteur de 56 px avec les commandes natives, même en lecture. Elles n'affichent pas de barre de progression.

- **Télévision** (`tv`) affiche à gauche le logo fourni par `entity_picture` ou l'illustration de l'appareil, puis le nom et le titre de la chaîne ou la source. Les commandes à droite pilotent l'alimentation et la lecture. Le volume se règle sur l'amplificateur.
- **Amplificateur** (`amplifier`) conserve l'illustration et la source. Dès l'allumage, y compris à l'état `idle`, le volume, la sourdine et l'alimentation sont accessibles sur la même ligne. Les boutons − et + remplacent la réglette si le volume se règle uniquement par pas. Le réglage disparaît en veille, à l'arrêt, en cas d'indisponibilité ou avec `hide.volume_button: true`. Sous 400 px, le champ facultatif `media_short_name` laisse plus de place au volume.

```yaml
type: vertical-stack
cards:
  - type: custom:signature-panel
    entity: media_player.lab_tv
    name: Télévision
    media_layout: tv
  - type: custom:signature-panel
    entity: media_player.lab_amp
    name: Amplificateur
    media_short_name: Ampli
    media_layout: amplifier
```

## Hue

Choisissez **Signature Hue**, puis sélectionnez le mode dans l’éditeur.

| Carte | Mode ou rôle | Contenu |
| --- | --- | --- |
| Hue | `mode: light` | Tuile lumière avec son état et sa bascule |
| Hue | `mode: brightness` | Curseur de luminosité pour une entité `light` |
| Hue | `mode: scene` | Tuile d’activation de scène, avec palette et indication de sélection configurables |
| Hue | `mode: scene_grid` | Grille à deux colonnes avec une pastille dégradée par scène |
| Hue | `mode: animation` | Ligne de commandes d’animation à relier aux actions de votre installation |

```yaml
type: custom:signature-hue
mode: brightness
brightness_style: graduated
show_power_switch: true
entity: light.qa_hue
name: Éclairage du salon
```

La réglette graduée affiche cinq repères de 0 à 100 % et se règle au pourcent près. La commande part au relâchement. À 0 %, le groupe s’éteint. L’option **Afficher l’interrupteur marche/arrêt** ajoute la commande du groupe à droite du pourcentage. Au rallumage, la carte laisse le pont Hue déterminer la luminosité.

Si la lampe ou le groupe prend en charge la couleur, une seconde réglette apparaît automatiquement sous les pourcentages. Ses graduations parcourent le cercle chromatique, sans libellé visible. Le curseur suit la teinte indiquée par Home Assistant. Un cercle vide indique qu’aucune teinte n’est active. Au relâchement, la carte envoie la teinte choisie à 100 % de saturation sans modifier la consigne de luminosité. Choisir une couleur allume aussi une lampe éteinte.

Dans **Grille de scènes à pastilles**, ajoutez les scènes dans leur ordre d’affichage. La coche suit le nom renvoyé par `selection_entity`. Si `selection_light` est renseigné, elle apparaît lorsque ce groupe est allumé. Un appui active la scène et un appui long ouvre sa fiche.

```yaml
type: custom:signature-hue
mode: scene_grid
selection_entity: select.salon_scene
selection_light: light.salon
items:
  - entity: scene.salon_lecture
    name: Lecture
    palette: '#D4AD50, #F1D991, #FFF1BC'
  - entity: scene.salon_detente
    name: Détente
    palette: '#E5A54F, #F4C781, #FFE4B2'
```

## Activités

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

Laissez `control` en mode `auto` pour suivre les capacités de l’entité, ou choisissez `power`, `play_pause`, `volume` ou `none`. Les filtres `visibility` s’appliquent à chaque élément. Le champ `secondary` accepte un texte, une entité ou un modèle Jinja. La section Actions configure l’appui sur la tuile.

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

Ajoutez la barre aux vues où vous souhaitez la retrouver. Chaque destination de `items` utilise une `tap_action` avec `action: navigate`. Un chemin absolu permet de souligner la vue courante. Dans **Destinations**, le sélecteur propose les vues de votre tableau de bord et accepte aussi une adresse saisie, comme `#activites`.

Une barre flottante visible réserve automatiquement la place nécessaire en bas de sa vue, y compris dans une disposition à plusieurs colonnes, pour laisser la dernière carte défiler au-dessus du menu.

```yaml
type: custom:signature-navigation
items:
  - name: Maison
    icon: mdi:home
    tap_action:
      action: navigate
      navigation_path: /signature-families/maison
  - name: Détails
    icon: mdi:view-dashboard
    tap_action:
      action: navigate
      navigation_path: /signature-families/signature
```

## Météo

### Prévisions

Choisissez une entité `weather` qui fournit les prévisions voulues. Le **Bandeau tablette** (`strip`) affiche l’heure, la date et trois prévisions par défaut sur 52 px. Pour reprendre les messages de la tablette, choisissez une **Entité du message** (`message_entity`). Avec cette option, jusqu’à 800 px de largeur, le bandeau place les températures sous le jour et adapte sa hauteur pour garder les trois emplacements visibles. Lorsqu’elle contient du texte, le bandeau l’affiche à côté de deux prévisions. Dès que le message est vide ou indisponible, le bandeau retrouve son nombre de prévisions habituel. Le **Ruban** (`ribbon`), les **Plages de température** (`ranges`) et la **Synthèse** (`summary`) permettent de sélectionner une prévision et de consulter son détail.

```yaml
type: custom:signature-weather
entity: weather.qa_forecast
presentation: strip
forecast_type: daily
count: 3
```

`forecast_type` accepte `daily`, `hourly` et `twice_daily` selon les capacités de l’intégration. `count` va de 1 à 12. Dans les trois vues détaillées, `show_current` et `show_details` gèrent les zones complémentaires. Les conditions actuelles et les prévisions proviennent de l’entité météo.

### Rose des vents

La rose répartit le temps observé entre seize secteurs. Fournissez une direction enregistrée en degrés ou en points cardinaux, et éventuellement une entité de vitesse. Cette dernière permet de distinguer le calme et de détailler les vitesses.

```yaml
type: custom:signature-wind-rose
name: Vent du jardin
entity: input_number.qa_direction
speed_entity: sensor.qa_wind_speed
hours: 24
show_period_buttons: true
```

Les périodes proposées sont 1 h, 24 h et 7 jours (`hours: 168`). Les données viennent de l’historique Home Assistant. Un capteur exclu de l’historique ou récemment créé peut laisser la période vide ou partielle.

## Flux

### Schéma de flux

Activez les emplacements souhaités dans l’éditeur, ou définissez-les sous `slots`. Les numéros 1, 2 et 3 correspondent à la colonne de gauche, du haut vers le bas. Les numéros 4, 5 et 6 suivent le même ordre à droite. Le centre relie les branches. Les branches 4 et 6 rejoignent la branche 5 lorsqu’elle est présente.

```yaml
type: custom:signature-flow
name: Énergie
slots:
  "2":
    name: Réseau
    icon: mdi:transmission-tower
    primary: sensor.qa_power
    deadband: 5
  "5":
    name: Maison
    icon: mdi:home
    primary: sensor.qa_power
    deadband: 5
```

Cet exemple utilise la même puissance synthétique aux deux extrémités. Affectez les capteurs correspondant à vos points de mesure. Chaque position accepte une mesure `primary`, une valeur `secondary` et des actions. `height` règle la hauteur du schéma à trois rangées entre 280 et 600 px.

Sur un flux actif, le reflet parcourt le trait dans le sens de circulation, y compris pour le gaz et l’eau. La couleur suit l’emplacement. `invert_flow` inverse le sens et `deadband` laisse le trait discret autour de zéro. `animation.speed` fixe la vitesse de base et `animation.reference` la valeur à laquelle le reflet atteint sa vitesse maximale. Pour une puissance, la référence est en watts. Pour un débit, elle reprend l’unité affichée. Les reflets se mettent en pause hors écran et disparaissent lorsque le système demande de réduire les animations.

## Badges, PIN et réactions

- **Badges d’alerte.** L’option **Badge Alert Manager** indique une alerte active ou en attente sur l’entité concernée. Le carrousel peut ainsi signaler une alerte sur un équipement précis. Renseignez des capteurs personnalisés si vos sources diffèrent de `sensor.alert_manager_main_active` et `sensor.alert_manager_main_pending`. La carte dédiée d’Alert Manager permet de consulter et gérer les règles. [Paramètres et priorité des badges](cartes.md)
- **PIN.** Ouvrez **Protection par code PIN**, choisissez les actions protégées et les utilisateurs, puis définissez le code dans l’éditeur. Un sous-bouton est identifié par sa position initiale, à partir de 1. L’éditeur stocke l’empreinte du code. Le contrôle se fait sur ce tableau de bord. Les permissions des comptes et des services se configurent dans Home Assistant.
- **Réactions.** Une carte peut déclencher une action Home Assistant à partir d’un événement, d’un changement de modèle ou d’une période d’inactivité. Les règles s’appliquent aux utilisateurs choisis lorsque la carte est montée dans le navigateur, hors édition et aperçu. Les déclencheurs du bus d’événements nécessitent un compte administrateur. Pour une action qui doit s’exécuter pendant que le tableau de bord est fermé, créez une automatisation dans Home Assistant.

Retrouvez la correspondance avec les modules Bubble et les scénarios essayés dans le [guide de migration](migration-1.1.md) et le [rapport de validation 1.1](validation-1.1.md).
