// 부모님 폰 알림: 서비스 워커가 푸시를 받아 알림을 띄우고, 누르면 앱을 연다 (vite.config.js workbox.importScripts)
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || '슈퍼듀퍼', {
    body: d.body || '', icon: 'pwa-192x192.png', tag: d.tag || 'hhp', renotify: true, data: { url: self.registration.scope },
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((ws) => {
    for (const w of ws) if ('focus' in w) return w.focus();
    return self.clients.openWindow((e.notification.data && e.notification.data.url) || './');
  }));
});
