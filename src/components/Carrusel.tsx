"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Captura } from "@/data/tipos";

/**
 * Las capturas en fila: se pasan con el dedo, con la rueda, con las flechas
 * del teclado o con los dos botones. Es scroll nativo con "imán"
 * (scroll-snap), no una librería: funciona aunque falle el JavaScript.
 *
 * Al moverse, la captura del centro queda nítida y las de los bordes se
 * achican un poco (en CSS, solo donde el navegador lo soporta y solo si la
 * persona no pidió menos movimiento).
 */
export default function Carrusel({
  capturas,
  etiqueta,
  anterior,
  siguiente,
}: {
  capturas: Captura[];
  etiqueta: string;
  anterior: string;
  siguiente: string;
}) {
  const pista = useRef<HTMLUListElement>(null);
  const [alInicio, setAlInicio] = useState(true);
  const [alFinal, setAlFinal] = useState(false);

  useEffect(() => {
    const el = pista.current;
    if (!el) return;
    const medir = () => {
      setAlInicio(el.scrollLeft < 8);
      setAlFinal(el.scrollLeft + el.clientWidth > el.scrollWidth - 8);
    };
    medir();
    el.addEventListener("scroll", medir, { passive: true });
    window.addEventListener("resize", medir, { passive: true });
    return () => {
      el.removeEventListener("scroll", medir);
      window.removeEventListener("resize", medir);
    };
  }, []);

  const mover = (dir: 1 | -1) => {
    const el = pista.current;
    if (!el) return;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: dir * el.clientWidth * 0.8,
      behavior: quieto ? "auto" : "smooth",
    });
  };

  const boton =
    "grid size-11 place-items-center rounded-full border border-filete-fuerte bg-blanco text-tinta transition-colors hover:bg-suave disabled:cursor-default disabled:opacity-35";

  return (
    <div>
      <ul
        ref={pista}
        role="region"
        aria-label={etiqueta}
        tabIndex={0}
        className="carrusel -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 md:-mx-8 md:scroll-px-8 md:px-8"
      >
        {capturas.map((c) => (
          <li
            key={c.src}
            className="carrusel-item w-[85%] shrink-0 snap-start sm:w-[62%] lg:w-[46%]"
          >
            <figure>
              <div className="marco">
                <Image
                  src={c.src}
                  alt={c.alt}
                  width={1389}
                  height={868}
                  loading="lazy"
                  sizes="(min-width: 1024px) 40vw, (min-width: 640px) 60vw, 85vw"
                  className="w-full"
                />
              </div>
              <figcaption className="mt-3 text-sm text-gris">{c.pie}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex justify-end gap-2">
        <button
          type="button"
          className={boton}
          onClick={() => mover(-1)}
          disabled={alInicio}
          aria-label={anterior}
        >
          <span aria-hidden="true">←</span>
        </button>
        <button
          type="button"
          className={boton}
          onClick={() => mover(1)}
          disabled={alFinal}
          aria-label={siguiente}
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
