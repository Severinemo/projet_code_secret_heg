# Code secret en couleurs

Jeu solo de déduction : retrouver quatre couleurs dans le bon ordre en dix essais maximum.
**Version 1.3.0 · API 0.2 · PWA pour téléphone et ordinateur.**

**[Jouer](https://severinemo.github.io/projet_code_secret_heg/)** · [Installer](https://severinemo.github.io/projet_code_secret_heg/#installer) · [Résultats des tests](TESTS.md)

## État actuel

- Disponible : sélection des couleurs, indices, historique, règles, victoire/défaite et nouvelle partie.
- Installation avec nom et icône personnalisés ; jeu hors connexion après préparation du cache.
- Affichage à 375 px vérifié sur GitHub Pages ; installation et fonctionnement sur téléphone confirmés par l’utilisatrice.
- Réexécution du 18 décembre 2026 — version 1.3.0, commit [`c687292`](https://github.com/Severinemo/projet_code_secret_heg/tree/c687292027df971117581477fc972933f89ce65d) : quatre suites Node réussies ; 45 scénarios API / 483 contrôles et 16 parcours navigateur réussis sur GitHub Pages, dont le hors connexion.
- Limites : aucune sauvegarde de partie ; installation native non réexécutée, hors connexion sur téléphone physique et mise à jour installée à vérifier. Safari/Firefox, tactile natif, QR et accessibilité : détails des contrôles restants dans [TESTS.md](TESTS.md).
- Les résultats concernent les configurations testées, sans garantir tous les appareils et navigateurs.

## Jouer

Aucune installation n’est nécessaire pour jouer dans le navigateur.

1. Choisir quatre couleurs de gauche à droite, puis cliquer sur **Valider l’essai**.
2. Lire les indices à droite des pastilles dans **Vos essais**.
3. Ajuster la proposition jusqu’à trouver le code ou atteindre dix essais.
4. Utiliser **Nouvelle partie** pour effacer l’historique et recommencer.

Couleurs : **rouge, bleu, vert, jaune, orange et violet**. Les répétitions sont possibles ; le secret reste fixe.
- **Bien placée** : bonne couleur à la bonne position.
- **Mal placée** : couleur présente à une autre position.
- Chaque occurrence compte une seule fois ; les bien placées sont comptées en premier.
- Un essai incomplet ou interdit est refusé sans consommer d’essai ; la saisie est conservée.
- Après validation, les sélecteurs sont vidés et l’historique reste visible.
- Quatre bien placées donnent la victoire, même au dixième essai ; sinon, dix essais entraînent la défaite.
- Après la fin, aucun nouvel essai n’est accepté.

**Exemple :** pour un secret rouge–bleu–vert–jaune, proposer rouge–vert–bleu–orange donne **1 bien placée et 2 mal placées**.
Le secret réel est aléatoire : cet exemple n’annonce pas les indices d’une partie réelle.

## Installer l’application

![QR code vers le jeu et son guide d’installation](https://severinemo.github.io/projet_code_secret_heg/assets/qr-code-secret.png)

[QR code PNG](https://severinemo.github.io/projet_code_secret_heg/assets/qr-code-secret.png) · [SVG pour impression](https://severinemo.github.io/projet_code_secret_heg/assets/qr-code-secret.svg)

Scanner le QR code ouvre le [guide public](https://severinemo.github.io/projet_code_secret_heg/#installer), sans installer automatiquement l’application.
Ouvrir d’abord le site avec Internet dans un navigateur habituel, puis :
- **Android (Chrome/Edge)** : bouton « Installer Code secret » s’il apparaît, ou option d’installation du menu.
- **iPhone/iPad (Safari)** : Partager → Sur l’écran d’accueil ; activer « Ouvrir comme app web » si proposé, puis Ajouter.
- **Ordinateur (Chrome/Edge)** : bouton, icône de la barre d’adresse ou menu d’installation.
- **Mac (Safari compatible)** : Fichier → Ajouter au Dock.

Le nom court est **Code secret** ; l’icône représente quatre pastilles colorées sur fond vert sombre.
Les menus varient selon le navigateur ; l’utilisation dans un onglet reste possible.

Attendre le message confirmant que le jeu est prêt hors connexion avant de couper Internet.
Effacer les données du site supprime le cache. Recharger ou rouvrir le jeu commence une nouvelle partie.
Une mise à jour préparée attend la fermeture de toutes les fenêtres du jeu ; rouvrir ensuite avec Internet.

## Vérifier

Les résultats, versions, commits, échecs observés et contrôles non réalisés sont conservés dans [TESTS.md](TESTS.md).
Le [testeur API](testeur-api/) contient son mode d’emploi et les rapports détaillés du 18 décembre 2026.

Avec Node.js, depuis la racine du projet, lancer les suites sans dépendance JavaScript externe :
```sh
node engine.test.js
node api.test.js
node app.test.js
node pwa.test.js
```
Si npm est installé, `npm test` lance les quatre suites.
Les tests d’interface simulée ne remplacent pas les contrôles visuels et les essais sur appareils.

Pour vérifier l’API, ouvrir le [mode test](https://severinemo.github.io/projet_code_secret_heg/?test=1).
Il commence sans partie : utiliser **Nouvelle partie** ou `await window.codeSecretTest.startGame()`.
L’objet `window.codeSecretTest` est absent du mode normal.
Voir le [contrat API 0.2](https://docs.google.com/document/d/1hxqc3QfG0PTknulNIisBvg-0h0W7CjRe6eHC1q_jBYU/edit) et l’exemple conservé dans [TESTS.md](TESTS.md#api-de-test--version-120).

## Se repérer

| Fichier ou dossier | Rôle |
| --- | --- |
| `index.html`, `style.css` | Structure, règles affichées et présentation. |
| `engine.js` | Moteur du jeu et calcul des indices. |
| `controller.js`, `app.js` | Partie commune à l’API et à l’interface, commandes et historique. |
| `manifest.webmanifest`, `pwa.js`, `pwa.css` | Identité de l’application et aide à l’installation. |
| `sw.js`, `assets/` | Cache hors connexion, icônes et QR code. |
| `*.test.js`, `testeur-api/` | Suites automatisées, testeur publié et rapports. |
| `generate-assets.py`, `requirements-assets.txt` | Génération et relecture des images et du QR code. |
| `AGENTS.md`, `TESTS.md` | Consignes de travail et historique des vérifications. |

La branche `main` contient les sources ; `gh-pages` alimente le site. Une modification de `main` seule ne met pas le jeu en ligne.
Pour modifier un fichier précaché, changer `RELEASE` dans `sw.js`, adapter `ASSETS` et les identifiants CSS/JS concernés.
Pour les essais locaux de la PWA, servir le dossier en HTTP sur localhost ; ne pas ouvrir directement `index.html` avec `file://`.
Pour régénérer les images : `python -m pip install -r requirements-assets.txt`, puis `python generate-assets.py`.
Ces outils Python ne sont pas nécessaires pour jouer.

Source des règles : annexe « Règles communes », référence `code-couleurs-1.0`, du [document de projet](https://docs.google.com/document/d/17RUqUnEvIilitiNSY1kbK0QT7vBVcUeAT3L6ONJN8XU/edit).
Documentation complémentaire : [PWA — MDN](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable) · [Installation iPhone — Apple](https://support.apple.com/fr-fr/guide/iphone/iphea86e5236/ios).

## Versions publiées et étapes de conception

Les commits ci-dessous ont fait l’objet d’un déploiement GitHub Pages réussi, vérifié dans [GitHub Actions](https://github.com/Severinemo/projet_code_secret_heg/actions).
Chaque lien ouvre les fichiers à ce commit précis ; l’identifiant complet figure dans son URL.

| Date | Version | Évolution | Commit publié sur GitHub Pages |
| --- | --- | --- | --- |
| 18/11/2026 | 1.0 | Moteur, interface et premiers tests | [ea038fb](https://github.com/Severinemo/projet_code_secret_heg/tree/ea038fb8f0900511dab3c2f37afb93ae0996c13a) |
| 18/11/2026 | 1.0 | README : lien du jeu et publication ; jeu inchangé | [3117fbb](https://github.com/Severinemo/projet_code_secret_heg/tree/3117fbbdeab5f22e03211786e57df2ca59e9c492) |
| 25/11/2026 | 1.1 | Indices lisibles, pastilles agrandies, saisie réinitialisée | [43f2a92](https://github.com/Severinemo/projet_code_secret_heg/tree/43f2a920d457a049c6823f244c3fc6d4163a422c) |
| 25/11/2026 | 1.1 | Tableau d’indices déplacé à droite des pastilles | [7647ce8](https://github.com/Severinemo/projet_code_secret_heg/tree/7647ce8fd5c87f13608b6c681a546ac6bda7f408) |
| 25/11/2026 | 1.2 | API 0.2 partageant le moteur et la partie de l’interface | [904bfa8](https://github.com/Severinemo/projet_code_secret_heg/tree/904bfa81916a1314daa9467def7b715e8e17efaf) |
| 09/12/2026 | 1.2 | Correction du débordement mobile | [f7f74b3](https://github.com/Severinemo/projet_code_secret_heg/tree/f7f74b308e45852e4aa0f52002b981449cbda325) |
| 09/12/2026 | 1.2 | Lien CSS versionné pour charger le correctif | [1029854](https://github.com/Severinemo/projet_code_secret_heg/tree/102985428fd1caf8153c38b0c4f3a05db448904e) |
| 15/12/2026 | 1.3 | PWA, icônes, QR code, guide et cache hors connexion | [c687292](https://github.com/Severinemo/projet_code_secret_heg/tree/c687292027df971117581477fc972933f89ce65d) |

Le numéro de version n’a pas changé à chaque correction : utiliser le commit pour identifier exactement une publication.
Ces liens consultent les sources historiques ; l’adresse du jeu ouvre la version actuellement déployée.
Les commits des sources sur `main` peuvent différer de ceux de publication sur `gh-pages` ; leur correspondance est conservée dans [TESTS.md](TESTS.md).
**18 décembre 2026 :** réexécution sur la version 1.3.0 / `c687292` ; résultats, détail « 1 essai(s) » et contrôles restants dans [TESTS.md](TESTS.md). Les essais précédents, dont le retour sur iPhone physique, sont conservés.

## Aide et contribution

Projet géré par **Severinemo**. Signaler les problèmes dans les [Issues du dépôt](https://github.com/Severinemo/projet_code_secret_heg/issues).
Préciser l’appareil, le navigateur, les actions, le résultat attendu et le résultat observé ; joindre une capture si utile.
Avant toute modification, lire [AGENTS.md](AGENTS.md), limiter le changement à la demande et préserver le travail existant.
Exécuter les contrôles pertinents, consigner leurs résultats et leurs limites dans `TESTS.md`, puis créer un commit.
Publier uniquement avec autorisation.
