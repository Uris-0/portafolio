# Portafolio — Jesús Uriel Castañeda Rivera

Portafolio web profesional individual (Proyecto U3). Funciona como carta de presentación técnica ante reclutadores y clientes:
quién soy, qué proyectos he construido, con qué tecnologías y cómo contactarme.

**Sitio publicado:** https://uris-0.github.io/portafolio/

![Vista de escritorio del portafolio](docs/capturas/escritorio.webp)

## Secciones

| Sección | Contenido |
|---|---|
| **Hero** | Nombre, especialización, propuesta de valor en dos líneas, botón para descargar el CV en PDF y enlaces a contacto y GitHub. |
| **Proyectos** | 4 tarjetas con captura o diagrama, problema resuelto, etiquetas del stack y estado del repositorio (el código de estos proyectos todavía es privado). |
| **Caso de estudio** | Modal del brazo robótico con arquitectura, retos técnicos y métricas. Se abre también con [`#caso-brazo`](https://uris-0.github.io/portafolio/#caso-brazo). |
| **Stack tecnológico** | Habilidades agrupadas por área (lenguajes, web y móvil, bases de datos, hardware/IoT, herramientas, forma de trabajo), sin barras de porcentaje. |
| **Trayectoria** | Formación en ISC (ITESI), experiencia y proyecto institucional, en una línea de tiempo. |
| **Contacto** | Formulario con validación en JavaScript y enlaces a correo, GitHub y LinkedIn. |

![Caso de estudio en modal](docs/capturas/caso-de-estudio.webp)

## Diseño responsivo (mobile-first)

Los estilos base son para teléfono y se amplían con `min-width` en 640 px (tableta), 900 px (escritorio) y 1200 px (monitor grande).
El menú se vuelve hamburguesa en pantallas angostas y el modal ocupa toda la pantalla en el teléfono.

<img src="docs/capturas/movil.webp" alt="Dos vistas del portafolio en un teléfono de 390 px de ancho" width="560">

## Tecnologías

- **HTML5** semántico: `header`, `nav`, `main`, `section`, `article`, `figure`, `dialog`, `footer`.
- **CSS3**: variables, Grid, Flexbox, `clamp()`, `color-mix()`, media queries mobile-first, `prefers-reduced-motion`.
- **JavaScript** sin frameworks ni dependencias: menú móvil, enlace activo con `IntersectionObserver`, modal accesible con `<dialog>` y validación del formulario.
- Fuentes Space Grotesk y JetBrains Mono (Google Fonts, `display=swap`).
- Publicado en **GitHub Pages**.

## Rendimiento y accesibilidad

- Fotos en **WebP** (276 KB entre las 8 del brazo); diagramas en **SVG**. Todas las imágenes llevan `alt`, `width`/`height` y `loading="lazy"`.
- Enlace "Saltar al contenido", foco visible, `aria-expanded` en el menú, errores del formulario con `aria-live` y `aria-invalid`.
- El modal devuelve el foco al botón que lo abrió y se cierra con Esc, con la ×, o con un clic fuera del panel.

## Formulario de contacto

GitHub Pages no ejecuta código del lado del servidor, así que el formulario valida en el cliente (nombre, formato de correo,
asunto y mensaje de al menos 20 caracteres) y luego abre el cliente de correo del visitante con el mensaje ya escrito.

## Estructura

```
portafolio/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── icons/favicon.svg
│   └── img/proyectos/      fotos WebP y diagramas SVG
└── docs/
    ├── CV_Jesus_Uriel_Castaneda_Rivera.pdf
    ├── cv.html             fuente del CV
    └── capturas/           imágenes de este README
```

## Ejecutar en local

```bash
python3 -m http.server 8000
```

Luego abrir http://localhost:8000.

Para regenerar el CV en PDF a partir de `docs/cv.html` (con cualquier navegador basado en Chromium):

```bash
brave-browser --headless=new --no-pdf-header-footer --print-to-pdf=docs/CV_Jesus_Uriel_Castaneda_Rivera.pdf docs/cv.html
```

## Referencias de diseño

Analizadas en clase: [Brittany Chiang](https://brittanychiang.com/) (secciones numeradas y navegación fija),
[Bruno Simon](https://bruno-simon.com/), [Tobias van Schneider](https://vanschneider.com/),
[Malika Favre](https://www.malikafavre.com/) y [Rozana Montiel](https://rozanamontiel.com/).

---

Jesús Uriel Castañeda Rivera · Ingeniería en Sistemas Computacionales · ITESI
