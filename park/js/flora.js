// 나무, 풀, 바위 1만 6천 그루
// 가까운 나무: 줄기 + 가지 사진 여러 장 / 먼 나무: 처음 켤 때 찍어 둔 그림 한 장(언제나 나를 봐요)
import * as THREE from "three";
import { WORLD, GATE, onPierWay, heightAt, land, packed } from "./land.js";
import { loadGLB, loadTexture } from "./glb.js";
import RATIO from "../models/world/leaves.json";

const PI2 = Math.PI * 2;
// 나뭇잎 그림 칸 (nature.py CARDS와 같은 순서, 가로 5칸 x 세로 4칸)
const CELL = Object.fromEntries(["conifer", "redwood", "araucaria", "broadleaf", "ginkgo", "frond", "palm", "cycad", "snowpine", "bush",
  "horsetail", "reed", "shrub", "grass", "drygrass", "twig", "flowers", "fern", "moss", "bark"].map((k, i) => [k, i]));
const PAD = 8 / 512;
const cellUv = (c, u, v) => [((c % 5) + PAD + u * (1 - 2 * PAD)) / 5, (Math.floor(c / 5) + PAD + v * (1 - 2 * PAD)) / 4];

function random(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
const lerp = (a, b, t) => a + (b - a) * t;

/* ---------- 나무 만들기 ---------- */
class Builder {
  constructor(seed) {
    this.pos = []; this.nor = []; this.uv = []; this.ex = []; this.idx = [];
    this.r = random(seed);
  }
  vert(p, n, uv, ao, sway) {
    this.pos.push(p.x, p.y, p.z);
    const l = Math.hypot(n.x, n.y, n.z) || 1;
    this.nor.push(n.x / l, n.y / l, n.z / l);
    this.uv.push(uv[0], uv[1]);
    this.ex.push(ao, sway);
    return this.pos.length / 3 - 1;
  }
  // 가지(잎) 한 장: base에서 dir 쪽으로 len만큼, 끝으로 갈수록 drop만큼 처져요
  card({ base, dir, up, len, width, cell, segs = 1, drop = 0, center, ao0 = 0.6, ao1 = 1, sway = 0.1, taper = 1 }) {
    const side = new THREE.Vector3().crossVectors(dir, up).normalize();
    let last = null;
    const flip = this.r() < 0.5;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const p = base.clone().addScaledVector(dir, len * t);
      p.y -= drop * len * t * t;
      const w = (width / 2) * lerp(1, taper, t);
      const n = p.clone().sub(center).multiply(new THREE.Vector3(1, 0.9, 1)).normalize().addScaledVector(up, 0.25);
      const ao = lerp(ao0, ao1, t), a = p.clone().addScaledVector(side, -w), b = p.clone().addScaledVector(side, w);
      const row = [this.vert(a, n, cellUv(cell, flip ? 1 : 0, 1 - t), ao, sway * t), this.vert(b, n, cellUv(cell, flip ? 0 : 1, 1 - t), ao, sway * t)];
      if (last) this.idx.push(last[0], last[1], row[0], row[0], last[1], row[1]);
      last = row;
    }
  }
  // 줄기: path(t) 자리, rad(t) 굵기. bark: 0 침엽수 1 삼나무 2 야자 3 마른 나무
  // (나무껍질 그림을 반씩 접어 붙이니 sides는 꼭 짝수로. 홀수면 한 면이 줄무늬가 돼요)
  trunk(path, rad, bark, { rows = 5, sides = 6, ao = 0.75, flare = 0 } = {}) {
    for (let i = 0; i < rows; i++) {
      // 껍질 그림을 위아래로 뒤집어 가며 이어 붙여요
      const ring = [0, 1].map((e) => {
        const t = (i + e) / rows, c = path(t), r = rad(t) * (1 + flare * Math.max(0, 1 - t * 9)), out = [];
        for (let k = 0; k <= sides; k++) {
          const a = (k / sides) * PI2, d = new THREE.Vector3(Math.cos(a), 0.1, Math.sin(a));
          const f = k / sides, u = (bark + 0.04 + 0.92 * (f < 0.5 ? f * 2 : 2 - f * 2)) / 4, v = i % 2 ? e : 1 - e;
          out.push(this.vert(c.clone().add(new THREE.Vector3(d.x * r, 0, d.z * r)), d, cellUv(CELL.bark, u, v), ao, 0));
        }
        return out;
      });
      for (let k = 0; k < sides; k++) this.idx.push(ring[0][k], ring[1][k], ring[0][k + 1], ring[0][k + 1], ring[1][k], ring[1][k + 1]);
    }
  }
  geometry() {
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute("aEx", new THREE.Float32BufferAttribute(this.ex, 2));
    g.setIndex(this.idx);
    return g;
  }
}
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);

// 뾰족한 나무 (가문비, 삼나무, 아라우카리아, 눈 덮인 나무)
function needleTree(b, o, low) {
  const r = b.r;
  b.trunk((t) => V(0, o.h * 0.97 * t, 0), (t) => o.r * (1 - t * 0.93), o.bark, { rows: low ? 3 : 6, sides: low ? 6 : 8, flare: 0.5 });
  const rings = low ? Math.round(o.rings * 0.72) : o.rings;
  for (let i = 0; i < rings; i++) {
    const t = i / (rings - 1), y = o.h * lerp(o.from, 0.965, Math.pow(t, 0.94));
    const L = (o.len * Math.pow(1 - t, o.cone) + o.h * 0.032) * (0.86 + 0.28 * r());
    const n = Math.max(3, Math.round(lerp(o.per, 3, t)));
    for (let k = 0; k < n; k++) {
      const az = (k / n) * PI2 + i * 1.7 + r() * 0.5, pitch = lerp(o.pitch[0], o.pitch[1], t) + (r() - 0.5) * 0.16;
      const dir = V(Math.cos(az) * Math.cos(pitch), Math.sin(pitch), Math.sin(az) * Math.cos(pitch));
      const flat = V(-Math.cos(az) * Math.sin(pitch), Math.cos(pitch), -Math.sin(az) * Math.sin(pitch));
      const tilt = (r() - 0.5) * 0.9;
      const base = V(0, y + (r() - 0.5) * 0.4, 0), side = new THREE.Vector3().crossVectors(dir, flat);
      const w = L * Math.min(0.95, o.ratio) * o.wide;
      const common = { base, dir, len: L * (0.9 + 0.2 * r()), cell: o.cell, drop: o.drop, center: V(0, y - L * 0.35, 0), ao0: 0.5, ao1: 1, sway: 0.012 * L };
      b.card({ ...common, up: flat.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(side, Math.sin(tilt)), width: w, segs: low ? 1 : 2 });
      // 옆에서 봐도 비어 보이지 않게 세운 가지
      if (!low || k % 2 === 0) b.card({ ...common, up: side.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(flat, -Math.sin(tilt)), width: w * 0.62, segs: 1 });
    }
  }
  for (const a of [0, 1.05, 2.1]) b.card({ base: V(0, o.h * 0.9, 0), dir: UP, up: V(Math.cos(a), 0, Math.sin(a)), len: o.h * 0.115, width: o.h * 0.06, cell: o.cell, center: V(0, o.h * 0.86, 0), ao0: 0.8 });
}
// 둥근 나무 (목련, 은행나무)
function roundTree(b, o, low) {
  const r = b.r, c = V(0, o.cy, 0);
  b.trunk((t) => V(Math.sin(t * 2.2) * 0.22, o.cy * 1.05 * t, Math.sin(t * 1.4) * 0.16), (t) => o.r * (1 - t * 0.72), o.bark, { rows: 3, sides: low ? 6 : 8, flare: 0.4 });
  for (let i = 0; i < 5; i++) {   // 굵은 가지
    const a = i * 1.257 + r() * 0.5, e = V(Math.cos(a) * o.rx * 0.6, o.cy + o.ry * (r() * 0.7 - 0.1), Math.sin(a) * o.rx * 0.6), s = V(0.05, o.cy * (0.5 + 0.09 * i), 0.05);
    b.trunk((t) => s.clone().lerp(e, t).add(V(0, Math.sin(t * 3.14) * 0.3, 0)), (t) => o.r * 0.42 * (1 - t * 0.75), o.bark, { rows: 1, sides: 4, ao: 0.6 });
  }
  const n = low ? Math.round(o.cards * 0.55) : o.cards, size = low ? o.size * 1.25 : o.size;
  for (let i = 0; i < n; i++) {
    const y = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - y * y), a = i * 2.39996 + r() * 0.3;
    const deep = Math.pow(r(), 1.6), k = 1 - deep * 0.5;
    const cone = lerp(1, o.cone, (y + 1) / 2);
    const p = V(Math.cos(a) * q * o.rx * k * cone, y * o.ry * k * (y < 0 ? 0.72 : 1), Math.sin(a) * q * o.rx * k * cone).add(c);
    const out = p.clone().sub(c).normalize(), dir = out.clone().multiplyScalar(0.7).add(V(r() - 0.5, r() * 0.8 - 0.1, r() - 0.5)).normalize();
    const up = new THREE.Vector3().crossVectors(dir, V(r() - 0.5, r() - 0.5, r() - 0.5)).normalize();
    const s = size * (0.8 + 0.5 * r()), light = lerp(0.42, 1, 1 - deep) * lerp(0.62, 1.06, (y + 1) / 2);
    b.card({ base: p.clone().addScaledVector(dir, -s * 0.5), dir, up, len: s, width: s * Math.min(1.25, o.ratio), cell: o.cell, center: c, ao0: light * 0.8, ao1: light, sway: 0.07 });
  }
}
// 잎이 꼭대기에서 퍼지는 나무 (나무고사리, 야자, 소철)
function crownTree(b, o, low) {
  const r = b.r, lean = o.lean || 0;
  const path = (t) => V(Math.sin(t * 1.3) * lean, o.stem * t, Math.sin(t * 0.8) * lean * 0.5);
  b.trunk(path, (t) => o.r * (1 - t * 0.35), 2, { rows: Math.max(1, Math.round(o.stem / 1.8)), sides: 6, flare: 0.35, ao: 0.8 });
  const top = path(1), n = low ? Math.round(o.leaves * 0.65) : o.leaves;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), az = i * 2.39996 + r() * 0.35, pitch = lerp(o.pitch[1], o.pitch[0], Math.pow(t, 0.8)) + (r() - 0.5) * 0.15;
    const dir = V(Math.cos(az) * Math.cos(pitch), Math.sin(pitch), Math.sin(az) * Math.cos(pitch));
    const up = V(-Math.cos(az) * Math.sin(pitch), Math.cos(pitch), -Math.sin(az) * Math.sin(pitch));
    const side = new THREE.Vector3().crossVectors(dir, up), roll = (r() - 0.5) * 0.7;
    const L = o.len * (0.82 + 0.3 * r());
    b.card({ base: top.clone().add(V(0, 0.05 - t * o.r, 0)), dir, up: up.multiplyScalar(Math.cos(roll)).addScaledVector(side, Math.sin(roll)), len: L, width: L * o.wide, cell: o.cell, segs: low ? 2 : 4, drop: o.drop * (0.8 + 0.5 * r()),
      center: top.clone().add(V(0, -o.len * 0.55, 0)), ao0: 0.5, ao1: lerp(1.05, 0.72, t), sway: 0.05 * L });
  }
}
function deadTree(b, o, low) {
  const r = b.r, path = (t) => V(Math.sin(t * 2.6) * 0.5, o.h * 0.78 * t, Math.sin(t * 1.7) * 0.4);
  b.trunk(path, (t) => 0.3 * (1 - t * 0.8), 3, { rows: 3, sides: 6, flare: 0.6, ao: 0.95 });
  for (let i = 0; i < (low ? 9 : 15); i++) {
    const t = lerp(0.35, 1, i / 14), az = i * 2.4, pitch = lerp(0.35, 1.1, t) + (r() - 0.5) * 0.4;
    const dir = V(Math.cos(az) * Math.cos(pitch), Math.sin(pitch), Math.sin(az) * Math.cos(pitch));
    const up = new THREE.Vector3().crossVectors(dir, V(r() - 0.5, r() - 0.5, r() - 0.5)).normalize(), L = lerp(2.8, 2.1, t) * (0.8 + 0.4 * r());
    b.card({ base: path(Math.min(1, t)), dir, up, len: L, width: L * 0.75, cell: CELL.twig, center: V(0, o.h * 0.4, 0), ao0: 0.9, ao1: 1, sway: 0.02 });
  }
}
// 풀과 덤불: 옆모습 사진을 엇갈려 세우기
function tuft(b, cell, w, h, n, tilt = 0.1, light = 1) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI + 0.3, u = V(Math.cos(a), 0, Math.sin(a));
    const dir = V(u.x * tilt, 1, u.z * tilt).normalize();
    b.card({ base: V(u.x * -tilt * h * 0.3, -h * 0.04, u.z * -tilt * h * 0.3), dir, up: u, len: h, width: w, cell, center: V(0, -h * 0.9, 0), ao0: 0.45 * light, ao1: 1.05 * light, sway: 0.1 * h });
  }
}

// 덤불: 잎 뭉치 사진을 둥글게 겹쳐요
function bushy(b, o, low) {
  const r = b.r, c = V(0, o.cy, 0), n = low ? Math.round(o.cards * 0.5) : o.cards, size = o.size * (low ? 1.3 : 1);
  for (let i = 0; i < n; i++) {
    const y = 1 - (1.5 * (i + 0.5)) / n, q = Math.sqrt(Math.max(0.05, 1 - y * y)), a = i * 2.39996 + r() * 0.4, k = 0.45 + 0.4 * r();
    const p = V(Math.cos(a) * q * o.rx * k, y * o.ry * k, Math.sin(a) * q * o.rx * k).add(c), out = p.clone().sub(c).normalize();
    const dir = V(out.x * 0.7, 0.8 + 0.4 * r(), out.z * 0.7).normalize(), up = new THREE.Vector3().crossVectors(dir, V(-Math.sin(a) + r() - 0.5, r() * 0.4, Math.cos(a) + r() - 0.5)).normalize();
    const s = size * (0.8 + 0.4 * r()), light = lerp(0.55, 1, (y + 0.5) / 1.5);
    b.card({ base: p.addScaledVector(dir, -s * 0.5), dir, up, len: s, width: s * o.ratio, cell: o.cell, center: V(0, o.cy - o.ry * 0.6, 0), ao0: light * 0.55, ao1: light, sway: 0.05 });
  }
}

const R = (k, d = 0.7) => RATIO[k] || d;
const TREES = {
  conifer: (b, l) => needleTree(b, { h: 22, r: 0.42, bark: 0, from: 0.1, rings: 17, per: 6, len: 4.6, cone: 0.9, pitch: [-0.22, 0.5], drop: 0.14, wide: 0.95, ratio: R("conifer"), cell: CELL.conifer }, l),
  redwood: (b, l) => needleTree(b, { h: 30, r: 0.95, bark: 1, from: 0.3, rings: 17, per: 6, len: 4.4, cone: 0.7, pitch: [-0.35, 0.45], drop: 0.2, wide: 1.0, ratio: R("redwood"), cell: CELL.redwood }, l),
  araucaria: (b, l) => needleTree(b, { h: 22, r: 0.5, bark: 0, from: 0.45, rings: 10, per: 7, len: 5.6, cone: 0.42, pitch: [-0.1, 0.62], drop: -0.1, wide: 0.72, ratio: R("araucaria"), cell: CELL.araucaria }, l),
  broadleaf: (b, l) => roundTree(b, { cy: 7.4, rx: 5.0, ry: 4.1, r: 0.42, bark: 0, cards: 120, size: 2.9, cone: 0.9, ratio: R("broadleaf", 1), cell: CELL.broadleaf }, l),
  ginkgo: (b, l) => roundTree(b, { cy: 7.8, rx: 3.9, ry: 5.0, r: 0.36, bark: 0, cards: 110, size: 2.6, cone: 0.55, ratio: R("ginkgo", 1), cell: CELL.ginkgo }, l),
  treefern: (b, l) => crownTree(b, { stem: 3.7, r: 0.17, lean: 0.35, leaves: 20, len: 2.9, wide: Math.min(0.5, R("frond", 0.4)), pitch: [-0.25, 1.05], drop: 0.42, cell: CELL.frond }, l),
  palm: (b, l) => crownTree(b, { stem: 7.4, r: 0.2, lean: 0.9, leaves: 24, len: 3.6, wide: Math.min(0.55, R("palm", 0.4)), pitch: [-0.55, 1.15], drop: 0.36, cell: CELL.palm }, l),
  cycad: (b, l) => crownTree(b, { stem: 0.75, r: 0.26, leaves: 26, len: 1.85, wide: Math.min(0.42, R("cycad", 0.34)), pitch: [0.05, 1.2], drop: 0.3, cell: CELL.cycad }, l),
  snowpine: (b, l) => needleTree(b, { h: 17, r: 0.36, bark: 0, from: 0.07, rings: 14, per: 6, len: 4.0, cone: 0.95, pitch: [-0.3, 0.45], drop: 0.2, wide: 1.0, ratio: R("snowpine"), cell: CELL.snowpine }, l),
  dead: (b, l) => deadTree(b, { h: 9 }, l),
};
const SMALL = {
  bush: (b, l) => bushy(b, { cy: 0.62, rx: 1.15, ry: 0.85, cards: 15, size: 1.15, ratio: R("bush", 1.2), cell: CELL.bush }, l),
  fern: (b, l) => tuft(b, CELL.fern, 1.9, 1.2, l ? 2 : 3, 0.28, 0.82),
  horsetail: (b, l) => tuft(b, CELL.horsetail, 1.15, 1.6, 2, 0.05, 0.66),
  shrub: (b, l) => tuft(b, CELL.shrub, 1.6, 1.1, l ? 2 : 3, 0.14),
  reed: (b, l) => tuft(b, CELL.reed, 1.5, 2.0, l ? 2 : 3, 0.12, 0.85),
};
const ROCKS = ["log", "boulder", "redrock", "mossrock"];
const TREE_IDS = Object.keys(TREES);

/* ---------- 그리는 방법 ---------- */
const INSTANCE = `
attribute vec4 iA; // x, y, z, 크기
attribute vec4 iB; // cos, sin, 밝기, 종류
attribute vec2 aEx;
uniform float uTime;
varying vec2 vLeaf;
varying vec2 vShade;
varying float vFade;
uniform vec2 uFade;
vec3 place(vec3 p, float sway) {
  p *= iA.w;
  p = vec3(p.x * iB.x + p.z * iB.y, p.y, p.z * iB.x - p.x * iB.y) + iA.xyz;
  float w = sin(uTime * 1.25 + iA.x * 0.31 + iA.z * 0.23) + 0.45 * sin(uTime * 3.1 + p.x * 0.9 + p.y * 1.3);
  p.xz += vec2(0.8, 0.5) * w * sway * iA.w;
  return p;
}
`;
// 점점 사라지게 하는 점무늬
const DITHER = `
float dither(vec2 p) { return fract(52.9829189 * fract(dot(floor(p), vec2(0.06711056, 0.00583715)))); }
`;
// 카메라와 차 사이를 가리는 잎과 바위는 걷어 내서, 숲속에서도 내 차가 늘 보여요
const uCar = { value: new THREE.Vector4(0, -999, 0, 0) }; // 차의 자리, 켜기(1)/끄기(0)
const IN_WAY = `
uniform vec4 uCar;
float inWay(vec3 p) {
  vec3 a = uCar.xyz - cameraPosition, q = p - cameraPosition;
  float t = clamp(dot(q, a) / max(dot(a, a), 0.01), 0.0, 1.0);
  return uCar.w * (1.0 - smoothstep(mix(0.9, 2.6, t), mix(2.6, 5.4, t), distance(q, a * t))) * (1.0 - smoothstep(0.84, 0.97, t));
}
`;
const leafAlpha = (size) => `
  vec4 leaf = texture2D(tLeaf, vLeaf);
  {
    vec2 q = vLeaf * ${size};
    vec2 qx = dFdx(q), qy = dFdy(q);
    float lod = max(0.0, 0.5 * log2(max(dot(qx, qx), dot(qy, qy))));
    leaf.a *= 1.0 + lod * 0.28; // 멀어질수록 잎이 성글어지지 않게
  }
`;
const TO_LINEAR = "leaf.rgb = leaf.rgb * (leaf.rgb * (leaf.rgb * 0.305306011 + 0.682171111) + 0.012522878);";

// 잎은 얇아서 햇빛이 비쳐 들어요: 그늘진 쪽도 새까맣지 않고 잎 색으로 은은하게 밝아요
const GLOW = (k) => `#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
{
  float facing = dot(normal, directionalLights[0].direction);
  reflectedLight.directDiffuse += BRDF_Lambert(diffuseColor.rgb * vec3(1.0, 1.06, 0.8)) * directionalLights[0].color * (0.17 + 0.13 * facing) * ${k.toFixed(2)};
}
#endif`;
function leafMaterial(uniforms, { low, size, glow = 1 }) {
  const m = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
  m.alphaToCoverage = !low;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", `#include <common>\n${INSTANCE}${IN_WAY}`)
      .replace("#include <beginnormal_vertex>", "vec3 objectNormal = vec3(normal.x * iB.x + normal.z * iB.y, normal.y, normal.z * iB.x - normal.x * iB.y);")
      .replace("#include <begin_vertex>", `vec3 transformed = place(position, aEx.y);
vLeaf = uv;
vShade = vec2(aEx.x * iB.z, clamp(aEx.y * 6.0, 0.0, 1.0));
vFade = max(smoothstep(uFade.x, uFade.y, distance(cameraPosition.xz, iA.xz)), max(1.0 - smoothstep(2.5, 7.5, distance(cameraPosition, transformed)), inWay(transformed)));`);
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", `#include <common>\nuniform sampler2D tLeaf;\nvarying vec2 vLeaf;\nvarying vec2 vShade;\nvarying float vFade;\n${DITHER}`)
      .replace("#include <map_fragment>", `${leafAlpha(size)}
if (vFade > 0.0 && dither(gl_FragCoord.xy) < vFade) discard; // 멀어지거나 카메라에 너무 가까우면 점점 사라져요
${low ? "if (leaf.a < 0.42) discard; float cover = 1.0;" : "float cover = clamp((leaf.a - 0.42) / max(fwidth(leaf.a), 0.001) + 0.5, 0.0, 1.0); if (cover < 0.02) discard;"}
${TO_LINEAR}
diffuseColor = vec4(leaf.rgb * vShade.x, cover);`)
      .replace("#include <normal_fragment_begin>", "vec3 normal = normalize(vNormal);\nvec3 nonPerturbedNormal = normal;")
      .replace("#include <lights_fragment_end>", GLOW(glow));
  };
  return m;
}
function leafDepth(uniforms, { size }) {
  const m = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide });
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", `#include <common>\n${INSTANCE}`)
      .replace("#include <begin_vertex>", "vec3 transformed = place(position, aEx.y);\nvLeaf = uv;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nuniform sampler2D tLeaf;\nvarying vec2 vLeaf;")
      .replace("#include <map_fragment>", `${leafAlpha(size)}\nif (leaf.a < 0.42) discard;`);
  };
  return m;
}
const BLEND = 4; // 진짜 나무가 먼 나무 그림으로 바뀌는 폭(m). 넓으면 점점이로 보이는 나무가 많아져요
// 먼 나무 그림
function farMaterial(uniforms) {
  const m = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", `#include <common>
attribute vec4 iA, iB;
uniform vec4 uKind[${TREE_IDS.length}]; // 반너비, 높이, 켜지는 거리, 바닥
uniform float uTime;
varying vec2 vLeaf;
varying float vShade, vFade;`)
      .replace("#include <beginnormal_vertex>", `vec3 toCam = vec3(cameraPosition.x - iA.x, 0.0, cameraPosition.z - iA.z);
float camD = length(toCam);
toCam /= max(camD, 0.001);
vec3 right = vec3(toCam.z, 0.0, -toCam.x);
vec3 objectNormal = normalize(toCam * 0.55 + right * position.x * 0.95 + vec3(0.0, position.y * 1.1 - 0.05, 0.0));`)
      .replace("#include <begin_vertex>", `int kind = int(iB.w + 0.5);
vec4 K = uKind[kind];
vec3 transformed = iA.xyz + right * position.x * K.x * iA.w + vec3(0.0, (K.w + position.y * K.y) * iA.w, 0.0);
transformed.xz += vec2(0.8, 0.5) * sin(uTime * 1.25 + iA.x * 0.31 + iA.z * 0.23) * 0.05 * position.y * iA.w;
float turn = atan(toCam.x, toCam.z) - atan(iB.y, iB.x);
float view = mod(floor(turn / 1.5707963 + 0.5) + 8.0, 4.0);
vLeaf = vec2((view + 0.5 + position.x * 0.5) / 4.0, (float(kind) + position.y) / ${TREE_IDS.length.toFixed(1)});
vShade = iB.z;
vFade = smoothstep(K.z - ${BLEND.toFixed(1)}, K.z, camD);`);
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", `#include <common>\nuniform sampler2D tFar;\nvarying vec2 vLeaf;\nvarying float vShade, vFade;\n${DITHER}`)
      .replace("#include <map_fragment>", `vec4 leaf = texture2D(tFar, vLeaf);
if (leaf.a < 0.36 || dither(gl_FragCoord.xy) >= vFade) discard;
leaf.rgb /= max(leaf.a, 0.05);
diffuseColor = vec4(leaf.rgb * leaf.rgb * vShade, 1.0);`)
      .replace("#include <normal_fragment_begin>", "vec3 normal = normalize(vNormal);\nvec3 nonPerturbedNormal = normal;")
      .replace("#include <lights_fragment_end>", GLOW(1));
  };
  return m;
}
function rockMaterial(map, uniforms, lift) { // lift: 그늘진 쪽을 밝혀 주는 세기
  const m = new THREE.MeshLambertMaterial({ map });
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nattribute vec4 iA, iB;\nvarying float vShade;\nvarying vec3 vAt;")
      .replace("#include <beginnormal_vertex>", "vec3 objectNormal = vec3(normal.x * iB.x + normal.z * iB.y, normal.y, normal.z * iB.x - normal.x * iB.y);")
      .replace("#include <begin_vertex>", `vec3 q = position * iA.w;
vec3 transformed = vec3(q.x * iB.x + q.z * iB.y, q.y, q.z * iB.x - q.x * iB.y) + iA.xyz;
vAt = transformed;
vShade = iB.z * mix(0.42, 1.0, smoothstep(iB.w - 0.03, iB.w + 0.4, position.y)); // 땅에 닿는 곳은 어둡게 (iB.w = 땅에 묻힌 높이)`);
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>\nvarying float vShade;\nvarying vec3 vAt;\n${DITHER}${IN_WAY}`)
      .replace("#include <map_fragment>", "#include <map_fragment>\nif (uCar.w > 0.0 && dither(gl_FragCoord.xy) < inWay(vAt)) discard;\ndiffuseColor.rgb *= vShade;")
      .replace("#include <emissivemap_fragment>", `totalEmissiveRadiance += diffuseColor.rgb * ${lift.toFixed(2)};`);
  };
  return m;
}
function rockDepth() {
  const m = new THREE.MeshDepthMaterial();
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 iA, iB;")
      .replace("#include <begin_vertex>", "vec3 q = position * iA.w;\nvec3 transformed = vec3(q.x * iB.x + q.z * iB.y, q.y, q.z * iB.x - q.x * iB.y) + iA.xyz;");
  };
  return m;
}

/* ---------- 한 무더기 (같은 모양을 한 번에) ---------- */
class Batch {
  constructor(geo, mat, max) {
    this.geo = geo;
    this.data = new Float32Array(max * 8);
    this.buf = new THREE.InstancedInterleavedBuffer(this.data, 8);
    this.buf.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute("iA", new THREE.InterleavedBufferAttribute(this.buf, 4, 0));
    geo.setAttribute("iB", new THREE.InterleavedBufferAttribute(this.buf, 4, 4));
    geo.instanceCount = 0;
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.frustumCulled = false;
    this.mesh.matrixAutoUpdate = false;
    this.max = max;
    this.n = this.near = 0;
    // 그림자는 가까운 것만 그려요: 가까운 것을 앞쪽에 모아 두고, 그림자를 그릴 때는 그만큼만 써요
    this.mesh.onBeforeShadow = () => { geo.instanceCount = this.casting; };
    this.mesh.onAfterShadow = () => { geo.instanceCount = this.drawn; };
  }
  push(a, i, near = true) {
    if (this.n >= this.max) return;
    const d = this.data;
    let o = this.n++ * 8;
    if (near) {
      const f = this.near++ * 8;
      if (f !== o) d.copyWithin(o, f, f + 8);
      o = f;
    }
    for (let k = 0; k < 8; k++) d[o + k] = a[i + k];
  }
  flush() {
    this.geo.instanceCount = this.drawn = this.n;
    this.casting = this.near;
    this.mesh.visible = this.n > 0;
    if (this.n) {
      this.buf.clearUpdateRanges();
      this.buf.addUpdateRange(0, this.n * 8);
      this.buf.needsUpdate = true;
    }
    this.n = this.near = 0;
  }
}

/* ---------- 부딪히는 것 ---------- */
export const colliders = {
  grid: new Map(),
  size: 8,
  add(x, z, r) {
    const k = Math.floor(x / this.size) * 4096 + Math.floor(z / this.size);
    if (!this.grid.has(k)) this.grid.set(k, []);
    this.grid.get(k).push({ x, z, r });
  },
  near(x, z, out = []) {
    const i = Math.floor(x / this.size), j = Math.floor(z / this.size);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
      const l = this.grid.get((i + a) * 4096 + j + b);
      if (l) for (const c of l) out.push(c);
    }
    return out;
  },
};

// 바위는 길쭉해서 부딪히는 원이 둘이에요: [반지름, 가운데에서 앞뒤로 떨어진 거리] (크기 1일 때 m)
const ROUND = { redrock: [1.5, 0.55], boulder: [1.15, 0.45], mossrock: [1.1, 0.35] };

/* ---------- 바위 놓기: 비탈에서도 뜨지 않게 둘레의 가장 낮은 땅에 맞춰 박아요 ---------- */
function settle(K, x, z, s, rot) {
  const y = heightAt(x, z);
  if (K.id === "log") {
    // 통나무는 비탈을 가로질러 눕혀요 (모델의 긴 쪽은 z)
    const gx = heightAt(x + 1, z) - heightAt(x - 1, z), gz = heightAt(x, z + 1) - heightAt(x, z - 1), g = Math.hypot(gx, gz);
    if (g > 0.12) rot = Math.atan2(-gz, gx);
    const dx = Math.sin(rot) * 0.8 * s, dz = Math.cos(rot) * 0.8 * s, ex = Math.cos(rot) * 0.3 * s, ez = -Math.sin(rot) * 0.3 * s;
    const low = Math.min(y, heightAt(x + dx, z + dz), heightAt(x - dx, z - dz), heightAt(x + ex, z + ez), heightAt(x - ex, z - ez));
    return [Math.max(low, y - 0.4 * s) - 0.04 * s, rot, 0.04];
  }
  const r = K.high * 0.62 * s;
  let low = y;
  for (let i = 0; i < 6; i++) low = Math.min(low, heightAt(x + Math.cos(i * 1.047) * r, z + Math.sin(i * 1.047) * r));
  // 비탈이 급할수록 더 깊이 박아요
  const steep = Math.min(1, Math.hypot(heightAt(x + 1, z) - heightAt(x - 1, z), heightAt(x, z + 1) - heightAt(x, z - 1)) / 2);
  const sink = (0.13 + 0.26 * steep) * K.high;
  return [Math.max(low, y - K.high * 0.6 * s) - sink * s, rot, sink];
}

/* ---------- 모두 심기 ---------- */
// 입구 문의 기둥 자리와, 출발하는 곳에서 문까지는 비워 둬요
function byGate(x, z, r) {
  const dx = x - GATE.x, dz = z - GATE.z, c = Math.cos(GATE.yaw), q = Math.sin(GATE.yaw);
  const side = Math.abs(dx * c - dz * q), f = dx * q + dz * c;
  if (Math.abs(f) > 40 || side > 30) return false;
  return Math.hypot(side - GATE.half - 0.8, f) < r + 0.8 || (r > 3 && side < 6 && f > -12 && f < GATE.start + 4);
}

export async function buildFlora(renderer, scene, base, { low, tier }) {
  const tag = low ? "_lo" : "";
  const [plants, atlas] = await Promise.all([
    fetch(`${base}/plants.bin`).then((r) => { if (!r.ok) throw new Error("plants.bin"); return r.arrayBuffer(); }),
    packed(`${base}/leaves${tag}.webp`, `${base}/leaves_a${tag}.webp`),
  ]);
  const tLeaf = new THREE.DataTexture(atlas.data, atlas.width, atlas.height, THREE.RGBAFormat);
  tLeaf.magFilter = THREE.LinearFilter;
  tLeaf.minFilter = THREE.LinearMipmapLinearFilter;
  tLeaf.generateMipmaps = true;
  tLeaf.anisotropy = low ? 1 : 4;
  tLeaf.needsUpdate = true;
  const size = `vec2(${atlas.width.toFixed(1)}, ${atlas.height.toFixed(1)})`;
  const group = new THREE.Group();
  group.name = "flora";
  scene.add(group);

  // 거리: 가까운 나무 → 그림 나무로 바뀌는 곳, 풀이 사라지는 곳
  const NEAR = low ? 46 : 118, SMALL_FAR = low ? 48 : 105, ROCK_NEAR = low ? 30 : tier === "mid" ? 42 : 75, ROCK_FAR = low ? 130 : 300;
  const SHADE = tier === "mid" ? 78 : 100; // 이보다 멀면 그림자를 안 그려요 (그림자 상자는 main.js의 BOX)
  const uTime = { value: 0 };
  const uni = (a, b) => ({ tLeaf: { value: tLeaf }, uTime, uCar, uFade: { value: new THREE.Vector2(a, b) } });
  const kinds = WORLD.kinds.map((k, i) => ({ ...k, i }));
  const shadows = !low;

  /* 자료 읽기: 64m 칸마다 묶어 두기 */
  const CH = 64, chunks = new Map(), dv = new DataView(plants), n = plants.byteLength / 8;
  const shade = random(3);
  for (let i = 0; i < n; i++) {
    const o = i * 8;
    const x = dv.getUint16(o, true) / 60 - 512, z = dv.getUint16(o + 2, true) / 60 - 512;
    const s = dv.getUint8(o + 4) / 80, k = dv.getUint8(o + 6);
    let rot = (dv.getUint8(o + 5) / 256) * PI2;
    const K = kinds[k], key = Math.floor(x / CH) * 100 + Math.floor(z / CH);
    if (byGate(x, z, K.hit ? 4.2 : 1.6) || onPierWay(x, z, K.hit ? 2.4 : 0.2)) continue;
    if (!chunks.has(key)) chunks.set(key, { box: new THREE.Box3(), list: kinds.map(() => []) });
    const c = chunks.get(key), y = heightAt(x, z);
    let at = y - 0.06 * s;
    let last = Math.max(0, TREE_IDS.indexOf(K.id));
    if (ROCKS.includes(K.id)) [at, rot, last] = settle(K, x, z, s, rot);
    c.list[k].push(x, at, z, s, Math.cos(rot), Math.sin(rot), 0.82 + 0.34 * shade(), last);
    c.box.expandByPoint(V(x - 3, y - 1, z - 3));
    c.box.expandByPoint(V(x + 3, y + K.high * s, z + 3));
    const two = ROUND[K.id];
    if (two) for (const g of [-1, 1]) colliders.add(x + g * Math.sin(rot) * two[1] * s, z + g * Math.cos(rot) * two[1] * s, two[0] * s);
    else if (K.hit) colliders.add(x, z, K.hit * s);
  }
  const count = kinds.map((k) => { let m = 0; for (const c of chunks.values()) m += c.list[k.i].length / 8; return m; });
  for (const c of chunks.values()) c.list = c.list.map((l) => (l.length ? new Float32Array(l) : null));

  /* 나무와 풀 */
  const near = kinds.map(() => null), far2 = kinds.map(() => null);
  const treeMat = leafMaterial(uni(NEAR - BLEND, NEAR), { low, size });
  const smallMat = leafMaterial(uni(SMALL_FAR * 0.75, SMALL_FAR), { low, size, glow: 0.3 });
  const depth = shadows ? leafDepth(uni(0, 1), { size }) : null;
  kinds.forEach((k) => {
    const make = TREES[k.id] || SMALL[k.id];
    if (!make) return;
    const b = new Builder(11 + k.i * 7);
    make(b, low);
    const bt = new Batch(b.geometry(), TREES[k.id] ? treeMat : smallMat, Math.min(count[k.i], TREES[k.id] ? 700 : 2600));
    bt.mesh.castShadow = shadows;
    bt.mesh.receiveShadow = shadows;
    if (depth) bt.mesh.customDepthMaterial = depth;
    bt.mesh.name = k.id;
    group.add(bt.mesh);
    near[k.i] = bt;
  });

  /* 먼 나무 그림 찍기: 나무마다 네 방향 */
  const V4 = [], S = low ? 192 : 256;
  const rt = new THREE.WebGLRenderTarget(S * 4, S * TREE_IDS.length, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true });
  {
    const shot = new THREE.ShaderMaterial({
      side: THREE.DoubleSide, uniforms: { tLeaf: { value: tLeaf }, uRot: { value: 0 } },
      vertexShader: `attribute vec2 aEx; uniform float uRot; varying vec2 vLeaf; varying float vAo;
void main() { vLeaf = uv; vAo = aEx.x; float c = cos(uRot), s = sin(uRot);
  gl_Position = projectionMatrix * viewMatrix * vec4(position.x * c - position.z * s, position.y, position.z * c + position.x * s, 1.0); }`,
      fragmentShader: `uniform sampler2D tLeaf; varying vec2 vLeaf; varying float vAo;
void main() { vec4 leaf = texture2D(tLeaf, vLeaf); if (leaf.a < 0.4) discard; ${TO_LINEAR}
  gl_FragColor = vec4(sqrt(clamp(leaf.rgb * vAo, 0.0, 1.0)), 1.0); }`,
    });
    const s2 = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, 0, 0.1, 200), old = new THREE.Color();
    cam.position.set(0, 0, 80);
    renderer.getClearColor(old);
    const oldA = renderer.getClearAlpha(), auto = renderer.autoClear;
    renderer.setRenderTarget(rt);
    renderer.setClearColor(0x000000, 0);
    renderer.clear();
    renderer.autoClear = false;
    TREE_IDS.forEach((id, row) => {
      const g = near[kinds.findIndex((k) => k.id === id)].geo;
      g.computeBoundingBox();
      const bb = g.boundingBox, w = Math.max(-bb.min.x, bb.max.x, -bb.min.z, bb.max.z) * 1.02, tall = bb.max.y - Math.min(0, bb.min.y), h = bb.max.y + tall * 0.035, y0 = Math.min(0, bb.min.y) - tall * 0.03; // 위아래를 조금 비워야 옆 칸이 비치지 않아요
      V4.push(new THREE.Vector4(w, h - y0, NEAR, y0));
      Object.assign(cam, { left: -w, right: w, top: h, bottom: y0 });
      cam.updateProjectionMatrix();
      const one = new THREE.BufferGeometry();
      for (const a of ["position", "uv", "aEx"]) one.setAttribute(a, g.attributes[a]);
      one.setIndex(g.index);
      const m = new THREE.Mesh(one, shot);
      m.frustumCulled = false;
      s2.add(m);
      for (let v = 0; v < 4; v++) {
        shot.uniforms.uRot.value = (v * Math.PI) / 2;
        rt.viewport.set(v * S, row * S, S, S);
        rt.scissor.set(v * S, row * S, S, S);
        rt.scissorTest = true;
        renderer.setRenderTarget(rt);
        renderer.render(s2, cam);
      }
      s2.remove(m);
    });
    rt.scissorTest = false;
    rt.viewport.set(0, 0, S * 4, S * TREE_IDS.length);
    renderer.setRenderTarget(null);
    renderer.setClearColor(old, oldA);
    renderer.autoClear = auto;
    shot.dispose();
  }
  const quad = new THREE.InstancedBufferGeometry();
  quad.setAttribute("position", new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, -1, 1, 0, 1, 1, 0], 3));
  quad.setAttribute("normal", new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], 3));
  quad.setIndex([0, 1, 2, 2, 1, 3]);
  const far = new Batch(quad, farMaterial({ tFar: { value: rt.texture }, uKind: { value: V4 }, uTime }), 4200);
  far.mesh.name = "far-trees";
  group.add(far.mesh);

  /* 바위와 통나무 */
  const rd = shadows ? rockDepth() : null;
  await Promise.all(ROCKS.map(async (id) => {
    const k = kinds.find((q) => q.id === id);
    try {
      const [hi, lo, map, mapLo] = await Promise.all([low ? null : loadGLB(`${base}/${id}.glb`), loadGLB(`${base}/${id}_lo.glb`), low ? null : loadTexture(`${base}/${id}.webp`), loadTexture(`${base}/${id}_lo.webp`)]);
      const put = (glb, tex, max) => {
        const src = glb.geos[0].clone(), g = new THREE.InstancedBufferGeometry();
        // 정수 좌표를 원래 크기로
        const p = src.attributes.position, out = new Float32Array(p.count * 3), v = new THREE.Vector3();
        for (let i = 0; i < p.count; i++) v.fromBufferAttribute(p, i).applyMatrix4(glb.matrix).toArray(out, i * 3);
        g.setAttribute("position", new THREE.BufferAttribute(out, 3));
        g.setAttribute("normal", src.attributes.normal);
        g.setAttribute("uv", src.attributes.uv);
        g.setIndex(src.index);
        const mat = rockMaterial(tex, { uCar }, low ? 0.14 : 0.05);
        if (id === "redrock") mat.color.setRGB(1.6, 1.42, 0.8); // 협곡의 주황빛에 맞춰요
        const bt = new Batch(g, mat, max);
        bt.mesh.castShadow = bt.mesh.receiveShadow = shadows;
        if (rd) bt.mesh.customDepthMaterial = rd;
        bt.mesh.name = id;
        group.add(bt.mesh);
        return bt;
      };
      if (hi) near[k.i] = put(hi, map, Math.min(400, count[k.i]));
      far2[k.i] = put(lo, mapLo, count[k.i]);
      if (!hi) near[k.i] = far2[k.i];
    } catch (e) {
      console.warn(`${id}: 바위 모델이 없어요`, e.message);
    }
  }));

  /* 풀밭: 카메라를 따라다니는 풀 (종류와 양은 땅 재질을 따라가요) */
  const grass = buildGrass({ tLeaf, uTime, low, mid: tier === "mid", size });
  group.add(grass.mesh);

  /* 보이는 것만 골라 담기 */
  const fr = new THREE.Frustum(), pm = new THREE.Matrix4(), lastP = V(1e9, 0, 0), lastQ = new THREE.Quaternion();
  const all = [...new Set([...near, ...far2, far].filter(Boolean))];
  const kindOf = kinds.map((k) => (TREES[k.id] ? 0 : SMALL[k.id] ? 1 : 2));
  const state = { density: 1 };
  function update(camera, dt, farthest, car) {
    uTime.value += dt;
    if (car) uCar.value.set(car.x, car.y + 1.4, car.z, 1); else uCar.value.w = 0;
    grass.update(camera);
    if (lastP.distanceToSquared(camera.position) < 0.35 && Math.abs(lastQ.dot(camera.quaternion)) > 0.99996) return;
    lastP.copy(camera.position);
    lastQ.copy(camera.quaternion);
    fr.setFromProjectionMatrix(pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    const cx = camera.position.x, cz = camera.position.z, S2 = SMALL_FAR * state.density, N1 = NEAR - 9;
    for (const c of chunks.values()) {
      const d0 = c.box.distanceToPoint(camera.position);
      if (d0 > farthest) continue;
      const seen = fr.intersectsBox(c.box);
      if (!seen && (!shadows || d0 > 60)) continue; // 화면 밖이라도 가까우면 그림자는 필요해요
      c.list.forEach((l, k) => {
        if (!l) return;
        const type = kindOf[k], a = near[k];
        if (type === 1 && d0 > S2) return;
        if (type === 2 && d0 > ROCK_FAR) return;
        for (let i = 0; i < l.length; i += 8) {
          const dx = l[i] - cx, dz = l[i + 2] - cz, d = Math.sqrt(dx * dx + dz * dz);
          if (type === 0) {
            if (d < NEAR) a.push(l, i, d < SHADE);
            if (d > N1) far.push(l, i);
          } else if (type === 1) {
            if (d < S2) a.push(l, i, d < SHADE);
          } else if (a) {
            // 작은 바위일수록 일찍 간단한 모델로 바꾸고, 점처럼 작아지면 안 그려요
            const f = Math.max(0.3, Math.min(1, (kinds[k].high * l[i + 3]) / 2.6));
            if (d < ROCK_FAR * f) (d < ROCK_NEAR * f ? a : far2[k]).push(l, i, d < SHADE);
          }
        }
      });
    }
    for (const b of all) b.flush();
  }
  return { group, update, near: NEAR, setDensity(v) { state.density = v; smallMat.userData.k = v; lastP.x = 1e9; grass.setDensity(v); } };
}

/* ---------- 풀밭 ---------- */
function buildGrass({ tLeaf, uTime, low, mid, size }) {
  const side = low ? 52 : mid ? 120 : 180, gap = low ? 0.8 : mid ? 0.66 : 0.54, L = side * gap;
  const b = new Builder(5);
  // u는 0~1 그대로 두고 칸은 셰이더에서 골라요. 바깥으로 기울여 세워야 위에서 봐도 땅을 덮어요
  const planes = low ? 1 : mid ? 2 : 3;
  for (let i = 0; i < planes; i++) {
    const a = (i / planes) * PI2 * (planes === 2 ? 0.75 : 1) + 0.4, c = Math.cos(a), s = Math.sin(a), o = b.pos.length / 3;
    [[-0.5, 0], [0.5, 0], [-0.5, 1], [0.5, 1]].forEach(([x, y]) => {
      const k = 0.05 + y * 0.3;
      if (low) b.pos.push(x, y, -k); // 언제나 나를 보는 한 장
      else b.pos.push(x * c - k * s, y, x * s + k * c);
      b.nor.push(0, 1, 0); b.uv.push(x + 0.5, 1 - y); b.ex.push(1, y);
    });
    b.idx.push(o, o + 1, o + 2, o + 2, o + 1, o + 3);
  }
  const g = b.geometry();
  const rnd = random(77), cells = new Float32Array(side * side * 4);
  const order = [...Array(side * side).keys()];
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; } // 섞어 두면 앞에서부터 덜 그려도 고르게 성글어져요
  order.forEach((k, i) => cells.set([(k % side) * gap + rnd() * gap, Math.floor(k / side) * gap + rnd() * gap, rnd(), rnd()], i * 4));
  g.setAttribute("iC", new THREE.InstancedBufferAttribute(cells, 4));
  g.instanceCount = side * side;
  const m = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
  m.alphaToCoverage = !low;
  const n = WORLD.n;
  const uniforms = { tLeaf: { value: tLeaf }, uTime, tHeight: land.uniforms.tHeight, tSplat0: land.uniforms.tSplat0, tSplat2: land.uniforms.tSplat2, tTint: land.uniforms.tTint, tNorm: land.uniforms.tNorm, uMid: { value: new THREE.Vector2() } };
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", `#include <common>
attribute vec4 iC;
attribute vec2 aEx;
uniform highp sampler2D tHeight;
uniform sampler2D tSplat0, tSplat2, tTint, tNorm;
uniform vec2 uMid;
uniform float uTime;
varying vec2 vLeaf;
varying vec3 vTint;
float hAt(vec2 p) {
  vec2 q = (p + ${(WORLD.size / 2).toFixed(1)}) / ${(WORLD.size / (n - 1)).toFixed(1)}, f = fract(q);
  ivec2 i = ivec2(floor(q));
  float a = texelFetch(tHeight, i, 0).r, b = texelFetch(tHeight, i + ivec2(1, 0), 0).r, c = texelFetch(tHeight, i + ivec2(0, 1), 0).r, d = texelFetch(tHeight, i + ivec2(1, 1), 0).r;
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}`)
      .replace("#include <beginnormal_vertex>", `vec2 at = iC.xy + floor((uMid - iC.xy) / ${L.toFixed(3)} + 0.5) * ${L.toFixed(3)};
vec2 g01 = at / ${WORLD.size.toFixed(1)} + 0.5;
vec3 objectNormal = normalize(textureLod(tNorm, g01, 0.0).xyz * 2.0 - 1.0);`)
      .replace("#include <begin_vertex>", `float meadow = textureLod(tSplat0, g01, 0.0).r, dry = textureLod(tSplat2, g01, 0.0).g;
float want = smoothstep(0.1, 0.6, max(meadow, dry));
float keep = step(iC.z * 0.92 + 0.06, want) * smoothstep(${(L * 0.5).toFixed(2)}, ${(L * 0.36).toFixed(2)}, distance(at, uMid));
float hh = hAt(at);
keep *= step(0.25, hh);
float high = mix(0.26, 0.62, iC.w * iC.w) * mix(0.7, 1.1, want) * keep;
${low ? "vec2 look = normalize(cameraPosition.xz - at); float ca = look.y, sa = -look.x;" : "float ca = cos(iC.z * 40.0), sa = sin(iC.z * 40.0);"}
vec3 p = vec3(position.x * ca - position.z * sa, position.y, position.z * ca + position.x * sa) * vec3(high * 1.3 + 0.35 * keep, high, high * 1.3 + 0.35 * keep);
float gust = sin(uTime * 1.6 + at.x * 0.24 + at.y * 0.17) + 0.5 * sin(uTime * 3.7 + at.x * 1.1);
p.xz += vec2(0.11, 0.07) * gust * aEx.y * high;
vec3 transformed = vec3(at.x, hh - 0.03, at.y) + p;
float cell = dry > meadow ? ${CELL.drygrass}.0 : (fract(iC.w * 37.0) > 0.955 ? ${CELL.flowers}.0 : ${CELL.grass}.0);
vec2 cuv = vec2(mod(cell, 5.0), floor(cell / 5.0));
vLeaf = (cuv + ${PAD.toFixed(5)} + uv * ${(1 - 2 * PAD).toFixed(5)}) / vec2(5.0, 4.0);
vTint = textureLod(tTint, g01, 0.0).rgb * 2.0 * mix(0.5, 0.8, aEx.y) * (0.86 + 0.28 * fract(iC.w * 7.0)) * (dry > meadow ? vec3(1.0) : vec3(0.98, 0.9, 0.72));`);
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform sampler2D tLeaf;\nvarying vec2 vLeaf;\nvarying vec3 vTint;")
      .replace("#include <map_fragment>", `${leafAlpha(size)}
${low ? "if (leaf.a < 0.4) discard; float cover = 1.0;" : "float cover = clamp((leaf.a - 0.4) / max(fwidth(leaf.a), 0.001) + 0.5, 0.0, 1.0); if (cover < 0.02) discard;"}
${TO_LINEAR}
diffuseColor = vec4(leaf.rgb * vTint, cover);`)
      .replace("#include <normal_fragment_begin>", "vec3 normal = normalize(vNormal);\nvec3 nonPerturbedNormal = normal;");
  };
  const mesh = new THREE.Mesh(g, m);
  mesh.frustumCulled = false;
  mesh.receiveShadow = !low;
  mesh.name = "grass";
  const f = new THREE.Vector3();
  return {
    mesh,
    update(camera) {
      camera.getWorldDirection(f);
      const l = Math.hypot(f.x, f.z) || 1, k = L * 0.4;
      uniforms.uMid.value.set(camera.position.x + (f.x / l) * k, camera.position.z + (f.z / l) * k);
    },
    setDensity(v) { g.instanceCount = Math.round(side * side * v); mesh.visible = v > 0.05; },
  };
}
