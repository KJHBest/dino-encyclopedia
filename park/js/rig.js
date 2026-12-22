// 뼈대로 움직이는 공룡: 걷기(발이 미끄러지지 않아요), 숨쉬기, 두리번거리기, 풀 먹기, 날갯짓, 헤엄
// 모델 좌표: 몸길이 1, 머리 +Z, 위 +Y, 왼쪽 +X, 발바닥 y=0
import * as THREE from "three";

const PI2 = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);
// 아래(0)에서 앞쪽(+)으로 잰 각도
const ang = (dy, dz) => Math.atan2(dz, -dy);

// 몸 종류마다 걷는 버릇 (knee: 서 있을 때 다리를 얼마나 펴는지, 1이면 쭉)
const STYLE = {
  theropod: { knee: 0.94, stride: 0.37, duty: 0.6, lift: 0.17, roll: 0.035, sway: 0.3, yaw: 0.06, bob: 0.018, tail: 0.085, meta: 1 },
  ostrich: { knee: 0.91, stride: 0.46, duty: 0.55, lift: 0.2, roll: 0.025, sway: 0.2, yaw: 0.05, bob: 0.022, tail: 0.05, meta: 1 },
  ornitho: { knee: 0.92, stride: 0.42, duty: 0.58, lift: 0.17, roll: 0.03, sway: 0.25, yaw: 0.05, bob: 0.018, tail: 0.07, meta: 1 },
  hadro: { knee: 0.95, stride: 0.32, duty: 0.66, lift: 0.13, roll: 0.022, sway: 0.12, yaw: 0.03, bob: 0.01, tail: 0.06, meta: 0.7 },
  sauropod: { knee: 0.99, stride: 0.26, duty: 0.7, lift: 0.1, roll: 0.018, sway: 0.08, yaw: 0.022, bob: 0.006, tail: 0.1, meta: 0.35 },
  stego: { knee: 0.97, stride: 0.3, duty: 0.68, lift: 0.12, roll: 0.025, sway: 0.1, yaw: 0.03, bob: 0.008, tail: 0.09, meta: 0.45 },
  ankylo: { knee: 0.95, stride: 0.34, duty: 0.68, lift: 0.14, roll: 0.022, sway: 0.1, yaw: 0.035, bob: 0.008, tail: 0.1, meta: 0.45 },
  cera: { knee: 0.96, stride: 0.34, duty: 0.66, lift: 0.14, roll: 0.022, sway: 0.1, yaw: 0.03, bob: 0.01, tail: 0.06, meta: 0.45 },
  croc: { knee: 0.9, stride: 0.42, duty: 0.66, lift: 0.18, roll: 0.02, sway: 0.1, yaw: 0.1, bob: 0.006, tail: 0.13, meta: 0.4 },
};

// 종 하나의 모양 정보 (여러 마리가 같이 써요)
export class RigModel {
  constructor(glb) {
    this.bones = glb.bones;
    this.inverses = glb.inverses;
    this.geo = glb.geos[0];
    const ex = glb.extras;
    this.kind = ex.rig;
    this.style = STYLE[ex.rig] || null;
    this.lo = ex.lo;
    this.hi = ex.hi;
    this.index = {};
    this.bones.forEach((b, i) => (this.index[b.name] = i));
    // 관절의 모델 좌표
    this.rest = [];
    this.bones.forEach((b, i) => {
      const p = b.parent >= 0 ? this.rest[b.parent] : [0, 0, 0];
      this.rest[i] = [p[0] + b.pos[0], p[1] + b.pos[1], p[2] + b.pos[2]];
    });
    this.snout = ex.snout;
    this.hipY = this.rest[0][1];
    this.tails = this.bones.filter((b) => b.name.startsWith("tail")).map((b) => this.index[b.name]);
    this.necks = this.bones.filter((b) => b.name.startsWith("neck") || b.name === "head").map((b) => this.index[b.name]);
    this.legs = [];
    this.limbs = [];
    for (const [name, tip] of Object.entries(ex.tips)) {
      const ids = ["thigh", "shank", "foot", "toe"].map((k) => this.index[`${name}_${k}`]);
      if (ids[0] !== undefined) this.legs.push(this._leg(name, ids, tip));
      else {
        const list = [1, 2, 3].map((k) => this.index[`${name}_${k}`]).filter((v) => v !== undefined);
        this.limbs.push({ name, ids: list, side: name.endsWith("L") ? 1 : -1, front: name.includes("front"), arm: name.startsWith("arm"), wing: name.startsWith("wing") });
      }
    }
    this._stance();
    this._graze();
    this.spine = this.index.spine;
  }

  _leg(name, ids, tip) {
    const R = this.rest, P = ids.map((i) => R[i]).concat([tip]);
    const len = [], th = [];
    for (let i = 0; i < 4; i++) {
      const dy = P[i + 1][1] - P[i][1], dz = P[i + 1][2] - P[i][2];
      len.push(Math.hypot(dy, dz) || 1e-4);
      th.push(ang(dy, dz));
    }
    return { name, ids, len, th, hip: P[0], toe: P[3], front: name.startsWith("front"), side: name.endsWith("L") ? 1 : -1 };
  }

  // 서 있을 때의 자연스러운 다리 모양: 양쪽 다리의 가운데 자세
  _stance() {
    for (const which of [false, true]) {
      const pair = this.legs.filter((l) => l.front === which);
      if (!pair.length) continue;
      const mean = (f) => pair.reduce((s, l) => s + f(l), 0) / pair.length;
      const h = mean((l) => l.hip[1]);
      const z0 = mean((l) => l.toe[2] - l.hip[2]);
      const len = mean((l) => l.len[0] + l.len[1] + l.len[2] * 0.8);
      const metaTh = mean((l) => l.th[2]), toeTh = Math.PI / 2 - 0.05;
      const groundY = Math.min(...pair.map((l) => l.toe[1]));
      for (const l of pair) Object.assign(l, {
        z0: clamp(z0, -0.35 * h, (which ? 0.24 : 0.35) * h), legLen: len, height: h, groundY,
        metaTh: clamp(metaTh, -0.2, 0.75), toeTh: Math.min(l.th[3], toeTh),
      });
    }
    this.legLen = this.legs.length ? this.legs.filter((l) => !l.front)[0].legLen : 0.3;
    // 그림 속 자세가 성큼 걷는 중이면 몸이 낮아요. 똑바로 섰을 때의 높이로 올려 줘요.
    this.lift = 0;
    if (this.legs.length && this.style) {
      const up = this.legs.map((l) => {
        const d = (l.len[0] + l.len[1]) * this.style.knee, x = l.z0 - l.len[2] * Math.sin(l.metaTh);
        return l.groundY + l.len[2] * Math.cos(l.metaTh) + Math.sqrt(Math.max(1e-6, d * d - x * x)) - l.hip[1];
      });
      this.lift = clamp(Math.min(...up), -0.02, 0.06);
    }
    // 네 발로 걷는 무거운 공룡은 다리를 곧게 세우고 걸어요: 몸이 많이 내려앉지 않을 만큼만 성큼성큼
    this.stride = 1;
    if (this.legs.length === 4 && this.style) {
      while (this.stride > 0.5 && this.reach(this.legLen * this.style.stride * this.stride) < Math.min(this.lift, 0) - 0.05 * this.legLen) this.stride -= 0.05;
    }
  }

  // 보폭 A로 걸을 때, 앞뒤로 뻗은 발이 땅에 닿으려면 엉덩이가 얼마나 높아도 되는지 (모든 다리 중 가장 낮은 값)
  reach(A) {
    let low = 9;
    for (const l of this.legs) {
      const r = (l.len[0] + l.len[1]) * 0.992;
      for (const [z, md] of [[A, 0.12], [-A, -0.62]]) {
        const mt = l.metaTh + md * this.style.meta;
        const x = l.z0 + z * (l.front ? 0.9 : 1) - l.len[2] * Math.sin(mt);
        low = Math.min(low, l.groundY + l.len[2] * Math.cos(mt) + Math.sqrt(Math.max(1e-6, r * r - x * x)) - l.hip[1]);
      }
    }
    return low;
  }

  // 고개를 숙여 땅에 닿으려면 목 마디마다 얼마나 굽혀야 할지 미리 찾아요
  _graze() {
    const n = this.necks.length;
    if (!n || !this.legs.length) { this.grazeAngle = 0; return; }
    const pts = this.necks.map((i) => this.rest[i]).concat([this.snout]);
    const down = (a) => {
      let y = pts[0][1], z = pts[0][2], r = 0;
      for (let i = 0; i < n; i++) {
        r += a * (i === n - 1 ? 0.5 : 1);
        const dy = pts[i + 1][1] - pts[i][1], dz = pts[i + 1][2] - pts[i][2];
        y += dy * Math.cos(r) - dz * Math.sin(r);
        z += dy * Math.sin(r) + dz * Math.cos(r);
      }
      return y;
    };
    let best = 0;
    for (let a = 0; a < 1.3; a += 0.02) { best = a; if (down(a) < 0.015) break; }
    this.grazeAngle = Math.min(best, n > 3 ? 0.62 : n > 2 ? 0.75 : 0.85);
  }
}

const V = new THREE.Vector3();

export class RigInstance {
  constructor(model, material, { shadow = true } = {}) {
    this.m = model;
    this.root = new THREE.Group(); // 크기와 위치는 여기에
    this.nodes = model.bones.map((b) => {
      const o = new THREE.Bone();
      o.name = b.name;
      o.position.fromArray(b.pos);
      return o;
    });
    model.bones.forEach((b, i) => (b.parent >= 0 ? this.nodes[b.parent] : this.root).add(this.nodes[i]));
    this.skeleton = new THREE.Skeleton(this.nodes, model.inverses);
    this.mesh = this._mesh(model.geo, material, shadow);
    this.base = this.nodes[0].position.clone();
    this.phase = Math.random();
    this.walk = 0;
    this.graze = 0;
    this.lookY = 0;
    this.lookX = 0;
    this.turn = 0;
    this.seed = Math.random() * 100;
  }

  _mesh(geo, material, shadow) {
    const mesh = new THREE.SkinnedMesh(geo, material);
    mesh.bind(this.skeleton, new THREE.Matrix4());
    mesh.frustumCulled = false; // 보이는지는 바깥에서 거리와 함께 따져요
    mesh.castShadow = mesh.receiveShadow = shadow;
    this.root.add(mesh);
    return mesh;
  }

  // 더 고운(또는 더 가벼운) 모양으로 바꾸기. 뼈대는 그대로라서 동작이 끊기지 않아요.
  swap(geo, material) {
    this.mesh.geometry = geo;
    this.mesh.material = material;
  }

  // speed: 몸길이를 1로 본 빠르기(1초에), o: {graze, lookY, lookX, turn, alert}
  update(dt, time, speed, o = {}) {
    const m = this.m, k = m.kind;
    const t = time + this.seed;
    this.turn = lerp(this.turn, o.turn || 0, Math.min(1, dt * 3));
    this.lookY = lerp(this.lookY, o.lookY || 0, Math.min(1, dt * 2.2));
    this.lookX = lerp(this.lookX, o.lookX || 0, Math.min(1, dt * 2.2));
    this.graze = lerp(this.graze, o.graze || 0, Math.min(1, dt * 1.6));
    if (k === "ptero") return this._fly(dt, t, o);
    if (!m.style) return this._swim(dt, t, speed, o);
    this._walk(dt, t, speed, o);
  }

  _walk(dt, t, speed, o) {
    const m = this.m, S = m.style, N = this.nodes, L = m.legLen;
    const run = clamp((speed / L - 1.1) / 1.6, 0, 1); // 빨리 달릴수록 보폭을 크게
    const A = L * S.stride * m.stride * (0.72 + 0.28 * clamp(speed / L, 0, 1) + run * 0.55);
    const duty = lerp(S.duty, 0.4, run);
    this.walk = lerp(this.walk, speed > 0.01 ? 1 : 0, Math.min(1, dt * (speed > 0.01 ? 5 : 3.5)));
    const w = this.walk;
    // 땅에 닿은 발은 몸이 나아간 만큼 뒤로: 그래서 미끄러지지 않아요
    this.phase = (this.phase + (speed * dt * duty) / (2 * A)) % 1;
    const ph = this.phase;
    const s1 = Math.sin(ph * PI2), c1 = Math.cos(ph * PI2), s2 = Math.sin(ph * PI2 * 2 + 0.6);
    const four = m.legs.length === 4;

    // 몸통: 디딘 발 쪽으로 살짝 기울고 오르내려요
    const high = lerp(m.lift, Math.min(m.lift, m.reach(A)), w);
    const breathe = Math.sin(t * (1.1 + 0.25 / (L + 0.2)));
    const hips = N[0];
    const g0 = m.legs[0];
    const swayX = -s1 * S.sway * Math.abs(g0.hip[0]) * w;
    hips.position.set(this.base.x + swayX, this.base.y + high - (0.5 - 0.5 * s2) * S.bob * L * w + breathe * 0.0016, this.base.z);
    const pitch = -0.02 * run + breathe * 0.003;
    const roll = s1 * S.roll * w, yaw = c1 * S.yaw * w;
    hips.rotation.set(pitch, yaw, roll);
    // 어깨는 엉덩이와 반대로
    N[m.spine].rotation.set(breathe * 0.006, -yaw * 1.5 + this.turn * 0.1, -roll * 0.9);

    // 다리
    for (const l of m.legs) {
      let p = ph + (l.side > 0 ? 0 : 0.5);
      if (l.front) p += lerp(0.27, 0.45, run); // 앞다리는 조금 늦게 (코끼리처럼)
      p = ((p % 1) + 1) % 1;
      let z, y = 0, md;
      if (p < duty) {
        const u = p / duty;
        z = A * (1 - 2 * u);
        md = lerp(0.12, 0, ease(clamp(u / 0.35, 0, 1))) - 0.62 * ease(clamp((u - 0.55) / 0.45, 0, 1));
      } else {
        const u = (p - duty) / (1 - duty);
        z = -A + 2 * A * ease(u);
        y = L * S.lift * (1 + run * 0.7) * Math.sin(Math.PI * Math.pow(u, 0.75));
        md = u < 0.4 ? lerp(-0.62, -1.0, ease(u / 0.4)) : lerp(-1.0, 0.12, ease((u - 0.4) / 0.6));
      }
      // 가만히 서 있을 때는 두 발을 조금 엇갈리게
      const still = (l.side > 0 ? 1 : -1) * (l.front ? -0.05 : 0.07) * L;
      const tz = l.hip[2] + l.z0 + lerp(still, z * (l.front ? 0.9 : 1), w);
      const ty = l.groundY + y * w;
      const mt = l.metaTh + md * S.meta * w;
      this._ik(l, tz, ty, mt, y > 0 ? w : 0, hips, pitch + (l.front ? breathe * 0.006 : 0));
    }

    // 꼬리: 걸음에 맞춰 물결치고, 도는 쪽으로 휘어요
    const nt = m.tails.length;
    m.tails.forEach((i, j) => {
      const q = (j + 1) / nt;
      const wave = Math.sin(ph * PI2 - q * 2.1) * S.tail * w + Math.sin(t * 0.55 - q * 1.9) * 0.05 + Math.sin(t * 0.23 + 2) * 0.03;
      N[i].rotation.set(Math.sin(t * 0.8 - q * 1.5) * 0.012 + s2 * 0.012 * w, wave * (0.6 + 0.6 * q) + this.turn * 0.16, 0);
    });

    // 목과 머리: 몸이 흔들려도 머리는 가만히, 둘러보기, 풀 먹기
    const nn = m.necks.length;
    const gz = this.graze * m.grazeAngle * (1 - 0.6 * w);
    const chew = this.graze > 0.6 ? Math.sin(t * 5) * 0.025 : 0;
    m.necks.forEach((i, j) => {
      const head = j === nn - 1, f = head ? 1.2 : 1;
      const px = gz * (head ? 0.5 : 1) + (head ? chew : 0) - this.lookX * f / nn + breathe * 0.006 - s2 * 0.014 * w;
      const py = (this.lookY * f) / nn + (j === 0 ? yaw * 0.6 : 0) + Math.sin(t * 0.31 + j * 0.4) * 0.02 * (1 - this.graze) + this.turn * 0.12;
      N[i].rotation.set(px, py, head ? -roll * 0.5 + this.lookY * 0.12 : 0);
    });

    // 팔
    for (const a of m.limbs) {
      const [u1, u2] = a.ids;
      const sw = Math.sin(ph * PI2 + (a.side > 0 ? Math.PI : 0)) * 0.12 * w + Math.sin(t * 0.9 + a.side) * 0.03;
      N[u1].rotation.set(sw, 0, a.side * Math.sin(t * 0.7) * 0.02);
      if (u2 !== undefined) N[u2].rotation.set(sw * 0.8 - 0.05 * w, 0, 0);
    }
    if (four) { /* 네 발 공룡은 어깨가 살짝 오르내려요 */ N[m.spine].rotation.x += Math.sin(ph * PI2 * 2) * 0.008 * w; }
  }

  // 발가락 밑동을 (tz, ty)에 놓는 다리 각도 구하기
  _ik(l, tz, ty, metaTh, lifted, hips, pitch) {
    const N = this.nodes, [a, b, c, d] = l.ids, [l1, l2, l3] = l.len;
    // 엉덩이 관절의 지금 자리 (몸통이 오르내린 만큼)
    const hy = l.hip[1] + (hips.position.y - this.base.y), hz = l.hip[2];
    // 발목 = 발가락 밑동에서 발등 길이만큼 위
    let ay = ty + l3 * Math.cos(metaTh), az = tz - l3 * Math.sin(metaTh);
    let dy = ay - hy, dz = az - hz;
    let D = Math.hypot(dy, dz);
    const max = (l1 + l2) * 0.999, min = Math.abs(l1 - l2) * 1.02 + 1e-4;
    D = clamp(D, min, max);
    const base = ang(dy, dz);
    const ca = clamp((l1 * l1 + D * D - l2 * l2) / (2 * l1 * D), -1, 1);
    const bend = l.front ? -1 : 1; // 뒷다리 무릎은 앞으로, 앞다리 팔꿈치는 뒤로
    const t1 = base + bend * Math.acos(ca);
    const ky = -l1 * Math.cos(t1), kz = l1 * Math.sin(t1);
    const ey = Math.cos(base) * -D, ez = Math.sin(base) * D;
    const t2 = ang(ey - ky, ez - kz);
    const t4 = lerp(l.toeTh, l.toeTh - 0.75, lifted * clamp(ty - l.groundY, 0, 0.03) / 0.03);
    // 뼈마다 "원래 각도 - 원하는 각도"만큼 돌려요 (부모가 돈 만큼은 빼고)
    const r1 = l.th[0] - t1, r2 = l.th[1] - t2, r3 = l.th[2] - metaTh, r4 = l.th[3] - t4;
    N[a].rotation.x = r1 - pitch;
    N[b].rotation.x = r2 - r1;
    N[c].rotation.x = r3 - r2;
    N[d].rotation.x = r4 - r3;
  }

  _fly(dt, t, o) {
    const m = this.m, N = this.nodes;
    this.walk = lerp(this.walk, o.flap ? 1 : 0, Math.min(1, dt * 1.8));
    const w = this.walk;
    this.phase = (this.phase + dt * (o.flapRate || 1.1) * (0.4 + 0.6 * w)) % 1;
    const p = this.phase * PI2;
    const up = Math.sin(p) * 0.52 * w + 0.06 + Math.sin(t * 0.9) * 0.03;
    N[0].position.y = this.base.y - Math.sin(p) * 0.035 * w;
    N[0].rotation.set(-0.04 - 0.05 * w, 0, 0);
    for (const a of m.limbs) {
      if (!a.wing) continue;
      const lag = [0, 0.9, 1.7];
      a.ids.forEach((i, j) => {
        const v = j === 0 ? up : (Math.sin(p - lag[j]) * (j === 1 ? 0.3 : 0.36) * w + 0.02 * Math.sin(t * 1.3 - j) - 0.03 * j);
        N[i].rotation.set(j === 0 ? -0.08 * w * Math.cos(p) : 0, j ? a.side * -0.1 * w * Math.max(0, Math.cos(p - lag[j])) : 0, a.side * v);
      });
    }
    m.necks.forEach((i, j) => N[i].rotation.set(Math.sin(p + 1) * 0.03 * w + Math.sin(t * 0.7 + j) * 0.02 - this.lookX * 0.3, this.lookY * 0.4 + Math.sin(t * 0.4 + j) * 0.04, 0));
    m.tails.forEach((i) => N[i].rotation.set(Math.sin(p + 2) * 0.05 * w, Math.sin(t * 0.6) * 0.05, 0));
  }

  _swim(dt, t, speed, o) {
    const m = this.m, N = this.nodes;
    const plesio = m.kind === "plesio" || m.kind === "turtle";
    this.walk = lerp(this.walk, clamp(speed * 4, 0.25, 1), Math.min(1, dt * 1.5));
    const w = this.walk;
    this.phase = (this.phase + dt * (plesio ? 0.34 : 0.5) * (0.5 + w)) % 1;
    const p = this.phase * PI2;
    N[0].rotation.set(0, Math.sin(p) * (plesio ? 0.01 : 0.05) * w, 0);
    N[0].position.y = this.base.y + Math.sin(p * (plesio ? 1 : 0.5)) * 0.008;
    // 몸과 꼬리가 물결처럼
    m.tails.forEach((i, j) => {
      const q = (j + 1) / m.tails.length;
      N[i].rotation.set(0, Math.sin(p - q * 2.6) * (plesio ? 0.05 : 0.16) * (0.4 + q) * w + this.turn * 0.12, 0);
    });
    N[m.spine].rotation.set(0, Math.sin(p + 1.2) * (plesio ? 0.01 : 0.04) * w, 0);
    const nn = m.necks.length;
    m.necks.forEach((i, j) => N[i].rotation.set(Math.sin(t * 0.5 + j * 0.7) * 0.025 - this.lookX / nn, Math.sin(p + 2.2 + j * 0.5) * (plesio ? 0.03 : 0.035) + this.lookY / nn + this.turn * 0.12, 0));
    const tip = m.kind === "turtle" ? 0.36 : 0.6; // 거북 지느러미는 넓어서 조금만 휘어요
    for (const a of m.limbs) {
      const [u1, u2] = a.ids;
      const lag = a.front ? 0 : 2.2;
      const flap = plesio ? 0.42 : 0.12;
      N[u1].rotation.set(Math.cos(p - lag) * (plesio ? 0.28 : 0.08), 0, a.side * Math.sin(p - lag) * flap);
      if (u2 !== undefined) N[u2].rotation.set(0, 0, a.side * Math.sin(p - lag - 0.8) * flap * tip);
    }
  }

  // 머리의 지금 자리 (이름표, 카메라용)
  headPosition(out = V) {
    return out.setFromMatrixPosition(this.nodes[this.m.necks[this.m.necks.length - 1]].matrixWorld);
  }

  dispose() {
    this.skeleton.dispose();
  }
}
