import type { Faq } from "./tipos";

/**
 * The home page questions, in English.
 *
 * Same rule as the Spanish file: these are written against what a stranger
 * TYPES INTO GOOGLE before they know who to hire —"how much does a website
 * cost", "do I need a store or a site"— and every answer opens with the hard
 * number. Google quotes the first sentence.
 *
 * Prices stay in Colombian pesos here too. They are the currency the work is
 * priced in; the dollar figure on the site is a conversion, and a converted
 * number written into a sentence goes stale the day the rate moves.
 */
export const faqHome: Faq[] = [
  {
    q: "How much does a website cost?",
    a: "An Essential Website, the basic information site, costs COP $1,890,000, and a complete Professional Website, COP $3,989,000. Both are one-off payments, not a subscription. An online store costs COP $4,879,000 because it carries a catalogue, a cart and orders via WhatsApp or a payment gateway. No price includes the domain or hosting. The prices are published on this site: you don't have to write in to get a quote.",
    ir: { href: "/servicios/paginas-web", label: "See what each plan includes" },
  },
  {
    q: "Do I need a website or an online store?",
    a: "If you want to be found and written to, it's a website. If you want to be bought from without talking to anyone —at night, on a Sunday, without being asked the price— it's an online store. The difference isn't the design, it's the sale: a store carries a catalogue, a cart and orders, which is why it costs more.",
    ir: { href: "/servicios/tiendas-online", label: "See online stores" },
  },
  {
    q: "Do you build custom software?",
    a: "Yes. Software that's 100% tailored to the way your company works costs COP $4,999,000. And CST Pro pairs it with a professional website or an online store for COP $7,879,000, less than buying them separately.",
    ir: { href: "/servicios/software-a-medida", label: "See custom software" },
  },
  {
    q: "Will my site show up on Google?",
    a: "It will, but not overnight. We hand the site over with everything technical Google asks for —speed, a proper phone version, its own title and description on every page, structured data and a sitemap— which is the part that's actually up to us. Ranking first for a heavily contested search also depends on time and on other sites linking to you. Be wary of anyone who promises it.",
  },
  {
    q: "What do I need before we start?",
    a: "Knowing what you sell and who you sell it to is enough to start talking. To build, we need your copy, your photos and your logo if you have one. If you don't have copy, we write it from a call; if you don't have photos, we tell you which ones you need before you spend money on a photographer.",
  },
  {
    q: "How long does it take?",
    a: "We agree on the delivery time with you in our first meeting, based on your project. We don't publish a fixed timeline because it depends on how big the job is and on when we have your copy and photos; we'd rather give you a real date.",
  },
  {
    q: "Can I change things myself afterwards?",
    a: "If you'd rather, we leave you a panel to update your site; that depends on what your business needs. Otherwise, you ask us: each one-off change is a maintenance at COP $129,000, with no monthly fee, and every plan includes at least one.",
    ir: { href: "/servicios/mantenimiento", label: "See maintenance" },
  },
  {
    q: "My site is old. Should I scrap it and build a new one?",
    a: "You don't need to, and it's usually a bad idea. A new site starts from zero in search engines and throws away whatever the old one had earned. A refresh keeps that history and fixes what's in the way: the speed, the phone version and the design. It costs between COP $1,590,000 and COP $2,590,000, depending on the site.",
    ir: { href: "/servicios/rediseno", label: "See website refresh" },
  },
  {
    q: "Do you work with businesses outside Colombia?",
    a: "Yes. We work with businesses across Latin America and the United States. We invoice in pesos or dollars —you can see prices in both currencies on this site— and we're available 8 to 6 Bogotá time, which is 8 to 6 on the US East Coast and 5 to 3 on the West Coast.",
  },
  {
    q: "How does payment work?",
    a: "A 20% down payment to start, and we agree with you on how to pay the rest in our first meeting, based on your project. We don't charge a monthly fee: the project is yours, and maintenance is paid only when you ask for it.",
  },
];
