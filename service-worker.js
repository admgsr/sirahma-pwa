// SEMANGAT PWA service worker
// Data aplikasi, autentikasi, dan data pasien tidak disimpan ke cache.
self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Tidak memasang handler fetch: seluruh konten SEMANGAT diambil langsung
// dari jaringan dan tidak disimpan oleh service worker.
