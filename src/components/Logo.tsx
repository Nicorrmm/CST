/* =============================================================================
   LA MARCA — CST · Centro de Soluciones Tecnológicas · logo «Suave»
   =============================================================================

   El logo es la sigla CST dibujada con UN solo trazo de esquinas redondeadas
   (el concepto 10, «Suave», elegido el 23 de noviembre de 2026). No hay
   símbolo aparte: la sigla es el símbolo.

     · <Marca>     el logo completo. Va en la barra de navegación y en el pie.
     · <Compacto>  la versión cuadrada, para espacios chicos (favicon, foto
                   de perfil). Es la misma idea apretada en un cuadrado.

   COLOR. Una sola tinta: negro cálido (#1C1A17) sobre claro y blanco sobre
   oscuro. El trazo toma el color del texto (currentColor), así que basta con
   cambiar `color` para pasar de una versión a la otra.

   La misma geometría vive en más lugares. Si tocas el trazo, tócalo en todos:
     · src/app/icon.svg                el favicon (versión compacta)
     · src/lib/og.tsx                  la imagen para compartir enlaces
     · Marketing/cst/logo-suave/       los archivos del logo (SVG)
     · src/app/lab/logos/conceptos.ts  la página de prueba
   ========================================================================== */

/** El logo completo: C, S y T en un solo trazo. */
export const LOGO = {
  viewBox: "0 0 310 140",
  d: "M100 20 H48 Q12 20 12 56 V84 Q12 120 48 120 H168 Q194 120 194 95 Q194 70 168 70 H158 Q132 70 132 45 Q132 20 158 20 H290 H250 V120",
  grosor: 14,
} as const;

/** La versión compacta, cuadrada. */
export const LOGO_COMPACTO = {
  viewBox: "0 0 140 140",
  d: "M44 22 H32 Q14 22 14 40 V100 Q14 118 32 118 H80 Q94 118 94 104 V84 Q94 70 80 70 H74 Q60 70 60 56 V36 Q60 22 74 22 H128 H111 V118",
  grosor: 12,
} as const;

function Trazo({
  logo,
  className = "",
  titulo,
}: {
  logo: typeof LOGO | typeof LOGO_COMPACTO;
  className?: string;
  /** Si va solo (sin un enlace o texto que ya diga "CST"), se anuncia. */
  titulo?: string;
}) {
  return (
    <svg
      viewBox={logo.viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={logo.grosor}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      focusable="false"
      {...(titulo
        ? { role: "img", "aria-label": titulo }
        : { "aria-hidden": true })}
    >
      <path d={logo.d} />
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────── COMPACTO ── */

export function Compacto({
  className = "",
  titulo,
}: {
  className?: string;
  titulo?: string;
}) {
  return <Trazo logo={LOGO_COMPACTO} className={className} titulo={titulo} />;
}

/* ───────────────────────────────────────────────────────────────── MARCA ── */

/**
 * El logo, en una línea.
 *
 * En la barra va dentro de un enlace que ya se llama "CST – Centro de
 * Soluciones Tecnológicas", así que el dibujo no se anuncia dos veces. En el
 * pie va con el nombre completo escrito debajo, como texto de verdad.
 */
export function Marca({
  className = "",
  sobreOscuro = false,
  completo = false,
}: {
  className?: string;
  /** En el pie: trazo en blanco. */
  sobreOscuro?: boolean;
  /** Agrega el nombre completo debajo del logo. */
  completo?: boolean;
}) {
  return (
    <span
      className={`flex shrink-0 flex-col items-start gap-2.5 ${
        sobreOscuro ? "text-blanco" : "text-tinta"
      } ${className}`}
    >
      <Trazo
        logo={LOGO}
        className="h-8 w-auto shrink-0"
        titulo={completo ? "CST" : undefined}
      />
      {completo && (
        <span
          className={`text-xs leading-none ${
            sobreOscuro ? "text-white/70" : "text-gris"
          }`}
        >
          Centro de Soluciones Tecnológicas
        </span>
      )}
    </span>
  );
}
