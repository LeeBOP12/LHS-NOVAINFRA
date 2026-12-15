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
| [politica-de-privacidad.html](politica-de-privacidad.html) | Política de privacidad, accesible desde Contacto y el pie de página. |
| [css/styles.css](css/styles.css) | Identidad corporativa, diseño adaptable, estados de foco y preferencias de movimiento. |
| [js/main.js](js/main.js) | Portada y animaciones, pestañas, proceso, paneles de áreas, carrusel de especialidades y contacto. |
| [js/modules/navigation.js](js/modules/navigation.js) | Menú compartido, sección activa y cierre con Escape. |
| [js/service-detail.js](js/service-detail.js) | Contenido, navegación interna, solicitud del servicio y metadatos de cada ficha. |
| [js/modules/service-modal.js](js/modules/service-modal.js) | Catálogo central de servicios y sus actividades. El nombre del archivo se conserva del diseño anterior. |
| [assets/](assets/) | Imágenes, símbolo y favicon, video y brochure PDF. |
| [sitemap.xml](sitemap.xml) / [robots.txt](robots.txt) | URLs públicas y configuración de rastreo para la publicación. |
| [netlify.toml](netlify.toml) / [scripts/preparar-netlify.mjs](scripts/preparar-netlify.mjs) | Configuración y compilación estática de producción. |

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
- WhatsApp abre la consulta mediante wa.me y el correo mediante mailto. El visitante revisa y envía el mensaje desde su aplicación.
- Ambos canales requieren marcar la autorización de privacidad. El enlace al aviso se abre en otra pestaña y deja los campos intactos en la página original.
- El sitio carece de un servidor de formulario y de almacenamiento de consultas. Tampoco registra una copia de la selección de la casilla. Los destinos se editan en los atributos data-email y data-whatsapp del formulario y se mantienen alineados con los enlaces de contacto visibles.
- La ficha enlaza al formulario con la misma clave del servicio. Por ejemplo, index.html?servicio=bim#contacto preselecciona BIM.

## Rendimiento y accesibilidad

- La portada precarga una imagen AVIF adaptable con respaldo WebP. El navegador solicita una sola variante. El video H.264 sin audio se solicita cuando la portada está a la vista, después de la carga inicial. Se usa 360p en pantallas pequeñas y 720p en escritorio.
- El ahorro de datos, las conexiones 3G o más lentas y la preferencia de movimiento reducido conservan la portada estática por defecto. En los dos primeros casos se puede iniciar el video manualmente. El reproductor se pausa al salir de la portada o al ocultar la pestaña.
- Las fotos del proceso, de la presentación y de los servicios destacados ofrecen AVIF con respaldo WebP. Los logos eligen resolución mediante `srcset`. Los retratos y las imágenes fuera del primer pantallazo conservan dimensiones intrínsecas y carga diferida donde corresponde. El PNG original del símbolo queda como recurso de edición. El favicon y la imagen de Open Graph conservan su propio formato.
- Poppins se sirve en WOFF2 desde el sitio con solo los pesos utilizados. Se prioriza el peso del titular de inicio y se usa `font-display: swap`. La licencia está en [assets/fonts/poppins-5.2.7/OFL.txt](assets/fonts/poppins-5.2.7/OFL.txt).
- El carrusel crea sus copias al abrir «Nuestro equipo» y suspende su bucle cuando está fuera de pantalla, al ocultar la pestaña y durante las pausas de interacción. La navegación incluye un enlace para saltar al contenido, estados de foco y controles de teclado.
- El brochure se revisa como descarga independiente. Su peso no incide en la carga inicial de las páginas.

En la última pasada de Lighthouse 12.8.2, la mediana de tres cargas frías del inicio móvil pasó de 94 a 95 en rendimiento, de 882 a 431 KB transferidos y de 3,00 a 2,74 s de LCP. El título principal sigue siendo el elemento LCP y la meta de 2,5 s queda pendiente en el perfil móvil simulado. Las cifras se midieron sobre la compilación estática local. El INP queda pendiente de medición con usuarios reales.

## SEO y publicación

- Inicio incluye URL canónica, título, descripción y metadatos Open Graph en el HTML. Cada ficha válida añade su título, descripción y URL canónica al renderizarse con JavaScript.
- El sitemap contiene inicio y las seis URLs de servicio. Las fichas sin clave o con una clave inválida muestran un mensaje de salida y añaden noindex.
- Los rastreadores que no ejecutan JavaScript reciben metadatos genéricos de Servicios. Tras publicar, revisa una ficha renderizada en la herramienta de inspección de Search Console. Si conviene prerenderizar, genera los seis documentos estáticos desde el mismo catálogo y preserva las URLs actuales y la preselección del formulario. Las rutas nuevas requerirían definir redirecciones o reescrituras para las URLs anteriores. [Google Search Central sobre JavaScript](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- En GitHub Pages el proyecto vive en una subcarpeta. Los buscadores consultan robots.txt en la raíz del host, no en la subcarpeta del repositorio. Envía el sitemap directamente desde Search Console o incorpora la referencia al robots.txt del host si puedes administrarlo. La compilación de Netlify genera el robots.txt para la raíz del dominio propio y actualiza las URLs absolutas de los HTML, js/service-detail.js y sitemap.xml. [Ubicación del robots.txt](https://developers.google.com/crawling/docs/robots-txt/create-robots-txt)
- El despliegue sigue la rama configurada en GitHub Pages. Los cambios de una rama local se reflejan en la URL pública cuando se publican en la fuente configurada.

## Compilación local y alojamiento

Usa Node.js 22. Desde la raíz, instala las herramientas de compilación y genera el sitio estático.

```sh
npm ci
npm run build
python -m http.server 8080 --directory dist
```

Abre `http://localhost:8080`. La compilación minifica HTML, CSS y JavaScript en `dist/` y usa `https://lhsnovainfra.com/` en las URLs públicas. Se puede seguir sirviendo la raíz para editar el HTML, CSS y JavaScript originales. Vuelve a compilar después de cambiar de rama para actualizar `dist/`.

| Alojamiento | Configuración |
| --- | --- |
| Netlify | `netlify.toml` fija Node.js 22, `npm run build` y el directorio `dist`. La variable `CONTEXT` distingue despliegues de producción y vistas previas. |
| Cloudflare Pages | Configura Node.js 22, el comando `npm run build` y el directorio de salida `dist`. Define `SITE_INDEXABLE=1` solo para el entorno de producción cuando se apruebe el dominio. Las vistas previas mantienen `noindex`. |
| Otros alojamientos estáticos | Sirve `dist/` en la raíz del dominio aprobado. Si el servidor ignora `_headers`, configura sus reglas equivalentes y la compresión de texto en el servidor. Para una vista previa, compila con `CONTEXT=deploy-preview`. |

`_headers` lo leen Netlify y Cloudflare Pages. La compilación versiona la hoja CSS con un hash de su contenido y actualiza su referencia en los tres documentos HTML. La hoja y las fuentes en rutas versionadas admiten un año de caché inmutable. JavaScript se revalida en cada visita. Las imágenes, el video y el PDF se vuelven a validar tras una hora. El servidor de pruebas negoció Gzip o Brotli para HTML, CSS y JavaScript. Comprueba `Content-Encoding` y `Cache-Control` en las respuestas del dominio cuando se autorice su publicación. [Netlify](https://docs.netlify.com/manage/routing/headers/) · [Cloudflare Pages](https://developers.cloudflare.com/pages/configuration/headers/)

Antes de poner la web en producción:

1. Confirma el dominio y los accesos, y elige la rama autorizada en el proveedor.
2. Verifica que la política de privacidad se abra desde el formulario de contacto y el pie de página.
3. Con autorización, aplica en GoDaddy los registros web que indique el proveedor. Conserva los registros del correo de Microsoft 365 y sus registros de autenticación. [Dominios con DNS externo en Netlify](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/)
4. Comprueba HTTPS, el dominio primario, las redirecciones, el caché y la compresión. Envía el sitemap definitivo a Search Console y revisa el contenido renderizado de las fichas.

### Privacidad y servicios externos

El sitio sirve Poppins localmente y ofrece enlaces externos a WhatsApp y redes sociales. El correo se prepara en la aplicación del visitante. La inspección del código no mostró cookies propias, scripts de analítica ni almacenamiento local de consultas. La política distingue estos servicios de la información que la empresa recibe cuando el visitante contacta.

## Comprobación antes de publicar

1. Abre el inicio y una ficha de servicio en móvil y escritorio. Recorre el menú, las pestañas y los paneles de áreas con Tab, Enter y Escape.
2. Desde cada ficha, pulsa Solicitar este servicio y comprueba la opción preseleccionada. Verifica los requisitos de WhatsApp y correo, el rechazo del formulario con la casilla desmarcada y la conservación de los campos al abrir la política en otra pestaña.
3. Prueba el control de pausa del video y activa movimiento reducido para comprobar la portada estática. Revisa la consola y las solicitudes de red del navegador.
4. Tras el despliegue, abre sitemap.xml y revisa el rastreo de una ficha válida. Confirma la recepción de una consulta con el equipo responsable.

## Seguimiento del sitio

- Completar las 15 actividades faltantes de Mantenimiento y las 15 de Ingeniería ambiental.
- Confirmar quién ocupa Jefe de Proyectos: comparte la fotografía publicada en Gerencia de proyecto.
- Confirmar los canales, el horario de atención y la persona responsable de recibir consultas. Probar la recepción con esa persona.
- Mantener actualizada la política a medida que la empresa documente sus datos de privacidad y sus prácticas de tratamiento.
