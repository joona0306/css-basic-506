# 2부 JavaScript 시작 프롬프트 (2026-12-09)

> 새 Claude Code 세션을 열고, 아래 **"복사할 프롬프트"** 상자 안의 글을 그대로 붙여 넣어 시작해요.

## 복사할 프롬프트

```text
대한민국 구석구석 클론코딩 2부 JavaScript를 시작하자.

[먼저 읽을 것]
- CLAUDE.md (튜터 규칙), docs/js-plan.md (2부 계획 J0~J7)
- docs/study-plan.md 전체 지도 (1부 상태), docs/refactor-plan.md (CSS 구조 원칙)
- .tutor/progress.json (미션 기록), notes/ 폴더 (내 정리 노트, 특히 12.13-part1-wrapup.md)

[1부 상태 — 2026-12-09]
- 화면(HTML·CSS)은 헤더 ~ 푸터까지 완성. 영역 11개의 위치·높이가 원본과 같음 (2026-12-09 전체 점검).
- 반응형은 React로 넘어갈 때 배울 거라 이번 2부에서는 하지 않아.
- CSS 구조: tokens.css(변수) → components.css(공통 부품) → style.css(영역별 위치)
- Swiper 9개(js/sw*.js)는 "옵션 값만" 있고 사용자 정의 함수·이벤트 코드는 하나도 없음.
- js/script.js: 안내 모달 닫기 (내가 1부 때 짠 것)

[JS 미션 후보 — 화면·CSS는 준비돼 있고 동작만 비어 있음. 내가 직접 짤 것]
- 여닫기 (열린 모양 CSS는 원본을 재서 준비됨 → 클래스만 붙였다 떼면 화면으로 확인 가능)
  · 언어 선택: .language-wrap 에 is-open
  · 헤더 여행·추천 메가 메뉴: li.depth1-travel / li.depth1-rec 에 is-open + .header 에 is-menu-open (아래 화면 어둡게)
  · AI ⓘ 말풍선: .wrap-layerpop 에 is-open (닫기 .close)
  · 푸터 실시간 상담: .talk-layer 에 is-open / 관광정보·유관기관 전체 창: .related-layer 에 is-open (닫기 .layer-close, 원본은 body 스크롤도 막음)
- 히어로 정지/재생: autoplay.stop()/start() + .hero-sec 에 is-paused (CSS 준비됨)
- 홍보 배너 1·2 정지/재생: 지금 style.display → is- 클래스로 바꾸기
- 모달: 지금 .close 클래스 → is- 클래스로 바꾸기
- AI 요약 · 여행 코스 점 개수: HTML에 loop용 복사본이 있어 점이 10개·12개 → 진짜 카드 수(5·6개)만
- 색다른 주제 · 축제 · 이벤트 숫자(1 / N): HTML 고정값 → Swiper 이벤트(init·slideChange, realIndex + 1)

[진행 방식 — 1부와 같아요]
- 한 번에 미션 하나, 짧게. 개념 이름 → 어디에 → 값 후보 순서로 힌트. "정답 보여 줘"라고 할 때만 코드.
- JS 코드는 내가 짜요. 내가 부탁하지 않으면 동작 코드를 대신 써 넣지 마.
- "다음"이라고 하면: 내 코드를 git diff + git status(새 파일은 cat)로 직접 읽고 → 라이브 서버에서 실제로 눌러 보며 동작 확인 → 피드백 → 진도 파일·계획 갱신 → 다음 미션.
- 대답하기 직전에 관련 파일을 다시 읽기. 기억으로 말하지 않기.
- 원본 동작은 반드시 원본 사이트(https://korean.visitkorea.or.kr/main/main.do)를 열어 확인하고 출처를 밝히기. 모르면 모른다고 하기.
- 브라우저는 이 컴퓨터 Chrome(deviceId 17666b06-d4b7-435b-93f8-7831f98af13b)을 쓰기. 다른 컴퓨터(c9ee2b70…)는 쓰지 않기.
- 라이브 서버: http://127.0.0.1:5500/index.html (꺼져 있으면 Go Live를 켜 달라고 말하기)
- 커밋·푸시는 내가 해요. 커밋 메시지만 내 스타일로 제안해 줘 (예: feat: 헤더 언어 선택 열고 닫기 / docs: …).
- 쉬운 한국어로, 전문 용어는 처음 나올 때 풀어서. MDN 한국어 문서 링크 함께.

[첫 할 일]
1. docs/js-plan.md의 J0(JS 연결, 콘솔)부터 시작하되, 내가 이미 Swiper·모달 JS를 써 봤으니 J0은 짧게 확인만 하고
   J1(언어 선택 목록 열고 닫기 — querySelector · 클릭 이벤트 · classList)로 넘어가 줘.
2. .tutor/progress.json에 2부 진도(unit J0부터) 기록을 시작해 줘.
3. 진행률 표시는 1부처럼 맨 위에 한 줄로.
```

## 참고: 1부에서 남겨 둔 것 (보류 목록)
| 항목 | 언제 |
| --- | --- |
| 7단계 반응형 (미디어 쿼리, clamp 등) | React로 넘어갈 때 (학생 결정 2026-12-09) |
| 가변 글꼴 굵기 차이 (원본 700 → 지금 600으로 모양만 맞춤) | 글꼴 연결 정리 때 |
| 히어로 전용 값 CSS 변수화, 하드코딩 점검 | 리팩토링 때 |
| `README.md` 09~12장 정리 | 원할 때 |
| 5·6단계 체크리스트 중 안 해 본 것 (`::before`, `:nth-child`, `@keyframes`, `prefers-reduced-motion`, 숨김 텍스트) | 2부 JS와 함께 |
