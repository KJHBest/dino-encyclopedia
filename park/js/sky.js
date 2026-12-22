// 하늘: 사진으로 만든 구름 하늘, 해, 안개 색, 주변 빛
import * as THREE from "three";
import { WORLD } from "./land.js";
import { loadTexture } from "./glb.js";

export const SUN = new THREE.Vector3(...WORLD.sun).normalize();
export const HAZE = new THREE.Color("#b7d0e2"); // 멀리 있는 것이 섞이는 색 (안개)

// 안개가 끝까지 덮지는 않게: 먼 산도 모양이 조금은 보여요 (바다는 하늘과 이어지게 끝까지)
THREE.ShaderChunk.fog_fragment = THREE.ShaderChunk.fog_fragment.replace("gl_FragColor.rgb = mix(", `#ifndef FULL_FOG
fogFactor *= 0.8;
#endif
gl_FragColor.rgb = mix(`);

// 높이(0 지평선 ~ 1 머리 위) → 하늘 그림의 세로 자리. 물에 비치는 하늘도 같은 식을 써요.
export const SKY_GLSL = `
vec2 skyUv(vec3 d) { return vec2(atan(d.z, d.x) * 0.31830989 + 0.5, 1.0 - pow(clamp(d.y, 0.0, 1.0), 0.62)); }
`;

export async function buildSky(renderer, scene, base, { low }) {
  const tex = await loadTexture(`${base}/sky${low ? "_lo" : ""}.webp`, { aniso: 1 });
  tex.wrapS = THREE.RepeatWrapping;
  const uniforms = { tSky: { value: tex }, uHaze: { value: HAZE }, uSun: { value: SUN }, uTurn: { value: 0 } };
  const geo = new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.62);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false, uniforms,
    vertexShader: `
varying vec3 vD;
void main() {
  vD = position;
  vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,
    fragmentShader: `
uniform sampler2D tSky; uniform vec3 uHaze, uSun; uniform float uTurn;
varying vec3 vD;
void main() {
  vec3 d = normalize(vD);
  // 한 바퀴 도는 자리의 이음새가 보이지 않게 두 가지로 계산해서 고르기
  float a = atan(d.z, d.x) * 0.31830989, b = fract(a * 0.5) * 2.0; // 하늘 사진 두 장이 한 바퀴
  float v = 1.0 - pow(clamp(d.y, 0.0, 1.0), 0.62);
  vec2 g = fwidth(a) < fwidth(b) ? vec2(dFdx(a), dFdy(a)) : vec2(dFdx(b), dFdy(b));
  vec3 c = textureGrad(tSky, vec2(a + 0.5 + uTurn, v), vec2(g.x, dFdx(v)), vec2(g.y, dFdy(v))).rgb;
  // 사진 하늘을 한낮처럼 밝게
  c = mix(vec3(dot(c, vec3(0.3, 0.55, 0.15))), c, 1.12) * vec3(1.42, 1.46, 1.5);
  c = mix(uHaze, max(c, 0.0), smoothstep(-0.02, 0.09, d.y) * 0.96);
  float s = max(dot(d, uSun), 0.0);
  c += vec3(1.0, 0.86, 0.62) * (pow(s, 1400.0) * 9.0 + pow(s, 90.0) * 0.45 + pow(s, 9.0) * 0.12);
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
  });
  const dome = new THREE.Mesh(geo, mat);
  dome.frustumCulled = false;
  dome.renderOrder = -10;
  scene.add(dome);

  scene.fog = low ? new THREE.Fog(HAZE, 60, 285) : new THREE.Fog(HAZE, 130, 640);

  // 빛: 해 + 하늘빛
  const sun = new THREE.DirectionalLight("#ffe9c8", low ? 2.7 : 3.1);
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight("#d8e9ff", "#7d7a58", low ? 1.6 : 1.4);
  scene.add(hemi);

  if (!low) {
    // 하늘과 땅의 색으로 주변 빛을 만들어요 (젖은 피부나 차가 하늘을 비춰요)
    const s2 = new THREE.Scene(), d2 = dome.clone();
    d2.material = mat.clone();
    d2.material.uniforms = { ...uniforms };
    d2.material.depthTest = false;
    const floor = new THREE.Mesh(new THREE.SphereGeometry(5, 24, 12, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), new THREE.MeshBasicMaterial({ color: "#8a8462", side: THREE.BackSide }));
    floor.renderOrder = 1;
    s2.add(d2, floor);
    const pm = new THREE.PMREMGenerator(renderer);
    const tone = renderer.toneMapping;
    renderer.toneMapping = THREE.NoToneMapping;
    scene.environment = pm.fromScene(s2, 0.03, 0.1, 100).texture;
    renderer.toneMapping = tone;
    scene.environmentIntensity = 0.55;
    pm.dispose();
  }
  return { tex, sun, hemi, uniforms, update(dt) { uniforms.uTurn.value = (uniforms.uTurn.value + dt * 0.00045) % 1; } };
}
