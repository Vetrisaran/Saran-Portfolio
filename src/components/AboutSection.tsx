import { Award, Code2, Dumbbell, GraduationCap } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { RevealDivider, RevealItem, RevealSection, SectionHeading } from "./RevealSection";

const HIGHLIGHTS = [
  {
    icon: GraduationCap,
    label: "B.Sc Computer Science",
    value: "7.99 CGPA",
    detail: "Kongu Arts and Science College (2022–2025)",
  },
  {
    icon: Award,
    label: "Department Honor",
    value: "Best Outgoing",
    detail: "Computer Science Department (2025)",
  },
  {
    icon: Code2,
    label: "Technical Training",
    value: "Java Full Stack",
    detail: "QSpiders / JSpiders (2026–Present)",
  },
  {
    icon: Dumbbell,
    label: "State-Level Powerlifting",
    value: "Gold & Bronze",
    detail: "Tamil Nadu Powerlifting Association (2023)",
  },
];

export function AboutSection() {
  const fullSummary = PROFILE.aboutParagraphs.join(" ");

  return (
    <RevealSection id="about" className="relative py-16 sm:py-20">
      <RevealDivider />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 · About Me"
          title="Professional Summary"
        />

        <RevealItem delay={110} className="mt-8">
          <div className="cinematic-card rounded-3xl p-6 sm:p-8 lg:p-10">
            <p className="text-base leading-relaxed text-[#C8BFC2] sm:text-lg sm:leading-8">
              {fullSummary}
            </p>
          </div>
        </RevealItem>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <RevealItem key={item.label} delay={120 + idx * 90}>
                <div className="cinematic-card h-full rounded-2xl p-5">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#8B1E3F]/45 bg-[#3D0B1A]/45 text-[#D4476E]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#92868A]">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-base font-semibold text-[#F6F1EE]">
                        {item.value}
                      </p>
                      <p className="mt-0.5 text-xs text-[#C8BFC2]">{item.detail}</p>
                    </div>
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
