# 여행 소식 영역 참고 자료 (2026-12-08 원본 사이트 기준)

> 측정한 화면 너비: 1920px · 측정 방법: Chrome Computed + 원본 `main.css` 작성값
> 출처 표시: **🟢 화면 측정** · **🟡 원본 CSS 작성값** · **⬜ 측정 필요**
> 원본은 `html` 글자 크기가 10px라서 `1rem = 10px`예요. 아래 표에는 px로 바꿔 적었어요.
> 위치(x, y)는 영역 `.travel_news` 왼쪽 위 기준이에요.

## 생김새

```
(홍보 배너 2 바로 아래 — 위 선·위 바깥 여백 없음)
   ↓ 72 (위 안쪽 여백)
여행소식                                                          더보기 ›
   ↓ 32
┌──────────────[📌]┐ ┌────────────────┐ ┌────────────────┐   ← 3칸 같은 너비 (410.7), 사이 24
│ [공지사항]        │ │ [한국관광공사]   │ │ [제주관광공사]   │      회색 상자 #F8F8F8, 높이 255
│                   │ │                 │ │                 │      마우스 올리면 모서리 20 + 배경 #EEF2F7
│ 제목 두 줄까지…   │ │ 제목 …          │ │ 제목 …          │   ← 아래쪽에 붙음
│ ───────────────── │ │ ─────────────── │ │ ─────────────── │
│ 2026. 12. 7.      │ │ 2026. 12. 1.    │ │ 2026. 12. 4.    │
└───────────────────┘ └─────────────────┘ └─────────────────┘
```

- **슬라이드가 아니라 목록(`ul`)**이에요. Swiper를 쓰지 않아요.
- 원본은 `.promo_banner + div { border: 0; margin: 0 auto; }` 규칙 때문에 홍보 배너 2 **바로 다음 영역은 위 선과 위 바깥 여백이 없어요**(🟡🟢). 그래서 축제·이벤트와 달리 선이 안 보여요.

## 원본 구조 (원본 클래스 이름 그대로)

```
div.travel_news                       ← 영역 (최대 1280, relative)
├ h3 "여행소식"                       ← strong 없음, 전체 800
├ ul                                  ← flex 3칸
│ └ li (×3)                           ← relative (핀의 기준)
│   ├ a                               ← 회색 상자
│   │ ├ em  style="background-color: #색"   ← 이름표 (데이터)
│   │ ├ strong                        ← 제목 (2줄 말줄임)
│   │ └ span                          ← 날짜 (위 선)
│   └ span.icon_pin_md > svg          ← 핀 (첫 소식에만)
└ a.more_view "더보기" > span.icon_pg_chevron_md.rt > svg   ← 오른쪽 위 (absolute)
```

내 HTML 클래스 (2026-12-08, 학생 요청으로 Claude 작성): `travel-news` · `news-list` · `news-label`(이름표) · `news-date`(날짜) · `icon-pin-md`(핀) · `more-view`(부품, 축제·이벤트와 같음)

## 측정값

### 영역 · 제목 · 더보기

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| 영역 `.travel_news` | 크기 · 위치 | 최대 너비 1280px(`128rem`), 가운데, relative | 🟡🟢 |
|  | 여백 | 위 안쪽 72px(`7.2rem`) · **위 바깥 0 · 위 선 없음** (홍보 배너 2 다음이라서) | 🟡🟢 |
|  | 높이 | 392.8px (내용으로 정해짐: 72 + 33.8 + 287) | 🟢 |
| 제목 `h3` | 글자 | 26px · 800 · 줄 간격 `130%`(33.8px) · 자간 `-0.02em` · `#29292C` (`strong` 없음), 아래 여백 없음 | 🟢 |
| 더보기 `.more_view` | 위치 | absolute, 오른쪽 0 · 위 77px → x 1209.3 (모양은 축제 더보기와 같음) | 🟡🟢 |

### 목록 · 소식 상자

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| `ul` | 배치 | flex, gap 24px(`2.4rem`), 위 안쪽 32px(`3.2rem`) | 🟡🟢 |
| `li` | 크기 · 위치 | `flex: 1` (3칸 같은 너비 → 410.7), relative | 🟡🟢 |
| 상자 `a` | 배치 · 크기 | block, 높이 255px(`25.5rem`), 안쪽 여백 위아래 48 · 좌우 32 (`4.8rem 3.2rem`), `align-content: flex-end` (내용을 **아래쪽**에) | 🟡🟢 |
|  | 모양 | 배경 `#F8F8F8`, 모서리 0, 넘침 숨김, `transition: all .3s ease` | 🟡🟢 |
|  | 마우스 올림 | 모서리 **20px**(`2rem`), 배경 `#EEF2F7` | 🟡 |
| 이름표 `em` | 위치 | absolute, 위 48 · 왼쪽 32 (`li` 기준) → x 32, y 185.8 | 🟡🟢 |
|  | 모양 | `inline-flex`, 높이 24px, 좌우 안쪽 6px, 모서리 3px, 배경 `#D0E0F5` (원본은 style 속성 데이터) | 🟡🟢 |
|  | 글자 | 14px · 600 · 줄 간격 24px · 자간 `normal` · `#29292C` | 🟡🟢 |
| 제목 `strong` | 글자 | 20px · 600 · 줄 간격 30px · 자간 `-0.02em` · `#29292C` · `word-break: keep-all` | 🟡🟢 |
|  | 넘침 | **2줄 말줄임**, 높이 60px (`-webkit-line-clamp: 2`) → y 217.8 | 🟡🟢 |
| 날짜 `a span` | 여백 · 선 | 위 바깥 24px · 위 안쪽 26px, 위 선 1px `#E0E0EA` | 🟡🟢 |
|  | 글자 | block, 16px · 줄 간격 1 · 자간 `-0.02em` · `#58585F` → y 301.8 | 🟡🟢 |
| 핀 `.icon_pin_md` | 위치 · 크기 | absolute, 오른쪽 20 · 위 20 (`li` 기준), 20 × 20, flex | 🟡🟢 |
|  | 선 | `#71717C` (CSS), 굵기 1.2px (🟢 화면) | 🟡🟢 |

## 반복되는 값 → 토큰 후보

| 값 | 쓰인 곳 | 토큰 이름 (tokens.css) |
| --- | --- | --- |
| 72px | 영역 위 안쪽 여백 | `--space-section` (있음) |
| 26px · 130% · -0.02em · 800 | 섹션 제목 | `--fs-section`, `--lh-title`, `--ls-base`, `--fw-extrabold` (있음) |
| `#58585F` · `#71717C` | 날짜 · 핀 선 | `--color-gray-70`, `--color-gray-60` (있음) |
| `#E0E0EA` | 날짜 위 선 | 원본 `--global-gray-20` (2026-12-08 확인) → `--color-gray-20` 토큰 후보 |
| 더보기 | 축제 · 이벤트 · 여행 소식 | 부품 `.more-view` (있음) |
| 2줄 말줄임 | 색다른 주제 · 여행 코스 · 여행 소식 | 부품 후보 |

## 움직임 (JavaScript 단계에서 사용)

- 슬라이드 없음. 마우스를 올리면 상자 모서리·배경이 0.3초 동안 바뀌어요(`transition`).
- 소식 내용(이름표·제목·날짜·핀)은 원본에서 바뀌어요 → JS 단계에서 데이터로 그리기 후보.

## 이 영역에서 배우는 CSS

| 개념 | 어디에 쓰나 | 📖 MDN |
| --- | --- | --- |
| `flex: 1` (같은 너비 나누기) | 소식 3칸 | [flex](https://developer.mozilla.org/ko/docs/Web/CSS/flex) |
| `align-content: flex-end` | 내용을 상자 아래쪽에 | [align-content](https://developer.mozilla.org/ko/docs/Web/CSS/align-content) |
| `transition` | 마우스 올림 모서리·배경 변화 | [transition](https://developer.mozilla.org/ko/docs/Web/CSS/transition) |
| 인접 형제 결합자 `+` | 배너 다음 영역만 선·여백 없애기 | [인접 형제 결합자](https://developer.mozilla.org/ko/docs/Web/CSS/Next-sibling_combinator) |
