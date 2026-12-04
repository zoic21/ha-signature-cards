# Signature Cards

Signature réunit trois présentations dans une seule carte pour les tableaux de bord Home Assistant. **Compact** affiche un état ou une commande sur une ligne. **Carré** donne plus de place à une mesure, à son unité et à une illustration. **Activités** rassemble plusieurs équipements dans un carrousel horizontal de 52 px de haut, avec les commandes directement sur la ligne. Les trois fonctionnent sans Bubble Card.

![Cartes Signature Compact, Carré et Activités dans un tableau de bord Home Assistant](docs/images/apercu.png)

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

Dans l’éditeur visuel, choisissez la **Présentation**, puis l’entité ou les équipements à afficher. Vous pouvez ajuster les illustrations et les actions, ajouter des sous-boutons ou réordonner les activités. Pour un réglage avancé, ouvrez l’éditeur de code de la même carte.

Chaque exemple ci-dessous représente une carte indépendante. Remplacez les identifiants par ceux de votre installation.

### Compact · état d’un capteur sur une ligne

```yaml
type: custom:signature-card
layout: compact
compact_mode: value
entity: sensor.indoor_air_quality
name: Air intérieur
```

### Carré · température extérieure

```yaml
type: custom:signature-card
layout: square
entity: sensor.outdoor_temperature
name: Extérieur
icon: mdi:thermometer
```

### Activités · lecture et volume

```yaml
type: custom:signature-card
layout: activities
items:
  - entity: media_player.streaming_box
    name: Lecteur multimédia
    control: play_pause
  - entity: media_player.amplifier
    name: Amplificateur
    control: volume
```

Un appareil doit exposer la commande dans Home Assistant pour qu’elle soit utilisable. Omettez `control` pour laisser Signature choisir la commande selon les capacités de l’appareil. Ajoutez une condition de visibilité à un élément pour l’afficher seulement lorsqu’il est actif.

## Badges Alert Manager

Avec [Alert Manager](https://github.com/zoic21/ha_alert_manager), Signature affiche un badge quand une règle personnalisée concerne une entité de la carte. Une alerte active a priorité sur une alerte en attente. Le carrousel place le badge sur l’activité concernée. La consultation détaillée et la gestion des alertes restent disponibles dans la carte dédiée d’Alert Manager.

Les sources par défaut sont `sensor.alert_manager_main_active` et `sensor.alert_manager_main_pending`. Sans ces capteurs, la carte fonctionne et le badge reste masqué. Pour désactiver la liaison sur une carte, ajoutez `alert_manager: false`.

## Documentation

- [Configurations, commandes et passage depuis les modules Bubble](docs/cartes.md)
- [Comparaisons avec Bubble, essais dans Home Assistant et limites vérifiées](docs/validation.md)
- [Licence GPL-3.0](LICENSE)
