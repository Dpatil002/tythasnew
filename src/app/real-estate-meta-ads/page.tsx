import type { Metadata } from "next";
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
  title: "Meta ads for real estate developers: property leads at ₹128 average",
  description:
    "Facebook and Instagram lead campaigns for real estate developers. 11,651 property leads at an average of ₹128 each across Jodhpur, Mumbai, Thane and Pune.",
  alternates: { canonical: "/real-estate-meta-ads" },
};

const PROOF = [
  { value: "11,651", label: "property leads" },
  { value: "₹128", label: "average cost per lead" },
  { value: "₹14.87 lakh", label: "ad spend managed" },
  { value: "1.3 crore", label: "ad impressions" },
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
  { q: "How much should we spend on Meta ads?", a: "Start small. Most of our real estate campaigns ran on ₹300 to ₹1,200 a day. Once we see which ads bring leads your sales team can convert, we move the budget there." },
  { q: "What will a lead cost for our project?", a: "It depends on the city and the property. Across 32 campaigns the average was ₹128 per lead, and premium projects in bigger cities cost more. We set a target from the closest project we have run. Past results do not guarantee future costs." },
  { q: "Do we need a website or landing page?", a: "No. Meta instant forms let people enquire inside Facebook and Instagram. If your project needs a landing page, we can design and build it too." },
  { q: "What do you need from us to start?", a: "The project, the price range and the locality, plus access to your Meta business account. If you don't have one, we set it up with you." },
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
              <span aria-hidden className="h-2 w-2 rounded-full bg-brand" /> Meta ads for real estate developers
            </Reveal>
            <Reveal as="h1" delay={60} className="max-w-[660px] text-[clamp(38px,5vw,66px)] font-extrabold leading-[1.02] tracking-[-0.045em]">
              Property leads from Facebook and Instagram, at a cost you can plan
            </Reveal>
            <Reveal as="p" delay={120} className="max-w-[560px] text-[17px] leading-relaxed text-body md:text-[19px]">
              We run Meta lead campaigns for developers in Jodhpur, Mumbai, Thane and Pune: <strong className="font-semibold text-ink">11,651 leads so far, at an average of ₹128 each.</strong>
            </Reveal>
            <Reveal as="ul" delay={180} className="flex flex-col gap-2.5 text-[15px] text-ink">
              {["32 lead campaigns across 4 cities", "Numbers taken from Meta Ads Manager", "You approve every ad before it goes live"].map((t) => (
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
      <section className="py-20 md:py-28">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-12 px-4 sm:px-6 lg:px-10">
          <div className="flex max-w-[680px] flex-col gap-4">
            <Reveal as="p" className="text-sm font-semibold uppercase tracking-[0.12em] text-brand">Where we have run it</Reveal>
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
