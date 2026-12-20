import type { Proyecto } from "./tipos";

/**
 * Real work, in English. The Spanish original lives in proyectos.es.ts.
 *
 * The screenshots in /public/proyectos are captures of the live store, taken
 * on 19 December 2026. The videos are built from those same screenshots. If
 * you swap a screenshot, swap its `alt` too: the alt describes the image, not
 * the project.
 *
 * Rule for this list: only what can be verified by looking at the site (or,
 * for the internal software, what it does in production today).
 */
export const proyectos: Proyecto[] = [
  {
    slug: "eclipse-perfumeria",
    nombre: "Eclipse Perfumería",
    sector: "Perfume retail",
    ciudad: "Bogotá, Colombia",
    anio: 2026,
    servicio: "tiendas-online",
    servicioLabel: "Online store and custom software",
    resumen:
      "A perfume store with instalment payments, collections you can browse and advice on WhatsApp, plus the software they use to run the shop.",
    problema:
      "They sold through Instagram and WhatsApp. Every order was assembled by hand in the chat, and there was no way for someone to buy on their own, at night or on a Sunday.",
    solucion:
      "A complete store: a cart, Addi instalments on every product, collections for women, men and unisex, gift sets, a collection photo where you tap each bottle to see the product, and an estimated delivery date on every product page. The WhatsApp button is still there for anyone who'd rather be walked through it.",
    datos: [
      { label: "Instalments", value: "Addi" },
      { label: "Delivery", value: "All of Colombia" },
      { label: "Physical shop", value: "Bogotá" },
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
        "A walk through the Eclipse Perfumería store on a computer and on a phone: the home page for the Imagination perfume, the collection photo with dots to tap, the gift sets, the Inspirados Mujer catalogue and the product page for Lost Cherry.",
    },
    capturas: [
      {
        src: "/proyectos/eclipse-portada.jpg",
        alt: "Eclipse Perfumería home page: a bottle of the Imagination perfume with bergamot, orange and ginger, the headline Para él, Imagination, Cítricos, Jengibre, Té negro, and a Cómpralo ahora button.",
        pie: "The home page is a shop window: one perfume, its notes and a button to buy it.",
      },
      {
        src: "/proyectos/eclipse-toca-cada-punto.jpg",
        alt: "A store section with a photo of several perfume bottles on a dark background and white dots on top; on the right, the card for the Lost Cherry perfume with its price and an add-to-cart button.",
        pie: "You tap a bottle in the photo and its price appears. It can be bought right there.",
      },
      {
        src: "/proyectos/eclipse-coleccion.jpg",
        alt: "A collection block with the image Huele irresistible, Odyssey Dubai Chocolate, Pistacho y Chocolate, next to a grid of Yves Saint Laurent perfumes with prices and add-to-cart buttons.",
        pie: "Each collection has its own campaign image with its products beside it.",
      },
      {
        src: "/proyectos/eclipse-sets.jpg",
        alt: "The Sets de fragancias exclusivas section with a Ver sets button and a photo of four perfume bottles on an orange box.",
        pie: "Sets put together as gifts, with a section of their own.",
      },
      {
        src: "/proyectos/eclipse-catalogo.jpg",
        alt: "The Inspirados Mujer catalogue with 224 products, a price filter and best-seller sorting; each card shows the perfume, its price and payment in 3 instalments with Addi.",
        pie: "The catalogue filters and sorts, and every card already shows the instalment.",
      },
      {
        src: "/proyectos/eclipse-producto.jpg",
        alt: "Product page for the Lost Cherry perfume: photos of the bottle and its box, a price of $80,000, an add-to-cart button and a three-step estimated delivery line: today, tomorrow and 2 to 5 days.",
        pie: "The product page says the price and when it arrives. Without having to ask.",
      },
    ],
    software: {
      titulo: "And behind the counter: the management panel",
      resumen:
        "Software built for the shop and connected to the online store. Staff sell from their phones, and the wholesale and VIP price rules apply on their own.",
      funciones: [
        "Selling in the shop, with wholesale and VIP prices worked out automatically",
        "Stock and turnover for every product",
        "Closing the till",
        "Customers and the VIP programme",
        "Follow-up on people who asked but haven't bought yet",
        "Staff and shifts",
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
          "A walk through the Eclipse Perfumería management panel on desktop and on a phone: sign-in, in-store sales, the board of people who asked, income and expenses, and stock references. Real names and amounts are blurred.",
      },
      capturas: [
        {
          src: "/proyectos/eclipse-panel-venta.jpg",
          alt: "In-store sale screen of the panel: search by brand or reference, the current sale, the customer and the payment options cash, Nequi, Daviplata, card terminal, bank transfer and Addi.",
          pie: "In-store sales: find the perfume, pick how they pay, done.",
        },
        {
          src: "/proyectos/eclipse-panel-leads.jpg",
          alt: "Leads board in the panel with the columns New, Contacted, Interested, Quoted, Won and Lost. People's names and amounts are blurred.",
          pie: "Anyone who asked and hasn't bought sits on a board, so nobody is left without an answer.",
        },
        {
          src: "/proyectos/eclipse-panel-finanzas.jpg",
          alt: "Income and expenses screen of the panel: this month's income statement compared with last month, weekly cash flow, and buttons to close the till and export sales.",
          pie: "What comes in, what goes out and what's left, with the till closed in one click.",
        },
        {
          src: "/proyectos/eclipse-panel-referencias.jpg",
          alt: "Stock references screen of the panel: which share of references brings in most sales, stock that isn't moving, and the suggested order for the supplier.",
          pie: "Stock that tells you what sells, what doesn't and what to order.",
        },
        {
          src: "/proyectos/eclipse-panel-entrada.jpg",
          alt: "Sign-in screen of the Eclipse Perfumería management panel, with the brand logo and a notice that access is for the team only.",
          pie: "Only the Eclipse team can get in, each person with their own account.",
        },
      ],
    },
  },
];
