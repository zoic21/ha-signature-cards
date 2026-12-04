# Vérifier Signature sur une installation de test

Les exemples de ce dépôt utilisent des helpers et trois lecteurs multimédias fictifs. La vue de comparaison affecte les mêmes entités aux cartes Bubble et aux cartes Signature. Les actions modifient ces helpers, ce qui permet de vérifier les commandes jusque dans le backend.

## Résultats de la V1

Essais du 4 décembre 2026 dans une instance dédiée de **Home Assistant Core 2026.12.0**, frontend **20261125.4**, avec **Bubble Card 3.4.3** et l’intégration **Alert Manager 2.8.2**. Les distributions Bubble utilisées sont Compact 1.7.0, Square 2.1.0, Group 1.2.0 et le module de badges Alert Manager 3.8.0. Le fichier testé est identique au bundle de la V1.

| Contrôle | Résultat dans Home Assistant |
|---|---|
| Compact et Square | Même température, même unité, même humidité et mêmes hauteurs que les témoins, respectivement 56 et 120 px. La précision du secondaire suit la préférence Home Assistant, par exemple 48,0 % contre 48 % dans le témoin. |
| Commandes | Niveau 40 → 45 → 40 via les deux interfaces. Extinction de la télévision, disparition et réapparition de l’activité, pause et reprise, volume réel de 41 à 42 %. La tuile ouvre aussi le dialogue de détails natif. |
| Badges | Sur une alerte provenant du secondaire, les deux rendus passent par « en attente », « active » et « résolue ». Une alerte de pack apparaît uniquement après activation du pack. L’entité exclue garde son affichage habituel. |
| Activités | Une rangée de 52 px et des commandes de 44 px aux largeurs de 390, 1024 et 1440 px. À 390 px, les trois appareils défilent horizontalement. À 1024 et 1440 px, ils sont visibles ensemble. |
| Tableau de bord en 1024 × 768 | Sur les vues jumelles, la dernière tuile finit à 761,2 px avec Signature et à 765,2 px avec Bubble. Aucune des deux pages ne défile verticalement. Les deux utilisent le même espacement vertical de 4 px. |
| Éditeur | Les quatre formulaires natifs s’affichent. Les cinq changements effectués sont émis chacun une fois. Les options YAML avancées sont conservées. |
| Navigateur | Les 13 scénarios passent sous Chromium. Aucune exception JavaScript ni erreur HTTP sur la vue de comparaison. Le journal conserve deux réponses WebSocket attendues du banc, une extension Bubble facultative absente et un capteur de test absent du registre. |

La comparaison utilise les modes clair et sombre et des dimensions de navigateur simulées. L’essai physique dans Safari ou sur un iPad reste à effectuer. Le temps de chargement global du tableau de bord n’a pas été mesuré.

[Comparaison sombre](images/comparaison-sombre.png) · [Comparaison claire](images/comparaison-clair.png) · [Alerte sur le secondaire](images/comparaison-alerte.png) · [Vue tablette Signature](images/tablette-1024.png) · [Même vue avec Bubble](images/tablette-bubble-1024.png) · [Relevé des 13 scénarios et empreinte du bundle](resultats-ha.json)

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

Pour les deux vues tablette, copiez aussi [tablet-theme.yaml](../tests/fixtures/tablet-theme.yaml) dans votre répertoire de thèmes, chargez ce répertoire via `frontend.themes` et rechargez les thèmes. Les vues `/signature-qa/tablette` et `/signature-qa/tablette-bubble` sélectionnent le thème « QA tablette ».

## Manipulations à reproduire

| Essai | Manipulation et résultat attendu |
|---|---|
| Mesure et secondaire | Les deux colonnes donnent 21,3 °C et 48 % d’humidité. Le séparateur décimal suit la langue du frontend. |
| Commande numérique | Cliquer sur + côté Bubble puis − côté Signature. Le helper de niveau passe de 40 à 45 puis revient à 40. |
| Badges | Régler `input_number.lab_humidity_source` à 89. Sur la Square, le badge en attente devient actif. En remettant le helper à 48, le badge disparaît. |
| Activités | Mettre en pause le lecteur, reprendre la lecture, ajuster le volume puis éteindre la télévision. Les deux listes reflètent le même état. La rangée Signature donne directement accès aux commandes. |
| Tablette et téléphone | Ouvrir `/signature-qa/activites`. Vérifier la hauteur de la rangée et son défilement horizontal en réduisant la largeur. |

## Contrôles de développement

Depuis la racine du dépôt, `npm ci` installe le compilateur verrouillé, `npm test` lance les tests unitaires et `npm run check` vérifie que le JavaScript distribué correspond aux sources. Après modification des sources, `npm run build` régénère le fichier utilisé par Home Assistant.

Les tests de navigateur dans [tests/browser](../tests/browser) couvrent en complément 36 comparaisons Compact, 64 combinaisons de rendu Square et les interactions du carrousel à huit largeurs. Les commentaires en tête de chaque script précisent les variables de chemin vers le dépôt Bubble de référence et le navigateur.
