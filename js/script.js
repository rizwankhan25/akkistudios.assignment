  // background slider (fade effect)
  var bgSwiper = new Swiper(".testimonial-bg", {
    loop: true,
    autoplay: true,
    effect: "fade",
    fadeEffect: { crossFade: true },
    loop: true,
    allowTouchMove: false,
    speed: 800
  });

  // content slider (slide effect)
  var contentSwiper = new Swiper(".testimonial-content", {
    loop: true,
    speed: 800,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    on: {
      slideChange: function() {
        bgSwiper.slideToLoop(this.realIndex);
      }
    }
  });


  var swiper = new Swiper(".mySwiper", {
    loop:true,
    autoplay: true,
    pagination: {
      el: ".swiper-pagination",
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });