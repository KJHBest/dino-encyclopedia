"""그림 가장자리에서 잘린 꼬리·가시·볏 끝을 이어 그리기 (3D로 만들기 전에)

잘린 자리의 굵기와 휘는 방향을 재서, 점점 가늘어지는 끝을 그려 넣어요. 무늬는 바로 앞부분을 거울처럼 뒤집어 써요.
"""
import numpy as np
from PIL import Image
from scipy import ndimage as nd


def background(a):
    """회색 배경을 부드러운 면으로 맞추기"""
    H, W = a.shape[:2]
    y, x = np.mgrid[0:H, 0:W]
    m = np.zeros((H, W), bool)
    m[:40] = m[-40:] = True
    m[:, :12] = m[:, -12:] = True
    F = np.c_[x.ravel() / W, y.ravel() / H, (x.ravel() / W) ** 2, (y.ravel() / H) ** 2, np.ones(H * W)]
    X, bg = F[m.ravel()], np.zeros_like(a)
    for c in range(3):
        v = a[..., c][m]
        k = np.abs(v - np.median(v)) < 25
        bg[..., c] = (F @ np.linalg.lstsq(X[k], v[k], rcond=None)[0]).reshape(H, W)
    return bg


def body(a, bg, limit=28):
    d = nd.binary_opening(np.abs(a - bg).max(2) > limit)
    lab, n = nd.label(d)
    if not n:
        return d
    size = nd.sum(d, lab, range(1, n + 1))
    return np.isin(lab, 1 + np.flatnonzero(size > size.max() * 0.02))


def runs(col):
    e = np.diff(np.r_[0, col.astype(int), 0])
    return list(zip(np.flatnonzero(e == 1), np.flatnonzero(e == -1)))


def extend_right(a, note, side):
    """오른쪽 가장자리에 닿은 부분을 이어 그려요. 안 닿았으면 그대로 돌려줘요."""
    H, W = a.shape[:2]
    bg = background(a)
    m = body(a, bg)
    x1 = W - 3
    tips = []
    for y0, y1 in runs(m[:, x1]):
        if y1 - y0 < 3:
            continue
        cy, th, x, run = [(y0 + y1) / 2], [y1 - y0], x1 - 1, (y0, y1)
        while x > x1 - 220:                     # 잘린 자리에서 몸 쪽으로 따라가며 굵기 재기
            near = [r for r in runs(m[:, x]) if r[0] < run[1] and r[1] > run[0]]
            if not near:
                break
            run = max(near, key=lambda r: min(r[1], run[1]) - max(r[0], run[0]))
            t = run[1] - run[0]
            if t > th[-1] * 1.35 + 3 or t > 3.2 * th[0] + 14:   # 다른 부분과 붙는 곳
                break
            cy.append((run[0] + run[1]) / 2)
            th.append(t)
            x -= 1
        n = len(cy)
        if n < 12:
            note.append(f"{side}: 굵은 부분이 잘렸어요 ({y1 - y0}점)")
            continue
        s, cy, th = np.arange(n), np.array(cy, float), np.array(th, float)
        k = np.polyfit(s, th, 1)[0]              # 몸 쪽으로 한 점 갈 때마다 굵어지는 정도
        t0 = float(np.median(th[:8]))
        L = int(np.clip(t0 / max(k, 1e-3), 5 * t0, 22 * t0))
        j = min(n, 90)
        slope = -np.polyfit(s[:j], cy[:j], 1)[0]
        bend = float(np.clip(np.polyfit(s[:j], cy[:j], 2)[0], -6e-4, 6e-4)) if j > 40 else 0.0
        tips.append((cy, th, t0, L, slope, bend))
    if not tips:
        return a
    pad = max(t[3] for t in tips) + 60
    up = int(max([0] + [-(t[0][0] + t[4] * t[3] + t[5] * t[3] ** 2) + 30 for t in tips]))
    down = int(max([0] + [(t[0][0] + t[4] * t[3] + t[5] * t[3] ** 2) - H + 30 for t in tips]))
    big = np.concatenate([a[:, :x1], np.repeat(bg[:, x1 - 1:x1], pad + W - x1, 1)], 1)
    if up or down:
        big = np.pad(big, ((up, down), (0, 0), (0, 0)), mode="edge")
    ys = np.arange(big.shape[0], dtype=float)
    for cy, th, t0, L, slope, bend in tips:
        n = len(cy)
        for i in range(L):
            t = t0 * (1 - i / L) ** 0.85
            c = up + cy[0] + slope * i + bend * i * i
            q = i % (2 * n - 2) if n > 1 else 0
            q = q if q < n else 2 * n - 2 - q
            cover = np.clip(t / 2 - np.abs(ys - c) + 0.5, 0, 1)
            k = np.flatnonzero(cover > 0)
            v = (ys[k] - c) / max(t / 2, 0.5)
            src = np.clip(up + cy[q] + np.clip(v, -0.9, 0.9) * th[q] / 2, 0, big.shape[0] - 1)
            f = src.astype(int)
            w = (src - f)[:, None]
            col = big[f, x1 - 1 - q] * (1 - w) + big[np.minimum(f + 1, big.shape[0] - 1), x1 - 1 - q] * w
            big[k, x1 + i] = big[k, x1 + i] * (1 - cover[k][:, None]) + col * cover[k][:, None]
        note.append(f"{side}: {t0:.0f}점 굵기의 끝을 {L}점 이어 그림")
    return big


def whole(path, out=None):
    """그림을 읽어서 네 방향의 잘린 끝을 모두 이어 그려요. (고친 그림, 한 일)"""
    a = np.asarray(Image.open(path).convert("RGB")).astype(float)
    note = []
    a = extend_right(a, note, "오른쪽")
    a = extend_right(a[:, ::-1], note, "왼쪽")[:, ::-1]
    a = np.rot90(extend_right(np.rot90(a, -1), note, "위"), 1)
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    if out and note:
        im.save(out)
    return im, note


if __name__ == "__main__":
    import sys
    from pathlib import Path
    fs = [Path(f) for f in sys.argv[1:]]
    tiles = []
    for f in fs:
        im, note = whole(f)
        print(f.stem, note)
        if note:
            im.thumbnail((640, 420))
            t = Image.new("RGB", (640, 420), "white")
            t.paste(im, (0, 0))
            tiles.append(t)
    if tiles:
        s = Image.new("RGB", (640 * 3, 420 * -(-len(tiles) // 3)), "white")
        for i, t in enumerate(tiles):
            s.paste(t, (i % 3 * 640, i // 3 * 420))
        s.save(fs[0].parent.parent / "tail_check.jpg", quality=88)
