"use client";
import { useState } from "react";
import Link from "next/link";

const SAMPLES = [
  { tab: "Exit fee", before: "Either party may terminate on thirty (30) days' notice, provided that Client pays ", mark: "fifty percent (50%) of the remaining Contract Value", after: ".", risk: "High risk", note: "Leaving early still costs you half of what is left." },
  { tab: "Renewal", before: "This Agreement ", mark: "renews for successive 12-month terms", after: " unless cancelled sixty (60) days before expiry.", risk: "Medium risk", note: "Miss the window and you pay for another year." },
  { tab: "Your work", before: "Contractor assigns to Client ", mark: "all inventions conceived during the term, whether or not related", after: " to the Services.", risk: "Critical risk", note: "Your side projects could belong to the client." },
];
const CLAUSES = ["Auto-renewal", "Exit fees", "Indemnity", "IP assignment", "Non-compete", "Late payment", "Arbitration", "Hidden charges"];
const STEPS = [
  ["Upload it", "Drop in a PDF, Word or text file."],
  ["Read the red flags", "Risky clauses come back ranked, each with what to ask for instead."],
  ["Ask your questions", "“Can I cancel early?” is answered from your contract’s own words."],
];
const STATS = [[3, "free contracts every month"], [4, "risk levels, from low to critical"], [15, "MB largest file you can upload"]] as const;

export default function LandingPage() {
  const [i, setI] = useState(0);
  const s = SAMPLES[i];
  return (
    <main className="min-h-screen text-paper-100">
      <nav className="pill">
        <b className="font-display">ClauseClear</b>
        <div className="flex items-center gap-5">
          <a href="#how" className="hidden hover:text-highlight sm:block">How it works</a>
          <Link href="/login" className="hover:text-highlight">Log in</Link>
          <Link href="/register" className="btn btn-main !px-4 !py-1.5">Sign up</Link>
        </div>
      </nav>

      <header className="mx-auto grid min-h-[82vh] max-w-6xl items-center gap-12 px-6 py-14 lg:grid-cols-[1.1fr_1fr]">
        <div className="min-w-0">
          <h1 className="font-display text-[clamp(2.4rem,6vw,4.4rem)] font-extrabold leading-[1.12] tracking-tight">
            <span className="line">Read it.</span>
            <span className="line [animation-delay:.12s]">Mark it.</span>
            <span className="line shine">Then sign.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg text-paper-400">
            ClauseClear finds the clauses that could cost you and explains them in plain English.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/register" className="btn btn-main">Analyze a contract free</Link>
            <a href="#how" className="btn">See how it works</a>
          </div>
        </div>

        <div className="float min-w-0">
          <div className="spot card p-6 sm:p-8">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Sample clauses">
              {SAMPLES.map((x, n) => (
                <button key={x.tab} aria-pressed={n === i} onClick={() => setI(n)} className="btn !px-4 !py-1.5 text-sm aria-pressed:!bg-highlight aria-pressed:!text-ink-950">
                  {x.tab}
                </button>
              ))}
            </div>
            <div key={i} aria-live="polite">
              <div className="scan relative mt-6 overflow-hidden py-2">
                <p className="text-lg leading-loose">{s.before}<mark className="swipe">{s.mark}</mark>{s.after}</p>
              </div>
              <div className="verdict mt-5 rounded-2xl border border-redline/50 bg-redline/10 p-4">
                <b className="font-display text-sm text-redline">{s.risk}</b>
                <p className="mt-1 text-sm">{s.note}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="overflow-hidden whitespace-nowrap border-y border-ink-700 py-5 font-display text-xl text-paper-400" aria-hidden>
        <div className="marquee inline-block">
          {[...CLAUSES, ...CLAUSES].map((c, n) => <span key={n} className="mr-14">{c}<i className="ml-14 not-italic text-mark">✦</i></span>)}
        </div>
      </div>

      <section className="mx-auto grid max-w-5xl gap-8 px-6 pt-20 text-center sm:grid-cols-3">
        {STATS.map(([n, label]) => (
          <div key={label}>
            <p data-count={n} className="font-display text-6xl font-extrabold text-highlight">{n}</p>
            <p className="mt-2 text-paper-400">{label}</p>
          </div>
        ))}
      </section>

      <section id="how" className="mx-auto max-w-5xl scroll-mt-24 px-6 pt-28">
        <h2 data-reveal className="font-display text-3xl font-extrabold md:text-5xl">From upload to answers</h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {STEPS.map(([title, body], n) => (
            <li key={title} data-reveal style={{ transitionDelay: `${n * 150}ms` }}>
              <div className="spot card h-full p-7">
                <span className="font-display text-4xl font-extrabold text-mark">{n + 1}</span>
                <h3 className="mt-6 font-display text-lg">{title}</h3>
                <p className="mt-3 text-paper-400">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <footer data-reveal className="px-6 pb-12 pt-32 text-center">
        <h2 className="font-display text-3xl font-extrabold md:text-5xl">Got a contract waiting?</h2>
        <Link href="/register" className="btn btn-main mt-8 inline-block">Analyze it free</Link>
        <p className="mt-16 text-sm text-paper-400">ClauseClear explains contracts. It does not provide legal advice.</p>
      </footer>
    </main>
  );
}
