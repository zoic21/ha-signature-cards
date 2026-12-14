# Guide de style des cartes Signature

Pour ajouter une carte, commencer par le rôle de son contenu. Un nom d’équipement, une consigne et une légende ont chacun une taille de référence. Deux cartes voisines peuvent ainsi présenter les mêmes informations avec la même hiérarchie, même si leurs hauteurs diffèrent.

Les mesures ci-dessous sont les valeurs par défaut en pixels CSS. Dans un thème Home Assistant, la clé YAML `signature-name-font-size` devient la propriété CSS `--signature-name-font-size`. Les dimensions propres à une disposition, comme le retrait d’une Compact, restent dans le composant.

## Typographie

| Rôle | Taille et graisse par défaut | Variable de taille ou exemple |
| --- | --- | --- |
| Titre de page | 38 px, 700. À 600 px de largeur de conteneur ou moins, 32 px | `--signature-header-font-size` et `--signature-header-small-font-size` |
| Titre de section de l’En-tête | 18 px, 600 | `--signature-title-font-size` |
| Nom d’équipement ou de pièce | **14 px, 600** | `--signature-name-font-size` |
| État secondaire | 13 px, généralement 400, couleur de texte secondaire | `--signature-secondary-font-size` |
| Légende, détail d’activité, libellé de commande | 12 px. Texte courant en 400, état mis en avant en 600 | `--signature-caption-font-size` |
| Annotation dense | 11 px. Poids d’une bobine, étape d’impression ou légende sous une commande de panneau | `--signature-legend-font-size` |
| Mesure principale | 28 px, 500 sur Carré et Flux. 20 px, 500 sur Compact en mode valeur | `--signature-value-font-size` et `--signature-compact-value-font-size` |
| Température ambiante mise en avant | 30 px, 500. La Pièce réduit la taille selon la largeur disponible | `--signature-temperature-font-size` |
| Unité d’une mesure | 16 px sur Carré et Flux, 13 px pour la température ambiante. Graisse 400, couleur secondaire | `--signature-value-unit-font-size` et `--signature-temperature-unit-font-size` |

La police suit `--signature-font-family`, puis `--ha-font-family-body`, puis la pile système. Les graisses de référence sont 400, 500, 600 et 700 (`--signature-font-weight-normal`, `-medium`, `-semibold` et `-bold`). Un bouton qui contient une valeur ou un titre hérite de la police de la carte. Aligner nombre et unité sur la ligne de base et utiliser `tabular-nums` pour les mesures ou horloges qui changent en place.

Pour un nom, prévoir une hauteur de ligne adaptée aux lettres descendantes et aux accents. Compact utilise 1,35 pour le nom et 1,25 pour l’état. Le carrousel utilise 1,2 sur ses deux lignes. Une valeur de Carré utilise 1,1. En largeur réduite, laisser le nom revenir à la ligne sur Thermostat et Volet. Dans une pastille d’activité, réserver la place de la commande et de l’horloge avant de tronquer le libellé.

### Variantes de lecture

- **Carré** donne la priorité à la mesure. Son titre discret mesure 13 px par défaut (taille de légende + 1 px), en graisse 500.
- **Thermostat et Volet** utilisent une consigne de 16 à 25 px sur la réglette. Le cadran de thermostat passe de 22 à 25 px à partir de 210 px de largeur. Le volet illustré affiche normalement 22 px, l’humidificateur 24 px.
- **Jauge** adapte la mesure entre 16 et 31 px selon la largeur du cadran.
- **Imprimante 3D** en présentation classique aligne la progression, le temps restant et la couche à 20 px, avec les unités et les cibles à 13 px. Les mesures passent à 16 px lorsque la carte mesure 320 px ou moins. La variante combinée place la progression dans la pastille d’état et adapte les valeurs du résumé et les pourcentages de l’AMS entre 14 et 18 px.
- **En-tête de pièce, scène Hue ou lecteur multimédia** peuvent employer un titre de bannière ou une légende selon la disposition. Réutiliser la variante correspondante quand ce rôle existe déjà.

## Surfaces, arrondis et séparateurs

Les valeurs communes du cadre sont définies dans [card-style.js](../src/card-style.js). Chaque carte résout ces valeurs dans son propre Shadow DOM. Une modification de thème s’applique aussi aux cartes déjà affichées.

| Élément | Valeur de référence | Application |
| --- | --- | --- |
| Fond | `--signature-card-background`, puis `--ha-card-background`, puis `--card-background-color` | Surface de la tuile. En-tête transparent et barre de navigation translucide ont leur propre traitement. |
| Bord extérieur | 1 px, couleur du texte primaire à 5 % par défaut | `--signature-card-border-color` permet au thème de changer la couleur. |
| Arrondi extérieur | **22 px** | `--signature-card-border-radius`. Une surface d’action qui couvre l’intérieur d’une bordure de 1 px suit un rayon de 21 px. |
| Ombre de carte | `0 2px 10px rgb(0 0 0 / 3.5%)` en dernier recours | `--signature-card-box-shadow`, puis `--ha-card-box-shadow`. |
| Icône de tuile standard | Boîte de 36 × 36 px, rayon de 12 px, pictogramme de 22 px | Compact, Carré, Pièce et Flux. `--signature-icon-border-radius` règle le rayon. Les petites boîtes de commande et les badges ont leur propre géométrie. |
| Commande arrondie | Rayon de 14 px sur les onglets météo, les sous-boutons Carré et les commandes d’imprimante | `--signature-control-border-radius`. Dans un groupe d’onglets avec 3 px de retrait, le rayon intérieur vaut 11 px. |
| Commande Compact | Rayon extérieur de la carte moins 10 px, soit 12 px par défaut | Les sous-boutons restent proportionnés à la ligne. |
| Badge circulaire | Rayon de 50 % | Le badge Alert Manager mesure 16 × 16 px, avec un pictogramme de 12 px. Le badge de mode d’un thermostat ou d’un volet mesure 15 × 15 px. |
| Séparateur en retrait | Trait de 1 px, retrait horizontal de 16 px, texte primaire à 8 % | `--signature-divider-inset` et `--signature-divider-color` pour les séparateurs de Pièce et Météo qui suivent ce motif. |

Utiliser les couleurs de texte primaire et secondaire de Home Assistant. Pour une couleur d’état, réutiliser la palette du thème et conserver le libellé ou l’icône qui donne son sens. Les teintes d’alerte, les illustrations et les palettes Hue se superposent à la surface de base.

## Marges et densité par carte

Le tableau donne le retrait **intérieur** du contenu. L’espace **entre** deux cartes appartient à la grille ou à la pile du tableau de bord. Pour une nouvelle disposition, partir de la famille la plus proche.

| Carte ou famille | Retrait et espacement de référence | Contrainte de disposition |
| --- | --- | --- |
| Compact | 5 px verticalement, 9 px horizontalement. 10 px entre icône et texte, 4 px entre commandes | Hauteur minimale de 56 px. La variante mesures utilise 9 × 12 px de retrait vertical × horizontal. |
| Carré | Contenu à 9 px du bord intérieur. 10 px entre colonnes, 3 px entre rangées | Hauteur minimale de 120 px en mode standard. |
| Pièce et Panneau | Pièce standard 8 px, plus 4 px de chaque côté du corps. Panneau classique 10 px verticalement et 12 px horizontalement | Pièce standard de 156 px minimum. Le panneau classique démarre à 118 px. Les variantes illustrées, média et bannière ont leurs propres grilles. |
| Thermostat et Volet | Réglette standard 7 px en haut et sur les côtés, 1 px en bas. Cadran et volet illustré 6 px en haut, 10 px sur les côtés, 7 px en bas | Les deux variantes hautes partagent une ligne de titre de 32 px minimum. Les boutons latéraux conservent une hauteur d’action de 44 px. |
| Planning | Retrait de 12 px, puis 10 × 8 px sous 360 px. Frises de 13 px sur sept lignes. | La fenêtre du thermostat garde les mêmes dimensions entre les écrans, jusqu’à 520 × 660 px. Sur petit écran, le contenu défile entre l’en-tête et les actions. La carte autonome garde sa hauteur automatique. Les créneaux ont une cible tactile de 44 px. Les six tuiles reprennent les couleurs de la frise et passent de trois à deux colonnes à 290 px et moins. |
| Humidificateur | 9 px en haut, 13 px sur les côtés, 10 px en bas | La réglette occupe 40 px de haut, les commandes de lumière 44 × 44 px. |
| Jauge et Détails | Retrait de 13 px, intervalle de 9 px entre les grandes sections | Détails sans en-tête réduit le retrait vertical à 7 px. |
| Imprimante 3D | Classique avec 13 px de retrait, puis 10 px à 320 px ou moins. En mode combiné, le retrait du résumé et de l’AMS va de 11 à 18 px. Les quatre bobines passent sur deux colonnes sous 280 px. | Caméra 16:9 en mode classique. En mode combiné, aperçu recadré à 2,1:1 ou 1,9:1 sur écran étroit, températures sous l’image. La lumière reste à côté d’Agrandir avec une cible tactile de 44 px. |
| Activités | Pastille standard 2 px verticalement, 6 px horizontalement. 7 px entre pastilles | Hauteur de 52 px, largeur selon le contenu. Sur le lecteur, garder 8 px de retrait visuel à gauche de la pochette et à droite du fond de la commande. |
| En-tête et Navigation | Titre de page 6 px en haut et en bas. Barre de navigation 6 px de retrait et 4 px entre éléments | Barre de 64 px de haut, boutons de 52 px. La vue réserve en bas la place occupée par la barre flottante. |
| Météo et Rose des vents | Conditions actuelles et barre d’onglets à 16 px des côtés. Rose des vents avec 16 px de retrait autour du contenu horizontal | Le bandeau météo compact occupe 52 px avec sa bordure. Le détail des prévisions et le graphique peuvent grandir. |
| Flux | 14 px autour du diagramme, 10 px sur les côtés en mode compact | Calculer la hauteur des rangées à partir des textes. Les lignes du schéma rejoignent le centre des nœuds. |
| Hue | Tuile lumière 4 px. Grille des scènes 2 px verticalement, 10 px horizontalement, 12 px entre colonnes | Ligne de scène de 44 px minimum. La variante animation reprend Compact. |

Pour choisir un nouvel intervalle, utiliser 4 px entre éléments d’une même commande, 8 px entre groupes proches et 12 à 16 px entre blocs distincts. Les écarts plus fins, par exemple les 3 px entre un nombre et son unité, servent à les lire ensemble. Pour les retraits latéraux, préférer `padding-inline`, `margin-inline` et `gap`.

## Interaction et vérification

- Distinguer la surface visible de la zone d’appui. Par exemple, la commande média des Activités garde une cible de 44 × 44 px et dessine son fond avec un retrait de 4 px. Centrer le pictogramme dans les deux axes.
- Si une surface a un survol, limiter la teinte à son arrondi. Le survol commun de Compact, Carré, Pièce, Panneau et Activités utilise `--signature-card-hover-opacity` (0,03 par défaut). Le focus clavier reste visible, y compris sur les commandes internes.
- Avant de valider un changement, comparer côte à côte une carte existante et la nouvelle en thème clair et sombre, en demi-largeur sur téléphone et sur tablette. Utiliser un nom avec accents et descendantes, une valeur avec unité, un badge actif et un état indisponible. Vérifier les marges, le retour à la ligne, le focus et la position des commandes lorsque la valeur change.
- Modifier la source partagée lorsque le changement concerne toutes les cartes qui l’utilisent. Pour une variante locale, documenter sa fonction et ses dimensions dans le tableau. Reconstruire ensuite le fichier distribué avec `npm run build` et vérifier son contenu avec `npm run check`. Le [test de cohérence visuelle](../tests/browser/card-style.cjs) vérifie le cadre et la typographie calculés, avec les valeurs par défaut puis après un changement de thème.
