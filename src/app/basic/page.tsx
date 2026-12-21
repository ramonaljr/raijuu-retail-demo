import Link from "next/link";
import { ArrowRight, MapPin, Package, Star } from "lucide-react";
import { KaevaLogo } from "@/components/kaeva-logo";
import { SiteFooter } from "@/components/site-footer";
import { BasicContactForm } from "@/components/basic/basic-contact-form";
import {
  BRAND,
  CUSTOMER_REVIEWS,
  MEDIA,
  PRODUCTS,
  formatUsd,
} from "@/lib/kaeva-data";

export default function BasicRetailPage() {
  const featuredProducts = PRODUCTS.slice(0, 4);
  const topReviews = CUSTOMER_REVIEWS.slice(0, 3);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Clean Static Linen Header */}
      <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/basic" className="shrink-0">
            <KaevaLogo tone="dark" />
          </Link>

          <nav
            aria-label="Catalog navigation"
            className="hidden items-center gap-7 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-ink md:flex"
          >
            <a href="#catalog" className="transition-colors hover:text-noir">
              Catalog
            </a>
            <a href="#story" className="transition-colors hover:text-noir">
              Story
            </a>
            <a href="#reviews" className="transition-colors hover:text-noir">
              Reviews
            </a>
            <a href="#inquiry" className="transition-colors hover:text-noir">
              Inquire
            </a>
          </nav>

          <a
            href="#inquiry"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-noir px-4 py-2 text-xs font-semibold text-linen transition-colors hover:bg-noir-elevated sm:px-5 sm:py-2.5"
          >
            Styling Inquiry
            <span className="h-1.5 w-1.5 rounded-full bg-rust" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main>
        {/* Restrained Static Editorial Hero */}
        <section className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pt-14">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-sand/70 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-noir">
                <span className="h-1.5 w-1.5 rounded-full bg-rust" aria-hidden="true" />
                {BRAND.availability} · Basic Brochure Tier
              </span>

              <h1 className="mt-6 text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-noir sm:text-5xl lg:text-[3.75rem]">
                Quiet wardrobe pieces built for{" "}
                <span className="font-serif text-[1.12em] font-normal italic text-rust">
                  everyday.
                </span>
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-ink sm:text-lg">
                {BRAND.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#catalog"
                  className="inline-flex items-center gap-2.5 rounded-full bg-noir px-6 py-3.5 text-sm font-semibold text-linen transition-colors hover:bg-noir-elevated"
                >
                  Browse featured edit
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-linen">
                    <span className="h-2 w-2 rounded-full bg-rust" aria-hidden="true" />
                  </span>
                </a>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-pure px-5 py-3.5 text-sm font-medium text-noir transition-colors hover:bg-sand"
                >
                  Open full interactive shop
                  <ArrowRight className="h-4 w-4 text-rust" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-6 text-xs text-muted-ink">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-rust" aria-hidden="true" />
                  {BRAND.city}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Package className="h-3.5 w-3.5 text-rust" aria-hidden="true" />
                  {BRAND.shippingNote}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[24px] border border-line bg-sand">
                <img
                  src={MEDIA.heroEditorial}
                  alt="Model wearing oatmeal merino knitwear from Kaeva Atelier"
                  className="aspect-[4/3] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4 Featured Products (Static Brochure — No Cart Drawer) */}
        <section
          id="catalog"
          className="border-t border-line bg-pure py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-xl">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-rust">
                  Selected Pieces
                </p>
                <h2 className="mt-2 text-3xl font-medium tracking-[-0.025em] text-noir sm:text-4xl">
                  Four anchors from the autumn capsule.
                </h2>
              </div>
              <Link
                href="/"
                className="text-sm font-semibold text-noir underline underline-offset-4 transition-colors hover:text-rust"
              >
                Add to bag in Premium showcase →
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <article
                  key={product.id}
                  className="flex flex-col overflow-hidden rounded-[18px] border border-line bg-canvas"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-sand">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-full w-full object-cover object-top"
                    />
                    {product.isNew ? (
                      <span className="absolute left-3 top-3 rounded-full bg-pure/90 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-noir backdrop-blur-sm">
                        New
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                      {product.collectionLabel}
                    </p>
                    <h3 className="mt-1.5 text-base font-semibold leading-snug text-noir">
                      {product.title}
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-muted-ink">
                      {product.fabric}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                      <span className="font-mono text-sm font-semibold tabular-nums text-noir">
                        {formatUsd(product.priceUsd)}
                      </span>
                      <a
                        href="#inquiry"
                        className="text-xs font-medium text-rust underline underline-offset-4 transition-colors hover:text-rust-hover"
                      >
                        Inquire
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Brand Story Split */}
        <section
          id="story"
          className="border-t border-line bg-sand/55 py-16 sm:py-20"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[22px] border border-line bg-sand">
                <img
                  src={MEDIA.fabricRolls}
                  alt="Stacked natural wool, linen, and cotton textiles in earth tones"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 lg:pl-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-rust">
                Our Story
              </p>
              <h2 className="mt-2 text-3xl font-medium tracking-[-0.025em] text-noir sm:text-4xl">
                Cut in small runs from natural{" "}
                <span className="font-serif text-[1.12em] font-normal italic text-rust">
                  fibers.
                </span>
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-ink sm:text-base">
                Every Kaeva silhouette starts at the mill — Belgian flax linen,
                Biella virgin wool, and organic cotton poplin chosen to soften
                with wear rather than wear out. We produce 180 to 240 numbered
                pieces per style with complimentary lifetime mending at both
                showrooms.
              </p>
              <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-ink">
                    Batch Size
                  </dt>
                  <dd className="mt-1 font-serif text-2xl text-noir">180 pcs</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-ink">
                    Natural Fibers
                  </dt>
                  <dd className="mt-1 font-serif text-2xl text-noir">100%</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-ink">
                    Showrooms
                  </dt>
                  <dd className="mt-1 font-serif text-2xl text-noir">NY · CPH</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* 3 Reviews */}
        <section
          id="reviews"
          className="border-t border-line bg-canvas py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-rust">
                Client Notes
              </p>
              <h2 className="mt-2 text-3xl font-medium tracking-[-0.025em] text-noir sm:text-4xl">
                Rated {BRAND.rating} across {BRAND.reviewCount}+ wardrobes.
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {topReviews.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col rounded-[18px] border border-line bg-pure p-6"
                >
                  <div className="flex items-center gap-1">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-rust text-rust"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/90">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-noir font-mono text-xs font-semibold text-linen">
                      {review.initials}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-noir">
                        {review.name}
                      </p>
                      <p className="font-mono text-[11px] text-muted-ink">
                        {review.item} · {review.location}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Static Wholesale & Styling Inquiry Form */}
        <section
          id="inquiry"
          className="border-t border-line bg-pure py-16 sm:py-24"
        >
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-rust">
                Wholesale &amp; Styling
              </p>
              <h2 className="mt-2 text-3xl font-medium tracking-[-0.025em] text-noir sm:text-4xl">
                Connect with our atelier team.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-ink sm:text-base">
                Submit a private styling appointment request, stockist inquiry,
                or garment sizing note. Our concierge replies within one
                business day.
              </p>
              <div className="mt-6 space-y-2 text-sm text-noir">
                <p className="font-mono">{BRAND.phone}</p>
                <p className="text-muted-ink">{BRAND.email}</p>
                <p className="text-muted-ink">{BRAND.hours}</p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <BasicContactForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter tone="dark" />
    </div>
  );
}
