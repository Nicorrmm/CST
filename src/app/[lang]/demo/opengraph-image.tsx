import { imagenOg, tamanoOg, tipoOg } from "@/lib/og";
import { esIdioma, paramsDeIdioma, type Idioma } from "@/i18n/idiomas";
import { textosFormulario } from "@/i18n/formulario";

/**
 * La imagen para compartir del demo gratis. Es la que se ve cuando Nico
 * manda el link por WhatsApp o Instagram, así que dice lo importante:
 * que es gratis y qué recibe la persona.
 */
export const generateStaticParams = paramsDeIdioma;
export const alt = "CST – Demo gratis";
export const size = tamanoOg;
export const contentType = tipoOg;

export default async function Image({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: bruto } = await params;
  const lang: Idioma = esIdioma(bruto) ? bruto : "es";
  const f = textosFormulario(lang);

  return imagenOg({
    titulo: f.demoH1,
    etiqueta: f.demoAntetitulo,
    precio: lang === "es" ? "$0 · sin compromiso" : "$0 · no commitment",
  });
}
