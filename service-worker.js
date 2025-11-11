const CACHE_NAME = 'history-app-v1';
const urlsToCache = [
  './', 
  './index.html',
  './style.css',
  './script.js',
  './manifest.json',
  // يجب إضافة روابط الأيقونات هنا بعد إضافتها
  './icon-192x192.png',
  './icon-512x512.png'
];

// تثبيت Service Worker وتخزين الملفات الأساسية
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// اعتراض طلبات الشبكة (Fetch) لخدمة الملفات من الذاكرة المؤقتة أولاً
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // إذا وجد الملف في الكاش، قم بإرجاعه
        if (response) {
          return response;
        }
        // وإلا، اذهب لجلب الملف من الشبكة
        return fetch(event.request);
      })
  );
});
