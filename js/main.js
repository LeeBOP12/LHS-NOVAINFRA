import "./modules/navigation.js";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const heroContent = document.querySelector(".hero-content");
const heroVideo = document.querySelector(".hero-video");
const motionControl = document.querySelector(".hero-motion-control");

if (heroVideo && motionControl) {
  const smallScreen = window.matchMedia("(max-width: 768px)");
  const connection = navigator.connection;
  let inView = !("IntersectionObserver" in window);
  let ready = false;
  let userPaused = false;
  let userStarted = false;

  function updateVideo() {
    motionControl.hidden = reduceMotion.matches;
    const conserveData = connection?.saveData || ["slow-2g", "2g", "3g"].includes(connection?.effectiveType);
    if (reduceMotion.matches || userPaused || document.hidden || !inView || (!userStarted && (!ready || conserveData))) {
      heroVideo.pause();
      return;
    }

    if (!heroVideo.hasAttribute("src")) {
      heroVideo.src = smallScreen.matches || conserveData ? heroVideo.dataset.mobile : heroVideo.dataset.desktop;
    }
    heroVideo.play().catch(() => {});
  }

  function updateVideoControl() {
    motionControl.textContent = heroVideo.paused ? "Reproducir video de fondo" : "Pausar video de fondo";
  }

  heroVideo.addEventListener("play", updateVideoControl);
  heroVideo.addEventListener("pause", updateVideoControl);
  heroVideo.addEventListener("playing", () => heroVideo.classList.add("has-frame"), { once: true });
  motionControl.addEventListener("click", () => {
    userPaused = !heroVideo.paused;
    userStarted = !userPaused;
    updateVideo();
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateVideo();
    }, { threshold: 0.05 }).observe(heroVideo.closest(".hero"));
  }
  function scheduleVideo() {
    window.setTimeout(() => {
      ready = true;
      updateVideo();
    }, 4000);
  }
  if (document.readyState === "complete") scheduleVideo();
  else window.addEventListener("load", scheduleVideo, { once: true });
  document.addEventListener("visibilitychange", updateVideo);
  connection?.addEventListener("change", updateVideo);
  reduceMotion.addEventListener("change", updateVideo);
  updateVideoControl();
  updateVideo();
}

let scrollFrame = 0;
let previousProgress = 0;

function updateScrollEffects() {
  scrollFrame = 0;
  if (!heroContent) return;
  if (reduceMotion.matches) {
    previousProgress = 0;
    heroContent.style.removeProperty("transform");
    heroContent.style.removeProperty("opacity");
    return;
  }

  const progress = Math.max(0, Math.min(window.scrollY / 420, 1));
  if (progress === previousProgress) return;
  previousProgress = progress;
  const scale = 1 - progress * 0.05;
  const move = progress * -24;
  heroContent.style.transform = `translateY(${move}px) scale(${scale})`;
  heroContent.style.opacity = (1 - progress * 0.18).toFixed(2);
}

function scheduleScrollEffects() {
  if (reduceMotion.matches || (previousProgress === 1 && window.scrollY >= 420)) return;
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollEffects);
}
window.addEventListener("scroll", scheduleScrollEffects, { passive: true });
reduceMotion.addEventListener("change", updateScrollEffects);
updateScrollEffects();

const scanLine = document.querySelector(".scan-line");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting, boundingClientRect, rootBounds } of entries) {
      if (isIntersecting || boundingClientRect.top < (rootBounds?.bottom ?? window.innerHeight)) {
        target.classList.add("is-visible");
        revealObserver.unobserve(target);
      } else {
        target.classList.add("reveal-pending");
      }
    }
  }, { threshold: 0.16 });

  document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));
  if (scanLine) {
    new IntersectionObserver(([entry]) => {
      scanLine.classList.toggle("is-visible", entry.isIntersecting);
    }).observe(scanLine.parentElement);
  }
}

const missionTabList = document.querySelector(".mission-tab-list");
if (missionTabList) {
  const tabs = Array.from(missionTabList.querySelectorAll('[role="tab"]'));
  const activateTab = (activeTab, moveFocus = false) => {
    tabs.forEach((tab) => {
      const selected = tab === activeTab;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(tab.getAttribute("aria-controls"));
      if (panel) panel.hidden = !selected;
    });

    if (moveFocus) activeTab.focus();
  };

  missionTabList.addEventListener("click", (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (tab) activateTab(tab);
  });
  missionTabList.addEventListener("keydown", (event) => {
    const current = tabs.indexOf(document.activeElement);
    if (current < 0) return;
    let next = current;
    if (event.key === "ArrowRight") next = (current + 1) % tabs.length;
    else if (event.key === "ArrowLeft") next = (current - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    else return;
    event.preventDefault();
    activateTab(tabs[next], true);
  });
}

const processSteps = document.querySelector(".process-steps");
if (processSteps) {
  const steps = Array.from(processSteps.querySelectorAll(".process-step"));
  const activeStage = document.querySelector("#process-active-stage");
  steps.forEach((step, index) => {
    step.addEventListener("click", () => {
      steps.forEach((item, itemIndex) => {
        const active = item === step;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
        item.classList.toggle("is-complete", itemIndex < index);
      });
      if (activeStage) activeStage.textContent = `Etapa seleccionada: ${step.lastElementChild.textContent.trim()}`;
    });
  });
}

const areasMosaic = document.querySelector(".areas-mosaic");

if (areasMosaic) {
  const areaPanels = Array.from(areasMosaic.querySelectorAll(".area-panel"));
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  function setAreaExpanded(panel, expanded) {
    if (panel.getAttribute("aria-expanded") === String(expanded)) return;
    panel.classList.toggle("is-active", expanded);
    panel.setAttribute("aria-expanded", String(expanded));
    const description = panel.querySelector(".area-panel-description");
    description.setAttribute("aria-hidden", String(!expanded));
  }

  function closeOtherAreas(activePanel) {
    areaPanels.forEach((panel) => {
      if (panel === activePanel) return;
      panel.dataset.pinned = "false";
      setAreaExpanded(panel, false);
    });
  }

  areaPanels.forEach((panel) => {
    panel.addEventListener("pointerenter", (event) => {
      if (!finePointer.matches || event.pointerType !== "mouse") return;
      closeOtherAreas(panel);
      setAreaExpanded(panel, true);
    });

    panel.addEventListener("pointerleave", (event) => {
      if (event.pointerType !== "mouse" || panel.dataset.pinned === "true") return;
      setAreaExpanded(panel, false);
    });

    panel.addEventListener("click", (event) => {
      const pointerType = event.pointerType || (event.detail > 0 ? "mouse" : "");
      if (finePointer.matches && pointerType === "mouse") return;

      const expanded = panel.dataset.pinned !== "true";
      closeOtherAreas(panel);
      panel.dataset.pinned = String(expanded);
      setAreaExpanded(panel, expanded);
    });

    panel.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !panel.classList.contains("is-active")) return;
      event.stopPropagation();
      panel.dataset.pinned = "false";
      setAreaExpanded(panel, false);
    });

    panel.addEventListener("blur", () => {
      if (panel.dataset.pinned === "true") {
        panel.dataset.pinned = "false";
        setAreaExpanded(panel, false);
      } else if (!panel.matches(":hover")) {
        setAreaExpanded(panel, false);
      }
    });
  });
}

const peopleCarousel = document.querySelector(".people-carousel");

if (peopleCarousel) {
  const track = peopleCarousel.querySelector(".people-track");
  const cards = Array.from(track.children);
  const directionGroup = document.querySelector(".people-direction-group");
  const specialtyGroup = document.querySelector(".people-specialty-group");
  const controls = document.querySelector(".people-controls");
  const previous = controls.querySelector(".people-prev");
  const next = controls.querySelector(".people-next");
  const pause = document.querySelector(".people-pause");
  const filters = document.querySelector(".people-filters");
  let firstCopy;
  let paused = reduceMotion.matches;
  let userPaused = false;
  let inView = !("IntersectionObserver" in window);
  let loopDistance = 0;
  let position = 0;
  let lastFrame = 0;
  let manualTimer;
  let interactionTimer;
  let interacting = false;
  let hovered = false;
  let frame = 0;

  function measureLoop() {
    if (specialtyGroup.hidden || !firstCopy) {
      loopDistance = 0;
      syncTicker();
      return;
    }
    const previousDistance = loopDistance;
    const previousPosition = peopleCarousel.scrollLeft;
    loopDistance = firstCopy.offsetLeft - cards[0].offsetLeft;
    if (previousDistance && loopDistance && previousDistance !== loopDistance) {
      const progress = (previousPosition % previousDistance) / previousDistance;
      peopleCarousel.scrollLeft = progress * loopDistance;
    }
    position = peopleCarousel.scrollLeft;
    syncTicker();
  }

  function normalizeScroll() {
    if (loopDistance && peopleCarousel.scrollLeft >= loopDistance) {
      peopleCarousel.scrollLeft -= loopDistance;
    }
    position = peopleCarousel.scrollLeft;
  }

  function pauseForInteraction() {
    interacting = true;
    syncTicker();
    clearTimeout(interactionTimer);
    interactionTimer = window.setTimeout(() => {
      interacting = false;
      position = peopleCarousel.scrollLeft;
      syncTicker();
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
    directionGroup.hidden = selected.dataset.group !== "dirección";
    specialtyGroup.hidden = selected.dataset.group !== "nuestro equipo";
    if (!specialtyGroup.hidden && !firstCopy && cards.length) {
      const copies = cards.map((card) => {
        const copy = card.cloneNode(true);
        copy.setAttribute("aria-hidden", "true");
        copy.setAttribute("inert", "");
        return copy;
      });
      [firstCopy] = copies;
      track.append(...copies);
    }
    pause.hidden = specialtyGroup.hidden;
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
    syncTicker();
  }

  setPaused(paused);
  pause.hidden = specialtyGroup.hidden;
  pause.addEventListener("click", () => {
    userPaused = !userPaused;
    setPaused(reduceMotion.matches || userPaused);
  });
  controls.addEventListener("focusin", pauseForInteraction);
  peopleCarousel.addEventListener("focusin", pauseForInteraction);
  peopleCarousel.addEventListener("pointerdown", pauseForInteraction);
  peopleCarousel.addEventListener("pointerup", pauseForInteraction);
  peopleCarousel.addEventListener("pointercancel", pauseForInteraction);
  peopleCarousel.addEventListener("wheel", pauseForInteraction, { passive: true });
  peopleCarousel.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse") return;
    hovered = true;
    syncTicker();
  });
  peopleCarousel.addEventListener("pointerleave", () => {
    hovered = false;
    syncTicker();
  });
  peopleCarousel.addEventListener("focusout", () => queueMicrotask(syncTicker));
  controls.addEventListener("focusout", () => queueMicrotask(syncTicker));
  document.addEventListener("visibilitychange", syncTicker);
  reduceMotion.addEventListener("change", (event) => {
    setPaused(event.matches || userPaused);
  });
  if ("ResizeObserver" in window) {
    new ResizeObserver(measureLoop).observe(peopleCarousel);
  } else {
    window.addEventListener("resize", measureLoop);
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncTicker();
    }, { threshold: 0.05 }).observe(peopleCarousel);
  }

  function syncTicker() {
    const canMove = !paused && !interacting && inView && !document.hidden && loopDistance
      && !hovered && !peopleCarousel.matches(":focus-within") && !controls.matches(":focus-within");
    if (canMove && !frame) frame = requestAnimationFrame(animate);
    else if (!canMove && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = 0;
    }
  }

  function animate(timestamp) {
    const delta = lastFrame ? Math.min(timestamp - lastFrame, 48) : 0;
    lastFrame = timestamp;
    position += delta * 0.035;
    if (position >= loopDistance) position -= loopDistance;
    peopleCarousel.scrollLeft = position;
    frame = requestAnimationFrame(animate);
  }

  measureLoop();
}

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  // Solo se selecciona un servicio que ya existe entre las opciones del formulario.
  const requestedService = new URLSearchParams(window.location.search).get("servicio");
  const serviceSelect = contactForm.elements.servicio;
  const matchedOption = Array.from(serviceSelect.options).find((option) => option.dataset.service === requestedService);
  if (requestedService && matchedOption) matchedOption.selected = true;

  const submitButton = contactForm.querySelector('[type="submit"]');
  const channelInputs = contactForm.querySelectorAll('[name="canal"]');
  const phoneInput = contactForm.elements.telefono;
  const emailInput = contactForm.elements.correo;
  const nameInput = contactForm.elements.nombre;
  const messageInput = contactForm.elements.mensaje;
  const buttonLabel = contactForm.querySelector(".form-button-label");
  const buttonIcon = contactForm.querySelector(".form-button-icon");
  const channelHint = contactForm.querySelector(".form-channel-hint");
  const updateChannel = () => {
    const channel = contactForm.elements.canal.value;
    phoneInput.required = channel === "whatsapp";
    emailInput.required = channel === "correo";
    contactForm.classList.toggle("is-email-channel", channel === "correo");
    buttonLabel.textContent = channel === "whatsapp" ? "Continuar por WhatsApp" : "Preparar correo electrónico";
    channelHint.textContent = channel === "whatsapp"
      ? "Se abrirá WhatsApp con el mensaje listo para revisar y enviar."
      : "Se abrirá tu aplicación de correo con el mensaje listo para revisar y enviar.";
    buttonIcon.innerHTML = channel === "whatsapp"
      ? '<svg viewBox="0 0 24 24"><path d="M20 11.7a8.2 8.2 0 0 1-12.1 7.2L4 20l1.1-3.7A8.2 8.2 0 1 1 20 11.7Z"/><path d="M9 8.5c.4 2.7 2.2 4.5 5 5l1.1-1.1 2 1c-.3 1.3-1.1 2-2.4 2.1-3.5-.4-6.8-3.5-7.2-7 0-1.1.7-2.1 2-2.4l1 2L9 8.5Z"/></svg>'
      : '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>';
  };
  channelInputs.forEach((input) => input.addEventListener("change", updateChannel));
  updateChannel();

  const requiredTextFields = [
    [nameInput, "Ingresa tu nombre o el de tu empresa."],
    [messageInput, "Escribe un mensaje para continuar."],
  ];
  requiredTextFields.forEach(([input]) => {
    input.addEventListener("input", () => input.setCustomValidity(""));
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    requiredTextFields.forEach(([input, feedback]) => {
      input.setCustomValidity(input.value.trim() ? "" : feedback);
    });
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const channel = formData.get("canal");
    const emailRecipient = contactForm.dataset.email;
    const telefono = String(formData.get("telefono") || "").trim();
    const correo = String(formData.get("correo") || "").trim();
    const ubicacion = String(formData.get("ubicacion") || "").trim();
    const etapa = String(formData.get("etapa") || "").trim();
    const messageLines = [
      "Consulta desde la web de LHS NOVA INFRA.",
      "",
      `Nombre: ${nameInput.value.trim()}`,
    ];

    if (telefono) messageLines.push(`Teléfono: ${telefono}`);
    if (correo) messageLines.push(`Correo: ${correo}`);

    messageLines.push(`Servicio de interés: ${formData.get("servicio")}`);

    if (etapa) messageLines.push(`Etapa del proyecto: ${etapa}`);

    if (ubicacion) {
      messageLines.push(`Ubicación aproximada: ${ubicacion}`);
    }

    messageLines.push(`Mensaje: ${messageInput.value.trim()}`);

    const body = messageLines.join(channel === "correo" ? "\r\n" : "\n");
    if (channel === "whatsapp") {
      window.open(`https://wa.me/${contactForm.dataset.whatsapp}?text=${encodeURIComponent(body)}`, "_blank", "noopener,noreferrer");
    } else {
      const subject = `Consulta web LHS NovaInfra | ${nameInput.value.trim()}`;
      window.location.href = `mailto:${emailRecipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  });
  submitButton.disabled = false;
}
