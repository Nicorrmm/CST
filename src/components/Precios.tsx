import Link from "next/link";
import { servicios as obtenerServicios, desde } from "@/data/contenido";
import { condiciones, whatsapp } from "@/data/site";
import { precioDePlan } from "@/lib/format";
import type { Idioma } from "@/i18n/idiomas";
import type { Textos } from "@/i18n/textos";
import { TituloSeccion } from "./ui";
import { enlaceDemo } from "@/lib/demo";
import { textosFormulario } from "@/i18n/formulario";
import Revelar from "./Revelar";
import Precio, { PrecioPlan } from "./Precio";

/**
 * Precios en el home.
 *
 * Todos los planes de los cinco servicios, con el precio a la vista en las
 * dos monedas. Filtra: quien no puede pagarlo no escribe, y quien sí llega a
 * la conversación sabiendo cuánto cuesta.
 *
 * En celular la tabla se rompe en tarjetas. Una tabla de cuatro columnas en un
 * teléfono no se lee, se sufre.
 */
export default function Precios({ lang, t }: { lang: Idioma; t: Textos }) {
  const servicios = obtenerServicios(lang);
  const f = textosFormulario(lang);

  return (
    <section id="precios" className="seccion bg-suave">
      <div className="contenedor">
        <Revelar>
          <TituloSeccion antetitulo={t.precios} titulo={t.cuantoCuesta} />
          {/* La letra chica va aparte y más pequeña: es una aclaración, no
              parte del argumento. Con el mismo peso que el título competía. */}
          <p className="mt-6 max-w-xl text-[0.9375rem] leading-relaxed text-gris">
            {t.monedasNota}
          </p>
          <p className="mt-2 max-w-xl text-[0.9375rem] leading-relaxed text-gris">
            {t.noIncluyenNota}
          </p>
          <p className="mt-2 max-w-xl text-[0.9375rem] leading-relaxed text-gris">
            {t.entregaNota}
          </p>
        </Revelar>

        <div className="mt-14 space-y-14 md:mt-20 md:space-y-16">
          {servicios.map((s, i) => (
            <Revelar key={s.slug} retraso={i * 60}>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h3 className="text-[clamp(1.5rem,2.6vw,2.25rem)] tracking-[-0.03em]">
                    {s.card}
                  </h3>
                  <Link
                    href={`/${lang}/servicios/${s.slug}`}
                    className="text-[0.9375rem] font-semibold tracking-tight text-acento underline decoration-acento/30 decoration-2 underline-offset-4 transition-colors hover:text-acento-hondo hover:decoration-acento-hondo"
                  >
                    {t.verElDetalle} →
                  </Link>
                </div>

                {/* Las columnas se ajustan a cuántos planes hay. Con
                    lg:grid-cols-3 fijo, un servicio de dos planes dejaba una
                    celda gris vacía a la derecha. */}
                <div
                  className={`mt-6 grid gap-4 sm:grid-cols-2 ${
                    s.planes.length > 2 ? "lg:grid-cols-3" : ""
                  }`}
                >
                  {s.planes.map((p) => (
                    <div
                      key={p.name}
                      className={`realza flex flex-col overflow-hidden rounded-[1.75rem] bg-blanco p-7 md:p-8 ${
                        p.destacado ? "ring-2 ring-inset ring-acento" : ""
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="text-lg font-semibold tracking-tight">
                          {p.name}
                        </h4>
                        {p.destacado && (
                          <span className="shrink-0 rounded-full bg-acento px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-wider text-blanco">
                            {t.elMasCompleto}
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-gris">
                        {p.paraQuien}
                      </p>

                      <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
                        <PrecioPlan
                          plan={p}
                          conector={t.rangoA}
                          className={`cifra font-semibold leading-none ${
                            p.hasta ? "text-[1.75rem]" : "text-[2.25rem]"
                          }`}
                        />
                        <span className="text-sm text-gris">
                          {p.billing === "cada" ? t.cadaUno : t.pagoUnico}
                        </span>
                      </p>

                      {p.entrega && (
                        <p className="mt-3.5 inline-flex w-fit items-center gap-2 rounded-full bg-suave px-3 py-1.5 text-sm font-semibold">
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-full bg-menta"
                          />
                          {p.entrega}
                        </p>
                      )}

                      <ul className="mt-6 flex-1 space-y-2.5 border-t border-filete pt-6">
                        {p.incluye.map((item) => (
                          <li
                            key={item}
                            className="flex gap-2.5 text-sm leading-relaxed"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-tinta"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Con demo: el botón lleva al paso a paso y WhatsApp
                          queda de segunda opción. Sin demo (Mantenimiento),
                          sigue siendo WhatsApp. Ver src/lib/demo.ts. */}
                      {p.demo ? (
                        <>
                          <Link
                            href={enlaceDemo(lang, p)}
                            className={`barrido mt-7 inline-flex rounded-full items-center justify-center px-5 py-3 text-[0.9375rem] font-semibold tracking-tight transition-colors duration-300 hover:text-blanco ${
                              p.destacado
                                ? "bg-acento text-blanco [--color-barrido:var(--color-acento-hondo)]"
                                : "border border-acento text-acento [--color-barrido:var(--color-acento)]"
                            }`}
                          >
                            {f.quieroMiDemo}
                          </Link>
                          <a
                            href={whatsapp(
                              t.waPlan(p.name, s.card, precioDePlan(p, t.rangoA)),
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 text-center text-sm font-semibold text-gris underline underline-offset-2 transition-colors hover:text-tinta"
                          >
                            {f.oPreguntaPorWhatsapp}
                          </a>
                        </>
                      ) : (
                        <a
                          href={whatsapp(
                            t.waPlan(p.name, s.card, precioDePlan(p, t.rangoA)),
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`barrido mt-7 inline-flex rounded-full items-center justify-center px-5 py-3 text-[0.9375rem] font-semibold tracking-tight transition-colors duration-300 hover:text-blanco ${
                            p.destacado
                              ? "bg-acento text-blanco [--color-barrido:var(--color-acento-hondo)]"
                              : "border border-acento text-acento [--color-barrido:var(--color-acento)]"
                          }`}
                        >
                          {t.preguntarPorEste}
                        </a>
                      )}
                    </div>
                  ))}
                </div>

                <p className="mt-4 flex flex-wrap items-center gap-x-1.5 text-sm text-gris">
                  <span>{t.desde}</span>
                  <Precio valor={desde(s)} className="cifra font-semibold" />
                  {s.entrega && <span>· {s.entrega}</span>}
                </p>
              </div>
            </Revelar>
          ))}
        </div>

        {/* Condiciones. Va aquí y no en letra chica al final. */}
        <Revelar>
          {/* Sin divisorias: con gap-px las columnas 2 y 3 quedaban con el
              texto pegado a la línea. Aquí separa el aire, no un filete. */}
          <dl className="mt-16 grid gap-10 border-t border-filete-fuerte pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {condiciones[lang].map((c) => (
              <div key={c.label}>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-gris">
                  {c.label}
                </dt>
                <dd className="cifra mt-2 text-2xl font-semibold tracking-tight">
                  {c.value}
                </dd>
                <dd className="mt-2 text-sm leading-relaxed text-gris">
                  {c.detail}
                </dd>
              </div>
            ))}
          </dl>
        </Revelar>
      </div>
    </section>
  );
}
