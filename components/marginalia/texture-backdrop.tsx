"use client";

import React from "react";

interface TextureBackdropProps {
  className?: string;
  showDeckleEdge?: boolean;
}

export function TextureBackdrop({ className = "", showDeckleEdge = false }: TextureBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
    >
      {/* Procedural SVG paper fibers and laid lines */}
      <svg
        className="absolute inset-0 h-full w-full opacity-40 mix-blend-multiply dark:opacity-20 dark:mix-blend-screen"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="antique-paper-noise" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.04"
            numOctaves="4"
            result="noise"
          />
          <feColorMatrix
            type="matrix"
            values="0.33 0 0 0 0.94
                    0 0.33 0 0 0.91
                    0 0 0.33 0 0.83
                    0 0 0 0.15 0"
            result="coloredNoise"
          />
          <feBlend mode="multiply" in="SourceGraphic" in2="coloredNoise" />
        </filter>
        <rect width="100%" height="100%" filter="url(#antique-paper-noise)" fill="#FAF7EE" />
      </svg>

      {/* Subtle antique watermark in the background */}
      <div className="absolute right-8 top-12 select-none font-display text-[120px] font-bold tracking-widest text-ochre-900/[0.03] dark:text-ochre-100/[0.03]">
        MARGINALIA
      </div>

      {showDeckleEdge && (
        <div className="absolute inset-x-0 bottom-0 h-3 bg-gradient-to-t from-parchment-200/50 to-transparent dark:from-ink-900/50" />
      )}
    </div>
  );
}
