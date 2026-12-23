import type { DefFormulario, Paso } from "./tipos";
import {
  pasoAcordado,
  pasoContenido,
  pasoInformacionActual,
  pasoObjetivos,
  pasoPaginaWeb,
  pasoQuienEres,
  pasoSistema,
} from "./comunes";

/**
 * Los cuatro briefs (etapa 5 del proceso, después de la cotización).
 *
 * No son públicos: Nico le manda al cliente el link del que corresponde a
 * su paquete. Por eso viven en /es/tu-proyecto/brief/… y no salen en el
 * menú ni en Google.
 *
 * Son más cortos que los briefs anteriores: ya no repiten lo que el cliente
 * contó en el formulario de identidad (sector, clientes, estilo, colores,
 * logo). Era una de las sugerencias de la guía de proceso: el cliente se
 * cansa si responde dos veces lo mismo.
 */

const quien = pasoQuienEres(
  "Para unir este brief con lo que nos contaste antes de la cita.",
);

const enviado = {
  titulo: "Listo, recibimos tu brief",
  texto:
    "Con esto preparamos el contrato. Te escribimos por WhatsApp para revisarlo juntos y acordar la cuota inicial.",
};

const pasoLoQueTienes: Paso = {
  id: "hoy",
  titulo: "Lo que tienes hoy",
  bajada: "Tu página actual y tus redes.",
  campos: [
    {
      id: "paginaActual",
      etiqueta: "Dirección de tu página actual",
      tipo: "texto",
      obligatorio: true,
      ejemplo: "Ej: minegocio.com",
    },
    {
      id: "redes",
      etiqueta: "Tus redes sociales",
      tipo: "texto",
      ayuda: "Usuario o enlace de Instagram, Facebook, TikTok o tu ficha de Google Maps.",
      ejemplo: "Ej: Instagram @minegocio",
    },
  ],
};

const pasoPaginaActual: Paso = {
  id: "actual",
  titulo: "Tu página actual",
  bajada: "Cómo está hecha hoy y qué le pasa.",
  campos: [
    {
      id: "hechaCon",
      etiqueta: "¿Con qué está hecha?",
      tipo: "una",
      opciones: ["WordPress", "Shopify", "Wix", "Hecha con código", "No sé"],
    },
    {
      id: "quienHizo",
      etiqueta: "¿Quién te la hizo?",
      tipo: "una",
      opciones: ["Yo mismo", "Un freelancer", "Una agencia", "Alguien de mi equipo", "No sé"],
    },
    {
      id: "contactoAnterior",
      etiqueta: "¿Todavía puedes contactar a quien la hizo?",
      tipo: "una",
      opciones: ["Sí", "No"],
      si: { campo: "quienHizo", en: ["Un freelancer", "Una agencia", "Alguien de mi equipo"] },
    },
    {
      id: "haceCuanto",
      etiqueta: "¿Hace cuánto la tienes?",
      tipo: "una",
      opciones: ["Menos de 1 año", "1 a 3 años", "Más de 3 años"],
    },
    {
      id: "queFalla",
      etiqueta: "¿Qué no funciona o qué no te gusta?",
      tipo: "parrafo",
      obligatorio: true,
      ejemplo: "Ej: se ve vieja, es lenta, en el celular se desordena",
    },
  ],
};

const QUIEN_TIENE = ["Yo", "Quien me hizo la página", "Otra persona", "No sé"];

const pasoAccesos: Paso = {
  id: "accesos",
  titulo: "Accesos",
  bajada: "Quién tiene las llaves de tu página.",
  aviso:
    "No escribas claves ni contraseñas aquí. Solo dinos quién las tiene. Cuando arranquemos te pedimos que nos invites con tu correo, o que nos mandes la clave con un enlace de un solo uso.",
  campos: [
    {
      id: "hosting",
      etiqueta: "¿Dónde está alojada la página (hosting)?",
      tipo: "texto",
      ayuda: "Es la empresa a la que le pagas para que tu página esté en internet.",
      ejemplo: "Ej: Hostinger, GoDaddy, no sé",
    },
    { id: "usuarioHosting", etiqueta: "¿Quién tiene el usuario del hosting?", tipo: "una", opciones: QUIEN_TIENE },
    {
      id: "dondeDominio",
      etiqueta: "¿Dónde compraste el dominio?",
      tipo: "texto",
      ayuda: "El dominio es la dirección, como minegocio.com.",
      ejemplo: "Ej: GoDaddy, el mismo hosting, no sé",
    },
    { id: "usuarioDominio", etiqueta: "¿Quién tiene el usuario del dominio?", tipo: "una", opciones: QUIEN_TIENE },
    {
      id: "editaSolo",
      etiqueta: "¿Puedes entrar a editar la página tú mismo?",
      tipo: "una",
      opciones: ["Sí", "No", "No sé"],
    },
    {
      id: "correosDominio",
      etiqueta: "¿Tienes correos con tu dominio?",
      tipo: "una",
      ayuda: "Por ejemplo ventas@minegocio.com.",
      opciones: ["Sí", "No", "No sé"],
    },
  ],
};

const pasoQueSeQueda: Paso = {
  id: "conservar",
  titulo: "Qué se queda y qué se va",
  bajada: "Para saber qué rescatamos y qué hacemos nuevo.",
  campos: [
    {
      id: "conservar",
      etiqueta: "¿Qué quieres conservar?",
      tipo: "varias",
      ayuda: "Puedes elegir varias.",
      opciones: [
        "Logo",
        "Colores",
        "Textos",
        "Fotos",
        "Productos cargados",
        "Dominio",
        "Correos",
        "Nada, empezar de cero",
      ],
    },
    { id: "quitar", etiqueta: "¿Qué quieres quitar o cambiar sí o sí?", tipo: "parrafo" },
    {
      id: "agregar",
      etiqueta: "¿Qué le quieres agregar?",
      tipo: "varias",
      ayuda: "Puedes elegir varias.",
      opciones: [
        "Botón de WhatsApp",
        "Formulario de contacto",
        "Tienda en línea",
        "Reservas en línea",
        "Blog",
        "Varios idiomas",
        "Mapa de ubicación",
        "Conexión con redes",
      ],
    },
    {
      id: "noPerder",
      etiqueta: "¿Hay información que no se puede perder?",
      tipo: "parrafo",
      ejemplo: "Ej: los pedidos y clientes registrados, el blog, cómo me encuentran en Google",
    },
  ],
};

const pasoContenidoRenovacion: Paso = {
  id: "contenido",
  titulo: "Contenido",
  bajada: "Textos, fotos y videos para la nueva versión.",
  campos: [
    {
      id: "textos",
      etiqueta: "Textos nuevos (quiénes somos, servicios, precios)",
      tipo: "una",
      opciones: ["Uso los que ya tengo", "Los tengo listos", "Tengo algunos", "Necesito ayuda"],
    },
    {
      id: "fotos",
      etiqueta: "Fotos nuevas de tus productos o tu negocio",
      tipo: "una",
      opciones: ["Uso las que ya tengo", "Las tengo listas", "Tengo algunas", "Necesito ayuda"],
    },
    {
      id: "videos",
      etiqueta: "Videos",
      tipo: "una",
      opciones: ["Sí tengo", "No tengo", "No los necesito"],
    },
  ],
};

export const briefRenovacion: DefFormulario = {
  id: "brief-renovacion",
  idioma: "es",
  hoja: "Brief renovación",
  titulo: "Brief de renovación de tu página",
  bajada:
    "Unas preguntas sobre la página que ya tienes y lo que acordamos en la reunión. Con esto arrancamos la renovación y preparamos el contrato.",
  minutos: 10,
  enviado,
  pasos: [
    quien,
    pasoLoQueTienes,
    pasoObjetivos,
    pasoPaginaActual,
    pasoAccesos,
    pasoQueSeQueda,
    pasoContenidoRenovacion,
    pasoAcordado,
  ],
};

export const briefPaginaWeb: DefFormulario = {
  id: "brief-pagina-web",
  idioma: "es",
  hoja: "Brief página web",
  titulo: "Brief de tu página web",
  bajada:
    "Unas preguntas sobre la página o tienda que vamos a construir y lo que acordamos en la reunión. Con esto arrancamos y preparamos el contrato.",
  minutos: 7,
  enviado,
  pasos: [quien, pasoObjetivos, pasoPaginaWeb, pasoContenido, pasoAcordado],
};

export const briefSoftware: DefFormulario = {
  id: "brief-software",
  idioma: "es",
  hoja: "Brief software",
  titulo: "Brief de tu software",
  bajada:
    "Unas preguntas sobre el sistema que vamos a construir y lo que acordamos en la reunión. Con esto arrancamos y preparamos el contrato.",
  minutos: 8,
  enviado,
  pasos: [quien, pasoObjetivos, pasoSistema, pasoInformacionActual, pasoContenido, pasoAcordado],
};

export const briefPlanCompleto: DefFormulario = {
  id: "brief-plan-completo",
  idioma: "es",
  hoja: "Brief plan completo",
  titulo: "Brief de tu plan completo",
  bajada:
    "Unas preguntas sobre la página y el software que vamos a construir juntos, y lo que acordamos en la reunión. Con esto arrancamos y preparamos el contrato.",
  minutos: 10,
  enviado,
  pasos: [
    quien,
    pasoObjetivos,
    pasoPaginaWeb,
    pasoSistema,
    pasoInformacionActual,
    pasoContenido,
    pasoAcordado,
  ],
};
