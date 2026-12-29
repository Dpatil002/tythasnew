import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Check, Gauge, Megaphone, MessageCircle, PenTool, Target } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import Faq from "@/components/Faq";
import ProjectCollage from "@/components/ProjectCollage";
import PortfolioCard from "@/components/home/PortfolioCard";
import RealEstateEnquiry from "@/components/RealEstateEnquiry";
import { buttonClass } from "@/components/ui";
import { CTA_LABEL, site } from "@/lib/site";
import { PORTFOLIO_LOCATIONS, PORTFOLIO_PATH } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Meta ads and Google Ads for real estate developers",
  description:
    "Facebook, Instagram and Google Search ads for real estate developers. 11,651 property leads from Meta at an average of ₹128 each across Jodhpur, Mumbai, Thane and Pune.",
  alternates: { canonical: "/real-estate-ads" },
};

const PROOF = [
  { value: "11,651", label: "property leads" },
  { value: "₹128", label: "average cost per lead" },
  { value: "₹14.87 lakh", label: "ad spend managed" },
  { value: "1.3 crore", label: "ad impressions" },
];

const CHANNELS = [
  {
    name: "Meta ads",
    where: "Facebook and Instagram",
    icon: <Megaphone className="h-6 w-6 text-brand-light" strokeWidth={1.8} />,
    what: "Puts your project in front of people who fit the buyer profile, before they start searching. Best for volume and launches.",
    points: ["Instant lead forms inside Facebook and Instagram", "WhatsApp ads that open a chat with your sales team", "Awareness for launches and festive offers"],
    proofLabel: "Our results",
    proof: "11,651 leads at ₹128 each",
    proofNote: "32 lead campaigns for developers in Jodhpur, Mumbai, Thane and Pune.",
    link: { href: PORTFOLIO_PATH, label: "Get the city-by-city PDF" },
  },
  {
    name: "Google Ads",
    where: "Google Search",
    icon: <Image src="/icons/googleads.svg" alt="" width={26} height={26} />,
    what: "Shows your project when someone searches for a home in your area, like “3 BHK in Wakad”. Fewer leads than Meta, but they are already looking.",
    points: ["Search ads on locality, configuration and budget keywords", "Call and enquiry ads that send buyers straight to your team", "Negative keywords so budget isn't spent on unrelated searches"],
    proofLabel: "Google Ads case study",
    proof: "₹28 lakh closed from ₹8,385 of ad spend",
    proofNote: "A 17-day Google Search campaign for a sports infrastructure client: 14 qualified leads, 4 closed deals.",
    link: { href: "/work/decospaa", label: "Read the case study" },
  },
];

const HANDLE = [
  { icon: PenTool, title: "Ads that sell the project", text: "Creatives and copy built around price, location and possession, so the right buyers stop scrolling." },
  { icon: Target, title: "Instant lead forms", text: "People enquire without leaving Facebook or Instagram. No website needed to start." },
  { icon: MessageCircle, title: "WhatsApp campaigns", text: "Ads that open a chat with your sales team. In Wakad and Ravet, Pune, they cost ₹2.61 and ₹3.28 per click." },
  { icon: Megaphone, title: "Launch and festive awareness", text: "Reach a whole city before a launch. One Navratri campaign reached 3 lakh people for ₹1,265." },
  { icon: Gauge, title: "Budget moved to what converts", text: "We check lead quality with your sales team and shift budget to the ads that bring buyers, not just form fills." },
  { icon: Building2, title: "Works for any project type", text: "Villas, new launches, 4 BHK homes and commercial projects." },
];

const STEPS = [
  { title: "Pick the project", text: "Agree on one project, its price range and the buyers it suits." },
  { title: "Set a target cost", text: "Use the closest project we have run as the reference point." },
  { title: "Test small", text: "Run a few ads on a modest daily budget. Ours have mostly been ₹300 to ₹1,200." },
  { title: "Scale what works", text: "Move budget to the ads that bring leads your sales team can convert." },
];

const FAQ = [
  { q: "Should we use Meta ads or Google Ads?", a: "Usually both. Meta reaches people before they search and is where most of our real estate leads have come from. Google Search catches buyers who are already looking for a home in your locality. We start with the split that suits your project and move budget to what your sales team converts." },
  { q: "How much should we spend on ads?", a: "Start small. Most of our Meta real estate campaigns ran on ₹300 to ₹1,200 a day. Once we see which ads bring leads your sales team can convert, we move the budget there." },
  { q: "What will a lead cost for our project?", a: "It depends on the city and the property. Across 32 campaigns the average was ₹128 per lead, and premium projects in bigger cities cost more. We set a target from the closest project we have run. Past results do not guarantee future costs." },
  { q: "Do we need a website or landing page?", a: "Not for Meta: instant forms let people enquire inside Facebook and Instagram. Google Ads need a page to send people to, and we can design and build a project landing page for you." },
  { q: "What do you need from us to start?", a: "The project, the price range and the locality, plus access to your Meta business account and Google Ads account. If you don't have them, we set them up with you." },
  { q: "Who owns the ad account and the leads?", a: "You do. We work inside your accounts, so the ads, the data and every lead stay yours." },
];

export default function RealEstateMetaAds() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#EDEDED] bg-white">
        <div aria-hidden className="grid-canvas absolute inset-0" />
        <div className="relative mx-auto grid max-w-[1240px] items-center gap-10 px-4 pb-16 pt-10 sm:px-6 md:pt-16 lg:grid-cols-[minmax(0,1fr)_460px] lg:gap-14 lg:px-10 lg:pb-24">
          <div className="flex flex-col items-start gap-6">
            <Reveal as="p" className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] font-semibold text-ink md:text-sm">
              <span aria-hidden className="h-2 w-2 rounded-full bg-brand" /> Meta ads and Google Ads for real estate developers
            </Reveal>
            <Reveal as="h1" delay={60} className="max-w-[660px] text-[clamp(38px,5vw,66px)] font-extrabold leading-[1.02] tracking-[-0.045em]">
              Property leads from Facebook, Instagram and Google, at a cost you can plan
            </Reveal>
            <Reveal as="p" delay={120} className="max-w-[560px] text-[17px] leading-relaxed text-body md:text-[19px]">
              Our Meta campaigns for developers in Jodhpur, Mumbai, Thane and Pune have brought <strong className="font-semibold text-ink">11,651 leads at an average of ₹128 each.</strong> Google Search ads add buyers who are already looking for a home in your area.
            </Reveal>
            <Reveal as="ul" delay={180} className="flex flex-col gap-2.5 text-[15px] text-ink">
              {["Meta ads and Google Search ads, planned together", "32 Meta lead campaigns across 4 cities", "You approve every ad before it goes live"].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <span aria-hidden className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-brand text-white"><Check className="h-3 w-3" strokeWidth={3} /></span>
                  {t}
                </li>
              ))}
            </Reveal>
            <Reveal delay={240} className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={site.introCallUrl} target="_blank" rel="noreferrer" className={buttonClass("primary", "px-7")}>{CTA_LABEL}</a>
              <Link href={PORTFOLIO_PATH} className="group inline-flex items-center gap-1.5 font-semibold text-ink underline-offset-4 hover:text-brand hover:underline">
                Get the results PDF <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
              </Link>
            </Reveal>
          </div>
          <div id="enquire" className="scroll-mt-28">
            <RealEstateEnquiry />
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section aria-label="Results so far" className="bg-ink text-white">
        <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-y-8 px-4 py-12 sm:px-6 md:grid-cols-4 md:py-14 lg:px-10">
          {PROOF.map((p, i) => (
            <Reveal key={p.label} delay={i * 80} className={`flex flex-col gap-1.5 ${i ? "md:border-l md:border-dark-line md:pl-8" : ""}`}>
              <span className="text-[clamp(30px,3.4vw,46px)] font-bold leading-none tracking-tight">{p.value}</span>
              <span className="text-sm text-on-dark">{p.label}</span>
            </Reveal>
          ))}
        </div>
        <p className="mx-auto max-w-[1240px] px-4 pb-8 text-xs text-on-dark/70 sm:px-6 lg:px-10">Meta Ads Manager, 28 Nov 2023 to 28 Dec 2026, 32 lead-form campaigns.</p>
      </section>

      {/* CITIES */}
      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-12 px-4 sm:px-6 lg:px-10">
          <div className="flex max-w-[680px] flex-col gap-4">
            <Reveal as="p" className="text-sm font-semibold uppercase tracking-[0.12em] text-brand">Where we have run Meta ads</Reveal>
            <Reveal as="h2" delay={60} className="text-[clamp(32px,3.8vw,52px)] font-bold leading-[1.06] tracking-tighter">Three markets, very different buyers</Reveal>
            <Reveal as="p" delay={120} className="text-[17px] leading-relaxed text-body">Lead cost depends on the city and the property. That is why we set your target from the closest project we have already run.</Reveal>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {PORTFOLIO_LOCATIONS.map((l, i) => (
              <Reveal key={l.city} delay={i * 80} className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-7">
                <span className="text-[13px] font-semibold uppercase tracking-[0.12em] text-subtle">0{i + 1}</span>
                <h3 className="text-[26px] font-bold leading-tight tracking-tight">{l.city}</h3>
                <p className="text-[15px] text-body">{l.note}</p>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <Link href={PORTFOLIO_PATH} className={buttonClass("secondary")}>See leads and cost per lead by city</Link>
          </Reveal>
        </div>
      </section>

      {/* TWO CHANNELS */}
      <section className="py-20 md:py-28">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-12 px-4 sm:px-6 lg:px-10">
          <div className="flex max-w-[720px] flex-col gap-4">
            <Reveal as="p" className="text-sm font-semibold uppercase tracking-[0.12em] text-brand">Meta ads and Google Ads</Reveal>
            <Reveal as="h2" delay={60} className="text-[clamp(32px,3.8vw,52px)] font-bold leading-[1.06] tracking-tighter">Reach buyers before they search, and catch them when they do</Reveal>
            <Reveal as="p" delay={120} className="text-[17px] leading-relaxed text-body">Most projects do best with both. We split the budget by what each channel brings your sales team.</Reveal>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {CHANNELS.map((c, i) => (
              <Reveal key={c.name} delay={i * 100} className={`flex flex-col gap-6 rounded-[24px] p-7 sm:p-9 ${i ? "border border-line bg-white" : "bg-ink text-white"}`}>
                <div className="flex items-center gap-3">
                  <span aria-hidden className={`flex h-12 w-12 items-center justify-center rounded-2xl ${i ? "bg-brand-soft" : "bg-white/10"}`}>
                    {c.icon}
                  </span>
                  <div>
                    <h3 className="text-[24px] font-bold leading-tight tracking-tight">{c.name}</h3>
                    <p className={`text-sm ${i ? "text-subtle" : "text-on-dark"}`}>{c.where}</p>
                  </div>
                </div>
                <p className={`text-[17px] leading-relaxed ${i ? "text-body" : "text-on-dark"}`}>{c.what}</p>
                <ul className="flex flex-col gap-3">
                  {c.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-[15px] leading-relaxed">
                      <span aria-hidden className={`mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full ${i ? "bg-brand text-white" : "bg-brand-light text-ink"}`}><Check className="h-3 w-3" strokeWidth={3} /></span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className={`mt-auto rounded-2xl p-5 ${i ? "bg-paper" : "bg-white/5"}`}>
                  <p className={`text-[13px] font-semibold uppercase tracking-[0.12em] ${i ? "text-brand" : "text-brand-light"}`}>{c.proofLabel}</p>
                  <p className="mt-2 text-[22px] font-bold leading-snug tracking-tight">{c.proof}</p>
                  <p className={`mt-1.5 text-sm ${i ? "text-subtle" : "text-on-dark"}`}>{c.proofNote}</p>
                  {c.link && (
                    <Link href={c.link.href} className={`mt-3 inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline ${i ? "text-ink hover:text-brand" : "text-white"}`}>
                      {c.link.label} <ArrowRight aria-hidden className="h-4 w-4" strokeWidth={2} />
                    </Link>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE HANDLE */}
      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-12 px-4 sm:px-6 lg:px-10">
          <div className="flex max-w-[680px] flex-col gap-4">
            <Reveal as="p" className="text-sm font-semibold uppercase tracking-[0.12em] text-brand">What we handle</Reveal>
            <Reveal as="h2" delay={60} className="text-[clamp(32px,3.8vw,52px)] font-bold leading-[1.06] tracking-tighter">From the first ad to leads your sales team can call</Reveal>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HANDLE.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={(i % 3) * 80} className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-7">
                <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand"><Icon className="h-5 w-5" strokeWidth={1.8} /></span>
                <h3 className="text-[20px] font-semibold tracking-tight">{title}</h3>
                <p className="text-[15px] leading-relaxed text-body">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE START */}
      <section className="relative overflow-hidden bg-white py-20 md:py-28">
        <div aria-hidden className="grid-canvas absolute inset-0 opacity-70" />
        <div className="relative mx-auto flex max-w-[1240px] flex-col gap-12 px-4 sm:px-6 lg:px-10">
          <div className="flex max-w-[680px] flex-col gap-4">
            <Reveal as="p" className="text-sm font-semibold uppercase tracking-[0.12em] text-brand">How we start</Reveal>
            <Reveal as="h2" delay={60} className="text-[clamp(32px,3.8vw,52px)] font-bold leading-[1.06] tracking-tighter">Test small, then scale what works</Reveal>
          </div>
          <ol className="grid gap-4 md:grid-cols-4">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80} className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white">{i + 1}</span>
                <h3 className="text-[19px] font-semibold tracking-tight">{s.title}</h3>
                <p className="text-[15px] leading-relaxed text-body">{s.text}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="flex flex-wrap items-center gap-4">
            <a href="#enquire" className={buttonClass("primary")}>Get my target cost per lead</a>
            <p className="text-sm text-subtle">To begin, we need the project, the price range and the locality.</p>
          </Reveal>
        </div>
      </section>

      <PortfolioCard />

      <Faq items={FAQ} title="Questions from developers" intro="Still unsure? Ask us anything on a free 15-minute call." />

      <ProjectCollage
        title={["Planning a launch?", "Get a target cost", "per lead first."]}
        text="Tell us the project, the price range and the locality. We reply within 24 hours, Monday to Saturday."
      />
    </>
  );
}
