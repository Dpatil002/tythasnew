/* Homepage content. Anything in [brackets] is a placeholder to replace with real data before launch. */

/** Brands for the logo strip. Swap `name` for a real logo by adding `logo: "/clients/<file>.svg"`. */
export const clients: { name: string; logo?: string; style?: string }[] = [
  { name: "Decospaa", style: "font-bold tracking-tight" },
  { name: "Dewaxify", style: "font-extrabold uppercase tracking-[0.06em] text-[20px]" },
  { name: "SB Patil Group", style: "font-serif tracking-wide" },
  { name: "Gixel Labs", style: "font-black tracking-tight" },
  { name: "Homyfyd", style: "font-bold tracking-tighter" },
  { name: "Happy Haven", style: "font-semibold italic" },
  { name: "The PowerPoint Coworking", style: "font-bold uppercase tracking-tight text-[17px]" },
  { name: "Soché", style: "font-serif italic tracking-tight" },
  { name: "HireSprint", style: "font-extrabold tracking-tighter" },
  { name: "Sydney Decors", style: "font-light uppercase tracking-[0.2em] text-[18px]" },
  { name: "Elixir Helps", style: "font-medium" },
]

export type CaseStudy = {
  /** URL of the case study page: /work/<slug> */
  slug: string;
  client: string;
  sector: string;
  /** Short title shown above the headline, e.g. "Ear Wax Removal Clinic, UK" */
  title: string;
  /** Big result-led headline on the card */
  headline: string;
  summary: string;
  /** Shorter summary for the homepage carousel */
  short: string;
  tags: string[];
  /** Up to 3 numbers. When empty, `badges` are shown in the stats row instead. */
  stats: { value: string; label: string }[];
  badges?: string[];
  device: "phone" | "browser";
  accent: string;
  /** Live site. Leave empty to link to the contact page. */
  url?: string;
  /** Cover image (16:10). Replaces the drawn device mockup when set. */
  image?: string;
  imageAlt?: string;
  /** Extra facts shown on the case study page, e.g. budget, duration, locations */
  campaign?: { label: string; value: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "decospaa",
    client: "Decospaa",
    sector: "Sports Infrastructure · Maharashtra",
    title: "Google Ads lead generation for a pickleball court builder",
    headline: "₹28 lakh in closed revenue from ₹8,385 in Google Ads",
    summary:
      "Decospaa Interiors builds turnkey pickleball courts across Maharashtra, where each project is worth ₹7 lakh or more. On a ₹650-a-day budget, we ran a high-intent Google Search campaign in Pune, Mumbai, Thane and Nashik, filtered out low-intent searches and set up clean conversion tracking. In 17 days it brought 14 qualified leads and 4 closed deals worth ₹28 lakh.",
    short: "A 17-day Google Search campaign across Pune, Mumbai, Thane and Nashik turned ₹8,385 of ad spend into 14 qualified leads, 4 closed deals and ₹28 lakh in revenue.",
    tags: ["Lead Generation", "Google Ads", "Sports Infrastructure", "B2B"],
    stats: [
      { value: "₹28L", label: "closed revenue" },
      { value: "~333x", label: "return on ad spend" },
      { value: "₹599", label: "cost per qualified lead" },
    ],
    device: "browser",
    accent: "#1457CB",
    url: "https://decospaa.com",
    image: "/images/work/decospaa-cover.webp",
    imageAlt: "Decospaa results: ₹28 lakh closed revenue from ₹8,385 in Google Ads spend in 17 days; 1,278 impressions, 129 clicks, 14 leads, 4 closed deals",
    campaign: [
      { label: "Ad spend", value: "₹8,384.82" },
      { label: "Daily budget", value: "₹650" },
      { label: "Campaign duration", value: "17 days" },
      { label: "Locations", value: "Pune, Mumbai, Thane, Nashik" },
      { label: "Impressions", value: "1,278" },
      { label: "Clicks", value: "129 (10.09% CTR)" },
      { label: "Qualified leads", value: "14 (₹598.92 per lead)" },
      { label: "Conversion rate", value: "10.85%" },
      { label: "Closed deals", value: "4 (28.5% lead-to-close)" },
      { label: "Cost per acquisition", value: "₹2,096" },
      { label: "Average deal value", value: "₹7,00,000" },
      { label: "Revenue generated", value: "₹28,00,000" },
    ],
  },
  {
    slug: "dewaxify",
    client: "Dewaxify",
    sector: "Healthcare · United Kingdom",
    title: "Ear Wax Removal Clinic, UK",
    headline: "+200% appointment enquiries for a London ear-care clinic",
    summary: "7,900% increase in organic traffic over a 12-month period. Clicks went from 40 to a steady 4,000.",
    short: "7,900% increase in organic traffic over 12 months. Clicks went from 40 to a steady 4,000.",
    tags: ["Healthcare", "SEO", "CRO", "Website"],
    stats: [
      { value: "+200%", label: "appointment enquiries" },
      { value: "+3x", label: "website conversions" },
      { value: "7,900%", label: "organic traffic growth" },
    ],
    device: "browser",
    accent: "#2E62D9",
    url: "https://dewaxifylondon.com",
  },
  {
    slug: "sb-patil-group",
    client: "SB Patil Group",
    sector: "Luxury real estate · India",
    title: "Luxury Real Estate",
    headline: "Monthly enquiries up from 40 to 250 for a luxury developer",
    summary: "Directly converted traffic gains into business revenue by scaling monthly enquiries from 40 to 250 per month.",
    short: "Turned traffic gains directly into business revenue by scaling monthly enquiries from 40 to 250.",
    tags: ["Real Estate", "SEO", "Lead Generation", "Luxury"],
    stats: [
      { value: "66.67%", label: "organic growth" },
      { value: "4.3%", label: "click-through rate" },
      { value: "40 → 250", label: "enquiries a month" },
    ],
    device: "browser",
    accent: "#3BA55C",
  },
  {
    slug: "gixel-labs",
    client: "Gixel Labs",
    sector: "AI & 3D · Technology",
    title: "Building Authority in an AI Market",
    headline: "+300% organic enquiries for an AI and 3D studio",
    summary: "Positioned the brand as an industry authority using SEO, content strategy and conversion-focused website improvements.",
    short: "Positioned the brand as an industry authority with SEO, content strategy and conversion-focused website improvements.",
    tags: ["AI", "3D", "Branding", "SEO"],
    stats: [
      { value: "+300%", label: "organic enquiries" },
      { value: "1.8x", label: "return on marketing spend" },
    ],
    device: "browser",
    accent: "#6D4AFF",
  },
  {
    slug: "homyfyd",
    client: "Homyfyd",
    sector: "PropTech SaaS · India",
    title: "Building a Smarter Real Estate Platform for Property Businesses",
    headline: "One platform for listings, enquiries, CRM and site visits",
    summary: "Designed a complete real estate platform that simplifies property listings, enquiry management, CRM operations and site-visit scheduling, so developers, brokers and consultants can manage the whole customer journey in one place.",
    short: "A real estate platform that lets developers, brokers and consultants manage the whole customer journey in one place.",
    tags: ["SaaS", "CRM", "Dashboard", "Real Estate"],
    stats: [],
    badges: ["CRM powered", "End-to-end platform", "Site-visit scheduling"],
    device: "browser",
    accent: "#1FA7B8",
  },
  {
    slug: "happy-haven",
    client: "Happy Haven",
    sector: "AI gifting · E-commerce",
    title: "Redefining Personalized Gifting with AI",
    headline: "AI-powered gift hampers, personalised in a few taps",
    summary: "Designed an AI-powered gifting platform that helps people build thoughtful, personalised gift hampers through intelligent recommendations, seamless customisation and an effortless checkout.",
    short: "An AI gifting platform that helps people build thoughtful hampers through smart recommendations and easy customisation.",
    tags: ["AI", "E-commerce", "Personalization", "Product Design"],
    stats: [],
    badges: ["AI powered", "100% customisable", "Smart recommendations"],
    device: "phone",
    accent: "#E0336E",
  },
  {
    slug: "the-powerpoint-coworking",
    client: "The PowerPoint Coworking",
    sector: "Coworking · Pune",
    title: "Creating a Digital Experience for Modern Workspaces",
    headline: "A lead-focused website for a modern coworking space",
    summary: "Designed a conversion-focused coworking website that helps professionals and businesses discover workspaces, compare facilities, understand pricing and submit enquiries in minutes.",
    short: "A coworking website that helps people compare workspaces, understand pricing and enquire in minutes.",
    tags: ["Commercial", "Coworking", "Lead Generation", "UX"],
    stats: [],
    badges: ["Lead focused", "Mobile optimised", "Pricing at a glance"],
    device: "phone",
    accent: "#F07A3A",
  },
];

export type Review = { quote: string; name: string; role: string; company: string; rating: number };

/*
 * Real client reviews only. Ask each client for a short quote (or copy it from Google
 * Reviews with their permission) and add it here. The reviews section stays hidden
 * on the homepage until this list has at least 3 entries.
 *
 * Example:
 * { quote: "…", name: "Full Name", role: "Founder", company: "Dewaxify", rating: 5 },
 */
export const reviews: Review[] = [];

/* Fill in from your Google Business Profile once you have reviews there. */
export const reviewSummary: { rating: string; count: string; source: string } | null = null;

export const homeFaqs: { q: string; a: string }[] = [
  {
    q: "How involved do I need to be?",
    a: "As much or as little as you like. We plan, build, launch and keep improving. You stay informed with clear updates, and we check in before anything big goes live. No briefing five vendors, no chasing updates.",
  },
  {
    q: "How much does it cost to work with Tythas?",
    a: "It depends on what you need. Every project is quoted to your goals after a free 15-minute call, with a clear scope, price and timeline before any work starts. Book a call or tell us about your project and we'll reply within 24 hours.",
  },
  {
    q: "I only have an idea. Can you help me build an MVP?",
    a: "Yes. We help founders go from idea to a launched MVP: user flows, UI/UX design, development and launch, then the marketing to get first customers.",
  },
  {
    q: "How fast can we get started?",
    a: "Usually within a week. After a free call we send a clear plan with scope, price and timeline. Work starts once you approve it.",
  },
  {
    q: "Do I own the website, designs and ad accounts?",
    a: "Yes. Design files, code, domains and ad accounts are yours. We work inside your accounts, so nothing is locked to us.",
  },
  {
    q: "Do you work with businesses outside India?",
    a: "Yes. We work with clients in India, the UK and Australia, and plan calls around your time zone.",
  },
];
