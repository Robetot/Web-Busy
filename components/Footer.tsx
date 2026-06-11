export default function Footer() {
  return (
    <footer className="border-t border-bone/10 bg-ink px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <p className="font-mono text-xs tracking-tighter text-bone/60">
          WEB<span className="text-amber">_</span>BUSY
        </p>
        <p className="font-mono text-[10px] uppercase tracking-widest text-bone/30">
          © {new Date().getFullYear()} Web Busy — AI Automation &amp; Lead Reactivation
        </p>
        <div className="flex gap-8">
          <a
            href="#"
            className="font-mono text-[10px] uppercase tracking-widest text-bone/30 opacity-60 hover:opacity-100 transition-opacity duration-700"
          >
            Privacy
          </a>
          <a
            href="#"
            className="font-mono text-[10px] uppercase tracking-widest text-bone/30 opacity-60 hover:opacity-100 transition-opacity duration-700"
          >
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
