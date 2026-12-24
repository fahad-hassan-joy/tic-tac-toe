const CACHE='tic-tac-toe-ultimate-v3';
const ASSETS=['./','./index.html','./style.css','./js/logic.js','./js/app.js','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener
