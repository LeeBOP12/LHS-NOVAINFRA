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

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

document.querySelectorAll(".media-carousel").forEach((carousel) => {
  const track = carousel.querySelector(".media-carousel-track");
  const count = track.querySelectorAll(".media-slide").length;
  if (count < 2) return;

  let index = 0;
  let timer;
  function advance(step) {
    index = (index + step + count) % count;
    track.style.transform = `translateX(-${index * 100}%)`;
  }

  function updateTimer() {
    clearInterval(timer);
    if (!reduceMotion.matches && !document.hidden && !carousel.matches(":hover, :focus-within")) {
      timer = window.setInterval(() => advance(1), 5400);
    }
  }

  carousel.querySelector(".prev").addEventListener("click", () => advance(-1));
  carousel.querySelector(".next").addEventListener("click", () => advance(1));
  carousel.addEventListener("pointerenter", updateTimer);
  carousel.addEventListener("pointerleave", updateTimer);
  carousel.addEventListener("focusin", updateTimer);
  carousel.addEventListener("focusout", () => queueMicrotask(updateTimer));
  reduceMotion.addEventListener("change", updateTimer);
  document.addEventListener("visibilitychange", updateTimer);
  updateTimer();
});

const peopleCarousel = document.querySelector(".people-carousel");

if (peopleCarousel) {
  const track = peopleCarousel.querySelector(".people-track");
  const cards = Array.from(track.children);
  const controls = document.querySelector(".people-controls");
  const previous = controls.querySelector(".people-prev");
  const next = controls.querySelector(".people-next");
  const pause = document.querySelector(".people-pause");
  const filters = document.querySelector(".people-filters");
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
  let userPaused = false;
  let inView = false;
  let loopDistance = 0;
  let position = 0;
  let lastFrame = 0;
  let manualTimer;
  let interactionTimer;
  let interacting = false;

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
    interacting = true;
    clearTimeout(interactionTimer);
    interactionTimer = window.setTimeout(() => {
      interacting = false;
      position = peopleCarousel.scrollLeft;
    }, 5000);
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
    pauseForInteraction();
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
  function setPaused(value) {
    paused = value;
    const label = paused ? "Reanudar movimiento" : "Detener movimiento";
    pause.textContent = label;
    pause.setAttribute("aria-label", label + " del carrusel");
    pause.setAttribute("aria-pressed", String(paused));
    position = peopleCarousel.scrollLeft;
    lastFrame = 0;
  }

  setPaused(paused);
  pause.hidden = false;
  pause.addEventListener("click", () => {
    userPaused = !paused;
    setPaused(userPaused);
  });
  controls.addEventListener("focusin", pauseForInteraction);
  peopleCarousel.addEventListener("focusin", pauseForInteraction);
  peopleCarousel.addEventListener("pointerdown", pauseForInteraction);
  peopleCarousel.addEventListener("pointerup", pauseForInteraction);
  peopleCarousel.addEventListener("pointercancel", pauseForInteraction);
  peopleCarousel.addEventListener("wheel", pauseForInteraction, { passive: true });
  reduceMotion.addEventListener("change", (event) => {
    setPaused(event.matches || userPaused);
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
    if (!paused && !interacting && inView && !document.hidden && !peopleCarousel.matches(":hover") && !peopleCarousel.matches(":focus-within") && !controls.matches(":focus-within") && loopDistance) {
      position += delta * 0.035;
      if (position >= loopDistance) position -= loopDistance;
      peopleCarousel.scrollLeft = position;
    }
    requestAnimationFrame(animate);
  }

  measureLoop();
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
