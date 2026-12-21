"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { KAEVA_EDIT_ROWS } from "@/lib/kaeva-data";
import {
  EyebrowPill,
  RustDotBadge,
  useSafeReducedMotion,
} from "@/components/premium/premium-shell";

/**
 * Section 3 — DRAÉVA signature editorial interaction ("Less, But Better.")
 * Replaces the forced horizontal pan rail with a whisper-quiet 2-column edit:
 * crossfading portrait left + 4 numbered interactive cognac-bar rows right.
 */
export function LessButBetter() {
  const reducedMotion = useSafeReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(1); // "02 Thoughtful details" default active matching DRAÉVA

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-3%", "4%"]);

  const activeItem = KAEVA_EDIT_ROWS[activeIndex];

  return (
    <section
      id="edit"
      ref={sectionRef}
      aria-labelledby="edit-heading"
      className="scroll-mt-16 bg-pure py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Subtle eyebrow + uppercase micro index */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <EyebrowPill tone="soft">A Kaeva Edit</EyebrowPill>
          <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted-ink sm:text-[10px]">
            Versatile Pieces · Thoughtful Details · Timeless Design
          </p>
        </div>

        {/* Giant monumental headline */}
        <h2
          id="edit-heading"
          className="mt-6 text-[clamp(3.35rem,11.2vw,9.4rem)] font-medium leading-[0.94] tracking-[-0.048em] text-noir sm:mt-8"
        >
          Less, But{" "}
          <span className="font-serif text-[1.06em] font-normal italic tracking-[-0.015em] text-cognac">
            Better.
          </span>
        </h2>

        {/* 2-Column Editorial Split */}
        <div className="mt-10 grid items-center gap-8 sm:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Left: Smooth crossfading editorial portrait */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/4.4] overflow-hidden rounded-[24px] bg-canvas sm:rounded-[28px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={reducedMotion ? undefined : { y: imageY }}
                  className="absolute inset-0 will-change-transform"
                >
                  <img
                    src={activeItem.image}
                    alt={activeItem.imageAlt}
                    className="h-full w-full scale-[1.06] object-cover object-top"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Quiet floating caption */}
              <div className="pointer-events-none absolute bottom-4 left-4">
                <span className="rounded-full border border-pure/25 bg-noir/45 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-pure backdrop-blur-md">
                  {activeItem.number} · {activeItem.caption}
                </span>
              </div>
            </div>
          </div>

          {/* Right: 4 interactive numbered editorial rows */}
          <div className="lg:col-span-6 lg:pl-4">
            <p className="max-w-lg text-[14.5px] leading-relaxed text-muted-ink sm:text-[15.5px]">
              We believe the best wardrobe is built with intention. Versatile
              pieces, thoughtful details, and timeless design come together to
              create a style that feels entirely your own.
            </p>

            <div
              role="tablist"
              aria-label="Kaeva editorial pillars"
              className="mt-8 space-y-1.5"
            >
              {KAEVA_EDIT_ROWS.map((row, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={row.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    data-testid={`edit-row-${row.number}`}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    className={`relative grid w-full cursor-pointer grid-cols-[2.2rem_1fr] items-baseline gap-x-3 rounded-[14px] px-4 py-4 text-left transition-colors duration-300 sm:grid-cols-[2.4rem_11.5rem_1fr] sm:px-5 sm:py-[18px] ${
                      isActive
                        ? "text-linen"
                        : "text-noir hover:bg-canvas/70"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="kaeva-edit-active-bar"
                        transition={
                          reducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 320, damping: 32 }
                        }
                        className="absolute inset-0 rounded-[14px] bg-cognac shadow-[0_14px_30px_-16px_rgba(122,46,20,0.55)]"
                        aria-hidden="true"
                      />
                    ) : null}

                    <span
                      className={`relative z-10 font-mono text-[10.5px] tabular-nums transition-colors ${
                        isActive ? "text-linen/75" : "text-muted-ink"
                      }`}
                    >
                      {row.number}
                    </span>

                    <span className="relative z-10 text-[15px] font-medium tracking-[-0.015em] sm:text-[15.5px]">
                      {row.title}
                    </span>

                    <span
                      className={`relative z-10 col-start-2 mt-1 text-[12px] leading-relaxed transition-colors sm:col-start-3 sm:mt-0 sm:text-[12.5px] ${
                        isActive ? "text-linen/88" : "text-muted-ink"
                      }`}
                    >
                      {row.description}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#new-arrivals"
                className="group inline-flex items-center gap-3 rounded-full bg-noir py-1.5 pl-5 pr-1.5 text-[12.5px] font-medium tracking-[-0.01em] text-linen transition-colors hover:bg-cognac sm:pl-6"
              >
                <span>Explore the Edit</span>
                <RustDotBadge tone="white" size="sm" />
              </a>
              <Link
                href="/funnel"
                className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-cognac hover:decoration-cognac"
              >
                Book 1:1 Styling
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
