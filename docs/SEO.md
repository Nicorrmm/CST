# SEO técnico de somoscst.com

Qué tiene el sitio para que Google lo entienda, y los pasos que solo puede
hacer Nico (son de su cuenta de Google y de su DNS en Cloudflare).

## Lo que ya hace el sitio solo

- **Título y descripción propios en cada página y en cada idioma.** Títulos de
  60 caracteres o menos y descripciones de 160 o menos, que es lo que Google
  muestra sin cortar.
- **Canonical y hreflang.** Cada página dice cuál es su dirección oficial
  (somoscst.com) y que /es y /en son la misma página en dos idiomas, para que
  Google no las tome por contenido repetido.
- **Sitemap** en `/sitemap.xml`, armado solo desde los datos: si se agrega un
  servicio, aparece ahí sin tocar nada.
- **robots.txt** en `/robots.txt`: deja entrar a todo menos `/api/` (por ahí
  llegan los formularios, no son páginas) y señala el sitemap. Las páginas
  privadas (`/tu-proyecto`, `/lab`) llevan noindex en la propia página.
- **Datos estructurados (JSON-LD)**, que es la ficha que Google lee por
  dentro:
  - El negocio (`ProfessionalService`): nombre, logo, WhatsApp, horario,
    ciudad, países que atiende, idiomas y la lista de servicios con su página.
  - El sitio (`WebSite`).
  - Cada servicio con sus planes y precios (`Service` y `Offer`).
  - El demo gratis como oferta de $0 (`Offer`).
  - Preguntas frecuentes (`FAQPage`) y migas de pan (`BreadcrumbList`).
  - Nada de reseñas ni calificaciones: no se inventan.
- **Imagen para compartir** de 1200 × 630 en cada página, también la del demo.
- **Ícono en PNG** (`/apple-icon`) para el iPhone y para el logo que pide
  Google, y **manifiesto** (`/manifest.webmanifest`) con nombre, ícono y color.
- **`/llms.txt`**: un resumen en texto plano para los buscadores con IA. Este
  archivo se actualiza a mano si cambian precios, nombre o páginas.

## Los pasos de Nico

### 1. Google Search Console (gratis)

Es el panel donde Google te dice qué páginas tiene, con qué búsquedas te
encuentran y si algo falla.

1. Entra a <https://search.google.com/search-console> con
   estoes.cst@gmail.com.
2. Toca **Agregar propiedad** y elige **Dominio**. Escribe `somoscst.com`.
3. Google te da un registro **TXT**. Cópialo.
4. En Cloudflare, en el dominio somoscst.com, ve a **DNS → Records → Add
   record**, tipo **TXT**, nombre `@`, y pega el valor. Guarda.
   (Esto solo agrega una línea: no cambia nada de cómo carga la página.)
5. Vuelve a Search Console y toca **Verificar**. Puede tardar unos minutos.
6. En el menú, entra a **Sitemaps**, escribe `sitemap.xml` y toca **Enviar**.
7. En **Inspección de URLs**, pega `https://somoscst.com/es/demo` y toca
   **Solicitar indexación**. Haz lo mismo con `https://somoscst.com/es`.

### 2. Bing Webmaster Tools (gratis, 2 minutos)

Bing también alimenta a otros buscadores y asistentes con IA.

1. Entra a <https://www.bing.com/webmasters> con la misma cuenta de Google.
2. Elige **Importar desde Google Search Console**. Trae el sitio y el
   sitemap solos.

### 3. Revisar los datos estructurados

1. Abre <https://search.google.com/test/rich-results>.
2. Pega `https://somoscst.com/es` y luego `https://somoscst.com/es/demo`.
3. Debe salir sin errores. Los avisos amarillos no impiden nada.

### 4. Perfil de empresa en Google (opcional, gratis)

Es la ficha que sale en Google Maps. Ayuda mucho a aparecer en "páginas web
en Bogotá". Se crea en <https://business.google.com> con estoes.cst@gmail.com.
Google la verifica con un video o una llamada. Si CST no atiende en un local,
se marca como negocio que atiende a domicilio o a distancia y no se muestra la
dirección.
