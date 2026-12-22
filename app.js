(() => {
  "use strict";

  const $ = (sel) => document.querySelector(sel);
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined) el.textContent = text;
    if (tag === "button") el.type = "button";
    return el;
  };
  const emoji = (d) => (d.diet === "육식" ? "🦖" : "🦕");
  // 그림 주소에도 버전(?v=8)을 붙여요. 사진을 새로 바꿔도 옛 사진이 남지 않아요. (숫자는 index.html의 app.js?v= 를 따라가요)
  const V = new URL(document.currentScript.src).search;
  const thumbOf = (d) => `images/thumb/${d.id}_wide.webp${V}`;
  const byId = new Map(DINOSAURS.map((d) => [d.id, d]));

  /* ---------- 무리, 시대, 대륙 ---------- */
  // rep: 동그란 버튼에 쓰는 대표 사진
  const GROUPS = {
    tyranno: { name: "티라노 가족", rep: "tyrannosaurus" },
    thero: { name: "큰 육식 공룡", rep: "giganotosaurus" },
    raptor: { name: "깃털 공룡", rep: "velociraptor" },
    sauro: { name: "목 긴 공룡", rep: "brachiosaurus" },
    cera: { name: "뿔 공룡", rep: "triceratops" },
    ornitho: { name: "오리주둥이 공룡", rep: "parasaurolophus" },
    stego: { name: "골판 공룡", rep: "stegosaurus" },
    ankylo: { name: "갑옷 공룡", rep: "ankylosaurus" },
    pachy: { name: "박치기 공룡", rep: "pachycephalosaurus" },
    early: { name: "처음 공룡", rep: "eoraptor" },
    ptero: { name: "하늘 익룡", rep: "pteranodon" },
    marine: { name: "바다 파충류", rep: "mosasaurus" },
    croc: { name: "악어 친척", rep: "sarcosuchus" },
  };
  const ERAS = {
    트라이아스기: { from: 252, to: 201, cls: "tria" },
    쥐라기: { from: 201, to: 145, cls: "jura" },
    백악기: { from: 145, to: 66, cls: "cret" },
  };
  const REGIONS = {
    kr: "🌺 우리나라", as: "아시아", na: "북아메리카", sa: "남아메리카", eu: "유럽", af: "아프리카", oc: "오세아니아", an: "남극",
  };
  const SORTS = {
    기본: { label: "인기 순서" },
    이름: { label: "가나다 순서", by: (a, b) => a.name.localeCompare(b.name, "ko") },
    큰: { label: "큰 순서", by: (a, b) => b.len - a.len },
    작은: { label: "작은 순서", by: (a, b) => a.len - b.len },
    무거운: { label: "무거운 순서", by: (a, b) => b.kg - a.kg },
    오래된: { label: "옛날부터", by: (a, b) => b.from - a.from || b.to - a.to },
  };

  const state = {
    query: "",
    group: "전체",
    era: "전체",
    diet: "전체",
    region: "전체",
    sort: "기본",
    view: "photos",
    rate: Number(localStorage.getItem("dino-rate")) || 1,
    current: -1, // 상세 보기에서 보고 있는 공룡 (DINOSAURS 인덱스)
    visible: [], // 지금 화면에 보이는 공룡 목록
    auto: false, // 계속 넘기며 읽기 중인지
  };

  /* ---------- 숫자를 아이들이 아는 말로 ---------- */
  const COUNT_WORD = ["", "한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉", "열"];
  const count = (n, unit) => `${COUNT_WORD[n] || n} ${unit}`;

  function agoText(ma) {
    const man = Math.round(ma * 100); // 만 년 단위
    const eok = Math.floor(man / 10000), rest = man % 10000;
    return [eok ? `${eok}억` : "", rest ? `${rest}만` : ""].filter(Boolean).join(" ") + " 년 전";
  }

  function kgText(kg) {
    if (kg < 1) return `약 ${Math.round(kg * 1000)}g`;
    if (kg < 1000) return `약 ${kg}kg`;
    return `약 ${Math.round(kg / 100) / 10}톤`;
  }

  function lengthLike(d) {
    const n = d.len;
    if (d.group === "ptero") {
      if (n < 1.3) return "날개를 펴면 까마귀만 해요";
      if (n < 3) return "날개를 펴면 독수리만 해요";
      if (n < 8) return "날개를 펴면 자동차보다 길어요";
      return "날개를 펴면 작은 비행기만 해요";
    }
    if (n < 0.55) return "두 손으로 안을 수 있을 만큼 작아요";
    if (n < 1.05) return "고양이만 해요";
    if (n < 1.6) return "큰 강아지만 해요";
    if (n < 2.6) return "침대 길이만 해요";
    if (n < 3.8) return "어른 두 명이 누운 길이만 해요";
    if (n < 5.3) return "자동차만큼 길어요";
    if (n < 8.5) return "자동차보다 훨씬 길어요";
    if (n < 9.8) return "트럭만큼 길어요";
    if (n < 13) return "버스만큼 길어요";
    if (n < 18) return "버스보다 훨씬 길어요";
    return `버스 ${count(Math.round(n / 11), "대")}를 이은 만큼 길어요`;
  }

  function weightLike(d) {
    const k = d.kg;
    const n = (unit) => Math.max(1, Math.round(k / unit));
    if (k < 2.2) return `사과 ${count(n(0.25), "개")} 무게예요`;
    if (k < 7) return "고양이 한 마리 무게예요";
    if (k < 15) return "강아지 한 마리 무게예요";
    if (k < 45) return "어린이 한 명 무게예요";
    if (k < 320) return `어른 ${count(n(65), "명")} 무게예요`;
    if (k < 1100) return `말 ${count(n(450), "마리")} 무게예요`;
    if (k < 3800) return `자동차 ${count(n(1500), "대")} 무게예요`;
    return `코끼리 ${count(n(5000), "마리")} 무게예요`;
  }

  /* ---------- 음성 읽기 ---------- */
  const isIOS =
    /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); // iPadOS

  const tts = {
    ok: "speechSynthesis" in window && "SpeechSynthesisUtterance" in window,
    voice: null,
    button: null,
    timer: 0,
  };

  function pickVoice() {
    // 아이폰·아이패드는 음성을 직접 고르면 소리가 안 나는 경우가 있어
    // 기기의 기본 한국어 음성을 쓰게 둡니다.
    if (isIOS) return;
    const voices = speechSynthesis.getVoices().filter((v) => /^ko/i.test(v.lang));
    // 자연스러운 음성(Google, Natural, Online)을 우선으로 고릅니다.
    tts.voice =
      voices.find((v) => /natural|online|google/i.test(v.name)) || voices[0] || null;
  }

  function setSpeaking(btn, on) {
    if (!btn) return;
    btn.classList.toggle("speaking", on);
    const small = btn.classList.contains("card-speak");
    btn.textContent = on ? (small ? "⏹" : "⏹ 그만 읽기") : small ? "🔊" : "🔊 읽어주기";
    btn.setAttribute("aria-pressed", String(on));
  }

  function showSpeechHelp() {
    const n = $("#tts-notice");
    n.textContent = isIOS
      ? "소리가 안 들리면: 제어 센터에서 무음 모드(🔔)를 끄고 볼륨을 올려 주세요. 그래도 안 되면 설정 → 손쉬운 사용 → 읽기 및 말하기 → 음성 → 한국어에서 음성을 내려받아 주세요."
      : "음성을 재생하지 못했어요. 기기의 소리를 켜거나 다른 브라우저(크롬, 사파리, 엣지)에서 열어 보세요.";
    n.hidden = false;
  }

  // 아이폰·아이패드 사파리는 cancel() 직후 바로 speak()하면 소리가 사라지는 문제가 있어,
  // 읽는 중일 때만 멈추고 다음 말은 조금 있다가 시작합니다.
  function stopSpeaking() {
    if (!tts.ok) return false;
    clearTimeout(tts.timer);
    const wasBusy = speechSynthesis.speaking || speechSynthesis.pending;
    if (wasBusy) speechSynthesis.cancel();
    setSpeaking(tts.button, false);
    tts.button = null;
    return wasBusy;
  }

  // 받침이 있으면 "이에요", 없으면 "예요"
  function ieyo(word) {
    const code = word.charCodeAt(word.length - 1) - 0xac00;
    const hasBatchim = code >= 0 && code <= 11171 && code % 28 !== 0;
    return word + (hasBatchim ? "이에요" : "예요");
  }

  const kindOf = (d) => (d.note ? d.note.replace("공룡이 아닌 ", "") : "공룡");

  function speechText(d) {
    return `${d.name}. 이름의 뜻은, ${d.meaning}. ${d.era}에 살았던 ${d.diet} ${ieyo(kindOf(d))}. ${d.desc} ` +
      `크기는 ${lengthLike(d)}. 몸무게는 ${weightLike(d)}.`;
  }

  // 처음 누를 때는 클릭 핸들러 안에서 바로 speak()해야 iOS에서 소리가 납니다.
  // opts.onDone: 끝까지 다 읽었을 때 부를 함수 (자동 넘기기에 사용)
  // opts.justCanceled: 바로 전에 읽던 걸 멈췄으면 true (iOS를 위해 잠깐 기다림)
  function speak(d, btn, opts = {}) {
    if (!tts.ok) return;
    const same = tts.button === btn;
    const wasBusy = stopSpeaking() || !!opts.justCanceled;
    if (same && wasBusy && !opts.onDone) return; // 같은 버튼을 다시 누르면 멈춤

    const u = new SpeechSynthesisUtterance(speechText(d));
    u.lang = "ko-KR";
    u.rate = state.rate;
    u.volume = 1;
    if (tts.voice) u.voice = tts.voice;
    let started = false;
    u.onstart = () => { started = true; };
    const finish = (natural) => {
      if (tts.button !== btn) return; // 이미 다른 읽기로 바뀜
      setSpeaking(btn, false);
      tts.button = null;
      if (natural && opts.onDone) opts.onDone();
    };
    u.onend = () => finish(true);
    u.onerror = (e) => {
      if (e.error !== "interrupted" && e.error !== "canceled") {
        showSpeechHelp();
        setAuto(false);
      }
      finish(false);
    };
    tts.button = btn;
    setSpeaking(btn, true);

    const go = () => {
      if (tts.button !== btn) return;
      speechSynthesis.resume(); // iOS에서 멈춤 상태로 남아 있는 경우 풀기
      speechSynthesis.speak(u);
      // 3초가 지나도 시작하지 않으면 도움말을 보여 줍니다.
      setTimeout(() => {
        if (!started && tts.button === btn && !speechSynthesis.speaking) {
          showSpeechHelp();
          setAuto(false);
          setSpeaking(btn, false);
          tts.button = null;
        }
      }, 3000);
    };
    if (wasBusy) tts.timer = setTimeout(go, 250);
    else go();
  }

  if (tts.ok) {
    pickVoice();
    speechSynthesis.addEventListener?.("voiceschanged", pickVoice);
    window.addEventListener("pagehide", () => speechSynthesis.cancel());
  } else {
    $("#tts-notice").hidden = false;
  }

  /* ---------- 골라 보기 ---------- */
  function segment(container, options, key) {
    const el = $(container);
    options.forEach(({ label, value }) => {
      const b = make("button", "", label);
      b.dataset.value = value;
      b.addEventListener("click", () => { state[key] = value; render(); });
      el.appendChild(b);
    });
  }
  function select(container, options, onChange) {
    const el = $(container);
    options.forEach(({ label, value }) => el.appendChild(new Option(label, value)));
    el.addEventListener("change", () => onChange(el.value));
    return el;
  }

  // 무리: 동그란 사진 버튼
  const groupBox = $("#group-chips");
  function groupButton(value, label, rep) {
    const b = make("button", "group");
    b.dataset.value = value;
    const pic = make("span", "group-pic", rep ? "" : "🌍");
    if (rep) {
      const img = make("img");
      img.src = thumbOf(byId.get(rep));
      img.alt = "";
      img.decoding = "async";
      pic.appendChild(img);
    }
    const n = value === "전체" ? DINOSAURS.length : DINOSAURS.filter((d) => inGroup(d, value)).length;
    b.append(pic, make("span", "group-name", label), make("small", "", `${n}종`));
    b.addEventListener("click", () => { state.group = value; render(); });
    groupBox.appendChild(b);
  }
  const inGroup = (d, g) => g === "전체" || (g === "kr" ? d.region === "kr" : d.group === g);
  groupButton("전체", "모두");
  groupButton("kr", "우리나라 공룡", "koreaceratops");
  Object.entries(GROUPS).forEach(([k, g]) => groupButton(k, g.name, g.rep));

  segment("#era-chips", ["전체", ...Object.keys(ERAS)].map((v) => ({ label: v === "전체" ? "모든 시대" : v, value: v })), "era");
  segment("#diet-chips", [
    { label: "모두", value: "전체" }, { label: "🥩 육식", value: "육식" }, { label: "🌿 초식", value: "초식" }, { label: "🍽️ 잡식", value: "잡식" },
  ], "diet");
  const regionSel = select("#region", [{ label: "🌏 모든 대륙", value: "전체" }, ...Object.entries(REGIONS).map(([value, label]) => ({ label, value }))],
    (v) => { state.region = v; render(); });
  const sortSel = select("#sort", Object.entries(SORTS).map(([value, s]) => ({ label: s.label, value })), (v) => { state.sort = v; render(); });
  const speedSel = select("#speed", [{ label: "🔊 보통 빠르기", value: "1" }, { label: "🐢 느리게 읽기", value: "0.75" }, { label: "🐇 빠르게 읽기", value: "1.3" }],
    (v) => { state.rate = Number(v); localStorage.setItem("dino-rate", v); });
  speedSel.value = String(state.rate);
  $("#speed-pick").hidden = !tts.ok;
  $("#clear").addEventListener("click", () => {
    Object.assign(state, { query: "", group: "전체", era: "전체", diet: "전체", region: "전체" });
    $("#search").value = "";
    regionSel.value = "전체";
    render();
  });

  /* ---------- 사진 목록 ---------- */
  function imageEl(d, thumb) {
    const img = make("img");
    const dir = `images/${thumb ? "thumb/" : ""}`;
    // 가로형 그림(_wide)을 먼저 쓰고, 없으면 정사각형 그림, 그것도 없으면 이모지가 보입니다.
    const srcs = [`${dir}${d.id}_wide.webp${V}`, `${dir}${d.id}.webp${V}`];
    img.alt = `${d.name} 사진`;
    img.loading = thumb ? "lazy" : "eager";
    img.decoding = "async";
    img.addEventListener("error", () => {
      if (srcs.length) img.src = srcs.shift();
      else img.remove();
    });
    img.src = srcs.shift();
    return img;
  }

  /* 큰 사진 놓기: 글이 있는 왼쪽(left)에 공룡 머리가 가리지 않게 밀어요.
     공룡이 다 들어가면 가운데, 너무 길면 머리부터 보여요. 왼쪽이 비면 뒤집은 사진을 이어서 채워요. */
  function placePhoto(img, d, left) {
    const box = img.parentElement, W = box.clientWidth, H = box.clientHeight;
    if (!W || !H) return;
    const nw = img.naturalWidth || 1600, nh = img.naturalHeight || 892, k = Math.max(W / nw, H / nh), w = nw * k, h = nh * k;
    const [x1, x2, y1, y2] = (typeof SPOTS !== "undefined" && SPOTS[d.id]) || [28, 95, 14, 86];
    const put = (lo, hi, size, from, to) => {
      const gap = Math.min(24, (to - from) * 0.04), room = to - from - 2 * gap, need = ((hi - lo) / 100) * size;
      return Math.round(Math.max(to - size, Math.min(from, from + gap + Math.max(0, (room - need) / 2) - (lo / 100) * size)));
    };
    const x = put(x1, x2, w, left, W), y = put(y1, y2, h, 0, H);
    const at = (el, how) => Object.assign(el.style, { top: 0, left: 0, right: "auto", bottom: "auto", width: `${w}px`, height: `${h}px`, objectFit: "fill", transform: how });
    at(img, `translate(${x}px, ${y}px)`);
    let mirror = box.querySelector(".mirror");
    if (!mirror && x > 0) {
      mirror = make("img", "mirror");
      mirror.alt = "";
      box.insertBefore(mirror, img);
    }
    if (!mirror) return;
    if (mirror.src !== img.src) mirror.src = img.src;
    at(mirror, `translate(${x - w + 1}px, ${y}px) scaleX(-1)`);
  }

  function cardEl(d) {
    const li = make("li", "card");
    const open = make("button", "card-open");
    open.setAttribute("aria-label", `${d.name} 자세히 보기`);
    const pic = make("div", "card-img", emoji(d));
    pic.appendChild(imageEl(d, true));
    const body = make("div", "card-body");
    const tags = make("div", "tags");
    tags.append(make("span", `tag era-${ERAS[d.era].cls}`, d.era), make("span", `tag tag-${d.diet}`, d.diet), make("span", "tag", `${d.len}m`));
    if (d.note) tags.append(make("span", "tag tag-note", kindOf(d)));
    body.append(make("h2", "card-name", d.name), make("p", "card-mean", d.meaning), tags);
    open.append(pic, body);
    open.addEventListener("click", () => openDetail(DINOSAURS.indexOf(d)));
    li.appendChild(open);
    if (tts.ok) {
      const sb = make("button", "card-speak", "🔊");
      sb.setAttribute("aria-label", `${d.name} 읽어주기`);
      sb.addEventListener("click", () => speak(d, sb));
      li.appendChild(sb);
    }
    return li;
  }

  /* ---------- 찾기: 글자를 치는 도중에도("틸" → 티라노), 초성만 쳐도(ㅌㄹㄴ) 찾아요 ---------- */
  const norm = (s) => s.toLowerCase().replace(/\s+/g, "");
  const CHO = [..."ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"];
  const JUNG = "ㅏ ㅐ ㅑ ㅒ ㅓ ㅔ ㅕ ㅖ ㅗ ㅗㅏ ㅗㅐ ㅗㅣ ㅛ ㅜ ㅜㅓ ㅜㅔ ㅜㅣ ㅠ ㅡ ㅡㅣ ㅣ".split(" ");
  const JONG = " ㄱ ㄲ ㄱㅅ ㄴ ㄴㅈ ㄴㅎ ㄷ ㄹ ㄹㄱ ㄹㅁ ㄹㅂ ㄹㅅ ㄹㅌ ㄹㅍ ㄹㅎ ㅁ ㅂ ㅂㅅ ㅅ ㅆ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ".split(" ");
  const syll = (s, f) => s.replace(/[가-힣]/g, (c) => { const k = c.charCodeAt(0) - 0xac00; return f(Math.floor(k / 588), Math.floor((k % 588) / 28), k % 28); });
  const jamo = (s) => syll(norm(s), (a, b, c) => CHO[a] + JUNG[b] + JONG[c]);
  const cho = (s) => syll(norm(s), (a) => CHO[a]);
  const words = new Map(DINOSAURS.map((d) => [d, {
    name: jamo(d.name), cho: cho(d.name),
    all: [d.name, d.latin, d.meaning, d.place, d.era, d.diet, GROUPS[d.group].name, REGIONS[d.region], d.region === "kr" ? "한국" : ""].map(jamo).join("|"),
  }]));
  function finder(query) {
    const q = norm(query);
    if (!q) return null;
    if (/^[ㄱ-ㅎ]+$/.test(q)) return { hit: (d) => words.get(d).cho.includes(q), first: (d) => words.get(d).cho.startsWith(q) };
    const j = jamo(q);
    return { hit: (d) => words.get(d).all.includes(j), first: (d) => words.get(d).name.includes(j) };
  }

  function render() {
    const find = finder(state.query);
    const list = DINOSAURS.filter(
      (d) =>
        inGroup(d, state.group) &&
        (state.era === "전체" || d.era === state.era) &&
        (state.diet === "전체" || d.diet === state.diet) &&
        (state.region === "전체" || d.region === state.region || (state.region === "as" && d.region === "kr")) &&
        (!find || find.hit(d))
    );
    if (SORTS[state.sort].by) list.sort(SORTS[state.sort].by);
    if (find) list.sort((a, b) => find.first(b) - find.first(a)); // 이름이 맞는 공룡을 먼저
    state.visible = list;
    stopSpeaking();
    // 고른 버튼 표시
    [["#group-chips", "group"], ["#era-chips", "era"], ["#diet-chips", "diet"]].forEach(([box, key]) =>
      $(box).querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.value === state[key]))));
    const picked = find || state.group !== "전체" || state.era !== "전체" || state.diet !== "전체" || state.region !== "전체";
    $("#clear").hidden = !picked;
    $("#today").hidden = !!picked || state.view !== "photos";
    $("#empty").hidden = list.length > 0;
    $("#count").textContent = list.length ? `공룡 친구 ${list.length}종` : "";
    document.querySelectorAll(".views button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === state.view)));
    $("#grid").hidden = state.view !== "photos";
    $("#view-map").hidden = state.view !== "map";
    $("#view-time").hidden = state.view !== "time";
    $("#view-size").hidden = state.view !== "size";
    sortSel.parentElement.hidden = state.view !== "photos";
    ({ photos: renderPhotos, map: renderMap, time: renderTime, size: renderSize })[state.view]();
  }

  function renderPhotos() {
    const frag = document.createDocumentFragment();
    state.visible.forEach((d) => frag.appendChild(cardEl(d)));
    $("#grid").replaceChildren(frag);
  }

  document.querySelectorAll(".views button").forEach((b) => b.addEventListener("click", () => {
    state.view = b.dataset.view;
    render();
    window.scrollTo(0, 0);
  }));

  // 작은 동그라미 사진 + 이름 버튼 (지도, 시대, 친구들에서 써요)
  function bubble(d) {
    const b = make("button", "bubble");
    const pic = make("span", "bubble-pic", emoji(d));
    pic.appendChild(imageEl(d, true));
    b.append(pic, make("span", "bubble-name", d.name));
    b.addEventListener("click", () => openDetail(DINOSAURS.indexOf(d)));
    return b;
  }

  /* ---------- 세계 지도 ---------- */
  // 지도 그림의 범위: 경도 -170 ~ 190, 위도 84 ~ -90 (tools/world_map.py와 같아요)
  const mapXY = ([lon, lat]) => [((lon < -170 ? lon + 360 : lon) + 170) / 360, (84 - lat) / 174];
  let mapPick = null;

  function renderMap() {
    const box = $("#map"), W = box.clientWidth, H = box.clientHeight;
    if (!W || !H) return;
    box.querySelectorAll(".pin").forEach((p) => p.remove());
    // 가까이 있는 공룡끼리 한 무더기로
    const R = Math.max(40, Math.min(64, W / 24));
    const piles = [];
    [...state.visible].sort((a, b) => DINOSAURS.indexOf(a) - DINOSAURS.indexOf(b)).forEach((d) => {
      const [u, v] = mapXY(d.at), x = u * W, y = v * H;
      let best = null, bd = R;
      piles.forEach((p) => { const k = Math.hypot(p.x - x, p.y - y); if (k < bd) { bd = k; best = p; } });
      if (best) {
        best.list.push(d);
        best.x += (x - best.x) / best.list.length;
        best.y += (y - best.y) / best.list.length;
      } else piles.push({ x, y, list: [d] });
    });
    piles.sort((a, b) => a.y - b.y).forEach((p) => {
      const b = make("button", "pin");
      const size = Math.min(1.35, 0.85 + p.list.length * 0.025) * R;
      b.style.cssText = `left:${(p.x / W) * 100}%;top:${(p.y / H) * 100}%;width:${size}px;height:${size}px`;
      b.appendChild(imageEl(p.list[0], true));
      if (p.list.length > 1) b.appendChild(make("b", "", String(p.list.length)));
      b.setAttribute("aria-label", `${p.list[0].place} 근처 ${p.list.length}종 보기`);
      b.addEventListener("click", () => {
        mapPick = p.list[0].id;
        box.querySelectorAll(".pin").forEach((x) => x.classList.toggle("on", x === b));
        showPlace(p.list);
        $("#map-list").scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
      box.appendChild(b);
      p.pin = b;
    });
    const now = piles.find((p) => p.list.some((d) => d.id === mapPick));
    if (now) { now.pin.classList.add("on"); showPlace(now.list); } else showPlace(null);
  }

  function showPlace(list) {
    const box = $("#map-list");
    if (!list) {
      box.replaceChildren(make("p", "map-tip", state.visible.length ? "👆 지도의 동그라미를 누르면 그곳에서 발견된 공룡을 볼 수 있어요." : ""));
      return;
    }
    // 가장 많이 나온 장소 이름을 제목으로
    const names = {};
    list.forEach((d) => { const p = d.place.split(/[,(]/)[0].trim(); names[p] = (names[p] || 0) + 1; });
    const top = Object.keys(names).sort((a, b) => names[b] - names[a]).slice(0, 2).join(" · ");
    const row = make("div", "bubbles");
    list.forEach((d) => row.appendChild(bubble(d)));
    box.replaceChildren(make("h2", "", `📍 ${top} 근처에서 발견된 ${list.length}종`), row);
  }
  let mapTimer = 0;
  window.addEventListener("resize", () => {
    clearTimeout(mapTimer);
    mapTimer = setTimeout(() => state.view === "map" && renderMap(), 200);
    placeToday();
    placeDetail();
  });
  $("#map img").addEventListener("load", () => state.view === "map" && renderMap());

  /* ---------- 시대 여행 ---------- */
  const EVENTS = [
    { at: 252, cls: "tria", icon: "🌋", title: "2억 5200만 년 전 — 트라이아스기가 시작됐어요", text: "아주 큰 멸종이 지나가고 새로운 동물들이 나타났어요. 땅은 모두 한 덩어리(판게아)로 붙어 있었어요." },
    { at: 201, cls: "jura", icon: "🌿", title: "2억 100만 년 전 — 쥐라기가 시작됐어요", text: "커다란 화산들이 터진 뒤 공룡의 세상이 되었어요. 따뜻하고 비가 많이 와서 숲이 우거졌고, 목 긴 공룡들이 거대해졌어요." },
    { at: 145, cls: "cret", icon: "🌸", title: "1억 4500만 년 전 — 백악기가 시작됐어요", text: "땅이 여러 대륙으로 갈라지고 처음으로 꽃이 피었어요. 티라노사우루스와 트리케라톱스는 이 시대의 끝에 살았어요." },
  ];
  function renderTime() {
    const box = $("#view-time");
    box.replaceChildren();
    if (!state.visible.length) return;
    const banner = (e) => {
      const b = make("div", `event ${e.cls}`);
      b.append(make("span", "event-icon", e.icon), make("h2", "", e.title), make("p", "", e.text));
      box.appendChild(b);
    };
    for (let t = 260; t > 60; t -= 10) {
      EVENTS.filter((e) => e.at <= t && e.at > t - 10).forEach(banner);
      const list = state.visible.filter((d) => { const m = (d.from + d.to) / 2; return m <= t && m > t - 10; }).sort((a, b) => b.from - a.from);
      if (!list.length) continue;
      const mid = list.reduce((s, d) => s + (d.from + d.to) / 2, 0) / list.length;
      const era = Object.values(ERAS).find((e) => mid <= e.from && mid > e.to) || ERAS.백악기;
      const row = make("div", `age ${era.cls}`);
      const items = make("div", "bubbles");
      list.forEach((d) => items.appendChild(bubble(d)));
      row.append(make("h3", "", `${agoText(t - 5)} 무렵`), items);
      box.appendChild(row);
    }
    banner({ cls: "end", icon: "☄️", title: "6600만 년 전 — 커다란 소행성이 떨어졌어요", text: "하늘이 먼지로 덮여 추워지고 공룡 시대가 끝났어요. 하지만 작은 깃털 공룡의 후손인 새들은 살아남아 지금도 우리 곁을 날고 있답니다!" });
  }

  /* ---------- 크기 비교 ---------- */
  const cutRatio = (d) => (typeof CUTS === "undefined" ? 0 : CUTS[d.id] || 0);
  // 그림의 가로 길이(m): 목을 높이 든 공룡은 몸길이보다 그림이 짧아요. 익룡의 len은 날개 폭이에요.
  function spanOf(d) {
    const tall = 1 / cutRatio(d);
    if (d.group === "ptero") return tall > 0.75 ? (d.len * 0.42) / tall : d.len * 0.8; // 서 있는 익룡은 키로, 나는 익룡은 날개로
    if (d.id === "mei") return d.len * 0.5;
    return d.len / (1 + 1.2 * Math.max(0, tall - 0.45));
  }
  // 비교하는 물건: 실제 크기(m)
  const REFS = {
    child: { h: 1.2, name: "어린이 1.2m" },
    cat: { w: 0.75, name: "고양이" },
    car: { w: 4.3, name: "자동차 4.3m" },
    elephant: { w: 6.2, name: "코끼리" },
    bus: { w: 11, name: "버스 11m" },
  };
  function refEl(key, scale) {
    const r = REFS[key];
    const f = make("figure", `ref ref-${key}`);
    const img = make("img");
    img.src = `images/cut/ref_${key}.webp${V}`;
    img.alt = r.name;
    if (r.h) img.style.height = `${r.h * scale}px`; else img.style.width = `${r.w * scale}px`;
    f.append(img, make("figcaption", "", r.name));
    return f;
  }
  const SHELVES = [
    { max: 1.5, title: "🐈 작은 친구들", scale: 150, refs: ["child", "cat"] },
    { max: 4, title: "🧒 어린이만 한 친구들", scale: 78, refs: ["child"] },
    { max: 8, title: "🚗 자동차만 한 친구들", scale: 40, refs: ["child", "car"] },
    { max: 14, title: "🚌 버스만 한 친구들", scale: 25, refs: ["child", "elephant", "bus"] },
    { max: 99, title: "🏢 어마어마한 거인들", scale: 15, refs: ["child", "elephant", "bus"] },
  ];
  function renderSize() {
    const box = $("#stage");
    box.replaceChildren();
    let from = 0;
    SHELVES.forEach((s) => {
      const list = state.visible.filter((d) => d.len >= from && d.len < s.max && cutRatio(d)).sort((a, b) => a.len - b.len);
      from = s.max;
      if (!list.length) return;
      const scale = s.scale * (window.innerWidth > 1400 ? 1.25 : window.innerWidth < 700 ? 0.7 : 1);
      const sec = make("section", "shelf");
      const row = make("div", "shelf-row");
      const refs = make("div", "refs");
      s.refs.forEach((k) => refs.appendChild(refEl(k, scale)));
      row.appendChild(refs);
      list.forEach((d) => {
        const b = make("button", "stand");
        const img = make("img");
        const w = spanOf(d) * scale;
        img.src = `images/cut/${d.id}.webp${V}`;
        img.alt = "";
        img.loading = "lazy";
        img.style.cssText = `width:${w}px;height:${w / cutRatio(d)}px`;
        b.append(img, make("span", "stand-name", d.name), make("small", "", `${d.group === "ptero" ? "날개 " : ""}${d.len}m · ${kgText(d.kg).replace("약 ", "")}`));
        b.addEventListener("click", () => openDetail(DINOSAURS.indexOf(d)));
        row.appendChild(b);
      });
      sec.append(make("h2", "", s.title), row);
      box.appendChild(sec);
    });
  }

  /* ---------- 상세 보기 ---------- */
  const dialog = $("#detail");
  const listNow = () => (state.visible.length ? state.visible : DINOSAURS);

  function fillDetail(idx) {
    const d = DINOSAURS[idx];
    state.current = idx;
    const wrap = $(".v-bg");
    wrap.textContent = emoji(d);
    const photo = imageEl(d);
    photo.addEventListener("load", placeDetail);
    wrap.appendChild(photo);
    $("#d-name").textContent = d.name;
    $("#d-latin").textContent = d.latin;
    $("#d-meaning").textContent = d.meaning;
    $("#d-era").textContent = `${d.era}, ${agoText(d.from)} ~ ${agoText(d.to)}`;
    $("#d-era-tag").textContent = `${d.era} · ${d.diet}`;
    const list = listNow();
    $("#d-count").textContent = `${list.indexOf(d) + 1} / ${list.length}`;
    $("#d-diet").textContent = d.diet;
    $("#d-size").textContent = d.size;
    $("#d-kg").textContent = kgText(d.kg);
    $("#d-group").textContent = GROUPS[d.group].name;
    $("#d-place").textContent = d.place;
    $("#d-what").textContent = d.note ? "어떤 동물일까?" : "어떤 공룡일까?";
    $("#d-desc").textContent = d.desc;
    $("#d-compare").textContent = `${lengthLike(d)}. 몸무게는 ${weightLike(d)}.`;
    const note = $("#d-note");
    note.hidden = !d.note;
    note.textContent = d.note || "";
    // 시대 막대: 2억 5200만 년 전 ~ 6600만 년 전
    const bar = $("#d-bar"), at = (ma) => Math.max(0, Math.min(100, ((252 - ma) / 186) * 100));
    bar.style.left = `${at(d.from)}%`;
    bar.style.width = `${Math.max(1.6, at(d.to) - at(d.from))}%`;
    const [u, v] = mapXY(d.at);
    $("#d-pin").style.cssText = `left:${u * 100}%;top:${v * 100}%`;
    fillScale(d);
    // 비슷한 친구들: 같은 무리에서 시대가 가까운 순서
    const mid = (x) => (x.from + x.to) / 2;
    const friends = DINOSAURS.filter((x) => x.group === d.group && x !== d).sort((a, b) => Math.abs(mid(a) - mid(d)) - Math.abs(mid(b) - mid(d))).slice(0, 8);
    $("#d-friends").replaceChildren(...friends.map(bubble));
    $("#d-friends").scrollLeft = 0;
    $("#d-3d").hidden = typeof MODELS === "undefined" || !MODELS.includes(d.id);
    $("#d-wiki").href = `https://ko.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(d.name)}`;
    $(".v-scroll").scrollTop = 0;
    // 다음 사진을 미리 불러와요
    const next = list[(list.indexOf(d) + 1) % list.length];
    if (next !== d) new Image().src = `images/${next.id}_wide.webp${V}`;
  }

  function fillScale(d) {
    const box = $("#d-scale");
    box.replaceChildren();
    if (!cutRatio(d)) { box.hidden = true; return; }
    box.hidden = false;
    const w = spanOf(d), h = w / cutRatio(d);
    const ref = d.len > 9 ? "bus" : d.len > 3 ? "car" : d.len < 1.3 ? "cat" : null;
    const refH = { bus: 3.1, car: 1.5, cat: 0.35 };
    const total = w + 0.9 + (ref ? REFS[ref].w + 0.4 : 0), high = Math.max(h, 1.25, ref ? refH[ref] : 0);
    const W = 330, H = 150;
    const scale = Math.min(W / total, H / high);
    const img = make("img", "scale-dino");
    img.src = `images/cut/${d.id}.webp${V}`;
    img.alt = `${d.name} 크기`;
    img.style.cssText = `width:${(w * scale / W) * 100}%`;
    const parts = [img, refEl("child", scale)];
    if (ref) parts.push(refEl(ref, scale));
    parts.slice(1).forEach((f) => {
      // 패널 너비가 달라져도 비율이 맞게 %로
      const i = f.querySelector("img"), key = f.className.split("ref-")[1];
      const width = REFS[key].w || 0.46;
      i.style.cssText = "width:100%";
      f.style.width = `${(width * scale / W) * 100}%`;
    });
    box.append(...parts);
  }

  // 글상자가 사진 왼쪽 위에 겹쳐 있으면 그만큼 비켜서 사진을 놓아요
  function placeDetail() {
    const photo = dialog.open && $(".v-bg img:not(.mirror)");
    if (!photo) return;
    const p = $(".v-panel"), side = !dialog.classList.contains("hide-panel") && $(".v-bg").clientHeight > dialog.clientHeight * 0.9;
    placePhoto(photo, DINOSAURS[state.current], side ? p.offsetLeft + p.offsetWidth : 0);
    requestAnimationFrame(() => $(".v-bg").querySelectorAll("img").forEach((i) => i.classList.add("slide")));
  }

  function openDetail(idx) {
    const wasBusy = stopSpeaking();
    close3D();
    fillDetail(idx);
    if (!dialog.open) {
      togglePanel(false);
      dialog.showModal();
      document.documentElement.classList.add("lock"); // 뒤에 있는 목록이 움직이지 않게
    }
    placeDetail();
    // 자동 읽기 중이면 넘어간 공룡도 이어서 읽어 줍니다.
    if (state.auto) autoRead(wasBusy);
  }

  /* ---------- 계속 넘기며 읽기 ---------- */
  const autoBtn = $("#d-auto");
  let autoTimer = 0;

  function setAuto(on) {
    state.auto = on;
    clearTimeout(autoTimer);
    autoBtn.setAttribute("aria-pressed", String(on));
    autoBtn.textContent = on ? "⏸ 자동 읽기 멈추기" : "▶ 계속 넘기며 읽기";
  }

  function autoRead(justCanceled) {
    clearTimeout(autoTimer);
    speak(DINOSAURS[state.current], $("#d-speak"), {
      justCanceled,
      onDone: () => {
        if (!state.auto || !dialog.open) return;
        const list = listNow();
        // 마지막 공룡까지 읽으면 멈춥니다.
        if (list.indexOf(DINOSAURS[state.current]) >= list.length - 1) return setAuto(false);
        // 한숨 쉬고 다음 공룡으로 넘어가요.
        autoTimer = setTimeout(() => {
          if (state.auto && dialog.open) step(1);
        }, 1500);
      },
    });
  }

  autoBtn.addEventListener("click", () => {
    if (state.auto) {
      setAuto(false);
      stopSpeaking();
    } else {
      setAuto(true);
      autoRead(false); // 버튼을 누른 순간 바로 읽어야 iOS에서 소리가 나요
    }
  });
  if (!tts.ok) autoBtn.hidden = true;

  function step(dir) {
    // 지금 보이는 목록 안에서 이전/다음으로 이동합니다.
    const list = listNow();
    let pos = list.indexOf(DINOSAURS[state.current]);
    pos = (pos + dir + list.length) % list.length;
    openDetail(DINOSAURS.indexOf(list[pos]));
  }

  $("#d-speak").addEventListener("click", (e) => {
    if (state.auto) {
      // 자동 읽기 중에 "그만 읽기"를 누르면 자동 읽기도 멈춰요.
      setAuto(false);
      stopSpeaking();
      return;
    }
    speak(DINOSAURS[state.current], e.currentTarget);
  });
  if (!tts.ok) $("#d-speak").hidden = true;
  $("#d-prev").addEventListener("click", () => step(-1));
  $("#d-next").addEventListener("click", () => step(1));
  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  // 그림만 크게 보기 (설명 패널 숨기기/보이기)
  function togglePanel(force) {
    const hide = dialog.classList.toggle("hide-panel", force);
    const t = $("#d-toggle");
    t.setAttribute("aria-pressed", String(hide));
    t.setAttribute("aria-label", hide ? "설명 보기" : "설명 숨기기");
    t.textContent = hide ? "📖" : "🖼️";
    placeDetail();
  }
  $("#d-toggle").addEventListener("click", () => togglePanel());
  $(".v-bg").addEventListener("click", () => togglePanel());

  // 🔍 목록으로 돌아가서 바로 검색
  $("#d-search").addEventListener("click", () => {
    dialog.close();
    const s = $("#search");
    s.scrollIntoView({ block: "center" });
    s.focus();
    s.select();
  });

  // 손가락으로 좌우로 밀어서 넘기기 (3D나 옆으로 미는 목록 위에서는 넘기지 않아요)
  let touchX = null, touchY = null;
  dialog.addEventListener("touchstart", (e) => {
    touchX = null;
    if (e.touches.length > 1 || e.target.closest(".v3d, .friends")) return;
    touchX = e.touches[0].clientX;
    touchY = e.touches[0].clientY;
  }, { passive: true });
  dialog.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    touchX = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  });
  dialog.addEventListener("close", () => {
    document.documentElement.classList.remove("lock");
    setAuto(false);
    stopSpeaking();
    close3D();
  });
  dialog.addEventListener("keydown", (e) => {
    if (!$("#v3d").hidden) return;
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  /* ---------- 3D로 돌려 보기 ---------- */
  // 3D 코드는 커서, 처음 누를 때만 불러와요 (park/tools에서 npm run build로 만들어요)
  let viewer = null, viewerLoading = null;
  function loadViewer() {
    viewerLoading = viewerLoading || new Promise((ok, fail) => {
      const s = document.createElement("script");
      s.src = "park/js/viewer.js" + V;
      s.onload = () => ok(window.DinoViewer);
      s.onerror = () => { viewerLoading = null; fail(new Error("3D 코드를 못 불러왔어요")); };
      document.head.appendChild(s);
    });
    return viewerLoading;
  }
  async function open3D() {
    const d = DINOSAURS[state.current], msg = $("#v3d-msg");
    $("#v3d").hidden = false;
    msg.hidden = false;
    msg.textContent = "🥚 공룡이 알에서 나오는 중…";
    try {
      const V = await loadViewer();
      viewer = viewer || new V($("#v3d-canvas"));
      await viewer.open("park/models/dino", d);
      if (DINOSAURS[state.current] === d) msg.hidden = true;
    } catch (e) {
      console.warn(e);
      msg.textContent = "😢 3D 공룡을 불러오지 못했어요. 인터넷을 확인하고 다시 눌러 보세요.";
    }
  }
  function close3D() {
    if ($("#v3d").hidden) return;
    $("#v3d").hidden = true;
    viewer?.stop();
  }
  $("#d-3d").addEventListener("click", open3D);
  $("#v3d-close").addEventListener("click", close3D);
  $("#v3d").querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", () => viewer?.act(b.dataset.act)));

  /* ---------- 오늘의 공룡 ---------- */
  const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
  const today = DINOSAURS[(day * 37) % DINOSAURS.length]; // 날마다 다른 공룡 (37씩 건너뛰어 골고루)
  $("#today-img").onerror = (e) => { e.target.onerror = null; e.target.src = thumbOf(today); };
  const placeToday = () => {
    const t = $(".today-text"), beside = t.offsetWidth < $(".today").clientWidth * 0.7;
    placePhoto($("#today-img"), today, beside ? t.offsetLeft + t.offsetWidth : 0);
  };
  $("#today-img").onload = placeToday;
  $("#today-img").src = `images/${today.id}_wide.webp${V}`;
  $("#today-name").textContent = today.name;
  $("#today-desc").textContent = today.desc;
  $("#today-open").addEventListener("click", () => openDetail(DINOSAURS.indexOf(today)));
  $("#today-speak").addEventListener("click", (e) => speak(today, e.currentTarget));
  $("#today-speak").hidden = !tts.ok;

  /* ---------- 검색, 아무거나 ---------- */
  $("#search").addEventListener("input", (e) => {
    state.query = e.target.value;
    render();
  });

  $("#random").addEventListener("click", () => {
    const list = listNow();
    let pick;
    do {
      pick = DINOSAURS.indexOf(list[Math.floor(Math.random() * list.length)]);
    } while (list.length > 1 && pick === state.current);
    openDetail(pick);
  });

  /* ---------- 처음 화면 (메인 메뉴) ---------- */
  // 주소 끝이 #book이면 바로 백과사전, 아니면 처음 화면부터 보여 줘요.
  const menu = $("#menu");
  document.querySelectorAll(".n-all").forEach((el) => (el.textContent = DINOSAURS.length));
  function showMenu(on) {
    menu.hidden = !on;
    document.body.style.overflow = on ? "hidden" : "";
    history.replaceState(null, "", on ? location.pathname : "#book");
    if (on) stopSpeaking();
  }
  showMenu(location.hash !== "#book");
  $("#menu-book").addEventListener("click", () => {
    showMenu(false);
    window.scrollTo(0, 0);
  });
  $("#to-menu").addEventListener("click", () => showMenu(true));

  /* ---------- 앱처럼 설치 (홈 화면에 추가) ---------- */
  const standalone =
    window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  if (isIOS && !standalone && !localStorage.getItem("dino-install-hint-closed")) {
    $("#install-hint").hidden = false;
  }
  $("#install-close").addEventListener("click", () => {
    $("#install-hint").hidden = true;
    localStorage.setItem("dino-install-hint-closed", "1");
  });

  // 오프라인 저장
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", async () => {
      const reg = await navigator.serviceWorker.register("sw.js");
      // 작은 그림까지 설치가 끝나면, 보는 데 방해되지 않게 조금 있다가 큰 사진을 받아 둬요.
      // 새 버전이 온 날에는 옛 버전의 저장 공간이 곧 지워지니까, 가장 새로운 버전에게 부탁해요.
      let asked = null;
      const ask = (w) => {
        if (!w || w === asked) return;
        asked = w;
        const fill = () => setTimeout(() => w.state !== "redundant" && w.postMessage("fill"), 6000);
        if (w.state === "installing") w.addEventListener("statechange", fill, { once: true });
        else fill();
      };
      ask(reg.installing || reg.waiting || reg.active);
      reg.addEventListener("updatefound", () => ask(reg.installing));
    });
  }

  render();
})();
