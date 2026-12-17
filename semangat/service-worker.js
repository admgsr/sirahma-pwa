// SEMANGAT PWA: tidak menyimpan halaman aplikasi, autentikasi,
// maupun data pasien ke cache. Konten aplikasi tetap diambil dari jaringan.
self.addEventListener("install", (event) => {
  self.skipWaiting();
});
self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});
