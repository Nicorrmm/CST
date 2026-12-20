import type { Paso } from "./tipos";

/**
 * Preguntas y opciones que se repiten entre formularios (en español).
 * Si una lista cambia aquí, cambia en todos los formularios que la usan.
 */

export const SECTORES = [
  "Salud y estética",
  "Odontología",
  "Veterinaria",
  "Moda y boutique",
  "Deportes",
  "Belleza",
  "Vehículos",
  "Comida",
  "Educación",
  "Servicios profesionales",
  "Otro",
] as const;

export const OBJETIVOS = [
  "Vender en línea",
  "Conseguir más clientes",
  "Recibir citas o reservas",
  "Mostrar mis productos o servicios",
  "Verme más profesional",
  "Organizar mi operación interna",
  "Ahorrar tiempo en tareas repetidas",
] as const;

export const PAGOS = [
  "Tarjeta",
  "PSE",
  "Nequi o Daviplata",
  "Transferencia",
  "Contra entrega",
] as const;

export const ENVIOS = [
  "Solo mi ciudad",
  "Todo Colombia",
  "Internacional",
  "Recoger en tienda",
] as const;

export const LOGO = [
  "Sí, tengo logo",
  "Tengo, pero quiero renovarlo",
  "No, necesito uno",
] as const;

/**
 * El primer paso de los briefs y del formulario de datos: solo lo justo para
 * saber de quién es. Lo demás del negocio ya lo contó en el formulario de
 * identidad, y la guía de proceso pide no volver a preguntarlo.
 */
export const pasoQuienEres = (bajada: string): Paso => ({
  id: "quien",
  titulo: "Tú y tu negocio",
  bajada,
  campos: [
    { id: "negocio", etiqueta: "Nombre del negocio", tipo: "texto", obligatorio: true },
    { id: "nombre", etiqueta: "Tu nombre", tipo: "texto", obligatorio: true },
    {
      id: "cargo",
      etiqueta: "Tu cargo en el negocio",
      tipo: "texto",
      ejemplo: "Ej: dueña, administrador",
    },
    {
      id: "whatsapp",
      etiqueta: "WhatsApp",
      tipo: "tel",
      obligatorio: true,
      ejemplo: "Ej: 300 123 4567",
    },
    {
      id: "correo",
      etiqueta: "Correo",
      tipo: "correo",
      ejemplo: "Ej: nombre@correo.com",
    },
  ],
});

export const pasoObjetivos: Paso = {
  id: "objetivos",
  titulo: "Objetivos",
  bajada: "Qué quieres lograr con el proyecto.",
  campos: [
    {
      id: "lograr",
      etiqueta: "¿Qué quieres lograr?",
      tipo: "varias",
      obligatorio: true,
      ayuda: "Puedes elegir varias.",
      opciones: OBJETIVOS,
    },
    {
      id: "problema",
      etiqueta: "¿Qué problema quieres resolver?",
      tipo: "parrafo",
      ejemplo: "Ej: pierdo pedidos porque todo llega por WhatsApp y se me olvidan",
    },
    {
      id: "exito",
      etiqueta: "¿Cómo sabrás que funcionó?",
      tipo: "texto",
      ejemplo: "Ej: recibir 20 pedidos al mes por la página",
    },
  ],
};

export const pasoPaginaWeb: Paso = {
  id: "pagina",
  titulo: "Tu página web",
  bajada: "Qué debe tener y si vas a vender por ahí.",
  campos: [
    {
      id: "secciones",
      etiqueta: "Secciones que quieres",
      tipo: "varias",
      ayuda: "Puedes elegir varias.",
      opciones: [
        "Inicio",
        "Nosotros",
        "Servicios",
        "Productos o catálogo",
        "Galería",
        "Testimonios",
        "Preguntas frecuentes",
        "Blog",
        "Contacto",
      ],
    },
    {
      id: "vender",
      etiqueta: "¿Vas a vender en línea?",
      tipo: "una",
      obligatorio: true,
      opciones: [
        "Sí, quiero vender en línea",
        "No, solo mostrar mi negocio",
        "Más adelante",
      ],
    },
    {
      id: "cuantosProductos",
      etiqueta: "¿Cuántos productos venderías?",
      tipo: "una",
      opciones: ["1 a 20", "21 a 100", "101 a 500", "Más de 500"],
      si: { campo: "vender", en: ["Sí, quiero vender en línea"] },
    },
    {
      id: "pagos",
      etiqueta: "Formas de pago",
      tipo: "varias",
      ayuda: "Puedes elegir varias.",
      opciones: PAGOS,
      si: { campo: "vender", en: ["Sí, quiero vender en línea"] },
    },
    {
      id: "envios",
      etiqueta: "Envíos",
      tipo: "varias",
      ayuda: "Puedes elegir varias.",
      opciones: ENVIOS,
      si: { campo: "vender", en: ["Sí, quiero vender en línea"] },
    },
    {
      id: "extras",
      etiqueta: "Funciones extra",
      tipo: "varias",
      ayuda: "Puedes elegir varias.",
      opciones: [
        "Botón de WhatsApp",
        "Formulario de contacto",
        "Reservas en línea",
        "Varios idiomas",
        "Cuenta para clientes",
        "Mapa de ubicación",
        "Conexión con redes",
      ],
    },
    { id: "algoMasPagina", etiqueta: "¿Algo más que deba tener la página?", tipo: "parrafo" },
  ],
};

export const pasoSistema: Paso = {
  id: "sistema",
  titulo: "Tu sistema",
  bajada: "Qué debe hacer el software y quién lo va a usar.",
  campos: [
    {
      id: "manejar",
      etiqueta: "¿Qué debe manejar el sistema?",
      tipo: "varias",
      obligatorio: true,
      ayuda: "Puedes elegir varias.",
      opciones: [
        "Clientes",
        "Agenda y citas",
        "Inventario",
        "Ventas y facturación",
        "Pagos",
        "Reportes",
        "Usuarios y permisos",
        "Fichas o historias",
      ],
    },
    {
      id: "comoFunciona",
      etiqueta: "Cuéntanos cómo funciona hoy, paso a paso",
      tipo: "parrafo",
      ejemplo:
        "Ej: el cliente escribe por WhatsApp, anoto el pedido en Excel, lo despacho y marco pagado",
    },
    {
      id: "personas",
      etiqueta: "¿Cuántas personas lo usarían?",
      tipo: "una",
      opciones: ["1 a 3", "4 a 10", "Más de 10"],
    },
    {
      id: "roles",
      etiqueta: "¿Qué hace cada persona en el sistema?",
      tipo: "parrafo",
      ejemplo: "Ej: la recepcionista agenda, el doctor ve las fichas, yo veo los reportes",
    },
    {
      id: "dispositivos",
      etiqueta: "¿Desde dónde lo usarían?",
      tipo: "varias",
      ayuda: "Puedes elegir varias.",
      opciones: ["Computador", "Celular", "Tablet"],
    },
    { id: "algoMasSistema", etiqueta: "¿Algo más que deba hacer?", tipo: "parrafo" },
  ],
};

export const pasoInformacionActual: Paso = {
  id: "informacion",
  titulo: "Tu información actual",
  bajada: "Con qué trabajas hoy y qué hay que pasar al sistema nuevo.",
  campos: [
    {
      id: "manejaHoy",
      etiqueta: "¿Con qué lo manejas hoy?",
      tipo: "varias",
      ayuda: "Puedes elegir varias.",
      opciones: ["Excel", "Cuaderno", "WhatsApp", "Otro programa", "Nada todavía"],
    },
    {
      id: "programa",
      etiqueta: "¿Qué programa usas?",
      tipo: "texto",
      si: { campo: "manejaHoy", en: ["Otro programa"] },
    },
    {
      id: "migrar",
      etiqueta: "¿Qué información hay que pasar al sistema nuevo?",
      tipo: "varias",
      ayuda: "Puedes elegir varias.",
      opciones: [
        "Lista de clientes",
        "Productos e inventario",
        "Historial de ventas",
        "Fichas o historias",
        "Nada, empezamos de cero",
      ],
    },
    {
      id: "registros",
      etiqueta: "¿Más o menos cuántos registros son?",
      tipo: "una",
      ayuda: "Por ejemplo, cuántos clientes o productos tienes anotados.",
      opciones: ["Menos de 100", "100 a 1.000", "Más de 1.000", "No sé"],
    },
  ],
};

/** Contenido para un proyecto nuevo: textos, fotos, videos y dominio. */
export const pasoContenido: Paso = {
  id: "contenido",
  titulo: "Contenido",
  bajada: "Textos, fotos y dominio.",
  campos: [
    {
      id: "textos",
      etiqueta: "Textos (quiénes somos, servicios, precios)",
      tipo: "una",
      opciones: ["Los tengo listos", "Tengo algunos", "Necesito ayuda"],
    },
    {
      id: "fotos",
      etiqueta: "Fotos de tus productos o tu negocio",
      tipo: "una",
      opciones: ["Las tengo listas", "Tengo algunas", "Necesito ayuda"],
    },
    {
      id: "videos",
      etiqueta: "Videos",
      tipo: "una",
      opciones: ["Sí tengo", "No tengo", "No los necesito"],
    },
    {
      id: "dominio",
      etiqueta: "Dominio (la dirección .com o .co)",
      tipo: "una",
      opciones: ["Ya tengo dominio", "No tengo", "No sé qué es"],
    },
    {
      id: "cualDominio",
      etiqueta: "¿Cuál es tu dominio?",
      tipo: "texto",
      ejemplo: "Ej: minegocio.co",
      si: { campo: "dominio", en: ["Ya tengo dominio"] },
    },
  ],
};

/**
 * "Lo acordado": el cierre de todos los briefs. Con esto se llena el Anexo 1
 * del contrato. No pide cédula: esa va en el contrato, no en un formulario.
 */
export const pasoAcordado: Paso = {
  id: "acordado",
  titulo: "Lo acordado",
  bajada: "Confirma lo que hablamos en la reunión. Con esto preparamos el contrato.",
  campos: [
    {
      id: "paquete",
      etiqueta: "Servicio o paquete acordado",
      tipo: "texto",
      obligatorio: true,
      ayuda: "Como lo llamamos en la reunión.",
    },
    {
      id: "incluye",
      etiqueta: "¿Qué incluye?",
      tipo: "parrafo",
      ayuda: "Lo que quedamos en entregar.",
    },
    {
      id: "valor",
      etiqueta: "Valor acordado",
      tipo: "texto",
      obligatorio: true,
      ayuda: "Como quedó en la reunión.",
    },
    {
      id: "formaPago",
      etiqueta: "Forma de pago acordada",
      tipo: "texto",
      ayuda: "Como quedó en la reunión.",
    },
    { id: "fechaEntrega", etiqueta: "Fecha de entrega acordada", tipo: "fecha" },
    { id: "lanzamiento", etiqueta: "¿Hay un lanzamiento o fecha especial?", tipo: "texto" },
    {
      id: "firma",
      etiqueta: "¿Quién firma el contrato?",
      tipo: "texto",
      obligatorio: true,
      ayuda: "Nombre completo.",
    },
    { id: "nombreLegal", etiqueta: "Nombre legal del negocio, si es distinto", tipo: "texto" },
    { id: "algoMasAcordado", etiqueta: "Algo más que quieras dejar por escrito", tipo: "parrafo" },
  ],
};

