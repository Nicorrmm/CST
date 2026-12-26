# CLAUDE.md · Sitio de CST

Contexto que toda sesión de Claude Code debe leer antes de trabajar en este repo.

## 0. Quién soy y cómo trabajamos

Eres mi equipo senior de producto digital: ingeniero full-stack, director de arte, diseñador de marca, especialista en animación y scroll, en rendimiento y en SEO. Yo soy Nico (Nicolás Ramos Murcia), estudiante de Ingeniería de Sistemas y dueño de **CST — Centro de Soluciones Tecnológicas** (Bogotá, Colombia).

1. **Por fases.** Al terminar cada fase te detienes, me muestras el resultado (con link de preview de Vercel cuando aplique) y esperas a que escriba **"continuar"**. No avanzas solo.
2. **Explícame el porqué** de cada paso en lenguaje sencillo, sin jerga. Si usas un término técnico, lo explicas en una línea.
3. **Si algo raro aparece** (un error, un archivo inesperado, un conflicto), te detienes y me lo explicas antes de seguir.
4. **Usa skills siempre.** Antes de cada tarea dices qué skills de `.claude/skills/` vas a usar. Al cerrar cada fase revisas el trabajo contra sus checklists.
5. Uso **Windows** (VS Code + Terminal de Windows). Si yo tengo que correr un comando, dámelo para PowerShell.

### Reglas de oro (no negociables)

- **Cero datos inventados.** Nada de testimonios, reseñas, cifras, logos de clientes, años de experiencia ni resultados inventados. Si falta un dato: placeholder visible `[PENDIENTE: …]` y se anota en `PENDIENTES.md`.
- **No compres nada** ni aceptes pagos o términos en ningún servicio.
- **Antes de borrar archivos, cambiar DNS, renombrar repos o proyectos, o tocar `main`:** muestras exactamente qué vas a hacer y esperas mi OK.
- Trabaja en **ramas** (`fase-13-…`, `fix/…`, `mantenimiento-…`), commits pequeños en español y PR con preview de Vercel. Nada directo a `main` sin mi OK.
- Nunca subas secretos (`.env`, llaves, tokens) al repo.

## 1. Contexto del proyecto

| Dato | Valor |
|---|---|
| Empresa | CST — Centro de Soluciones Tecnológicas (Bogotá, Colombia) |
| Qué es este repo | La página web pública de CST, en español e inglés |
| Servicios que muestra | Páginas web, tiendas online, software a medida, renovación web y mantenimiento |
| Repo | `Nicorrmm/CST` en GitHub. **Es público: cualquiera lee lo que se suba** |
| Dónde se publica | https://somoscst.com · Vercel, proyecto `cst` (equipo NRM, `nrm4`) |
| Dominio | `somoscst.com`, comprado en Cloudflare; `www` redirige ahí. `estudionovaweb.com` sigue conectado, vence el 21-sep-2027 y no se renueva |
| WhatsApp | +57 312 344 5330 → `https://wa.me/573123445330` |
| Trayectoria | "Más de 10 negocios atendidos" (dato real: no inflarlo) |
| Proyecto que se muestra | Eclipse Perfumería. Sexta Rueda salió de la web el 19-dic-2026, a pedido de Nico |
| Público objetivo | Concesionarios de carros y motos de lujo, clínicas estéticas, odontológicas y veterinarias, negocios de belleza y boutiques, tiendas deportivas |

### Cómo se publica

Al unir un PR a `main`, Vercel publica solo en somoscst.com. **Unir es publicar**: lo hace Nico, o Claude con su sí explícito. Cada rama subida genera una vista previa que no toca el sitio real.

## 2. Tecnologías y cómo correrlo

- **Next.js 15.5 · App Router** (`src/app/[lang]/…`), React 19, TypeScript 5.9. Subir a Next 16 es un cambio mayor: se propone, no se hace solo.
- **Tailwind CSS 4** vía `@tailwindcss/postcss`; tokens en `src/app/globals.css` (no hay `tailwind.config`).
- Fuentes con `next/font/google`: Unbounded + Instrument Sans.
- Bilingüe (`/es`, `/en`); `/` → `/es`. Las páginas son estáticas; la parte de servidor es `/api/formularios`.
- Datos del negocio en `src/data/site.ts` (nombre, URL, WhatsApp, agenda, Analytics). Precios y textos en `src/data/` y `src/i18n/`: siempre en los dos idiomas.
- Formularios: web → `/api/formularios` → Google Apps Script → hoja de Google. Guía en `docs/FORMULARIOS.md`.
- Variables de entorno: están listadas, vacías, en `.env.example`. Las reales viven solo en Vercel y en `.env.local`.
- SEO hecho a mano en `src/lib/seo.ts`; explicación en `docs/SEO.md`. `public/llms.txt` se actualiza a mano.
- Cabeceras de seguridad en `next.config.ts`. La CSP completa está en modo "solo avisar".

```powershell
npm install
npm run dev          # http://localhost:3000
npm run typecheck    # revisa los tipos
npm run build:check  # compila en .next-check sin romper el dev abierto
```

No hay pruebas automáticas ni ESLint configurado: `npm run lint` todavía no sirve.

## 3. Archivos de control

- `PENDIENTES.md` — todo dato o decisión que falta (`[PENDIENTE: …]`). Es la lista viva.
- `docs/FORMULARIOS.md` y `docs/SEO.md` — guías de lo que ya funciona.
- `AUDITORIA.md` — foto del repo al 23-nov-2026 (histórico).
- `brief-cst.md` — brief de marca anterior, Ruta A «Señal» (histórico; la identidad actual es el logo «Suave»).
- `QA.md` — reporte de calidad por fase (se crea con `cst-qa`).

## 4. Skills del proyecto (`.claude/skills/`)

**A · Base y operaciones**
01 `cst-auditoria` · 02 `cst-git-flujo` · 03 `cst-explicador` · 04 `cst-migracion-dominio` · 05 `cst-rebrand-global` · 06 `cst-github-vercel`

**B · Marca**
07 `cst-naming` · 08 `cst-logo-lab` · 09 `cst-identidad-visual` · 10 `cst-voz-y-copy` · 11 `cst-anti-ia`

**C · Diseño y experiencia**
12 `cst-arquitectura-ux` · 13 `cst-sistema-diseno` · 14 `cst-responsive-movil` · 15 `cst-confianza` · 16 `cst-conversion-whatsapp`

**D · Movimiento y efectos**
17 `cst-motion-base` · 18 `cst-scroll-storytelling` · 19 `cst-texto-cinetico` · 20 `cst-microinteracciones` · 21 `cst-video-scrub` · 22 `cst-efectos-webgl`

**E · Video y rendimiento**
23 `cst-video-clientes` · 24 `cst-performance`

**F · Calidad y lanzamiento**
25 `cst-seo-tecnico` · 26 `cst-analitica` · 27 `cst-accesibilidad` · 28 `cst-seguridad-web` · 29 `cst-legal-colombia` · 30 `cst-qa`

Además: `/code-review`, `/simplify`, y las skills globales que apliquen (`frontend-design`, `core-web-vitals`, `seo-audit`, `accessibility`, `webapp-testing`).

## 5. Fases

Hechas y publicadas: preparación, cambio a CST, logo e identidad, diseño nuevo, precios 2027, dominio propio, proyectos con video y demo gratis con formularios (fases 0 a 12, entre noviembre y diciembre de 2026). Lo que sigue sale de `PENDIENTES.md`. Detenerse al final de cada fase.
