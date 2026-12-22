// 다이노 파크: 차를 타고 넓은 공룡 섬을 돌아다니는 3D 게임
import * as THREE from "three";
import { WORLD, ZONES, PIER, loadHeights, buildLand, land, heightAt, driveHeight, rayGround, zoneAt, nearestRoad } from "./land.js";
import { buildSky, SUN } from "./sky.js";
import { buildWater } from "./water.js";
import { buildFlora, colliders } from "./flora.js";
import { buildProps } from "./props.js";
import { Particles, Blobs } from "./fx.js";
import { makeVehicle, VEHICLES, JeepController } from "./jeep.js";
import { Input } from "./input.js";
import { isIOS, isOld } from "./device.js";
import { DinoPark } from "./dinos.js";
import { speech, storyText, ieyo, eulReul } from "./speech.js";
import { audioOn, honk, cry } from "./sound.js";
import { PARK_DINOS } from "./dinodata.js";

const $ = (s) => document.querySelector(s);

/* ---------- 기기 고르기 ---------- */
// low: 옛 기기(iPadOS 15 아이패드, 메모리 2GB 이하) — 그림자 없이, 가벼운 모델로
// mid: 요즘 아이패드와 휴대폰 / high: 컴퓨터
// 주소 끝에 ?low, ?mid, ?high 를 붙이면 일부러 고를 수 있어요.
const q = new URLSearchParams(location.search);
const TIER = q.has("low") ? "low" : q.has("mid") ? "mid" : q.has("high") ? "high" : isOld ? "low" : isIOS || matchMedia("(pointer: coarse)").matches ? "mid" : "high";
const LOW = TIER === "low";

/* ---------- 3D 기본 ---------- */
const canvas = $("#c");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !LOW, powerPreference: "high-performance" });
let pixelRatio = Math.min(window.devicePixelRatio || 1, LOW ? 1 : TIER === "mid" ? 1.5 : 2);
renderer.setPixelRatio(pixelRatio);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = !LOW;
renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, 1, 0.4, 2600);

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = w < h ? 68 : 52; // 세로 화면에서는 더 넓게
  camera.updateProjectionMatrix();
}
window.addEventListener("resize", resize);
resize();

const VEHICLE_KEY = "dinopark-vehicle";
let vehicleKind = VEHICLES[localStorage.getItem(VEHICLE_KEY)] ? localStorage.getItem(VEHICLE_KEY) : "jeep";
const CARS = "models/car";
let jeep, sky, water, flora, props, fx, blobs; // 섬을 다 만든 뒤에 채워요
const park = new DinoPark(scene, PARK_DINOS, TIER);

/* ---------- 그림자: 차 둘레만 ---------- */
const BOX = TIER === "mid" ? 42 : 55, SUN_RIGHT = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), SUN).normalize();
const SUN_UP = new THREE.Vector3().crossVectors(SUN, SUN_RIGHT).normalize();
const center = new THREE.Vector3();
function setupShadow(sun) {
  sun.castShadow = !LOW;
  const m = TIER === "mid" ? 1536 : 3072, c = sun.shadow.camera;
  sun.shadow.mapSize.set(m, m);
  Object.assign(c, { left: -BOX, right: BOX, top: BOX, bottom: -BOX, near: 10, far: 320 });
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.09;
}
function followSun(at) {
  // 카메라가 보는 앞쪽으로 조금 옮겨서 보이는 곳에 그림자를 아껴 써요
  center.set(at.x + Math.sin(camYaw) * BOX * 0.42, at.y, at.z + Math.cos(camYaw) * BOX * 0.42);
  const t = (2 * BOX) / sky.sun.shadow.mapSize.x, u = center.dot(SUN_RIGHT), v = center.dot(SUN_UP);
  center.addScaledVector(SUN_RIGHT, Math.round(u / t) * t - u).addScaledVector(SUN_UP, Math.round(v / t) * t - v);
  sky.sun.position.copy(center).addScaledVector(SUN, 160);
  sky.sun.target.position.copy(center);
}

/* ---------- 안내 화살표 (차 위) ---------- */
const arrow = (() => {
  const s = new THREE.Shape();
  [[0, 2.2], [1.5, 0.4], [0.55, 0.4], [0.55, -1.6], [-0.55, -1.6], [-0.55, 0.4], [-1.5, 0.4]].forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.25, bevelEnabled: false }).rotateX(Math.PI / 2);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: "#ffd34d", depthTest: false, transparent: true, opacity: 0.92, side: THREE.DoubleSide, fog: false }));
  m.renderOrder = 20;
  m.scale.setScalar(0.7);
  m.visible = false;
  scene.add(m);
  return m;
})();

/* ---------- 상태 ---------- */
const FOUND_KEY = "dinopark-found";
const readFound = () => { try { return JSON.parse(localStorage.getItem(FOUND_KEY) || "[]"); } catch { return []; } };
const found = new Set(readFound().filter((id) => PARK_DINOS.some((d) => d.id === id)));
const state = {
  started: false,
  autoVoice: localStorage.getItem("dinopark-voice") !== "off",
  selected: null, // 눌러서 고른 공룡 (가까이 있는 공룡보다 먼저 보여 줌)
  selectedUntil: 0,
  cardDino: null,
  guide: null, // { id, name, dino } 또는 { name, x, z }
  camDist: VEHICLES[vehicleKind].camDist,
  wide: 0,
  orbit: 0,
  orbitHold: 0,
  zone: null,
  cryAt: 0,
};
const total = () => park.list.length;
function updateFound() {
  $("#found-n").textContent = [...found].filter((id) => park.list.some((d) => d.id === id)).length;
  $("#found-total").textContent = $("#start-total").textContent = total();
}
updateFound();

/* ---------- 알림, 음성 ---------- */
speech.setHelp(() => {
  const n = $("#notice");
  n.textContent = isIOS
    ? "소리가 안 들리면: 제어 센터에서 무음 모드(🔔)를 끄고 볼륨을 올려 주세요. 그래도 안 되면 설정 → 손쉬운 사용 → 읽기 및 말하기 → 음성 → 한국어에서 음성을 내려받아 주세요."
    : "음성을 재생하지 못했어요. 기기의 소리를 켜 보세요.";
  n.hidden = false;
  clearTimeout(n._t);
  n._t = setTimeout(() => (n.hidden = true), 9000);
});
let toastTimer = 0;
function toast(html, ms = 3200, kind = "") {
  const t = $("#toast");
  t.innerHTML = html;
  t.className = `toast ${kind}`;
  t.hidden = false;
  t.style.animation = "none";
  void t.offsetWidth;
  t.style.animation = "";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.hidden = true), ms);
}
function setSpeakBtn(btn, on) {
  btn.classList.toggle("speaking", on);
  btn.textContent = on ? "⏹ 그만" : btn.dataset.label;
}
$("#card-speak").dataset.label = "🔊 이야기";
$("#detail-speak").dataset.label = "🔊 읽어주기";
function tell(d, btn) {
  setSpeakBtn(btn, true);
  if (!speech.say(storyText(d), { id: `story-${d.id}`, onEnd: () => setSpeakBtn(btn, false) })) setSpeakBtn(btn, false);
}
const busyTalking = () => (speech.currentId() || "").startsWith("story-");

/* ---------- 공룡 카드 ---------- */
// 그림은 백과사전 것을 같이 써요. 주소에 버전(?v=6)을 붙여서, 사진을 새로 바꾸면 옛 사진이 남지 않아요
const V = new URL(document.currentScript.src).search;
const thumb = (id) => `../images/thumb/${id}_wide.webp${V}`;
function showCard(dino) {
  const d = dino.data;
  hideHint();
  if (state.cardDino !== d) {
    state.cardDino = d;
    $("#card-img").src = thumb(d.id);
    $("#card-name").textContent = d.name;
    $("#card-sub").textContent = `${d.meaning} · ${d.era} · ${d.diet} · ${d.size.replace("몸길이 ", "")}`;
    setSpeakBtn($("#card-speak"), speech.speaking(`story-${d.id}`));
  }
  $("#card").hidden = false;
}
function hideCard() {
  if (!state.cardDino) return;
  state.cardDino = null;
  $("#card").hidden = true;
}
$("#card-speak").addEventListener("click", () => state.cardDino && tell(state.cardDino, $("#card-speak")));
$("#card-book").addEventListener("click", () => state.cardDino && openBook(state.cardDino.id));

/* ---------- 새 공룡 발견 ---------- */
function discover(dino, { silent = false } = {}) {
  const d = dino.data;
  if (found.has(d.id)) return;
  found.add(d.id);
  localStorage.setItem(FOUND_KEY, JSON.stringify([...found]));
  updateFound();
  toast(`🎉 새 친구 발견!<br>${d.name}<small>도감에 기록했어요 (${$("#found-n").textContent} / ${total()})</small>`);
  if (state.guide && state.guide.id === d.id) clearGuide();
  // 아이가 듣고 있는 공룡 이야기는 끊지 않아요
  if (state.autoVoice && !silent && !busyTalking()) speech.say(`새로운 친구를 찾았어요! ${ieyo(d.name)}. ${d.desc.split(".")[0]}.`, { id: `found-${d.id}` });
  cry(d, 0.8);
  if (!$("#book").hidden) { buildBook(); if (bookOpenId === d.id) showDetail(d); }
  if (park.list.every((x) => found.has(x.id))) celebrate();
}
// 모두 찾으면: 지금 말하는 게 끝난 뒤에 축하해요
function celebrate() {
  if (speech.currentId()) { setTimeout(celebrate, 600); return; }
  toast("🏆 축하해요!<br>공룡 친구를 모두 찾았어요!<small>진짜 공룡 박사님이에요</small>", 6000);
  if (state.autoVoice) speech.say("축하해요! 공룡 친구들을 모두 찾았어요. 진짜 공룡 박사님이에요!", { id: "all" });
}

/* ---------- 안내 (찾으러 가기) ---------- */
function setGuide(g, talk) {
  state.guide = g;
  $("#guide").hidden = false;
  arrow.visible = true;
  closeBook();
  closeMap();
  if (state.autoVoice && talk) speech.say(talk, { id: "guide" });
}
const guideTo = (d) => setGuide({ id: d.id, name: d.name, dino: park.find(d.id, jeep.pos) }, `${eulReul(d.name)} 찾으러 가요! 노란 화살표를 따라가세요.`);
function clearGuide(arrived) {
  state.guide = null;
  $("#guide").hidden = true;
  arrow.visible = false;
  if (arrived) toast("🧭 도착했어요!", 1800);
}
$("#guide-x").addEventListener("click", () => clearGuide());
function guideAt() {
  const g = state.guide;
  return g.dino ? g.dino.pos : g;
}
function updateGuide() {
  const g = state.guide;
  if (!g) return;
  const t = guideAt(), dx = t.x - jeep.pos.x, dz = t.z - jeep.pos.z, dist = Math.hypot(dx, dz);
  if (dist < (g.dino ? 20 + g.dino.radius + g.dino.len * 0.3 + (g.dino.kind === "walker" ? 0 : 35) : 26)) { clearGuide(true); return; }
  const a = Math.atan2(dx, dz);
  arrow.position.set(jeep.pos.x, jeep.pos.y + 4.6 + Math.sin(performance.now() / 250) * 0.2, jeep.pos.z);
  arrow.rotation.set(0, a, 0);
  $("#guide-arrow").style.transform = `rotate(${camYaw - a}rad)`;
  $("#guide-text").textContent = `${g.name}까지 ${Math.round(dist)}m`;
}

/* ---------- 도감 ---------- */
let bookOpenId = null;
const zoneName = (d) => (ZONES[d.zone] ? `${ZONES[d.zone].emoji} ${ZONES[d.zone].name}` : "");
function buildBook() {
  const ul = $("#book-grid");
  ul.innerHTML = "";
  for (const zone of Object.keys(ZONES)) {
    const list = park.list.filter((d) => d.zone === zone);
    if (!list.length) continue;
    const h = document.createElement("li");
    h.className = "zone-head";
    h.textContent = `${ZONES[zone].emoji} ${ZONES[zone].name} `;
    const n = document.createElement("small");
    n.textContent = `${list.filter((d) => found.has(d.id)).length} / ${list.length}`;
    h.append(n);
    ul.append(h);
    for (const d of list) {
      const li = document.createElement("li"), b = document.createElement("button"), known = found.has(d.id);
      b.type = "button";
      b.className = known ? "" : "unknown";
      let img;
      if (known) {
        img = document.createElement("img");
        img.src = thumb(d.id);
        img.alt = d.name;
        img.loading = "lazy";
      } else {
        // 아직 못 만난 공룡은 알 속에 숨어 있어요
        img = document.createElement("div");
        img.className = "egg";
        img.textContent = "🥚";
      }
      const nm = document.createElement("span");
      nm.className = "name";
      nm.textContent = known ? d.name : "???";
      b.append(img, nm);
      b.addEventListener("click", () => showDetail(d));
      li.append(b);
      ul.append(li);
    }
  }
  $("#book-count").textContent = `${$("#found-n").textContent} / ${total()}`;
}
function openBook(id) {
  buildBook();
  closeMap();
  $("#book").hidden = false;
  $("#detail").hidden = true;
  input.release();
  if (id) showDetail(PARK_DINOS.find((d) => d.id === id));
}
function closeBook() {
  $("#book").hidden = true;
  bookOpenId = null;
}
function showDetail(d) {
  bookOpenId = d.id;
  const known = found.has(d.id), det = $("#detail");
  $("#detail-img").hidden = !known;
  if (known) $("#detail-img").src = `../images/${d.id}_wide.webp${V}`;
  $("#detail-egg").hidden = known;
  $("#detail-note").hidden = !(known && d.note);
  $("#detail-note").textContent = d.note || "";
  $("#detail-name").textContent = known ? d.name : "??? (아직 못 만났어요)";
  $("#detail-latin").textContent = known ? d.latin : "";
  const info = $("#detail-info"), p = document.createElement("p");
  info.innerHTML = "";
  if (known) {
    const dl = document.createElement("dl");
    [["이름 뜻", d.meaning], ["시대", d.era], ["먹이", d.diet], ["크기", d.size], ["발견 장소", d.place], ["섬에서 사는 곳", zoneName(d)]].forEach(([k, v]) => {
      const dt = document.createElement("dt"), dd = document.createElement("dd");
      dt.textContent = k;
      dd.textContent = v;
      dl.append(dt, dd);
    });
    p.textContent = d.desc;
    info.append(p, dl);
  } else {
    p.textContent = `${zoneName(d)} 쪽에 살고 있어요. 차를 타고 찾으러 가 볼까요?`;
    info.append(p);
  }
  $("#detail-speak").hidden = !known;
  setSpeakBtn($("#detail-speak"), speech.speaking(`story-${d.id}`));
  det.hidden = false;
  det.scrollTop = 0;
}
const bookDino = () => PARK_DINOS.find((x) => x.id === bookOpenId);
$("#b-book").addEventListener("click", () => openBook());
$("#found").addEventListener("click", () => openBook());
$("#book-close").addEventListener("click", closeBook);
$("#detail-back").addEventListener("click", () => { $("#detail").hidden = true; buildBook(); });
$("#detail-speak").addEventListener("click", () => bookDino() && tell(bookDino(), $("#detail-speak")));
$("#detail-go").addEventListener("click", () => bookDino() && guideTo(bookDino()));

/* ---------- 큰 지도: 구역을 골라 날아가거나 안내 받기 ---------- */
const mapImg = new Image();
let mapZone = null;
const pct = (v) => `${((v / WORLD.size) + 0.5) * 100}%`;
Object.entries(ZONES).forEach(([key, z]) => {
  if (key === "sky") return;
  const b = document.createElement("button");
  b.type = "button";
  b.className = "map-zone";
  b.dataset.zone = key;
  b.style.left = pct(z.x);
  b.style.top = pct(z.z);
  b.innerHTML = `<span>${z.emoji}</span><small>${z.name}</small>`;
  b.addEventListener("click", () => pickZone(key));
  $("#big-map").append(b);
});
function pickZone(key) {
  mapZone = key;
  const z = ZONES[key], list = park.list.filter((d) => d.zone === key);
  document.querySelectorAll(".map-zone").forEach((b) => b.classList.toggle("on", b.dataset.zone === key));
  $("#map-name").textContent = `${z.emoji} ${z.name}`;
  $("#map-info").textContent = list.length ? `${list.map((d) => (found.has(d.id) ? d.name : "???")).join(", ")} · ${list.filter((d) => found.has(d.id)).length} / ${list.length} 찾았어요` : "여기에서 출발했어요";
  $("#map-card").hidden = false;
}
function openMap() {
  $("#mapview").hidden = false;
  $("#map-card").hidden = true;
  document.querySelectorAll(".map-zone").forEach((b) => b.classList.remove("on"));
  Object.assign($("#map-me").style, { left: pct(jeep.pos.x), top: pct(jeep.pos.z), transform: `translate(-50%, -50%) rotate(${Math.PI - jeep.heading}rad)` });
  input.release();
}
function closeMap() { $("#mapview").hidden = true; }
$("#map").addEventListener("click", openMap);
$("#b-map").addEventListener("click", openMap);
$("#map-close").addEventListener("click", closeMap);
// 구역에 도착할 때 서는 자리와 보는 쪽: 큰길 위, 바다 전망대는 다리 바로 앞에서 바다를 봐요
function arriveAt(key) {
  if (key === "sea") return { x: PIER.x - PIER.dx * 8, z: PIER.z - PIER.dz * 8, yaw: Math.atan2(PIER.dx, PIER.dz) };
  const z = ZONES[key], r = nearestRoad(z.x, z.z), p = r.road.pts, a = p[(r.i - 9 + p.length) % p.length], b = p[(r.i - 8 + p.length) % p.length];
  return { x: a[0], z: a[1], yaw: Math.atan2(b[0] - a[0], b[1] - a[1]) };
}
$("#map-fly").addEventListener("click", () => {
  const to = arriveAt(mapZone);
  closeMap();
  // 화면을 잠깐 하얗게 했다가 도착
  $("#fade").classList.add("on");
  setTimeout(() => {
    jeep.jump(to.x, to.z, to.yaw);
    camYaw = jeep.heading;
    state.orbit = 0;
    snapCamera = true;
    $("#fade").classList.remove("on");
  }, 380);
});
$("#map-guide").addEventListener("click", () => {
  const z = ZONES[mapZone], r = mapZone === "sea" ? arriveAt("sea") : nearestRoad(z.x, z.z);
  setGuide({ name: z.name, x: r.x, z: r.z }, `${z.name}${hasBatchim(z.name) ? "으로" : "로"} 가요! 노란 화살표를 따라가세요.`);
});

/* ---------- 버튼 ---------- */
$("#b-honk").addEventListener("click", () => { honk(); park.honk(); state.cryAt = performance.now() + 700; });
function setVoice(on) {
  state.autoVoice = on;
  localStorage.setItem("dinopark-voice", on ? "on" : "off");
  $("#b-voice").setAttribute("aria-pressed", String(on));
  $("#b-voice").querySelector("span").textContent = on ? "🔊" : "🔇";
  if (!on) speech.stop();
}
$("#b-voice").addEventListener("click", () => setVoice(!state.autoVoice));
setVoice(state.autoVoice);
$("#b-tour").addEventListener("click", () => {
  if (jeep.tour) { jeep.tour = null; return; }
  jeep.startTour();
  hideHint();
  toast("🚩 자동 운전 시작!<small>섬을 한 바퀴 돌아요. 화면을 끌면 다시 직접 운전해요</small>", 3200);
  if (state.autoVoice) speech.say("자동 운전을 시작해요. 편하게 앉아서 공룡을 구경하세요!", { id: "tour" });
});

/* ---------- 조작 ---------- */
const input = new Input(canvas, $("#joy"));
input.onTap = (x, y) => {
  if (!state.started) return;
  const dino = park.pick(camera, x, y, window.innerWidth, window.innerHeight);
  if (!dino) return;
  state.selected = dino;
  state.selectedUntil = performance.now() + 15000;
  showCard(dino);
  // 멀리 있어도 눌렀다면 발견으로 쳐요 (화면에 보일 만큼 가까울 때)
  if (Math.hypot(dino.pos.x - jeep.pos.x, dino.pos.z - jeep.pos.z) < 90) discover(dino, { silent: true });
  tell(dino.data, $("#card-speak"));
};
let hintShown = true;
function hideHint() {
  if (!hintShown) return;
  hintShown = false;
  const h = $("#hint");
  h.classList.add("gone");
  setTimeout(() => (h.hidden = true), 700);
}
input.onFirstDrive = hideHint;

/* ---------- 카메라 ---------- */
let camYaw = Math.PI, steerYaw = null, snapCamera = true;
const camTarget = new THREE.Vector3(), camPos = new THREE.Vector3(), camDir = new THREE.Vector3();
function updateCamera(dt, inp) {
  state.camDist = Math.max(6, Math.min(46, state.camDist + inp.zoom * 1.4));
  if (inp.orbit) {
    state.orbit = Math.atan2(Math.sin(state.orbit + inp.orbit), Math.cos(state.orbit + inp.orbit));
    state.orbitHold = 3;
  }
  state.orbitHold -= dt;
  // 운전 중이면 카메라 회전이 천천히 차 뒤로 돌아와요
  if (state.orbitHold <= 0 && Math.abs(jeep.speed) > 1) state.orbit *= Math.exp(-dt * 1.2);
  const diff = Math.atan2(Math.sin(jeep.heading + state.orbit - camYaw), Math.cos(jeep.heading + state.orbit - camYaw));
  camYaw += diff * Math.min(1, dt * (Math.abs(jeep.speed) > 0.5 ? 2.2 : 4));
  // 아주 큰 공룡 곁에서는 조금 물러나서 올려다봐요
  state.wide += ((state.big || 0) - state.wide) * Math.min(1, dt * 1.2);
  const d = state.camDist * (1 + state.wide * 0.4), pitch = 0.185 + Math.max(0, d - 14) * 0.008 - state.wide * 0.07;
  camTarget.set(jeep.pos.x, jeep.pos.y + 2.2 + state.wide * 1.6 + d * 0.045, jeep.pos.z);
  camPos.set(camTarget.x - Math.sin(camYaw) * Math.cos(pitch) * d, camTarget.y + Math.sin(pitch) * d, camTarget.z - Math.cos(camYaw) * Math.cos(pitch) * d);
  // 언덕이 차를 가리면 카메라를 위로 (땅보다 늘 1.2m 위)
  let lift = 0;
  for (let i = 1; i <= 6; i++) {
    const t = i / 6, x = camTarget.x + (camPos.x - camTarget.x) * t, z = camTarget.z + (camPos.z - camTarget.z) * t;
    lift = Math.max(lift, (Math.max(0, heightAt(x, z)) + 1.2 - (camTarget.y + (camPos.y - camTarget.y) * t)) / t);
  }
  camPos.y += lift;
  if (snapCamera) { camera.position.copy(camPos); snapCamera = false; } else camera.position.lerp(camPos, 1 - Math.exp(-dt * 7));
  camera.lookAt(camTarget);
}
// 시작 화면 뒤에서는 카메라가 섬을 천천히 구경해요
let introT = 0;
function introCamera(dt) {
  introT += dt;
  const a = introT * 0.05 + 2.4, r = 64, x = -70 + Math.sin(a) * r, z = -168 + Math.cos(a) * r;
  camera.position.set(x, Math.max(heightAt(x, z), 0) + 8, z);
  camera.lookAt(-86, heightAt(-86, -205) + 5, -205);
  camYaw = Math.atan2(-86 - x, -205 - z);
}

/* ---------- 작은 지도: 차 둘레 150m, 카메라가 보는 쪽이 위 ---------- */
const mapCv = $("#map"), mapCtx = mapCv.getContext("2d");
let mapTimer = 0;
function drawMap() {
  const c = mapCtx, S = mapCv.width, k = S / 2 / 150, im = mapImg.complete && mapImg.width ? mapImg : null;
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, S, S);
  c.save();
  c.beginPath(); c.arc(S / 2, S / 2, S / 2, 0, Math.PI * 2); c.clip();
  c.fillStyle = "#2c6f93"; c.fillRect(0, 0, S, S);
  c.translate(S / 2, S / 2);
  c.rotate(camYaw - Math.PI);
  c.scale(k, k);
  c.translate(-jeep.pos.x, -jeep.pos.z);
  if (im) c.drawImage(im, -WORLD.size / 2, -WORLD.size / 2, WORLD.size, WORLD.size);
  const spin = Math.PI - camYaw;
  const upright = (x, z, fn) => { c.save(); c.translate(x, z); c.rotate(spin); c.scale(1 / k, 1 / k); fn(); c.restore(); };
  for (const d of park.dinos) {
    if (!found.has(d.data.id) || d.kind === "flyer") continue;
    if (Math.abs(d.pos.x - jeep.pos.x) > 160 || Math.abs(d.pos.z - jeep.pos.z) > 160) continue;
    c.fillStyle = d.data.diet === "육식" ? "#ff6a4d" : "#b8ff7a";
    c.beginPath(); c.arc(d.pos.x, d.pos.z, 3.2, 0, Math.PI * 2); c.fill();
  }
  c.font = `${Math.round(S * 0.1)}px sans-serif`; c.textAlign = "center"; c.textBaseline = "middle";
  for (const [key, z] of Object.entries(ZONES)) if (key !== "sky") upright(z.x, z.z, () => c.fillText(z.emoji, 0, 0));
  c.restore();
  if (state.guide) {
    const t = guideAt(), a = Math.atan2(t.x - jeep.pos.x, t.z - jeep.pos.z) - camYaw, r = Math.min(S / 2 - 14, Math.hypot(t.x - jeep.pos.x, t.z - jeep.pos.z) * k);
    c.fillStyle = "#ffd34d"; c.strokeStyle = "#5b4300"; c.lineWidth = 3;
    c.beginPath(); c.arc(S / 2 - Math.sin(a) * r, S / 2 - Math.cos(a) * r, 11, 0, Math.PI * 2); c.fill(); c.stroke();
  }
  c.save();
  c.translate(S / 2, S / 2);
  c.rotate(camYaw - jeep.heading);
  c.fillStyle = "#ff8a3d"; c.strokeStyle = "#fff"; c.lineWidth = 4;
  c.beginPath(); c.moveTo(0, -17); c.lineTo(11, 12); c.lineTo(0, 6); c.lineTo(-11, 12); c.closePath(); c.fill(); c.stroke();
  c.restore();
}

/* ---------- 구역에 들어가면 알려 주기 ---------- */
let zoneTimer = 0;
function updateZone(dt) {
  if ((zoneTimer -= dt) > 0) return;
  zoneTimer = 0.5;
  const z = zoneAt(jeep.pos.x, jeep.pos.z);
  if (!z || z === state.zone) return;
  const first = state.zone === null;
  state.zone = z;
  if (first && z === "plaza") return;
  toast(`${ZONES[z].emoji} ${ZONES[z].name}`, 2400, "zone");
  if (state.autoVoice && !speech.currentId()) speech.say(`여기는 ${ieyo(ZONES[z].name)}.`, { id: `zone-${z}` });
}

/* ---------- 화질 자동 조절 (느린 기기) ---------- */
// 30fps로 고정된 기기(저전력 모드)는 느린 게 아니에요. 25fps보다 느릴 때만 화질을 낮춰요.
let slowTime = 0, warmup = 5;
const STEPS = [
  () => pixelRatio > 1.01 && (pixelRatio = Math.max(1, pixelRatio - 0.5), renderer.setPixelRatio(pixelRatio), resize(), true),
  () => flora.setDensity(0.5),
  () => { if (!renderer.shadowMap.enabled) return; renderer.shadowMap.enabled = false; sky.sun.castShadow = false; scene.traverse((o) => o.material && (o.material.needsUpdate = true)); },
  () => pixelRatio > 0.76 && (pixelRatio = 0.75, renderer.setPixelRatio(pixelRatio), resize(), false),
  () => flora.setDensity(0),
];
let step = 0;
function adaptQuality(dt) {
  if (warmup > 0) { warmup -= dt; return; }
  if (dt > 1 / 25) slowTime += dt; else slowTime = Math.max(0, slowTime - dt * 0.5);
  if (slowTime < 3 || step >= STEPS.length || q.has("hold")) return; // ?hold: 시험할 때 화질을 그대로 두기
  slowTime = 0;
  warmup = 1.5;
  if (STEPS[step]() !== true) step++;
}

/* ---------- 매 프레임 ---------- */
let last = performance.now(), ready = false;
const STOP = { x: 0, y: 0, mag: 0 };
function frame(now, force) {
  const raw = (now - last) / 1000, dt = Math.max(0, Math.min(0.05, raw));
  last = now;
  if (!ready || (document.hidden && !force)) return;
  const inp = input.state(), playing = state.started && $("#book").hidden && $("#mapview").hidden;
  // 끌기 시작할 때의 카메라 방향을 기준으로 운전
  if (inp.move.mag > 0.05) { if (steerYaw === null) steerYaw = camYaw; } else steerYaw = null;
  if (playing || !state.started) jeep.update(dt, playing ? inp.move : STOP, steerYaw ?? camYaw, fx);
  if (state.look) { camera.position.set(...state.look.slice(0, 3)); camera.lookAt(...state.look.slice(3)); } // 시험용으로 아무 데서나 보기
  else if (state.started) updateCamera(dt, inp); else introCamera(dt);
  camera.updateMatrixWorld();
  park.update(dt, jeep, camera, fx);
  const farthest = scene.fog.far + 20;
  land.update(camera, 2000); // 땅은 끝까지 그려요 (먼 산이 갑자기 나타나지 않게)
  flora.update(camera, dt, farthest, state.started && !state.look ? jeep.pos : null); // 차를 가리는 나무는 비쳐 보여요
  water.update(dt);
  sky.update(dt);
  props.update(dt, camera.position);
  fx.smoke(dt, props.volcano, props.volcano.top);
  fx.update(dt, camera, window.innerHeight * pixelRatio);
  if (LOW) {
    const items = park.dinos.filter((d) => d.visible && d.kind === "walker").sort((a, b) => a.dist - b.dist).slice(0, 20)
      .map((d) => ({ x: d.pos.x, z: d.pos.z, yaw: d.yaw, w: d.radius * 1.9, l: d.len * 0.42 }));
    if (!jeep.onDeck()) items.unshift({ x: jeep.pos.x, z: jeep.pos.z, yaw: jeep.heading, w: jeep.radius * 0.85, l: jeep.length * 0.6, k: 0.8 });
    blobs.update(items);
  } else followSun(state.started ? jeep.pos : { x: camera.position.x, y: heightAt(camera.position.x, camera.position.z), z: camera.position.z });
  if (state.started) {
    // 가까운 공룡 카드 + 발견
    const near = park.nearest(jeep.pos, 30);
    state.big = near && near.dist < 26 && near.dino.kind === "walker" ? Math.max(0, Math.min(1, (near.dino.len - 9) / 12)) * (1 - near.dist / 26) : 0;
    if (near && near.dist < 19 && playing) discover(near.dino);
    if (state.selected && now < state.selectedUntil) showCard(state.selected);
    else if (near) { state.selected = null; showCard(near.dino); }
    else { state.selected = null; hideCard(); }
    // 공룡들이 가끔 울어요. 빵빵 하면 대답도 해요
    if (near && now > state.cryAt && playing) {
      cry(near.dino.data, Math.max(0.15, 0.7 - near.dist / 50));
      state.cryAt = now + 9000 + Math.random() * 12000;
    }
    updateGuide();
    if (playing) updateZone(dt);
    $("#b-tour").setAttribute("aria-pressed", String(!!jeep.tour));
    mapTimer -= dt;
    if (mapTimer <= 0) { drawMap(); mapTimer = LOW ? 0.12 : 0.05; }
    adaptQuality(Math.min(raw, 0.2));
  }
  renderer.render(scene, camera);
}
function loop(now) {
  requestAnimationFrame(loop);
  frame(now);
}

/* ---------- 탈것 고르기 ---------- */
function hasBatchim(word) {
  const c = word.charCodeAt(word.length - 1) - 0xac00;
  return c >= 0 && c <= 11171 && c % 28 !== 0 && c % 28 !== 8; // ㄹ 받침은 "로"
}
function setVehicle(kind, announce) {
  vehicleKind = kind;
  localStorage.setItem(VEHICLE_KEY, kind);
  document.querySelectorAll(".pick-car").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.kind === kind)));
  $("#b-car").querySelector("span").textContent = VEHICLES[kind].emoji;
  state.camDist = VEHICLES[kind].camDist;
  if (!jeep || jeep.mesh.userData.kind === kind) return;
  scene.remove(jeep.mesh);
  const m = makeVehicle(kind, CARS, LOW);
  scene.add(m);
  jeep.setVehicle(m, VEHICLES[kind]);
  if (!announce) return;
  const msg = `${VEHICLES[kind].name}${hasBatchim(VEHICLES[kind].name) ? "으로" : "로"} 바꿨어요!`;
  toast(`${VEHICLES[kind].emoji} ${msg}`, 1800);
  if (state.autoVoice && !busyTalking()) speech.say(msg, { id: "car" });
}
Object.entries(VEHICLES).forEach(([kind, v]) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "pick-car";
  b.dataset.kind = kind;
  b.innerHTML = `<img src="${CARS}/${kind}_pic.webp" alt="" /><span class="pick-name">${v.name}</span>`;
  b.addEventListener("click", () => setVehicle(kind, false));
  $("#car-picker").append(b);
});
$("#b-car").addEventListener("click", () => {
  const kinds = Object.keys(VEHICLES);
  setVehicle(kinds[(kinds.indexOf(vehicleKind) + 1) % kinds.length], true);
});
setVehicle(vehicleKind, false);

/* ---------- 섬 만들기 ---------- */
const go = $("#go");
const bar = (p) => ($("#bar-fill").style.width = `${Math.round(p * 100)}%`);
async function build() {
  const base = "models/world", opt = { low: LOW, tier: TIER };
  await loadHeights(base);
  bar(0.08);
  mapImg.src = `${base}/map.webp`;
  sky = await buildSky(renderer, scene, base, opt);
  setupShadow(sky.sun);
  bar(0.14);
  scene.add((await buildLand(renderer, base, opt)).mesh);
  bar(0.26);
  water = buildWater(scene, sky, opt);
  flora = await buildFlora(renderer, scene, base, opt);
  bar(0.42);
  props = await buildProps(scene, base, opt);
  fx = new Particles(scene, { max: LOW ? 140 : 300 });
  if (LOW) blobs = new Blobs(scene);
  jeep = new JeepController(makeVehicle(vehicleKind, CARS, LOW), VEHICLES[vehicleKind]);
  scene.add(jeep.mesh);
  await park.load("models/dino", (p) => bar(0.45 + p * 0.55));
  updateFound();
  window.__park.jeep = jeep;
  ready = true;
  last = performance.now();
  $("#start").classList.add("ready");
  go.disabled = false;
  go.textContent = "🚙 출발!";
  setTimeout(storeOffline, 8000);
}
build().catch((e) => {
  console.error(e);
  $("#start-msg").textContent = "섬을 불러오지 못했어요. 인터넷을 확인하고 다시 열어 주세요.";
  go.textContent = "다시 열기";
  go.disabled = false;
  go.onclick = () => location.reload();
});
requestAnimationFrame(loop);

go.addEventListener("click", () => {
  if (!ready) return;
  // 버튼을 누른 순간 소리를 켜 둬야 아이패드에서 읽어주기가 돼요
  if (state.autoVoice) speech.unlock("공룡의 섬에 온 걸 환영해요! 화면을 끌어서 차를 움직여 보세요.");
  else speech.unlock();
  audioOn();
  state.started = true;
  state.cryAt = performance.now() + 6000;
  camYaw = jeep.heading;
  snapCamera = true;
  $("#start").classList.add("hide");
  setTimeout(() => ($("#start").hidden = true), 700);
  $("#hud").hidden = false;
  drawMap();
  setTimeout(hideHint, 15000);
});

document.addEventListener("visibilitychange", () => { if (document.hidden) speech.stop(); last = performance.now(); });

// 오프라인 저장 (홈 화면 앱): 이 기기가 실제로 쓴 파일과, 아직 안 본 공룡·탈것 파일을 받아 둬요
const canStore = "serviceWorker" in navigator && location.protocol !== "file:" && !q.has("hold");
const registered = canStore && new Promise((done) => window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").then(done, () => {})));
async function storeOffline() {
  if (!canStore) return;
  const reg = await registered;
  const urls = performance.getEntriesByType("resource").map((e) => e.name).filter((u) => u.startsWith(location.origin) && /\/(models|images)\//.test(u));
  for (const kind of Object.keys(VEHICLES)) urls.push(`${CARS}/${kind}.glb`, `${CARS}/${kind}.webp`);
  for (const d of PARK_DINOS) urls.push(`models/dino/${d.id}_lo.glb`, `models/dino/${d.id}_lo.webp`, thumb(d.id));
  const list = [...new Set(urls.map((u) => new URL(u, location.href).href))];
  // 새 버전이 온 날에는 옛 버전의 저장 공간이 곧 지워지니까, 가장 새로운 버전에게 부탁해요
  let asked = null;
  const ask = (w) => {
    if (!w || w === asked) return;
    asked = w;
    const send = () => w.state !== "redundant" && w.postMessage(list);
    if (w.state === "installing") w.addEventListener("statechange", send, { once: true });
    else send();
  };
  ask(reg.installing || reg.waiting || reg.active);
  reg.addEventListener("updatefound", () => ask(reg.installing));
}

// 개발 확인용
window.__park = {
  TIER, park, jeep, state, found, camera, scene, renderer, heightAt, driveHeight, rayGround, colliders,
  // 화면이 가려져 있을 때 시험용으로 프레임을 직접 돌리기
  tick(n = 1, ms = 16.7) { for (let i = 0; i < n; i++) frame(last + ms, true); },
  // 땅에서 h미터 높이에 서서 (yaw 방향으로) 보기
  look(x, z, h, yaw, pitch = 0) {
    const y = Math.max(0, heightAt(x, z)) + h;
    state.look = [x, y, z, x + Math.sin(yaw) * 10, y + Math.tan(pitch) * 10, z + Math.cos(yaw) * 10];
    this.tick(4);
  },
};
