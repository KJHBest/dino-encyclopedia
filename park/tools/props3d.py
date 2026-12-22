"""바위·통나무와 탈것 다섯 가지를 실사 3D 모델로 만들기 (Krea 2 → TRELLIS.2 → 게임용 파일)

  python park/tools/props3d.py pic [이름…] [--redo]    # 사진 → assets_src/props/<이름>_N.png
  python park/tools/props3d.py sheet                    # 모아 보기
  python park/tools/props3d.py pick jeep=2 …            # 쓸 사진 고르기 (안 고르면 1번)
  python park/tools/props3d.py mesh [이름…] [--redo]   # 3D → assets_src/props/<이름>.glb
  python park/tools/props3d.py pack [이름…]            # 게임에 쓰는 파일로
        바위: models/world/<이름>.glb .webp, _lo.glb _lo.webp
        탈것: models/car/<이름>.glb .webp (차체 + 바퀴 하나), <이름>_pic.webp (고르기 화면 그림)
"""
import argparse
import json
import struct
import sys
import time
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).resolve().parent))
import comfy_client as c
from recolor import bilinear, normals, transfer, lost, thin
from rig import color_map, read_glb

PARK = Path(__file__).resolve().parent.parent
SRC = PARK / "assets_src" / "props"
WORLD, CAR = PARK / "models" / "world", PARK / "models" / "car"
PICK = SRC / "pick.json"

STUDIO = ("Studio product photograph on a plain solid light gray background, the whole object inside the frame with free space around it, soft even light, no cast shadow, "
          "sharp focus everywhere, highly detailed real materials, photorealistic, no people, no text, no logo.")
VIEW = "Seen from the front left in a three-quarter view slightly from above, "
# 높이는 terrain.py의 PLANTS(high)와 같아요
ROCKS = {
    "log": (1.0, "One single old fallen tree log lying on its side, thick, broken at both ends, rough brown bark partly covered with green moss and small mushrooms, short broken branch stubs. "),
    "boulder": (1.6, "One single natural grey granite boulder, irregular rounded blocky shape with cracks and a few patches of lichen, flat underside. "),
    "redrock": (2.0, "One single natural red sandstone rock from a desert canyon, layered horizontal strata, irregular eroded blocky shape, dusty orange-red, flat underside. "),
    "mossrock": (1.3, "One single low natural dark forest rock covered with thick bright green moss and tiny ferns on top, grey stone visible on the sides, flat underside. "),
}
# 놀이공원을 꾸미는 것: 높이(m), 고운 모델의 면 수, 설명. 자리는 terrain.py의 SETS
SETS = {
    "cabin": (5.4, 7000, "One small log cabin visitor center of a dinosaur park: walls of round brown logs, a dark green shingled gable roof, a covered wooden front porch with steps, a wooden door, two windows, a big white dinosaur skull hanging above the door. "),
    "tower": (9.0, 7000, "One wooden safari lookout tower made of thick brown logs: four sturdy legs with cross braces, a square viewing platform with railings, a thatched pyramid roof on top, a wooden ladder on the front. "),
    "skeleton": (5.2, 16000, "One complete mounted Tyrannosaurus rex skeleton made of thick brown fossil bones, walking pose, skull, ribs, legs and long tail all complete, standing on a low rectangular grey stone plinth, museum display. "),
    "nest": (0.85, 4000, "One round dinosaur nest made of dry twigs, mud and fern leaves with seven big cream colored speckled dinosaur eggs lying inside. "),
    "tent": (3.0, 5000, "One beige canvas safari tent with an open front, thick wooden poles, a wooden crate and a lantern next to the entrance. "),
    "bones": (3.4, 9000, "The half buried skeleton of a giant dinosaur in the desert: a backbone with a row of big thick curved weathered white ribs sticking up from a small mound of sand, a large dinosaur skull lying in front. "),
    "fossil": (2.4, 4000, "One big flat grey stone slab standing slightly tilted on a low rock base, with a line of four deep three-toed dinosaur footprints pressed into its smooth surface. "),
}
WHEELS = "Exactly four big wheels, all wheels straight and pointing forward, tires fully visible and clearly separated from the body. "
CARS = {
    "jeep": VIEW + "a rugged open-top safari jeep: dark green body with orange stripes, round headlights, steel front bumper with a winch, roll bar, brown leather seats, spare wheel on the back, chunky off-road tires, some dried mud on the lower body. " + WHEELS,
    "dino": VIEW + "a theme park car built in the shape of a Tyrannosaurus rex: the hood is a big realistic green scaly dinosaur head with yellow eyes and white teeth, green scaly body panels, orange spikes along the back, a short dinosaur tail at the rear, open cockpit with two seats. " + WHEELS,
    "bus": VIEW + "a long safari tour bus with a yellow body and dark green lower half, big open side windows without glass, a flat white roof with a luggage rack, round headlights, sturdy steel bumper, high ground clearance. " + WHEELS,
    "buggy": VIEW + "a sporty red dune buggy: low red body panels, black tubular steel roll cage, two black bucket seats, exposed chrome engine at the back, rear wing, four round lights, very large knobby off-road tires. " + WHEELS,
    "monster": VIEW + "a purple monster truck: a glossy bright violet pickup truck body with one wide solid lime green stripe along each side and a plain lime green hood sitting high above gigantic black tractor-like tires, exposed suspension with green springs, steel bumper with lights. " + WHEELS,
}


def picks():
    return json.loads(PICK.read_text(encoding="utf-8")) if PICK.exists() else {}


def pic(names, redo, shots=2):
    SRC.mkdir(parents=True, exist_ok=True)
    q = []
    for n in names:
        first = len(list(SRC.glob(f"{n}_[0-9].png"))) + 1 if redo else 1
        text = "A real photograph. " + (CARS[n] if n in CARS else (ROCKS.get(n) or SETS[n])[-1] + "Three-quarter view slightly from above. ") + STUDIO
        for k in range(first, first + shots):
            if not (SRC / f"{n}_{k}.png").exists():
                q.append((n, k, c.submit(c.krea(text, 1280, 960, 40 + k * 7, f"props/{n}_{k}"))))
    for n, k, pid in q:
        c.fetch_image(c.first_file(c.wait(pid, timeout=7200), "save")).save(SRC / f"{n}_{k}.png")
        print(n, k, flush=True)


def sheet():
    fs = sorted(SRC.glob("*_[0-9].png"))
    w, h, cols = 480, 360, 4
    im = Image.new("RGB", (w * cols, h * -(-len(fs) // cols)), "white")
    d = ImageDraw.Draw(im)
    for i, f in enumerate(fs):
        im.paste(Image.open(f).convert("RGB").resize((w, h)), (i % cols * w, i // cols * h))
        d.text((i % cols * w + 6, i // cols * h + 4), f.stem, fill="red")
    im.save(SRC / "sheet.jpg", quality=87)
    print(SRC / "sheet.jpg")


def mesh(names, redo, front=False):
    q = []
    for i, n in enumerate(names):
        tags = ("",) if n in CARS else ("", "_lo", "_hd")
        if all((SRC / f"{n}{t}.glb").exists() for t in tags) and not redo:
            continue
        f = SRC / f"{n}_{picks().get(n, 1)}.png"
        if not f.exists():
            print(f"{n}: 사진이 아직 없어요", flush=True)
            continue
        rock, deco = n in ROCKS, n in SETS
        g = c.trellis(c.upload(f, f"p3_{n}.png"), f"p3_{n}", seed=42 + (int(time.time()) % 1000 if redo else 0), faces=2600 if rock else SETS[n][1] if deco else 26000,
                      tex=1024 if rock else 2048, lo_faces=460 if rock else SETS[n][1] // 4 if deco else 0, lo_tex=512, normal=False,
                      hd_faces=0 if n in CARS else 40000)
        q.append((n, c.submit(g, front)))
    for n, pid in q:
        out = c.wait(pid, timeout=7200)
        (SRC / f"{n}.glb").write_bytes(c.fetch(c.first_file(out, "save")))
        if n not in CARS:
            (SRC / f"{n}_lo.glb").write_bytes(c.fetch(c.first_file(out, "lsave")))
            (SRC / f"{n}_hd.glb").write_bytes(c.fetch(c.first_file(out, "hsave")))
        print(n, flush=True)


# ---------- 뼈대 없는 GLB 쓰기 ----------
def write_static(path, parts, extras=None):
    """parts: [{pos, nor, uv, tri}] → 모양마다 노드 하나. 좌표는 정수로 줄여 담아요."""
    views, acc, nodes, meshes, data = [], [], [], [], b""

    def add(arr, target, stride=None):
        nonlocal data
        data += b"\0" * (-len(data) % 4)
        v = {"buffer": 0, "byteOffset": len(data), "byteLength": arr.nbytes, "target": target}
        if stride:
            v["byteStride"] = stride
        views.append(v)
        data += arr.tobytes()
        return len(views) - 1

    for m in parts:
        p, n = m["pos"], m["nor"] / (np.linalg.norm(m["nor"], axis=1, keepdims=True) + 1e-9)
        lo, size = p.min(0), float((p.max(0) - p.min(0)).max())
        q = np.zeros((len(p), 4), np.uint16); q[:, :3] = np.round((p - lo) / size * 65535)
        nb = np.zeros((len(p), 4), np.int8); nb[:, :3] = np.round(n * 127)
        uv = np.round(np.clip(m["uv"], 0, 1) * 65535).astype(np.uint16)
        a0 = len(acc)
        acc += [{"bufferView": add(q, 34962, 8), "componentType": 5123, "count": len(p), "type": "VEC3", "normalized": True, "min": q[:, :3].min(0).tolist(), "max": q[:, :3].max(0).tolist()},
                {"bufferView": add(nb, 34962, 4), "componentType": 5120, "count": len(p), "type": "VEC3", "normalized": True},
                {"bufferView": add(uv, 34962, 4), "componentType": 5123, "count": len(p), "type": "VEC2", "normalized": True},
                {"bufferView": add(m["tri"].astype(np.uint16), 34963), "componentType": 5123, "count": int(m["tri"].size), "type": "SCALAR"}]
        meshes.append({"primitives": [{"attributes": {"POSITION": a0, "NORMAL": a0 + 1, "TEXCOORD_0": a0 + 2}, "indices": a0 + 3}]})
        nodes.append({"mesh": len(meshes) - 1, "translation": [round(float(v), 6) for v in lo], "scale": [round(size, 6)] * 3})
    data += b"\0" * (-len(data) % 4)
    js = json.dumps({"asset": {"version": "2.0"}, "extensionsUsed": ["KHR_mesh_quantization"], "extensionsRequired": ["KHR_mesh_quantization"], "scene": 0,
                     "scenes": [{"nodes": list(range(len(nodes))), "extras": extras or {}}], "nodes": nodes, "meshes": meshes, "accessors": acc, "bufferViews": views,
                     "buffers": [{"byteLength": len(data)}]}, separators=(",", ":")).encode()
    js += b" " * (-len(js) % 4)
    Path(path).write_bytes(struct.pack("<III", 0x46546C67, 2, 20 + len(js) + 8 + len(data)) + struct.pack("<II", len(js), 0x4E4F534A) + js + struct.pack("<II", len(data), 0x004E4942) + data)


def load(path, crease=60):
    m = read_glb(path)
    if m["nor"] is None:
        normals(m, crease)
    return m


def keep(m, faces):
    """고른 면만 남긴 조각"""
    t = m["tri"][faces]
    use, inv = np.unique(t, return_inverse=True)
    return dict(pos=m["pos"][use], nor=m["nor"][use], uv=m["uv"][use], tri=inv.reshape(-1, 3))


def spin(m, a):
    r = np.array([[np.cos(a), 0, np.sin(a)], [0, 1, 0], [-np.sin(a), 0, np.cos(a)]])
    m["pos"], m["nor"] = m["pos"] @ r.T, m["nor"] @ r.T


def long_axis(m):
    """가장 긴 방향의 각도 (위에서 본 상자가 가장 좁아지는 각도)"""
    p = m["pos"][:, [0, 2]]
    best = None
    for a in np.radians(np.arange(0, 180, 0.5)):
        w = np.ptp(p @ [np.cos(a), -np.sin(a)])
        if best is None or w < best[0]:
            best = (w, a)
    return best[1]


def pack_rock(n):
    high = (ROCKS.get(n) or SETS[n])[0]
    a = TURN.get(n)
    WORLD.mkdir(parents=True, exist_ok=True)
    fit = None
    for tag, tex in (("", 1024), ("_lo", 512)):
        m = load(SRC / f"{n}{tag}.glb", 75 if n in ROCKS else 50)
        if n in FROM_HD and not tag:
            m = thin(load(SRC / f"{n}_hd.glb", 50), FROM_HD[n], tex)
        raw = {k: v.copy() for k, v in m.items() if isinstance(v, np.ndarray)}
        a = long_axis(m) if a is None else a
        spin(m, -a)
        p = m["pos"]
        if fit is None:                              # 가벼운 모델도 고운 모델과 똑같은 자리와 크기로
            sink = 0.08 if n in ROCKS else SINK.get(n, 0.03)      # 땅에 살짝 묻히게
            fit = (np.array([(p[:, 0].min() + p[:, 0].max()) / 2, p[:, 1].min(), (p[:, 2].min() + p[:, 2].max()) / 2]), high * (1 + sink) / np.ptp(p[:, 1]), high * sink)
        p -= fit[0]
        p *= fit[1]
        p[:, 1] -= fit[2]
        if tag and lost(m, top) > 0.003:             # 가는 기둥이나 뼈가 잘려 나갔으면 고운 모델에서 다시 줄여요
            m = thin(top, 3400, tex)
            p = m["pos"]
        write_static(WORLD / f"{n}{tag}.glb", [m])
        if not tag:
            # 색은 아주 촘촘한 모델(_hd)에서 옮겨 와요. 가벼운 모델의 색은 이 모델에서
            top, hd = m, read_glb(SRC / f"{n}_hd.glb")
            m["base"] = transfer(raw, hd, hd["base"], tex)
            img = color_map(m, tex)
        else:
            img = transfer(m, top, img, tex)
        img.save(WORLD / f"{n}{tag}.webp", quality=76, method=6)
        print(n + tag, "면", len(m["tri"]), "점", len(p), "크기", np.round(np.ptp(p, axis=0), 2))


SINK = {"bones": 0.16}      # 높이의 몇 배만큼 땅에 묻을지
FROM_HD = {"tent": 9000}    # 천처럼 얇은 것은 구멍이 나지 않게 아주 촘촘한 모델에서 직접 줄여요
TURN = {"cabin": 0, "tower": np.pi, "skeleton": np.pi / 2, "tent": np.pi / 2, "bones": np.pi / 2, "fossil": 0}   # 꾸미는 것의 앞이 +z를 보게 돌리는 각도 (없으면 긴 쪽이 z)


# ---------- 탈것: 바퀴 떼어 내기 ----------
def wheels_of(m):
    """길이 1, 앞이 +Z, 바닥 y=0인 차에서 바퀴 네 개의 자리와 크기 찾기

    바퀴의 아래쪽 반은 차체가 가리지 않아요. 그래서 아래쪽 반이 빈틈없이 둥글고
    그 바깥에는 아무것도 없는 원을 찾아요. 왼쪽과 오른쪽은 크기가 같다고 보고 함께 재요.
    """
    p, t = m["pos"], m["tri"]
    cen = p[t].mean(1)
    area = np.linalg.norm(np.cross(p[t[:, 1]] - p[t[:, 0]], p[t[:, 2]] - p[t[:, 0]]), axis=1)
    half = np.abs(p[:, 0]).max()
    found = {}
    for front in (0, 1):
        sides = []
        for sx in (-1, 1):
            f = (cen[:, 0] * sx > half * 0.6) & ((cen[:, 2] > 0) == bool(front)) & (cen[:, 1] < 0.42)
            foot = cen[f & (cen[:, 1] < 0.02)]
            sides.append((sx, cen[f], area[f], np.median(foot[:, 2])))
        tries = []
        for r in np.arange(0.055, 0.25, 0.002):
            total, zs = 0, []
            for sx, c, a, z0 in sides:
                top = None
                for z in np.arange(z0 - 0.03, z0 + 0.031, 0.005):
                    y, dz = c[:, 1] - r, c[:, 2] - z
                    d = np.hypot(y, dz) / r
                    ang = np.arctan2(dz, -y)                      # 0이 바로 아래
                    low = np.abs(ang) < 1.7
                    ring, out = low & (d > 0.93) & (d < 1.03), low & (d > 1.06) & (d < 1.7)
                    cover = len(np.unique(np.floor((ang[ring] + 1.7) / 3.4 * 18))) / 18
                    v = cover - min(1.0, a[out].sum() / (a[ring].sum() + 1e-9))
                    if top is None or v > top[0]:
                        top = (v, z)
                total += top[0]
                zs.append(top[1])
            tries.append((total, r, zs))
        top = max(v[0] for v in tries)
        flat = [v for v in tries if v[0] > top - 0.06]            # 잘 맞는 크기들 가운데
        _, r, zs = flat[len(flat) // 2]
        for _ in range(4):                                        # 바닥에 닿는 둥근 면까지의 거리로 다듬기
            ds, ws = [], []
            for (sx, c, a, _), z in zip(sides, zs):
                y, dz = c[:, 1] - r, c[:, 2] - z
                d = np.hypot(y, dz)
                k = (np.abs(np.arctan2(dz, -y)) < 1.3) & (d > r * 0.9) & (d < r * 1.08)
                ds.append(d[k]); ws.append(a[k])
            d, a = np.concatenate(ds), np.concatenate(ws)
            o = np.argsort(d)
            r = float(d[o][np.searchsorted(np.cumsum(a[o]), a.sum() * 0.75)])
        for (sx, c, a, _), z in zip(sides, zs):
            inside = np.hypot(p[:, 1] - r, p[:, 2] - z) < r * 1.01
            xs = p[inside & (p[:, 0] * sx > 0), 0] * sx
            found[sx, front] = dict(x=sx, r=float(r), z=float(z), y=float(r), hi=float(np.percentile(xs, 99.5)))
    return [found[k] for k in ((-1, 0), (-1, 1), (1, 0), (1, 1))]


def tire_width(m, cen, w):
    """타이어 두께: 땅에 닿는 둥근 면이 안쪽으로 어디까지 이어지는지"""
    p, t = m["pos"], m["tri"]
    area = np.linalg.norm(np.cross(p[t[:, 1]] - p[t[:, 0]], p[t[:, 2]] - p[t[:, 0]]), axis=1)
    y, z = cen[:, 1] - w["y"], cen[:, 2] - w["z"]
    d, x = np.hypot(y, z), w["hi"] - cen[:, 0] * w["x"]
    ring = (d > w["r"] * 0.86) & (d < w["r"] * 1.04) & (y < 0) & (x > -0.01) & (x < 0.26)   # 아래쪽 반: 위는 차체가 덮어요
    h = np.bincount((np.clip(x[ring], 0, None) / 0.008).astype(int), area[ring], 34)
    full = np.sort(h)[-5:].mean()
    k = 2
    while k < 33 and h[k:k + 2].max() > full * 0.22:
        k += 1
    return float(np.clip(k * 0.008 + 0.008, 0.05, 0.26))


def glass(m, cen, fn, z0, z1):
    """앞유리(희뿌연 판으로 만들어진 유리)의 면 찾기: 밝은 면들이 놓인 평면을 찾아 그 위의 면을 모두"""
    p, t = m["pos"], m["tri"]
    col = bilinear(np.asarray(m["base"].convert("RGB"), np.float32), m["uv"][t].mean(1)).min(1)
    zone = (cen[:, 2] > z0) & (cen[:, 2] < z1) & (cen[:, 1] > 0.28) & (np.abs(cen[:, 0]) < 0.24) & (np.abs(fn[:, 2]) > 0.55)
    q = cen[zone & (col > 170)]
    for _ in range(3):
        a = np.linalg.lstsq(np.c_[q[:, 1], np.ones(len(q))], q[:, 2], rcond=None)[0]
        d = q[:, 2] - q[:, 1] * a[0] - a[1]
        q = q[np.abs(d) < max(0.004, np.abs(d).std() * 2)]
    d = cen[:, 2] - cen[:, 1] * a[0] - a[1]
    lo, hi = np.percentile(q[:, :2], 1, axis=0), np.percentile(q[:, :2], 99, axis=0)
    inside = (cen[:, 0] > lo[0] + 0.004) & (cen[:, 0] < hi[0] - 0.004) & (cen[:, 1] > lo[1] + 0.003) & (cen[:, 1] < hi[1] - 0.003)
    return zone & (np.abs(d) < 0.013) & (inside | (col > 110))      # 가장자리는 밝은 면(유리)만


def join(parts):
    at = np.cumsum([0] + [len(q["pos"]) for q in parts])
    return dict(pos=np.concatenate([q["pos"] for q in parts]), nor=np.concatenate([q["nor"] for q in parts]), uv=np.concatenate([q["uv"] for q in parts]),
                tri=np.concatenate([q["tri"] + o for q, o in zip(parts, at)]))


def pack_car(n, flip=False):
    m = load(SRC / f"{n}.glb", 42)
    a = long_axis(m)
    spin(m, -a)
    if flip or n in FLIP:
        spin(m, np.pi)
    p = m["pos"]
    L = np.ptp(p[:, 2])
    p -= [(p[:, 0].min() + p[:, 0].max()) / 2, p[:, 1].min(), (p[:, 2].min() + p[:, 2].max()) / 2]
    p /= L
    ws = wheels_of(m)
    print(n, "크기", np.round(np.ptp(p, axis=0), 3), [(round(w["x"] * w["hi"], 3), round(w["z"], 3), round(w["r"], 3)) for w in ws])
    # 자를 자리는 바퀴마다 따로 재요
    cen = p[m["tri"]].mean(1)
    for w in ws:
        w["own"] = (w["hi"], w["y"], w["z"], w["r"], TIRE.get(n) or tire_width(m, cen, w))
    width = max(w["own"][4] for w in ws)
    # 앞뒤 바퀴의 왼쪽과 오른쪽을 맞춰요
    for i in (0, 1):
        l, r = ws[i], ws[i + 2]
        for k in ("r", "z", "y", "hi"):
            l[k] = r[k] = (l[k] + r[k]) / 2
    fn = np.cross(p[m["tri"][:, 1]] - p[m["tri"][:, 0]], p[m["tri"][:, 2]] - p[m["tri"][:, 0]])
    fn /= np.linalg.norm(fn, axis=1, keepdims=True) + 1e-20
    cut = np.zeros(len(cen), bool)
    if n in CLEAR:
        cut |= glass(m, cen, fn, *CLEAR[n])
        print("  유리", cut.sum())
    best = None
    for w in ws:
        hi, y, z, r, wide = w["own"]
        d, x = np.hypot(cen[:, 1] - y, cen[:, 2] - z) / r, hi - cen[:, 0] * w["x"]
        out = fn[:, 0] * w["x"]                                   # 바깥을 보면 +, 차 안쪽을 보면 -
        f = (d < 1.045) & (x < wide + 0.004) & ~((x > wide - 0.03) & (out > 0.35))   # 바퀴 뒤의 차체 벽은 빼고
        f |= (d > 0.4) & (d < 1.03) & (x < wide + 0.024) & (out < -0.2)              # 타이어 안쪽 면은 끝까지
        cut |= f
        # 바퀴 위쪽은 흙받기에 가리거나 붙어 있어요. 그래서 타이어는 깨끗한 아래쪽 반만 가져와 반 바퀴 돌려 붙여요
        down = np.abs(np.arctan2(cen[:, 2] - z, -(cen[:, 1] - y))) < np.pi / 2 + 0.17
        rubber = (d >= 0.62) & (d < 1.06) & (x < wide + 0.024) & down & ~((x > wide - 0.03) & (out > 0.35))
        rim = (d < 0.72) & (x < wide * 0.62) & f
        n_ = int((rubber & (d > 0.93)).sum())
        if best is None or n_ > best[0]:              # 타이어가 가장 촘촘한 바퀴를 골라 네 번 써요
            best = (n_, w, rubber, rim)
    _, w, rubber, rim = best
    hi, y, z, r, _ = w["own"]
    a, b, c_ = keep(m, rim), keep(m, rubber), keep(m, rubber)
    b2 = {k: v.copy() for k, v in c_.items() if isinstance(v, np.ndarray)}
    b2["pos"][:, 1:] = 2 * np.array([y, z]) - b2["pos"][:, 1:]
    b2["nor"][:, 1:] *= -1
    tire = join([a, b, b2])
    if w["x"] < 0:                                    # 오른쪽(-x) 바퀴면 돌려서 바깥이 +x가 되게
        spin(tire, np.pi)
        z = -z
    tire["pos"] -= [hi - width / 2, y, z]             # 바퀴 두께의 가운데가 0
    tire["pos"][:, 1:] *= w["r"] / r
    if DEBUG:
        write_static(SRC / f"{n}_wheel.glb", [tire])
    body = keep(m, ~cut)
    ex = dict(wheel=dict(r=round(w["r"], 4), w=round(width, 4)),
              wheels=[{"x": round(q["x"] * (q["hi"] - width / 2), 4), "y": round(q["y"], 4), "z": round(q["z"], 4), "r": round(q["r"], 4), "in": round(q["hi"] - width, 4)} for q in ws])
    CAR.mkdir(parents=True, exist_ok=True)
    write_static(CAR / f"{n}.glb", [body, tire], ex)
    img = np.asarray(color_map(m, 1024, ao=0.45), np.float32) / 255
    img = Image.fromarray((np.clip(img, 0, 1) ** BRIGHT * 255 + 0.5).astype(np.uint8))   # 사진의 색처럼 밝게
    img.save(CAR / f"{n}.webp", quality=82, method=6)
    print("  두께", [round(w["own"][4], 3) for w in ws], "차체 면", len(body["tri"]), "바퀴 면", len(tire["tri"]), f"{(CAR / f'{n}.glb').stat().st_size // 1024} KB")


FLIP = {"dino"}             # 앞뒤가 뒤집힌 차
CLEAR = {"jeep": (0.05, 0.17), "buggy": (0.09, 0.23)}     # 뿌연 앞유리를 떼어 낼 차: 유리가 있는 z
BRIGHT = 0.78
DEBUG = False
TIRE = {}                   # 바퀴 두께를 직접 정할 때 (차 길이의 몇 배)


def car_pics(names):
    """고르기 화면에 쓰는 배경 없는 그림"""
    CAR.mkdir(parents=True, exist_ok=True)
    for n in names:
        f = SRC / f"{n}_{picks().get(n, 1)}.png"
        out = c.run(c.cut_mask(c.upload(f, f"cut_{n}.png"), f"cut_{n}"), timeout=1800)
        a = c.fetch_image(c.first_file(out)).convert("L")
        im = Image.open(f).convert("RGB").resize(a.size)
        im.putalpha(a)
        im = im.crop(a.point(lambda v: 255 if v > 30 else 0).getbbox())
        im.thumbnail((300, 220), Image.LANCZOS)
        im.save(CAR / f"{n}_pic.webp", quality=82, method=6)
        print(n, im.size)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("what", choices=["pic", "sheet", "pick", "mesh", "pack", "carpic"])
    ap.add_argument("names", nargs="*")
    ap.add_argument("--redo", action="store_true")
    ap.add_argument("--front", action="store_true", help="3D 만들기 줄의 맨 앞에 세우기")
    a = ap.parse_args()
    if a.what == "pick":
        pk = picks() | {k: int(v) for k, v in (x.split("=") for x in a.names)}
        PICK.write_text(json.dumps(pk), encoding="utf-8")
    elif a.what == "sheet":
        sheet()
    elif a.what == "carpic":
        car_pics(a.names or list(CARS))
    else:
        names = a.names or [*ROCKS, *SETS, *CARS]
        if a.what == "pack":
            for n in names:
                pack_car(n) if n in CARS else pack_rock(n)
        else:
            pic(names, a.redo) if a.what == "pic" else mesh(names, a.redo, a.front)
