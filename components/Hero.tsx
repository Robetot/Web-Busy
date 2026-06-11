"use client";
import { useEffect, useState } from "react";

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-charcoal px-6 pt-24">
      {/* faint technical grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#e8e4dc 1px, transparent 1px), linear-gradient(90deg, #e8e4dc 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative mx-auto w-full max-w-7xl">
        <p
          className={`font-mono text-xs uppercase tracking-[0.3em] text-amber transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          AI Automation // Lead Reactivation
        </p>

        <h1
          className={`mt-6 max-w-4xl text-5xl md:text-7xl font-extrabold leading-[1.05] tracking-tight text-bone transition-all duration-700 delay-150 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          Your dead leads are not dead.
          <span className="block text-amber">They are unattended.</span>
        </h1>

        <p
          className={`mt-8 max-w-xl text-lg text-bone/60 leading-relaxed transition-all duration-700 delay-300 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          We install AI engines that answer every inquiry in seconds, triage
          emergencies around the clock, and resurrect the contact list you
          already paid for — without hiring a single person.
        </p>

        <div
          className={`mt-12 flex flex-wrap items-center gap-6 transition-all duration-700 delay-500 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <a
            href="#contact"
            className="group relative overflow-hidden border border-amber px-8 py-4 font-mono text-sm uppercase tracking-widest text-amber"
          >
            <span className="absolute inset-0 origin-left scale-x-0 bg-amber transition-transform duration-500 ease-out group-hover:scale-x-100" />
            <span className="relative transition-colors duration-500 group-hover:text-charcoal">
              Claim Your Territory
            </span>
          </a>
          <a
            href="#how-it-works"
            className="font-mono text-xs uppercase tracking-widest text-bone/50 hover:text-bone transition-colors duration-300"
          >
            See the engine ↓
          </a>
        </div>
      </div>

      {/* hairline base rule */}
      <div className="absolute bottom-0 left-0 right-0 border-b border-dashed border-bone/15" />
    </section>
  );
}
