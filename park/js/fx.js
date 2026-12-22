// 먼지, 물보라, 화산 연기, (옛 기기용) 발밑 그늘
import * as THREE from "three";
import { WORLD, land } from "./land.js";

function softTexture() {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 64;
  const c = cv.getContext("2d");
  const g = c.createRadialGradient(32, 32, 2, 32, 32, 31);
  g.addColorStop(0, "rgba(255,255,255,0.95)");
  g.addColorStop(0.45, "rgba(255,255,255,0.5)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = g;
  c.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(cv);
}

export class Particles {
  constructor(scene, { max = 260 } = {}) {
    this.max = max;
    this.list = [];
    this.pos = new Float32Array(max * 3);
    this.col = new Float32Array(max * 4);
    this.size = new Float32Array(max);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("aCol", new THREE.BufferAttribute(this.col, 4).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("aSize", new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    this.uniforms = { tDot: { value: softTexture() }, uPx: { value: 600 } };
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: this.uniforms, transparent: true, depthWrite: false,
      vertexShader: `attribute vec4 aCol; attribute float aSize; uniform float uPx; varying vec4 vCol;
void main() { vCol = aCol; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_PointSize = min(aSize * uPx / max(-p.z, 0.1), 500.0); }`,
      fragmentShader: `uniform sampler2D tDot; varying vec4 vCol;
void main() { float a = texture2D(tDot, gl_PointCoord).a * vCol.a; if (a < 0.004) discard; gl_FragColor = vec4(vCol.rgb, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
    }));
    this.points.frustumCulled = false;
    this.points.renderOrder = 8;
    scene.add(this.points);
    this.smokeT = 0;
  }
  add(p) { if (this.list.length < this.max) this.list.push({ t: 0, vx: 0, vy: 0, vz: 0, g: 0, drag: 0, grow: 0, ...p }); }

  dust(x, y, z, k, wet) {
    const r = Math.random;
    this.add({ x: x + (r() - 0.5) * 0.4, y: y + 0.15, z: z + (r() - 0.5) * 0.4, vx: (r() - 0.5) * 0.8, vy: 0.5 + r() * 0.8, vz: (r() - 0.5) * 0.8, life: 0.8 + r() * 0.7, size: 0.5 + r() * 0.5, grow: 1.5,
      c: wet ? [0.75, 0.84, 0.86] : [0.52, 0.42, 0.29], a: (wet ? 0.5 : 0.26) * k, drag: 1.2 });
  }
  splash(x, z, r) {
    for (let i = 0; i < 34; i++) {
      const a = Math.random() * 6.283, v = 1.2 + Math.random() * 2.4 * Math.sqrt(r);
      this.add({ x: x + Math.cos(a) * r * 0.5, y: 0.1, z: z + Math.sin(a) * r * 0.5, vx: Math.cos(a) * v, vy: 2 + Math.random() * 3.6 * Math.sqrt(r), vz: Math.sin(a) * v, g: 9, life: 0.7 + Math.random() * 0.8, size: 0.35 + Math.random() * r * 0.5, grow: 0.9, c: [0.86, 0.93, 0.95], a: 0.6 });
    }
  }
  // 화산 연기
  smoke(dt, v, top) {
    this.smokeT -= dt;
    if (this.smokeT > 0) return;
    this.smokeT = 0.5;
    const r = Math.random;
    const s = 0.24 + r() * 0.12;
    this.add({ x: v.x + (r() - 0.5) * 9, y: top, z: v.z + (r() - 0.5) * 9, vx: 1.6 + r() * 0.8, vy: 4.2 + r() * 1.6, vz: 0.6 + r() * 0.5, life: 15 + r() * 6, size: 13 + r() * 6, grow: 2.6, c: [s, s * 0.95, s * 0.92], a: 0.42, drag: 0.03, soft: true });
  }
  update(dt, camera, height) {
    this.uniforms.uPx.value = height / (2 * Math.tan((camera.fov * Math.PI) / 360));
    let n = 0;
    const L = this.list;
    for (let i = L.length - 1; i >= 0; i--) {
      const p = L[i];
      p.t += dt;
      if (p.t > p.life) { L[i] = L[L.length - 1]; L.pop(); continue; }
      const k = Math.max(0, 1 - p.drag * dt);
      p.vx *= k; p.vz *= k; p.vy = p.vy * k - p.g * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
    }
    for (const p of L) {
      const q = p.t / p.life;
      this.pos.set([p.x, p.y, p.z], n * 3);
      this.col.set([p.c[0], p.c[1], p.c[2], p.a * (p.soft ? Math.min(1, q * 5) : 1) * (1 - q) ** 1.3], n * 4);
      this.size[n++] = p.size * (1 + p.grow * q);
    }
    const g = this.points.geometry;
    g.setDrawRange(0, n);
    this.points.visible = n > 0;
    if (n) for (const a of ["position", "aCol", "aSize"]) g.attributes[a].needsUpdate = true;
  }
}

// 그림자를 끈 옛 기기에서 공룡과 차 밑에 그늘을 깔아요 (땅 모양을 따라가요)
export class Blobs {
  constructor(scene, max = 22) {
    const g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(2, 2, 8, 8).rotateX(-Math.PI / 2);
    g.setAttribute("position", q.attributes.position);
    g.setIndex(q.index);
    this.a = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4).setUsage(THREE.DynamicDrawUsage);
    this.b = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute("aA", this.a);
    g.setAttribute("aB", this.b);
    const n = WORLD.n;
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -8,
      uniforms: { tHeight: land.uniforms.tHeight },
      vertexShader: `attribute vec4 aA; attribute vec3 aB; uniform highp sampler2D tHeight; varying vec2 vP; varying float vK;
float hAt(vec2 p) { vec2 q = (p + ${(WORLD.size / 2).toFixed(1)}) / ${(WORLD.size / (n - 1)).toFixed(1)}, f = fract(q); ivec2 i = ivec2(floor(q));
  return mix(mix(texelFetch(tHeight, i, 0).r, texelFetch(tHeight, i + ivec2(1, 0), 0).r, f.x), mix(texelFetch(tHeight, i + ivec2(0, 1), 0).r, texelFetch(tHeight, i + ivec2(1, 1), 0).r, f.x), f.y); }
void main() { vP = position.xz; vK = aB.z; vec2 l = position.xz * aB.xy; vec2 w = aA.xy + vec2(l.x * aA.z + l.y * aA.w, l.y * aA.z - l.x * aA.w);
  gl_Position = projectionMatrix * viewMatrix * vec4(w.x, max(hAt(w), 0.0) + 0.07, w.y, 1.0); }`,
      fragmentShader: `varying vec2 vP; varying float vK; void main() { float d = 1.0 - clamp(length(vP), 0.0, 1.0); gl_FragColor = vec4(0.02, 0.03, 0.01, d * d * (3.0 - 2.0 * d) * vK); }`,
    }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 2;
    this.max = max;
    scene.add(this.mesh);
  }
  update(items) {
    let n = 0;
    for (const o of items) {
      if (n >= this.max) break;
      this.a.setXYZW(n, o.x, o.z, Math.cos(o.yaw), Math.sin(o.yaw));
      this.b.setXYZ(n++, o.w, o.l, o.k ?? 0.62);
    }
    this.mesh.geometry.instanceCount = n;
    this.mesh.visible = n > 0;
    this.a.needsUpdate = this.b.needsUpdate = true;
  }
}
