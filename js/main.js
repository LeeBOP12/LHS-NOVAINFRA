import "./modules/navigation.js";

const hero = document.querySelector(".hero");
const heroContent = document.querySelector(".hero-content");
const heroVideo = document.querySelector(".hero-video");

function playHeroVideo() {
  if (!heroVideo) return;

  heroVideo.muted = true;
  heroVideo.play().catch(() => {
    heroVideo.setAttribute("controls", "");
  });
}
playHeroVideo();
window.addEventListener("load", playHeroVideo);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) playHeroVideo();
});
document.addEventListener("click", playHeroVideo, { once: true });

function updateScrollEffects() {
  const scrollTop = window.scrollY;
  const progress = Math.min(scrollTop / 420, 1);

  if (heroContent) {
    const scale = 1 - progress * 0.05;
    const move = progress * -24;
    const opacity = 1 - progress * 0.18;
    heroContent.style.transform = `translateY(${move}px) scale(${scale})`;
    heroContent.style.opacity = opacity.toFixed(2);
  }

  if (hero) {
    hero.style.backgroundPosition = `center ${progress * 32}px`;
  }
}

window.addEventListener("scroll", updateScrollEffects, { passive: true });
updateScrollEffects();

const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => revealObserver.observe(item));

function setupCarousel(carousel) {
  const track = carousel.querySelector(".carousel-track, .media-carousel-track");
  const slides = carousel.querySelectorAll(".carousel-slide, .media-slide");
  const prevButton = carousel.querySelector(".carousel-button.prev");
  const nextButton = carousel.querySelector(".carousel-button.next");
  const isHorizontal = carousel.classList.contains("media-carousel");
  let activeSlide = 0;

  function showSlide(index) {
    if (!slides.length) return;

    activeSlide = (index + slides.length) % slides.length;

    if (isHorizontal && track) {
      track.style.transform = `translateX(-${activeSlide * 100}%)`;
      return;
    }

    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === activeSlide);
    });
  }

  if (!slides.length || !prevButton || !nextButton) return;

  prevButton.addEventListener("click", () => showSlide(activeSlide - 1));
  nextButton.addEventListener("click", () => showSlide(activeSlide + 1));
  setInterval(() => showSlide(activeSlide + 1), 5400);
  showSlide(0);
}

document.querySelectorAll(".carousel, .media-carousel").forEach(setupCarousel);

const questionPuzzle = document.querySelector(".question-puzzle");

if (questionPuzzle) {
  const pieces = Array.from(questionPuzzle.querySelectorAll(".question-piece"));
  const shapes = Array.from(questionPuzzle.querySelectorAll(".question-shape"));
  let activeQuestion = null;

  function setActiveQuestion(index) {
    const nextActive = activeQuestion === index ? null : index;
    activeQuestion = nextActive;
    questionPuzzle.classList.toggle("has-active", nextActive !== null);

    pieces.forEach((piece) => {
      const pieceIndex = Number(piece.dataset.questionIndex);
      const isActive = pieceIndex === nextActive;
      piece.classList.toggle("is-active", isActive);
      piece.setAttribute("aria-expanded", String(isActive));

      const action = piece.querySelector(".question-action");
      if (action) action.textContent = isActive ? "-" : "+";

      const answer = piece.querySelector(".question-answer");
      if (answer) answer.setAttribute("aria-hidden", String(!isActive));
    });

    shapes.forEach((shape) => {
      const shapeIndex = Number(shape.dataset.shapeIndex);
      shape.classList.toggle("is-active", shapeIndex === nextActive);
    });
  }

  questionPuzzle.addEventListener("click", (event) => {
    const selectedPiece = event.target.closest(".question-piece");
    if (!selectedPiece || !questionPuzzle.contains(selectedPiece)) return;

    setActiveQuestion(Number(selectedPiece.dataset.questionIndex));
  });
}

const peopleCarousel = document.querySelector(".people-carousel");

if (peopleCarousel) {
  const images = [
    "assets/images/supervision-obra-peru.png",
    "assets/images/equipo-ingenieria-peru.png",
    "assets/images/nosotros-bim-coordinacion-peru.png",
    "assets/images/bim-tecnologia-peru.png",
    "assets/images/diseno-construccion-peru.png",
    "assets/images/electromecanica-mantenimiento-peru.png",
    "assets/images/seguridad-calidad-peru.png",
  ];
  const photos = Array.from(peopleCarousel.querySelectorAll(".team-photo"));
  const previous = peopleCarousel.querySelector(".people-prev");
  const next = peopleCarousel.querySelector(".people-next");
  const pause = peopleCarousel.querySelector(".people-pause");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeIndex = 0;
  let paused = reduceMotion.matches;
  let changing = false;
  let inView = false;

  function updatePauseButton() {
    pause.setAttribute("aria-label", paused ? "Reproducir imágenes" : "Pausar imágenes");
    pause.querySelector("span").textContent = paused ? "▶" : "❚❚";
  }

  function preloadImage(src) {
    return new Promise((resolve) => {
      const image = new Image();
      image.onload = () => resolve(true);
      image.onerror = () => resolve(false);
      image.src = src;
    });
  }

  async function showImages(direction, automatic = false) {
    if (changing) return;
    changing = true;
    const nextIndex = (activeIndex + direction + images.length) % images.length;
    const sources = photos.map((_, index) => images[(nextIndex + index) % images.length]);
    const loaded = await Promise.all(sources.map(preloadImage));
    if (loaded.some((success) => !success) || (automatic && paused)) {
      changing = false;
      return;
    }

    if (reduceMotion.matches) {
      photos.forEach((photo, index) => { photo.querySelector(".team-photo-current").src = sources[index]; });
      activeIndex = nextIndex;
      changing = false;
      return;
    }

    photos.forEach((photo, index) => {
      const overlay = photo.querySelector(".team-photo-next");
      overlay.src = sources[index];
      overlay.hidden = false;
    });
    requestAnimationFrame(() => requestAnimationFrame(() => {
      photos.forEach((photo) => photo.querySelector(".team-photo-next").classList.add("is-visible"));
    }));
    window.setTimeout(() => {
      photos.forEach((photo, index) => {
        photo.querySelector(".team-photo-current").src = sources[index];
        const overlay = photo.querySelector(".team-photo-next");
        overlay.hidden = true;
        overlay.classList.remove("is-visible");
      });
      activeIndex = nextIndex;
      changing = false;
    }, 700);
  }

  function moveImages(direction) {
    paused = true;
    updatePauseButton();
    showImages(direction);
  }

  previous.addEventListener("click", () => moveImages(-1));
  next.addEventListener("click", () => moveImages(1));
  pause.addEventListener("click", () => {
    paused = !paused;
    updatePauseButton();
  });
  peopleCarousel.addEventListener("focusin", (event) => {
    if (event.target.matches(":focus-visible")) {
      paused = true;
      updatePauseButton();
    }
  });
  reduceMotion.addEventListener("change", (event) => {
    if (event.matches) {
      paused = true;
      updatePauseButton();
    }
  });
  new IntersectionObserver((entries) => {
    inView = entries[0].isIntersecting;
  }, { threshold: 0.05 }).observe(peopleCarousel);
  window.setInterval(() => {
    if (!paused && inView && !document.hidden && !peopleCarousel.matches(":hover")) showImages(1, true);
  }, 7000);
  updatePauseButton();
}

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  // Solo se selecciona un servicio que ya existe entre las opciones del formulario.
  const requestedService = new URLSearchParams(window.location.search).get("servicio");
  const serviceSelect = contactForm.elements.servicio;
  const matchedOption = Array.from(serviceSelect.options).find((option) => option.dataset.service === requestedService);
  if (requestedService && matchedOption) matchedOption.selected = true;

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const emailRecipient = contactForm.dataset.email || "proyectos@lhsnovainfra.com";
    const ubicacion = String(formData.get("ubicacion") || "").trim();
    const messageLines = [
      "Consulta enviada desde la web de LHS NOVA INFRA.",
      "",
      `Nombre: ${formData.get("nombre")}`,
      `Contacto: ${formData.get("contacto")}`,
      `Servicio de interés: ${formData.get("servicio")}`,
      `Etapa del proyecto: ${formData.get("etapa")}`
    ];

    if (ubicacion) {
      messageLines.push(`Ubicación aproximada: ${ubicacion}`);
    }

    messageLines.push(`Mensaje: ${formData.get("mensaje")}`);

    const subject = `Consulta web LHS NovaInfra | ${formData.get("nombre")}`;
    const mailtoUrl = `mailto:${emailRecipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(messageLines.join("\n"))}`;

    window.location.href = mailtoUrl;
  });
}
