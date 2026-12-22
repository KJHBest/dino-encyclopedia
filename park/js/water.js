// 물: 바다, 강, 늪. 깊이에 따라 색이 달라지고 하늘이 비쳐요
import * as THREE from "three";
import { WORLD, land } from "./land.js";
import { SKY_GLSL, SUN } from "./sky.js";

// 물결 무늬: 이어 붙여도 티 나지 않는 잔물결 (방향이 다른 파도를 더해서 만들어요)
function waveTexture(n = 256) {
  const d = new Uint8Array(n * n * 4), h = new Float32Array(n * n);
  let s = 5;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 46; k++) {
    const f = 1 + Math.floor(rnd() * rnd() * 15), a = rnd() * Math.PI * 2;
    const fx = Math.round(Math.cos(a) * f), fz = Math.round(Math.sin(a) * f), p = rnd() * 6.28, amp = 1 / (1.2 + Math.hypot(fx, fz));
    if (!fx && !fz) continue;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) h[j * n + i] += Math.sin(((fx * i + fz * j) / n) * Math.PI * 2 + p) * amp;
  }
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const k = j * n + i, dx = h[j * n + ((i + 1) % n)] - h[k], dz = h[((j + 1) % n) * n + i] - h[k];
    d[k * 4] = Math.max(0, Math.min(255, 127.5 - dx * 420));
    d[k * 4 + 1] = Math.max(0, Math.min(255, 127.5 - dz * 420));
    d[k * 4 + 2] = Math.max(0, Math.min(255, 127.5 + h[k] * 34));
    d[k * 4 + 3] = 255;
  }
  const t = new THREE.DataTexture(d, n, n);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

export function buildWater(scene, sky, { low }) {
  const uniforms = THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uTime: { value: 0 } }]);
  uniforms.tDepth = { value: land.tex.depth };
  uniforms.tWave = { value: waveTexture(low ? 128 : 256) };
  uniforms.tSky = { value: sky.tex };
  uniforms.uSun = { value: SUN };
  uniforms.uTurn = sky.uniforms.uTurn;
  const mat = new THREE.ShaderMaterial({
    uniforms, fog: true, transparent: true, depthWrite: false, defines: low ? { LOW: 1, FULL_FOG: 1 } : { FULL_FOG: 1 },
    vertexShader: `
varying vec3 vP;
#include <fog_pars_vertex>
void main() {
  vP = (modelMatrix * vec4(position, 1.0)).xyz;
  vec4 mvPosition = viewMatrix * vec4(vP, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,
    fragmentShader: `
uniform sampler2D tDepth, tWave, tSky;
uniform vec3 uSun;
uniform float uTime, uTurn;
varying vec3 vP;
#include <common>
#include <fog_pars_fragment>
${SKY_GLSL}
void main() {
  vec2 g = vP.xz / ${WORLD.size.toFixed(1)} + 0.5;
  float e = texture2D(tDepth, g).r;
  float inside = step(max(abs(g.x - 0.5), abs(g.y - 0.5)), 0.498);
  float d = mix(14.0, e * e * 14.0 - 0.25, inside);      // 물 깊이 (m)
  float far = length(vP - cameraPosition);
  // 섬 안쪽의 강과 늪은 풀빛, 바깥 바다는 푸른빛
  float sea = smoothstep(330.0, 400.0, length(vP.xz)) * 0.999 + smoothstep(2.6, 7.0, d) * 0.35;
  sea = clamp(sea, 0.0, 1.0);
  vec3 w1 = texture2D(tWave, vP.xz * 0.055 + uTime * vec2(0.010, 0.014)).xyz * 2.0 - 1.0;
  vec3 w2 = texture2D(tWave, vP.zx * 0.019 - uTime * vec2(0.006, 0.004)).xyz * 2.0 - 1.0;
  vec2 n = w1.xy * 0.55 + w2.xy * 0.9;
#ifndef LOW
  vec3 w3 = texture2D(tWave, vP.xz * 0.19 + uTime * vec2(-0.03, 0.022)).xyz * 2.0 - 1.0;
  n += w3.xy * 0.45 * smoothstep(60.0, 10.0, far);
#endif
  float rough = mix(0.16, 0.3, sea);
  vec3 N = normalize(vec3(n.x * rough, 1.0, n.y * rough));
  vec3 V = normalize(cameraPosition - vP);
  float fres = 0.025 + 0.72 * pow(1.0 - max(dot(N, V), 0.0), 4.0);
  vec3 R = reflect(-V, N);
  R.y = abs(R.y) + 0.03;
  vec3 sky = textureLod(tSky, skyUv(normalize(R)) + vec2(uTurn, 0.0), 3.0).rgb * vec3(0.66, 0.84, 1.02); // 물에 비친 하늘은 조금 더 푸르게
  vec3 shallow = mix(vec3(0.085, 0.165, 0.105), vec3(0.045, 0.27, 0.28), sea);
  vec3 deep = mix(vec3(0.012, 0.075, 0.072), vec3(0.006, 0.062, 0.125), sea);
  vec3 body = mix(shallow, deep, 1.0 - exp(-max(d, 0.0) * mix(0.75, 0.36, sea)));
  float a = 1.0 - exp(-max(d, 0.0) * mix(1.7, 0.8, sea));
  vec3 col = mix(body, sky, fres);
  float sp = pow(max(dot(normalize(R), uSun), 0.0), 260.0);
  col += vec3(1.0, 0.9, 0.7) * sp * 2.2;
  // 물가의 하얀 거품
  float wob = w1.z * 0.12 + w2.z * 0.10;
  float line = smoothstep(0.30, 0.02, d + wob + 0.10 * sin(uTime * 0.7 + (vP.x + vP.z) * 0.06)) * mix(0.32, 0.85, sea);
  float ring = smoothstep(0.075, 0.0, abs(d - 0.42 - 0.20 * sin(uTime * 0.45 + (vP.x - vP.z) * 0.03) + wob)) * sea * 0.55;
  float foam = clamp(line + ring, 0.0, 1.0) * smoothstep(-0.2, 0.06, d);
  col = mix(col, vec3(0.86, 0.92, 0.94), foam);
  a = clamp(max(max(a * 0.96, fres), foam), 0.0, 1.0) * smoothstep(-0.12, 0.05, d);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`,
  });
  // 가까운 곳은 잘게, 먼 바다는 크게 (한 장이면 멀리서 떨려요)
  const geo = new THREE.PlaneGeometry(3000, 3000, 12, 12).rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(geo, mat);
  m.renderOrder = 5;
  m.name = "water";
  scene.add(m);
  return { mesh: m, update(dt) { uniforms.uTime.value += dt; } };
}
