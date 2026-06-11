"use client";
import { useState } from "react";

const faqs = [
  {
    q: "Will the AI sound like a robot to my customers?",
    a: "No. The engine is trained on your trade, your tone, and your service area. Customers regularly thank it by name. The ones who do realize don't care — they got an answer at 3 AM instead of voicemail.",
  },
  {
    q: "What if I don't have a big lead list to reactivate?",
    a: "Every business that's been operating more than a year has more dormant contacts than they think — old quotes, no-shows, past customers, unconverted form fills. We audit the list first; if there's nothing to reactivate, we tell you before you pay anything.",
  },
  {
    q: "How long does installation take?",
    a: "Most installs go live in 7–10 days. We handle the wiring — your CRM, phone lines, and forms — and you approve the scripts before anything goes out under your name.",
  },
  {
    q: "What does it cost?",
    a: "Pricing depends on territory and call volume, but every engagement starts the same way: a free pipeline audit that shows exactly what the silent leak is costing you. If the math doesn't work, we both walk away.",
  },
  {
    q: "Do you work with my industry?",
    a: "We specialize in service businesses where speed-to-lead decides who wins the job — plumbing, HVAC, roofing, electrical, restoration, and adjacent trades. One operator per territory.",
  },
];

function Row({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-bone/10">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-6 py-7 text-left group"
        aria-expanded={open}
      >
        <span className="text-lg md:text-xl font-semibold text-bone group-hover:text-amber transition-colors duration-300">
          {q}
        </span>
        <span
          className={`shrink-0 font-mono text-2xl text-amber transition-transform duration-300 ${
            open ? "rotate-45" : "rotate-0"
          }`}
          aria-hidden
        >
          +
        </span>
      </button>
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pb-7 max-w-2xl text-sm leading-relaxed text-bone/50">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="bg-ink py-32 px-6">
      <div className="mx-auto max-w-4xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber">05 // Objections, Handled</p>
        <h2 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight text-bone">
          Asked before. Answered straight.
        </h2>

        <div className="mt-16 border-t border-bone/10">
          {faqs.map((f) => (
            <Row key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
