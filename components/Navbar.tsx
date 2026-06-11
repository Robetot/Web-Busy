"use client";
import { useState } from "react";

const links = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Capabilities", href: "#services" },
  { label: "The Leak", href: "#results" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-bone/10 bg-charcoal/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <a href="#" className="font-mono text-lg font-bold tracking-tighter text-bone">
          WEB<span className="text-amber">_</span>BUSY
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-xs uppercase tracking-widest text-bone/50 hover:text-amber transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center border border-amber px-5 py-2 font-mono text-xs uppercase tracking-widest text-amber hover:bg-amber hover:text-charcoal transition-colors duration-300"
        >
          Secure Territory
        </a>

        <button
          className="md:hidden text-bone/70 hover:text-bone"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-bone/10 bg-charcoal px-6 py-6 flex flex-col gap-5">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-mono text-xs uppercase tracking-widest text-bone/60 hover:text-amber transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="inline-flex w-fit items-center border border-amber px-5 py-2 font-mono text-xs uppercase tracking-widest text-amber hover:bg-amber hover:text-charcoal transition-colors duration-300"
          >
            Secure Territory
          </a>
        </div>
      )}
    </header>
  );
}
