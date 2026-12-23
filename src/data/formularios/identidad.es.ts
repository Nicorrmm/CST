import type { DefFormulario } from "./tipos";
import { LOGO, OBJETIVOS, SECTORES } from "./comunes";

/**
 * Formulario de identidad (etapa 2 del proceso).
 *
 * Es el único formulario público: lo llena cualquiera que toque "Quiero mi
 * demo gratis" en un plan. No habla de precios ni pide nada privado; con
 * esto se arma el demo antes de la cita.
 *
 * Ojo: la pregunta "necesidad" va primero en el paso 3 y sus opciones van en
 * un orden fijo, porque el botón de cada plan la deja marcada por posición
 * (ver src/lib/demo.ts). Si se reordenan, hay que revisar ese archivo.
 */
export const identidadEs: DefFormulario = {
  id: "identidad",
  idioma: "es",
  hoja: "Identidad",
  titulo: "Cuéntanos cómo es tu negocio",
  bajada:
    "Con tus respuestas preparamos un demo gratis de cómo se vería tu proyecto. Aquí no hay precios ni compromisos.",
  minutos: 8,
  enviado: {
    titulo: "Listo, ya tenemos tus respuestas",
    texto:
      "Con esto empezamos a preparar tu demo. Te escribimos por WhatsApp para contarte cómo va y agendar la cita en la que lo ves.",
    textoConCita:
      "Con esto empezamos a preparar tu demo. Elige abajo el día y la hora de la cita en la que lo ves con nosotros.",
  },
  pasos: [
    {
      id: "negocio",
      titulo: "Tu negocio",
      bajada: "Lo básico para conocerte.",
      campos: [
        { id: "negocio", etiqueta: "Nombre del negocio", tipo: "texto", obligatorio: true },
        { id: "sector", etiqueta: "Sector", tipo: "una", opciones: SECTORES },
        { id: "ciudad", etiqueta: "Ciudad y país", tipo: "texto", ejemplo: "Ej: Bogotá, Colombia" },
        {
          id: "ofrece",
          etiqueta: "¿Qué vendes u ofreces?",
          tipo: "parrafo",
          ayuda: "Cuéntalo como se lo contarías a un cliente nuevo.",
        },
        {
          id: "antiguedad",
          etiqueta: "¿Hace cuánto existe el negocio?",
          tipo: "una",
          opciones: ["Está por empezar", "Menos de 1 año", "1 a 3 años", "Más de 3 años"],
        },
        { id: "diferencia", etiqueta: "¿Qué te hace diferente de tu competencia?", tipo: "parrafo" },
      ],
    },
    {
      id: "contacto",
      titulo: "Contacto",
      bajada: "Para mandarte el demo y agendar la cita.",
      campos: [
        { id: "nombre", etiqueta: "Tu nombre", tipo: "texto", obligatorio: true },
        { id: "cargo", etiqueta: "Tu cargo en el negocio", tipo: "texto", ejemplo: "Ej: dueña, administrador" },
        { id: "whatsapp", etiqueta: "WhatsApp", tipo: "tel", obligatorio: true, ejemplo: "Ej: 300 123 4567" },
        { id: "correo", etiqueta: "Correo", tipo: "correo", ejemplo: "Ej: nombre@correo.com" },
        {
          id: "cita",
          etiqueta: "¿Cómo prefieres la cita?",
          tipo: "una",
          opciones: ["Videollamada", "En persona", "Me da igual"],
        },
        {
          id: "horario",
          etiqueta: "Mejor horario para la cita",
          tipo: "varias",
          ayuda: "Puedes elegir varias.",
          opciones: ["Mañana", "Tarde", "Noche", "Fines de semana"],
        },
      ],
    },
    {
      id: "necesidad",
      titulo: "Qué necesitas",
      bajada: "No te preocupes si no sabes el nombre técnico. Escoge lo más parecido.",
      campos: [
        {
          id: "necesidad",
          etiqueta: "¿Qué te gustaría tener?",
          tipo: "una",
          obligatorio: true,
          opciones: [
            "Una página web nueva",
            "Renovar mi página actual",
            "Una tienda en línea",
            "Un software para organizar mi negocio",
            "Página o tienda + software",
            "No estoy seguro, quiero que me asesoren",
          ],
        },
        { id: "tienePagina", etiqueta: "¿Tienes página web hoy?", tipo: "una", opciones: ["No", "Sí"] },
        {
          id: "paginaActual",
          etiqueta: "Dirección de tu página",
          tipo: "texto",
          ejemplo: "Ej: minegocio.com",
          si: { campo: "tienePagina", en: ["Sí"] },
        },
        {
          id: "redes",
          etiqueta: "Tus redes sociales",
          tipo: "texto",
          ayuda: "Usuario o enlace de Instagram, Facebook, TikTok o tu ficha de Google Maps.",
          ejemplo: "Ej: Instagram @minegocio",
        },
        {
          id: "lograr",
          etiqueta: "¿Qué quieres lograr?",
          tipo: "varias",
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
          id: "cuando",
          etiqueta: "¿Para cuándo lo quisieras?",
          tipo: "una",
          opciones: ["Lo antes posible", "En 1 o 2 meses", "Sin afán"],
        },
      ],
    },
    {
      id: "clientes",
      titulo: "Tus clientes",
      bajada: "Para quién es el proyecto.",
      campos: [
        { id: "vendeA", etiqueta: "Le vendes a", tipo: "una", opciones: ["Personas", "Empresas", "Ambos"] },
        {
          id: "edades",
          etiqueta: "Edad de tus clientes",
          tipo: "varias",
          ayuda: "Puedes elegir varias.",
          opciones: ["Menos de 18", "18 a 25", "26 a 40", "41 a 60", "Más de 60"],
        },
        {
          id: "clienteIdeal",
          etiqueta: "Describe a tu cliente ideal",
          tipo: "parrafo",
          ayuda: "Quién es, qué busca, qué le preocupa.",
        },
      ],
    },
    {
      id: "estilo",
      titulo: "Tu estilo",
      bajada: "Toca los que más se parezcan a lo que te imaginas. Son ejemplos: tu página se hace con tu marca.",
      campos: [
        {
          id: "estilos",
          etiqueta: "Estilos que te gustan",
          tipo: "varias",
          obligatorio: true,
          ayuda: "Elige uno o dos.",
          opciones: [
            { valor: "Minimalista", detalle: "Limpio, blanco, mucho espacio", muestra: ["#FFFFFF", "#F2F2F2", "#1C1A17"] },
            { valor: "Elegante", detalle: "Oscuro, serio, letras finas", muestra: ["#141414", "#3A3A3A", "#E8E2D6"] },
            { valor: "Moderno y dinámico", detalle: "Formas grandes y movimiento", muestra: ["#155EEF", "#1FC79B", "#FFFFFF"] },
            { valor: "Colorido y divertido", detalle: "Muchos colores, cercano", muestra: ["#FF9440", "#9B7BFF", "#FFD400"] },
            { valor: "Clásico y corporativo", detalle: "Ordenado, da confianza", muestra: ["#0B3B8C", "#E9EEF6", "#5F5F5F"] },
            { valor: "Lujoso", detalle: "Negro y dorado, exclusivo", muestra: ["#111111", "#C9A227", "#F5EBD0"] },
            { valor: "Natural y cálido", detalle: "Tonos de tierra y verde", muestra: ["#5F7F4E", "#C89F7A", "#F3ECE0"] },
            { valor: "Tecnológico", detalle: "Oscuro con detalles de luz", muestra: ["#0A0F1C", "#14B8D4", "#4F8DFF"] },
          ],
        },
        {
          id: "sentir",
          etiqueta: "¿Qué quieres que sienta tu cliente al entrar?",
          tipo: "varias",
          ayuda: "Puedes elegir varias.",
          opciones: ["Confianza", "Cercanía", "Exclusividad", "Energía", "Tranquilidad", "Innovación", "Alegría"],
        },
      ],
    },
    {
      id: "colores",
      titulo: "Colores y logo",
      bajada: "Si ya tienes marca, la respetamos. Si no, escoge una paleta que te guste.",
      campos: [
        { id: "logo", etiqueta: "¿Tienes logo?", tipo: "una", opciones: LOGO },
        {
          id: "paletas",
          etiqueta: "Paletas de colores que te gustan",
          tipo: "varias",
          ayuda: "Puedes elegir varias.",
          opciones: [
            { valor: "Blanco y negro", muestra: ["#FFFFFF", "#1C1A17"] },
            { valor: "Azules de confianza", muestra: ["#0B3B8C", "#2F6FDE", "#DCE8FF"] },
            { valor: "Verdes naturales", muestra: ["#1E5E3B", "#5FA36A", "#E4F1E1"] },
            { valor: "Cálidos y enérgicos", muestra: ["#E8452C", "#F59E0B", "#FFE3C2"] },
            { valor: "Pasteles suaves", muestra: ["#F9C6D3", "#C9E4F6", "#E6DDF8"] },
            { valor: "Negro y dorado", muestra: ["#111111", "#C9A227"] },
            { valor: "Vibrantes", muestra: ["#FF2E93", "#00C2FF", "#FFD400"] },
            { valor: "Tonos tierra", muestra: ["#8B5E3C", "#C89F7A", "#EFE3D3"] },
            { valor: "Los colores de mi marca" },
            { valor: "Que CST me recomiende" },
          ],
        },
        {
          id: "coloresMarca",
          etiqueta: "Colores de tu marca",
          tipo: "texto",
          ayuda: "Si ya los tienes. Si sabes el código del color (como #1C1A17), mejor.",
          ejemplo: "Ej: negro y dorado",
        },
        { id: "colorNo", etiqueta: "¿Algún color que no quieras?", tipo: "texto" },
      ],
    },
    {
      id: "organizacion",
      titulo: "Cómo se organiza",
      bajada: "Toca la forma de página que más te guste.",
      campos: [
        {
          id: "formas",
          etiqueta: "Formas de organizar la página",
          tipo: "varias",
          ayuda: "Puedes elegir varias.",
          opciones: [
            { valor: "Foto grande al inicio", detalle: "Una imagen que impacta" },
            { valor: "Texto grande y directo", detalle: "El mensaje primero" },
            { valor: "Catálogo en cuadrícula", detalle: "Muchos productos a la vista" },
            { valor: "Una sola página larga", detalle: "Todo bajando con el dedo" },
            { valor: "Varias páginas con menú", detalle: "Inicio, servicios, contacto…" },
            { valor: "Que CST me recomiende" },
          ],
        },
        {
          id: "referencias",
          etiqueta: "Páginas o apps que te gustan",
          tipo: "parrafo",
          ayuda: "Pon el enlace y qué te gusta de cada una. Pueden ser de cualquier sector.",
          ejemplo: "Ej: apple.com, por lo limpia",
        },
        {
          id: "competencia",
          etiqueta: "¿Alguna página de tu competencia que conozcas?",
          tipo: "parrafo",
          ayuda: "Enlace y qué te gusta o no te gusta.",
        },
        { id: "noQuiere", etiqueta: "¿Algo que no quieras ver?", tipo: "parrafo" },
      ],
    },
  ],
};
