"use client";

import Link from "next/link";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import type { Idioma } from "@/i18n/idiomas";
import { textosFormulario } from "@/i18n/formulario";
import { agenda, whatsapp } from "@/data/site";
import type {
  Campo,
  DefFormulario,
  Opcion,
  Paso,
  Respuestas,
} from "@/data/formularios/tipos";
import {
  LARGO_MAX,
  aFilas,
  camposVisibles,
  erroresDelPaso,
  estaVacio,
  pasosVisibles,
  type MotivoError,
} from "@/data/formularios/reglas";
import { Turnstile } from "./Turnstile";

/**
 * El motor que dibuja cualquier formulario del proceso con clientes.
 *
 * Recibe un formulario (solo datos, de src/data/formularios) y se encarga
 * del resto: un paso a la vez, preguntas que aparecen según lo respondido,
 * revisión final, casilla de datos personales y envío a /api/formularios,
 * que es quien lo pasa a la hoja de Google.
 *
 * Si el envío falla (por ejemplo, porque todavía no está conectada la hoja),
 * el cliente NO pierde lo que escribió: le damos un botón para mandarlo por
 * WhatsApp y otro para copiarlo.
 */

/** La llave pública de Turnstile. Si no está, no se muestra el cuadrito. */
const LLAVE_TURNSTILE = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

type Estado = "llenando" | "enviando" | "enviado" | "fallo";

/** Un número al azar para reconocer el envío. randomUUID solo existe en https. */
const nuevoId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;

const BOTON =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[0.9375rem] font-semibold tracking-tight transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60";
const BOTON_PRINCIPAL = `${BOTON} barrido bg-acento text-blanco [--color-barrido:var(--color-acento-hondo)]`;
const BOTON_LINEA = `${BOTON} barrido border border-acento text-acento [--color-barrido:var(--color-acento)] hover:text-blanco`;

const CAJA =
  "w-full rounded-xl border bg-blanco px-4 py-3 text-base text-tinta placeholder:text-gris/70 focus:border-acento focus:outline-none focus:ring-2 focus:ring-acento/25";

const valor = (o: Opcion) => (typeof o === "string" ? o : o.valor);

export function Formulario({
  def,
  lang,
  iniciales,
  plan,
  encabezado,
}: {
  def: DefFormulario;
  lang: Idioma;
  /** Respuestas que llegan ya marcadas (por ejemplo, desde el botón de un plan). */
  iniciales?: Respuestas;
  /** El nombre del plan desde el que llegó, para que Nico lo vea en la hoja. */
  plan?: string;
  /** Algo para mostrar arriba del formulario (por ejemplo, el plan elegido). */
  encabezado?: ReactNode;
}) {
  const t = textosFormulario(lang);
  const llave = `cst-form-${def.id}-${lang}`;

  const [r, setR] = useState<Respuestas>(iniciales ?? {});
  const [indice, setIndice] = useState(0);
  const [errores, setErrores] = useState<Record<string, MotivoError>>({});
  const [acepta, setAcepta] = useState(false);
  const [faltaAcepta, setFaltaAcepta] = useState(false);
  const [trampa, setTrampa] = useState("");
  const [token, setToken] = useState("");
  /* El cuadrito de Turnstile no cargó: sin él el servidor no recibe nada,
     así que en vez de dejar el botón apagado para siempre, se ofrece WhatsApp. */
  const [sinVerificacion, setSinVerificacion] = useState(false);
  /* Un número por formulario. Se repite en cada reintento para que el
     Apps Script no guarde dos filas si Google tardó en contestar. */
  const envioId = useRef("");
  const [reinicio, setReinicio] = useState(0);
  const [estado, setEstado] = useState<Estado>("llenando");
  const [copiado, setCopiado] = useState(false);
  const [listo, setListo] = useState(false);
  const inicio = useRef(0);
  const titulo = useRef<HTMLHeadingElement>(null);
  const arriba = useRef<HTMLDivElement>(null);
  const ultimaVista = useRef<string | null>(null);

  /* Al abrir: recuperar el borrador de este navegador, si hay. Lo que llega
     ya marcado desde el plan solo vale si el borrador no lo respondió. */
  useEffect(() => {
    inicio.current = Date.now();
    try {
      const guardado = window.localStorage.getItem(llave);
      if (guardado) {
        const borrador = JSON.parse(guardado) as Respuestas;
        setR((antes) => ({ ...antes, ...borrador }));
      }
    } catch {
      /* Navegador en modo privado o borrador dañado: se empieza de cero. */
    }
    setListo(true);
  }, [llave]);

  /* Guardar el borrador mientras escribe. Solo en este navegador. */
  useEffect(() => {
    if (!listo || estado === "enviado") return;
    try {
      window.localStorage.setItem(llave, JSON.stringify(r));
    } catch {
      /* Sin espacio o modo privado: no pasa nada, solo no hay borrador. */
    }
  }, [r, llave, listo, estado]);

  const pasos = useMemo(() => pasosVisibles(def, r), [def, r]);
  const total = pasos.length + 1; // + la revisión
  const actual = Math.min(indice, pasos.length);
  const enRevision = actual === pasos.length;
  const paso = enRevision ? null : pasos[actual];

  /* Al cambiar de paso, el foco va al título para que quien usa lector de
     pantalla sepa dónde quedó, y la pantalla sube al inicio del formulario. */
  const clave = `${actual}-${estado === "enviado"}`;
  useEffect(() => {
    // La primera vez (al cargar la página) no se mueve nada.
    if (ultimaVista.current === null || ultimaVista.current === clave) {
      ultimaVista.current = clave;
      return;
    }
    ultimaVista.current = clave;
    arriba.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    titulo.current?.focus({ preventScroll: true });
  }, [clave]);

  const cambiar = (id: string, v: string | string[]) => {
    setR((antes) => ({ ...antes, [id]: v }));
    if (errores[id]) {
      setErrores((antes) => {
        const { [id]: _, ...resto } = antes;
        return resto;
      });
    }
  };

  const siguiente = () => {
    if (!paso) return;
    const e = erroresDelPaso(paso, r);
    setErrores(e);
    const primero = Object.keys(e)[0];
    if (primero) {
      document.getElementById(`campo-${primero}`)?.focus();
      return;
    }
    setIndice(actual + 1);
  };

  const filas = useMemo(() => aFilas(def, r), [def, r]);

  /** Solo viaja lo que aplica: preguntas visibles y respondidas. */
  const respuestasLimpias = () => {
    const limpias: Respuestas = {};
    for (const p of pasos) {
      for (const c of camposVisibles(p, r)) {
        const v = r[c.id];
        if (!estaVacio(v)) limpias[c.id] = Array.isArray(v) ? v : v.trim();
      }
    }
    return limpias;
  };

  const resumen = () =>
    [
      t.waResumen(def.titulo),
      "",
      ...filas.map((f) => `• ${f.etiqueta}: ${f.valor}`),
    ].join("\n");

  const enviar = async () => {
    if (!acepta) {
      setFaltaAcepta(true);
      return;
    }
    if (LLAVE_TURNSTILE && !token) return;
    if (!envioId.current) envioId.current = nuevoId();
    setEstado("enviando");
    try {
      const res = await fetch("/api/formularios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formulario: def.id,
          idioma: lang,
          respuestas: respuestasLimpias(),
          plan: plan ?? "",
          origen: window.location.pathname,
          acepta: true,
          trampa,
          tiempo: Date.now() - inicio.current,
          turnstile: token,
          envio: envioId.current,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setEstado("enviado");
      try {
        window.localStorage.removeItem(llave);
      } catch {
        /* nada */
      }
    } catch {
      setEstado("fallo");
      setReinicio((n) => n + 1);
    }
  };

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(resumen());
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 2500);
    } catch {
      /* Sin permiso para copiar: queda el botón de WhatsApp. */
    }
  };

  const negocio = typeof r.negocio === "string" ? r.negocio.trim() : "";

  /* ── Ya se envió ─────────────────────────────────────────────────── */
  if (estado === "enviado") {
    // La agenda solo sale en los formularios que la piden (el del demo) y
    // si ya hay una página de citas puesta en site.ts.
    const cita = def.enviado.textoConCita ? agenda() : null;
    return (
      <div ref={arriba} className="rounded-3xl border border-filete bg-blanco p-6 sm:p-10">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gris">
          {t.queSigue}
        </p>
        <h2
          ref={titulo}
          tabIndex={-1}
          className="font-titulo text-2xl font-light tracking-tight text-tinta outline-none sm:text-3xl"
        >
          {def.enviado.titulo}
        </h2>
        <p className="mt-4 max-w-prose text-gris">
          {cita ? def.enviado.textoConCita : def.enviado.texto}
        </p>

        {cita && (
          <section className="mt-8" aria-labelledby="agenda-titulo">
            <h3 id="agenda-titulo" className="font-titulo text-xl font-light tracking-tight text-tinta">
              {t.agendaTitulo}
            </h3>
            <p className="mt-2 max-w-prose text-sm text-gris">{t.agendaBajada}</p>
            {cita.incrustar ? (
              <>
                <iframe
                  src={cita.incrustar}
                  title={t.agendaMarco}
                  loading="lazy"
                  className="mt-5 h-[720px] w-full rounded-2xl border border-filete bg-blanco"
                />
                <a
                  href={cita.abrir}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sm text-acento underline underline-offset-4"
                >
                  {t.agendaAbrir}
                </a>
              </>
            ) : (
              <a
                href={cita.abrir}
                target="_blank"
                rel="noopener noreferrer"
                className={`${BOTON_PRINCIPAL} mt-5`}
              >
                {t.agendaAbrirBoton}
              </a>
            )}
          </section>
        )}

        <a
          href={whatsapp(t.waEnviado(def.titulo, negocio))}
          target="_blank"
          rel="noopener noreferrer"
          className={`${BOTON_LINEA} mt-8`}
        >
          {t.avisarPorWhatsapp}
        </a>
      </div>
    );
  }

  return (
    <div ref={arriba} className="scroll-mt-28 rounded-3xl border border-filete bg-blanco p-5 sm:p-10">
      {encabezado}

      {/* Progreso */}
      <div className="mb-8">
        <div className="flex items-baseline justify-between gap-4 text-sm text-gris">
          <span className="font-semibold text-tinta">{t.paso(actual + 1, total)}</span>
          <span>{t.minutos(def.minutos)}</span>
        </div>
        <div
          className="mt-3 h-1.5 overflow-hidden rounded-full bg-suave"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={actual + 1}
          aria-label={t.paso(actual + 1, total)}
        >
          <div
            className="h-full rounded-full bg-acento transition-[width] duration-500"
            style={{ width: `${((actual + 1) / total) * 100}%` }}
          />
        </div>
      </div>

      {paso ? (
        <PasoVista
          paso={paso}
          r={r}
          errores={errores}
          cambiar={cambiar}
          t={t}
          titulo={titulo}
        />
      ) : (
        <Revision
          def={def}
          pasos={pasos}
          r={r}
          t={t}
          titulo={titulo}
          editar={(i) => {
            setErrores({});
            setIndice(i);
          }}
        />
      )}

      {Object.keys(errores).length > 0 && (
        <p role="alert" className="mt-6 text-sm font-semibold text-rojo">
          {t.hayErrores}
        </p>
      )}

      {enRevision && (
        <div className="mt-8 space-y-6 border-t border-filete pt-8">
          {/* Casilla trampa: invisible para personas, los robots la llenan. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label>
              Sitio web
              <input
                type="text"
                name="sitio_web"
                tabIndex={-1}
                autoComplete="off"
                value={trampa}
                onChange={(e) => setTrampa(e.target.value)}
              />
            </label>
          </div>

          <div>
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={acepta}
                onChange={(e) => {
                  setAcepta(e.target.checked);
                  if (e.target.checked) setFaltaAcepta(false);
                }}
                aria-describedby="acepta-detalle"
                aria-invalid={faltaAcepta || undefined}
                className="mt-1 size-5 shrink-0 accent-acento"
              />
              <span className="text-[0.9375rem] text-tinta">
                {t.acepto}{" "}
                <Link
                  href={`/${lang}/privacidad`}
                  target="_blank"
                  className="font-semibold text-acento underline underline-offset-2"
                >
                  {t.politica}
                </Link>
                .
              </span>
            </label>
            <p id="acepta-detalle" className="mt-2 pl-8 text-sm text-gris">
              {t.aceptoResumen}
            </p>
            {faltaAcepta && (
              <p role="alert" className="mt-2 pl-8 text-sm font-semibold text-rojo">
                {t.faltaAceptar}
              </p>
            )}
          </div>

          {LLAVE_TURNSTILE && (
            <div>
              <p className="mb-2 text-sm text-gris">{t.verificacion}</p>
              <Turnstile
                sitekey={LLAVE_TURNSTILE}
                idioma={lang}
                onToken={(t) => {
                  setToken(t);
                  if (t) setSinVerificacion(false);
                }}
                onFallo={() => setSinVerificacion(true)}
                reinicio={reinicio}
              />
            </div>
          )}

          {(estado === "fallo" || (sinVerificacion && !token)) && (
            <div role="alert" className="rounded-2xl bg-suave p-5">
              <p className="font-semibold text-tinta">
                {estado === "fallo" ? t.fallo : t.verificacionFallo}
              </p>
              <p className="mt-1 text-sm text-gris">
                {estado === "fallo" ? t.falloBajada : t.verificacionFalloBajada}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={whatsapp(resumen())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={BOTON_PRINCIPAL}
                >
                  {t.enviarPorWhatsapp}
                </a>
                <button type="button" onClick={copiar} className={BOTON_LINEA}>
                  {copiado ? t.copiado : t.copiar}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Botones de abajo */}
      <div className="mt-10 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        {actual > 0 ? (
          <button
            type="button"
            onClick={() => {
              setErrores({});
              setIndice(actual - 1);
            }}
            className="rounded-full px-5 py-3 text-[0.9375rem] font-semibold text-gris hover:text-tinta"
          >
            ← {t.atras}
          </button>
        ) : (
          <span />
        )}

        {enRevision ? (
          <button
            type="button"
            onClick={enviar}
            disabled={estado === "enviando" || (!!LLAVE_TURNSTILE && !token)}
            className={BOTON_PRINCIPAL}
          >
            {estado === "enviando"
              ? t.enviando
              : estado === "fallo"
                ? t.reintentar
                : t.enviar}
          </button>
        ) : (
          <button type="button" onClick={siguiente} className={BOTON_PRINCIPAL}>
            {actual === pasos.length - 1 ? t.revisar : t.siguiente} →
          </button>
        )}
      </div>

      {enRevision && LLAVE_TURNSTILE && !token && !sinVerificacion && estado !== "enviando" && (
        <p className="mt-3 text-right text-sm text-gris">{t.faltaVerificacion}</p>
      )}

      <p className="mt-8 text-xs text-gris">{t.guardadoLocal}</p>
    </div>
  );
}

type T = ReturnType<typeof textosFormulario>;

/* ───────────────────────────────────────────────────────── Un paso ── */

function PasoVista({
  paso,
  r,
  errores,
  cambiar,
  t,
  titulo,
}: {
  paso: Paso;
  r: Respuestas;
  errores: Record<string, MotivoError>;
  cambiar: (id: string, v: string | string[]) => void;
  t: T;
  titulo: RefObject<HTMLHeadingElement | null>;
}) {
  return (
    <div>
      <h2
        ref={titulo}
        tabIndex={-1}
        className="font-titulo text-2xl font-light tracking-tight text-tinta outline-none sm:text-3xl"
      >
        {paso.titulo}
      </h2>
      {paso.bajada && <p className="mt-3 max-w-prose text-gris">{paso.bajada}</p>}
      {paso.aviso && (
        <p className="mt-5 rounded-2xl border border-filete-fuerte bg-suave px-5 py-4 text-sm text-tinta">
          {paso.aviso}
        </p>
      )}
      <div className="mt-8 space-y-8">
        {camposVisibles(paso, r).map((c) => (
          <CampoVista
            key={c.id}
            c={c}
            v={r[c.id]}
            error={errores[c.id]}
            cambiar={cambiar}
            t={t}
          />
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────── Una pregunta ── */

function CampoVista({
  c,
  v,
  error,
  cambiar,
  t,
}: {
  c: Campo;
  v: string | string[] | undefined;
  error?: MotivoError;
  cambiar: (id: string, v: string | string[]) => void;
  t: T;
}) {
  const id = `campo-${c.id}`;
  const idAyuda = `${id}-ayuda`;
  const idError = `${id}-error`;
  const describe = [c.ayuda ? idAyuda : "", error ? idError : ""]
    .filter(Boolean)
    .join(" ") || undefined;

  const etiqueta = (
    <>
      {c.etiqueta}
      {c.obligatorio && (
        <span className="ml-1 text-acento" aria-hidden="true">
          *
        </span>
      )}
      {c.obligatorio && <span className="sr-only"> ({t.obligatorio})</span>}
    </>
  );

  const ayuda = c.ayuda && (
    <p id={idAyuda} className="mt-1 text-sm text-gris">
      {c.ayuda}
    </p>
  );

  const mensaje = error && (
    <p id={idError} className="mt-2 text-sm font-semibold text-rojo">
      {t.errores[error]}
    </p>
  );

  if (c.tipo === "una" || c.tipo === "varias") {
    const varias = c.tipo === "varias";
    const elegidos = v === undefined ? [] : Array.isArray(v) ? v : [v];
    return (
      <fieldset aria-describedby={describe}>
        <legend className="text-[1.0625rem] font-semibold text-tinta">{etiqueta}</legend>
        {ayuda}
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {(c.opciones ?? []).map((o, i) => {
            const val = valor(o);
            const marcado = elegidos.includes(val);
            return (
              <label
                key={val}
                className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 transition-colors ${
                  marcado
                    ? "border-acento bg-acento/5"
                    : error
                      ? "border-rojo/60 hover:border-filete-fuerte"
                      : "border-filete hover:border-filete-fuerte"
                }`}
              >
                <input
                  id={i === 0 ? id : undefined}
                  type={varias ? "checkbox" : "radio"}
                  name={c.id}
                  value={val}
                  checked={marcado}
                  aria-invalid={error ? true : undefined}
                  onChange={(e) => {
                    if (!varias) return cambiar(c.id, val);
                    cambiar(
                      c.id,
                      e.target.checked
                        ? [...elegidos, val]
                        : elegidos.filter((x) => x !== val),
                    );
                  }}
                  className="mt-1 size-4 shrink-0 accent-acento"
                />
                <span className="min-w-0">
                  <span className="block text-[0.9375rem] text-tinta">{val}</span>
                  {typeof o !== "string" && o.detalle && (
                    <span className="mt-0.5 block text-sm text-gris">{o.detalle}</span>
                  )}
                  {typeof o !== "string" && o.muestra && (
                    <span className="mt-2 flex gap-1.5" aria-hidden="true">
                      {o.muestra.map((color) => (
                        <span
                          key={color}
                          className="size-6 rounded-full border border-filete"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </span>
                  )}
                </span>
              </label>
            );
          })}
        </div>
        {mensaje}
      </fieldset>
    );
  }

  const texto = typeof v === "string" ? v : "";
  const borde = error ? "border-rojo" : "border-filete-fuerte";
  const comunes = {
    id,
    name: c.id,
    value: texto,
    placeholder: c.ejemplo,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describe,
    "aria-required": c.obligatorio || undefined,
  } as const;

  return (
    <div>
      <label htmlFor={id} className="block text-[1.0625rem] font-semibold text-tinta">
        {etiqueta}
      </label>
      {ayuda}
      <div className="mt-3">
        {c.tipo === "parrafo" ? (
          <textarea
            {...comunes}
            rows={4}
            maxLength={LARGO_MAX.parrafo}
            onChange={(e) => cambiar(c.id, e.target.value)}
            className={`${CAJA} ${borde} resize-y`}
          />
        ) : (
          <input
            {...comunes}
            type={
              c.tipo === "correo"
                ? "email"
                : c.tipo === "tel"
                  ? "tel"
                  : c.tipo === "fecha"
                    ? "date"
                    : "text"
            }
            inputMode={c.tipo === "tel" ? "tel" : c.tipo === "correo" ? "email" : undefined}
            autoComplete={
              c.tipo === "correo" ? "email" : c.tipo === "tel" ? "tel" : "off"
            }
            maxLength={LARGO_MAX.texto}
            onChange={(e) => cambiar(c.id, e.target.value)}
            className={`${CAJA} ${borde}`}
          />
        )}
      </div>
      {mensaje}
    </div>
  );
}

/* ───────────────────────────────────────────────────────── Revisión ── */

function Revision({
  def,
  pasos,
  r,
  t,
  titulo,
  editar,
}: {
  def: DefFormulario;
  pasos: readonly Paso[];
  r: Respuestas;
  t: T;
  titulo: RefObject<HTMLHeadingElement | null>;
  editar: (indice: number) => void;
}) {
  return (
    <div>
      <h2
        ref={titulo}
        tabIndex={-1}
        className="font-titulo text-2xl font-light tracking-tight text-tinta outline-none sm:text-3xl"
      >
        {t.revisaTitulo}
      </h2>
      <p className="mt-3 text-gris">{t.revisaBajada}</p>
      <div className="mt-8 space-y-4">
        {pasos.map((p, i) => {
          const filas = camposVisibles(p, r).filter((c) => !estaVacio(r[c.id]));
          return (
            <section key={p.id} className="rounded-2xl bg-suave p-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-semibold text-tinta">{p.titulo}</h3>
                <button
                  type="button"
                  onClick={() => editar(i)}
                  className="shrink-0 text-sm font-semibold text-acento underline underline-offset-2"
                  aria-label={`${t.editar}: ${p.titulo}`}
                >
                  {t.editar}
                </button>
              </div>
              {filas.length === 0 ? (
                <p className="mt-2 text-sm text-gris">{t.sinRespuestas}</p>
              ) : (
                <dl className="mt-3 space-y-2.5">
                  {filas.map((c) => {
                    const v = r[c.id];
                    return (
                      <div key={c.id}>
                        <dt className="text-sm text-gris">{c.etiqueta}</dt>
                        <dd className="whitespace-pre-line break-words text-[0.9375rem] text-tinta">
                          {Array.isArray(v) ? v.join(", ") : v}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
