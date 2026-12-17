import { site, whatsapp } from "@/data/site";
import type { Textos } from "@/i18n/textos";
import Progreso from "./movimiento/Progreso";
import Revelar from "./Revelar";

/**
 * Cierre. Un bloque gris muy claro con el mismo brillo de colores del
 * inicio, una pregunta y un botón. El sitio empieza y termina igual.
 *
 * Entra como una tarjeta con las esquinas redondas y, mientras bajas,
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
      className="cta-crece relative isolate overflow-hidden bg-suave text-tinta"
    >
      <div aria-hidden="true" className="aurora">
        <span />
        <span />
        <span />
      </div>
      <div className="contenedor py-24 md:py-36">
        <Revelar className="max-w-3xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-gris">
            {t.siguientePaso}
          </p>
          <h2 className="text-[clamp(2rem,5.2vw,4.25rem)] leading-[1.06] tracking-[-0.04em]">
            {titulo ?? t.ctaTitulo}
          </h2>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-gris md:text-xl">
            {bajada ?? t.ctaBajada}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={whatsapp(mensaje ?? t.waCotizar)}
              target="_blank"
              rel="noopener noreferrer"
              className="barrido inline-flex rounded-full bg-acento px-7 py-4 font-semibold tracking-tight text-blanco transition-colors duration-300 [--color-barrido:var(--color-acento-hondo)]"
            >
              {t.escribemePorWhatsapp}
            </a>
            {site.contact.email && (
              <a
                href={`mailto:${site.contact.email}`}
                className="text-[0.9375rem] text-acento underline decoration-acento/30 decoration-2 underline-offset-4 transition-colors hover:text-acento-hondo"
              >
                {t.oPorCorreo}
              </a>
            )}
          </div>

          {/* Dos husos horarios: buena parte de quien escribe en inglés está
              en Estados Unidos, y "8 a 6 hora de Bogotá" no le dice nada a
              alguien en Miami o en Los Ángeles. */}
          <div className="mt-8 space-y-1.5 text-sm text-gris">
            <p>{site.contact.whatsappDisplay}</p>
            <p>{t.horarioBogota}</p>
            <p>{t.horarioEstadosUnidos}</p>
          </div>
        </Revelar>
      </div>
    </Progreso>
  );
}
