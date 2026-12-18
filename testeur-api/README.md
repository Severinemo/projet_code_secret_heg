# Testeur de l’API Code secret

Le [script JavaScript](testeur-code-secret.js) vérifie le contrat API 0.2 du jeu Code secret depuis la console du navigateur. Il s’appuie sur les [règles du jeu](https://docs.google.com/document/d/17RUqUnEvIilitiNSY1kbK0QT7vBVcUeAT3L6ONJN8XU/edit) et le [contrat de l’API](https://docs.google.com/document/d/1hxqc3QfG0PTknulNIisBvg-0h0W7CjRe6eHC1q_jBYU/edit).

## Lancer les tests

1. Ouvrir le jeu publié sur GitHub Pages. Pour vérifier la version remise, utiliser l’URL correspondant à cette version.
2. Ouvrir la console du navigateur. Y coller le contenu entier de `testeur-code-secret.js`.
3. Exécuter `await testerCodeSecret()` pour tester l’URL courante.

Le script vérifie l’accès sans paramètre `test`, puis ouvre une page de test avec `test=1` en conservant les autres paramètres et le fragment de l’URL. Il attend que les quatre fonctions de l’API soient disponibles avant de commencer les essais. Les appels sont séquentiels.

Pour tester plusieurs URL de la même origine, passer un tableau d’adresses. Par exemple, depuis `https://exemple.github.io` :

```js
await testerCodeSecret(['/jeu-a/', '/jeu-b/']);
```

Pour une autre origine, ouvrir le jeu dans un onglet et relancer le script dans sa console. Le navigateur limite l’accès au contenu des autres origines. Une redirection vers un autre domaine ou une restriction d’intégration en iframe peut également bloquer le test. Le délai par défaut est de 10 secondes pour chaque attente. On peut le modifier avec `await testerCodeSecret(location.href, { timeoutMs: 20000 })`.

## Lire et conserver les résultats

Le script affiche un bilan par URL et un détail dépliable pour chaque test. Pour chaque contrôle, le rapport contient le résultat attendu, le résultat obtenu et, en cas d’écart, le chemin du champ concerné. Tous les rapports de la dernière exécution sont accessibles dans `window.rapportsCodeSecret`. Pour récupérer leur représentation JSON, exécuter `JSON.stringify(window.rapportsCodeSecret, null, 2)` dans la console.

[Rapport détaillé du 18 décembre 2026](rapport-api-2026-12-18.md) · 45 scénarios réussis, avec l’attendu et l’obtenu pour chaque contrôle.

## Couverture et état des vérifications

| Groupe | Attendu de référence |
| --- | --- |
| Exposition de l’API et fonctions de lecture | Contrat §1 et §3. Version, configuration, état initial, lecture synchrone, absence de révélation du secret et indépendance des données. |
| Démarrage et propositions refusées | Contrat §2 et §4. Distinction entre le rejet de `startGame()` et l’état avec `lastError` de `submitGuess()`, ordre des contrôles, conservation de la partie et effacement de l’erreur. |
| Indices et transitions de partie | Contrat §5 et §6. Cas T01 à T09, comptage des occurrences, victoire au dixième essai, défaite, refus après la fin et redémarrage. |
| Interface visible | Contrôles séparés du testeur. Comparer les actions et les résultats entre l’écran et l’API, puis vérifier le clavier et le tactile. |

## Résultats sur GitHub Pages

Le 18 décembre 2026, le testeur a été exécuté sur la [version publiée du jeu](https://severinemo.github.io/projet_code_secret_heg/) dans Chrome 158 en mode sans fenêtre, avec un profil neuf. Les deux URL ont répondu HTTP 200. L’API était absente sur l’URL normale et disponible en version `0.2` [avec `test=1`](https://severinemo.github.io/projet_code_secret_heg/?test=1).

**Bilan automatisé · 45 réussis sur 45, 0 échec, aucun écart détecté.**

| Groupe | Réussis | Résultat obtenu |
| --- | ---: | --- |
| Adresse et accès à l’API | 3/3 | Adresse accessible et exposition de l’API conforme au paramètre. |
| Lectures et indépendance des données | 3/3 | Configuration et état initial conformes. La modification des entrées ou des réponses laisse le code et l’historique intacts. |
| Démarrages valides et invalides | 14/14 | Les trois formes sans secret démarrent une partie. Le secret imposé gagne lorsqu’il est joué. Les démarrages invalides rejettent avec le code attendu et conservent l’état. |
| Refus de propositions et effacement de l’erreur | 11/11 | Les codes suivent l’ordre de validation. Les refus conservent le compteur et l’historique. Une proposition valide efface `lastError`. |
| Indices T01 à T09 | 9/9 | Indices obtenus, dans l’ordre (bien placées / mal placées) : `1/2`, `0/2`, `0/4`, `2/2`, `4/0`, `2/0`, `2/2`, `4/0`, `1/2`. Ils correspondent tous aux attendus. |
| Fin de partie et redémarrage | 5/5 | Victoire au dixième essai, refus à neuf essais sans consommation, défaite au dixième, refus après la fin et remise à zéro conformes. |

### Contrôles de l’interface publiée

Le 18 décembre 2026, les contrôles ont été effectués sur le jeu publié en mode `test=1`, dans Chrome 158 sur ordinateur et avec une fenêtre mobile émulée de 390 × 844 pixels. L’essai sur iPhone physique a ensuite complété le contrôle tactile. **Les cinq contrôles d’interface sont validés sur les configurations testées. Aucun écart fonctionnel n’a été observé.**

| Contrôle | Attendu | Obtenu |
| --- | --- | --- |
| 1. De l’API vers l’écran | Dès le retour de l’appel, le compteur, les essais, les indices et le statut affiché suivent l’état de l’API. | Après l’essai `rouge–bleu–rouge–rouge`, l’écran indiquait `1 / 10 essais` et affichait les quatre couleurs dans l’ordre, avec `1` bien placée et `2` mal placées. Une victoire a affiché « Bravo ! » et les indices `4/0`. Après dix essais erronés, l’écran indiquait `10 / 10 essais` et « Partie perdue ». |
| 2. De l’écran vers l’API | Une proposition modifiée avant validation est enregistrée dans son ordre final, avec les mêmes indices à l’écran et dans `getState()`. | Avec Tab et les flèches, la première couleur a été changée de bleu à rouge. Avant validation, le compteur était à zéro. Après Entrée, l’écran et `getState()` indiquaient un essai `rouge–bleu–rouge–rouge` avec les indices `1/2`. |
| 3. Refus et fin de partie | Un essai incomplet affiche une explication et ne compte pas. Une tentative de validation après la fin ne change pas la partie. | Un clic sur **Valider l’essai** sans couleur a affiché « Veuillez sélectionner 4 couleurs avant de valider l’essai. » L’API a renvoyé `invalid-length`, avec zéro essai et un historique vide. Après une victoire puis, dans une autre partie, une défaite, le bouton était désactivé. Un clic a laissé le statut, le compteur et l’historique à l’identique. |
| 4. Nouvelle partie | Le bouton remet à zéro le compteur, l’historique et les indices à l’écran et via l’API. | Après un clic sur **Nouvelle partie**, l’écran affichait `0 / 10 essais`, les quatre champs étaient vides et l’historique ne contenait aucune ligne ni indice. `getState()` indiquait `playing`, `attempts: 0`, `history: []` et les trois champs `last…` à `null`. Le bouton a également fonctionné au toucher émulé. |
| 5. Clavier, couleurs et tactile | Les choix sont identifiables par leur nom. On peut saisir au clavier et jouer sur smartphone avec un historique lisible. | Au clavier, Tab a parcouru les quatre positions dans l’ordre, les flèches ont changé les choix et Entrée a validé l’essai. En mode mobile émulé, les six noms étaient présents et les boutons ont réagi au toucher. L’essai sur iPhone physique a confirmé la modification d’une couleur au doigt, la validation et la lecture de l’historique sans défilement horizontal. |

#### Essai sur smartphone physique

Essai réalisé sur un **iPhone 14 Pro**, sous **iOS 27.0.1**, dans **Ecosia 12.7.1**. Une couleur a été modifiée au doigt avant validation. Le compteur a affiché **1/10** et l’historique a repris la combinaison finale **rouge – rouge – rouge – rouge**, avec **0 bien placée et 0 mal placée**. L’historique et ses indices étaient lisibles sans défilement horizontal. Aucun écart n’a été signalé. Les indices sont ceux affichés par le jeu. Leur valeur attendue dépend du secret de la partie.

### Vérification du testeur sur une API simulée

Avant l’essai sur GitHub Pages, les 45 scénarios avaient été vérifiés sur une API simulée. Un indice volontairement incorrect a produit le détail de l’écart attendu. Une promesse volontairement bloquée a déclenché l’arrêt des essais pour l’URL concernée.
