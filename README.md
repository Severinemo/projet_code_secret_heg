# Code secret en couleurs

Un jeu solo de déduction inspiré du Mastermind : retrouver une combinaison de quatre couleurs en dix essais maximum.

## État actuel

**Contrôle du 18 décembre 2026.** Le [dossier du testeur](testeur-api/) contient le script, son mode d’emploi et le bilan détaillé de la version publiée.

**Version 1.3.0 — 15 décembre 2026 :** ajout de la préparation PWA, des icônes personnalisées, du guide d’installation et du QR code. Les règles et l’API 0.2 sont conservées. Voir « Installer l’application » et le bilan PWA pour les contrôles et les limites.

**Mise à jour du 9 décembre 2026 — correctif mobile vérifié sur GitHub Pages à 375 px :** aucun débordement après chargement du CSS versionné, tableau conservé à droite des pastilles. Les observations initiales ci-dessous sont conservées ; voir le bilan détaillé « Correctif mobile à 375 px et chargement du CSS » dans « Vérifier ».


**Version 1.2.0 avec API 0.2 — 25 novembre 2026.** [Ouvrir le jeu en mode test](https://severinemo.github.io/projet_code_secret_heg/?test=1). Le bilan 1.1 ci-dessous est conservé à titre historique.

**Version 1.1.0 — 25 novembre 2026.** Sources et tests disponibles dans ce dépôt ; publication via la branche `gh-pages`. Le résultat du déploiement est consultable dans [GitHub Actions](https://github.com/Severinemo/projet_code_secret_heg/actions).

- **Disponible :** application web publiée sur GitHub Pages, sélection de quatre couleurs, validation des propositions, calcul des indices, historique des essais, règles affichées, détection de victoire ou de défaite et lancement d’une nouvelle partie.
- **Limites connues :** la présentation est conçue pour ordinateur et smartphone, mais son affichage et ses interactions n’ont pas encore été vérifiés dans un navigateur. La partie n’est pas sauvegardée : recharger la page lance une nouvelle partie. La copie de préparation locale se trouve dans `Code secret/version-1.1` ; les anciens fichiers du dossier parent n’ont pas été remplacés.
- **Prévu :** vérifier le fonctionnement dans un navigateur sur ordinateur et smartphone, notamment la lisibilité, l’utilisation au clavier et les commandes tactiles.

## Commencer

Ouvrir [Code secret en couleurs](https://severinemo.github.io/projet_code_secret_heg/) dans un navigateur web. Aucune installation n’est nécessaire pour jouer.

1. Choisir une couleur pour chacune des quatre positions, de gauche à droite.
2. Cliquer sur **Valider l’essai**. Après un essai accepté, la saisie est vidée ; si moins de quatre couleurs sont choisies, les choix sont conservés et un message demande de compléter la proposition.
3. Consulter le tableau « Bien placées / Mal placées » et les essais précédents pour préparer la proposition suivante.
4. Continuer jusqu’à trouver le code ou atteindre dix essais.
5. Cliquer sur **Nouvelle partie** pour recommencer.

Les six couleurs possibles sont **rouge, bleu, vert, jaune, orange et violet**. Une même couleur peut apparaître plusieurs fois dans le code.

Les indices indiquent :

- **Bien placées :** couleurs correctes à la bonne position.
- **Mal placées :** couleurs présentes dans le code, mais à une autre position.

Chaque occurrence ne compte qu’une fois, en donnant la priorité aux couleurs bien placées. Les indices ne révèlent pas les positions concernées.

Une proposition incomplète ou contenant une couleur non autorisée est refusée sans utiliser d’essai. Quatre couleurs bien placées donnent la victoire, même au dixième essai. Après la fin de partie, aucune nouvelle proposition ne peut modifier le résultat.

## Installer l’application — version 1.3.0

Nom complet : **Code secret en couleurs** ; nom court : **Code secret**. L’icône personnalisée reprend quatre pastilles colorées sur fond vert sombre. L’API reste en version **0.2** et les règles ne changent pas.

[Ouvrir le jeu et son guide d’installation](https://severinemo.github.io/projet_code_secret_heg/#installer).

![QR code : ouvrir Code secret et le guide d’installation](assets/qr-code-secret.png)

[Télécharger le QR code PNG](assets/qr-code-secret.png) · [Version SVG pour impression](assets/qr-code-secret.svg)

Le QR code encode exactement `https://severinemo.github.io/projet_code_secret_heg/#installer`, sans service de redirection ni suivi. Le scanner avec l’appareil photo du téléphone ouvre le site public et sa rubrique d’aide. Le QR code n’installe rien automatiquement.

1. Ouvrir le site avec une connexion Internet, dans un navigateur habituel plutôt que dans celui d’une messagerie.
2. **Android (Chrome ou Edge)** : utiliser « Installer Code secret » si le bouton apparaît, sinon l’option d’installation ou d’ajout à l’écran d’accueil du menu du navigateur.
3. **iPhone/iPad (Safari)** : Partager → Sur l’écran d’accueil / Ajouter à l’écran d’accueil ; activer « Ouvrir comme app web » si proposé, puis Ajouter.
4. **Ordinateur (Chrome ou Edge)** : bouton du jeu, icône d’installation dans la barre d’adresse ou menu d’installation. **Safari sur Mac compatible** : Fichier → Ajouter au Dock.
5. Confirmer dans le navigateur, puis ouvrir l’icône Code secret.

L’apparition du bouton dépend du navigateur. Sans proposition d’installation, les instructions restent visibles et le jeu fonctionne dans un onglet. L’installation finale appartient à l’utilisateur.

### Hors connexion et mises à jour

Attendre le message « Le jeu est prêt pour une prochaine ouverture hors connexion… ». Les fichiers du jeu, les règles, le guide et le QR code sont alors précachés sur cet appareil. Une première visite hors connexion ne suffit pas ; effacer les données du site supprime aussi le cache. **La partie n’est pas sauvegardée** : une ouverture ou un rechargement commence une nouvelle partie.

Le service worker est limité au dossier du projet. Son cache possède un nom propre à ce projet et à sa version ; il ne supprime pas les caches des autres sites. Les fichiers précachés sont servis ensemble pour une version donnée. Une mise à jour téléchargée attend la fermeture de toutes les fenêtres du jeu ; rouvrir ensuite avec Internet. Aucun rechargement forcé n’interrompt une partie.

Pour une future publication modifiant un fichier précaché, changer `RELEASE` dans `sw.js`, mettre à jour la liste `ASSETS` si nécessaire et les identifiants d’URL CSS/JS concernés. Tester sous HTTPS ou sur localhost ; une ouverture directe avec `file://` ne permet pas ce fonctionnement.

### Fichiers PWA

| Fichier | Rôle |
| --- | --- |
| `manifest.webmanifest` | Identité, nom, icônes, ouverture en fenêtre autonome et périmètre relatif compatible avec GitHub Pages. |
| `assets/icon.svg`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` | Icônes personnalisées, dont format Apple 180 px et variante pour découpe Android. |
| `pwa.js`, `pwa.css` | Bouton conditionnel, messages et présentation du guide, séparés du moteur. |
| `sw.js` | Précache des ressources, accès hors connexion et gestion des versions. |
| `assets/qr-code-secret.png`, `assets/qr-code-secret.svg` | QR code statique vers le guide public. |
| `pwa.test.js` | Contrôles du manifeste, des icônes, du service worker et des états du bouton. |
| `generate-assets.py`, `requirements-assets.txt` | Génération reproductible et relecture du QR code ; outils de développement uniquement. |

Pour régénérer les images : installer les dépendances avec `python -m pip install -r requirements-assets.txt`, puis lancer `python generate-assets.py`. Aucun de ces paquets n’est nécessaire pour jouer. Les tests JavaScript se lancent avec `npm test` ou séparément avec `node engine.test.js`, `node api.test.js`, `node app.test.js` et `node pwa.test.js`.

Références consultées : [installation PWA — MDN](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable), [installation dans Safari sur iPhone — Apple](https://support.apple.com/fr-fr/guide/iphone/iphea86e5236/ios).

## Exemple d’utilisation

Exemple illustratif, avec un code secret supposé égal à **rouge – bleu – vert – jaune** :

- **Entrée ou action :** sélectionner **rouge – vert – bleu – orange**, puis valider.
- **Résultat attendu :** la proposition apparaît dans l’historique avec **1 couleur bien placée et 2 mal placées**. Un essai est consommé.

Le rouge est bien placé. Le vert et le bleu sont présents, mais intervertis. L’orange n’appartient pas au code.

Dans une partie réelle, le code est choisi aléatoirement et reste caché : cette même proposition ne produit donc pas nécessairement ces indices.

## API de test — version 1.2.0

Implémentation du [contrat API 0.2](https://docs.google.com/document/d/1hxqc3QfG0PTknulNIisBvg-0h0W7CjRe6eHC1q_jBYU/edit), édition Google 1.5 du 28 octobre 2026, lue le 25 novembre 2026.

### Existant et écarts corrigés

Le moteur 1.1 calculait les indices et gérait les dix essais, mais ne fournissait pas l’objet global, les formats d’état, les promesses, l’état initial ni les erreurs du contrat. La version 1.2 ajoute `controller.js` : il détient une seule instance de `createGame`, utilisée aussi bien par les actions de l’interface que par l’API. Aucun moteur parallèle ni solution exposée n’est ajouté.

- `window.codeSecretTest` est exposé uniquement avec le paramètre `test=1`.
- `version` vaut `"0.2"` ; `getConfig()` et `getState()` sont synchrones.
- `startGame(options?)` et `submitGuess(guess)` renvoient des promesses résolues après mise à jour synchrone de l’interface.
- Le mode test démarre à `not-started`, avec zéro essai et les trois champs `last…` à `null`. Le mode normal conserve le démarrage automatique.
- Configuration, formats d’historique, priorités des refus, rejets de démarrage et copies indépendantes suivent le contrat.
- Les tableaux creux sont rejetés. Les saisies incomplètes dans l’interface sont transmises comme des propositions de moins de quatre couleurs, conservées et expliquées.
- L’historique et les règles de la version 1.1, notamment les indices à droite et la remise à zéro après validation, sont conservés.

### Utilisation locale et publication

Les sources et tests de cette version sont transférés depuis `Code secret/version-1.2`, commit local testé `e27a7e6fb77b128fe1c2dc3527b15626c878e575`. La publication passe par la branche `gh-pages` ; son résultat est consultable dans [GitHub Actions](https://github.com/Severinemo/projet_code_secret_heg/actions).

- [Jeu normal](https://severinemo.github.io/projet_code_secret_heg/)
- [Jeu en mode test API 0.2](https://severinemo.github.io/projet_code_secret_heg/?test=1)

En mode test, la partie est initialement `not-started`. Appeler `startGame()` ou utiliser « Nouvelle partie » avant de proposer un code.

Servir ce dossier avec un serveur HTTP statique, ouvrir son URL en ajoutant `?test=1` (ou `&test=1` si elle possède déjà des paramètres), puis attendre la présence de `window.codeSecretTest`. Exemple dans la console du navigateur :

```js
const api = window.codeSecretTest;
api.getConfig();
await api.startGame({secret: ["rouge", "rouge", "bleu", "vert"]});
await api.submitGuess(["rouge", "bleu", "rouge", "rouge"]);
// attempts: 1 ; lastResult: {wellPlaced: 1, misplaced: 2}
api.getState();
```

### Résultats du 25 novembre 2026 — version 1.2.0

Environnement réellement utilisé : Windows, Node.js v24.22.3. Exécutions directes avec `node`, sans navigateur ; `npm` n’était pas disponible lors de la préparation précédente. `npm test` est configuré pour lancer les trois suites lorsque npm est installé.

| Vérification | Attendu | Observé | Statut |
| --- | --- | --- | --- |
| `node engine.test.js` | Les 15 assertions historiques réussissent | 15 vérifications réussies | Réussi |
| `node api.test.js` : exemples T01 à T09 | Indices, état, historique et last… conformes | Les neuf cas passent, dont victoires T05/T08 | Réussi |
| Configuration et activation conditionnelle | Configuration exacte ; exposition uniquement pour test=1 ; état initial not-started | Conforme dans le contrôle automatisé | Réussi |
| Refus, options et tableaux creux | Codes normalisés et priorité type → longueur → couleur ; démarrage invalide sans mutation | Conforme ; rejets Error avec code et message | Réussi |
| Cycle de vie | Refus au neuvième sans consommer ; victoire au dixième ; défaite ; après-fin ; redémarrage | Conforme | Réussi |
| Copies et getters | Aucune mutation externe de la partie ; getters sans effet ; absence de secret dans l’état | Conforme | Réussi |
| Bilan `node api.test.js` | Tous les scénarios du contrat implémentés passent | 16 scénarios réussis | Réussi |
| Première exécution de `node app.test.js` | Les lignes historiques restent intactes lors d’un refus | Échec : lignes recréées malgré un contenu identique | Échec observé, corrigé |
| Correction du refus | Seul le message change ; pas de nouveau rendu de l’historique | Après correction, scénario de conservation réussi | Réussi |
| `node app.test.js`, après correction | Saisies 0–4 couleurs, remise à zéro, victoire/défaite et nouvelle partie conformes | 10 scénarios réussis dans un DOM simulé | Réussi |
| Partage API/interface | Un essai API apparaît dans l’historique ; un essai saisi dans l’interface est visible via getState ; démarrage invalide sans effet sur l’écran simulé | Conforme dans le scénario d’intégration | Réussi |
| `node --check controller.js` et `node --check app.js` | Aucune erreur de syntaxe | Terminaison sans erreur | Réussi |
| Navigateur réel, ordinateur et smartphone | État et écran synchronisés, utilisation au clavier/toucher | Outil navigateur bloqué : CreateProcessWithLogonW failed: 1920 | Non réalisé |
| API sur GitHub Pages, contexte neuf et caches | Présence avec test=1, absence sinon, appels et écran conformes | Appels dans un navigateur publié non exécutés | Non réalisé |

Les tests d’interface exécutent le véritable `app.js` contre un DOM minimal simulé : ils ne valident pas le rendu visuel ni le chargement des modules par un vrai navigateur. Les appels de l’API dans un vrai navigateur sur le site publié et les essais enseignants restent à vérifier. La disponibilité des fichiers par HTTP ne constitue pas une exécution de l’API.

### Fichiers ajoutés ou adaptés

- `controller.js` : état contractuel et accès commun API/interface au moteur.
- `api.test.js` : configuration, T01–T09, erreurs, cycle de vie et indépendance des données.
- `app.js` et `app.test.js` : raccordement à la partie commune et scénarios simulés.
- `engine.js` : rejet explicite des tableaux creux.
- `package.json`, `index.html` : version 1.2.0 et commandes de test.
- `README.md` : contrat, utilisation, résultats et limites.

## Vérifier

[Rapport de test Playwright du 18 décembre 2026](testeur-api/rapport-playwright-2026-12-18.md) · scénarios, résultats attendus et observés, et captures d’écran.

### Bilan sur GitHub Pages — 18 décembre 2026

Le testeur de l’API 0.2 a été exécuté sur le jeu publié dans Chrome 158 avec un profil neuf. **45 scénarios API réussis sur 45, aucun échec ni écart.** L’API est disponible avec `test=1` et absente en mode normal. Les scénarios couvrent les quatre fonctions, les codes de refus, les indices T01 à T09, les fins de partie et les redémarrages.

**Nouvelle exécution avec le script publié — 18 décembre 2026.** Le [script de `testeur-api/`](testeur-api/testeur-code-secret.js) a été récupéré directement depuis GitHub et exécuté avec `await testerCodeSecret()` dans un profil Chrome neuf, sur le jeu publié. **45 tests réussis sur 45, aucun écart.** Le script a ajouté `test=1`, attendu l’API et enregistré le rapport dans `window.rapportsCodeSecret`. Chaque contrôle du rapport contient le résultat attendu et le résultat obtenu.

[Rapport détaillé du 18 décembre 2026](testeur-api/rapport-api-2026-12-18.md) · une réexécution a confirmé les **45 réussites sur 45, sans écart**, et conservé l’attendu et l’obtenu pour les 483 contrôles.

| Contrôle d’interface | Résultat observé |
| --- | --- |
| De l’API vers l’écran | Dès le retour de l’appel, le compteur, l’ordre des couleurs et les indices concordent. Les messages de victoire et de défaite s’affichent. |
| De l’écran vers l’API | Une couleur modifiée au clavier est bien enregistrée. L’écran et `getState()` indiquent le même essai et les indices `1/2`. |
| Refus et fin de partie | Une proposition incomplète affiche une explication sans consommer d’essai. Après victoire ou défaite, le bouton de validation est désactivé et la partie reste inchangée. |
| Nouvelle partie | Le bouton réinitialise les sélecteurs, le compteur, l’historique et les indices à l’écran et dans l’API. |
| Clavier et tactile | Tab, les flèches et Entrée permettent de saisir et valider. Sur iPhone physique, la modification d’une couleur au doigt, la validation et la lecture de l’historique ont réussi. |

**Essai sur iPhone 14 Pro, iOS 27.0.1, Ecosia 12.7.1.** Après modification d’une couleur au doigt, le compteur affichait `1/10`. L’historique a repris **rouge – rouge – rouge – rouge** et affiché **0 bien placée / 0 mal placée**, sans défilement horizontal. Ces indices sont ceux observés pendant la partie, dont le secret était caché.

Les cinq contrôles d’interface sont validés sur les configurations testées. Voir le [dossier du testeur API et son mode d’emploi](testeur-api/) pour relancer les scénarios et consulter le bilan détaillé.

### Préparation PWA — 15 décembre 2026 — version 1.3.0 / API 0.2

Contrôles de préparation sur Windows, avec Node.js et le navigateur intégré à Codex. Les interactions navigateur ci-dessous ont été réalisées sur la copie locale servie en HTTP sur localhost. Les suites historiques utilisent toujours une interface simulée ; elles ne sont pas assimilées à une installation native.

| Contrôle | Attendu | Observé | Statut |
| --- | --- | --- | --- |
| Moteur, API et interface simulée | Aucun changement de comportement | 15 vérifications moteur, 16 scénarios API et 10 scénarios d’interface réussis | Réussi |
| `node pwa.test.js` | Manifeste cohérent, fichiers et icônes présents | Noms/portée/démarrage, liens et dimensions PNG 192/512 contrôlés | Réussi |
| Service worker simulé | Précache complet, échec si ressource absente, nettoyage limité au projet, maintien des paramètres de navigation | 15 ressources vérifiées ; refus d’installation simulé ; anciens caches du projet seuls supprimés ; test=1 et repli réseau contrôlés | Réussi |
| Bouton simulé | Proposition conditionnelle, gestion de l’annulation et des erreurs | Proposition, annulation, événement d’installation, mode autonome et erreur d’enregistrement gérés | Réussi |
| Syntaxe `sw.js` et `pwa.js` | JavaScript valide | `node --check` sans erreur | Réussi |
| QR code généré | Adresse publique du guide exacte | Décodage indépendant ZXing : URL attendue, aussi après réduction à 270 et 240 px | Réussi |
| Navigateur local à 375 × 812 px | Aucun débordement ; indices à droite ; guide et QR visibles | 360 px de contenu pour 360 px disponibles ; tableau à droite sur la même ligne ; image chargée ; rubrique Safari ouverte | Réussi |
| Navigateur local à 1280 × 900 px | Présentation ordinateur sans débordement | 1265 px de contenu pour 1265 px disponibles ; guide et QR affichés | Réussi |
| Hors connexion local | Rechargement et essai possibles sans serveur | Serveur arrêté après préparation du cache ; page rechargée, compteur revenu à 0 ; essai rouge–bleu–vert–jaune accepté, compteur 1/10, indices observés 3/0 | Réussi |
| Installation réelle sur écran d’accueil / Dock | Nom, icône et lancement autonome | Non exécutée sur iPhone, Android ou système de bureau | Non réalisé |
| Mise à jour entre deux versions installées | Activation après fermeture des fenêtres, sans perte imposée en cours de partie | Stratégie contrôlée en simulation ; cycle complet sur appareil non exécuté | Non réalisé |
| Scan par un téléphone physique | Ouverture du site et du guide | QR décodé logiciellement ; caméra physique non utilisée | Non réalisé |

L’essai aléatoire observé hors connexion ne valide pas indépendamment le calcul des indices, car le secret est caché. Les résultats à 375 px et 1280 px ne couvrent pas tous les appareils. L’installation système, le scan caméra et l’utilisation hors connexion sur un téléphone physique restent à vérifier.

### Publication et contrôle final sur GitHub Pages — 15 décembre 2026

Sources PWA : [commit 16ccefa](https://github.com/Severinemo/projet_code_secret_heg/commit/16ccefa2642d9c3567d8b11b2d9ce8a31c6b2257). Version effectivement déployée : [commit c687292](https://github.com/Severinemo/projet_code_secret_heg/commit/c687292027df971117581477fc972933f89ce65d), branche `gh-pages`. [Déploiement GitHub Actions réussi](https://github.com/Severinemo/projet_code_secret_heg/actions/runs/49588694066).

**Test final effectué sur le site public GitHub Pages**, dans le navigateur intégré à Codex réglé à 375 × 812 px, à l’adresse [version 1.3.0 et guide](https://severinemo.github.io/projet_code_secret_heg/?v=1.3.0#installer).

| Contrôle public | Résultat observé | Statut |
| --- | --- | --- |
| Mise en page après un essai | Fenêtre 375 px ; contenu et largeur disponible de la page : 360 px (barre verticale de 15 px) ; aucun débordement horizontal | Réussi |
| Historique | Tableau à droite des quatre pastilles, sur la même ligne | Réussi |
| Essai rouge–bleu–vert–jaune | Compteur 1/10 ; essai conservé ; message et tableau 1 bien placée / 2 mal placées | Réussi |
| Guide d’installation | Rubrique Safari ouverte, étapes lisibles | Réussi |
| Manifeste et QR | Lien vers `manifest.webmanifest` présent ; image QR chargée, largeur native 410 px | Réussi |
| Préparation hors connexion | Message « Le jeu est prêt pour une prochaine ouverture hors connexion… » affiché après enregistrement et activation du service worker | Réussi |
| Coupure réseau du site public et installation système | Non effectuées ; le test avec serveur arrêté concerne uniquement localhost | Non réalisé |

Le guide public et la préparation du cache ont été contrôlés ; l’installation sur un téléphone ou ordinateur, l’affichage de l’icône système et le lancement depuis cette icône restent à vérifier par l’utilisateur. Les captures du rendu local et public sont conservées dans la conversation de préparation.

### Retour d’installation sur téléphone — 15 décembre 2026

**Version concernée : 1.3.0 (PWA).** Après les modifications décrites ci-dessus, l’utilisatrice confirme avoir installé l’application sur son téléphone : **le jeu s’affiche et fonctionne correctement**.

Ce résultat provient d’un **test manuel rapporté par l’utilisatrice**, et non d’un nouveau test exécuté par Codex. Il complète les vérifications précédentes et confirme l’installation et le bon fonctionnement sur son téléphone. Le modèle du téléphone, le système et le navigateur n’ont pas été précisés ; ce retour ne confirme pas à lui seul le fonctionnement hors connexion ni l’installation sur ordinateur.

### Correctif mobile à 375 px et chargement du CSS — 9 décembre 2026

**Version concernée : 1.2.0 avec API 0.2.** Le numéro de version n’a pas changé ; les commits ci-dessous identifient les corrections.

| Correction | Commit des sources (`main`) | Commit publié (`gh-pages`) |
| --- | --- | --- |
| Suppression du débordement mobile dans `style.css` : colonne adaptable, espacements et tableau plus compacts sur petit écran ; pastilles de 36 px conservées, indices à droite | [07417a7](https://github.com/Severinemo/projet_code_secret_heg/commit/07417a7b1f5f755a3574347abfdae37f296d57a8) | [f7f74b3](https://github.com/Severinemo/projet_code_secret_heg/commit/f7f74b308e45852e4aa0f52002b981449cbda325) |
| Renouvellement du chargement CSS : seul le lien dans `index.html` devient `style.css?v=97c6cd98` | [ac76aeb](https://github.com/Severinemo/projet_code_secret_heg/commit/ac76aebc9f018c4e00d3f40a8c13f1f3fe160bea) | [1029854](https://github.com/Severinemo/projet_code_secret_heg/commit/102985428fd1caf8153c38b0c4f3a05db448904e) |

**Diagnostic :** après le premier déploiement, le nouveau CSS était disponible par HTTP, mais la feuille réellement appliquée dans le navigateur ne contenait pas les nouvelles règles mobiles. Le panneau gardait 20 px de marge intérieure au lieu de 12 px. Les actualisations tentées n’avaient pas renouvelé cette copie. Ajouter un paramètre à l’URL du jeu ne changeait pas l’URL de sa feuille CSS. Le lien CSS versionné a permis de charger le correctif. Le niveau exact de cache responsable (navigateur ou intermédiaire) n’a pas été isolé.

**Méthode :** interactions automatisées dans le navigateur intégré à Codex, rendu réel et mesures du DOM, fenêtre réglée à **375 × 812 px**. Ce contrôle utilise une largeur mobile simulée, pas un smartphone physique ni le DOM minimal des tests Node.js. **Le test final a été réalisé directement sur GitHub Pages**, en mode normal, à [cette adresse](https://severinemo.github.io/projet_code_secret_heg/?v=1029854), après le déploiement du commit `1029854`.

| Contrôle | Résultat attendu | Résultat observé | Statut |
| --- | --- | --- | --- |
| Avant correction | Aucun débordement à 375 px | Largeur du contenu : 404 px ; bord droit partiellement coupé | Échoué |
| Vérification locale du correctif CSS, avant publication | Deux essais conservés, tableaux à droite, aucun débordement | Deux essais joués ; contenu de page 360 px pour 360 px disponibles ; historique 295 px de contenu pour 295 px disponibles ; tableaux sur la même ligne à droite | Réussi |
| Premiers contrôles sur GitHub Pages après correction CSS | Nouveau style chargé et aucun débordement | Ancienne feuille encore appliquée, marge intérieure 20 px et contenu 404 px | Échoué |
| Chargement final sur GitHub Pages après versionnement du lien | Nouvelle feuille appliquée | URL CSS avec `?v=97c6cd98` ; marge intérieure calculée : 12 px | Réussi |
| Débordement final à 375 px, après un essai | Contenu ne dépassant pas la largeur disponible | `innerWidth = 375` ; `clientWidth = scrollWidth = 360` pour la page (15 px occupés par la barre verticale) ; historique : `clientWidth = scrollWidth = 295` | Réussi |
| Placement final du tableau | À droite des quatre pastilles, sur la même ligne, sans chevauchement | Mesures des rectangles : tableau à droite et même ligne ; bord droit vers 328 px, dans la largeur disponible ; capture contrôlée | Réussi |
| Essai final rouge → bleu → vert → jaune | Validation, compteur et historique mis à jour ; saisie vidée | Compteur 1/10 ; essai 01 conservé dans cet ordre ; message et tableau : 1 bien placée, 2 mal placées ; quatre sélecteurs revenus à « Choisir… » | Réussi |

Le [déploiement final GitHub Pages](https://github.com/Severinemo/projet_code_secret_heg/actions/runs/48281111317) s’est terminé avec succès. Le contrôle navigateur ci-dessus a été effectué après ce déploiement ; il ne repose pas uniquement sur la disponibilité HTTP.

**Limites :** le secret aléatoire étant caché, les valeurs 1/2 sont des observations, pas une vérification indépendante du calcul des indices. Aucun test sur téléphone physique, de partie complète, de l’API ou de nouvelle partie n’a été effectué dans ce contrôle final. Les suites Node.js n’ont pas été relancées pour ces corrections CSS et de lien HTML. Les bilans antérieurs restent historiques ; le résultat à 375 px ne valide pas tous les appareils cités plus haut.

### Affichage sur différents formats d'écran - 09 décembre 2026
**Version 1.2.0 avec API 0.2 
J'ai effectué des tests d'affichage manuels du jeu dans le navigateur et en simulation sur différents formats d'écran après avoir demandé des modifications du CSS le 25 novembre 2026 (car je n'ai pas eu le temps de tester à ce moment-là). Je m'attendais à ce que les résultats des tentatives de jeu s'affichent comme suit : les 4 couleurs proposées, suivies d'un petit tableau indiquant les couleurs bien placées et les couleurs présentes mais mal placées, le tout sur une seule ligne.

Affichage sur navigateur (écran 3:2)
les résultats s'affichent sur une seule ligne, comme attendu

Affichage sur iPhone 15 Pro Max (simulation Codex): 
les résultats s'affichent sur une seule ligne, comme attendu

Affichage sur iPhone SE (simulation Codex):
L'affichage du jeu nécessite d'inclure un défilement horizontal, ce qui n'est pas optimal et pas ce qui est attendu. Des améliorations seraient nécessaires pour l'affichage sur cet appareil, même si on arrive à voir l'entièreté du jeu. C'est également le cas pour les simulations des appareils suivants :
- Pixel 8
- iPhone 15 Pro
- Samsung Galaxy S24 Ultra

### Placement des indices à droite — 25 novembre 2026

**Version concernée :** évolution CSS de la version 1.1.0, commit [7647ce8fd5c87f13608b6c681a546ac6bda7f408](https://github.com/Severinemo/projet_code_secret_heg/commit/7647ce8fd5c87f13608b6c681a546ac6bda7f408). Le numéro de version reste 1.1.0 ; le commit identifie précisément cette modification.

**Changement :** le tableau « Bien placées / Mal placées » est positionné à droite des pastilles de chaque essai, sur la même ligne. Seul `style.css` a été modifié : grille à trois colonnes (numéro, couleurs, indices) et tableau placé en colonne 3, ligne 1. Sur les écrans trop étroits, un défilement horizontal de l’historique est prévu pour éviter les superpositions.

| Vérification effectuée | Résultat attendu | Résultat observé | Statut |
| --- | --- | --- | --- |
| Inspection du diff GitHub par rapport au commit parent | Modification limitée au placement dans le CSS | Seul `style.css` modifié ; règles de grille et de défilement de l’historique ajustées | Réussi |
| Déploiement GitHub Pages du commit `7647ce8` | Workflow terminé avec succès | `status: completed`, `conclusion: success` | Réussi |
| Lecture HTTP du CSS publié | Réponse HTTP 200 et présence des règles de placement | HTTP 200 ; `grid-column:3;grid-row:1` et `grid-template-columns:22px minmax(165px,1fr) 132px` présents | Réussi |
| Contrôle visuel sur ordinateur et smartphone | Tableau lisible à droite des pastilles, sans chevauchement | Aucun contrôle visuel effectué pour cette modification | Non réalisé |

Preuve de publication : [workflow GitHub Pages du commit concerné](https://github.com/Severinemo/projet_code_secret_heg/actions/runs/45597286989). Le contrôle HTTP confirme que les nouvelles règles CSS sont servies, mais ne prouve pas le rendu effectif dans un navigateur. Les tests du moteur et du contrôleur n’ont pas été relancés pour ce changement exclusivement CSS.

### Bilan de la version 1.1.0 — 25 novembre 2026

Version testée localement dans `Code secret/version-1.1`, commit local `916f342bae0b57150766c0266b59b388479035a9`. Sources de départ : `main` au commit `0f3ebb400c6dc3130404c7860d25616932a9fe85`. Les fichiers du jeu et des tests ont ensuite été transférés sans modification dans ce dépôt. Les résultats ci-dessous concernent cette version 1.1.0 ; ils ne constituent pas un test du site en ligne.

Modifications : chaque essai dispose d’un tableau à deux colonnes « Bien placées » et « Mal placées » ; les pastilles passent de 20 à 36 pixels ; les quatre sélecteurs et leurs pastilles sont réinitialisés uniquement après un essai accepté. Une saisie de zéro à trois couleurs reste intacte et affiche « Veuillez sélectionner 4 couleurs avant de valider l’essai. ». L’historique est conservé.

Environnement : Windows, Node.js v24.22.3. Commandes réellement exécutées : `node engine.test.js`, `node app.test.js`, `node --check app.js`. Le contrôleur réel est exécuté contre un DOM minimal simulé ; ce contrôle ne remplace pas un navigateur.

| Contrôle | Attendu | Observé | Statut | Type / version |
| --- | --- | --- | --- | --- |
| 15 assertions historiques du moteur (cas 1 à 15 détaillés dans le bilan 1.0 ci-dessous) | Toutes conformes aux mêmes attentes | « 15 vérifications réussies. » | Réussi | Automatisé / 1.1.0 |
| Saisie de 0 couleur | Refus, saisie conservée, compteur à 0, historique vide, message explicite et focus sur première case vide | Toutes ces assertions conformes | Réussi | DOM simulé / 1.1.0 |
| Saisie de 1 couleur | Même refus sans effacement | Toutes ces assertions conformes | Réussi | DOM simulé / 1.1.0 |
| Saisie de 2 couleurs | Même refus sans effacement | Toutes ces assertions conformes | Réussi | DOM simulé / 1.1.0 |
| Saisie de 3 couleurs | Même refus sans effacement | Toutes ces assertions conformes | Réussi | DOM simulé / 1.1.0 |
| Essai rouge–vert–bleu–orange contre rouge–bleu–vert–jaune | Saisie vide, pastilles neutres, 1 essai conservé, tableau 1 bien placée / 2 mal placées avec en-têtes de colonnes | Toutes ces assertions conformes | Réussi | DOM simulé / 1.1.0 |
| Saisie incomplète après un essai accepté | Historique et compteur inchangés, trois choix conservés | Toutes ces assertions conformes | Réussi | DOM simulé / 1.1.0 |
| Victoire | Saisie vidée, commandes désactivées, historique conservé, message de victoire | Toutes ces assertions conformes | Réussi | DOM simulé / 1.1.0 |
| Nouvelle partie | Commandes actives, historique vide et compteur à 0 | Toutes ces assertions conformes | Réussi | DOM simulé / 1.1.0 |
| Défaite après dix essais | Dix essais conservés, validation désactivée, saisie vide et message de défaite | Toutes ces assertions conformes | Réussi | DOM simulé / 1.1.0 |
| Syntaxe du contrôleur | Aucune erreur | `node --check app.js` terminé sans erreur | Réussi | Automatisé / 1.1.0 |
| Exécution par `npm test` | Lancement des suites | Commande npm introuvable ; suites exécutées directement avec node | Échec d’outil | Local / 1.1.0 |
| Rendu ordinateur et smartphone, clavier et toucher | Tableaux et pastilles lisibles, interactions correctes | Navigateur automatisé indisponible : « trusted Node process exited unexpectedly » | Non réalisé | Navigateur / 1.1.0 |

Aucun échec du moteur ou du contrôleur n’a été observé dans ces tests. La taille de 36 pixels est définie dans le CSS, mais le rendu effectif et les éventuels débordements restent à vérifier visuellement. Ces tests ont été exécutés avant publication.

### Nouvelle exécution après publication — version 1.1.0, 25 novembre 2026

**Version concernée :** [commit 43f2a920d457a049c6823f244c3fc6d4163a422c](https://github.com/Severinemo/projet_code_secret_heg/commit/43f2a920d457a049c6823f244c3fc6d4163a422c). Avant l’exécution, les contenus de `app.js` et `engine.js` récupérés sur GitHub Pages ont été comparés à la copie locale : ils correspondent, après normalisation des fins de ligne et des espaces en fin de fichier.

**Méthode : test automatisé avec une interface simulée (DOM minimal), sous Windows et Node.js v24.22.3.** La commande `node app.test.js` a exécuté le contrôleur réel avec des sélecteurs et événements simulés. Le code secret de test était fixé à **rouge – bleu – vert – jaune**. Ce ne sont pas des clics réalisés dans un navigateur.

| Scénario | Résultat attendu | Résultat observé | Statut | Version / type |
| --- | --- | --- | --- | --- |
| Choisir rouge, bleu, vert, laisser la quatrième position vide, puis soumettre | Refus avec message, trois choix conservés, focus sur la quatrième position, aucun essai consommé | Message exact : « Veuillez sélectionner 4 couleurs avant de valider l’essai. » ; sélections rouge, bleu, vert et valeur vide conservées ; focus sur le quatrième sélecteur ; compteur 0 / 10 ; historique vide | Réussi | 1.1.0 / interface simulée |
| Démarrer une nouvelle partie de test, choisir rouge, vert, bleu, orange, puis soumettre | Essai accepté ; sélecteurs vidés et pastilles neutres ; proposition conservée dans l’historique avec les bons indices | Quatre valeurs de sélection vides, correspondant à « Choisir… » ; quatre pastilles neutres ; compteur 1 / 10 ; proposition rouge–vert–bleu–orange conservée ; tableau avec en-têtes « Bien placées » / « Mal placées » et valeurs 1 / 2 | Réussi | 1.1.0 / interface simulée |

Ces deux cas sont des scénarios distincts, avec une nouvelle partie entre eux. Le résultat 1 / 2 dépend du code secret fixé pour le test.

**Résultat global de cette nouvelle exécution :** `9 scénarios du contrôleur réussis (DOM simulé).` Les sept autres scénarios couvrent zéro, une et deux couleurs, une saisie incomplète après un essai accepté, la victoire, la nouvelle partie et la défaite. Aucun échec n’a été observé dans cette suite. Les 15 assertions du moteur n’ont pas été relancées lors de cette exécution.

**Limite :** la tentative d’ouverture du navigateur automatisé a échoué avant toute interaction, avec `CreateProcessWithLogonW failed: 1920`. Le rendu visuel et les interactions dans un vrai navigateur restent **non vérifiés**. Aucun fichier n’a été modifié pendant ces tests ; cette entrée du README en consigne les résultats a posteriori.

### Bilan des tests du moteur — version 1.0

**Date d’exécution : 18 novembre 2026.** Les tests ont été exécutés dans l’environnement JavaScript de l’assistant, sur le code ensuite enregistré dans le commit [ea038fb8f0900511dab3c2f37afb93ae0996c13a](https://github.com/Severinemo/projet_code_secret_heg/commit/ea038fb8f0900511dab3c2f37afb93ae0996c13a) (version 1.0). Ils correspondent aux assertions de [engine.test.js à cette version](https://github.com/Severinemo/projet_code_secret_heg/blob/ea038fb8f0900511dab3c2f37afb93ae0996c13a/engine.test.js).

**Preuve retrouvée dans la conversation de création :** sortie globale `{"passed":15}`. Chaque assertion interrompt l’exécution en cas d’échec : ce total confirme les 15 réussites, sans constituer un journal individuel. Ces résultats concernent cette version du moteur ; ils ne prouvent ni le fonctionnement de l’interface ni celui de versions futures.

| Nº | Comportement vérifié | Résultat attendu | Résultat observé | Type | Statut | Version |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Secret rouge–bleu–vert–jaune ; proposition rouge–vert–bleu–orange | 1 bien placée, 2 mal placées | Valeurs conformes | Automatisé | Réussi | 1.0 / ea038fb |
| 2 | Secret rouge–rouge–bleu–vert ; proposition de quatre rouges | 2 bien placées, 0 mal placée | Valeurs conformes ; rouges supplémentaires non comptés | Automatisé | Réussi | 1.0 / ea038fb |
| 3 | Quatre couleurs correctes, toutes décalées | 0 bien placée, 4 mal placées | Valeurs conformes | Automatisé | Réussi | 1.0 / ea038fb |
| 4 | Proposition incomplète : une seule couleur | Refus | `ok = false` | Automatisé | Réussi | 1.0 / ea038fb |
| 5 | Proposition contenant la couleur interdite rose | Refus | `ok = false` | Automatisé | Réussi | 1.0 / ea038fb |
| 6 | Historique après les deux propositions invalides | Aucun essai enregistré | Longueur : 0 | Automatisé | Réussi | 1.0 / ea038fb |
| 7 | Code trouvé après neuf propositions incorrectes | Victoire au dixième essai | État `won` | Automatisé | Réussi | 1.0 / ea038fb |
| 8 | Compteur après cette victoire | 10 essais enregistrés | Longueur : 10 | Automatisé | Réussi | 1.0 / ea038fb |
| 9 | Nouvelle proposition après une victoire | Refus | `ok = false` | Automatisé | Réussi | 1.0 / ea038fb |
| 10 | État après ce refus | État et historique inchangés | Égalité avec l’état mémorisé | Automatisé | Réussi | 1.0 / ea038fb |
| 11 | Dix propositions incorrectes | Défaite | État `lost` | Automatisé | Réussi | 1.0 / ea038fb |
| 12 | Proposition correcte après la défaite | Refus | `ok = false` | Automatisé | Réussi | 1.0 / ea038fb |
| 13 | Compteur après cette proposition refusée | Toujours 10 essais | Longueur : 10 | Automatisé | Réussi | 1.0 / ea038fb |
| 14 | Création d’une nouvelle instance de partie | Partie en cours et historique vide | `status: playing`, `history: []` | Automatisé | Réussi | 1.0 / ea038fb |
| 15 | Modification d’une copie de l’historique obtenue par `getState()` | Historique interne protégé | La couleur interne reste `violet` | Automatisé | Réussi | 1.0 / ea038fb |

### Autres contrôles retrouvés

Ces contrôles ont été réalisés le 18 novembre 2026. Les comparaisons de contenu proviennent des résultats d’outils consignés dans la conversation.

| Contrôle | Résultat attendu | Résultat observé | Type | Statut | Version concernée |
| --- | --- | --- | --- | --- | --- |
| Syntaxe d’`app.js`, après retrait de son import pour l’analyse | Aucune erreur de syntaxe | Construction JavaScript acceptée | Automatisé | Réussi | 1.0 / `ea038fb` |
| Déploiement initial GitHub Pages | Workflow terminé avec succès | `status: completed`, `conclusion: success` | Automatisé — GitHub Actions | Réussi | `ea038fb` |
| Tentatives de consultation du site publié par l’outil web | Page accessible pour inspection | Erreur de l’outil : URL inaccessible ; aucun résultat exploitable sur le jeu | Automatisé — outil web | Résultat non retrouvé | Site visé après le déploiement initial ; version servie non confirmée |
| Conformité du README publié avec la proposition validée | Contenu identique | Comparaison : `true` | Automatisé | Réussi | `33e2ffcf060a5237c8a09f840538c860a9d770f6` |
| Conformité d’AGENTS.md avec le texte fourni | Contenu identique | Comparaison : `true` | Automatisé | Réussi | `83aaf4031043507859bc26351b8cfc07416118a8` |

Le [workflow de déploiement initial](https://github.com/Severinemo/projet_code_secret_heg/actions/runs/44280852956) confirme la publication, mais pas le bon fonctionnement du jeu dans un navigateur. Aucun test manuel exécuté ni aucun échec démontré du jeu n’a été retrouvé. Les erreurs observées concernaient les outils d’accès.

### Tests prévus sans preuve d’exécution

| Test prévu | Type prévu | Contrôle restant | Version exécutée |
| --- | --- | --- | --- |
| Exécution locale de `npm test` | Automatisé | Lancement de la suite avec Node.js et la configuration du dépôt | Aucune exécution retrouvée |
| Affichage sur ordinateur et smartphone | Manuel | Lisibilité, adaptation aux écrans, règles et historique consultables | Aucune exécution retrouvée |
| Sélection au clavier et au toucher | Manuel | Navigation et choix des quatre couleurs | Aucune exécution retrouvée |
| Messages, compteur et historique | Manuel | Mise à jour après validation et refus d’une proposition | Aucune exécution retrouvée |
| Bouton **Nouvelle partie** | Manuel | Réinitialisation de l’interface, des essais et des indices ; création d’un code | Aucune exécution retrouvée |
| Partie complète gagnée et perdue | Manuel | Fonctionnement de bout en bout et blocage après la fin | Aucune exécution retrouvée |

### Reproduire les tests du moteur

Avec Node.js installé, ouvrir un terminal à la racine d’une copie locale du dépôt, puis lancer :

```sh
npm test
```

Aucune dépendance externe n’est nécessaire. Pour reproduire la version historique, utiliser le commit `ea038fb8f0900511dab3c2f37afb93ae0996c13a`. La commande locale n’a pas été exécutée lors de la création : les outils locaux étaient indisponibles.

Le bilan historique ci-dessus conserve les preuves de la version 1.0. Les nouvelles exécutions sont consignées séparément dans le bilan 1.1.0.

## Se repérer

| Fichier | Rôle |
| --- | --- |
| `index.html` | Structure de la page et règles du jeu visibles. |
| `style.css` | Présentation et adaptation aux tailles d’écran. |
| `engine.js` | Code secret, validation, indices et état de la partie. |
| `app.test.js` | Scénarios du contrôleur exécutés avec un DOM simulé. |
| `app.js` | Sélection des couleurs, boutons, messages et historique. |
| `engine.test.js` | Vérifications automatisées du moteur. |
| `package.json` | Configuration des modules JavaScript et commande de test. |
| `.nojekyll` | Désactivation du traitement Jekyll pour le site statique. |
| `README.md` | Présentation, utilisation, vérifications et suivi du projet. |

Le code est conservé dans le [dépôt GitHub](https://github.com/Severinemo/projet_code_secret_heg). La branche `main` contient les sources ; la branche `gh-pages` fournit les fichiers publiés. Une évolution de `main` doit être reportée sur `gh-pages` pour apparaître sur le site.

Les règles proviennent de l’annexe **« Règles communes »**, référence `code-couleurs-1.0`, du document [Projet — Code secret en couleurs, inspiré du Mastermind](https://docs.google.com/document/d/17RUqUnEvIilitiNSY1kbK0QT7vBVcUeAT3L6ONJN8XU/edit?tab=t.0#heading=h.kczu9qr0qzll), édition 2.2, mise à jour le 3 novembre 2026. Cette variante pédagogique ne reprend pas toutes les variantes commerciales du Mastermind.

### Étapes de conception

**15 décembre 2026 — Version 1.3.0 (PWA)** : ajout du manifeste, des icônes, du guide et du bouton conditionnel, du QR code et du cache hors connexion. Moteur et API conservés. Contenu prévu du README annoncé avant sa modification ; contrôles et limites consignés dans le bilan PWA.

**9 décembre 2026 — Correctif mobile et chargement CSS (version 1.2.0)** : adaptation CSS à 375 px, puis versionnement du lien CSS pour remplacer la copie ancienne encore chargée. Commits sources `07417a7` et `ac76aeb`, publications `f7f74b3` et `1029854`. Vérification locale avant publication, puis contrôle final réussi directement sur GitHub Pages ; résultats et limites dans « Vérifier ».

**25 novembre 2026 — Ajustement du placement (version 1.1.0, commit `7647ce8`)** : déplacement du tableau d’indices à droite des pastilles par une modification limitée à `style.css`. Déploiement réussi et CSS publié vérifié par HTTP ; rendu visuel non contrôlé. Détails dans la rubrique « Vérifier ».

**25 novembre 2026 — Version 1.1.0** : clarification des indices, agrandissement des pastilles et réinitialisation conditionnelle de la saisie. Les 15 assertions du moteur et 9 scénarios du contrôleur ont réussi. Vérification visuelle non réalisée. Publication autorisée par l’utilisateur : transfert de tous les fichiers nécessaires, du test de contrôleur et du README sur `main`, puis mise à jour de `gh-pages`.

Le **18 novembre 2026**, la première version a été réalisée en six étapes :

1. **Cadrage :** reprise des règles communes et des exigences d’affichage du README.
2. **Architecture :** choix d’une application statique en HTML, CSS et JavaScript, sans dépendance externe.
3. **Moteur :** création du tirage du code, de la validation, du calcul des indices et des conditions de fin.
4. **Interface :** création des sélecteurs, des messages, du compteur et de l’historique ; ajout des noms des couleurs et des règles.
5. **Vérification :** exécution réussie des 15 assertions du moteur ; vérification visuelle laissée ouverte.
6. **Publication :** dépôt des sources sur GitHub, création de la branche `gh-pages` et déploiement initial réussi.

## Aide et reprise

Le dépôt est géré par **Severinemo**.

Pour signaler un problème, utiliser la rubrique [Issues du dépôt](https://github.com/Severinemo/projet_code_secret_heg/issues), si elle est activée. Indiquer :

- l’appareil et le navigateur utilisés ;
- les actions effectuées ;
- le résultat attendu et le résultat observé ;
- une capture d’écran si elle aide à comprendre le problème.

Pour reprendre le développement, lire les règles et les limites ci-dessus, limiter chaque changement à son objectif, puis exécuter les tests du moteur et vérifier les interactions concernées dans le navigateur. Consigner les résultats et les questions ouvertes dans ce README, puis créer un commit pour chaque changement important.
