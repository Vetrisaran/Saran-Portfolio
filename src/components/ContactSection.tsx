import { FormEvent, useState } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { PORTFOLIO_ASSETS, PROFILE } from "../data/portfolioData";
import { AmbientVideo } from "./AmbientVideo";
import { RevealDivider, RevealItem, RevealSection, SectionHeading } from "./RevealSection";

export function ContactSection() {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copiedField, setCopiedField] = useState<"email" | "phone" | "draft" | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const copyValue = async (value: string, field: "email" | "phone" | "draft") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Clipboard fallback ignored if blocked by browser permissions
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const formattedSubject = subject.trim() || `Portfolio Inquiry from ${name.trim() || "Visitor"}`;
    const formattedBody = [
      `Name: ${name.trim()}`,
      `Email: ${senderEmail.trim()}`,
      "",
      message.trim(),
    ].join("\n");

    const mailtoHref = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
      formattedSubject
    )}&body=${encodeURIComponent(formattedBody)}`;

    setSubmittedNotice(true);
    window.location.href = mailtoHref;
  };

  return (
    <RevealSection id="contact" className="relative overflow-hidden py-16 sm:py-20">
      <RevealDivider />

      {/* Subtle ambient left-video backdrop */}
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/2 opacity-15 lg:block">
        <AmbientVideo
          src={PORTFOLIO_ASSETS.aboutVideoOptMp4}
          webmSrc={PORTFOLIO_ASSETS.aboutVideoOptWebm}
          fallbackSrc={PORTFOLIO_ASSETS.aboutVideo}
          poster={PORTFOLIO_ASSETS.aboutPoster}
          width={1920}
          height={1080}
          ariaLabel="Ambient contact backdrop"
          priority="lazy"
          preload="none"
          className="object-cover object-left blur-[3px]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(6,5,6,0.55) 0%, #060506 88%), linear-gradient(180deg, #060506 0%, transparent 25%, transparent 75%, #060506 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="09 · Contact & Resume"
          title="Contact"
          subtitle="Seeking an entry-level Software Engineer role. Connect via phone, email, LinkedIn, GitHub, or download my resume."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Contact Channels & Resume Card */}
          <div className="space-y-5 lg:col-span-5">
            <RevealItem delay={100}>
              <div className="cinematic-card rounded-2xl p-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4476E]">
                Direct Channels
              </p>

              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#8B1E3F]/25 bg-[#0A0608] p-3.5">
                  <a
                    href={`mailto:${PROFILE.contact.email}`}
                    className="flex min-w-0 items-center gap-3 text-sm text-[#F6F1EE] transition hover:text-[#D4476E]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#D4476E]" />
                    <span className="truncate">{PROFILE.contact.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue(PROFILE.contact.email, "email")}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#8B1E3F]/35 px-2.5 py-1 font-mono text-[11px] text-[#C8BFC2] transition hover:border-[#D4476E] hover:text-white"
                  >
                    {copiedField === "email" ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#8B1E3F]/25 bg-[#0A0608] p-3.5">
                  <a
                    href={`tel:${PROFILE.contact.phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-3 text-sm text-[#F6F1EE] transition hover:text-[#D4476E]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#D4476E]" />
                    <span>{PROFILE.contact.phone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue(PROFILE.contact.phone, "phone")}
                    aria-label="Copy phone number"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#8B1E3F]/35 px-2.5 py-1 font-mono text-[11px] text-[#C8BFC2] transition hover:border-[#D4476E] hover:text-white"
                  >
                    {copiedField === "phone" ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={PROFILE.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#8B1E3F]/25 bg-[#0A0608] p-3.5 text-sm text-[#F6F1EE] transition hover:border-[#D4476E]"
                >
                  <span className="flex items-center gap-3">
                    <Linkedin className="h-4 w-4 text-[#D4476E]" />
                    <span>{PROFILE.contact.linkedinLabel}</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#92868A]" />
                </a>

                <a
                  href={PROFILE.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#8B1E3F]/25 bg-[#0A0608] p-3.5 text-sm text-[#F6F1EE] transition hover:border-[#D4476E]"
                >
                  <span className="flex items-center gap-3">
                    <Github className="h-4 w-4 text-[#D4476E]" />
                    <span>{PROFILE.contact.githubLabel}</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#92868A]" />
                </a>
              </div>
            </div>
            </RevealItem>

            <RevealItem delay={220}>
              <div className="cinematic-card rounded-2xl p-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4476E]">
                Resume Document
              </p>
              <p className="mt-2 text-sm text-[#C8BFC2]">
                Download or preview the latest copy of my verified resume PDF.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={PORTFOLIO_ASSETS.resumePdf}
                  download="Saran_R_Resume.pdf"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B1E3F] to-[#63132B] px-4 py-2.5 text-xs font-semibold text-white transition hover:from-[#B82952] hover:to-[#8B1E3F]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download PDF</span>
                </a>
                <a
                  href={PORTFOLIO_ASSETS.resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#8B1E3F]/50 bg-[#0A0608] px-4 py-2.5 text-xs font-semibold text-[#F6F1EE] transition hover:border-[#D4476E]"
                >
                  <FileText className="h-4 w-4 text-[#D4476E]" />
                  <span>Preview</span>
                </a>
              </div>
              </div>
            </RevealItem>
          </div>

          {/* Interactive Contact Form */}
          <RevealItem delay={180} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="cinematic-card h-full rounded-3xl p-6 sm:p-8"
            >
            <h3 className="font-serif text-2xl font-semibold text-[#F6F1EE]">
              Send a Message
            </h3>
            <p className="mt-1.5 text-sm text-[#C8BFC2]">
              Compose an inquiry below to open your email client addressed directly to{" "}
              <span className="text-[#F6F1EE]">{PROFILE.contact.email}</span>.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs uppercase tracking-wider text-[#C8BFC2]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-[#8B1E3F]/35 bg-[#090607] px-4 py-3 text-sm text-[#F6F1EE] placeholder-[#6B5E63] outline-none transition focus:border-[#D4476E] focus:ring-1 focus:ring-[#D4476E]/50"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs uppercase tracking-wider text-[#C8BFC2]"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="mt-2 w-full rounded-xl border border-[#8B1E3F]/35 bg-[#090607] px-4 py-3 text-sm text-[#F6F1EE] placeholder-[#6B5E63] outline-none transition focus:border-[#D4476E] focus:ring-1 focus:ring-[#D4476E]/50"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="block font-mono text-xs uppercase tracking-wider text-[#C8BFC2]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Entry-Level Software Engineer Opportunity"
                className="mt-2 w-full rounded-xl border border-[#8B1E3F]/35 bg-[#090607] px-4 py-3 text-sm text-[#F6F1EE] placeholder-[#6B5E63] outline-none transition focus:border-[#D4476E] focus:ring-1 focus:ring-[#D4476E]/50"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs uppercase tracking-wider text-[#C8BFC2]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share role details, interview schedule, or project questions..."
                className="mt-2 w-full resize-y rounded-xl border border-[#8B1E3F]/35 bg-[#090607] px-4 py-3 text-sm text-[#F6F1EE] placeholder-[#6B5E63] outline-none transition focus:border-[#D4476E] focus:ring-1 focus:ring-[#D4476E]/50"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B1E3F] to-[#63132B] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(139,30,63,0.4)] transition hover:from-[#B82952] hover:to-[#8B1E3F]"
              >
                <Send className="h-4 w-4" />
                <span>Compose Email</span>
              </button>

              {submittedNotice && (
                <button
                  type="button"
                  onClick={() =>
                    copyValue(
                      `To: ${PROFILE.contact.email}\nSubject: ${subject}\nFrom: ${name} (${senderEmail})\n\n${message}`,
                      "draft"
                    )
                  }
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#E8B4C2] underline-offset-4 hover:underline"
                >
                  {copiedField === "draft" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Draft copied to clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Mail app didn&apos;t open? Copy message</span>
                    </>
                  )}
                </button>
              )}
            </div>
            </form>
          </RevealItem>
        </div>
      </div>
    </RevealSection>
  );
}
