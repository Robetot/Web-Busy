"use client";
import { useInView } from "./useInView";

const capabilities = [
  {
    code: "SYS.01",
    title: "Lead Reactivation Engine",
    desc: "Your CRM is a graveyard of paid-for contacts. We run AI-personalized SMS and email sequences that resurrect dormant leads into booked appointments — typically within 14 days.",
    span: "md:col-span-7",
  },
  {
    code: "SYS.02",
    title: "24/7 AI Response",
    desc: "Every call, form, and DM answered in under 10 seconds, around the clock. Speed-to-lead is the single biggest conversion lever — we make it instant.",
    span: "md:col-span-5",
  },
  {
    code: "SYS.03",
    title: "Emergency Triage",
    desc: "The engine separates a burst pipe from a tire-kicker, dispatches the right tech, and keeps the customer calm until help arrives.",
    span: "md:col-span-5",
  },
  {
    code: "SYS.04",
    title: "Pipeline Automation",
    desc: "Follow-ups, reviews, reschedules, no-show recovery — every manual touchpoint that leaks revenue gets wired into one automated system you never have to think about.",
    span: "md:col-span-7",
  },
];

export default function Services() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="services" className="relative bg-ink py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber">03 // The Capability Matrix</p>
        <h2 className="mt-4 max-w-2xl text-4xl md:text-5xl font-extrabold tracking-tight text-bone">
          Four systems. One installed machine.
        </h2>

        <div ref={ref} className="relative mt-20">
          {/* slicing frame lines */}
          <div
            className={`absolute top-0 left-0 right-0 h-px bg-bone/10 origin-left transition-transform duration-700 ease-out ${
              inView ? "scale-x-100" : "scale-x-0"
            }`}
          />
          <div
            className={`absolute bottom-0 left-0 right-0 h-px bg-bone/10 origin-right transition-transform duration-700 ease-out ${
              inView ? "scale-x-100" : "scale-x-0"
            }`}
          />
          <div
            className={`absolute top-0 bottom-0 left-0 w-px bg-bone/10 origin-top transition-transform duration-700 ease-out ${
              inView ? "scale-y-100" : "scale-y-0"
            }`}
          />
          <div
            className={`absolute top-0 bottom-0 right-0 w-px bg-bone/10 origin-bottom transition-transform duration-700 ease-out ${
              inView ? "scale-y-100" : "scale-y-0"
            }`}
          />

          <div className="grid md:grid-cols-12">
            {capabilities.map((cap, i) => (
              <div
                key={cap.code}
                className={`${cap.span} relative border-bone/10 p-10 md:p-14 ${
                  i < capabilities.length - 1 ? "border-b" : ""
                } ${i < 2 ? "md:border-b" : "md:border-b-0"} ${
                  i % 2 === 0 ? "md:border-r" : ""
                }`}
              >
                <div className={inView ? "animate-reveal-delayed" : "opacity-0"}>
                  <p className="font-mono text-xs tracking-widest text-amber">{cap.code}</p>
                  <h3 className="mt-4 text-2xl font-bold text-bone">{cap.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-bone/50">{cap.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
