import { Suspense } from "react";
import { meta, migasJsonLd } from "@/lib/seo";
import { esIdioma, paramsDeIdioma, type Idioma } from "@/i18n/idiomas";
import { textos } from "@/i18n/textos";
import { textosFormulario } from "@/i18n/formulario";
import { formulario } from "@/data/formularios";
import { planesConDemo } from "@/lib/demo";
import { whatsapp } from "@/data/site";
import Migas from "@/components/Migas";
import JsonLd from "@/components/JsonLd";
import { Antetitulo } from "@/components/ui";
import { DemoFormulario } from "@/components/formulario/DemoFormulario";

export const generateStaticParams = paramsDeIdioma;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang: bruto } = await params;
  const lang: Idioma = esIdioma(bruto) ? bruto : "es";
  const t = textosFormulario(lang);
  return meta({
    lang,
    title: t.demoMetaTitulo,
    description: t.demoMetaDescripcion,
    path: "/demo",
  });
}

/**
 * El demo gratis: la puerta para que cualquiera haga el proceso solo.
 *
 * Arriba, el paso a paso completo (las 6 etapas de la Guía de proceso con
 * clientes, contadas para el cliente). Abajo, el formulario de identidad.
 * Los botones "Quiero mi demo gratis" de cada plan llegan aquí con el plan
 * en la dirección, y el formulario ya lo trae marcado.
 *
 * La página es estática (rápida y barata). Lo único que depende de la
 * dirección es el formulario, por eso va dentro de <Suspense>.
 */
export default async function Page({ params }: Props) {
  const { lang: bruto } = await params;
  const lang: Idioma = esIdioma(bruto) ? bruto : "es";
  const t = textos(lang);
  const f = textosFormulario(lang);
  const def = formulario("identidad", lang);
  if (!def) return null;

  const migas = [
    { name: t.inicio, path: `/${lang}` },
    { name: f.demoAntetitulo, path: `/${lang}/demo` },
  ];

  return (
    <>
      <JsonLd data={migasJsonLd(migas)} />
      <Migas items={migas} etiqueta={t.ruta} />

      <section className="contenedor pt-10 pb-14 md:pt-14 md:pb-20">
        <Antetitulo>{f.demoAntetitulo}</Antetitulo>
        <h1 className="max-w-4xl text-[clamp(1.75rem,5.5vw,3.25rem)]">{f.demoH1}</h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-gris">{f.demoBajada}</p>
        <a
          href="#formulario"
          className="barrido mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-acento px-7 py-3.5 text-[0.9375rem] font-semibold tracking-tight text-blanco transition-colors duration-300 [--color-barrido:var(--color-acento-hondo)]"
        >
          {f.demoEmpieza} ↓
        </a>
      </section>

      <section className="bg-suave py-16 md:py-24">
        <div className="contenedor">
          <h2 className="text-[clamp(1.5rem,4vw,2.25rem)]">{f.demoComo}</h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {f.demoPasos.map((p, i) => (
              <li key={p.titulo} className="rounded-2xl bg-blanco p-6">
                <span className="cifra text-3xl font-light text-acento">{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold text-tinta">{p.titulo}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-gris">{p.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="formulario" className="contenedor scroll-mt-24 py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[clamp(1.5rem,4vw,2.25rem)]">{def.titulo}</h2>
          <p className="mt-4 text-gris">{def.bajada}</p>
          <div className="mt-10">
            <Suspense
              fallback={
                <p className="rounded-3xl border border-filete p-10 text-gris">{f.cargando}</p>
              }
            >
              <DemoFormulario def={def} lang={lang} planes={planesConDemo(lang)} />
            </Suspense>
          </div>
          <p className="mt-8 text-center text-sm text-gris">
            <a
              href={whatsapp(lang === "es" ? "Hola, quiero mi demo gratis." : "Hi, I'd like my free demo.")}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-acento underline underline-offset-2"
            >
              {f.oPreguntaPorWhatsapp}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
