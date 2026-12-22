// 사람이 만든 것: 입구 문, 구역 표지판, 바다 전망대, 그리고 화산의 용암
import * as THREE from "three";
import { WORLD, ZONES, PIER, RAIL, GATE, heightAt, roadDist, nearestRoad } from "./land.js";
import { colliders } from "./flora.js";
import { loadGLB, loadTexture } from "./glb.js";

/* ---------- 여러 조각을 한 덩어리로 ---------- */
class Pile {
  constructor() { this.p = []; this.n = []; this.u = []; this.i = []; }
  add(geo, m, uvScale = [1, 1]) {
    const g = geo.clone().applyMatrix4(m), o = this.p.length / 3, a = g.attributes;
    for (let k = 0; k < a.position.count; k++) {
      this.p.push(a.position.getX(k), a.position.getY(k), a.position.getZ(k));
      this.n.push(a.normal.getX(k), a.normal.getY(k), a.normal.getZ(k));
      this.u.push(a.uv.getX(k) * uvScale[0], a.uv.getY(k) * uvScale[1]);
    }
    for (let k = 0; k < g.index.count; k++) this.i.push(o + g.index.getX(k));
  }
  // 나무판이나 통나무: 가운데 자리, 크기, 방향
  box(x, y, z, w, h, d, yaw = 0, pitch = 0, roll = 0) {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch, yaw, roll, "YXZ")), new THREE.Vector3(1, 1, 1));
    this.add(new THREE.BoxGeometry(w, h, d), m, [Math.max(w, d) / 2.4, Math.max(h, Math.min(w, d)) / 2.4]);
  }
  log(a, b, r, sides = 8) {
    const v = b.clone().sub(a), l = v.length();
    const m = new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize()), new THREE.Vector3(1, 1, 1));
    // 껍질 무늬는 길이로 흐르게. 둘레는 갔다가 되돌아와야 이음매가 없어요
    const g = new THREE.CylinderGeometry(r * 0.94, r, l, sides), uv = g.attributes.uv, wide = Math.max(0.14, Math.min(2, (r * 6.28) / 1.5)), s = (a.x * 0.37 + a.z * 0.23) % 1;
    for (let k = 0; k < uv.count; k++) uv.setXY(k, s + wide * Math.abs(2 * uv.getX(k) - 1), s + (uv.getY(k) * l) / 1.7);
    this.add(g, m);
  }
  mesh(mat, shadow) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(this.u, 2));
    g.setIndex(this.i);
    const m = new THREE.Mesh(g, mat);
    m.castShadow = m.receiveShadow = shadow;
    return m;
  }
}
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// 나무판에 새긴 글씨
function board(wood, lines, w, h, scale) {
  const cv = document.createElement("canvas");
  cv.width = Math.round(w * scale);
  cv.height = Math.round(h * scale);
  const c = cv.getContext("2d");
  if (wood) {
    const s = cv.height * 1.1;
    for (let x = 0; x < cv.width; x += s) c.drawImage(wood, x, 0, s, s);
  } else { c.fillStyle = "#7a5636"; c.fillRect(0, 0, cv.width, cv.height); }
  c.fillStyle = "rgba(38,20,8,0.34)";
  c.fillRect(0, 0, cv.width, cv.height);
  c.strokeStyle = "rgba(20,10,4,0.55)";
  c.lineWidth = cv.height * 0.05;
  c.strokeRect(0, 0, cv.width, cv.height);
  c.textAlign = "center";
  c.textBaseline = "middle";
  let y = cv.height * (lines.length > 1 ? 0.34 : 0.53);
  lines.forEach((t, i) => {
    let px = cv.height * (lines.length > 1 ? (i ? 0.2 : 0.38) : 0.56);
    const font = () => (c.font = `900 ${px}px "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif`);
    font();
    const wide = c.measureText(t).width;
    if (wide > cv.width * 0.9) { px *= (cv.width * 0.9) / wide; font(); }
    c.fillStyle = "rgba(0,0,0,0.55)";
    c.fillText(t, cv.width / 2 + px * 0.045, y + px * 0.06);
    c.fillStyle = i ? "#f2dfb4" : "#fff3d2";
    c.fillText(t, cv.width / 2, y);
    y += cv.height * 0.38;
  });
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/* ---------- 꾸미는 것: 통나무집, 전망탑, 공룡 뼈, 둥지… (자리는 terrain.py, 모델은 props3d.py) ---------- */
// 부딪히는 자리: [옆으로, 앞으로, 반지름] (크기 1일 때 m)
const HITS = {
  cabin: [[0, -2.4, 2.5], [0, 0, 2.5], [0, 2.4, 2.5]],
  tower: [[0, 0, 2.1]],
  skeleton: [[-3.4, 0, 1.5], [0, 0, 1.7], [3.4, 0, 1.5]],
  nest: [[0, 0, 1.9]],
  tent: [[-0.9, 0, 1.6], [0.9, 0, 1.6]],
  bones: [[-1.8, 0, 1.6], [1.4, 0, 1.8]],
  fossil: [[-0.8, 0, 1.0], [0.8, 0, 1.0]],
};
// 둥지: 알 둘레에 흙을 돋우고 나뭇가지를 빙 둘러 쌓아요
function nestRing(low, barkMat, mud, Mat, opt) {
  let q = 11;
  const rnd = () => ((q = (q * 16807) % 2147483647) - 1) / 2147483646;
  const p = new Pile(), n = low ? 34 : 96;
  for (let i = 0; i < n; i++) {
    const up = i / n, a = i * 2.39996, R = 1.86 - up * 0.16 + (rnd() - 0.5) * 0.34, t = a + Math.PI / 2 + (rnd() - 0.5) * 0.8, l = 0.45 + rnd() * 0.4;
    const c = V(Math.cos(a) * R, 0.06 + up * 0.44 + rnd() * 0.06, Math.sin(a) * R), d = V(Math.cos(t) * l, (rnd() - 0.5) * 0.24, Math.sin(t) * l);
    p.log(c.clone().sub(d), c.clone().add(d), 0.026 + rnd() * 0.03, low ? 4 : 6);
  }
  // 흙 둔덕: 바깥 자락은 비탈에서도 뜨지 않게 땅속까지
  const rim = [[2.75, -0.7], [2.42, 0.02], [2.1, 0.3], [1.86, 0.38], [1.6, 0.26], [1.35, 0.08], [0, 0.04]].map(([x, y]) => new THREE.Vector2(x, y));
  const g = new THREE.LatheGeometry(rim, low ? 16 : 28), v = g.attributes.position;
  for (let i = 0; i < v.count; i++) {
    const a = Math.atan2(v.getZ(i), v.getX(i)), k = 1 + 0.045 * Math.sin(a * 3 + 1) + 0.03 * Math.sin(a * 7);
    v.setXYZ(i, v.getX(i) * k, v.getY(i) * (1 + 0.16 * Math.sin(a * 5)), v.getZ(i) * k);
  }
  for (let i = 0; i < v.count; i++) g.attributes.uv.setXY(i, v.getX(i) / 1.5, v.getZ(i) / 1.5);
  const soil = new THREE.Mesh(g, new Mat({ map: mud, ...opt }));
  soil.name = "soil";
  const twig = p.mesh(barkMat, !low);
  soil.receiveShadow = soil.castShadow = !low;
  return [soil, twig];
}

const LIE = new Set(["nest", "bones", "fossil"]); // 땅에 붙어 있는 것
const DECK = 0.42; // 화석 뼈대가 올라선 나무 단의 높이
// 화석 앞의 작은 안내판: [글씨, 옆으로, 앞으로]
const NOTES = {
  skeleton: [["티라노사우루스 화석", "뼈가 오랜 시간을 지나 돌이 되었어요"], 4.2, 3.9],
  bones: [["모래에 묻힌 공룡 뼈", "살살 털면 뼈가 드러나요"], 3.1, 3.3],
  fossil: [["공룡 발자국 화석", "진흙에 찍힌 발자국이 돌이 되었어요"], 2.6, 1.6],
};
async function buildSets(group, base, { low, Mat, opt, barkMat }) {
  const tag = low ? "_lo" : "", list = WORLD.sets || [], out = [];
  await Promise.all([...new Set(list.map((q) => q[0]))].map(async (id) => {
    try {
      const [glb, map] = await Promise.all([loadGLB(`${base}/${id}${tag}.glb`), loadTexture(`${base}/${id}${tag}.webp`)]);
      const mat = new Mat({ map, emissive: "#ffffff", emissiveMap: map, emissiveIntensity: low ? 0.32 : 0.12, ...opt }); // 그늘에서도 보이게 살짝 밝혀요
      const ring = id === "nest" ? nestRing(low, barkMat, await loadTexture(`${base}/mud.webp`, { repeat: true }), Mat, opt) : [];
      for (const [k, x, z, yaw, s] of list) {
        if (k !== id) continue;
        const m = new THREE.Mesh(glb.geos[0], mat);
        m.applyMatrix4(glb.matrix);
        m.castShadow = m.receiveShadow = !low;
        const g = new THREE.Group();
        g.add(m, ...ring.map((r) => r.clone()));
        g.position.set(x, heightAt(x, z) + (id === "skeleton" ? DECK : 0), z);
        g.rotation.y = yaw;
        if (LIE.has(id)) {
          // 땅의 기울기에 맞춰 눕혀요
          const n = V(heightAt(x - 1.5, z) - heightAt(x + 1.5, z), 3, heightAt(x, z - 1.5) - heightAt(x, z + 1.5)).normalize();
          g.quaternion.premultiply(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), n));
        }
        if (id === "nest" && Math.hypot(x - ZONES.gobi.x, z - ZONES.gobi.z) < ZONES.gobi.r) {
          const soil = g.getObjectByName("soil");
          soil.material = soil.material.clone();
          soil.material.color.setRGB(2.0, 2.3, 2.6); // 사막에서는 모래로
        }
        g.scale.setScalar(s);
        g.name = id;
        g.updateMatrixWorld(true);
        g.traverse((o) => (o.matrixAutoUpdate = false));
        group.add(g);
        out.push({ g, x, z });
        const c = Math.cos(yaw), q = Math.sin(yaw);
        for (const [a, b, r] of HITS[id] || []) colliders.add(x + (a * c + b * q) * s, z + (b * c - a * q) * s, r * s);
      }
    } catch (e) { console.warn(`${id}: 모델이 없어요`, e.message); }
  }));
  return out;
}

export async function buildProps(scene, base, { low }) {
  const shadow = !low;
  const [wood, bark] = await Promise.all(["wood", "bark"].map((n) => loadTexture(`${base}/${n}.webp`, { repeat: true, max: low ? 512 : 0 }).catch((e) => (console.warn("나무 그림이 없어요", n, e.message), null))));
  const Mat = low ? THREE.MeshLambertMaterial : THREE.MeshStandardMaterial;
  const opt = low ? {} : { roughness: 0.85 };
  // 옛 기기(low)에는 하늘에서 은은하게 비치는 빛이 없어서 그늘이 까매요. 제 색으로 조금 밝혀 줘요
  const glow = (map, color = "#ffffff") => (low && map ? { emissiveMap: map, emissive: color, emissiveIntensity: 0.3 } : {});
  const woodMat = new Mat({ map: wood, color: wood ? "#d9cbb8" : "#8a6440", ...glow(wood, "#d9cbb8"), ...opt });
  if (bark) bark.wrapS = bark.wrapT = THREE.MirroredRepeatWrapping;
  const barkMat = new Mat({ map: bark, color: bark ? "#e2d3c2" : "#6d4c34", ...glow(bark, "#e2d3c2"), ...opt });
  const group = new THREE.Group();
  group.name = "props";
  scene.add(group);
  const pile = new Pile(), logs = new Pile(); // 나무판과 통나무
  const face = (tex, w, h, x, y, z, yaw, t = 0.17) => {
    // 앞뒤 어디서 봐도 글씨가 바로 보이게 두 장
    for (const s of [1, -1]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new Mat({ map: tex, ...glow(tex), ...opt }));
      m.position.set(x + Math.sin(yaw) * t * s, y, z + Math.cos(yaw) * t * s);
      m.rotation.y = yaw + (s < 0 ? Math.PI : 0);
      m.receiveShadow = shadow;
      group.add(m);
    }
  };

  /* 입구 문: 버스를 뒤따르는 카메라(땅에서 7.5m)도 간판 아래로 지나갈 만큼 높아요 */
  {
    const { x, z, yaw, half } = GATE, y = heightAt(x, z), c = Math.cos(yaw), q = Math.sin(yaw);
    const at = (a, h, f = 0) => V(x + a * c + f * q, y + h, z - a * q + f * c);
    const stand = (a0, a1, h, r, f, sides) => {
      const p = at(a0, 0, f);
      p.y = heightAt(p.x, p.z) - 0.6;
      logs.log(p, at(a1, h, f * 0.7), r, sides);
      colliders.add(p.x, p.z, r + 0.2);
    };
    for (const s of [-1, 1]) {
      stand(s * half, s * (half - 0.35), 12.7, 0.82, 0, low ? 10 : 16);
      stand(s * (half + 1.65), s * (half + 1.1), 9.4, 0.52, 0.4, low ? 8 : 12);
      logs.log(at(s * (half + 1.7), 8.6), at(s * (half - 3), 12.0), 0.28);
    }
    logs.log(at(-half - 2.4, 12.0), at(half + 2.4, 12.0), 0.5, low ? 8 : 12);
    logs.log(at(-half - 1.4, 8.5), at(half + 1.4, 8.5), 0.36, low ? 8 : 12);
    pile.box(x, y + 10.25, z, 12, 2.85, 0.34, yaw);
    face(board(wood?.image, ["다이노 파크", "공룡들이 사는 섬"], 11.8, 2.66, low ? 62 : 104), 11.8, 2.66, x, y + 10.25, z, yaw, 0.19);
  }

  /* 구역 표지판: 길가에 */
  for (const [key, q] of Object.entries(ZONES)) {
    if (key === "sky" || key === "plaza") continue;
    const r = nearestRoad(q.x, q.z);
    // 구역 가운데에서 가장 가까운 길을 따라 조금 앞으로 가서, 길 옆에 세워요
    const pts = r.road.pts, n = pts.length, i = (r.i - 7 + n) % n, a = pts[i], b = pts[(i + 1) % n];
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1;
    let best = null;
    for (const s of [1, -1]) for (const off of [6.4, 7.6]) {
      const x = a[0] + (-dz / l) * off * s, z = a[1] + (dx / l) * off * s, h = heightAt(x, z);
      if (h < 0.5 || roadDist(x, z) < 4) continue;
      const score = Math.abs(h - heightAt(a[0], a[1])) + colliders.near(x, z).filter((c) => Math.hypot(c.x - x, c.z - z) < 4 + c.r).length * 2;
      if (!best || score < best.score) best = { x, z, h, score };
    }
    if (!best) continue;
    const { x, z, h } = best, yaw = Math.atan2(dx, dz) + 0.32, c = Math.cos(yaw), s = Math.sin(yaw);
    for (const k of [-1, 1]) logs.log(V(x + c * 2.15 * k, h - 0.6, z - s * 2.15 * k), V(x + c * 2.1 * k, h + 3.5, z - s * 2.1 * k), 0.17);
    pile.box(x, h + 2.55, z, 4.9, 1.4, 0.26, yaw);
    pile.box(x, h + 3.42, z, 5.4, 0.12, 0.75, yaw);
    face(board(wood?.image, [`${q.emoji} ${q.name}`], 4.7, 1.25, low ? 90 : 140), 4.7, 1.25, x, h + 2.55, z, yaw);
    colliders.add(x + c * 2.1, z - s * 2.1, 0.35);
    colliders.add(x - c * 2.1, z + s * 2.1, 0.35);
  }

  /* 화석 안내판과 전시대 */
  for (const [id, x, z, yaw, s] of WORLD.sets || []) {
    if (!NOTES[id]) continue;
    const [lines, side, front] = NOTES[id], c = Math.cos(yaw), q = Math.sin(yaw);
    if (id === "skeleton") for (let k = -2; k <= 2; k++) pile.box(x + k * 0.92 * q, heightAt(x, z) + DECK - 0.5, z + k * 0.92 * c, 12.8, 1, 0.9, yaw);
    const px = x + (side * c + front * q) * s, pz = z + (front * c - side * q) * s, h = heightAt(px, pz);
    for (const k of [-1, 1]) logs.log(V(px + c * 1.15 * k, h - 0.4, pz - q * 1.15 * k), V(px + c * 1.15 * k, h + 1.65, pz - q * 1.15 * k), 0.08, 6);
    pile.box(px, h + 1.2, pz, 2.7, 0.82, 0.12, yaw);
    face(board(wood?.image, lines, 2.6, 0.76, low ? 130 : 200), 2.6, 0.76, px, h + 1.2, pz, yaw, 0.07);
    colliders.add(px, pz, 1.0);
  }

  /* 바다 전망대: 바다로 뻗은 나무 다리와 둥근 마당 */
  {
    const D = PIER, yaw = Math.atan2(D.dx, D.dz), at = (a, s) => [D.x + D.dx * a + D.dz * s, D.z + D.dz * a - D.dx * s];
    const step = low ? 1.6 : 0.8;
    for (let a = step / 2; a < D.len - D.end * 0.9; a += step) {
      const [x, z] = at(a, 0);
      pile.box(x, D.y - 0.09, z, D.w * 2, 0.16, step - 0.05, yaw);
    }
    const [ex, ez] = at(D.len, 0);
    for (let k = -D.end + step / 2; k < D.end; k += step) {
      const w = 2 * Math.sqrt(D.end * D.end - k * k), x = ex + D.dx * k, z = ez + D.dz * k;
      pile.box(x, D.y - 0.09, z, w, 0.16, step - 0.05, yaw);
    }
    const post = (x, z) => {
      const g = heightAt(x, z);
      logs.log(V(x, Math.max(g - 0.5, -9), z), V(x, D.y + 1.15, z), 0.16, 6);
    };
    const rail = (p, q) => { for (const h of [0.55, 1.05]) logs.log(V(p[0], D.y + h, p[1]), V(q[0], D.y + h, q[1]), 0.07, 6); };
    for (const s of [-1, 1]) {
      let last = null;
      for (let a = RAIL; a < D.len - D.end * 0.82; a += 4.5) {
        const p = at(a, s * (D.w - 0.05));
        post(...p);
        if (last) rail(last, p); else colliders.add(p[0], p[1], 0.25);
        last = p;
      }
    }
    let last = null;
    for (let k = 0; k <= 22; k++) {
      const a = yaw + Math.PI + 0.42 + (k / 22) * (Math.PI * 2 - 0.84), p = [ex + Math.sin(a) * D.end, ez + Math.cos(a) * D.end];
      post(...p);
      if (last) rail(last, p);
      last = p;
    }
  }
  group.add(pile.mesh(woodMat, shadow), logs.mesh(barkMat, shadow));

  /* 화산 속 용암 */
  const v = WORLD.volcano, top = heightAt(v.x, v.z);
  const lava = new THREE.Mesh(new THREE.CircleGeometry(9.5, 24).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } }, fog: false,
    vertexShader: "varying vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `uniform float uTime; varying vec2 vP;
void main() { vec2 p = vP * 0.55; float t = uTime * 0.25;
  float n = sin(p.x * 1.7 + t) * sin(p.y * 1.9 - t * 0.8) + 0.6 * sin(p.x * 3.9 - p.y * 2.6 + t * 1.7) + 0.4 * sin(p.y * 6.1 + t * 2.0);
  gl_FragColor = vec4(mix(vec3(0.10, 0.02, 0.01), vec3(4.2, 1.05, 0.12), smoothstep(-0.3, 0.9, n)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}` }));
  lava.position.set(v.x, top + 2.2, v.z);
  group.add(lava);
  const sets = await buildSets(group, base, { low, Mat, opt, barkMat }), FAR = low ? 190 : 420;
  return { group, volcano: { x: v.x, z: v.z, top: top + 8 }, update(dt, at) {
    lava.material.uniforms.uTime.value += dt;
    for (const q of sets) q.g.visible = Math.hypot(q.x - at.x, q.z - at.z) < FAR;
  } };
}
