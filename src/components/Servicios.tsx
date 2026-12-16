import Link from "next/link";
import type { CSSProperties } from "react";
import { servicios as obtenerServicios, desde } from "@/data/contenido";
import type { Idioma } from "@/i18n/idiomas";
import type { Textos } from "@/i18n/textos";
import Precio from "./Precio";
import Revelar from "./Revelar";
import Escalones from "./movimiento/Escalones";

/**
 * Los cuatro servicios, uno por pantalla.
 *
 * En computador: a la izquierda un número gigante (01, 02…) que se queda
 * pegado, y a la derecha pasan los servicios. El que está en el centro se
 * enciende y el número cambia con él. Es la idea de "una cosa a la vez": no
 * cuatro tarjetas peleando por la atención, sino cuatro momentos.
 *
 * En celular, y para quien pidió menos movimiento: las cuatro tarjetas una
 * debajo de otra, sin número pegado. Se lee igual, solo que sin coreografía.
 */
export default function Servicios({ lang, t }: { lang: Idioma; t: Textos }) {
  const lista = obtenerServicios(lang);
  const total = String(lista.length).padStart(2, "0");

  return (
    <section className="pb-24 md:pb-36">
      <div className="contenedor">
        <Revelar>
          <h2 className="max-w-[16ch] text-[clamp(1.875rem,4.6vw,3.75rem)] leading-[1.05] tracking-[-0.03em]">
            {t.queHagoTitulo}
          </h2>
        </Revelar>

        <Escalones className="escena-servicios mt-14 md:mt-20">
          {/* El panel pegado. Solo existe en computador y con movimiento. */}
          <div className="panel-servicios" aria-hidden="true">
            <div className="sticky top-[calc(50vh-9rem)]">
              <div className="relative h-[12rem] overflow-hidden">
                {lista.map((s, i) => (
                  <span
                    key={s.slug}
                    data-panel={i}
                    className="numero-panel cifra absolute inset-0 font-titulo text-[11rem] leading-none font-bold tracking-[-0.06em]"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm font-bold text-gris">
                / {total}
              </p>
              <div className="mt-6 flex max-w-[12rem] gap-1.5">
                {lista.map((s, i) => (
                  <span
                    key={s.slug}
                    data-panel={i}
                    className="barra-panel h-1 flex-1 rounded-full"
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="lista-servicios grid gap-4 sm:grid-cols-2">
            {lista.map((s, i) => (
              <div
                key={s.slug}
                data-paso={i}
                className="paso-servicio"
                style={{ "--i": i } as CSSProperties}
              >
                <Revelar retraso={(i % 2) * 80} className="h-full">
                  <Link
                    href={`/${lang}/servicios/${s.slug}`}
                    className="panel-sube group flex h-full flex-col overflow-hidden rounded-[2rem] bg-suave p-8 transition-colors duration-500 hover:text-blanco md:p-12"
                  >
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-gris group-hover:text-gris-claro">
                      {t.servicio} {String(i + 1).padStart(2, "0")}
                    </p>

                    <h3 className="mt-5 text-[clamp(1.625rem,3vw,2.75rem)] leading-[1.05] tracking-[-0.03em]">
                      {s.card}
                    </h3>

                    <p className="mt-4 max-w-md text-lg leading-relaxed text-gris group-hover:text-white/70 md:text-xl">
                      {s.cardLine}
                    </p>

                    <p className="mt-auto flex items-end justify-between gap-4 pt-12">
                      <span>
                        <span className="block text-sm text-gris group-hover:text-white/70">
                          {t.desde}
                        </span>
                        <Precio
                          valor={desde(s)}
                          className="cifra text-2xl font-extrabold tracking-tight md:text-3xl"
                        />
                      </span>
                      <span
                        aria-hidden="true"
                        className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-tinta text-xl text-blanco transition-transform duration-500 group-hover:translate-x-1 group-hover:bg-blanco group-hover:text-tinta"
                      >
                        →
                      </span>
                    </p>
                  </Link>
                </Revelar>
              </div>
            ))}
          </div>
        </Escalones>
      </div>
    </section>
  );
}
