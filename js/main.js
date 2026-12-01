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
  const track = peopleCarousel.querySelector(".people-track");
  const cards = Array.from(track.children);
  const controls = document.querySelector(".people-controls");
  const previous = controls.querySelector(".people-prev");
  const next = controls.querySelector(".people-next");
  const pause = controls.querySelector(".people-pause");
  const filters = document.querySelector(".people-filters");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const copies = cards.map((card) => {
    const copy = card.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    copy.setAttribute("inert", "");
    track.appendChild(copy);
    return copy;
  });
  const directionCopies = copies.slice(0, 3).map((card) => {
    const copy = card.cloneNode(true);
    copy.hidden = true;
    track.appendChild(copy);
    return copy;
  });
  let paused = reduceMotion.matches;
  let inView = false;
  let loopDistance = 0;
  let position = 0;
  let lastFrame = 0;
  let manualTimer;

  function updatePauseButton() {
    pause.setAttribute("aria-label", paused ? "Reproducir carrusel" : "Pausar carrusel");
    pause.querySelector("span").textContent = paused ? "▶" : "❚❚";
  }

  function measureLoop() {
    const previousDistance = loopDistance;
    const previousPosition = peopleCarousel.scrollLeft;
    const firstVisible = cards.findIndex((card) => !card.hidden);
    loopDistance = copies[firstVisible].offsetLeft - cards[firstVisible].offsetLeft;
    if (previousDistance && loopDistance) {
      const progress = (previousPosition % previousDistance) / previousDistance;
      peopleCarousel.scrollLeft = progress * loopDistance;
    }
    position = peopleCarousel.scrollLeft;
  }

  function normalizeScroll() {
    if (loopDistance && peopleCarousel.scrollLeft >= loopDistance) {
      peopleCarousel.scrollLeft -= loopDistance;
    }
    position = peopleCarousel.scrollLeft;
  }

  function pauseForInteraction() {
    paused = true;
    updatePauseButton();
  }

  function moveCards(direction) {
    pauseForInteraction();
    clearTimeout(manualTimer);
    if (direction < 0 && peopleCarousel.scrollLeft < 1) {
      peopleCarousel.scrollLeft += loopDistance;
    }
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    const distance = cards.find((card) => !card.hidden).getBoundingClientRect().width + gap;
    const current = peopleCarousel.scrollLeft / distance;
    const target = direction > 0 ? Math.floor(current + 0.01) + 1 : Math.ceil(current - 0.01) - 1;
    peopleCarousel.scrollTo({
      left: target * distance,
      behavior: reduceMotion.matches ? "auto" : "smooth",
    });
    manualTimer = window.setTimeout(normalizeScroll, reduceMotion.matches ? 0 : 700);
  }

  previous.addEventListener("click", () => moveCards(-1));
  next.addEventListener("click", () => moveCards(1));
  filters.hidden = false;
  filters.addEventListener("click", (event) => {
    const selected = event.target.closest("button[data-group]");
    if (!selected) return;
    clearTimeout(manualTimer);
    filters.querySelectorAll("button").forEach((button) => {
      button.setAttribute("aria-pressed", String(button === selected));
    });
    cards.forEach((card, index) => {
      const group = card.querySelector(".eyebrow").textContent.trim().toLowerCase();
      const hidden = selected.dataset.group !== "todos" && selected.dataset.group !== group;
      card.hidden = hidden;
      copies[index].hidden = hidden;
    });
    directionCopies.forEach((copy) => { copy.hidden = selected.dataset.group !== "dirección"; });
    peopleCarousel.dataset.group = selected.dataset.group;
    peopleCarousel.scrollLeft = 0;
    position = 0;
    loopDistance = 0;
    measureLoop();
  });
  pause.addEventListener("click", () => {
    paused = !paused;
    position = peopleCarousel.scrollLeft;
    lastFrame = 0;
    updatePauseButton();
  });
  controls.addEventListener("focusin", (event) => {
    if (event.target.matches(":focus-visible")) pauseForInteraction();
  });
  peopleCarousel.addEventListener("focusin", pauseForInteraction);
  peopleCarousel.addEventListener("pointerdown", pauseForInteraction);
  peopleCarousel.addEventListener("wheel", pauseForInteraction, { passive: true });
  reduceMotion.addEventListener("change", (event) => {
    if (event.matches) pauseForInteraction();
  });
  if ("ResizeObserver" in window) {
    new ResizeObserver(measureLoop).observe(peopleCarousel);
  } else {
    window.addEventListener("resize", measureLoop);
  }
  new IntersectionObserver((entries) => {
    inView = entries[0].isIntersecting;
  }, { threshold: 0.05 }).observe(peopleCarousel);

  function animate(timestamp) {
    if (!lastFrame) lastFrame = timestamp;
    const delta = Math.min(timestamp - lastFrame, 48);
    lastFrame = timestamp;
    if (!paused && inView && !document.hidden && !peopleCarousel.matches(":hover") && loopDistance) {
      position += delta * 0.035;
      if (position >= loopDistance) position -= loopDistance;
      peopleCarousel.scrollLeft = position;
    }
    requestAnimationFrame(animate);
  }

  measureLoop();
  updatePauseButton();
  requestAnimationFrame(animate);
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
