# 푸터 참고 자료 (2026-12-09 원본 사이트 기준)

> 측정한 화면 너비: 1920px · 측정 방법: Chrome Computed + 원본 CSS 작성값
> 출처 표시: **🟢 화면 측정** · **🟡 원본 CSS 작성값**
> 위치(x, y)는 푸터(`#footer`) 왼쪽 위 기준이에요. 1280 상자는 x 313에서 시작해요.
> 학생 요청으로 Claude가 측정 · HTML · CSS까지 작성했어요 (2부 JavaScript로 넘어가기 전 마무리).

## 생김새

```
(여행 소식 아래 80) ───────────────── 위 선 1px #E4E4E4, 푸터 전체 배경 #F0F0F0 ─────────────────
흰 줄 56: │ 관광안내 1330  지역번호 +120 │ 관광정보 수정/신규요청 ✎ │ 관광정보 + │ 유관기관 + │   ← 320 × 4칸, 세로 선
─────────────────────────────────────── 위 선 ───────────────────────────────────────────────────
  [한국관광공사 로고 150 × 51]
   ↓ 40
  (26464) 강원특별자치도 원주시 세계로 10                                이용 가이드 ›
  대표전화 033-738-3000 …                                                찾아오시는 길 ›
  사업자등록번호 …                                                        (●)(●)(●)(●)(●)(●)  ← SNS 42 원
  통신판매업신고 …
   ↓ 40 ───────────────────────────────────────────────────────── 위 선
  개인정보처리방침(파랑) 이용약관 … (2줄, 너비 936)                      [TourAPI] [WA] [문체부]
   ↓ 24
  © 한국관광공사
```

## 원본 구조 → 내 HTML 클래스

| 원본 | 내 HTML |
| --- | --- |
| `div#footer > footer` | `footer.footer` (원본은 바깥 div가 배경·선·여백을 가짐) |
| `.footer_related > ul.inner > li.group > a.link / button.link` | `.footer-related > ul.related-list > li.related-item > .related-link` |
| `a.link.tourinfo > div × 2` | `a.related-link.tour-call > span × 2` |
| `.layer-talk-menu` (실시간 상담, 숨김) | `.talk-layer` (숨김) |
| 관광정보 · 유관기관 목록 레이어 (숨김) | `.related-layer` (숨김) |
| `.icon_pg_plus_md` | `.related-icon` (그림 파일 `guide_plus24.svg`) |
| `.footer_wrap > .inner > .footer_top > a.logo` | `.footer-wrap > .footer-inner > .footer-top > a.footer-logo` |
| `.footer_info > .item.addr` · `.item.link-area` | `.footer-info > .footer-addr` · `.footer-links` |
| `a.directions` · `ul.sns-link-wrap` | `a.direction-link` · `ul.sns-list` |
| `.footer_bottom > nav.fnb > ul.fnb_list` · `ul.logo_list` | `.footer-bottom > nav.fnb > ul.fnb-list` · `ul.cert-list` |
| `a.emphasis` | `a.fnb-emphasis` (상태가 아니라 모양이라 `is-` 아님) |
| `p.copyright` | `p.copyright` |

## 측정값

| 요소 | 속성 | 값 | 출처 |
| --- | --- | --- | --- |
| 푸터 전체 | 위치 · 모양 | 위 바깥 80px, 위 선 1px `#E4E4E4`, 배경 `#F0F0F0`, 높이 531 (내용으로 정해짐) | 🟢 |
| 관련 링크 줄 | 모양 | 배경 #fff, 1280 가운데 flex | 🟢 |
| 칸 `li` | 크기 · 선 | `flex: 0 0 25%` (320), 왼쪽 선 1px `#E4E4E4`, 마지막 칸은 오른쪽 선도 | 🟢 |
| 링크 | 배치 | flex, 세로 가운데, 양 끝 정렬, gap `7.5%`, 높이 56, 좌우 안쪽 `7.5%` | 🟢 |
|  | 글자 | 17px · 400 · 줄 간격 1.4 · `#29292C` | 🟢 |
| 1330 · +120 묶음 | 배치 | flex 1(각 125), 글자 왼쪽 · 그림(50 × 20) 오른쪽, 줄 간격 1 | 🟢 |
| + · ✎ 아이콘 | 크기 | 20 × 20 | 🟢 |
| 회사 정보 `.footer_wrap` | 여백 · 선 | 위아래 안쪽 40, 위 선 1px `#E4E4E4` | 🟢 |
| 로고 | 크기 | 150 × 51 | 🟢 |
| `.footer_info` | 배치 | flex 양 끝, 위아래 안쪽 40 | 🟢 |
| 주소 · 정보 | 글자 | 17px · 줄 간격 1 · `#29292C`, 목록 위 20 · 줄 사이 16, 항목 이름 800 | 🟢 |
| `.link-area` | 배치 | 너비 320, flex 세로, **아래쪽 정렬**(`flex-end`) | 🟢 |
| 이용 가이드 · 찾아오시는 길 | 글자 | 17px · 800 · 줄 간격 24 · `#333`, 아이콘 20(오른쪽 화살표), gap 4, 두 번째 위 8 | 🟢 |
| SNS | 모양 | flex gap 8, 위 16, 원 42 × 42(안쪽 40 + 테두리 1 `#E4E4E4`), 흰 배경, 아이콘 24 | 🟢 |
| `.footer_bottom` | 여백 · 선 | 위 안쪽 40, 위 선 1px `#E4E4E4` | 🟢 |
| 약관 링크 | 배치 · 글자 | flex wrap, 너비 936, 줄 사이 12 · 칸 사이 24, 17px · 400 · 24px · `#333`, block | 🟢 |
| 개인정보처리방침 | 글자 | 600, `#2061DD` (원본 `--brand-primary-60`) | 🟢 |
| 인증 마크 | 배치 | flex gap 20, 높이 26 (너비는 비율대로 104 · 38.5 · 133.8) | 🟢 |
| 저작권 | 글자 · 여백 | 위 24, 17px · 줄 간격 1 | 🟢 |

## 움직임 (JavaScript 단계에서 사용)
- **관광안내 1330** 링크 → 실시간 상담 레이어(`.talk-layer`)가 열려요.
- **관광정보 · 유관기관** 버튼 → 사이트 목록 레이어(`.related-layer`)가 열리고, + 아이콘이 바뀌어요. 닫기 버튼으로 닫아요.
- 열린 모양은 2026-12-09 원본을 열어 재서 CSS로 준비했어요 (`.talk-layer.is-open`: 버튼 위 355px 말풍선 · `.related-layer.is-open`: 화면 전체 #F0F0F0 창, 제목 32px, 링크 4칸 305). JS는 클래스만 붙였다 떼면 돼요.
