"""가벼운 모델에 고운 모델의 색을 옮겨 입히기, 색 그림의 검은 얼룩 지우기, 빛 받는 방향(노멀) 구하기

TRELLIS.2의 색 굽기는 면이 적은 모델에서 가끔 몸속의 어두운 색을 집어 와요.
그래서 가벼운 모델(_lo)의 색은, 고운 모델 겉면에서 가장 가까운 곳의 색을 직접 가져와서 칠해요.
rig.py(공룡)와 props3d.py(바위, 꾸미는 것)가 써요.
"""
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from scipy.sparse import csr_matrix
from scipy.spatial import cKDTree


def normals(m, crease):
    """빛을 받는 방향(노멀). crease도보다 많이 꺾인 모서리는 날카롭게, 나머지는 부드럽게"""
    p, t = m["pos"], m["tri"]
    fn = np.cross(p[t[:, 1]] - p[t[:, 0]], p[t[:, 2]] - p[t[:, 0]])          # 길이 = 넓이 × 2
    un = fn / (np.linalg.norm(fn, axis=1, keepdims=True) + 1e-20)
    _, weld = np.unique(np.round(p / np.ptp(p) * 2e5).astype(np.int64), axis=0, return_inverse=True)
    w = weld.ravel()[t].ravel()                                              # 모서리(면마다 셋)가 닿은 점
    f = np.repeat(np.arange(len(t)), 3)
    a = csr_matrix((np.ones(len(w)), (np.arange(len(w)), w)), (len(w), w.max() + 1))
    b = csr_matrix((np.ones(len(w)), (w, f)), (w.max() + 1, len(t)))
    near = (a @ b).tocoo()                                                   # 모서리 → 그 점에 닿은 면들
    ok = (un[f[near.row]] * un[near.col]).sum(1) > np.cos(np.radians(crease))
    nor = np.zeros((len(w), 3))
    for k in range(3):
        nor[:, k] = np.bincount(near.row[ok], fn[near.col[ok], k], len(w))
    nor /= np.linalg.norm(nor, axis=1, keepdims=True) + 1e-20
    # 같은 점인데 방향이 다르면 점을 나눠요
    key = np.c_[t.ravel(), np.round(nor * 24).astype(np.int64)]
    _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True)
    src = t.ravel()[first]
    m.update(pos=p[src], uv=m["uv"][src], nor=nor[first], tri=inv.reshape(-1, 3))


def lost(lo, hi):
    """가벼운 모델이 잃어버린 겉면의 비율 (가는 목이나 깃털이 잘려 나가지 않았는지)"""
    t = lo["pos"][lo["tri"]]
    k = np.random.default_rng(0).dirichlet((1, 1, 1), (len(t), 24))
    q = np.einsum("nkc,ncx->nkx", k, t).reshape(-1, 3)
    d = cKDTree(q).query(hi["pos"][::3])[0] / np.ptp(hi["pos"], axis=0).max()
    return float((d > 0.02).mean())


def thin(hi, faces=3600, size=512):
    """고운 모델에서 직접 줄여 만든 가벼운 모델 (생김새가 덜 바뀌는 모서리부터 하나씩 합쳐요)"""
    import fast_simplification
    import xatlas
    p = hi["pos"]
    _, first, inv = np.unique(np.round(p / np.ptp(p) * 2e5).astype(np.int64), axis=0, return_index=True, return_inverse=True)
    f = inv.ravel()[hi["tri"]]
    f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]
    v, f = fast_simplification.simplify(p[first].astype(np.float32), f.astype(np.int32), target_count=faces, agg=3)
    atlas = xatlas.Atlas()
    atlas.add_mesh(v.astype(np.float32), f.astype(np.uint32))
    pack = xatlas.PackOptions()
    pack.resolution, pack.padding, pack.bilinear = size, 2, True
    atlas.generate(xatlas.ChartOptions(), pack)
    at, tri, uv = atlas[0]
    m = dict(pos=v[at].astype(np.float64), nor=None, uv=uv.astype(np.float64), tri=tri.astype(np.int64))
    normals(m, 80)
    return m


def raster(m, size):
    """색 그림의 칸마다 어느 면의 어디인지: (칸 번호들, 면 번호, 무게 셋)"""
    uv = m["uv"][m["tri"]].astype(np.float64) * size - 0.5
    own = np.full((size, size), -1, np.int32)
    bar = np.zeros((size, size, 3), np.float32)
    lo = np.clip(np.floor(uv.min(1)).astype(int) - 1, 0, size - 1)
    hi = np.clip(np.ceil(uv.max(1)).astype(int) + 1, 0, size - 1)
    a, b, c = uv[:, 0], uv[:, 1], uv[:, 2]
    det = (b[:, 1] - c[:, 1]) * (a[:, 0] - c[:, 0]) + (c[:, 0] - b[:, 0]) * (a[:, 1] - c[:, 1])
    for t in np.nonzero(np.abs(det) > 1e-9)[0]:
        x = np.arange(lo[t, 0], hi[t, 0] + 1)
        y = np.arange(lo[t, 1], hi[t, 1] + 1)[:, None]
        u = ((b[t, 1] - c[t, 1]) * (x - c[t, 0]) + (c[t, 0] - b[t, 0]) * (y - c[t, 1])) / det[t]
        v = ((c[t, 1] - a[t, 1]) * (x - c[t, 0]) + (a[t, 0] - c[t, 0]) * (y - c[t, 1])) / det[t]
        w = 1 - u - v
        # 모서리 칸이 비지 않게 조금 넉넉히, 이미 제대로 칠한 칸은 그대로
        e = np.minimum(np.minimum(u, v), w)
        ok = e > -1e-6
        ys, xs = np.nonzero(ok)
        yy, xx = ys + lo[t, 1], xs + lo[t, 0]
        own[yy, xx] = t
        bar[yy, xx] = np.stack([u[ys, xs], v[ys, xs], w[ys, xs]], 1)
    return own, bar


def bleed(img, own):
    """빈 칸을 가장 가까운 칠한 칸의 색으로 (경계선이 보이지 않게)"""
    i = ndi.distance_transform_edt(own < 0, return_distances=False, return_indices=True)
    return img[i[0], i[1]]


def bilinear(im, uv):
    h, w = im.shape[:2]
    x, y = np.clip(uv[:, 0] * w - 0.5, 0, w - 1.001), np.clip(uv[:, 1] * h - 0.5, 0, h - 1.001)
    i, j = x.astype(int), y.astype(int)
    f, g = (x - i)[:, None], (y - j)[:, None]
    return (im[j, i] * (1 - f) + im[j, i + 1] * f) * (1 - g) + (im[j + 1, i] * (1 - f) + im[j + 1, i + 1] * f) * g


def face_normals(m):
    p = m["pos"][m["tri"]]
    n = np.cross(p[:, 1] - p[:, 0], p[:, 2] - p[:, 0])
    l = np.linalg.norm(n, axis=1)
    return n / (l[:, None] + 1e-20), l / 2


def transfer(lo, hi, img, size, points=700000):
    """고운 모델(hi)의 색 그림 img를 가벼운 모델(lo)의 색 그림으로"""
    src = np.asarray(img.convert("RGB"), np.float32)
    hn, area = face_normals(hi)
    rng = np.random.default_rng(3)
    t = rng.choice(len(area), points, p=area / area.sum())
    u, v = rng.random(points), rng.random(points)
    f = u + v > 1
    u[f], v[f] = 1 - u[f], 1 - v[f]
    w = np.stack([1 - u - v, u, v], 1)
    tri = hi["tri"][t]
    P = (hi["pos"][tri] * w[..., None]).sum(1)
    C = bilinear(src, (hi["uv"][tri] * w[..., None]).sum(1))
    N = hn[t]
    own, bar = raster(lo, size)
    ys, xs = np.nonzero(own >= 0)
    lt = own[ys, xs]
    Q = (lo["pos"][lo["tri"][lt]] * bar[ys, xs][..., None]).sum(1)
    qn = face_normals(lo)[0][lt]
    d, i = cKDTree(P).query(Q, k=8, workers=-1)
    # 같은 쪽을 보는 겉면만 (얇은 곳에서 뒷면 색이 배어 나오지 않게)
    k = np.clip((N[i] * qn[:, None]).sum(-1), 0.02, 1) ** 2 / (d + d.mean() * 0.4) ** 2
    out = np.zeros((size, size, 3), np.float32)
    out[ys, xs] = (C[i] * k[..., None]).sum(1) / k.sum(1)[:, None]
    return Image.fromarray(np.clip(bleed(out, own) + 0.5, 0, 255).astype(np.uint8))


def spots(img, m, dark=0.5):
    """둘레보다 훨씬 어두운 얼룩 찾기: (색, 칠한 칸, 얼룩인 칸), 얼룩의 비율"""
    a = np.asarray(img.convert("RGB"))
    s = a.shape[0]
    on = raster(m, s)[0] >= 0
    y = a.astype(np.float32).mean(2)
    y1 = ndi.gaussian_filter(y, s / 512)
    # 둘레의 밝기: 넓은 창에서 밝은 쪽 절반의 평균
    k = s // 14
    w = ndi.uniform_filter(on.astype(np.float32), k) + 1e-6
    mean = ndi.uniform_filter(np.where(on, y, 0), k) / w
    up = on & (y > mean)
    ref = ndi.uniform_filter(np.where(up, y, 0), k) / (ndi.uniform_filter(up.astype(np.float32), k) + 1e-6)
    bad = ndi.binary_opening(on & (y1 < ref * dark), iterations=1)
    return (a, on, bad), float(bad[on].mean())
