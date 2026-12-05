"use strict";

// element toggle function
const elementToggleFunc = function (elem) {
  elem.classList.toggle("active");
};

// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () {
  elementToggleFunc(sidebar);
});

// testimonials variables
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

// modal variable
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

// modal toggle function
const testimonialsModalFunc = function () {
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
};

// add click event to all modal items
for (let i = 0; i < testimonialsItem.length; i++) {
  testimonialsItem[i].addEventListener("click", function () {
    modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
    modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
    modalTitle.innerHTML = this.querySelector(
      "[data-testimonials-title]"
    ).innerHTML;
    modalText.innerHTML = this.querySelector(
      "[data-testimonials-text]"
    ).innerHTML;
    testimonialsModalFunc();
  });
}

// add click event to modal close button
modalCloseBtn.addEventListener("click", testimonialsModalFunc);
overlay.addEventListener("click", testimonialsModalFunc);

// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {
    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }
  });
}

// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {
    for (let i = 0; i < pages.length; i++) {
      if (this.innerHTML.toLowerCase() === pages[i].dataset.page) {
        pages[i].classList.add("active");
        navigationLinks[i].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[i].classList.remove("active");
        navigationLinks[i].classList.remove("active");
      }
    }
  });
}

// portfolio deck viewer
const deckEl = document.querySelector("[data-deck]");

if (deckEl) {
  const deckSlides = [
    ["slide-01.jpg", "Cover: Alec Dannmayr, freelance portfolio"],
    ["slide-02.jpg", "Who I am and what I do"],
    ["slide-03.jpg", "Strategy and management services"],
    ["slide-04.jpg", "Creative and technical services"],
    ["slide-05.jpg", "How the work gets done"],
    ["slide-06.jpg", "Growth snapshot: client profile analytics"],
    ["slide-07.jpg", "Traffic over the week"],
    ["slide-08.jpg", "This period against the last"],
    ["slide-09.jpg", "Where the audience is"],
    ["slide-10.jpg", "My website"],
  ];

  const deckImg = deckEl.querySelector("[data-deck-img]");
  const deckCount = deckEl.querySelector("[data-deck-count]");
  const deckPrev = deckEl.querySelector("[data-deck-prev]");
  const deckNext = deckEl.querySelector("[data-deck-next]");
  const portfolioPage = document.querySelector('[data-page="portfolio"]');
  let deckIndex = 0;

  const deckSrc = (i) => "./assets/portfolio/" + deckSlides[i][0];

  const showSlide = function (i) {
    deckIndex = (i + deckSlides.length) % deckSlides.length;
    deckImg.src = deckSrc(deckIndex);
    deckImg.alt = deckSlides[deckIndex][1];
    deckCount.textContent = deckIndex + 1 + " / " + deckSlides.length;

    // preload the next slide
    new Image().src = deckSrc((deckIndex + 1) % deckSlides.length);
  };

  deckPrev.addEventListener("click", function () { showSlide(deckIndex - 1); });
  deckNext.addEventListener("click", function () { showSlide(deckIndex + 1); });

  // arrow keys, only while the Portfolio page is showing
  document.addEventListener("keydown", function (e) {
    if (!portfolioPage.classList.contains("active")) return;
    if (e.key === "ArrowLeft") showSlide(deckIndex - 1);
    if (e.key === "ArrowRight") showSlide(deckIndex + 1);
  });

  // swipe on touch screens
  let touchStartX = null;
  deckImg.addEventListener("touchstart", function (e) { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
  deckImg.addEventListener("touchend", function (e) {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) showSlide(deckIndex + (dx < 0 ? 1 : -1));
    touchStartX = null;
  }, { passive: true });
}
