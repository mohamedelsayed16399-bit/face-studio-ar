// service worker — face-studio-ar
// الشل (index.html) من الكاش، وأصول الـCDN المعروفة (MediaPipe + نموذج
// face-landmarker + onnxruntime) بتتخزن runtime بعد أول تحميل وتتقدم
// cache-first بعد كده، فالميزة الأساسية تشتغل أوفلاين بعد أول مرة.
// أول مرة يحتاج إنترنت (مكتوبة صراحة في الواجهة كمان).
// نماذج الـAI الكبيرة من HuggingFace مش هنا: الصفحة نفسها بتخزنها في
// كاش 'nn-models-v1'، والـactivate بيحافظ عليه ومبيمسحوش.
const CACHE = 'face-studio-ar-v7';
const PREFIX = 'face-studio-ar-';
function isOwnCache(k) { return k.startsWith(PREFIX) && k !== CACHE && k !== CDN_CACHE && KEEP.indexOf(k) === -1; }
const CDN_CACHE = 'face-studio-ar-cdn-v1';
const KEEP = [CACHE, CDN_CACHE, 'nn-models-v1'];
const CORE = ['./', './index.html'];
const CDN_PREFIXES = [
  'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/',
  'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.20.1/',
  'https://storage.googleapis.com/mediapipe-models/'
];
function isCDN(url) {
  return CDN_PREFIXES.some(function (p) { return url.indexOf(p) === 0; });
}
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter(isOwnCache).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  if (isCDN(e.request.url)) {
    // cache-first للـCDN المعروف: أول مرة من الشبكة وبيتخزن، وبعدها من الكاش (أوفلاين)
    e.respondWith(caches.open(CDN_CACHE).then((cache) => cache.match(e.request).then((hit) => {
      if (hit) return hit;
      return fetch(e.request).then((res) => {
        if (res && (res.ok || res.type === 'opaque')) cache.put(e.request, res.clone());
        return res;
      });
    })));
    return;
  }
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).catch(() => caches.match('./index.html'))));
});
// offline fallback: عند فشل الشبكة يُقدَّم index.html من الكاش إن وُجد (offline)
