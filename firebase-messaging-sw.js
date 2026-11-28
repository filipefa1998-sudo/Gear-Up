// Gear Up service worker: shows push reminders and keeps the app shell available offline.
const SHELL = 'gearup-v2';
const FILES = ['./', 'index.html', 'plan.js', 'firebase-config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/badge-72.png', 'icons/favicon-32.png', 'fuel.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== SHELL).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first for the app's own files, cache as a fallback when offline.
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/__/')) return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone(); caches.open(SHELL).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});

// Firebase Cloud Messaging (data-only messages sent by the reminder function)
try {
  importScripts('firebase-config.js');
  const cfg = self.GAMEPLAN_FIREBASE;
  if (cfg && cfg.apiKey && !String(cfg.apiKey).startsWith('PASTE')) {
    importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
                  'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
    firebase.initializeApp(cfg);
    firebase.messaging().onBackgroundMessage(p => {
      const d = p.data || {};
      return self.registration.showNotification(d.title || 'Gear Up', {
        body: d.body || '', tag: d.tag || undefined, renotify: !!d.tag,
        icon: 'icons/icon-192.png', badge: 'icons/badge-72.png',
        data: { url: d.url || './#today' },
      });
    });
  }
} catch (err) { /* no config yet: app still works offline without push */ }

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './#today', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if (c.url.startsWith(self.registration.scope)) { c.navigate(url).catch(() => {}); return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
