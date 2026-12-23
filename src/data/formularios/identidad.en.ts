import type { DefFormulario } from "./tipos";

/**
 * The identity form in English. Same questions, same order and same ids as
 * identidad.es.ts, so both languages land in the same Google Sheet tab.
 *
 * The options of "necesidad" keep the same ORDER as in Spanish: the plan
 * buttons pre-select it by position (see src/lib/demo.ts).
 */
export const identidadEn: DefFormulario = {
  id: "identidad",
  idioma: "en",
  hoja: "Identidad",
  titulo: "Tell us about your business",
  bajada:
    "We use your answers to build a free demo of how your project would look. No prices and no commitment here.",
  minutos: 8,
  enviado: {
    titulo: "Done, we have your answers",
    texto:
      "We'll start working on your demo. We'll message you on WhatsApp to tell you how it's going and to book the meeting where you see it.",
    textoConCita:
      "We'll start working on your demo. Pick below the day and time of the meeting where you see it with us.",
  },
  pasos: [
    {
      id: "negocio",
      titulo: "Your business",
      bajada: "The basics, so we get to know you.",
      campos: [
        { id: "negocio", etiqueta: "Business name", tipo: "texto", obligatorio: true },
        {
          id: "sector",
          etiqueta: "Industry",
          tipo: "una",
          opciones: [
            "Health and aesthetics",
            "Dentistry",
            "Veterinary",
            "Fashion and boutique",
            "Sports",
            "Beauty",
            "Vehicles",
            "Food",
            "Education",
            "Professional services",
            "Other",
          ],
        },
        { id: "ciudad", etiqueta: "City and country", tipo: "texto", ejemplo: "E.g. Miami, United States" },
        {
          id: "ofrece",
          etiqueta: "What do you sell or offer?",
          tipo: "parrafo",
          ayuda: "Say it the way you'd tell a new customer.",
        },
        {
          id: "antiguedad",
          etiqueta: "How long has the business been around?",
          tipo: "una",
          opciones: ["About to start", "Less than 1 year", "1 to 3 years", "More than 3 years"],
        },
        { id: "diferencia", etiqueta: "What sets you apart from your competitors?", tipo: "parrafo" },
      ],
    },
    {
      id: "contacto",
      titulo: "Contact",
      bajada: "So we can send you the demo and book the meeting.",
      campos: [
        { id: "nombre", etiqueta: "Your name", tipo: "texto", obligatorio: true },
        { id: "cargo", etiqueta: "Your role in the business", tipo: "texto", ejemplo: "E.g. owner, manager" },
        { id: "whatsapp", etiqueta: "WhatsApp", tipo: "tel", obligatorio: true, ejemplo: "E.g. +1 305 123 4567" },
        { id: "correo", etiqueta: "Email", tipo: "correo", ejemplo: "E.g. name@email.com" },
        {
          id: "cita",
          etiqueta: "How would you like to meet?",
          tipo: "una",
          opciones: ["Video call", "In person", "Either is fine"],
        },
        {
          id: "horario",
          etiqueta: "Best time for the meeting",
          tipo: "varias",
          ayuda: "You can pick several.",
          opciones: ["Morning", "Afternoon", "Evening", "Weekends"],
        },
      ],
    },
    {
      id: "necesidad",
      titulo: "What you need",
      bajada: "Don't worry about the technical name. Pick the closest one.",
      campos: [
        {
          id: "necesidad",
          etiqueta: "What would you like to have?",
          tipo: "una",
          obligatorio: true,
          opciones: [
            "A new website",
            "A refresh of my current website",
            "An online store",
            "Software to run my business",
            "Website or store + software",
            "I'm not sure, I'd like advice",
          ],
        },
        { id: "tienePagina", etiqueta: "Do you have a website today?", tipo: "una", opciones: ["No", "Yes"] },
        {
          id: "paginaActual",
          etiqueta: "Your website address",
          tipo: "texto",
          ejemplo: "E.g. mybusiness.com",
          si: { campo: "tienePagina", en: ["Yes"] },
        },
        {
          id: "redes",
          etiqueta: "Your social media",
          tipo: "texto",
          ayuda: "Username or link to Instagram, Facebook, TikTok or your Google Maps listing.",
          ejemplo: "E.g. Instagram @mybusiness",
        },
        {
          id: "lograr",
          etiqueta: "What do you want to achieve?",
          tipo: "varias",
          ayuda: "You can pick several.",
          opciones: [
            "Sell online",
            "Get more customers",
            "Take bookings or appointments",
            "Show my products or services",
            "Look more professional",
            "Organize my internal operations",
            "Save time on repetitive tasks",
          ],
        },
        {
          id: "problema",
          etiqueta: "What problem do you want to solve?",
          tipo: "parrafo",
          ejemplo: "E.g. I lose orders because everything comes through WhatsApp and I forget them",
        },
        {
          id: "cuando",
          etiqueta: "When would you like it?",
          tipo: "una",
          opciones: ["As soon as possible", "In 1 or 2 months", "No rush"],
        },
      ],
    },
    {
      id: "clientes",
      titulo: "Your customers",
      bajada: "Who the project is for.",
      campos: [
        { id: "vendeA", etiqueta: "You sell to", tipo: "una", opciones: ["People", "Companies", "Both"] },
        {
          id: "edades",
          etiqueta: "Your customers' age",
          tipo: "varias",
          ayuda: "You can pick several.",
          opciones: ["Under 18", "18 to 25", "26 to 40", "41 to 60", "Over 60"],
        },
        {
          id: "clienteIdeal",
          etiqueta: "Describe your ideal customer",
          tipo: "parrafo",
          ayuda: "Who they are, what they look for, what worries them.",
        },
      ],
    },
    {
      id: "estilo",
      titulo: "Your style",
      bajada: "Tap the ones closest to what you picture. They're examples: your site is built with your brand.",
      campos: [
        {
          id: "estilos",
          etiqueta: "Styles you like",
          tipo: "varias",
          obligatorio: true,
          ayuda: "Pick one or two.",
          opciones: [
            { valor: "Minimal", detalle: "Clean, white, lots of space", muestra: ["#FFFFFF", "#F2F2F2", "#1C1A17"] },
            { valor: "Elegant", detalle: "Dark, serious, thin type", muestra: ["#141414", "#3A3A3A", "#E8E2D6"] },
            { valor: "Modern and dynamic", detalle: "Big shapes and motion", muestra: ["#155EEF", "#1FC79B", "#FFFFFF"] },
            { valor: "Colorful and fun", detalle: "Lots of color, friendly", muestra: ["#FF9440", "#9B7BFF", "#FFD400"] },
            { valor: "Classic and corporate", detalle: "Orderly, trustworthy", muestra: ["#0B3B8C", "#E9EEF6", "#5F5F5F"] },
            { valor: "Luxury", detalle: "Black and gold, exclusive", muestra: ["#111111", "#C9A227", "#F5EBD0"] },
            { valor: "Natural and warm", detalle: "Earth tones and green", muestra: ["#5F7F4E", "#C89F7A", "#F3ECE0"] },
            { valor: "Tech", detalle: "Dark with touches of light", muestra: ["#0A0F1C", "#14B8D4", "#4F8DFF"] },
          ],
        },
        {
          id: "sentir",
          etiqueta: "How should customers feel when they land?",
          tipo: "varias",
          ayuda: "You can pick several.",
          opciones: ["Trust", "Warmth", "Exclusivity", "Energy", "Calm", "Innovation", "Joy"],
        },
      ],
    },
    {
      id: "colores",
      titulo: "Colors and logo",
      bajada: "If you already have a brand, we respect it. If not, pick a palette you like.",
      campos: [
        {
          id: "logo",
          etiqueta: "Do you have a logo?",
          tipo: "una",
          opciones: ["Yes, I have a logo", "I do, but I want a new one", "No, I need one"],
        },
        {
          id: "paletas",
          etiqueta: "Color palettes you like",
          tipo: "varias",
          ayuda: "You can pick several.",
          opciones: [
            { valor: "Black and white", muestra: ["#FFFFFF", "#1C1A17"] },
            { valor: "Trustworthy blues", muestra: ["#0B3B8C", "#2F6FDE", "#DCE8FF"] },
            { valor: "Natural greens", muestra: ["#1E5E3B", "#5FA36A", "#E4F1E1"] },
            { valor: "Warm and energetic", muestra: ["#E8452C", "#F59E0B", "#FFE3C2"] },
            { valor: "Soft pastels", muestra: ["#F9C6D3", "#C9E4F6", "#E6DDF8"] },
            { valor: "Black and gold", muestra: ["#111111", "#C9A227"] },
            { valor: "Vibrant", muestra: ["#FF2E93", "#00C2FF", "#FFD400"] },
            { valor: "Earth tones", muestra: ["#8B5E3C", "#C89F7A", "#EFE3D3"] },
            { valor: "My brand colors" },
            { valor: "Let CST recommend" },
          ],
        },
        {
          id: "coloresMarca",
          etiqueta: "Your brand colors",
          tipo: "texto",
          ayuda: "If you have them. If you know the color code (like #1C1A17), even better.",
          ejemplo: "E.g. black and gold",
        },
        { id: "colorNo", etiqueta: "Any color you don't want?", tipo: "texto" },
      ],
    },
    {
      id: "organizacion",
      titulo: "Layout",
      bajada: "Tap the page layout you like best.",
      campos: [
        {
          id: "formas",
          etiqueta: "Ways to organize the page",
          tipo: "varias",
          ayuda: "You can pick several.",
          opciones: [
            { valor: "Big photo up top", detalle: "An image that grabs attention" },
            { valor: "Big, direct text", detalle: "The message first" },
            { valor: "Grid catalog", detalle: "Lots of products in view" },
            { valor: "One long page", detalle: "Everything as you scroll" },
            { valor: "Several pages with a menu", detalle: "Home, services, contact…" },
            { valor: "Let CST recommend" },
          ],
        },
        {
          id: "referencias",
          etiqueta: "Websites or apps you like",
          tipo: "parrafo",
          ayuda: "Add the link and what you like about each one. Any industry works.",
          ejemplo: "E.g. apple.com, because it's clean",
        },
        {
          id: "competencia",
          etiqueta: "Any competitor's website you know?",
          tipo: "parrafo",
          ayuda: "Link and what you like or don't like.",
        },
        { id: "noQuiere", etiqueta: "Anything you don't want to see?", tipo: "parrafo" },
      ],
    },
  ],
};
