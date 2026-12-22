import { faqHome } from "@/data/contenido";
import { descripcionCorta } from "@/data/site";
import { meta, faqJsonLd } from "@/lib/seo";
import { esIdioma, paramsDeIdioma, type Idioma } from "@/i18n/idiomas";
import { textos } from "@/i18n/textos";
import Hero from "@/components/Hero";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import Proyectos from "@/components/Proyectos";
import Precios from "@/components/Precios";
import CtaFinal from "@/components/CtaFinal";
import Revelar from "@/components/Revelar";
import Manifiesto from "@/components/Manifiesto";
import Servicios from "@/components/Servicios";
import DemoGratis from "@/components/DemoGratis";
import { TituloSeccion } from "@/components/ui";

export const generateStaticParams = paramsDeIdioma;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: bruto } = await params;
  const lang: Idioma = esIdioma(bruto) ? bruto : "es";

  return meta({
    lang,
    title:
      lang === "es"
        ? "CST · Páginas web, tiendas online y software en Bogotá"
        : "CST · Websites, online stores and software from Bogotá",
    description: descripcionCorta[lang],
    path: "/",
  });
}

/**
 * Home. Una idea por pantalla, y el scroll como hilo:
 *   1. Hero: el logo se dibuja y la promesa sube palabra por palabra
 *   2. Manifiesto: lo que NO hacemos, enorme, encendiéndose al bajar
 *   3. Servicios: uno a la vez, con el número pegado a la izquierda
 *   4. Demo gratis: un bloque oscuro con el paso a paso corto
 *   5. Trabajo real: capturas que se abren al entrar en pantalla
 *   6. Precios
 *   7. Las dudas que frenan la compra
 *   8. Cierre: un bloque negro que crece hasta ocupar todo el ancho
 *
 * Sin sección de "proceso", sin "nosotros", sin logos de tecnologías. Lo que
 * no ayuda a decidir, estorba. El movimiento vive en components/movimiento y
 * en el bloque "Movimiento" de globals.css.
 */
export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: bruto } = await params;
  const lang: Idioma = esIdioma(bruto) ? bruto : "es";
  const t = textos(lang);

  const preguntas = faqHome(lang);

  return (
    <>
      {/*
        El FAQPage del home. Las preguntas están escritas contra búsquedas
        reales ("cuánto cuesta una página web"), así que este bloque es lo
        que puede hacer que el sitio aparezca respondiendo esa búsqueda
        directamente en Google, sin que nadie entre a la página.
      */}
      <JsonLd data={faqJsonLd(preguntas)} />

      <Hero lang={lang} t={t} />

      {/* Qué hacemos: primero lo que NO, en grande, y después los cinco
          servicios de a uno. */}
      <Manifiesto t={t} />
      <Servicios lang={lang} t={t} />

      {/* El demo gratis, en negro para que se vea al bajar rápido. */}
      <DemoGratis lang={lang} t={t} />

      <Proyectos lang={lang} t={t} />
      <Precios lang={lang} t={t} />

      {/* Las dudas que frenan la compra, contestadas antes de que escriban. */}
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
              <Faq lang={lang} preguntas={preguntas} />
            </div>
          </Revelar>
        </div>
      </section>

      <CtaFinal t={t} />
    </>
  );
}
