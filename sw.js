/* 府城讀書桌 老師端通知用（只處理推播，不快取任何網頁） */
self.addEventListener('install', function () { self.skipWaiting() });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()) });
self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {} } catch (x) { d = { title: '府城讀書桌', body: e.data ? e.data.text() : '' } }
  e.waitUntil(self.registration.showNotification(d.title || '府城讀書桌', {
    body: d.body || '', tag: d.tag || 'fc', renotify: true,
    icon: 'favicon-192.png', badge: 'favicon-192.png',
    data: { url: d.url || 'teacher.html' }
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || 'teacher.html';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
    for (var i = 0; i < cs.length; i++) { if (cs[i].url.indexOf('teacher.html') > -1 && 'focus' in cs[i]) return cs[i].focus() }
    return self.clients.openWindow(url);
  }));
});
