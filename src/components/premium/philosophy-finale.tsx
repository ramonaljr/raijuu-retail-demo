"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { CheckCircle2, Sparkles } from "lucide-react";
import { KAEVA_STANDARDS, MEDIA, type CollectionSlug } from "@/lib/kaeva-data";
import {
  EyebrowPill,
  RustDotBadge,
  useSafeReducedMotion,
} from "@/components/premium/premium-shell";

interface PhilosophyFinaleProps {
  onSelectCollection?: (slug: CollectionSlug) => void;
}

const SIGNATURE_TAGS: { label: string; slug: CollectionSlug }[] = [
  { label: "OVERSIZED SHIRTS", slug: "everyday" },
  { label: "TAILORED TROUSERS", slug: "tailoring" },
  { label: "SCULPTED KNITS", slug: "basics" },
];

export function PhilosophyFinale({ onSelectCollection }: PhilosophyFinaleProps) {
  const reducedMotion = useSafeReducedMotion();
  const philosophyRef = useRef<HTMLElement | null>(null);
  const cognacRef = useRef<HTMLElement | null>(null);

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const { scrollYProgress: fabricProgress } = useScroll({
    target: philosophyRef,
    offset: ["start end", "end start"],
  });
  const fabricY = useTransform(fabricProgress, [0, 1], ["-4%", "5%"]);

  const { scrollYProgress: cognacProgress } = useScroll({
    target: cognacRef,
    offset: ["start end", "end start"],
  });
  const portraitY = useTransform(cognacProgress, [0, 1], ["-4%", "4%"]);

  const handleJoinList = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim().includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  const handleTagClick = (slug: CollectionSlug) => {
    if (onSelectCollection) onSelectCollection(slug);
    const el = document.getElementById("new-arrivals");
    if (el) el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <div>
      {/* Section 4 — Fashion That Feels Like You. (Split rounded cards) */}
      <section
        id="story"
        ref={philosophyRef}
        aria-labelledby="story-heading"
        className="scroll-mt-16 bg-canvas/55 py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
            {/* Left full-bleed linen fabric rolls photo with frosted bottom-left pill */}
            <div className="relative min-h-[380px] overflow-hidden rounded-[26px] bg-sand sm:min-h-[460px] sm:rounded-[28px] lg:col-span-6 lg:min-h-[540px]">
              <motion.img
                src={MEDIA.fabricRolls}
                alt="Stacked Belgian linen, virgin wool, espresso twill, and terracotta corduroy textiles"
                style={reducedMotion ? undefined : { y: fabricY, scale: 1.09 }}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-noir/35 via-transparent to-transparent"
              />
              {/* Frosted bottom-left pill */}
              <div className="absolute bottom-5 left-5 right-5 flex items-start">
                <div className="inline-flex items-center gap-3 rounded-full border border-pure/45 bg-pure/88 py-2 pl-2 pr-5 shadow-[0_14px_30px_-14px_rgba(21,18,15,0.3)] backdrop-blur-md">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cognac text-linen"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                  </span>
                  <div className="text-left">
                    <p className="text-[12px] font-semibold leading-tight text-noir">
                      Considered by design
                    </p>
                    <p className="mt-0.5 text-[10.5px] leading-tight text-muted-ink">
                      Refined silhouettes · Everyday versatility
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right pure white editorial story card */}
            <div className="flex flex-col justify-between rounded-[26px] border border-line/80 bg-pure p-8 sm:rounded-[28px] sm:p-11 lg:col-span-6 lg:p-14">
              <div>
                <EyebrowPill tone="soft">Our Philosophy</EyebrowPill>
                <h2
                  id="story-heading"
                  className="mt-6 text-[clamp(2.25rem,4vw,3.45rem)] font-medium leading-[1.03] tracking-[-0.035em] text-noir"
                >
                  Fashion That
                  <br />
                  Feels{" "}
                  <span className="font-serif text-[1.12em] font-normal italic tracking-[-0.01em] text-cognac">
                    Like You.
                  </span>
                </h2>
              </div>

              <div className="mt-14 max-w-md lg:mt-20">
                <p className="text-[14.5px] font-medium leading-relaxed text-noir sm:text-[15px]">
                  KAEVA is built around a simple idea: personal style should feel
                  effortless.
                </p>
                <p className="mt-3.5 text-[13.5px] leading-relaxed text-muted-ink sm:text-[14px]">
                  We create contemporary clothing with a focus on refined
                  silhouettes, considered details, and everyday versatility. Each
                  piece is designed to become part of your wardrobe, not just
                  another passing trend.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/funnel"
                    className="group inline-flex items-center gap-3 rounded-full border border-line-strong bg-pure py-1.5 pl-5 pr-1.5 text-[12.5px] font-medium tracking-[-0.01em] text-noir transition-colors hover:border-noir sm:pl-6"
                  >
                    <span>Our Story</span>
                    <RustDotBadge tone="noir" size="sm" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 — A New Perspective on Essentials. (Deep Cognac #7A2E14 Banner) */}
      <section
        id="signature"
        ref={cognacRef}
        aria-labelledby="signature-heading"
        className="scroll-mt-16 bg-canvas/55 py-6 sm:py-10"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[28px] bg-cognac p-7 text-linen sm:rounded-[32px] sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-12">
            {/* Left content column */}
            <div className="lg:col-span-6 lg:pr-6">
              <EyebrowPill tone="cognac">The Signature Collection</EyebrowPill>
              <h2
                id="signature-heading"
                className="mt-6 text-[clamp(2.2rem,4vw,3.5rem)] font-medium leading-[1.03] tracking-[-0.035em] text-pure"
              >
                A New Perspective on{" "}
                <span className="font-serif text-[1.12em] font-normal italic tracking-[-0.01em] text-linen">
                  Essentials.
                </span>
              </h2>
              <p className="mt-4 max-w-md text-[14px] leading-relaxed text-pure/80 sm:text-[14.5px]">
                A thoughtful selection of modern wardrobe staples, designed to be
                worn your way. Discover pieces that bring together simplicity,
                comfort, and contemporary design.
              </p>

              {/* 3 translucent category tags */}
              <div className="mt-7 flex flex-wrap items-center gap-2">
                {SIGNATURE_TAGS.map((tag) => (
                  <button
                    key={tag.label}
                    type="button"
                    onClick={() => handleTagClick(tag.slug)}
                    className="cursor-pointer rounded-full border border-pure/25 bg-pure/10 px-3.5 py-1.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-pure/92 transition-colors hover:border-pure/55 hover:bg-pure/20 sm:text-[10px]"
                  >
                    {tag.label}
                  </button>
                ))}
              </div>

              <div className="mt-6">
                <a
                  href="#new-arrivals"
                  className="group inline-flex items-center gap-3 rounded-full bg-pure py-1.5 pl-5 pr-1.5 text-[12.5px] font-semibold tracking-[-0.01em] text-noir shadow-sm transition-colors hover:bg-linen sm:pl-6"
                >
                  <span>Shop Signature</span>
                  <RustDotBadge tone="noir" size="sm" />
                </a>
              </div>
            </div>

            {/* Right rounded editorial portrait with subtle parallax */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3.6] overflow-hidden rounded-[22px] bg-[#5e220e] sm:aspect-[4/3.4]">
                <motion.img
                  src={MEDIA.lookbook2}
                  alt="Two models in tailored sand outerwear from the Kaeva signature collection"
                  style={
                    reducedMotion ? undefined : { y: portraitY, scale: 1.09 }
                  }
                  className="absolute inset-0 h-full w-full object-cover object-[50%_18%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6 — Made With Intention, Start to Finish. (Pure white) */}
      <section
        id="standards"
        aria-labelledby="standards-heading"
        className="scroll-mt-16 bg-pure py-16 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <EyebrowPill tone="soft">The Kaeva Standard</EyebrowPill>
          <h2
            id="standards-heading"
            className="mt-4 text-[clamp(2.1rem,3.8vw,3.15rem)] font-medium leading-[1.06] tracking-[-0.035em] text-noir"
          >
            Made With Intention, Start to Finish.
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {KAEVA_STANDARDS.map((item) => (
              <article
                key={item.id}
                className="flex min-h-[210px] flex-col justify-between rounded-[20px] border border-line bg-pure p-6 transition-colors duration-300 hover:border-line-strong sm:min-h-[228px] sm:p-7"
              >
                <span className="inline-flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.14em] text-muted-ink">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-cognac"
                  />
                  {item.number}
                </span>

                <div className="mt-10">
                  <h3 className="text-[17px] font-medium leading-snug tracking-[-0.02em] text-noir sm:text-[18px]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-muted-ink sm:text-[13px]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7 — A Little More KAEVA. (Warm Oatmeal #E8E0D4 rounded newsletter card) */}
      <section
        id="newsletter"
        aria-labelledby="finale-heading"
        className="scroll-mt-16 bg-pure px-4 pb-6 pt-4 sm:px-6 sm:pb-8 lg:px-10"
      >
        <div className="mx-auto max-w-[1440px] rounded-[28px] bg-oatmeal-warm px-6 py-20 text-center sm:rounded-[32px] sm:px-12 sm:py-28">
          <div className="mx-auto max-w-2xl">
            <EyebrowPill tone="light">Stay In The Know</EyebrowPill>
            <h2
              id="finale-heading"
              className="mt-5 text-[clamp(2.4rem,5.2vw,4.15rem)] font-medium leading-[1.03] tracking-[-0.038em] text-noir"
            >
              A Little{" "}
              <span className="font-serif text-[1.12em] font-normal italic tracking-[-0.01em] text-cognac">
                More
              </span>{" "}
              KAEVA.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[13.5px] leading-relaxed text-muted-ink sm:text-[14.5px]">
              Be the first to discover new collections, exclusive edits, and
              stories from the world of KAEVA.
            </p>

            {subscribed ? (
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mx-auto mt-8 inline-flex items-center gap-2.5 rounded-full border border-cognac/25 bg-pure px-6 py-3 text-sm font-medium text-noir shadow-sm"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-cognac"
                  aria-hidden="true"
                />
                You&apos;re on the list — demo mode, no real emails sent.
              </motion.div>
            ) : (
              <form
                onSubmit={handleJoinList}
                className="mx-auto mt-8 flex max-w-md flex-col items-stretch gap-2.5 sm:flex-row sm:items-center sm:rounded-full sm:bg-pure sm:p-1.5 sm:shadow-[0_12px_30px_-18px_rgba(21,18,15,0.2)]"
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
                  placeholder="Your email address"
                  className="min-w-0 flex-1 rounded-full bg-pure px-5 py-3 text-[13px] text-noir outline-none placeholder:text-muted-ink/70 sm:py-2 sm:pl-5 sm:pr-2"
                />
                <button
                  type="submit"
                  className="group inline-flex shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-noir py-1.5 pl-5 pr-1.5 text-[12px] font-medium whitespace-nowrap text-linen transition-colors hover:bg-cognac"
                >
                  <span>Join the List</span>
                  <RustDotBadge tone="white" size="sm" />
                </button>
              </form>
            )}

            <p className="mx-auto mt-4 max-w-xs text-[10.5px] leading-relaxed text-muted-ink/80">
              By subscribing, you agree to receive occasional updates from KAEVA.
              You can unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
