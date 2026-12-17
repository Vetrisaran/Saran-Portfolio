import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Cpu, FolderGit2, Github, Layers, X } from "lucide-react";
import { PROJECTS, ProjectItem } from "../data/portfolioData";
import { RevealDivider, RevealItem, RevealSection, SectionHeading } from "./RevealSection";

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProject]);

  return (
    <RevealSection id="projects" className="relative py-16 sm:py-20">
      <RevealDivider />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 · Key Projects"
          title="Key Projects"
          subtitle="Projects built using IoT/Arduino hardware integration and Java web technologies."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PROJECTS.map((project, index) => {
            const Icon = index === 0 ? Layers : Cpu;
            return (
              <RevealItem key={project.id} delay={index * 140} className="h-full">
                <article className="cinematic-card group flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="inline-flex items-center gap-2.5">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#8B1E3F]/50 bg-[#3D0B1A]/50 text-[#D4476E] transition-transform duration-300 group-hover:scale-105">
                          <Icon className="h-5 w-5" />
                        </span>
                      <div>
                        <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#D4476E]">
                          {project.category}
                        </span>
                        <span className="font-mono text-xs text-[#92868A]">
                          {project.period}
                        </span>
                      </div>
                    </div>

                    <span className="font-mono text-xs text-[#92868A]">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif text-2xl font-semibold leading-snug text-[#F6F1EE] transition group-hover:text-[#F4CBD6]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#C8BFC2] sm:text-base">
                    {project.summary}
                  </p>

                  <ul className="mt-5 space-y-2 text-sm text-[#C8BFC2]">
                    {project.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4476E]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-[#8B1E3F]/20 pt-6">
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#8B1E3F]/35 bg-[#0A0608] px-2.5 py-1 font-mono text-xs text-[#E8DCE0]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B1E3F] to-[#63132B] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_8px_24px_rgba(139,30,63,0.35)] transition hover:from-[#B82952] hover:to-[#8B1E3F]"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" />
                      <span>Inspect Details</span>
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#8B1E3F]/45 bg-[#120A0D] px-4 py-2.5 text-xs font-semibold text-[#F6F1EE] transition hover:border-[#D4476E] hover:bg-[#2A0E18]"
                    >
                      <Github className="h-3.5 w-3.5 text-[#D4476E]" />
                      <span>GitHub Profile</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
                </article>
              </RevealItem>
            );
          })}
        </div>
      </div>

      {/* Project inspection modal rendered via portal above sticky navbar */}
      {activeProject &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="cinematic-card modal-enter relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#8B1E3F]/40 bg-[#0D080A] text-[#C8BFC2] transition hover:border-[#D4476E] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="block pr-12 font-mono text-xs uppercase tracking-[0.2em] text-[#D4476E]">
              {activeProject.category} · {activeProject.period}
            </span>
            <h3
              id="project-modal-title"
              className="mt-2 pr-10 font-serif text-2xl font-semibold text-[#F6F1EE] sm:text-3xl"
            >
              {activeProject.title}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-[#C8BFC2] sm:text-base">
              {activeProject.summary}
            </p>

            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4476E]">
                Project Details
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#E8DCE0]">
                {activeProject.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4476E]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4476E]">
                Technology Stack
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#8B1E3F]/40 bg-[#250A13]/60 px-3 py-1 font-mono text-xs text-[#F6F1EE]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[#8B1E3F]/20 pt-5">
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-[#C8BFC2] transition hover:text-white"
              >
                Close
              </button>
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B1E3F] to-[#63132B] px-5 py-2 text-xs font-semibold text-white transition hover:from-[#B82952] hover:to-[#8B1E3F]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>View on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </RevealSection>
  );
}
