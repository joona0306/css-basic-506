// AI 요약 — 원본 옵션 (2026-12-09 측정, swiper.params)
const swAi = new Swiper(".sw-ai", {
  slidesPerView: "auto",
  centeredSlides: true,
  spaceBetween: 24,
  loop: true,
  pagination: {
    el: ".sw-ai .swiper-pagination",
    type: "bullets",
  },
  navigation: {
    nextEl: ".sw-ai .swiper-button-next",
    prevEl: ".sw-ai .swiper-button-prev",
  },
});
