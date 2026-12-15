const installButton = document.getElementById('install-button');
const installStatus = document.getElementById('install-status');
const offlineStatus = document.getElementById('offline-status');
let installPrompt = null;
function installed() {
  installPrompt = null;
  installButton.hidden = true;
  installStatus.textContent = 'Code secret est ouvert ou installé comme application.';
}
if (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone) installed();
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPrompt = event;
  installButton.hidden = false;
  installStatus.textContent = 'Votre navigateur propose l’installation de Code secret.';
});
installButton.addEventListener('click', async () => {
  if (!installPrompt) return;
  const prompt = installPrompt;
  installPrompt = null;
  installButton.hidden = true;
  try {
    await prompt.prompt();
    const choice = await prompt.userChoice;
    installStatus.textContent = choice.outcome === 'accepted'
      ? 'Demande acceptée. Terminez l’installation dans votre navigateur.'
      : 'Installation annulée. Vous pouvez continuer à jouer dans le navigateur.';
  } catch {
    installStatus.textContent = 'Utilisez le menu de votre navigateur pour installer le jeu.';
  }
});
window.addEventListener('appinstalled', installed);
if ('serviceWorker' in navigator && window.isSecureContext) {
  navigator.serviceWorker.register('./sw.js', {scope:'./', updateViaCache:'none'}).then(registration => {
    const updateMessage = () => {
      if (registration.waiting && navigator.serviceWorker.controller) {
        offlineStatus.textContent = 'Une mise à jour est prête. Fermez toutes les fenêtres du jeu, puis rouvrez-le pour l’utiliser. La partie en cours ne sera pas conservée.';
      }
    };
    updateMessage();
    registration.addEventListener('updatefound', () => {
      const worker = registration.installing;
      worker?.addEventListener('statechange', updateMessage);
    });
    navigator.serviceWorker.ready.then(() => {
      offlineStatus.textContent = 'Le jeu est prêt pour une prochaine ouverture hors connexion sur cet appareil, tant que les données du site sont conservées.';
      updateMessage();
    });
  }).catch(() => {
    offlineStatus.textContent = 'L’accès hors connexion n’a pas pu être préparé. Le jeu reste utilisable avec Internet.';
  });
} else {
  offlineStatus.textContent = 'Ce navigateur ne permet pas de préparer le mode hors connexion ici. Utilisez le jeu en ligne.';
}
