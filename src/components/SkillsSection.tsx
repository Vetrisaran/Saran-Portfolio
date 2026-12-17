import { useState } from "react";
import { Code, Database, Globe, Layers, Wrench } from "lucide-react";
import { SKILL_CATEGORIES } from "../data/portfolioData";
import { RevealDivider, RevealItem, RevealSection, SectionHeading } from "./RevealSection";

const CATEGORY_ICONS: Record<string, typeof Code> = {
  java: Code,
  sql: Database,
  jdbc: Layers,
  web: Globe,
  tools: Wrench,
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <RevealSection id="skills" className="relative py-16 sm:py-20">
      <RevealDivider />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="03 · Technical Skills"
            title="Technical Skills"
            subtitle="Organized into Java and OOP, SQL and Database Management, Frameworks & Connectivity, Web Technologies, and Tools."
          />

          <RevealItem delay={220}>
            <div
              role="tablist"
              aria-label="Filter technical skills by category"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === "all"}
                onClick={() => setSelectedCategory("all")}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition duration-200 ${
                  selectedCategory === "all"
                    ? "bg-gradient-to-r from-[#8B1E3F] to-[#63132B] text-white shadow-[0_6px_20px_rgba(139,30,63,0.4)]"
                    : "border border-[#8B1E3F]/30 bg-[#120B0E] text-[#C8BFC2] hover:border-[#D4476E]/50 hover:text-white"
                }`}
              >
                All ({SKILL_CATEGORIES.length})
              </button>
              {SKILL_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition duration-200 ${
                    selectedCategory === cat.id
                      ? "bg-gradient-to-r from-[#8B1E3F] to-[#63132B] text-white shadow-[0_6px_20px_rgba(139,30,63,0.4)]"
                      : "border border-[#8B1E3F]/30 bg-[#120B0E] text-[#C8BFC2] hover:border-[#D4476E]/50 hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </RevealItem>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code;
            return (
              <RevealItem key={`${selectedCategory}-${category.id}`} delay={idx * 100} className="h-full">
                <article className="cinematic-card flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B1E3F]/50 bg-[#3D0B1A]/45 text-[#D4476E]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs text-[#92868A]">
                        {category.items.length} competencies
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-semibold text-[#F6F1EE]">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#C8BFC2]">
                      {category.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-[#8B1E3F]/30 bg-[#0B0709] px-2.5 py-1 font-mono text-xs text-[#E8DCE0] transition duration-200 hover:border-[#D4476E]/60 hover:bg-[#2A0B15]"
                      >
                        {skill}
                      </span>
                    ))}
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
