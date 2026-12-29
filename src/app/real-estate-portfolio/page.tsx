import type { Metadata } from "next";
import Image from "next/image";
import { Lock, MapPin } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import ProjectCollage from "@/components/ProjectCollage";
import PortfolioUnlock, { PortfolioPreviews } from "@/components/PortfolioUnlock";
import { PORTFOLIO_LOCATIONS, PORTFOLIO_PAGES, PORTFOLIO_STATS } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Real estate lead generation on Meta ads: client portfolio",
  description:
    "11,651 property leads at an average of ₹128 each, from Meta ads for real estate clients in Jodhpur, Mumbai, Thane and Pune. Get the full PDF portfolio.",
  alternates: { canonical: "/real-estate-portfolio" },
};

export default function RealEstatePortfolio() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#EDEDED] bg-white">
        <div aria-hidden className="grid-canvas absolute inset-0" />
        <div className="relative mx-auto grid max-w-[1240px] items-start gap-8 px-4 pb-16 pt-10 sm:px-6 md:pt-16 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-14 lg:px-10 lg:pb-24">
          <div className="flex flex-col gap-6">
            <Reveal as="p" className="text-sm font-semibold uppercase tracking-[0.12em] text-brand">Client portfolio · Meta ads</Reveal>
            <Reveal as="h1" delay={60} className="max-w-[640px] text-[clamp(38px,5vw,68px)] font-extrabold leading-[1.02] tracking-[-0.045em]">
              Real estate lead generation on Meta ads
            </Reveal>
            <Reveal as="p" delay={120} className="max-w-[560px] text-[17px] leading-relaxed text-body md:text-[19px]">
              Client results from Jodhpur, Mumbai, Thane and Pune, taken from Meta Ads Manager between November 2023 and December 2026.
            </Reveal>

            <Reveal delay={180} className="grid grid-cols-3 gap-2 sm:gap-3">
              {PORTFOLIO_STATS.map((s) => (
                <div key={s.value} className="rounded-2xl border border-line bg-white px-3 py-3.5 sm:px-5 sm:py-4">
                  <p className="text-[22px] font-bold leading-none tracking-tight sm:text-[32px]">{s.value}</p>
                  <p className="mt-2 text-[12px] leading-snug text-subtle sm:text-[13px]">{s.label}</p>
                </div>
              ))}
            </Reveal>

          </div>

          <div id="get-pdf" className="scroll-mt-28 lg:sticky lg:top-28 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <PortfolioUnlock />
          </div>

          <div className="lg:col-start-1">
              <Reveal delay={240} className="overflow-hidden rounded-[20px] border border-line bg-white">
                <Image src="/images/real-estate/cover.webp" alt="Cover of the Tythas real estate portfolio: Real estate lead generation on Meta ads" width={1921} height={1080} priority sizes="(min-width: 1024px) 720px, 100vw" className="block h-auto w-full" />
              </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-12 px-4 sm:px-6 lg:px-10">
          <div className="flex max-w-[680px] flex-col gap-4">
            <Reveal as="p" className="text-sm font-semibold uppercase tracking-[0.12em] text-brand">Inside the PDF</Reveal>
            <Reveal as="h2" delay={60} className="text-[clamp(32px,3.8vw,52px)] font-bold leading-[1.06] tracking-tighter">Leads and cost per lead for every city and project</Reveal>
            <Reveal as="p" delay={120} className="text-[17px] leading-relaxed text-body">The full numbers stay in the PDF. Submit the form and it opens straight away.</Reveal>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {PORTFOLIO_LOCATIONS.map((l) => (
              <div key={l.city} className="flex flex-col gap-5 rounded-2xl border border-line bg-white p-6">
                <div className="flex items-center gap-2 text-[15px] font-semibold text-ink">
                  <MapPin className="h-[18px] w-[18px] text-brand" strokeWidth={2} /> {l.city}
                </div>
                <p className="-mt-3 text-sm text-subtle">{l.note}</p>
                {/* Placeholder figures only: the real ones are in the PDF */}
                <div aria-hidden className="grid select-none grid-cols-2 gap-4 blur-[7px]">
                  <div><p className="text-[30px] font-bold leading-none">0,000</p><p className="mt-1.5 text-[13px] text-subtle">leads</p></div>
                  <div><p className="text-[30px] font-bold leading-none text-brand">₹000</p><p className="mt-1.5 text-[13px] text-subtle">per lead</p></div>
                </div>
                <a href="#get-pdf" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-brand">
                  <Lock className="h-4 w-4" strokeWidth={2} /> Submit the form for the PDF
                </a>
              </div>
            ))}
          </div>

          <PortfolioPreviews pages={PORTFOLIO_PAGES} />
        </div>
      </section>

      <ProjectCollage />
    </>
  );
}
