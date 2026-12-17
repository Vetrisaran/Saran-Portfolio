import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

interface AmbientVideoProps {
  src: string;
  ariaLabel: string;
  className?: string;
  preload?: "auto" | "metadata" | "none";
  showControls?: boolean;
  controlsPosition?: "bottom-left" | "bottom-right";
}

export function AmbientVideo({
  src,
  ariaLabel,
  className = "",
  preload = "metadata",
  showControls = false,
  controlsPosition = "bottom-right",
}: AmbientVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPausedByUser, setIsPausedByUser] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      video.pause();
      setIsPausedByUser(true);
      return;
    }

    const attemptPlay = () => {
      if (!isPausedByUser) {
        void video.play().catch(() => {
          // Autoplay fallback handled by muted + playsInline attributes
        });
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            attemptPlay();
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(video);
    video.addEventListener("loadeddata", attemptPlay);

    return () => {
      observer.disconnect();
      video.removeEventListener("loadeddata", attemptPlay);
    };
  }, [isPausedByUser]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      setIsPausedByUser(false);
      void video.play().catch(() => {});
    } else {
      setIsPausedByUser(true);
      video.pause();
    }
  };

  const posClass = controlsPosition === "bottom-left" ? "left-4 bottom-4" : "right-4 bottom-4";

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#060506]">
      <video
        ref={videoRef}
        src={src}
        aria-label={ariaLabel}
        muted
        autoPlay
        loop
        playsInline
        preload={preload}
        className={`h-full w-full ${className}`}
      />
      {showControls && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPausedByUser ? "Play portrait video" : "Pause portrait video"}
          className={`absolute ${posClass} z-20 inline-flex items-center gap-1.5 rounded-full border border-[#8B1E3F]/50 bg-[#060506]/75 px-3 py-1.5 font-mono text-[11px] text-[#F6F1EE]/90 backdrop-blur-md transition hover:border-[#D4476E] hover:bg-[#3D0B1A]/80`}
        >
          {isPausedByUser ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          <span>{isPausedByUser ? "Play" : "Live"}</span>
        </button>
      )}
    </div>
  );
}
