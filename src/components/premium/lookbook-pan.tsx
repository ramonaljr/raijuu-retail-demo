"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ShoppingBag } from "lucide-react";
import {
  LOOKBOOK_EDITS,
  formatUsd,
  type LookbookEdit,
} from "@/lib/kaeva-data";
import {
  EyebrowPill,
  RustDotBadge,
  useSafeReducedMotion,
} from "@/components/premium/premium-shell";

interface LookbookPanProps {
  onAddEdit: (edit: LookbookEdit) => void;
}

export function LookbookPan({ onAddEdit }: LookbookPanProps) {
  const reducedMotion = useSafeReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const [isDesktop, setIsDesktop] = useState(false);
  const [maxShift, setMaxShift] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const panEnabled = isDesktop && !reducedMotion;

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      const overflow = Math.max(
        0,
        Math.ceil(track.scrollWidth - viewport.clientWidth),
      );
      setMaxShift(overflow);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(viewport);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [panEnabled]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const trackX = useTransform(scrollYProgress, [0, 1], [0, -maxShift]);
  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0.18, 1]);

  return (
    <section
      id="lookbook"
      ref={sectionRef}
      aria-labelledby="lookbook-heading"
      className={`relative bg-canvas ${
        panEnabled ? "lg:h-[230svh]" : "py-20 sm:py-24"
      }`}
    >
      <div
        className={
          panEnabled
            ? "lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden lg:pb-14 lg:pt-16"
            : ""
        }
      >
        {/* Header */}
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <EyebrowPill>Seasonal Lookbook · AW26</EyebrowPill>
              <h2
                id="lookbook-heading"
                className="mt-4 text-[clamp(2.15rem,4.6vw,3.9rem)] font-medium leading-[1.03] tracking-[-0.035em] text-noir"
              >
                Less, But{" "}
                <span className="font-serif text-[1.08em] font-normal italic text-rust">
                  Better.
                </span>
              </h2>
            </div>

            <div className="max-w-sm">
              <p className="text-sm leading-relaxed text-muted-ink">
                Four tonal silhouettes composed to rotate effortlessly across
                seasons. Add any complete edit to your bag in one click.
              </p>
              {panEnabled ? (
                <div className="mt-4 flex items-center gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-ink">
                    01
                  </span>
                  <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-line">
                    <motion.div
                      style={{ scaleX: progressScaleX, transformOrigin: "0% 50%" }}
                      className="h-full w-full bg-rust"
                    />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-ink">
                    05
                  </span>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* Pan Viewport */}
        <div
          ref={viewportRef}
          className={`mt-7 w-full lg:mt-8 ${panEnabled ? "overflow-hidden" : "mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10"}`}
        >
          <motion.div
            ref={trackRef}
            data-pan-rail="true"
            data-pan-max-shift={maxShift}
            style={panEnabled ? { x: trackX } : undefined}
            className={
              panEnabled
                ? "flex w-max items-stretch gap-6 px-10 pb-6 pr-20 will-change-transform"
                : "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            }
          >
            {LOOKBOOK_EDITS.map((edit) => (
              <article
                key={edit.id}
                className={`group flex flex-col overflow-hidden rounded-[24px] border border-line bg-pure shadow-[0_14px_38px_-22px_rgba(23,20,17,0.25)] transition-shadow hover:shadow-[0_22px_48px_-20px_rgba(23,20,17,0.3)] ${
                  panEnabled ? "w-[410px] shrink-0 xl:w-[445px]" : ""
                }`}
              >
                <div className="relative aspect-[4/4.1] overflow-hidden bg-sand lg:aspect-[4/3.05]">
                  <img
                    src={edit.image}
                    alt={`${edit.title} — ${edit.subtitle}`}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-noir/55 via-transparent to-transparent"
                  />
                  <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                    <span className="rounded-full bg-pure/92 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-noir backdrop-blur-sm">
                      {edit.season}
                    </span>
                    <span className="rounded-full bg-noir/70 px-2.5 py-1 font-mono text-[10px] font-medium text-linen backdrop-blur-sm">
                      {edit.index}
                    </span>
                  </div>
                  <div className="absolute inset-x-5 bottom-4">
                    <h3 className="text-2xl font-medium tracking-[-0.025em] text-pure">
                      {edit.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-pure/85">
                      {edit.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs leading-relaxed text-muted-ink">
                      {edit.note}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {edit.pieces.map((piece) => (
                        <li
                          key={piece}
                          className="rounded-full bg-canvas px-2.5 py-1 font-mono text-[10px] text-ink"
                        >
                          {piece}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink">
                        Complete Edit
                      </p>
                      <p className="mt-0.5 font-mono text-base font-semibold text-noir tabular-nums">
                        {formatUsd(edit.totalUsd)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onAddEdit(edit)}
                      className="inline-flex items-center gap-2 rounded-full bg-noir px-4 py-2 text-xs font-semibold text-linen transition-colors hover:bg-rust"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                      Shop the Edit
                    </button>
                  </div>
                </div>
              </article>
            ))}

            {/* 5th Deep Noir Closing Card -> /funnel */}
            <article
              className={`kaeva-grid-dark relative flex flex-col justify-between overflow-hidden rounded-[24px] bg-noir p-7 text-linen shadow-[0_24px_56px_-22px_rgba(23,20,17,0.5)] sm:p-8 ${
                panEnabled ? "w-[410px] shrink-0 xl:w-[445px]" : ""
              }`}
            >
              <div>
                <EyebrowPill tone="dark">Private Service · 1:1</EyebrowPill>
                <h3 className="mt-6 text-[2rem] font-medium leading-[1.06] tracking-[-0.03em] text-pure">
                  Private Capsule{" "}
                  <span className="font-serif text-[1.08em] font-normal italic text-rust-light">
                    Styling.
                  </span>
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-inverse">
                  Tell us your silhouette, preferred natural fibers, and
                  wardrobe budget. Our SoHo stylists pair a tailored 3-piece
                  edit and reserve stock for 24 hours via SMS.
                </p>

                <ul className="mt-7 space-y-3 border-t border-linen/12 pt-6 text-sm text-linen/88">
                  <li className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-rust-light" />
                    60-second sizing &amp; fabric qualifier
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-rust-light" />
                    Live GoHighLevel Retail CRM pipeline demo
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-rust-light" />
                    10% VIP early-access code via SMS preview
                  </li>
                </ul>
              </div>

              <div className="mt-10 pt-6">
                <Link
                  href="/funnel"
                  className="group inline-flex w-full items-center justify-between rounded-full bg-pure py-1.5 pl-6 pr-1.5 text-sm font-semibold text-noir transition-colors hover:bg-sand"
                >
                  <span className="inline-flex items-center gap-2">
                    Start the Style Quiz
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                  <RustDotBadge tone="linen" size="md" />
                </Link>
              </div>
            </article>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
