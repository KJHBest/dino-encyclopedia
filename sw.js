// 오프라인 저장: 한 번 열면 인터넷이 없어도 공룡 백과사전을 볼 수 있어요.
// 파일이나 사진을 바꾸면 VERSION 숫자를 올려 주세요. (index.html과 style.css의 ?v= 숫자도 같이)
const VERSION = "dino-v8";
const V = VERSION.replace("dino-v", "?v=");
importScripts("data.js" + V); // DINOSAURS 목록

const CORE = [
  "./",
  "index.html",
  ...["style.css", "data.js", "images/cut/cuts.js", "park/models/dino/list.js", "park/js/viewer.js", "app.js"].map((f) => f + V),
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png",
];
// 작은 그림은 설치할 때, 큰 사진은 그다음에 천천히 받아 둬요
const SMALL = [
  ...["world", "menu_bg", "menu_book", "menu_park"].map((k) => `images/${k}.webp${V}`),
  ...["child", "cat", "car", "elephant", "bus"].map((k) => `images/cut/ref_${k}.webp${V}`),
  ...DINOSAURS.flatMap((d) => [`images/thumb/${d.id}_wide.webp${V}`, `images/cut/${d.id}.webp${V}`]),
];
const LARGE = DINOSAURS.map((d) => `images/${d.id}_wide.webp${V}`);

// 여러 줄로 나눠 받기. 하나가 실패해도 나머지는 계속해요.
async function collect(urls, lines) {
  const cache = await caches.open(VERSION), queue = [...urls];
  await Promise.all([...Array(lines)].map(async () => {
    while (queue.length) {
      const url = queue.shift();
      try {
        // no-cache: 브라우저가 들고 있던 그림이 옛것인지 꼭 물어보고 받아요
        if (!(await cache.match(url))) await cache.add(new Request(url, { cache: "no-cache" }));
      } catch { /* 다음에 다시 */ }
    }
  }));
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await cache.addAll(CORE.map((url) => new Request(url, { cache: "reload" })));
    await collect(SMALL, 6);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      // 공룡 테마파크(park/)의 저장 공간은 건드리지 않아요
      if (key.startsWith("dino-v") && key !== VERSION) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

// 페이지가 한가할 때 "fill"을 보내면 큰 사진을 받아 둬요
self.addEventListener("message", (event) => {
  if (event.data === "fill") event.waitUntil(collect(LARGE, 3));
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  // 공룡 테마파크(park/) 화면은 자기 오프라인 저장(park/sw.js)을 써요
  if (req.mode === "navigate" ? url.pathname.includes("/park/") : req.referrer.includes("/park/")) return;

  // 그림과 3D 모델: 저장된 것을 먼저 씁니다.
  if (req.destination === "image" || url.pathname.includes("/park/models/")) {
    event.respondWith((async () => {
      const hit = await caches.match(req);
      if (hit) return hit;
      let res;
      try { res = await fetch(req, { cache: "no-cache" }); } catch {
        // 인터넷이 없는데 아직 못 받은 큰 사진이면 작은 사진이라도 보여 줘요
        return (await caches.match(url.href.replace("/images/", "/images/thumb/"))) || Response.error();
      }
      if (res.ok) {
        const copy = res.clone();
        event.waitUntil(caches.open(VERSION).then((c) => c.put(req, copy)));
      }
      return res;
    })());
    return;
  }

  // 페이지와 코드: 인터넷이 되면 새 버전, 안 되면 저장된 것.
  event.respondWith((async () => {
    try {
      const res = await fetch(req);
      if (res.ok) {
        const copy = res.clone();
        event.waitUntil(caches.open(VERSION).then((c) => c.put(req, copy)));
      }
      return res;
    } catch {
      return (await caches.match(req)) || (req.mode === "navigate" ? caches.match("index.html") : Response.error());
    }
  })());
});
