import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

interface AmbientVideoProps {
  src: string;
  webmSrc?: string;
  fallbackSrc?: string;
  poster?: string;
  width?: number;
  height?: number;
  ariaLabel: string;
  className?: string;
  preload?: "auto" | "metadata" | "none";
  priority?: "high" | "lazy";
  showControls?: boolean;
  controlsPosition?: "bottom-left" | "bottom-right";
}

export function AmbientVideo({
  src,
  webmSrc,
  fallbackSrc,
  poster,
  width = 1920,
  height = 1080,
  ariaLabel,
  className = "",
  preload = "none",
  priority = "lazy",
  showControls = false,
  controlsPosition = "bottom-right",
}: AmbientVideoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState<boolean>(priority === "high");
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  // Listen for OS reduced-motion changes and clean up on unmount
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    setPrefersReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Lazy-load video sources only when approaching the viewport (unless priority="high")
  useEffect(() => {
    if (shouldLoad || prefersReducedMotion) return;
    const container = containerRef.current;
    if (!container) return;

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const loadObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            loadObserver.disconnect();
            break;
          }
        }
      },
      { rootMargin: "60px 0px", threshold: 0.01 }
    );

    loadObserver.observe(container);
    return () => loadObserver.disconnect();
  }, [shouldLoad, prefersReducedMotion]);

  // Play only when visible in viewport; pause immediately when off-screen
  useEffect(() => {
    if (!shouldLoad) return;
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    let inView = false;

    const syncPlayback = () => {
      if (inView && !isPausedByUser) {
        void video.play().catch(() => {
          // Autoplay fallback handled by muted + playsInline attributes
        });
      } else {
        video.pause();
      }
    };

    const playObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          inView = entry.isIntersecting;
          syncPlayback();
        }
      },
      { threshold: 0.1 }
    );

    playObserver.observe(video);
    video.addEventListener("loadeddata", syncPlayback);

    return () => {
      playObserver.disconnect();
      video.removeEventListener("loadeddata", syncPlayback);
      video.pause();
    };
  }, [shouldLoad, isPausedByUser, prefersReducedMotion]);

  const togglePlayback = () => {
    if (!shouldLoad) {
      setShouldLoad(true);
      setIsPausedByUser(false);
      return;
    }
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
  const effectivePreload = priority === "high" ? "auto" : preload;

  return (
    <div ref={containerRef} className="relative h-full w-full overflow-hidden bg-[#060506]">
      {poster && (
        <img
          src={poster}
          alt=""
          aria-hidden="true"
          width={width}
          height={height}
          loading={priority === "high" ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority === "high" ? "high" : "low"}
          className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300 ${
            isVideoReady && !prefersReducedMotion ? "opacity-0" : "opacity-100"
          } ${className}`}
        />
      )}

      {shouldLoad && !prefersReducedMotion && (
        <video
          ref={videoRef}
          poster={poster}
          width={width}
          height={height}
          aria-label={ariaLabel}
          muted
          autoPlay
          loop
          playsInline
          preload={effectivePreload}
          onLoadedData={() => setIsVideoReady(true)}
          className={`relative h-full w-full transition-opacity duration-300 ${
            isVideoReady ? "opacity-100" : "opacity-0"
          } ${className}`}
        >
          {webmSrc && <source src={webmSrc} type="video/webm" />}
          <source src={src} type="video/mp4" />
          {fallbackSrc && <source src={fallbackSrc} type="video/mp4" />}
        </video>
      )}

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
