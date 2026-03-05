const navLinks= document.querySelectorAll(".nav-menu .nav-link");
const menuOpenBtn= document.querySelector("#menuOpenButton");
const menuCloseBtn= document.querySelector("#menuCloseButton");


menuOpenBtn.addEventListener("click", () => {
    // toggle mobile menu visibility
    document.body.classList.toggle("show-mobile-menu");
});

// close menu when the close button is click
menuCloseBtn.addEventListener("click", () => menuOpenBtn.click());

// close menu when the nav link is click
navLinks.forEach(link => {
  link.addEventListener("click", () => menuOpenBtn.click());
}); 

// Initialize swiper
const swiper = new Swiper('.slider-wrapper', {
  loop: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    grabCursor: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  breakpoints:{
    0: {
      slidesPerView: 1
    },
    768: {
      slidesPerView: 2
    },
    1024:{
      slidesPerView: 3
    }
  }
});