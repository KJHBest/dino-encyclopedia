// 우리가 만든 GLB 파일을 읽는 작은 도구 (뼈대가 있는 공룡, 뼈대 없는 나무·바위·차)
import * as THREE from "three";

const TYPES = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array };
const SIZE = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };

export async function loadGLB(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} ${res.status}`);
  return parseGLB(await res.arrayBuffer());
}

export function parseGLB(buf) {
  const dv = new DataView(buf);
  if (dv.getUint32(0, true) !== 0x46546c67) throw new Error("GLB 파일이 아니에요");
  const n = dv.getUint32(12, true);
  const json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, n)));
  const bin = 20 + n + 8;
  const read = (i) => {
    const a = json.accessors[i], v = json.bufferViews[a.bufferView], T = TYPES[a.componentType];
    // 4바이트에 맞추느라 끼운 빈칸도 그대로 읽어요 (VEC3을 4칸으로)
    const k = v.byteStride ? v.byteStride / T.BYTES_PER_ELEMENT : SIZE[a.type];
    const off = bin + (v.byteOffset || 0) + (a.byteOffset || 0);
    return { array: new T(buf, off, a.count * k), k, normalized: !!a.normalized };
  };
  const geos = json.meshes.map((m) => {
    const p = m.primitives[0], g = new THREE.BufferGeometry();
    const names = { POSITION: "position", NORMAL: "normal", TEXCOORD_0: "uv", COLOR_0: "color", JOINTS_0: "skinIndex", WEIGHTS_0: "skinWeight" };
    for (const [k, i] of Object.entries(p.attributes)) {
      const a = read(i);
      if (names[k]) g.setAttribute(names[k], new THREE.BufferAttribute(a.array, a.k, a.normalized));
    }
    g.setIndex(new THREE.BufferAttribute(read(p.indices).array, 1));
    return g;
  });
  const scene = json.scenes[json.scene || 0];
  const out = { json, geos, extras: scene.extras || {} };
  if (json.skins) {
    const ibm = read(json.skins[0].inverseBindMatrices).array;
    const joints = json.skins[0].joints;
    out.bones = joints.map((ni) => {
      const nd = json.nodes[ni];
      return { name: nd.name, pos: nd.translation || [0, 0, 0], parent: joints.findIndex((q) => (json.nodes[q].children || []).includes(ni)) };
    });
    out.inverses = joints.map((_, i) => new THREE.Matrix4().fromArray(ibm, i * 16));
  } else {
    // 뼈대 없는 모델: 정수 좌표를 원래 크기로 돌리는 행렬 (모양마다 하나)
    out.matrices = json.nodes.filter((nd) => nd.mesh !== undefined).map((nd) => new THREE.Matrix4().compose(
      new THREE.Vector3(...(nd.translation || [0, 0, 0])), new THREE.Quaternion(), new THREE.Vector3(...(nd.scale || [1, 1, 1]))));
    out.matrix = out.matrices[0];
  }
  return out;
}

const texLoader = new THREE.TextureLoader();
// 텍스처 불러오기. max보다 크면 줄여서 옛 기기의 메모리를 아껴요.
export async function loadTexture(url, { srgb = true, aniso = 4, max = 0, repeat = false } = {}) {
  const t = await texLoader.loadAsync(url);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.flipY = false;
  t.anisotropy = aniso;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  const im = t.image;
  if (max && im && im.width > max) {
    const cv = document.createElement("canvas");
    cv.width = max;
    cv.height = Math.round((im.height / im.width) * max);
    cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
    t.image = cv;
    t.needsUpdate = true;
  }
  return t;
}
