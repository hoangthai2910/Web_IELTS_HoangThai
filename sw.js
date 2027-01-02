const CACHE = 'lucas-band-v93';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './upgrade-v30.css?v=42',
  './upgrade-v30.js?v=93',
  './upgrade-v39.js?v=42',
  './upgrade-v40.js?v=42',
  './upgrade-v41.js?v=42',
  './upgrade-v42.js?v=43',
  './upgrade-v43.css?v=44',
  './upgrade-v43.js?v=44',
  './upgrade-v44.css?v=45',
  './upgrade-v44.js?v=45',
  './upgrade-v45.css?v=46',
  './upgrade-v45.js?v=46',
  './upgrade-v46.css?v=47',
  './upgrade-v46.js?v=47',
  './upgrade-v47.css?v=48',
  './upgrade-v47.js?v=48',
  './upgrade-v48.css?v=49',
  './upgrade-v48.js?v=49',
  './upgrade-v49.css?v=50',
  './upgrade-v49.js?v=50',
  './upgrade-v50.css?v=60',
  './upgrade-v50.js?v=60',
  './upgrade-v51.css?v=52',
  './upgrade-v51.js?v=52',
  './upgrade-v52.css?v=53',
  './upgrade-v52.js?v=80',
  './upgrade-v53.css?v=54',
  './upgrade-v53.js?v=80',
  './upgrade-v54.css?v=55',
  './upgrade-v54.js?v=55',
  './upgrade-v55.css?v=56',
  './upgrade-v55.js?v=56',
  './upgrade-v56.css?v=57',
  './upgrade-v56.js?v=57',
  './upgrade-v57.css?v=58',
  './upgrade-v57.js?v=58',
  './upgrade-v58.css?v=59',
  './upgrade-v58.js?v=59',
  './upgrade-v61.css?v=62',
  './upgrade-v61.js?v=62',
  './upgrade-v62.css?v=63',
  './upgrade-v62.js?v=74',
  './upgrade-v63.css?v=66',
  './upgrade-v63.js?v=69',
  './upgrade-v65.css?v=69',
  './upgrade-v65.js?v=76',
  './upgrade-v67.css?v=72',
  './upgrade-v67.js?v=71',
  './upgrade-v69.js?v=73',
  './upgrade-v72.css?v=75',
  './upgrade-v72.js?v=76',
  './upgrade-v75.js?v=84',
  './upgrade-v76.css?v=80',
  './upgrade-v76.js?v=84',
  './upgrade-v77.css?v=80',
  './upgrade-v77.js?v=84',
  './upgrade-v78.js?v=84',
  './upgrade-v79.css?v=82',
  './upgrade-v79.js?v=82',
  './upgrade-v80.css?v=83',
  './upgrade-v80.js?v=84',
  './upgrade-v82.css?v=85',
  './upgrade-v82.js?v=85',
  './upgrade-v83.css?v=86',
  './upgrade-v83.js?v=86',
  './upgrade-v84.css?v=88',
  './upgrade-v84.js?v=93',
  './upgrade-v85.css?v=88',
  './upgrade-v85.js?v=88',
  './upgrade-v86.js?v=89',
  './upgrade-v87.css?v=90',
  './upgrade-v87.js?v=90',
  './upgrade-v88.css?v=92',
  './upgrade-v88.js?v=93',
  './upgrade-v89.css?v=93',
  './upgrade-v89.js?v=93',
  './sounds/cream_1.wav',
  './sounds/cream_2.wav',
  './sounds/cream_3.wav',
  './sounds/cream_4.wav',
  './sounds/click_1.wav',
  './sounds/click_2.wav',
  './sounds/click_3.wav',
  './icon-192.png',
  './icon-512.png',
  './icon.svg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(CORE_ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((resp) => {
        if (resp && resp.ok) {
          const clone = resp.clone();
          caches.open(CACHE).then((c) => c.put(e.request, clone));
        }
        return resp;
      })
      .catch(async () => {
        const cached = await caches.match(e.request);
        if (cached) return cached;
        if (e.request.mode === 'navigate') {
          return (await caches.match('./index.html')) || (await caches.match('./'));
        }
        return Response.error();
      })
  );
});
