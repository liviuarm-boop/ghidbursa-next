"use client";

import { useState } from "react";
import Image from "next/image";

interface BrokerLogoProps {
  src: string;
  alt: string;
  size?: number;
  className?: string;
}

/**
 * BrokerLogo with fallback for external images that may 403.
 * Falls back to an <img> tag (unoptimized) if next/image proxy fails,
 * then to initials if the image itself fails to load.
 */
export function BrokerLogo({ src, alt, size = 36, className = "" }: BrokerLogoProps) {
  const [useUnoptimized, setUseUnoptimized] = useState(false);
  const [showFallback, setShowFallback] = useState(false);

  if (showFallback) {
    // Show initials as fallback
    const initials = alt
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 3)
      .toUpperCase();

    return (
      <div
        className={`flex items-center justify-center rounded-lg bg-bg-card border border-border text-accent font-bold text-xs shrink-0 ${className}`}
        style={{ width: size, height: size }}
      >
        {initials}
      </div>
    );
  }

  if (useUnoptimized) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={src}
        alt={alt}
        width={size}
        height={size}
        className={`rounded-lg object-contain bg-white/5 shrink-0 ${className}`}
        onError={() => setShowFallback(true)}
        loading="lazy"
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={`rounded-lg object-contain bg-white/5 shrink-0 ${className}`}
      onError={() => setUseUnoptimized(true)}
      unoptimized={false}
    />
  );
}
