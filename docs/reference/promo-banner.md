# 홍보 배너 1 영역 참고 자료 (2026-11-30 원본 사이트 기준)

> 측정한 화면 너비: 1338px (창 폭 · 스크롤바 15px 빼면 1323px) · 측정 방법: Chrome Computed + 원본 `main.css` 작성값
> 출처 표시: **🟢 화면 측정** · **🟡 원본 CSS 작성값** · **⬜ 측정 필요**
> 원본은 `html` 글자 크기가 10px라서 `1rem = 10px`예요. 아래 표에는 px로 바꿔 적었어요.
> 홍보 배너 **2**(`.promo_banner`, 이벤트 아래)는 모양이 달라서 그 영역을 시작할 때 따로 적어요.

## 생김새

```
┌─────────────────────── 화면 전체 폭, 높이 160 (배경색은 배너마다 다름) ───────────────────────┐
│        ┌──────────────────────────── 1280 상자 ────────────────────────────┐           │
│        │[왼쪽 그림]          제목 (28px, 굵게, 가운데)          [오른쪽 그림]│           │
│        │ 1280의 24.5%        설명 (18px, 가운데)               1280의 24.5%│           │
│        │                                              [2 / 6][❚❚]         │           │
│        └───────────────────────────────────────────────────────────────────┘           │
└─────────────────────────────────────────────────────────────────────────────────────────┘
```

- 배너 6장이 자동으로 넘어가요(Swiper). 우리는 정지 화면용으로 **3장**만 만들어요.
- 슬라이드 배경색·제목색·설명색은 원본에서 **데이터로**(슬라이드에 `style="background: …"`) 들어가요 → `data/promo-banner.json`
- 원본 그림·문구는 쓰지 않아요. HTML에는 자리 표시 사진과 연습용 문구를 넣었어요.

## 원본 구조 (원본 클래스 이름 그대로)

```
div.promo_banner_full                 ← 영역 전체
└ div.swiper
  ├ div.swiper-wrapper
  │ └ div.swiper-slide (×6)           ← style="background: #색" (데이터)
  │   └ a                             ← 1280 상자, flex 가운데
  │     ├ span.img        > img       ← 왼쪽 그림
  │     ├ span.img.right  > img       ← 오른쪽 그림
  │     └ div.cont
  │       ├ strong                    ← 제목
  │       └ p                         ← 설명 (br로 두 줄인 것도 있음)
  └ div.page_btn                      ← 오른쪽 아래
    ├ div.swiper-pagination           ← "2 / 6" (숫자는 Swiper가 넣음)
    │ ├ span.swiper-pagination-current
    │ └ span.swiper-pagination-total
    └ div.rolling > button.icon_pg_play > span.stop / span.play (svg)
```

## 측정값

### 영역 · 배너 상자

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| 영역 `.promo_banner_full` | 위 바깥 여백 | 72px (`7.2rem`) | 🟢🟡 |
| 슬라이드 `.swiper-slide` | 높이 · 너비 | 160px · 화면 전체 폭 | 🟢 |
|  | 배경색 | 배너마다 다름 (데이터) | 🟢 |
| 링크 `a` | 너비 | 최대 1280px (`max-width: 128rem`), 가운데(`margin: 0 auto`) | 🟡🟢 |
|  | 높이 | 160px (`16rem`) | 🟡🟢 |
|  | position | relative (그림의 기준) | 🟡 |
|  | 배치 | flex, 가로·세로 가운데 | 🟡🟢 |
|  | 글자색 | #fff (배너마다 데이터로 바뀜) | 🟡 |

### 슬라이드별 색 (2026-11-30 원본 측정 · 지금 원본은 4장)

> 원본은 슬라이드에 `style="background: …"`, 제목·설명에 `style="color: …"`로 들어가요. `data/promo-banner.json`(11-18 기준)과 **배너가 달라졌어요.**

| 순서 | 제목 | 배경 | 제목 색 | 설명 색 | 출처 |
| --- | --- | --- | --- | --- | --- |
| 1 | 여행상품 최대 30% 할인 | `#F7F4EF` | `#FF3109` | `#000000` | 🟢 |
| 2 | 방한 외국인 관광객 2,000만 명 | `#1A1519` | `#FFFFFF` | `#FFFFFF` | 🟢 |
| 3 | 명소발굴 100x100 겨울편 | `#4AADFF` | `#FFFFFF` | `#FFFFFF` | 🟢 |
| 4 | 국내여행, 반값으로 | `#FFC53D` | `#000000` | `#000000` | 🟢 |

### 왼쪽 · 오른쪽 그림

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| 그림 칸 `.img` | position | absolute, 왼쪽 0 · 위 0 | 🟡🟢 |
|  | 크기 | 최대 너비 **24.5%** (1280 × 24.5% = 313.6px), 높이 100% | 🟡🟢 (Computed 313.594px) |
|  | display | inline-block | 🟡 |
| 오른쪽 그림 `.img.right` | 위치 | 오른쪽 0 · 위 0 · 왼쪽 auto | 🟡🟢 |
| 그림 `img` | 크기 · 맞춤 | 100% × 100%, `object-fit: cover` | 🟡🟢 |

### 가운데 글

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| 글 묶음 `.cont` | 안쪽 여백 | 좌우 **30%** (위아래 0) | 🟡 |
|  | 정렬 | 가운데 (`text-align: center`) | 🟡🟢 |
| 제목 `strong` | 글자 | 28px · 굵기 800 · 줄 간격 **`120%`** (33.6px) · 자간 **`-0.02em`** (-0.56px) | 🟡🟢 |
|  | display | block | 🟡 |
| 설명 `p` | 글자 | 18px · 굵기 700 · 줄 간격 **`120%`** (21.6px) · 자간 **`-0.02em`** (-0.36px) | 🟡🟢 |
|  | 위 바깥 여백 | 8px (`0.8rem`) | 🟡🟢 |

### 페이지 표시 · 일시정지

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| 묶음 `.page_btn` | 위치 | absolute, 아래 0, 너비 1280px, 가운데(`left: 50%` + `translateX(-50%)`), z-index 5 | 🟡🟢 |
|  | 배치 | flex, 오른쪽 끝(`justify-content: flex-end`), gap 2px | 🟡🟢 |
| 숫자 `.swiper-pagination` | 높이 · 줄 간격 | 24px · 24px | 🟡🟢 |
|  | 안쪽 여백 | 좌우 8px | 🟡 |
|  | 배경 | `rgba(0, 0, 0, .5)` | 🟡 |
|  | 글자 | 12px · 굵기 700 · 색 #D6D6E2 (원본 `--global-gray-30`), gap 3px | 🟡🟢 |
|  | display · position | **flex** · static (2026-12-01 측정, 1920px: 너비 39.3px) | 🟢 |
| 지금 번호 `-current` | 색 | #fff | 🟢 |
| 일시정지 `.rolling` | 높이 · 배경 | 24px · `rgba(0, 0, 0, .5)` | 🟡 |
|  | 안쪽 여백 · 배치 | 좌우 8px · flex | 🟡 |
| 아이콘 칸 `.icon_pg_play span` | 크기 | 12 × 12 | 🟡 |
| 아이콘 svg | 채움 색 | #fff | 🟡 |
| 재생 아이콘 `.play` | 평소 | 숨김 (`display: none`) | 🟡 |

## 반복되는 값 → 토큰 후보

| 값 | 쓰인 곳 | 토큰 이름 (tokens.css) |
| --- | --- | --- |
| 1280px | 배너 상자, 버튼 묶음 | `--layout-max` (있음) |
| -0.02em | 제목, 설명 | `--ls-base` (있음) |
| 120% | 제목, 설명 줄 간격 | `--lh-tight` (1.2, 있음) |
| 72px | 영역 위 여백 | 빠른 메뉴 아래 여백(`padding-bottom: 72px`)과 같은 값 — 토큰 후보 |
| `rgba(0, 0, 0, .5)` | 페이지 표시·일시정지 배경 | 새 값 (히어로와 비교 필요) |

## 움직임 (JavaScript 단계에서 사용)

- 자동으로: 배너가 몇 초마다 다음 장으로 넘어가요(Swiper 자동 재생). 끝에서 처음으로 이어져요(loop).
- 클릭하면: 일시정지 버튼 → 자동 넘김 멈춤, 영역에 `active` 클래스가 붙어 멈춤 아이콘 대신 재생 아이콘이 보여요(우리는 `is-` 클래스로).
- 데이터: 배너 6장의 링크·배경색·제목·설명·글자색이 데이터(`data/promo-banner.json`)로 들어가요.
- Swiper 옵션으로 보이는 것: 자동 재생, loop, 숫자 페이지 표시(fraction). 배너가 1장뿐이면 `.swiper.lock`이 되어 페이지 표시를 숨겨요.

## 이 영역에서 배우는 CSS

| 개념 | 어디에 쓰나 | 📖 MDN |
| --- | --- | --- |
| % 값의 기준 (max-width 24.5%, padding 30%) | 그림 칸, 글 묶음 | [max-width](https://developer.mozilla.org/ko/docs/Web/CSS/max-width) · [padding](https://developer.mozilla.org/ko/docs/Web/CSS/padding) |
| position 복습 (absolute 왼쪽·오른쪽 끝) | 그림 칸 | [position](https://developer.mozilla.org/ko/docs/Web/CSS/position) |
| flex 가운데 정렬 | 링크 상자 | [justify-content](https://developer.mozilla.org/ko/docs/Web/CSS/justify-content) |
| `object-fit: cover` | 그림 | [object-fit](https://developer.mozilla.org/ko/docs/Web/CSS/object-fit) |

---

# 홍보 배너 2 영역 참고 자료 (2026-12-08 원본 사이트 기준)

> 측정한 화면 너비: 1920px · 측정 방법: Chrome Computed + 원본 `main.css` 작성값
> 위치(x, y)는 영역 `.promo_banner` 왼쪽 위 기준이에요. 출처: **🟢 화면 측정** · **🟡 원본 CSS 작성값**

## 생김새

```
            ┌──────────────────── 1280 상자, 모서리 6 (배경색은 배너마다 다름) ────────────────────┐
  높이 160  │      제목 (24px, 800, 왼쪽)                         [그림 314 × 160]               │
            │ ←200→ 설명 (18px)                                                 ←200→            │
            └──────────────────────────────────────────────────────────────────────────────────┘
                                    ↓ 24
                              ●●▬●●●●  (❚❚)          ← 가운데: 점 + 정지 버튼
```

- 배너 1(화면 전체 폭)과 달리 **1280 상자 안**에 있고 **모서리가 둥글어요**. 페이지 표시도 숫자가 아니라 **점**이에요.

## 원본 구조 (원본 클래스 이름 그대로)

```
div.promo_banner                      ← 영역 (최대 1280, 가운데)
└ div.swiper
  ├ div.swiper-wrapper
  │ └ div.swiper-slide (×7)          ← 너비 1280 (Swiper)
  │   └ a.full                        ← style="background:#색" (데이터)
  │     ├ span.img > img              ← 오른쪽 그림 314 × 160
  │     └ div.cont
  │       ├ strong.tit                ← 제목 (style="color:#색")
  │       └ p                         ← 설명 (style="color:#색")
  └ div.page_btn                      ← 가운데
    ├ div.swiper-pagination           ← 점 (Swiper bullets가 만듦)
    └ div.rolling > button.icon_pg_play > span.stop / span.play > span > svg
```

내 HTML 클래스 (2026-12-08, 학생 요청으로 Claude 작성): `promo-banner-box` · `sw-promo-banner-box` · `a`(style로 배경색) · `banner-img`(배너 1과 같은 이름) · `cont` · `page-btn` · `rolling` · `icon-pg-play` > `stop` / `play` (배너 1과 같은 구조)

## 측정값

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| 영역 `.promo_banner` | 크기 · 위치 | 최대 너비 1280px(`128rem`), 가운데, 위 바깥 72px (이벤트 아래 72) | 🟡🟢 |
|  | 높이 | 213px (내용으로 정해짐: 160 + 24 + 29) | 🟢 |
| 슬라이드 | 너비 · 높이 | 1280 (Swiper `slidesPerView: 1`) · 160 | 🟢 |
| 배너 `a.full` | 크기 · 모양 | flex, 높이 160px(`16rem`), relative, 모서리 6px(`.6rem`), 넘침 숨김(Swiper 슬라이드) | 🟡🟢 |
|  | 색 | 배경 · 글자색은 배너마다 데이터 (아래 표) | 🟢 |
| 그림 칸 `.img` | 위치 · 크기 | absolute, **오른쪽 200px**(`20rem`) · 위 0, 314 × 160 (`31.4rem` × `16rem`) | 🟡🟢 |
| 그림 `img` | 크기 | 너비 100%, 높이 160 (`object-fit: cover`) | 🟡🟢 |
| 글 묶음 `.cont` | 위치 | absolute, **왼쪽 200px · 오른쪽 604px**(`60.4rem`) → 너비 476, 위 50% + `translateY(-50%)` (세로 가운데) | 🟡🟢 |
| 제목 `.tit` | 글자 | block, 24px · 800 · 줄 간격 28.8px(`120%`) · 자간 -0.48px(`-0.02em`) | 🟡🟢 |
| 설명 `p` | 글자 · 여백 | 위 바깥 9px(`.9rem`), 18px · 400 · 줄 간격 23.4px(`130%`) · 자간 -0.36px(`-0.02em`) | 🟡🟢 |
| `.page_btn` | 배치 | flex, 가로·세로 가운데, gap 16px(`1.6rem`), 위 바깥 24px(`2.4rem`), 아래 안쪽 1px → 높이 29 | 🟡🟢 |
| `.swiper-pagination` | 배치 | static, 너비 auto, flex, 점 사이 8px | 🟡🟢 |
| 점 | 모양 | 8 × 8, `#8E8E8E`, 원형, 투명도 1, 바깥 여백 0 | 🟢 |
| 지금 점 (active) | 모양 | **16 × 8**, `#3D3D43`, 모서리 50px | 🟢 |
| `.rolling` | 크기 | 높이 28px(`2.8rem`) | 🟡🟢 |
| 정지 버튼 `.stop` | 모양 | flex 가운데, **28 × 28 흰 원**(배경 #fff, 모서리 100%), 테두리·그림자 없음 | 🟢 |
| 아이콘 `span > span` | 크기 | 16 × 16 (`1.6rem`), svg 16 × 16 · 채움 `#3D3D43` | 🟡🟢 |
| 재생 `.play` | 보이기 | 처음엔 `display: none` (정지 상태에서 보임) | 🟡🟢 |

> 점 모양(8 × 8, 활성 16 × 8, `#8E8E8E` / `#3D3D43`)은 **여행 코스 점과 같아요** → 부품 후보.

### 배너별 색 (2026-12-08 원본, 7장)

| # | 배경 | 글자색 | 제목 |
| --- | --- | --- | --- |
| 1 | `#ED6628` | `#FFFFFF` | 대한민국 관광사진전 시선너머 |
| 2 | `#B4F0F6` | `#3D3D3D` | 배지 모으고 선물 받자💝 |
| 3 | `#784632` | `#FFFFFF` | 올해 최고의 K-관광마켓은 어디인가요? |
| 4 | `#B3F2B3` | `#3D3D3D` | 대한민국 구석구석 Wallpaper |
| 5 | `#8FDAFF` | `#3D3D3D` | 나를 위한 국내 여행지 추천! AI 콕콕 |
| 6 | `#F1E2FF` | `#3D3D3D` | 여행을 PLAY 하다 |
| 7 | `#1F70EA` | `#FFFFFF` | 디지털 관광주민증 |

## 움직임 (JavaScript 단계에서 사용)

- 원본 Swiper 옵션 (2026-12-08 측정, `swiper.params`): `slidesPerView: 1`, **`spaceBetween: 12`**, `loop: true`, `speed: 300`, **자동 재생 3초**(`delay: 3000`), `pagination type: "bullets"`
- 정지 버튼을 누르면 자동 넘김이 멈추고, 영역에 `active`가 붙어 재생 아이콘이 보여요(우리는 `is-` 클래스로). 배너 1의 `js/swPromoBanner.js`와 같은 방식이에요.
- 점 하나하나에 숨김 글자(`span.blind` "1번째 슬라이드 보기")가 있어요 → 원본은 점을 직접 그리는 함수를 써요(JS 단계).
