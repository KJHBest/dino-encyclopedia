// 공룡들: 모델 불러오기(가벼운 것 먼저, 가까이 가면 고운 것), 무리 지어 살기, 헤엄, 날기
import * as THREE from "three";
import { heightAt, roadDist, rayGround, ZONES, WORLD } from "./land.js";
import { colliders } from "./flora.js";
import { loadGLB, loadTexture } from "./glb.js";
import { RigModel, RigInstance } from "./rig.js";
import { dressSkin, plainSkin, wet } from "./skin.js";

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const BAY = { x: 292, z: 322 }; // 바다 동물이 헤엄치는 곳

/* ---------- 한 종 ---------- */
const LIFT = 0.13;                 // 숲 그늘에서 공룡을 밝혀 주는 세기

class Species {
  constructor(d) {
    this.d = d;
    this.hi = null;
    this.busy = false;
    this.lastUsed = 0;
  }
  async loadLow(base, tier) {
    const [glb, map] = await Promise.all([loadGLB(`${base}/${this.d.id}_lo.glb`), loadTexture(`${base}/${this.d.id}_lo.webp`, { aniso: tier === "low" ? 1 : 4 })]);
    this.model = new RigModel(glb);
    const mat = tier === "low" ? await dressSkin(new THREE.MeshLambertMaterial({ map }), this.d, `${base}/../world`, true, LIFT * 0.6) : plainSkin(new THREE.MeshStandardMaterial({ map, roughness: 0.84 }), LIFT);
    this.swim = !!this.model.kind && ["swim", "plesio", "turtle"].includes(this.model.kind);
    this.lo = { geo: this.model.geo, mat: this.swim ? wet(mat) : mat };
    const { lo, hi } = this.model;
    this.width = hi[0] - lo[0];
    this.high = hi[1] - lo[1];
    // 익룡은 몸길이 대신 날개 폭으로 크기를 재요
    this.scale = this.d.group === "ptero" ? this.d.len / this.width : this.d.len;
    this.fly = this.model.kind === "ptero";
  }
  async loadHigh(base, tier) {
    if (this.busy || this.hi) return;
    this.busy = true;
    try {
      const max = tier === "mid" ? 1024 : 0;
      const [glb, map, normalMap] = await Promise.all([
        loadGLB(`${base}/${this.d.id}.glb`), loadTexture(`${base}/${this.d.id}.webp`, { aniso: 8, max }),
        loadTexture(`${base}/${this.d.id}_n.webp`, { srgb: false, aniso: 4, max: 1024 })]);
      const mat = await dressSkin(new THREE.MeshStandardMaterial({ map, normalMap }), this.d, `${base}/../world`, false, LIFT);
      this.hi = { geo: glb.geos[0], mat: this.swim ? wet(mat) : mat };
    } catch (e) {
      console.warn(`${this.d.id}: 고운 모델을 못 불러왔어요`, e.message);
      this.failed = true;
    }
    this.busy = false;
  }
  dropHigh() {
    if (!this.hi) return;
    this.hi.geo.dispose();
    this.hi.mat.map.dispose();
    this.hi.mat.normalMap.dispose();
    this.hi.mat.dispose();
    this.hi = null;
  }
}

// 몸길이의 몇 배만큼 잠기는지: [평균, 오르내림]
const FLOAT = { mosasaurus: [-0.022, 0.03], elasmosaurus: [-0.012, 0.022], ophthalmosaurus: [-0.035, 0.045], archelon: [-0.05, 0.035] };

/* ---------- 무리 ---------- */
class Herd {
  constructor(sp, rnd) {
    this.zone = ZONES[sp.d.zone];
    this.sp = sp;
    this.rnd = rnd;
    this.members = [];
    this.water = sp.d.zone === "lake";
    this.spread = 3.5 + sp.d.len * 0.9 * Math.sqrt(sp.d.count);
    this.at = { x: this.zone.x, z: this.zone.z };
    this.move(true);
  }
  ok(x, z, margin) {
    const h = heightAt(x, z);
    if (h < (this.water ? -0.9 : 0.4) || Math.hypot(x, z) > WORLD.radius - 14) return false;
    return roadDist(x, z) > margin;
  }
  // 큰 바위가 있는 자리는 고르지 않아요
  free(x, z) {
    near.length = 0;
    const w = this.sp.width * this.sp.scale * 0.5;
    return !colliders.near(x, z, near).some((c) => c.r > 0.8 && Math.hypot(c.x - x, c.z - z) < c.r + w);
  }
  move(first) {
    this.timer = 45 + this.rnd() * 70;
    const m = 5 + Math.min(12, this.sp.d.len * 0.5);
    for (let i = 0; i < 40; i++) {
      const a = this.rnd() * 6.283, r = Math.sqrt(this.rnd()) * this.zone.r * 0.86;
      const x = this.zone.x + Math.cos(a) * r, z = this.zone.z + Math.sin(a) * r;
      if (!this.ok(x, z, m)) continue;
      if (this.sp.d.id === "sarcosuchus" && heightAt(x, z) > 0.6) continue; // 악어는 물가에
      this.at = { x, z };
      return;
    }
    if (first) this.at = { x: this.zone.x, z: this.zone.z };
  }
  point(out, k = 1) {
    for (let i = 0; i < 14; i++) {
      const a = this.rnd() * 6.283, r = Math.sqrt(this.rnd()) * this.spread * k;
      const x = this.at.x + Math.cos(a) * r, z = this.at.z + Math.sin(a) * r;
      if (this.ok(x, z, 4) && this.free(x, z)) return out.set(x, 0, z);
    }
    return out.set(this.at.x, 0, this.at.z);
  }
}

/* ---------- 한 마리 ---------- */
class Dino {
  constructor(sp, herd, i, rnd) {
    const d = sp.d;
    this.data = d;
    this.sp = sp;
    this.herd = herd;
    this.rnd = rnd;
    // 무리의 마지막 한 마리는 아기
    this.baby = d.count > 2 && i === d.count - 1 && !sp.fly && !sp.swim;
    this.scale = sp.scale * (this.baby ? 0.42 + rnd() * 0.1 : 0.88 + rnd() * 0.18);
    this.len = d.len * (this.scale / sp.scale);
    this.kind = sp.fly ? "flyer" : sp.swim ? "swimmer" : "walker";
    this.plant = d.diet === "초식" || (d.diet === "잡식" && rnd() < 0.6);
    this.radius = Math.max(0.3, sp.width * this.scale * 0.42);
    const hip = sp.model.hipY * this.scale;
    this.walkSpeed = clamp(Math.sqrt(1.5 * hip), 0.5, 2.6) * (0.9 + rnd() * 0.2);
    this.runSpeed = this.walkSpeed * (d.group === "sauro" && d.len > 12 ? 1.5 : d.group === "ankylo" || d.group === "stego" ? 1.8 : 2.9);
    this.shy = d.len < 5 || this.baby;
    this.pos = new THREE.Vector3();
    this.target = new THREE.Vector3();
    this.yaw = rnd() * 6.283;
    this.state = "idle";
    this.timer = rnd() * 6;
    this.speed = 0;
    this.act = { graze: 0, lookY: 0, lookX: 0, turn: 0, flap: false, flapRate: 1 };
    this.skip = 0;
    this.lag = 0;
    this.pitch = 0;
    this.roll = 0;
    this.visible = false;
    this.rig = null;
    this.t0 = rnd() * 60;
    if (this.kind === "walker") herd.point(this.pos);
    else if (this.kind === "swimmer") Object.assign(this, { a: rnd() * 6.283, r: 14 + rnd() * 26 + d.len * 0.8, dir: i % 2 ? 1 : -1, next: 6 + rnd() * 14, leap: -1 });
    else Object.assign(this, { a: rnd() * 6.283, r: d.zone === "sky" ? 34 + i * 17 + d.len * 2 : 13 + i * 5, dir: i % 2 ? -1 : 1, alt: d.zone === "sky" ? 15 + i * 5 + d.len : 6 + i * 2, cx: herd.zone.x, cz: herd.zone.z });
    this.stuck = this.beat = 0;
    this.deep = false;
    if (this.kind === "walker") {
      for (let k = 0; k < 10 && this.dodge(this.pos, 9, 9); k++);
      this.pos.y = heightAt(this.pos.x, this.pos.z);
    }
  }

  // 코끝부터 꼬리 끝까지 몸 전체가 큰 나무와 바위를 뚫지 않게 비켜요 (옆으로 밀고, 끝이 닿으면 몸을 돌려요)
  dodge(p, maxTurn, maxMove) {
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw), { lo, hi } = this.sp.model, k = this.scale;
    const zb = Math.min(-0.1, lo[2] * 0.88 * k), zf = Math.max(0.1, hi[2] * 0.94 * k);
    near.length = 0;
    colliders.near(p.x, p.z, near);
    if (zf > 5) colliders.near(p.x + s * zf, p.z + c * zf, near);
    if (zb < -5) colliders.near(p.x + s * zb, p.z + c * zb, near);
    let turn = 0, mx = 0, mz = 0;
    for (const o of near) {
      if (o.r < this.radius * 0.3) continue;
      const ox = o.x - p.x, oz = o.z - p.z, t = clamp(ox * s + oz * c, zb, zf);
      const qx = ox - s * t, qz = oz - c * t, d = Math.hypot(qx, qz);
      const w = this.radius * (t < 0 ? 0.8 - 0.6 * (t / zb) : 0.8 - 0.35 * (t / zf)), push = o.r * 0.95 + w - d;
      if (push <= 0 || d < 1e-3) continue;
      const ax = -qx / d, az = -qz / d, lever = Math.min(0.8, Math.abs(t) / (zf - zb));
      if (Math.abs(t) > 0.3) {
        const by = ((ax * c - az * s) * push * lever) / t;
        if (Math.abs(by) > Math.abs(turn)) turn = by;
      }
      if (Math.abs(ax * push) > Math.abs(mx)) mx = ax * push * (1 - lever * 0.7);
      if (Math.abs(az * push) > Math.abs(mz)) mz = az * push * (1 - lever * 0.7);
    }
    if (!turn && !mx && !mz) return false;
    const m = Math.hypot(mx, mz), lim = m > maxMove ? maxMove / m : 1;
    p.x += mx * lim;
    p.z += mz * lim;
    this.yaw = wrap(this.yaw + clamp(turn, -maxTurn, maxTurn));
    return true;
  }

  ensureRig(shadow) {
    if (this.rig) return;
    this.rig = new RigInstance(this.sp.model, this.sp.lo.mat, { shadow });
    this.rig.root.scale.setScalar(this.scale);
    this.rig.root.rotation.order = "YXZ";
    if (this.sp.swim) this.rig.mesh.renderOrder = 6; // 물 다음에
    this.detail = "lo";
  }
  setDetail(hi) {
    const want = hi && this.sp.hi ? "hi" : "lo";
    if (want === this.detail) return;
    this.detail = want;
    this.rig.swap(this.sp[want].geo, this.sp[want].mat);
  }

  /* ----- 걷는 공룡 ----- */
  walk(dt, jeep, honk) {
    const p = this.pos, A = this.act;
    const jx = jeep.pos.x - p.x, jz = jeep.pos.z - p.z, toJeep = Math.hypot(jx, jz);
    const fast = Math.abs(jeep.speed);
    if ((this.shy && toJeep < 6 + this.radius + fast * 0.7 && fast > 2.5) || (honk && this.shy && toJeep < 34)) {
      // 작은 공룡과 아기는 놀라서 도망가요
      const l = toJeep || 1, side = this.rnd() - 0.5;
      const ax = -jx / l + (jz / l) * side, az = -jz / l - (jx / l) * side;
      for (const k of [16, 9, 5]) {
        const fx = p.x + ax * k, fz = p.z + az * k;
        if (heightAt(fx, fz) > (this.herd.water ? -0.8 : 0.3)) { this.target.set(fx, 0, fz); this.state = "flee"; this.timer = 3.5; break; }
      }
    } else if (honk && toJeep < 60 + this.len) {
      this.state = "look";
      this.timer = 3 + this.rnd() * 2.5;
    } else if (toJeep < this.radius + jeep.radius + 1.6 && fast > 1 && this.state !== "flee") {
      // 차가 바로 옆에 오면 비켜 줘요
      const l = toJeep || 1;
      this.target.set(p.x - (jx / l) * (4 + this.radius), 0, p.z - (jz / l) * (4 + this.radius));
      this.state = "walk";
      this.timer = 4;
    }
    this.timer -= dt;
    let speed = 0, turn = 0;
    A.graze = 0;
    A.lookX = 0;
    A.lookY = 0;
    const watching = toJeep < 18 + this.radius * 3;
    if (this.state === "idle" || this.state === "look") {
      if (this.timer <= 0) {
        if (this.rnd() < 0.55 || Math.hypot(this.herd.at.x - p.x, this.herd.at.z - p.z) > this.herd.spread * 1.25) {
          this.herd.point(this.target);
          this.state = "walk";
          this.timer = 40;
        } else {
          this.state = "idle";
          this.timer = 5 + this.rnd() * 9;
        }
        this.mood = this.rnd();
      }
      const a = wrap(Math.atan2(jx, jz) - this.yaw);
      if (this.state === "look" || (watching && this.mood > 0.4)) {
        // 차를 쳐다봐요. 등 뒤에 있으면 몸을 돌려요
        A.lookY = clamp(a, -1, 1);
        A.lookX = this.len > 7 ? -0.12 : 0.1;
        if (Math.abs(a) > 1.1) turn = Math.sign(a) * 0.35;
      } else if (this.plant && this.mood < 0.72) {
        A.graze = this.data.group === "sauro" && this.mood > 0.4 ? 0 : 1; // 목 긴 공룡은 높은 나뭇잎도 먹어요
        if (!A.graze) A.lookX = 0.35;
      } else A.lookY = Math.sin((this.t0 + performance.now() / 1000) * 0.5) * 0.7;
    } else {
      const dx = this.target.x - p.x, dz = this.target.z - p.z, d = Math.hypot(dx, dz);
      if (d < 0.6 + this.radius * 0.5 || this.timer <= 0) {
        this.state = "idle";
        this.timer = 5 + this.rnd() * 12;
        this.mood = this.rnd();
      } else {
        const run = this.state === "flee", diff = wrap(Math.atan2(dx, dz) - this.yaw);
        const rate = (run ? 2.6 : 0.75) / (1 + this.len * 0.03);
        turn = clamp(diff * 2, -rate, rate);
        speed = (run ? this.runSpeed : this.walkSpeed) * (this.baby ? 1.25 : 1) * clamp(1.25 - Math.abs(diff) * 0.7, 0.25, 1);
        if (watching) A.lookY = clamp(wrap(Math.atan2(jx, jz) - this.yaw), -0.6, 0.6);
      }
    }
    // 갑자기 서거나 뛰지 않게
    this.speed += clamp(speed - this.speed, -dt * 3.5, dt * (this.state === "flee" ? 9 : 1.6));
    if (this.speed < 0.02 && speed === 0) this.speed = 0;
    this.yaw = wrap(this.yaw + turn * dt * (speed ? 1 : 0.8));
    A.turn = clamp(turn * 1.2, -1, 1);
    if (this.speed > 0) {
      step.x = p.x + Math.sin(this.yaw) * this.speed * dt;
      step.z = p.z + Math.cos(this.yaw) * this.speed * dt;
      // 멀리 있는 공룡은 여섯 번에 한 번만 살펴요
      const every = toJeep < 160 ? 1 : 6;
      this.beat = (this.beat + 1) % every;
      if (!this.beat) {
        const t = dt * every;
        this.deep = this.dodge(step, t * 1.1, Math.max(this.speed, 0.7) * t * 1.4);
        // 막혀서 나아가지 못하면 다른 곳으로
        const go = (step.x - p.x) * Math.sin(this.yaw) + (step.z - p.z) * Math.cos(this.yaw);
        this.stuck = go < this.speed * dt * 0.3 ? this.stuck + t : 0;
        if (this.stuck > 1.6) { this.stuck = 0; this.herd.point(this.target); }
      }
      const nx = step.x, nz = step.z;
      const h = heightAt(nx, nz), low = this.herd.water ? -1.1 : 0.25;
      if (h > low || h > p.y) { p.x = nx; p.z = nz; } else { this.state = "idle"; this.timer = 1; this.herd.point(this.target); }
    } else if (turn || this.deep) this.deep = this.dodge(p, dt, dt * 0.6);
    // 땅의 기울기에 맞추기
    const L = this.len * 0.24, s = Math.sin(this.yaw), c = Math.cos(this.yaw), four = this.sp.model.legs.length === 4;
    const hf = heightAt(p.x + s * L, p.z + c * L), hb = heightAt(p.x - s * L, p.z - c * L), hm = heightAt(p.x, p.z);
    const want = -Math.atan2(hf - hb, 2 * L) * (four ? 0.95 : 0.3);
    this.pitch += (want - this.pitch) * Math.min(1, dt * 4);
    const y = (four ? (hf + hb) / 2 : hm) - 0.012 * this.len;
    p.y = Math.abs(p.y - y) > 3 ? y : p.y + (y - p.y) * Math.min(1, dt * 8);
    this.roll = 0;
  }

  /* ----- 바다 동물 ----- */
  swim(dt, time, jeep, honk, fx) {
    const d = this.data, p = this.pos, small = d.len < 6;
    const v = d.id === "archelon" ? 1.3 : small ? 5.5 : 3.6;
    const wob = Math.sin(time * 0.13 + this.t0) * 0.35;
    const px = p.x, pz = p.z;
    this.a += (this.dir * v * dt) / this.r;
    p.x = BAY.x + Math.cos(this.a) * this.r * 1.15;
    p.z = BAY.z + Math.sin(this.a) * this.r * (0.8 + wob * 0.3);
    if (px || pz) this.yaw += wrap(Math.atan2(p.x - px, p.z - pz) - this.yaw) * Math.min(1, dt * 5);
    this.speed = v;
    // 숨 쉬러 올라온 고래처럼 등과 머리가 물 위로 나왔다 들어갔다 해요
    const body = this.sp.high * this.scale, [deep, wave] = FLOAT[d.id] || [-0.03, 0.03];
    let y = this.scale * (deep + Math.sin(time * 0.35 + this.t0) * wave);
    this.pitch = -Math.cos(time * 0.35 + this.t0) * 0.05;
    this.next -= dt;
    const near2 = Math.hypot(jeep.pos.x - p.x, jeep.pos.z - p.z) < 120;
    const jumper = d.id === "ophthalmosaurus" || d.id === "mosasaurus";
    if (jumper && this.leap < 0 && near2 && (this.next < 0 || (honk && this.next < 12))) {
      this.leap = 0;
      this.vy = Math.sqrt(2 * 9.8 * d.len * (small ? 0.62 : 0.4));
      fx?.splash(p.x, p.z, d.len * 0.3);
    }
    if (this.leap >= 0) {
      this.leap += dt;
      const g = 9.8, t = this.leap, end = (2 * this.vy) / g;
      const q = clamp(t / end, 0, 1);
      y = y * (1 - Math.sin(q * Math.PI)) + Math.max(0, this.vy * t - (g / 2) * t * t) - body * 0.35 * Math.sin(q * Math.PI);
      this.pitch = -Math.atan2(this.vy - g * t, v * 1.6) * 0.8;
      if (q >= 1) { this.leap = -1; this.next = 10 + this.rnd() * 14; fx?.splash(p.x, p.z, d.len * 0.42); }
    }
    p.y += (y - p.y) * Math.min(1, dt * (this.leap >= 0 ? 14 : 2.5));
    this.act.turn = this.dir * -0.25;
    this.act.lookY = 0;
    this.act.lookX = d.id === "elasmosaurus" ? 0.2 + 0.16 * Math.sin(time * 0.21 + this.t0) : 0; // 긴 목을 물 위로 들었다 내렸다
    this.roll = this.dir * -0.06;
  }

  /* ----- 날아다니는 동물 ----- */
  soar(dt, time, jeep) {
    const p = this.pos, sky = this.data.zone === "sky";
    const v = sky ? 7 + this.data.len * 0.35 : 5.5;
    if (sky) {
      // 천천히 차를 따라와서 언제나 올려다볼 수 있어요
      const dx = jeep.pos.x - this.cx, dz = jeep.pos.z - this.cz, l = Math.hypot(dx, dz);
      if (l > 30) { const k = Math.min(l - 30, 5 * dt); this.cx += (dx / l) * k; this.cz += (dz / l) * k; }
    }
    const r = this.r * (1 + 0.22 * Math.sin(time * 0.11 + this.t0)), px = p.x, pz = p.z;
    this.a += (this.dir * v * dt) / r;
    p.x = this.cx + Math.cos(this.a) * r;
    p.z = this.cz + Math.sin(this.a) * r;
    const floor = Math.max(0, heightAt(p.x, p.z)), want = floor + this.alt + Math.sin(time * 0.23 + this.t0) * this.alt * 0.22;
    const up = clamp(want - p.y, -3, 4);
    if (!px && !pz) p.y = want;
    p.y += up * dt * 0.7;
    if (px || pz) this.yaw = Math.atan2(p.x - px, p.z - pz);
    const cycle = (time * (this.data.len < 2 ? 1.6 : 1) + this.t0) % 11;
    this.act.flap = cycle < 4.2 || up > 1.5;
    this.act.flapRate = clamp(3.4 / Math.sqrt(this.data.len), 0.8, 3.2);
    this.pitch = -clamp(up * 0.06, -0.2, 0.25);
    this.roll = this.dir * clamp((v * v) / (r * 9.8), 0.12, 0.45);
    this.act.lookY = this.dir * -0.2;
    this.speed = v;
  }
}
const near = [], step = { x: 0, z: 0 };

/* ---------- 공원 전체 ---------- */
export class DinoPark {
  constructor(scene, list, tier) {
    this.scene = scene;
    this.tier = tier; // low 옛 기기 / mid 아이패드·휴대폰 / high 컴퓨터
    this.list = list;
    this.dinos = [];
    this.herds = [];
    this.species = new Map();
    this.time = 0;
    this.honkT = 0;
    this.fr = new THREE.Frustum();
    this.pm = new THREE.Matrix4();
    this.ball = new THREE.Sphere();
    this.far = tier === "low" ? 230 : tier === "mid" ? 330 : 520;
    this.hiFar = tier === "mid" ? 55 : 95;
    this.hiMax = tier === "mid" ? 5 : 14; // 고운 모델을 한꺼번에 몇 종까지 둘지
    let s = 7;
    this.rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }

  async load(base, onProgress) {
    this.base = base;
    let done = 0;
    const queue = this.list.map((d) => new Species(d));
    // 한꺼번에 너무 많이 받지 않게 여섯 줄로
    const all = [...queue];
    await Promise.all([...Array(6)].map(async () => {
      while (queue.length) {
        const sp = queue.shift();
        try {
          await sp.loadLow(base, this.tier);
          this.species.set(sp.d.id, sp);
        } catch (e) { console.warn(`${sp.d.id}: 3D 모델이 없어요`, e.message); }
        onProgress?.(++done / all.length);
      }
    }));
    this.list = this.list.filter((d) => this.species.has(d.id));
    for (const d of this.list) {
      const sp = this.species.get(d.id), herd = new Herd(sp, this.rnd);
      this.herds.push(herd);
      const n = this.tier === "low" ? Math.ceil(d.count * 0.6) : d.count;
      for (let i = 0; i < n; i++) {
        // 가벼운 모드에서도 아기는 남겨 둬요
        const dino = new Dino(sp, herd, i === n - 1 ? d.count - 1 : i, this.rnd);
        herd.members.push(dino);
        this.dinos.push(dino);
      }
    }
  }

  honk() { this.honkT = 0.1; }

  update(dt, jeep, camera, fx) {
    this.time += dt;
    const honk = this.honkT > 0, time = this.time;
    this.honkT -= dt;
    for (const h of this.herds) if ((h.timer -= dt) < 0) h.move();
    for (const d of this.dinos) {
      if (d.kind === "walker") d.walk(dt, jeep, honk);
      else if (d.kind === "swimmer") d.swim(dt, time, jeep, honk, fx);
      else d.soar(dt, time, jeep);
    }
    this.separate(jeep);
    this.show(dt, time, camera);
  }

  // 서로 겹치지 않게 살짝 밀기 (같은 구역끼리만 견줘요)
  separate(jeep) {
    const w = this.walkers || (this.walkers = this.dinos.filter((d) => d.kind === "walker"));
    for (let i = 0; i < w.length; i++) {
      const a = w[i];
      if (Math.abs(a.pos.x - jeep.pos.x) + Math.abs(a.pos.z - jeep.pos.z) > 260) continue;
      for (let j = i + 1; j < w.length; j++) {
        const b = w[j];
        if (a.data.zone !== b.data.zone) continue;
        const dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z, min = (a.radius + b.radius) * 1.15;
        if (Math.abs(dx) > min || Math.abs(dz) > min) continue;
        const d = Math.hypot(dx, dz);
        if (d >= min || d < 1e-3) continue;
        // 작은 쪽이 더 많이 비켜요
        const k = a.radius / (a.radius + b.radius), push = Math.min(min - d, 0.12);
        a.pos.x -= (dx / d) * push * (1 - k); a.pos.z -= (dz / d) * push * (1 - k);
        b.pos.x += (dx / d) * push * k; b.pos.z += (dz / d) * push * k;
      }
    }
    // 차가 부딪히는 공룡
    const o = jeep.obstacles;
    o.length = 0;
    for (const d of w) if (Math.abs(d.pos.x - jeep.pos.x) < 30 && Math.abs(d.pos.z - jeep.pos.z) < 30) o.push({ x: d.pos.x, z: d.pos.z, r: d.radius * 0.8 });
  }

  // 보이는 공룡만 움직이고 그려요
  show(dt, time, camera) {
    const { fr, ball, tier } = this, C = camera.position;
    fr.setFromProjectionMatrix(this.pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    const want = [];
    for (const d of this.dinos) {
      const dist = d.pos.distanceTo(C), size = d.len / Math.max(1, dist);
      ball.center.set(d.pos.x, d.pos.y + d.sp.high * d.scale * 0.45, d.pos.z);
      ball.radius = d.len * 0.62;
      const seen = dist < this.far && size > (tier === "low" ? 0.02 : 0.01) && (fr.intersectsSphere(ball) || (tier === "high" && dist < 45));
      d.dist = dist;
      if (seen !== d.visible) {
        d.visible = seen;
        if (seen) { d.ensureRig(tier !== "low"); this.scene.add(d.rig.root); d.lag = 1; } else this.scene.remove(d.rig.root);
      }
      if (!seen) continue;
      const root = d.rig.root;
      root.position.copy(d.pos);
      root.rotation.set(d.pitch, d.yaw, d.roll);
      // 멀리 있으면 몇 프레임에 한 번만 자세를 바꿔요
      d.lag += dt;
      const every = size > 0.12 ? 1 : size > 0.05 ? 2 : tier === "low" ? 4 : 3;
      if (++d.skip >= every || d.lag > 0.5) {
        d.rig.update(Math.min(d.lag, 0.1), time, d.speed / d.scale, d.act);
        d.skip = 0;
        d.lag = 0;
      }
      if (tier !== "low") {
        const close = dist < this.hiFar + d.len * 2;
        if (close) { d.sp.lastUsed = time; want.push([dist, d.sp]); }
        d.setDetail(close);
        d.rig.mesh.castShadow = dist < 75;
      }
    }
    if (tier === "low" || (this.checkT = (this.checkT || 0) - dt) > 0) return;
    this.checkT = 0.4;
    // 가까운 종부터 고운 모델 불러오기, 오래 안 본 종은 내려놓기
    const loaded = [...this.species.values()].filter((s) => s.hi);
    if (loaded.length > this.hiMax) {
      const old = loaded.filter((s) => time - s.lastUsed > 4).sort((a, b) => a.lastUsed - b.lastUsed)[0];
      if (old) {
        for (const d of this.dinos) if (d.sp === old && d.rig) d.setDetail(false);
        old.dropHigh();
      }
    }
    if ([...this.species.values()].filter((s) => s.busy).length >= 2) return;
    const next = want.sort((a, b) => a[0] - b[0]).map((w) => w[1]).find((s) => !s.hi && !s.busy && !s.failed);
    if (next) next.loadHigh(this.base, tier);
  }

  // 차에서 가장 가까운 공룡
  nearest(pos, maxDist) {
    let best = null, bd = maxDist;
    for (const d of this.dinos) {
      const bonus = d.kind === "flyer" ? 14 + d.alt * 0.4 : d.kind === "swimmer" ? 45 : 0;
      const dist = Math.hypot(d.pos.x - pos.x, d.pos.z - pos.z) - d.radius - d.len * 0.12 - bonus;
      if (dist < bd) { bd = dist; best = d; }
    }
    return best ? { dino: best, dist: bd } : null;
  }

  // 화면을 누른 곳의 공룡 (땅에 가려진 공룡은 빼고, 조금 빗나가도 골라 줘요)
  pick(camera, x, y, w, h) {
    const v = new THREE.Vector3(), dir = new THREE.Vector3();
    const focal = h / 2 / Math.tan((camera.fov * Math.PI) / 360);
    let best = null, bs = 1e9;
    for (const d of this.dinos) {
      if (!d.visible) continue;
      let miss = 1e9;
      const s = Math.sin(d.yaw), c = Math.cos(d.yaw), mid = d.sp.high * d.scale * 0.5;
      for (const k of [-0.4, -0.2, 0, 0.2, 0.42]) {
        const kk = d.kind === "flyer" ? k * 0.6 : k;
        v.set(d.pos.x + s * kk * d.len, d.pos.y + mid * (k === 0.42 ? 1.4 : 1), d.pos.z + c * kk * d.len);
        const z = v.distanceTo(camera.position);
        v.project(camera);
        if (v.z > 1) continue;
        const r = (d.kind === "flyer" ? d.len * 0.3 : Math.max(mid, d.radius) * 0.8) * (focal / z);
        miss = Math.min(miss, Math.hypot((v.x * 0.5 + 0.5) * w - x, (-v.y * 0.5 + 0.5) * h - y) - r);
      }
      if (miss > 34) continue;
      dir.set(d.pos.x, d.pos.y + mid, d.pos.z).sub(camera.position);
      const far = dir.length();
      if (d.kind === "walker" && rayGround(camera.position, dir.normalize(), far - d.radius) < far - d.radius - 1) continue;
      const score = Math.max(0, miss) * 4 + d.dist;
      if (score < bs) { bs = score; best = d; }
    }
    return best;
  }

  // 그 종에서 가장 가까운 한 마리
  find(id, from) {
    let best = null, bd = Infinity;
    for (const d of this.dinos) if (d.data.id === id && !d.baby) {
      const dist = Math.hypot(d.pos.x - from.x, d.pos.z - from.z);
      if (dist < bd) { bd = dist; best = d; }
    }
    return best;
  }
}
