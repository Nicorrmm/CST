import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { esIdioma, type Idioma } from "@/i18n/idiomas";
import { BRIEFS, formulario, type SlugBrief } from "@/data/formularios";
import { PaginaPrivada } from "@/components/formulario/PaginaPrivada";

/**
 * Los briefs: /es/tu-proyecto/brief/renovacion, /pagina-web, /software y
 * /plan-completo. Solo en español (ver src/data/formularios/index.ts).
 * Qué link mandar según el plan: docs/FORMULARIOS.md.
 */

export const dynamicParams = false;

type Params = { lang: string; tipo: string };
type Props = { params: Promise<Params> };

// Igual que en servicios/[slug]: se devuelven idioma y tipo juntos.
// Solo español, así /en/tu-proyecto/brief/... da 404.
export function generateStaticParams() {
  return Object.keys(BRIEFS).map((tipo) => ({ lang: "es", tipo }));
}

const esSlug = (v: string): v is SlugBrief =>
  Object.prototype.hasOwnProperty.call(BRIEFS, v);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, tipo } = await params;
  const def = esIdioma(lang) && esSlug(tipo) ? formulario(BRIEFS[tipo], lang) : undefined;
  return {
    title: def?.titulo ?? "Brief",
    robots: { index: false, follow: false },
  };
}

export default async function Page({ params }: Props) {
  const { lang: bruto, tipo } = await params;
  if (!esIdioma(bruto) || !esSlug(tipo)) notFound();
  const lang: Idioma = bruto;
  const def = formulario(BRIEFS[tipo], lang);
  if (!def) notFound();
  return <PaginaPrivada def={def} lang={lang} />;
}
