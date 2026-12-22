"""공룡 섬의 땅 만들기: 높이, 땅 재질, 길, 강, 나무 자리까지 미리 구워 둬요.

  python park/tools/terrain.py            # 전부 만들기 → models/world/
  python park/tools/terrain.py --preview  # 확인 그림만 (assets_src/world/preview.jpg)

나오는 것 (models/world/)
  height.bin   512x512 칸의 높이 (uint16, 2m 간격, -24m ~ 136m)
  splat0.webp, splat1.webp   땅 재질 8가지의 섞는 양 (한 장에 4가지씩: RGB + 나머지)
  tint.webp    땅의 큰 색 얼룩과 미리 계산한 그늘
  map.webp     작은 지도에 쓰는 하늘에서 본 모습
  world.json   구역, 길, 물웅덩이
  plants.bin   나무·풀·바위 자리

좌표: x 동쪽(+), z 남쪽(+), y 위. 가운데 광장이 (0, 0) 근처, 단위는 m
"""
import argparse
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as ndi

PARK = Path(__file__).resolve().parent.parent
OUT = PARK / "models" / "world"
SRC = PARK / "assets_src" / "world"

N = 1024          # 계산하는 칸 수 (1m 간격)
SIZE = 1024.0     # 땅 한 변의 길이 (m)
H0, H1 = -24.0, 136.0
R_ISLAND = 405.0

# ---------- 구역 ----------
# id: 이름, 가운데(x, z), 반지름, 나무 종류
ZONES = {
    "plaza":  dict(name="시작 광장", emoji="🏕️", x=0, z=20, r=42),
    "korea":  dict(name="우리나라 공룡 동산", emoji="🌺", x=-98, z=-42, r=46),
    "cret":   dict(name="백악기 평원", emoji="🦖", x=150, z=128, r=72),
    "crest":  dict(name="볏 공룡 강가", emoji="🏞️", x=15, z=240, r=62),
    "gobi":   dict(name="고비 사막", emoji="🏜️", x=-190, z=215, r=88),
    "tria":   dict(name="트라이아스기 붉은 계곡", emoji="🧱", x=-292, z=22, r=72),
    "jura":   dict(name="쥐라기 대평원", emoji="🦕", x=-85, z=-205, r=88),
    "forest": dict(name="쥐라기 안개 숲", emoji="🌲", x=92, z=-222, r=62),
    "snow":   dict(name="눈 언덕", emoji="❄️", x=236, z=-262, r=66),
    "lake":   dict(name="스피노 늪", emoji="🐊", x=240, z=-78, r=78),
    "pampa":  dict(name="남쪽 나라 초원", emoji="🌾", x=300, z=78, r=62),
    "feather": dict(name="깃털 숲", emoji="🪶", x=-122, z=78, r=46),
    "sea":    dict(name="바다 전망대", emoji="🌊", x=262, z=300, r=80),
    "sky":    dict(name="하늘", emoji="☁️", x=0, z=0, r=190),
}
VOLCANO = dict(x=-252, z=-190, r=118, h=88)

# ---------- 길 (지나가는 점) ----------
ROADS = {
    # 섬을 한 바퀴 도는 큰길: 구역 한가운데를 지나가요
    "loop": dict(closed=True, w=3.2, pts=[
        (150, 112), (176, 190), (166, 262), (96, 262), (10, 256), (-86, 236), (-182, 196), (-262, 128), (-288, 40), (-262, -48),
        (-190, -106), (-140, -176), (-78, -196), (8, -196), (88, -214), (158, -238), (228, -244), (246, -190), (196, -140), (172, -76),
        (208, -4), (278, 42), (268, 104), (206, 104)]),
    "east":  dict(closed=False, w=2.8, pts=[(8, 18), (62, 10), (118, -24), (172, -76)]),
    "south": dict(closed=False, w=2.8, pts=[(4, 30), (22, 92), (6, 170), (10, 256)]),
    "south_east": dict(closed=False, w=2.8, pts=[(8, 26), (58, 62), (104, 92), (150, 112)]),
    "west":  dict(closed=False, w=2.8, pts=[(-6, 24), (-62, 48), (-122, 66), (-196, 82), (-262, 128)]),
    "north": dict(closed=False, w=2.8, pts=[(0, 10), (-34, -22), (-92, -40), (-104, -104), (-78, -196)]),
}
# ---------- 물 ----------
RIVERS = [
    # (점들, 너비, 깊이): 산에서 숲과 늪을 지나 동쪽 바다로 / 가운데 언덕에서 남쪽 바다로
    dict(pts=[(150, -330), (146, -282), (150, -236), (166, -186), (206, -120), (250, -88)], w=6.5, d=1.7),
    dict(pts=[(268, -84), (322, -64), (366, -40), (430, -36)], w=8.0, d=2.2),
    dict(pts=[(96, -36), (104, 20), (86, 74), (74, 128), (58, 186), (62, 238), (92, 300), (104, 360), (112, 430)], w=6.5, d=1.7),
]
PONDS = [  # x, z, 반지름x, 반지름z, 깊이
    (268, -86, 54, 40, 5.0), (212, -112, 20, 15, 1.6), (222, -44, 18, 14, 1.5), (300, -128, 20, 16, 1.6),
    (-46, -246, 21, 15, 2.2), (-128, -66, 13, 10, 1.8), (-222, 252, 16, 12, 1.8), (192, 162, 18, 13, 2.0), (-88, 104, 11, 8, 1.4),
]
BAY = dict(x=300, z=330, r=118)  # 바다 전망대 앞의 만
PIER = dict(x=206, z=268, x2=238, z2=292)
# 붉은 계곡의 바위기둥: x, z, 반지름, 높이
BUTTES = [(-338, -28, 27, 36), (-352, 60, 34, 44), (-318, 108, 20, 27), (-246, -4, 9, 15), (-262, 74, 10, 17), (-316, -64, 18, 25),
          (-238, 52, 6, 10), (-330, 18, 11, 22), (-300, 76, 7, 13), (-362, 4, 20, 34)]


# ---------- 꾸미는 것 (props3d.py의 SETS) ----------
# 이름, 바라는 자리(x, z), 비워 둘 반지름, 길에서 떨어질 거리, 크기, 높이
SETS = [
    ("cabin", -25, 3, 6.5, 2.0, 1.0, 5.4), ("skeleton", 21, 2, 5.5, 2.5, 1.0, 5.2), ("tower", 37, 24, 3.2, 3.0, 1.0, 9), ("tent", -30, 30, 3.4, 2.0, 1.0, 3), ("tent", -24, 40, 3.4, 2.5, .9, 3),
    ("tower", 178, 148, 3.2, 3.0, 1.1, 10), ("tower", -52, -178, 3.2, 3.0, 1.1, 10), ("tower", -160, 178, 3.2, 3.0, 1.0, 9), ("tower", 286, 66, 3.2, 3.0, 1.0, 9), ("tower", -262, -22, 3.2, 3.0, 1.0, 9),
    ("bones", -206, 186, 5.0, 3.0, 1.2, 3), ("bones", -156, 226, 5.0, 14.0, 1.0, 2.6), ("bones", -236, 158, 5.0, 4.0, .8, 2),
    ("nest", -134, 84, 1.9, 3.5, 1.2, 1), ("nest", -108, 54, 1.9, 3.5, 1.1, 1), ("nest", -86, -58, 1.9, 3.5, 1.2, 1), ("nest", -116, -34, 1.9, 6.0, 1.0, 1),
    ("nest", -178, 208, 1.9, 4.0, 1.1, 1), ("nest", 134, 132, 1.9, 4.5, 1.6, 1), ("nest", 34, 240, 1.9, 4.0, 1.4, 1), ("nest", -104, -190, 1.9, 5.0, 1.7, 1), ("nest", 262, 88, 1.9, 5.0, 1.5, 1),
    ("fossil", -80, -28, 2.8, 2.5, 1.0, 2.4), ("fossil", -110, -60, 2.8, 3.0, .8, 2),
    ("cabin", 218, -224, 6.5, 3.0, .95, 5.2), ("tent", 100, -204, 3.4, 2.5, 1.0, 3), ("tent", 222, -96, 3.4, 2.5, 1.0, 3),
]


# ---------- 노이즈 ----------
class Noise:
    def __init__(self, seed):
        g = np.random.default_rng(seed)
        self.p = np.tile(g.permutation(512), 3)
        a = g.random(512) * 2 * np.pi
        self.g = np.stack([np.cos(a), np.sin(a)], 1)

    def __call__(self, x, y):
        xi, yi = np.floor(x).astype(int), np.floor(y).astype(int)
        xf, yf = x - xi, y - yi
        xi, yi = xi & 511, yi & 511
        u, v = xf ** 3 * (xf * (xf * 6 - 15) + 10), yf ** 3 * (yf * (yf * 6 - 15) + 10)

        def d(i, j):
            k = self.g[self.p[self.p[(xi + i) & 511] + ((yi + j) & 511)] & 511]
            return k[..., 0] * (xf - i) + k[..., 1] * (yf - j)
        a, b, c, e = d(0, 0), d(1, 0), d(0, 1), d(1, 1)
        return (a + (b - a) * u + (c - a) * v + (a - b - c + e) * u * v) * 1.5


def fbm(x, y, seed, oct=5, gain=0.5, ridged=False):
    n, s, amp, tot = Noise(seed), 0, 1, 0
    for i in range(oct):
        v = n(x * 2.03 ** i + 17.3 * i, y * 2.03 ** i - 9.1 * i)
        if ridged:
            v = 1 - 2 * np.abs(v)
        s, tot, amp = s + v * amp, tot + amp, amp * gain
    return s / tot


def ss(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def spline(pts, closed, step=1.5):
    """점들을 부드럽게 잇는 길 (Catmull-Rom)"""
    P = np.array(pts, float)
    n = len(P)
    out = []
    for i in range(n if closed else n - 1):
        if closed:
            a, b, c, d = P[i - 1], P[i], P[(i + 1) % n], P[(i + 2) % n]
        else:
            b, c = P[i], P[i + 1]
            a = P[i - 1] if i else 2 * b - c
            d = P[i + 2] if i + 2 < n else 2 * c - b
        k = max(2, int(np.linalg.norm(c - b) / step))
        t = np.arange(k)[:, None] / k
        out.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3))
    out = np.vstack(out)
    return out if closed else np.vstack([out, P[-1]])


axis = (np.arange(N) + 0.5) / N * SIZE - SIZE / 2
X, Z = np.meshgrid(axis, axis)  # [행=z, 열=x]


def near_line(pts, val=None, reach=60):
    """길까지의 거리와, 가장 가까운 길 점의 값"""
    idx = np.clip(((pts + SIZE / 2) / SIZE * N).astype(int), 0, N - 1)
    seed = np.ones((N, N), bool)
    seed[idx[:, 1], idx[:, 0]] = False
    d, (iz, ix) = ndi.distance_transform_edt(seed, return_indices=True)
    d = d * SIZE / N
    if val is None:
        return d
    m = np.zeros((N, N))
    m[idx[:, 1], idx[:, 0]] = val
    return d, m[iz, ix]


def zone_dist(k):
    z = ZONES[k]
    return np.hypot(X - z["x"], Z - z["z"])


def place_sets(h, road, wet, lines):
    """꾸미는 것을 길가의 평평한 자리에 놓고, 그 밑을 평평하게 골라요. 앞은 길(광장에서는 가운데)을 봐요."""
    out = []
    way = np.concatenate(list(lines.values()))
    sl = ndi.gaussian_filter(slope_of(ndi.gaussian_filter(h, 2))[0], 3)
    taken = np.full((N, N), 99.0)
    for name, x, z, r, gap, s, tall in SETS:
        d, off = np.hypot(X - x, Z - z), road - r * s * 0.8 - gap
        cost = d * 0.1 + np.abs(off) * 0.22 + sl * 14
        cost[(off < 0) | (wet < r * s + 1.5) | (h < 1.4) | (taken < r * s + 2) | (d > 40)] = 1e9
        i, j = np.unravel_index(np.argmin(cost), cost.shape)
        px, pz = float(X[i, j]), float(Z[i, j])
        c = np.array([0.0, 22.0]) if np.hypot(px, pz - 20) < 50 else way[np.argmin(np.hypot(way[:, 0] - px, way[:, 1] - pz))]
        yaw = float(np.arctan2(c[0] - px, c[1] - pz))
        q = np.hypot(X - px, Z - pz)
        k = 1 - ss(r * s * 0.7, r * s * 1.5 + 2, q)
        y = float(h[q < r * s * 0.6].mean())
        h = h * (1 - k) + y * k
        taken = np.minimum(taken, q - r * s)
        out.append(dict(id=name, x=px, z=pz, yaw=yaw, s=s, r=r * s, high=tall * s))
        print(f"  {name}: ({px:.0f}, {pz:.0f})  길에서 {road[i, j]:.1f}m, 비용 {cost[i, j]:.1f}")
    return h, out


# ---------- 높이 ----------
def build():
    r = np.hypot(X, Z)
    th = np.arctan2(Z, X)
    coast = R_ISLAND * (1 + 0.075 * fbm(np.cos(th) * 1.7, np.sin(th) * 1.7, 11, 4) * 2) + 14 * fbm(X / 60, Z / 60, 12, 3)
    inland = coast - r                                     # 바닷가에서 안쪽으로 몇 m
    bay = BAY["r"] + 14 * fbm(X / 45, Z / 45, 13, 3) - np.hypot(X - BAY["x"], Z - BAY["z"])
    inland = -np.maximum(-inland, bay + 0.0)
    inland = np.where(bay > -60, np.minimum(inland, -bay), inland)

    warp = 22 * fbm(X / 120, Z / 120, 21, 3), 22 * fbm(X / 120 + 9, Z / 120, 22, 3)
    h = 4.2 + 5.2 * fbm((X + warp[0]) / 170, (Z + warp[1]) / 170, 31, 5) * 1.6 + 0.9 * fbm(X / 26, Z / 26, 32, 4)
    h = np.maximum(h, 1.7 + 0.25 * h)

    # 북쪽과 북동쪽의 산줄기 (꼭대기에는 눈)
    mt = ss(262, 372, r) * ss(-0.15, 0.55, -Z / (r + 1e-6)) * ss(-120, 40, X + 0.25 * r)
    rid = fbm((X + warp[0]) / 105, (Z + warp[1]) / 105, 41, 6, ridged=True)
    mount = mt * (26 + 92 * np.clip(rid, 0, 1) ** 1.35)
    # 북서쪽 언덕과 서쪽 절벽
    hill = ss(285, 372, r) * ss(0.2, 0.75, -X / (r + 1e-6)) * ss(-420, -120, -np.abs(Z + 30)) * (8 + 30 * np.clip(fbm(X / 80, Z / 80, 42, 5, ridged=True), 0, 1))
    h = h + mount + hill
    # 눈 언덕: 높고 완만한 자리
    ds = zone_dist("snow")
    plateau = 17 + 3.0 * fbm(X / 48, Z / 48, 43, 4)
    k = 1 - ss(52, 104, ds)
    h = h * (1 - k) + plateau * k

    # 화산
    dv = np.hypot(X - VOLCANO["x"], Z - VOLCANO["z"])
    av = np.arctan2(Z - VOLCANO["z"], X - VOLCANO["x"])
    gully = fbm(np.cos(av) * 3.2, np.sin(av) * 3.2 + dv / 160, 51, 4)
    rv = dv / VOLCANO["r"] + 0.07 * gully
    cone = VOLCANO["h"] * np.clip(1 - rv, 0, 1) ** 1.75 * (1 + 0.12 * gully)
    top = 0.135
    crater = VOLCANO["h"] * (1 - top) ** 1.75
    cone = np.where(rv < top, crater - 13 * ss(top, top * 0.55, rv), cone)
    h = np.maximum(h, 3.5 + cone) * ss(1.25, 0.8, rv) + h * (1 - ss(1.25, 0.8, rv))

    # 붉은 계곡의 바위기둥 (층층이 깎인 모양)
    red = 1 - ss(66, 120, zone_dist("tria") + 16 * fbm(X / 40, Z / 40, 61, 3))
    h = h * (1 - red * 0.72) + (4.5 + 1.2 * fbm(X / 30, Z / 30, 62, 4)) * red * 0.72
    for i, (bx, bz, br, bh) in enumerate(BUTTES):
        d = np.hypot(X - bx, Z - bz) / (br * (1 + 0.28 * fbm(X / 14 + i, Z / 14, 63, 4)))
        p = 1.0 * ss(1.0, 0.86, d) * 0.62 + 0.38 * ss(0.74, 0.62, d) + 0.35 * ss(1.75, 0.95, d) * (1 - ss(1.0, 0.86, d))
        h = np.maximum(h, 4.5 + bh * p + 0.8 * fbm(X / 6, Z / 6, 64, 2) * ss(1.2, 0.9, d))

    # 사막 모래언덕
    dune = 1 - ss(70, 118, zone_dist("gobi") + 14 * fbm(X / 50, Z / 50, 71, 3))
    w = (X * 0.82 + Z * 0.57 + 26 * fbm(X / 90, Z / 90, 72, 3)) / 34
    f = w - np.floor(w)
    wave = np.where(f < 0.72, ss(0, 0.72, f), 1 - ss(0.72, 1.0, f))
    dunes = 3.4 + 5.4 * wave * (0.45 + 0.75 * ss(-0.5, 0.5, fbm(X / 110, Z / 110, 73, 2))) + 0.12 * np.sin(w * 62)
    h = h * (1 - dune) + dunes * dune

    # 구역 가운데는 공룡이 다니기 좋게 완만하게
    soft = ndi.gaussian_filter(h, 14)
    for kz, amt in (("cret", .75), ("jura", .8), ("pampa", .8), ("crest", .7), ("korea", .5), ("forest", .6), ("feather", .5), ("lake", .6)):
        k = (1 - ss(ZONES[kz]["r"] * 0.7, ZONES[kz]["r"] * 1.35, zone_dist(kz))) * amt
        h = h * (1 - k) + soft * k
    k = (1 - ss(30, 62, zone_dist("plaza")))
    h = h * (1 - k) + 4.6 * k
    # 늪: 물웅덩이가 여기저기
    dl = zone_dist("lake")
    k = 1 - ss(58, 104, dl)
    swamp = 1.0 + 1.9 * fbm(X / 26, Z / 26, 81, 4)
    h = h * (1 - k * 0.85) + swamp * k * 0.85

    # 바닷가: 모래사장, 북서쪽은 절벽
    cliff = ss(0.35, 0.9, -Z / (r + 1e-6)) * 0.8 + ss(0.75, 0.98, -X / (r + 1e-6)) * 0.55
    beach = ss(0, 1, inland / (34 - 22 * np.clip(cliff, 0, 1)))
    under = -1.2 - 10.5 * ss(0, 90, -inland) - 0.05 * np.clip(-inland, 0, 140)
    shore = 0.05 + 1.5 * ss(0, 16, inland)
    h = np.where(inland > 0, shore * (1 - beach) + np.maximum(h, 0.8) * beach, 0.05 + (under - 0.05) * ss(0, 22, -inland))

    # 강과 연못
    wet = np.full((N, N), 99.0)
    for rv_ in RIVERS:
        pts = spline(rv_["pts"], False)
        # 구불구불하게: 흐르는 방향의 옆으로 밀어요 (양 끝과 길을 건너는 곳은 제자리)
        n_ = len(pts)
        t_ = np.gradient(pts, axis=0)
        t_ /= np.linalg.norm(t_, axis=1, keepdims=True)
        i_ = np.arange(n_)
        bend = 7.5 * np.sin(i_ / 13.0) + 4.0 * np.sin(i_ / 5.7 + 1.3)
        cross = np.min([np.min(np.linalg.norm(pts[:, None] - spline(r_["pts"], r_["closed"], 4)[None], axis=2), axis=1) for r_ in ROADS.values()], axis=0)
        bend *= ss(6, 34, cross) * ss(0, 12, i_) * ss(0, 12, n_ - 1 - i_)
        wob = pts + np.stack([-t_[:, 1], t_[:, 0]], 1) * bend[:, None]
        d = near_line(wob) + 2.6 * fbm(X / 17, Z / 17, 91, 3)
        w_ = rv_["w"] * (1 + 0.45 * fbm(X / 42, Z / 42, 94, 2))
        bank = ss(w_ * 0.35, w_ * 2.9, d)
        bed = -rv_["d"] + 0.35 * fbm(X / 9, Z / 9, 92, 3)
        h = np.where(h > bed, bed + (h - bed) * bank, h)
        wet = np.minimum(wet, d - w_)
    for px, pz, rx, rz, dp in PONDS:
        q = np.hypot((X - px) / rx, (Z - pz) / rz) * (1 + 0.16 * fbm(X / 16 + px, Z / 16, 93, 3))
        k = ss(0.55, 1.55, q)
        bed = -dp + dp * 0.55 * ss(0, 1.0, q)
        h = np.where(h > bed, bed + (h - bed) * k, h)
        wet = np.minimum(wet, (q - 1) * min(rx, rz))

    # 길: 울퉁불퉁한 땅을 깎아 평평하게, 강은 얕은 여울로 건너요
    road_d = np.full((N, N), 999.0)
    lines = {}
    sm = ndi.gaussian_filter(h, 7)
    for name, rd in ROADS.items():
        pts = spline(rd["pts"], rd["closed"])
        ij = np.clip(((pts + SIZE / 2) / SIZE * N).astype(int), 0, N - 1)
        y = sm[ij[:, 1], ij[:, 0]]
        y = np.maximum(y, -0.28)
        y = ndi.gaussian_filter1d(y, 9, mode="wrap" if rd["closed"] else "nearest")
        y = np.maximum(y, -0.3)
        d, v = near_line(pts, y)
        v = ndi.gaussian_filter(v, 2.0)
        k = 1 - ss(rd["w"] + 1.0, rd["w"] + 10.0, d)
        h = h * (1 - k) + v * k
        road_d = np.minimum(road_d, d - rd["w"])
        lines[name] = pts
    # 바퀴 자국
    rut = np.exp(-((road_d + 1.4) / 0.55) ** 2)
    h -= 0.07 * rut
    k = 1 - ss(16, 30, zone_dist("plaza"))
    h = h * (1 - k) + 4.6 * k
    h, sets = place_sets(h, road_d, wet, lines)
    h = np.clip(h, H0 + 0.1, H1 - 0.1)
    return dict(sets=sets, h=h, inland=inland, road=road_d, wet=wet, dv=dv, rv=rv, red=red, dune=dune, lines=lines, dl=dl, ds=ds, mt=mt, r=r)


def slope_of(h):
    gz, gx = np.gradient(h, SIZE / N)
    return np.hypot(gx, gz), gx, gz


# ---------- 땅 재질 ----------
LAYERS = ["meadow", "forest", "dirt", "sand", "red", "rock", "snow", "dry"]


def splat(T):
    h, sl = T["h"], slope_of(ndi.gaussian_filter(T["h"], 1.2))[0]
    n1, n2, n3 = fbm(X / 34, Z / 34, 101, 4), fbm(X / 11, Z / 11, 102, 4), fbm(X / 90, Z / 90, 103, 3)
    W = {k: np.zeros((N, N)) for k in LAYERS}
    W["meadow"][:] = 1.0

    def put(k, a):
        a = np.clip(a, 0, 1)
        for q in LAYERS:
            W[q] *= 1 - a
        W[k] += a
    # 숲 바닥
    woods = np.maximum.reduce([
        1 - ss(ZONES["forest"]["r"] * 0.8, ZONES["forest"]["r"] * 1.9, zone_dist("forest") + 30 * n1),
        0.75 * (1 - ss(ZONES["feather"]["r"] * 0.7, ZONES["feather"]["r"] * 1.5, zone_dist("feather") + 20 * n1)),
        0.9 * ss(0.05, 0.4, n3 + 0.25 * n1) * ss(120, 200, T["r"]) * (1 - ss(40, 90, h)),
        0.55 * (1 - ss(40, 75, zone_dist("korea") + 18 * n1))])
    T["woods"] = woods
    put("forest", woods * (0.55 + 0.6 * ss(-0.3, 0.3, n2)))
    # 마른 들판: 남쪽 나라, 백악기 평원, 쥐라기 평원의 얼룩
    dry = np.maximum.reduce([1 - ss(50, 105, zone_dist("pampa") + 24 * n1), 0.55 * (1 - ss(40, 100, zone_dist("cret") + 26 * n1)),
                             0.4 * (1 - ss(40, 110, zone_dist("jura") + 30 * n1))])
    T["dry"] = dry
    put("dry", dry * (0.45 + 0.9 * ss(-0.25, 0.3, n1 + 0.5 * n2)))
    # 바위: 가파른 곳과 높은 산
    rock = np.maximum(ss(0.55, 0.95, sl + 0.12 * n2), 0.85 * ss(34, 62, h + 10 * n1))
    put("rock", rock)
    # 화산: 검은 바위
    put("rock", ss(1.02, 0.7, T["rv"] + 0.12 * n1))
    # 붉은 계곡
    put("red", np.clip(T["red"] * 1.25 + 0.2 * n2 * T["red"], 0, 1))
    # 눈
    snow = np.maximum((1 - ss(54, 98, T["ds"] + 16 * n1)), ss(40, 58, h + 9 * n1) * T["mt"]) * (1 - ss(0.75, 1.25, sl + 0.1 * n2))
    T["snow"] = snow
    put("snow", snow * 1.1)
    # 사막, 바닷가 모래
    put("sand", T["dune"] * 1.15)
    beach = (1 - ss(1.1, 2.4, h + 0.5 * n2)) * ss(60, -4, T["inland"]) * (1 - ss(0.45, 0.8, sl))
    put("sand", beach)
    # 늪과 강가의 진흙
    mud = (1 - ss(-0.4, 5.0, T["wet"] + 1.5 * n2)) * (1 - 0.6 * T["dune"])
    put("dirt", mud * 0.9)
    put("dirt", 0.8 * (1 - ss(60, 100, T["dl"])) * ss(0.25, -0.15, h - 1.2 + n2))
    # 길과 광장
    road = 1 - ss(-0.6, 1.5, T["road"] + 0.9 * n2)
    keep = 1 - 0.55 * T["dune"] - 0.45 * T["red"]
    put("dirt", road * keep * (1 - 0.65 * snow))
    put("dirt", (1 - ss(20, 32, zone_dist("plaza") + 5 * n2)) * 0.85)
    tot = sum(W.values())
    for k in LAYERS:
        W[k] = ndi.gaussian_filter(W[k] / tot, 0.7)
    return W, sl


def tint(T, W, sl):
    """큰 색 얼룩 (1 = 그대로). 풀밭의 얼룩, 붉은 바위의 줄무늬, 검은 화산"""
    h = T["h"]
    c = np.ones((N, N, 3))
    n = fbm(X / 55, Z / 55, 111, 4)[..., None]
    c *= 1 + 0.16 * n * np.array([1.0, 0.7, 0.2])
    band = np.sin(h * 1.35 + 1.4 * fbm(X / 40, Z / 40, 112, 3)) * 0.5 + 0.5
    red = (T["red"] * ss(0.35, 0.8, sl))[..., None]
    c = c * (1 - red) + red * (np.array([0.78, 0.66, 0.6]) + band[..., None] * np.array([0.34, 0.36, 0.36]))
    v = ss(1.05, 0.55, T["rv"])[..., None]
    c = c * (1 - v) + v * (np.array([0.42, 0.37, 0.36]) * (1 + 0.3 * n))
    # 물가의 젖은 땅은 어둡게
    damp = (1 - ss(0.1, 1.1, h))[..., None] * (h > -3)[..., None]
    c *= 1 - 0.3 * damp
    return c


SUN = np.array([0.52, 0.74, 0.42]) / np.linalg.norm([0.52, 0.74, 0.42])  # sky.js의 해 방향과 같아요


def light(T, plants):
    """미리 계산한 그늘: 산 그림자 + 움푹한 곳 + 나무 아래"""
    h = ndi.zoom(T["h"], 0.5, order=1)
    M = h.shape[0]
    step = SIZE / M
    sh = np.ones_like(h)
    dx, dz = SUN[0] / np.hypot(SUN[0], SUN[2]), SUN[2] / np.hypot(SUN[0], SUN[2])
    tan = SUN[1] / np.hypot(SUN[0], SUN[2])
    ii, jj = np.mgrid[0:M, 0:M].astype(float)
    for d in np.concatenate([np.arange(1, 12, 1), np.arange(12, 90, 3)]):
        q = ndi.map_coordinates(h, [ii + dz * d, jj + dx * d], order=1, mode="nearest")
        sh = np.minimum(sh, 1 - ss(-0.6, 1.6, q - (h + tan * d * step)))
    ao = np.zeros_like(h)
    for s, a in ((2, .5), (6, .35), (16, .25)):
        ao += a * np.clip((ndi.gaussian_filter(h, s) - h) / (s * step * 0.32), -0.4, 1)
    out = (0.55 + 0.45 * ndi.gaussian_filter(sh, 0.8)) * (1 - 0.45 * np.clip(ao, 0, 1))
    out = ndi.zoom(out, 2, order=1)
    # 나무 그늘
    blob = np.zeros((N, N))
    spots = [(PLANTS[k], arr) for k, arr in plants.items()] + [(dict(shade=q["r"] * 0.75, high=q["high"], dark=0.5), [(q["x"], q["z"], 1, 0)]) for q in T["sets"]]
    for sp, arr in spots:
        if not sp.get("shade"):
            continue
        for x, z, s, _ in arr:
            r = sp["shade"] * s
            cx, cz = x - SUN[0] / SUN[1] * sp["high"] * s * 0.35, z - SUN[2] / SUN[1] * sp["high"] * s * 0.35
            i0, i1 = int((cz - r * 1.6 + SIZE / 2)), int((cz + r * 1.6 + SIZE / 2)) + 1
            j0, j1 = int((cx - r * 1.6 + SIZE / 2)), int((cx + r * 1.6 + SIZE / 2)) + 1
            if i0 < 0 or j0 < 0 or i1 >= N or j1 >= N:
                continue
            d2 = ((X[i0:i1, j0:j1] - cx) ** 2 + (Z[i0:i1, j0:j1] - cz) ** 2) / r ** 2
            blob[i0:i1, j0:j1] = np.maximum(blob[i0:i1, j0:j1], np.exp(-d2 * 1.3) * sp.get("dark", 0.42))
    return out * (1 - blob)


# ---------- 나무와 바위 자리 ----------
# high: 높이(m), shade: 그늘 반지름(m), hit: 부딪히는 반지름(m)
PLANTS = {
    "conifer":   dict(high=22, shade=5.0, hit=0.75),
    "redwood":   dict(high=30, shade=5.5, hit=1.1),
    "araucaria": dict(high=22, shade=6.0, hit=0.8),
    "broadleaf": dict(high=12, shade=5.5, hit=0.7),
    "ginkgo":    dict(high=13, shade=4.8, hit=0.6),
    "treefern":  dict(high=5.5, shade=2.8, hit=0.35),
    "palm":      dict(high=9, shade=3.2, hit=0.4),
    "cycad":     dict(high=2.4, shade=1.7, hit=0.4),
    "snowpine":  dict(high=17, shade=4.2, hit=0.7),
    "dead":      dict(high=9, shade=2.0, hit=0.45, dark=0.25),
    "bush":      dict(high=1.5, shade=1.3, hit=0),
    "fern":      dict(high=1.1, shade=0.9, hit=0, dark=0.3),
    "horsetail": dict(high=1.8, shade=0.7, hit=0, dark=0.25),
    "shrub":     dict(high=1.0, shade=0.8, hit=0, dark=0.25),
    "reed":      dict(high=1.7, shade=0.7, hit=0, dark=0.25),
    "log":       dict(high=1.0, shade=1.6, hit=1.3),
    "boulder":   dict(high=1.6, shade=1.7, hit=1.0),
    "redrock":   dict(high=2.0, shade=1.9, hit=1.1),
    "mossrock":  dict(high=1.3, shade=1.5, hit=0.9),
}
KINDS = list(PLANTS)


def scatter(T, W, sl):
    rng = np.random.default_rng(5)
    h = T["h"]
    out = {k: [] for k in PLANTS}
    cell = 4.0
    busy = {}

    def free(x, z, r):
        ci, cj = int(x // cell), int(z // cell)
        k = int(np.ceil((r + 3.5) / cell))
        for a in range(ci - k, ci + k + 1):
            for b in range(cj - k, cj + k + 1):
                for (px, pz, pr) in busy.get((a, b), ()):
                    if (px - x) ** 2 + (pz - z) ** 2 < (r + pr) ** 2:
                        return False
        return True

    def at(A, x, z):
        return A[min(N - 1, int((z + SIZE / 2) / SIZE * N)), min(N - 1, int((x + SIZE / 2) / SIZE * N))]

    for q in T["sets"]:                                    # 꾸미는 것 둘레는 비워요
        for a in np.arange(-q["r"], q["r"] + 1, 2.0):
            for b in np.arange(-q["r"], q["r"] + 1, 2.0):
                if np.hypot(a, b) <= q["r"]:
                    busy.setdefault((int((q["x"] + a) // cell), int((q["z"] + b) // cell)), []).append((q["x"] + a, q["z"] + b, 1.6))
    zd = {k: zone_dist(k) for k in ZONES}
    clump = fbm(X / 30, Z / 30, 121, 4)
    fine = fbm(X / 12, Z / 12, 122, 3)

    def open_ground(k, a, b):
        return ss(ZONES[k]["r"] * a, ZONES[k]["r"] * b, zd[k])
    # 공룡이 노는 한가운데는 비우고, 숲과 구역 가장자리는 빽빽하게
    clear = np.minimum.reduce([open_ground(k, .55, 1.05) for k in ("cret", "jura", "pampa", "crest", "lake", "tria", "gobi")] +
                              [open_ground(k, .3, .8) for k in ("korea", "snow", "feather")] + [open_ground("forest", .1, .55), open_ground("plaza", .75, 1.1)])
    land = (h > 1.0) & (T["road"] > 3.2) & (sl < 0.75)
    dens = {}
    g = np.clip(1 - T["dune"] * 1.6 - T["red"] * 1.3 - T["snow"] - ss(1.1, 0.8, T["rv"]), 0, 1) * land
    in_f = 1 - ss(ZONES["forest"]["r"] * 0.9, ZONES["forest"]["r"] * 1.9, zd["forest"])
    in_j = 1 - ss(90, 170, zd["jura"])
    in_k = 1 - ss(40, 95, zd["korea"])
    in_p = 1 - ss(60, 120, zd["pampa"])
    in_c = 1 - ss(70, 130, zd["cret"])
    in_l = 1 - ss(70, 120, zd["lake"])
    in_r = 1 - ss(60, 110, zd["crest"])
    in_q = 1 - ss(40, 90, zd["feather"])
    grove = ss(0.0, 0.35, clump)
    dens["redwood"] = g * clear * np.maximum(in_f * 0.9, 0.5 * T["woods"] * ss(200, 260, T["r"])) * (0.35 + grove)
    dens["conifer"] = g * clear * np.clip(0.75 * T["woods"] + 0.5 * in_j * grove + 0.6 * in_k * grove + 0.4 * ss(18, 34, h), 0, 1)
    dens["araucaria"] = g * clear * np.clip(0.55 * in_j * grove + 0.75 * in_p * (0.2 + grove) + 0.25 * T["woods"], 0, 1)
    dens["broadleaf"] = g * clear * np.clip(0.8 * in_c * grove + 0.65 * in_r * (0.2 + grove) + 0.3 * in_k + 0.2 * grove, 0, 1) * (1 - in_f)
    dens["ginkgo"] = g * clear * np.clip(1.2 * in_q * (0.3 + grove) + 0.35 * in_k * grove, 0, 1)
    dens["treefern"] = g * np.maximum(clear, 0.25) * np.clip(1.0 * in_f + 0.7 * in_l + 0.35 * T["woods"] + 0.3 * in_r, 0, 1) * ss(-0.1, 0.35, fine)
    dens["palm"] = (g * np.clip(0.8 * in_l * grove + 0.5 * in_r * grove, 0, 1) + land * 0.55 * ss(70, 25, T["inland"]) * ss(8, 16, T["inland"]) * (1 - T["snow"]) * ss(-0.2, 0.5, Z / (T["r"] + 1)) * grove
                    + land * T["dune"] * 1.0 * (1 - ss(6, 16, np.abs(T["wet"] - 7)))) * np.maximum(clear, .4)
    dens["cycad"] = g * np.maximum(clear, 0.18) * np.clip(0.35 + 0.4 * in_j + 0.4 * in_p + 0.3 * in_c, 0, 1) * ss(0.05, 0.4, fine)
    dens["snowpine"] = land * clear * np.maximum((1 - ss(70, 120, T["ds"])) * 0.9, T["snow"] * 0.7) * (0.25 + grove) * (h < 62)
    dens["dead"] = land * clear * np.clip(0.5 * T["dune"] * grove * 0.4 + 0.6 * T["red"] * grove * 0.5 + 0.8 * ss(1.3, 1.0, T["rv"]) * ss(0.6, 0.9, T["rv"]), 0, 1)
    dens["bush"] = g * np.maximum(clear, 0.3) * (0.3 + 0.5 * grove) * ss(-0.1, 0.4, fine)
    dens["fern"] = g * (0.35 + 0.65 * T["woods"]) * ss(-0.15, 0.3, fine)
    dens["horsetail"] = (h > 0.35) * (T["road"] > 2) * (1 - ss(2, 13, T["wet"])) * (1 - T["snow"]) * (1 - T["dune"] * .5) * ss(-0.1, 0.3, fine)
    dens["shrub"] = land * np.clip(T["dune"] * 0.5 + T["red"] * 0.6 + 0.3 * in_p, 0, 1) * ss(0.0, 0.35, fine)
    dens["reed"] = (h > -0.45) * (h < 0.7) * (T["road"] > 2.5) * (1 - ss(1, 7, T["wet"])) * (1 - T["snow"]) * ss(-0.05, 0.25, fine)
    dens["log"] = g * np.clip(0.6 * in_f + 0.3 * T["woods"] + 0.3 * in_l, 0, 1) * np.maximum(clear, .3)
    dens["boulder"] = land * (0.10 + 0.5 * ss(16, 40, h) + 0.4 * ss(1.35, 1.0, T["rv"])) * np.maximum(clear, .35) * (1 - T["red"]) * (1 - T["dune"])
    dens["redrock"] = land * np.clip(T["red"] + 0.25 * T["dune"], 0, 1) * np.maximum(clear, .3)
    dens["mossrock"] = g * np.clip(0.55 * in_f + 0.35 * in_k + 0.3 * in_r + 0.15, 0, 1) * np.maximum(clear, .3)
    # 종류: 시도 횟수, 서로 떨어질 거리, 크기 폭
    plan = [("redwood", 5200, 3.4, .75, 1.2), ("araucaria", 5200, 4.2, .7, 1.2), ("conifer", 7200, 3.2, .65, 1.2), ("broadleaf", 5200, 4.0, .75, 1.25),
            ("ginkgo", 3600, 3.6, .7, 1.2), ("snowpine", 3600, 3.2, .6, 1.2), ("palm", 3000, 2.4, .7, 1.25), ("dead", 1600, 3.0, .6, 1.2),
            ("boulder", 2600, 1.6, .5, 2.4), ("redrock", 1600, 1.8, .5, 2.6), ("mossrock", 1700, 1.4, .5, 2.0), ("log", 700, 2.4, .8, 1.4),
            ("treefern", 5200, 1.7, .6, 1.25), ("cycad", 4200, 1.2, .6, 1.3), ("bush", 6000, 1.0, .6, 1.5), ("shrub", 3600, .8, .6, 1.4),
            ("horsetail", 5200, .6, .7, 1.4), ("reed", 6500, .5, .7, 1.4), ("fern", 11000, .7, .6, 1.5)]
    for k, tries, gap, s0, s1 in plan:
        D = dens[k]
        # 확률이 0인 넓은 곳을 헛되이 찍지 않게, 무게대로 골라요
        p = np.cumsum((D ** 1.0).ravel())
        if p[-1] <= 0:
            continue
        pick = np.searchsorted(p, rng.random(tries) * p[-1])
        jz, jx = np.unravel_index(pick, D.shape)
        xs = axis[jx] + (rng.random(tries) - .5) * SIZE / N
        zs = axis[jz] + (rng.random(tries) - .5) * SIZE / N
        full = D.sum() * (SIZE / N) ** 2 / (gap * gap * 7.0)  # 이 넓이에 어울리는 그루 수
        n = 0
        for x, z in zip(xs, zs):
            if n >= full:
                break
            s = s0 + (s1 - s0) * rng.random() ** 1.6
            if not free(x, z, gap * s):
                continue
            out[k].append((x, z, s, rng.random()))
            busy.setdefault((int(x // cell), int(z // cell)), []).append((x, z, gap * s))
            n += 1
    return out


# ---------- 내보내기 ----------
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--preview", action="store_true")
    a = ap.parse_args()
    T = build()
    W, sl = splat(T)
    plants = scatter(T, W, sl)
    L = light(T, plants)
    c = tint(T, W, sl)
    SRC.mkdir(parents=True, exist_ok=True)
    preview(T, W, L, c, plants)
    print("나무와 바위:", {k: len(v) for k, v in plants.items()}, "모두", sum(map(len, plants.values())))
    if a.preview:
        return
    OUT.mkdir(parents=True, exist_ok=True)
    # 높이: 2m 칸의 모서리 값 (칸 가운데가 아니라 -512, -510, … 자리)
    e = np.arange(513) * 2.0 - 0.5
    hh = ndi.map_coordinates(T["h"], np.meshgrid(e, e, indexing="ij"), order=1, mode="nearest")
    q = np.round((hh - H0) / (H1 - H0) * 65535).astype("<u2")
    (OUT / "height.bin").write_bytes(q.tobytes())
    S = np.stack([W[k] for k in LAYERS], -1)
    S = S.reshape(N // 2, 2, N // 2, 2, 8).mean((1, 3))
    S /= S.sum(-1, keepdims=True)
    for i in range(2):
        Image.fromarray((S[..., i * 4:i * 4 + 3] * 255 + .5).astype(np.uint8)).save(OUT / f"splat{i}.webp", quality=92, method=6)
    # 네 번째 재질들(sand, dry)은 따로 한 장에
    Image.fromarray((np.stack([S[..., 3], S[..., 7], np.zeros_like(S[..., 0])], -1) * 255 + .5).astype(np.uint8)).save(OUT / "splat2.webp", quality=92, method=6)
    # 색 얼룩과 그늘을 곱해서 한 장에 (0.5 = 그대로)
    t = np.clip(c * L[..., None] * 0.5, 0, 1) ** (1 / 2.2)
    Image.fromarray((t * 255 + .5).astype(np.uint8)).save(OUT / "tint.webp", quality=88, method=6)
    rows = []
    for ki, k in enumerate(KINDS):
        for x, z, s, r in plants[k]:
            rows.append((round((x + SIZE / 2) * 60), round((z + SIZE / 2) * 60), min(255, round(s * 80)), int(r * 255), ki, 0))
    b = np.zeros(len(rows), np.dtype([("x", "<u2"), ("z", "<u2"), ("s", "u1"), ("r", "u1"), ("k", "u1"), ("p", "u1")]))
    for i, f in enumerate(("x", "z", "s", "r", "k", "p")):
        b[f] = [r[i] for r in rows]
    (OUT / "plants.bin").write_bytes(b.tobytes())
    js = dict(size=SIZE, h0=H0, h1=H1, n=513, radius=R_ISLAND, sun=[round(float(v), 4) for v in SUN], zones=ZONES, volcano=VOLCANO, pier=PIER, bay=BAY,
              ponds=PONDS, kinds=[dict(id=k, high=PLANTS[k]["high"], hit=PLANTS[k]["hit"]) for k in KINDS], layers=LAYERS,
              sets=[[q["id"], round(q["x"], 1), round(q["z"], 1), round(q["yaw"], 3), q["s"]] for q in T["sets"]],
              roads=[dict(id=k, w=ROADS[k]["w"], closed=ROADS[k]["closed"], pts=[[round(float(v), 1) for v in p] for p in T["lines"][k][::4]]) for k in ROADS])
    (OUT / "world.json").write_text(json.dumps(js, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    for f in sorted(OUT.iterdir()):
        print(f"{f.name}: {f.stat().st_size // 1024} KB")


COL = {"meadow": (88, 118, 48), "forest": (84, 72, 44), "dirt": (128, 98, 66), "sand": (206, 178, 128), "red": (168, 92, 58), "rock": (120, 114, 106),
       "snow": (236, 240, 246), "dry": (160, 142, 78)}


def preview(T, W, L, c, plants):
    h = T["h"]
    img = sum(W[k][..., None] * np.array(COL[k], float) for k in LAYERS)
    gx, gz = slope_of(h)[1:]
    n = np.stack([-gx, np.ones_like(h), -gz], -1)
    n /= np.linalg.norm(n, axis=-1, keepdims=True)
    lam = np.clip(n @ SUN, 0, 1)
    img = img * c * (0.35 + 0.95 * lam * L)[..., None]
    water = h < 0
    deep = np.clip(-h / 9, 0, 1)[..., None]
    img = np.where(water[..., None], (np.array([70, 150, 160]) * (1 - deep) + np.array([20, 70, 112]) * deep), img)
    lava = (T["rv"] < 0.1)[..., None]
    img = np.where(lava, np.array([255, 120, 30]), img)
    col = {"conifer": (30, 62, 34), "redwood": (26, 54, 30), "araucaria": (40, 74, 34), "broadleaf": (62, 98, 38), "ginkgo": (150, 150, 44), "snowpine": (120, 140, 140),
           "treefern": (60, 104, 40), "palm": (70, 116, 46), "dead": (92, 80, 66), "boulder": (120, 116, 110), "redrock": (150, 84, 56), "mossrock": (92, 100, 72)}
    im = img.copy()
    for k, arr in plants.items():
        if k not in col:
            continue
        rr = PLANTS[k]["shade"] * .62
        for x, z, s, _ in arr:
            r = max(.8, rr * s)
            i, j = z + SIZE / 2, x + SIZE / 2
            i0, i1, j0, j1 = int(i - r), int(i + r) + 1, int(j - r), int(j + r) + 1
            if i0 < 0 or j0 < 0 or i1 >= N or j1 >= N:
                continue
            yy, xx = np.mgrid[i0:i1, j0:j1]
            m = (yy - i) ** 2 + (xx - j) ** 2 <= r * r
            sh = 1.1 - 0.35 * ((yy - i) * .5 + (xx - j) * -.5) / r
            im[i0:i1, j0:j1][m] = (np.array(col[k]) * sh[..., None])[m]
    im = Image.fromarray(np.clip(im, 0, 255).astype(np.uint8))
    im.save(SRC / "preview.jpg", quality=92)
    OUT.mkdir(parents=True, exist_ok=True)
    im.crop((62, 62, 962, 962)).resize((640, 640), Image.LANCZOS).save(OUT / "map.webp", quality=82, method=6)


if __name__ == "__main__":
    main()
