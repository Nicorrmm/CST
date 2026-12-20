import Link from "next/link";
import type { Idioma } from "@/i18n/idiomas";
import { textosFormulario } from "@/i18n/formulario";
import type { DefFormulario } from "@/data/formularios/tipos";
import { Antetitulo } from "@/components/ui";
import { Formulario } from "./Formulario";

/**
 * La página de un formulario "de después": los briefs y los datos del
 * negocio. No salen en el menú ni en Google (noindex). Nico manda el link
 * por WhatsApp cuando ya hubo cita y cotización.
 *
 * No tienen clave a propósito: no guardan nada sensible (ni contraseñas ni
 * cédulas) y una clave sería una cosa más que el cliente tiene que pedir.
 * Si un desconocido llega aquí, la nota lo manda al demo gratis.
 */
export function PaginaPrivada({ def, lang }: { def: DefFormulario; lang: Idioma }) {
  const f = textosFormulario(lang);
  return (
    <section className="contenedor pt-10 pb-20 md:pt-14 md:pb-28">
      <div className="mx-auto max-w-3xl">
        <Antetitulo>{f.tuProyecto}</Antetitulo>
        <h1 className="text-[clamp(1.75rem,5.5vw,3rem)]">{def.titulo}</h1>
        <p className="mt-6 text-lg leading-relaxed text-gris">{def.bajada}</p>
        <p className="mt-4 text-sm text-gris">
          {f.privadaNota}{" "}
          <Link href={`/${lang}/demo`} className="font-semibold text-acento underline underline-offset-2">
            {f.irAlDemo}
          </Link>
        </p>
        <div className="mt-10">
          <Formulario def={def} lang={lang} />
        </div>
      </div>
    </section>
  );
}
