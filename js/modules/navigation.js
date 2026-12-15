const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const siteHeader = document.querySelector(".site-header");

if (navToggle && siteNav) {
  function setMenuOpen(open) {
    siteNav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  }

  navToggle.addEventListener("click", () => setMenuOpen(!siteNav.classList.contains("is-open")));
  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !siteNav.classList.contains("is-open")) return;
    setMenuOpen(false);
    navToggle.focus();
  });
  window.matchMedia("(max-width: 900px)").addEventListener("change", () => setMenuOpen(false));
}

document.querySelectorAll(".social-dropdown").forEach((menu) => {
  menu.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !menu.open) return;
    event.stopPropagation();
    menu.open = false;
    menu.querySelector("summary").focus();
  });
});

if (siteHeader) {
  let scrolled;
  function updateHeader() {
    const next = window.scrollY > 45;
    if (next === scrolled) return;
    scrolled = next;
    siteHeader.classList.toggle("is-scrolled", scrolled);
  }
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();
}

function updateVisibility() {
  document.documentElement.classList.toggle("tab-is-hidden", document.hidden);
}
document.addEventListener("visibilitychange", updateVisibility);
updateVisibility();

const sectionLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'))
  .map((link) => ({ link, section: document.querySelector(link.getAttribute("href")) }))
  .filter(({ section }) => section);

if ("IntersectionObserver" in window && sectionLinks.length) {
  const linksBySection = new Map(sectionLinks.map(({ link, section }) => [section, link]));
  let activeLink;
  const sectionObserver = new IntersectionObserver((entries) => {
    const visibleSections = entries.filter((entry) => entry.isIntersecting);
    if (!visibleSections.length) return;
    const current = visibleSections.reduce((closest, entry) =>
      Math.abs(entry.boundingClientRect.top) < Math.abs(closest.boundingClientRect.top) ? entry : closest
    );
    const nextLink = linksBySection.get(current.target);
    if (nextLink === activeLink) return;
    activeLink?.classList.remove("is-active");
    activeLink?.removeAttribute("aria-current");
    activeLink = nextLink;
    activeLink?.classList.add("is-active");
    activeLink?.setAttribute("aria-current", "location");
  }, { rootMargin: "-18% 0px -68% 0px", threshold: 0 });

  sectionLinks.forEach(({ section }) => sectionObserver.observe(section));
}
