# 공룡 섬 만들기 (모두 내 컴퓨터에서)

ComfyUI(v0.44, `D:\sd\ComfyUI_v044`)를 포트 **8189**로 켜고, 아래 도구를 **백과사전 폴더에서** 실행해요. 중간 파일은 `park/assets_src/`(깃에 안 올림)에 쌓여요.

```
D:\sd\ComfyUI_v044\ComfyUI_windows_portable\python_embeded\python.exe -s ComfyUI/main.py --port 8189 --cache-lru 600 --reserve-vram 1.5 --disable-pinned-memory
```

> 그림 도구는 한 번에 하나씩만 돌리세요. 두 개를 같이 돌리면 서로의 모델을 내렸다 올리느라 훨씬 느려져요.
>
> `--cache-lru`를 크게(예전에는 3000) 하지 마세요. 3D를 수십 개 만들면 서버가 결과를 100GB 넘게 쌓아 컴퓨터가 멈출 수 있어요. 도구들은 남은 램이 4GB보다 적어지면 서버의 기억을 저절로 비워요 (`comfy_client.py`의 `ease`).

## 1. 공룡 (52종)

종 목록과 몸 종류, 자세 설명은 `species3d.py`에 있어요.

```
python park/tools/dino3d_jobs.py iso            # 백과사전 그림에서 공룡만 떼어 내 3D용 자세로 (Qwen-Image-2.1)
python park/tools/dino3d_jobs.py sheet          # 모아 보기 → pick tyrannosaurus=2 처럼 고르기
python park/tools/dino3d_jobs.py mesh           # 3D 모양과 색 (TRELLIS.2, 한 종에 1분쯤)
python park/tools/rig.py                        # 뼈대를 저절로 넣고 게임 파일로 → models/dino/
```

- `rig.py --dry`는 뼈대 확인 그림만 만들어요 (`assets_src/dino3d/debug/<id>.png`). `--jobs 3`은 세 마리씩 한꺼번에.
- **옆모습 그림만으로는 3D가 헷갈리는 종**이 있어요 (볏이 둘로 갈라지거나 다리가 넷이 돼요). `species3d.py`의 `ANGLED`에 설명을 쓰고 `iso <id> --angled` → `pick` → `mesh <id> --redo`로 비스듬한 앞모습에서 다시 만들어요. 다리 수가 틀리면 `rig.py`가 "다리 2개를 찾지 못했어요" 하고 알려 줘요.
- 옆으로 휜 목과 꼬리는 `rig.py`가 곧게 펴 줘요 (`straighten`). 결과에 나오는 "휜 몸 25°"가 편 각도예요.
- `mesh --front`는 3D 만들기 줄의 맨 앞에 세워요.
- 가벼운 모델에서 목이나 머리가 사라진 종은 `rig.py`가 알아채고(`recolor.py`의 `lost`) 고운 모델에서 다시 줄여 만들어요(`thin`).
- 색은 `rig.py`가 원래 사진의 밝기와 색조에 맞추고(`like_photo`), 가벼운 모델에는 고운 모델의 색을 옮겨 입혀요(`recolor.py`).
- 그림 가장자리에서 잘린 꼬리 끝은 `mesh`가 `tail_fix.py`로 저절로 이어 그려요.
- `python park/tools/skin.py`: 가까이에서 보이는 살갗 무늬(비늘·깃털·주름) → `models/world/skin_*.webp`. 어느 공룡이 깃털인지는 `js/skin.js`에 있어요.
- 한 종에 파일 다섯 개: 고운 모델 `<id>.glb` `.webp`(색) `_n.webp`(울퉁불퉁), 멀리서/옛 기기에서 쓰는 `_lo.glb` `_lo.webp`
- 새 공룡을 넣으려면: `species3d.py`에 한 줄 → 위 네 단계 → `js/dinodata.js`의 구역에 마릿수 → `npm run build` → `sw.js` 버전 올리기

## 2. 섬

```
python park/tools/terrain.py                    # 높이, 땅 재질, 그늘, 나무 자리, 지도 → models/world/ (1~2분)
python park/tools/terrain.py --preview          # 확인 그림만
python park/tools/nature.py make                # 땅·나뭇잎·하늘·나무판 사진 (Krea 2)
python park/tools/nature.py pack                # 이음새 없는 무늬(땅·나무판·나무껍질)와 투명한 잎으로 → models/world/
```

- 넓은잎나무·은행나무·덤불은 가지 사진 한 장을 작게 여러 번 붙여 큰 가지로 만들어요 (`nature.py`의 `SPRAY`). 한 장을 그대로 쓰면 잎이 사람만 해져요.

구역·길·강·꾸미는 것(통나무집, 전망탑, 공룡 뼈, 둥지…)의 자리는 `terrain.py` 위쪽 표에서 바꿔요.

## 3. 바위, 꾸미는 것, 탈것

```
python park/tools/props3d.py pic                # 사진 (Krea 2)
python park/tools/props3d.py sheet              # 모아 보기 → pick jeep=2 처럼 고르기
python park/tools/props3d.py mesh               # 3D (TRELLIS.2)
python park/tools/props3d.py pack               # 게임 파일로 (차는 바퀴를 저절로 떼어 내요)
python park/tools/props3d.py carpic             # 차 고르기 화면 그림
```

- 바위와 꾸미는 것은 면이 아주 많은 모델(`<이름>_hd.glb`)도 함께 만들어서, 거기서 색을 옮겨 와요. 가벼운 모델에 바로 색을 구우면 검은 얼룩이 생겨요.
- 꾸미는 것의 앞면이 길을 안 보면 `TURN`(돌리는 각도), 천처럼 얇아서 구멍이 나면 `FROM_HD`, 땅에 묻을 깊이는 `SINK`에 적어요. 부딪히는 자리와 안내판 글은 `js/props.js`의 `HITS`와 `NOTES`에 있어요.
- 차가 거꾸로 서 있으면 `props3d.py`의 `FLIP`, 유리가 뿌옇게 막혔으면 `CLEAR`(유리 높이), 바퀴 폭이 이상하면 `TIRE`를 고쳐요.

## 쓰는 모델

- **Krea 2 Turbo** (글 → 그림): `krea2_turbo_fp8_scaled` + `qwen3vl_4b_fp8_scaled` + `qwen_image_vae`
- **Qwen-Image-2.1 Turbo** (그림 고치기): `qwen_image_2.1_turbo_bf16` + `qwen3vl_8b_int8_convrot` + `qwen_image_2.1_vae_bf16`
- **TRELLIS.2** (그림 → 3D), **BiRefNet** (배경 떼기), **RealESRGAN** (선명하게)
- 라이선스: Krea 2는 Krea 2 Community License, Qwen-Image-2.1은 Qwen Research License (개인·연구용)

## 예전 방법

`comfy2.py` `hy3d.py` `paint.py` `render.py` `flux_views.py` `sdxl_views.py` `tile4.py`는 만화풍 모델을 만들던 도구예요. 지금 게임에서는 쓰지 않아요.
