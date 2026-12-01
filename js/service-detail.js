import "./modules/navigation.js";
import { serviceDetails, createServiceGroupIcon } from "./modules/service-modal.js";

// Las claves coinciden con los enlaces de las tarjetas en index.html.
const serviceImages = {
  consultoria: "assets/images/energia-hidrocarburos-peru.png",
  bim: "assets/images/bim-tecnologia-peru.png",
  infraestructura: "assets/images/diseno-construccion-peru.png",
  industria: "assets/images/mineria-industria-peru.png",
  mantenimiento: "assets/images/electromecanica-mantenimiento-peru.png",
  ambiental: "assets/images/sostenibilidad-ambiental-peru.png",
};

const serviceKey = new URLSearchParams(window.location.search).get("servicio");
const service = Object.hasOwn(serviceDetails, serviceKey) ? serviceDetails[serviceKey] : null;
const content = document.querySelector("#service-page-content");
const error = document.querySelector("#service-page-error");

if (!service) {
  error.hidden = false;
} else {
  document.title = `${service.title} | LHS NovaInfra`;
  document.querySelector('meta[name="description"]').content = `${service.title}. ${service.text}`;
  const contactParams = new URLSearchParams({ servicio: serviceKey });
  document.querySelectorAll("[data-service-contact]").forEach((link) => {
    link.href = `index.html?${contactParams}#contacto`;
  });
  document.querySelector("#service-page-title").textContent = service.title;
  document.querySelector("#service-page-description").textContent = service.text;
  document.querySelector("#service-page-image").src = serviceImages[serviceKey];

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
