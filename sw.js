// Çevrimdışı destek: önce internetten al, bağlantı yoksa kopyayı kullan.
const CACHE = 'ajandam-v1';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/base.css',
  'css/budget.css',
  'css/home.css',
  'css/journal.css',
  'css/plans.css',
  'css/themes.css',
  'js/app.js',
  'js/backup.js',
  'js/budget/budget.js',
  'js/budget/categories.js',
  'js/budget/chart.js',
  'js/greeting.js',
  'js/home/archive.js',
  'js/home/daily.js',
  'js/home/sudoku.js',
  'js/home/summary.js',
  'js/home/wins.js',
  'js/home/work.js',
  'js/images.js',
  'js/journal/diary.js',
  'js/journal/library.js',
  'js/journal/questions-data.js',
  'js/journal/questions.js',
  'js/plans/goals.js',
  'js/plans/vision.js',
  'js/plans/wishlist.js',
  'js/pwa.js',
  'js/store.js',
  'js/theme.js',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return response;
      })
      .catch(() => caches.match(e.request))
  );
});
