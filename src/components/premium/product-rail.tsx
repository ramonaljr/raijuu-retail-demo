"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

/**
 * A sideways rail that snaps card by card. It is a normal scroller, so swipe,
 * trackpad and keyboard all work; the arrows and bar are extras.
 * Structure after "Product Carousel" on 21st.dev
 * (https://21st.dev/@ravikatiyar162/components/product-carousel),
 * written here.
 */
export function ProductRail({
  children,
  resetKey,
  label,
}: {
  children: ReactNode;
  /** When this changes, the rail goes back to its first card. */
  resetKey: string;
  label: string;
}) {
  const reduced = useSafeReducedMotion();
  const railRef = useRef<HTMLDivElement | null>(null);
  const [view, setView] = useState({ start: 0, size: 1 });

  const measure = useCallback(() => {
    const rail = railRef.current;
    if (!rail || !rail.scrollWidth) return;
    setView({
      start: rail.scrollLeft / rail.scrollWidth,
      size: Math.min(1, rail.clientWidth / rail.scrollWidth),
    });
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollLeft = 0;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    return () => observer.disconnect();
  }, [measure, resetKey]);

  const move = (direction: 1 | -1) => {
    const rail = railRef.current;
    const card = rail?.firstElementChild as HTMLElement | null;
    if (!rail || !card) return;
    const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
    const perPage = Math.max(1, Math.floor(rail.clientWidth / (card.offsetWidth + gap)));
    rail.scrollBy({
      left: direction * perPage * (card.offsetWidth + gap),
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const atStart = view.start <= 0.005;
  const atEnd = view.start + view.size >= 0.99;

  return (
    <div>
      <div
        ref={railRef}
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={measure}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-4 px-4 pb-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cognac sm:scroll-px-6 sm:px-6 lg:gap-6 lg:scroll-px-[max(2.5rem,calc((100vw-1440px)/2+2.5rem))] lg:px-[max(2.5rem,calc((100vw-1440px)/2+2.5rem))]"
      >
        {children}
      </div>

      <div className="mx-auto mt-10 flex max-w-[1440px] items-center gap-6 px-4 sm:px-6 lg:px-10">
        <div aria-hidden="true" className="relative h-0.5 flex-1 bg-noir/12">
          <span
            className="absolute inset-y-0 bg-cognac"
            style={{ left: `${view.start * 100}%`, width: `${view.size * 100}%` }}
          />
        </div>
        <div className="flex gap-2">
          {([-1, 1] as const).map((direction) => {
            const off = direction === -1 ? atStart : atEnd;
            const Icon = direction === -1 ? ArrowLeft : ArrowRight;
            return (
              <button
                key={direction}
                type="button"
                aria-label={direction === -1 ? "Previous pieces" : "Next pieces"}
                aria-disabled={off}
                onClick={() => move(direction)}
                className={`inline-flex h-12 w-12 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cognac ${
                  off
                    ? "border-noir/15 text-noir/35"
                    : "cursor-pointer border-noir bg-noir text-linen hover:border-cognac hover:bg-cognac"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
