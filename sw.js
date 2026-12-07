// Quan tri hang hoa: khong luu dem du lieu, luon lay ban moi tu mang
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).catch(() => new Response('<meta charset="utf-8"><meta name="viewport" content="width=device-width"><p style="font:16px sans-serif;padding:24px">Mất mạng. Kiểm tra wifi hoặc 4G rồi mở lại app.</p>', { headers: { 'content-type': 'text/html; charset=utf-8' } })));
});
