"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

/**
 * El motor de todas las animaciones que siguen al scroll.
 *
 * Hace una sola cosa: mide cuánto ha avanzado un bloque por la pantalla y lo
 * escribe como un número entre 0 y 1 en la variable CSS --p. Todo lo demás
 * (qué se agranda, qué se aclara, qué se recorta) lo decide el CSS con ese
 * número. Así el JavaScript no sabe nada de diseño y el diseño se cambia sin
 * tocar JavaScript.
 *
 * Por qué no una librería (GSAP, Lenis, Framer Motion): para esto alcanza con
 * un número. Una librería son 40 a 70 kB más que un celular de gama media
 * tiene que bajar y ejecutar antes de que la página responda.
 *
 * Cómo se mantiene liviano:
 *   - Un solo "oyente" de scroll para toda la página, no uno por bloque.
 *   - Solo se calculan los bloques que están en pantalla (IntersectionObserver).
 *   - Se escribe una vez por cuadro, con requestAnimationFrame.
 *
 * Modos:
 *   "fijo"   El bloque es alto y su contenido se queda pegado (sticky). 0 cuando
 *            el bloque llega arriba, 1 cuando está por soltarse.
 *   "paso"   Un bloque normal que cruza la pantalla. 0 cuando asoma por abajo,
 *            1 cuando su borde de arriba llega a `hasta` (fracción de pantalla).
 *   "salida" 0 mientras el bloque está entero arriba, 1 cuando ya salió.
 *
 * Quien pidió menos movimiento recibe --p: 1 (el estado final) y nada se mueve.
 */

type Modo = "fijo" | "paso" | "salida";

type Registro = {
  el: HTMLElement;
  modo: () => Modo;
  hasta: number;
  ultimo: number;
};

const visibles = new Set<Registro>();
let pendiente = false;
let escuchando = false;

function calcular(r: Registro) {
  const caja = r.el.getBoundingClientRect();
  const alto = window.innerHeight;
  let p: number;

  switch (r.modo()) {
    case "fijo":
      p = -caja.top / Math.max(1, caja.height - alto);
      break;
    case "salida":
      p = -caja.top / Math.max(1, caja.height);
      break;
    default:
      p = (alto - caja.top) / Math.max(1, alto * (1 - r.hasta));
  }

  p = Math.min(1, Math.max(0, p));
  // Redondeado a milésimas: si no cambió, no se toca el DOM.
  const redondo = Math.round(p * 1000) / 1000;
  if (redondo !== r.ultimo) {
    r.ultimo = redondo;
    r.el.style.setProperty("--p", String(redondo));
  }
}

function cuadro() {
  pendiente = false;
  visibles.forEach(calcular);
}

function pedirCuadro() {
  if (pendiente) return;
  pendiente = true;
  requestAnimationFrame(cuadro);
}

function escuchar() {
  if (escuchando) return;
  escuchando = true;
  window.addEventListener("scroll", pedirCuadro, { passive: true });
  window.addEventListener("resize", pedirCuadro, { passive: true });
}

export default function Progreso({
  children,
  modo = "paso",
  modoMovil,
  hasta = 0.35,
  como: Etiqueta = "div",
  className = "",
  style,
  ...resto
}: {
  children: ReactNode;
  modo?: Modo;
  /** Otro modo por debajo de 1024 px. En celular no se fija nada largo. */
  modoMovil?: Modo;
  hasta?: number;
  como?: ElementType;
  className?: string;
  style?: CSSProperties;
  id?: string;
  "aria-labelledby"?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (quieto.matches || typeof IntersectionObserver === "undefined") {
      el.style.setProperty("--p", "1");
      return;
    }

    const ancho = window.matchMedia("(min-width: 1024px)");
    const registro: Registro = {
      el,
      modo: () => (modoMovil && !ancho.matches ? modoMovil : modo),
      hasta,
      ultimo: -1,
    };

    escuchar();
    calcular(registro);

    const obs = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          visibles.add(registro);
          calcular(registro);
        } else {
          // Al salir se calcula una última vez para que quede en 0 o en 1,
          // no a medio camino si el scroll fue muy rápido.
          calcular(registro);
          visibles.delete(registro);
        }
      },
      { rootMargin: "10% 0px" },
    );
    obs.observe(el);

    return () => {
      obs.disconnect();
      visibles.delete(registro);
    };
  }, [modo, modoMovil, hasta]);

  return (
    <Etiqueta ref={ref} className={className} style={style} {...resto}>
      {children}
    </Etiqueta>
  );
}
