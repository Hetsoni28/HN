/**
 * Industry landing pages (/websites-for/[industry]).
 *
 * `projects` are matched by name against the "Live Website" entries in Sanity, so the real
 * screenshot and link come from the CMS. Only list projects we actually built for that industry,
 * and keep `features` to things we build — these pages are promises to clients.
 */

export type Industry = {
  slug: string;
  /** Short name, used in links and breadcrumbs. */
  name: string;
  /** Lower-case phrase for sentences: "a website for your ___". */
  business: string;
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  intro: string;
  /** Where our real projects for this industry are; shown under "Real work". */
  local?: string;
  /** Live project names in Sanity (exact match). */
  projects: string[];
  features: { title: string; body: string }[];
  /** Things the owner can change themselves in the CMS after launch. */
  edits: string[];
  /** Estimator base id used for the starting price (lib/estimator.ts). */
  base: 'website' | 'ecommerce';
  /** Optional upgrade note shown under the price. */
  upgrade?: string;
  faqs: { question: string; answer: string }[];
  whatsapp: string;
};

const TIMELINE_FAQ = {
  question: 'How long does it take?',
  answer:
    'A polished website usually takes 4–6 weeks from the discovery call to launch. It moves faster when your photos, logo and text are ready before we start.',
};

const OWN_FAQ = {
  question: 'Will I own the website?',
  answer:
    'Yes. After the final payment, the design files, source code and content are handed over to you, along with every login. Your domain and hosting stay in your name.',
};

export const INDUSTRIES: Industry[] = [
  {
    slug: 'jewellers',
    name: 'Jewellers',
    business: 'jewellery shop',
    title: 'Website Design for Jewellers & Jewellery Shops',
    description:
      'Jewellery shop websites with a catalogue by collection, product pages, wishlist and WhatsApp enquiries. See real jewellery websites we built in Gujarat.',
    keywords: ['jewellery website design', 'website for jewellery shop', 'jeweller website India', 'jewellery catalogue website', 'jewellery website Ahmedabad', 'jewellery website Gujarat'],
    local: 'We’ve built jewellery websites in Ahmedabad (Rajeshwari Jewellers, Shahibaug) and across Gujarat (Shri Hari Jewellers).',
    h1: 'Websites for jewellery shops',
    intro:
      'Show every design properly, sorted into collections, with an enquiry button on each piece. Customers browse your catalogue on their phone and message you on WhatsApp in one tap.',
    projects: ['Shri Hari Jewellers', 'Rajeshwari Jewellers'],
    features: [
      { title: 'Catalogue by collection', body: 'Bridal, antique, everyday, gold and silver: each collection gets its own page, so customers find what they came for.' },
      { title: 'A page for every design', body: 'Large photos, purity and hallmark details, weight or “price on request”, and related designs underneath.' },
      { title: 'WhatsApp enquiry on each piece', body: 'The enquiry opens WhatsApp with the product name already filled in, so you know exactly what they’re asking about.' },
      { title: 'Wishlist', body: 'Customers save the designs they like and come back to them, or share the list with family before visiting your shop.' },
      { title: 'Your shop, easy to find', body: 'Address, map, phone and directions on every page, plus the basic SEO that helps local searches find you.' },
      { title: 'Online store when you’re ready', body: 'Start with a catalogue. Add cart, checkout and payments later without rebuilding the site.' },
    ],
    edits: ['Add new designs with photos', 'Move pieces between collections', 'Change prices or switch to “price on request”', 'Update offers and festive banners'],
    base: 'website',
    upgrade: 'Want customers to buy online? An online store with cart and checkout starts from ₹60,000.',
    faqs: [
      { question: 'Can I add new designs myself?', answer: 'Yes. Every website comes with a content editor (Sanity CMS). You add a photo, name and details, pick the collection and publish. No developer needed and no charge per change.' },
      { question: 'Do I need online payments?', answer: 'Not to start. Many jewellers prefer a catalogue with WhatsApp enquiries, because customers like to see the piece in person. You can add online payments later.' },
      TIMELINE_FAQ,
      OWN_FAQ,
    ],
    whatsapp: 'Hi HN Tech! I’d like a website for my jewellery shop.',
  },
  {
    slug: 'salons-spas',
    name: 'Salons & Spas',
    business: 'salon',
    title: 'Website Design for Salons, Spas & Beauty Academies',
    description:
      'Websites for salons, spas and beauty academies: treatment menus, online booking, memberships, courses and product shops. See real salon websites we built.',
    keywords: ['salon website design', 'spa website design', 'beauty academy website', 'salon booking website India', 'salon website Ahmedabad'],
    local: 'Angel Touch is a women-only Ayurvedic salon and beauty academy in Satellite, Ahmedabad.',
    h1: 'Websites for salons, spas and beauty academies',
    intro:
      'Show your treatments, take bookings and sell your products from one website that looks as good as your salon. Built around how your business actually runs.',
    projects: ['Angel Touch', 'LUMIÈRE Salon Supplies'],
    features: [
      { title: 'Treatment menu', body: 'Every service with a description, duration and photos, grouped the way your clients think about them.' },
      { title: 'Appointment booking', body: 'Clients book or request a slot online, or tap through to WhatsApp, so you stop losing bookings to missed calls.' },
      { title: 'Memberships and packages', body: 'Show your membership plans and packages clearly, with what each one includes.' },
      { title: 'Courses and academy', body: 'If you teach, list your courses, classes and recorded lessons alongside the salon.' },
      { title: 'Product shop', body: 'Sell your own or partner products with a catalogue, or a full cart and checkout.' },
      { title: 'Customer accounts', body: 'Clients log in to see their bookings, memberships and orders in one place.' },
    ],
    edits: ['Change treatment prices and descriptions', 'Add new services, courses or products', 'Update offers and seasonal packages', 'Swap photos of your work'],
    base: 'website',
    upgrade: 'Selling products online or need customer accounts? Those are add-ons; the cost estimator shows the full price.',
    faqs: [
      { question: 'Can clients book appointments online?', answer: 'Yes. We can add an online booking or booking-request form, or a WhatsApp booking button if you prefer to confirm slots yourself.' },
      { question: 'Can one website handle my salon, academy and products?', answer: 'Yes. Angel Touch, a salon and beauty academy in Ahmedabad, has treatments, courses, memberships, a product shop and customer accounts on one website.' },
      TIMELINE_FAQ,
      OWN_FAQ,
    ],
    whatsapp: 'Hi HN Tech! I’d like a website for my salon.',
  },
  {
    slug: 'restaurants-cloud-kitchens',
    name: 'Restaurants & Cloud Kitchens',
    business: 'restaurant',
    title: 'Website Design for Restaurants & Cloud Kitchens',
    description:
      'Restaurant and cloud kitchen websites with digital menus, online ordering and WhatsApp orders, and no commission on your own site. See a real food website.',
    keywords: ['restaurant website design', 'cloud kitchen website', 'online ordering website India', 'restaurant website Ahmedabad', 'food ordering website', 'cloud kitchen website Ahmedabad'],
    local: 'OVOW Foods is a pure-vegetarian cloud kitchen in Ahmedabad.',
    h1: 'Websites for restaurants and cloud kitchens',
    intro:
      'Your own menu and ordering website, so regular customers can order from you directly. Update the menu and prices yourself whenever they change.',
    projects: ['OVOW Foods'],
    features: [
      { title: 'Digital menu', body: 'Categories, photos, veg labels and prices that are easy to read on a phone.' },
      { title: 'Online ordering', body: 'Customers add dishes to a cart and place the order on your website, with online payment if you want it.' },
      { title: 'WhatsApp orders', body: 'Prefer to take orders yourself? The cart can send the full order to your WhatsApp.' },
      { title: 'Offers and combos', body: 'Feature today’s specials, combos and festive menus at the top of the page.' },
      { title: 'Delivery areas and timings', body: 'Tell customers clearly where you deliver and how to reach you.' },
      { title: 'Found on Google', body: 'Basic SEO and a fast site, so people searching for food near them can find you.' },
    ],
    edits: ['Add or remove dishes', 'Change prices', 'Mark items as sold out', 'Update offers and combos'],
    base: 'website',
    upgrade: 'Online ordering with payments needs the payment gateway add-on; the cost estimator shows the full price.',
    faqs: [
      { question: 'Do I pay commission on orders?', answer: 'No. Orders on your own website are yours. You only pay the payment gateway’s standard fee if you accept online payments.' },
      { question: 'Can I update the menu myself?', answer: 'Yes. You change dishes, photos and prices in the content editor (Sanity CMS) and publish. The website updates in seconds.' },
      TIMELINE_FAQ,
      OWN_FAQ,
    ],
    whatsapp: 'Hi HN Tech! I’d like a website for my restaurant.',
  },
  {
    slug: 'healthcare-pharma',
    name: 'Healthcare & Pharma',
    business: 'healthcare business',
    title: 'Website Design for Healthcare & Pharma Companies',
    description:
      'Websites for pharma companies, healthcare brands and clinics: product portfolios, divisions, manufacturing pages and enquiry forms. See a real example.',
    keywords: ['pharma website design', 'healthcare website design India', 'pharmaceutical company website', 'medical website Ahmedabad', 'clinic website design', 'pharma website design Ahmedabad'],
    local: 'Revora Healthcare is a pharmaceutical company in Ahmedabad.',
    h1: 'Websites for healthcare and pharma companies',
    intro:
      'A professional website that explains your brands, divisions and quality standards clearly, to doctors, distributors and partners.',
    projects: ['Revora Healthcare'],
    features: [
      { title: 'Brand and product portfolio', body: 'Every brand and product range on its own page, grouped by division or speciality.' },
      { title: 'Divisions', body: 'Separate sections for each part of the business, such as manufacturing, distribution or speciality ranges.' },
      { title: 'Quality and manufacturing', body: 'Show your facilities, certifications and processes in a way partners can trust.' },
      { title: 'Distributor and partner enquiries', body: 'Enquiry forms that go straight to your team, with WhatsApp as a quick option.' },
      { title: 'Clinic features', body: 'For clinics: doctor profiles, treatments, timings and appointment requests.' },
      { title: 'Careers', body: 'Post openings and receive applications through the website.' },
    ],
    edits: ['Add new products and brands', 'Update divisions and team details', 'Post news and job openings', 'Change contact details'],
    base: 'website',
    faqs: [
      { question: 'Can you build for a clinic as well as a pharma company?', answer: 'Yes. Every website is custom, so a clinic gets doctor profiles, treatments and appointment requests, and a pharma company gets brands, divisions and partner enquiries.' },
      { question: 'Can my team update products without a developer?', answer: 'Yes. Products, brands, news and job openings are managed in the content editor (Sanity CMS) that comes with every website.' },
      TIMELINE_FAQ,
      OWN_FAQ,
    ],
    whatsapp: 'Hi HN Tech! I’d like a website for my healthcare business.',
  },
  {
    slug: 'interior-designers',
    name: 'Interior Designers',
    business: 'interior design studio',
    title: 'Website Design for Interior Designers & Architects',
    description:
      'Portfolio websites for interior designers and architects: projects by type, large galleries, services and enquiry forms. See a real interior design site.',
    keywords: ['interior designer website', 'interior design portfolio website', 'architect website design', 'interior design website Ahmedabad'],
    local: 'RK Interior Design is an interior design studio in Ahmedabad.',
    h1: 'Websites for interior designers',
    intro:
      'Your work sells your studio. A portfolio website that shows each project properly, with large photos, and turns visitors into enquiries.',
    projects: ['RK Interior Design'],
    features: [
      { title: 'Portfolio by project type', body: 'Residential, commercial, hospitality: visitors filter straight to the kind of work they need.' },
      { title: 'Project pages', body: 'A full gallery for each project, with the brief, the space and what you did.' },
      { title: 'Fast, high-quality images', body: 'Photos load quickly on phones without losing quality, so your work looks its best.' },
      { title: 'Services', body: 'Explain what you offer, from full turnkey projects to consultations.' },
      { title: 'Enquiry form', body: 'Visitors share their space, budget and timeline, so the first call is already useful.' },
      { title: 'WhatsApp and call buttons', body: 'One tap to reach you from any project page.' },
    ],
    edits: ['Add new projects and photos', 'Reorder your best work to the top', 'Update services', 'Change contact details'],
    base: 'website',
    faqs: [
      { question: 'Can I add new projects myself?', answer: 'Yes. You upload photos, write a short description and publish from the content editor (Sanity CMS). The new project appears on your website straight away.' },
      { question: 'Will large photos slow the website down?', answer: 'No. Images are resized and compressed automatically for each screen, so they load fast on phones and stay sharp on large screens.' },
      TIMELINE_FAQ,
      OWN_FAQ,
    ],
    whatsapp: 'Hi HN Tech! I’d like a website for my interior design studio.',
  },
];

export const getIndustry = (slug: string) => INDUSTRIES.find((i) => i.slug === slug);
