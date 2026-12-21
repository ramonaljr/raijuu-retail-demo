"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Plus } from "lucide-react";
import {
  BRAND,
  MEDIA,
  PRODUCTS,
  formatUsd,
  type GarmentColor,
  type GarmentSize,
  type Product,
} from "@/lib/kaeva-data";
import {
  EyebrowPill,
  RustDotBadge,
  useSafeReducedMotion,
} from "@/components/premium/premium-shell";
import { ScrollcraftMagnet } from "@/components/premium/scrollcraft-primitives";

interface HeroAtelierProps {
  onAddToBag: (
    product: Product,
    color: GarmentColor,
    size: GarmentSize,
  ) => void;
  onQuickView: (product: Product) => void;
}

export function HeroAtelier({ onAddToBag, onQuickView }: HeroAtelierProps) {
  const reducedMotion = useSafeReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  const featuredProduct = PRODUCTS[0]; // The Essential Oversized Shirt · $145

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "7%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0px", "-28px"]);

  return (
    <section
      ref={sectionRef}
      aria-label="Kaeva Atelier new season hero"
      className="mx-auto max-w-[1440px] px-3 pb-10 pt-2 sm:px-5 sm:pb-14 sm:pt-3 lg:px-8"
    >
      <div className="relative flex min-h-[700px] flex-col justify-between overflow-hidden rounded-[24px] bg-noir sm:min-h-[650px] sm:rounded-[28px] lg:h-[calc(100svh-146px)] lg:max-h-[760px] lg:min-h-[620px]">
        {/* Full-bleed golden-hour editorial photo with scroll depth push-in */}
        <motion.div
          aria-hidden="true"
          style={
            reducedMotion
              ? undefined
              : { scale: mediaScale, y: mediaY }
          }
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={MEDIA.heroEditorial}
            alt=""
            className="h-full w-full object-cover object-[50%_18%] sm:object-[50%_28%]"
          />
        </motion.div>

        {/* Warm architectural contrast scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-noir/88 via-noir/38 to-noir/14"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-noir/62 via-noir/18 to-transparent"
        />

        {/* Top Bar: Season Pill + Floating "JUST ARRIVED" Quick-Add Card */}
        <div className="relative z-10 flex items-start justify-between gap-4 p-5 sm:p-8 lg:p-10">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <EyebrowPill tone="glass">The New Season — 2026</EyebrowPill>
          </motion.div>

          {/* Floating Alabaster Quick-Add Card (desktop & tablet top-right) */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.72,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="hidden w-[280px] rounded-[20px] border border-pure/40 bg-pure/96 p-3 text-noir shadow-[0_24px_60px_-20px_rgba(23,20,17,0.45)] backdrop-blur-md md:block lg:w-[304px]"
          >
            <button
              type="button"
              onClick={() => onQuickView(featuredProduct)}
              className="group flex w-full items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust"
            >
              <div className="h-[88px] w-[72px] shrink-0 overflow-hidden rounded-[14px] bg-sand">
                <img
                  src={featuredProduct.image}
                  alt={featuredProduct.title}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-rust">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-rust"
                    aria-hidden="true"
                  />
                  Just Arrived
                </span>
                <p className="mt-1 line-clamp-2 text-[13px] font-semibold leading-snug tracking-[-0.01em] text-noir">
                  {featuredProduct.title}
                </p>
                <p className="mt-1 font-mono text-[12px] text-muted-ink tabular-nums">
                  {formatUsd(featuredProduct.priceUsd)}
                </p>
              </div>
            </button>

            <button
              type="button"
              data-testid="hero-quick-add"
              onClick={() =>
                onAddToBag(
                  featuredProduct,
                  featuredProduct.colors[0],
                  "M",
                )
              }
              className="group mt-3 flex w-full items-center justify-between rounded-full bg-noir py-1.5 pl-4 pr-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-linen transition-colors hover:bg-rust"
            >
              <span>Quick Add · Size M</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-pure text-noir transition-transform duration-300 group-hover:rotate-90">
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          </motion.div>
        </div>

        {/* Bottom Editorial Lockup: Monumental Headline + Dual Signature Dot Pills */}
        <motion.div
          style={reducedMotion ? undefined : { y: contentY }}
          className="relative z-10 flex flex-col gap-6 px-5 pb-10 pt-56 sm:p-8 sm:pb-24 lg:flex-row lg:items-end lg:justify-between lg:p-10 lg:pb-12"
        >
          <div className="max-w-[680px]">
            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.78,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-[clamp(2.6rem,6.4vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.04em] text-pure"
            >
              Designed for the{" "}
              <span className="font-serif text-[1.09em] font-normal italic tracking-[-0.01em] text-sand">
                Art
              </span>{" "}
              of Everyday.
            </motion.h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-4 max-w-lg text-[15px] leading-relaxed text-pure/85 sm:text-base"
            >
              Architectural essentials in Belgian flax linen, extrafine merino,
              and unbleached cotton poplin. {BRAND.shippingNote}.
            </motion.p>

            {/* Dual Signature Dot Pills */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <ScrollcraftMagnet strength={0.2} maxOffset={9}>
                <a
                  href="#shop"
                  className="group inline-flex items-center gap-3 rounded-full bg-pure py-1.5 pl-5 pr-1.5 text-[13px] font-semibold tracking-[-0.01em] text-noir shadow-[0_14px_34px_-12px_rgba(23,20,17,0.45)] transition-colors hover:bg-sand sm:pl-6 sm:text-sm"
                >
                  <span>Explore the Collection</span>
                  <RustDotBadge tone="linen" size="md" />
                </a>
              </ScrollcraftMagnet>

              <a
                href="#story"
                className="group inline-flex items-center gap-3 rounded-full border border-pure/30 bg-noir/35 py-1.5 pl-5 pr-1.5 text-[13px] font-medium tracking-[-0.01em] text-pure backdrop-blur-md transition-colors hover:border-pure/60 hover:bg-noir/55 sm:pl-6 sm:text-sm"
              >
                <span>Discover Our Story</span>
                <RustDotBadge tone="white" size="md" />
              </a>
            </motion.div>

            {/* Compact Mobile Quick-Add Strip */}
            <div className="mt-5 flex items-center gap-3 rounded-[16px] border border-pure/25 bg-pure/95 p-2.5 text-noir shadow-lg md:hidden">
              <img
                src={featuredProduct.image}
                alt={featuredProduct.title}
                className="h-12 w-10 shrink-0 rounded-[10px] object-cover object-top"
              />
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-rust">
                  Just Arrived · {formatUsd(featuredProduct.priceUsd)}
                </p>
                <p className="truncate text-xs font-semibold text-noir">
                  {featuredProduct.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onAddToBag(
                    featuredProduct,
                    featuredProduct.colors[0],
                    "M",
                  )
                }
                aria-label={`Quick add ${featuredProduct.title} size M`}
                className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full bg-noir px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-linen"
              >
                <Plus className="h-3 w-3" aria-hidden="true" />
                Add
              </button>
            </div>
          </div>

          {/* Right subtle atelier note */}
          <div className="hidden text-right font-mono text-[10px] uppercase tracking-[0.2em] text-pure/75 lg:block">
            <p>{BRAND.city}</p>
            <p className="mt-1 text-sand/90">{BRAND.availability}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
