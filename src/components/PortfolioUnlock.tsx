"use client";

import { useEffect, useState } from "react";
import { Download, FileText, Lock } from "lucide-react";
import { PORTFOLIO_PDF } from "@/lib/portfolio";

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const STORE = "tythas-re-portfolio";
const ROLES = ["Developer or builder", "Channel partner or broker", "Marketing team", "Other"];
const field =
  "h-12 w-full rounded-xl border border-line-strong bg-white px-4 text-[15px] text-ink outline-none transition-colors placeholder:text-[#9AA0A6] focus:border-brand aria-[invalid=true]:border-[#D93025]";

/** Shared unlocked state: the form and the blurred previews both read it. */
export function usePortfolioUnlocked() {
  const [unlocked, setUnlocked] = useState(false);
  useEffect(() => {
    try { if (localStorage.getItem(STORE) === "1") setUnlocked(true); } catch {}
    const on = () => setUnlocked(true);
    window.addEventListener("portfolio-unlocked", on);
    return () => window.removeEventListener("portfolio-unlocked", on);
  }, []);
  return unlocked;
}

export default function PortfolioUnlock() {
  const unlocked = usePortfolioUnlocked();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");

  const phoneOk = phone.replace(/\D/g, "").length >= 10;
  const canSend = name.trim().length > 0 && emailOk(email) && phoneOk;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!canSend || status === "sending") return;
    setStatus("sending");
    const services = ["Real estate portfolio (Meta Ads)"];
    const goal = "Download real estate portfolio";
    const api = fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ services, goal, role, name, email, phone, company, website, idea: "Requested the real estate Meta Ads portfolio PDF" }),
    }).then((r) => r.ok).catch(() => false);
    const netlify = fetch("/__forms.html", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ "form-name": "portfolio", website, name, email, phone, company, role }).toString(),
    }).then((r) => r.ok).catch(() => false);
    const [apiOk, netlifyOk] = await Promise.all([api, netlify]);
    if (!apiOk && !netlifyOk) { setStatus("error"); return; }
    const w = window as unknown as { dataLayer?: unknown[] };
    (w.dataLayer = w.dataLayer || []).push({ event: "generate_lead", lead_source: "real_estate_portfolio" });
    try { localStorage.setItem(STORE, "1"); } catch {}
    window.dispatchEvent(new Event("portfolio-unlocked"));
    setStatus("idle");
  }

  if (unlocked) {
    return (
      <div className="flex flex-col gap-5 rounded-[24px] border border-line bg-white p-6 shadow-[0_24px_60px_-30px_rgba(20,30,38,0.35)] sm:p-8">
        <span aria-hidden className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand"><FileText className="h-6 w-6" strokeWidth={1.8} /></span>
        <div className="flex flex-col gap-2">
          <h2 className="text-[26px] font-bold leading-tight tracking-tight">Your portfolio is ready.</h2>
          <p className="text-[15px] leading-relaxed text-body">Thanks. The full 11-page PDF is below. We&apos;ll also follow up within 24 hours, Monday to Saturday.</p>
        </div>
        <a href={PORTFOLIO_PDF} download className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 font-semibold text-white transition-colors hover:bg-[#0F47A8]">
          <Download className="h-[18px] w-[18px]" strokeWidth={2} /> Download the PDF
        </a>
        <a href={PORTFOLIO_PDF} target="_blank" rel="noreferrer" className="text-center text-sm font-semibold text-ink underline-offset-4 hover:text-brand hover:underline">Open it in a new tab</a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5 rounded-[24px] border border-line bg-white p-6 shadow-[0_24px_60px_-30px_rgba(20,30,38,0.35)] sm:p-8">
      <div className="flex flex-col gap-2">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand"><Lock className="h-3.5 w-3.5" strokeWidth={2.2} /> Free PDF · 11 pages</span>
        <h2 className="text-[26px] font-bold leading-tight tracking-tight">Submit the form for the PDF</h2>
        <p className="text-[15px] leading-relaxed text-body">Get the full portfolio: leads and cost per lead by city and project, Ads Manager screenshots, and how we would start with your project.</p>
      </div>

      <div className="grid gap-4">
        <label className="flex flex-col gap-1.5 text-sm font-medium" htmlFor="p-name">
          Your name
          <input id="p-name" required autoComplete="name" placeholder="Priya Sharma" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={touched && !name.trim()} className={field} />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium" htmlFor="p-phone">
          WhatsApp number
          <input id="p-phone" type="tel" required autoComplete="tel" placeholder="+91 98765 43210" value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={touched && !phoneOk} className={field} />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium" htmlFor="p-email">
          Work email
          <input id="p-email" type="email" required autoComplete="email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={touched && !emailOk(email)} className={field} />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium" htmlFor="p-company">
          Company or project <span className="sr-only">(optional)</span>
          <input id="p-company" autoComplete="organization" placeholder="Optional" value={company} onChange={(e) => setCompany(e.target.value)} className={field} />
        </label>
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-1.5 text-sm font-medium">You are a</legend>
          <div className="flex flex-wrap gap-2">
            {ROLES.map((r) => (
              <button key={r} type="button" aria-pressed={role === r} onClick={() => setRole(r)}
                className={`rounded-full border px-3.5 py-2 text-[13px] font-medium transition-colors ${role === r ? "border-brand bg-brand text-white" : "border-line-strong bg-white text-ink hover:border-brand"}`}>
                {r}
              </button>
            ))}
          </div>
        </fieldset>
        <label aria-hidden className="absolute -left-[9999px]" htmlFor="p-website">
          Website
          <input id="p-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>

      {touched && !canSend && <p role="alert" className="text-sm text-[#D93025]">Please add your name, a valid email and a 10-digit number.</p>}
      {status === "error" && <p role="alert" className="text-sm text-[#D93025]">That didn&apos;t go through. Please try again, or message us on WhatsApp.</p>}

      <button type="submit" disabled={status === "sending"} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 font-semibold text-white transition-colors hover:bg-[#0F47A8] disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Get the PDF"}
      </button>
      <p className="text-xs leading-relaxed text-subtle">We use your details only to send the portfolio and follow up about your project. No spam.</p>
    </form>
  );
}

/** Blurred page previews; the lock note changes once the form is sent. */
export function PortfolioPreviews({ pages }: { pages: { src: string; title: string }[] }) {
  const unlocked = usePortfolioUnlocked();
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {pages.map((p) => (
        <figure key={p.src} className="group relative overflow-hidden rounded-2xl border border-line bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.src} alt="" width={1201} height={675} loading="lazy" className="block aspect-[16/9] w-full select-none object-cover" draggable={false} />
          <figcaption className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white/55 p-4 text-center">
            <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white">
              {unlocked ? <Download className="h-[18px] w-[18px]" strokeWidth={2} /> : <Lock className="h-[18px] w-[18px]" strokeWidth={2} />}
            </span>
            <span className="rounded-full bg-white px-3 py-1 text-[13px] font-semibold text-ink shadow-sm">{p.title}</span>
            {unlocked ? (
              <a href={PORTFOLIO_PDF} target="_blank" rel="noreferrer" className="text-xs font-semibold text-brand underline-offset-4 hover:underline">Open in the PDF</a>
            ) : (
              <span className="text-xs font-medium text-ink/80">Submit the form for the PDF</span>
            )}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
