import type { Idioma } from "@/i18n/idiomas";
import type { Textos } from "@/i18n/textos";
import { enlaceDemo } from "@/lib/demo";
import { Antetitulo, Boton } from "./ui";
import Revelar from "./Revelar";

/**
 * El bloque del demo gratis: la invitación más visible del sitio después
 * del hero.
 *
 * Usa las mismas piezas que el resto del sitio: la tarjeta gris suave de
 * bordes redondos (como la de Proyectos), el antetítulo en mayúsculas, el
 * título grande y el único botón azul relleno. Así se nota por su tamaño y
 * su lugar, no por colores nuevos.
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
    <section aria-labelledby="demo-gratis-titulo" className="seccion">
      <div className="contenedor">
        <Revelar>
          <div className="rounded-[2rem] bg-suave p-6 sm:p-10 lg:p-14">
            <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
              <div>
                <Antetitulo>{t.bloqueDemoSello}</Antetitulo>
                <h2
                  id="demo-gratis-titulo"
                  className="text-[clamp(1.875rem,4.6vw,3.25rem)] leading-[1.06] tracking-[-0.03em]"
                >
                  {t.bloqueDemoTitulo}
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-gris">
                  {t.bloqueDemoBajada}
                </p>
                <div className="mt-9 flex flex-col items-start gap-3">
                  <Boton href={`${enlaceDemo(lang)}#formulario`}>
                    {t.quieroMiDemo} →
                  </Boton>
                  <p className="text-sm text-gris">{t.bloqueDemoNota}</p>
                </div>
              </div>

              <ol className="grid gap-3">
                {t.bloqueDemoPasos.map((p, i) => (
                  <li
                    key={p.titulo}
                    className="flex gap-5 rounded-2xl bg-blanco p-5 md:p-6"
                  >
                    <span className="cifra text-3xl font-light leading-none text-acento">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block text-lg font-semibold text-tinta">
                        {p.titulo}
                      </span>
                      <span className="mt-1 block text-[0.9375rem] leading-relaxed text-gris">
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
