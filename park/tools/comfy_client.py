"""새 ComfyUI(v0.44, 포트 8189)와 이야기하는 공용 도구.

- run(graph): 작업을 넣고 끝날 때까지 기다린 뒤 결과 파일 목록을 돌려줘요.
- fetch(item): 결과 파일을 바이트로 받아 와요 (/view).
- 그래프 조각: krea(), qwen_edit(), upscale(), trellis()

ComfyUI 켜기 (결과물은 이 프로젝트의 assets_src/comfy 폴더로):
  D:\\sd\\ComfyUI_v044\\ComfyUI_windows_portable> .\\python_embeded\\python.exe -s ComfyUI\\main.py
      --windows-standalone-build --disable-auto-launch --port 8189 --cache-lru 600 --reserve-vram 1.5 --disable-pinned-memory
      --input-directory <park>/assets_src/comfy/in --output-directory <park>/assets_src/comfy/out
"""
import io
import json
import shutil
import time
import urllib.error
import urllib.parse
import urllib.request
import uuid
from pathlib import Path

COMFY = "http://127.0.0.1:8189"
ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets_src"
QWEN_SIGMAS = "1.0, 0.978453, 0.95418, 0.926626, 0.89508, 0.845148, 0.704534, 0.414568, 0"


# ---------- 통신 ----------
def _post(path, payload):
    req = urllib.request.Request(f"{COMFY}{path}", data=json.dumps(payload).encode(),
                                 headers={"Content-Type": "application/json"})
    try:
        return json.load(urllib.request.urlopen(req, timeout=60))
    except urllib.error.HTTPError as e:
        raise RuntimeError(e.read().decode(errors="replace")[:3000]) from None


def upload(path, name=None):
    path = Path(path)
    name = name or path.name
    b = uuid.uuid4().hex
    body = (f"--{b}\r\nContent-Disposition: form-data; name=\"image\"; filename=\"{name}\"\r\n"
            f"Content-Type: application/octet-stream\r\n\r\n").encode() + path.read_bytes() + (
        f"\r\n--{b}\r\nContent-Disposition: form-data; name=\"overwrite\"\r\n\r\ntrue\r\n--{b}--\r\n").encode()
    req = urllib.request.Request(f"{COMFY}/upload/image", data=body,
                                 headers={"Content-Type": f"multipart/form-data; boundary={b}"})
    r = json.load(urllib.request.urlopen(req, timeout=60))
    return f"{r['subfolder']}/{r['name']}" if r.get("subfolder") else r["name"]


def submit(graph, front=False):
    """front: 줄의 맨 앞에 세우기 (먼저 보고 싶은 것)"""
    return _post("/prompt", {"prompt": graph, **({"front": True} if front else {})})["prompt_id"]


def left_memory():
    """컴퓨터에 남은 메모리 (램, 페이지 파일까지 합친 것) — GB"""
    import ctypes
    class S(ctypes.Structure):
        _fields_ = [("n", ctypes.c_ulong), ("load", ctypes.c_ulong)] + [(k, ctypes.c_ulonglong) for k in ("ram", "ram_free", "all", "all_free", "v", "v_free", "x")]
    s = S(n=ctypes.sizeof(S))
    if not hasattr(ctypes, "windll") or not ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(s)):
        return 999.0, 999.0
    return s.ram_free / 2 ** 30, s.all_free / 2 ** 30


_eased = 0.0


def ease():
    """메모리가 모자라면 서버가 기억해 둔 결과를 비워요. 서버가 기억을 너무 많이 쌓아 컴퓨터 전체가 멈출 뻔한 적이 있어요."""
    global _eased
    if time.time() - _eased < 45:
        return
    ram, whole = left_memory()
    # 페이지 파일은 모자라면 윈도우가 늘려 줘요. 늘릴 자리(C 드라이브)까지 없을 때만 큰일이에요
    if ram < 4 or (whole < 3 and shutil.disk_usage("C:/").free < 20 * 2 ** 30):
        _eased = time.time()
        print(f"(남은 메모리 {ram:.1f}/{whole:.1f}GB — 서버의 기억을 비워요)", flush=True)
        forget()


def wait(pid, timeout=7200, poll=0.4):   # 줄이 길면 차례가 오기까지 오래 걸려요
    t0 = time.time()
    seen = 0.0
    while time.time() - t0 < timeout:
        if time.time() - seen > 8:
            seen = time.time()
            ease()
        h = json.load(urllib.request.urlopen(f"{COMFY}/history/{pid}", timeout=60))
        if pid in h:
            st = h[pid].get("status", {})
            if st.get("status_str") == "error":
                msgs = [m for m in st.get("messages", []) if m[0] == "execution_error"]
                m = msgs[0][1] if msgs else {}
                raise RuntimeError(f"{m.get('node_type')}: {m.get('exception_message', st)}"[:1500])
            if st.get("completed"):
                return h[pid]["outputs"]
        time.sleep(poll)
    raise TimeoutError(pid)


def run(graph, **kw):
    return wait(submit(graph), **kw)


def fetch(item):
    q = urllib.parse.urlencode({"filename": item["filename"], "subfolder": item.get("subfolder", ""),
                                "type": item.get("type", "output")})
    return urllib.request.urlopen(f"{COMFY}/view?{q}", timeout=120).read()


def first_file(outputs, node=None):
    """결과에서 첫 파일(그림이나 3D)을 찾아요."""
    nodes = [outputs[node]] if node else outputs.values()
    for o in nodes:
        for v in o.values():
            if isinstance(v, list) and v and isinstance(v[0], dict) and "filename" in v[0]:
                return v[0]
    raise RuntimeError(f"결과 파일이 없어요: {outputs}")


def fetch_image(item):
    from PIL import Image
    return Image.open(io.BytesIO(fetch(item))).convert("RGB")


# ---------- 그림 ----------
def krea(prompt, w, h, seed, prefix, steps=8):
    """Krea 2 Turbo: 글 → 그림 (실사 풍경과 동물에 강해요)"""
    return {
        "unet": {"class_type": "UNETLoader", "inputs": {"unet_name": "krea2_turbo_fp8_scaled.safetensors", "weight_dtype": "default"}},
        "clip": {"class_type": "CLIPLoader", "inputs": {"clip_name": "qwen3vl_4b_fp8_scaled.safetensors", "type": "krea2", "device": "default"}},
        "vae": {"class_type": "VAELoader", "inputs": {"vae_name": "qwen_image_vae.safetensors"}},
        "pos": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["clip", 0], "text": prompt}},
        "neg": {"class_type": "ConditioningZeroOut", "inputs": {"conditioning": ["pos", 0]}},
        "lat": {"class_type": "EmptyLatentImage", "inputs": {"width": w, "height": h, "batch_size": 1}},
        "ks": {"class_type": "KSampler", "inputs": {
            "model": ["unet", 0], "seed": seed, "steps": steps, "cfg": 1.0, "sampler_name": "euler", "scheduler": "simple",
            "positive": ["pos", 0], "negative": ["neg", 0], "latent_image": ["lat", 0], "denoise": 1.0}},
        "dec": {"class_type": "VAEDecode", "inputs": {"samples": ["ks", 0], "vae": ["vae", 0]}},
        "save": {"class_type": "SaveImage", "inputs": {"images": ["dec", 0], "filename_prefix": prefix}},
    }


def qwen(prompt, seed, prefix, images=(), w=1024, h=1024):
    """Qwen-Image-2.1 Turbo: images(업로드한 이름들)가 있으면 그 그림을 고치고, 없으면 새로 그려요."""
    g = {
        "unet": {"class_type": "UNETLoader", "inputs": {"unet_name": "qwen_image_2.1_turbo_bf16.safetensors", "weight_dtype": "default"}},
        "cache": {"class_type": "QwenImage21Cache", "inputs": {"model": ["unet", 0], "device": "auto", "dtype": "default"}},
        "clip": {"class_type": "CLIPLoader", "inputs": {"clip_name": "qwen3vl_8b_int8_convrot.safetensors", "type": "qwen_image", "device": "default"}},
        "vae": {"class_type": "VAELoader", "inputs": {"vae_name": "qwen_image_2.1_vae_bf16.safetensors"}},
        "enc": {"class_type": "TextEncodeQwenImage21", "inputs": {
            "clip": ["clip", 0], "vae": ["vae", 0], "prompt": prompt, "negative_prompt": "", "resolution": 0 if images else 1024}},
        "guider": {"class_type": "CFGGuider", "inputs": {"model": ["cache", 0], "positive": ["enc", 0], "negative": ["enc", 1], "cfg": 1.0}},
        "sampler": {"class_type": "KSamplerSelect", "inputs": {"sampler_name": "euler"}},
        "sigmas": {"class_type": "ManualSigmas", "inputs": {"sigmas": QWEN_SIGMAS}},
        "noise": {"class_type": "RandomNoise", "inputs": {"noise_seed": seed}},
        "lat": {"class_type": "EmptyLatentImage", "inputs": {"width": w, "height": h, "batch_size": 1}},
        "sca": {"class_type": "SamplerCustomAdvanced", "inputs": {
            "noise": ["noise", 0], "guider": ["guider", 0], "sampler": ["sampler", 0], "sigmas": ["sigmas", 0],
            "latent_image": ["lat", 0]}},
        "dec": {"class_type": "VAEDecode", "inputs": {"samples": ["sca", 0], "vae": ["vae", 0]}},
        "save": {"class_type": "SaveImage", "inputs": {"images": ["dec", 0], "filename_prefix": prefix}},
    }
    for i, name in enumerate(images, start=1):
        g[f"img{i}"] = {"class_type": "LoadImage", "inputs": {"image": name}}
        g["enc"]["inputs"][f"images.image_{i}"] = [f"img{i}", 0]
    return g


def qwen_text(prompt, images=()):
    """qwen()의 글 읽기 부분만 미리 해 두기. 서버가 결과를 기억해서(--cache-lru) 나중에 그릴 때 다시 안 읽어요."""
    g = qwen(prompt, 0, "x", images)
    keep = {k: g[k] for k in g if k in ("clip", "vae", "enc") or k.startswith("img")}
    keep["show"] = {"class_type": "PreviewAny", "inputs": {"source": ["enc", 0]}}
    return keep


def _free(what):
    req = urllib.request.Request(f"{COMFY}/free", data=json.dumps({what: True}).encode(), headers={"Content-Type": "application/json"})
    urllib.request.urlopen(req, timeout=60).read()


def unload():
    """모델을 그래픽 메모리에서 내려요 (기억해 둔 중간 결과는 그대로)."""
    _free("unload_models")


def forget():
    """서버가 기억해 둔 중간 결과와 모델을 모두 비워요 (다음 일을 할 때 모델을 다시 읽어요)."""
    _free("free_memory")


def cut_mask(image_name, prefix):
    """그림에서 가장 눈에 띄는 것(공룡)만 하얗게 칠한 그림 (BiRefNet)"""
    return {
        "img": {"class_type": "LoadImage", "inputs": {"image": image_name}},
        "m": {"class_type": "LoadBackgroundRemovalModel", "inputs": {"bg_removal_name": "birefnet.safetensors"}},
        "bg": {"class_type": "RemoveBackground", "inputs": {"bg_removal_model": ["m", 0], "image": ["img", 0]}},
        "im": {"class_type": "MaskToImage", "inputs": {"mask": ["bg", 0]}},
        "save": {"class_type": "SaveImage", "inputs": {"images": ["im", 0], "filename_prefix": prefix}},
    }


def upscale(image_name, prefix, model="RealESRGAN_x4plus.pth"):
    return {
        "img": {"class_type": "LoadImage", "inputs": {"image": image_name}},
        "m": {"class_type": "UpscaleModelLoader", "inputs": {"model_name": model}},
        "up": {"class_type": "ImageUpscaleWithModel", "inputs": {"upscale_model": ["m", 0], "image": ["img", 0]}},
        "save": {"class_type": "SaveImage", "inputs": {"images": ["up", 0], "filename_prefix": prefix}},
    }


# ---------- 3D ----------
def trellis(image_name, prefix, seed=42, faces=20000, tex=2048, resolution=1024, remesh=768,
            smooth=4, ao=True, normal=True, lo_faces=0, lo_tex=1024, sign="solid", hd_faces=0, hd_tex=2048):
    """그림 한 장 → TRELLIS.2 → 색·거칠기·노멀맵·그늘(AO)까지 있는 GLB

    lo_faces > 0 이면 멀리서 볼 가벼운 모델도 같이 만들어요 (<prefix>_lo, 색만).
    hd_faces > 0 이면 색을 옮겨 올 촘촘한 모델도 (<prefix>_hd): 면이 적은 모델에 바로 색을 구우면
    속벽의 어두운 색을 집어 와서 검은 얼룩이 생겨요 → recolor.transfer로 옮겨요.
    """
    g = {
        "img": {"class_type": "LoadImage", "inputs": {"image": image_name}},
        "bgm": {"class_type": "LoadBackgroundRemovalModel", "inputs": {"bg_removal_name": "birefnet.safetensors"}},
        "bg": {"class_type": "RemoveBackground", "inputs": {"bg_removal_model": ["bgm", 0], "image": ["img", 0]}},
        "crop": {"class_type": "ImageCropToMask", "inputs": {
            "images": ["img", 0], "masks": ["bg", 0], "width": 1024, "height": 1024, "pad_factor": 1.08,
            "grow_mask": -1, "background": "#000000"}},
        "cv": {"class_type": "CLIPVisionLoader", "inputs": {"clip_name": "dino_v3_L_naf_fp32.safetensors"}},
        "cond": {"class_type": "Trellis2Conditioning", "inputs": {"clip_vision_model": ["cv", 0], "image": ["crop", 0]}},
        "unet": {"class_type": "UNETLoader", "inputs": {"unet_name": "trellis_2_int8_convrot.safetensors", "weight_dtype": "default"}},
        "svae": {"class_type": "VAELoader", "inputs": {"vae_name": "trellis_2_shape_vae_bf16.safetensors"}},
        "tvae": {"class_type": "VAELoader", "inputs": {"vae_name": "trellis_2_texture_vae_bf16.safetensors"}},
        # 1) 큰 모양
        "o1": {"class_type": "CFGOverride", "inputs": {"model": ["unet", 0], "cfg": 1.0, "start_percent": 0.667, "end_percent": 1.0}},
        "r1": {"class_type": "RescaleCFG", "inputs": {"model": ["o1", 0], "multiplier": 0.7}},
        "s1": {"class_type": "ModelSamplingSD3", "inputs": {"model": ["r1", 0], "shift": 5.0}},
        "l1": {"class_type": "EmptyTrellis2LatentStructure", "inputs": {"batch_size": 1}},
        "k1": {"class_type": "KSampler", "inputs": {
            "model": ["s1", 0], "seed": seed, "steps": 12, "cfg": 7.5, "sampler_name": "euler", "scheduler": "normal",
            "positive": ["cond", 0], "negative": ["cond", 1], "latent_image": ["l1", 0], "denoise": 1.0}},
        "vox": {"class_type": "VaeDecodeStructureTrellis2", "inputs": {"samples": ["k1", 0], "vae": ["svae", 0], "resolution": "32"}},
        # 2) 자세한 모양 (512 → resolution)
        "st": {"class_type": "Trellis2ShapeStage", "inputs": {"positive": ["cond", 0], "negative": ["cond", 1], "voxel": ["vox", 0]}},
        "o2": {"class_type": "CFGOverride", "inputs": {"model": ["unet", 0], "cfg": 1.0, "start_percent": 0.769, "end_percent": 1.0}},
        "r2": {"class_type": "RescaleCFG", "inputs": {"model": ["o2", 0], "multiplier": 0.5}},
        "k2": {"class_type": "KSampler", "inputs": {
            "model": ["r2", 0], "seed": seed + 1, "steps": 20, "cfg": 7.5, "sampler_name": "euler", "scheduler": "normal",
            "positive": ["st", 0], "negative": ["st", 1], "latent_image": ["st", 2], "denoise": 1.0}},
        "up": {"class_type": "Trellis2UpsampleStage", "inputs": {
            "positive": ["st", 0], "negative": ["st", 1], "shape_latent": ["k2", 0], "vae": ["svae", 0], "target_resolution": resolution}},
        "k3": {"class_type": "KSampler", "inputs": {
            "model": ["r2", 0], "seed": seed + 1, "steps": 12, "cfg": 7.5, "sampler_name": "euler", "scheduler": "simple",
            "positive": ["up", 0], "negative": ["up", 1], "latent_image": ["up", 2], "denoise": 1.0}},
        "shape": {"class_type": "VaeDecodeShapeTrellis", "inputs": {"samples": ["k3", 0], "vae": ["svae", 0]}},
        # 3) 색과 질감
        "ts": {"class_type": "Trellis2TextureStage", "inputs": {"positive": ["up", 0], "negative": ["up", 1], "shape_latent": ["k3", 0]}},
        "k4": {"class_type": "KSampler", "inputs": {
            "model": ["unet", 0], "seed": seed + 2, "steps": 12, "cfg": 1.0, "sampler_name": "euler", "scheduler": "normal",
            "positive": ["ts", 0], "negative": ["ts", 1], "latent_image": ["ts", 2], "denoise": 1.0}},
        "color": {"class_type": "VaeDecodeTextureTrellis", "inputs": {"samples": ["k4", 0], "vae": ["tvae", 0], "shape_subdivides": ["shape", 1]}},
        # 4) 게임용으로 가볍게 + 텍스처 굽기
        "rm": {"class_type": "RemeshMesh", "inputs": {
            "mesh": ["shape", 0], "resolution": remesh, "sign_mode": sign, "sign_mode.fill": 20.0, "sign_mode.qef": False,
            "band": 1.0, "project_back": 0.0, "fix_poles": False, "smooth_iters": smooth, "drop_small_components": 0.01,
            "precluster_max_verts": 20000000}},
        "dm": {"class_type": "DecimateMesh", "inputs": {"mesh": ["rm", 0], "target_face_count": faces, "placement_mode": "midpoint"}},
        "sn": {"class_type": "MeshSmoothNormals", "inputs": {"mesh": ["dm", 0], "crease_angle": 180.0}},
        "uw": {"class_type": "UnwrapMesh", "inputs": {"mesh": ["sn", 0], "segmenter": "pec", "resolution": tex, "padding": 2, "weld_distance": 0.0002}},
        "bake": {"class_type": "BakeTextureFromVoxel", "inputs": {"mesh": ["uw", 0], "voxel_colors": ["color", 0], "texture_size": tex, "reference_mesh": ["shape", 0]}},
        "apply": {"class_type": "ApplyTextureToMesh", "inputs": {
            "mesh": ["uw", 0], "base_color": ["bake", 0], "metallic": ["bake", 1], "roughness": ["bake", 2]}},
        "save": {"class_type": "SaveGLB", "inputs": {"mesh": ["apply", 0], "filename_prefix": prefix}},
    }
    high = ["rm", 0]
    if normal:
        g["nm"] = {"class_type": "BakeNormalMapFromMesh", "inputs": {
            "low_poly": ["uw", 0], "high_poly": high, "resolution": tex, "cage_distance": 0.03, "ignore_backfaces": True}}
        g["apply"]["inputs"]["normal_map"] = ["nm", 0]
    if ao:
        g["ao"] = {"class_type": "BakeAmbientOcclusion", "inputs": {
            "low_poly": ["uw", 0], "high_poly": ["dm", 0], "resolution": tex // 2, "samples": 48, "max_distance": 0.25,
            "strength": 1.0, "bias": 0.01}}
        g["apply"]["inputs"]["occlusion"] = ["ao", 0]
    for k, tag, n, size in (("l", "_lo", lo_faces, lo_tex), ("h", "_hd", hd_faces, hd_tex)):
        if n:
            g[k + "dm"] = {"class_type": "DecimateMesh", "inputs": {"mesh": ["rm", 0], "target_face_count": n, "placement_mode": "midpoint"}}
            g[k + "sn"] = {"class_type": "MeshSmoothNormals", "inputs": {"mesh": [k + "dm", 0], "crease_angle": 180.0}}
            g[k + "uw"] = {"class_type": "UnwrapMesh", "inputs": {"mesh": [k + "sn", 0], "segmenter": "pec", "resolution": size, "padding": 2, "weld_distance": 0.0002}}
            g[k + "bake"] = {"class_type": "BakeTextureFromVoxel", "inputs": {"mesh": [k + "uw", 0], "voxel_colors": ["color", 0], "texture_size": size, "reference_mesh": ["shape", 0]}}
            g[k + "apply"] = {"class_type": "ApplyTextureToMesh", "inputs": {
                "mesh": [k + "uw", 0], "base_color": [k + "bake", 0], "metallic": [k + "bake", 1], "roughness": [k + "bake", 2]}}
            g[k + "save"] = {"class_type": "SaveGLB", "inputs": {"mesh": [k + "apply", 0], "filename_prefix": prefix + tag}}
    return g
