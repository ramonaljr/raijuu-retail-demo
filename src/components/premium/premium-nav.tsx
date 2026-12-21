"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowRight, Menu, ShoppingBag, X } from "lucide-react";
import { KaevaLogo } from "@/components/kaeva-logo";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

const NAV_LINKS = [
  { id: "shop", href: "#shop", label: "SHOP" },
  { id: "collections", href: "#collections", label: "COLLECTIONS" },
  { id: "lookbook", href: "#lookbook", label: "LOOKBOOK" },
  { id: "story", href: "#story", label: "OUR STORY" },
] as const;

interface PremiumNavProps {
  bagCount: number;
  onOpenBag: () => void;
}

export function PremiumNav({ bagCount, onOpenBag }: PremiumNavProps) {
  const reducedMotion = useSafeReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("shop");
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((item) =>
      document.getElementById(item.id),
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      },
    );

    for (const section of sections) {
      observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? "border-b border-line bg-canvas/92 backdrop-blur-md"
            : "border-b border-transparent bg-canvas/98"
        }`}
      >
        <div className="mx-auto flex h-[66px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Left: Brand wordmark */}
          <Link
            href="/"
            aria-label="Kaeva Atelier home"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust"
          >
            <KaevaLogo tone="dark" />
          </Link>

          {/* Center: Uppercase scrollspy links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setActiveId(link.id)}
                  className={`relative inline-flex items-center gap-1.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? "text-noir"
                      : "text-muted-ink hover:text-noir"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1 w-1 rounded-full bg-rust transition-opacity duration-200 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Interactive Bag Pill + Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open shopping bag, ${bagCount} ${
                bagCount === 1 ? "item" : "items"
              }`}
              data-testid="open-bag-button"
              className="group inline-flex items-center gap-2 rounded-full border border-line-strong bg-pure px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-noir shadow-[0_2px_10px_rgba(23,20,17,0.04)] transition-colors hover:border-noir hover:bg-noir hover:text-linen sm:px-4"
            >
              <ShoppingBag
                className="h-3.5 w-3.5 shrink-0 text-rust transition-colors group-hover:text-rust-light"
                aria-hidden="true"
              />
              <span>
                BAG{" "}
                <span className="tabular-nums" data-testid="bag-count">
                  ({bagCount})
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line-strong bg-pure text-noir transition-colors hover:border-noir lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 2px Terracotta Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={
            reducedMotion
              ? { scaleX: 0 }
              : { scaleX: smoothProgress, transformOrigin: "0% 50%" }
          }
          className="h-[2px] w-full bg-rust"
        />
      </header>

      {/* Accessible Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-50 lg:hidden"
          >
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-noir/55 backdrop-blur-sm"
            />
            <motion.aside
              initial={reducedMotion ? { opacity: 0 } : { x: "100%" }}
              animate={reducedMotion ? { opacity: 1 } : { x: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { x: "100%" }}
              transition={{
                duration: reducedMotion ? 0 : 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative ml-auto flex h-full w-[min(86vw,340px)] flex-col justify-between bg-canvas p-6 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-line pb-5">
                  <KaevaLogo tone="dark" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-pure text-noir"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <nav
                  aria-label="Mobile links"
                  className="mt-8 flex flex-col gap-1"
                >
                  {NAV_LINKS.map((link, idx) => (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={() => {
                        setActiveId(link.id);
                        setMobileOpen(false);
                      }}
                      className="flex items-center justify-between rounded-2xl px-3 py-3.5 text-lg font-medium tracking-[-0.02em] text-noir transition-colors hover:bg-sand"
                    >
                      <span>{link.label.charAt(0) + link.label.slice(1).toLowerCase()}</span>
                      <span className="font-mono text-[11px] text-muted-ink">
                        0{idx + 1}
                      </span>
                    </a>
                  ))}
                </nav>

                <div className="mt-8 border-t border-line pt-6 space-y-2.5">
                  <Link
                    href="/funnel"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-full bg-noir px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-linen transition-colors hover:bg-rust"
                  >
                    <span>VIP Styling Concierge</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/basic"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-full border border-line-strong bg-pure px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-noir"
                  >
                    <span>Basic Catalog View</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBag();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-rust px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-linen"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                Open Bag ({bagCount})
              </button>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
