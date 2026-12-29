"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const field =
  "h-12 w-full rounded-xl border border-line-strong bg-white px-4 text-[15px] text-ink outline-none transition-colors placeholder:text-[#9AA0A6] focus:border-brand aria-[invalid=true]:border-[#D93025]";
const BUDGETS = ["Under ₹30k", "₹30k to ₹1 lakh", "₹1 lakh+", "Not sure yet"];
const CHANNELS = ["Meta ads", "Google Ads", "Both"];

function Chips({ options, value, onPick, label }: { options: string[]; value: string; onPick: (v: string) => void; label: string }) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-1.5 text-sm font-medium">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={value === o} onClick={() => onPick(o)}
            className={`rounded-full border px-3.5 py-2 text-[13px] font-medium transition-colors ${value === o ? "border-brand bg-brand text-white" : "border-line-strong bg-white text-ink hover:border-brand"}`}>
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** Short enquiry form for the real estate Meta ads landing page. */
export default function RealEstateEnquiry() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [project, setProject] = useState("");
  const [budget, setBudget] = useState("");
  const [channel, setChannel] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const phoneOk = phone.replace(/\D/g, "").length >= 10;
  const canSend = name.trim().length > 0 && emailOk(email) && phoneOk;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!canSend || status === "sending") return;
    setStatus("sending");
    const services = channel === "Google Ads" ? ["Google Ads (real estate)"] : channel === "Both" ? ["Meta Ads (real estate)", "Google Ads (real estate)"] : ["Meta Ads (real estate)"];
    const goal = "Get more leads or enquiries";
    const idea = project ? `Project and locality: ${project}` : "Real estate Meta ads enquiry";
    const api = fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ services, goal, budget: budget ? `Monthly ad budget: ${budget}` : "", name, email, phone, company: project, idea, website }),
    }).then((r) => r.ok).catch(() => false);
    const netlify = fetch("/__forms.html", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ "form-name": "real-estate", website, name, email, phone, project, budget, channel }).toString(),
    }).then((r) => r.ok).catch(() => false);
    const [apiOk, netlifyOk] = await Promise.all([api, netlify]);
    if (!apiOk && !netlifyOk) { setStatus("error"); return; }
    const w = window as unknown as { dataLayer?: unknown[] };
    (w.dataLayer = w.dataLayer || []).push({ event: "generate_lead", lead_source: "real_estate_meta_ads" });
    setStatus("sent");
  }

  const card = "flex flex-col gap-5 rounded-[24px] border border-line bg-white p-6 text-ink shadow-[0_24px_60px_-30px_rgba(20,30,38,0.35)] sm:p-8";

  if (status === "sent") {
    return (
      <div className={card} role="status">
        <CheckCircle2 className="h-10 w-10 text-brand" strokeWidth={1.8} />
        <h2 className="text-[26px] font-bold leading-tight tracking-tight">Thanks, {name.split(" ")[0]}.</h2>
        <p className="text-[15px] leading-relaxed text-body">We&apos;ll reply within 24 hours, Monday to Saturday, with a target cost per lead for your project.</p>
        <a href={site.introCallUrl} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center justify-center rounded-full bg-brand px-6 font-semibold text-white hover:bg-[#0F47A8]">Book a free 15-min call now</a>
        <a href={whatsappLink("Hi Tythas, I just sent the real estate enquiry form.")} target="_blank" rel="noreferrer" className="text-center text-sm font-semibold text-ink underline-offset-4 hover:text-brand hover:underline">Or message us on WhatsApp</a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className={card}>
      <div className="flex flex-col gap-2">
        <h2 className="text-[24px] font-bold leading-tight tracking-tight sm:text-[26px]">Get a target cost per lead for your project</h2>
        <p className="text-[15px] leading-relaxed text-body">Free. We compare your project with the closest one we have run and reply within 24 hours.</p>
      </div>
      <div className="grid gap-4">
        <label className="flex flex-col gap-1.5 text-sm font-medium" htmlFor="re-name">
          Your name
          <input id="re-name" required autoComplete="name" placeholder="Priya Sharma" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={touched && !name.trim()} className={field} />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-sm font-medium" htmlFor="re-phone">
            WhatsApp number
            <input id="re-phone" type="tel" required autoComplete="tel" placeholder="+91 98765 43210" value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={touched && !phoneOk} className={field} />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium" htmlFor="re-email">
            Email
            <input id="re-email" type="email" required autoComplete="email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={touched && !emailOk(email)} className={field} />
          </label>
        </div>
        <label className="flex flex-col gap-1.5 text-sm font-medium" htmlFor="re-project">
          Project and locality
          <input id="re-project" placeholder="e.g. 2 and 3 BHK in Wakad, Pune" value={project} onChange={(e) => setProject(e.target.value)} className={field} />
        </label>
        <Chips label="Interested in" options={CHANNELS} value={channel} onPick={setChannel} />
        <Chips label="Monthly ad budget" options={BUDGETS} value={budget} onPick={setBudget} />
        <label aria-hidden className="absolute -left-[9999px]" htmlFor="re-website">
          Website
          <input id="re-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>
      {touched && !canSend && <p role="alert" className="text-sm text-[#D93025]">Please add your name, a valid email and a 10-digit number.</p>}
      {status === "error" && <p role="alert" className="text-sm text-[#D93025]">That didn&apos;t go through. Please try again, or message us on WhatsApp.</p>}
      <button type="submit" disabled={status === "sending"} className="inline-flex h-12 items-center justify-center rounded-full bg-brand px-6 font-semibold text-white transition-colors hover:bg-[#0F47A8] disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Get my target cost"}
      </button>
      <p className="text-xs leading-relaxed text-subtle">We use your details only to reply about your project. No spam.</p>
    </form>
  );
}
