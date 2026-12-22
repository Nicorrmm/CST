import { meta, migasJsonLd } from "@/lib/seo";
import { proyectos } from "@/data/contenido";
import { esIdioma, paramsDeIdioma, type Idioma } from "@/i18n/idiomas";
import { textos } from "@/i18n/textos";
import Migas from "@/components/Migas";
import Proyectos from "@/components/Proyectos";
import CtaFinal from "@/components/CtaFinal";
import JsonLd from "@/components/JsonLd";

export const generateStaticParams = paramsDeIdioma;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang: bruto } = await params;
  const lang: Idioma = esIdioma(bruto) ? bruto : "es";

  return meta({
    lang,
    title:
      lang === "es"
        ? "Trabajo real: tienda online y software a medida"
        : "Real work: an online store and custom software",
    description:
      lang === "es"
        ? "Trabajo que está andando: la tienda online de Eclipse Perfumería, con pago en cuotas, y el software con el que manejan su local. Con capturas y videos de verdad."
        : "Work that is live: the Eclipse Perfumería online store, with instalment payments, and the software they use to run their shop. With real screenshots and videos.",
    path: "/proyectos",
  });
}

export default async function Page({ params }: Props) {
  const { lang: bruto } = await params;
  const lang: Idioma = esIdioma(bruto) ? bruto : "es";
  const t = textos(lang);

  const migas = [
    { name: t.inicio, path: `/${lang}` },
    { name: t.trabajoReal, path: `/${lang}/proyectos` },
  ];

  return (
    <>
      <JsonLd data={migasJsonLd(migas)} />
      <Migas items={migas} etiqueta={t.ruta} />

      <div className="contenedor pt-10 md:pt-14">
        <h1 className="max-w-3xl text-[clamp(1.75rem,5.5vw,3.25rem)]">
          {t.proyectosH1(proyectos(lang).length)}
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-gris">
          {t.proyectosIntro}
        </p>
      </div>

      <Proyectos
        lang={lang}
        t={t}
        antetitulo={t.proyectosUnoAUno}
        titulo={t.proyectosAntesDespues}
        bajada={t.proyectosDetalle}
      />

      <CtaFinal t={t} mensaje={t.waProyectos} />
    </>
  );
}
