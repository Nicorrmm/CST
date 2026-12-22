import type { Idioma } from "@/i18n/idiomas";

/**
 * La forma de los formularios del proceso con clientes.
 *
 * Un formulario es solo DATOS: pasos, preguntas y opciones. El mismo archivo
 * lo usan dos partes del sitio:
 *  - el componente que lo dibuja en el navegador (Formulario.tsx), y
 *  - la ruta que recibe las respuestas en el servidor (api/formularios),
 *    que vuelve a revisar todo antes de mandarlo a Google.
 *
 * Revisar dos veces no es desconfianza: el navegador lo controla quien
 * visita, y cualquiera puede saltarse las validaciones de la página. La
 * revisión que cuenta es la del servidor.
 */

/** Los formularios que existen. El id viaja en cada envío. */
export type FormularioId =
  | "identidad"
  | "brief-renovacion"
  | "brief-pagina-web"
  | "brief-software"
  | "brief-plan-completo"
  | "datos-del-negocio";

/**
 * Una opción. Lo que se guarda en la hoja de Google es `valor`, tal cual se
 * lee, para que la hoja se entienda sin traducir códigos.
 */
export type Opcion =
  | string
  | {
      valor: string;
      /** Una línea que explica la opción (por ejemplo, qué es "Minimalista"). */
      detalle?: string;
      /** Colores de muestra, para las paletas. */
      muestra?: readonly string[];
    };

/** "Muestra esto solo si la pregunta `campo` se respondió con alguno de `en`." */
export type Condicion = { campo: string; en: readonly string[] };

export type TipoCampo =
  | "texto"
  | "parrafo"
  | "correo"
  | "tel"
  | "fecha"
  | "una"
  | "varias";

export type Campo = {
  /** Corto y sin espacios. No cambiarlo después de publicar: es la llave. */
  id: string;
  etiqueta: string;
  tipo: TipoCampo;
  ayuda?: string;
  ejemplo?: string;
  opciones?: readonly Opcion[];
  obligatorio?: boolean;
  si?: Condicion;
};

export type Paso = {
  id: string;
  titulo: string;
  bajada?: string;
  /** Un recuadro de aviso arriba del paso (por ejemplo, "no escribas contraseñas"). */
  aviso?: string;
  campos: readonly Campo[];
  si?: Condicion;
};

export type DefFormulario = {
  id: FormularioId;
  idioma: Idioma;
  /** La pestaña de la hoja de Google donde caen las respuestas. */
  hoja: string;
  titulo: string;
  bajada: string;
  minutos: number;
  pasos: readonly Paso[];
  /** Lo que ve el cliente cuando el envío salió bien. */
  enviado: {
    titulo: string;
    texto: string;
    /**
     * Si existe, la pantalla de "Listo" ofrece agendar la cita ahí mismo
     * (cuando AGENDA_URL tiene valor) y usa este texto en vez de `texto`,
     * que habla de cuadrar la cita por WhatsApp.
     */
    textoConCita?: string;
  };
};

export type Respuestas = Record<string, string | string[]>;
