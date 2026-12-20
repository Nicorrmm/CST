import type { Proyecto } from "./tipos";

/**
 * Trabajo real, en español. La traducción vive en proyectos.en.ts.
 *
 * Las capturas de /public/proyectos son pantallazos de la tienda en vivo,
 * tomados el 19 de diciembre de 2026. Los videos están armados con esas
 * mismas capturas. Si cambias una captura, cambia también su `alt`: el alt
 * describe la imagen, no el proyecto.
 *
 * Regla de esta lista: solo entra lo que se puede verificar mirando el sitio
 * (o, para el software interno, lo que hace hoy en producción).
 */
export const proyectos: Proyecto[] = [
  {
    slug: "eclipse-perfumeria",
    nombre: "Eclipse Perfumería",
    sector: "Perfumería",
    ciudad: "Bogotá, Colombia",
    anio: 2026,
    servicio: "tiendas-online",
    servicioLabel: "Tienda online y software a medida",
    resumen:
      "Tienda online de perfumería con pago en cuotas, catálogo por colección y asesoría por WhatsApp, más el software con el que manejan el local.",
    problema:
      "Vendían por Instagram y WhatsApp. Cada pedido se armaba a mano en el chat y no había forma de que alguien comprara solo, de noche o un domingo.",
    solucion:
      "Una tienda completa: carrito, cuotas con Addi en cada producto, colecciones para mujer, hombre y unisex, sets de regalo, una foto de la colección donde tocas cada frasco y te muestra el producto, y la fecha estimada de entrega en cada ficha. El botón de WhatsApp sigue ahí para quien prefiere que lo asesoren.",
    datos: [
      { label: "Pago en cuotas", value: "Addi" },
      { label: "Entrega", value: "Toda Colombia" },
      { label: "Tienda física", value: "Bogotá" },
    ],
    stack: ["Shopify", "Liquid", "Addi", "WhatsApp Business"],
    url: "https://eclipseperfumeria.com",
    videos: {
      escritorio: {
        src: "/proyectos/eclipse-reel.mp4",
        poster: "/proyectos/eclipse-reel.jpg",
      },
      celular: {
        src: "/proyectos/eclipse-reel-celular.mp4",
        poster: "/proyectos/eclipse-reel-celular.jpg",
      },
      descripcion:
        "Recorrido por la tienda de Eclipse Perfumería en computador y en celular: la portada del perfume Imagination, la foto de la colección con puntos para tocar, los sets de regalo, el catálogo Inspirados Mujer y la ficha del perfume Lost Cherry.",
    },
    capturas: [
      {
        src: "/proyectos/eclipse-portada.jpg",
        alt: "Portada de Eclipse Perfumería: el frasco del perfume Imagination con bergamota, naranja y jengibre, el titular Para él, Imagination, Cítricos, Jengibre, Té negro, y el botón Cómpralo ahora.",
        pie: "La portada es una vitrina: un perfume, sus notas y un botón para comprarlo.",
      },
      {
        src: "/proyectos/eclipse-toca-cada-punto.jpg",
        alt: "Sección de la tienda con una foto de varios frascos de perfume sobre fondo oscuro y puntos blancos encima; a la derecha, la tarjeta del perfume Lost Cherry con su precio y el botón Añadir al carrito.",
        pie: "Tocas un frasco en la foto y aparece su precio. Se compra sin salir de ahí.",
      },
      {
        src: "/proyectos/eclipse-coleccion.jpg",
        alt: "Bloque de colección con la imagen Huele irresistible, Odyssey Dubai Chocolate, Pistacho y Chocolate, y al lado una cuadrícula de perfumes de Yves Saint Laurent con precio y botón de añadir al carrito.",
        pie: "Cada colección tiene su propia imagen de campaña y sus productos al lado.",
      },
      {
        src: "/proyectos/eclipse-sets.jpg",
        alt: "Sección Sets de fragancias exclusivas con el botón Ver sets y una foto de cuatro frascos de perfume sobre una caja naranja.",
        pie: "Sets armados para regalar, con su propia sección.",
      },
      {
        src: "/proyectos/eclipse-catalogo.jpg",
        alt: "Catálogo Inspirados Mujer con 224 productos, filtro por precio y orden por más vendidos; cada tarjeta muestra el perfume, su precio y el pago en 3 cuotas con Addi.",
        pie: "El catálogo se filtra y se ordena, y cada tarjeta ya dice cuánto queda la cuota.",
      },
      {
        src: "/proyectos/eclipse-producto.jpg",
        alt: "Ficha del perfume Lost Cherry: fotos del frasco y su caja, precio de $80.000, el botón Añadir al carrito y una línea de entrega estimada de tres pasos: hoy, mañana y de 2 a 5 días.",
        pie: "La ficha dice el precio y cuándo llega. Sin tener que preguntar.",
      },
    ],
    software: {
      titulo: "Y por dentro: el panel de gestión",
      resumen:
        "Un software hecho a la medida del local, conectado a la tienda online. Las asesoras venden desde el celular y las reglas de precio por mayor y VIP se aplican solas.",
      funciones: [
        "Vender en el local, con el precio por mayor y VIP calculado solo",
        "Inventario y rotación de cada referencia",
        "Cierre de caja",
        "Clientas y programa VIP",
        "Seguimiento de quien preguntó y todavía no compra",
        "Equipo y turnos",
      ],
      stack: ["Next.js", "Supabase", "Shopify"],
      videos: {
        escritorio: {
          src: "/proyectos/eclipse-panel-reel.mp4",
          poster: "/proyectos/eclipse-panel-reel.jpg",
        },
        celular: {
          src: "/proyectos/eclipse-panel-reel-celular.mp4",
          poster: "/proyectos/eclipse-panel-reel-celular.jpg",
        },
        descripcion:
          "Recorrido por el panel de gestión de Eclipse Perfumería en computador y en celular: la entrada, la venta en el local, el tablero de personas que preguntaron, los ingresos y egresos, y las referencias. Los nombres y montos reales están difuminados.",
      },
      capturas: [
        {
          src: "/proyectos/eclipse-panel-venta.jpg",
          alt: "Pantalla Venta en el local del panel: buscador por casa o referencia, la venta en curso, la clienta y los medios de pago efectivo, Nequi, Daviplata, datáfono, transferencia y Addi.",
          pie: "La venta en el local: buscas el perfume, eliges cómo paga y listo.",
        },
        {
          src: "/proyectos/eclipse-panel-leads.jpg",
          alt: "Tablero de leads del panel con columnas Nuevo, Contactado, Interesado, Cotizado, Ganado y Perdido. Los nombres de las personas y los montos están difuminados.",
          pie: "Quien preguntó y no ha comprado queda en un tablero, para que nadie se quede sin respuesta.",
        },
        {
          src: "/proyectos/eclipse-panel-finanzas.jpg",
          alt: "Pantalla Ingresos y egresos del panel: estado de resultados del mes comparado con el mes anterior, flujo de caja por semana y botones de cierre de caja y exportar ventas.",
          pie: "Cuánto entra, cuánto sale y cuánto queda, con el cierre de caja a un clic.",
        },
        {
          src: "/proyectos/eclipse-panel-referencias.jpg",
          alt: "Pantalla Referencias del panel: qué porcentaje de referencias genera la mayoría de las ventas, el capital dormido y el pedido sugerido al proveedor.",
          pie: "El inventario dice qué rota, qué no y qué pedirle al proveedor.",
        },
        {
          src: "/proyectos/eclipse-panel-entrada.jpg",
          alt: "Pantalla de entrada del panel de gestión de Eclipse Perfumería, con el logo de la marca y el aviso de acceso solo para el equipo.",
          pie: "Solo entra el equipo de Eclipse, cada persona con su cuenta.",
        },
      ],
    },
  },
];
