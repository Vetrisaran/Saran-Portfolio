import { BookOpen, Sparkles } from "lucide-react";
import { PORTFOLIO_ASSETS, TECHNICAL_TRAINING } from "../data/portfolioData";
import { AmbientVideo } from "./AmbientVideo";
import { RevealDivider, RevealItem, RevealSection, SectionHeading } from "./RevealSection";

export function TrainingSection() {
  return (
    <RevealSection id="training" className="relative py-16 sm:py-20">
      <RevealDivider />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealItem variant="soft" delay={60}>
          <div className="relative overflow-hidden rounded-3xl border border-[#8B1E3F]/40 bg-[#0A0608] p-6 shadow-[0_30px_90px_-24px_rgba(0,0,0,0.95)] sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left column: About portrait video cropped cleanly to remove empty black right half */}
              <div className="flex justify-center lg:col-span-4 lg:justify-start">
                <div className="relative w-full max-w-[360px] overflow-hidden rounded-2xl border border-[#8B1E3F]/35 bg-[#090607] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)]">
                  <div className="aspect-square w-full">
                    <AmbientVideo
                      src={PORTFOLIO_ASSETS.aboutVideoOptMp4}
                      webmSrc={PORTFOLIO_ASSETS.aboutVideoOptWebm}
                      fallbackSrc={PORTFOLIO_ASSETS.aboutVideo}
                      poster={PORTFOLIO_ASSETS.aboutPoster}
                      width={1920}
                      height={1080}
                      ariaLabel="Portrait video of Saran R"
                      priority="lazy"
                      preload="none"
                      className="object-cover object-left brightness-125"
                    />
                  </div>
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 74%, rgba(6,5,6,0.58) 100%)",
                    }}
                  />
                </div>
              </div>

              {/* Right column: Technical Training content */}
              <div className="relative z-10 lg:col-span-8">
                <SectionHeading
                  eyebrow="06 · Technical Training"
                  title={TECHNICAL_TRAINING.program}
                />

                <RevealItem delay={160}>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#8B1E3F]/60 bg-[#3D0B1A]/60 px-3.5 py-1 text-xs font-semibold text-[#F6F1EE]">
                      <BookOpen className="h-3.5 w-3.5 text-[#D4476E]" />
                      {TECHNICAL_TRAINING.institute}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/50 px-3 py-1 font-mono text-xs text-[#D4476E]">
                      <Sparkles className="h-3 w-3" />
                      {TECHNICAL_TRAINING.period}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-[#8B1E3F]/40 bg-[#180A0F]/80 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#E8B4C2]">
                      {TECHNICAL_TRAINING.classification}
                    </span>
                  </div>
                </RevealItem>

                <RevealItem delay={260}>
                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#C8BFC2]">
                    {TECHNICAL_TRAINING.description}
                  </p>
                </RevealItem>
              </div>
            </div>
          </div>
        </RevealItem>
      </div>
    </RevealSection>
  );
}
