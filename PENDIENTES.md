# Pendientes · CST

Todo dato o decisión que falta. Cada `[PENDIENTE: …]` del código debe estar aquí.

## Decisiones de Nico (bloquean fases)

| # | Pendiente | Bloquea | Desde |
|---|---|---|---|
| 3 | ¿Se conserva la versión en inglés (`/en`)? | Fase 4 | 23-nov-2026 |
| 4 | ~~Logo~~ **Elegido el 10 · Suave** (23-nov-2026). Antes: Nico propuso **una sola línea continua que une C → S → T** (la C conecta abajo con la S, la S conecta arriba con la T), pensada para animarse dibujándose. Reemplaza al logo «Señal». Definir si la Fase 3B explora solo variaciones de esta idea | Fase 3 | 23-nov-2026 |
| 7 | Borrar lo que queda del logo «Señal»: la carpeta `Marketing/cst/logo/` y los colores viejos (`--color-azul`, `--color-amarillo`, `--color-niebla`) que solo usa `/lab`. El sitio ya no los usa (Fase 4). **Esperando OK de Nico para borrar** | Limpieza | 23-nov-2026 |
| 8 | ~~Favicon~~ **Decidido** (16-dic-2026): «Suave compacto» en blanco sobre cuadro negro cálido. También es la foto de perfil (`Marketing/cst/logo-suave/cst-foto-perfil.svg`) | — | 23-nov-2026 |
| 9 | ~~Paleta y letra~~ **Decidido** (16-dic-2026): logo negro cálido `#1C1A17`, fondo blanco total `#FFFFFF`, secciones `#F5F5F5`, texto secundario `#5F5F5F`, botones y enlaces negros, rojo `#D41F1F` solo para avisos. Letra opción 2: Unbounded + Instrument. Ya no hay paletas A/B/C | — | 23-nov-2026 |
| 5 | Servicios definitivos. **Desde el 18-dic-2026** el sitio tiene "Software a medida" (con CST Pro) y "Rediseño" pasó a llamarse "Renovación web", según la hoja «CST · Planes y precios 2027». Falta decidir si va "Automatizaciones y CRM" | Fase 4 | 23-nov-2026 |
| 6 | Nombre del repo renombrado (propuesta `cst-web`) | Fase 2 | 23-nov-2026 |

## Datos que me tienes que dar

- [ ] Videos originales de clientes con autorización escrita (Eclipse Perfumería, resto)
- [ ] Lista de clientes y qué se hizo para cada uno
- [ ] Fotos tuyas y del equipo
- [ ] Link del perfil de Google Business
- [ ] Tiempo de respuesta real por WhatsApp
- [x] ~~Rangos de precios para la FAQ~~ Hoja «CST · Planes y precios 2027», aprobada por Nico el 18-dic-2026
- [x] ~~Tiempos de entrega por plan~~ **No se publican** (Nico, 18-dic-2026): se acuerdan en la reunión. El sitio lo dice en precios, en cada servicio y en una pregunta frecuente, sin cifras
- [x] ~~Frase del manifiesto "No hacemos apps…"~~ Ahora dice "No hacemos apps para celular, ni logos, ni manejo de redes sociales", para no contradecir Software a medida (18-dic-2026)
- [x] ~~Extras viejos y cuotas con Addi~~ Quedan fuera: no tienen precio en la hoja 2027 (18-dic-2026)
- [ ] Correo oficial de CST (el de NovaWeb se quitó del sitio; mientras tanto el contacto es solo WhatsApp). Va en `src/data/site.ts` → `contact.email`
- [ ] NIT o cédula del responsable de datos (política de datos personales) — ya existe la página `/privacidad` (fase 12) sin ese número; si el abogado dice que va, se agrega ahí
- [ ] Correo de CST en la política de datos: `/privacidad` lo muestra solo cuando `contact.email` tenga valor. El de empresa es estoes.cst@gmail.com; ponerlo en `site.ts` también lo muestra en el pie y en contacto, así que se decide con Valentina (marca)
- [x] ~~Enlace de la página de citas de Google Calendar para la cita del demo~~ Nico la creó el 22-dic-2026 (Meet, mínimo 48 h, máximo 30 días, pide teléfono/WhatsApp). Está en `src/data/site.ts` → `AGENDA_URL`. Es el enlace corto, así que sale como botón; si algún día se quiere la agenda dentro de la página, pegar ahí el enlace largo (calendar.google.com/calendar/appointments/…)
- [ ] Confirmar: ¿el dominio es del cliente? (sección "Por qué CST"). El código sí: la hoja 2027 dice que el cliente recibe acceso al repositorio y puede irse cuando quiera

## Recordatorios

- **Dominio propio `somoscst.com`** (19-dic-2026): comprado en Cloudflare, conectado al proyecto `cst` de Vercel, `www` → 308 al apex. El sitio ya se presenta con esa dirección (`URL_SITIO`). Falta: Search Console (propiedad nueva + sitemap) y decidir si `somoscst.vercel.app` y `estudionovaweb.com` pasan a redirigir a `somoscst.com`.
- `estudionovaweb.com` vence el **21-sep-2027** y **Nico decidió no renovarlo** (19-dic-2026). Hasta esa fecha sigue sirviendo el sitio; quitarlo de Vercel se decide aparte.
- `estudionovaweb.com` tiene **reenvío de correo** (MX de Namecheap): no tocar esos registros.
- Textos legales: `[REVISAR CON ABOGADO]` antes de publicar.
- **Formularios en la web (fase 12, 20-dic-2026)**: demo gratis en `/demo`, briefs en `/es/tu-proyecto/brief/…`, datos del negocio en `/es/tu-proyecto/datos`. Para que las respuestas lleguen a Google faltan pasos de Nico en su cuenta: hoja + Apps Script + clave, Turnstile en Cloudflare y 4 variables en Vercel. Paso a paso en `docs/FORMULARIOS.md`. Mientras tanto, al enviar, el cliente ve la opción de mandar sus respuestas por WhatsApp.
- La política de datos (`/privacidad`) es `[REVISAR CON ABOGADO]`: primera versión en lenguaje sencillo.
