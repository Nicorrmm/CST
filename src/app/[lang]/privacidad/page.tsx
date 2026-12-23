import { site, whatsapp } from "@/data/site";
import { meta, migasJsonLd } from "@/lib/seo";
import { esIdioma, paramsDeIdioma, type Idioma } from "@/i18n/idiomas";
import { textos } from "@/i18n/textos";
import { textosFormulario } from "@/i18n/formulario";
import Migas from "@/components/Migas";
import JsonLd from "@/components/JsonLd";

export const generateStaticParams = paramsDeIdioma;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang: bruto } = await params;
  const lang: Idioma = esIdioma(bruto) ? bruto : "es";
  return meta({
    lang,
    title: textosFormulario(lang).privacidadTitulo,
    description:
      lang === "es"
        ? "Qué datos recoge CST en sus formularios, para qué los usa, dónde los guarda y cómo pedir que los corrijamos o borremos (Ley 1581 de 2012)."
        : "What data CST collects in its forms, what it's used for, where it's stored and how to ask us to correct or delete it (Colombian Law 1581 of 2012).",
    path: "/privacidad",
  });
}

/**
 * Política de tratamiento de datos personales (Ley 1581 de 2012 y Decreto
 * 1377 de 2013, hoy en el Decreto 1074 de 2015).
 *
 * [REVISAR CON ABOGADO] Es una primera versión escrita en lenguaje sencillo
 * a partir de lo que de verdad hace el sitio. Antes de mover el sitio a
 * indexar, que la revise un abogado. Ver PENDIENTES.md.
 *
 * Los plazos de respuesta (10 y 15 días hábiles) son los de los artículos
 * 14 y 15 de la Ley 1581.
 */

type Bloque = { titulo: string; parrafos: string[]; lista?: string[] };

const contenido = (correo: string): Record<Idioma, { bajada: string; vigencia: string; bloques: Bloque[] }> => ({
  es: {
    bajada:
      "Aquí te contamos, sin letra pequeña, qué hacemos con los datos que nos das en los formularios de esta página.",
    vigencia: "Vigente desde diciembre de 2026.",
    bloques: [
      {
        titulo: "Quién es el responsable",
        parrafos: [
          `${site.legalName}, de ${site.founder.name}, en ${site.address.city}, ${site.address.country}. Nos escribes por WhatsApp al ${site.contact.whatsappDisplay}${correo ? ` o al correo ${correo}` : ""}.`,
        ],
      },
      {
        titulo: "Qué datos pedimos",
        parrafos: [
          "Los que escribes en nuestros formularios: tu nombre, el de tu negocio, tu WhatsApp y tu correo, y lo que nos cuentas de tu negocio y de tu proyecto (estilo, colores, qué necesitas, cómo funciona tu negocio).",
          "Nunca te pedimos contraseñas, números de cédula, de tarjeta ni de cuentas bancarias en los formularios. Si alguna vez hace falta un acceso, se entrega aparte y de forma segura.",
        ],
      },
      {
        titulo: "Para qué los usamos",
        parrafos: ["Solo para esto:"],
        lista: [
          "Preparar tu demo gratis, tu cotización y tu proyecto.",
          "Contactarte por WhatsApp o correo sobre ese proyecto.",
          "Cumplir lo que dice el contrato, si lo firmamos.",
        ],
      },
      {
        titulo: "Lo que no hacemos",
        parrafos: [
          "No vendemos ni regalamos tus datos. No te metemos en listas de publicidad. No los usamos para nada distinto a tu proyecto sin preguntarte antes.",
        ],
      },
      {
        titulo: "Dónde se guardan",
        parrafos: [
          "Tus respuestas se guardan en una hoja de cálculo de Google, en la cuenta de CST, que solo ve nuestro equipo. Google la guarda con sus propias medidas de seguridad.",
          "El formulario pasa por nuestra página (alojada en Vercel) y usa una verificación de Cloudflare para frenar robots. Ninguno de ellos usa tus respuestas para nada más.",
          "Mientras llenas el formulario, lo que escribes se guarda solo en tu navegador, por si se cierra la página. Se borra cuando lo envías.",
          "Cuando envías un formulario, también nos llega una copia de tus respuestas por correo, a la cuenta de Gmail de CST, para poder responderte rápido. Esa copia la cuidamos igual que la hoja.",
          "Google, Vercel y Cloudflare tienen sus servidores fuera de Colombia (por ejemplo, en Estados Unidos), así que tus datos pueden guardarse o pasar por otros países. Ellos solo los guardan o los transportan por encargo nuestro, no los usan para lo suyo. Al marcar la casilla del formulario autorizas ese envío.",
        ],
      },
      {
        titulo: "Cuánto tiempo",
        parrafos: [
          "Mientras dure tu proyecto con nosotros y lo que haga falta para darte soporte después. Si no seguimos con el proyecto, o si nos lo pides, los borramos.",
        ],
      },
      {
        titulo: "Tus derechos",
        parrafos: ["La ley te da derecho a:"],
        lista: [
          "Saber qué datos tuyos tenemos.",
          "Corregirlos o actualizarlos.",
          "Pedir que los borremos o retirar tu permiso, cuando no haya un deber legal o de contrato que nos obligue a guardarlos.",
          "Pedir prueba de que nos diste permiso.",
          "Quejarte ante la Superintendencia de Industria y Comercio si no te respondemos bien.",
        ],
      },
      {
        titulo: "Cómo pedirlo",
        parrafos: [
          `Escríbenos por WhatsApp al ${site.contact.whatsappDisplay}${correo ? ` o al correo ${correo}` : ""}, con tu nombre y lo que necesitas. Si es una consulta, te respondemos en máximo 10 días hábiles; si es un reclamo (corregir, borrar, retirar el permiso), en máximo 15 días hábiles.`,
        ],
      },
      {
        titulo: "Menores de edad",
        parrafos: [
          "Nuestros formularios son para dueños y encargados de negocios. No pedimos datos de menores de edad.",
        ],
      },
    ],
  },
  en: {
    bajada:
      "Here's what we do with the data you give us in this site's forms, with no fine print.",
    vigencia: "In effect since December 2026.",
    bloques: [
      {
        titulo: "Who is responsible",
        parrafos: [
          `${site.legalName}, owned by ${site.founder.name}, in ${site.address.city}, ${site.address.country}. You can reach us on WhatsApp at ${site.contact.whatsappDisplay}${correo ? ` or by email at ${correo}` : ""}.`,
        ],
      },
      {
        titulo: "What data we ask for",
        parrafos: [
          "What you type in our forms: your name, your business's name, your WhatsApp and email, and what you tell us about your business and project (style, colors, what you need, how your business works).",
          "We never ask for passwords, ID numbers, card or bank account numbers in the forms. If access to something is ever needed, it's handed over separately and securely.",
        ],
      },
      {
        titulo: "What we use it for",
        parrafos: ["Only for this:"],
        lista: [
          "Preparing your free demo, your quote and your project.",
          "Contacting you on WhatsApp or by email about that project.",
          "Doing what the contract says, if we sign one.",
        ],
      },
      {
        titulo: "What we don't do",
        parrafos: [
          "We don't sell or give away your data. We don't add you to marketing lists. We don't use it for anything other than your project without asking you first.",
        ],
      },
      {
        titulo: "Where it's stored",
        parrafos: [
          "Your answers are saved in a Google spreadsheet in CST's account, which only our team can see. Google protects it with its own security measures.",
          "The form goes through our website (hosted on Vercel) and uses a Cloudflare check to stop bots. None of them use your answers for anything else.",
          "While you fill in the form, what you type is saved only in your browser, in case the page closes. It's deleted once you send it.",
          "When you send a form, we also get a copy of your answers by email, in CST's Gmail account, so we can reply quickly. We look after that copy just like the spreadsheet.",
          "Google, Vercel and Cloudflare have their servers outside Colombia (for example, in the United States), so your data may be stored in or pass through other countries. They only store or carry it on our behalf and don't use it for their own purposes. By ticking the box on the form you authorize this.",
        ],
      },
      {
        titulo: "How long",
        parrafos: [
          "As long as your project with us lasts and as long as needed to support you afterwards. If we don't go ahead with the project, or if you ask us to, we delete it.",
        ],
      },
      {
        titulo: "Your rights",
        parrafos: ["Colombian law gives you the right to:"],
        lista: [
          "Know what data of yours we have.",
          "Correct or update it.",
          "Ask us to delete it or withdraw your consent, unless a legal or contractual duty requires us to keep it.",
          "Ask for proof that you gave us consent.",
          "Complain to Colombia's Superintendence of Industry and Commerce if we don't answer properly.",
        ],
      },
      {
        titulo: "How to ask",
        parrafos: [
          `Message us on WhatsApp at ${site.contact.whatsappDisplay}${correo ? ` or email ${correo}` : ""} with your name and what you need. We answer questions within 10 business days and claims (correct, delete, withdraw consent) within 15 business days.`,
        ],
      },
      {
        titulo: "Minors",
        parrafos: [
          "Our forms are for business owners and managers. We don't ask for data about minors.",
        ],
      },
    ],
  },
});

export default async function Page({ params }: Props) {
  const { lang: bruto } = await params;
  const lang: Idioma = esIdioma(bruto) ? bruto : "es";
  const t = textos(lang);
  const titulo = textosFormulario(lang).privacidadTitulo;
  const c = contenido(site.contact.email)[lang];

  const migas = [
    { name: t.inicio, path: `/${lang}` },
    { name: titulo, path: `/${lang}/privacidad` },
  ];

  return (
    <>
      <JsonLd data={migasJsonLd(migas)} />
      <Migas items={migas} etiqueta={t.ruta} />

      <article className="contenedor pt-10 pb-20 md:pt-14 md:pb-28">
        <div className="max-w-3xl">
          <h1 className="text-[clamp(1.75rem,5vw,3rem)]">{titulo}</h1>
          <p className="mt-6 text-lg leading-relaxed text-gris">{c.bajada}</p>
          <p className="mt-2 text-sm text-gris">{c.vigencia}</p>

          <div className="mt-12 space-y-10">
            {c.bloques.map((b) => (
              <section key={b.titulo}>
                <h2 className="text-xl font-semibold tracking-tight text-tinta">{b.titulo}</h2>
                {b.parrafos.map((p) => (
                  <p key={p} className="mt-3 leading-relaxed text-gris">
                    {p}
                  </p>
                ))}
                {b.lista && (
                  <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-gris">
                    {b.lista.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <a
            href={whatsapp(
              lang === "es"
                ? "Hola CST, quiero hacer una consulta sobre mis datos personales."
                : "Hi CST, I have a question about my personal data.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="barrido mt-12 inline-flex items-center justify-center rounded-full border border-acento px-7 py-3.5 text-[0.9375rem] font-semibold text-acento transition-colors duration-300 [--color-barrido:var(--color-acento)] hover:text-blanco"
          >
            {lang === "es" ? "Escribir sobre mis datos" : "Ask about my data"}
          </a>
        </div>
      </article>
    </>
  );
}
