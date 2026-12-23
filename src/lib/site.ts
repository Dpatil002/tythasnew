export const site = {
  name: "Tythas Digital",
  tagline: "Results that matter.",
  url: "https://tythas.com",
  email: "connect@tythas.com",
  /** Google Tag Manager containers: main container */
  gtmIds: ["GTM-NCHBQZG2"],
  location: "Pune, Maharashtra, India",
  // Main WhatsApp number (digits only, with country code): every WhatsApp button uses this
  whatsappNumber: "919185255816",
  whatsappDisplay: "+91 9185255816",
  // Second number, shown on /contact
  whatsappNumber2: "919185257216",
  whatsappDisplay2: "+91 9185257216",
  replyTime: "24 hours",
  // 30-min strategy call: offered to Hot leads after the contact form
  calendarUrl: "https://cal.com/connectwithtythas/30min",
  // 15-min intro call: used on every "Book a free 15-min call" button
  introCallUrl: "https://cal.com/connectwithtythas/15min",
  instagram: "https://www.instagram.com/tythas_digital",
  linkedin: "#",
  foundedYear: 2021,
};

export const whatsappLink = (text?: string, number: string = site.whatsappNumber) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** Label used on every main call-to-action button, linked to site.introCallUrl */
export const CTA_LABEL = "Book a free 15-min call";
