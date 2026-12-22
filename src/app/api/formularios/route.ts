import { NextResponse } from "next/server";
import { esIdioma } from "@/i18n/idiomas";
import { esFormularioId, formulario } from "@/data/formularios";
import {
  camposVisibles,
  estaVacio,
  pasosVisibles,
  revisarTodo,
} from "@/data/formularios/reglas";
import type { DefFormulario, Respuestas } from "@/data/formularios/tipos";
import { site } from "@/data/site";

/**
 * Recibe las respuestas de los formularios y las pasa a la hoja de Google.
 *
 * El camino: navegador → esta ruta (en Vercel) → Apps Script de Google →
 * una pestaña de la hoja "CST · Formularios" en estoes.cst@gmail.com, y un
 * correo de aviso a esa misma cuenta.
 *
 * ¿Por qué no mandar directo del navegador a Google? Porque la dirección del
 * script y la clave quedarían a la vista de cualquiera que abra la página, y
 * cualquiera podría llenar la hoja de basura. Aquí, en el servidor, quedan
 * escondidas, y antes de mandar nada revisamos cuatro cosas:
 *   1. La casilla trampa: invisible para personas; si viene llena, es un robot.
 *   2. El tiempo: nadie llena el formulario en menos de 4 segundos.
 *   3. Turnstile (Cloudflare): la verificación de humano. En Production es
 *      obligatoria: sin su clave no se guarda nada.
 *   4. Las respuestas, con las MISMAS reglas que usa el formulario.
 *
 * Variables que van en Vercel (ver docs/FORMULARIOS.md):
 *   GOOGLE_SCRIPT_URL      la dirección del Apps Script publicado
 *   FORMULARIOS_SECRETO    una clave larga, la misma que va en el script
 *   TURNSTILE_SECRET_KEY   la clave secreta de Turnstile (obligatoria en Production)
 *
 * Las tres van SOLO en Production: en las vistas previas no hay Turnstile,
 * y no queremos que una vista previa escriba en la hoja de verdad.
 *
 * Si faltan las dos primeras, responde 503 y el formulario le ofrece al
 * cliente mandar sus respuestas por WhatsApp. Nada se pierde.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
/* Le damos a Google hasta 25 s (ver más abajo); la función necesita un poco más. */
export const maxDuration = 30;

const TOPE_BYTES = 60_000;
const TIEMPO_MINIMO_MS = 4_000;

/* Un freno simple por dirección: 5 envíos cada 10 minutos. Vive en la
   memoria de cada servidor de Vercel, así que no es perfecto (si Vercel
   abre varios, cada uno cuenta por su lado), pero frena a quien insiste. */
const VENTANA_MS = 10 * 60_000;
const MAX_POR_VENTANA = 5;
const envios = new Map<string, number[]>();

function demasiados(ip: string) {
  const ahora = Date.now();
  const recientes = (envios.get(ip) ?? []).filter((t) => ahora - t < VENTANA_MS);
  recientes.push(ahora);
  envios.set(ip, recientes);
  if (envios.size > 5_000) envios.clear();
  return recientes.length > MAX_POR_VENTANA;
}

const no = (status: number, error: string) =>
  NextResponse.json({ ok: false, error }, { status });

/** Al robot se le dice que todo salió bien, para que no aprenda a esquivarnos. */
const finjo = () => NextResponse.json({ ok: true });

/** ¿Es el sitio de verdad (somoscst.com), y no una vista previa ni el computador de Nico? */
const enProduccion = () => process.env.VERCEL_ENV === "production";

/** Los nombres desde los que aceptamos la verificación: somoscst.com y www.somoscst.com. */
const DOMINIO = new URL(site.url).hostname.replace(/^www\./, "");
const dominioValido = (h: unknown) =>
  typeof h === "string" && (h === DOMINIO || h === `www.${DOMINIO}`);

async function verificarTurnstile(token: unknown, ip: string) {
  const secreto = process.env.TURNSTILE_SECRET_KEY;
  if (!secreto) {
    // En el sitio de verdad, sin la clave de Turnstile no se guarda nada:
    // es mejor que el cliente vea "usa WhatsApp" a que la hoja quede abierta
    // a robots sin que nadie se entere. En pruebas sí se deja pasar.
    if (enProduccion()) {
      console.error("formularios: falta TURNSTILE_SECRET_KEY en Production");
      return false;
    }
    return true;
  }
  if (typeof token !== "string" || !token || token.length > 2048) return false;
  try {
    const cuerpo = new URLSearchParams({ secret: secreto, response: token });
    if (ip) cuerpo.set("remoteip", ip);
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      { method: "POST", body: cuerpo, signal: AbortSignal.timeout(8_000) },
    );
    const datos = (await res.json()) as { success?: boolean; hostname?: string };
    if (datos.success !== true) return false;
    // Cloudflare dice desde qué página se resolvió el cuadrito. Si no es la
    // nuestra, alguien está reusando nuestra llave pública en otro sitio.
    return !enProduccion() || dominioValido(datos.hostname);
  } catch {
    return false;
  }
}

/**
 * Las columnas de la hoja: todas las preguntas del formulario, en orden,
 * respondidas o no. Así la hoja siempre tiene las mismas columnas y en el
 * mismo orden. Si dos preguntas se llaman igual, la segunda lleva el paso
 * entre paréntesis.
 */
function columnas(def: DefFormulario) {
  const nombres = new Map<string, string>();
  const usados = new Set<string>();
  for (const p of def.pasos) {
    for (const c of p.campos) {
      let nombre = c.etiqueta;
      if (usados.has(nombre)) nombre = `${c.etiqueta} (${p.titulo})`;
      usados.add(nombre);
      nombres.set(c.id, nombre);
    }
  }
  return nombres;
}

function valores(def: DefFormulario, r: Respuestas, nombres: Map<string, string>) {
  const fila: Record<string, string> = {};
  for (const p of pasosVisibles(def, r)) {
    for (const c of camposVisibles(p, r)) {
      const v = r[c.id];
      if (estaVacio(v)) continue;
      fila[nombres.get(c.id) ?? c.etiqueta] = Array.isArray(v) ? v.join(", ") : v.trim();
    }
  }
  return fila;
}

const textoCorto = (v: unknown, tope: number) =>
  typeof v === "string" ? v.slice(0, tope) : "";

/**
 * El número de envío lo inventa el navegador una sola vez por formulario y
 * lo repite si el cliente le da "Reintentar". El Apps Script recuerda los
 * números que ya guardó: si Google tardó y nosotros alcanzamos a decir
 * "falló", el reintento no deja una fila doble.
 */
const ENVIO_ID = /^[A-Za-z0-9-]{8,64}$/;

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-real-ip") ??
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "";

  const largo = Number(req.headers.get("content-length") ?? 0);
  if (largo > TOPE_BYTES) return no(413, "muy-grande");

  let crudo: string;
  try {
    crudo = await req.text();
  } catch {
    return no(400, "sin-cuerpo");
  }
  if (crudo.length > TOPE_BYTES) return no(413, "muy-grande");

  let b: Record<string, unknown>;
  try {
    const parseado: unknown = JSON.parse(crudo);
    if (!parseado || typeof parseado !== "object" || Array.isArray(parseado)) {
      return no(400, "formato");
    }
    b = parseado as Record<string, unknown>;
  } catch {
    return no(400, "formato");
  }

  // 1 y 2. Trampa y tiempo: a los robots se les finge éxito.
  if (typeof b.trampa === "string" && b.trampa.trim() !== "") return finjo();
  // El navegador manda cuánto tardó, no la hora: si su reloj está mal
  // puesto, una hora de inicio haría ver "rápido" a una persona de verdad.
  const tiempo = typeof b.tiempo === "number" ? b.tiempo : 0;
  if (!(tiempo >= TIEMPO_MINIMO_MS)) return finjo();

  if (ip && demasiados(ip)) return no(429, "demasiados");

  if (b.acepta !== true) return no(400, "sin-autorizacion");
  const id = b.formulario;
  const idioma = typeof b.idioma === "string" ? b.idioma : "";
  if (!esFormularioId(id) || !esIdioma(idioma)) return no(400, "formulario");
  const def = formulario(id, idioma);
  if (!def) return no(400, "formulario");

  // 4. Las respuestas, con las reglas de siempre.
  if (!revisarTodo(def, b.respuestas)) return no(400, "respuestas");
  const r = b.respuestas as Respuestas;

  // 3. Verificación de humano (después de lo barato, para no gastarla).
  if (!(await verificarTurnstile(b.turnstile, ip))) return no(403, "verificacion");

  const url = process.env.GOOGLE_SCRIPT_URL;
  const secreto = process.env.FORMULARIOS_SECRETO;
  if (!url || !secreto) return no(503, "sin-configurar");

  const nombres = columnas(def);
  const origen = textoCorto(b.origen, 200);
  const envio = {
    secreto,
    hoja: def.hoja,
    titulo: def.titulo,
    fecha: new Date().toLocaleString("es-CO", { timeZone: "America/Bogota" }),
    plan: textoCorto(b.plan, 80),
    idioma: def.idioma,
    origen: origen.startsWith("/") ? origen : "",
    negocio: typeof r.negocio === "string" ? r.negocio.slice(0, 120) : "",
    envio: typeof b.envio === "string" && ENVIO_ID.test(b.envio) ? b.envio : "",
    columnas: [...nombres.values()],
    valores: valores(def, r, nombres),
  };

  try {
    // Google responde con una redirección: fetch la sigue sola.
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(envio),
      redirect: "follow",
      // Google a veces se demora (sobre todo la primera vez del día). Con 15 s
      // cortábamos envíos que sí se guardaban y el cliente reintentaba.
      signal: AbortSignal.timeout(25_000),
    });
    const datos = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    if (!res.ok || datos?.ok !== true) return no(502, "google");
  } catch {
    return no(502, "google");
  }

  return NextResponse.json({ ok: true });
}
