# Rapport détaillé du testeur API

> **45 tests réussis sur 45**, 0 échecs. Aucun écart détecté.

Exécution du 18 décembre 2026 sur le [jeu publié](https://severinemo.github.io/projet_code_secret_heg/), dans un profil Chrome 158 neuf en mode sans fenêtre. Le [script publié](testeur-code-secret.js) a été récupéré depuis GitHub puis lancé avec `await testerCodeSecret()`. Le blob Git du script exécuté est `93b25f26d880e74e031572114e317ffbb05c3038`.

Cette nouvelle exécution a servi à conserver le détail des attendus et des obtenus. Elle reproduit le bilan consigné dans le [README principal](../README.md). Les 483 contrôles ci-dessous proviennent du rapport produit par le script.

« Identique à l’attendu » indique une égalité des valeurs. Lorsqu’une valeur contient des champs supplémentaires ou un message libre, le tableau affiche la valeur obtenue complète.

| Nº | Scénario | Résultat |
| ---: | --- | --- |
| 1 | Adresse de la page | OK |
| 2 | Accès sans paramètre test | OK |
| 3 | Accès avec test=1 et attente de l’API | OK |
| 4 | getConfig et version | OK |
| 5 | getState au chargement | OK |
| 6 | Priorité avant démarrage | OK |
| 7 | Tirage sans secret · startGame() | OK |
| 8 | Tirage sans secret · startGame(undefined) | OK |
| 9 | Tirage sans secret · startGame({}) | OK |
| 10 | Secret imposé avec répétitions | OK |
| 11 | Démarrage invalide · options nulles | OK |
| 12 | Démarrage invalide · options en tableau | OK |
| 13 | Démarrage invalide · objet non ordinaire | OK |
| 14 | Démarrage invalide · clé inconnue avant secret invalide | OK |
| 15 | Démarrage invalide · secret présent à undefined | OK |
| 16 | Démarrage invalide · secret null | OK |
| 17 | Démarrage invalide · trou dans le secret | OK |
| 18 | Démarrage invalide · type avant longueur | OK |
| 19 | Démarrage invalide · longueur avant couleur | OK |
| 20 | Démarrage invalide · couleur incorrecte | OK |
| 21 | Proposition refusée · valeur non tableau | OK |
| 22 | Proposition refusée · tableau troué | OK |
| 23 | Proposition refusée · type avant longueur | OK |
| 24 | Proposition refusée · proposition courte | OK |
| 25 | Proposition refusée · proposition longue | OK |
| 26 | Proposition refusée · longueur avant couleur | OK |
| 27 | Proposition refusée · majuscule | OK |
| 28 | Proposition refusée · espaces | OK |
| 29 | Proposition refusée · traduction | OK |
| 30 | Lecture après refus et effacement de l’erreur au prochain essai valide | OK |
| 31 | T01 · indices 1/2 | OK |
| 32 | T02 · indices 0/2 | OK |
| 33 | T03 · indices 0/4 | OK |
| 34 | T04 · indices 2/2 | OK |
| 35 | T05 · indices 4/0 | OK |
| 36 | T06 · indices 2/0 | OK |
| 37 | T07 · indices 2/2 | OK |
| 38 | T08 · indices 4/0 | OK |
| 39 | T09 · indices 1/2 | OK |
| 40 | Victoire au dixième essai | OK |
| 41 | Refus à neuf essais, puis victoire au dixième | OK |
| 42 | Défaite au dixième essai et propositions après défaite | OK |
| 43 | Propositions après victoire et redémarrage | OK |
| 44 | Redémarrage en cours de partie | OK |
| 45 | Copies indépendantes des paramètres et des résultats | OK |

<details>
<summary>1. Adresse de la page · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | Protocole HTTP ou HTTPS | `true` | Identique à l’attendu | Aucun |
| 2 | Origine accessible depuis cette console | `"https://severinemo.github.io"` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>2. Accès sans paramètre test · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | Exposition de window.codeSecretTest après chargement | `false` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>3. Accès avec test=1 et attente de l’API · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | window.codeSecretTest disponible | `true` | Identique à l’attendu | Aucun |
| 2 | getConfig | `"function"` | Identique à l’attendu | Aucun |
| 3 | startGame | `"function"` | Identique à l’attendu | Aucun |
| 4 | submitGuess | `"function"` | Identique à l’attendu | Aucun |
| 5 | getState | `"function"` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>4. getConfig et version · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | Version publique | `"0.2"` | Identique à l’attendu | Aucun |
| 2 | Configuration synchrone | `false` | Identique à l’attendu | Aucun |
| 3 | Configuration commune | `{"apiVersion":"0.2","rulesVersion":"code-couleurs-1.0","secretLength":4,"maxAttempts":10,"allowDuplicates":true,"colors":["rouge","bleu","vert","jaune","orange","violet"]}` | Identique à l’attendu | Aucun |
| 4 | Configuration sérialisable | `{"apiVersion":"0.2","rulesVersion":"code-couleurs-1.0","secretLength":4,"maxAttempts":10,"allowDuplicates":true,"colors":["rouge","bleu","vert","jaune","orange","violet"]}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>5. getState au chargement · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | Lecture synchrone | `false` | Identique à l’attendu | Aucun |
| 2 | État initial | `{"status":"not-started","attempts":0,"history":[],"lastGuess":null,"lastResult":null,"lastError":null}` | Identique à l’attendu | Aucun |
| 3 | État initial · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 4 | État initial sérialisable | `{"status":"not-started","attempts":0,"history":[],"lastGuess":null,"lastResult":null,"lastError":null}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>6. Priorité avant démarrage · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | Données de jeu après refus | `{"status":"not-started","attempts":0,"history":[],"lastGuess":null,"lastResult":null}` | Identique à l’attendu | Aucun |
| 3 | Erreur retournée | `{"code":"game-not-started","messageNonVide":true}` | `{"code":"game-not-started","message":"Démarrez une nouvelle partie avant de jouer.","messageNonVide":true}` | Aucun |
| 4 | État lu après refus | `{"status":"not-started","attempts":0,"history":[],"lastGuess":null,"lastResult":null,"lastError":{"code":"game-not-started","message":"Démarrez une nouvelle partie avant de jouer."}}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>7. Tirage sans secret · startGame() · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | État renvoyé au démarrage | `{"status":"playing","attempts":0,"history":[],"lastGuess":null,"lastResult":null,"lastError":null}` | Identique à l’attendu | Aucun |
| 3 | État renvoyé au démarrage · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 4 | État lu après démarrage | `{"status":"playing","attempts":0,"history":[],"lastGuess":null,"lastResult":null,"lastError":null}` | Identique à l’attendu | Aucun |
| 5 | État lu après démarrage · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>8. Tirage sans secret · startGame(undefined) · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | État renvoyé au démarrage | `{"status":"playing","attempts":0,"history":[],"lastGuess":null,"lastResult":null,"lastError":null}` | Identique à l’attendu | Aucun |
| 3 | État renvoyé au démarrage · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 4 | État lu après démarrage | `{"status":"playing","attempts":0,"history":[],"lastGuess":null,"lastResult":null,"lastError":null}` | Identique à l’attendu | Aucun |
| 5 | État lu après démarrage · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>9. Tirage sans secret · startGame({}) · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | État renvoyé au démarrage | `{"status":"playing","attempts":0,"history":[],"lastGuess":null,"lastResult":null,"lastError":null}` | Identique à l’attendu | Aucun |
| 3 | État renvoyé au démarrage · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 4 | État lu après démarrage | `{"status":"playing","attempts":0,"history":[],"lastGuess":null,"lastResult":null,"lastError":null}` | Identique à l’attendu | Aucun |
| 5 | État lu après démarrage · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>10. Secret imposé avec répétitions · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | État renvoyé au démarrage | `{"status":"playing","attempts":0,"history":[],"lastGuess":null,"lastResult":null,"lastError":null}` | Identique à l’attendu | Aucun |
| 3 | État renvoyé au démarrage · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 4 | État lu après démarrage | `{"status":"playing","attempts":0,"history":[],"lastGuess":null,"lastResult":null,"lastError":null}` | Identique à l’attendu | Aucun |
| 5 | État lu après démarrage · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 6 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 7 | État renvoyé après proposition | `{"status":"won","attempts":1,"history":[{"guess":["rouge","rouge","bleu","vert"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["rouge","rouge","bleu","vert"],"lastResult":{"wellPlaced":4,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 8 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 9 | État lu après proposition | `{"status":"won","attempts":1,"history":[{"guess":["rouge","rouge","bleu","vert"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["rouge","rouge","bleu","vert"],"lastResult":{"wellPlaced":4,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 10 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>11. Démarrage invalide · options nulles · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 4 | Données de jeu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 5 | Erreur retournée | `{"code":"invalid-length","messageNonVide":true}` | `{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai.","messageNonVide":true}` | Aucun |
| 6 | État lu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |
| 7 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 8 | Rejet avec Error | `{"issue":"rejetée","estUneError":true,"code":"invalid-options","messageNonVide":true}` | `{"issue":"rejetée","estUneError":true,"code":"invalid-options","message":"Les options doivent être un objet contenant uniquement la clé secret.","messageNonVide":true}` | Aucun |
| 9 | État intégralement conservé | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>12. Démarrage invalide · options en tableau · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 4 | Données de jeu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 5 | Erreur retournée | `{"code":"invalid-length","messageNonVide":true}` | `{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai.","messageNonVide":true}` | Aucun |
| 6 | État lu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |
| 7 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 8 | Rejet avec Error | `{"issue":"rejetée","estUneError":true,"code":"invalid-options","messageNonVide":true}` | `{"issue":"rejetée","estUneError":true,"code":"invalid-options","message":"Les options doivent être un objet contenant uniquement la clé secret.","messageNonVide":true}` | Aucun |
| 9 | État intégralement conservé | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>13. Démarrage invalide · objet non ordinaire · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 4 | Données de jeu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 5 | Erreur retournée | `{"code":"invalid-length","messageNonVide":true}` | `{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai.","messageNonVide":true}` | Aucun |
| 6 | État lu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |
| 7 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 8 | Rejet avec Error | `{"issue":"rejetée","estUneError":true,"code":"invalid-options","messageNonVide":true}` | `{"issue":"rejetée","estUneError":true,"code":"invalid-options","message":"Les options doivent être un objet contenant uniquement la clé secret.","messageNonVide":true}` | Aucun |
| 9 | État intégralement conservé | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>14. Démarrage invalide · clé inconnue avant secret invalide · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 4 | Données de jeu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 5 | Erreur retournée | `{"code":"invalid-length","messageNonVide":true}` | `{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai.","messageNonVide":true}` | Aucun |
| 6 | État lu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |
| 7 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 8 | Rejet avec Error | `{"issue":"rejetée","estUneError":true,"code":"invalid-options","messageNonVide":true}` | `{"issue":"rejetée","estUneError":true,"code":"invalid-options","message":"Les options doivent être un objet contenant uniquement la clé secret.","messageNonVide":true}` | Aucun |
| 9 | État intégralement conservé | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>15. Démarrage invalide · secret présent à undefined · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 4 | Données de jeu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 5 | Erreur retournée | `{"code":"invalid-length","messageNonVide":true}` | `{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai.","messageNonVide":true}` | Aucun |
| 6 | État lu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |
| 7 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 8 | Rejet avec Error | `{"issue":"rejetée","estUneError":true,"code":"invalid-type","messageNonVide":true}` | `{"issue":"rejetée","estUneError":true,"code":"invalid-type","message":"Le code doit être un tableau complet de chaînes de caractères.","messageNonVide":true}` | Aucun |
| 9 | État intégralement conservé | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>16. Démarrage invalide · secret null · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 4 | Données de jeu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 5 | Erreur retournée | `{"code":"invalid-length","messageNonVide":true}` | `{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai.","messageNonVide":true}` | Aucun |
| 6 | État lu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |
| 7 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 8 | Rejet avec Error | `{"issue":"rejetée","estUneError":true,"code":"invalid-type","messageNonVide":true}` | `{"issue":"rejetée","estUneError":true,"code":"invalid-type","message":"Le code doit être un tableau complet de chaînes de caractères.","messageNonVide":true}` | Aucun |
| 9 | État intégralement conservé | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>17. Démarrage invalide · trou dans le secret · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 4 | Données de jeu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 5 | Erreur retournée | `{"code":"invalid-length","messageNonVide":true}` | `{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai.","messageNonVide":true}` | Aucun |
| 6 | État lu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |
| 7 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 8 | Rejet avec Error | `{"issue":"rejetée","estUneError":true,"code":"invalid-type","messageNonVide":true}` | `{"issue":"rejetée","estUneError":true,"code":"invalid-type","message":"Le code doit être un tableau complet de chaînes de caractères.","messageNonVide":true}` | Aucun |
| 9 | État intégralement conservé | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>18. Démarrage invalide · type avant longueur · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 4 | Données de jeu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 5 | Erreur retournée | `{"code":"invalid-length","messageNonVide":true}` | `{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai.","messageNonVide":true}` | Aucun |
| 6 | État lu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |
| 7 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 8 | Rejet avec Error | `{"issue":"rejetée","estUneError":true,"code":"invalid-type","messageNonVide":true}` | `{"issue":"rejetée","estUneError":true,"code":"invalid-type","message":"Le code doit être un tableau complet de chaînes de caractères.","messageNonVide":true}` | Aucun |
| 9 | État intégralement conservé | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>19. Démarrage invalide · longueur avant couleur · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 4 | Données de jeu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 5 | Erreur retournée | `{"code":"invalid-length","messageNonVide":true}` | `{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai.","messageNonVide":true}` | Aucun |
| 6 | État lu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |
| 7 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 8 | Rejet avec Error | `{"issue":"rejetée","estUneError":true,"code":"invalid-length","messageNonVide":true}` | `{"issue":"rejetée","estUneError":true,"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai.","messageNonVide":true}` | Aucun |
| 9 | État intégralement conservé | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>20. Démarrage invalide · couleur incorrecte · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 4 | Données de jeu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 5 | Erreur retournée | `{"code":"invalid-length","messageNonVide":true}` | `{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai.","messageNonVide":true}` | Aucun |
| 6 | État lu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |
| 7 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 8 | Rejet avec Error | `{"issue":"rejetée","estUneError":true,"code":"invalid-color","messageNonVide":true}` | `{"issue":"rejetée","estUneError":true,"code":"invalid-color","message":"La couleur proposée n’est pas autorisée.","messageNonVide":true}` | Aucun |
| 9 | État intégralement conservé | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>21. Proposition refusée · valeur non tableau · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 4 | Données de jeu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 5 | Erreur retournée | `{"code":"invalid-type","messageNonVide":true}` | `{"code":"invalid-type","message":"Le code doit être un tableau complet de chaînes de caractères.","messageNonVide":true}` | Aucun |
| 6 | État lu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-type","message":"Le code doit être un tableau complet de chaînes de caractères."}}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>22. Proposition refusée · tableau troué · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 4 | Données de jeu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 5 | Erreur retournée | `{"code":"invalid-type","messageNonVide":true}` | `{"code":"invalid-type","message":"Le code doit être un tableau complet de chaînes de caractères.","messageNonVide":true}` | Aucun |
| 6 | État lu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-type","message":"Le code doit être un tableau complet de chaînes de caractères."}}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>23. Proposition refusée · type avant longueur · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 4 | Données de jeu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 5 | Erreur retournée | `{"code":"invalid-type","messageNonVide":true}` | `{"code":"invalid-type","message":"Le code doit être un tableau complet de chaînes de caractères.","messageNonVide":true}` | Aucun |
| 6 | État lu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-type","message":"Le code doit être un tableau complet de chaînes de caractères."}}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>24. Proposition refusée · proposition courte · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 4 | Données de jeu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 5 | Erreur retournée | `{"code":"invalid-length","messageNonVide":true}` | `{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai.","messageNonVide":true}` | Aucun |
| 6 | État lu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>25. Proposition refusée · proposition longue · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 4 | Données de jeu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 5 | Erreur retournée | `{"code":"invalid-length","messageNonVide":true}` | `{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai.","messageNonVide":true}` | Aucun |
| 6 | État lu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>26. Proposition refusée · longueur avant couleur · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 4 | Données de jeu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 5 | Erreur retournée | `{"code":"invalid-length","messageNonVide":true}` | `{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai.","messageNonVide":true}` | Aucun |
| 6 | État lu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>27. Proposition refusée · majuscule · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 4 | Données de jeu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 5 | Erreur retournée | `{"code":"invalid-color","messageNonVide":true}` | `{"code":"invalid-color","message":"La couleur proposée n’est pas autorisée.","messageNonVide":true}` | Aucun |
| 6 | État lu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-color","message":"La couleur proposée n’est pas autorisée."}}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>28. Proposition refusée · espaces · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 4 | Données de jeu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 5 | Erreur retournée | `{"code":"invalid-color","messageNonVide":true}` | `{"code":"invalid-color","message":"La couleur proposée n’est pas autorisée.","messageNonVide":true}` | Aucun |
| 6 | État lu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-color","message":"La couleur proposée n’est pas autorisée."}}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>29. Proposition refusée · traduction · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 4 | Données de jeu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 5 | Erreur retournée | `{"code":"invalid-color","messageNonVide":true}` | `{"code":"invalid-color","message":"La couleur proposée n’est pas autorisée.","messageNonVide":true}` | Aucun |
| 6 | État lu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":1,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":1,"misplaced":0},"lastError":{"code":"invalid-color","message":"La couleur proposée n’est pas autorisée."}}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>30. Lecture après refus et effacement de l’erreur au prochain essai valide · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | Données de jeu après refus | `{"status":"playing","attempts":0,"history":[],"lastGuess":null,"lastResult":null}` | Identique à l’attendu | Aucun |
| 4 | Erreur retournée | `{"code":"invalid-type","messageNonVide":true}` | `{"code":"invalid-type","message":"Le code doit être un tableau complet de chaînes de caractères.","messageNonVide":true}` | Aucun |
| 5 | État lu après refus | `{"status":"playing","attempts":0,"history":[],"lastGuess":null,"lastResult":null,"lastError":{"code":"invalid-type","message":"Le code doit être un tableau complet de chaînes de caractères."}}` | Identique à l’attendu | Aucun |
| 6 | Les deux lectures conservent lastError | `{"status":"playing","attempts":0,"history":[],"lastGuess":null,"lastResult":null,"lastError":{"code":"invalid-type","message":"Le code doit être un tableau complet de chaînes de caractères."}}` | Identique à l’attendu | Aucun |
| 7 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 8 | État renvoyé après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["violet","violet","violet","violet"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["violet","violet","violet","violet"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 9 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 10 | État lu après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["violet","violet","violet","violet"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["violet","violet","violet","violet"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 11 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>31. T01 · indices 1/2 · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | État renvoyé après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["rouge","vert","bleu","orange"],"result":{"wellPlaced":1,"misplaced":2}}],"lastGuess":["rouge","vert","bleu","orange"],"lastResult":{"wellPlaced":1,"misplaced":2},"lastError":null}` | Identique à l’attendu | Aucun |
| 4 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 5 | État lu après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["rouge","vert","bleu","orange"],"result":{"wellPlaced":1,"misplaced":2}}],"lastGuess":["rouge","vert","bleu","orange"],"lastResult":{"wellPlaced":1,"misplaced":2},"lastError":null}` | Identique à l’attendu | Aucun |
| 6 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>32. T02 · indices 0/2 · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | État renvoyé après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["orange","violet","rouge","bleu"],"result":{"wellPlaced":0,"misplaced":2}}],"lastGuess":["orange","violet","rouge","bleu"],"lastResult":{"wellPlaced":0,"misplaced":2},"lastError":null}` | Identique à l’attendu | Aucun |
| 4 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 5 | État lu après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["orange","violet","rouge","bleu"],"result":{"wellPlaced":0,"misplaced":2}}],"lastGuess":["orange","violet","rouge","bleu"],"lastResult":{"wellPlaced":0,"misplaced":2},"lastError":null}` | Identique à l’attendu | Aucun |
| 6 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>33. T03 · indices 0/4 · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | État renvoyé après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","rouge","jaune","vert"],"result":{"wellPlaced":0,"misplaced":4}}],"lastGuess":["bleu","rouge","jaune","vert"],"lastResult":{"wellPlaced":0,"misplaced":4},"lastError":null}` | Identique à l’attendu | Aucun |
| 4 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 5 | État lu après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","rouge","jaune","vert"],"result":{"wellPlaced":0,"misplaced":4}}],"lastGuess":["bleu","rouge","jaune","vert"],"lastResult":{"wellPlaced":0,"misplaced":4},"lastError":null}` | Identique à l’attendu | Aucun |
| 6 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>34. T04 · indices 2/2 · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | État renvoyé après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["rouge","bleu","jaune","vert"],"result":{"wellPlaced":2,"misplaced":2}}],"lastGuess":["rouge","bleu","jaune","vert"],"lastResult":{"wellPlaced":2,"misplaced":2},"lastError":null}` | Identique à l’attendu | Aucun |
| 4 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 5 | État lu après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["rouge","bleu","jaune","vert"],"result":{"wellPlaced":2,"misplaced":2}}],"lastGuess":["rouge","bleu","jaune","vert"],"lastResult":{"wellPlaced":2,"misplaced":2},"lastError":null}` | Identique à l’attendu | Aucun |
| 6 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>35. T05 · indices 4/0 · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | État renvoyé après proposition | `{"status":"won","attempts":1,"history":[{"guess":["rouge","bleu","vert","jaune"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["rouge","bleu","vert","jaune"],"lastResult":{"wellPlaced":4,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 4 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 5 | État lu après proposition | `{"status":"won","attempts":1,"history":[{"guess":["rouge","bleu","vert","jaune"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["rouge","bleu","vert","jaune"],"lastResult":{"wellPlaced":4,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 6 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>36. T06 · indices 2/0 · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | État renvoyé après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["rouge","rouge","rouge","rouge"],"result":{"wellPlaced":2,"misplaced":0}}],"lastGuess":["rouge","rouge","rouge","rouge"],"lastResult":{"wellPlaced":2,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 4 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 5 | État lu après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["rouge","rouge","rouge","rouge"],"result":{"wellPlaced":2,"misplaced":0}}],"lastGuess":["rouge","rouge","rouge","rouge"],"lastResult":{"wellPlaced":2,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 6 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>37. T07 · indices 2/2 · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | État renvoyé après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["rouge","bleu","rouge","vert"],"result":{"wellPlaced":2,"misplaced":2}}],"lastGuess":["rouge","bleu","rouge","vert"],"lastResult":{"wellPlaced":2,"misplaced":2},"lastError":null}` | Identique à l’attendu | Aucun |
| 4 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 5 | État lu après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["rouge","bleu","rouge","vert"],"result":{"wellPlaced":2,"misplaced":2}}],"lastGuess":["rouge","bleu","rouge","vert"],"lastResult":{"wellPlaced":2,"misplaced":2},"lastError":null}` | Identique à l’attendu | Aucun |
| 6 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>38. T08 · indices 4/0 · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | État renvoyé après proposition | `{"status":"won","attempts":1,"history":[{"guess":["rouge","rouge","bleu","vert"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["rouge","rouge","bleu","vert"],"lastResult":{"wellPlaced":4,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 4 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 5 | État lu après proposition | `{"status":"won","attempts":1,"history":[{"guess":["rouge","rouge","bleu","vert"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["rouge","rouge","bleu","vert"],"lastResult":{"wellPlaced":4,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 6 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>39. T09 · indices 1/2 · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | État renvoyé après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["rouge","bleu","rouge","rouge"],"result":{"wellPlaced":1,"misplaced":2}}],"lastGuess":["rouge","bleu","rouge","rouge"],"lastResult":{"wellPlaced":1,"misplaced":2},"lastError":null}` | Identique à l’attendu | Aucun |
| 4 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 5 | État lu après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["rouge","bleu","rouge","rouge"],"result":{"wellPlaced":1,"misplaced":2}}],"lastGuess":["rouge","bleu","rouge","rouge"],"lastResult":{"wellPlaced":1,"misplaced":2},"lastError":null}` | Identique à l’attendu | Aucun |
| 6 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>40. Victoire au dixième essai · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | État renvoyé après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 4 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 5 | État lu après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 6 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 7 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 8 | État renvoyé après proposition | `{"status":"playing","attempts":2,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 9 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 10 | État lu après proposition | `{"status":"playing","attempts":2,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 11 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 12 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 13 | État renvoyé après proposition | `{"status":"playing","attempts":3,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 14 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 15 | État lu après proposition | `{"status":"playing","attempts":3,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 16 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 17 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 18 | État renvoyé après proposition | `{"status":"playing","attempts":4,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 19 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 20 | État lu après proposition | `{"status":"playing","attempts":4,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 21 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 22 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 23 | État renvoyé après proposition | `{"status":"playing","attempts":5,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 24 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 25 | État lu après proposition | `{"status":"playing","attempts":5,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 26 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 27 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 28 | État renvoyé après proposition | `{"status":"playing","attempts":6,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 29 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 30 | État lu après proposition | `{"status":"playing","attempts":6,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 31 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 32 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 33 | État renvoyé après proposition | `{"status":"playing","attempts":7,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 34 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 35 | État lu après proposition | `{"status":"playing","attempts":7,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 36 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 37 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 38 | État renvoyé après proposition | `{"status":"playing","attempts":8,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 39 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 40 | État lu après proposition | `{"status":"playing","attempts":8,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 41 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 42 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 43 | État renvoyé après proposition | `{"status":"playing","attempts":9,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 44 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 45 | État lu après proposition | `{"status":"playing","attempts":9,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 46 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 47 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 48 | État renvoyé après proposition | `{"status":"won","attempts":10,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["rouge","rouge","rouge","rouge"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["rouge","rouge","rouge","rouge"],"lastResult":{"wellPlaced":4,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 49 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 50 | État lu après proposition | `{"status":"won","attempts":10,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["rouge","rouge","rouge","rouge"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["rouge","rouge","rouge","rouge"],"lastResult":{"wellPlaced":4,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 51 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>41. Refus à neuf essais, puis victoire au dixième · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | État renvoyé après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 4 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 5 | État lu après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 6 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 7 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 8 | État renvoyé après proposition | `{"status":"playing","attempts":2,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 9 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 10 | État lu après proposition | `{"status":"playing","attempts":2,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 11 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 12 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 13 | État renvoyé après proposition | `{"status":"playing","attempts":3,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 14 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 15 | État lu après proposition | `{"status":"playing","attempts":3,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 16 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 17 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 18 | État renvoyé après proposition | `{"status":"playing","attempts":4,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 19 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 20 | État lu après proposition | `{"status":"playing","attempts":4,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 21 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 22 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 23 | État renvoyé après proposition | `{"status":"playing","attempts":5,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 24 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 25 | État lu après proposition | `{"status":"playing","attempts":5,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 26 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 27 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 28 | État renvoyé après proposition | `{"status":"playing","attempts":6,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 29 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 30 | État lu après proposition | `{"status":"playing","attempts":6,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 31 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 32 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 33 | État renvoyé après proposition | `{"status":"playing","attempts":7,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 34 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 35 | État lu après proposition | `{"status":"playing","attempts":7,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 36 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 37 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 38 | État renvoyé après proposition | `{"status":"playing","attempts":8,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 39 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 40 | État lu après proposition | `{"status":"playing","attempts":8,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 41 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 42 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 43 | État renvoyé après proposition | `{"status":"playing","attempts":9,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 44 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 45 | État lu après proposition | `{"status":"playing","attempts":9,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 46 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 47 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 48 | Données de jeu après refus | `{"status":"playing","attempts":9,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 49 | Erreur retournée | `{"code":"invalid-length","messageNonVide":true}` | `{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai.","messageNonVide":true}` | Aucun |
| 50 | État lu après refus | `{"status":"playing","attempts":9,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":{"code":"invalid-length","message":"Veuillez sélectionner 4 couleurs avant de valider l’essai."}}` | Identique à l’attendu | Aucun |
| 51 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 52 | État renvoyé après proposition | `{"status":"won","attempts":10,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["rouge","rouge","rouge","rouge"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["rouge","rouge","rouge","rouge"],"lastResult":{"wellPlaced":4,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 53 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 54 | État lu après proposition | `{"status":"won","attempts":10,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["rouge","rouge","rouge","rouge"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["rouge","rouge","rouge","rouge"],"lastResult":{"wellPlaced":4,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 55 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>42. Défaite au dixième essai et propositions après défaite · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | État renvoyé après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 4 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 5 | État lu après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 6 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 7 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 8 | État renvoyé après proposition | `{"status":"playing","attempts":2,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 9 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 10 | État lu après proposition | `{"status":"playing","attempts":2,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 11 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 12 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 13 | État renvoyé après proposition | `{"status":"playing","attempts":3,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 14 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 15 | État lu après proposition | `{"status":"playing","attempts":3,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 16 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 17 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 18 | État renvoyé après proposition | `{"status":"playing","attempts":4,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 19 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 20 | État lu après proposition | `{"status":"playing","attempts":4,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 21 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 22 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 23 | État renvoyé après proposition | `{"status":"playing","attempts":5,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 24 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 25 | État lu après proposition | `{"status":"playing","attempts":5,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 26 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 27 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 28 | État renvoyé après proposition | `{"status":"playing","attempts":6,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 29 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 30 | État lu après proposition | `{"status":"playing","attempts":6,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 31 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 32 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 33 | État renvoyé après proposition | `{"status":"playing","attempts":7,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 34 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 35 | État lu après proposition | `{"status":"playing","attempts":7,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 36 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 37 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 38 | État renvoyé après proposition | `{"status":"playing","attempts":8,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 39 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 40 | État lu après proposition | `{"status":"playing","attempts":8,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 41 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 42 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 43 | État renvoyé après proposition | `{"status":"playing","attempts":9,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 44 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 45 | État lu après proposition | `{"status":"playing","attempts":9,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 46 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 47 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 48 | État renvoyé après proposition | `{"status":"lost","attempts":10,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 49 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 50 | État lu après proposition | `{"status":"lost","attempts":10,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 51 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 52 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 53 | Données de jeu après refus | `{"status":"lost","attempts":10,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 54 | Erreur retournée | `{"code":"game-finished","messageNonVide":true}` | `{"code":"game-finished","message":"La partie est terminée. Lancez une nouvelle partie.","messageNonVide":true}` | Aucun |
| 55 | État lu après refus | `{"status":"lost","attempts":10,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":{"code":"game-finished","message":"La partie est terminée. Lancez une nouvelle partie."}}` | Identique à l’attendu | Aucun |
| 56 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 57 | Données de jeu après refus | `{"status":"lost","attempts":10,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 58 | Erreur retournée | `{"code":"game-finished","messageNonVide":true}` | `{"code":"game-finished","message":"La partie est terminée. Lancez une nouvelle partie.","messageNonVide":true}` | Aucun |
| 59 | État lu après refus | `{"status":"lost","attempts":10,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":{"code":"game-finished","message":"La partie est terminée. Lancez une nouvelle partie."}}` | Identique à l’attendu | Aucun |
| 60 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 61 | État renvoyé au démarrage | `{"status":"playing","attempts":0,"history":[],"lastGuess":null,"lastResult":null,"lastError":null}` | Identique à l’attendu | Aucun |
| 62 | État renvoyé au démarrage · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 63 | État lu après démarrage | `{"status":"playing","attempts":0,"history":[],"lastGuess":null,"lastResult":null,"lastError":null}` | Identique à l’attendu | Aucun |
| 64 | État lu après démarrage · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 65 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 66 | État renvoyé après proposition | `{"status":"won","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":4,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 67 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 68 | État lu après proposition | `{"status":"won","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":4,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 69 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>43. Propositions après victoire et redémarrage · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | État renvoyé après proposition | `{"status":"won","attempts":1,"history":[{"guess":["rouge","rouge","rouge","rouge"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["rouge","rouge","rouge","rouge"],"lastResult":{"wellPlaced":4,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 4 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 5 | État lu après proposition | `{"status":"won","attempts":1,"history":[{"guess":["rouge","rouge","rouge","rouge"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["rouge","rouge","rouge","rouge"],"lastResult":{"wellPlaced":4,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 6 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 7 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 8 | Données de jeu après refus | `{"status":"won","attempts":1,"history":[{"guess":["rouge","rouge","rouge","rouge"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["rouge","rouge","rouge","rouge"],"lastResult":{"wellPlaced":4,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 9 | Erreur retournée | `{"code":"game-finished","messageNonVide":true}` | `{"code":"game-finished","message":"La partie est terminée. Lancez une nouvelle partie.","messageNonVide":true}` | Aucun |
| 10 | État lu après refus | `{"status":"won","attempts":1,"history":[{"guess":["rouge","rouge","rouge","rouge"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["rouge","rouge","rouge","rouge"],"lastResult":{"wellPlaced":4,"misplaced":0},"lastError":{"code":"game-finished","message":"La partie est terminée. Lancez une nouvelle partie."}}` | Identique à l’attendu | Aucun |
| 11 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 12 | Données de jeu après refus | `{"status":"won","attempts":1,"history":[{"guess":["rouge","rouge","rouge","rouge"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["rouge","rouge","rouge","rouge"],"lastResult":{"wellPlaced":4,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 13 | Erreur retournée | `{"code":"game-finished","messageNonVide":true}` | `{"code":"game-finished","message":"La partie est terminée. Lancez une nouvelle partie.","messageNonVide":true}` | Aucun |
| 14 | État lu après refus | `{"status":"won","attempts":1,"history":[{"guess":["rouge","rouge","rouge","rouge"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["rouge","rouge","rouge","rouge"],"lastResult":{"wellPlaced":4,"misplaced":0},"lastError":{"code":"game-finished","message":"La partie est terminée. Lancez une nouvelle partie."}}` | Identique à l’attendu | Aucun |
| 15 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 16 | État renvoyé au démarrage | `{"status":"playing","attempts":0,"history":[],"lastGuess":null,"lastResult":null,"lastError":null}` | Identique à l’attendu | Aucun |
| 17 | État renvoyé au démarrage · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 18 | État lu après démarrage | `{"status":"playing","attempts":0,"history":[],"lastGuess":null,"lastResult":null,"lastError":null}` | Identique à l’attendu | Aucun |
| 19 | État lu après démarrage · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 20 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 21 | État renvoyé après proposition | `{"status":"won","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":4,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 22 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 23 | État lu après proposition | `{"status":"won","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":4,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 24 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>44. Redémarrage en cours de partie · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | État renvoyé après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 4 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 5 | État lu après proposition | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 6 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 7 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 8 | Données de jeu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0}}` | Identique à l’attendu | Aucun |
| 9 | Erreur retournée | `{"code":"invalid-type","messageNonVide":true}` | `{"code":"invalid-type","message":"Le code doit être un tableau complet de chaînes de caractères.","messageNonVide":true}` | Aucun |
| 10 | État lu après refus | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":{"code":"invalid-type","message":"Le code doit être un tableau complet de chaînes de caractères."}}` | Identique à l’attendu | Aucun |
| 11 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 12 | État renvoyé au démarrage | `{"status":"playing","attempts":0,"history":[],"lastGuess":null,"lastResult":null,"lastError":null}` | Identique à l’attendu | Aucun |
| 13 | État renvoyé au démarrage · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 14 | État lu après démarrage | `{"status":"playing","attempts":0,"history":[],"lastGuess":null,"lastResult":null,"lastError":null}` | Identique à l’attendu | Aucun |
| 15 | État lu après démarrage · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 16 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 17 | État renvoyé après proposition | `{"status":"won","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":4,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 18 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 19 | État lu après proposition | `{"status":"won","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":4,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 20 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |

</details>

<details>
<summary>45. Copies indépendantes des paramètres et des résultats · OK</summary>

| Nº | Contrôle | Attendu | Obtenu | Écarts |
| ---: | --- | --- | --- | --- |
| 1 | startGame retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 2 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 3 | Palette conservée | `{"apiVersion":"0.2","rulesVersion":"code-couleurs-1.0","secretLength":4,"maxAttempts":10,"allowDuplicates":true,"colors":["rouge","bleu","vert","jaune","orange","violet"]}` | Identique à l’attendu | Aucun |
| 4 | Historique conservé | `{"status":"playing","attempts":1,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}}],"lastGuess":["bleu","bleu","bleu","bleu"],"lastResult":{"wellPlaced":0,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 5 | Historique conservé · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 6 | submitGuess retourne une promesse | `true` | Identique à l’attendu | Aucun |
| 7 | État renvoyé après proposition | `{"status":"won","attempts":2,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["rouge","rouge","rouge","rouge"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["rouge","rouge","rouge","rouge"],"lastResult":{"wellPlaced":4,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 8 | État renvoyé après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |
| 9 | État lu après proposition | `{"status":"won","attempts":2,"history":[{"guess":["bleu","bleu","bleu","bleu"],"result":{"wellPlaced":0,"misplaced":0}},{"guess":["rouge","rouge","rouge","rouge"],"result":{"wellPlaced":4,"misplaced":0}}],"lastGuess":["rouge","rouge","rouge","rouge"],"lastResult":{"wellPlaced":4,"misplaced":0},"lastError":null}` | Identique à l’attendu | Aucun |
| 10 | État lu après proposition · champs réservés | `{"secret":false,"solution":false}` | Identique à l’attendu | Aucun |

</details>

## Portée du rapport

Le script signale cinq contrôles d’interface à effectuer séparément. Leurs résultats, dont l’essai sur iPhone, figurent dans le [mode d’emploi](README.md).
