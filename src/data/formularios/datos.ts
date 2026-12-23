import type { DefFormulario } from "./tipos";
import { ENVIOS, PAGOS, pasoQuienEres } from "./comunes";

/**
 * Datos del negocio (etapa 6, después de firmar el contrato).
 *
 * Tampoco es público: Nico manda el link cuando el proyecto ya arrancó. Es
 * el formulario con datos más privados, y aun así NO pide contraseñas, ni
 * cédulas, ni NIT, ni números de cuenta: para los accesos el cliente invita
 * a CST con su correo o manda la clave con un enlace de un solo uso.
 *
 * Los pasos de tienda y de software solo aparecen si el proyecto los tiene.
 */

const TIENDA = ["Tienda online", "Tienda online + software"];
const SOFTWARE = ["Software a la medida", "Página web + software", "Tienda online + software"];

const quien = pasoQuienEres("Para saber qué partes del formulario te tocan.");

export const datosDelNegocio: DefFormulario = {
  id: "datos-del-negocio",
  idioma: "es",
  hoja: "Datos del negocio",
  titulo: "Los datos para terminar tu proyecto",
  bajada:
    "Ya estamos trabajando en tu proyecto. Aquí nos das los datos reales de tu negocio: sedes, equipo, cuentas y contenido. Nunca te vamos a pedir contraseñas.",
  minutos: 10,
  enviado: {
    titulo: "Listo, recibimos los datos",
    texto:
      "Con esto terminamos tu proyecto. Si nos falta algo, te escribimos por WhatsApp. Recuerda: nunca nos mandes contraseñas por WhatsApp.",
  },
  pasos: [
    {
      ...quien,
      campos: [
        ...quien.campos,
        {
          id: "proyecto",
          etiqueta: "¿Qué estamos construyendo?",
          tipo: "una",
          obligatorio: true,
          opciones: [
            "Página web",
            "Renovación de mi página",
            "Tienda online",
            "Software a la medida",
            "Página web + software",
            "Tienda online + software",
          ],
        },
      ],
    },
    {
      id: "publico",
      titulo: "Datos del negocio",
      bajada: "Lo que tus clientes van a ver en la página.",
      aviso:
        "No escribas aquí cédulas ni NIT. Si hacen falta en la página, nos los das en el contrato o en persona.",
      campos: [
        { id: "nombreVisible", etiqueta: "Nombre como lo ven tus clientes", tipo: "texto" },
        { id: "nombreLegal", etiqueta: "Nombre legal del negocio, si es distinto", tipo: "texto" },
        {
          id: "sedes",
          etiqueta: "Sedes y direcciones",
          tipo: "parrafo",
          ayuda: "Una por línea. Si atiendes a domicilio o solo en línea, dilo.",
          ejemplo: "Ej: Sede principal, Cra 7 # 45-10, Bogotá",
        },
        { id: "maps", etiqueta: "Enlace de Google Maps", tipo: "texto", ejemplo: "Ej: el enlace de tu ficha" },
        {
          id: "horarios",
          etiqueta: "Horarios de atención",
          tipo: "texto",
          ejemplo: "Ej: lunes a viernes 8 a 6, sábados 9 a 1",
        },
        {
          id: "telefonoPublico",
          etiqueta: "Teléfono o WhatsApp del negocio",
          tipo: "tel",
          ayuda: "El que quieres que salga en la página.",
          ejemplo: "Ej: +57 300 000 0000",
        },
        { id: "correoPublico", etiqueta: "Correo que va en la página", tipo: "correo", ejemplo: "Ej: nombre@correo.com" },
        {
          id: "redesEnlaces",
          etiqueta: "Redes sociales (enlaces)",
          tipo: "parrafo",
          ayuda: "Instagram, Facebook, TikTok, LinkedIn.",
        },
      ],
    },
    {
      id: "equipo",
      titulo: "Tu equipo",
      bajada: "Quiénes trabajan contigo y qué hace cada uno.",
      aviso: "Solo nombre y cargo. Antes de enviarnos nombres o fotos de tu equipo, pídeles permiso.",
      campos: [
        {
          id: "cuantos",
          etiqueta: "¿Cuántas personas trabajan en el negocio?",
          tipo: "una",
          opciones: ["Solo yo", "2 a 5", "6 a 15", "Más de 15"],
        },
        {
          id: "quienes",
          etiqueta: "¿Quiénes son y qué hace cada uno?",
          tipo: "parrafo",
          ejemplo: "Ej: Laura, recepción y agenda. Andrés, ventas.",
        },
        {
          id: "mostrarEquipo",
          etiqueta: "¿Quieres mostrar a tu equipo en la página?",
          tipo: "una",
          opciones: ["Sí, con fotos", "Sí, solo nombres", "No"],
        },
      ],
    },
    {
      id: "cuentas",
      titulo: "Cuentas y accesos",
      bajada: "Quién maneja cada cuenta. Solo eso.",
      aviso:
        "Nunca escribas contraseñas aquí ni por WhatsApp. Cuando necesitemos entrar a una cuenta, te pedimos que nos invites con tu correo, o que nos mandes la clave con un enlace de un solo uso de Bitwarden Send, que es gratis y se borra solo.",
      campos: [
        {
          id: "dominio",
          etiqueta: "Dominio (la dirección, como minegocio.com)",
          tipo: "una",
          opciones: [
            "Ya tengo y lo manejo yo",
            "Ya tengo y lo maneja otra persona",
            "No tengo, ayúdenme",
            "No sé",
          ],
        },
        {
          id: "cualDominio",
          etiqueta: "¿Cuál es?",
          tipo: "texto",
          ejemplo: "Ej: minegocio.co",
          si: { campo: "dominio", en: ["Ya tengo y lo manejo yo", "Ya tengo y lo maneja otra persona"] },
        },
        {
          id: "correosDominio",
          etiqueta: "¿Tienes correos con tu dominio?",
          tipo: "una",
          ayuda: "Por ejemplo ventas@minegocio.com.",
          opciones: ["Sí", "No, pero quiero", "No los necesito"],
        },
        {
          id: "perfilGoogle",
          etiqueta: "Perfil de tu negocio en Google (Google Maps)",
          tipo: "una",
          opciones: ["Lo tengo y lo manejo yo", "Lo maneja otra persona", "No tengo", "No sé"],
        },
        {
          id: "redesQuien",
          etiqueta: "¿Quién administra tus redes sociales?",
          tipo: "texto",
          ejemplo: "Ej: yo, una agencia, mi sobrina",
        },
        {
          id: "correoAcceso",
          etiqueta: "¿A qué correo te damos acceso a tu proyecto?",
          tipo: "correo",
          obligatorio: true,
          ayuda:
            "Ahí te llegan las invitaciones a Google Analytics, a Search Console y al lugar donde queda guardado el código de tu proyecto, que es tuyo.",
          ejemplo: "Ej: nombre@correo.com",
        },
        {
          id: "otrosServicios",
          etiqueta: "¿Usas otros servicios que debamos conectar?",
          tipo: "parrafo",
          ayuda: "Solo el nombre y quién lo maneja.",
          ejemplo: "Ej: agenda en Calendly, facturación en Siigo, la maneja mi contador",
        },
      ],
    },
    {
      id: "tienda",
      titulo: "Tu tienda",
      bajada: "Productos, envíos y pagos.",
      aviso: "No escribas números de cuenta ni de tarjeta. Solo dinos qué medios de pago aceptas.",
      si: { campo: "proyecto", en: TIENDA },
      campos: [
        {
          id: "comoProductos",
          etiqueta: "¿Cómo nos pasas tus productos?",
          tipo: "una",
          opciones: ["Tengo un Excel", "Fotos y datos sueltos", "Ya están en otra tienda", "Los cargo yo después"],
        },
        {
          id: "cuantosProductos",
          etiqueta: "¿Cuántos productos son, más o menos?",
          tipo: "una",
          opciones: ["1 a 20", "21 a 100", "101 a 500", "Más de 500"],
        },
        {
          id: "categorias",
          etiqueta: "Categorías de productos",
          tipo: "texto",
          ejemplo: "Ej: perfumes de hombre, de mujer, sets",
        },
        {
          id: "pedidos",
          etiqueta: "¿Cómo quieres recibir los pedidos?",
          tipo: "una",
          opciones: ["Por WhatsApp", "Pago en línea en la página", "Las dos"],
        },
        {
          id: "mediosPago",
          etiqueta: "Medios de pago que aceptas",
          tipo: "varias",
          ayuda: "Puedes elegir varias.",
          opciones: [...PAGOS, "Efectivo en tienda"],
        },
        { id: "envios", etiqueta: "Envíos", tipo: "varias", ayuda: "Puedes elegir varias.", opciones: ENVIOS },
        {
          id: "costoEnvio",
          etiqueta: "¿Cuánto cuesta el envío y con qué empresa?",
          tipo: "parrafo",
          ejemplo: "Ej: Bogotá $10.000 con mensajero propio, resto del país por Servientrega",
        },
        {
          id: "devoluciones",
          etiqueta: "¿Tienes políticas de cambios y devoluciones?",
          tipo: "una",
          opciones: ["Sí, las tengo escritas", "Las tengo pero no escritas", "No tengo"],
        },
      ],
    },
    {
      id: "usuarios",
      titulo: "Usuarios del sistema",
      bajada: "Para crear las cuentas de cada persona.",
      aviso: "Solo nombre, rol y correo. Las contraseñas las crea cada persona la primera vez que entra.",
      si: { campo: "proyecto", en: SOFTWARE },
      campos: [
        {
          id: "usuariosSistema",
          etiqueta: "¿Quiénes van a usar el sistema?",
          tipo: "parrafo",
          obligatorio: true,
          ejemplo: "Ej: Laura, recepción, laura@minegocio.com",
        },
        {
          id: "permisos",
          etiqueta: "¿Qué puede ver y hacer cada rol?",
          tipo: "parrafo",
          ejemplo: "Ej: recepción agenda citas pero no ve las ventas; yo veo todo",
        },
        {
          id: "cargaInicial",
          etiqueta: "¿Qué información cargamos al empezar?",
          tipo: "varias",
          ayuda: "Puedes elegir varias.",
          opciones: ["Clientes", "Productos e inventario", "Precios", "Historial de ventas", "Nada, empezamos de cero"],
        },
        {
          id: "comoCarga",
          etiqueta: "¿Cómo nos pasas esa información?",
          tipo: "una",
          opciones: ["Excel por Google Drive", "La exporto de otro programa", "La escribo yo en el sistema", "No sé"],
        },
        {
          id: "reportes",
          etiqueta: "Reportes que quieres ver",
          tipo: "parrafo",
          ejemplo: "Ej: ventas del mes, citas de la semana, productos que se acaban",
        },
      ],
    },
    {
      id: "datosClientes",
      titulo: "Datos de tus clientes",
      bajada:
        "Por ley, si tu página o sistema guarda datos de personas, debes cuidarlos y avisarles para qué los usas.",
      aviso:
        "En Colombia esto lo pide la Ley 1581 de 2012. Te ayudamos a dejar el aviso en tu página; el texto final de tu política conviene que lo revise un abogado.",
      campos: [
        {
          id: "guarda",
          etiqueta: "¿Qué datos de tus clientes va a guardar el proyecto?",
          tipo: "varias",
          ayuda: "Puedes elegir varias.",
          opciones: [
            "Nombre y contacto",
            "Dirección de envío",
            "Pedidos y compras",
            "Citas",
            "Datos de salud",
            "Datos de menores de edad",
            "Ninguno",
          ],
        },
        {
          id: "tienePolitica",
          etiqueta: "¿Tienes política de tratamiento de datos?",
          tipo: "una",
          opciones: ["Sí", "No", "No sé qué es"],
        },
        {
          id: "correoDatos",
          etiqueta: "¿A qué correo pueden escribir tus clientes sobre sus datos?",
          tipo: "correo",
          ayuda: "Va en el aviso de privacidad de la página.",
          ejemplo: "Ej: nombre@correo.com",
        },
      ],
    },
    {
      id: "material",
      titulo: "Textos y fotos",
      bajada: "Lo último para terminar.",
      campos: [
        {
          id: "carpeta",
          etiqueta: "Enlace a la carpeta con tus fotos, logo y textos",
          tipo: "texto",
          ayuda: "Una carpeta de Google Drive compartida con CST funciona bien.",
          ejemplo: "Ej: enlace de Google Drive",
        },
        {
          id: "opiniones",
          etiqueta: "¿Tienes opiniones de clientes para mostrar?",
          tipo: "una",
          opciones: ["Sí, con su permiso", "Sí, pero debo pedir permiso", "No todavía"],
        },
        { id: "algoMas", etiqueta: "¿Algo más que debamos saber para terminar?", tipo: "parrafo" },
      ],
    },
  ],
};
