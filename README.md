# Signature Cards

Signature Cards 1.2 réunit **douze présentations dans cinq familles**, avec une seule carte à installer dans Home Assistant et un seul type YAML, `custom:signature-card`. Les préréglages Hue et Arrosage ajoutent des fonctions spécialisées à Compact et Panneau. Les popups Bubble existantes peuvent rester accessibles depuis un bouton. Les présentations Signature fonctionnent aussi dans un tableau de bord sans Bubble Card.

| Famille dans l’éditeur | Présentations | À quoi elles servent |
| --- | --- | --- |
| Tuiles et équipements | Compact, Carré, Pièce, Panneau | Afficher un appareil, une mesure, les commandes d’une pièce ou un lecteur multimédia |
| Activités | Carrousel | Piloter les équipements actifs sur une ligne de 52 px |
| Structure du dashboard | En-tête, Barre de navigation | Organiser les sections et passer d’une vue à l’autre |
| Météo | Prévisions, Rose des vents | Afficher les prévisions et explorer le vent enregistré |
| Flux et bilans | Schéma de flux, Bilan journalier | Visualiser les flux instantanés et la répartition de la consommation du jour |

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

Dans **Ajouter une carte → Signature**, choisissez la **Famille** puis la **Présentation**. La famille **Activités** ouvre directement le carrousel. Pour piloter des lumières Hue ou suivre l’arrosage, ouvrez **Tuiles et équipements**, choisissez **Compact** ou **Panneau**, puis le **Préréglage**. Renseignez les entités et les réglages proposés et enregistrez la carte. L’éditeur de code accepte aussi les configurations YAML.

Pour insérer le carrousel entre la météo et la section Confort, ajoutez cette carte à la vue et remplacez les deux identifiants par ceux de votre installation.

```yaml
type: custom:signature-card
layout: activities
items:
  - entity: media_player.lab_stream
    name: Apple TV Salon
    control: play_pause
  - entity: media_player.lab_amp
    name: Amplificateur
    control: volume
```

Le carrousel expose directement les commandes prises en charge par les appareils. Une condition de visibilité sur un élément permet par exemple de masquer un lecteur éteint. Retrouvez les exemples Compact, Carré et les neuf autres présentations dans le [guide des familles](docs/familles.md).

## Badges Alert Manager

Avec [Alert Manager](https://github.com/zoic21/ha_alert_manager), Signature affiche un badge quand une règle personnalisée concerne une entité de la carte. Une alerte active a priorité sur une alerte en attente. Le carrousel place le badge sur l’activité concernée. La consultation détaillée et la gestion des alertes restent disponibles dans la carte dédiée d’Alert Manager.

Les sources par défaut sont `sensor.alert_manager_main_active` et `sensor.alert_manager_main_pending`. Sans ces capteurs, la carte fonctionne et le badge reste masqué. Pour désactiver la liaison sur une carte, ajoutez `alert_manager: false`.

## Documentation

- [Configurer chaque présentation, les préréglages, les badges, le PIN et les réactions](docs/familles.md)
- [Passer des modules Bubble à Signature Cards 1.1](docs/migration-1.1.md)
- [Consulter les essais, les comparaisons et les limites de la version 1.1](docs/validation-1.1.md)
- La version 1.0 proposait Compact, Carré et Activités. Ses [configurations détaillées](docs/cartes.md) et son [rapport de validation](docs/validation.md) documentent cette première version.
- [Licence GPL-3.0](LICENSE)

## Personnalisation avancée

Le champ **CSS personnalisé** de l’éditeur (clé YAML `styles`) s’applique à une seule carte. Il accepte les modèles Jinja de Home Assistant. Chaque mise à jour conserve la feuille de style dans le Shadow DOM de la carte. Pour cibler un sous-bouton, donnez-lui une `css_class` puis utilisez le sélecteur `[data-classes~="nom"]`.

```yaml
type: custom:signature-card
layout: compact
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
| `layout: daily_history` | Tableau des variations Recorder d’une statistique cumulative. Paramètres principaux : `entity`, `days`, `visible_rows`, `positive_only`, `value_label`, `unit` et `units` pour la conversion Recorder. Le champ facultatif `popup` limite les requêtes à l’ouverture du fragment indiqué. |
