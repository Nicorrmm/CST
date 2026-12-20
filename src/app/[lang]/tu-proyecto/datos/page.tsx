import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { esIdioma, type Idioma } from "@/i18n/idiomas";
import { formulario } from "@/data/formularios";
import { PaginaPrivada } from "@/components/formulario/PaginaPrivada";

/**
 * Datos del negocio: /es/tu-proyecto/datos. Va al final, cuando el cliente
 * ya firmó y pagó la cuota inicial. Solo en español.
 */

export const metadata: Metadata = {
  title: "Datos del negocio",
  robots: { index: false, follow: false },
};

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: bruto } = await params;
  if (!esIdioma(bruto)) notFound();
  const lang: Idioma = bruto;
  const def = formulario("datos-del-negocio", lang);
  if (!def) notFound();
  return <PaginaPrivada def={def} lang={lang} />;
}
