// 히어로 — 원본 옵션 (2026-12-09 측정, docs/reference/hero.md "움직임")
// 정지·재생 버튼 동작은 2부(JS) 미션이에요. (CSS에는 .hero-sec.is-paused 모양만 준비)
const swHero = new Swiper(".sw-hero", {
  slidesPerView: "auto",
  centeredSlides: true,
  spaceBetween: 16,
  loop: true,
  autoplay: {
    delay: 3000,
  },
  pagination: {
    el: ".sw-hero .swiper-pagination",
    type: "fraction",
  },
  navigation: {
    nextEl: ".sw-hero .swiper-button-next",
    prevEl: ".sw-hero .swiper-button-prev",
  },
});
