"use client";

import { useSearchParams } from "next/navigation";
import type { Idioma } from "@/i18n/idiomas";
import { textosFormulario } from "@/i18n/formulario";
import type { DefFormulario, Respuestas } from "@/data/formularios/tipos";
import { valorOpcion } from "@/data/formularios/reglas";
import { POSICION_NECESIDAD, type PlanDemo } from "@/lib/demo";
import { Formulario } from "./Formulario";

/**
 * El formulario de identidad dentro de la página del demo.
 *
 * Lee de la dirección qué plan tocó el cliente (?plan=web-profesional) y deja
 * marcada la respuesta de "¿Qué te gustaría tener?". Así el que vino desde
 * Tienda Online no tiene que decir otra vez que quiere una tienda.
 *
 * La lista de planes llega desde el servidor (la página), para no cargar en
 * el navegador todos los textos de los servicios.
 */
export function DemoFormulario({
  def,
  lang,
  planes,
}: {
  def: DefFormulario;
  lang: Idioma;
  planes: PlanDemo[];
}) {
  const t = textosFormulario(lang);
  const slug = useSearchParams().get("plan");
  const plan = planes.find((p) => p.slug === slug);

  let iniciales: Respuestas | undefined;
  if (plan) {
    const pregunta = def.pasos
      .flatMap((p) => p.campos)
      .find((c) => c.id === "necesidad");
    const opcion = pregunta?.opciones?.[POSICION_NECESIDAD[plan.tipo]];
    if (opcion) iniciales = { necesidad: valorOpcion(opcion) };
  }

  return (
    <Formulario
      key={plan?.slug ?? "sin-plan"}
      def={def}
      lang={lang}
      iniciales={iniciales}
      plan={plan?.nombre}
      encabezado={
        plan && (
          <div className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl bg-suave px-5 py-4">
            <span className="text-sm text-gris">{t.planElegido}:</span>
            <span className="font-semibold text-tinta">{plan.nombre}</span>
            <span className="w-full text-sm text-gris">{t.demoQueVeras[plan.tipo]}.</span>
            <span className="w-full text-sm text-gris">{t.cambiarlo}</span>
          </div>
        )
      }
    />
  );
}
