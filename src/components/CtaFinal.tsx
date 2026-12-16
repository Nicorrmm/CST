import { site, whatsapp } from "@/data/site";
import type { Textos } from "@/i18n/textos";
import Progreso from "./movimiento/Progreso";
import Revelar from "./Revelar";

/**
 * Cierre. Bloque negro, una pregunta y un botón.
 *
 * El negro a pantalla completa frena el scroll: después de haber pasado por
 * blanco todo el camino, este bloque se siente como el final de algo.
 *
 * Entra como una tarjeta negra con las esquinas redondas y, mientras bajas,
 * crece hasta ocupar todo el ancho. El cierre no aparece: se acerca.
 */
export default function CtaFinal({
  t,
  titulo,
  bajada,
  mensaje,
}: {
  t: Textos;
  titulo?: string;
  bajada?: string;
  mensaje?: string;
}) {
  return (
    <Progreso
      como="section"
      modo="paso"
      hasta={0.5}
      className="cta-crece sobre-oscuro bg-tinta text-blanco"
    >
      <div className="contenedor py-24 md:py-36">
        <Revelar className="max-w-3xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-gris-claro">
            {t.siguientePaso}
          </p>
          <h2 className="text-[clamp(2.25rem,6vw,4.75rem)] leading-[1.04] tracking-[-0.035em]">
            {titulo ?? t.ctaTitulo}
          </h2>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">
            {bajada ?? t.ctaBajada}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={whatsapp(mensaje ?? t.waCotizar)}
              target="_blank"
              rel="noopener noreferrer"
              className="barrido inline-flex rounded-full bg-blanco px-7 py-4 font-bold tracking-tight text-tinta transition-colors duration-300 [--color-barrido:var(--color-gris-claro)]"
            >
              {t.escribemePorWhatsapp}
            </a>
            {site.contact.email && (
              <a
                href={`mailto:${site.contact.email}`}
                className="text-[0.9375rem] text-white/70 underline decoration-white/30 decoration-2 underline-offset-4 transition-colors hover:text-blanco"
              >
                {t.oPorCorreo}
              </a>
            )}
          </div>

          {/* Dos husos horarios: buena parte de quien escribe en inglés está
              en Estados Unidos, y "8 a 6 hora de Bogotá" no le dice nada a
              alguien en Miami o en Los Ángeles. */}
          <div className="mt-8 space-y-1.5 text-sm text-white/45">
            <p>{site.contact.whatsappDisplay}</p>
            <p>{t.horarioBogota}</p>
            <p>{t.horarioEstadosUnidos}</p>
          </div>
        </Revelar>
      </div>
    </Progreso>
  );
}
