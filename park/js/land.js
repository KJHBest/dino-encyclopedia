// 섬의 땅: 높이, 재질 섞기, 거리별로 거칠어지는 땅 조각 (park/tools/terrain.py가 구운 자료를 써요)
import * as THREE from "three";
import WORLD_DATA from "../models/world/world.json";

export const WORLD = WORLD_DATA;
export const ZONES = WORLD.zones;
const N = WORLD.n, HALF = WORLD.size / 2, STEP = WORLD.size / (N - 1); // 513칸, 2m 간격
let H = null; // Float32Array 높이(m)

/* ---------- 높이 ---------- */
export function heightAt(x, z) {
  const u = Math.max(0, Math.min(N - 1.001, (x + HALF) / STEP)), v = Math.max(0, Math.min(N - 1.001, (z + HALF) / STEP));
  const i = u | 0, j = v | 0, f = u - i, g = v - j, k = j * N + i;
  return (H[k] * (1 - f) + H[k + 1] * f) * (1 - g) + (H[k + N] * (1 - f) + H[k + N + 1] * f) * g;
}
/* ---------- 바다 전망대 다리 ---------- */
const P = WORLD.pier, pl = Math.hypot(P.x2 - P.x, P.z2 - P.z);
// 입구 문: 광장에서 북쪽 길로 나가는 곳. 차는 문 앞 23m에서 문을 보며 출발해요
export const GATE = { x: -6, z: 3.5, yaw: 0.83, half: 7.4, start: 23 };
export const PIER = { y: 1.9, w: 3.6, end: 9.5, dx: (P.x2 - P.x) / pl, dz: (P.z2 - P.z) / pl, x: P.x - (P.x2 - P.x) * 0.42, z: P.z - (P.z2 - P.z) * 0.42, len: pl * 1.95 };
// 큰길에서 다리로 가는 길목과 다리 자리인가요? 여기에는 나무와 바위를 심지 않아요 (r: 더 비워 둘 폭)
let pierWay = null;
export function onPierWay(x, z, r = 0) {
  const ax = x - PIER.x, az = z - PIER.z, along = ax * PIER.dx + az * PIER.dz, side = Math.abs(ax * PIER.dz - az * PIER.dx);
  if (along > -40 && along < PIER.len + 20 && side < 40) {
    if (along > -3 && along < PIER.len + PIER.end && side < PIER.w + r) return true;
    if (!pierWay) { const q = nearestRoad(PIER.x, PIER.z); pierWay = { x: q.x - PIER.x, z: q.z - PIER.z }; }
    const t = Math.min(1, Math.max(0, (ax * pierWay.x + az * pierWay.z) / (pierWay.x ** 2 + pierWay.z ** 2)));
    return Math.hypot(ax - pierWay.x * t, az - pierWay.z * t) < PIER.w + r;
  }
  return false;
}
// 차가 다니는 높이: 땅, 또는 다리 위
export function driveHeight(x, z, margin = 0) {
  const h = heightAt(x, z), ax = x - PIER.x, az = z - PIER.z;
  const along = ax * PIER.dx + az * PIER.dz, side = Math.abs(ax * PIER.dz - az * PIER.dx);
  const deck = (along > 0 && along < PIER.len && side < PIER.w - margin) || Math.hypot(along - PIER.len, side) < PIER.end - margin;
  return deck ? Math.max(h, PIER.y) : h;
}
// 다리 난간: 안에서 밖으로도, 밖에서 안으로도 못 지나가요. 부딪히면 난간 옆으로 미끄러진 자리를 돌려줘요
export const RAIL = 3; // 난간이 시작되는 곳 (다리 들머리에서 몇 m)
export function pierRail(x, z, px, pz, r) {
  const D = PIER, along = (x - D.x) * D.dx + (z - D.z) * D.dz, side = (x - D.x) * D.dz - (z - D.z) * D.dx;
  if (along < RAIL || along > D.len - D.end * 0.82 || Math.abs(side) > D.w + r) return null;
  const was = (px - D.x) * D.dz - (pz - D.z) * D.dx, wall = D.w - 0.05;
  let to = side;
  if (Math.abs(was) < wall) to = Math.sign(side) * Math.min(Math.abs(side), Math.max(0.3, wall - r));
  else to = Math.sign(was) * (wall + r);
  return to === side ? null : [D.x + D.dx * along + D.dz * to, D.z + D.dz * along - D.dx * to];
}
// 화면에서 쏜 선이 땅에 닿는 거리 (안 닿으면 Infinity)
export function rayGround(o, d, max = 600) {
  let t = 0;
  for (let i = 0; i < 200 && t < max; i++) {
    const h = o.y + d.y * t - Math.max(0, heightAt(o.x + d.x * t, o.z + d.z * t));
    if (h < 0.05) return t;
    t += Math.max(0.4, h * 0.6);
  }
  return Infinity;
}
// 가장 가까운 길까지의 거리와 그 자리
export function nearestRoad(x, z) {
  let best = null, bd = Infinity;
  for (const r of WORLD.roads) r.pts.forEach((p, i) => {
    const d = Math.hypot(p[0] - x, p[1] - z);
    if (d < bd) { bd = d; best = { x: p[0], z: p[1], road: r, i, d }; }
  });
  best.d = bd;
  return best;
}
// 길까지의 거리(m)를 4m 칸으로 미리 재 두기. 24m보다 멀면 24.
let roadGrid = null;
export function roadDist(x, z) {
  const n = 257, g = 4;
  if (!roadGrid) {
    roadGrid = new Float32Array(n * n).fill(24);
    for (const r of WORLD.roads) for (const [px, pz] of r.pts) {
      const i0 = Math.round((px + HALF) / g), j0 = Math.round((pz + HALF) / g);
      for (let j = Math.max(0, j0 - 6); j <= Math.min(n - 1, j0 + 6); j++) for (let i = Math.max(0, i0 - 6); i <= Math.min(n - 1, i0 + 6); i++) {
        const d = Math.hypot(i * g - HALF - px, j * g - HALF - pz);
        if (d < roadGrid[j * n + i]) roadGrid[j * n + i] = d;
      }
    }
  }
  const i = Math.max(0, Math.min(n - 1, Math.round((x + HALF) / g))), j = Math.max(0, Math.min(n - 1, Math.round((z + HALF) / g)));
  return roadGrid[j * n + i];
}
export function zoneAt(x, z) {
  let best = null, bd = 1.12;
  for (const [k, q] of Object.entries(ZONES)) {
    if (k === "sky") continue;
    const d = Math.hypot(x - q.x, z - q.z) / q.r;
    if (d < bd) { bd = d; best = k; }
  }
  return best;
}

/* ---------- 그림 읽기 ---------- */
function image(url) {
  return new Promise((ok, fail) => {
    const im = new Image();
    im.onload = () => ok(im);
    im.onerror = () => fail(new Error(`${url} 그림을 못 불러왔어요`));
    im.src = url;
  });
}
export async function pixels(url, w, h) {
  const im = await image(url);
  const cv = document.createElement("canvas");
  cv.width = w || im.width;
  cv.height = h || im.height;
  const c = cv.getContext("2d", { willReadFrequently: true });
  c.drawImage(im, 0, 0, cv.width, cv.height);
  const d = c.getImageData(0, 0, cv.width, cv.height);
  cv.width = cv.height = 0; // 사파리가 메모리를 바로 돌려받게
  return d;
}
// 색 그림 + 투명도(높낮이) 그림 → 한 장으로
export async function packed(colorUrl, alphaUrl) {
  const c = await pixels(colorUrl), a = await pixels(alphaUrl, c.width, c.height);
  for (let i = 3; i < c.data.length; i += 4) c.data[i] = a.data[i - 1];
  return { data: new Uint8Array(c.data.buffer), width: c.width, height: c.height };
}
async function mapTexture(url, srgb) {
  const t = new THREE.Texture(await image(url));
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.flipY = false;
  t.generateMipmaps = srgb;
  t.minFilter = srgb ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}

export const land = { mesh: null, uniforms: null, tex: {} };

export async function loadHeights(base) {
  const buf = await fetch(`${base}/height.bin`).then((r) => { if (!r.ok) throw new Error("height.bin"); return r.arrayBuffer(); });
  const q = new Uint16Array(buf), k = (WORLD.h1 - WORLD.h0) / 65535;
  H = new Float32Array(N * N);
  for (let i = 0; i < H.length; i++) H[i] = WORLD.h0 + q[i] * k;
}

/* ---------- 땅 조각 ---------- */
const CH = 64, NC = WORLD.size / CH; // 64m 조각 16 x 16

function patch(level) {
  // 가장자리를 한 줄 더 만들어 아래로 내려요(치마): 세밀함이 다른 조각 사이의 틈을 가려요
  const n = 32 >> level, s = 2 << level, m = n + 3;
  const pos = new Float32Array(m * m * 3), idx = [];
  for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
    const a = Math.min(n, Math.max(0, i - 1)), b = Math.min(n, Math.max(0, j - 1));
    const skirt = i === 0 || j === 0 || i === m - 1 || j === m - 1;
    pos.set([a * s, skirt ? -(0.8 + level * 2.5) : 0, b * s], (j * m + i) * 3);
    if (i < m - 1 && j < m - 1) {
      const k = j * m + i;
      if ((i + j) % 2) idx.push(k, k + m, k + 1, k + 1, k + m, k + m + 1);
      else idx.push(k, k + m, k + m + 1, k, k + m + 1, k + 1);
    }
  }
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setIndex(idx);
  const off = new THREE.InstancedBufferAttribute(new Float32Array(NC * NC * 2), 2);
  off.setUsage(THREE.DynamicDrawUsage);
  g.setAttribute("aOff", off);
  g.instanceCount = 0;
  return g;
}

const FRAG_HEAD = `
varying vec3 vW;
uniform sampler2D tSplat0, tSplat1, tSplat2, tTint, tNorm;
uniform highp sampler2DArray tGround;
uniform float uTile;
float gHeight;
vec3 gNormal;
`;
// 재질 순서: 0 풀밭 1 숲 2 흙 3 모래 4 붉은흙 5 바위 6 눈 7 마른풀 (terrain.py LAYERS)
const FRAG_COLOR = `
{
  vec2 g = vW.xz / ${WORLD.size.toFixed(1)} + 0.5;
  gNormal = normalize(texture2D(tNorm, g * ${((N - 1) / N).toFixed(6)} + ${(0.5 / N).toFixed(6)}).xyz * 2.0 - 1.0);
  vec3 s0 = texture2D(tSplat0, g).rgb, s1 = texture2D(tSplat1, g).rgb, s2 = texture2D(tSplat2, g).rgb;
  // 아주 가파른 곳은 흙이나 풀 대신 바위
  float steep = smoothstep(0.80, 0.62, gNormal.y);
  s1.g = max(s1.g, steep * (1.0 - s1.r) * 0.9);
  s0 *= 1.0 - steep;
  s2 *= 1.0 - steep;
  vec2 uv = vW.xz * uTile, dx = dFdx(uv), dy = dFdy(uv);
  float far = smoothstep(14.0, 55.0, vFar);
  vec3 col = vec3(0.0);
  float sum = 0.0, hs = 0.0;
  vec4 t;
  float b;
#ifdef FAR_TILE
  // 멀리서는 큰 무늬로 바꿔 바둑판처럼 보이지 않게
  #define TAP(i) t = textureGrad(tGround, vec3(uv, i), dx, dy); if (far > 0.01) t = mix(t, textureGrad(tGround, vec3(uv * 0.23 + 0.37, i), dx * 0.23, dy * 0.23), far * 0.75);
#else
  #define TAP(i) t = textureGrad(tGround, vec3(uv, i), dx, dy);
#endif
  #define LAYER(w, i) if (w > 0.03) { TAP(i) b = w * w * (0.12 + t.a * t.a * 1.6); col += t.rgb * b; sum += b; hs += t.a * b; }
  LAYER(s0.r, 0.0)
  LAYER(s0.g, 1.0)
  LAYER(s0.b, 2.0)
  LAYER(s2.r, 3.0)
  LAYER(s1.b, 6.0)
  LAYER(s2.g, 7.0)
  // 가파른 곳은 옆에서 무늬를 입혀요 (늘어나지 않게). 크기가 다른 두 무늬를 겹쳐 되풀이가 안 보이게
  if (s1.r > 0.03 || s1.g > 0.03) {
    vec2 a = abs(gNormal.xz);
    a = a * a;
    float side = smoothstep(0.35, 0.65, a.x / (a.x + a.y + 1e-4));
    vec2 uw = vec2(side > 0.5 ? vW.z : vW.x, -vW.y) * uTile * 0.42, wx = dFdx(uw), wy = dFdy(uw);
    if (side > 0.5) { wx = dFdx(vec2(vW.z, -vW.y)) * uTile * 0.42; wy = dFdy(vec2(vW.z, -vW.y)) * uTile * 0.42; } else { wx = dFdx(vec2(vW.x, -vW.y)) * uTile * 0.42; wy = dFdy(vec2(vW.x, -vW.y)) * uTile * 0.42; }
    for (int k = 0; k < 2; k++) {
      float w = k == 0 ? s1.r : s1.g, i = k == 0 ? 4.0 : 5.0;
      if (w < 0.03) continue;
      t = vec4(0.0);
      if (steep < 0.99) {
        vec4 r = textureGrad(tGround, vec3(uv, i), dx, dy);
        // 바위 무늬는 되풀이가 눈에 잘 띄어서 옛 기기에서도 섞어요
        r = mix(r, textureGrad(tGround, vec3(uv.yx * 0.21 + 0.37, i), dx.yx * 0.21, dy.yx * 0.21), 0.3 + far * 0.45);
        t += r * (1.0 - steep);
      }
      if (steep > 0.01) {
        vec4 r = textureGrad(tGround, vec3(uw, i), wx, wy);
        vec4 r2 = textureGrad(tGround, vec3(vec2(uw.x * 0.31 - uw.y * 0.12, uw.y * 0.31 + uw.x * 0.12) + 0.31, i), wx * 0.33, wy * 0.33);
        r = clamp((r * 0.45 + r2 * 0.55 - 0.45) * 1.35 + 0.45, 0.0, 1.0);
        // 붉은 협곡은 층층이 쌓인 줄무늬
        float ly = vW.y + sin(vW.x * 0.045) * 1.3 + sin(vW.z * 0.06) * 1.1;
        float band = sin(ly * 1.15) * 0.5 + sin(ly * 2.7 + 1.0) * 0.32 + sin(ly * 6.1) * 0.18;
        r.rgb *= k == 0 ? 1.0 + band * vec3(0.17, 0.2, 0.2) : vec3(1.0 + band * 0.07);
        t += r * steep;
      }
      b = w * w * (0.12 + t.a * t.a * 1.6);
      col += t.rgb * b; sum += b; hs += t.a * b;
    }
  }
  gHeight = hs / max(sum, 1e-4);
#ifdef FAR_TILE
  // 사막 모래에는 바람이 만든 물결무늬
  if (s2.r > 0.05) {
    float warp = sin(vW.x * 0.23 + 1.7 * sin(vW.z * 0.13)) * 1.6 + sin(vW.z * 0.31 + vW.x * 0.07) * 1.1;
    float rip = sin(vW.x * 2.6 + vW.z * 4.1 + warp * 1.5) * 0.65 + sin(vW.x * 0.62 + vW.z * 1.05 + warp) * 0.35;
    rip *= smoothstep(0.05, 0.6, s2.r) * (1.0 - smoothstep(18.0, 70.0, vFar)) * smoothstep(1.0, 3.0, vW.y);
    gHeight += rip * 0.22;
    col *= 1.0 + rip * 0.07;
  }
#endif
  vec3 tint = texture2D(tTint, g).rgb * 2.0;
  col /= max(sum, 1e-4);
  col = col * (col * (col * 0.305306011 + 0.682171111) + 0.012522878); // 화면 색 → 빛의 양
  diffuseColor.rgb = col * tint;
}
`;

export async function buildLand(renderer, base, { low }) {
  const tag = low ? "_lo" : "";
  const [s0, s1, s2, tint, pack] = await Promise.all([
    mapTexture(`${base}/splat0.webp`), mapTexture(`${base}/splat1.webp`), mapTexture(`${base}/splat2.webp`), mapTexture(`${base}/tint.webp`, true),
    packed(`${base}/ground${tag}.webp`, `${base}/ground_h${tag}.webp`),
  ]);
  const arr = new THREE.DataArrayTexture(pack.data, pack.width, pack.width, 8);
  arr.format = THREE.RGBAFormat;
  arr.type = THREE.UnsignedByteType;
  arr.wrapS = arr.wrapT = THREE.RepeatWrapping;
  arr.minFilter = THREE.LinearMipmapLinearFilter;
  arr.magFilter = THREE.LinearFilter;
  arr.generateMipmaps = true;
  arr.anisotropy = low ? 2 : Math.min(8, renderer.capabilities.getMaxAnisotropy());
  arr.needsUpdate = true;
  arr.onUpdate = () => { arr.image.data = null; }; // 그래픽 카드에 올린 뒤에는 메모리를 비워요

  // 높이(점 셰이더용), 법선(그늘용), 물 깊이(물 셰이더용)
  const hTex = new THREE.DataTexture(H, N, N, THREE.RedFormat, THREE.FloatType);
  hTex.needsUpdate = true;
  const nd = new Uint8Array(N * N * 4), dd = new Uint8Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const k = j * N + i;
    const l = H[k - (i > 0 ? 1 : 0)], r = H[k + (i < N - 1 ? 1 : 0)], u = H[k - (j > 0 ? N : 0)], d = H[k + (j < N - 1 ? N : 0)];
    const nx = l - r, nz = u - d, ny = 2 * STEP, q = 127.5 / Math.hypot(nx, ny, nz);
    nd[k * 4] = 127.5 + nx * q;
    nd[k * 4 + 1] = 127.5 + ny * q;
    nd[k * 4 + 2] = 127.5 + nz * q;
    nd[k * 4 + 3] = 255;
    dd[k] = Math.round(Math.sqrt(Math.max(0, Math.min(1, (0.25 - H[k]) / 14))) * 255); // 0.25m 위부터 14m 아래까지
  }
  const smooth = (t) => { t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; };
  const nTex = smooth(new THREE.DataTexture(nd, N, N));
  nTex.generateMipmaps = true;
  nTex.minFilter = THREE.LinearMipmapLinearFilter;
  const dTex = new THREE.DataTexture(dd, N, N, THREE.RedFormat);
  dTex.unpackAlignment = 1;
  smooth(dTex);
  land.tex = { height: hTex, normal: nTex, depth: dTex };

  const uniforms = {
    tSplat0: { value: s0 }, tSplat1: { value: s1 }, tSplat2: { value: s2 }, tTint: { value: tint }, tNorm: { value: nTex },
    tHeight: { value: hTex }, tGround: { value: arr }, uTile: { value: 1 / 3.6 },
  };
  const mat = new THREE.MeshLambertMaterial({ color: "#ffffff" });
  if (!low) mat.defines = { FAR_TILE: 1, BUMP: 1 };
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", `#include <common>
attribute vec2 aOff;
uniform highp sampler2D tHeight;
varying vec3 vW;
varying float vFar;`)
      .replace("#include <beginnormal_vertex>", "vec3 objectNormal = vec3(0.0, 1.0, 0.0);")
      .replace("#include <begin_vertex>", `vec3 transformed = vec3(position.x + aOff.x, 0.0, position.z + aOff.y);
ivec2 cellAt = ivec2((transformed.xz + ${HALF.toFixed(1)}) / ${STEP.toFixed(1)} + 0.5);
transformed.y = texelFetch(tHeight, clamp(cellAt, ivec2(0), ivec2(${N - 1})), 0).r + position.y;
vW = transformed;
vFar = distance(cameraPosition, transformed);`);
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", `#include <common>\nvarying float vFar;${FRAG_HEAD}`)
      .replace("#include <map_fragment>", FRAG_COLOR)
      .replace("#include <normal_fragment_begin>", `vec3 normal = gNormal;
#ifdef BUMP
{
  // 재질의 높낮이로 작은 울퉁불퉁함 만들기
  vec3 px = dFdx(vW), py = dFdy(vW);
  float k = 0.05 * (1.0 - smoothstep(16.0, 50.0, vFar));
  vec3 r1 = cross(py, normal), r2 = cross(normal, px);
  float det = dot(px, r1);
  vec3 grad = sign(det) * (dFdx(gHeight) * r1 + dFdy(gHeight) * r2) * k;
  normal = normalize(abs(det) * normal - grad);
}
#endif
normal = normalize((viewMatrix * vec4(normal, 0.0)).xyz);
vec3 nonPerturbedNormal = normal;`);
  };
  const group = new THREE.Group();
  group.name = "land";
  const levels = [0, 1, 2, 3].map((l) => {
    const m = new THREE.Mesh(patch(l), mat);
    m.frustumCulled = false;
    m.receiveShadow = !low;
    m.matrixAutoUpdate = false;
    group.add(m);
    return m;
  });
  // 조각마다 높이 범위 (안 보이는 조각을 빼는 데 써요)
  const chunks = [];
  for (let j = 0; j < NC; j++) for (let i = 0; i < NC; i++) {
    let lo = Infinity, hi = -Infinity;
    const n = CH / STEP;
    for (let b = 0; b <= n; b++) for (let a = 0; a <= n; a++) {
      const v = H[(j * n + b) * N + i * n + a];
      if (v < lo) lo = v;
      if (v > hi) hi = v;
    }
    if (hi < -9) continue; // 깊은 바다 속은 안 그려요
    const x = i * CH - HALF, z = j * CH - HALF;
    chunks.push({ x, z, box: new THREE.Box3(new THREE.Vector3(x, lo - 2, z), new THREE.Vector3(x + CH, hi, z + CH)) });
  }
  const limit = low ? [40, 95, 190] : [90, 190, 360];
  const fr = new THREE.Frustum(), pm = new THREE.Matrix4(), c = new THREE.Vector3();
  const update = (camera, farthest) => {
    fr.setFromProjectionMatrix(pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    const n = [0, 0, 0, 0];
    for (const k of chunks) {
      const d = k.box.distanceToPoint(camera.position);
      if (d > farthest || !fr.intersectsBox(k.box)) continue;
      const l = d < limit[0] ? 0 : d < limit[1] ? 1 : d < limit[2] ? 2 : 3;
      levels[l].geometry.attributes.aOff.setXY(n[l]++, k.x, k.z);
    }
    levels.forEach((m, l) => {
      m.geometry.instanceCount = n[l];
      m.visible = n[l] > 0;
      m.geometry.attributes.aOff.needsUpdate = true;
    });
  };
  land.mesh = group;
  land.update = update;
  land.uniforms = uniforms;
  return land;
}
