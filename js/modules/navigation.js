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

function updateHeader() {
  siteHeader?.classList.toggle("is-scrolled", window.scrollY > 45);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

const sectionLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'))
  .map((link) => ({ link, section: document.querySelector(link.getAttribute("href")) }))
  .filter(({ section }) => section);

if ("IntersectionObserver" in window && sectionLinks.length) {
  const linksBySection = new Map(sectionLinks.map(({ link, section }) => [section, link]));
  const sectionObserver = new IntersectionObserver((entries) => {
    const visibleSections = entries.filter((entry) => entry.isIntersecting);
    if (!visibleSections.length) return;
    const current = visibleSections.reduce((closest, entry) =>
      Math.abs(entry.boundingClientRect.top) < Math.abs(closest.boundingClientRect.top) ? entry : closest
    );
    sectionLinks.forEach(({ link }) => {
      link.classList.remove("is-active");
      link.removeAttribute("aria-current");
    });
    const activeLink = linksBySection.get(current.target);
    activeLink?.classList.add("is-active");
    activeLink?.setAttribute("aria-current", "location");
  }, { rootMargin: "-18% 0px -68% 0px", threshold: 0 });

  sectionLinks.forEach(({ section }) => sectionObserver.observe(section));
}
