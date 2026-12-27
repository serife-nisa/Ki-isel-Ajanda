// Uygulama bir web adresinde açılınca çevrimdışı çalışmayı etkinleştirir.
if ('serviceWorker' in navigator && !window.claude && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('sw.js');
}
