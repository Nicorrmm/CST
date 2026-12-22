import type { Idioma } from "./idiomas";
import type { MotivoError } from "@/data/formularios/reglas";
import type { TipoDemo } from "@/data/tipos";

/**
 * Los textos del motor de formularios y de la página del demo gratis.
 * Mismo truco que textos.ts: el tipo sale del español, así que si al inglés
 * le falta una clave, no compila.
 */

const es = {
  /* ── Botones de los planes ───────────────────────────────────────── */
  quieroMiDemo: "Quiero mi demo gratis",
  oPreguntaPorWhatsapp: "O pregunta por WhatsApp",

  /* ── Motor del formulario ────────────────────────────────────────── */
  paso: (n: number, total: number) => `Paso ${n} de ${total}`,
  minutos: (m: number) => `Toma unos ${m} minutos`,
  obligatorio: "obligatorio",
  siguiente: "Siguiente",
  atras: "Atrás",
  revisar: "Revisar y enviar",
  revisaTitulo: "Revisa y envía",
  revisaBajada: "Así quedaron tus respuestas. Si algo está mal, toca Editar.",
  editar: "Editar",
  sinRespuestas: "Sin respuestas en este paso.",
  enviar: "Enviar",
  enviando: "Enviando…",
  planElegido: "Plan que elegiste",
  cambiarlo: "Lo puedes cambiar en el paso 3.",
  guardadoLocal:
    "Lo que escribes se guarda solo en este navegador mientras llenas el formulario, por si se te cierra la página.",
  errores: {
    obligatorio: "Esta pregunta es obligatoria.",
    correo: "Revisa el correo: falta algo, como la @ o el punto.",
    tel: "Escribe solo números, espacios o el signo +.",
    fecha: "Elige una fecha.",
    largo: "Es muy largo. Resúmelo un poco.",
    opcion: "Elige una de las opciones.",
  } satisfies Record<MotivoError, string>,
  hayErrores: "Revisa las preguntas marcadas en rojo antes de seguir.",
  acepto: "Acepto que CST use estos datos para preparar mi proyecto y contactarme, como dice la",
  politica: "política de tratamiento de datos",
  aceptoResumen:
    "Tus datos solo se usan para tu proyecto, no se venden ni se comparten. Se guardan en servicios de Google que pueden estar fuera de Colombia. Puedes pedir verlos, corregirlos o borrarlos cuando quieras (Ley 1581 de 2012).",
  faltaAceptar: "Para enviar, marca la casilla de tratamiento de datos.",
  faltaVerificacion: "Espera a que termine la verificación de seguridad de arriba.",
  verificacion: "Verificación de seguridad",
  verificacionFallo: "La verificación de seguridad no cargó.",
  verificacionFalloBajada:
    "Suele pasar con los bloqueadores de anuncios. Desactívalo para esta página y recárgala, o mándanos tus respuestas por WhatsApp con el botón de abajo.",
  /* Después de enviar */
  queSigue: "Qué sigue",
  avisarPorWhatsapp: "Avisarnos por WhatsApp",
  agendaTitulo: "Agenda tu cita",
  agendaBajada:
    "Escoge el día y la hora que te sirvan. Google te manda la confirmación a tu correo.",
  agendaMarco: "Agenda de CST para la cita del demo",
  agendaAbrir: "Abrir la agenda en otra pestaña",
  agendaAbrirBoton: "Elegir día y hora",
  waEnviado: (formulario: string, negocio: string) =>
    `Hola, acabo de enviar el formulario "${formulario}" en la página de CST${negocio ? `, de ${negocio}` : ""}.`,
  /* Si falla */
  fallo: "No pudimos guardar tus respuestas en este momento.",
  falloBajada:
    "No se perdió nada: mándanoslas por WhatsApp con el botón de abajo, o vuelve a intentar en un rato.",
  enviarPorWhatsapp: "Enviar por WhatsApp",
  copiar: "Copiar mis respuestas",
  copiado: "Copiado",
  reintentar: "Volver a intentar",
  waResumen: (formulario: string) => `Hola CST, estas son mis respuestas del formulario "${formulario}":`,

  /* ── Página del demo ─────────────────────────────────────────────── */
  demoMetaTitulo: "Demo gratis de tu página web, tienda o software",
  demoMetaDescripcion:
    "Cuéntanos de tu negocio en 8 minutos y te armamos gratis una muestra de tu página web, tienda online o software. Agendas la cita al terminar. Sin compromiso.",
  demoAntetitulo: "Demo gratis",
  demoH1: "Mira cómo se vería tu proyecto antes de pagar un peso",
  demoBajada:
    "Nos cuentas de tu negocio, te preparamos una muestra con tu marca y la ves con nosotros en una cita. Si te gusta, seguimos. Si no, no pagas nada.",
  demoComo: "Así funciona, paso a paso",
  demoEmpieza: "Empieza aquí",
  demoSellos: ["Gratis", "Sin compromiso", "Unos 8 minutos", "Agendas la cita al terminar"],
  demoQueVeras: {
    pagina: "Así se vería tu página",
    renovacion: "Así se vería tu página renovada",
    tienda: "Así se vería tu tienda",
    software: "Así se vería tu software",
    completo: "Así se verían tu página y tu software",
  } satisfies Record<TipoDemo, string>,
  demoPasos: [
    {
      titulo: "Cuéntanos de tu negocio",
      texto:
        "Llenas el formulario de abajo: tu negocio, tu estilo y lo que necesitas. Toma unos 8 minutos y no hay precios.",
    },
    {
      titulo: "Te preparamos tu demo gratis",
      texto:
        "Con tu logo, tus colores y el estilo que elegiste armamos una muestra de cómo se vería. La cita para verla la agendas tú mismo al terminar el formulario.",
    },
    {
      titulo: "Lo ves y lo ajustamos juntos",
      texto: "En la cita, por videollamada o en persona, ves tu demo y nos dices qué cambiar.",
    },
    {
      titulo: "Te damos el precio por escrito",
      texto:
        "Con el plan, lo que incluye, el valor y la forma de pago. Los precios de cada plan ya están publicados en esta página.",
    },
    {
      titulo: "Brief, contrato y arrancamos",
      texto:
        "Te mandamos un formulario corto de tu proyecto, firmamos el contrato y pagas la cuota inicial del 20%. Desde ahí te mostramos avances.",
    },
    {
      titulo: "Tus datos y la entrega",
      texto:
        "Nos das lo que falta para terminar (sedes, horarios, quién maneja cada cuenta, nunca contraseñas) y te entregamos el proyecto con el código a tu nombre.",
    },
  ],
  cargando: "Cargando el formulario…",

  /* ── Páginas privadas (briefs y datos) ───────────────────────────── */
  tuProyecto: "Tu proyecto",
  privadaNota:
    "Este formulario es para clientes de CST que ya tuvieron su cita. Si llegaste aquí sin hablar con nosotros, empieza por el demo gratis.",
  irAlDemo: "Ir al demo gratis",

  /* ── Política de datos ───────────────────────────────────────────── */
  privacidadTitulo: "Política de tratamiento de datos",
};

const en: typeof es = {
  quieroMiDemo: "Get my free demo",
  oPreguntaPorWhatsapp: "Or ask on WhatsApp",

  paso: (n, total) => `Step ${n} of ${total}`,
  minutos: (m) => `Takes about ${m} minutes`,
  obligatorio: "required",
  siguiente: "Next",
  atras: "Back",
  revisar: "Review and send",
  revisaTitulo: "Review and send",
  revisaBajada: "Here are your answers. If something's wrong, tap Edit.",
  editar: "Edit",
  sinRespuestas: "No answers in this step.",
  enviar: "Send",
  enviando: "Sending…",
  planElegido: "Plan you picked",
  cambiarlo: "You can change it in step 3.",
  guardadoLocal:
    "What you type is only saved in this browser while you fill in the form, in case the page closes.",
  errores: {
    obligatorio: "This question is required.",
    correo: "Check the email: something's missing, like the @ or the dot.",
    tel: "Use only numbers, spaces or the + sign.",
    fecha: "Pick a date.",
    largo: "It's too long. Please shorten it a bit.",
    opcion: "Pick one of the options.",
  },
  hayErrores: "Check the questions marked in red before moving on.",
  acepto: "I agree that CST may use this data to prepare my project and contact me, as described in the",
  politica: "data processing policy",
  aceptoResumen:
    "Your data is only used for your project and is never sold or shared. It's stored on Google services that may be outside Colombia. You can ask to see, correct or delete it at any time (Colombian Law 1581 of 2012).",
  faltaAceptar: "To send, tick the data processing box.",
  faltaVerificacion: "Wait for the security check above to finish.",
  verificacion: "Security check",
  verificacionFallo: "The security check didn't load.",
  verificacionFalloBajada:
    "This usually happens with ad blockers. Turn yours off for this page and reload it, or send us your answers on WhatsApp with the button below.",
  queSigue: "What's next",
  avisarPorWhatsapp: "Let us know on WhatsApp",
  agendaTitulo: "Book your meeting",
  agendaBajada: "Pick the day and time that work for you. Google will email you the confirmation.",
  agendaMarco: "CST calendar for the demo meeting",
  agendaAbrir: "Open the calendar in a new tab",
  agendaAbrirBoton: "Pick a day and time",
  waEnviado: (formulario, negocio) =>
    `Hi, I just sent the "${formulario}" form on the CST website${negocio ? ` for ${negocio}` : ""}.`,
  fallo: "We couldn't save your answers right now.",
  falloBajada: "Nothing is lost: send them to us on WhatsApp with the button below, or try again in a while.",
  enviarPorWhatsapp: "Send on WhatsApp",
  copiar: "Copy my answers",
  copiado: "Copied",
  reintentar: "Try again",
  waResumen: (formulario) => `Hi CST, here are my answers to the "${formulario}" form:`,

  demoMetaTitulo: "Free demo of your website, store or software",
  demoMetaDescripcion:
    "Tell us about your business in 8 minutes and we'll build a free preview of your website, online store or software. Book the meeting when you finish.",
  demoAntetitulo: "Free demo",
  demoH1: "See how your project would look before you pay a cent",
  demoBajada:
    "You tell us about your business, we build a preview with your brand, and you see it with us in a meeting. If you like it, we keep going. If not, you pay nothing.",
  demoComo: "How it works, step by step",
  demoEmpieza: "Start here",
  demoSellos: ["Free", "No commitment", "About 8 minutes", "Book the meeting when you finish"],
  demoQueVeras: {
    pagina: "How your website would look",
    renovacion: "How your refreshed website would look",
    tienda: "How your store would look",
    software: "How your software would look",
    completo: "How your website and software would look",
  },
  demoPasos: [
    {
      titulo: "Tell us about your business",
      texto: "Fill in the form below: your business, your style and what you need. About 8 minutes, no prices.",
    },
    {
      titulo: "We build your free demo",
      texto:
        "With your logo, your colors and the style you picked, we build a preview. You book the meeting to see it yourself when you finish the form.",
    },
    {
      titulo: "You see it and we adjust it together",
      texto: "In the meeting, on a video call or in person, you see your demo and tell us what to change.",
    },
    {
      titulo: "We send the price in writing",
      texto: "With the plan, what's included, the cost and how to pay. Every plan's price is already on this site.",
    },
    {
      titulo: "Brief, contract and we start",
      texto:
        "We send a short form about your project, we sign the contract and you pay the 20% down payment. From there we show you progress.",
    },
    {
      titulo: "Your details and delivery",
      texto:
        "You give us what's left to finish (locations, hours, who manages each account, never passwords) and we deliver the project with the code in your name.",
    },
  ],
  cargando: "Loading the form…",

  tuProyecto: "Your project",
  privadaNota:
    "This form is for CST clients who already had their meeting. If you got here without talking to us, start with the free demo.",
  irAlDemo: "Go to the free demo",

  privacidadTitulo: "Data processing policy",
};

export type TextosFormulario = typeof es;

const TEXTOS: Record<Idioma, TextosFormulario> = { es, en };

export const textosFormulario = (lang: Idioma) => TEXTOS[lang];
