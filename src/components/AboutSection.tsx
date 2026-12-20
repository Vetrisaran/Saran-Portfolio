import { Award, Code2, Dumbbell, GraduationCap } from "lucide-react";
import { PORTFOLIO_ASSETS, PROFILE } from "../data/portfolioData";
import { AmbientVideo } from "./AmbientVideo";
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
  return (
    <RevealSection id="about" className="relative py-16 sm:py-20">
      <RevealDivider />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-y-6 px-4 sm:px-6 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:gap-x-10 lg:gap-y-0 lg:px-8 xl:gap-x-14">
        {/* Row 1 (Right column on desktop): About Heading */}
        <div className="lg:col-start-2 lg:row-start-1 lg:pb-2">
          <SectionHeading
            eyebrow="02 · About Me"
            title="Professional Summary"
          />
        </div>

        {/* Row 2 (Left column on desktop): Video centered in 55% LEFT column & vertically centered against 3 paragraphs */}
        <RevealItem
          variant="soft"
          delay={100}
          className="flex items-center justify-center lg:col-start-1 lg:row-start-2 lg:h-full"
        >
          <div className="relative mx-auto w-full max-w-[575px] overflow-hidden rounded-3xl border border-[#8B1E3F]/35 bg-[#090607] shadow-[0_30px_90px_-20px_rgba(0,0,0,0.95)] lg:h-[490px]">
            <div className="aspect-[16/10] w-full lg:aspect-auto lg:h-full">
              <AmbientVideo
                src={PORTFOLIO_ASSETS.aboutVideoOptMp4}
                webmSrc={PORTFOLIO_ASSETS.aboutVideoOptWebm}
                fallbackSrc={PORTFOLIO_ASSETS.aboutVideo}
                poster={PORTFOLIO_ASSETS.aboutPoster}
                width={1920}
                height={1080}
                ariaLabel="About portrait video of Saran R"
                priority="lazy"
                preload="none"
                className="object-cover object-left brightness-125"
              />
            </div>

            {/* Subtle edge blending preserving bright portrait on left and dark space on right */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(270deg, rgba(6,5,6,0.42) 0%, rgba(6,5,6,0.1) 28%, transparent 55%), linear-gradient(180deg, transparent 70%, rgba(6,5,6,0.68) 100%)",
              }}
            />

            <div className="pointer-events-none absolute bottom-4 left-4 z-10 rounded-xl border border-[#8B1E3F]/40 bg-[#080506]/80 px-3.5 py-2 backdrop-blur-md">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D4476E]">
                Saran R · Software Engineer
              </p>
              <p className="text-xs text-[#F6F1EE]/90">
                B.Sc. Computer Science · Kongu Arts and Science College
              </p>
            </div>
          </div>
        </RevealItem>

        {/* Row 2 (Right column on desktop): Complete 3-paragraph Professional Summary */}
        <div className="flex flex-col justify-center space-y-4 text-base leading-relaxed text-[#C8BFC2] lg:col-start-2 lg:row-start-2">
          {PROFILE.aboutParagraphs.map((paragraph, idx) => (
            <RevealItem key={idx} delay={110 + idx * 120}>
              <p>{paragraph}</p>
            </RevealItem>
          ))}
        </div>

        {/* Row 3 (Right column on desktop): Highlight cards */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-start-2 lg:row-start-3 lg:pt-4">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <RevealItem key={item.label} delay={100 + idx * 90}>
                <div className="cinematic-card h-full rounded-2xl p-4">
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
