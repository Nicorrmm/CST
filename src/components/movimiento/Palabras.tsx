import { Fragment, type CSSProperties } from "react";

/**
 * Parte una frase en palabras para animarlas una por una.
 *
 * Cada palabra queda en su propia caja con overflow oculto, así puede subir
 * "desde abajo de la línea" como si saliera de una ranura. Es el efecto de
 * los titulares grandes: la frase no aparece, se escribe.
 *
 * Accesibilidad: el lector de pantalla lee la frase entera una sola vez (va en
 * un span oculto a la vista) y se salta las palabras sueltas (aria-hidden).
 * Si no, diría "Te. Hacemos. La. Página…".
 *
 * Las palabras sueltas se pintan con CSS (::before con attr(data-p)), no como
 * texto del HTML. Así la frase aparece UNA sola vez en el HTML: Google y
 * cualquier programa que lea la página no ven el título repetido. Se ve igual.
 *
 * Cada palabra recibe --i (su número) y el contenedor --n (cuántas hay). Con
 * eso el CSS decide el retraso de cada una o cuándo se aclara al hacer scroll.
 */
export default function Palabras({
  texto,
  className = "",
  /** "sube" al cargar (titulares) o "aclara" con el scroll (manifiesto). */
  efecto = "sube",
}: {
  texto: string;
  className?: string;
  efecto?: "sube" | "aclara";
}) {
  const palabras = texto.split(/\s+/).filter(Boolean);

  return (
    <span
      className={`palabras palabras-${efecto} ${className}`}
      style={{ "--n": palabras.length } as CSSProperties}
    >
      <span className="sr-only">{texto}</span>
      <span aria-hidden="true">
        {palabras.map((p, i) => (
          // El espacio va FUERA de la caja: dentro de un inline-block, el
          // espacio del final se pierde y las palabras quedan pegadas.
          <Fragment key={i}>
            <span className="palabra">
              <span data-p={p} style={{ "--i": i } as CSSProperties} />
            </span>{" "}
          </Fragment>
        ))}
      </span>
    </span>
  );
}
