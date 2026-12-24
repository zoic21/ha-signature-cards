# Signature Cards

Signature Cards fournit **17 cartes pour les tableaux de bord Home Assistant**. Une seule installation HACS ajoute toutes les cartes au sélecteur. Les cartes peuvent ouvrir des popups Bubble existantes ou fonctionner dans un tableau de bord sans Bubble Card.

![Vue Maison dans Home Assistant en 1024 × 768 avec météo, carrousel, confort, flux et navigation](docs/images/maison-signature-ipad-1.1.png)

## Installer avec HACS

1. Dans **HACS**, ouvrez le menu **⋮ → Dépôts personnalisés**.
2. Saisissez `https://github.com/zoic21/ha-signature-cards`, choisissez le type **Tableau de bord** (*Dashboard*) et cliquez sur **Ajouter**.
3. Recherchez **Signature Cards** dans HACS, ouvrez la fiche et cliquez sur **Télécharger**.
4. Rechargez la page de Home Assistant, ouvrez un tableau de bord en modification et cliquez sur **Ajouter une carte**. Recherchez **Signature**.

Si vous gérez vos ressources en YAML, ajoutez `/hacsfiles/ha-signature-cards/ha-signature-cards.js` à la liste `lovelace.resources` avec le type `module`. Si HACS a déjà enregistré la ressource, une seule entrée suffit.

Cette procédure utilise le dépôt personnalisé. Le référencement dans le catalogue HACS par défaut fait l’objet d’une admission distincte. [Guide des dépôts personnalisés HACS](https://www.hacs.xyz/docs/faq/custom_repositories/)

### Installation manuelle

1. Enregistrez les deux fichiers de la même version, [ha-signature-cards.js](dist/ha-signature-cards.js) et [ha-signature-editor.js](dist/ha-signature-editor.js), dans le dossier `www/` de votre configuration Home Assistant. Si vous créez le dossier `www/` pour la première fois, redémarrez Home Assistant.
2. Dans **Paramètres → Tableaux de bord → ⋮ → Ressources**, ajoutez `/local/ha-signature-cards.js` comme **Module JavaScript**. Si le menu **Ressources** est masqué, activez le mode avancé dans votre profil.
3. Rechargez la page du tableau de bord. [Enregistrement des ressources dans Home Assistant](https://contributors.home-assistant.io/frontend/custom-ui/resources/)

## Configurer une carte

Dans **Ajouter une carte**, recherchez **Signature** et choisissez directement une carte, par exemple **Signature Activités** ou **Signature Panneau**. Renseignez les entités et les réglages de la carte. Pour les configurations YAML, chaque carte a son propre type.

Pour convertir un dashboard Signature 1.x, remplacez `custom:signature-card` par le type correspondant à `layout` ou, pour Hue, à `preset`. Supprimez ensuite ces deux clés et conservez les autres réglages. Le [tableau de correspondance](docs/familles.md) répertorie les types déjà disponibles en 1.x.

Pour insérer le carrousel entre la météo et la section Confort, ajoutez cette carte à la vue et remplacez les deux identifiants par ceux de votre installation.

```yaml
type: custom:signature-activities
items:
  - entity: media_player.lab_stream
    name: Apple TV Salon
    control: play_pause
  - entity: media_player.lab_amp
    name: Amplificateur
    control: volume
```

Le carrousel expose directement les commandes prises en charge par les appareils. Une condition de visibilité sur un élément permet par exemple de masquer un lecteur éteint. Les exemples des 17 types figurent dans le [guide des cartes](docs/familles.md).

### Migration vers Signature Cards 7.0

Retirez les cartes `custom:signature-heating` et `custom:signature-schedule` des vues qui les utilisent avant la mise à jour. La carte Thermostat conserve le réglage de la consigne et les commandes de mode. Pour ouvrir les plannings, les profils et l’historique dans [Climate Manager](https://github.com/zoic21/ha-climate-manager), configurez [l’appui long du thermostat](docs/familles.md#thermostat).

### Migration vers Signature Cards 6.0

La carte Historique journalier (`custom:signature-daily-history`) a été retirée.

### Migration vers Signature Cards 5.0

La carte Bilan énergétique (`custom:signature-energy-balance`) a été retirée.

### Migration vers Signature Cards 4.0

Placez l’apparence de chaque sous-bouton directement dans `sub_buttons`. Utilisez `items[].tap_action` pour la navigation et `pin` pour la protection. Les couleurs, les dispositions et les seuils natifs couvrent les personnalisations précédemment faites avec `styles`. Une pièce devient illustrée quand une illustration est définie. Pour les scènes Hue, `selection_entity` suit la scène sélectionnée et `selection_light` peut vérifier que l’éclairage est actif.

### Migration vers Signature Cards 3.0

Le type `custom:signature-irrigation` a été retiré. Pour conserver un tableau de bord d’arrosage, utilisez Signature Compact pour les commandes, un capteur template alimenté par `calendar.get_events` pour le prochain départ et les durées, et Signature Panneau pour le bilan. Une carte de graphique peut lire les durées quotidiennes dans un attribut du capteur.

## Badges Alert Manager

Avec [Alert Manager](https://github.com/zoic21/ha_alert_manager), Signature affiche un badge quand une règle personnalisée concerne une entité de la carte. Une alerte active a priorité sur une alerte en attente. Le carrousel place le badge sur l’activité concernée. La consultation détaillée et la gestion des alertes restent disponibles dans la carte dédiée d’Alert Manager.

Les sources par défaut sont `sensor.alert_manager_main_active` et `sensor.alert_manager_main_pending`. Sans ces capteurs, la carte fonctionne et le badge reste masqué. Pour désactiver la liaison sur une carte, ajoutez `alert_manager: false`.

## Documentation

- [Guide de style des cartes Signature](docs/style.md)
- [Configurer les cartes, les badges, le PIN et les réactions](docs/familles.md)
- [Passer des modules Bubble à Signature Cards](docs/migration-1.1.md)
- [Consulter les essais, les comparaisons et les limites de la version 1.1](docs/validation-1.1.md)
- [Configurations détaillées de Compact, Carré et Activités](docs/cartes.md) et [rapport de validation 1.0](docs/validation.md).
- [Licence GPL-3.0](LICENSE)

## Personnalisation avancée

| Option | Comportement |
| --- | --- |
| `compact.icon_actions` | Accepte `tap_action`, `hold_action`, `double_tap_action` et un `label` accessible. Les actions de surface restent configurées à la racine. |
| `compact.commands_only` | Affiche une rangée de commandes sans identité principale. Les sous-boutons partageant un `group_name` occupent un même groupe CSS `.lane[data-group]`. |
| `compact.range` | Curseur pour un helper `input_text`, `input_number` ou `number`. Configurer `entity`, `min`, `max`, `step`, et éventuellement `unit` et `label`. Pour un helper texte, `end_value` ajoute un dernier cran nommé après le maximum numérique. |
| `compact.range.graduated` | Activer **Curseur → Réglette graduée** ou mettre `graduated: true` dans `range` pour reprendre la réglette Hue avec les valeurs de la plage. Sur écran étroit, les libellés trop proches des extrémités disparaissent. Tous les crans restent accessibles, y compris `end_value`. Par défaut, la barre classique est conservée. |
| `header.sub_buttons[].feedback_entity` | Lorsque l’état de cette entité contient un horodatage récent, le bouton porte l’attribut CSS `data-feedback` pendant `feedback_seconds` secondes (3 par défaut). |

### Configuration visuelle

Les 17 cartes proposent les onglets **Contenu** et **Apparence**. Ouvrez un élément dans **Contenu** pour régler ses données, ses conditions ou ses actions.

Les sous-boutons gardent un titre court dans l’éditeur, même si leur libellé est un modèle Jinja. Pour une mesure, sélectionnez l’entité puis **Afficher l’état**. La précision d’affichage des mesures se règle sur l’entité dans Home Assistant. Pour afficher un tiret quand une mesure est indisponible, activez l’option correspondante dans **Format de la valeur**.

Les formulaires de Signature Compact donnent accès aux bornes du curseur, au [remplissage proportionnel avec pourcentage facultatif](docs/cartes.md#compact) et aux actions de l’icône. Compact, Carré, Panneau et En-tête disposent aussi de réglages de disposition et d’apparence qui peuvent remplacer des styles locaux. Les scènes Signature Hue peuvent lire la sélection courante depuis une entité et vérifier l’état de la lumière associée.

Les popups Bubble existantes restent prises en charge. Des cartes Signature autonomes installées à l’intérieur de ces popups n’ont besoin d’aucun module Bubble de présentation.
