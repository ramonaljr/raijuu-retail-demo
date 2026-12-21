"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Plus } from "lucide-react";
import {
  MEDIA,
  PRODUCTS,
  formatPrice,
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

const INDEX_LINKS = [
  { href: "#story", label: "CONSIDERED MATERIALS" },
  { href: "#signature", label: "THE SIGNATURE COLLECTION" },
  { href: "#new-arrivals", label: "OPEN THE NEW SEASON" },
] as const;

export function HeroAtelier({ onAddToBag, onQuickView }: HeroAtelierProps) {
  const reducedMotion = useSafeReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  const featuredProduct = PRODUCTS[0]; // The Essential Oversized Shirt · $95.00

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.01, 1.09]);
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0px", "-22px"]);

  return (
    <section
      ref={sectionRef}
      aria-label="Kaeva Atelier new season hero"
      className="bg-pure pb-6 pt-3 sm:pb-8 sm:pt-4"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Rounded warm editorial campaign frame */}
        <div className="relative flex min-h-[640px] flex-col justify-between overflow-hidden rounded-[24px] bg-[#2a211b] sm:min-h-[650px] sm:rounded-[28px] lg:h-[min(calc(100svh-182px),680px)] lg:min-h-[560px]">
          {/* Full-bleed warm editorial photo with gentle scroll parallax */}
          <motion.div
            aria-hidden="true"
            style={
              reducedMotion ? undefined : { scale: mediaScale, y: mediaY }
            }
            className="absolute inset-0 will-change-transform"
          >
            <img
              src={MEDIA.heroEditorial}
              alt=""
              className="h-full w-full object-cover object-[58%_8%] sm:object-[62%_12%]"
            />
          </motion.div>

          {/* Warm architectural contrast scrims tuned for quiet-luxury legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#1f1712]/84 via-[#2a1f17]/44 to-[#1f1712]/16"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#15120f]/90 via-[#15120f]/40 to-[#1a1410]/16 sm:via-transparent"
          />

          {/* Top Bar: Season Pill + Floating "JUST ARRIVED" Quick-Add Card */}
          <div className="relative z-10 flex items-start justify-between gap-4 p-5 sm:p-8 lg:p-10">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:mt-24"
            >
              <EyebrowPill tone="glass">The New Season — 2026</EyebrowPill>
            </motion.div>

            {/* Top-right floating Quick-Add card (wired to Bag Drawer) */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.72,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="hidden w-[280px] rounded-[18px] border border-pure/50 bg-[#f6f2ec]/96 p-2.5 text-noir shadow-[0_24px_60px_-24px_rgba(21,18,15,0.48)] backdrop-blur-md md:block lg:w-[294px]"
            >
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onQuickView(featuredProduct)}
                  aria-label={`View details for ${featuredProduct.title}`}
                  className="group h-[80px] w-[66px] shrink-0 overflow-hidden rounded-[12px] bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cognac"
                >
                  <img
                    src={featuredProduct.image}
                    alt={featuredProduct.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
                <div className="min-w-0 flex-1 pr-1">
                  <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-muted-ink">
                    Just Arrived
                  </p>
                  <button
                    type="button"
                    onClick={() => onQuickView(featuredProduct)}
                    className="mt-0.5 block text-left text-[12.5px] font-semibold leading-snug tracking-[-0.01em] text-noir transition-colors hover:text-cognac"
                  >
                    {featuredProduct.title}
                  </button>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium text-muted-ink tabular-nums">
                      {formatPrice(featuredProduct.priceUsd)}
                    </span>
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
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-noir px-2.5 py-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.1em] text-linen transition-colors hover:bg-cognac"
                    >
                      <Plus className="h-2.5 w-2.5" aria-hidden="true" />
                      Add
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Editorial Lockup: Monumental Headline + Dual Pill CTAs */}
          <motion.div
            style={reducedMotion ? undefined : { y: contentY }}
            className="relative z-10 flex flex-col gap-5 px-5 pb-7 pt-44 sm:p-8 sm:pb-10 sm:pt-20 lg:p-10 lg:pb-10"
          >
            <div className="max-w-[660px]">
              <motion.h1
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.78,
                  delay: 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-[clamp(2.65rem,6vw,5.15rem)] font-medium leading-[0.98] tracking-[-0.04em] text-pure"
              >
                Designed
                <br />
                for the{" "}
                <span className="font-serif text-[1.12em] font-normal italic tracking-[-0.01em] text-linen">
                  Art
                </span>
                <br />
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
                className="mt-4 max-w-md text-[14px] leading-relaxed text-pure/84 sm:text-[15px]"
              >
                Discover a refined wardrobe of timeless essentials, contemporary
                silhouettes, and effortless pieces designed to move with you.
              </motion.p>

              {/* Dual dark / glass pill CTAs */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.28,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-6 flex flex-wrap items-center gap-3"
              >
                <ScrollcraftMagnet strength={0.16} maxOffset={8}>
                  <a
                    href="#new-arrivals"
                    className="group inline-flex items-center gap-3 rounded-full bg-noir py-1.5 pl-5 pr-1.5 text-[12.5px] font-medium tracking-[-0.01em] text-linen shadow-[0_14px_34px_-14px_rgba(21,18,15,0.5)] transition-colors hover:bg-cognac sm:pl-6 sm:text-[13px]"
                  >
                    <span>Explore the Collection</span>
                    <RustDotBadge tone="white" size="sm" />
                  </a>
                </ScrollcraftMagnet>

                <a
                  href="#story"
                  className="group inline-flex items-center gap-3 rounded-full border border-pure/30 bg-pure/12 py-1.5 pl-5 pr-1.5 text-[12.5px] font-medium tracking-[-0.01em] text-pure backdrop-blur-md transition-colors hover:border-pure/55 hover:bg-pure/20 sm:pl-6 sm:text-[13px]"
                >
                  <span>Discover Our Story</span>
                  <RustDotBadge tone="white" size="sm" />
                </a>
              </motion.div>

              {/* Compact Mobile Quick-Add Strip */}
              <div className="mt-5 flex items-center gap-3 rounded-[16px] border border-pure/30 bg-[#f6f2ec]/96 p-2.5 text-noir shadow-lg md:hidden">
                <img
                  src={featuredProduct.image}
                  alt={featuredProduct.title}
                  className="h-12 w-10 shrink-0 rounded-[10px] object-cover object-top"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-ink">
                    Just Arrived · {formatPrice(featuredProduct.priceUsd)}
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
                  className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full bg-noir px-3 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-linen"
                >
                  <Plus className="h-3 w-3" aria-hidden="true" />
                  Add
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3 quiet underlined editorial index links below the frame */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line/70 px-1 pb-4 pt-1 sm:mt-5 sm:px-2">
          {INDEX_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[10px] font-medium uppercase tracking-[0.16em] text-noir/75 underline decoration-noir/35 underline-offset-4 transition-colors hover:text-cognac hover:decoration-cognac sm:text-[10.5px]"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
