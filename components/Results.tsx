"use client";
import { useInView } from "./useInView";

const stats = [
  { value: "10 sec", label: "Median response time after install" },
  { value: "14 days", label: "Typical first reactivated booking" },
  { value: "$0", label: "Extra headcount required" },
];

export default function Results() {
  // fires only when the anchor enters the bottom 20% of the viewport
  const { ref, inView } = useInView<HTMLDivElement>("0px 0px -20% 0px");

  return (
    <section id="results" className="relative bg-charcoal py-32 px-6 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber">04 // The Fracture Line</p>
        <h2 className="mt-4 max-w-2xl text-4xl md:text-5xl font-extrabold tracking-tight text-bone">
          Half your pipeline is leaking in silence.
        </h2>
      </div>

      <div ref={ref} className="relative mx-auto mt-24 max-w-5xl">
        {/* hairline rule breaking into a fracture */}
        <div className="flex items-center" aria-hidden>
          <div className="h-px flex-1 border-t border-dashed border-bone/30" />
          <svg
            className="mx-2 h-16 w-24 text-amber"
            viewBox="0 0 96 64"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M0 32 L28 32 L40 8 L52 56 L64 20 L72 44 L96 32" strokeDasharray="4 3" />
          </svg>
          <div className="h-px flex-1 border-t border-dashed border-bone/30" />
        </div>

        {/* center anchor — the 50% Silent Leak Threshold */}
        <div className="mt-12 flex justify-center">
          <div
            className={`flex h-48 w-48 flex-col items-center justify-center border border-amber bg-amber/5 text-center ${
              inView ? "animate-elastic-pop" : "scale-0"
            }`}
          >
            <span className="text-6xl font-extrabold text-amber">50%</span>
            <span className="mt-2 px-4 font-mono text-[10px] uppercase tracking-widest text-bone/60">
              Silent Leak Threshold
            </span>
          </div>
        </div>

        <p className="mx-auto mt-10 max-w-lg text-center text-sm leading-relaxed text-bone/50">
          Roughly half of inbound leads never get a usable response. They don't
          complain — they just book with whoever answers first. That's the leak
          we seal.
        </p>

        <div className="mt-20 grid gap-px bg-bone/10 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="bg-charcoal p-8 text-center">
              <p className="font-mono text-3xl font-bold text-bone">{s.value}</p>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-bone/40">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
