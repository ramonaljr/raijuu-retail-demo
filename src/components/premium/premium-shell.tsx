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
 * DRAÉVA-signature circular pill badge with burnt-terracotta dot (#B94A22).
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
        ? "h-10 w-10"
        : "h-7 w-7 sm:h-8 sm:w-8";

  const dotClass =
    size === "sm"
      ? "h-1.5 w-1.5"
      : size === "lg"
        ? "h-2.5 w-2.5"
        : "h-2 w-2";

  const toneClass =
    tone === "noir"
      ? "bg-noir text-linen"
      : tone === "linen"
        ? "bg-canvas text-noir border border-line"
        : tone === "glass"
          ? "bg-pure/90 text-noir shadow-sm"
          : "bg-pure text-noir shadow-[0_2px_8px_rgba(23,20,17,0.12)]";

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105 ${sizeClass} ${toneClass} ${className}`}
    >
      <span
        className={`rounded-full bg-rust transition-transform duration-300 group-hover:scale-125 ${dotClass}`}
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
  tone?: "light" | "glass" | "dark";
  className?: string;
}) {
  const toneClass =
    tone === "glass"
      ? "border-pure/25 bg-noir/35 text-pure backdrop-blur-md"
      : tone === "dark"
        ? "border-linen/15 bg-noir-elevated text-linen/90"
        : "border-line bg-pure/90 text-noir";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] sm:text-[11px] ${toneClass} ${className}`}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-rust"
      />
      <span>{children}</span>
    </span>
  );
}

export function PremiumShell({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink selection:bg-rust selection:text-linen">
        {children}
      </div>
    </MotionConfig>
  );
}
