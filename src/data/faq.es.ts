import type { Faq } from "./tipos";

/**
 * Las preguntas del home.
 *
 * No son las mismas que las de cada servicio. Estas están escritas contra lo
 * que la gente ESCRIBE EN GOOGLE antes de saber a quién contratar: "cuánto
 * cuesta una página web", "cuánto se demora", "necesito tienda o página".
 * Son búsquedas de alguien que ya quiere comprar pero todavía no sabe qué.
 *
 * Por eso cada pregunta está redactada como la escribiría un desconocido, no
 * como la diríamos nosotros, y cada respuesta empieza por el dato duro —el
 * precio, el plazo, el sí o el no— en la primera frase. Google cita la
 * primera frase; si arranca con rodeos, cita el rodeo.
 *
 * Van al FAQPage del home (ver faqJsonLd en src/lib/seo.ts), que es lo que
 * hace que salgan como desplegables en los resultados de búsqueda.
 */
export const faqHome: Faq[] = [
  {
    q: "¿Cuánto cuesta una página web en Colombia?",
    a: "Una Web Esencial, la página informativa básica, cuesta $1.890.000, y una Web Profesional completa, $3.989.000. Las dos son pago único, no mensualidad. Una tienda online cuesta $4.879.000 porque lleva catálogo, carrito y pedidos por WhatsApp o pasarela de pagos. Ningún precio incluye dominio ni hosting. Los precios están publicados en este sitio: no hace falta escribir para que te pasen una cotización.",
    ir: { href: "/servicios/paginas-web", label: "Ver qué incluye cada plan" },
  },
  {
    q: "¿Necesito una página web o una tienda online?",
    a: "Si quieres que te encuentren y te escriban, es una página web. Si quieres que te compren sin hablar contigo —de noche, un domingo, sin preguntarte el precio—, es una tienda online. La diferencia no es el diseño sino la venta: la tienda lleva catálogo, carrito y pedidos, y por eso cuesta más.",
    ir: { href: "/servicios/tiendas-online", label: "Ver tiendas online" },
  },
  {
    q: "¿Hacen software a medida?",
    a: "Sí. Un software 100% personalizado, hecho para la forma en que trabaja tu empresa, cuesta $4.999.000. Y CST Pro lo junta con una página web profesional o una tienda online por $7.879.000, más barato que comprarlos por separado.",
    ir: { href: "/servicios/software-a-medida", label: "Ver software a medida" },
  },
  {
    q: "¿Mi página va a salir en Google?",
    a: "Sale, pero no de un día para otro. Entregamos el sitio con todo lo técnico que Google pide —velocidad, versión para celular, títulos y descripciones propios de cada página, datos estructurados y mapa del sitio— que es lo que sí depende de nosotros. Salir de primeras en una búsqueda muy peleada depende además del tiempo y de que otros sitios te enlacen. Desconfía de quien te lo prometa.",
  },
  {
    q: "¿Qué necesito tener listo para empezar?",
    a: "Con saber qué vendes y a quién, ya podemos hablar. Para construir necesitamos los textos, las fotos y el logo si ya tienes uno. Si no tienes textos, los escribimos nosotros a partir de una llamada; si no tienes fotos, te decimos cuáles hacen falta antes de que gastes en un fotógrafo.",
  },
  {
    q: "¿Cuánto se demora mi página?",
    a: "El tiempo de entrega lo acordamos contigo en la reunión, según tu proyecto. No publicamos un plazo fijo porque depende de qué tan grande sea lo que necesitas y de cuándo tengamos tus textos y fotos; preferimos darte una fecha real.",
  },
  {
    q: "¿Puedo cambiar cosas yo mismo después?",
    a: "Si lo prefieres, te dejamos un panel para actualizar tu página; eso se define según lo que necesite tu negocio. Si no, nos lo pides: cada cambio puntual es un mantenimiento de $129.000, sin mensualidad, y todos los planes traen al menos uno incluido.",
    ir: { href: "/servicios/mantenimiento", label: "Ver mantenimiento" },
  },
  {
    q: "Ya tengo página pero está vieja, ¿la boto y hago una nueva?",
    a: "No hace falta, y casi siempre es mala idea. Un sitio nuevo arranca de cero en buscadores y pierde lo que el viejo ya tenía ganado. Una renovación conserva ese historial y arregla lo que estorba: la velocidad, el celular y el diseño. Cuesta entre $1.590.000 y $2.590.000, según la página.",
    ir: { href: "/servicios/rediseno", label: "Ver renovación web" },
  },
  {
    q: "¿Trabajan con negocios fuera de Colombia?",
    a: "Sí. Trabajamos con negocios de toda Latinoamérica y de Estados Unidos. Facturamos en pesos o en dólares —puedes ver los precios en las dos monedas en este mismo sitio— y atendemos de 8 a 6 hora de Bogotá, que es 8 a 6 en la costa este de Estados Unidos y 5 a 3 en la costa oeste.",
  },
  {
    q: "¿Cómo se paga?",
    a: "Una cuota inicial del 20% para arrancar, y cómo pagas el resto lo acordamos contigo en la reunión, según tu proyecto. No cobramos mensualidad: el proyecto es tuyo, y los mantenimientos se pagan solo cuando los pides.",
  },
];
