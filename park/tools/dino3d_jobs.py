"""백과사전 그림 → 배경을 떼어 낸 그림 → TRELLIS.2 3D 모델 (고운 것 + 멀리서 볼 가벼운 것)

  python park/tools/dino3d_jobs.py iso [ids] [--redo]   # 그림에서 공룡만 떼어 내기 (assets_src/dino3d/iso/<id>_1.png, _2.png)
  python park/tools/dino3d_jobs.py iso <ids> --angled   # 볏이나 다리 수가 잘못 나온 종을 비스듬한 앞모습으로 새로 그리기
  python park/tools/dino3d_jobs.py sheet                # 떼어 낸 그림 모아 보기
  python park/tools/dino3d_jobs.py pick id=2 ...        # 2번 그림을 쓰기 (안 고르면 1번)
  python park/tools/dino3d_jobs.py mesh [ids] [--redo]  # 3D로 만들기 (assets_src/dino3d/<id>.glb, <id>_lo.glb)

그다음 rig.py로 뼈대를 넣어요. 종 목록과 자세 설명은 species3d.py에 있어요.
"""
import argparse
import json
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import comfy_client as c
from species3d import SPECIES, angled_prompt, prompt_of
from tail_fix import whole

ROOT = c.ROOT.parent
D3 = c.SRC / "dino3d"
ISO = D3 / "iso"
FIX = D3 / "iso_fix"
PICK = D3 / "pick.json"


def source(sid):
    """바탕 그림: 새 종은 photos.py가 고른 그림, 나머지는 백과사전의 원래 그림"""
    new = ROOT / "originals" / "photo"
    k = (json.loads((new / "pick.json").read_text(encoding="utf-8")) if (new / "pick.json").exists() else {}).get("species", {}).get(sid, 1)
    for p in (new / "species" / f"{sid}_{k}.png", ROOT / "originals" / f"{sid}_wide.png"):
        if p.exists():
            return p
    return None


def picks():
    return json.loads(PICK.read_text(encoding="utf-8")) if PICK.exists() else {}


def iso(ids, redo, shots=2, angled=False):
    prompt_of = angled_prompt if angled else globals()["prompt_of"]
    ISO.mkdir(parents=True, exist_ok=True)
    jobs = []
    for sid in ids:
        src = source(sid)
        if not src:
            print(f"{sid}: 바탕 그림이 아직 없어요", flush=True)
            continue
        n0 = len(list(ISO.glob(f"{sid}_[0-9]*.png"))) if redo else 0
        for k in range(n0 + 1, n0 + shots + 1):
            if not (ISO / f"{sid}_{k}.png").exists():
                jobs.append((sid, k, src))
    print(f"떼어 낼 그림 {len(jobs)}장", flush=True)
    t0 = time.time()
    done = 0
    todo = list(dict.fromkeys(j[0] for j in jobs))
    for i in range(0, len(todo), 20):
        part = todo[i:i + 20]
        names = {sid: c.upload(source(sid), f"iso_src_{sid}.png") for sid in part}
        for pid in [c.submit(c.qwen_text(prompt_of(sid), [names[sid]])) for sid in part]:
            c.wait(pid, timeout=1800)
        print(f"-- {part[0]}~{part[-1]} 글 읽기 끝 ({time.time() - t0:.0f}초)", flush=True)
        q = [(sid, k, c.submit(c.qwen(prompt_of(sid), 11 + 100 * k, f"iso_{sid}_{k}", [names[sid]], w=1280, h=960)))
             for sid, k, _ in jobs if sid in part]
        for sid, k, pid in q:
            done += 1
            try:
                im = c.fetch_image(c.first_file(c.wait(pid, timeout=1800), "save"))
                im.save(ISO / f"{sid}_{k}.png")
                print(f"{done}/{len(jobs)} {sid}_{k}  {time.time() - t0:.0f}초", flush=True)
            except Exception as e:
                print(f"{sid}_{k}: 실패 — {str(e)[:300]}", flush=True)
        c.forget()


def sheet(ids, cols=6, w=400):
    from PIL import Image, ImageDraw
    fs = [f for sid in ids for f in sorted(ISO.glob(f"{sid}_[0-9]*.png"))]
    h = w * 3 // 4
    per = cols * 5
    for i in range(0, len(fs), per):
        part = fs[i:i + per]
        im = Image.new("RGB", (cols * w, -(-len(part) // cols) * h), "white")
        d = ImageDraw.Draw(im)
        for k, f in enumerate(part):
            x, y = k % cols * w, k // cols * h
            im.paste(Image.open(f).convert("RGB").resize((w, h)), (x, y))
            d.text((x + 6, y + 4), f.stem, fill="red")
        out = D3 / f"iso_sheet_{i // per + 1}.jpg"
        im.save(out, quality=86)
        print(out)


def mesh(ids, redo, front=False, faces=20000, lo=3600):
    pk = picks()
    todo = [s for s in ids if redo or not (D3 / f"{s}.glb").exists() or not (D3 / f"{s}_lo.glb").exists()]
    print(f"3D로 만들 것 {len(todo)}종", flush=True)
    t0 = time.time()
    q = []
    for sid in todo:
        f = ISO / f"{sid}_{pk.get(sid, 1)}.png"
        if not f.exists():
            print(f"{sid}: 떼어 낸 그림이 없어요", flush=True)
            continue
        im, note = whole(f)                       # 가장자리에서 잘린 꼬리 끝을 이어 그리기
        if note:
            FIX.mkdir(exist_ok=True)
            f = FIX / f"{sid}.png"
            im.save(f)
            print(f"{sid}: {', '.join(note)}", flush=True)
        seed = 42 + (int(time.time()) % 1000 if redo else 0)
        g = c.trellis(c.upload(f, f"d3_{sid}.png"), f"d3_{sid}", seed=seed, faces=faces, lo_faces=lo,
                      sign=SPECIES[sid][1].get("sign", "solid"))
        q.append((sid, c.submit(g, front)))
    for i, (sid, pid) in enumerate(q):
        try:
            out = c.wait(pid, timeout=3600)
            (D3 / f"{sid}.glb").write_bytes(c.fetch(c.first_file(out, "save")))
            (D3 / f"{sid}_lo.glb").write_bytes(c.fetch(c.first_file(out, "lsave")))
            print(f"{i + 1}/{len(q)} {sid}  {time.time() - t0:.0f}초", flush=True)
        except Exception as e:
            print(f"{sid}: 실패 — {str(e)[:300]}", flush=True)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("what", choices=["iso", "sheet", "pick", "mesh"])
    ap.add_argument("ids", nargs="*")
    ap.add_argument("--redo", action="store_true")
    ap.add_argument("--shots", type=int, default=2)
    ap.add_argument("--angled", action="store_true", help="비스듬한 앞모습으로 새로 그리기 (볏이나 다리 수가 잘못 나온 종)")
    ap.add_argument("--front", action="store_true", help="3D 만들기 줄의 맨 앞에 세우기")
    a = ap.parse_args()
    if a.what == "pick":
        pk = picks()
        for x in a.ids:
            sid, k = x.split("=")
            pk[sid] = int(k)
        PICK.parent.mkdir(parents=True, exist_ok=True)
        PICK.write_text(json.dumps(pk, ensure_ascii=False, indent=0), encoding="utf-8")
    else:
        ids = a.ids or list(SPECIES)
        if a.what == "iso":
            iso(ids, a.redo or a.angled, a.shots, a.angled)
        elif a.what == "sheet":
            sheet(ids)
        else:
            mesh(ids, a.redo, a.front)
