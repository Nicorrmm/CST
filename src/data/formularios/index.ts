import type { Idioma } from "@/i18n/idiomas";
import type { DefFormulario, FormularioId } from "./tipos";
import { identidadEs } from "./identidad.es";
import { identidadEn } from "./identidad.en";
import {
  briefPaginaWeb,
  briefPlanCompleto,
  briefRenovacion,
  briefSoftware,
} from "./briefs";
import { datosDelNegocio } from "./datos";

/**
 * El único lugar desde donde se piden los formularios.
 *
 * Solo el de identidad tiene inglés: es el único público. Los briefs y los
 * datos del negocio los manda Nico a clientes con los que ya habló, en
 * español. Si algún día hace falta, se agregan aquí.
 */
const FORMULARIOS: Record<FormularioId, Partial<Record<Idioma, DefFormulario>>> = {
  identidad: { es: identidadEs, en: identidadEn },
  "brief-renovacion": { es: briefRenovacion },
  "brief-pagina-web": { es: briefPaginaWeb },
  "brief-software": { es: briefSoftware },
  "brief-plan-completo": { es: briefPlanCompleto },
  "datos-del-negocio": { es: datosDelNegocio },
};

export const esFormularioId = (v: unknown): v is FormularioId =>
  typeof v === "string" && Object.prototype.hasOwnProperty.call(FORMULARIOS, v);

export const formulario = (id: FormularioId, lang: Idioma) =>
  FORMULARIOS[id][lang];

/**
 * Los briefs por dirección: /es/tu-proyecto/brief/<slug>.
 * El de "pagina-web" sirve también para Tienda Online: trae la pregunta de
 * si va a vender en línea, con productos, pagos y envíos.
 */
export const BRIEFS = {
  renovacion: "brief-renovacion",
  "pagina-web": "brief-pagina-web",
  software: "brief-software",
  "plan-completo": "brief-plan-completo",
} as const satisfies Record<string, FormularioId>;

export type SlugBrief = keyof typeof BRIEFS;
