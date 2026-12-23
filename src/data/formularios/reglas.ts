import type {
  Campo,
  Condicion,
  DefFormulario,
  Opcion,
  Paso,
  Respuestas,
} from "./tipos";

/**
 * Las reglas de los formularios, sin nada de React.
 *
 * Las usan el navegador (para avisar al cliente) y el servidor (para no
 * confiar en el navegador). Si una regla cambia aquí, cambia en los dos.
 */

/** Topes de largo. Evitan que alguien mande un libro para llenar la hoja. */
export const LARGO_MAX = { texto: 300, parrafo: 2000 } as const;

export const valorOpcion = (o: Opcion) => (typeof o === "string" ? o : o.valor);

export const valoresDe = (c: Campo) => (c.opciones ?? []).map(valorOpcion);

const comoLista = (v: string | string[] | undefined) =>
  v === undefined ? [] : Array.isArray(v) ? v : [v];

/** ¿Se cumple la condición con lo que va respondido? Sin condición, siempre. */
export function cumple(si: Condicion | undefined, r: Respuestas) {
  if (!si) return true;
  return comoLista(r[si.campo]).some((v) => si.en.includes(v));
}

export const pasosVisibles = (def: DefFormulario, r: Respuestas) =>
  def.pasos.filter((p) => cumple(p.si, r));

export const camposVisibles = (p: Paso, r: Respuestas) =>
  p.campos.filter((c) => cumple(c.si, r));

export const estaVacio = (v: string | string[] | undefined) =>
  v === undefined || (Array.isArray(v) ? v.length === 0 : v.trim() === "");

const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Dígitos, espacios, +, guiones y paréntesis. Entre 7 y 20 caracteres. */
const TELEFONO = /^[+()\d\s-]{7,20}$/;
const FECHA = /^\d{4}-\d{2}-\d{2}$/;

export type MotivoError =
  | "obligatorio"
  | "correo"
  | "tel"
  | "fecha"
  | "largo"
  | "opcion";

/** Revisa una respuesta. Devuelve el motivo del error, o null si está bien. */
export function revisarCampo(
  c: Campo,
  v: string | string[] | undefined,
): MotivoError | null {
  if (estaVacio(v)) return c.obligatorio ? "obligatorio" : null;

  if (c.tipo === "una" || c.tipo === "varias") {
    const validos = valoresDe(c);
    const lista = comoLista(v);
    if (c.tipo === "una" && lista.length !== 1) return "opcion";
    return lista.every((x) => validos.includes(x)) ? null : "opcion";
  }

  if (typeof v !== "string") return "opcion";
  const tope = c.tipo === "parrafo" ? LARGO_MAX.parrafo : LARGO_MAX.texto;
  if (v.length > tope) return "largo";
  if (c.tipo === "correo" && !CORREO.test(v.trim())) return "correo";
  if (c.tipo === "tel" && !TELEFONO.test(v.trim())) return "tel";
  if (c.tipo === "fecha" && !FECHA.test(v.trim())) return "fecha";
  return null;
}

/** Los errores de un paso, por id de pregunta. Vacío = el paso está bien. */
export function erroresDelPaso(p: Paso, r: Respuestas) {
  const errores: Record<string, MotivoError> = {};
  for (const c of camposVisibles(p, r)) {
    const e = revisarCampo(c, r[c.id]);
    if (e) errores[c.id] = e;
  }
  return errores;
}

/**
 * Lo que de verdad se guarda: solo las preguntas visibles y respondidas, en
 * orden, con su etiqueta. Lo que el cliente llenó y después dejó de aplicar
 * (por ejemplo, la dirección de su página si al final dijo que no tiene) no
 * viaja.
 */
export function aFilas(def: DefFormulario, r: Respuestas) {
  const filas: { paso: string; etiqueta: string; valor: string }[] = [];
  for (const p of pasosVisibles(def, r)) {
    for (const c of camposVisibles(p, r)) {
      const v = r[c.id];
      if (estaVacio(v)) continue;
      filas.push({
        paso: p.titulo,
        etiqueta: c.etiqueta,
        valor: Array.isArray(v) ? v.join(", ") : v.trim(),
      });
    }
  }
  return filas;
}

/**
 * Revisión completa, la que hace el servidor. Rechaza preguntas que no
 * existen en el formulario y cualquier respuesta que no pase las reglas.
 */
export function revisarTodo(def: DefFormulario, r: unknown) {
  if (!r || typeof r !== "object" || Array.isArray(r)) return false;
  const respuestas = r as Respuestas;

  const conocidos = new Set(def.pasos.flatMap((p) => p.campos.map((c) => c.id)));
  for (const [k, v] of Object.entries(respuestas)) {
    if (!conocidos.has(k)) return false;
    const ok =
      typeof v === "string" ||
      (Array.isArray(v) && v.every((x) => typeof x === "string"));
    if (!ok) return false;
  }

  for (const p of pasosVisibles(def, respuestas)) {
    if (Object.keys(erroresDelPaso(p, respuestas)).length > 0) return false;
  }
  return true;
}
