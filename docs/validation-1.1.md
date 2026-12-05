# Validation de Signature Cards 1.1

Le banc utilise **Home Assistant Core 2026.12.0**, son frontend **20261125.4** en français et **Bubble Card 3.4.3**. Les deux tableaux de bord lisent les mêmes entités de test. Les commandes passent par Home Assistant, la rose des vents lit l’historique, le bilan utilise les statistiques de Recorder et l’arrosage interroge un calendrier local. Les appareils et les mesures sont synthétiques.

**Résultats du 5 décembre 2026.** Les 107 tests unitaires, 42 tests Chromium et 24 scénarios dans Home Assistant ont réussi. L’empreinte SHA-256 du JavaScript servi au frontend est `1a87416ac9dfd91790f7a170093079b1f748cc16b11e7232d1ac78877cc13d20`. Le relevé du navigateur ne contient aucune exception JavaScript. À chaque chargement du témoin Bubble, l’extension facultative Bubble Card Tools était absente et Bubble a chargé ses modules depuis le fichier YAML local. [Relevé complet des 24 scénarios](resultats-ha-1.1.json)

### Vue Maison

| Fenêtre Chromium | Mesure |
|---|---|
| 390 × 844 | Trois activités sur une rangée de 52 px. La troisième est accessible par défilement horizontal. |
| 1024 × 768 | Météo de 52 px et carrousel de 52 px. La dernière rangée finit à 656 px, le footer commence à 696 px. La hauteur du document est de 768 px et la molette ne fait pas défiler la page. En émulation tactile, les mêmes mesures ont été retrouvées et un appui sur la barre de navigation a ouvert la popup Bubble. |
| 1440 × 900 | Les trois activités sont visibles ensemble, dans une rangée de 52 px. |

[Maison Signature sur tablette](images/maison-signature-ipad-1.1.png) · [Vue témoin Bubble](images/maison-bubble-ipad-1.1.png) · [Carrousel sur téléphone](images/maison-mobile-1.1.png) · [Popup Bubble ouverte depuis Signature](images/popup-bubble-1.1.png)

## Comparaisons par famille

| Famille ou option | Vérifications |
|---|---|
| Tuiles et équipements | Comparaison de Compact et Carré avec leurs modules d’origine. Pour Pièce et Panneau, comparaison des mesures, boutons et densité, puis activation d’un équipement dans Home Assistant. Tests des variantes classique, illustrée, bandeau et média. |
| Activités | Une seule rangée de commandes. À petite largeur, le troisième appareil est accessible en faisant défiler la rangée horizontalement. Contrôle du lecteur de test en pause et en lecture, puis ouverture de la popup Bubble existante présentant les trois appareils. |
| Structure | Titre de page, titre de section et barre flottante. Vérification du chemin sélectionné, de l’ouverture de la popup, des badges des sous-boutons et de l’espace entre la dernière rangée et la navigation. Un titre sans raccourcis utilise moins de hauteur que chez Bubble. |
| Météo | Comparaison des trois présentations Bubble et du bandeau compact Signature. Contrôle du calendrier des prévisions, des unités, des rafales et du sens du vent. La rose affiche les observations enregistrées même si le capteur instantané devient indisponible. Des tests de reconnexion vérifient la reprise après une erreur de prévisions ou d’historique. |
| Flux et bilans | Comparaison des six positions et du sens des flèches à quatre largeurs, en clair et en sombre. Dans Home Assistant, deux compteurs enregistrés donnent la même répartition de **40 % réseau et 60 % solaire** dans les deux bilans. Des scénarios de calcul supplémentaires couvrent charge, décharge et revente. |
| Préréglages Hue et Arrosage | Vérification des états de lampe, de la luminosité, des scènes et de la disposition du groupe. Comparaison des rôles arrosage avec le module distribué, puis lecture du prochain départ et de l’historique dans un calendrier Home Assistant. |
| PIN et Réactions | Essais d’annulation, de code erroné et de validation, puis vérification du nombre d’actions reçues. Des tests combinent les deux options et retirent une réaction ou changent de vue, d’utilisateur ou de connexion pendant la saisie du code. |
| Badges Alert Manager | Dans Home Assistant, des capteurs de test reproduisant les attributs d’Alert Manager ont déclenché puis retiré le badge sur la mesure d’humidité de Pièce et sur la source réseau du Schéma de flux. [Badges sur les deux cartes](images/badges-alertes-1.1.png) |
| Éditeur | Les cinq familles et les deux préréglages sont chargés via le composant public. Les tests contrôlent la conservation de la configuration YAML avancée et la transmission des modifications. Depuis l’éditeur Lovelace, les six positions du flux, le PIN et une réaction ont été configurés, enregistrés puis relus. [Capture de l’éditeur](images/editeur-flux-1.1.png) |

## Conditions de l’essai

Les essais de dimensions utilisent Chromium avec des fenêtres de téléphone, de tablette et d’ordinateur. Un iPad physique et Safari restent à tester. Les résultats décrivent les cartes et les entités du banc. Le temps de chargement global et la consommation mémoire d’une installation domestique n’ont pas été mesurés.

[Reproduire le test dans Home Assistant](../tests/live/README.md) · [Configurer les familles](familles.md) · [Migrer les douze modules Bubble](migration-1.1.md)
