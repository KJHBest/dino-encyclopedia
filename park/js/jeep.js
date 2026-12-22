// 탈것 다섯 가지: 모델, 운전(후진 포함), 흔들리는 차체, 굴러가는 바퀴, 자동 운전
import * as THREE from "three";
import { heightAt, driveHeight, pierRail, WORLD, GATE } from "./land.js";
import { colliders } from "./flora.js";
import { loadGLB, loadTexture } from "./glb.js";

// maxSpeed: 1초에 가는 거리(m), length: 차 길이(m), camDist: 카메라 거리
export const VEHICLES = {
  jeep: { name: "지프", emoji: "🚙", maxSpeed: 16, radius: 1.7, camDist: 13.5, length: 4.6 },
  dino: { name: "공룡차", emoji: "🦖", maxSpeed: 15, radius: 1.8, camDist: 14, length: 5.2 },
  bus: { name: "사파리 버스", emoji: "🚌", maxSpeed: 13, radius: 2.4, camDist: 18, length: 8.4 },
  buggy: { name: "번개 버기", emoji: "🏎️", maxSpeed: 21, radius: 1.5, camDist: 12, length: 3.8 },
  monster: { name: "몬스터 트럭", emoji: "🛻", maxSpeed: 16, radius: 2.1, camDist: 16.5, length: 5.6 },
};

const cache = {};
// GLB 하나에 차체와 바퀴 하나가 들어 있어요. 바퀴는 네 번 써요. (park/tools/props3d.py)
function loadModel(kind, base, low) {
  return (cache[kind] = cache[kind] || Promise.all([loadGLB(`${base}/${kind}.glb`), loadTexture(`${base}/${kind}.webp`, { aniso: 4, max: low ? 1024 : 0 })]).then(([glb, map]) => {
    // 옛 기기(low)에는 하늘에서 은은하게 비치는 빛이 없어서, 제 색으로 조금 밝혀 줘요
    const mat = low ? new THREE.MeshLambertMaterial({ map, emissiveMap: map, emissive: "#ffffff", emissiveIntensity: 0.26 }) : new THREE.MeshStandardMaterial({ map, roughness: 0.5, metalness: 0.15 });
    return { glb, mat };
  }));
}

export function makeVehicle(kind, base, low) {
  const g = new THREE.Group(), body = new THREE.Group(), spec = VEHICLES[kind];
  g.add(body);
  g.userData = { body, wheels: [], kind };
  g.rotation.order = "YXZ";
  loadModel(kind, base, low).then(({ glb, mat }) => {
    const L = spec.length, dark = new THREE.MeshLambertMaterial({ color: "#0d0d0d" });
    const put = (i) => {
      const m = new THREE.Mesh(glb.geos[i], mat);
      m.applyMatrix4(glb.matrices[i]);
      m.castShadow = m.receiveShadow = !low;
      return m;
    };
    const b = new THREE.Group();
    b.scale.setScalar(L);
    b.add(put(0));
    body.add(b);
    for (const w of glb.extras.wheels || []) {
      // steer: 앞바퀴 방향, spin: 구르기
      const steer = new THREE.Group(), spin = new THREE.Group(), side = new THREE.Group();
      steer.position.set(w.x * L, w.y * L, w.z * L);
      side.scale.set(L * (w.r / glb.extras.wheel.r) * (w.x < 0 ? -1 : 1), L * (w.r / glb.extras.wheel.r), L * (w.r / glb.extras.wheel.r));
      side.add(put(1));
      spin.add(side);
      steer.add(spin);
      g.add(steer);
      g.userData.wheels.push({ steer, spin, front: w.z > 0, r: w.r * L, x: w.x * L, z: w.z * L, y: w.y * L });
      // 휠 안쪽의 뚫린 자리는 어둡게 막아요 (타이어 안쪽 면은 모델에 있어요)
      const hole = new THREE.Mesh(new THREE.CylinderGeometry(w.r * L * 0.74, w.r * L * 0.74, 0.02, 24).rotateZ(Math.PI / 2), dark);
      hole.position.x = -(Math.abs(w.x) - w.in) * L * Math.sign(w.x) * 0.86;
      spin.add(hole);
    }
  }).catch((e) => {
    console.warn(`${kind}: 차 모델을 못 불러왔어요`, e.message);
    const m = new THREE.Mesh(new THREE.BoxGeometry(spec.radius * 1.1, 1.2, spec.length), new THREE.MeshLambertMaterial({ color: "#f28c28" }));
    m.position.y = 1.1;
    body.add(m);
  });
  return g;
}

const wrap = (v) => Math.atan2(Math.sin(v), Math.cos(v));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const near = [];

export class JeepController {
  constructor(mesh, spec) {
    this.pos = new THREE.Vector3(GATE.x + Math.sin(GATE.yaw) * GATE.start, 0, GATE.z + Math.cos(GATE.yaw) * GATE.start);
    this.heading = GATE.yaw - Math.PI; // 입구 문을 보며 출발
    this.speed = 0;
    this.reversing = false;
    this.spin = 0;
    this.steer = 0;
    this.bump = 0;
    this.pitch = 0;
    this.roll = 0;
    this.lean = [0, 0]; // 차체 기울기 (앞뒤, 좌우)와 그 빠르기
    this.leanV = [0, 0];
    this.obstacles = []; // 공룡처럼 움직이는 것 {x, z, r}
    this.tour = null; // 자동 운전 {road, i}
    this.wet = false;
    this.setVehicle(mesh, spec);
    this.pos.y = driveHeight(this.pos.x, this.pos.z);
  }

  setVehicle(mesh, spec) {
    this.mesh = mesh;
    this.maxSpeed = spec.maxSpeed;
    this.maxReverse = Math.round(spec.maxSpeed * 0.45);
    this.radius = spec.radius;
    this.length = spec.length;
  }

  // 자동 운전: 큰길을 따라 한 바퀴
  startTour() {
    const road = WORLD.roads.find((r) => r.id === "loop");
    let i = 0, bd = Infinity;
    road.pts.forEach((p, k) => { const d = Math.hypot(p[0] - this.pos.x, p[1] - this.pos.z); if (d < bd) { bd = d; i = k; } });
    // 큰길이 멀면 가까운 샛길을 따라 큰길까지 가요
    let path = [];
    if (bd > 30) {
      let best = null;
      for (const r of WORLD.roads) if (r !== road) r.pts.forEach((p, k) => { const d = Math.hypot(p[0] - this.pos.x, p[1] - this.pos.z); if (!best || d < best.d) best = { d, r, k }; });
      const p = best.r.pts, e = p[p.length - 1], s = p[0];
      const near0 = Math.min(...road.pts.map((q) => Math.hypot(q[0] - s[0], q[1] - s[1]))), near1 = Math.min(...road.pts.map((q) => Math.hypot(q[0] - e[0], q[1] - e[1])));
      path = near1 <= near0 ? p.slice(best.k) : p.slice(0, best.k + 1).reverse();
      const t = path[path.length - 1];
      bd = Infinity;
      road.pts.forEach((q, k) => { const d = Math.hypot(q[0] - t[0], q[1] - t[1]); if (d < bd) { bd = d; i = k; } });
    }
    this.tour = { road, i, path, wait: 0 };
  }
  tourInput(dt) {
    const t = this.tour, n = t.road.pts.length;
    const at = () => (t.path.length ? t.path[0] : t.road.pts[t.i]);
    let p = at(), guard = 0;
    while (Math.hypot(p[0] - this.pos.x, p[1] - this.pos.z) < 7 && guard++ < 40) {
      if (t.path.length) t.path.shift(); else t.i = (t.i + 1) % n;
      p = at();
    }
    // 앞에 공룡이 있으면 기다려 줘요
    let slow = 1;
    const fx = Math.sin(this.heading), fz = Math.cos(this.heading);
    for (const o of this.obstacles) {
      const dx = o.x - this.pos.x, dz = o.z - this.pos.z, along = dx * fx + dz * fz, side = Math.abs(dx * fz - dz * fx);
      if (along > 0 && along < 10 + o.r + this.length && side < o.r + this.radius + 0.4) slow = Math.min(slow, clamp((along - o.r - this.length * 0.7 - 1.5) / 8, 0, 1));
    }
    t.wait = slow < 0.05 ? t.wait + dt : 0;
    if (t.wait > 4) slow = 0.35; // 오래 막히면 살살 밀고 가요
    return { want: Math.atan2(p[0] - this.pos.x, p[1] - this.pos.z), mag: 0.52 * slow };
  }

  // input: {x, y, mag} 화면 기준 (y는 위쪽이 -), cameraYaw: 카메라가 바라보는 방향
  update(dt, input, cameraYaw, fx) {
    let targetSpeed = 0, turn = 0, want = null, mag = 0;
    if (input.mag > 0.05) {
      this.tour = null;
      want = cameraYaw - Math.atan2(input.x, -input.y);
      mag = input.mag;
    } else if (this.tour) ({ want, mag } = this.tourInput(dt));
    if (want !== null && mag > 0) {
      const diff = wrap(want - this.heading);
      // 뒤쪽으로 끌면 후진해요. 한번 후진하면 조금 더 너그럽게 유지.
      this.reversing = !this.tour && Math.abs(diff) > (this.reversing ? 1.75 : 2.05);
      const rate = 2.1 * Math.min(1, 0.3 + Math.abs(this.speed) / 6);
      const d2 = this.reversing ? wrap(want + Math.PI - this.heading) : diff;
      turn = clamp(d2 * 6, -rate, rate);
      this.heading = wrap(this.heading + turn * dt);
      if (this.reversing) targetSpeed = -this.maxReverse * mag * (1 - Math.min(0.6, Math.abs(d2) / Math.PI));
      else targetSpeed = this.maxSpeed * mag * (1 - Math.min(0.7, Math.abs(diff) / Math.PI));
    } else this.reversing = false;

    const F = { x: Math.sin(this.heading), z: Math.cos(this.heading) };
    // 언덕을 오를 땐 느려지고, 절벽은 못 올라가요
    const dir = this.speed < 0 || (this.speed === 0 && targetSpeed < 0) ? -1 : 1;
    const slope = (driveHeight(this.pos.x + F.x * 2.5 * dir, this.pos.z + F.z * 2.5 * dir) - this.pos.y) / 2.5;
    if (slope > 0.25) targetSpeed *= clamp(1.25 - slope, 0, 1);
    const wet = !this.onDeck() && heightAt(this.pos.x, this.pos.z) < -0.05;
    if (wet) targetSpeed *= 0.6;
    if (wet && !this.wet && Math.abs(this.speed) > 4) fx?.splash(this.pos.x, this.pos.z, 1.6);
    this.wet = wet;
    const up = Math.abs(targetSpeed) > Math.abs(this.speed) && targetSpeed * this.speed >= 0;
    const acc = up ? 8.5 : 14, before = this.speed;
    this.speed += clamp(targetSpeed - this.speed, -acc * dt, acc * dt);
    if (slope > 0.95 && this.speed * dir > 0) { this.speed = 0; }

    let nx = this.pos.x + F.x * this.speed * dt, nz = this.pos.z + F.z * this.speed * dt;
    // 바다와 깊은 물, 섬 끝은 못 가요
    const bad = (x, z) => Math.max(0, -0.6 - driveHeight(x, z, 0.9)) + Math.max(0, Math.hypot(x, z) - WORLD.radius - 60);
    const px = this.pos.x, pz = this.pos.z, stuck = bad(px, pz);
    let tip = [nx + F.x * 2 * dir, nz + F.z * 2 * dir];
    tip = pierRail(...tip, px, pz, 1.3) || tip; // 다리 위에서는 난간을 따라 미끄러져요
    const ahead = bad(...tip);
    if (ahead > 0 && !(stuck && ahead <= stuck + 0.01)) {
      // 물가를 따라 미끄러지듯 옆으로는 갈 수 있게
      nx = px; nz = pz;
      this.speed *= 0.3;
      if (Math.abs(before) > 3) this.bump = 0.25;
    }
    near.length = 0;
    for (const c of colliders.near(nx, nz, near)) this.push(c, nx, nz, (x, z) => { nx = x; nz = z; });
    for (const c of this.obstacles) this.push(c, nx, nz, (x, z) => { nx = x; nz = z; });
    const rail = pierRail(nx, nz, px, pz, this.radius * 0.8);
    if (rail) {
      if (Math.hypot(rail[0] - nx, rail[1] - nz) > 0.05 && Math.abs(this.speed) > 4) this.bump = 0.2;
      [nx, nz] = rail;
      this.speed *= Math.pow(0.35, dt); // 난간에 스치면 조금 느려져요
    }
    if (bad(nx, nz) > 0 && !stuck) { nx = px; nz = pz; }
    this.pos.x = nx;
    this.pos.z = nz;

    // 네 바퀴가 닿는 땅의 기울기
    const a = this.length * 0.32, b = this.radius * 0.55;
    const hf = driveHeight(nx + F.x * a, nz + F.z * a), hb = driveHeight(nx - F.x * a, nz - F.z * a);
    const hr = driveHeight(nx + F.z * b, nz - F.x * b), hl = driveHeight(nx - F.z * b, nz + F.x * b);
    const y = Math.max(-0.55, (hf + hb + hr + hl) / 4), k = Math.min(1, dt * 14);
    this.pos.y += (y - this.pos.y) * (Math.abs(y - this.pos.y) > 2 ? 1 : k);
    this.pitch += (-Math.atan2(hf - hb, 2 * a) - this.pitch) * k;
    this.roll += (Math.atan2(hr - hl, 2 * b) - this.roll) * k;
    const m = this.mesh;
    m.position.copy(this.pos);
    m.rotation.set(this.pitch, this.heading, this.roll);

    // 용수철처럼 흔들리는 차체: 출발하면 뒤로, 서면 앞으로, 돌면 옆으로
    const force = [-((this.speed - before) / Math.max(dt, 1e-3)) * 0.0055, clamp(turn * this.speed, -14, 14) * 0.0052];
    for (const i of [0, 1]) {
      this.leanV[i] += ((force[i] - this.lean[i]) * 90 - this.leanV[i] * 9) * dt;
      this.lean[i] += this.leanV[i] * dt;
    }
    this.bump = Math.max(0, this.bump - dt);
    const t = performance.now() / 1000, sp = Math.min(1, Math.abs(this.speed) / 9), B = m.userData.body;
    B.position.y = (Math.sin(t * 17) * 0.012 + Math.sin(t * 29) * 0.008) * sp + Math.sin(t * 40) * this.bump * 0.12;
    B.rotation.set(this.lean[0], 0, this.lean[1]);
    this.spin += this.speed * dt;
    this.steer += (clamp((this.reversing ? -turn : turn) * 0.3, -0.5, 0.5) - this.steer) * Math.min(1, dt * 9);
    for (const w of m.userData.wheels) {
      w.spin.rotation.x = this.spin / w.r;
      w.steer.rotation.y = w.front ? this.steer : 0;
    }
    // 흙먼지와 물보라
    if (fx && sp > 0.35 && (this.dustT = (this.dustT || 0) - dt * sp) < 0 && !this.onDeck()) {
      this.dustT = 0.045;
      const s = Math.random() < 0.5 ? -1 : 1, r = this.radius * 0.62;
      fx.dust(nx - F.x * a * dir + F.z * r * s, this.pos.y, nz - F.z * a * dir - F.x * r * s, sp, wet);
    }
  }

  onDeck() { return driveHeight(this.pos.x, this.pos.z) > heightAt(this.pos.x, this.pos.z) + 0.05; }

  push(c, x, z, set) {
    const dx = x - c.x, dz = z - c.z, d = Math.hypot(dx, dz), min = c.r + this.radius * 0.86;
    if (d >= min || d < 1e-4) return;
    set(c.x + (dx / d) * min, c.z + (dz / d) * min);
    if (Math.abs(this.speed) > 3) this.bump = 0.2;
    this.speed *= 0.72;
  }

  // 다른 곳으로 옮기기
  jump(x, z, heading) {
    this.pos.set(x, driveHeight(x, z), z);
    this.heading = heading;
    this.speed = 0;
    this.tour = null;
  }
}
