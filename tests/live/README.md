# Rejouer les comparaisons dans Home Assistant

La suite pilote le vrai frontend et modifie les helpers du tableau de bord de test. Utilisez une instance dédiée avec Home Assistant Core 2026.12, un compte administrateur de test, le frontend français, le système métrique et le fuseau Europe/Paris. Activez `history:` et `recorder:`. Le calendrier local et les statistiques ont besoin de conserver leurs données entre les visites.

## Tableau de bord

1. Activez les packages et copiez [entities.yaml](../fixtures/entities.yaml) et [families_entities.yaml](../fixtures/families_entities.yaml) dans deux fichiers du dossier `config/packages/`. Copiez [families-dashboard.yaml](../fixtures/families-dashboard.yaml) vers `config/families.yaml`.
2. Créez un code numérique réservé au test et affectez-le à `QA_PIN` dans le terminal qui lancera les essais. Calculez son SHA-256 avec `printf %s "$QA_PIN" | sha256sum`. Dans la **copie** du tableau de bord, remplacez `REPLACE_WITH_QA_PIN_SHA256` par les 64 caractères du condensat.
3. Enregistrez le JavaScript compilé de Signature Cards dans `config/www/signature.js` et la distribution Bubble Card 3.4.3 dans `config/www/bubble-card.js`. Installez dans Bubble les modules Signature du [dépôt de référence](https://github.com/zoic21/ha_bubble_module/tree/53a1fd5a45cdefc95e7bce674bce2f3ac944ba1e). Le projet fournit la distribution YAML de chaque module sous `dist/`.
4. Déclarez le tableau de bord et ses deux ressources, puis redémarrez Home Assistant.

```yaml
homeassistant:
  packages: !include_dir_named packages

lovelace:
  resource_mode: yaml
  resources:
    - {url: /local/signature.js, type: module}
    - {url: /local/bubble-card.js, type: module}
  dashboards:
    signature-families:
      mode: yaml
      title: Signature Families
      filename: families.yaml
      show_in_sidebar: true
```

5. Dans **Paramètres → Appareils et services**, ajoutez **Calendrier local** et créez **QA Garden**. Vérifiez que son identifiant est `calendar.qa_garden`. Exportez `HA_URL`, `HA_TOKEN` et `QA_PIN` dans l’environnement du terminal. `HA_TOKEN` est un jeton de l’instance de test.
6. Depuis la racine du dépôt, lancez `python3 tests/live/seed-families.py`. Le script ajoute deux événements « Potager » de douze minutes, fait varier la direction du vent, puis augmente deux fois la source des compteurs. Il attend les deux clôtures d’intervalle de Recorder nécessaires aux statistiques.

## Navigateur

La suite utilise Playwright du dépôt des modules Bubble. Depuis sa copie au commit de référence, lancez `npm ci` et `npx playwright install chromium`. Affectez ensuite le chemin absolu de son dossier `node_modules` à `NODE_PATH`. Lancez les commandes suivantes depuis le dépôt des cartes.

```bash
export QA_OUTPUT="$(mktemp -d)"
node tests/live/families.cjs
```

La sortie indique le résultat de chaque scénario. Le dossier `QA_OUTPUT` contient les captures et `resultats.json`, avec les mesures et l’empreinte du JavaScript servi. `CHROMIUM` peut désigner un exécutable de navigateur déjà installé. `QA_SIGNATURE_RESOURCE` permet d’utiliser une autre URL de ressource dans la même instance.
