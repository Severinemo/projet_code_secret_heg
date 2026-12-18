/* Coller ce fichier entier dans la console depuis une page du site GitHub Pages. */
(() => {
  'use strict';

  const colors = ['rouge', 'bleu', 'vert', 'jaune', 'orange', 'violet'];
  const [rouge, bleu, vert, jaune, orange, violet] = colors;
  const code = [rouge, bleu, vert, jaune];
  const repeated = [rouge, rouge, bleu, vert];
  const fourRed = Array(4).fill(rouge);
  const fourBlue = Array(4).fill(bleu);
  const config = {
    apiVersion: '0.2', rulesVersion: 'code-couleurs-1.0', secretLength: 4,
    maxAttempts: 10, allowDuplicates: true, colors,
  };
  const initial = {
    status: 'not-started', attempts: 0, history: [],
    lastGuess: null, lastResult: null, lastError: null,
  };
  const playing = { ...initial, status: 'playing' };
  const manualChecks = [
    'Un appel API met à jour le compteur, la proposition, les indices et la fin de partie sur l’écran avant la résolution de la promesse.',
    'Une proposition modifiée puis validée à l’écran apparaît dans getState() avec le même ordre et les mêmes indices.',
    'Un refus pendant la partie affiche une explication. Valider après la fin ne change pas les données de jeu.',
    'Le bouton Nouvelle partie vide l’historique, le compteur et les indices, à l’écran et dans getState().',
    'Sur ordinateur et smartphone, les couleurs sont reconnaissables par un nom ou un symbole et les essais restent lisibles. La saisie fonctionne au clavier et au toucher.',
  ];

  const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
  const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
  const isPromise = value => Object.prototype.toString.call(value) === '[object Promise]';

  class MutationTimeout extends Error {}

  function withTimeout(promise, ms, label, TimeoutError = Error) {
    let timer;
    const deadline = new Promise((_, reject) => {
      timer = setTimeout(() => reject(new TimeoutError(`${label} · délai de ${ms} ms dépassé`)), ms);
    });
    return Promise.race([promise, deadline]).finally(() => clearTimeout(timer));
  }

  function snapshot(value) {
    if (value === undefined) return '(undefined)';
    try {
      return JSON.parse(JSON.stringify(value));
    } catch {
      return '(valeur non sérialisable en JSON)';
    }
  }

  function differences(expected, actual, exact, path = '$') {
    if (Object.is(expected, actual)) return [];
    if (expected === null || typeof expected !== 'object' || actual === null ||
        typeof actual !== 'object' || Array.isArray(expected) !== Array.isArray(actual)) {
      return [{ chemin: path, attendu: snapshot(expected), obtenu: snapshot(actual) }];
    }
    const gaps = [];
    if (Array.isArray(expected) && expected.length !== actual.length) {
      gaps.push({ chemin: `${path}.length`, attendu: expected.length, obtenu: actual.length });
    }
    for (const key of Object.keys(expected)) {
      const field = Array.isArray(expected) ? `${path}[${key}]` : `${path}.${key}`;
      if (own(actual, key)) gaps.push(...differences(expected[key], actual[key], exact, field));
      else gaps.push({ chemin: field, attendu: snapshot(expected[key]), obtenu: '(champ absent)' });
    }
    if (exact) {
      for (const key of Object.keys(actual)) {
        if (!own(expected, key)) {
          gaps.push({ chemin: `${path}.${key}`, attendu: '(champ absent)', obtenu: snapshot(actual[key]) });
        }
      }
    }
    return gaps;
  }

  function errorDetails(value) {
    return { code: value?.code, message: value?.message,
      messageNonVide: typeof value?.message === 'string' && value.message.trim().length > 0 };
  }

  function gameState(entries, status = 'playing') {
    const last = entries.at(-1);
    return {
      status, attempts: entries.length, history: entries, lastGuess: last?.guess ?? null,
      lastResult: last?.result ?? null, lastError: null,
    };
  }

  const entry = (guess, wellPlaced, misplaced) => ({ guess, result: { wellPlaced, misplaced } });

  // Construire les arguments dans le contexte du jeu, en conservant les trous et undefined.
  function inGameWindow(value, win) {
    if (Array.isArray(value)) {
      const array = new win.Array(value.length);
      for (const key of Object.keys(value)) array[key] = inGameWindow(value[key], win);
      return array;
    }
    if (value instanceof Date) return new win.Date(value.getTime());
    if (value && typeof value === 'object') {
      const object = new win.Object();
      for (const key of Object.keys(value)) object[key] = inGameWindow(value[key], win);
      return object;
    }
    return value;
  }

  async function openFrame(url, frames, timeout) {
    const frame = document.createElement('iframe');
    frame.title = `Test Code secret · ${url.href}`;
    frame.style.cssText = 'position:fixed;left:-20000px;top:0;width:1024px;height:768px;pointer-events:none';
    frames.push(frame);
    const loaded = new Promise((resolve, reject) => {
      frame.addEventListener('load', resolve, { once: true });
      frame.addEventListener('error', () => reject(new Error('Chargement du jeu impossible.')), { once: true });
    });
    frame.src = url.href;
    document.body.append(frame);
    await withTimeout(loaded, timeout, 'Chargement de la page');
    try {
      const win = frame.contentWindow;
      void win.document;
      if (win.location.href === 'about:blank') throw new Error();
      return win;
    } catch {
      throw new Error('Page inaccessible dans le cadre. Vérifier les redirections et les restrictions d’intégration du site.');
    }
  }

  async function testUrl(address, timeout) {
    const report = { adresse: String(address), urlTest: null, tests: [], manuel: [] };
    const frames = [];
    let current;

    function check(label, expected, actual, exact = false) {
      const ecarts = differences(expected, actual, exact);
      current.controles.push({ verification: label, attendu: snapshot(expected), obtenu: snapshot(actual), ecarts });
    }

    async function run(name, test, critical = false) {
      current = { test: name, controles: [] };
      report.tests.push(current);
      try {
        await test();
      } catch (error) {
        check('Exécution du scénario', 'Appels terminés', String(error));
        if (error instanceof MutationTimeout) {
          current.statut = 'BLOQUANT';
          throw error;
        }
      }
      current.statut = current.controles.some(control => control.ecarts.length) ? 'ÉCHEC' : 'OK';
      if (critical && current.statut === 'ÉCHEC') current.statut = 'BLOQUANT';
      return current.statut === 'OK';
    }

    try {
      let normalUrl, testUrl, win, api;
      if (!await run('Adresse de la page', () => {
        normalUrl = new URL(address, location.href);
        testUrl = new URL(normalUrl);
        testUrl.searchParams.set('test', '1');
        normalUrl.searchParams.delete('test');
        report.urlTest = testUrl.href;
        check('Protocole HTTP ou HTTPS', true, /^https?:$/.test(testUrl.protocol));
        check('Origine accessible depuis cette console', location.origin, testUrl.origin);
      }, true)) return report;

      await run('Accès sans paramètre test', async () => {
        const normalWin = await openFrame(normalUrl, frames, timeout);
        check('Exposition de window.codeSecretTest après chargement', false, 'codeSecretTest' in normalWin);
      });

      if (!await run('Accès avec test=1 et attente de l’API', async () => {
        win = await openFrame(testUrl, frames, timeout);
        const methods = ['getConfig', 'startGame', 'submitGuess', 'getState'];
        const deadline = Date.now() + timeout;
        do {
          api = win.codeSecretTest;
          if (methods.every(method => typeof api?.[method] === 'function')) break;
          await pause(50);
        } while (Date.now() < deadline);
        check('window.codeSecretTest disponible', true, Boolean(api));
        for (const method of methods) check(method, 'function', typeof api?.[method]);
      }, true)) return report;

      report.manuel = manualChecks.map(attendu => ({ attendu, obtenu: 'À observer', statut: 'MANUEL' }));
      const read = () => api.getState();
      const fitsState = (label, expected, actual) => {
        check(label, expected, actual);
        check(`${label} · champs réservés`, { secret: false, solution: false }, {
          secret: Boolean(actual && typeof actual === 'object' && 'secret' in actual),
          solution: Boolean(actual && typeof actual === 'object' && 'solution' in actual),
        });
      };
      const call = (method, args) => {
        const result = api[method](...args);
        check(`${method} retourne une promesse`, true, isPromise(result));
        return withTimeout(result, timeout, method, MutationTimeout);
      };
      const start = (...args) => call('startGame', args.map(value => inGameWindow(value, win)));
      const submit = value => call('submitGuess', [inGameWindow(value, win)]);
      const checkStarted = async (...args) => {
        fitsState('État renvoyé au démarrage', playing, await start(...args));
        fitsState('État lu après démarrage', playing, read());
      };
      const checkGuess = async (guess, expected) => {
        fitsState('État renvoyé après proposition', expected, await submit(guess));
        fitsState('État lu après proposition', expected, read());
      };
      const refuse = async (guess, errorCode) => {
        const before = snapshot(read());
        delete before.lastError;
        const { lastError, ...after } = await submit(guess);
        check('Données de jeu après refus', before, after, true);
        check('Erreur retournée', { code: errorCode, messageNonVide: true }, errorDetails(lastError));
        check('État lu après refus', { ...after, lastError }, read(), true);
      };

      await run('getConfig et version', () => {
        check('Version publique', '0.2', api.version);
        const result = api.getConfig();
        check('Configuration synchrone', false, isPromise(result));
        check('Configuration commune', config, result);
        check('Configuration sérialisable', config, JSON.parse(JSON.stringify(result)));
      });
      await run('getState au chargement', () => {
        const state = read();
        check('Lecture synchrone', false, isPromise(state));
        fitsState('État initial', initial, state);
        check('État initial sérialisable', initial, JSON.parse(JSON.stringify(state)));
      });
      await run('Priorité avant démarrage', () => refuse(null, 'game-not-started'));

      for (const [name, args] of [['()', []], ['(undefined)', [undefined]], ['({})', [{}]]]) {
        await run(`Tirage sans secret · startGame${name}`, () => checkStarted(...args));
      }
      await run('Secret imposé avec répétitions', async () => {
        await checkStarted({ secret: repeated });
        await checkGuess(repeated, gameState([entry(repeated, 4, 0)], 'won'));
      });

      const wrongLengthAndColor = ['purple'];
      const wrongColor = [rouge, bleu, vert, 'Violet'];
      const hole = [rouge, , vert, jaune];
      const invalidStarts = [
        ['options nulles', null, 'invalid-options'],
        ['options en tableau', [], 'invalid-options'],
        ['objet non ordinaire', new Date(0), 'invalid-options'],
        ['clé inconnue avant secret invalide', { autre: true, secret: null }, 'invalid-options'],
        ['secret présent à undefined', { secret: undefined }, 'invalid-type'],
        ['secret null', { secret: null }, 'invalid-type'],
        ['trou dans le secret', { secret: hole }, 'invalid-type'],
        ['type avant longueur', { secret: [rouge, null] }, 'invalid-type'],
        ['longueur avant couleur', { secret: wrongLengthAndColor }, 'invalid-length'],
        ['couleur incorrecte', { secret: wrongColor }, 'invalid-color'],
      ];
      for (const [name, options, errorCode] of invalidStarts) {
        await run(`Démarrage invalide · ${name}`, async () => {
          await start({ secret: code });
          await submit(fourBlue);
          await refuse([rouge], 'invalid-length');
          const before = snapshot(read());
          const promise = api.startGame(inGameWindow(options, win));
          check('startGame retourne une promesse', true, isPromise(promise));
          const outcome = await withTimeout(Promise.resolve(promise).then(
            value => ({ issue: 'résolue', valeur: value }),
            error => ({ issue: 'rejetée', estUneError: error instanceof win.Error || error instanceof Error,
              ...errorDetails(error) }),
          ), timeout, 'Démarrage invalide', MutationTimeout);
          check('Rejet avec Error', { issue: 'rejetée', estUneError: true, code: errorCode,
            messageNonVide: true }, outcome);
          check('État intégralement conservé', before, read(), true);
        });
      }

      const invalidGuesses = [
        ['valeur non tableau', 'rouge', 'invalid-type'],
        ['tableau troué', hole, 'invalid-type'],
        ['type avant longueur', [rouge, null], 'invalid-type'],
        ['proposition courte', [rouge], 'invalid-length'],
        ['proposition longue', [...code, violet], 'invalid-length'],
        ['longueur avant couleur', wrongLengthAndColor, 'invalid-length'],
        ['majuscule', wrongColor, 'invalid-color'],
        ['espaces', [rouge, bleu, vert, ' violet '], 'invalid-color'],
        ['traduction', [rouge, bleu, vert, 'purple'], 'invalid-color'],
      ];
      for (const [name, guess, errorCode] of invalidGuesses) {
        await run(`Proposition refusée · ${name}`, async () => {
          await start({ secret: code });
          await submit(fourBlue);
          await refuse(guess, errorCode);
        });
      }
      await run('Lecture après refus et effacement de l’erreur au prochain essai valide', async () => {
        await start({ secret: code });
        await refuse(null, 'invalid-type');
        const before = snapshot(read());
        api.getConfig();
        check('Les deux lectures conservent lastError', before, read(), true);
        const guess = [violet, violet, violet, violet];
        await checkGuess(guess, gameState([entry(guess, 0, 0)]));
      });

      const scores = [
        ['T01', code, [rouge, vert, bleu, orange], 1, 2],
        ['T02', code, [orange, violet, rouge, bleu], 0, 2],
        ['T03', code, [bleu, rouge, jaune, vert], 0, 4],
        ['T04', code, [rouge, bleu, jaune, vert], 2, 2],
        ['T05', code, code, 4, 0],
        ['T06', repeated, fourRed, 2, 0],
        ['T07', repeated, [rouge, bleu, rouge, vert], 2, 2],
        ['T08', repeated, repeated, 4, 0],
        ['T09', repeated, [rouge, bleu, rouge, rouge], 1, 2],
      ];
      for (const [id, secret, guess, wellPlaced, misplaced] of scores) {
        await run(`${id} · indices ${wellPlaced}/${misplaced}`, async () => {
          await start({ secret });
          const status = wellPlaced === 4 ? 'won' : 'playing';
          await checkGuess(guess, gameState([entry(guess, wellPlaced, misplaced)], status));
        });
      }

      async function nineAttempts() {
        await start({ secret: fourRed });
        const entries = [];
        for (let index = 0; index < 9; index++) {
          entries.push(entry(fourBlue, 0, 0));
          await checkGuess(fourBlue, gameState(entries.slice()));
        }
        return entries;
      }

      await run('Victoire au dixième essai', async () => {
        const entries = await nineAttempts();
        await checkGuess(fourRed, gameState([...entries, entry(fourRed, 4, 0)], 'won'));
      });
      await run('Refus à neuf essais, puis victoire au dixième', async () => {
        const entries = await nineAttempts();
        await refuse([rouge], 'invalid-length');
        await checkGuess(fourRed, gameState([...entries, entry(fourRed, 4, 0)], 'won'));
      });
      await run('Défaite au dixième essai et propositions après défaite', async () => {
        const entries = await nineAttempts();
        await checkGuess(fourBlue, gameState([...entries, entry(fourBlue, 0, 0)], 'lost'));
        await refuse(fourRed, 'game-finished');
        await refuse(null, 'game-finished');
        await checkStarted({ secret: fourBlue });
        await checkGuess(fourBlue, gameState([entry(fourBlue, 4, 0)], 'won'));
      });
      await run('Propositions après victoire et redémarrage', async () => {
        await start({ secret: fourRed });
        await checkGuess(fourRed, gameState([entry(fourRed, 4, 0)], 'won'));
        await refuse(fourBlue, 'game-finished');
        await refuse(null, 'game-finished');
        await checkStarted({ secret: fourBlue });
        await checkGuess(fourBlue, gameState([entry(fourBlue, 4, 0)], 'won'));
      });
      await run('Redémarrage en cours de partie', async () => {
        await start({ secret: fourRed });
        await checkGuess(fourBlue, gameState([entry(fourBlue, 0, 0)]));
        await refuse(null, 'invalid-type');
        await checkStarted({ secret: fourBlue });
        await checkGuess(fourBlue, gameState([entry(fourBlue, 4, 0)], 'won'));
      });
      await run('Copies indépendantes des paramètres et des résultats', async () => {
        const options = inGameWindow({ secret: fourRed }, win);
        const startResult = await call('startGame', [options]);
        const guess = inGameWindow(fourBlue, win);
        const submitted = await call('submitGuess', [guess]);
        const observed = read();
        const settings = api.getConfig();
        // Reflect.set accepte aussi les réponses qui protègent leurs copies par gel.
        Reflect.set(options.secret, '0', bleu);
        Reflect.set(guess, '0', rouge);
        Reflect.set(startResult, 'status', 'lost');
        Reflect.set(settings.colors, '0', violet);
        for (const result of [observed, submitted]) {
          Reflect.set(result.history[0].guess, '0', rouge);
          Reflect.set(result.history[0].result, 'wellPlaced', 4);
          Reflect.set(result.lastGuess, '0', rouge);
          Reflect.set(result.lastResult, 'misplaced', 4);
          Reflect.set(result.history, 'length', 0);
        }
        check('Palette conservée', config, api.getConfig());
        const first = entry(fourBlue, 0, 0);
        fitsState('Historique conservé', gameState([first]), read());
        await checkGuess(fourRed, gameState([first, entry(fourRed, 4, 0)], 'won'));
      });
    } catch (error) {
      // Un appel encore en attente pourrait modifier la partie après le test suivant.
      if (!(error instanceof MutationTimeout)) throw error;
    } finally {
      for (const frame of frames) frame.remove();
    }
    return report;
  }

  function printReport(report) {
    const ok = report.tests.filter(test => test.statut === 'OK').length;
    const failures = report.tests.length - ok;
    report.bilan = { reussis: ok, echecs: failures, manuels: report.manuel.length,
      statut: report.tests.some(test => test.statut === 'BLOQUANT') ? 'BLOQUÉ' : failures ? 'ÉCHEC' : 'OK' };
    console.group(`Code secret · ${report.adresse} · ${report.bilan.statut} · ${ok}/${report.tests.length}`);
    console.table(report.tests.map(test => ({ test: test.test, statut: test.statut,
      ecarts: test.controles.reduce((total, control) => total + control.ecarts.length, 0) })));
    for (const test of report.tests) {
      const group = test.statut === 'OK' ? console.groupCollapsed : console.group;
      group.call(console, `${test.statut} · ${test.test}`);
      for (const control of test.controles) {
        console.log(control.verification, { attendu: control.attendu, obtenu: control.obtenu });
        if (control.ecarts.length) console.table(control.ecarts);
      }
      console.groupEnd();
    }
    if (report.manuel.length) console.table(report.manuel);
    console.groupEnd();
  }

  let running = false;
  window.testerCodeSecret = async (urls = location.href, { timeoutMs = 10000 } = {}) => {
    if (running) throw new Error('Une série de tests est déjà en cours dans cette page.');
    if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) throw new Error('timeoutMs doit être positif.');
    running = true;
    const reports = [];
    try {
      for (const address of Array.isArray(urls) ? urls : [urls]) {
        const report = await testUrl(address, timeoutMs);
        printReport(report);
        reports.push(report);
      }
      window.rapportsCodeSecret = reports;
      return reports;
    } finally {
      running = false;
    }
  };

  console.info('Testeur prêt. Lancer await testerCodeSecret() pour tester la page courante.');
})();
