"""가까이에서 보이는 살갗 무늬 만들기: 비늘, 깃털, 주름 (이음새 없는 흑백 높낮이 그림)

  python park/tools/skin.py      # → models/world/skin_scale.webp, skin_feather.webp, skin_wrinkle.webp

게임에서는 js/skin.js가 이 그림을 공룡 몸에 세 방향에서 입혀, 색과 울퉁불퉁함을 살짝 더해요. (가운데 회색 = 그대로)
가로 방향이 몸의 앞뒤(주둥이 → 꼬리)예요.
"""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from scipy.spatial import cKDTree

PARK = Path(__file__).resolve().parent.parent
OUT = PARK / "models" / "world"
N = 512


def grid(n=N):
    v = (np.arange(n) + 0.5) / n
    y, x = np.meshgrid(v, v, indexing="ij")
    return np.stack([x, y], -1)


def spread(k, rng, it=12):
    """고르게 흩어진 점들: 점마다 자기 칸의 한가운데로 조금씩 옮겨요"""
    p, q = rng.random((k, 2)), grid(256).reshape(-1, 2)
    for _ in range(it):
        i = cKDTree(p, boxsize=1).query(q)[1]
        v = q - p[i]
        v -= np.round(v)
        n = np.maximum(np.bincount(i, minlength=k), 1)
        p = (p + np.stack([np.bincount(i, v[:, a], k) / n for a in (0, 1)], 1)) % 1
    return p


def cells(p, size, warp=None):
    """점마다 크기가 다른 칸: 경계까지의 거리, 칸 번호, 가운데까지의 거리"""
    q = grid()
    if warp is not None:
        q = (q + warp) % 1
    d, i = cKDTree(p, boxsize=1).query(q.reshape(-1, 2), k=6)
    d = d - size[i]
    o = np.argsort(d, 1)
    d, i = np.take_along_axis(d, o, 1), np.take_along_axis(i, o, 1)
    return (d[:, 1] - d[:, 0]).reshape(N, N), i[:, 0].reshape(N, N), (d[:, 0] + size[i[:, 0]]).reshape(N, N)


def noise(rng, sx, sy=None):
    v = ndi.gaussian_filter(rng.normal(size=(N, N)), (sy or sx, sx), mode="wrap")
    return v / v.std()


def scales(rng):
    k = 620
    p = spread(k, rng)
    size = rng.normal(0, 0.0035, k)
    big = rng.choice(k, 34, False)
    size[big] += 0.013                              # 군데군데 큰 돌기 비늘
    warp = np.stack([noise(rng, 26), noise(rng, 26)], -1) * 0.005
    edge, idx, r = cells(p, size, warp)
    h = 1 - np.exp(-edge / 0.0042)                  # 비늘 사이의 골
    dome = np.clip(1 - (r / 0.034) ** 2, 0, 1)
    h = h * (0.62 + 0.38 * dome) + np.isin(idx, big) * 0.16 * h
    h += rng.normal(0, 0.055, k)[idx] * np.clip(edge / 0.004, 0, 1)
    h += noise(rng, 1.1) * 0.035 + noise(rng, 5) * 0.02
    fold = np.abs(noise(rng, 17, 34))               # 큰 주름 몇 줄
    return h - 0.2 * np.exp(-(fold / 0.07) ** 2)


def feathers(rng):
    h = np.full((N, N), 0.25)
    k = 1500
    # 꼬리 쪽 깃털부터 깔고 머리 쪽 깃털이 위를 덮어요. (가로로 이어지게 자리를 섞어서)
    pts = spread(k, rng, 3)
    for n in rng.permutation(k):
        cx, cy = pts[n] * N
        L, W = rng.uniform(34, 52), rng.uniform(8, 12)
        a = rng.normal(0, 0.16)
        R = int(L * 0.62)
        yy, xx = np.mgrid[-R:R + 1, -R:R + 1]
        u = (xx * np.cos(a) + yy * np.sin(a)) / (L / 2)          # -1 머리 쪽(뿌리) → 1 끝
        v = (-xx * np.sin(a) + yy * np.cos(a)) / (W / 2)
        wide = np.sqrt(np.clip(1 - np.clip(u, -1, 1) ** 4, 0, 1)) * np.where(u > 0.2, 1 - 0.35 * (np.clip(u, 0.2, 1) - 0.2) / 0.8, 1)
        inside = (np.abs(v) < wide) & (np.abs(u) < 1)
        barb = 0.055 * np.sin((np.abs(v) * W * 0.55 - u * L * 0.5) * 1.9)
        f = 0.36 + 0.36 * (u + 1) / 2 + barb - 0.16 * np.abs(v) ** 2 + 0.12 * np.exp(-(v / 0.14) ** 2) + rng.normal(0, 0.045)
        iy, ix = (int(cy) + yy) % N, (int(cx) + xx) % N
        h[iy[inside], ix[inside]] = f[inside]
    return ndi.gaussian_filter(h, 0.5, mode="wrap") + noise(rng, 7, 0.8) * 0.03


def wrinkles(rng):
    k = 190
    warp = np.stack([noise(rng, 14), noise(rng, 14)], -1) * 0.012
    e1, i1, _ = cells(spread(k, rng), rng.normal(0, 0.012, k), warp)
    k2 = 1300
    e2, i2, _ = cells(spread(k2, rng), rng.normal(0, 0.003, k2), warp * 0.6)
    h = 0.62 * (1 - np.exp(-e1 / 0.007)) + 0.3 * (1 - np.exp(-e2 / 0.0035))
    h += rng.normal(0, 0.03, k)[i1] + noise(rng, 1.3) * 0.03 + noise(rng, 9) * 0.03
    return h


def save(h, name):
    lo, hi = np.percentile(h, [0.5, 99.5])
    h = np.clip((h - lo) / (hi - lo), 0, 1)
    h = h ** (np.log(0.5) / np.log(h.mean()))       # 평균이 가운데 회색이 되게
    h = np.clip(h + 0.5 - h.mean(), 0, 1)
    im = Image.fromarray((h * 255).round().astype(np.uint8))
    im.save(OUT / f"skin_{name}.webp", quality=78, method=6)
    print(name, f"{(OUT / f'skin_{name}.webp').stat().st_size // 1024} KB, 평균 {h.mean():.2f}")
    return im


if __name__ == "__main__":
    ims = [save(f(np.random.default_rng(s)), n) for f, n, s in ((scales, "scale", 5), (feathers, "feather", 7), (wrinkles, "wrinkle", 9))]
    s = Image.new("L", (N * 3 + 20, N), 255)
    for i, im in enumerate(ims):
        s.paste(im, (i * (N + 10), 0))
    s.save(PARK / "assets_src" / "skin_check.png")
