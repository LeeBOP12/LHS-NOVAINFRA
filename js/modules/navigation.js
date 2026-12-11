const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const siteHeader = document.querySelector(".site-header");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Abrir menú");
    });
  });
}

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
