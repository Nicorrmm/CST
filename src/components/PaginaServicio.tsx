import Link from "next/link";
import type { Servicio } from "@/data/tipos";
import { whatsapp } from "@/data/site";
import { desde } from "@/data/contenido";
import { precioDePlan } from "@/lib/format";
import { servicioJsonLd, faqJsonLd, migasJsonLd } from "@/lib/seo";
import type { Idioma } from "@/i18n/idiomas";
import type { Textos } from "@/i18n/textos";
import { Boton, ListaSi, ListaNo, TituloSeccion } from "./ui";
import Migas from "./Migas";
import Faq from "./Faq";
import JsonLd from "./JsonLd";
import CtaFinal from "./CtaFinal";
import DemoGratis from "./DemoGratis";
import { enlaceDemo } from "@/lib/demo";
import { textosFormulario } from "@/i18n/formulario";
import Revelar from "./Revelar";
import Precio, { PrecioPlan } from "./Precio";

/**
 * Una sola plantilla para los cinco servicios, en los dos idiomas.
 *
 * Cada página de servicio es un archivo de diez líneas que le pasa su objeto
 * de datos a este componente. Así las diez páginas (5 servicios × 2 idiomas)
 * se mantienen idénticas en estructura, y arreglar algo aquí lo arregla en
 * las diez.
 *
 * El orden responde, en este orden, a lo que el visitante se pregunta:
 * qué es esto → es lo que necesito? → qué me llevo → qué NO me llevo →
 * cuánto vale → las dudas que quedan.
 */
export default function PaginaServicio({
  lang,
  t,
  s,
}: {
  lang: Idioma;
  t: Textos;
  s: Servicio;
}) {
  const f = textosFormulario(lang);
  const migas = [
    { name: t.inicio, path: `/${lang}` },
    { name: s.nav, path: `/${lang}/servicios/${s.slug}` },
  ];

  return (
    <>
      <JsonLd data={servicioJsonLd(lang, s)} />
      <JsonLd data={faqJsonLd(s.faq)} />
      <JsonLd data={migasJsonLd(migas)} />

      <Migas items={migas} etiqueta={t.ruta} />

      {/* Qué es esto */}
      <section className="contenedor pt-10 pb-16 md:pt-14 md:pb-24">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div>
            <h1 className="text-[clamp(1.75rem,5.5vw,3.25rem)]">{s.h1}</h1>
            <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-gris">
              {s.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Boton href={whatsapp(t.waServicio(s.card))} externo>
                {t.cotizarPorWhatsapp}
              </Boton>
              <Boton href="#planes" tono="linea">
                {t.verPrecios}
              </Boton>
            </div>
          </div>

          {/* Uno debajo del otro en celular. En dos columnas, "$2.800.000"
              en text-3xl no cabe en media pantalla de teléfono: la cifra no
              se puede partir, empujaba su columna y el ancho de más se lo
              llevaba la página entera, que empezaba a correrse de lado. En
              dólares sí cabe, y por eso solo se veía roto en pesos.

              El min-w-0 es el cinturón: una celda de grid no se encoge por
              debajo de su contenido a menos que uno se lo diga, así que sin
              eso cualquier cifra larga que venga después repite el problema. */}
          <dl className="grid h-fit gap-px bg-filete sm:grid-cols-2 lg:grid-cols-1">
            <div className="min-w-0 bg-blanco p-6 lg:border-l lg:border-filete-fuerte">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-gris">
                {t.desde}
              </dt>
              <dd className="mt-2">
                <Precio
                  valor={desde(s)}
                  className="cifra text-3xl font-semibold tracking-tight"
                />
              </dd>
            </div>
            {s.entrega && (
              <div className="min-w-0 bg-blanco p-6 lg:border-l lg:border-filete-fuerte">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-gris">
                  {t.entrega}
                </dt>
                <dd className="mt-2 font-semibold leading-snug">{s.entrega}</dd>
              </div>
            )}
          </dl>
        </div>
      </section>

      {/* ¿Qué necesitas?
          Esta sección no filtra clientes, los orienta. La columna derecha
          manda a cada quien al servicio que sí le resuelve el problema. */}
      <section className="seccion bg-suave">
        <div className="contenedor">
          <Revelar>
            <TituloSeccion
              antetitulo={t.paraQueNoPierdasTiempo}
              titulo={t.esEstoLoQueNecesitas}
              bajada={t.esEstoBajada}
            />
          </Revelar>

          <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-16">
            <Revelar>
              <h3 className="mb-6 text-xl">{t.justoLoTuyo}</h3>
              <ListaSi items={s.siEsParaTi} />
            </Revelar>

            <Revelar retraso={80}>
              <h3 className="mb-6 text-xl">{t.otraCosaTitulo}</h3>
              <ul className="space-y-5">
                {s.otraCosa.map((item) => (
                  <li key={item.texto} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[0.72rem] h-px w-3 shrink-0 bg-gris"
                    />
                    <span className="text-[0.9375rem] leading-relaxed text-gris">
                      {item.texto}
                      {item.ir && (
                        <>
                          {" "}
                          <Link
                            href={`/${lang}${item.ir.href}`}
                            className="font-semibold whitespace-nowrap text-acento underline decoration-acento/30 decoration-2 underline-offset-4 transition-colors hover:text-acento-hondo hover:decoration-acento-hondo"
                          >
                            {item.ir.label} →
                          </Link>
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </Revelar>
          </div>
        </div>
      </section>

      {/* Qué me llevo */}
      <section className="seccion">
        <div className="contenedor">
          <Revelar>
            <TituloSeccion
              antetitulo={t.queIncluye}
              titulo={t.vaEnTodosLosPlanes}
            />
          </Revelar>

          {/* Seis tarjetas, siempre. Con cinco quedaba un hueco gris en la
              tercera columna. Si algún día agregas una séptima, agrega también
              la octava o vuelve el hueco. */}
          <div className="mt-12 grid gap-px bg-filete sm:grid-cols-2 lg:grid-cols-3">
            {s.incluyeSiempre.map((item, i) => (
              <Revelar key={item.title} retraso={i * 50}>
                <div className="realza h-full bg-blanco p-7">
                  <h3 className="text-lg">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-gris">
                    {item.detail}
                  </p>
                </div>
              </Revelar>
            ))}
          </div>

          <Revelar>
            <div className="mt-14 border-t border-filete pt-10">
              <h3 className="mb-6 text-xl">{t.noVaIncluido}</h3>
              <div className="max-w-2xl">
                <ListaNo items={s.noIncluye} />
              </div>
            </div>
          </Revelar>
        </div>
      </section>

      {/* Cuánto vale */}
      <section id="planes" className="seccion bg-suave">
        <div className="contenedor">
          <Revelar>
            <TituloSeccion
              antetitulo={t.precios}
              titulo={t.losPlanes}
              bajada={t.planesBajada}
            />
          </Revelar>

          {/* Igual que en el home: las columnas siguen a cuántos planes hay,
              para no dejar una celda vacía en los servicios de dos planes. */}
          {/* Con un solo plan (tienda, renovación, mantenimiento) va una
              sola columna: en dos, la celda vacía quedaba como un bloque gris. */}
          <div
            className={`mt-12 grid gap-px bg-filete ${
              s.planes.length === 1
                ? "max-w-2xl"
                : s.planes.length > 2
                  ? "sm:grid-cols-2 lg:grid-cols-3"
                  : "sm:grid-cols-2"
            }`}
          >
            {s.planes.map((p, i) => (
              <Revelar key={p.name} retraso={i * 60}>
                {/* El orden responde a cómo se decide una compra: primero
                    para quién es, después cuánto vale, después cuándo lo
                    tienes, y al final el detalle. El tiempo de entrega salió
                    de la lista de puntos a su propio renglón porque es lo
                    segundo que pregunta todo el mundo. */}
                <div
                  className={`realza flex h-full flex-col bg-blanco p-8 ${
                    p.destacado ? "ring-2 ring-inset ring-acento" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl">{p.name}</h3>
                    {p.destacado && (
                      <span className="shrink-0 rounded-full bg-acento px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-wider text-blanco">
                        {t.elMasCompleto}
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 leading-relaxed text-gris">
                    {p.paraQuien}
                  </p>

                  <p className="mt-7 flex flex-wrap items-baseline gap-x-2">
                    <PrecioPlan
                      plan={p}
                      conector={t.rangoA}
                      className={`cifra font-semibold leading-none ${
                        p.hasta ? "text-[2rem]" : "text-[2.5rem]"
                      }`}
                    />
                    <span className="text-sm text-gris">
                      {p.billing === "cada" ? t.cadaUno : t.pagoUnico}
                    </span>
                  </p>

                  {p.entrega && (
                    <p className="mt-4 inline-flex w-fit items-center gap-2 bg-suave px-3 py-1.5 text-sm font-semibold">
                      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-menta" />
                      {p.entrega}
                    </p>
                  )}

                  <div className="mt-7 flex-1 border-t border-filete pt-7">
                    <ListaSi items={p.incluye} />
                  </div>

                  {/* Con demo: el botón lleva al paso a paso y WhatsApp
                      queda de segunda opción. Ver src/lib/demo.ts. */}
                  {p.demo ? (
                    <>
                      <Boton
                        href={enlaceDemo(lang, p)}
                        tono={p.destacado ? "principal" : "linea"}
                        className="mt-8 w-full"
                      >
                        {f.quieroMiDemo}
                      </Boton>
                      <a
                        href={whatsapp(t.waPlan(p.name, s.card, precioDePlan(p, t.rangoA)))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 text-center text-sm font-semibold text-gris underline underline-offset-2 transition-colors hover:text-tinta"
                      >
                        {f.oPreguntaPorWhatsapp}
                      </a>
                    </>
                  ) : (
                    <Boton
                      href={whatsapp(t.waPlan(p.name, s.card, precioDePlan(p, t.rangoA)))}
                      externo
                      tono={p.destacado ? "principal" : "linea"}
                      className="mt-8 w-full"
                    >
                      {t.preguntarPorEste}
                    </Boton>
                  )}
                </div>
              </Revelar>
            ))}
          </div>

          {/* Extras y la letra que no es chica */}
          <Revelar>
            <div className="mt-12 grid gap-10 border-t border-filete-fuerte pt-10 md:grid-cols-[1fr_1.2fr]">
              <div>
                <h3 className="mb-5 text-lg">{t.siNecesitasMas}</h3>
                <dl className="space-y-3">
                  {s.extras.map((e) => (
                    <div
                      key={e.label}
                      className="flex items-baseline justify-between gap-4 border-b border-filete pb-3"
                    >
                      <dt className="text-[0.9375rem]">{e.label}</dt>
                      <dd className="cifra shrink-0 font-semibold">{e.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {s.nota && (
                <div className="border-l-2 border-acento pl-6">
                  <h3 className="mb-3 text-lg">{t.ojoConEsto}</h3>
                  <p className="leading-relaxed text-gris">{s.nota}</p>
                </div>
              )}
            </div>
          </Revelar>
        </div>
      </section>

      {/* El demo gratis, solo donde hay algo nuevo que mostrar (no en
          Mantenimiento). */}
      {s.planes.some((p) => p.demo) && <DemoGratis lang={lang} t={t} />}

      {/* Las dudas que quedan */}
      <section className="seccion">
        <div className="contenedor">
          <Revelar>
            <TituloSeccion
              antetitulo={t.preguntas}
              titulo={t.loQueMasPreguntan}
            />
          </Revelar>
          <Revelar>
            <div className="mt-12 max-w-3xl">
              <Faq lang={lang} preguntas={s.faq} />
            </div>
          </Revelar>
        </div>
      </section>

      <CtaFinal
        t={t}
        titulo={t.arrancamosCon(s.card.toLowerCase())}
        mensaje={t.waServicio(s.card)}
      />
    </>
  );
}
