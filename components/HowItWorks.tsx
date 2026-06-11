"use client";
import { useInView } from "./useInView";

type Bubble = {
  side: "left" | "right";
  speaker: string;
  text: string;
  tag?: string;
};

const script: Bubble[] = [
  {
    side: "right",
    speaker: "Homeowner — 2:47 AM",
    text: "Water heater just burst, there's water everywhere. Is anyone there??",
  },
  {
    side: "left",
    speaker: "Engine",
    text: "I'm here. Shutting this down starts with the cold water valve on top of the tank — turn it clockwise. A technician is being dispatched now.",
    tag: "EMERGENCY TRIAGE",
  },
  {
    side: "left",
    speaker: "Engine",
    text: "Marcus is en route — ETA 38 minutes. I've texted you his photo and truck number.",
  },
  {
    side: "right",
    speaker: "Homeowner — 2:49 AM",
    text: "Oh thank god. Okay, valve is off.",
  },
  {
    side: "left",
    speaker: "Engine",
    text: "Booked: emergency replacement, tomorrow 9 AM, $0 quote fee waived. Invoice and confirmation sent.",
    tag: "JOB SECURED",
  },
];

function ChatBubble({ bubble, index, inView }: { bubble: Bubble; index: number; inView: boolean }) {
  const fromLeft = bubble.side === "left";
  return (
    <div
      className={`relative flex ${fromLeft ? "justify-start md:pr-[52%]" : "justify-end md:pl-[52%]"}`}
    >
      <div
        className={`max-w-md transition-all duration-700 ease-out ${
          inView
            ? "opacity-100 translate-x-0"
            : `opacity-0 ${fromLeft ? "-translate-x-4" : "translate-x-4"}`
        }`}
        style={{ transitionDelay: `${index * 220}ms` }}
      >
        <p className={`mb-2 font-mono text-[10px] uppercase tracking-widest ${fromLeft ? "text-amber" : "text-bone/40"}`}>
          {bubble.speaker}
        </p>
        <div
          className={`border px-5 py-4 text-sm leading-relaxed ${
            fromLeft
              ? "border-amber/30 bg-amber/5 text-bone"
              : "border-bone/15 bg-bone/5 text-bone/80"
          }`}
        >
          {bubble.text}
        </div>
        {bubble.tag && (
          <span className="mt-3 inline-block animate-pulse-glow border border-amber bg-amber/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-amber">
            ● {bubble.tag}
          </span>
        )}
      </div>
    </div>
  );
}

export default function HowItWorks() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="how-it-works" className="relative bg-charcoal py-32 px-6 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber">02 // The Kinetic Script Engine</p>
        <h2 className="mt-4 max-w-2xl text-4xl md:text-5xl font-extrabold tracking-tight text-bone">
          Watch it work a 3 AM emergency.
        </h2>
        <p className="mt-4 max-w-xl text-bone/50">
          No voicemail. No “we'll call you back.” The engine answers, triages,
          and books — while your competitors sleep.
        </p>
      </div>

      <div ref={ref} className="relative mx-auto mt-20 max-w-5xl">
        {/* vertical dashed amber thread */}
        <div
          className="pointer-events-none absolute left-1/2 top-0 bottom-0 hidden md:block w-px -translate-x-1/2 border-l border-dashed border-amber/60"
          aria-hidden
        />
        <div className="flex flex-col gap-10">
          {script.map((bubble, i) => (
            <ChatBubble key={i} bubble={bubble} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
