import type { Textos } from "@/i18n/textos";
import Palabras from "./movimiento/Palabras";
import Progreso from "./movimiento/Progreso";

/**
 * Una frase sola, enorme, que se va encendiendo palabra por palabra mientras
 * bajas.
 *
 * Es el respiro entre el hero y los servicios: una pantalla sin botones ni
 * precios, para decir qué NO hacemos. El scroll la "lee" contigo: cada
 * palabra pasa de gris claro a negro cuando le toca.
 *
 * En computador la frase se queda quieta en el centro (sticky) durante un
 * poco más de una pantalla, y lo único que cambia es la tinta. En celular no
 * se fija nada: la frase se enciende mientras cruza la pantalla, porque
 * quedarse pegado en un teléfono se siente como que la página se trabó.
 */
export default function Manifiesto({ t }: { t: Textos }) {
  return (
    <Progreso
      como="section"
      modo="fijo"
      modoMovil="paso"
      // En celular la última palabra se enciende cuando la frase va por el
      // tercio de arriba de la pantalla, no apenas asoma.
      hasta={-0.2}
      className="escena-fija"
      aria-labelledby="manifiesto"
    >
      <div className="escena-pegada">
        <div className="contenedor py-24 md:py-32">
          <p className="mb-8 text-xs font-semibold uppercase tracking-[0.18em] text-gris">
            {t.queHago}
          </p>
          <p
            id="manifiesto"
            className="max-w-[22ch] font-titulo text-[clamp(1.75rem,4.6vw,3.875rem)] leading-[1.12] font-normal tracking-[-0.03em]"
          >
            <Palabras texto={t.queHagoBajada} efecto="aclara" />
          </p>
        </div>
      </div>
    </Progreso>
  );
}
