"""그림에서 공룡만 오려 내기 (BiRefNet)

  python tools/cutout.py             # originals/<id>_wide.png 전부 → originals/cut/<id>.png (투명 배경)
  python tools/cutout.py <id> --redo # 한 종만 다시

오려 낸 그림은 두 곳에 써요: 새 배경에 놓을 바탕 그림(회색 배경), 백과사전의 크기 비교 그림
"""
import argparse
import sys
import time
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "park" / "tools"))
CUT = ROOT / "originals" / "cut"
GRAY = (150, 152, 154)


def cut(files, redo=False):
    """files: {이름: 그림 경로} → originals/cut/<이름>.png"""
    import comfy_client as c
    CUT.mkdir(parents=True, exist_ok=True)
    todo = {n: Path(p) for n, p in files.items()
            if redo or not (CUT / f"{n}.png").exists() or (CUT / f"{n}.png").stat().st_mtime < Path(p).stat().st_mtime}
    t0 = time.time()
    q = [(n, p, c.submit(c.cut_mask(c.upload(p, f"cut_{n}.png"), f"cut_{n}"))) for n, p in todo.items()]
    for n, p, pid in q:
        m = c.fetch_image(c.first_file(c.wait(pid), "save")).convert("L")
        im = Image.open(p).convert("RGB")
        im.putalpha(m.resize(im.size))
        im.save(CUT / f"{n}.png")
    print(f"오려 낸 그림 {len(q)}장, {time.time() - t0:.0f}초", flush=True)


def on_gray(name, size=None):
    """오려 낸 공룡을 회색 종이 위에 올린 그림"""
    im = Image.open(CUT / f"{name}.png")
    bg = Image.new("RGB", im.size, GRAY)
    bg.paste(im, (0, 0), im)
    return bg if not size else bg.resize(size, Image.LANCZOS)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("ids", nargs="*")
    ap.add_argument("--redo", action="store_true")
    a = ap.parse_args()
    fs = {p.stem.replace("_wide", ""): p for p in sorted((ROOT / "originals").glob("*_wide.png"))}
    if a.ids:
        fs = {k: v for k, v in fs.items() if k in a.ids}
    cut(fs, a.redo)
