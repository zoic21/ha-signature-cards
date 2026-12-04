# Vérifier Signature sur une installation de test

Les exemples de ce dépôt utilisent des helpers et trois lecteurs multimédias fictifs. La vue de comparaison affecte les mêmes entités aux cartes Bubble et aux cartes Signature. Les actions modifient ces helpers, ce qui permet de vérifier les commandes jusque dans le backend.

## Reproduire le tableau de bord

1. Dans une instance de test, activez les packages Home Assistant et copiez [entities.yaml](../tests/fixtures/entities.yaml) sous `config/packages/signature_qa.yaml`. Les helpers de volume, de niveau et d’humidité ont des valeurs initiales connues.
2. Installez Signature Cards, Bubble Card et les distributions de référence [Signature Compact, Square, Group et Alert Manager](https://github.com/zoic21/ha_bubble_module). Enregistrez les deux cartes comme ressources JavaScript dans le mode utilisé par votre installation.
3. Copiez [dashboard.yaml](../tests/fixtures/dashboard.yaml) sous `config/dashboard-qa.yaml` et déclarez le tableau de bord ci-dessous. Redémarrez l’instance puis ouvrez `/signature-qa/comparaison`.
4. Pour tester les badges, installez l’intégration [Alert Manager](https://github.com/zoic21/ha_alert_manager) et importez la [règle d’humidité](../tests/fixtures/humidity-alert.yaml). Elle surveille le secondaire de la tuile « Intérieur ».

```yaml
homeassistant:
  packages: !include_dir_named packages

lovelace:
  dashboards:
    signature-qa:
      mode: yaml
      title: Signature QA
      filename: dashboard-qa.yaml
      show_in_sidebar: true
```

## Manipulations à reproduire

| Essai | Manipulation et résultat attendu |
|---|---|
| Mesure et secondaire | Les deux colonnes donnent 21,3 °C et 48 % d’humidité. Le séparateur décimal suit la langue du frontend. |
| Commande numérique | Cliquer sur + côté Bubble puis − côté Signature. Le helper de niveau passe de 40 à 45 puis revient à 40. |
| Badges | Régler `input_number.lab_humidity_source` à 89. Sur la Square, le badge en attente devient actif. En remettant le helper à 48, le badge disparaît. |
| Activités | Mettre en pause le lecteur, reprendre la lecture, ajuster le volume puis éteindre la télévision. Les deux listes reflètent le même état. La rangée Signature donne directement accès aux commandes. |
| Tablette et téléphone | Ouvrir `/signature-qa/activites`. Vérifier la hauteur de la rangée et son défilement horizontal en réduisant la largeur. |

## Contrôles de développement

Depuis la racine du dépôt, `npm ci` installe le compilateur verrouillé, `npm test` lance les tests unitaires et `npm run check` vérifie que le JavaScript distribué correspond aux sources. Après modification des sources, `npm run build` regénère le fichier utilisé par Home Assistant.
