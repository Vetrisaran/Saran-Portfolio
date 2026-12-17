import { Briefcase, Calendar, ExternalLink, MapPin } from "lucide-react";
import { EXPERIENCES } from "../data/portfolioData";
import { RevealDivider, RevealItem, RevealSection, SectionHeading } from "./RevealSection";

export function ExperienceSection() {
  return (
    <RevealSection id="experience" className="relative py-16 sm:py-20">
      <RevealDivider />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 · Experience & Internships"
          title="Experience & Internships"
          subtitle="Practical experience from my Graduate Trainee role at Sakthi Auto Components Ltd. (SACL) and Java Programming Internship at VaultofCodes."
        />

        <div className="relative mt-12 space-y-6 before:absolute before:left-5 before:top-4 before:bottom-4 before:hidden before:w-px before:bg-gradient-to-b before:from-[#D4476E] before:via-[#8B1E3F]/50 before:to-transparent md:before:block">
          {EXPERIENCES.map((exp, idx) => (
            <RevealItem key={exp.id} delay={idx * 140}>
              <article className="cinematic-card relative rounded-2xl p-6 sm:p-8 md:ml-12">
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className="absolute -left-[2.38rem] top-8 hidden h-4 w-4 rounded-full border-2 border-[#D4476E] bg-[#060506] shadow-[0_0_16px_rgba(212,71,110,0.75)] md:block"
              />

              <div className="flex flex-col justify-between gap-4 border-b border-[#8B1E3F]/20 pb-5 sm:flex-row sm:items-start">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#8B1E3F]/40 bg-[#2A0B15]/70 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#E8B4C2]">
                    <Briefcase className="h-3 w-3 text-[#D4476E]" />
                    <span>{exp.type}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl font-semibold text-[#F6F1EE]">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-base font-medium text-[#D4476E]">
                    {exp.organization}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-2 sm:items-end">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0A0608] px-3 py-1 font-mono text-xs text-[#F6F1EE]">
                    <Calendar className="h-3.5 w-3.5 text-[#D4476E]" />
                    {exp.period}
                  </span>

                  {exp.location && (
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#92868A]">
                      <MapPin className="h-3.5 w-3.5 text-[#8B1E3F]" />
                      {exp.location}
                    </span>
                  )}
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#C8BFC2] sm:text-base">
                {exp.highlights.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4476E]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#8B1E3F]/30 bg-[#0B0709] px-2.5 py-1 font-mono text-xs text-[#C8BFC2]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={exp.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#8B1E3F]/60 bg-[#250A13] px-4 py-2 text-xs font-semibold text-[#F6F1EE] transition hover:border-[#D4476E] hover:bg-[#8B1E3F]"
                >
                  <span>View Credentials</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              </article>
            </RevealItem>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
