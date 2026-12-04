// Alvex Kassa — ilova sifatida o'rnatish uchun. Hech narsani keshlamaydi, har doim eng yangi versiya ochiladi.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
