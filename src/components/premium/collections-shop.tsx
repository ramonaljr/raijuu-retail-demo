"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Check, Plus, ShoppingBag, X } from "lucide-react";
import {
  COLLECTIONS,
  PRODUCTS,
  formatPrice,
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
  const start = index * 0.08;
  const end = 0.55 + index * 0.1;
  const imgY = useTransform(progress, [start, end], ["-4%", "0%"]);

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(collection.slug)}
      aria-pressed={isActive}
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative flex aspect-[4/4.7] w-full min-w-0 cursor-pointer flex-col justify-end overflow-hidden rounded-[22px] bg-sand p-6 text-left transition-[flex-grow,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:aspect-auto md:h-[clamp(420px,44vw,620px)] md:flex-[1_1_0%] md:hover:grow-[1.75] md:focus-visible:grow-[1.75] hover:shadow-[0_24px_56px_-26px_rgba(21,18,15,0.38)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cognac sm:p-7 ${
        isActive ? "ring-2 ring-cognac ring-offset-2 ring-offset-pure" : ""
      }`}
    >
      <motion.img
        src={collection.image}
        alt={collection.title}
        style={reducedMotion ? undefined : { y: imgY, scale: 1.07 }}
        className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.09]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#15120f]/75 via-[#15120f]/16 to-transparent"
      />

      {/* Bottom lockup matching DRAÉVA 3-card row */}
      <div className="relative z-10 flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="font-mono text-[12px] font-medium uppercase tracking-[0.16em] text-pure/80">
            {collection.subtitle}
          </p>
          <h3 className="mt-1 text-[1.45rem] font-medium leading-tight tracking-[-0.025em] text-pure sm:text-[1.6rem]">
            {collection.title}
          </h3>
          <span className="mt-2 block max-w-[34ch] text-[13px] leading-relaxed text-pure/85 md:max-h-0 md:w-[34ch] md:overflow-hidden md:opacity-0 md:transition-[max-height,opacity] md:duration-500 md:group-hover:max-h-24 md:group-hover:opacity-100 md:group-hover:delay-200 md:group-focus-visible:max-h-24 md:group-focus-visible:opacity-100">
            {collection.description}
          </span>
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

function ProductCard({ product, onAddToBag, onQuickView }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<GarmentSize>("M");
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (size: GarmentSize = selectedSize) => {
    onAddToBag(product, product.colors[0], size);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col">
      {/* Tall rounded lookbook photo frame */}
      <div className="relative overflow-hidden rounded-[20px] bg-canvas">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`Quick view ${product.title}`}
          className="block aspect-[4/4.9] w-full cursor-pointer overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cognac"
        >
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </button>

        {/* Quiet NEW pill */}
        {product.isNew ? (
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-pure/92 px-2.5 py-1 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-noir shadow-sm backdrop-blur-sm">
            NEW
          </span>
        ) : null}

        {/* Hover quick-size & Add to Bag bar (desktop) */}
        <div className="absolute inset-x-3 bottom-3 hidden translate-y-2 flex-col gap-2 rounded-[16px] border border-pure/40 bg-pure/95 p-2.5 opacity-0 shadow-[0_14px_30px_-14px_rgba(21,18,15,0.35)] backdrop-blur-md transition-all duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 sm:flex">
          <div
            role="group"
            aria-label={`Select size for ${product.title}`}
            className="flex items-center gap-1"
          >
            {product.sizes.map((size) => {
              const active = size === selectedSize;
              return (
                <button
                  key={size}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedSize(size)}
                  className={`flex-1 cursor-pointer rounded-full py-1 font-mono text-[12px] font-medium transition-colors ${
                    active
                      ? "bg-noir text-linen"
                      : "bg-canvas text-muted-ink hover:bg-sand hover:text-noir"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            data-testid={`add-to-bag-${product.id}`}
            onClick={() => handleAdd(selectedSize)}
            className={`inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full py-1.5 text-[12px] font-semibold tracking-[-0.01em] transition-colors ${
              justAdded
                ? "bg-cognac text-linen"
                : "bg-noir text-linen hover:bg-cognac"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3 w-3" aria-hidden="true" />
                Added · {selectedSize}
              </>
            ) : (
              <>
                <Plus className="h-3 w-3" aria-hidden="true" />
                Add to Bag · {selectedSize}
              </>
            )}
          </button>
        </div>
      </div>

      {/* Minimal DRAÉVA product metadata */}
      <div className="mt-3.5 flex flex-1 flex-col justify-between px-0.5">
        <div>
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="cursor-pointer text-left text-[14.5px] font-semibold leading-snug tracking-[-0.015em] text-noir transition-colors hover:text-cognac"
          >
            {product.title}
          </button>
          <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-muted-ink">
            {product.description}
          </p>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <span className="font-mono text-[12.5px] font-medium text-noir tabular-nums">
            {formatPrice(product.priceUsd)}
          </span>
          {/* Touch-friendly mobile Add button */}
          <button
            type="button"
            onClick={() => handleAdd("M")}
            aria-label={`Add ${product.title} size M to bag`}
            className="inline-flex items-center gap-1 rounded-full border border-line bg-pure px-3 py-1 font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-noir transition-colors hover:border-noir hover:bg-noir hover:text-linen sm:hidden"
          >
            <Plus className="h-2.5 w-2.5" aria-hidden="true" />
            Bag
          </button>
        </div>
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
            initial={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }
            }
            transition={{
              duration: reducedMotion ? 0 : 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 grid max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-[28px] border border-line bg-pure shadow-2xl md:grid-cols-2"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view modal"
              className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-pure/95 text-noir shadow-sm transition-colors hover:bg-noir hover:text-linen"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="relative aspect-[4/4.6] overflow-hidden bg-canvas md:aspect-auto md:min-h-[460px]">
              <img
                src={product.image}
                alt={product.title}
                className="h-full w-full object-cover object-top"
              />
              {product.isNew ? (
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-pure/95 px-3 py-1 font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-noir">
                  NEW
                </span>
              ) : null}
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="font-mono text-[12px] font-medium uppercase tracking-[0.18em] text-cognac">
                  {product.collectionLabel}
                </p>
                <h3 className="mt-2 text-2xl font-medium leading-tight tracking-[-0.025em] text-noir">
                  {product.title}
                </h3>
                <p className="mt-2 font-mono text-lg font-medium text-noir tabular-nums">
                  {formatPrice(product.priceUsd)}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-muted-ink">
                  {product.description}
                </p>

                <div className="mt-5 space-y-2 rounded-2xl border border-line bg-canvas/60 p-4 text-xs">
                  <div>
                    <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted-ink">
                      Textile
                    </span>
                    <p className="mt-0.5 font-medium text-noir">
                      {product.fabric}
                    </p>
                  </div>
                  <div className="border-t border-line pt-2">
                    <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted-ink">
                      Fit Note
                    </span>
                    <p className="mt-0.5 text-muted-ink">{product.fitNote}</p>
                  </div>
                </div>

                {/* Color Selection */}
                <div className="mt-5">
                  <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted-ink">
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
                          className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border transition-transform ${
                            active
                              ? "border-noir ring-1 ring-noir ring-offset-2 ring-offset-pure"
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
                  <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted-ink">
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
                          className={`flex-1 cursor-pointer rounded-full py-2 font-mono text-xs font-medium transition-colors ${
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

              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onAddToBag(product, selectedColor, selectedSize);
                    onClose();
                  }}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-noir px-6 py-3.5 text-sm font-semibold text-linen transition-colors hover:bg-cognac"
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  Add to Bag — {formatPrice(product.priceUsd)}
                </button>
                <Link
                  href="/funnel"
                  onClick={onClose}
                  className="flex w-full items-center justify-center gap-1.5 rounded-full py-1.5 font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-muted-ink transition-colors hover:text-cognac"
                >
                  Need sizing advice? Open Styling Quiz
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>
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
  const [showAllProducts, setShowAllProducts] = useState(false);

  const { scrollYProgress } = useScroll({
    target: collectionsRef,
    offset: ["start end", "end start"],
  });

  const visibleProducts = useMemo(() => {
    const filtered =
      activeCollection === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.collection === activeCollection);
    if (activeCollection !== "all" || showAllProducts) return filtered;
    return filtered.slice(0, 4);
  }, [activeCollection, showAllProducts]);

  const handleCollectionCardClick = (slug: CollectionSlug) => {
    onSelectCollection(slug);
    setShowAllProducts(true);
    const shopEl = document.getElementById("new-arrivals");
    if (shopEl) {
      shopEl.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  const handleShowAllCollections = () => {
    onSelectCollection("all");
    setShowAllProducts(true);
    const shopEl = document.getElementById("new-arrivals");
    if (shopEl) {
      shopEl.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <>
      {/* Section 1 — Pieces Worth Keeping. (Pure white) */}
      <section
        id="collections"
        ref={collectionsRef}
        aria-labelledby="collections-heading"
        className="scroll-mt-16 bg-pure py-16 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 grid gap-6 sm:mb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <EyebrowPill tone="soft">Curated For You</EyebrowPill>
              <h2
                id="collections-heading"
                className="mt-4 text-[clamp(2.15rem,4vw,3.35rem)] font-medium leading-[1.06] tracking-[-0.035em] text-noir"
              >
                Pieces Worth Keeping.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pl-12">
              <p className="max-w-sm text-[13.5px] leading-relaxed text-muted-ink sm:text-[14px]">
                A considered collection of everyday essentials and elevated
                wardrobe staples. Discover thoughtful design, beautiful textures,
                and silhouettes made to last beyond the season.
              </p>
              <button
                type="button"
                onClick={handleShowAllCollections}
                className="group mt-5 inline-flex cursor-pointer items-center gap-3 rounded-full border border-line-strong bg-pure py-1 pl-4 pr-1 text-[12px] font-medium tracking-[-0.01em] text-noir transition-colors hover:border-noir sm:pl-5"
              >
                <span>Shop All Collections</span>
                <RustDotBadge tone="noir" size="sm" />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-5 md:flex-row lg:gap-6">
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
        </div>
      </section>

      {/* Section 2 — The Latest in KAEVA. (Pure white) */}
      <section
        id="new-arrivals"
        aria-labelledby="shop-heading"
        className="scroll-mt-16 bg-pure py-16 sm:py-24 lg:py-28"
      >
        <div id="shop" className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 grid gap-6 sm:mb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <EyebrowPill tone="soft">Just Arrived</EyebrowPill>
              <h2
                id="shop-heading"
                className="mt-4 text-[clamp(2.15rem,4vw,3.35rem)] font-medium leading-[1.06] tracking-[-0.035em] text-noir"
              >
                The Latest in KAEVA.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pl-12">
              <p className="max-w-sm text-[13.5px] leading-relaxed text-muted-ink sm:text-[14px]">
                Meet the newest additions to our collection. Designed with
                intention, crafted with care, and made for the moments that
                matter.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    if (activeCollection !== "all") {
                      onSelectCollection("all");
                      setShowAllProducts(true);
                    } else {
                      setShowAllProducts((prev) => !prev);
                    }
                  }}
                  className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-line-strong bg-pure py-1 pl-4 pr-1 text-[12px] font-medium tracking-[-0.01em] text-noir transition-colors hover:border-noir sm:pl-5"
                >
                  <span>
                    {activeCollection !== "all"
                      ? "View All New Arrivals"
                      : showAllProducts
                        ? "Show Curated 4"
                        : "View All New Arrivals"}
                  </span>
                  <RustDotBadge tone="noir" size="sm" />
                </button>

                {activeCollection !== "all" ? (
                  <button
                    type="button"
                    onClick={() => onSelectCollection("all")}
                    className="cursor-pointer rounded-full bg-canvas px-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.14em] text-cognac transition-colors hover:bg-sand"
                  >
                    Clear Filter ×
                  </button>
                ) : null}
              </div>
            </div>
          </div>

          {/* 4-Column Tall Lookbook Product Grid */}
          <motion.div
            layout={!reducedMotion}
            className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-12"
          >
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToBag={onAddToBag}
                onQuickView={onOpenQuickView}
              />
            ))}
          </motion.div>
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={onCloseQuickView}
        onAddToBag={onAddToBag}
      />
    </>
  );
}
