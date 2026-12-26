const firebaseConfig = {
  apiKey: "AIzaSyCgLhnXdhxllASWtG2dVXl-cgIwxNCtlUE",
  authDomain: "comlemos-66e5f.firebaseapp.com",
  databaseURL: "https://comlemos-66e5f-default-rtdb.firebaseio.com",
  projectId: "comlemos-66e5f",
  storageBucket: "comlemos-66e5f.firebasestorage.app",
  messagingSenderId: "1018092913555",
  appId: "1:1018092913555:web:bdb27511a67ac36d979e66"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
db.enablePersistence({ synchronizeTabs: true }).catch((err) => {
  console.warn('Persistência offline indisponível:', err);
});

function showLoadingBanner() {
  const el = document.getElementById('loadBanner');
  if (el) el.innerHTML = '<div class="banner banner-loading">Carregando dados...</div>';
}
function showLoadError(msg) {
  const el = document.getElementById('loadBanner');
  if (el) {
    el.innerHTML =
      '<div class="banner banner-error">Não foi possível carregar os dados.<br>' +
      (msg || 'Verifique sua internet e tente novamente.') +
      '<button onclick="location.reload()">Recarregar</button></div>';
  }
}
function clearLoadBanner() {
  const el = document.getElementById('loadBanner');
  if (el) el.innerHTML = '';
}

showLoadingBanner();
let _loadWatchdog = setTimeout(() => {
  showLoadError('A conexão demorou demais para responder.');
}, 10000);
function markLoaded() {
  clearTimeout(_loadWatchdog);
  clearLoadBanner();
}

window.addEventListener('error', (e) => {
  console.error('Erro na página:', e.error || e.message);
  showLoadError(String((e.error && e.error.message) || e.message || 'Erro desconhecido.'));
});
window.addEventListener('unhandledrejection', (e) => {
  console.error('Promessa rejeitada:', e.reason);
  showLoadError(String((e.reason && e.reason.message) || e.reason || 'Erro desconhecido.'));
});
