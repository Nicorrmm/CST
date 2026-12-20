import type { Servicio } from "./tipos";

/**
 * The five services, in English. The Spanish original lives in servicios.es.ts.
 *
 * Prices, plans and what each one includes come from the «CST · Planes y
 * precios 2027» sheet (approved by Nico on 18 Dec 2026). Prices are the same
 * numbers: they are always stored in Colombian pesos and converted to dollars
 * at render time (see Precio.tsx). Prose keeps COP so it never goes stale —
 * the exchange rate lives in one place only.
 *
 * Internal links have no language prefix here. The component adds /es or /en.
 */
export const servicios: Servicio[] = [
  // ──────────────────────────────────────────────────────────── WEBSITES ──
  {
    slug: "paginas-web",
    nav: "Websites",
    card: "Websites",
    cardLine: "So people find you and write to you.",
    h1: "Websites that actually bring in clients",
    resumen:
      "CST builds custom websites for COP $1,890,000 (Essential Website) and COP $3,989,000 (Professional Website), as a one-off payment with one maintenance included.",
    intro: [
      "A website has two jobs: getting you found on Google, and getting people to write to you. Everything we build points at those two.",
      "You get a site that looks right on a phone and has the WhatsApp button where it belongs. No recycled templates and no plugins that break in six months.",
    ],
    siEsParaTi: [
      "You have a running business and you want it to look online the way it looks in person.",
      "You want to show up on Google when someone searches for what you sell.",
      "You close sales on WhatsApp and you need the site to take people there.",
    ],
    otraCosa: [
      {
        texto: "You're going to sell products online with a cart.",
        ir: { href: "/servicios/tiendas-online", label: "See Online stores" },
      },
      {
        texto: "You already have a site and you want to bring it up to date.",
        ir: { href: "/servicios/rediseno", label: "See Website refresh" },
      },
      {
        texto:
          "Your budget is still below this. Write to us anyway and we'll tell you where to start, even if it's without us.",
      },
    ],
    incluyeSiempre: [
      {
        title: "It looks right on a phone",
        detail: "Your site looks and works right on a phone, a tablet and a computer.",
      },
      {
        title: "Ready for Google",
        detail:
          "A clear title and description on every page, tidy structure, a sitemap sent to Google, optimised images and fast loading.",
      },
      {
        title: "Protected from day one",
        detail:
          "A secure connection (the padlock in the browser), forms protected against spam and admin access only for the people who need it.",
      },
      {
        title: "A WhatsApp button",
        detail:
          "One tap and they're writing to you. That's where the sale closes, so it goes where people see it.",
      },
      {
        title: "One maintenance included",
        detail:
          "One one-off change or improvement, free, whenever you ask for it. It isn't a monthly fee.",
      },
      {
        title: "Your project is yours",
        detail:
          "You get access to the repository, where all the code lives. If tomorrow you want to work with someone else, you take it without asking us.",
      },
    ],
    noIncluye: [
      "Domain: your site's name (for example, yourbusiness.com). It's paid every year to the provider, and we help you choose and set it up",
      "Hosting: the space on the internet where your site lives. We help you choose and set it up",
      "Extra maintenance, after you've used the included one",
      "Writing long blog-style copy",
      "Photo or video shoots",
      "A logo or brand identity from scratch",
      "Google or social media ads",
    ],
    planes: [
      {
        name: "Essential Website",
        demo: "pagina",
        price: 1890000,
        billing: "unico",
        paraQuien:
          "The simplest way to be on the internet: people know who you are, what you offer and how to reach you.",
        incluye: [
          "One page with the essentials of your business: who you are, services and contact",
          "Direct WhatsApp button and links to your social media",
          "Phone-friendly design",
          "Technical SEO and basic security",
          "1 maintenance included (worth COP $129,000)",
        ],
      },
      {
        name: "Professional Website",
        demo: "pagina",
        price: 3989000,
        billing: "unico",
        paraQuien:
          "A complete website, to make a good impression and bring in clients online.",
        destacado: true,
        incluye: [
          "Home page plus secondary pages (about, services, contact…)",
          "Animations that make browsing more engaging",
          "Contact forms and direct WhatsApp buttons",
          "Design made for your brand, phone-friendly",
          "Technical SEO and basic security",
          "Google Analytics set up: how many visit and what they look at",
          "Google Search Console: which searches find you",
          "Database always on, if your site stores information",
          "Automatic alert if your site goes down",
          "Short handover video to revisit how it works",
          "1 maintenance included (worth COP $129,000)",
        ],
      },
    ],
    extras: [
      { label: "Extra maintenance", value: "COP $129,000 each" },
      { label: "Panel to make changes yourself", value: "depends on your business" },
    ],
    faq: [
      {
        q: "How much does a website cost in Colombia?",
        a: "Here, COP $1,890,000 for the Essential Website, a basic information site, and COP $3,989,000 for the Professional Website, a complete site with its secondary pages. Both are one-off payments and include one maintenance. Neither includes the domain or hosting. Around the market you'll see anything from COP $300,000 (a template thrown together in an afternoon) to over COP $10,000,000 (a large agency with a team). We sit in the middle: custom work, without a big agency's cost structure.",
      },
      {
        q: "Are hosting and the domain included?",
        a: "No. No price includes the domain or hosting. The domain is your site's name (for example, yourbusiness.com) and it's paid every year to the provider; hosting is the space on the internet where your site lives. We help you choose both and set them up.",
      },
      {
        q: "Can I change the copy myself afterwards?",
        a: "If you'd rather, we leave you a panel to update your site; that depends on what your business needs. Otherwise, you ask us: each one-off change is a maintenance at COP $129,000, and your plan already includes one. It isn't a monthly fee.",
        ir: {
          href: "/servicios/mantenimiento",
          label: "See how maintenance works",
        },
      },
      {
        q: "What if I don't like the design?",
        a: "We change it. We show you the design first and only start coding once you like it, so adjustments happen at the cheap point of the project instead of when everything is already built. Two rounds of changes are included, and in practice the second one is rarely used.",
      },
    ],
    meta: {
      title: "Websites from COP $1,890,000, built in Colombia",
      description:
        "Custom websites: Essential Website for COP $1,890,000 and Professional Website for COP $3,989,000, one-off payment. Ready for Google and WhatsApp. Bogotá, for LATAM and the US.",
    },
  },

  // ─────────────────────────────────────────────────────── ONLINE STORES ──
  {
    slug: "tiendas-online",
    nav: "Online stores",
    card: "Online stores",
    cardLine: "So people buy without having to message you.",
    h1: "Online stores that sell on their own",
    resumen:
      "CST builds online stores for COP $4,879,000, with a catalogue, a cart and orders via WhatsApp or a payment gateway, plus two maintenances included.",
    intro: [
      "If you sell on WhatsApp, every sale costs you a conversation. An online store sells while you sleep.",
      "We set up your store with a catalogue, a cart and orders via WhatsApp or a payment gateway, whichever your business needs. And the WhatsApp button stays close at hand for people who'd rather be advised.",
    ],
    siEsParaTi: [
      "You already sell and WhatsApp is no longer enough.",
      "You have photos of your products, or you can get them.",
      "Someone can answer orders and ship them.",
    ],
    otraCosa: [
      {
        texto:
          "What you need is to be found and written to, not a cart.",
        ir: { href: "/servicios/paginas-web", label: "See Websites" },
      },
      {
        texto: "Besides the store, you want your own software for your company.",
        ir: { href: "/servicios/software-a-medida", label: "See CST Pro" },
      },
      {
        texto:
          "You don't have a product or a supplier yet. That comes first: an empty store doesn't sell.",
      },
    ],
    incluyeSiempre: [
      {
        title: "A tidy catalogue",
        detail:
          "Your products organised into categories, with photos, descriptions and prices.",
      },
      {
        title: "Cart and orders",
        detail:
          "A shopping cart, and orders via WhatsApp or a payment gateway, whichever your business needs.",
      },
      {
        title: "WhatsApp buttons",
        detail:
          "For people who want to ask before they buy. Both doors open.",
      },
      {
        title: "It looks like your brand",
        detail:
          "Design made for your brand and for the phone, which is where people buy.",
      },
      {
        title: "Ready for Google and protected",
        detail:
          "Technical SEO so Google understands it, a secure connection and forms protected against spam.",
      },
      {
        title: "Your store is yours",
        detail:
          "You get access to the repository, where all the code lives. If tomorrow you want to work with someone else, you take it with you, no problem.",
      },
    ],
    noIncluye: [
      "Domain and hosting (we help you choose and set them up)",
      "Extra maintenance, after you've used the two included",
      "Product photography",
      "Bulk upload of the initial catalogue (quoted separately depending on how many products there are)",
      "Accounting, e-invoicing or integration with the DIAN (Colombia's tax authority)",
      "Logistics or deals with couriers",
    ],
    planes: [
      {
        name: "Online Store",
        demo: "tienda",
        price: 4879000,
        billing: "unico",
        paraQuien: "Your e-commerce site, ready to sell online.",
        incluye: [
          "Catalogue by category, with photos, descriptions and prices",
          "Shopping cart",
          "Orders via WhatsApp or a connected payment gateway",
          "Direct WhatsApp buttons",
          "Design made for your brand, phone-friendly",
          "If you need it, a panel to add or change products yourself (defined per project)",
          "Technical SEO and basic security",
          "2 maintenances included (worth COP $258,000)",
        ],
      },
    ],
    extras: [
      { label: "Extra maintenance", value: "COP $129,000 each" },
      { label: "Panel to add or change products", value: "depends on your project" },
    ],
    nota: "If you use a payment gateway, it charges its own commission on every sale. That goes to the gateway, not to us.",
    faq: [
      {
        q: "How much does an online store cost in Colombia?",
        a: "Here, COP $4,879,000, one-off payment. It includes a catalogue, a cart, orders via WhatsApp or a payment gateway, and two maintenances. It doesn't include the domain or hosting, and if you use a gateway, it charges its commission on every sale.",
      },
      {
        q: "Shopify or custom-built?",
        a: "That depends on you, not on us. Shopify if you want to run it without depending on anyone and you don't mind paying the monthly fee and the platform's commission. Custom if you have something unusual that Shopify won't do, or if your volume already justifies getting that commission off your back. On the first call we'll tell you which one suits you, even when it's the one that pays us less.",
      },
      {
        q: "Can I sell without a gateway, on WhatsApp only?",
        a: "Yes, and plenty of people start that way. The customer builds the order in the store and it reaches you on WhatsApp. The payment gateway gets connected if your business needs it.",
      },
      {
        q: "Who uploads the products?",
        a: "If you need it, we leave you a panel so you can add or change products yourself; that's defined per project. Otherwise, you ask us: adding products counts as a maintenance, and the store includes two.",
        ir: {
          href: "/servicios/mantenimiento",
          label: "See how maintenance works",
        },
      },
    ],
    meta: {
      title: "Online stores for COP $4,879,000, built in Colombia",
      description:
        "Online stores with a catalogue, a cart and orders via WhatsApp or a payment gateway. COP $4,879,000, one-off payment, with two maintenances included.",
    },
  },

  // ───────────────────────────────────────────────────── CUSTOM SOFTWARE ──
  {
    slug: "software-a-medida",
    nav: "Software",
    card: "Custom software",
    cardLine: "Built around the way your company works.",
    h1: "Custom software for your company",
    resumen:
      "CST builds custom software for COP $4,999,000, and CST Pro, the software together with a professional website or an online store, for COP $7,879,000.",
    intro: [
      "Software that's 100% tailored, made for the way your company works. It isn't off-the-shelf: it's built around your processes.",
      "And if you also want a strong presence online, CST Pro pairs the software with a professional website or an online store, for less than buying them separately.",
    ],
    siEsParaTi: [
      "You want to organise your company's operations with software of your own.",
      "Off-the-shelf programs don't fit the way you work.",
      "Besides the software, you want a website or an online store: that's what CST Pro is for.",
    ],
    otraCosa: [
      {
        texto: "What you need is to be found online and written to.",
        ir: { href: "/servicios/paginas-web", label: "See Websites" },
      },
      {
        texto: "What you want is to sell your products online.",
        ir: { href: "/servicios/tiendas-online", label: "See Online stores" },
      },
      {
        texto:
          "You need software, a website and an online store all together. We talk it through and draw up a separate contract, made to fit your project.",
      },
    ],
    incluyeSiempre: [
      {
        title: "We start by understanding your processes",
        detail:
          "A first meeting to understand how your company works and what you need to solve.",
      },
      {
        title: "Made to measure and tested",
        detail:
          "We design the solution for your company, build it and test it before handing it over.",
      },
      {
        title: "We show you how to use it",
        detail:
          "On delivery we explain how to use it, and leave you a short recorded video to revisit whenever you want.",
      },
      {
        title: "Watched and always awake",
        detail:
          "Google Analytics to see how it's used, an automatic task that keeps the database active and an alert that tells us if the system stops responding.",
      },
      {
        title: "Protected and ready for Google",
        detail:
          "A secure connection, access only for those who need it and technical SEO, like every plan.",
      },
      {
        title: "Your software is yours",
        detail:
          "You get access to the repository, where all the code lives. If tomorrow you want to work with someone else, you take it with you, no problem.",
      },
    ],
    noIncluye: [
      "Domain and hosting (we help you choose and set them up)",
      "Extra maintenance, after you've used the ones included in your plan",
      "Software, website and online store all three together: that goes in a separate contract",
    ],
    planes: [
      {
        name: "Custom Software",
        demo: "software",
        price: 4999000,
        billing: "unico",
        paraQuien: "Just the software for your company.",
        incluye: [
          "First meeting to understand your processes",
          "Solution designed for your company",
          "Built and tested before delivery",
          "Explanation of how to use it and a short recorded video",
          "Google Analytics set up",
          "Database always on",
          "Automatic alert if your system goes down",
          "Technical SEO and basic security",
          "2 maintenances included (worth COP $258,000)",
        ],
      },
      {
        name: "CST Pro",
        demo: "completo",
        price: 7879000,
        billing: "unico",
        paraQuien:
          "Custom software plus a Professional Website, or custom software plus an Online Store. You choose.",
        destacado: true,
        incluye: [
          "Everything in the Custom Software plan",
          "Everything in the Professional Website or the Online Store, whichever you choose",
          "Tracking across the whole project: Analytics, Search Console, database always on and an alert if it goes down",
          "Only in CST Pro: we help you improve your Google business profile (Maps and search) and leave you a link and a QR code so customers can leave reviews",
          "3 maintenances included (worth COP $387,000)",
        ],
      },
    ],
    extras: [
      { label: "Extra maintenance", value: "COP $129,000 each" },
      { label: "Software + website + store together", value: "separate contract" },
    ],
    nota: "CST Pro saves you money compared with buying separately: software plus a Professional Website would cost COP $8,988,000 (you save COP $1,109,000), and software plus an Online Store, COP $9,878,000 (you save COP $1,999,000).",
    faq: [
      {
        q: "How much does custom software cost?",
        a: "Here, COP $4,999,000 for the Custom Software plan, one-off payment with two maintenances included. If you also need a website or an online store, CST Pro costs COP $7,879,000 and saves you COP $1,109,000 or COP $1,999,000 compared with buying them separately. No price includes the domain or hosting.",
      },
      {
        q: "What is CST Pro?",
        a: "Our most complete plan: custom software together with a Professional Website or an Online Store, you choose. It comes with tracking tools across the whole project and three maintenances included. And only in this plan, we help you improve your business profile on Google (the one that shows up on Google Maps and in search) and leave you a link and a QR code so your customers can leave reviews.",
      },
      {
        q: "What if I need software, a website and an online store together?",
        a: "We talk it through and draw up a separate contract, made to fit your project.",
      },
      {
        q: "Is the software mine?",
        a: "Yes, your project is yours. On delivery we give you access to the repository, the place online where all the code is stored. If one day you'd rather work with another person or company, you take your project with you, no problem.",
      },
      {
        q: "Why does it matter that the database is always on?",
        a: "Some services pause the database after a while without use, and the system stops responding. We set up an automatic task that keeps it awake, plus an alert that tells us if the system goes down.",
      },
    ],
    meta: {
      title: "Custom software from COP $4,999,000, built in Colombia",
      description:
        "Software 100% tailored to your company for COP $4,999,000, or CST Pro with a website or online store for COP $7,879,000. One-off payment, with maintenance included.",
    },
  },

  // ──────────────────────────────────────────────────────── WEBSITE REFRESH ──
  // The slug stays "rediseno": changing it would break the links Google
  // already has. Only the displayed name changes.
  {
    slug: "rediseno",
    nav: "Refresh",
    card: "Website refresh",
    cardLine: "You already have a site. It looks old.",
    h1: "Refreshing sites that already exist",
    resumen:
      "CST refreshes existing websites for between COP $1,590,000 and COP $2,590,000, depending on the size of the site, keeping the Google ranking it already has.",
    intro: [
      "Your site works, but it looks dated, it doesn't behave on a phone or it doesn't bring you clients. You don't have to throw it away.",
      "We renew the design and structure of what you already have without losing what you already earned on Google. That's the whole point: a brand-new site starts from zero in search, and a refresh done properly does not.",
    ],
    siEsParaTi: [
      "Your site is more than three years old and it shows.",
      "On a phone it breaks, or you have to zoom in to read it.",
      "It takes too long to load and you suspect you're losing people there.",
      "You already show up on Google and you don't want to risk that.",
    ],
    otraCosa: [
      {
        texto:
          "You don't have a site yet. That's starting from scratch, not refreshing.",
        ir: { href: "/servicios/paginas-web", label: "See Websites" },
      },
      {
        texto: "Your site is a store with hundreds of products.",
        ir: { href: "/servicios/tiendas-online", label: "See Online stores" },
      },
      {
        texto:
          "You only want to change the logo and the colours. Your usual designer will do that for less.",
      },
    ],
    incluyeSiempre: [
      {
        title: "You don't lose your Google ranking",
        detail:
          "We check which of your pages are ranking and keep them at the same address. Anything that has to change gets redirected. Nobody lands on a 404.",
      },
      {
        title: "A real redesign",
        detail:
          "Not swapping the theme colours. Rebuilding the structure of each page around what you want the visitor to do.",
      },
      {
        title: "The phone gets fixed",
        detail:
          "Rebuilt phone-first, which is usually exactly the part that's broken.",
      },
      {
        title: "It gets fast",
        detail:
          "Images compressed and served at the right size, and everything that loads without anyone looking at it taken out.",
      },
      {
        title: "Before and after, measured",
        detail:
          "We show you the speed and the page score before and after. With numbers, not opinions.",
      },
      {
        title: "Nothing gets lost on the way",
        detail:
          "Before touching anything we keep a full copy of your current site. If some part of the new design doesn't convince you, there's somewhere to go back to.",
      },
    ],
    noIncluye: [
      "Domain and hosting (we help you choose and set them up)",
      "Extra maintenance, after you've used the included one",
      "Rewriting the content (what you already have gets reordered and adjusted)",
      "New photos",
      "Moving platforms if your site is on something very closed (we check first)",
      "Recovering rankings you'd already lost before calling us",
    ],
    planes: [
      {
        name: "Website Refresh",
        demo: "renovacion",
        price: 1590000,
        hasta: 2590000,
        billing: "unico",
        paraQuien:
          "Your site already exists, but it looks dated, doesn't work well on a phone or doesn't bring you clients.",
        incluye: [
          "Review of your current site",
          "Phone-friendly redesign",
          "Technical SEO and basic security",
          "1 maintenance included (worth COP $129,000)",
        ],
      },
    ],
    extras: [
      { label: "Extra maintenance", value: "COP $129,000 each" },
      { label: "Moving platforms", value: "quoted separately" },
    ],
    nota: "The price depends on the site: its size, how many sections it has and how much needs to change. We look at your site and give you the exact figure before we start.",
    faq: [
      {
        q: "Will I lose my Google ranking?",
        a: "Not if it's done properly. Every page keeps the same address, and anything that has to change gets redirected to the new one. Google understands a well-made redirect and carries the ranking across. What does happen is that the numbers move around a little in the first week while Google re-crawls everything: that's normal and it settles.",
      },
      {
        q: "How much does a website refresh cost?",
        a: "Between COP $1,590,000 and COP $2,590,000, depending on the size of the site, how many sections it has and how much needs to change. We look at your site and give you the exact figure before we start. It's almost always cheaper than starting again, because the content and the ranking are already there.",
      },
      {
        q: "My site is on WordPress. Do I have to move?",
        a: "Not necessarily. If WordPress works for you and you know how to use it, we refresh it there. If what's making it slow is a mountain of plugins, we'll propose moving it to a static site and explain what you gain and what you lose. You decide.",
      },
      {
        q: "How do I know if I need a refresh?",
        a: "Open it on your phone right now. If you have to zoom in to read, if something spills off the edge, or if it takes more than three seconds to appear, you already have your answer. Send it to us anyway and we'll tell you what we see, at no cost.",
      },
    ],
    meta: {
      title: "Website refresh from COP $1,590,000",
      description:
        "We refresh your site without losing what you already have on Google. Between COP $1,590,000 and COP $2,590,000 depending on the site. The phone version, the speed and the design get fixed.",
    },
  },

  // ───────────────────────────────────────────────────────── MAINTENANCE ──
  {
    slug: "mantenimiento",
    nav: "Maintenance",
    card: "Maintenance",
    cardLine: "One-off changes, only when you ask.",
    h1: "Maintenance, only when you ask for it",
    resumen:
      "At CST each maintenance, a one-off change or improvement to your site, costs COP $129,000 and is requested only when you need it, with no monthly fee.",
    intro: [
      "A maintenance is a one-off change or improvement to your site: changing or adding a section, or adding products to your online store.",
      "It isn't a monthly fee. When you need it, you write to us and we do it. Every plan includes some maintenance; once you've used it, each extra one costs COP $129,000.",
    ],
    siEsParaTi: [
      "Your site or store needs a one-off change: a new section, a different photo, new products.",
      "You don't want to pay a monthly fee for changes you make now and then.",
      "You've already used the maintenance that came with your plan.",
    ],
    otraCosa: [
      {
        texto:
          "You'd rather make the changes yourself. Some clients prefer a panel to update their site; that depends on what each business needs.",
      },
      {
        texto:
          "What you want is to remodel the whole site. That's a big job and it's quoted separately.",
        ir: { href: "/servicios/rediseno", label: "See Website refresh" },
      },
    ],
    incluyeSiempre: [
      {
        title: "Only when you ask",
        detail:
          "It isn't a monthly fee. If you don't need anything one month, you don't pay anything.",
      },
      {
        title: "One specific change",
        detail:
          "Changing or adding a section of your site, or adding products to your online store.",
      },
      {
        title: "You write, we do it",
        detail:
          "When you need it, you write to us and we do it. No tickets, no forms.",
      },
      {
        title: "A fixed price",
        detail:
          "COP $129,000 per maintenance. You know what it costs before you ask.",
      },
      {
        title: "Your plan already has some",
        detail:
          "One in Essential Website, Professional Website and Website Refresh; two in Online Store and Custom Software; three in CST Pro.",
      },
      {
        title: "No lock-in",
        detail:
          "Your project is yours: you have access to the repository. If you'd rather work with another person or company, you take it with you, no problem.",
      },
    ],
    noIncluye: [
      "Very big jobs, like remodelling the whole site (quoted separately)",
      "Domain and hosting (we help you choose and set them up)",
    ],
    planes: [
      {
        name: "Maintenance",
        price: 129000,
        billing: "cada",
        paraQuien: "One change or improvement to your site, whenever you ask.",
        incluye: [
          "Changing or adding a section of your site",
          "Adding products to your online store",
          "No monthly fee: you only pay for the ones you ask for",
        ],
      },
    ],
    extras: [
      { label: "Very big jobs", value: "quoted separately" },
      { label: "Panel to make changes yourself", value: "depends on your business" },
    ],
    nota: "The maintenance included in your plan is free. Once you've used it all, each extra maintenance costs COP $129,000.",
    faq: [
      {
        q: "How much does website maintenance cost?",
        a: "COP $129,000 per maintenance, which is a one-off change or improvement to your site. It isn't a monthly fee: you only pay for the ones you ask for. Very big jobs, like remodelling the whole site, are quoted separately.",
      },
      {
        q: "Do I have to pay a monthly fee?",
        a: "No. When you need a change, you write to us and we do it. If you don't need anything one month, you don't pay anything.",
      },
      {
        q: "How much maintenance does my plan include?",
        a: "One in Essential Website, Professional Website and Website Refresh; two in Online Store and Custom Software; three in CST Pro. The included ones are free.",
      },
      {
        q: "Does maintenance include hosting?",
        a: "No. No price includes hosting or the domain. We help you choose them and set them up.",
      },
      {
        q: "Can I make the changes myself?",
        a: "Yes, if you'd rather. Some clients prefer having a panel to update their site. That depends on what each business needs.",
      },
    ],
    meta: {
      title: "Website maintenance for COP $129,000, no monthly fee",
      description:
        "One-off changes or improvements to your site for COP $129,000 each, only when you ask. No monthly fee. Every plan includes some maintenance.",
    },
  },
];
