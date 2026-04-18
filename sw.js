self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open('travel-app').then(function(cache) {
      return cache.addAll([
        './',
        './index.html'
      ]);
    })
  );
});