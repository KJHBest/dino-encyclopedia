"""섬의 자연 재료 만들기: 땅 재질 8장, 나뭇잎·가지 그림 20칸, 하늘 (Krea 2 Turbo로 만든 사진)

  python park/tools/nature.py make [이름…] [--redo]   # 사진 만들기 → assets_src/nature/<이름>.png
  python park/tools/nature.py sheet                   # 모아 보기
  python park/tools/nature.py pack                    # 게임에 쓰는 파일로 → models/world/
        ground.webp / ground_h.webp    땅 재질 8칸을 세로로 (색 / 높낮이). _lo는 옛 기기용 절반 크기
        leaves.webp / leaves_a.webp    나뭇잎 20칸 (색 / 투명도), leaves.json 가로세로 비율
        sky.webp / wood.webp           하늘 / 나무판
"""
import argparse
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi

PARK = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(PARK / "tools"))
SRC = PARK / "assets_src" / "nature"
OUT = PARK / "models" / "world"

TOP = "Seamless ground texture, photographed straight down from above, perfectly flat even overcast light, no shadows, no objects, no perspective, sharp detail everywhere, natural muted colors: "
# terrain.py의 LAYERS와 같은 순서
GROUND = {
    "meadow": "a dense wild meadow lawn of short green grass blades mixed with small clover and tiny leaves",
    "forest": "a forest floor covered with brown pine needles, bits of green moss, small twigs, dead leaves and a few tiny ferns",
    "dirt": "packed light brown dirt with small pebbles, fine cracks and a little dust",
    "sand": "a small one meter patch of fine pale beige beach sand grains, almost flat and even, with only faint tiny soft bumps, a camera pointing exactly straight down, the same grain size in every corner, no dunes, no long lines",
    "red": "dry orange-red desert soil with small red stones and fine gravel",
    "rock": "weathered grey natural rock surface with cracks, ledges and a little lichen",
    "snow": "fresh clean snow surface with soft small bumps and subtle blueish hollows",
    "dry": "dry golden brown savanna grass, short straw lying over bare light soil",
}
CARD = ", flat lay, perfectly isolated on a pure white background, no shadow, evenly lit, sharp focus, the whole thing inside the frame, natural colors, botanical photograph"
SIDE = ", side view at eye level, growing from the bottom center, perfectly isolated on a pure white background, no ground, no shadow, evenly lit, sharp focus, the whole plant inside the frame, natural colors, photograph"
# 나뭇잎 그림 칸 (5 x 4, 왼쪽 위부터). flora.js의 CELL과 같은 순서
CARDS = {
    "conifer": "one single large flat spruce branch densely covered with dark green needles with many side twigs, seen from directly above, the cut stem at the bottom center, the tip pointing up" + CARD,
    "redwood": "one single flat drooping coast redwood branch with many feathery deep green needle sprays, seen from directly above, the cut stem at the bottom center, the tip pointing up" + CARD,
    "araucaria": "one single thick monkey puzzle tree (Araucaria) branch with dense spiky overlapping dark green scale leaves and several side shoots, seen from directly above, the cut stem at the bottom center, the tip pointing up" + CARD,
    "broadleaf": "one leafy magnolia tree twig with a very dense bunch of many glossy green oval leaves, the stem at the bottom center, the leaves filling a round shape" + CARD,
    "ginkgo": "one ginkgo tree twig with a very dense bunch of many golden yellow and yellow-green fan-shaped leaves, the stem at the bottom center, the leaves filling a round shape" + CARD,
    "frond": "one single large green tree fern frond with fine double-divided leaflets, seen from directly above, completely flat, the stem at the bottom center, the tip pointing straight up" + CARD,
    "palm": "one single green feather palm leaf with many long narrow leaflets, seen from directly above, completely flat, the stem at the bottom center, the tip pointing straight up" + CARD,
    "cycad": "one single stiff dark green cycad (sago palm) leaf with many narrow pointed leaflets on both sides, seen from directly above, flat, the stem at the bottom center, the tip pointing straight up" + CARD,
    "snowpine": "one single large flat spruce branch with dark green needles heavily covered with fresh white snow, seen from directly above, the cut stem at the bottom center, the tip pointing up, isolated on a plain solid pure blue background, no shadow, evenly lit, sharp focus, photograph",
    "bush": "one dense round wild green shrub with small leaves" + SIDE,
    "horsetail": "a clump of tall green horsetail plants (Equisetum) with whorls of thin branches" + SIDE,
    "reed": "a clump of tall green and straw-colored reeds with narrow leaves and brown cattail heads" + SIDE,
    "shrub": "one low dry grey-green desert shrub (saxaul, sagebrush) with thin twigs" + SIDE,
    "grass": "a clump of fresh green wild meadow grass with thin curved blades and a few seed heads" + SIDE,
    "drygrass": "a clump of dry golden savanna grass with thin straw blades and seed heads" + SIDE,
    "twig": "one single bare dead tree branch with many thin forked twigs, grey-brown, no leaves, seen from directly above, the thick end at the bottom center" + CARD,
    "flowers": "a loose clump of small white magnolia-like and yellow wild flowers with green stems and leaves" + SIDE,
    "fern": "one lush green fern plant with many arching fronds" + SIDE,
    "moss": "a dense hanging curtain of bright green moss and thin vines, hanging down from the top" + CARD,
}
# 스무 번째 칸은 나무껍질 네 줄 (침엽수, 삼나무, 야자, 마른 나무)
BARKS = {
    "bark_conifer": "close-up of rough grey-brown pine tree bark with vertical cracks, flat even light, fills the whole frame, texture photograph",
    "bark_redwood": "close-up of fibrous reddish brown redwood bark with long vertical grooves, flat even light, fills the whole frame, texture photograph",
    "bark_palm": "close-up of a palm tree trunk with horizontal leaf scar rings, brown and grey, flat even light, fills the whole frame, texture photograph",
    "bark_dead": "close-up of pale grey dry barkless dead wood with fine vertical cracks, flat even light, fills the whole frame, texture photograph",
}
SKY = ("A wide panorama photograph of a clear deep blue summer sky with many separate crisp fluffy white cumulus clouds of different sizes floating in a row above the horizon, "
       "sharp sunlit cloud edges with soft grey undersides, plenty of blue sky visible between the clouds, a few thin wispy clouds higher up, pale blue at the very bottom, "
       "no sun disc, no ground, no sea, no horizon line, no birds, real photograph, high detail")


def jobs():
    j = {f"g_{k}": (TOP + v + ".", 1024, 1024) for k, v in GROUND.items()}
    j |= {f"c_{k}": ("A photograph of " + v + ".", 1024, 1024) for k, v in CARDS.items()}
    j |= {k: ("A photograph: " + v + ".", 768, 1344) for k, v in BARKS.items()}
    j["sky"] = (SKY, 2048, 768)
    j["wood"] = ("A photograph: old weathered brown wooden planks lying side by side, horizontal boards with visible wood grain, knots and a few nails, flat even light, straight from above, fills the whole frame, texture photograph.", 1024, 1024)
    return j


def make(names, redo):
    import comfy_client as c
    SRC.mkdir(parents=True, exist_ok=True)
    todo = {k: v for k, v in jobs().items() if (not names or k in names) and (redo or not (SRC / f"{k}.png").exists())}
    import time
    q = [(k, c.submit(c.krea(p, w, h, int(time.time()) % 9999 if redo else 21 + sum(map(ord, k)), f"nature/{k}"))) for k, (p, w, h) in todo.items()]
    for k, pid in q:
        try:
            c.fetch_image(c.first_file(c.wait(pid, timeout=3600), "save")).save(SRC / f"{k}.png")
            print(k, flush=True)
        except Exception as e:
            print(f"{k} 실패: {str(e)[:200]}", flush=True)


def sheet():
    names = [k for k in jobs() if (SRC / f"{k}.png").exists()]
    w = 300
    im = Image.new("RGB", (w * 7, w * -(-len(names) // 7)), "gray")
    d = ImageDraw.Draw(im)
    for i, k in enumerate(names):
        t = Image.open(SRC / f"{k}.png").convert("RGB")
        t.thumbnail((w - 4, w - 4))
        im.paste(t, (i % 7 * w, i // 7 * w))
        d.text((i % 7 * w + 5, i // 7 * w + 5), k, fill="red")
    im.save(SRC / "sheet.jpg", quality=88)
    print(SRC / "sheet.jpg")


# ---------- 이어 붙여도 티 나지 않는 땅 재질 ----------
def tileable(a, flat=10):
    """a: float HxWx3 (0~255). 큰 얼룩을 고르게 하고, 자리를 옮긴 세 장을 겹쳐 이음새를 없애요"""
    n = a.shape[0]
    big = np.stack([ndi.gaussian_filter(a[..., i], n / flat, mode="wrap") for i in range(3)], -1)
    mean = a.mean((0, 1))
    d = a - mean - (big - mean) * 0.9
    x = np.arange(n) / n
    edge = np.minimum(x, 1 - x)                        # 가장자리까지 거리: 원래 그림의 이음새는 여기
    mid = np.abs(x - 0.5)                              # 반만큼 옮긴 그림의 이음새는 가운데 줄
    noise = 0.05 * ndi.gaussian_filter(np.random.default_rng(2).normal(size=(n, n)), n / 50, mode="wrap") * n / 50 * 3.5

    def weight(line):
        t = np.minimum(line[:, None], line[None])
        t = np.clip((t - 0.02 + np.where(t > 0.05, noise, 0) * 0.5) / 0.09, 0, 1)
        return (t * t * (3 - 2 * t))[..., None]
    wa = weight(edge)
    wb = (1 - wa) * weight(mid)
    wc = 1 - wa - wb                                   # 두 이음새가 만나는 곳은 1/4만큼 옮긴 그림
    out = d * wa + np.roll(d, (n // 2, n // 2), (0, 1)) * wb + np.roll(d, (n // 4, n // 4), (0, 1)) * wc
    return np.clip(mean + out / np.sqrt(wa ** 2 + wb ** 2 + wc ** 2), 0, 255)


def height_of(a, k):
    """밝기로 짐작한 높낮이 (0~255): 밝은 곳이 솟은 곳"""
    g = a @ np.array([0.3, 0.55, 0.15])
    g = g - ndi.gaussian_filter(g, 24, mode="wrap")
    g = 0.6 * g + 0.4 * ndi.gaussian_filter(g, 2, mode="wrap") * 1.6
    return np.clip(127 + g / (g.std() + 1e-6) * (38 if k not in ("snow", "sand") else 26), 0, 255)


# 게임 안에서 어울리게 맞추는 색 (평균색)
TONE = {"meadow": (92, 112, 52), "forest": (92, 76, 52), "dirt": (142, 114, 82), "sand": (214, 190, 146), "red": (176, 104, 66), "rock": (126, 120, 112),
        "snow": (232, 238, 246), "dry": (170, 148, 92)}


def one_ground(k, lo=False):
    """lo: 옛 기기용. 멀리서 한 무늬만 되풀이해서 쓰니까 얼룩을 더 고르게 해요"""
    a = np.asarray(Image.open(SRC / f"g_{k}.png").convert("RGB").resize((1024, 1024), Image.LANCZOS), float)
    a = tileable(a, 18 if k in ("dirt", "red", "snow") else 10)
    if lo and k != "rock":
        a = tileable(a, 46)
    a = np.clip(a - a.mean((0, 1)) * 0.65 + np.array(TONE[k], float) * 0.65, 0, 255)
    return a.astype(np.uint8), height_of(a, k).astype(np.uint8)


def pack_ground():
    from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(4) as ex:
        n = len(GROUND)
        done = list(ex.map(one_ground, list(GROUND) * 2, [False] * n + [True] * n))
        jobs_ = []
        for s, tag in ((1024, ""), (512, "_lo")):
            part = done[n:] if tag else done[:n]
            C, Hh = Image.fromarray(np.vstack([d[0] for d in part])), Image.fromarray(np.vstack([d[1] for d in part]))
            jobs_ += [ex.submit(save, C.resize((s, s * 8), Image.LANCZOS), OUT / f"ground{tag}.webp", 80),
                      ex.submit(save, Hh.resize((s // 2, s * 4), Image.LANCZOS), OUT / f"ground_h{tag}.webp", 70)]
        [j.result() for j in jobs_]
    ground_check()


def ground_check(w=260):
    """땅 재질을 2x2로 이어 붙여 이음새 보기"""
    im = Image.open(OUT / "ground_lo.webp")
    out = Image.new("RGB", (w * 8, w * 2))
    for i in range(8):
        t = im.crop((0, i * 512, 512, i * 512 + 512))
        two = Image.new("RGB", (1024, 1024))
        for k in range(4):
            two.paste(t, (k % 2 * 512, k // 2 * 512))
        out.paste(two.resize((w * 2, w * 2), Image.LANCZOS).crop((0, 0, w, w * 2)), (i * w, 0))
    out.save(SRC / "ground_check.jpg", quality=88)


def save(im, path, q):
    im.save(path, quality=q, method=5)


# ---------- 나뭇잎 ----------
def cut_card(k, size=512):
    """잘라 낸 결과를 저장해 두고, 사진이나 이 함수가 바뀌었을 때만 다시 잘라요"""
    f, src = SRC / f"cut_{k}.npz", SRC / f"c_{k}.png"
    key = f"{src.stat().st_mtime_ns}-{hash_of(_cut_card)}"
    if f.exists():
        z = np.load(f)
        if str(z["key"]) == key:
            return z["C"].astype(float), z["A"].astype(float) / 255, float(z["r"])
    C, A, r = _cut_card(k, size)
    np.savez(f, C=C.astype(np.uint8), A=(A * 255 + 0.5).astype(np.uint8), r=r, key=key)
    return C, A, r


def hash_of(f):
    import hashlib
    import inspect
    return hashlib.md5(inspect.getsource(f).encode()).hexdigest()[:10]


GREEN = ("redwood", "palm", "conifer", "araucaria", "broadleaf", "cycad", "frond", "fern", "bush")   # 잎이 모두 짙은 초록인 것


def _cut_card(k, size):
    a = np.asarray(Image.open(SRC / f"c_{k}.png").convert("RGB"), float)
    if k == "snowpine":     # 파란 바탕
        key = a[..., 2] - np.maximum(a[..., 0], a[..., 1])
        al = 1 - np.clip((key - 18) / 45, 0, 1)
        a[..., 2] = np.minimum(a[..., 2], np.maximum(a[..., 0], a[..., 1]) * 1.06 + 6)
    else:                   # 흰 바탕
        d = 255 - a.min(-1)
        bg = np.median(np.concatenate([d[:24].ravel(), d[:, :24].ravel(), d[:, -24:].ravel()]))
        d = np.clip(d - bg, 0, None)
        # 배경에서 몇 점 안쪽까지는 잎 색에 흰빛이 섞여 있어요: 바로 옆의 가장 진한 잎 색을 잎의 진짜 색으로 보고 비율을 구해요
        n = a.shape[0]
        near = ndi.distance_transform_edt(d > 16) <= 3.2
        size_ = 9
        ref = np.array([0.3, 0.55, 0.15]) if k != "ginkgo" else np.array([0.05, 0.25, 0.7])
        lum = a @ ref
        off = np.arange(size_) - size_ // 2
        best, arg = np.full((n, n), 1e9), np.zeros((n, n), int)
        for j, dy in enumerate(off):
            for i, dx in enumerate(off):
                if dx * dx + dy * dy > 18:
                    continue
                v = np.roll(lum, (-dy, -dx), (0, 1))
                m = v < best
                best[m], arg[m] = v[m], j * size_ + i
        yy, xx = np.mgrid[:n, :n]
        F = a[(yy + off[arg // size_]) % n, (xx + off[arg % size_]) % n]
        w = 255.0 - bg
        al = np.clip(((w - a) * (w - F)).sum(-1) / np.maximum(((w - F) ** 2).sum(-1), 1), 0, 1)
        al = np.where(d <= 6, 0, np.where(near, np.clip((al - 0.06) / 0.86, 0, 1), 1))
        F = np.stack([ndi.gaussian_filter(F[..., i], 1.2) for i in range(3)], -1)
        if k in GREEN:      # 바닥에 비친 옅은 그림자(밝은 잿빛)는 잎이 아니에요
            mx, mn = a.max(-1), a.min(-1)
            pale = np.clip((mn - 120) / 40, 0, 1) * np.clip((0.2 - (mx - mn) / (mx + 1)) / 0.08, 0, 1)
            al = al * (1 - ndi.gaussian_filter(ndi.maximum_filter(pale, 3), 0.8))
        t = np.where(near, np.clip((al - 0.75) / 0.25, 0, 1), 1)[..., None]
        a = a * t + F * (1 - t)
    lab, n = ndi.label(al > 0.4)
    if n > 1:               # 떨어진 부스러기 빼기
        sz = ndi.sum(np.ones_like(al), lab, range(1, n + 1))
        keep = np.isin(lab, np.nonzero(sz > sz.max() * 0.004)[0] + 1)
        al = al * ndi.binary_dilation(keep, iterations=3)
    ys, xs = np.nonzero(al > 0.3)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    # 잎이 칸을 꽉 채우게 (정사각형으로 늘려요: 게임에서 실제 비율로 되돌려요)
    ratio = (x1 - x0) / (y1 - y0)
    im = Image.fromarray(a.astype(np.uint8)).crop((x0, y0, x1, y1)).resize((size - 16, size - 16), Image.LANCZOS)
    aa = Image.fromarray((al * 255).astype(np.uint8)).crop((x0, y0, x1, y1)).resize((size - 16, size - 16), Image.LANCZOS)
    C, A = np.zeros((size, size, 3)), np.zeros((size, size))
    C[8:-8, 8:-8], A[8:-8, 8:-8] = np.asarray(im, float), np.asarray(aa, float) / 255
    # 투명한 곳에도 가까운 잎 색을 채워서 테두리가 하얘지지 않게
    _, (iy, ix) = ndi.distance_transform_edt(A < 0.6, return_indices=True)
    near = C[iy, ix]
    near = np.stack([ndi.gaussian_filter(near[..., i], 4) for i in range(3)], -1)
    C = np.where(A[..., None] > 0.6, C, near)
    return C, A, ratio


# 잎 사진 한 장은 잔가지 하나예요. 그대로 쓰면 잎이 사람만 해져서, 작게 여러 번 붙여 큰 가지를 만들어요
# 이름: (몇 개, 크기(칸의 몇 배))
SPRAY = {"broadleaf": (52, 0.23), "ginkgo": (60, 0.2), "bush": (120, 0.17)}


def spray(C, A, ratio, k, size=512):
    n, part = SPRAY[k]
    S = size * 2
    rng = np.random.default_rng(5)
    img, al = Image.new("RGB", (S, S)), Image.new("L", (S, S))
    # 가운데 줄기와 곁가지
    d1, d2 = ImageDraw.Draw(img), ImageDraw.Draw(al)
    root = np.array([S * 0.5, S * 0.99])
    spots = []
    for i in range(n):
        t = np.sqrt((i + 0.5) / n)                                   # 가운데(0) → 가장자리(1)
        a = i * 2.39996 + rng.normal(0, 0.15)
        rim = 1 + 0.16 * np.sin(a * 3 + 1) + 0.1 * np.sin(a * 5)      # 울퉁불퉁한 둘레
        spots.append((S * (0.5 + (0.485 - part * 0.55) * t * rim * 0.84 * np.cos(a)), S * (0.5 + (0.485 - part * 0.5) * t * rim * 0.84 * np.sin(a)), t))
    top = np.array([S * 0.5, S * 0.42])
    for q, col in ((d1, (70, 54, 40)), (d2, 255)):
        q.line([tuple(root), tuple(top)], fill=col, width=int(S * 0.012))
        for m, (x, y, t) in enumerate(spots[n // 3::max(1, n // 12)]):
            q.line([tuple(root + (top - root) * (0.25 + 0.7 * (m % 5) / 5)), (x, y)], fill=col, width=int(S * 0.006))
    # 뒤쪽(어두운 잎)부터 앞쪽(밝은 잎)으로
    order = rng.permutation(n)
    for z, i in enumerate(order):
        x, y, t = spots[i]
        w = part * S * rng.uniform(0.82, 1.2)
        lean = np.degrees(np.arctan2(x - S * 0.5, (S * 0.95 - y))) * 0.75 + rng.normal(0, 16)
        light = 0.62 + 0.42 * z / n
        if k == "bush":
            # 가운데는 다 쓰고 가장자리로 갈수록 밝은 잎만 남겨서 잎 모양대로 끝나게
            q = int(size * 0.2)
            while True:
                u, v = rng.integers(20, size - q - 20, 2)
                if A[v:v + q, u:u + q].mean() > 0.97:
                    break
            c = C[v:v + q, u:u + q]
            y_ = c.mean(-1)
            y_ = (y_ - np.percentile(y_, 5)) / (np.percentile(y_, 95) - np.percentile(y_, 5))
            g = np.linspace(-1, 1, q)
            rr = np.hypot(g[None], g[:, None] * 0.9)
            m = np.clip((y_ - (1.75 * rr ** 2 - 0.55)) * 5, 0, 1) * (rr < 0.98)
            leaf = Image.fromarray(np.clip(c * light * rng.uniform(0.9, 1.1), 0, 255).astype(np.uint8)).resize((int(w), int(w)), Image.LANCZOS)
            mask = Image.fromarray((m * 255).astype(np.uint8)).resize(leaf.size, Image.LANCZOS)
        else:
            leaf = Image.fromarray(np.clip(C * light * rng.uniform(0.92, 1.08), 0, 255).astype(np.uint8)).resize((int(w * ratio), int(w)), Image.LANCZOS)
            mask = Image.fromarray((A * 255).astype(np.uint8)).resize(leaf.size, Image.LANCZOS)
        if rng.random() < 0.5:
            leaf, mask = leaf.transpose(Image.FLIP_LEFT_RIGHT), mask.transpose(Image.FLIP_LEFT_RIGHT)
        leaf, mask = leaf.rotate(-lean, Image.BICUBIC, expand=True, fillcolor=tuple(int(v) for v in C[A > 0.5].mean(0) * light)), mask.rotate(-lean, Image.BICUBIC, expand=True)
        at = (int(x - leaf.width / 2), int(y - leaf.height / 2))
        img.paste(leaf, at, mask)
        al.paste(255, at, mask)
    c, a = np.asarray(img.resize((size, size), Image.LANCZOS), float), np.asarray(al.resize((size, size), Image.LANCZOS), float) / 255
    a[:8], a[-8:], a[:, :8], a[:, -8:] = 0, 0, 0, 0
    _, (iy, ix) = ndi.distance_transform_edt(a < 0.6, return_indices=True)
    near = np.stack([ndi.gaussian_filter(c[iy, ix][..., i], 3) for i in range(3)], -1)
    return np.where(a[..., None] > 0.6, c, near), a, 1.0


# 잎 색을 섬에 어울리게: 평균색 쪽으로 살짝
LEAF_TONE = {"conifer": (44, 62, 38), "redwood": (52, 72, 38), "araucaria": (54, 76, 40), "broadleaf": (92, 118, 52), "ginkgo": (176, 158, 52), "frond": (78, 112, 44),
             "palm": (84, 112, 52), "cycad": (62, 88, 42), "bush": (72, 94, 46), "horsetail": (92, 124, 62), "reed": (118, 124, 66), "shrub": (124, 122, 88), "grass": (92, 122, 52),
             "drygrass": (178, 154, 94), "fern": (72, 108, 42), "moss": (92, 116, 48)}


def pack_leaves():
    S = 512
    C, A = np.zeros((S * 4, S * 5, 3)), np.zeros((S * 4, S * 5))
    ratios = {}
    for i, k in enumerate(CARDS):
        c, a, r = cut_card(k, S)
        if k in SPRAY:
            c, a, r = spray(c, a, r, k, S)
        if k in LEAF_TONE:
            m = np.average(c.reshape(-1, 3), 0, a.ravel() + 1e-6)
            c = np.clip(c * (0.45 + 0.55 * np.array(LEAF_TONE[k]) / m), 0, 255)
        y, x = i // 5 * S, i % 5 * S
        C[y:y + S, x:x + S], A[y:y + S, x:x + S] = c, a
        ratios[k] = round(float(r), 3)
    y, x = 3 * S, 4 * S
    for j, k in enumerate(BARKS):
        b = np.asarray(Image.open(SRC / f"{k}.png").convert("RGB").resize((S // 4, S), Image.LANCZOS), float)
        # 위아래, 좌우가 이어지게
        for ax in (0, 1):
            n = b.shape[ax]
            t = np.abs(np.linspace(-1, 1, n))
            m = np.clip((1 - t) / 0.3, 0, 1)
            m = m[:, None, None] if ax == 0 else m[None, :, None]
            b = b * m + np.roll(b, n // 2, ax) * (1 - m)
        C[y:y + S, x + j * S // 4:x + (j + 1) * S // 4] = b
        A[y:y + S, x + j * S // 4:x + (j + 1) * S // 4] = 1
    ci, ai = Image.fromarray(C.astype(np.uint8)), Image.fromarray((A * 255).astype(np.uint8))
    for k, tag in ((1, ""), (2, "_lo")):
        z = (S * 5 // k, S * 4 // k)
        ci.resize(z, Image.LANCZOS).save(OUT / f"leaves{tag}.webp", quality=82, method=6)
        ai.resize(z, Image.LANCZOS).save(OUT / f"leaves_a{tag}.webp", quality=82, method=6)
    (OUT / "leaves.json").write_text(json.dumps(ratios), encoding="utf-8")   # 잎의 가로÷세로 (flora.js가 읽어요)
    (SRC / "leaves_check.jpg").unlink(missing_ok=True)
    bg = np.array([150, 170, 190.0])
    Image.fromarray((C * A[..., None] + bg * (1 - A[..., None])).astype(np.uint8)).resize((1600, 1280), Image.LANCZOS).save(SRC / "leaves_check.jpg", quality=88)


def pack_wood():
    a = np.asarray(Image.open(SRC / "wood.png").convert("RGB"), float)
    n = a.shape[1]
    t = np.clip((1 - np.abs(np.linspace(-1, 1, n))) / 0.2, 0, 1)[None, :, None]
    a = a * t + np.roll(a, n // 2, 1) * (1 - t)              # 좌우가 이어지게 (위아래는 널빤지 틈이라 그대로)
    Image.fromarray(a.astype(np.uint8)).resize((1024, 1024), Image.LANCZOS).save(OUT / "wood.webp", quality=80, method=6)
    # 통나무 껍질 (거울처럼 이어 붙여서 써요)
    Image.open(SRC / "bark_redwood.png").convert("RGB").crop((0, 288, 768, 1056)).resize((512, 512), Image.LANCZOS).save(OUT / "bark.webp", quality=78, method=6)
    # 둥지를 돋운 흙 (땅 그림의 세 번째 칸)
    g = Image.open(OUT / "ground.webp").convert("RGB")
    g.crop((0, g.width * 2, g.width, g.width * 3)).resize((256, 256), Image.LANCZOS).save(OUT / "mud.webp", quality=78, method=6)


def pack_sky():
    a = np.asarray(Image.open(SRC / "sky.png").convert("RGB"), float)
    h, w = a.shape[:2]
    # 좌우가 이어지게: 끝 1/6을 반대쪽과 섞기
    k = w // 6
    t = np.linspace(0, 1, k)[None, :, None]
    t = t * t * (3 - 2 * t)
    out = a[:, :w - k].copy()
    out[:, :k] = a[:, :k] * t + a[:, w - k:] * (1 - t)
    im = Image.fromarray(out.astype(np.uint8))
    im.resize((2048, 768), Image.LANCZOS).save(OUT / "sky.webp", quality=84, method=6)
    im.resize((1024, 384), Image.LANCZOS).save(OUT / "sky_lo.webp", quality=84, method=6)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("what", choices=["make", "sheet", "pack"])
    ap.add_argument("names", nargs="*")
    ap.add_argument("--redo", action="store_true")
    a = ap.parse_args()
    if a.what == "make":
        make(a.names, a.redo)
    elif a.what == "sheet":
        sheet()
    else:
        OUT.mkdir(parents=True, exist_ok=True)
        for k, f in (("ground", pack_ground), ("leaves", pack_leaves), ("sky", pack_sky), ("wood", pack_wood)):
            if not a.names or k in a.names:
                f()
        for f in sorted(OUT.glob("*.webp")):
            print(f"{f.name}: {f.stat().st_size // 1024} KB")
