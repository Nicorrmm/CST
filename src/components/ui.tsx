import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Piezas sueltas que se repiten en todo el sitio.
 * Si algo se usa en dos páginas, vive aquí.
 */

/* ─────────────────────────────────────────────────────────────── Botones ── */

type BotonProps = {
  href: string;
  children: ReactNode;
  /** "principal" es el botón azul relleno. Solo uno por pantalla. */
  tono?: "principal" | "linea";
  /** Los enlaces a WhatsApp salen en pestaña nueva. */
  externo?: boolean;
  className?: string;
};

/**
 * El fondo del hover no aparece: entra barriendo de izquierda a derecha (ver
 * .barrido en globals.css). El color del texto cambia con él porque tiene que
 * hacerlo para seguir siendo legible, no porque el color sea el efecto.
 *
 * --color-barrido es lo que entra. En el principal el texto va BLANCO todo el
 * tiempo: da 5.4:1 sobre el acento y 7.7:1 sobre el azul hondo que entra
 * barriendo. El de línea es el mismo azul por fuera; al pasar el mouse se
 * llena de azul y el texto pasa a blanco.
 */
const tonos = {
  principal:
    "barrido bg-acento text-blanco [--color-barrido:var(--color-acento-hondo)]",
  linea:
    "barrido border border-acento text-acento [--color-barrido:var(--color-acento)] hover:text-blanco",
} as const;

export function Boton({
  href,
  children,
  tono = "principal",
  externo = false,
  className = "",
}: BotonProps) {
  const clases = `inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[0.9375rem] font-semibold tracking-tight transition-colors duration-300 ${tonos[tono]} ${className}`;

  if (externo) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={clases}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={clases}>
      {children}
    </Link>
  );
}

/* ───────────────────────────────────────────────────────── Encabezados ── */

/** El renglón chico en mayúsculas que va encima de un título. */
export function Antetitulo({
  children,
  sobreOscuro = false,
}: {
  children: ReactNode;
  sobreOscuro?: boolean;
}) {
  return (
    <p
      className={`mb-4 text-xs font-semibold uppercase tracking-[0.18em] ${
        sobreOscuro ? "text-gris-claro" : "text-gris"
      }`}
    >
      {children}
    </p>
  );
}

/** Título de sección con su antetítulo y su bajada opcional. */
export function TituloSeccion({
  antetitulo,
  titulo,
  bajada,
  sobreOscuro = false,
}: {
  antetitulo?: string;
  titulo: string;
  bajada?: string;
  sobreOscuro?: boolean;
}) {
  return (
    <header className="max-w-3xl">
      {antetitulo && (
        <Antetitulo sobreOscuro={sobreOscuro}>{antetitulo}</Antetitulo>
      )}
      <h2 className="text-[clamp(1.875rem,4.6vw,3.75rem)] leading-[1.05] tracking-[-0.03em]">
        {titulo}
      </h2>
      {bajada && (
        <p
          className={`mt-6 max-w-2xl text-lg leading-relaxed md:text-xl ${
            sobreOscuro ? "text-white/70" : "text-gris"
          }`}
        >
          {bajada}
        </p>
      )}
    </header>
  );
}

/* ─────────────────────────────────────────────────────────────── Listas ── */

/** Lista con viñeta negra. Para lo que sí está incluido. */
export function ListaSi({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed">
          <span
            aria-hidden="true"
            className="mt-[0.4rem] h-2 w-2 shrink-0 rounded-full bg-tinta"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Lista con raya gris. Para lo que no está incluido. */
export function ListaNo({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 text-[0.9375rem] leading-relaxed text-gris"
        >
          <span
            aria-hidden="true"
            className="mt-[0.72rem] h-px w-2 shrink-0 bg-gris"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
