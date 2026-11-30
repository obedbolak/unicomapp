"use client";

import { useEffect, useState } from "react";

export default function BrandVideoVisual({
  className,
  label = "UnicomTeam branded shirt animation: Always at your service",
}: {
  className?: string;
  label?: string;
}) {
  const [reducedMotion, setReducedMotion] = useState<boolean | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncReducedMotion = () => setReducedMotion(mediaQuery.matches);

    syncReducedMotion();
    mediaQuery.addEventListener("change", syncReducedMotion);
    return () => mediaQuery.removeEventListener("change", syncReducedMotion);
  }, []);

  return (
    <video
      className={className}
      autoPlay={reducedMotion === false}
      loop={reducedMotion === false}
      muted
      playsInline
      preload="metadata"
      controls={reducedMotion === true}
      aria-label={label}
    >
      <source src="/videos/unicomteam-brand-shirt.webm" type="video/webm" />
    </video>
  );
}
