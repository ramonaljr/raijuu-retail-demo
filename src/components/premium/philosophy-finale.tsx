"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowRight, CheckCircle2, ChevronDown, Star } from "lucide-react";
import {
  BRAND,
  CRAFT_STANDARDS,
  CUSTOMER_REVIEWS,
  FAQS,
  MEDIA,
} from "@/lib/kaeva-data";
import {
  EyebrowPill,
  RustDotBadge,
  useSafeReducedMotion,
} from "@/components/premium/premium-shell";
import {
  ScrollcraftMagnet,
  ScrollcraftSpotlightCard,
} from "@/components/premium/scrollcraft-primitives";

export function PhilosophyFinale() {
  const reducedMotion = useSafeReducedMotion();
  const philosophyRef = useRef<HTMLElement | null>(null);

  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: philosophyRef,
    offset: ["start end", "end start"],
  });
  const fabricY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  const handleJoinList = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim().includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div className="bg-canvas">
      {/* Act 5: DRAÉVA Split Textile Philosophy */}
      <section
        id="story"
        ref={philosophyRef}
        aria-labelledby="story-heading"
        className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10"
      >
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Left rounded textile image w/ subtle parallax */}
          <div className="relative min-h-[380px] overflow-hidden rounded-[28px] bg-sand lg:col-span-6 lg:min-h-[560px]">
            <motion.img
              src={MEDIA.fabricRolls}
              alt="Stacked earth-tone Belgian linen, camel wool, espresso twill, and terracotta corduroy textiles"
              style={reducedMotion ? undefined : { y: fabricY, scale: 1.09 }}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-noir/42 via-transparent to-transparent"
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3">
              <span className="rounded-full border border-pure/25 bg-noir/45 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-pure backdrop-blur-md">
                Biella · Flanders · Porto
              </span>
              <span className="hidden rounded-full bg-pure/92 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-noir sm:inline-block">
                0% Synthetics
              </span>
            </div>
          </div>

          {/* Right crisp alabaster philosophy card */}
          <div className="flex flex-col justify-between rounded-[28px] border border-line bg-pure p-7 shadow-[0_18px_46px_-26px_rgba(23,20,17,0.18)] sm:p-10 lg:col-span-6 lg:p-12">
            <div>
              <EyebrowPill>Our Philosophy</EyebrowPill>
              <h2
                id="story-heading"
                className="mt-6 text-[clamp(2.1rem,4.2vw,3.5rem)] font-medium leading-[1.04] tracking-[-0.035em] text-noir"
              >
                Fashion That Feels{" "}
                <span className="font-serif text-[1.08em] font-normal italic text-rust">
                  Like You.
                </span>
              </h2>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-ink sm:text-base">
                Every Kaeva piece starts with the loom, not a trend forecast.
                We partner directly with family-run European mills to weave
                unbleached flax linen, double-faced virgin wool, and organic
                long-staple poplin designed to soften gracefully over decades
                of real wear.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4 border-y border-line py-6">
                <div>
                  <p className="font-mono text-xl font-semibold text-noir sm:text-2xl tabular-nums">
                    100%
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                    Natural Fibers
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xl font-semibold text-noir sm:text-2xl tabular-nums">
                    220
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                    Avg. Drop Run
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xl font-semibold text-noir sm:text-2xl tabular-nums">
                    Life
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                    Atelier Mending
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#shop"
                className="group inline-flex items-center gap-3 rounded-full bg-noir py-1.5 pl-6 pr-1.5 text-sm font-semibold text-linen transition-colors hover:bg-rust"
              >
                <span>Explore the Edit</span>
                <RustDotBadge tone="white" size="md" />
              </a>
              <Link
                href="/funnel"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-noir transition-colors hover:border-noir hover:bg-canvas"
              >
                VIP Styling Quiz
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Card Craftsmanship Bento wrapped in ScrollcraftSpotlightCard */}
      <section
        aria-labelledby="craft-heading"
        className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10"
      >
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <EyebrowPill>Atelier Standards</EyebrowPill>
            <h2
              id="craft-heading"
              className="mt-4 text-[clamp(1.95rem,3.6vw,3rem)] font-medium leading-[1.06] tracking-[-0.03em] text-noir"
            >
              Crafted to Outlast the{" "}
              <span className="font-serif text-[1.08em] font-normal italic text-rust">
                Season.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-ink">
            Small-batch accountability from mill provenance to plastic-free
            dispatch across New York and Copenhagen.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {CRAFT_STANDARDS.map((item) => (
            <ScrollcraftSpotlightCard
              key={item.id}
              tilt
              maxTilt={3}
              spotlightColor="rgba(185, 74, 34, 0.14)"
              className="flex min-h-[240px] flex-col justify-between rounded-[24px] border border-line bg-pure p-6 shadow-[0_12px_32px_-24px_rgba(23,20,17,0.2)] transition-colors hover:border-line-strong"
            >
              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-[11px] font-medium text-muted-ink">
                  {item.number}
                </span>
                <span className="rounded-full bg-rust-soft px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-rust">
                  {item.metric}
                </span>
              </div>
              <div className="relative z-10 mt-8">
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-noir">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-ink">
                  {item.description}
                </p>
              </div>
            </ScrollcraftSpotlightCard>
          ))}
        </div>
      </section>

      {/* Verified 5-Star Reviews */}
      <section
        aria-labelledby="reviews-heading"
        className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10"
      >
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <EyebrowPill>Client Notes</EyebrowPill>
            <h2
              id="reviews-heading"
              className="mt-4 text-[clamp(1.95rem,3.6vw,3rem)] font-medium leading-[1.06] tracking-[-0.03em] text-noir"
            >
              Worn Across{" "}
              <span className="font-serif text-[1.08em] font-normal italic text-rust">
                Quiet Mornings.
              </span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-line bg-pure px-4 py-2 sm:self-auto">
            <div className="flex items-center gap-0.5 text-rust">
              {[0, 1, 2, 3, 4].map((star) => (
                <Star
                  key={star}
                  className="h-3.5 w-3.5 fill-rust text-rust"
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="font-mono text-xs font-medium text-noir tabular-nums">
              {BRAND.rating} · {BRAND.reviewCount}+ Reviews
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {CUSTOMER_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-[24px] border border-line bg-pure p-6"
            >
              <div>
                <div
                  className="flex items-center gap-0.5 text-rust"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-rust text-rust"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sand font-mono text-[11px] font-semibold text-noir">
                  {review.initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-noir">
                    {review.name}
                  </p>
                  <p className="truncate font-mono text-[10px] text-muted-ink">
                    {review.location} · {review.item}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Concise FAQ Accordion */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <EyebrowPill>Customer Care</EyebrowPill>
            <h2
              id="faq-heading"
              className="mt-4 text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.03em] text-noir"
            >
              Sizing, Shipping &amp;{" "}
              <span className="font-serif text-[1.08em] font-normal italic text-rust">
                Care.
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-ink">
              Straightforward details on fit proportions, express shipping, and
              our complimentary mending program.
            </p>
          </div>

          <div className="space-y-2.5 lg:col-span-8">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-[20px] border border-line bg-pure"
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${faq.id}-panel`}
                      onClick={() =>
                        setOpenFaqId(isOpen ? "" : faq.id)
                      }
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-semibold tracking-[-0.01em] text-noir transition-colors hover:text-rust sm:px-6 sm:py-5"
                    >
                      <span>{faq.question}</span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line transition-transform duration-200 ${
                          isOpen ? "rotate-180 border-noir bg-noir text-linen" : "bg-canvas text-noir"
                        }`}
                      >
                        <ChevronDown className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={`${faq.id}-panel`}
                        role="region"
                        initial={reducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-line px-5 pb-5 pt-4 text-sm leading-relaxed text-muted-ink sm:px-6">
                          {faq.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Act 6: Oatmeal Sand #E7E1D7 Rounded Finale Banner */}
      <section
        aria-labelledby="finale-heading"
        className="mx-auto max-w-[1440px] px-4 pb-10 pt-8 sm:px-6 sm:pb-14 lg:px-10"
      >
        <div className="kaeva-dots-light relative overflow-hidden rounded-[28px] border border-line-strong/60 bg-sand px-6 py-16 text-center sm:rounded-[36px] sm:px-12 sm:py-24">
          <div className="mx-auto max-w-2xl">
            <EyebrowPill tone="light">Private Dispatch List</EyebrowPill>
            <h2
              id="finale-heading"
              className="mt-6 text-[clamp(2.5rem,5.8vw,4.7rem)] font-medium leading-[1.02] tracking-[-0.04em] text-noir"
            >
              A Little{" "}
              <span className="font-serif text-[1.1em] font-normal italic text-rust">
                More
              </span>{" "}
              KAEVA.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-ink sm:text-base">
              Join for private early access to small-batch seasonal drops,
              archival restocks, and SoHo salon fittings.
            </p>

            {subscribed ? (
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mx-auto mt-8 inline-flex items-center gap-2.5 rounded-full border border-rust/30 bg-pure px-6 py-3.5 text-sm font-medium text-noir shadow-sm"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-rust"
                  aria-hidden="true"
                />
                You&apos;re on the list — demo mode, no real emails sent.
              </motion.div>
            ) : (
              <form
                onSubmit={handleJoinList}
                className="mx-auto mt-8 flex max-w-lg flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:rounded-full sm:border sm:border-line-strong sm:bg-pure sm:p-1.5 sm:shadow-[0_14px_38px_-20px_rgba(23,20,17,0.2)]"
              >
                <label htmlFor="kaeva-finale-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="kaeva-finale-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="min-w-0 flex-1 rounded-full border border-line-strong bg-pure px-5 py-3 text-sm text-noir outline-none placeholder:text-muted-ink/70 focus:border-noir sm:border-0 sm:py-2.5 sm:pl-5 sm:pr-2"
                />
                <ScrollcraftMagnet strength={0.18} maxOffset={8}>
                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-noir py-1.5 pl-6 pr-1.5 text-sm font-semibold whitespace-nowrap text-linen transition-colors hover:bg-rust sm:w-auto"
                  >
                    <span>Join the List</span>
                    <RustDotBadge tone="white" size="md" />
                  </button>
                </ScrollcraftMagnet>
              </form>
            )}

            <div className="mt-7">
              <Link
                href="/funnel"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-noir underline decoration-rust/60 underline-offset-4 transition-colors hover:text-rust"
              >
                Explore VIP Styling Concierge &amp; CRM Demo
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
