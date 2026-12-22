// 백과사전의 "3D로 보기": 공룡 한 마리를 돌려 보고, 걷고 뛰고 먹는 모습을 봐요
import * as THREE from "three";
import { loadGLB, loadTexture } from "./glb.js";
import { RigModel, RigInstance } from "./rig.js";
import { dressSkin } from "./skin.js";
import { isOld as OLD } from "./device.js";

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

class DinoViewer {
  constructor(canvas) {
    this.canvas = canvas;
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }));
    r.setPixelRatio(Math.min(devicePixelRatio || 1, OLD ? 1.25 : 2));
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.3;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(30, 1, 0.05, 60);
    const sun = new THREE.DirectionalLight("#fff0d8", 3.0);
    sun.position.set(2.2, 4, 2.4);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -1, right: 1, top: 1, bottom: -1, near: 1, far: 9 });
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.004;
    const rim = new THREE.DirectionalLight("#bcd8ff", 0.9);
    rim.position.set(-3, 2, -3);
    this.scene.add(sun, rim, new THREE.HemisphereLight("#f2f6ff", "#b5a682", 2.1));
    const floor = new THREE.Mesh(new THREE.CircleGeometry(3, 40).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: 0.32 }));
    floor.receiveShadow = true;
    this.floor = floor;
    this.scene.add(floor);
    this.yaw = 0.9;
    this.pitch = 0.16;
    this.dist = 3;
    this.spin = 0.25;
    this.mode = "idle";
    this.drag = new Map();
    canvas.style.touchAction = "none";
    canvas.addEventListener("pointerdown", (e) => { canvas.setPointerCapture?.(e.pointerId); this.drag.set(e.pointerId, [e.clientX, e.clientY]); this.spin = 0; });
    canvas.addEventListener("pointermove", (e) => this.move(e));
    for (const n of ["pointerup", "pointercancel"]) canvas.addEventListener(n, (e) => this.drag.delete(e.pointerId));
    canvas.addEventListener("wheel", (e) => { e.preventDefault(); this.zoom(Math.exp(e.deltaY * 0.0012)); }, { passive: false });
    this.tick = this.tick.bind(this);
  }
  move(e) {
    const p = this.drag.get(e.pointerId);
    if (!p) return;
    if (this.drag.size === 1) {
      this.yaw -= (e.clientX - p[0]) * 0.008;
      this.pitch = clamp(this.pitch + (e.clientY - p[1]) * 0.005, -0.1, 1.3);
    } else {
      const other = [...this.drag].find(([id]) => id !== e.pointerId)[1];
      const a = Math.hypot(p[0] - other[0], p[1] - other[1]), b = Math.hypot(e.clientX - other[0], e.clientY - other[1]);
      if (b > 10) this.zoom(a / b);
    }
    this.drag.set(e.pointerId, [e.clientX, e.clientY]);
  }
  zoom(k) { this.dist = clamp(this.dist * k, this.fit * 0.35, this.fit * 1.5); }

  async open(base, d) {
    this.stop();
    const job = (this.job = {});
    const get = (s, fine) => Promise.all([loadGLB(`${base}/${d.id}${s}.glb`), loadTexture(`${base}/${d.id}${s}.webp`, { aniso: 8 }), fine ? loadTexture(`${base}/${d.id}_n.webp`, { srgb: false }) : null]);
    // 고운 모델을 못 받으면(인터넷이 없을 때) 테마파크가 저장해 둔 가벼운 모델이라도 보여 줘요
    const [glb, map, normalMap] = OLD ? await get("_lo") : await get("", true).catch(() => get("_lo"));
    const skin = await dressSkin(new THREE.MeshStandardMaterial({ map, normalMap }), d, `${base}/../world`);
    if (this.job !== job) return; // 그새 다른 공룡을 열었어요
    const model = new RigModel(glb);
    this.rig = new RigInstance(model, skin, { shadow: true });
    this.scene.add(this.rig.root);
    const { lo, hi } = model;
    this.mid = (hi[1] + lo[1]) / 2;
    this.size = Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]);
    this.kind = model.kind;
    const air = this.kind === "ptero" || !model.style;
    this.floor.position.y = air ? lo[1] - 0.25 : 0;
    this.leg = model.legLen || 0.3;
    this.fit = this.dist = this.size * 2.05;
    this.yaw = 0.9;
    this.pitch = air ? 0.35 : 0.14;
    this.spin = 0.25;
    this.mode = "idle";
    this.last = performance.now();
    this.time = 0;
    this.on = true;
    requestAnimationFrame(this.tick);
  }
  act(mode) { this.mode = mode; }
  stop() {
    this.on = false;
    this.job = null;
    if (!this.rig) return;
    this.scene.remove(this.rig.root);
    const m = this.rig.mesh.material;
    m.map?.dispose();
    m.normalMap?.dispose();
    m.dispose();
    this.rig.mesh.geometry.dispose();
    this.rig.dispose();
    this.rig = null;
  }
  tick(now) {
    if (!this.on) return;
    requestAnimationFrame(this.tick);
    this.draw((now - this.last) / 1000);
    this.last = now;
  }
  draw(sec) {
    const dt = clamp(sec, 0, 0.05), w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (!w || !h) return;
    if (this.w !== w || this.h !== h) {
      this.renderer.setSize(w, h, false);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      Object.assign(this, { w, h });
    }
    this.time += dt;
    this.yaw += this.spin * dt;
    const speed = { walk: 0.85, run: 3.1 }[this.mode] || 0;
    this.rig.update(dt, this.time, speed * this.leg, {
      graze: this.mode === "eat" ? 1 : 0, lookY: this.mode === "idle" ? Math.sin(this.time * 0.6) * 0.5 : 0, flap: this.mode !== "idle", flapRate: this.mode === "run" ? 1.9 : 1.1,
    });
    const k = w < h ? h / w : 1, D = this.dist * (k > 1 ? Math.min(1.9, k) : 1);
    this.camera.position.set(Math.sin(this.yaw) * Math.cos(this.pitch) * D, this.mid + Math.sin(this.pitch) * D, Math.cos(this.yaw) * Math.cos(this.pitch) * D);
    this.camera.lookAt(0, this.mid, 0);
    this.renderer.render(this.scene, this.camera);
  }
}
window.DinoViewer = DinoViewer;
