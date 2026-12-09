// 빠른 메뉴 — 원본 옵션 (2026-12-09 측정, swiper.params)
// 9칸이 1280 안에 다 들어가서 원본도 움직이지 않아요(잠김). 칸 사이는 (1280 − 122 × 9) ÷ 8 = 22.75
const swQuick = new Swiper(".sw-quick", {
  slidesPerView: "auto",
  spaceBetween: 22.75,
});
