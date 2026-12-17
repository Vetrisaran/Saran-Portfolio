import { Award, Medal, Trophy } from "lucide-react";
import { ACHIEVEMENTS } from "../data/portfolioData";
import { RevealDivider, RevealItem, RevealSection, SectionHeading } from "./RevealSection";

const ACHIEVEMENT_ICONS = [Trophy, Award, Medal];

export function AchievementsSection() {
  return (
    <RevealSection id="achievements" className="relative py-16 sm:py-20">
      <RevealDivider />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="08 · Certifications & Achievements"
          title="Certifications & Achievements"
          subtitle="Academic award, Vedic Mathematics certification, and state-level powerlifting medals."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ACHIEVEMENT_ICONS[idx % ACHIEVEMENT_ICONS.length];
            return (
              <RevealItem key={item.id} delay={idx * 120} className="h-full">
                <article className="cinematic-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#8B1E3F]/50 bg-[#3D0B1A]/55 text-[#D4476E]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full border border-[#8B1E3F]/40 bg-[#250A13]/70 px-3 py-1 font-mono text-xs text-[#E8B4C2]">
                        {item.year}
                      </span>
                    </div>

                    <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4476E]">
                      {item.badge}
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#F6F1EE]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#92868A]">
                      {item.issuer}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#C8BFC2]">
                      {item.description}
                    </p>
                  </div>
                </article>
              </RevealItem>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
