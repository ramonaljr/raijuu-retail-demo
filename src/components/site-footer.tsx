"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { KaevaLogo } from "@/components/kaeva-logo";
import { BRAND } from "@/lib/kaeva-data";
import { useHostBrand } from "@/lib/use-host-brand";

interface SiteFooterProps {
  tone?: "dark" | "light";
}

export function SiteFooter({ tone = "dark" }: SiteFooterProps) {
  const hostBrand = useHostBrand();
  const isLight = tone === "light";
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim().includes("@")) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <div className={isLight ? "bg-canvas" : "bg-canvas pt-6 sm:pt-10"}>
      <footer
        className={`pb-28 pt-16 sm:pt-20 ${
          isLight
            ? "border-t border-line bg-sand text-ink"
            : "kaeva-grid-dark rounded-t-[28px] bg-noir text-linen sm:rounded-t-[36px]"
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Top Brand + DRAÉVA 4-Column Structure */}
          <div className="grid gap-12 pb-14 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-3">
              <KaevaLogo tone={isLight ? "dark" : "light"} showSubtitle />
              <p
                className={`mt-5 max-w-xs text-sm leading-relaxed ${
                  isLight ? "text-muted-ink" : "text-muted-inverse"
                }`}
              >
                Considered essentials and contemporary tailoring crafted in small
                seasonal runs across SoHo &amp; Copenhagen.
              </p>
              <p
                className={`mt-4 font-mono text-[11px] tracking-[0.06em] ${
                  isLight ? "text-muted-ink/80" : "text-linen/50"
                }`}
              >
                {BRAND.address}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5 lg:pl-4">
              {/* 01 — SHOP */}
              <div>
                <h3
                  className={`font-mono text-[10px] font-medium uppercase tracking-[0.18em] ${
                    isLight ? "text-rust" : "text-muted-inverse"
                  }`}
                >
                  <span className="text-rust">01</span> — Shop
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {[
                    { href: "/#shop", label: "New Arrivals" },
                    { href: "/#collections", label: "Everyday Essentials" },
                    { href: "/#collections", label: "Modern Tailoring" },
                    { href: "/#collections", label: "Elevated Basics" },
                    { href: "/#lookbook", label: "Seasonal Lookbook" },
                  ].map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className={`transition-colors ${
                          isLight
                            ? "text-ink/80 hover:text-rust"
                            : "text-linen/78 hover:text-rust-light"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 02 — DISCOVER */}
              <div>
                <h3
                  className={`font-mono text-[10px] font-medium uppercase tracking-[0.18em] ${
                    isLight ? "text-rust" : "text-muted-inverse"
                  }`}
                >
                  <span className="text-rust">02</span> — Discover
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li>
                    <Link
                      href="/#story"
                      className={`transition-colors ${
                        isLight
                          ? "text-ink/80 hover:text-rust"
                          : "text-linen/78 hover:text-rust-light"
                      }`}
                    >
                      Our Philosophy
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/basic"
                      className={`transition-colors ${
                        isLight
                          ? "text-ink/80 hover:text-rust"
                          : "text-linen/78 hover:text-rust-light"
                      }`}
                    >
                      Basic Catalog
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/"
                      className={`transition-colors ${
                        isLight
                          ? "text-ink/80 hover:text-rust"
                          : "text-linen/78 hover:text-rust-light"
                      }`}
                    >
                      Premium Flagship
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/funnel"
                      className={`transition-colors ${
                        isLight
                          ? "text-ink/80 hover:text-rust"
                          : "text-linen/78 hover:text-rust-light"
                      }`}
                    >
                      VIP Quiz + CRM
                    </Link>
                  </li>
                </ul>
              </div>

              {/* 03 — CUSTOMER CARE */}
              <div className="col-span-2 sm:col-span-1">
                <h3
                  className={`font-mono text-[10px] font-medium uppercase tracking-[0.18em] ${
                    isLight ? "text-rust" : "text-muted-inverse"
                  }`}
                >
                  <span className="text-rust">03</span> — Customer Care
                </h3>
                <ul
                  className={`mt-4 space-y-2.5 text-sm ${
                    isLight ? "text-ink/80" : "text-linen/78"
                  }`}
                >
                  <li className="font-mono text-[13px] tabular-nums">
                    {BRAND.phone}
                  </li>
                  <li className="break-all text-[13px]">{BRAND.email}</li>
                  <li
                    className={
                      isLight ? "text-muted-ink" : "text-linen/55"
                    }
                  >
                    {BRAND.hours}
                  </li>
                  <li>
                    <Link
                      href="/#faq"
                      className={`transition-colors ${
                        isLight
                          ? "text-ink/80 hover:text-rust"
                          : "text-linen/78 hover:text-rust-light"
                      }`}
                    >
                      Sizing &amp; Returns FAQ
                    </Link>
                  </li>
                  <li>
                    <a
                      href={hostBrand.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`font-semibold underline underline-offset-4 transition-colors ${
                        isLight
                          ? "text-noir hover:text-rust"
                          : "text-linen hover:text-rust-light"
                      }`}
                    >
                      Book this build →
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* 04 — NEWSLETTER */}
            <div className="lg:col-span-4 lg:pl-6">
              <h3
                className={`font-mono text-[10px] font-medium uppercase tracking-[0.18em] ${
                  isLight ? "text-rust" : "text-muted-inverse"
                }`}
              >
                <span className="text-rust">04</span> — Newsletter
              </h3>
              <p
                className={`mt-4 text-sm leading-relaxed ${
                  isLight ? "text-muted-ink" : "text-muted-inverse"
                }`}
              >
                Private early access to seasonal drops, archival linen restocks,
                and SoHo showroom appointments.
              </p>

              {subscribed ? (
                <div
                  className={`mt-4 flex items-center gap-2.5 rounded-full border px-4 py-3 text-xs font-medium ${
                    isLight
                      ? "border-rust/30 bg-pure text-noir"
                      : "border-rust/50 bg-noir-elevated text-linen"
                  }`}
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-rust-light"
                    aria-hidden="true"
                  />
                  Added in demo mode — no real emails sent.
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="mt-4 flex flex-col gap-2.5 sm:flex-row"
                >
                  <label htmlFor="kaeva-footer-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="kaeva-footer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={`min-w-0 flex-1 rounded-full border px-4 py-2.5 text-sm outline-none transition-colors ${
                      isLight
                        ? "border-line bg-pure text-ink placeholder:text-muted-ink/60 focus:border-noir"
                        : "border-linen/15 bg-noir-elevated text-linen placeholder:text-muted-inverse/60 focus:border-rust-light"
                    }`}
                  />
                  <button
                    type="submit"
                    className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                      isLight
                        ? "bg-noir text-linen hover:bg-noir-elevated"
                        : "bg-rust text-linen hover:bg-rust-hover"
                    }`}
                  >
                    Join
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </form>
              )}

              <p
                className={`mt-3 font-mono text-[11px] ${
                  isLight ? "text-muted-ink/80" : "text-linen/45"
                }`}
              >
                {BRAND.shippingNote}
              </p>
            </div>
          </div>

          {/* Bottom Legal / Concept Demo Credit */}
          <div
            className={`flex flex-col gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between ${
              isLight
                ? "border-line text-muted-ink"
                : "border-linen/12 text-linen/55"
            }`}
          >
            <p>
              © 2026 {BRAND.name} · Fictional fashion storefront &amp;
              illustrative catalog pricing
            </p>
            <p>
              Concept Demo by{" "}
              <a
                href={hostBrand.homeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`underline underline-offset-4 transition-colors ${
                  isLight
                    ? "text-noir hover:text-rust"
                    : "text-linen/85 hover:text-rust-light"
                }`}
              >
                {hostBrand.label}
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
