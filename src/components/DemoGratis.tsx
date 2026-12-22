import type { Idioma } from "@/i18n/idiomas";
import type { Textos } from "@/i18n/textos";
import { enlaceDemo } from "@/lib/demo";
import { Boton } from "./ui";
import Revelar from "./Revelar";

/**
 * El bloque del demo gratis: la invitación más visible del sitio después
 * del hero.
 *
 * Va en negro (tinta) a propósito. El resto de las secciones son blancas o
 * gris claro, así que un bloque oscuro corta el ritmo del scroll y se ve
 * aunque la persona baje rápido. El sello verde (menta) dice "gratis" antes
 * de que lea nada más.
 *
 * El botón lleva directo al formulario (#formulario) para que quien ya se
 * decidió no tenga que leer otra vez el paso a paso de la página del demo.
 */
export default function DemoGratis({
  lang,
  t,
}: {
  lang: Idioma;
  t: Textos;
}) {
  return (
    <section
      aria-labelledby="demo-gratis-titulo"
      className="seccion"
    >
      <div className="contenedor">
        <Revelar>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-tinta px-6 py-12 text-blanco sm:px-10 md:px-14 md:py-16">
            {/* Un brillo azul en la esquina, del mismo azul de los botones. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 -right-24 -z-10 h-80 w-80 rounded-full bg-acento/40 blur-3xl"
            />

            <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full bg-menta px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-tinta">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-tinta" />
                  {t.bloqueDemoSello}
                </p>
                <h2
                  id="demo-gratis-titulo"
                  className="mt-6 text-[clamp(1.875rem,4.6vw,3.25rem)] leading-[1.08] tracking-[-0.035em] text-blanco"
                >
                  {t.bloqueDemoTitulo}
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-gris-claro">
                  {t.bloqueDemoBajada}
                </p>
                <div className="mt-9 flex flex-col items-start gap-3">
                  <Boton href={`${enlaceDemo(lang)}#formulario`}>
                    {t.quieroMiDemo} →
                  </Boton>
                  <p className="text-sm text-gris-claro">{t.bloqueDemoNota}</p>
                </div>
              </div>

              <ol className="grid gap-3">
                {t.bloqueDemoPasos.map((p, i) => (
                  <li
                    key={p.titulo}
                    className="flex gap-5 rounded-2xl bg-blanco/[0.06] p-5 ring-1 ring-blanco/10 md:p-6"
                  >
                    <span className="cifra text-3xl font-light leading-none text-menta">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block text-lg font-semibold text-blanco">
                        {p.titulo}
                      </span>
                      <span className="mt-1 block text-[0.9375rem] leading-relaxed text-gris-claro">
                        {p.texto}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Revelar>
      </div>
    </section>
  );
}
