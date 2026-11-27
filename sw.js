/* הכתובת הישנה של המנג'ר: בלי מטמון. מוחק את המטמון הישן ומשחרר את עצמו */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.indexOf("mgr-") === 0).map(k => caches.delete(k)))).then(() => self.registration.unregister())));
