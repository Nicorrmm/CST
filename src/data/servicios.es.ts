import type { Servicio } from "./tipos";

/**
 * Los cinco servicios, en español. La traducción vive en servicios.en.ts.
 *
 * Precios, planes y lo que incluye cada uno salen de la hoja «CST · Planes y
 * precios 2027» (aprobada por Nico el 18-dic-2026). Si cambia la hoja, se
 * cambia aquí: ningún precio del sitio se escribe en otro lado.
 *
 * Ningún precio incluye dominio, hosting ni mantenimientos adicionales.
 */
export const servicios: Servicio[] = [
  // ───────────────────────────────────────────────────────── PÁGINAS WEB ──
  {
    slug: "paginas-web",
    nav: "Páginas web",
    card: "Páginas web",
    cardLine: "Para que te encuentren y te escriban.",
    h1: "Páginas web que sí traen clientes",
    resumen:
      "CST hace páginas web a medida por $1.890.000 la Web Esencial y $3.989.000 la Web Profesional, en pago único y con un mantenimiento incluido.",
    intro: [
      "Una página web tiene dos trabajos: que te encuentren en Google y que te escriban. Todo lo que hacemos apunta a esos dos.",
      "Te hacemos un sitio que se vea bien en el celular y que tenga el botón de WhatsApp donde toca. Sin plantillas recicladas y sin extensiones que se rompan en seis meses.",
    ],
    siEsParaTi: [
      "Tienes un negocio andando y quieres que en internet se vea como se ve en persona.",
      "Quieres aparecer en Google cuando alguien busca lo que vendes.",
      "Cierras ventas por WhatsApp y necesitas que la página lleve a la gente hasta ahí.",
    ],
    otraCosa: [
      {
        texto: "Vas a vender productos con carrito por internet.",
        ir: { href: "/servicios/tiendas-online", label: "Mira Tiendas online" },
      },
      {
        texto: "Ya tienes página y lo que quieres es ponerla al día.",
        ir: { href: "/servicios/rediseno", label: "Mira Renovación web" },
      },
      {
        texto:
          "Tu presupuesto todavía está por debajo de esto. Escríbenos igual y te decimos por dónde arrancar, aunque sea sin nosotros.",
      },
    ],
    incluyeSiempre: [
      {
        title: "Se ve bien en el celular",
        detail:
          "Tu sitio se ve y funciona bien en celular, tablet y computador.",
      },
      {
        title: "Listo para Google",
        detail:
          "Títulos y descripciones claras en cada página, contenido ordenado, mapa del sitio enviado a Google, imágenes optimizadas y carga rápida.",
      },
      {
        title: "Protegido desde el primer día",
        detail:
          "Conexión segura (el candado en el navegador), formularios protegidos contra spam y accesos de administración solo para quien debe entrar.",
      },
      {
        title: "Botón de WhatsApp",
        detail:
          "Un toque y te escriben. Es por donde se cierra la venta, así que va donde se ve.",
      },
      {
        title: "Un mantenimiento incluido",
        detail:
          "Un cambio o mejora puntual, sin costo, cuando lo pidas. No es una mensualidad.",
      },
      {
        title: "Tu proyecto es tuyo",
        detail:
          "Te damos acceso al repositorio, donde queda todo el código. Si mañana quieres trabajar con otro, te lo llevas sin pedirnos permiso.",
      },
    ],
    noIncluye: [
      "Dominio: el nombre de tu página (por ejemplo, tunegocio.com). Se paga cada año al proveedor, y te ayudamos a elegirlo y configurarlo",
      "Hosting: el espacio en internet donde vive tu página. Te ayudamos a elegirlo y configurarlo",
      "Mantenimientos adicionales, después de usar el incluido",
      "Redacción de textos largos tipo blog",
      "Sesión de fotos o video",
      "Logo o identidad de marca desde cero",
      "Pauta en Google o redes sociales",
    ],
    planes: [
      {
        name: "Web Esencial",
        demo: "pagina",
        price: 1890000,
        billing: "unico",
        paraQuien:
          "La forma más sencilla de tener presencia en internet: que sepan quién eres, qué ofreces y cómo contactarte.",
        incluye: [
          "Una página con lo principal de tu negocio: quiénes son, servicios y contacto",
          "Botón directo a WhatsApp y enlaces a tus redes sociales",
          "Diseño adaptado a celular",
          "SEO técnico y seguridad básica",
          "1 mantenimiento incluido (valor de $129.000)",
        ],
      },
      {
        name: "Web Profesional",
        demo: "pagina",
        price: 3989000,
        billing: "unico",
        paraQuien:
          "Una página completa, para causar buena impresión y recibir clientes por internet.",
        destacado: true,
        incluye: [
          "Página principal y sus páginas secundarias (nosotros, servicios, contacto…)",
          "Animaciones que hacen la navegación más atractiva",
          "Formularios de contacto y botones directos a WhatsApp",
          "Diseño a la medida de tu marca, adaptado a celular",
          "SEO técnico y seguridad básica",
          "Google Analytics configurado: cuántos te visitan y qué miran",
          "Google Search Console: con qué búsquedas te encuentran",
          "Base de datos siempre activa, si tu página guarda información",
          "Aviso automático si tu página se cae",
          "Video corto de entrega para repasar cómo funciona",
          "1 mantenimiento incluido (valor de $129.000)",
        ],
      },
    ],
    extras: [
      { label: "Mantenimiento adicional", value: "$129.000 cada uno" },
      {
        label: "Panel para hacer tú mismo los cambios",
        value: "según tu negocio",
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta una página web en Colombia?",
        a: "Aquí, $1.890.000 la Web Esencial, una página informativa básica, y $3.989.000 la Web Profesional, una página completa con sus páginas secundarias. Los dos son pago único y traen un mantenimiento incluido. No incluyen dominio ni hosting. En el mercado vas a ver desde $300.000 (plantilla armada en una tarde) hasta más de $10.000.000 (agencia grande con equipo). Nosotros estamos en el medio: trabajo a medida, sin la estructura de costos de una agencia grande.",
      },
      {
        q: "¿El hosting y el dominio están incluidos?",
        a: "No. Ningún precio incluye dominio ni hosting. El dominio es el nombre de tu página (por ejemplo, tunegocio.com) y se paga cada año al proveedor; el hosting es el espacio en internet donde vive tu página. Te ayudamos a elegir los dos y a configurarlos.",
      },
      {
        q: "¿Puedo cambiar los textos yo mismo después?",
        a: "Si lo prefieres, te dejamos un panel para actualizar tu página; eso se define según lo que necesite tu negocio. Si no, nos lo pides: cada cambio puntual es un mantenimiento de $129.000, y tu plan ya trae uno incluido. No es una mensualidad.",
        ir: {
          href: "/servicios/mantenimiento",
          label: "Mira cómo funcionan los mantenimientos",
        },
      },
      {
        q: "¿Qué pasa si no me gusta el diseño?",
        a: "Lo cambiamos. Primero te mostramos el diseño y solo cuando te gusta nos ponemos a programar, así que los ajustes se hacen en el momento barato del proyecto y no cuando ya está todo armado. Van dos rondas de cambios incluidas, y en la práctica casi nunca se usan las dos.",
      },
    ],
    meta: {
      title: "Páginas web desde $1.890.000 en Colombia",
      description:
        "Páginas web a medida: Web Esencial por $1.890.000 y Web Profesional por $3.989.000, pago único. Listas para Google y WhatsApp. Bogotá, para LATAM y Estados Unidos.",
    },
  },

  // ─────────────────────────────────────────────────────── TIENDAS ONLINE ──
  {
    slug: "tiendas-online",
    nav: "Tiendas online",
    card: "Tiendas online",
    cardLine: "Para que te compren sin escribirte.",
    h1: "Tiendas online que venden solas",
    resumen:
      "CST desarrolla tiendas online por $4.879.000, con catálogo, carrito y pedidos por WhatsApp o pasarela de pagos, y dos mantenimientos incluidos.",
    intro: [
      "Si vendes por WhatsApp, cada venta te cuesta una conversación. Una tienda online vende mientras duermes.",
      "Montamos tu tienda con catálogo, carrito y pedidos por WhatsApp o con pasarela de pagos, según lo que necesite tu negocio. Y el botón de WhatsApp sigue a la mano para quien prefiere que lo asesoren.",
    ],
    siEsParaTi: [
      "Ya vendes y el WhatsApp se te está quedando corto.",
      "Tienes fotos de tus productos, o puedes conseguirlas.",
      "Hay alguien que puede responder pedidos y despachar.",
    ],
    otraCosa: [
      {
        texto:
          "Lo que necesitas es que te encuentren y te escriban, no un carrito.",
        ir: { href: "/servicios/paginas-web", label: "Mira Páginas web" },
      },
      {
        texto:
          "Además de la tienda, quieres un software propio para tu empresa.",
        ir: {
          href: "/servicios/software-a-medida",
          label: "Mira CST Pro",
        },
      },
      {
        texto:
          "Todavía no tienes producto ni proveedor. Primero eso: una tienda vacía no vende.",
      },
    ],
    incluyeSiempre: [
      {
        title: "Catálogo ordenado",
        detail:
          "Tus productos organizados por categorías, con fotos, descripciones y precios.",
      },
      {
        title: "Carrito y pedidos",
        detail:
          "Carrito de compras, y pedidos por WhatsApp o con pasarela de pagos, según lo que necesite tu negocio.",
      },
      {
        title: "Botones a WhatsApp",
        detail:
          "Para quien quiere preguntar antes de comprar. Las dos puertas abiertas.",
      },
      {
        title: "Con la cara de tu marca",
        detail:
          "Diseño a la medida de tu marca, adaptado a celular, que es por donde te compran.",
      },
      {
        title: "Lista para Google y protegida",
        detail:
          "SEO técnico para que Google la entienda, conexión segura y formularios protegidos contra spam.",
      },
      {
        title: "Tu tienda es tuya",
        detail:
          "Te damos acceso al repositorio, donde queda todo el código. Si mañana quieres trabajar con otro, te la llevas sin problema.",
      },
    ],
    noIncluye: [
      "Dominio y hosting (te ayudamos a elegirlos y configurarlos)",
      "Mantenimientos adicionales, después de usar los dos incluidos",
      "Fotografía de producto",
      "Carga masiva del catálogo inicial (se cotiza aparte según cuántos productos sean)",
      "Contabilidad, facturación electrónica o integración con la DIAN",
      "Logística o convenios con transportadoras",
    ],
    planes: [
      {
        name: "Tienda Online",
        demo: "tienda",
        price: 4879000,
        billing: "unico",
        paraQuien: "Tu e-commerce listo para vender por internet.",
        incluye: [
          "Catálogo por categorías, con fotos, descripciones y precios",
          "Carrito de compras",
          "Pedidos por WhatsApp o conexión con una pasarela de pagos",
          "Botones directos a WhatsApp",
          "Diseño a la medida de tu marca, adaptado a celular",
          "Si lo necesitas, panel para agregar o cambiar productos tú mismo (se define según tu proyecto)",
          "SEO técnico y seguridad básica",
          "2 mantenimientos incluidos (valor de $258.000)",
        ],
      },
    ],
    extras: [
      { label: "Mantenimiento adicional", value: "$129.000 cada uno" },
      {
        label: "Panel para agregar o cambiar productos",
        value: "según tu proyecto",
      },
    ],
    nota: "Si usas pasarela de pagos, ella cobra su propia comisión por cada venta. Eso lo cobra la pasarela, no nosotros.",
    faq: [
      {
        q: "¿Cuánto cuesta una tienda online en Colombia?",
        a: "Aquí, $4.879.000, pago único. Incluye catálogo, carrito, pedidos por WhatsApp o pasarela de pagos y dos mantenimientos. No incluye dominio ni hosting, y si usas pasarela, ella cobra su comisión por cada venta.",
      },
      {
        q: "¿Shopify o hecha a medida?",
        a: "Depende de ti, no de nosotros. Shopify si quieres administrarla sin depender de nadie y no te molesta pagar la mensualidad y la comisión de la plataforma. A medida si tienes algo raro que Shopify no hace, o si el volumen ya justifica quitarte esa comisión de encima. En la primera llamada te decimos cuál te sirve, aunque sea la que nos deja menos.",
      },
      {
        q: "¿Puedo vender sin pasarela, solo por WhatsApp?",
        a: "Sí, y muchos empiezan así. El cliente arma su pedido en la tienda y te llega por WhatsApp. La pasarela de pagos se conecta si tu negocio la necesita.",
      },
      {
        q: "¿Quién sube los productos?",
        a: "Si lo necesitas, te dejamos un panel para que tú mismo agregues o cambies productos; eso se define según tu proyecto. Si no, nos lo pides: agregar productos cuenta como un mantenimiento, y la tienda trae dos incluidos.",
        ir: {
          href: "/servicios/mantenimiento",
          label: "Mira cómo funcionan los mantenimientos",
        },
      },
    ],
    meta: {
      title: "Tiendas online por $4.879.000 en Colombia",
      description:
        "Tiendas online con catálogo, carrito y pedidos por WhatsApp o pasarela de pagos. $4.879.000, pago único, con dos mantenimientos incluidos.",
    },
  },

  // ───────────────────────────────────────────────────── SOFTWARE A MEDIDA ──
  {
    slug: "software-a-medida",
    nav: "Software",
    card: "Software a medida",
    cardLine: "Hecho alrededor de cómo trabaja tu empresa.",
    h1: "Software a medida para tu empresa",
    resumen:
      "CST hace software a medida por $4.999.000, y CST Pro, el software junto con una página web profesional o una tienda online, por $7.879.000.",
    intro: [
      "Un software 100% personalizado, hecho para la forma en que trabaja tu empresa. No es un programa genérico: se construye alrededor de tus procesos.",
      "Y si además quieres una presencia fuerte en internet, CST Pro junta el software con una página web profesional o con una tienda online, y te sale más barato que comprarlos por separado.",
    ],
    siEsParaTi: [
      "Quieres organizar la operación de tu empresa con un software propio.",
      "Los programas genéricos no se ajustan a cómo trabajas.",
      "Además del software, quieres una página web o una tienda online: para eso está CST Pro.",
    ],
    otraCosa: [
      {
        texto: "Lo que necesitas es que te encuentren y te escriban en internet.",
        ir: { href: "/servicios/paginas-web", label: "Mira Páginas web" },
      },
      {
        texto: "Lo que quieres es vender tus productos por internet.",
        ir: { href: "/servicios/tiendas-online", label: "Mira Tiendas online" },
      },
      {
        texto:
          "Necesitas software, página web y tienda online juntos. Eso lo hablamos y hacemos un contrato aparte, a la medida de tu proyecto.",
      },
    ],
    incluyeSiempre: [
      {
        title: "Primero entendemos tus procesos",
        detail:
          "Una reunión inicial para entender cómo trabaja tu empresa y lo que necesitas resolver.",
      },
      {
        title: "Hecho a tu medida y probado",
        detail:
          "Diseñamos la solución para tu empresa, la desarrollamos y la probamos antes de entregarla.",
      },
      {
        title: "Te enseñamos a usarlo",
        detail:
          "Al entregarlo te explicamos cómo usarlo, y te dejamos un video corto grabado para que lo repases cuando quieras.",
      },
      {
        title: "Vigilado y siempre despierto",
        detail:
          "Google Analytics para ver cómo se usa, una tarea automática que mantiene la base de datos activa y una alerta que nos avisa si el sistema deja de responder.",
      },
      {
        title: "Protegido y listo para Google",
        detail:
          "Conexión segura, accesos solo para quien debe entrar y SEO técnico, como en todos los planes.",
      },
      {
        title: "Tu software es tuyo",
        detail:
          "Te damos acceso al repositorio, donde queda todo el código. Si mañana quieres trabajar con otro, te lo llevas sin problema.",
      },
    ],
    noIncluye: [
      "Dominio y hosting (te ayudamos a elegirlos y configurarlos)",
      "Mantenimientos adicionales, después de usar los incluidos en tu plan",
      "Software, página web y tienda online los tres juntos: eso va en un contrato aparte",
    ],
    planes: [
      {
        name: "Software a Medida",
        demo: "software",
        price: 4999000,
        billing: "unico",
        paraQuien: "Solo el software para tu empresa.",
        incluye: [
          "Reunión inicial para entender tus procesos",
          "Diseño de la solución a la medida de tu empresa",
          "Desarrollo y pruebas antes de entregarlo",
          "Explicación de cómo usarlo y video corto grabado",
          "Google Analytics configurado",
          "Base de datos siempre activa",
          "Aviso automático si tu sistema se cae",
          "SEO técnico y seguridad básica",
          "2 mantenimientos incluidos (valor de $258.000)",
        ],
      },
      {
        name: "CST Pro",
        demo: "completo",
        price: 7879000,
        billing: "unico",
        paraQuien:
          "Software a medida más una Web Profesional, o software a medida más una Tienda Online. Tú eliges.",
        destacado: true,
        incluye: [
          "Todo lo del plan Software a Medida",
          "Todo lo de Web Profesional o de Tienda Online, según elijas",
          "Seguimiento en todo el proyecto: Analytics, Search Console, base de datos activa y aviso si se cae",
          "Solo en CST Pro: te ayudamos a mejorar tu perfil de Google (Maps y búsquedas) y te dejamos un enlace y un código QR para que te dejen reseñas",
          "3 mantenimientos incluidos (valor de $387.000)",
        ],
      },
    ],
    extras: [
      { label: "Mantenimiento adicional", value: "$129.000 cada uno" },
      { label: "Software + web + tienda juntos", value: "contrato aparte" },
    ],
    nota: "Con CST Pro ahorras frente a comprar por separado: software más Web Profesional costarían $8.988.000 (ahorras $1.109.000), y software más Tienda Online, $9.878.000 (ahorras $1.999.000).",
    faq: [
      {
        q: "¿Cuánto cuesta un software a medida?",
        a: "Aquí, $4.999.000 el plan Software a Medida, pago único y con dos mantenimientos incluidos. Si además necesitas una página web o una tienda online, CST Pro cuesta $7.879.000 y te ahorra $1.109.000 o $1.999.000 frente a comprarlos por separado. Ningún precio incluye dominio ni hosting.",
      },
      {
        q: "¿Qué es CST Pro?",
        a: "Nuestro plan más completo: software a medida junto con una Web Profesional o una Tienda Online, tú eliges. Trae herramientas de seguimiento en todo el proyecto y tres mantenimientos incluidos. Y solo en este plan te ayudamos a mejorar el perfil de tu negocio en Google (el que sale en Google Maps y en las búsquedas) y te dejamos un enlace y un código QR para que tus clientes te dejen reseñas.",
      },
      {
        q: "¿Y si necesito software, página web y tienda online juntos?",
        a: "Lo hablamos y hacemos un contrato aparte, a la medida de tu proyecto.",
      },
      {
        q: "¿El software queda a mi nombre?",
        a: "Sí, tu proyecto es tuyo. Al entregarlo te damos acceso al repositorio, que es el lugar en internet donde queda guardado todo el código. Si algún día prefieres trabajar con otra persona o empresa, te lo llevas sin problema.",
      },
      {
        q: "¿Para qué sirve que la base de datos esté siempre activa?",
        a: "Algunos servicios pausan la base de datos cuando pasa un tiempo sin uso, y el sistema deja de responder. Dejamos una tarea automática que la mantiene despierta, y además una alerta que nos avisa si el sistema se cae.",
      },
    ],
    meta: {
      title: "Software a medida desde $4.999.000 en Colombia",
      description:
        "Software 100% personalizado para tu empresa por $4.999.000, o CST Pro con página web o tienda online por $7.879.000. Pago único, con mantenimientos incluidos.",
    },
  },

  // ──────────────────────────────────────────────────────── RENOVACIÓN WEB ──
  // El slug sigue siendo "rediseno": cambiarlo rompería los enlaces que
  // Google ya tiene. Solo cambia el nombre que se muestra.
  {
    slug: "rediseno",
    nav: "Renovación",
    card: "Renovación web",
    cardLine: "Ya tienes página. Está vieja.",
    h1: "Renovación de páginas que ya existen",
    resumen:
      "CST renueva páginas web existentes por entre $1.590.000 y $2.590.000, según el tamaño del sitio, conservando el posicionamiento en Google que ya tiene.",
    intro: [
      "Tu página funciona, pero se ve desactualizada, no anda bien en el celular o no te trae clientes. No hace falta botarla.",
      "Renovamos el diseño y la estructura de lo que ya tienes sin perder lo que ya ganaste en Google. Ese es el punto: un sitio nuevo arranca de cero en buscadores, una renovación bien hecha no.",
    ],
    siEsParaTi: [
      "Tu página tiene más de tres años y se nota.",
      "En el celular se descuadra, o toca hacer zoom para leerla.",
      "Tarda demasiado en cargar y sospechas que pierdes gente ahí.",
      "Ya apareces en Google y no quieres arriesgar eso.",
    ],
    otraCosa: [
      {
        texto: "Todavía no tienes página. Eso es empezar de cero, no renovar.",
        ir: { href: "/servicios/paginas-web", label: "Mira Páginas web" },
      },
      {
        texto: "Tu sitio es una tienda con cientos de productos.",
        ir: { href: "/servicios/tiendas-online", label: "Mira Tiendas online" },
      },
      {
        texto:
          "Solo quieres cambiar el logo y los colores. Para eso te sale más a cuenta tu diseñador de siempre.",
      },
    ],
    incluyeSiempre: [
      {
        title: "No pierdes tu Google",
        detail:
          "Revisamos qué páginas tuyas están posicionadas y las conservamos con la misma dirección. Si alguna tiene que cambiar, se redirige. Nadie llega a un error 404.",
      },
      {
        title: "Diseño nuevo de verdad",
        detail:
          "No es cambiar los colores del tema. Es rehacer la estructura de cada página pensando en qué quieres que haga el visitante.",
      },
      {
        title: "Se arregla el celular",
        detail:
          "Rehecho pensando primero en el celular, que suele ser exactamente lo que está roto.",
      },
      {
        title: "Se pone rápido",
        detail:
          "Imágenes comprimidas y servidas al tamaño correcto, y fuera todo lo que carga sin que nadie lo mire.",
      },
      {
        title: "Antes y después medido",
        detail:
          "Te mostramos la velocidad y la nota de la página antes y después. Con números, no con opiniones.",
      },
      {
        title: "Nada se pierde en el camino",
        detail:
          "Antes de tocar nada guardamos una copia completa de tu sitio actual. Si algo del diseño nuevo no te convence, hay a dónde volver.",
      },
    ],
    noIncluye: [
      "Dominio y hosting (te ayudamos a elegirlos y configurarlos)",
      "Mantenimientos adicionales, después de usar el incluido",
      "Escribir el contenido de nuevo (se reordena y se ajusta el que ya tienes)",
      "Fotos nuevas",
      "Migrar de plataforma si tu sitio está en algo muy cerrado (se revisa primero)",
      "Recuperar posiciones que ya habías perdido antes de llamarnos",
    ],
    planes: [
      {
        name: "Renovación Web",
        demo: "renovacion",
        price: 1590000,
        hasta: 2590000,
        billing: "unico",
        paraQuien:
          "Tu página ya existe, pero se ve desactualizada, no funciona bien en celular o no te trae clientes.",
        incluye: [
          "Revisión de tu página actual",
          "Rediseño adaptado a celular",
          "SEO técnico y seguridad básica",
          "1 mantenimiento incluido (valor de $129.000)",
        ],
      },
    ],
    extras: [
      { label: "Mantenimiento adicional", value: "$129.000 cada uno" },
      { label: "Migrar de plataforma", value: "se cotiza" },
    ],
    nota: "El precio depende de la página: su tamaño, cuántas secciones tiene y cuánto hay que cambiar. Revisamos tu sitio y te damos el valor exacto antes de empezar.",
    faq: [
      {
        q: "¿Voy a perder mi posición en Google?",
        a: "No, si se hace bien. Cada página conserva su misma dirección, y la que tenga que cambiar se redirige a la nueva. Google entiende una redirección bien hecha y traslada el posicionamiento. Lo que sí pasa es que la primera semana los números se mueven un poco mientras Google vuelve a rastrear todo: es normal y se acomoda.",
      },
      {
        q: "¿Cuánto cuesta renovar una página web?",
        a: "Entre $1.590.000 y $2.590.000, según el tamaño de la página, cuántas secciones tiene y cuánto hay que cambiar. Revisamos tu sitio y te damos el valor exacto antes de empezar. Casi siempre sale más barato que hacerla de nuevo, porque el contenido y el posicionamiento ya están.",
      },
      {
        q: "Mi página está en WordPress. ¿Toca cambiarla?",
        a: "No necesariamente. Si WordPress te sirve y sabes usarlo, se renueva ahí. Si lo que te tiene lento es una montaña de plugins, te proponemos pasarlo a un sitio estático y te explicamos qué ganas y qué pierdes. Tú decides.",
      },
      {
        q: "¿Cómo sé si necesito renovarla?",
        a: "Ábrela en tu celular ahora mismo. Si tienes que hacer zoom para leer, si algo se sale del margen, o si tarda más de tres segundos en aparecer, ya tienes la respuesta. Igual mándanosla y te decimos qué le vemos, sin costo.",
      },
    ],
    meta: {
      title: "Renovación de páginas web desde $1.590.000",
      description:
        "Renovamos tu página sin perder lo que ya tienes en Google. Entre $1.590.000 y $2.590.000 según el sitio. Se arregla el celular, la velocidad y el diseño.",
    },
  },

  // ─────────────────────────────────────────────────────── MANTENIMIENTO ──
  {
    slug: "mantenimiento",
    nav: "Mantenimiento",
    card: "Mantenimiento",
    cardLine: "Cambios puntuales, solo cuando los pidas.",
    h1: "Mantenimiento, solo cuando lo pidas",
    resumen:
      "En CST cada mantenimiento, un cambio o mejora puntual en tu sitio, cuesta $129.000 y se pide solo cuando lo necesitas, sin mensualidad.",
    intro: [
      "Un mantenimiento es un cambio o mejora puntual en tu sitio: cambiar o agregar una sección, o agregar productos a tu tienda online.",
      "No es una mensualidad. Cuando lo necesites, nos escribes y lo hacemos. Todos los planes traen mantenimientos incluidos; cuando los uses, cada uno adicional cuesta $129.000.",
    ],
    siEsParaTi: [
      "Tu página o tu tienda necesita un cambio puntual: una sección nueva, otra foto, productos nuevos.",
      "No quieres pagar una mensualidad por cambios que haces de vez en cuando.",
      "Ya usaste los mantenimientos que traía tu plan.",
    ],
    otraCosa: [
      {
        texto:
          "Prefieres hacer tú mismo los cambios. Algunos clientes prefieren un panel para actualizar su página; eso se define según lo que necesite cada negocio.",
      },
      {
        texto:
          "Lo que quieres es remodelar toda la página. Eso es un trabajo grande y se cotiza aparte.",
        ir: { href: "/servicios/rediseno", label: "Mira Renovación web" },
      },
    ],
    incluyeSiempre: [
      {
        title: "Solo cuando lo pidas",
        detail:
          "No es una mensualidad. Si un mes no necesitas nada, no pagas nada.",
      },
      {
        title: "Un cambio puntual",
        detail:
          "Cambiar o agregar una sección de tu página, o agregar productos a tu tienda online.",
      },
      {
        title: "Nos escribes y lo hacemos",
        detail:
          "Cuando lo necesites, nos escribes y lo hacemos. Sin tiquetes ni formularios.",
      },
      {
        title: "Un precio fijo",
        detail:
          "$129.000 por cada mantenimiento. Sabes cuánto cuesta antes de pedirlo.",
      },
      {
        title: "Tu plan ya trae algunos",
        detail:
          "Uno en Web Esencial, Web Profesional y Renovación Web; dos en Tienda Online y Software a Medida; tres en CST Pro.",
      },
      {
        title: "Sin amarres",
        detail:
          "Tu proyecto es tuyo: tienes acceso al repositorio. Si prefieres trabajar con otra persona o empresa, te lo llevas sin problema.",
      },
    ],
    noIncluye: [
      "Trabajos muy grandes, como remodelar toda la página (se cotizan aparte)",
      "Dominio y hosting (te ayudamos a elegirlos y configurarlos)",
    ],
    planes: [
      {
        name: "Mantenimiento",
        price: 129000,
        billing: "cada",
        paraQuien: "Un cambio o mejora puntual en tu sitio, cuando lo pidas.",
        incluye: [
          "Cambiar o agregar una sección de tu página",
          "Agregar productos a tu tienda online",
          "Sin mensualidad: pagas solo los que pides",
        ],
      },
    ],
    extras: [
      { label: "Trabajos muy grandes", value: "se cotizan aparte" },
      {
        label: "Panel para hacer tú mismo los cambios",
        value: "según tu negocio",
      },
    ],
    nota: "Los mantenimientos incluidos en tu plan no tienen costo. Cuando los uses todos, cada mantenimiento adicional vale $129.000.",
    faq: [
      {
        q: "¿Cuánto cuesta el mantenimiento de una página web?",
        a: "$129.000 cada mantenimiento, que es un cambio o mejora puntual en tu sitio. No es una mensualidad: pagas solo los que pides. Los trabajos muy grandes, como remodelar toda la página, se cotizan aparte.",
      },
      {
        q: "¿Tengo que pagar una mensualidad?",
        a: "No. Cuando necesites un cambio, nos escribes y lo hacemos. Si un mes no necesitas nada, no pagas nada.",
      },
      {
        q: "¿Cuántos mantenimientos trae mi plan?",
        a: "Uno en Web Esencial, Web Profesional y Renovación Web; dos en Tienda Online y Software a Medida; tres en CST Pro. Los incluidos no tienen costo.",
      },
      {
        q: "¿El mantenimiento incluye el hosting?",
        a: "No. Ningún precio incluye hosting ni dominio. Te ayudamos a elegirlos y configurarlos.",
      },
      {
        q: "¿Puedo hacer yo mismo los cambios?",
        a: "Sí, si lo prefieres. Algunos clientes prefieren tener un panel para actualizar su página. Eso se define según lo que necesite cada negocio.",
      },
    ],
    meta: {
      title: "Mantenimiento web por $129.000, sin mensualidad",
      description:
        "Cambios o mejoras puntuales en tu sitio por $129.000 cada uno, solo cuando los pidas. Sin mensualidad. Todos los planes traen mantenimientos incluidos.",
    },
  },
];
