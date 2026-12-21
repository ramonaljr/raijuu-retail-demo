"use client";

import Link from "next/link";
import { BRAND } from "@/lib/kaeva-data";
import { useHostBrand } from "@/lib/use-host-brand";

interface SiteFooterProps {
  tone?: "dark" | "light";
}

export function SiteFooter({ tone = "dark" }: SiteFooterProps) {
  const hostBrand = useHostBrand();
  const isLight = tone === "light";

  return (
    <div
      className={
        isLight ? "bg-canvas px-4 pb-6 pt-4" : "bg-pure px-4 pb-6 pt-2 sm:px-6 lg:px-10"
      }
    >
      <footer
        className={`mx-auto max-w-[1440px] overflow-hidden rounded-[28px] px-6 pb-20 pt-14 sm:rounded-[32px] sm:px-10 sm:pb-24 sm:pt-16 lg:px-12 ${
          isLight
            ? "border border-line bg-oatmeal-warm text-ink"
            : "bg-obsidian text-linen"
        }`}
      >
        {/* Top Row: Brand intro + 4 DRAÉVA numbered columns */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-3">
            <Link
              href="/"
              className={`font-serif text-[22px] uppercase tracking-[0.28em] ${
                isLight ? "text-noir" : "text-linen"
              }`}
            >
              KAEVA
            </Link>
            <p
              className={`mt-4 max-w-[210px] text-[13px] leading-relaxed ${
                isLight ? "text-muted-ink" : "text-linen/70"
              }`}
            >
              A considered approach to modern fashion.
            </p>
            <p
              className={`mt-4 font-mono text-[10.5px] ${
                isLight ? "text-muted-ink" : "text-linen/45"
              }`}
            >
              {BRAND.email}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-9 lg:gap-6">
            {/* 01 — SHOP */}
            <div>
              <h3
                className={`font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] ${
                  isLight ? "text-muted-ink" : "text-linen/45"
                }`}
              >
                01 — SHOP
              </h3>
              <ul className="mt-4 space-y-2.5 text-[12.5px]">
                {[
                  { href: "/#new-arrivals", label: "All Products" },
                  { href: "/#new-arrivals", label: "New Arrivals" },
                  { href: "/#collections", label: "Everyday Essentials" },
                  { href: "/#collections", label: "Modern Tailoring" },
                ].map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className={`transition-colors ${
                        isLight
                          ? "text-ink/80 hover:text-cognac"
                          : "text-linen/78 hover:text-pure"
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
                className={`font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] ${
                  isLight ? "text-muted-ink" : "text-linen/45"
                }`}
              >
                02 — DISCOVER
              </h3>
              <ul className="mt-4 space-y-2.5 text-[12.5px]">
                {[
                  { href: "/#story", label: "Our Story" },
                  { href: "/#standards", label: "Kaeva Standard" },
                  { href: "/basic", label: "Basic Catalog" },
                  { href: "/funnel", label: "VIP Quiz + CRM" },
                ].map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className={`transition-colors ${
                        isLight
                          ? "text-ink/80 hover:text-cognac"
                          : "text-linen/78 hover:text-pure"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 03 — CUSTOMER CARE */}
            <div>
              <h3
                className={`font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] ${
                  isLight ? "text-muted-ink" : "text-linen/45"
                }`}
              >
                03 — CUSTOMER CARE
              </h3>
              <ul
                className={`mt-4 space-y-2.5 text-[12.5px] ${
                  isLight ? "text-ink/80" : "text-linen/78"
                }`}
              >
                <li>
                  <Link href="/funnel" className="transition-colors hover:text-pure">
                    Shipping &amp; Delivery
                  </Link>
                </li>
                <li>
                  <Link href="/funnel" className="transition-colors hover:text-pure">
                    Returns &amp; Exchanges
                  </Link>
                </li>
                <li>
                  <Link href="/funnel" className="transition-colors hover:text-pure">
                    Size Guide
                  </Link>
                </li>
                <li>
                  <Link href="/funnel?view=crm" className="transition-colors hover:text-pure">
                    Retail CRM Demo
                  </Link>
                </li>
                <li>
                  <a
                    href={hostBrand.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`underline underline-offset-4 transition-colors ${
                      isLight
                        ? "text-noir hover:text-cognac"
                        : "text-linen hover:text-pure"
                    }`}
                  >
                    Book this build →
                  </a>
                </li>
              </ul>
            </div>

            {/* 04 — NEWSLETTER */}
            <div>
              <h3
                className={`font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] ${
                  isLight ? "text-muted-ink" : "text-linen/45"
                }`}
              >
                04 — NEWSLETTER
              </h3>
              <p
                className={`mt-4 text-[12.5px] leading-relaxed ${
                  isLight ? "text-muted-ink" : "text-linen/68"
                }`}
              >
                Stay connected with KAEVA. Discover new collections, thoughtful
                edits, and stories from our world.
              </p>
              <Link
                href="/#newsletter"
                className={`group mt-5 inline-flex items-center gap-2.5 rounded-full py-1.5 pl-4 pr-1.5 text-[11.5px] font-medium transition-colors ${
                  isLight
                    ? "bg-noir text-linen hover:bg-cognac"
                    : "bg-pure text-noir hover:bg-linen"
                }`}
              >
                <span>Join the List</span>
                <span
                  aria-hidden="true"
                  className={`inline-flex h-5 w-5 items-center justify-center rounded-full ${
                    isLight ? "bg-pure" : "bg-noir"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isLight ? "bg-cognac" : "bg-pure"
                    }`}
                  />
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Massive full-width cream KAEVA wordmark matching 6-drava-bot.jpg */}
        <div
          aria-hidden="true"
          className="mt-14 select-none overflow-hidden text-center sm:mt-20"
        >
          <span
            className={`block w-full font-sans text-[clamp(4.4rem,22.5vw,19.5rem)] font-medium uppercase leading-[0.82] tracking-[0.08em] ${
              isLight ? "text-noir" : "text-[#f5f1eb]"
            }`}
          >
            KAEVA
          </span>
        </div>

        {/* Bottom hairline bar */}
        <div
          className={`mt-10 flex flex-col gap-3 border-t pt-5 text-[10.5px] sm:flex-row sm:items-center sm:justify-between ${
            isLight
              ? "border-line text-muted-ink"
              : "border-linen/14 text-linen/62"
          }`}
        >
          <p>
            © 2026 {BRAND.name}. All rights reserved. · Concept Demo by{" "}
            <a
              href={hostBrand.homeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 transition-colors hover:text-linen"
            >
              {hostBrand.label}
            </a>
          </p>

          <div className="flex items-center gap-2">
            {["INSTAGRAM", "PINTEREST"].map((label) => (
              <span
                key={label}
                className={`rounded-full border px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] ${
                  isLight
                    ? "border-line text-muted-ink"
                    : "border-linen/18 text-linen/65"
                }`}
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
