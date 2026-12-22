// 가까이에서 보이는 살갗: 비늘·깃털·주름 그림을 몸에 세 방향에서 입혀 색과 울퉁불퉁함을 살짝 더해요
import * as THREE from "three";
import { loadTexture } from "./glb.js";

const FEATHER = new Set("velociraptor deinonychus microraptor citipati gallimimus deinocheirus therizinosaurus yutyrannus doolysaurus".split(" "));
const kindOf = (d) => (FEATHER.has(d.id) ? "feather" : ["marine", "ptero", "sauro"].includes(d.group) ? "wrinkle" : "scale");
// 몸길이 안에 무늬가 몇 번 되풀이되는지, 색의 세기, 울퉁불퉁한 세기, 반들거림
const LOOK = {
  scale: [14, 0.4, 0.013, 0.82],
  feather: [9, 0.34, 0.01, 0.92],
  wrinkle: [15, 0.3, 0.012, 0.84],
};
const cache = new Map();

// 높낮이 그림에서 기울기를 미리 구해 둬요: R 높이, G 앞뒤 기울기, B 위아래 기울기.
// (화면의 이웃 점끼리 비교하면 2x2칸씩 각져 보여요. 미리 구한 기울기는 가까이에서 매끈하고, 멀리서는 저절로 옅어져요)
const SLOPE = 1.6;
function slopes(t) {
  const n = t.image.width, cv = document.createElement("canvas");
  cv.width = cv.height = n;
  const c = cv.getContext("2d", { willReadFrequently: true });
  c.drawImage(t.image, 0, 0);
  const a = c.getImageData(0, 0, n, n).data, out = new Uint8Array(n * n * 4);
  const h = (x, y) => a[(((y + n) % n) * n + ((x + n) % n)) * 4];
  for (let y = 0, i = 0; y < n; y++) for (let x = 0; x < n; x++, i += 4) {
    out[i] = a[i];
    out[i + 1] = Math.max(0, Math.min(255, 127.5 + (h(x + 1, y) - h(x - 1, y)) * 0.5 * SLOPE));
    out[i + 2] = Math.max(0, Math.min(255, 127.5 + (h(x, y + 1) - h(x, y - 1)) * 0.5 * SLOPE));
    out[i + 3] = 255;
  }
  t.dispose();
  const g = new THREE.DataTexture(out, n, n);
  g.wrapS = g.wrapT = THREE.RepeatWrapping;
  g.magFilter = THREE.LinearFilter;
  g.minFilter = THREE.LinearMipmapLinearFilter;
  g.generateMipmaps = true;
  g.anisotropy = 4;
  g.needsUpdate = true;
  return g;
}

// 숲 그늘에서도 공룡이 잘 보이게, 어두운 곳을 살짝 밝혀요
const LIFT = `#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * `;

// 멀리 있는 가벼운 모델: 무늬 없이 그늘만 밝혀요
export function plainSkin(mat, lift) {
  mat.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace("#include <emissivemap_fragment>", LIFT + lift.toFixed(3) + ";"); };
  return mat;
}

// 헤엄치는 동물: 물에 잠긴 부분이 깊을수록 물빛으로 흐려지며 비쳐 보여요 (물을 그린 다음에 그려요: renderOrder 6)
export function wet(mat) {
  const before = mat.onBeforeCompile;
  mat.transparent = true;
  mat.customProgramCacheKey = () => "wet" + before.toString();
  mat.onBeforeCompile = (sh, r) => {
    before.call(mat, sh, r);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vWet;")
      .replace("#include <project_vertex>", "#include <project_vertex>\nvWet = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vWet;")
      .replace("#include <opaque_fragment>", `#include <opaque_fragment>
{
  float line = 0.05 * sin(vWet.x * 1.9 + vWet.z * 1.3), under = max(0.0, line - vWet.y);
  float clear = exp(-0.3 * under / max(0.24, normalize(cameraPosition - vWet).y));  // 물속을 지나온 길이만큼
  gl_FragColor.rgb = mix(vec3(0.008, 0.095, 0.15), gl_FragColor.rgb, mix(1.0, clear * 0.9, step(0.001, under)));
  gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.78, 0.88, 0.92), (0.24 + 0.2 * sin(vWet.x * 7.3) * sin(vWet.z * 6.1)) * smoothstep(0.055, 0.0, abs(vWet.y - line)));  // 물에 닿은 자리의 거품
  gl_FragColor.a = mix(1.0, 0.82 * clear, smoothstep(0.0, 0.05, under));
}`);
  };
  return mat;
}

// lite: 옛 기기용. 옆에서 한 번만 입히고 색만 바꿔요. lift: 그늘을 밝히는 세기
export async function dressSkin(mat, d, base, lite = false, lift = 0) {
  const kind = kindOf(d), [tiles, color, bump, rough] = LOOK[kind], url = `${base}/skin_${kind}.webp`;
  if (!cache.has(url)) cache.set(url, loadTexture(url, { srgb: false, aniso: 4, repeat: true }).then((t) => (lite ? t : slopes(t))).catch(() => null));
  const tex = await cache.get(url);
  if (tex && lite) {
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.tSkin = { value: tex };
      sh.uniforms.uSkin = { value: [tiles * 0.7, color] };
      sh.vertexShader = sh.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vSkinQ;\nuniform vec2 uSkin;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvSkinQ = vec3(position.zy * uSkin.x, normal.x * normal.x * uSkin.y);");
      sh.fragmentShader = sh.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vSkinQ;\nuniform sampler2D tSkin;")
        .replace("#include <map_fragment>", "#include <map_fragment>\ndiffuseColor.rgb *= 1.0 + (texture2D(tSkin, vSkinQ.xy).r - 0.5) * vSkinQ.z;")
        .replace("#include <emissivemap_fragment>", LIFT + lift.toFixed(3) + ";");
    };
    return mat;
  }
  mat.roughness = d.group === "marine" ? 0.42 : rough;
  if (!tex) return mat;
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.tSkin = { value: tex };
    sh.uniforms.uSkin = { value: [tiles, color, (bump * tex.image.width) / SLOPE] };
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vSkinP, vSkinN;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvSkinP = position; vSkinN = normal;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", `#include <common>
varying vec3 vSkinP, vSkinN;
uniform sampler2D tSkin;
uniform vec3 uSkin;
float skinH;
vec3 skinG;`)
      .replace("#include <map_fragment>", `#include <map_fragment>
{
  vec3 w = abs(normalize(vSkinN)), q = vSkinP * uSkin.x;
  w = w * w * w;
  w /= w.x + w.y + w.z;
  vec3 a = texture2D(tSkin, q.zy).rgb - 0.5, b = texture2D(tSkin, q.zx + 0.37).rgb - 0.5, c = texture2D(tSkin, q.xy + 0.71).rgb - 0.5;
  skinH = a.r * w.x + b.r * w.y + c.r * w.z;
  skinG = vec3(0.0, a.b, a.g) * w.x + vec3(b.b, 0.0, b.g) * w.y + vec3(c.g, c.b, 0.0) * w.z;
  diffuseColor.rgb *= 1.0 + skinH * uSkin.y;
}`)
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor *= 1.0 - skinH * 0.3;")
      .replace("#include <emissivemap_fragment>", LIFT + lift.toFixed(3) + ";")
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
{
  // 무늬의 높낮이만큼 빛이 다르게 비쳐요 (몸 크기가 달라도 같은 세기로)
  vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), qx = dFdx(vSkinP), qy = dFdy(vSkinP);
  float k = sqrt((dot(px, px) + dot(py, py)) / max(dot(qx, qx) + dot(qy, qy), 1e-12)) * uSkin.z;
  vec3 r1 = cross(py, normal), r2 = cross(normal, px);
  float det = dot(px, r1);
  normal = normalize(abs(det) * normal - sign(det) * (dot(skinG, qx) * r1 + dot(skinG, qy) * r2) * k);
}`);
  };
  return mat;
}
