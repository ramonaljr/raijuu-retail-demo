"use client";

import { useEffect, useState, type ReactNode } from "react";
import { MotionConfig, useReducedMotion } from "motion/react";
import type { GarmentSize } from "@/lib/kaeva-data";

export interface BagItem {
  key: string;
  productId: string;
  title: string;
  colorName: string;
  colorHex: string;
  size: GarmentSize;
  priceUsd: number;
  image: string;
  qty: number;
}

/**
 * Hydration-safe reduced-motion hook.
 * Always matches SSR (`false`) on the first render pass, then updates on mount
 * to reflect the visitor's `prefers-reduced-motion` OS preference.
 */
export function useSafeReducedMotion(): boolean {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted ? Boolean(prefersReduced) : false;
}

/**
 * Returns true once the component has mounted on the client.
 * Useful for gating viewport-dependent layout checks cleanly.
 */
export function useHasMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  return mounted;
}

/**
 * DRAÉVA-signature circular pill badge with deep cognac dot (#7A2E14).
 */
export function RustDotBadge({
  tone = "white",
  size = "md",
  className = "",
}: {
  tone?: "white" | "noir" | "linen" | "glass";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeClass =
    size === "sm"
      ? "h-6 w-6"
      : size === "lg"
        ? "h-9 w-9 sm:h-10 sm:w-10"
        : "h-6 w-6 sm:h-7 sm:w-7";

  const dotClass =
    size === "sm"
      ? "h-1.5 w-1.5"
      : size === "lg"
        ? "h-2 w-2"
        : "h-1.5 w-1.5";

  const toneClass =
    tone === "noir"
      ? "bg-noir text-linen"
      : tone === "linen"
        ? "bg-pure text-noir border border-line/60"
        : tone === "glass"
          ? "bg-pure/95 text-noir shadow-sm"
          : "bg-pure text-noir shadow-[0_2px_8px_rgba(21,18,15,0.12)]";

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105 ${sizeClass} ${toneClass} ${className}`}
    >
      <span
        className={`rounded-full bg-cognac transition-transform duration-300 group-hover:scale-125 ${dotClass}`}
      />
    </span>
  );
}

/**
 * Editorial eyebrow pill matching DRAÉVA's capsule label motif.
 */
export function EyebrowPill({
  children,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  tone?: "light" | "glass" | "dark" | "cognac" | "soft";
  className?: string;
}) {
  const toneClass =
    tone === "glass"
      ? "border-pure/25 bg-pure/15 text-pure backdrop-blur-md"
      : tone === "cognac"
        ? "border-pure/20 bg-pure/14 text-pure/95"
        : tone === "dark"
          ? "border-linen/15 bg-noir-elevated text-linen/90"
          : tone === "soft"
            ? "border-transparent bg-canvas text-muted-ink"
            : "border-line bg-pure text-muted-ink";

  const dotColor =
    tone === "glass" || tone === "cognac" ? "bg-pure/85" : "bg-cognac";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] sm:px-3.5 sm:py-1.5 sm:text-[10px] ${toneClass} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-1 w-1 rounded-full ${dotColor}`}
      />
      <span>{children}</span>
    </span>
  );
}

export function PremiumShell({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-pure text-ink selection:bg-cognac selection:text-linen">
        {children}
      </div>
    </MotionConfig>
  );
}
