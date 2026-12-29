import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import Reveal from "../motion/Reveal";
import { PORTFOLIO_PATH } from "@/lib/portfolio";

/** Homepage card for the gated real estate Meta Ads portfolio. */
export default function PortfolioCard() {
  return (
    <section aria-labelledby="re-portfolio" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <Reveal className="relative grid items-center gap-10 overflow-hidden rounded-[28px] bg-ink p-7 text-white sm:p-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-12 md:p-14">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-brand/40 blur-[120px]" />
          <div className="relative flex flex-col items-start gap-5">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-light">For real estate developers</p>
            <h2 id="re-portfolio" className="text-[clamp(30px,3.4vw,46px)] font-bold leading-[1.06] tracking-tighter">
              11,651 property leads at ₹128 each, from Meta ads
            </h2>
            <p className="max-w-[460px] text-[17px] leading-relaxed text-on-dark">
              Client results from Jodhpur, Mumbai, Thane and Pune: leads and cost per lead by city and project.
            </p>
            <Link href={PORTFOLIO_PATH} className="group mt-1 inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 font-semibold text-white transition-colors hover:bg-[#0F47A8]">
              Get the free portfolio
              <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
            </Link>
            <p className="flex items-center gap-1.5 text-[13px] text-on-dark"><Lock className="h-3.5 w-3.5" strokeWidth={2.2} /> 11-page PDF. Submit a short form to get it.</p>
          </div>

          <Link href={PORTFOLIO_PATH} aria-label="Open the real estate portfolio" className="relative block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img aria-hidden src="/images/real-estate/page-2-blur.webp" alt="" width={1201} height={675} loading="lazy"
              className="absolute left-[8%] top-[-6%] w-[86%] rotate-[5deg] rounded-xl opacity-70 shadow-2xl" />
            <Image src="/images/real-estate/cover.webp" alt="Cover of the Tythas real estate portfolio" width={1921} height={1080} sizes="(min-width: 768px) 560px, 100vw"
              className="relative h-auto w-full -rotate-[2deg] rounded-xl shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] transition-transform duration-500 hover:rotate-0" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
