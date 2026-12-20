import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { NAV_SECTIONS, PORTFOLIO_ASSETS, PROFILE } from "../data/portfolioData";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const updateScrolled = () => {
      rafId = 0;
      const next = window.scrollY > 24;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrolled);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    updateScrolled();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const sections = NAV_SECTIONS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#8B1E3F]/30 bg-[#060506]/88 py-3 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.65)]"
          : "bg-gradient-to-b from-[#060506]/90 via-[#060506]/55 to-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="group inline-flex items-center gap-2.5 text-[#F6F1EE] focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#8B1E3F]/60 bg-gradient-to-br from-[#3D0B1A] to-[#12090C] font-serif text-lg font-bold text-[#F6F1EE] shadow-[0_0_20px_rgba(139,30,63,0.35)] transition group-hover:border-[#D4476E]">
            S
          </span>
          <div className="leading-tight">
            <span className="block font-semibold tracking-wide text-[#F6F1EE]">
              {PROFILE.name}
            </span>
            <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4476E]">
              Software Engineer
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_SECTIONS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-full px-3 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4476E]/80 ${
                  isActive
                    ? "bg-[#8B1E3F]/25 text-[#F6F1EE] ring-1 ring-[#D4476E]/50 hover:text-[#D4476E] focus-visible:text-[#D4476E]"
                    : "text-[#C8BFC2] hover:bg-[#8B1E3F]/15 hover:text-[#D4476E] focus-visible:bg-[#8B1E3F]/20 focus-visible:text-[#D4476E]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PORTFOLIO_ASSETS.resumePdf}
            download="Saran_R_Resume.pdf"
            className="hidden items-center gap-2 rounded-full border border-[#8B1E3F]/70 bg-gradient-to-r from-[#8B1E3F] to-[#63132B] px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-[0_6px_24px_rgba(139,30,63,0.4)] transition hover:from-[#B82952] hover:to-[#8B1E3F] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#8B1E3F]/40 bg-[#120B0E]/90 text-[#F6F1EE] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-b border-[#8B1E3F]/30 bg-[#0A0608]/95 px-4 pb-6 pt-3 backdrop-blur-xl lg:hidden">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {NAV_SECTIONS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4476E]/80 ${
                    isActive
                      ? "bg-[#8B1E3F]/30 text-white ring-1 ring-[#D4476E]/50 hover:text-[#D4476E] focus-visible:text-[#D4476E]"
                      : "bg-white/[0.03] text-[#C8BFC2] hover:bg-[#8B1E3F]/15 hover:text-[#D4476E] focus-visible:bg-[#8B1E3F]/20 focus-visible:text-[#D4476E]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <a
            href={PORTFOLIO_ASSETS.resumePdf}
            download="Saran_R_Resume.pdf"
            onClick={() => setMobileOpen(false)}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#8B1E3F] to-[#63132B] px-4 py-2.5 text-sm font-semibold text-white"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume (PDF)</span>
          </a>
        </div>
      )}
    </header>
  );
}
