"use client";

import { useEffect, useRef } from "react";
import { loops, type Loop as LoopName } from "@/lib/site";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// A looping illustration. It plays only while on screen, and shows its still
// poster instead for people who have asked for reduced motion.
export function Loop({ name, eager = false }: { name: LoopName; eager?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="illv"
      src={`${base}/illustrations/${name}.mp4`}
      poster={`${base}/illustrations/${name}.jpg`}
      muted
      loop
      playsInline
      preload={eager ? "auto" : "none"}
      aria-label={loops[name].alt}
    />
  );
}
