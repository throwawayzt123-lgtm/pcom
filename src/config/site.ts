/** Single source of truth for all copy, numbers, links and contact details. */
export const SITE = {
  name: "PashaCommerce",
  descriptor: "TikTok Shop Agency",
  tagline: "Your Products. Our Strategy. Your Growth.",
  description:
    "PashaCommerce is a TikTok Shop–focused ecommerce agency based in Lahore, Pakistan. We launch, manage and scale TikTok Shops with creator partnerships, shoppable content, LIVE selling and performance ads.",
  url: "https://pashacommerce.com",
  logo: "/brand/logo-mark.png",
  contact: {
    phone: "+92 370 4056309",
    phoneHref: "tel:+923704056309",
    whatsappHref: "https://wa.me/923704056309",
    email: "info@pashacommerce.com",
    emailHref: "mailto:info@pashacommerce.com",
    location: "Lahore, Pakistan",
  },
  nav: ["Home", "About", "Services", "Process", "Portfolio", "Contact"],
} as const;

export const navId = (label: string) => label.toLowerCase();

export const CTA = {
  short: "Book Free Call",
  call: "Book a Free Strategy Call",
  whatsapp: "Chat on WhatsApp",
} as const;

export const HERO = {
  eyebrow: "TikTok Shop Agency · Lahore, Pakistan",
  lines: ["Your Products.", "Our Strategy.", "Your"],
  highlight: "Growth.",
  sub: "PashaCommerce launches, manages, and scales brands on TikTok Shop with viral creators, shoppable short-form content, high-voltage LIVE streams, and high-ROAS ads.",
  marquee: ["$2M+ GMV", "50+ Brands", "1,000+ Creators", "4.5x ROAS", "15M+ Views"],
} as const;

/** Dark full-screen area with the 3D logo */
export const SHOWCASE = {
  title: ["We launch,", "manage and scale."],
  text: "One team for your creators, content, LIVE selling and ads on TikTok Shop.",
} as const;

/** The hero ticker is a visual effect, not a data feed. `note` tells visitors so. */
export const COUNTER = {
  start: 2_000_000,
  label: "GMV generated for our clients",
  badge: "+ live",
  staticValue: "Over $2 million GMV generated for our clients",
  note: "Animated illustration based on our $2M+ total",
  toasts: [
    { icon: "ri-shopping-bag-3-line", title: "New order", detail: "Skincare · $34" },
    { icon: "ri-live-line", title: "LIVE sale", detail: "Fashion · $58" },
    { icon: "ri-shopping-bag-3-line", title: "New order", detail: "Kitchen · $27" },
    { icon: "ri-user-star-line", title: "Creator sale", detail: "Beauty · $41" },
  ],
} as const;

export const PHONE_MOCK = {
  live: "LIVE",
  caption: "Glow routine in 3 steps",
  product: "Skincare set",
  price: "$34",
  action: "Buy now",
} as const;

export type Stat = {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
};
export const STATS: Stat[] = [
  { value: 2, suffix: "M+", prefix: "$", label: "GMV generated for clients" },
  { value: 50, suffix: "+", label: "Brands launched & scaled" },
  { value: 1000, suffix: "+", label: "Creator affiliate network" },
  { value: 4.5, suffix: "x", label: "Average ad ROAS", decimals: 1 },
  { value: 3.2, suffix: "x", label: "LIVE conversion", decimals: 1 },
  { value: 15, suffix: "M+", label: "Views on viral UGC" },
  { value: 45, suffix: "%", prefix: "+", label: "Search CTR uplift" },
  { value: 100, suffix: "%", label: "TikTok Shop focused" },
];

export const ABOUT = {
  eyebrow: "Why PashaCommerce",
  title: ["100% TikTok Shop.", "Nothing else."],
  body: "TikTok Shop moves fast. Algorithms, ad products and policies change constantly. Being 100% focused on one platform means we spot opportunities early and turn them into sales for our clients before everyone else catches up.",
  points: [
    "A specialist team that lives and breathes TikTok Shop",
    "Proven systems for creators, content, LIVE and ads",
    "Weekly reporting with clear, honest numbers",
    "Direct WhatsApp access to your account manager",
  ],
} as const;

/** Which services section to show: "spiral" (3D), "cards" (stacking cards) or "both" to compare them. */
export const SERVICES_LAYOUT: "spiral" | "cards" | "both" = "both";

export const SERVICES_INTRO = {
  eyebrow: "What we do",
  title: ["Everything your", "TikTok Shop", "needs to grow."],
  counter: "Service",
  show: "Show service:",
} as const;

export const SERVICES = [
  {
    icon: "ri-store-2-line",
    image: "setup",
    short: "Setup",
    art: "/services/setup.webp",
    tags: ["Seller Center", "Verification", "Store configuration"],
    title: "TikTok Shop Setup & Onboarding",
    desc: "Seller Center setup, verification and full store configuration.",
    metric: "Launch-ready",
  },
  {
    icon: "ri-price-tag-3-line",
    image: "listing",
    short: "Listings",
    art: "/services/listing.webp",
    tags: ["Titles", "Images", "Variants", "Search"],
    title: "Product Listing & Catalog Optimization",
    desc: "Search-optimised titles, images and variants that convert.",
    metric: "+45% search CTR",
  },
  {
    icon: "ri-dashboard-3-line",
    image: "management",
    short: "Management",
    art: "/services/management.webp",
    tags: ["Orders", "Inventory", "Customer service", "Shop health"],
    title: "Full Shop Management",
    desc: "Daily orders, inventory, customer service and shop health.",
    metric: "Always-on",
  },
  {
    icon: "ri-user-star-line",
    image: "creators",
    short: "Creators",
    art: "/services/creators.webp",
    tags: ["Recruiting", "Affiliates", "Creator content"],
    title: "Affiliate & Creator Marketing",
    desc: "Recruit and manage creators who sell your products through content.",
    metric: "500+ affiliates",
  },
  {
    icon: "ri-rocket-2-line",
    image: "ads",
    short: "Ads",
    art: "/services/ads.webp",
    tags: ["GMV Max", "Campaigns", "Scaling"],
    title: "TikTok Shop Ads & GMV Max",
    desc: "Performance campaigns that scale your best-performing content.",
    metric: "4.8x ROAS",
  },
  {
    icon: "ri-movie-2-line",
    image: "video",
    short: "Video",
    art: "/services/video.webp",
    tags: ["Short-form", "Scripts", "Sales hooks"],
    title: "Shoppable Video Content",
    desc: "Short-form videos scripted around proven sales hooks.",
    metric: "15M+ views",
  },
  {
    icon: "ri-live-line",
    image: "live",
    short: "LIVE",
    art: "/services/live.webp",
    tags: ["Planning", "Hosting", "Promotion"],
    title: "LIVE Shopping Management",
    desc: "Planned, hosted and promoted LIVE selling sessions.",
    metric: "3.2x conversion",
  },
  {
    icon: "ri-line-chart-line",
    image: "analytics",
    short: "Analytics",
    art: "/services/analytics.webp",
    tags: ["Reporting", "Roadmap", "Strategy"],
    title: "Analytics & Growth Strategy",
    desc: "Clear reporting and a data-backed growth roadmap.",
    metric: "Weekly reports",
  },
] as const;

export const PROCESS_INTRO = {
  eyebrow: "How we work",
  title: ["From first listing", "to scale."],
} as const;

export const PROCESS = [
  {
    step: "01",
    title: "Discovery & Qualification",
    desc: "A 30-minute strategy session on margins, compliance and audience.",
  },
  {
    step: "02",
    title: "Audit & Strategy",
    desc: "A custom growth blueprint: pricing, creator outreach and ad budgets.",
  },
  {
    step: "03",
    title: "Setup, Compliance & Launch",
    desc: "Store verification, shipping settings and first listings live.",
  },
  {
    step: "04",
    title: "Creators & Viral Content",
    desc: "Creator recruitment, product samples, videos and LIVE sessions.",
  },
  {
    step: "05",
    title: "Scale, Ads & GMV Max",
    desc: "Ad optimisation, weekly reporting and promotion roadmaps.",
  },
] as const;

export const PORTFOLIO_INTRO = {
  eyebrow: "Our work",
  title: ["Results that", "speak in GMV."],
} as const;

export const PORTFOLIO = [
  {
    image: "beauty",
    title: "Natural Skincare Brand",
    tag: "Beauty",
    results: ["+420% GMV growth", "180+ creators", "4.6x ad ROAS"],
  },
  {
    image: "fashion",
    title: "Women's Fashion Label",
    tag: "Fashion",
    results: ["3.2x monthly revenue", "38% of sales from LIVE", "12K+ new followers"],
  },
  {
    image: "home",
    title: "Home & Kitchen Brand",
    tag: "Home",
    results: ["2.1M video views", "+265% order volume", "95+ creator videos"],
  },
] as const;

export const WHY = {
  eyebrow: "The advantage",
  title: ["One platform.", "Every lever."],
  creators: {
    title: "1,000+ creator network",
    desc: "Creators matched to your niche and audience, with samples and commissions managed for you.",
  },
  live: {
    title: "LIVE shopping studio",
    desc: "LIVE sessions planned, hosted and promoted to maximise sales.",
    badge: "LIVE",
  },
  ads: { title: "GMV Max ads", desc: "We turn your best content into profitable, scalable sales." },
  reports: {
    title: "Weekly reporting",
    desc: "Clear, honest numbers and what happens next.",
    rows: ["GMV", "Orders", "Creators", "Ad spend"],
  },
  global: {
    title: "Global brands welcome",
    desc: "Based in Lahore, working remotely with brands and sellers in different markets.",
  },
} as const;

export const TESTIMONIALS_INTRO = {
  eyebrow: "Client love",
  title: ["Brands that", "grow with us."],
} as const;

export const MOTION_CONTROL = { pause: "Pause reviews", play: "Play reviews" } as const;

export const TESTIMONIALS = [
  {
    name: "Sarah M.",
    role: "Founder, Skincare Brand",
    quote:
      "PashaCommerce took us from no TikTok presence to steady daily orders. Their creator outreach is on another level — we finally have content that actually sells.",
  },
  {
    name: "Daniel R.",
    role: "Director, Fashion Label",
    quote:
      "The LIVE sessions they planned for us changed everything. Clear strategy, fast communication on WhatsApp and reporting we can actually understand.",
  },
  {
    name: "Ayesha K.",
    role: "Co-founder, Home Goods Store",
    quote:
      "We tried running TikTok Shop ourselves and struggled. The team fixed our listings, launched ads and our ROAS has been strong ever since.",
  },
] as const;

export const FAQ_INTRO = {
  eyebrow: "FAQ",
  title: ["Questions?", "Answered."],
  cardTitle: "Still have questions?",
  cardBody: "Our team usually replies within a few hours.",
  cardAction: "WhatsApp us",
} as const;

export const FAQ = [
  {
    q: "What does PashaCommerce do?",
    a: "We are a TikTok Shop–focused ecommerce agency. We help brands set up, manage and scale their TikTok Shop through optimised listings, affiliate creator marketing, shoppable video content, LIVE shopping and TikTok Shop ads.",
  },
  {
    q: "Do you only work with TikTok Shop?",
    a: "Yes. We are 100% focused on TikTok Shop. That specialisation means we stay on top of every platform update, policy change and ad product so your shop benefits from the latest best practices.",
  },
  {
    q: "Can you set up a TikTok Shop from scratch?",
    a: "Absolutely. We handle Seller Center registration, business verification, category approvals, shipping templates, shop policies and the initial product catalog so you can launch quickly and correctly.",
  },
  {
    q: "How do you find creators for my products?",
    a: "We research creators who match your niche and audience, run open and targeted collaboration campaigns, manage samples and commissions, and build long-term relationships with the creators who perform best.",
  },
  {
    q: "How soon can I expect results?",
    a: "Most brands see first sales within the first few weeks after launch. Sustainable growth typically builds over 60–90 days as creator content, LIVE sessions and ads compound. We'll set realistic targets during your strategy call.",
  },
  {
    q: "Do you work with brands outside Pakistan?",
    a: "Yes. We're based in Lahore, Pakistan and work remotely with brands and sellers in different markets. Get in touch and we'll confirm how we can support your target market.",
  },
  {
    q: "How do we get started?",
    a: "Simply message us on WhatsApp, call us or fill in the contact form. We'll book a free discovery call, review your products and share a tailored growth plan.",
  },
] as const;

export const FINAL_CTA = {
  title: ["Ready to grow on", "TikTok Shop?"],
  body: "Book a free strategy call. We'll review your products, show you the untapped opportunity on TikTok Shop, and map out a clear plan to scale.",
} as const;

export const CONTACT_COPY = {
  eyebrow: "Get in touch",
  title: ["Let's talk", "growth."],
  copied: "copied to clipboard",
  copyFailed: "Couldn't copy. Select the text instead.",
  revenue: ["Not selling yet", "Under $5K", "$5K – $25K", "$25K – $100K", "Over $100K"],
  submit: "Send message",
  submitting: "Sending…",
  viaWhatsapp: "Send via WhatsApp",
  errorTitle: "Please check these fields",
  serverError: "Something went wrong. Your details are still here, so please try again or use WhatsApp.",
  successTitle: "Message received",
  successBody: "Thanks for reaching out. For the fastest reply, message us on WhatsApp.",
  again: "Send another message",
} as const;

export const FOOTER = {
  blurb:
    "A TikTok Shop–focused ecommerce agency helping brands launch, manage and scale profitable shops with creators, content and performance ads.",
  rights: "All rights reserved.",
  top: "Back to top",
} as const;
