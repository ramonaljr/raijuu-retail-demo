import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { KaevaLogo } from "@/components/kaeva-logo";
import { SiteFooter } from "@/components/site-footer";
import { FunnelWorkspace } from "@/components/funnel/funnel-workspace";
import { BRAND } from "@/lib/kaeva-data";

export default function FunnelPage() {
  return (
    <div className="kaeva-grid-dark min-h-screen bg-noir text-linen">
      {/* Cohesive DRAÉVA Espresso Noir Header */}
      <header data-funnel-chrome className="sticky top-0 z-40 border-b border-linen/12 bg-noir/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="transition-opacity hover:opacity-85"
              aria-label="Back to Kaeva Atelier storefront"
            >
              <KaevaLogo tone="light" />
            </Link>
            <span
              className="hidden h-4 w-px bg-linen/18 md:block"
              aria-hidden="true"
            />
            <span className="hidden items-center gap-1.5 rounded-full border border-rust/40 bg-rust/16 px-3 py-1 font-mono text-[12px] font-medium uppercase tracking-[0.16em] text-rust-light md:inline-flex">
              <span
                className="h-1.5 w-1.5 rounded-full bg-rust-light"
                aria-hidden="true"
              />
              Funnel + Retail CRM Demo
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden items-center gap-1.5 rounded-full border border-linen/14 px-3.5 py-1.5 text-xs font-medium text-linen/80 transition-colors hover:border-linen/30 hover:text-linen sm:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Storefront
            </Link>
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-linen px-3.5 py-1.5 font-mono text-[12px] font-semibold tabular-nums text-noir transition-colors hover:bg-sand"
            >
              <Phone className="h-3 w-3 text-rust" aria-hidden="true" />
              {BRAND.phone}
            </a>
          </div>
        </div>
      </header>

      <main>
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
              <div className="h-8 w-64 animate-pulse rounded-full bg-noir-elevated" />
              <div className="mt-6 h-96 animate-pulse rounded-[28px] bg-noir-card" />
            </div>
          }
        >
          <FunnelWorkspace />
        </Suspense>
      </main>

      <div data-funnel-chrome>
        <SiteFooter tone="dark" />
      </div>
    </div>
  );
}
