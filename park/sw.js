// 오프라인 저장: 한 번 열면 인터넷 없이도 놀 수 있어요.
// 파일을 바꾸면 VERSION 숫자를 올려 주세요. (index.html과 css/style.css의 ?v= 숫자도 같이)
const VERSION = "dinopark-v6";

const CORE = [
  "./",
  "index.html",
  "css/style.css?v=6",
  "js/bundle.js?v=6",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await cache.addAll(CORE.map((url) => new Request(url, { cache: "reload" })));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    // 공룡 백과사전의 저장 공간은 건드리지 않아요
    for (const key of await caches.keys()) if (key.startsWith("dinopark-") && key !== VERSION) await caches.delete(key);
    await self.clients.claim();
  })());
});

// 기기마다 쓰는 모델이 달라서(가벼운 것, 고운 것), 게임이 "이 파일들이 필요해요" 하고 알려 주면 그때 받아 둬요
self.addEventListener("message", (event) => {
  if (!Array.isArray(event.data)) return;
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION), queue = [...event.data];
    await Promise.all([1, 2, 3].map(async () => {
      while (queue.length) {
        const url = queue.shift();
        try {
          // no-cache: 브라우저가 들고 있던 파일이 옛것인지 꼭 물어보고 받아요
          if (!(await cache.match(url))) await cache.add(new Request(url, { cache: "no-cache" }));
        } catch { /* 하나가 실패해도 나머지는 계속해요 */ }
      }
    }));
  })());
});

// 큰 파일(모델, 그림)은 저장된 것을 먼저, 나머지는 인터넷에서 새것을 먼저 받아요.
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  const big = /\/(models|images|vendor|icons)\//.test(req.url);
  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const keep = (res) => {
      if (res.ok) {
        const copy = res.clone();
        event.waitUntil(cache.put(req, copy).catch(() => {}));      // 저장 공간이 꽉 차도 놀이는 계속
      }
      return res;
    };
    if (big) return (await cache.match(req)) || keep(await fetch(req, { cache: "no-cache" }));
    try {
      return keep(await fetch(req));
    } catch {
      return (await cache.match(req)) || (req.mode === "navigate" ? cache.match("index.html") : Response.error());
    }
  })());
});
