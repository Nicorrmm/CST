import type { Idioma } from "@/i18n/idiomas";
import type { Plan, TipoDemo } from "@/data/tipos";
import { servicios } from "@/data/contenido";

/**
 * El botón "Quiero mi demo gratis" de cada plan.
 *
 * Cada plan dice qué tipo de demo le toca (campo `demo` en servicios.*.ts).
 * El botón lleva a /<idioma>/demo?plan=<nombre-del-plan>, y allá el
 * formulario de identidad arranca con la respuesta de "¿Qué te gustaría
 * tener?" ya marcada. El cliente la puede cambiar.
 *
 * Mantenimiento no tiene demo: no hay nada nuevo que mostrar.
 */
export type { TipoDemo };

/**
 * Posición de la respuesta en la pregunta "necesidad" del formulario de
 * identidad. Va por posición y no por texto para servir a los dos idiomas.
 */
export const POSICION_NECESIDAD: Record<TipoDemo, number> = {
  pagina: 0,
  renovacion: 1,
  tienda: 2,
  software: 3,
  completo: 4,
};

/** "Web Profesional" → "web-profesional". Sin tildes ni espacios. */
export const slugPlan = (nombre: string) =>
  nombre
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const enlaceDemo = (lang: Idioma, plan?: Plan) =>
  plan?.demo
    ? `/${lang}/demo?plan=${slugPlan(plan.name)}`
    : `/${lang}/demo`;

export type PlanDemo = { slug: string; nombre: string; tipo: TipoDemo };

/** Los planes que tienen demo, para que la página del demo los reconozca. */
export const planesConDemo = (lang: Idioma): PlanDemo[] =>
  servicios(lang).flatMap((s) =>
    s.planes.flatMap((p) =>
      p.demo ? [{ slug: slugPlan(p.name), nombre: p.name, tipo: p.demo }] : [],
    ),
  );
