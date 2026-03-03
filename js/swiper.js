// Carousel
const swiper = new Swiper(".carousel", {
  effect: "slide",
  speed: 1300,
  autoplay: { delay: 3000 },
  loop: true,

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  scrollbar: {
    el: ".swiper-scrollbar",
  },
});