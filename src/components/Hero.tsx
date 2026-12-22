import { whatsapp } from "@/data/site";
import type { Idioma } from "@/i18n/idiomas";
import type { Textos } from "@/i18n/textos";
import { enlaceDemo } from "@/lib/demo";
import { LOGO } from "./Logo";
import { Boton } from "./ui";
import Palabras from "./movimiento/Palabras";
import Progreso from "./movimiento/Progreso";

/**
 * Hero. La pantalla entera para una sola idea.
 *
 * Lo primero que pasa al abrir la página: el logo «Suave» se dibuja de un
 * solo trazo, como si alguien lo hiciera con un marcador, y la frase sube
 * palabra por palabra. Dura poco más de un segundo y deja claro, antes de
 * leer nada, que esta página está hecha con cuidado.
 *
 * Al bajar, todo el bloque se achica un poco y se desvanece (modo "salida" de
 * Progreso): la página no "salta" a la siguiente sección, se despide.
 *
 * Centrado a propósito, y es el único bloque centrado del sitio. Un hero
 * centrado se lee como portada; el resto va alineado a la izquierda, que es
 * como se lee en español.
 */
export default function Hero({ lang, t }: { lang: Idioma; t: Textos }) {
  return (
    <Progreso
      como="section"
      modo="salida"
      className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden pt-28 pb-24"
    >
      {/* Brillo de colores detrás de todo (ver .aurora en globals.css). */}
      <div aria-hidden="true" className="aurora">
        <span />
        <span />
        <span />
      </div>

      <div className="hero-sale contenedor flex flex-col items-center text-center">
        <svg
          viewBox={LOGO.viewBox}
          aria-hidden="true"
          className="logo-dibuja h-14 w-auto text-tinta md:h-20"
          fill="none"
        >
          <path
            d={LOGO.d}
            pathLength={1}
            stroke="currentColor"
            strokeWidth={LOGO.grosor}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <p className="aparece mt-10 rounded-full bg-blanco/70 px-4 py-2 ring-1 ring-filete backdrop-blur text-[0.625rem] font-semibold uppercase tracking-[0.1em] text-gris [--retraso:0.5s] sm:text-xs sm:tracking-[0.14em]">
          {t.heroBadge}
        </p>

        <h1 className="mt-8 max-w-[15ch] text-[clamp(2.125rem,5.8vw,5rem)] leading-[1.06] tracking-[-0.04em]">
          <Palabras texto={t.heroPromesa} efecto="sube" />
        </h1>

        <p className="aparece mt-8 max-w-xl text-lg leading-relaxed text-gris md:text-2xl [--retraso:1s]">
          {t.heroBajada}
        </p>

        <div className="aparece mt-10 flex flex-wrap justify-center gap-3 [--retraso:1.15s]">
          {/* El demo gratis va primero: es la puerta que no pide nada a
              cambio. WhatsApp queda al lado para quien ya quiere hablar. */}
          <Boton href={enlaceDemo(lang)}>
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-menta" />
            {t.quieroMiDemo}
          </Boton>
          <Boton href={whatsapp(t.waGeneral)} tono="linea" externo>
            {t.escribemePorWhatsapp}
          </Boton>
        </div>

        <p className="aparece mt-6 text-sm text-gris [--retraso:1.3s]">
          {t.heroRespuesta}{" "}
          <a
            href="#precios"
            className="font-semibold text-tinta underline decoration-filete-fuerte underline-offset-4 hover:decoration-tinta"
          >
            {t.verPrecios}
          </a>
        </p>
      </div>

      {/* Una línea que baja sola: dice "hay más abajo" sin usar palabras. */}
      <span
        aria-hidden="true"
        className="indicador-bajar absolute bottom-8 left-1/2 h-12 w-px -translate-x-1/2 overflow-hidden bg-filete"
      />
    </Progreso>
  );
}
