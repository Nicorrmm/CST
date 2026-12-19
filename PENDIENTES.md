# Pendientes · CST

Todo dato o decisión que falta. Cada `[PENDIENTE: …]` del código debe estar aquí.

## Decisiones de Nico (bloquean fases)

| # | Pendiente | Bloquea | Desde |
|---|---|---|---|
| 1 | Comprar el dominio de CST. Mientras tanto (19-dic-2026) el sitio se presenta como `somoscst.vercel.app`. Al comprarlo: cambiar `URL_SITIO` en `src/data/site.ts` y agregarlo en Vercel | Fase 1 | 23-nov-2026 |
| 3 | ¿Se conserva la versión en inglés (`/en`)? | Fase 4 | 23-nov-2026 |
| 4 | ~~Logo~~ **Elegido el 10 · Suave** (23-nov-2026). Antes: Nico propuso **una sola línea continua que une C → S → T** (la C conecta abajo con la S, la S conecta arriba con la T), pensada para animarse dibujándose. Reemplaza al logo «Señal». Definir si la Fase 3B explora solo variaciones de esta idea | Fase 3 | 23-nov-2026 |
| 7 | Borrar lo que queda del logo «Señal»: la carpeta `Marketing/cst/logo/` y los colores viejos (`--color-azul`, `--color-amarillo`, `--color-niebla`) que solo usa `/lab`. El sitio ya no los usa (Fase 4). **Esperando OK de Nico para borrar** | Limpieza | 23-nov-2026 |
| 8 | ~~Favicon~~ **Decidido** (16-dic-2026): «Suave compacto» en blanco sobre cuadro negro cálido. También es la foto de perfil (`Marketing/cst/logo-suave/cst-foto-perfil.svg`) | — | 23-nov-2026 |
| 9 | ~~Paleta y letra~~ **Decidido** (16-dic-2026): logo negro cálido `#1C1A17`, fondo blanco total `#FFFFFF`, secciones `#F5F5F5`, texto secundario `#5F5F5F`, botones y enlaces negros, rojo `#D41F1F` solo para avisos. Letra opción 2: Unbounded + Instrument. Ya no hay paletas A/B/C | — | 23-nov-2026 |
| 5 | Servicios definitivos. **Desde el 18-dic-2026** el sitio tiene "Software a medida" (con CST Pro) y "Rediseño" pasó a llamarse "Renovación web", según la hoja «CST · Planes y precios 2027». Falta decidir si va "Automatizaciones y CRM" | Fase 4 | 23-nov-2026 |
| 10 | Tiempos de entrega por plan. La hoja de precios 2027 no los trae, así que el sitio dejó de mostrarlos (18-dic-2026). Si Nico los define, se vuelven a poner en `entrega` de cada plan | Contenido | 18-dic-2026 |
| 11 | La frase del manifiesto "No hacemos apps…" convive ahora con el servicio "Software a medida". ¿Se ajusta? | Contenido | 18-dic-2026 |
| 12 | Se quitaron los extras con precio que no están en la hoja 2027 (página extra, idioma, blog, carga de productos, pasarela adicional, revisión SEO, hora adicional a $60.000). Si alguno sigue vigente, Nico da la cifra | Contenido | 18-dic-2026 |
| 6 | Nombre del repo renombrado (propuesta `cst-web`) | Fase 2 | 23-nov-2026 |

## Datos que me tienes que dar

- [ ] Videos originales de clientes con autorización escrita (Eclipse Perfumería, Sexta Rueda, resto)
- [ ] Lista de clientes y qué se hizo para cada uno
- [ ] Fotos tuyas y del equipo
- [ ] Link del perfil de Google Business
- [ ] Tiempo de respuesta real por WhatsApp
- [x] ~~Rangos de precios para la FAQ~~ Hoja «CST · Planes y precios 2027», aprobada por Nico el 18-dic-2026
- [ ] Correo oficial de CST (el de NovaWeb se quitó del sitio; mientras tanto el contacto es solo WhatsApp). Va en `src/data/site.ts` → `contact.email`
- [ ] NIT o cédula del responsable de datos (política de datos personales)
- [ ] Confirmar: ¿el dominio es del cliente? (sección "Por qué CST"). El código sí: la hoja 2027 dice que el cliente recibe acceso al repositorio y puede irse cuando quiera

## Recordatorios

- `estudionovaweb.com` vence el **21-sep-2027** y **Nico decidió no renovarlo** (19-dic-2026). Hasta esa fecha sigue sirviendo el sitio; quitarlo de Vercel se decide aparte.
- `estudionovaweb.com` tiene **reenvío de correo** (MX de Namecheap): no tocar esos registros.
- Textos legales: `[REVISAR CON ABOGADO]` antes de publicar.
