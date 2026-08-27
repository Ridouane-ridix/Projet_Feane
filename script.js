// ==========================================
// 1. PREMIER CAROUSEL (Radios / Texte principal)
// ==========================================
const radios = Array.from(document.querySelectorAll('input[name="slider"]'));
const sliderBox = document.getElementById("slider-box");
let timerRadios = null;

function nextRadioSlide() {
  const currentIndex = radios.findIndex((r) => r.checked);
  const nextIndex = (currentIndex + 1) % radios.length;
  radios[nextIndex].checked = true;
}

function startRadioAutoplay() {
  stopRadioAutoplay();
  timerRadios = setInterval(nextRadioSlide, 2000); // Change toutes les 2 secondes
}

function stopRadioAutoplay() {
  if (timerRadios) clearInterval(timerRadios);
}

radios.forEach((radio) => {
  radio.addEventListener("change", () => {
    startRadioAutoplay(); // Relance le compteur après un clic manuel
  });
});

if (sliderBox) {
  sliderBox.addEventListener("mouseenter", stopRadioAutoplay);
  sliderBox.addEventListener("mouseleave", startRadioAutoplay);
  startRadioAutoplay(); // Démarrage initial
}

// ==========================================
// 2. DEUXIÈME CAROUSEL (Témoignages / Boutons)
// ==========================================
const track = document.getElementById("sliderTrack");
const pages = document.querySelectorAll(".slider-page");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

if (track && pages.length > 0) {
  const testimonialsContainer = track.closest(".container");
  let currentIndexPage = 0;
  const totalPages = pages.length;
  let timerPages = null;

  function updateSlider() {
    track.style.transform = `translateX(-${currentIndexPage * 100}%)`;
  }

  function nextTestimonial() {
    currentIndexPage = (currentIndexPage + 1) % totalPages;
    updateSlider();
  }

  function prevTestimonial() {
    currentIndexPage = (currentIndexPage - 1 + totalPages) % totalPages;
    updateSlider();
  }

  function startPagesAutoplay() {
    stopPagesAutoplay();
    timerPages = setInterval(nextTestimonial, 4000); // Change toutes les 4 secondes
  }

  function stopPagesAutoplay() {
    if (timerPages) clearInterval(timerPages);
  }

  // Écouteurs boutons manuels
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      nextTestimonial();
      startPagesAutoplay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      prevTestimonial();
      startPagesAutoplay();
    });
  }

  // Pause au survol
  if (testimonialsContainer) {
    testimonialsContainer.addEventListener("mouseenter", stopPagesAutoplay);
    testimonialsContainer.addEventListener("mouseleave", startPagesAutoplay);
  }

  // Démarrage initial
  startPagesAutoplay();
}

// ==========================================
// 3. MENU BURGER (Tablette / Mobile)
// ==========================================
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

if (menuToggle && mobileMenu) {
  const defaultBarIcon = '<i class="fa-solid fa-bars text-xl"></i>';
  const closeIcon = '<i class="fa-solid fa-xmark text-xl"></i>';

  menuToggle.addEventListener("click", () => {
    const isHidden = mobileMenu.classList.contains("hidden");
    mobileMenu.classList.toggle("hidden");
    menuToggle.setAttribute("aria-expanded", String(isHidden));
    menuToggle.innerHTML = isHidden ? closeIcon : defaultBarIcon;
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.innerHTML = defaultBarIcon;
    });
  });
}
