# Signature Cards

Signature Cards fournit **13 cartes pour les tableaux de bord Home Assistant**. Une seule installation HACS ajoute toutes les cartes au sélecteur. Les cartes peuvent ouvrir des popups Bubble existantes ou fonctionner dans un tableau de bord sans Bubble Card.

![Vue Maison dans Home Assistant en 1024 × 768 avec météo, carrousel, confort, flux et navigation](docs/images/maison-signature-ipad-1.1.png)

## Installer avec HACS

1. Dans **HACS**, ouvrez le menu **⋮ → Dépôts personnalisés**.
2. Saisissez `https://github.com/zoic21/ha-signature-cards`, choisissez le type **Tableau de bord** (*Dashboard*) et cliquez sur **Ajouter**.
3. Recherchez **Signature Cards** dans HACS, ouvrez la fiche et cliquez sur **Télécharger**.
4. Rechargez la page de Home Assistant, ouvrez un tableau de bord en modification et cliquez sur **Ajouter une carte**. Recherchez **Signature**.

Si vous gérez vos ressources en YAML, ajoutez `/hacsfiles/ha-signature-cards/ha-signature-cards.js` à la liste `lovelace.resources` avec le type `module`. Si HACS a déjà enregistré la ressource, une seule entrée suffit.

Cette procédure utilise le dépôt personnalisé. Le référencement dans le catalogue HACS par défaut fait l’objet d’une admission distincte. [Guide des dépôts personnalisés HACS](https://www.hacs.xyz/docs/faq/custom_repositories/)

### Installation manuelle

1. Enregistrez le fichier compilé [ha-signature-cards.js](dist/ha-signature-cards.js) dans le dossier `www/` de votre configuration Home Assistant. Si vous créez le dossier `www/` pour la première fois, redémarrez Home Assistant.
2. Dans **Paramètres → Tableaux de bord → ⋮ → Ressources**, ajoutez `/local/ha-signature-cards.js` comme **Module JavaScript**. Si le menu **Ressources** est masqué, activez le mode avancé dans votre profil.
3. Rechargez la page du tableau de bord. [Enregistrement des ressources dans Home Assistant](https://contributors.home-assistant.io/frontend/custom-ui/resources/)

## Configurer une carte

Dans **Ajouter une carte**, recherchez **Signature** et choisissez directement une carte, par exemple **Signature Activités** ou **Signature Panneau**. Renseignez les entités et les réglages de la carte. Pour les configurations YAML, chaque carte a son propre type.

Pour convertir un dashboard Signature 1.x, remplacez `custom:signature-card` par le type correspondant à `layout` ou, pour Hue, à `preset`. Supprimez ensuite ces deux clés et conservez les autres réglages. Le [tableau de correspondance](docs/familles.md) couvre les 13 types.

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

Le carrousel expose directement les commandes prises en charge par les appareils. Une condition de visibilité sur un élément permet par exemple de masquer un lecteur éteint. Les exemples des 13 types figurent dans le [guide des cartes](docs/familles.md).

### Migration vers Signature Cards 3.0

Le type `custom:signature-irrigation` a été retiré. Pour conserver un tableau de bord d’arrosage, utilisez Signature Compact pour les commandes, un capteur template alimenté par `calendar.get_events` pour le prochain départ et les durées, et Signature Panneau pour le bilan. Une carte de graphique peut lire les durées quotidiennes dans un attribut du capteur.

## Badges Alert Manager

Avec [Alert Manager](https://github.com/zoic21/ha_alert_manager), Signature affiche un badge quand une règle personnalisée concerne une entité de la carte. Une alerte active a priorité sur une alerte en attente. Le carrousel place le badge sur l’activité concernée. La consultation détaillée et la gestion des alertes restent disponibles dans la carte dédiée d’Alert Manager.

Les sources par défaut sont `sensor.alert_manager_main_active` et `sensor.alert_manager_main_pending`. Sans ces capteurs, la carte fonctionne et le badge reste masqué. Pour désactiver la liaison sur une carte, ajoutez `alert_manager: false`.

## Documentation

- [Configurer les cartes, les badges, le PIN et les réactions](docs/familles.md)
- [Passer des modules Bubble à Signature Cards](docs/migration-1.1.md)
- [Consulter les essais, les comparaisons et les limites de la version 1.1](docs/validation-1.1.md)
- [Configurations détaillées de Compact, Carré et Activités](docs/cartes.md) et [rapport de validation 1.0](docs/validation.md).
- [Licence GPL-3.0](LICENSE)

## Personnalisation avancée

Le champ **CSS personnalisé** de l’éditeur (clé YAML `styles`) s’applique à une seule carte. Il accepte les modèles Jinja de Home Assistant. Chaque mise à jour conserve la feuille de style dans le Shadow DOM de la carte. Pour cibler un sous-bouton, donnez-lui une `css_class` puis utilisez le sélecteur `[data-classes~="nom"]`.

```yaml
type: custom:signature-compact
entity: sensor.releve
sub_buttons:
  - entity: input_select.programme
    type: select
    css_class: programme
styles: |
  [data-classes~="programme"] { font-weight: 600 }
```

| Option | Comportement |
| --- | --- |
| `compact.icon_actions` | Accepte `tap_action`, `hold_action`, `double_tap_action` et un `label` accessible. Les actions de surface restent configurées à la racine. |
| `compact.commands_only` | Affiche une rangée de commandes sans identité principale. Les sous-boutons partageant un `group_name` occupent un même groupe CSS `.lane[data-group]`. |
| `compact.range` | Curseur pour un helper `input_text`, `input_number` ou `number`. Configurer `entity`, `min`, `max`, `step`, et éventuellement `unit` et `label`. Pour un helper texte, `end_value` ajoute un dernier cran nommé après le maximum numérique. |
| `header.sub_buttons[].feedback_entity` | Lorsque l’état de cette entité contient un horodatage récent, le bouton porte l’attribut CSS `data-feedback` pendant `feedback_seconds` secondes (3 par défaut). |
| `activities.presentation: chips` | Résumé sur une ligne avec illustrations, compteur de débordement et action de surface. Les conditions des éléments restent actives. |
| `custom:signature-daily-history` | Tableau des variations Recorder d’une statistique cumulative. Paramètres principaux : `entity`, `days`, `visible_rows`, `positive_only`, `value_label`, `unit` et `units` pour la conversion Recorder. Le champ facultatif `popup` limite les requêtes à l’ouverture du fragment indiqué. |

### Configuration visuelle améliorée en 3.1

Les sous-boutons gardent un titre court dans l’éditeur, même si leur libellé est un modèle Jinja. Pour une mesure, sélectionnez l’entité puis **Afficher l’état**. Les options de décimales, zéros finaux et remplacement des valeurs indisponibles se trouvent dans **Apparence** du sous-bouton.

Les formulaires de Signature Compact donnent accès aux bornes du curseur, au remplissage proportionnel et aux actions de l’icône. Compact, Carré, Panneau et En-tête disposent aussi de réglages de disposition et d’apparence qui peuvent remplacer des styles locaux. Les scènes Signature Hue peuvent lire la sélection courante depuis une entité et vérifier l’état de la lumière associée.

Les popups Bubble existantes restent prises en charge. Des cartes Signature autonomes installées à l’intérieur de ces popups n’ont besoin d’aucun module Bubble de présentation.
