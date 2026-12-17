import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { NAV_SECTIONS, PORTFOLIO_ASSETS, PROFILE } from "../data/portfolioData";

export function Footer() {
  return (
    <footer className="border-t border-[#8B1E3F]/30 bg-[#040304] py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-serif text-xl font-semibold text-[#F6F1EE]">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-[#92868A]">
            {PROFILE.subtitle}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#C8BFC2]">
          {NAV_SECTIONS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="transition hover:text-[#D4476E]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={PORTFOLIO_ASSETS.resumePdf}
            download="Saran_R_Resume.pdf"
            className="text-[#D4476E] transition hover:text-[#F6F1EE]"
          >
            Resume PDF
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#8B1E3F]/40 bg-[#0E080B] text-[#C8BFC2] transition hover:border-[#D4476E] hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#8B1E3F]/40 bg-[#0E080B] text-[#C8BFC2] transition hover:border-[#D4476E] hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.contact.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#8B1E3F]/40 bg-[#0E080B] text-[#C8BFC2] transition hover:border-[#D4476E] hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="#hero"
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#8B1E3F]/60 bg-[#3D0B1A]/60 text-[#F6F1EE] transition hover:bg-[#8B1E3F]"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
