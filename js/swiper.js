const swiper = new Swiper(".support__swiper", {
  direction: "horizontal",
  slidesPerView: 1,
  spaceBetween: 54,
  loop: true,

  wrapperClass: "support__swiper-wrapper",
  slideClass: "support__swiper-slide",
  prevButton: ".support__swiper-button-prev",
  nextButton: ".support__swiper-button-next",

  pagination: {
    el: ".support__swiper-pagination",
    type: "fraction",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".support__swiper-button-next",
    prevEl: ".support__swiper-button-prev",
  },

  breakpoints: {
    992: {
      pagination: {
        el: ".support__swiper-pagination",
        type: "fraction",
      },
    },

    320: {
      pagination: {
        el: ".support__swiper-pagination",
        type: "bullets",
      },
    },
  },
});
