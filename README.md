# LHS NOVA INFRA - Sitio web corporativo

Sitio web corporativo para LHS NOVA INFRA, desarrollado con HTML, CSS y JavaScript puro. La página principal reúne las secciones de la empresa y una página reutilizable muestra los detalles de cada servicio.

No usa React, Angular, Vue, Bootstrap ni Tailwind. La idea es mantener una web clara, profesional, rápida y fácil de mantener.

## Objetivo

Presentar la empresa, sus servicios, áreas principales, enfoque técnico, proyectos, equipo, clientes y canales de contacto.

## Estructura actual

```text
LHS NOVAINFRA/
├── index.html
├── servicio.html
├── README.md
├── assets/
│   ├── docs/
│   │   └── brochure-lhs-novainfra-2026.pdf
│   ├── icons/
│   ├── images/
│   └── videos/
├── css/
│   └── styles.css
└── js/
    ├── main.js
    ├── service-detail.js
    └── modules/
        ├── navigation.js
        └── service-modal.js
```

## Archivos principales

### `index.html`

Contiene la estructura general de la web:

- header y navegación;
- hero;
- nosotros;
- preguntas tipo rompecabezas;
- servicios;
- áreas;
- proyectos;
- clientes;
- equipo;
- contacto;
- footer.

Cada tarjeta de servicio enlaza a `servicio.html` con su clave en la dirección.

### `servicio.html` y `js/service-detail.js`

La página reutilizable muestra la imagen, descripción y categorías del servicio seleccionado. La navegación permite ir a cada categoría y regresar al listado o al formulario de contacto. Al solicitar un servicio, el formulario selecciona la opción correspondiente. La descripción para buscadores se actualiza con los datos existentes del servicio; aún depende de JavaScript.

### `css/styles.css`

Contiene el diseño visual:

- colores corporativos;
- layout responsive;
- tarjetas;
- carruseles;
- página de detalles de servicios;
- formulario;
- footer;
- animaciones;
- estados hover y active.

Por ahora no se dividio el CSS porque todavía es manejable y mantenerlo junto ayuda a controlar el diseño general.

### `js/main.js`

Es el punto de entrada principal del JavaScript.

Controla:

- menú responsive;
- video del hero;
- efectos al hacer scroll;
- animaciones reveal;
- carruseles;
- puzzle de preguntas;
- carrusel automático del equipo;
- formulario que prepara un correo y ofrece WhatsApp como alternativa.

El script en `index.html` se carga así:

```html
<script type="module" src="js/main.js"></script>
```

### Equipo y confianza

La sección presenta una tarjeta por cargo con imágenes referenciales. El carrusel avanza lentamente y cuenta con controles para detenerlo o desplazarse; si el dispositivo solicita movimiento reducido, comienza pausado.

Para actualizar un integrante, busca su cargo en `index.html` dentro de `#equipo`. Cuando el cliente proporcione su nombre y autorice la fotografía, agrega el nombre como `<p class="people-name">Nombre confirmado</p>` antes del cargo y actualiza el `src` y el texto alternativo de la imagen. Retira la etiqueta «Imagen referencial» solo cuando corresponda.

### `js/modules/navigation.js`

Controla el menú adaptable y la barra de navegación compartidos por ambas páginas.

### `js/modules/service-modal.js`

Conserva los datos de los servicios y los iconos de las categorías:

- datos de cada servicio;
- subtitulos y actividades internas;
- iconos SVG de las categorías.

## Detalles de servicios

Se usa una sola página `servicio.html` para los seis servicios. Por ejemplo, `servicio.html?servicio=consultoria` muestra Ingeniería, consultoría y topografía. Si la clave no existe, la página ofrece volver al listado.

El archivo `js/service-detail.js` lee la clave, selecciona la imagen y muestra las categorías e ítems definidos en `js/modules/service-modal.js`. El nombre de este último se conserva por compatibilidad con la estructura anterior.

## Cómo agregar o editar un servicio

Editar:

```text
js/modules/service-modal.js
```

Buscar:

```js
export const serviceDetails = { ... }
```

Cada servicio tiene está forma:

```js
consultoria: {
  number: "01",
  title: "Nombre del servicio",
  text: "Descripcion general.",
  groups: [
    {
      title: "Subtitulo",
      items: [
        "Actividad 1.",
        "Actividad 2."
      ]
    }
  ]
}
```

La clave debe coincidir con el parámetro `servicio` del enlace de la tarjeta en `index.html` y con la imagen de `js/service-detail.js`.

Ejemplo:

```html
<a class="service-card" href="servicio.html?servicio=consultoria">
```

Debe existir:

```js
consultoria: { ... }
```

## Cómo cambiar contenido frecuente

### Cambiar imágenes

Las imágenes están en:

```text
assets/images/
```

Si cambias el nombre de una imagen, también debes actualizar su ruta en `index.html` o `css/styles.css`.

### Cambiar video del inicio

Editar en `index.html`:

```html
<source src="assets/videos/Video-Ingenieros caminando por OBRA.mp4" type="video/mp4">
```

### Cambiar brochure

Reemplazar:

```text
assets/docs/brochure-lhs-novainfra-2026.pdf
```

Si mantienes ese nombre, no necesitas cambiar rutas.

### Destino del formulario de contacto

El formulario prepara un correo dirigido a `proyectos@lhsnovainfra.com`. Al enviarlo, abre la aplicación de correo configurada en el dispositivo con los campos del formulario en el asunto y el mensaje. El visitante debe revisar el borrador y pulsar Enviar.

El destinatario se define en `index.html`:

```html
<form class="contact-form contact-form-panel" data-email="proyectos@lhsnovainfra.com">
```

Esta solución funciona sin servidor. Para que la web envíe el formulario directamente sin abrir una aplicación de correo, se necesitaría conectar un servicio de formularios o un backend.

### Cambiar redes sociales

Facebook e Instagram ya enlazan a las cuentas oficiales confirmadas. LinkedIn sigue como enlace provisional a contacto hasta recibir su URL. WhatsApp se mantiene como botón flotante y como alternativa desde el formulario:

```html
<a class="social-link" href="#contacto" aria-label="LinkedIn pendiente">
```

Cuando el cliente confirme LinkedIn, reemplazar el `href="#contacto"` de ese icono por su URL oficial. Recomendación:

- guardar los logos en `assets/images/` o crear `assets/icons/` si serán varios;
- usar archivos `.svg` oficiales cuando existan;
- enlazar cada red con su URL final;
- no publicar redes que todavía no estén activas.

## Decisiones técnicas

### Organización de los servicios

La información de los seis servicios está en un solo módulo. La página de detalles reutiliza esos datos y muestra solo las actividades disponibles; los servicios que aún tienen 15 ítems se completarán cuando el cliente entregue los restantes.

`index.html` conserva las secciones principales y `servicio.html` ofrece una vista más amplia para leer cada servicio. La misma página sirve para los seis, sin duplicar su contenido.

### Por qué no se dividio `styles.css`

El CSS es grande, pero aun se entiende como un sistema visual completo. Por ahora es mejor mantenerlo centralizado.

## Publicación en internet

La estructura funciona correctamente en HTTPS y hosting estático.

Compatible con:

- GitHub Pages;
- Netlify;
- Vercel;
- hosting tradicional;
- cualquier servidor que publique archivos estáticos.

Importante:

- subir `index.html`, `servicio.html`, `css/`, `js/` y `assets/`;
- conservar las rutas relativas;
- publicar desde la raíz del proyecto;
- probar con Live Server o servidor local, no solo con doble clic al HTML.

## Datos confirmados por el cliente

- WhatsApp: `+51 918 779 144`.
- Teléfono: `+51 910 326 494`.
- Correos: `lhsnovainfra@gmail.com` y `proyectos@lhsnovainfra.com`.
- Dirección: Cal. 6, Mza. C, Lote 5, Alameda 1, Lurigancho, Lima.
- RUC: `20616696336`.
- Facebook: `https://www.facebook.com/share/1KS5e29gyu/`.
- Instagram: `https://www.instagram.com/proyectos.novainfra/`.

## Datos que faltan pedir al cliente

Estos datos reemplazan placeholders o información provisional de la web.

### Identidad y marca

- Confirmar si el logo y la paleta actual son los definitivos: azul `#002B45`, verde `#2E7D32` y blanco `#FFFFFF`.
- Confirmar si el nombre se escribe siempre como `LHS NOVA INFRA` o `LHS NOVAINFRA`.
- Favicon o isotipo para la pestaña del navegador.

### Contacto real

- Confirmar el horario provisional: lunes a viernes, de 9:00 a. m. a 6:00 p. m.
- Persona o área que recibirá los mensajes del formulario.

### Redes sociales

- URL oficial de LinkedIn y confirmar si se publicará.
- Confirmar que Facebook e Instagram se pueden mostrar públicamente.
- Confirmar las redes adicionales que sí usarán, si las hubiera.

### Clientes y proyectos

- Logos reales de clientes o aliados autorizados para publicación.
- Fotos reales de obras, supervisión, equipo, maquinaria o campo.
- Nombres de proyectos que sí se puedan mencionar.
- Breve descripción de cada proyecto: ubicación, servicio realizado y resultado.
- Confirmar si se deben ocultar clientes o proyectos por confidencialidad.

### Equipo

- Fotos reales de gerentes, ingenieros o responsables principales.
- Nombre, cargo y una frase corta por persona.
- Confirmar si quieren mostrar personas reales o solo equipo general.

### Servicios

- Confirmar lista final de servicios.
- Actividades específicas que quieren ofrecer en cada servicio.
- Servicios más importantes para poner primero.
- Servicios que todavía no quieren publicar.

### Documentos y publicación

- Mantener actualizado el brochure PDF de 2026 cuando el cliente entregue una nueva versión.
- Dominio deseado, por ejemplo `lhsnovainfra.com`.
- Hosting elegido o presupuesto para hosting.
- Confirmar si desean correo corporativo con dominio propio.
- Confirmar textos legales básicos: privacidad, uso de datos y copyright.

## Pendientes recomendados

### Prioridad alta

- Confirmar LinkedIn, horario y responsable de atender mensajes.
- Reemplazar clientes placeholder por logos reales.
- Reemplazar imágenes referenciales por fotos reales cuando existan.
- Confirmar los cargos de dirección de la web frente al organigrama del brochure.

### Prioridad media

- Optimizar imágenes pesadas a `.webp`.
- Preparar favicon oficial.
- Agregar Open Graph cuando exista dominio final.

### Prioridad baja

- Dividir CSS si el proyecto crece más.
- Crear más módulos JS solo si aparecen nuevas funciones grandes.
- Evaluar páginas adicionales solo cuando el contenido lo justifique.

## Validación rápida

```bash
node --check js/main.js
node --check js/modules/service-modal.js
node --check js/service-detail.js
```

## Git

```bash
git status
git add .
git commit -m "Mejora los detalles de servicios"
```

## Avance de esta rama

**Objetivo:** Aplicar las observaciones más recientes del cliente.

**Avance:** Se sustituyó el rompecabezas por tarjetas interactivas, se ajustó el contenido indicado para servicios, y se mejoraron la navegación, los iconos y las imágenes del equipo. Se incorporaron dos ondas al botón flotante de WhatsApp y dos anillos estáticos cuando se solicita movimiento reducido. Se añadieron fotografías de integrantes, se organizó Dirección en tres tarjetas fijas y el carrusel quedó dedicado a las 16 especialidades. Los footers usan el logo actualizado con sostenibilidad y contorno blanco; se retiraron tres logos antiguos sin referencias.

**Commits destacados:** bbe3b36, 177d15a.
