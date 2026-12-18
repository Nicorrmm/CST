"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Marca cuál paso de una lista está en el centro de la pantalla.
 *
 * Lo usa la sección de servicios: a la izquierda hay un panel que se queda
 * pegado y a la derecha pasan los cuatro servicios. Este componente mira cuál
 * está en el medio y le pone data-on al paso y a su número del panel. El CSS
 * hace el resto (aclarar, cambiar el número, mover la barra).
 *
 * Elementos que busca adentro: [data-paso="0..n"] y [data-panel="0..n"].
 * Sin JavaScript no se marca nada y la lista se lee igual, de corrido.
 */
export default function Escalones({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const raiz = ref.current;
    if (!raiz || typeof IntersectionObserver === "undefined") return;

    const pasos = Array.from(raiz.querySelectorAll<HTMLElement>("[data-paso]"));

    const activar = (indice: string) => {
      raiz.dataset.activo = indice;
      raiz
        .querySelectorAll<HTMLElement>("[data-paso], [data-panel]")
        .forEach((el) => {
          const suyo = el.dataset.paso ?? el.dataset.panel;
          if (suyo === indice) el.dataset.on = "";
          else delete el.dataset.on;
          if (Number(suyo) < Number(indice)) el.dataset.pasado = "";
          else delete el.dataset.pasado;
        });
    };

    activar("0");

    // Una franja delgada en el medio de la pantalla: el paso que la cruza es
    // el activo. Así nunca hay dos activos a la vez.
    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            activar((e.target as HTMLElement).dataset.paso ?? "0");
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );

    pasos.forEach((p) => obs.observe(p));
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
