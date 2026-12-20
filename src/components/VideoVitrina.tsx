"use client";

import { useEffect, useRef, useState } from "react";
import Progreso from "./movimiento/Progreso";

type Video = { src: string; poster: string };

/**
 * El recorrido del proyecto: un video del sitio en computador y, montado
 * encima, el mismo sitio en celular.
 *
 * Reglas para que no pese ni maree:
 *   - preload="none" y póster: no se baja un solo byte de video hasta que la
 *     vitrina entra en pantalla, y el póster reserva el espacio.
 *   - Se reproduce solo mientras se ve. Al salir de pantalla se pausa.
 *   - Botón de pausa siempre a la mano (nada se mueve más de 5 s sin forma
 *     de pararlo).
 *   - Quien pidió menos movimiento no recibe reproducción automática: ve el
 *     póster y decide si le da play.
 *   - Al bajar, el computador se agranda y el celular sube a su sitio (con
 *     --p, igual que el resto del movimiento del sitio).
 */
export default function VideoVitrina({
  escritorio,
  celular,
  descripcion,
  pausar,
  reproducir,
}: {
  escritorio: Video;
  celular: Video;
  descripcion: string;
  pausar: string;
  reproducir: string;
}) {
  const caja = useRef<HTMLDivElement>(null);
  const grande = useRef<HTMLVideoElement>(null);
  const chico = useRef<HTMLVideoElement>(null);
  const [andando, setAndando] = useState(false);
  // Si la persona la pausó, no la volvemos a arrancar por scroll.
  const pausadaAMano = useRef(false);
  const visible = useRef(false);

  const videos = () =>
    [grande.current, chico.current].filter(
      (v): v is HTMLVideoElement => v !== null,
    );

  const arrancar = () => {
    videos().forEach((v) => {
      v.play().catch(() => {
        /* El navegador puede negarse (ahorro de datos): queda el póster. */
      });
    });
    setAndando(true);
  };

  const parar = () => {
    videos().forEach((v) => v.pause());
    setAndando(false);
  };

  useEffect(() => {
    const el = caja.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (quieto.matches) pausadaAMano.current = true;

    const obs = new IntersectionObserver(
      ([entrada]) => {
        visible.current = entrada.isIntersecting;
        if (entrada.isIntersecting && !pausadaAMano.current) arrancar();
        if (!entrada.isIntersecting) parar();
      },
      { threshold: 0.35 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const alternar = () => {
    if (andando) {
      pausadaAMano.current = true;
      parar();
    } else {
      pausadaAMano.current = false;
      arrancar();
    }
  };

  return (
    <div ref={caja} className="relative">
      <Progreso modo="paso" hasta={0.5} className="vitrina">
        <figure aria-label={descripcion} className="relative pb-[12%] sm:pb-[8%]">
          <div className="vitrina-grande marco aspect-video">
            <video
              ref={grande}
              src={escritorio.src}
              poster={escritorio.poster}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="vitrina-celular absolute bottom-0 right-[3%] w-[30%] sm:w-[22%] lg:w-[19%]">
            <div className="overflow-hidden rounded-[1.4rem] border-[5px] border-tinta bg-tinta shadow-[0_30px_60px_-20px_rgb(28_26_23/0.55)] sm:rounded-[1.9rem] sm:border-[7px]">
              <video
                ref={chico}
                src={celular.src}
                poster={celular.poster}
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
                className="aspect-[9/16] w-full object-cover"
              />
            </div>
          </div>
        </figure>
      </Progreso>

      <button
        type="button"
        onClick={alternar}
        aria-label={andando ? pausar : reproducir}
        aria-pressed={!andando}
        className="absolute bottom-[14%] left-4 grid size-11 place-items-center rounded-full bg-tinta/80 text-blanco backdrop-blur transition-colors hover:bg-tinta sm:bottom-[10%] sm:left-5"
      >
        {andando ? (
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
            <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor" />
          </svg>
        )}
      </button>
    </div>
  );
}
