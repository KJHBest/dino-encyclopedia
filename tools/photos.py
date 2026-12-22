"""공룡 사진 만들기 (Qwen-Image-2.1 Turbo): 오려 낸 공룡을 완전히 새로운 장소에 놓고 실제 사진처럼 다시 그려요.

  python tools/photos.py species [ids] [--shots 2] [--redo]  # 1) 새 종: 친척 그림을 회색 바탕에서 새 종으로 → originals/photo/species/
  python tools/photos.py cut [ids]                           # 2) 공룡만 오려 내기 → originals/cut/<id>.png
  python tools/photos.py make [ids] [--shots 2] [--redo]     # 3) 새 장소에서 찍은 사진 후보 → originals/photo/cand/
  python tools/photos.py sheet species|cand [ids]            #    고르기 쉽게 모아 보기 → originals/photo/sheet_*.jpg
  python tools/photos.py pick species|cand tyrannosaurus=2 … #    쓸 그림 고르기 (안 고르면 1번)
  python tools/photos.py finish [ids]                        # 4) 고른 사진을 다듬어 images/에 넣기 (1600px + 480px)
  python tools/photos.py cutouts                             # 5) 크기 비교에 쓰는 투명 그림 → images/cut/
  python tools/photos.py refs                                #    크기 비교에 쓰는 어린이, 고양이, 자동차, 코끼리, 버스
  python tools/photos.py menu [bg=2 book=1]                  #    처음 화면 그림 후보 만들기 / 고른 것을 images/menu_*.webp로

ComfyUI(포트 8189)를 먼저 켜 주세요. 켜는 방법은 park/tools/comfy_client.py 맨 위에 있어요.
"""
import argparse
import json
import re
import sys
import time
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
sys.path[:0] = [str(ROOT / "park" / "tools"), str(Path(__file__).resolve().parent)]
import cutout
from photo_scenes import ACT, AIR, JOBS, PLAIN, SCENES, SEA

PHOTO = ROOT / "originals" / "photo"
DIRS = {"species": PHOTO / "species", "cand": PHOTO / "cand"}
PICK = PHOTO / "pick.json"
W, H = 1664, 928      # 사진 크기
BW, BH = 1344, 752    # 바탕 그림 크기 (100만 화소)

_text = (ROOT / "data.js").read_text(encoding="utf-8")
LEN = {m[0]: float(m[1]) for m in re.findall(r'id: "(\w+)".*?len: ([\d.]+)', _text, re.S)}
LATIN = {m[0]: m[1].split()[0] for m in re.findall(r'id: "(\w+)",.*?latin: "([^"]+)"', _text, re.S)}


def place_of(sid):
    return "sea" if sid in SEA else "air" if sid in AIR else "land"


# ---------- 바탕 그림: 오려 낸 공룡을 회색 종이의 원하는 자리에 ----------
def on_gray(name, x0, x1, maxh, feet=None):
    """공룡이 가로 x0~x1에 들어가게 (발은 feet 높이에, 없으면 세로 가운데)"""
    im = Image.open(cutout.CUT / f"{name}.png")
    im = im.crop(im.getchannel("A").point(lambda v: 255 if v > 40 else 0).getbbox())
    k = min((x1 - x0) * BW / im.width, maxh * BH / im.height)
    im = im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS)
    bg = Image.new("RGB", (BW, BH), cutout.GRAY)
    x = round(x1 * BW - im.width) if feet else round((x0 + x1) / 2 * BW - im.width / 2)
    y = round(feet * BH - im.height) if feet else round((BH - im.height) / 2)
    bg.paste(im, (x, y), im)
    return bg


def base_for(sid, step):
    f = PHOTO / "base" / f"{step}_{sid}.png"
    f.parent.mkdir(parents=True, exist_ok=True)
    if step == "species":
        on_gray(JOBS[sid][0], .1, .9, .74).save(f)
    elif place_of(sid) != "land":
        on_gray(sid, .26, .96, .74).save(f)
    elif LEN[sid] > 11:  # 아주 큰 공룡은 조금 작게 놓아야 풍경 속에서 거대해 보여요
        on_gray(sid, .33, .95, .72, .84).save(f)
    else:
        on_gray(sid, .27, .96, .74, .87).save(f)
    return f


# ---------- 설명 ----------
def species_prompt(sid):
    look = PLAIN.get(sid, JOBS[sid][1])
    pose = {"land": "natural pose with every foot on the ground",
            "sea": "in a horizontal swimming pose seen from the side, but without any water or bubbles",
            "air": "in a flying pose with both wings fully spread, hanging freely in front of the background"}[place_of(sid)]
    return (f"Turn this animal into a completely different species: {look}. Do not keep the head of the animal in the picture: draw a new head, new body proportions, new limbs and "
            "a new skin color exactly as described, and remove every horn, crest, sail, frill or plate that is not described. "
            f"Plain solid gray studio background, nothing else in the picture. Side view facing left, the whole animal from snout to tail tip inside the frame with free space on every side, {pose}. "
            "A real photograph of a living animal: fine scales, wrinkles, natural muted colors, soft even light. Anatomically correct. No text.")


def lens(n):
    if n < 4:
        return "Shot at the eye level of the animal with a 400mm telephoto lens, tack-sharp focus on the animal, softly blurred background."
    if n < 11:
        return "Shot from a low position with a 135mm lens, tack-sharp focus on the animal, gently soft background with natural depth."
    return ("Shot with a 35mm lens from far away and from low near the ground so the animal looks enormous, everything in focus from the ground "
            "to the horizon, tiny far away trees and light atmospheric haze for scale.")


def photo_prompt(sid):
    p = place_of(sid)
    if sid in JOBS:
        what, back = f"this exact {LATIN[sid]}", JOBS[sid][2]
        if sid in ACT:
            what += f" {ACT[sid]}"
    else:
        what, back = SCENES[sid]
    how = {"land": lens(LEN[sid]), "sea": "Shot by an underwater photographer with a wide lens in clear water, sharp focus on the animal.",
           "air": "Shot with a 400mm telephoto lens, tack-sharp focus on the animal, softly blurred background."}[p]
    ground = {"land": "Its feet stand firmly on the ground with dark contact shadows right under the toes, and the light on the animal matches the scene.",
              "sea": "It really swims under water: soft blue light, light patterns from the waves on its back, a little haze in the water.",
              "air": "It is high in the air with real sky light on it."}[p]
    return (f"Take {what} and photograph it in a completely new real place: {back}. Keep the same animal, same body shape and same {'pose' if sid not in ACT else 'colors'}. "
            "The whole animal from snout to tail tip is inside the frame, in the right two thirds, side view facing left; the left third is calm open scenery. "
            f"It must look like a real wildlife documentary photograph. {how} {ground} "
            "Real skin with fine scales, wrinkles and a little dust, true-to-life muted colors. Anatomically correct. No text, no people.")


# ---------- 만들기 ----------
def seed_of(s):
    return sum((i + 1) * ord(ch) for i, ch in enumerate(s)) % 997


def run(step, ids, shots, redo, group=50):
    import comfy_client as c
    out = DIRS[step]
    out.mkdir(parents=True, exist_ok=True)
    prompt, w, h = (species_prompt, BW, BH) if step == "species" else (photo_prompt, W, H)
    todo = []
    for sid in ids:
        have = [int(p.stem.rsplit("_", 1)[1]) for p in out.glob(f"{sid}_[0-9]*.png")]
        first = max(have, default=0) + 1 if redo else 1
        todo += [(sid, k) for k in range(first, first + shots) if k not in have]
    print(f"만들 그림 {len(todo)}장", flush=True)
    t0, done = time.time(), 0
    names = list(dict.fromkeys(s for s, _ in todo))
    # 글 읽는 모델과 그리는 모델을 번갈아 올리면 느려서, 글을 먼저 몰아서 읽고 그려요.
    for i in range(0, len(names), group):
        part = names[i:i + group]
        up = {s: c.upload(base_for(s, step), f"{step}_{s}.png") for s in part}
        for pid in [c.submit(c.qwen_text(prompt(s), [up[s]])) for s in part]:
            c.wait(pid, timeout=3600)
        c.unload()
        print(f"-- {part[0]}~{part[-1]} 글 읽기 끝 ({time.time() - t0:.0f}초)", flush=True)
        q = [(s, k, c.submit(c.qwen(prompt(s), 1000 * k + seed_of(s), f"{step}/{s}_{k}", images=[up[s]], w=w, h=h))) for s, k in todo if s in up]
        for s, k, pid in q:
            done += 1
            try:
                c.fetch_image(c.first_file(c.wait(pid, timeout=7200), "save")).save(out / f"{s}_{k}.png")
                if done % 10 == 0 or done == len(todo):
                    print(f"{done}/{len(todo)} {s}_{k}  {time.time() - t0:.0f}초", flush=True)
            except Exception as e:
                print(f"{s}_{k} 실패: {str(e)[:300]}", flush=True)
        c.forget()


def picks(step):
    return (json.loads(PICK.read_text(encoding="utf-8")) if PICK.exists() else {}).get(step, {})


def chosen(step, sid):
    return DIRS[step] / f"{sid}_{picks(step).get(sid, 1)}.png"


def sheet(step, ids, cols=4, w=480, rows=6):
    shots = [p for s in ids for p in sorted(DIRS[step].glob(f"{s}_[0-9]*.png"), key=lambda p: int(p.stem.rsplit("_", 1)[1]))]
    h, per, pk = round(w * (BH / BW if step == "species" else H / W)), cols * rows, picks(step)
    for f in PHOTO.glob(f"sheet_{step}_*.jpg"):
        f.unlink()
    for n in range(0, len(shots), per):
        part = shots[n:n + per]
        im = Image.new("RGB", (cols * w, -(-len(part) // cols) * h))
        d = ImageDraw.Draw(im)
        for i, p in enumerate(part):
            x, y = i % cols * w, i // cols * h
            im.paste(Image.open(p).convert("RGB").resize((w, h), Image.LANCZOS), (x, y))
            sid, k = p.stem.rsplit("_", 1)
            d.rectangle((x, y, x + 150, y + 14), fill="black")
            d.text((x + 4, y + 2), p.stem + (" *" if pk.get(sid) == int(k) else ""), fill="yellow")
        f = PHOTO / f"sheet_{step}_{n // per + 1}.jpg"
        im.save(f, quality=86)
        print(f)


def finish(ids):
    from degrid import degrid
    for sid in ids:
        src = chosen("cand", sid)
        if not src.exists():
            print(f"{sid}: 사진이 아직 없어요")
            continue
        im = degrid(Image.open(src)).convert("RGB")
        for size, folder, q in ((1600, ROOT / "images", 86), (480, ROOT / "images" / "thumb", 82)):
            t = im.copy()
            t.thumbnail((size, size), Image.LANCZOS)
            t.save(folder / f"{sid}_wide.webp", "WEBP", quality=q, method=6)
    print("끝")


def cutouts(ids, w=440):
    """크기 비교에 쓰는 작은 투명 그림과, 그림의 가로/세로 비율"""
    out = ROOT / "images" / "cut"
    out.mkdir(exist_ok=True)
    for sid in ids:
        f = cutout.CUT / f"{sid}.png"
        if not f.exists():
            print(f"{sid}: 오려 낸 그림이 없어요")
            continue
        im = Image.open(f)
        a = np.asarray(im.getchannel("A"), float)
        im = im.crop(Image.fromarray((a > 40).astype(np.uint8) * 255).getbbox())
        k = min(1, w / im.width, w * 0.8 / im.height)
        im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
        im.save(out / f"{sid}.webp", "WEBP", quality=78, alpha_quality=80, method=6)
    table()


def spot(sid):
    """사진 속에서 공룡이 서 있는 자리 [왼쪽, 오른쪽, 위, 아래] (%). 앱이 머리를 가리지 않게 사진을 놓을 때 써요"""
    f = PHOTO / "base" / f"cand_{sid}.png"
    if not f.exists():
        base_for(sid, "cand")
    a = np.abs(np.asarray(Image.open(f).convert("RGB"), int) - np.array(cutout.GRAY)).max(2) > 16
    x, y = np.flatnonzero(a.any(0)), np.flatnonzero(a.any(1))
    return [round(100 * v) for v in (x[0] / BW, x[-1] / BW, y[0] / BH, y[-1] / BH)]


def table():
    """images/cut/cuts.js: 투명 그림의 가로÷세로, 사진 속 공룡 자리"""
    out, ratio, spots = ROOT / "images" / "cut", {}, {}
    for sid in list(SCENES) + list(JOBS):
        if (out / f"{sid}.webp").exists():
            im = Image.open(out / f"{sid}.webp")
            ratio[sid] = round(im.width / im.height, 3)
            spots[sid] = spot(sid)
    one = lambda name, d: f"const {name} = " + json.dumps(d, separators=(",", ":")) + ";\n"
    (out / "cuts.js").write_text("// tools/photos.py table 이 만들어요\n// 오려 낸 그림의 가로 ÷ 세로\n" + one("CUTS", ratio)
                                 + "// 사진 속에서 공룡이 서 있는 자리 [왼쪽, 오른쪽, 위, 아래] (%)\n" + one("SPOTS", spots), encoding="utf-8", newline="\n")
    print(f"표 {len(ratio)}종")


REFS = {
    "cat": "a grey tabby cat walking, side view",
    "car": "a small modern white family hatchback car, exact side view",
    "elephant": "an adult African bush elephant standing, exact side view",
    "bus": "a yellow and white modern city bus, exact side view",
}


def refs():
    """크기를 견줄 물건들 (사진) + 어린이 (그림자 그림)"""
    import comfy_client as c
    out = ROOT / "images" / "cut"
    (PHOTO / "refs").mkdir(parents=True, exist_ok=True)
    for k, what in REFS.items():
        src = PHOTO / "refs" / f"{k}.png"
        if not src.exists():
            g = c.krea(f"A real photograph of {what}, facing left, the whole {k} inside the frame, isolated on a plain solid light gray studio background, soft even light, no text, no logo.", 1344, 752, 7, f"ref_{k}")
            c.fetch_image(c.first_file(c.run(g), "save")).save(src)
        m = c.fetch_image(c.first_file(c.run(c.cut_mask(c.upload(src, f"ref_{k}.png"), f"refcut_{k}")), "save")).convert("L")
        im = Image.open(src).convert("RGB")
        im.putalpha(m.resize(im.size))
        im = im.crop(m.resize(im.size).point(lambda v: 255 if v > 40 else 0).getbbox())
        im.thumbnail((360, 360), Image.LANCZOS)
        im.save(out / f"ref_{k}.webp", "WEBP", quality=82, method=6)
    # 어린이: 단순한 그림자 모양 (키 1.2m)
    s = 8
    im = Image.new("L", (100 * s, 240 * s), 0)
    d = ImageDraw.Draw(im)

    def limb(a, b, w):
        d.line([tuple(v * s for v in a), tuple(v * s for v in b)], fill=255, width=w * s)
        for x, y in (a, b):
            d.ellipse([(x - w / 2) * s, (y - w / 2) * s, (x + w / 2) * s, (y + w / 2) * s], fill=255)
    d.ellipse([27 * s, 2 * s, 73 * s, 52 * s], fill=255)                              # 머리
    limb((50, 50), (50, 62), 14)
    d.rounded_rectangle([30 * s, 60 * s, 70 * s, 142 * s], radius=15 * s, fill=255)   # 몸
    limb((36, 70), (17, 112), 13)
    limb((17, 112), (8, 140), 11)                                                      # 팔
    limb((64, 70), (83, 112), 13)
    limb((83, 112), (92, 140), 11)
    limb((40, 136), (38, 226), 17)
    limb((60, 136), (62, 226), 17)                                                     # 다리
    limb((38, 231), (29, 231), 12)
    limb((62, 231), (71, 231), 12)                                                     # 발
    im = im.resize((150, 360), Image.LANCZOS)
    kid = Image.new("RGBA", im.size, (38, 66, 48, 255))
    kid.putalpha(im)
    kid.crop(kid.getbbox()).save(out / "ref_child.webp", "WEBP", quality=90, method=6)
    print("비교 물건 끝")


MENU = {
    "bg": (1920, 1088, "A breathtaking real wildlife photograph at golden hour: a huge green prehistoric river valley seen from a low hill. A herd of long-necked Brachiosaurus walks along a shining river, "
           "a few Triceratops graze in the ferns on the right side, duck-billed dinosaurs drink far away, small pterosaurs fly high in the warm sky, araucaria trees and tree ferns, misty blue mountains and a distant volcano. "
           "Warm soft sunlight, light haze, incredible depth, natural colors, sharp details, shot on a full frame camera. No people, no text."),
    "book": (1216, 832, "A real photograph: a big old thick leather-bound picture book lying open on a mossy fallen log in a sunny prehistoric fern forest. The two open pages show one large realistic color picture of a "
             "Tyrannosaurus rex and one of a Triceratops, only pictures and no writing. Warm sunbeams, shallow depth of field, tiny ferns around the book. No people, no readable text."),
}


def menu(choice, shots=3):
    """처음 화면 그림: 후보를 만들고, 고르면 images/에 넣어요"""
    import comfy_client as c
    d = PHOTO / "menu"
    d.mkdir(parents=True, exist_ok=True)
    if choice:
        for k, n in choice.items():
            im = Image.open(d / f"{k}_{n}.png").convert("RGB")
            im.thumbnail((1920, 1920) if k == "bg" else (900, 900), Image.LANCZOS)
            im.save(ROOT / "images" / f"menu_{k}.webp", "WEBP", quality=80, method=6)
        return
    q = [(k, n, c.submit(c.krea(text, w, h, 60 + 9 * n, f"menu/{k}_{n}"))) for k, (w, h, text) in MENU.items() for n in range(1, shots + 1) if not (d / f"{k}_{n}.png").exists()]
    for k, n, pid in q:
        c.fetch_image(c.first_file(c.wait(pid, timeout=7200), "save")).save(d / f"{k}_{n}.png")
        print(k, n, flush=True)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("what", choices=["species", "cut", "make", "sheet", "pick", "finish", "cutouts", "table", "refs", "menu", "show"])
    ap.add_argument("ids", nargs="*")
    ap.add_argument("--redo", action="store_true")
    ap.add_argument("--shots", type=int, default=2)
    a = ap.parse_args()
    everyone = list(SCENES) + list(JOBS)
    if a.what in ("sheet", "pick"):
        step, *rest = a.ids
        if a.what == "sheet":
            sheet(step, rest or everyone)
        else:
            pk = json.loads(PICK.read_text(encoding="utf-8")) if PICK.exists() else {}
            pk.setdefault(step, {}).update({x.split("=")[0]: int(x.split("=")[1]) for x in rest})
            PICK.write_text(json.dumps(pk, ensure_ascii=False, indent=0), encoding="utf-8")
    elif a.what == "species":
        run("species", a.ids or list(JOBS), a.shots, a.redo)
    elif a.what == "cut":
        cutout.cut({s: chosen("species", s) for s in (a.ids or list(JOBS)) if chosen("species", s).exists()}, a.redo)
    elif a.what == "make":
        run("cand", a.ids or everyone, a.shots, a.redo)
    elif a.what == "finish":
        finish(a.ids or everyone)
    elif a.what == "cutouts":
        cutouts(a.ids or everyone)
    elif a.what == "table":
        table()
    elif a.what == "refs":
        refs()
    elif a.what == "menu":
        menu({x.split("=")[0]: int(x.split("=")[1]) for x in a.ids})
    else:
        for s in a.ids:
            print(s, "\n  종:", species_prompt(s) if s in JOBS else "-", "\n  사진:", photo_prompt(s))
