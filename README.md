# 🦖 공룡 백과사전

사진 같은 그림과 짧은 설명, 음성 읽어주기로 만나는 어린이용 공룡 백과사전입니다.

- **공룡 200종** (익룡·바다 파충류 포함, 우리나라 공룡 4종 포함): 이름 뜻, 시대, 먹이, 크기, 몸무게, 발견 장소
- 보는 방법 네 가지
  - 🖼️ **사진**: 무리(티라노 가족, 뿔 공룡, 목 긴 공룡…)·시대·먹이·대륙으로 골라 보기
  - 🗺️ **세계 지도**: 어디서 발견됐는지 지도에서 보기
  - ⏳ **시대 여행**: 트라이아스기 → 쥐라기 → 백악기 순서로 따라가기
  - 📏 **크기 비교**: 어린이, 고양이, 자동차, 코끼리, 버스와 나란히 세워 보기
- 🔄 **3D로 돌려 보기**: 테마파크에 사는 52종은 손가락으로 돌려 보고, 걷고 뛰고 먹는 모습도 봐요
- 🔊 읽어주기: 브라우저 음성 합성(Web Speech API)으로 한국어로 읽어줘요. 속도 조절 가능
- ▶ 계속 넘기며 읽기: 다 읽으면 다음 공룡으로 넘어가서 계속 읽어줘요
- 🔍 찾기: 이름의 일부, 초성(ㅌㄹㄴ), 나라 이름(한국, 몽골), 무리 이름으로 찾아요. 🎲 아무거나, ⭐ 오늘의 공룡
- 🚙 **공룡 테마파크** (`park/`): 차를 타고 넓은 섬에서 살아 있는 듯한 공룡 52종을 찾아다니는 3D 게임. 자세한 내용은 [park/README.md](park/README.md)
- 사진처럼 보이지만 모두 AI(Qwen-Image-2.1, Krea 2)로 만든 상상도입니다

## 아이패드에 앱처럼 설치하기

1. 사파리에서 https://kjhbest.github.io/dino-encyclopedia/ 를 엽니다.
2. 위쪽 **공유 버튼(□↑)** → **홈 화면에 추가**를 누릅니다.
3. 홈 화면의 🦖 "공룡 백과" 아이콘으로 열면 주소창 없이 앱처럼 열려요.

한 번 열면 글과 작은 그림이 바로 저장되고, 잠시 뒤 큰 사진도 차례로 저장돼요(모두 받으려면 와이파이에서 몇 분 열어 두세요). 그다음에는 인터넷 없이도 볼 수 있어요.
아이에게 사파리를 막아 두었다면, 설정 → 스크린 타임 → 콘텐츠 및 개인정보 보호 제한 → (콘텐츠 제한) → 웹 콘텐츠 →
**"허용된 웹 사이트만"**에 `https://kjhbest.github.io/dino-encyclopedia/` 를 추가하는 방법도 있어요.

## 열어보기

`index.html`을 브라우저로 열거나, 로컬 서버로 실행하세요.

```
python -m http.server 8765
```

## 공룡 추가하기

그림은 내 컴퓨터의 ComfyUI(포트 8189)로 만들어요. 켜는 방법은 [park/tools/README_pipeline.md](park/tools/README_pipeline.md)에 있어요.

1. `data.js`에 항목을 추가합니다 (`id`가 그림 파일 이름).
2. `tools/photo_scenes.py`의 `JOBS`에 `"id": ("닮은 공룡 id", "생김새 영어 설명", "배경 영어 설명")`을 추가합니다.
3. 차례로 실행합니다.

```
python tools/photos.py species <id>            # 닮은 공룡 그림을 새 공룡으로
python tools/photos.py sheet species <id>      # 모아 보고 고르기: pick species <id>=2
python tools/photos.py cut <id>                # 공룡만 오려 내기
python tools/photos.py make <id>               # 새 장소에서 찍은 사진 후보
python tools/photos.py sheet cand <id>         # 모아 보고 고르기: pick cand <id>=2
python tools/photos.py finish <id>             # images/에 넣기 (1600px + 480px)
python tools/photos.py cutouts                 # 크기 비교용 투명 그림 + 사진 속 공룡 자리 (images/cut/cuts.js)
```

4. 그림이나 글을 바꾸면 `sw.js`의 `VERSION`과 `index.html`, `style.css`의 `?v=` 숫자를 하나 올려 주세요. (숫자가 모두 같아야 해요) 그래야 이미 설치한 기기도 새 내용을 받아요.

세계 지도는 `tools/world_map.py`로 만들었어요 (대륙 모양은 그 파일 안에 있어요).

GitHub Pages로 배포하면 인터넷만 되면 어디서든 접속할 수 있어요.
