# LHS NOVA INFRA

Sitio corporativo estático de ingeniería, consultoría, BIM, construcción, mantenimiento y sostenibilidad. El proyecto usa HTML, CSS y JavaScript con módulos. Se puede servir directamente con GitHub Pages.

La URL pública usada para el SEO es [GitHub Pages](https://leebop12.github.io/LHS-NOVAINFRA/). Los cambios técnicos de este cierre se trabajan en la rama **mejora-visua-v1**.

## Ejecutar en local

Ejecuta en la carpeta del proyecto:

~~~powershell
python -m http.server 8000
~~~

Abre [la página de inicio](http://localhost:8000/) o [un detalle de ejemplo](http://localhost:8000/servicio.html?servicio=consultoria). El servidor HTTP permite que el navegador cargue los módulos JavaScript.

## Estructura

| Archivo o carpeta | Función |
| --- | --- |
| [index.html](index.html) | Portada, Nosotros, proceso, servicios, cuatro áreas, equipo, contacto, preguntas frecuentes y pie de página. |
| [servicio.html](servicio.html) | Plantilla pública para las seis fichas de servicio. |
| [politica-de-privacidad.html](politica-de-privacidad.html) | Borrador del aviso de privacidad, accesible desde Contacto y el pie de página. |
| [css/styles.css](css/styles.css) | Identidad corporativa, diseño adaptable, estados de foco y preferencias de movimiento. |
| [js/main.js](js/main.js) | Portada y animaciones, pestañas, proceso, paneles de áreas, carrusel de especialidades y contacto. |
| [js/modules/navigation.js](js/modules/navigation.js) | Menú compartido, sección activa y cierre con Escape. |
| [js/service-detail.js](js/service-detail.js) | Contenido, navegación interna, solicitud del servicio y metadatos de cada ficha. |
| [js/modules/service-modal.js](js/modules/service-modal.js) | Catálogo central de servicios y sus actividades. El nombre del archivo se conserva del diseño anterior. |
| [assets/](assets/) | Imágenes, símbolo y favicon, video y brochure PDF. |
| [sitemap.xml](sitemap.xml) / [robots.txt](robots.txt) | URLs públicas y configuración de rastreo para la publicación. |
| [netlify.toml](netlify.toml) / [scripts/preparar-netlify.mjs](scripts/preparar-netlify.mjs) | Compilación estática para Netlify con el dominio definitivo. |

## Contenido y mantenimiento

### Inicio y equipo

- Misión, Visión y Enfoque se exploran con pestañas. Las áreas aprobadas se muestran en un mosaico que se activa con el cursor, teclado o toque.
- Dirección muestra tres tarjetas fijas. Nuestro equipo muestra siete tarjetas con retrato en un carrusel con flechas y control de pausa.
- Las preguntas frecuentes presentan respuestas visibles en tarjetas.
- El brochure vigente en la web se sirve desde [assets/docs/brochure-lhs-novainfra-2026.pdf](assets/docs/brochure-lhs-novainfra-2026.pdf).
- Facebook, Instagram y TikTok están enlazados en el pie de página y en el acceso flotante. WhatsApp conserva su acceso independiente al formulario.

### Servicios

Las tarjetas enlazan a servicio.html con un parámetro de consulta. Para editar una ficha, actualiza serviceDetails en [js/modules/service-modal.js](js/modules/service-modal.js).

| Clave | Ficha | Actividades |
| --- | --- | ---: |
| consultoria | Ingeniería, consultoría y topografía | 30 |
| bim | BIM, gestión y dirección de proyectos | 30 |
| infraestructura | Diseño, construcción e infraestructura | 30 |
| industria | Minería, hidrocarburos, energía e industria | 30 |
| mantenimiento | Mantenimiento, suministro y equipamiento | 15 |
| ambiental | Ingeniería ambiental, residuos y sostenibilidad | 15 |

Si se agrega un servicio, actualiza sus enlaces, la opción del formulario, el catálogo, el mapa de imágenes de la ficha y el sitemap. Cada ficha conserva su propia URL y sus anclas de categorías.

### Contacto

- Siempre se solicitan nombre o empresa, servicio de interés y mensaje. La etapa y la ubicación son opcionales.
- **WhatsApp** viene seleccionado y requiere teléfono. **Correo** requiere una dirección de correo válida. Si se completa el dato opcional del otro canal, también se valida. Cambiar de canal conserva los valores.
- El enlace de WhatsApp abre un borrador mediante wa.me. El enlace de correo prepara un borrador mediante mailto. El visitante revisa y envía el mensaje desde su aplicación.
- Ambos canales requieren marcar la autorización de privacidad. El enlace al aviso se abre en otra pestaña y deja los campos intactos en la página original.
- El sitio carece de un servidor de formulario y de almacenamiento de consultas. Tampoco registra una copia de la selección de la casilla. Los destinos se editan en los atributos data-email y data-whatsapp del formulario y se mantienen alineados con los enlaces de contacto visibles.
- La ficha enlaza al formulario con la misma clave del servicio. Por ejemplo, index.html?servicio=bim#contacto preselecciona BIM.

## Medios y accesibilidad

| Recurso | Antes | Después | Reducción |
| --- | ---: | ---: | ---: |
| 15 imágenes en uso convertidas a WebP | 27,16 MB | 3,07 MB | 88,7 % |
| Video de portada | 10,62 MB | 5,35 MB | 49,7 % |

Las imágenes conservan su resolución. Los logotipos convertidos usan WebP sin pérdida. El video conserva sus ocho segundos, 1280 × 720 px, 24 fps y el formato MP4 con H.264. Se agregó una imagen de 1200 × 630 px para compartir y un favicon generado a partir del símbolo corporativo original.

La navegación incluye un enlace para saltar al contenido, estados visibles de foco y controles con teclado. Con movimiento reducido, el video queda pausado y se muestra la imagen de portada. Las animaciones también se reducen en tarjetas y en el carrusel.

## SEO y publicación

- Inicio incluye URL canónica, título, descripción y metadatos Open Graph en el HTML. Cada ficha válida añade su título, descripción y URL canónica al renderizarse con JavaScript.
- El sitemap contiene inicio y las seis URLs de servicio. Las fichas sin clave o con una clave inválida muestran un mensaje de salida y añaden noindex.
- Los rastreadores que no ejecutan JavaScript reciben metadatos genéricos de Servicios. Tras publicar, revisa una ficha renderizada en la herramienta de inspección de Search Console. Si las fichas presentan problemas de indexación o requieren vistas previas individuales, la evolución sugerida es prerenderizar sus seis URLs desde el mismo catálogo. [Google Search Central sobre JavaScript](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- En GitHub Pages el proyecto vive en una subcarpeta. Los buscadores consultan robots.txt en la raíz del host, no en la subcarpeta del repositorio. Envía el sitemap directamente desde Search Console o incorpora la referencia al robots.txt del host si puedes administrarlo. La compilación de Netlify genera el robots.txt para la raíz del dominio propio y actualiza las URLs absolutas de los HTML, js/service-detail.js y sitemap.xml. [Ubicación del robots.txt](https://developers.google.com/crawling/docs/robots-txt/create-robots-txt)
- El despliegue sigue la rama configurada en GitHub Pages. Los cambios de una rama local se reflejan en la URL pública cuando se publican en la fuente configurada.

## Preparar Netlify y el dominio

Ejecuta `node scripts/preparar-netlify.mjs` para generar la salida estática en dist/. Los archivos de origen conservan las referencias a GitHub Pages. La salida de Netlify usa https://lhsnovainfra.com/ para las URL canónicas, Open Graph, el sitemap y el robots.txt. Las vistas previas y despliegues de rama de Netlify incluyen noindex en sus páginas HTML.

Antes de poner en producción la web:

1. Conecta el repositorio a Netlify y selecciona la rama autorizada para publicar. La compilación y la carpeta pública se toman de netlify.toml. No se requiere instalar paquetes.
2. Cuando se apruebe el aviso, sustituye los datos pendientes, retira su marca de borrador y su noindex, y añade su URL al sitemap.
3. Añade lhsnovainfra.com en la configuración de dominio de Netlify. Con autorización, aplica en GoDaddy solo los registros web que indique Netlify. Conserva los registros del correo de Microsoft 365, incluidos MX, los registros TXT de autenticación y los CNAME de correo que estén configurados. [Dominios con DNS externo en Netlify](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/)
4. Comprueba HTTPS, el dominio primario y las redirecciones. Envía el sitemap del dominio definitivo a Search Console y revisa una ficha de servicio renderizada.

### Privacidad y servicios externos

El sitio carga Poppins mediante Google Fonts y ofrece enlaces externos a WhatsApp y redes sociales. El correo se prepara en la aplicación del visitante. La inspección del código no mostró cookies propias, scripts de analítica ni almacenamiento local de consultas. El borrador distingue estos servicios de la información que la empresa recibe cuando el visitante contacta.

## Comprobación antes de publicar

1. Abre el inicio y una ficha de servicio en móvil y escritorio. Recorre el menú, las pestañas y los paneles de áreas con Tab, Enter y Escape.
2. Desde cada ficha, pulsa Solicitar este servicio y comprueba la opción preseleccionada. Verifica los requisitos de WhatsApp y correo, el rechazo del formulario con la casilla desmarcada y la conservación de los campos al abrir la política en otra pestaña.
3. Prueba el control de pausa del video y activa movimiento reducido para comprobar la portada estática. Revisa la consola y las solicitudes de red del navegador.
4. Tras el despliegue, abre sitemap.xml y revisa el rastreo de una ficha válida. Confirma la recepción de una consulta con el equipo responsable.

## Pendientes de aprobación

- Completar las 15 actividades faltantes de Mantenimiento y las 15 de Ingeniería ambiental.
- Confirmar quién ocupa Jefe de Proyectos: comparte la fotografía publicada en Gerencia de proyecto.
- Confirmar los canales, el horario de atención y la persona responsable de recibir consultas. Probar la recepción con esa persona.
- Aprobar el aviso y confirmar razón social y domicilio, canal para ejercer derechos, conservación, medidas aplicadas, proveedores, transferencias y registro del banco de datos si corresponde.
