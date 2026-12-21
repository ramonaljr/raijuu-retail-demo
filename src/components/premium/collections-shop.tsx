"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import { Check, Eye, Plus, ShoppingBag, X } from "lucide-react";
import {
  COLLECTIONS,
  PRODUCTS,
  formatUsd,
  type CollectionItem,
  type CollectionSlug,
  type GarmentColor,
  type GarmentSize,
  type Product,
} from "@/lib/kaeva-data";
import {
  EyebrowPill,
  RustDotBadge,
  useSafeReducedMotion,
} from "@/components/premium/premium-shell";

interface CollectionBannerCardProps {
  collection: CollectionItem;
  index: number;
  isActive: boolean;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  reducedMotion: boolean;
  onSelect: (slug: CollectionSlug) => void;
}

function CollectionBannerCard({
  collection,
  index,
  isActive,
  progress,
  reducedMotion,
  onSelect,
}: CollectionBannerCardProps) {
  const start = index * 0.1;
  const end = 0.55 + index * 0.12;
  const clipPath = useTransform(
    progress,
    [start, end],
    ["inset(12% 0% 0% 0% round 24px)", "inset(0% 0% 0% 0% round 24px)"],
  );
  const imgScale = useTransform(progress, [start, end], [1.08, 1]);

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(collection.slug)}
      style={reducedMotion ? undefined : { clipPath }}
      aria-pressed={isActive}
      className={`group relative flex aspect-[4/4.6] w-full flex-col justify-between overflow-hidden rounded-[24px] bg-noir p-6 text-left shadow-[0_18px_46px_-22px_rgba(23,20,17,0.34)] transition-shadow hover:shadow-[0_24px_56px_-18px_rgba(23,20,17,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust sm:p-7 ${
        isActive ? "ring-2 ring-rust ring-offset-2 ring-offset-canvas" : ""
      }`}
    >
      <motion.img
        src={collection.image}
        alt={collection.title}
        style={reducedMotion ? undefined : { scale: imgScale }}
        className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-noir/82 via-noir/24 to-noir/18"
      />

      {/* Top row: index + count */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="rounded-full border border-pure/25 bg-noir/35 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-pure backdrop-blur-md">
          {collection.index} · {collection.itemCount} Pieces
        </span>
        {isActive ? (
          <span className="rounded-full bg-rust px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-linen">
            Active
          </span>
        ) : null}
      </div>

      {/* Bottom row: title + DRAÉVA signature white rust-dot circle badge */}
      <div className="relative z-10 flex items-end justify-between gap-4">
        <div className="max-w-[260px]">
          <h3 className="text-2xl font-medium leading-tight tracking-[-0.025em] text-pure sm:text-[1.7rem]">
            {collection.title}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-pure/80 sm:text-[13px]">
            {collection.subtitle}
          </p>
        </div>
        <RustDotBadge tone="white" size="lg" />
      </div>
    </motion.button>
  );
}

interface ProductCardProps {
  product: Product;
  onAddToBag: (
    product: Product,
    color: GarmentColor,
    size: GarmentSize,
  ) => void;
  onQuickView: (product: Product) => void;
}

function ProductCard({
  product,
  onAddToBag,
  onQuickView,
}: ProductCardProps) {
  const [selectedColor, setSelectedColor] = useState<GarmentColor>(
    product.colors[0],
  );
  const [selectedSize, setSelectedSize] = useState<GarmentSize>("M");
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAddToBag(product, selectedColor, selectedSize);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col">
      {/* Photo Stage */}
      <div className="relative overflow-hidden rounded-[20px] border border-line bg-sand">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`Quick view ${product.title}`}
          className="block aspect-[4/5] w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust"
        >
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
          />
        </button>

        {/* Top pills */}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between">
          {product.isNew ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-pure/94 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-noir shadow-sm backdrop-blur-sm">
              <span
                className="h-1.5 w-1.5 rounded-full bg-rust"
                aria-hidden="true"
              />
              New
            </span>
          ) : (
            <span />
          )}

          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-pure/90 text-noir opacity-0 shadow-sm backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>

        {/* Subtle fabric chip on hover bottom-left */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-between opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="rounded-full bg-noir/82 px-3 py-1 font-mono text-[10px] text-linen backdrop-blur-sm">
            View fabric &amp; sizing
          </span>
        </div>
      </div>

      {/* Product Meta */}
      <div className="mt-3.5 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="text-left text-[15px] font-semibold leading-snug tracking-[-0.015em] text-noir transition-colors hover:text-rust"
            >
              {product.title}
            </button>
            <span className="shrink-0 font-mono text-[13px] font-medium text-noir tabular-nums">
              {formatUsd(product.priceUsd)}
            </span>
          </div>

          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
            {product.collectionLabel}
          </p>

          {/* Interactive Color Swatches */}
          <div className="mt-3 flex items-center justify-between gap-2">
            <div
              role="group"
              aria-label={`Select color for ${product.title}`}
              className="flex items-center gap-1.5"
            >
              {product.colors.map((color) => {
                const active = color.name === selectedColor.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    aria-label={`${color.name}`}
                    aria-pressed={active}
                    title={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={`flex h-5 w-5 items-center justify-center rounded-full border transition-transform ${
                      active
                        ? "scale-110 border-noir ring-1 ring-noir ring-offset-1 ring-offset-canvas"
                        : "border-line-strong hover:scale-105"
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-noir/10"
                      style={{ backgroundColor: color.hex }}
                    />
                  </button>
                );
              })}
            </div>
            <span className="truncate text-[11px] text-muted-ink">
              {selectedColor.name}
            </span>
          </div>

          {/* Quick Size Selector XS-XL */}
          <div
            role="group"
            aria-label={`Select size for ${product.title}`}
            className="mt-2.5 flex items-center gap-1"
          >
            {product.sizes.map((size) => {
              const active = size === selectedSize;
              return (
                <button
                  key={size}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedSize(size)}
                  className={`flex-1 rounded-full py-1 font-mono text-[10px] font-medium transition-colors ${
                    active
                      ? "bg-noir text-linen"
                      : "border border-line bg-pure text-muted-ink hover:border-noir hover:text-noir"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Instant Add to Bag Button */}
        <button
          type="button"
          data-testid={`add-to-bag-${product.id}`}
          onClick={handleAdd}
          className={`mt-3.5 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold tracking-[-0.01em] transition-colors ${
            justAdded
              ? "bg-rust text-linen"
              : "border border-noir/15 bg-pure text-noir hover:border-noir hover:bg-noir hover:text-linen"
          }`}
        >
          {justAdded ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Added · {selectedSize}
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add to Bag
            </>
          )}
        </button>
      </div>
    </article>
  );
}

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (
    product: Product,
    color: GarmentColor,
    size: GarmentSize,
  ) => void;
}

function QuickViewModal({
  product,
  onClose,
  onAddToBag,
}: QuickViewModalProps) {
  const reducedMotion = useSafeReducedMotion();
  const [selectedColor, setSelectedColor] = useState<GarmentColor | null>(null);
  const [selectedSize, setSelectedSize] = useState<GarmentSize>("M");

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]);
      setSelectedSize("M");
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && selectedColor ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view: ${product.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.button
            type="button"
            aria-label="Close quick view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-noir/60 backdrop-blur-sm"
          />

          <motion.div
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{
              duration: reducedMotion ? 0 : 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 grid max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-[28px] border border-line bg-canvas shadow-2xl md:grid-cols-2"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view modal"
              className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-pure/95 text-noir shadow-sm transition-colors hover:bg-noir hover:text-linen"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="relative aspect-[4/4.6] overflow-hidden bg-sand md:aspect-auto md:min-h-[460px]">
              <img
                src={product.image}
                alt={product.title}
                className="h-full w-full object-cover object-top"
              />
              {product.isNew ? (
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-pure/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-noir">
                  <span className="h-1.5 w-1.5 rounded-full bg-rust" />
                  New Season
                </span>
              ) : null}
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-rust">
                  {product.collectionLabel}
                </p>
                <h3 className="mt-2 text-2xl font-medium leading-tight tracking-[-0.025em] text-noir">
                  {product.title}
                </h3>
                <p className="mt-2 font-mono text-lg font-semibold text-noir tabular-nums">
                  {formatUsd(product.priceUsd)}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-muted-ink">
                  {product.description}
                </p>

                <div className="mt-5 space-y-2 rounded-2xl border border-line bg-pure p-4 text-xs">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                      Textile
                    </span>
                    <p className="mt-0.5 font-medium text-noir">
                      {product.fabric}
                    </p>
                  </div>
                  <div className="border-t border-line pt-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                      Fit Note
                    </span>
                    <p className="mt-0.5 text-muted-ink">{product.fitNote}</p>
                  </div>
                </div>

                {/* Color Selection */}
                <div className="mt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                    Color — <span className="text-noir">{selectedColor.name}</span>
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    {product.colors.map((color) => {
                      const active = color.name === selectedColor.name;
                      return (
                        <button
                          key={color.name}
                          type="button"
                          aria-label={color.name}
                          aria-pressed={active}
                          onClick={() => setSelectedColor(color)}
                          className={`flex h-7 w-7 items-center justify-center rounded-full border transition-transform ${
                            active
                              ? "border-noir ring-1 ring-noir ring-offset-2 ring-offset-canvas"
                              : "border-line-strong hover:scale-105"
                          }`}
                        >
                          <span
                            className="h-5 w-5 rounded-full border border-noir/10"
                            style={{ backgroundColor: color.hex }}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Size Selection */}
                <div className="mt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                    Size
                  </p>
                  <div className="mt-2 flex items-center gap-1.5">
                    {product.sizes.map((size) => {
                      const active = size === selectedSize;
                      return (
                        <button
                          key={size}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedSize(size)}
                          className={`flex-1 rounded-full py-2 font-mono text-xs font-medium transition-colors ${
                            active
                              ? "bg-noir text-linen"
                              : "border border-line-strong bg-pure text-noir hover:border-noir"
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToBag(product, selectedColor, selectedSize);
                  onClose();
                }}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-noir px-6 py-3.5 text-sm font-semibold text-linen transition-colors hover:bg-rust"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                Add to Bag — {formatUsd(product.priceUsd)}
              </button>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

interface CollectionsShopProps {
  activeCollection: "all" | CollectionSlug;
  onSelectCollection: (value: "all" | CollectionSlug) => void;
  onAddToBag: (
    product: Product,
    color: GarmentColor,
    size: GarmentSize,
  ) => void;
  quickViewProduct: Product | null;
  onOpenQuickView: (product: Product) => void;
  onCloseQuickView: () => void;
}

export function CollectionsShop({
  activeCollection,
  onSelectCollection,
  onAddToBag,
  quickViewProduct,
  onOpenQuickView,
  onCloseQuickView,
}: CollectionsShopProps) {
  const reducedMotion = useSafeReducedMotion();
  const collectionsRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: collectionsRef,
    offset: ["start 88%", "center 45%"],
  });

  const filteredProducts = useMemo(() => {
    if (activeCollection === "all") return PRODUCTS;
    return PRODUCTS.filter((p) => p.collection === activeCollection);
  }, [activeCollection]);

  const handleCollectionCardClick = (slug: CollectionSlug) => {
    onSelectCollection(slug);
    const shopEl = document.getElementById("shop");
    if (shopEl) {
      shopEl.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <>
      {/* Act 2: 3-Col Rounded Collection Banners w/ Scroll-Linked clipPath Wipes */}
      <section
        id="collections"
        ref={collectionsRef}
        aria-labelledby="collections-heading"
        className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10"
      >
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <EyebrowPill>Curated Capsules</EyebrowPill>
            <h2
              id="collections-heading"
              className="mt-4 text-[clamp(2rem,4vw,3.3rem)] font-medium leading-[1.05] tracking-[-0.035em] text-noir"
            >
              Curated for the{" "}
              <span className="font-serif text-[1.08em] font-normal italic text-rust">
                Quiet Hours.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-ink">
            Three modular pillars built from natural European fibers. Select a
            chapter to filter the seasonal edit below.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {COLLECTIONS.map((col, idx) => (
            <CollectionBannerCard
              key={col.id}
              collection={col}
              index={idx}
              isActive={activeCollection === col.slug}
              progress={scrollYProgress}
              reducedMotion={reducedMotion}
              onSelect={handleCollectionCardClick}
            />
          ))}
        </div>
      </section>

      {/* Act 3: Interactive New Arrivals Shop Grid */}
      <section
        id="shop"
        aria-labelledby="shop-heading"
        className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24 lg:px-10"
      >
        <div className="flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <EyebrowPill>Autumn–Winter 2026 Edit</EyebrowPill>
            <h2
              id="shop-heading"
              className="mt-4 text-[clamp(2.1rem,4.4vw,3.7rem)] font-medium leading-[1.04] tracking-[-0.035em] text-noir"
            >
              The Latest in{" "}
              <span className="font-serif text-[1.08em] font-normal italic text-rust">
                KAEVA.
              </span>
            </h2>
          </div>

          {/* Filter Pills w/ spring layoutId active pill */}
          <div
            role="tablist"
            aria-label="Filter garments by collection"
            className="flex flex-wrap items-center gap-1.5 rounded-full border border-line bg-pure p-1.5"
          >
            {[
              { id: "all" as const, label: `All (${PRODUCTS.length})` },
              ...COLLECTIONS.map((c) => ({
                id: c.slug,
                label: c.title,
              })),
            ].map((tab) => {
              const active = activeCollection === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => onSelectCollection(tab.id)}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    active ? "text-linen" : "text-muted-ink hover:text-noir"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="shop-filter-pill"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 360, damping: 32 }
                      }
                      className="absolute inset-0 rounded-full bg-noir"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 8-Card Product Grid */}
        <motion.div
          layout={!reducedMotion}
          className="mt-10 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-12"
        >
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToBag={onAddToBag}
              onQuickView={onOpenQuickView}
            />
          ))}
        </motion.div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={onCloseQuickView}
        onAddToBag={onAddToBag}
      />
    </>
  );
}
