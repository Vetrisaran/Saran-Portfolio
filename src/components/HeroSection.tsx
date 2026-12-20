import { useEffect, useState } from "react";
import { ArrowDownRight, Download, FileText, Github, Linkedin, Mail } from "lucide-react";
import { PORTFOLIO_ASSETS, PROFILE } from "../data/portfolioData";
import { AmbientVideo } from "./AmbientVideo";

export function HeroSection() {
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 1024px)").matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen scroll-mt-0 items-center overflow-hidden bg-[#060506] pt-24 pb-16 lg:pt-20 lg:pb-0"
    >
      {/* Desktop full-bleed cinematic right-aligned video stage shortened from top to clear navbar */}
      {isDesktop && (
        <div
          className="hero-portrait-enter pointer-events-none absolute inset-x-0 top-20 bottom-0"
          style={{ animationDelay: "80ms" }}
        >
          <div className="absolute inset-y-0 right-0 w-[68%] overflow-hidden">
            <AmbientVideo
              src={PORTFOLIO_ASSETS.heroVideoOptMp4}
              webmSrc={PORTFOLIO_ASSETS.heroVideoOptWebm}
              fallbackSrc={PORTFOLIO_ASSETS.heroVideo}
              poster={PORTFOLIO_ASSETS.heroPoster}
              width={1918}
              height={1080}
              ariaLabel="Cinematic portrait of Saran R"
              priority="high"
              preload="auto"
              className="object-cover object-right brightness-[1.18] contrast-[0.94] saturate-[1.04]"
            />
            {/* Subtle studio fill-light softening harsh cheek & under-eye shadows while keeping black backdrop pure */}
            <div
              className="pointer-events-none absolute inset-0 mix-blend-soft-light"
              style={{
                background:
                  "radial-gradient(ellipse 14% 18% at calc(100% - 48vh) 31%, rgba(255, 236, 224, 0.18) 0%, rgba(255, 228, 214, 0.06) 55%, transparent 100%)",
              }}
            />
            {/* Gentle localized skin-texture softening retaining realistic facial details */}
            <div
              className="pointer-events-none absolute inset-0 opacity-35"
              style={{
                backdropFilter: "blur(0.45px)",
                WebkitBackdropFilter: "blur(0.45px)",
                maskImage:
                  "radial-gradient(ellipse 10% 13% at calc(100% - 48vh) 31%, black 0%, transparent 100%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 10% 13% at calc(100% - 48vh) 31%, black 0%, transparent 100%)",
              }}
            />
          </div>
          {/* Seamless obsidian & burgundy edge vignettes preserving clear space on the left */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #060506 0%, #060506 36%, rgba(6,5,6,0.72) 50%, rgba(6,5,6,0.08) 70%, transparent 84%, rgba(6,5,6,0.12) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,5,6,0.22) 0%, transparent 10%, transparent 82%, #060506 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 78% 45%, rgba(139,30,63,0.12) 0%, transparent 52%)",
            }}
          />
        </div>
      )}

      {/* Subtle ambient burgundy glow */}
      <div className="pointer-events-none absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-[#8B1E3F]/15 blur-[120px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Mobile & Tablet portrait card (portrait on right, crisp responsive aspect) */}
        {!isDesktop && (
          <div
            className="hero-portrait-enter relative mx-auto w-full max-w-xl overflow-hidden rounded-2xl border border-[#8B1E3F]/35 bg-[#0A0708] shadow-[0_24px_70px_rgba(0,0,0,0.9)]"
            style={{ animationDelay: "60ms" }}
          >
            <div className="relative aspect-video w-full">
              <AmbientVideo
                src={PORTFOLIO_ASSETS.heroVideoOptMp4}
                webmSrc={PORTFOLIO_ASSETS.heroVideoOptWebm}
                fallbackSrc={PORTFOLIO_ASSETS.heroVideo}
                poster={PORTFOLIO_ASSETS.heroPoster}
                width={1918}
                height={1080}
                ariaLabel="Cinematic portrait of Saran R"
                priority="high"
                preload="auto"
                showControls
                controlsPosition="bottom-left"
                className="object-cover object-right brightness-[1.18] contrast-[0.94] saturate-[1.04]"
              />
              <div
                className="pointer-events-none absolute inset-0 mix-blend-soft-light"
                style={{
                  background:
                    "radial-gradient(ellipse 15% 20% at 73% 31%, rgba(255, 236, 224, 0.18) 0%, rgba(255, 228, 214, 0.06) 55%, transparent 100%)",
                }}
              />
            </div>
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(6,5,6,0.45) 0%, transparent 40%), linear-gradient(180deg, transparent 62%, rgba(6,5,6,0.88) 100%)",
              }}
            />
            <div className="pointer-events-none absolute bottom-3 right-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4476E]">
              B.Sc. Computer Science
            </div>
          </div>
        )}

        {/* Left introduction column */}
        <div className="lg:col-span-7 xl:col-span-6">
          <div
            className="hero-enter inline-flex items-center gap-2.5 rounded-full border border-[#8B1E3F]/45 bg-[#1A0B10]/80 px-3.5 py-1.5 backdrop-blur-md"
            style={{ animationDelay: "40ms" }}
          >
            <span className="h-2 w-2 rounded-full bg-[#D4476E] shadow-[0_0_10px_#D4476E]" />
            <span className="font-mono text-xs tracking-wider text-[#F6F1EE]/90">
              B.Sc. Computer Science
            </span>
          </div>

          <h1
            className="hero-enter mt-6 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#F6F1EE] sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
            style={{ animationDelay: "140ms" }}
          >
            {PROFILE.name}
            <span className="mt-2 block bg-gradient-to-r from-[#F6F1EE] via-[#E8B4C2] to-[#C93B62] bg-clip-text font-sans text-2xl font-semibold tracking-tight text-transparent sm:text-3xl lg:text-[2rem]">
              {PROFILE.roleTitle}
            </span>
          </h1>

          <p
            className="hero-enter mt-6 max-w-xl text-base leading-relaxed text-[#C8BFC2] sm:text-lg"
            style={{ animationDelay: "250ms" }}
          >
            {PROFILE.heroIntro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              style={{ animationDelay: "340ms" }}
              className="hero-enter inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B1E3F] to-[#63132B] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(139,30,63,0.45)] transition duration-300 hover:-translate-y-0.5 hover:from-[#B82952] hover:to-[#8B1E3F]"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={PORTFOLIO_ASSETS.resumePdf}
              download="Saran_R_Resume.pdf"
              style={{ animationDelay: "430ms" }}
              className="hero-enter inline-flex items-center gap-2 rounded-full border border-[#8B1E3F]/60 bg-[#140B0F]/85 px-5 py-3 text-sm font-semibold text-[#F6F1EE] backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[#D4476E] hover:bg-[#2A0E18]"
            >
              <Download className="h-4 w-4 text-[#D4476E]" />
              <span>Download Resume</span>
            </a>

            <a
              href={PORTFOLIO_ASSETS.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              style={{ animationDelay: "520ms" }}
              className="hero-enter inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-3 text-sm font-medium text-[#C8BFC2] transition duration-300 hover:-translate-y-0.5 hover:border-[#8B1E3F]/60 hover:text-white"
            >
              <FileText className="h-4 w-4 text-[#D4476E]" />
              <span>View PDF</span>
            </a>
          </div>

          <div
            className="hero-enter mt-9 flex flex-wrap items-center gap-5 border-t border-[#8B1E3F]/25 pt-6 text-sm text-[#C8BFC2]"
            style={{ animationDelay: "580ms" }}
          >
            <a
              href={PROFILE.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition hover:text-[#F6F1EE]"
            >
              <Github className="h-4 w-4 text-[#D4476E]" />
              <span>{PROFILE.contact.githubLabel}</span>
            </a>
            <a
              href={PROFILE.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition hover:text-[#F6F1EE]"
            >
              <Linkedin className="h-4 w-4 text-[#D4476E]" />
              <span>{PROFILE.contact.linkedinLabel}</span>
            </a>
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="inline-flex items-center gap-2 transition hover:text-[#F6F1EE]"
            >
              <Mail className="h-4 w-4 text-[#D4476E]" />
              <span>{PROFILE.contact.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Desktop badge positioned cleanly on the video side */}
      <div
        className="hero-enter pointer-events-auto absolute bottom-6 right-8 z-20 hidden lg:block"
        style={{ animationDelay: "520ms" }}
      >
        <span className="rounded-full border border-[#8B1E3F]/40 bg-[#060506]/75 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C8BFC2] backdrop-blur-md">
          B.Sc. Computer Science
        </span>
      </div>
    </section>
  );
}
