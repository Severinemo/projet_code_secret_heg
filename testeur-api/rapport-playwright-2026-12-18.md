# Rapport de test Playwright — Code secret en couleurs

**18 décembre 2026 · Jeu 1.3.0 · API de test 0.2**  
**Environnement** Windows, Playwright Core 1.66.1 et Chrome 158.0.8127.108 en mode sans fenêtre.

## Résumé

**Les 16 scénarios Playwright ont réussi après correction du test clavier.** Le testeur API du projet, relancé dans Chrome via Playwright, a également réussi ses **45 scénarios et 483 vérifications**. Les règles vérifiées sont respectées, y compris la victoire au dixième essai et le refus d’une saisie incomplète sans pénalité. Le libellé « 1 essai(s) » lors d’une victoire au premier essai est relevé au cas C06.

- [C01 à C05 — Démarrage, saisie, indices et API](#c01-à-c05--démarrage-saisie-indices-et-api)
- [C06 à C08 — Victoire, défaite et nouvelle partie](#c06-à-c08--victoire-défaite-et-nouvelle-partie)
- [C09 à C11 — Clavier, affichage et hors connexion](#c09-à-c11--clavier-affichage-et-hors-connexion)

Les essais ont été exécutés sur le site publié, avec un contexte de navigation isolé par scénario. Le paramètre `?test=1` a permis de fixer le secret pour comparer les indices et les fins de partie à un résultat connu. Les captures ont été prises lors d’une relance des cas concernés. [Jeu publié](https://severinemo.github.io/projet_code_secret_heg/) · [README du jeu](../README.md#commencer) · [Documentation Playwright](https://playwright.dev/docs/writing-tests)

## C01 à C05 — Démarrage, saisie, indices et API

| Cas | Action du testeur | Résultat attendu | Résultat observé |
|---|---|---|---|
| **C01 — Démarrage et rechargement** | Ouvrir le jeu en mode normal, jouer un essai, puis recharger. Ouvrir aussi le mode test. | En mode normal, la partie démarre à zéro, propose quatre positions et six couleurs, puis repart de zéro au rechargement. L’API est réservée au mode test, qui attend le lancement d’une partie. | Les quatre sélecteurs proposent rouge, bleu, vert, jaune, orange et violet. Après rechargement, le compteur revient à `0 / 10` et l’historique est vide. L’API est absente en mode normal. En mode test, la validation reste désactivée jusqu’au démarrage. |
| **C02 — Saisie incomplète** | Valider avec 0, 1, 2 puis 3 couleurs, d’abord avec un historique vide, puis après un essai accepté. | Le jeu explique le refus, conserve les choix et ne consomme aucun essai. | Les huit vérifications passent. Le compteur et l’historique restent identiques, les choix sont conservés et le focus revient sur la première position vide. [Capture après le refus de trois couleurs](captures-playwright-2026-12-18/code-secret-c02-saisie-incomplete.png) |
| **C03 — Exemple du README** | Fixer le secret à **rouge – bleu – vert – jaune**, puis jouer **rouge – vert – bleu – orange**. | Le rouge est bien placé, le vert et le bleu sont mal placés. Un essai est consommé et la saisie est vidée. | Le compteur indique `1 / 10`. L’historique affiche les couleurs dans l’ordre joué, avec **1 bien placée et 2 mal placées**. Les quatre sélecteurs sont vidés. [Capture des indices à 375 px](captures-playwright-2026-12-18/code-secret-c03-c10-mobile-375.png) |
| **C04 — Répétitions** | Avec le secret **rouge – rouge – bleu – vert**, jouer notamment quatre rouges, puis **vert – bleu – rouge – rouge** et quatre violets. | Chaque occurrence compte une seule fois, avec priorité aux couleurs bien placées. | Les résultats sont respectivement **2/0**, **0/4** et **0/0**. Les rouges supplémentaires ne sont pas comptés. |
| **C05 — Couleur interdite et API** | Envoyer une proposition contenant `rose` via l’API, enchaîner avec des essais valides depuis l’API et l’écran, puis exécuter le testeur API du projet. | La couleur interdite est refusée sans consommer d’essai. L’écran et l’API reflètent la même partie. | `invalid-color` est renvoyé, un message s’affiche et le compteur reste à zéro. Les essais suivants concordent à l’écran et dans l’API. Le testeur API réussit **45 scénarios sur 45**. |

## C06 à C08 — Victoire, défaite et nouvelle partie

| Cas | Action du testeur | Résultat attendu | Résultat observé |
|---|---|---|---|
| **C06 — Victoire au premier ou au dixième essai** | Jouer le code exact dès le premier essai. Dans une autre partie, faire neuf essais incorrects, soumettre une saisie incomplète, puis jouer le code exact. | Quatre couleurs bien placées donnent la victoire, y compris au dixième essai. Le refus intermédiaire laisse le compteur à neuf. | Les deux parties sont gagnées avec **4/0**. La seconde passe de `9 / 10` à `10 / 10` après la proposition correcte. Au premier essai, le texte affiche « 1 essai(s) ». [Capture du message de victoire au dixième](captures-playwright-2026-12-18/code-secret-c06-victoire-10.png) · [Dixième ligne et indices 4/0](captures-playwright-2026-12-18/code-secret-c06-indices-10.png) |
| **C07 — Défaite et blocage** | Jouer dix propositions incorrectes. Tenter ensuite une proposition via l’API après la défaite, puis dans un scénario gagné. | La défaite intervient au dixième essai. Après une fin de partie, aucune proposition ne peut changer l’issue ni l’historique. | La dixième erreur déclenche « Partie perdue ». Les sélecteurs et la validation sont désactivés après les deux fins de partie. L’API répond `game-finished` et conserve le résultat. |
| **C08 — Nouvelle partie** | Cliquer sur **Nouvelle partie** après la victoire. | La saisie, le compteur et l’historique sont réinitialisés, et le joueur peut rejouer. | Les quatre sélecteurs sont vides, le compteur revient à `0 / 10`, l’historique est vide et la validation est de nouveau active. |

## C09 à C11 — Clavier, affichage et hors connexion

| Cas | Action du testeur | Résultat attendu | Résultat observé |
|---|---|---|---|
| **C09 — Clavier** | En mode normal puis en mode test, atteindre les commandes avec `Tab`, sélectionner les couleurs avec les flèches et valider avec `Entrée`. | Une proposition complète peut être saisie et validée au clavier. | Un essai figure dans l’historique dans les deux modes. La première assertion supposait que `Tab` atteignait directement les commandes du jeu. Le premier arrêt est le lien « Code secret » de l’en-tête. La relance tenant compte de cet ordre a réussi. |
| **C10 — Affichage et commandes tactiles** | Jouer à 1 280 px sur ordinateur et à 320, 375 et 390 px en émulation mobile. Utiliser les actions tactiles de Playwright pour valider et redémarrer. | Les indices restent à droite des pastilles sur la même ligne. La validation et le redémarrage fonctionnent aux largeurs testées. | Les indices restent à droite et aucun défilement horizontal n’est nécessaire, dans la page comme dans l’historique. Les actions tactiles sur les deux boutons réussissent. |
| **C11 — Hors connexion** | Charger le jeu en ligne, attendre que le service worker soit actif, jouer un essai, couper le réseau dans Playwright, puis recharger et jouer de nouveau. | Après préparation du cache, la page s’ouvre hors connexion et une nouvelle partie peut être jouée. | Le service worker sert la page hors connexion. Le compteur repart à `0 / 10` et passe à `1 / 10` après validation. Le manifeste répond et le guide d’installation ainsi que l’image du QR code se chargent en ligne. |

### Limites

Les tests mobiles ont été réalisés en émulation Chrome. Playwright a sélectionné les couleurs via `selectOption`. Le sélecteur natif au doigt sur téléphone, Safari et Firefox, l’installation native de la PWA, le scan du QR code et l’accessibilité au-delà du parcours clavier restent hors du périmètre de cette exécution.
