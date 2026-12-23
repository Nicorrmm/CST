import type { Idioma } from "@/i18n/idiomas";

/**
 * Datos del negocio.
 *
 * Aquí va solo lo que NO se traduce: el número de WhatsApp, el correo, la
 * ciudad, la moneda. Lo que sí se traduce vive en /src/i18n/textos.ts y en
 * /src/data/*.es.ts y *.en.ts.
 *
 * EL NOMBRE ─────────────────────────────────────────────────────────────────
 * "CST – Centro de Soluciones Tecnológicas", desde el 20 de octubre de
 * 2026. Sale de `name` y
 * desde aquí se propaga a todo el sitio en los dos idiomas: títulos, datos
 * estructurados, imágenes de compartir y pie de página. El brief de la marca
 * está en brief-cst.md.
 *
 * El logotipo NO sale de aquí: el símbolo y cómo se escribe la sigla viven en
 * src/components/Logo.tsx, porque es dibujo y no dato.
 *
 * LA DIRECCIÓN DEL SITIO vive en un solo lugar: URL_SITIO, aquí abajo. De
 * ella salen el canonical, la imagen para compartir, los datos estructurados,
 * los enlaces entre /es y /en, el sitemap y el robots.txt.
 *
 * Desde el 19-dic-2026 es https://somoscst.com, el dominio propio de CST
 * (comprado en Cloudflare y conectado al proyecto "cst" de Vercel; `www`
 * redirige al apex con 308). Antes fue somoscst.vercel.app (temporal, ese mismo
 * día) y estudionovaweb.com (no se va a renovar). Para cambiarla otra vez:
 * cambiar el valor por defecto de abajo (una línea), o poner
 * NEXT_PUBLIC_SITE_URL en Vercel. Ver la skill cst-migracion-dominio.
 * ─────────────────────────────────────────────────────────────────────────
 */
/**
 * ¿Puede Google registrar este sitio?
 *
 * En `true` desde el 20 de septiembre de 2026: el dominio propio responde,
 * el certificado es válido y el DNS ya propagó, así que los buscadores
 * tienen a dónde entrar.
 *
 * Desde aquí se alimentan el <meta robots> de todas las páginas y el
 * archivo robots.txt. Ponerlo en `false` vuelve a cerrar la puerta, que es
 * lo que hay que hacer si algún día se cambia de dirección otra vez.
 */
export const INDEXAR = true;

/**
 * El contador de visitas (Google Analytics).
 *
 * Este código NO es secreto: viaja en el HTML de todas las páginas y
 * cualquiera puede verlo con clic derecho. Por eso vive aquí y no en una
 * variable de entorno, igual que el resto de los datos del negocio.
 *
 * Solo se carga en producción. En desarrollo estorba: cada recarga mientras
 * programas contaría como una visita real y ensuciaría los reportes.
 *
 * Dejarlo en cadena vacía apaga la medición sin tener que tocar el layout.
 */
export const ANALYTICS_ID = "G-9KZ2BE5W9J";

/**
 * La agenda para la cita del demo (página de citas de Google Calendar).
 *
 * Cuando alguien termina el formulario del demo, la pantalla de "Listo" le
 * muestra esta agenda para que elija día y hora ahí mismo. La cita cae sola
 * en el Google Calendar de la cuenta que creó la página de citas, y Google
 * le manda la confirmación por correo a la persona.
 *
 * NO es secreta: es una página pública de Google, la puede abrir cualquiera.
 * Por eso vive aquí, como el WhatsApp.
 *
 * Se pega el enlace de la página de citas tal cual lo da Google, sea el largo
 * (https://calendar.google.com/calendar/appointments/schedules/…) o el corto
 * (https://calendar.app.google/…). Cómo crearla: docs/FORMULARIOS.md, paso 7.
 *
 * Vacía, la pantalla de "Listo" no muestra la agenda y todo sigue como antes:
 * la cita se cuadra por WhatsApp. Ver PENDIENTES.md.
 */
export const AGENDA_URL: string = "https://calendar.app.google/awMHdjKdT56SCoHH9";

/**
 * Revisa AGENDA_URL y dice cómo mostrarla.
 * - El enlace largo de Google se puede incrustar en la página: se le pone
 *   ?gv=true, que es la versión para insertar en sitios web.
 * - El corto solo sirve como botón que abre la agenda en otra pestaña.
 * - Cualquier otra cosa se ignora, para no meter en la página algo que no
 *   sea de Google por un error al pegar.
 */
export function agenda(): { abrir: string; incrustar: string | null } | null {
  let u: URL;
  try {
    u = new URL(AGENDA_URL.trim());
  } catch {
    return null;
  }
  if (u.protocol !== "https:") return null;
  if (u.hostname === "calendar.app.google") {
    return { abrir: u.toString(), incrustar: null };
  }
  if (
    u.hostname === "calendar.google.com" &&
    u.pathname.startsWith("/calendar/appointments/")
  ) {
    const abrir = u.toString();
    u.searchParams.set("gv", "true");
    return { abrir, incrustar: u.toString() };
  }
  return null;
}

/** Sin barra al final. NEXT_PUBLIC_SITE_URL, si existe en Vercel, manda. */
const URL_SITIO = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://somoscst.com"
).replace(/\/+$/, "");

export const site = {
  name: "CST",
  legalName: "CST – Centro de Soluciones Tecnológicas",
  url: URL_SITIO,
  domain: new URL(URL_SITIO).host,

  founder: {
    name: "Nicolás Ramos Murcia",
    role: "Desarrollador y fundador",
  },

  contact: {
    /** El de la empresa, no el personal: sale en el pie, en contacto y en
     *  los datos estructurados que lee Google. Vacío mientras CST no tenga
     *  correo propio: con "" el sitio esconde todo lo que lo muestra y el
     *  contacto queda solo por WhatsApp. Ver PENDIENTES.md. */
    email: "" as string,
    /** Formato internacional sin signos, para el enlace wa.me */
    whatsapp: "573123445330",
    whatsappDisplay: "+57 312 344 5330",
    phone: "+573123445330",
  },

  address: {
    city: "Bogotá",
    region: "Cundinamarca",
    country: "Colombia",
    countryCode: "CO",
  },

  serviceArea: [
    "Colombia",
    "México",
    "Chile",
    "Perú",
    "Ecuador",
    "Argentina",
    "United States",
  ],
  timezone: "America/Bogota",
  /** La moneda en la que se guardan todos los precios. El dólar se calcula. */
  currency: "COP",
  openingHours: "Mo-Fr 08:00-18:00",

  social: {
    github: "https://github.com/Nicorrmm",
  },
} as const;

/**
 * La frase autocontenida del negocio, por idioma.
 * Tiene que poder citarse entera y seguir siendo cierta: es lo que copian
 * Google y los buscadores con IA.
 */
export const claim: Record<Idioma, string> = {
  es: "CST – Centro de Soluciones Tecnológicas es un estudio de desarrollo web en Bogotá, Colombia, que hace páginas web, tiendas online, software a medida y renovaciones de páginas para negocios de Colombia, Latinoamérica y Estados Unidos, con precios publicados: proyectos desde $1.590.000 COP.",
  en: "CST – Centro de Soluciones Tecnológicas is a web development studio in Bogotá, Colombia, building websites, online stores, custom software and website refreshes for businesses in Colombia, Latin America and the United States, with published prices: projects from COP $1,590,000.",
};

/**
 * La descripción corta, para la etiqueta description del inicio.
 *
 * El claim de arriba es largo a propósito (es lo que citan Google y los
 * buscadores con IA en los datos estructurados), pero en la lista de
 * resultados Google corta la descripción cerca de los 155 caracteres. Esta
 * cabe entera, con lo que más pesa: qué hacemos, dónde, el precio y el demo.
 */
export const descripcionCorta: Record<Idioma, string> = {
  es: "Páginas web, tiendas online y software a medida desde Bogotá. Precios publicados desde $1.590.000 COP y demo gratis de tu proyecto antes de pagar.",
  en: "Websites, online stores and custom software from Bogotá, Colombia. Published prices from COP $1,590,000 and a free demo before you pay.",
};

/** Condiciones comerciales. Se muestran tal cual, sin letra chica. */
export const condiciones: Record<
  Idioma,
  readonly { label: string; value: string; detail: string }[]
> = {
  es: [
    {
      label: "Para arrancar",
      value: "20%",
      detail:
        "Esa es la cuota inicial. Cómo pagas el resto lo acordamos contigo en la reunión, según tu proyecto.",
    },
    {
      label: "Cambios incluidos",
      value: "2 rondas",
      detail: "Dos rondas de ajustes sobre el diseño, antes de programar.",
    },
    {
      label: "Puedes pagar en",
      value: "COP o USD",
      detail:
        "Los precios están en pesos colombianos y el equivalente en dólares se calcula a la tasa del día. Eliges en qué moneda facturamos.",
    },
    {
      label: "Tu proyecto",
      value: "Es tuyo",
      detail:
        "Al entregarlo te damos acceso al repositorio, donde queda todo el código. Si prefieres trabajar con otra persona o empresa, te lo llevas sin problema.",
    },
  ],
  en: [
    {
      label: "To start",
      value: "20%",
      detail:
        "That's the down payment. We agree with you on how to pay the rest in our first meeting, based on your project.",
    },
    {
      label: "Changes included",
      value: "2 rounds",
      detail: "Two rounds of adjustments to the design, before we build.",
    },
    {
      label: "You can pay in",
      value: "COP or USD",
      detail:
        "Prices are held in Colombian pesos and the dollar equivalent is calculated at the day's rate. You choose which currency we invoice in.",
    },
    {
      label: "Your project",
      value: "It's yours",
      detail:
        "On delivery you get access to the repository, where all the code lives. If you'd rather work with someone else, you take it with you, no questions asked.",
    },
  ],
};

/** Arma el enlace de WhatsApp con el mensaje ya escrito. */
export const whatsapp = (mensaje: string) =>
  `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(mensaje)}`;
