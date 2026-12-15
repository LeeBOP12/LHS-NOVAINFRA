import "./modules/navigation.js";
import { serviceDetails, createServiceGroupIcon } from "./modules/service-modal.js";

// Las claves coinciden con los enlaces de las tarjetas en index.html.
const serviceImages = {
  consultoria: "assets/images/energia-hidrocarburos-peru.webp",
  bim: "assets/images/bim-tecnologia-peru.webp",
  infraestructura: "assets/images/diseno-construccion-peru.webp",
  industria: "assets/images/mineria-industria-peru.webp",
  mantenimiento: "assets/images/electromecanica-mantenimiento-peru.webp",
  ambiental: "assets/images/sostenibilidad-ambiental-peru.webp",
};

const serviceKey = new URLSearchParams(window.location.search).get("servicio");
const service = Object.hasOwn(serviceDetails, serviceKey) ? serviceDetails[serviceKey] : null;
const publicBase = "https://leebop12.github.io/LHS-NOVAINFRA/";
const content = document.querySelector("#service-page-content");
const error = document.querySelector("#service-page-error");

function setSocialMeta(property, value) {
  const tag = document.querySelector(`meta[property="${property}"]`) || document.createElement("meta");
  tag.setAttribute("property", property);
  tag.content = value;
  if (!tag.isConnected) document.head.appendChild(tag);
}

if (!service) {
  error.hidden = false;
  const robots = document.createElement("meta");
  robots.name = "robots";
  robots.content = "noindex";
  document.head.appendChild(robots);
} else {
  document.title = `${service.title} | LHS NovaInfra`;
  document.querySelector('meta[name="description"]').content = `${service.title}. ${service.text}`;
  const contactParams = new URLSearchParams({ servicio: serviceKey });
  const publicUrl = new URL(`servicio.html?${contactParams}`, publicBase).href;
  const canonical = document.createElement("link");
  canonical.rel = "canonical";
  canonical.href = publicUrl;
  document.head.appendChild(canonical);
  setSocialMeta("og:title", document.title);
  setSocialMeta("og:description", service.text);
  setSocialMeta("og:url", publicUrl);
  document.querySelectorAll("[data-service-contact]").forEach((link) => {
    link.href = `index.html?${contactParams}#contacto`;
  });
  document.querySelector("#service-page-title").textContent = service.title;
  document.querySelector("#service-page-description").textContent = service.text;
  const image = document.querySelector("#service-page-image");
  const imageSource = serviceImages[serviceKey];
  const smallImage = imageSource.replace(".webp", "-640.webp");
  document.querySelector("#service-page-image-mobile").srcset = smallImage;
  image.sizes = "100vw";
  image.srcset = `${smallImage} 640w, ${imageSource} 1280w`;
  image.src = imageSource;

  const navigation = document.querySelector("#service-page-navigation");
  const groups = document.querySelector("#service-page-groups");

  service.groups.forEach((group, index) => {
    const id = `categoria-${index + 1}`;
    const link = document.createElement("a");
    link.href = `#${id}`;
    link.textContent = group.title;
    navigation.appendChild(link);

    const section = document.createElement("section");
    section.className = "service-page-group";
    section.id = id;
    const heading = document.createElement("div");
    heading.className = "service-page-group-heading";
    heading.appendChild(createServiceGroupIcon(group.title, "service-group-icon"));
    const title = document.createElement("h2");
    title.textContent = group.title;
    heading.appendChild(title);
    section.appendChild(heading);

    const list = document.createElement("ul");
    group.items.forEach((item) => {
      const listItem = document.createElement("li");
      listItem.textContent = item;
      list.appendChild(listItem);
    });
    section.appendChild(list);
    groups.appendChild(section);
  });

  content.hidden = false;
  if (window.location.hash) {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }
}
