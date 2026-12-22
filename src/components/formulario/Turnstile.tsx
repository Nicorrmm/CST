"use client";

import { useEffect, useRef } from "react";

/**
 * El cuadrito de "verifica que eres humano" de Cloudflare (Turnstile).
 *
 * Por qué este y no el reCAPTCHA de Google: es gratis sin límite, casi nunca
 * pone a la gente a buscar semáforos (la mayoría pasa sin tocar nada) y no
 * rastrea a quien visita para publicidad.
 *
 * Solo aparece si en Vercel está la variable NEXT_PUBLIC_TURNSTILE_SITE_KEY.
 * En el sitio de verdad es obligatoria: el servidor no guarda nada sin la
 * verificación. Si el cuadrito no carga (por ejemplo, por un bloqueador de
 * anuncios), avisa con onFallo y el formulario ofrece WhatsApp.
 * Ver docs/FORMULARIOS.md.
 */

type OpcionesWidget = {
  sitekey: string;
  language?: string;
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": () => void;
};

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opciones: OpcionesWidget) => string;
      reset: (id?: string) => void;
      remove: (id: string) => void;
    };
  }
}

const SCRIPT =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

/** El script se carga una sola vez, aunque haya dos formularios. */
let cargando: Promise<void> | null = null;
function cargarScript() {
  if (window.turnstile) return Promise.resolve();
  cargando ??= new Promise<void>((ok, mal) => {
    const s = document.createElement("script");
    s.src = SCRIPT;
    s.async = true;
    s.onload = () => ok();
    s.onerror = () => {
      cargando = null;
      mal(new Error("turnstile"));
    };
    document.head.appendChild(s);
  });
  return cargando;
}

export function Turnstile({
  sitekey,
  idioma,
  onToken,
  onFallo,
  reinicio,
}: {
  sitekey: string;
  idioma: string;
  onToken: (token: string) => void;
  /** El cuadrito no cargó (bloqueador de anuncios, red caída) o dio error. */
  onFallo: () => void;
  /** Cambiar este número vuelve a pedir la verificación (tras un error). */
  reinicio: number;
}) {
  const caja = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const aviso = useRef(onToken);
  aviso.current = onToken;
  const falla = useRef(onFallo);
  falla.current = onFallo;

  useEffect(() => {
    let vivo = true;
    cargarScript()
      .then(() => {
        if (!vivo || !caja.current || !window.turnstile) return;
        widget.current = window.turnstile.render(caja.current, {
          sitekey,
          language: idioma,
          callback: (t) => aviso.current(t),
          "expired-callback": () => aviso.current(""),
          "error-callback": () => {
            aviso.current("");
            falla.current();
          },
        });
      })
      .catch(() => {
        aviso.current("");
        falla.current();
      });
    return () => {
      vivo = false;
      if (widget.current && window.turnstile) {
        window.turnstile.remove(widget.current);
        widget.current = null;
      }
    };
  }, [sitekey, idioma]);

  useEffect(() => {
    if (reinicio > 0 && widget.current && window.turnstile) {
      aviso.current("");
      window.turnstile.reset(widget.current);
    }
  }, [reinicio]);

  return <div ref={caja} className="min-h-[65px]" />;
}
