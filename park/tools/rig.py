"""TRELLIS.2가 만든 공룡(GLB)에 뼈대를 자동으로 넣고, 게임용으로 가볍게 만들어요.

  python park/tools/rig.py tyrannosaurus triceratops   # 몇 종만
  python park/tools/rig.py                             # 원본이 있는 종 전부 (여덟 종씩 한꺼번에)
  python park/tools/rig.py --dry                       # 뼈대 확인 그림만 (assets_src/dino3d/debug)

들어가는 것: assets_src/dino3d/<id>.glb (고운 것), <id>_lo.glb (멀리서 볼 것)
나오는 것:   models/dino/<id>.glb, <id>.webp(색), <id>_n.webp(노멀), <id>_lo.glb, <id>_lo.webp

방법
1. 몸을 작은 칸(복셀)으로 채우고, 꼬리 끝에서 주둥이까지 몸속 한가운데를 지나는 길 = 등뼈
2. 배 아래를 수평으로 잘라 다리를 찾고, 발끝에서 엉덩이/어깨까지 가운데 길 = 다리뼈
3. 몸속 길이(복셀 위의 거리)로 살이 어느 뼈를 따라 움직일지 정해요. (다리끼리 붙어 버리지 않아요)
"""
import argparse
import io
import json
import struct
import sys
import time
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import dijkstra
from scipy.spatial import cKDTree

PARK = Path(__file__).resolve().parent.parent
SRC = PARK / "assets_src" / "dino3d"
OUT = PARK / "models" / "dino"
sys.path.insert(0, str(Path(__file__).resolve().parent))
from recolor import normals, raster, spots, transfer, lost, thin

RES = 112  # 가장 긴 쪽을 몇 칸으로 나눌지


# ---------- GLB 읽기 ----------
def read_glb(path):
    b = Path(path).read_bytes()
    n = struct.unpack("<I", b[12:16])[0]
    j = json.loads(b[20:20 + n])
    bin0 = 20 + n + 8
    T = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}
    C = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4, "MAT4": 16}

    def acc(i):
        a = j["accessors"][i]
        v = j["bufferViews"][a["bufferView"]]
        o = bin0 + v.get("byteOffset", 0) + a.get("byteOffset", 0)
        k = C[a["type"]]
        arr = np.frombuffer(b, T[a["componentType"]], a["count"] * k, o)
        return arr.reshape(-1, k) if k > 1 else arr

    prim = j["meshes"][0]["primitives"][0]
    at = prim["attributes"]
    mesh = {
        "pos": acc(at["POSITION"]).astype(np.float64),
        "uv": acc(at["TEXCOORD_0"]).astype(np.float32),
        "nor": acc(at["NORMAL"]).astype(np.float64) if "NORMAL" in at else None,
        "tri": acc(prim["indices"]).astype(np.int64).reshape(-1, 3),
    }

    def image(tex):
        if tex is None:
            return None
        t = j["textures"][tex["index"]]
        src = t.get("source", t.get("extensions", {}).get("EXT_texture_webp", {}).get("source"))
        v = j["bufferViews"][j["images"][src]["bufferView"]]
        o = bin0 + v.get("byteOffset", 0)
        return Image.open(io.BytesIO(b[o:o + v["byteLength"]]))

    m = j["materials"][prim.get("material", 0)]
    p = m.get("pbrMetallicRoughness", {})
    mesh["base"] = image(p.get("baseColorTexture"))
    mesh["orm"] = image(p.get("metallicRoughnessTexture"))
    mesh["occ"] = image(m.get("occlusionTexture"))
    mesh["nmap"] = image(m.get("normalTexture"))
    return mesh


# ---------- 복셀 ----------
class Voxels:
    """겉면을 촘촘히 찍은 뒤 속을 채운 칸들"""

    def __init__(self, pos, tri, res=RES):
        lo, hi = pos.min(0), pos.max(0)
        self.h = (hi - lo).max() / res
        self.lo = lo - self.h * 2
        dim = np.ceil((hi - lo) / self.h).astype(int) + 5
        a, b, c = pos[tri[:, 0]], pos[tri[:, 1]], pos[tri[:, 2]]
        area = np.linalg.norm(np.cross(b - a, c - a), axis=1) / 2
        n = np.maximum(3, np.ceil(area / (self.h * 0.45) ** 2).astype(int))
        idx = np.repeat(np.arange(len(tri)), n)
        rng = np.random.default_rng(1)
        u, v = rng.random(len(idx)), rng.random(len(idx))
        f = u + v > 1
        u[f], v[f] = 1 - u[f], 1 - v[f]
        pts = np.vstack([a[idx] + (b - a)[idx] * u[:, None] + (c - a)[idx] * v[:, None], pos])
        g = np.zeros(dim, bool)
        g[tuple(((pts - self.lo) / self.h).astype(int).T)] = True
        # 속 채우기. 겉면에 작은 틈이 있으면 속이 비어 버리니, 틈을 메워서 채운 쪽이 훨씬 크면 그것을 써요
        full = ndi.binary_fill_holes(g)
        for k in (1, 2):
            shut = ndi.binary_fill_holes(ndi.binary_dilation(np.pad(g, 3), iterations=k))
            shut = ndi.binary_erosion(shut, iterations=k)[3:-3, 3:-3, 3:-3] | g
            if shut.sum() > full.sum() * 1.35:
                full = shut
        g = full
        # 떨어진 작은 조각은 버려요
        lab, k = ndi.label(g, np.ones((3, 3, 3)))
        if k > 1:
            sz = np.bincount(lab.ravel())
            sz[0] = 0
            g = lab == sz.argmax()
        self.grid = g
        self.ijk = np.argwhere(g)
        self.id = -np.ones(dim, int)
        self.id[tuple(self.ijk.T)] = np.arange(len(self.ijk))
        self.xyz = self.lo + (self.ijk + 0.5) * self.h
        self.edt = ndi.distance_transform_edt(np.pad(g, 1))[1:-1, 1:-1, 1:-1][g] * self.h
        self.tree = cKDTree(self.xyz)
        self._graph()

    def _graph(self):
        I, J, D = [], [], []
        for d in [(i, j, k) for i in (-1, 0, 1) for j in (-1, 0, 1) for k in (-1, 0, 1) if (i, j, k) > (0, 0, 0)]:
            q = self.ijk + d
            t = self.id[tuple(q.T)]
            ok = t >= 0
            I.append(np.nonzero(ok)[0]); J.append(t[ok]); D.append(np.full(ok.sum(), np.linalg.norm(d) * self.h))
        self.I, self.J, self.D = map(np.concatenate, (I, J, D))
        n = len(self.ijk)
        self.g = csr_matrix((self.D, (self.I, self.J)), (n, n))
        # 가운데로 지나가는 길을 좋아하는 지도: 겉면 가까이는 비싸요
        c = 1 / (self.edt / self.edt.max() + 0.03) ** 1.6
        self.gc = csr_matrix((self.D * (c[self.I] + c[self.J]) / 2, (self.I, self.J)), (n, n))
        one = np.ones(len(self.I))
        a = csr_matrix((one, (self.I, self.J)), (n, n))
        a = a + a.T
        self.avg = csr_matrix(a.multiply(1 / np.asarray(a.sum(1)).ravel()[:, None]))

    def nearest(self, p):
        return self.tree.query(p)[1]

    def dist(self, seeds):
        """몸속으로만 잰 거리와, 가장 가까운 씨앗"""
        d, _, s = dijkstra(self.g, directed=False, indices=seeds, min_only=True, return_predecessors=True)
        return d, s

    def path(self, a, b):
        """a에서 b까지 몸 한가운데를 지나는 길 (칸 번호들)"""
        _, p = dijkstra(self.gc, directed=False, indices=a, return_predecessors=True)
        out = [b]
        while out[-1] != a:
            q = p[out[-1]]
            if q < 0:
                raise RuntimeError("길이 끊겼어요")
            out.append(q)
        return np.array(out[::-1])

    def smooth(self, f, it=6):
        for _ in range(it):
            f = 0.5 * f + 0.5 * (self.avg @ f)
        return f


def smooth_line(p, sigma):
    """길을 매끈하게 (양 끝은 그대로)"""
    q = np.stack([ndi.gaussian_filter1d(p[:, i], sigma, mode="nearest") for i in range(3)], 1)
    q[0], q[-1] = p[0], p[-1]
    return q


def arc(p):
    return np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))])


def at(p, s, t):
    """길 위에서 길이 t인 곳의 좌표"""
    return np.array([np.interp(t, s, p[:, i]) for i in range(3)])


# ---------- 뼈대 찾기 ----------
# 무리마다 머리가 몸길이의 몇 분의 몇인지, 목뼈·꼬리뼈 개수
GROUP = {
    "theropod": dict(legs=2, head=0.115, neck=2, tail=5),
    "ostrich": dict(legs=2, head=0.07, neck=3, tail=5),
    "sauropod": dict(legs=4, head=0.035, neck=5, tail=6),
    "stego": dict(legs=4, head=0.07, neck=1, tail=4),
    "ankylo": dict(legs=4, head=0.1, neck=1, tail=4),
    "cera": dict(legs=4, head=0.24, neck=1, tail=4),
    "ornitho": dict(legs=2, head=0.09, neck=3, tail=5),
    "hadro": dict(legs=4, head=0.105, neck=3, tail=5),
    "croc": dict(legs=4, head=0.17, neck=1, tail=6),
    "ptero": dict(legs=0, head=0.3, neck=2, tail=1, wings=True),
    "swim": dict(legs=0, head=0.16, neck=1, tail=6, fins=4),
    "plesio": dict(legs=0, head=0.05, neck=5, tail=2, fins=4),
    "turtle": dict(legs=0, head=0.12, neck=1, tail=1, fins=4),
}


def orient(mesh, cfg):
    """머리가 +Z, 위가 +Y가 되게 돌리고, 발바닥을 y=0에 둬요."""
    p, n = mesh["pos"], mesh["nor"]
    yaw = np.radians(cfg.get("yaw", 0))
    pitch = np.radians(cfg.get("pitch", 0))
    roll = np.radians(cfg.get("roll", 0))
    if cfg.get("align", True):
        # 몸의 긴 쪽을 Z축에 맞춰요 (25도 안쪽일 때만)
        q = p @ roty(yaw).T
        xz = q[:, [0, 2]] - q[:, [0, 2]].mean(0)
        w, v = np.linalg.eigh(xz.T @ xz)
        d = v[:, 1] * np.sign(v[1, 1] or 1)
        a = np.arctan2(d[0], d[1])
        if abs(a) < np.radians(25) and w[1] > w[0] * 2.2:
            yaw -= a
    r = rotz(roll) @ rotx(pitch) @ roty(yaw)
    p = p @ r.T
    if n is not None:
        n = n @ r.T
    mesh["R"], mesh["y0"] = r, float(p[:, 1].min())
    p[:, 1] -= mesh["y0"]
    mesh["pos"], mesh["nor"] = p, n


def roty(a):
    c, s = np.cos(a), np.sin(a)
    return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])


def rotx(a):
    c, s = np.cos(a), np.sin(a)
    return np.array([[1, 0, 0], [0, c, -s], [0, s, c]])


def rotz(a):
    c, s = np.cos(a), np.sin(a)
    return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])


def find_legs(vx, spine, n, cfg):
    """배 아래를 여러 높이에서 잘라, 다리가 딱 n개로 보이는 높이를 찾아요."""
    ys = vx.ijk[:, 1]
    top = vx.xyz[:, 1].max()
    best = None
    lo_z, hi_z = cfg.get("legz", (-9, 9))
    y_hi = cfg.get("legtop", 0.62) * np.median(spine[len(spine) // 4: 3 * len(spine) // 4, 1])
    run = []
    for y in range(ys.min() + 1, ys.max()):
        wy = vx.lo[1] + (y + 0.5) * vx.h
        if wy > y_hi:
            break
        sl = vx.grid[:, y, :].copy()
        zz = vx.lo[2] + (np.arange(sl.shape[1]) + 0.5) * vx.h
        sl[:, (zz < lo_z) | (zz > hi_z)] = False
        lab, k = ndi.label(sl, np.ones((3, 3)))
        sz = np.bincount(lab.ravel(), minlength=k + 1)[1:]
        keep = [i + 1 for i in range(k) if sz[i] * vx.h ** 2 > 1.1e-4]
        if len(keep) == n:
            run.append((y, lab, keep))
        else:
            if run and (best is None or len(run) > len(best)):
                best = run
            run = []
    if run and (best is None or len(run) > len(best)):
        best = run
    if not best:
        raise RuntimeError(f"다리 {n}개를 찾지 못했어요")
    y, lab, keep = best[int(len(best) * cfg.get("legslice", 0.7))]
    legs = []
    # 자른 높이 아래쪽에서 다리마다 이어진 덩어리
    low = vx.grid.copy()
    low[:, y + 1:, :] = False
    lab3, _ = ndi.label(low, np.ones((3, 3, 3)))
    for k in keep:
        xs, zs = np.nonzero(lab == k)
        l3 = np.bincount(lab3[xs, y, zs]).argmax()
        vox = vx.id[lab3 == l3]
        vox = vox[vox >= 0]
        c = np.array([xs.mean(), y, zs.mean()])
        legs.append(dict(vox=vox, top=vx.lo + (c + 0.5) * vx.h))
    return legs


def fit_joints(p, fr):
    """발끝→엉덩이 길에 가장 잘 맞는 꺾은선으로 발가락 밑·발목·무릎 찾기.

    fr: 대략의 위치와 움직여도 되는 폭(발끝에서부터의 비율)
    """
    s = arc(p)
    L = s[-1]
    q = np.array([at(p, s, t) for t in np.linspace(0, L, 60)])
    (f0, w0), (f1, w1), (f2, w2) = fr
    c0 = [f0] if not w0 else np.linspace(f0 - w0, f0 + w0, 5)
    c1 = [f1] if not w1 else np.linspace(f1 - w1, f1 + w1, 9)
    c2 = [f2] if not w2 else np.linspace(f2 - w2, f2 + w2, 9)
    best = (1e9, None)
    for a in c0:
        for b in c1:
            for c in c2:
                k = [q[0], at(p, s, a * L), at(p, s, b * L), at(p, s, c * L), q[-1]]
                e = np.min([seg_d2(q, k[i], k[i + 1]) for i in range(4)], axis=0).mean() / L ** 2
                e += 2e-4 * (((b - f1) / max(w1, .01)) ** 2 + ((c - f2) / max(w2, .01)) ** 2)
                if e < best[0]:
                    best = (e, (a * L, b * L, c * L))
    return s, best[1]


def seg_d2(q, a, b):
    v = b - a
    t = np.clip(((q - a) @ v) / (v @ v + 1e-12), 0, 1)
    return ((q - a - t[:, None] * v) ** 2).sum(1)


def build_rig(mesh, kind, cfg):
    G = {**GROUP[kind], **cfg}
    pos = mesh["pos"]
    vx = Voxels(pos, mesh["tri"], cfg.get("res", RES))
    # 1) 등뼈: 꼬리 끝(z가 가장 작은 곳) → 주둥이
    zf = cfg.get("snout")
    if zf:
        head = vx.nearest(np.array(zf))
    else:
        head = vx.xyz[:, 2].argmax()
    tail = vx.nearest(np.array(cfg["tailtip"])) if cfg.get("tailtip") else vx.xyz[:, 2].argmin()
    raw = vx.path(tail, head)
    spine = smooth_line(vx.xyz[raw], 4)
    # 등뼈는 몸 한가운데 (좌우로 치우치지 않게 조금 펴요)
    ss = arc(spine)
    scale = 1 / ss[-1]
    # 2) 다리
    legs = []
    nl = G["legs"]
    if nl:
        found = find_legs(vx, spine, nl, cfg)
        found.sort(key=lambda l: l["top"][2])
        pairs = [("back", found[:2])] + ([("front", found[2:])] if nl == 4 else [])
        for which, pr in pairs:
            pr.sort(key=lambda l: l["top"][0])
            for side, leg in zip(("R", "L"), pr):  # +X가 왼쪽 (머리가 +Z)
                j0 = np.linalg.norm(spine - leg["top"], axis=1).argmin()
                join = raw[j0]
                d, _ = vx.dist(np.array([join]))
                toe = leg["vox"][d[leg["vox"]].argmax()]
                pth = vx.path(toe, join)
                legs.append(dict(name=which + side, which=which, side=side, vox=leg["vox"], raw=pth, line=smooth_line(vx.xyz[pth], 2.5), join=j0))
    # 3) 엉덩이와 어깨가 등뼈의 어디쯤인지
    def spine_s(z):  # 등뼈에서 z가 같은 곳
        k = np.abs(spine[:, 2] - z).argmin()
        return ss[k] * scale

    sH = cfg.get("hip")
    sS = cfg.get("shoulder")
    if nl:
        zb = np.mean([hip_point(vx, l, spine)[2] for l in legs if l["which"] == "back"])
        sH = sH or spine_s(zb)
        if nl == 4:
            zf_ = np.mean([hip_point(vx, l, spine)[2] for l in legs if l["which"] == "front"])
            sS = sS or spine_s(zf_)
    sH = sH or {"ptero": 0.38, "swim": 0.45, "plesio": 0.38, "turtle": 0.35}.get(kind, 0.45)
    if not sS:
        sS = sH + (1 - G["head"] - sH) * (0.5 if kind != "ostrich" else 0.42)
    sHead = 1 - G["head"]
    rig = dict(kind=kind, vx=vx, spine=spine, ss=ss * scale, raw=raw, scale=scale, sH=sH, sS=sS, sHead=sHead)
    # 4) 뼈 목록: 이름, 부모, 관절 좌표, 어느 줄기의 어디부터 어디까지
    B = []

    def bone(name, parent, p, chain, t):
        B.append(dict(name=name, parent=parent, p=np.asarray(p, float), chain=chain, t=t))

    S = lambda s: at(spine, ss, s / scale)
    bone("hips", None, S(sH), "spine", sH)
    nt = G["tail"]
    t0 = sH - min(0.05, sH * 0.15)
    # 꼬리 마디: 끝으로 갈수록 조금 짧게
    cut = t0 * (1 - (np.linspace(0, 1, nt + 1)[:-1]) ** 0.92)
    for i, t in enumerate(cut):
        bone(f"tail{i + 1}", "hips" if i == 0 else f"tail{i}", S(t), "spine", t)
    mid = sH + (sS - sH) * 0.5
    bone("spine", "hips", S(mid), "spine", mid)
    nk = G["neck"]
    neck0 = sS + (sHead - sS) * cfg.get("neck0", 0.18 if nk > 1 else 0.35)
    prev = "spine"
    for i in range(nk):
        t = neck0 + (sHead - neck0) * i / nk
        bone(f"neck{i + 1}", prev, S(t), "spine", t)
        prev = f"neck{i + 1}"
    bone("head", prev, S(sHead), "spine", sHead)
    # 다리 뼈
    for l in legs:
        ln = l["line"]
        front = l["which"] == "front"
        base = S(sS if front else sH)
        hp = hip_point(vx, l, spine)
        r0 = vx.edt[raw[np.abs(ss * scale - (sS if front else sH)).argmin()]]
        # 양쪽 다리는 같은 자리(골반, 어깨)에서 시작해요
        hip = np.array([hp[0], base[1] - r0 * cfg.get("hipdrop", 0.3), base[2]])
        # 허벅지 중간까지는 찾은 길, 그 위는 엉덩이로 곧게
        k = int(np.argmax(ln[:, 1] > cfg.get("thigh_y", 0.7) * hip[1])) or len(ln) - 1
        k = max(k, 4)
        l["used"] = l["raw"][:k]
        ln = np.vstack([ln[:k], hip])
        bird = nl == 2 or kind == "hadro"
        if front:
            fr = [(0.06, 0), (0.2, 0.05), (0.55, 0.09)] if kind != "sauropod" else [(0.06, 0), (0.17, 0), (0.55, 0.06)]
        elif bird:
            fr = [(0.13, 0.04), (0.36, 0.08), (0.66, 0.1)]
        else:
            fr = [(0.06, 0), (0.19, 0.04), (0.54, 0.09)]
        fr = cfg.get("fr_" + l["which"], fr)
        s, (tToe, tAnk, tKnee) = fit_joints(ln, fr)
        L = s[-1]
        l.update(line=ln, s=s, L=L)
        up = "hips" if l["which"] == "back" else "spine"
        nm = l["name"]
        # 줄기 위의 위치는 엉덩이=0, 발끝=1
        bone(f"{nm}_thigh", up, hip, nm, 0.0)
        bone(f"{nm}_shank", f"{nm}_thigh", at(ln, s, tKnee), nm, 1 - tKnee / L)
        bone(f"{nm}_foot", f"{nm}_shank", at(ln, s, tAnk), nm, 1 - tAnk / L)
        bone(f"{nm}_toe", f"{nm}_foot", at(ln, s, tToe), nm, 1 - tToe / L)
        l["tip"] = ln[0]
    # 날개와 지느러미
    limbs = []
    if G.get("wings"):
        for side, sg in (("R", -1), ("L", 1)):
            tip = (vx.xyz[:, 0] * sg).argmax()
            limbs.append(("wing" + side, tip, S(sS), cfg.get("wing_t", (0.0, 0.3, 0.62))))
    if nl == 2 and cfg.get("arms", True):
        # 손: 가슴 앞 아래쪽에서 등뼈로부터 가장 먼 곳.
        # 다리 길보다 가슴 쪽 등뼈에 더 가까운 살만 봐요 (허벅지를 팔로 착각하지 않게)
        rs = ss * scale
        seeds, first = np.unique(raw, return_index=True)
        lg = np.setdiff1d(np.unique(np.concatenate([l["used"] for l in legs])), seeds)
        d, src = vx.dist(np.concatenate([seeds, lg]))
        val = np.full(len(vx.xyz), -1.0)
        val[seeds] = rs[first]
        near = val[src]  # 가장 가까운 등뼈 자리 (다리 살은 -1)
        chest = (near > sH + (sS - sH) * cfg.get("arm0", 0.35)) & (near < sHead - 0.02)
        for side, sg in (("R", -1), ("L", 1)):
            m = chest & (vx.xyz[:, 1] < S(sS)[1]) & ((vx.xyz[:, 0] - S(sS)[0]) * sg > 0)
            if not m.any():
                continue
            tip = int(np.where(m, d, -1).argmax())
            if d[tip] > 1.45 * vx.edt[raw[np.abs(rs - sS).argmin()]]:
                limbs.append(("arm" + side, tip, None, (0.0, 0.5)))
    if G.get("fins"):
        zmid = S((sH + sS) / 2)[2]
        for which, m in (("front", vx.xyz[:, 2] > zmid), ("back", vx.xyz[:, 2] <= zmid)):
            for side, sg in (("R", -1), ("L", 1)):
                w = np.where(m & (vx.xyz[:, 1] < S(sS)[1] + 0.12), vx.xyz[:, 0] * sg, -9)
                lim = cfg.get("fin_z_" + which)
                if lim:
                    w = np.where((vx.xyz[:, 2] > lim[0]) & (vx.xyz[:, 2] < lim[1]), w, -9)
                limbs.append((f"fin{which}{side}", int(w.argmax()), None, (0.0, 0.5)))
    for nm, tip, root, ts in limbs:
        j0 = np.linalg.norm(spine - (root if root is not None else vx.xyz[tip] * [0, 1, 1]), axis=1).argmin()
        pth = vx.path(tip, raw[j0])
        ln = smooth_line(vx.xyz[pth], 2)
        # 몸통을 벗어나는 곳부터 날개·지느러미
        rb = vx.edt[raw[j0]]
        dd = np.linalg.norm((ln - spine[j0]) * [1, 1, 0.3], axis=1)
        k = max(3, int(np.argmax(dd < rb * cfg.get("limb_root", 0.95))))
        ln = ln[:k + 1]
        s = arc(ln)
        L = s[-1]
        up = "hips" if "back" in nm else "spine"
        prev = up
        for i, t in enumerate(ts):
            bone(f"{nm}_{i + 1}", prev, at(ln, s, L * (1 - t)), nm, t)
            prev = f"{nm}_{i + 1}"
        legs.append(dict(name=nm, which="limb", side=nm[-1], raw=pth, used=pth[:k + 1], line=ln, s=s, L=L, tip=ln[0], join=j0))
    rig.update(bones=B, legs=legs)
    return rig


def hip_point(vx, leg, spine):
    """다리 길이 몸통 속으로 들어가 엉덩이(어깨)가 되는 곳"""
    ln, j = leg["line"], leg["join"]
    c = spine[j]
    r = vx.edt[leg["raw"][-1]]
    # 등뼈 높이에서 몸 두께의 35%쯤 아래, 다리의 좌우 위치는 허벅지에서 가져와요
    y = c[1] - 0.35 * r
    k = np.nonzero(ln[:, 1] >= y)[0]
    k = k[0] if len(k) else len(ln) - 1
    half = ln[: max(2, k)]
    mid = half[(half[:, 1] > 0.45 * y)] if (half[:, 1] > 0.45 * y).any() else half
    x = np.median(mid[:, 0])
    return np.array([x * 0.92, min(y, ln[k, 1]), ln[k, 2]])


# ---------- 살이 따라갈 뼈 정하기 ----------
def skin_fields(rig):
    vx = rig["vx"]
    # 등뼈 자리값: 가장 가까운 등뼈 점
    seeds, first = np.unique(rig["raw"], return_index=True)
    da, src = vx.dist(seeds)
    look = np.zeros(len(vx.xyz))
    look[seeds] = rig["ss"][first]
    sv = vx.smooth(look[src], 10)
    rad = np.zeros(len(vx.xyz))
    rad[seeds] = np.maximum(vx.edt[seeds], vx.h * 1.5)
    ra = rad[src]
    limbs = {}
    for l in rig["legs"]:
        n = len(l["used"])
        s = arc(vx.xyz[l["used"]])
        t = 1 - s / max(l["L"], s[-1])  # 엉덩이 0 → 발끝 1
        sd, fi = np.unique(l["used"], return_index=True)
        dl, sr = vx.dist(sd)
        look = np.zeros(len(vx.xyz)); look[sd] = t[fi]
        rl = np.zeros(len(vx.xyz)); rl[sd] = np.maximum(vx.edt[sd], vx.h * 1.2)
        a, b = da / ra, dl / rl[sr]
        q = b / (a + b + 1e-9)
        L = 1 - np.clip((q - 0.36) / 0.3, 0, 1)
        L = L * L * (3 - 2 * L)
        limbs[l["name"]] = (vx.smooth(look[sr], 5), vx.smooth(L, 4))
    return sv, limbs


def vertex_weights(rig, p):
    """정점마다 뼈 4개와 무게"""
    vx, B = rig["vx"], rig["bones"]
    sv, limbs = rig["fields"]
    d, nb = vx.tree.query(p, k=6)
    w = 1 / (d + vx.h * 0.3) ** 2
    w /= w.sum(1, keepdims=True)
    F = lambda f: (f[nb] * w).sum(1)
    W = np.zeros((len(p), len(B)))
    # 등뼈 줄기: 꼬리는 관절에서 끝 쪽이 자식, 목은 주둥이 쪽이 자식
    s = F(sv)
    name = {b["name"]: i for i, b in enumerate(B)}
    tails = [b for b in B if b["name"].startswith("tail")]
    necks = [b for b in B if b["name"] in ("spine", "head") or b["name"].startswith("neck")]

    def ramp(x):
        x = np.clip(x, 0, 1)
        return x * x * (3 - 2 * x)

    rest = np.ones(len(p))
    ax = np.zeros((len(p), len(B)))
    # 꼬리: 바깥 마디부터 몫을 떼어 줘요
    share = np.ones(len(p))
    prev = "hips"
    ts = [b["t"] for b in tails] + [0.0]
    amt = []
    for i, b in enumerate(tails):
        hw = 0.42 * min(b["t"] - ts[i + 1], (ts[i - 1] - b["t"]) if i else 0.1)
        amt.append(ramp((b["t"] + hw - s) / (2 * hw)))
    amt.append(np.zeros(len(p)))
    tail_total = amt[0]
    for i, b in enumerate(tails):
        ax[:, name[b["name"]]] = np.maximum(0, amt[i] - amt[i + 1])
    ts = [B[0]["t"]] + [b["t"] for b in necks] + [1.0]
    amt = []
    for i, b in enumerate(necks):
        hw = 0.42 * min(b["t"] - ts[i], ts[i + 2] - b["t"])
        if b["name"] == "head":
            hw = min(hw, 0.3 * (1 - b["t"]))
        amt.append(ramp((s - b["t"] + hw) / (2 * hw)))
    amt.append(np.zeros(len(p)))
    for i, b in enumerate(necks):
        ax[:, name[b["name"]]] = np.maximum(0, amt[i] - amt[i + 1])
    ax[:, 0] = np.maximum(0, 1 - tail_total - amt[0])
    left = np.ones(len(p))
    # 팔다리: 몫(L)을 떼고, 그 안에서 관절마다 섞어요
    tot = np.zeros(len(p))
    parts = []
    for l in rig["legs"]:
        t, L = limbs[l["name"]]
        parts.append((l, F(t), F(L)))
        tot += parts[-1][2]
    over = np.maximum(1, tot)
    for l, t, L in parts:
        L = L / over
        bs = [b for b in B if b["chain"] == l["name"]]
        # 맨 위(엉덩이 관절)에서는 몸통과 섞여요
        amt = []
        for i, b in enumerate(bs):
            if i == 0:
                amt.append(np.ones(len(p)))
                continue
            nx = bs[i + 1]["t"] if i + 1 < len(bs) else 1.0
            hw = 0.38 * min(b["t"] - bs[i - 1]["t"], nx - b["t"])
            amt.append(ramp((t - b["t"] + hw) / (2 * hw + 1e-9)))
        amt.append(np.zeros(len(p)))
        for i, b in enumerate(bs):
            W[:, name[b["name"]]] = L * np.maximum(0, amt[i] - amt[i + 1])
        left -= L
    W += ax * np.clip(left, 0, 1)[:, None]
    # 가장 센 4개만
    j = np.argsort(-W, axis=1)[:, :4]
    v = np.take_along_axis(W, j, 1)
    v /= v.sum(1, keepdims=True)
    q = np.floor(v * 255 + 0.5).astype(int)
    q[:, 0] += 255 - q.sum(1)
    j[q == 0] = 0
    return j.astype(np.uint8), q.astype(np.uint8)


# ---------- 몸 펴기 ----------
def straighten(rig):
    """옆으로 휜 목과 꼬리를 곧게: 마디마다 얼마나 옆을 보는지 재서, 관절에서 그만큼 되돌려요.

    고개를 돌린 그림으로 만든 모델도 앞을 보고 걷게 돼요. 뼈마다 (돌릴 각도, 원래 관절, 새 관절)을 돌려줘요.
    """
    B = rig["bones"]
    ix = {b["name"]: i for i, b in enumerate(B)}
    ends = {}                                           # 마디의 끝: 다음 관절, 맨 끝은 꼬리 끝과 코끝
    tails = [b for b in B if b["name"].startswith("tail")]
    necks = [b for b in B if b["name"] == "spine" or b["name"].startswith("neck")] + [B[ix["head"]]]
    # 머리 방향은 코끝 한 점이 아니라 머리 관절 앞쪽 살 전체의 한가운데로 재요
    # (넓적한 주둥이나 뿔이 있으면 가장 앞에 있는 점이 한쪽으로 치우쳐요). 꼬리 끝의 곤봉도 마찬가지예요
    v = rig["vx"].xyz

    def middle(joint, tip, way):
        long = np.linalg.norm(tip - joint)
        m = ((v[:, 2] - joint[2]) * way > 0.1 * long) & (np.linalg.norm(v - joint, axis=1) < 1.3 * long) & (v[:, 1] > joint[1] - 0.8 * long)
        return v[m].mean(0) if m.sum() > 20 else tip

    face = middle(B[ix["head"]]["p"], rig["spine"][-1], 1)
    back = middle(tails[-1]["p"], rig["spine"][0], -1) if tails else None
    for ch, tip in ((tails, back), (necks, face)):
        for a, b in zip(ch, ch[1:]):
            ends[a["name"]] = b["p"]
        if ch:
            ends[ch[-1]["name"]] = tip
    out, worst = [], 0.0
    for b in B:
        up = out[ix[b["parent"]]] if b["parent"] else (0.0, b["p"], b["p"])
        new = turn(b["p"][None], up)[0]
        th = up[0]
        if b["name"] in ends:
            d = ends[b["name"]] - b["p"]
            if b["name"].startswith("tail"):
                d = -d
            flat = np.hypot(d[0], d[2]) / (np.linalg.norm(d) + 1e-9)
            k = np.clip((flat - 0.35) / 0.3, 0, 1)      # 곧추선 목은 옆을 보는지 알 수 없으니 그대로
            th = (1 - k) * up[0] - k * np.arctan2(d[0], d[2])
            worst = max(worst, abs(th))
        out.append((th, b["p"].copy(), new))
    if worst < np.radians(3):
        return None, worst
    for l in rig["legs"]:
        l["tip"] = turn(l["tip"][None], out[max(i for i, b in enumerate(B) if b["chain"] == l["name"])])[0]
    rig["snout"] = turn(rig["spine"][-1][None], out[ix["head"]])[0]
    for b, t in zip(B, out):
        b["p"] = t[2]
    return out, worst


def turn(p, t):
    th, a, b = t
    c, s = np.cos(th), np.sin(th)
    q = p - a
    return np.stack([q[..., 0] * c + q[..., 2] * s, q[..., 1], q[..., 2] * c - q[..., 0] * s], -1) + b


def repose(mesh, j, w, T):
    """뼈를 따라 모양과 빛 방향을 옮겨요"""
    if T is None:
        return
    p, n = np.zeros_like(mesh["pos"], float), np.zeros_like(mesh["nor"], float)
    for k in range(4):
        for i, t in enumerate(T):
            m = (j[:, k] == i) & (w[:, k] > 0)
            if m.any():
                a = w[m, k, None] / 255.0
                p[m] += a * turn(mesh["pos"][m], t)
                n[m] += a * turn(mesh["nor"][m], (t[0], np.zeros(3), np.zeros(3)))
    mesh["pos"] = p
    mesh["nor"] = n / (np.linalg.norm(n, axis=1, keepdims=True) + 1e-9)


# ---------- 내보내기 ----------
def write_glb(path, mesh, rig, j4, w4, extras):
    S = rig["scale"]
    B = rig["bones"]
    off = rig["offset"]
    p = (mesh["pos"] - off) * S
    lo, hi = p.min(0), p.max(0)
    size = (hi - lo).max()
    q = np.round((p - lo) / size * 65535).astype(np.uint16)
    pb = np.zeros((len(p), 4), np.uint16); pb[:, :3] = q
    n = mesh["nor"] / (np.linalg.norm(mesh["nor"], axis=1, keepdims=True) + 1e-9)
    nb = np.zeros((len(p), 4), np.int8); nb[:, :3] = np.round(n * 127)
    uv = np.round(np.clip(mesh["uv"], 0, 1) * 65535).astype(np.uint16)
    tri = mesh["tri"].astype(np.uint16 if len(p) < 65536 else np.uint32)
    jp = [(b["p"] - off) * S for b in B]
    name = {b["name"]: i for i, b in enumerate(B)}
    # 역행렬에 크기 풀기까지 넣어서, 셰이더가 정수 좌표를 바로 쓸 수 있게
    ibm = np.zeros((len(B), 16), np.float32)
    for i in range(len(B)):
        m = np.eye(4)
        m[:3, :3] *= size
        m[:3, 3] = lo - jp[i]
        ibm[i] = m.T.ravel()
    blobs = [pb.tobytes(), nb.tobytes(), uv.tobytes(), j4.tobytes(), w4.tobytes(), tri.tobytes(), ibm.tobytes()]
    views, o = [], 0
    data = b""
    strides = [8, 4, 4, 4, 4, None, None]
    for i, b in enumerate(blobs):
        while len(data) % 4:
            data += b"\0"
        v = {"buffer": 0, "byteOffset": len(data), "byteLength": len(b)}
        if strides[i]:
            v["byteStride"] = strides[i]; v["target"] = 34962
        elif i == 5:
            v["target"] = 34963
        views.append(v)
        data += b
    N = len(p)
    acc = [
        {"bufferView": 0, "componentType": 5123, "count": N, "type": "VEC3", "normalized": True, "min": (q.min(0)).tolist(), "max": q.max(0).tolist()},
        {"bufferView": 1, "componentType": 5120, "count": N, "type": "VEC3", "normalized": True},
        {"bufferView": 2, "componentType": 5123, "count": N, "type": "VEC2", "normalized": True},
        {"bufferView": 3, "componentType": 5121, "count": N, "type": "VEC4"},
        {"bufferView": 4, "componentType": 5121, "count": N, "type": "VEC4", "normalized": True},
        {"bufferView": 5, "componentType": 5123 if tri.dtype == np.uint16 else 5125, "count": tri.size, "type": "SCALAR"},
        {"bufferView": 6, "componentType": 5126, "count": len(B), "type": "MAT4"},
    ]
    nodes = []
    for i, b in enumerate(B):
        par = jp[name[b["parent"]]] if b["parent"] else np.zeros(3)
        nd = {"name": b["name"], "translation": [round(float(x), 6) for x in jp[i] - par]}
        ch = [k for k, c in enumerate(B) if c["parent"] == b["name"]]
        if ch:
            nd["children"] = ch
        nodes.append(nd)
    nodes.append({"name": "dino", "mesh": 0, "skin": 0})
    js = {
        "asset": {"version": "2.0", "generator": "dino-park rig.py"},
        "extensionsUsed": ["KHR_mesh_quantization"], "extensionsRequired": ["KHR_mesh_quantization"],
        "scene": 0, "scenes": [{"nodes": [0, len(B)], "extras": extras}],
        "nodes": nodes,
        "skins": [{"joints": list(range(len(B))), "inverseBindMatrices": 6, "skeleton": 0}],
        "meshes": [{"primitives": [{"attributes": {"POSITION": 0, "NORMAL": 1, "TEXCOORD_0": 2, "JOINTS_0": 3, "WEIGHTS_0": 4}, "indices": 5}]}],
        "accessors": acc, "bufferViews": views, "buffers": [{"byteLength": len(data)}],
    }
    jb = json.dumps(js, ensure_ascii=False, separators=(",", ":")).encode()
    jb += b" " * (-len(jb) % 4)
    data += b"\0" * (-len(data) % 4)
    Path(path).write_bytes(struct.pack("<III", 0x46546C67, 2, 12 + 8 + len(jb) + 8 + len(data)) +
                           struct.pack("<II", len(jb), 0x4E4F534A) + jb + struct.pack("<II", len(data), 0x004E4942) + data)


def color_map(mesh, size, ao=0.65):
    """색 그림에 구석진 곳의 그늘(AO)을 살짝 섞어요."""
    im = mesh["base"].convert("RGB")
    a = np.asarray(im, np.float32) / 255
    if mesh.get("occ") is not None:
        o = np.asarray(mesh["occ"].convert("RGB").resize(im.size, Image.BILINEAR), np.float32)[..., 0] / 255
        a = a * (1 - ao + ao * np.clip(o, 0, 1))[..., None]
    return Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8)).resize((size, size), Image.LANCZOS)


def like_photo(img, mesh, sid):
    """3D로 바뀌면서 어두워지거나 붉어진 색을 원래 사진의 밝기와 색조로"""
    import cv2
    from dino3d_jobs import ISO, picks
    f = ISO / f"{sid}_{picks().get(sid, 1)}.png"
    if not f.exists():
        return img
    lab = lambda x: cv2.cvtColor(np.asarray(x, np.float32) / 255, cv2.COLOR_RGB2LAB)
    a = np.asarray(Image.open(f).convert("RGB").resize((512, 512)), np.float32)
    bg = np.median(a[:10].reshape(-1, 3), axis=0)
    photo = lab(a)[ndi.binary_erosion(np.abs(a - bg).max(2) > 28, iterations=2)]
    small = np.asarray(img.convert("RGB").resize((512, 512)), np.float32)
    skin = lab(small)[raster(mesh, 512)[0] >= 0]
    x = lab(np.asarray(img.convert("RGB")))
    # 밝기: 가운데 값이 같아지게 (밝게만)
    g = float(np.clip(np.log(np.median(photo[:, 0]) / 100) / np.log(np.median(skin[:, 0]) / 100), 0.75, 1.0))
    x[..., 0] = (np.clip(x[..., 0], 0, 100) / 100) ** g * 100
    # 색조: 평균은 사진 쪽으로 옮기고, 너무 진한 색은 사진만큼 옅게
    for k in (1, 2):
        mp, ms = photo[:, k].mean(), skin[:, k].mean()
        r = float(np.clip(photo[:, k].std() / (skin[:, k].std() + 1e-3), 0.65, 1.1))
        x[..., k] = (x[..., k] - ms) * r + ms + np.clip(mp - ms, -14, 14) * 0.85
    out = cv2.cvtColor(x, cv2.COLOR_LAB2RGB)
    return Image.fromarray(np.clip(out * 255 + 0.5, 0, 255).astype(np.uint8))


# ---------- 확인 그림 ----------
def debug(rig, mesh, path):
    from PIL import ImageDraw
    W = 520
    p, S, off = mesh["pos"], rig["scale"], rig["offset"]
    q = (p - off) * S
    im = Image.new("RGB", (W * 2 + 200, 420), "white")
    d = ImageDraw.Draw(im)
    lo, hi = q.min(0), q.max(0)
    k = min(W / (hi[2] - lo[2]) * 0.94, 390 / max(hi[1] - lo[1], hi[0] - lo[0]))
    views = {"side": (lambda v: (10 + (hi[2] - v[..., 2]) * k, 405 - (v[..., 1] - lo[1]) * k)),
             "top": (lambda v: (W + 20 + (hi[2] - v[..., 2]) * k, 210 - v[..., 0] * k)),
             "front": (lambda v: (W * 2 + 110 + v[..., 0] * k, 405 - (v[..., 1] - lo[1]) * k))}
    for nm, f in views.items():
        x, y = f(q)
        for a, b in zip(x[::2], y[::2]):
            d.point((a, b), fill=(170, 180, 190))
        for b in rig["bones"]:
            a = (b["p"] - off) * S
            par = next((c for c in rig["bones"] if c["name"] == b["parent"]), None)
            col = {"spine": (210, 40, 40)}.get(b["chain"], (30, 90, 220) if b["name"].find("R") > 0 else (20, 150, 60))
            X, Y = f(a)
            if par is not None:
                PX, PY = f((par["p"] - off) * S)
                d.line((PX, PY, X, Y), fill=col, width=2)
            d.ellipse((X - 3, Y - 3, X + 3, Y + 3), fill=col)
        for l in rig["legs"]:
            X, Y = f((l["tip"] - off) * S)
            d.ellipse((X - 2, Y - 2, X + 2, Y + 2), outline=(0, 0, 0))
        X, Y = f((rig["spine"][-1] - off) * S)
        d.ellipse((X - 3, Y - 3, X + 3, Y + 3), outline=(210, 40, 40))
    d.text((6, 4), f"{path.stem}  {rig['kind']}  S={S:.3f}", fill="black")
    im.save(path)


def process(sid, kind, cfg, save=True, tex=1024):
    t0 = time.time()
    hi = read_glb(SRC / f"{sid}.glb")
    orient(hi, cfg)
    rig = build_rig(hi, kind, cfg)
    # 가운데(엉덩이 아래)를 원점으로, 발바닥은 y=0
    h = rig["bones"][0]["p"]
    rig["offset"] = np.array([h[0], 0.0 if GROUP[kind]["legs"] else h[1], h[2]])
    rig["fields"] = skin_fields(rig)
    (SRC / "debug").mkdir(parents=True, exist_ok=True)
    debug(rig, hi, SRC / "debug" / f"{sid}.png")
    if not save:
        return rig
    S, off = rig["scale"], rig["offset"]
    j, w = vertex_weights(rig, hi["pos"])
    lo_p = SRC / f"{sid}_lo.glb"
    lo = read_glb(lo_p) if lo_p.exists() else None
    if lo:
        if lo["nor"] is None:
            normals(lo, 80)
        orient_same(lo, hi)
        if lost(lo, hi) > 0.003:                     # 가는 목이나 깃털이 잘려 나갔으면 고운 모델에서 다시 줄여요
            lo = thin(hi)
        jl, wl = vertex_weights(rig, lo["pos"])
    T, bent = straighten(rig)
    repose(hi, j, w, T)
    q = (hi["pos"] - off) * S
    tips = {l["name"]: [round(float(x), 5) for x in (l["tip"] - off) * S] for l in rig["legs"]}
    extras = dict(rig=kind, tips=tips, snout=[round(float(x), 5) for x in (rig.get("snout", rig["spine"][-1]) - off) * S],
                  lo=[round(float(x), 5) for x in q.min(0)], hi=[round(float(x), 5) for x in q.max(0)])
    OUT.mkdir(parents=True, exist_ok=True)
    write_glb(OUT / f"{sid}.glb", hi, rig, j, w, extras)
    full = like_photo(color_map(hi, hi["base"].size[0]), hi, sid)
    dark = spots(full, hi)[1]                        # 검은 얼룩이 많으면 눈으로 확인해요
    full.resize((tex, tex), Image.LANCZOS).save(OUT / f"{sid}.webp", quality=80, method=6)
    if hi["nmap"] is not None:
        hi["nmap"].convert("RGB").resize((tex, tex), Image.LANCZOS).save(OUT / f"{sid}_n.webp", quality=82, method=6)
    if lo:
        repose(lo, jl, wl, T)
        write_glb(OUT / f"{sid}_lo.glb", lo, rig, jl, wl, extras)
        transfer(lo, hi, full, 512).save(OUT / f"{sid}_lo.webp", quality=76, method=6)   # 색은 고운 모델에서 옮겨요
    kb = sum(f.stat().st_size for f in OUT.glob(f"{sid}[._]*")) // 1024
    print(f"{sid}: 뼈 {len(rig['bones'])}개, 면 {len(hi['tri'])}, 얼룩 {dark * 100:.1f}%, 휜 몸 {np.degrees(bent):.0f}°, {kb} KB, {time.time() - t0:.1f}초", flush=True)
    return rig


def orient_same(lo, hi):
    """멀리서 볼 모델도 고운 모델과 똑같이 돌려요."""
    p = lo["pos"] @ hi["R"].T
    p[:, 1] -= hi["y0"]
    lo["pos"] = p
    lo["nor"] = lo["nor"] @ hi["R"].T


def one(job):
    sid, kind, cfg, save = job
    try:
        process(sid, kind, cfg, save=save)
        return None
    except Exception as e:
        print(f"{sid}: 실패 — {type(e).__name__}: {e}", flush=True)
        return sid


def write_list():
    """3D 모델이 있는 종 목록 (백과사전의 '3D로 돌려 보기' 단추가 봐요)"""
    ids = sorted(f.stem for f in OUT.glob("*.glb") if not f.stem.endswith("_lo"))
    (OUT / "list.js").write_text("// park/tools/rig.py가 만들어요: 3D 모델이 있는 공룡\nconst MODELS = " + json.dumps(ids) + ";\n", encoding="utf-8", newline="\n")
    print(f"목록 {len(ids)}종")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("ids", nargs="*")
    ap.add_argument("--dry", action="store_true", help="뼈대 확인 그림만")
    ap.add_argument("--jobs", type=int, default=8, help="한꺼번에 몇 종씩")
    a = ap.parse_args()
    from species3d import SPECIES
    ids = a.ids or [s for s in SPECIES if (SRC / f"{s}.glb").exists()]
    jobs = [(s, *SPECIES[s][:2], not a.dry) for s in ids]
    if len(jobs) > 1:
        from concurrent.futures import ProcessPoolExecutor
        with ProcessPoolExecutor(min(a.jobs, len(jobs))) as ex:
            bad = [b for b in ex.map(one, jobs) if b]
    else:
        bad = [b for b in map(one, jobs) if b]
    if not a.dry:
        write_list()
    if bad:
        print("다시 볼 것:", " ".join(bad))
