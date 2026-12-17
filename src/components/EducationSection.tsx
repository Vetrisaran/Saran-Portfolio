import { GraduationCap } from "lucide-react";
import { EDUCATION_LIST } from "../data/portfolioData";
import { RevealDivider, RevealItem, RevealSection, SectionHeading } from "./RevealSection";

export function EducationSection() {
  return (
    <RevealSection id="education" className="relative py-16 sm:py-20">
      <RevealDivider />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="07 · Education"
          title="Education"
          subtitle="Bachelor of Science in Computer Science along with HSC and SSLC academic records."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {EDUCATION_LIST.map((edu, idx) => (
            <RevealItem key={edu.id} delay={idx * 120} className="h-full">
              <article
                className={`cinematic-card flex h-full flex-col justify-between rounded-2xl p-6 ${
                  idx === 0 ? "border-[#D4476E]/45" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B1E3F]/50 bg-[#3D0B1A]/45 text-[#D4476E]">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-[#8B1E3F]/35 bg-[#0A0608] px-3 py-1 font-mono text-xs text-[#C8BFC2]">
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-xl font-semibold text-[#F6F1EE]">
                    {edu.degree}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C8BFC2]">
                    {edu.institution}
                  </p>
                  {edu.boardOrUniversity && (
                    <p className="mt-1 font-mono text-xs text-[#D4476E]">
                      {edu.boardOrUniversity}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex items-baseline justify-between border-t border-[#8B1E3F]/20 pt-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#92868A]">
                    {edu.scoreLabel}
                  </span>
                  <span className="font-serif text-2xl font-bold text-[#F6F1EE]">
                    {edu.scoreValue}
                  </span>
                </div>
              </article>
            </RevealItem>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
