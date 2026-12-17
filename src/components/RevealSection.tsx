import { ReactNode, useEffect, useRef, useState } from "react";

interface RevealSectionProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export function RevealSection({ id, children, className = "" }: RevealSectionProps) {
  return (
    <section id={id} className={className}>
      {children}
    </section>
  );
}

// Single shared lightweight fallback so instant anchor jumps never skip reveals.
const pendingChecks = new Set<() => void>();
let scrollRaf = 0;
let listenersAttached = false;

function runPendingChecks() {
  scrollRaf = 0;
  for (const check of Array.from(pendingChecks)) {
    check();
  }
}

function schedulePendingChecks() {
  if (scrollRaf) return;
  scrollRaf = window.requestAnimationFrame(runPendingChecks);
}

function attachGlobalListeners() {
  if (listenersAttached || typeof window === "undefined") return;
  listenersAttached = true;
  window.addEventListener("scroll", schedulePendingChecks, { passive: true });
  window.addEventListener("resize", schedulePendingChecks, { passive: true });
  window.addEventListener("hashchange", schedulePendingChecks);
}

function detachGlobalListenersIfEmpty() {
  if (!listenersAttached || pendingChecks.size > 0 || typeof window === "undefined") return;
  listenersAttached = false;
  window.removeEventListener("scroll", schedulePendingChecks);
  window.removeEventListener("resize", schedulePendingChecks);
  window.removeEventListener("hashchange", schedulePendingChecks);
  if (scrollRaf) {
    window.cancelAnimationFrame(scrollRaf);
    scrollRaf = 0;
  }
}

function useRevealInView(ref: React.RefObject<HTMLElement | null>): boolean {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;

    const checkInViewOrPassed = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight - 12) {
        setVisible(true);
        pendingChecks.delete(checkInViewOrPassed);
        detachGlobalListenersIfEmpty();
      }
    };

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            setVisible(true);
            observer.unobserve(entry.target);
            pendingChecks.delete(checkInViewOrPassed);
            detachGlobalListenersIfEmpty();
          }
        }
      },
      { threshold: 0.01, rootMargin: "40px 0px 20px 0px" }
    );

    observer.observe(el);
    pendingChecks.add(checkInViewOrPassed);
    attachGlobalListeners();
    const initialRaf = window.requestAnimationFrame(checkInViewOrPassed);

    return () => {
      window.cancelAnimationFrame(initialRaf);
      observer.disconnect();
      pendingChecks.delete(checkInViewOrPassed);
      detachGlobalListenersIfEmpty();
    };
  }, [ref, visible]);

  return visible;
}

interface RevealItemProps {
  children: ReactNode;
  delay?: number;
  variant?: "up" | "soft" | "divider";
  className?: string;
}

export function RevealItem({
  children,
  delay = 0,
  variant = "up",
  className = "",
}: RevealItemProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useRevealInView(ref);

  const variantClass =
    variant === "soft"
      ? "reveal-soft"
      : variant === "divider"
        ? "reveal-divider"
        : "reveal-item";

  return (
    <div
      ref={ref}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={`${variantClass} ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export function RevealDivider() {
  return (
    <RevealItem variant="divider">
      <div className="burgundy-divider mx-auto mb-12 w-[94%] max-w-[90rem] sm:mb-14" />
    </RevealItem>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-2xl ${alignment}`}>
      <RevealItem delay={0}>
        <div
          className={`group/label inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.24em] text-[#D4476E] transition-colors duration-200 hover:text-[#E86D90] ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <span className="h-px w-6 bg-[#8B1E3F] transition-colors duration-200 group-hover/label:bg-[#D4476E]" />
          <span>{eyebrow}</span>
        </div>
      </RevealItem>

      <RevealItem delay={90}>
        <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#F6F1EE] sm:text-4xl lg:text-[2.65rem]">
          {title}
        </h2>
      </RevealItem>

      {subtitle && (
        <RevealItem delay={180}>
          <p className="mt-3 text-base leading-relaxed text-[#C8BFC2]">{subtitle}</p>
        </RevealItem>
      )}
    </div>
  );
}
