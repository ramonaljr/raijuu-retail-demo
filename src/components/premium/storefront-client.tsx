"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import {
  BRAND,
  PRODUCTS,
  formatUsd,
  type CollectionSlug,
  type GarmentColor,
  type GarmentSize,
  type LookbookEdit,
  type Product,
} from "@/lib/kaeva-data";
import {
  PremiumShell,
  useSafeReducedMotion,
  type BagItem,
} from "@/components/premium/premium-shell";
import { PremiumNav } from "@/components/premium/premium-nav";
import { HeroAtelier } from "@/components/premium/hero-atelier";
import { CollectionsShop } from "@/components/premium/collections-shop";
import { LookbookPan } from "@/components/premium/lookbook-pan";
import { PhilosophyFinale } from "@/components/premium/philosophy-finale";
import { SiteFooter } from "@/components/site-footer";

export function StorefrontClient() {
  const reducedMotion = useSafeReducedMotion();

  const [cartItems, setCartItems] = useState<BagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [activeCollection, setActiveCollection] = useState<
    "all" | CollectionSlug
  >("all");
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null,
  );

  const bagCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems],
  );

  const subtotalUsd = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.priceUsd * item.qty, 0),
    [cartItems],
  );

  const remainingForFreeShipping = Math.max(
    0,
    BRAND.freeShippingThreshold - subtotalUsd,
  );
  const shippingProgressPct = Math.min(
    100,
    (subtotalUsd / BRAND.freeShippingThreshold) * 100,
  );

  useEffect(() => {
    if (!bagOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setBagOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [bagOpen]);

  const addToBag = (
    product: Product,
    color: GarmentColor,
    size: GarmentSize,
  ) => {
    const key = `${product.id}::${color.name}::${size}`;
    setCheckoutDone(false);
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          title: product.title,
          colorName: color.name,
          colorHex: color.hex,
          size,
          priceUsd: product.priceUsd,
          image: product.image,
          qty: 1,
        },
      ];
    });
    setBagOpen(true);
  };

  const addLookbookEdit = (edit: LookbookEdit) => {
    setCheckoutDone(false);
    setCartItems((prev) => {
      const next = [...prev];
      for (const productId of edit.productIds) {
        const product = PRODUCTS.find((p) => p.id === productId);
        if (!product) continue;
        const color = product.colors[0];
        const size: GarmentSize = "M";
        const key = `${product.id}::${color.name}::${size}`;
        const existingIdx = next.findIndex((item) => item.key === key);
        if (existingIdx >= 0) {
          next[existingIdx] = {
            ...next[existingIdx],
            qty: next[existingIdx].qty + 1,
          };
        } else {
          next.push({
            key,
            productId: product.id,
            title: product.title,
            colorName: color.name,
            colorHex: color.hex,
            size,
            priceUsd: product.priceUsd,
            image: product.image,
            qty: 1,
          });
        }
      }
      return next;
    });
    setBagOpen(true);
  };

  const updateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty + delta } : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const removeItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleSimulatedCheckout = () => {
    setCheckoutDone(true);
    setCartItems([]);
  };

  return (
    <PremiumShell>
      <PremiumNav
        bagCount={bagCount}
        onOpenBag={() => {
          setCheckoutDone(false);
          setBagOpen(true);
        }}
      />

      <main>
        <HeroAtelier
          onAddToBag={addToBag}
          onQuickView={setQuickViewProduct}
        />

        <CollectionsShop
          activeCollection={activeCollection}
          onSelectCollection={setActiveCollection}
          onAddToBag={addToBag}
          quickViewProduct={quickViewProduct}
          onOpenQuickView={setQuickViewProduct}
          onCloseQuickView={() => setQuickViewProduct(null)}
        />

        <LookbookPan onAddEdit={addLookbookEdit} />

        <PhilosophyFinale />
      </main>

      <SiteFooter tone="dark" />

      {/* Slide-Over Shopping Bag Drawer */}
      <AnimatePresence>
        {bagOpen ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            data-testid="bag-drawer"
            className="fixed inset-0 z-50 flex justify-end"
          >
            <motion.button
              type="button"
              aria-label="Close shopping bag"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.22 }}
              onClick={() => setBagOpen(false)}
              className="absolute inset-0 bg-noir/55 backdrop-blur-sm"
            />

            <motion.aside
              initial={reducedMotion ? { opacity: 0 } : { x: "100%" }}
              animate={reducedMotion ? { opacity: 1 } : { x: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { x: "100%" }}
              transition={{
                duration: reducedMotion ? 0 : 0.34,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 flex h-full w-[min(94vw,430px)] flex-col bg-canvas shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-line px-6 py-5">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag
                    className="h-4 w-4 text-rust"
                    aria-hidden="true"
                  />
                  <h2 className="text-base font-semibold tracking-[-0.02em] text-noir">
                    Your Bag{" "}
                    <span className="font-mono text-xs font-medium text-muted-ink tabular-nums">
                      ({bagCount})
                    </span>
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setBagOpen(false)}
                  aria-label="Close shopping bag"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line-strong bg-pure text-noir transition-colors hover:bg-noir hover:text-linen"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Free Shipping Progress Bar ($250 threshold) */}
              <div className="border-b border-line bg-pure px-6 py-4">
                <div className="flex items-center gap-2 text-xs font-medium text-noir">
                  <Truck className="h-3.5 w-3.5 shrink-0 text-rust" aria-hidden="true" />
                  {remainingForFreeShipping === 0 ? (
                    <span>
                      You&apos;ve unlocked{" "}
                      <span className="text-rust">
                        complimentary express shipping
                      </span>
                      .
                    </span>
                  ) : (
                    <span>
                      Add{" "}
                      <span className="font-mono font-semibold text-noir tabular-nums">
                        {formatUsd(remainingForFreeShipping)}
                      </span>{" "}
                      more for free express shipping.
                    </span>
                  )}
                </div>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-sand">
                  <motion.div
                    initial={false}
                    animate={{ width: `${shippingProgressPct}%` }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full rounded-full bg-rust"
                  />
                </div>
              </div>

              {/* Drawer Body */}
              <div className="flex-1 overflow-y-auto px-6 py-5">
                {checkoutDone ? (
                  <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-rust-soft text-rust">
                      <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <p className="mt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-rust">
                      Order Ref · KAEVA-2026-4812
                    </p>
                    <h3 className="mt-2 text-2xl font-medium tracking-[-0.025em] text-noir">
                      Demo Checkout Complete
                    </h3>
                    <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-ink">
                      In production, this event syncs straight to GoHighLevel
                      for SMS dispatch updates and VIP repeat-collector drips.
                      No real payment was processed.
                    </p>
                    <div className="mt-6 flex flex-col gap-2.5 w-full max-w-xs">
                      <Link
                        href="/funnel?view=crm"
                        onClick={() => setBagOpen(false)}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-noir px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-linen transition-colors hover:bg-rust"
                      >
                        Inspect Retail GHL CRM
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setCheckoutDone(false);
                          setBagOpen(false);
                        }}
                        className="rounded-full border border-line-strong bg-pure px-5 py-2.5 text-xs font-semibold text-noir"
                      >
                        Continue Browsing
                      </button>
                    </div>
                  </div>
                ) : cartItems.length === 0 ? (
                  <div className="py-10 text-center">
                    <p className="text-sm font-medium text-noir">
                      Your shopping bag is empty.
                    </p>
                    <p className="mt-1.5 text-xs text-muted-ink">
                      Start with one of our most-loved seasonal essentials:
                    </p>

                    <div className="mt-6 space-y-3 text-left">
                      {PRODUCTS.slice(0, 2).map((product) => (
                        <div
                          key={product.id}
                          className="flex items-center gap-3 rounded-2xl border border-line bg-pure p-3"
                        >
                          <img
                            src={product.image}
                            alt={product.title}
                            className="h-16 w-12 shrink-0 rounded-xl object-cover object-top"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-semibold text-noir">
                              {product.title}
                            </p>
                            <p className="mt-0.5 font-mono text-[11px] text-muted-ink tabular-nums">
                              {formatUsd(product.priceUsd)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              addToBag(product, product.colors[0], "M")
                            }
                            className="rounded-full bg-noir px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-linen transition-colors hover:bg-rust"
                          >
                            Add
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <ul className="space-y-4">
                    {cartItems.map((item) => (
                      <li
                        key={item.key}
                        className="flex gap-3.5 rounded-2xl border border-line bg-pure p-3.5"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-24 w-[74px] shrink-0 rounded-xl bg-sand object-cover object-top"
                        />
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-sm font-semibold leading-snug text-noir">
                                {item.title}
                              </p>
                              <button
                                type="button"
                                onClick={() => removeItem(item.key)}
                                aria-label={`Remove ${item.title}`}
                                className="rounded-full p-1 text-muted-ink transition-colors hover:bg-canvas hover:text-rust"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                            <div className="mt-1 flex items-center gap-2 text-xs text-muted-ink">
                              <span
                                className="inline-block h-2.5 w-2.5 rounded-full border border-noir/15"
                                style={{ backgroundColor: item.colorHex }}
                                aria-hidden="true"
                              />
                              <span className="truncate">{item.colorName}</span>
                              <span>·</span>
                              <span className="font-mono text-[11px] font-medium text-noir">
                                {item.size}
                              </span>
                            </div>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-line bg-canvas p-0.5">
                              <button
                                type="button"
                                onClick={() => updateQty(item.key, -1)}
                                aria-label={`Decrease quantity of ${item.title}`}
                                className="inline-flex h-6 w-6 items-center justify-center rounded-full text-noir transition-colors hover:bg-pure"
                              >
                                <Minus className="h-3 w-3" aria-hidden="true" />
                              </button>
                              <span className="w-7 text-center font-mono text-xs font-medium text-noir tabular-nums">
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.key, 1)}
                                aria-label={`Increase quantity of ${item.title}`}
                                className="inline-flex h-6 w-6 items-center justify-center rounded-full text-noir transition-colors hover:bg-pure"
                              >
                                <Plus className="h-3 w-3" aria-hidden="true" />
                              </button>
                            </div>

                            <span className="font-mono text-sm font-semibold text-noir tabular-nums">
                              {formatUsd(item.priceUsd * item.qty)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Drawer Footer */}
              <div className="border-t border-line bg-pure px-6 py-5">
                {cartItems.length > 0 ? (
                  <>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-ink">Subtotal</span>
                      <span
                        data-testid="bag-subtotal"
                        className="font-mono text-lg font-semibold text-noir tabular-nums"
                      >
                        {formatUsd(subtotalUsd)}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-muted-ink">
                      {remainingForFreeShipping === 0
                        ? "Express shipping: Complimentary"
                        : "Shipping & taxes calculated in simulated checkout"}
                    </p>

                    <button
                      type="button"
                      onClick={handleSimulatedCheckout}
                      data-testid="bag-checkout-button"
                      className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-noir px-6 py-3.5 text-sm font-semibold text-linen transition-colors hover:bg-rust"
                    >
                      Proceed to Demo Checkout
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </>
                ) : null}

                <div
                  className={`${
                    cartItems.length > 0 ? "mt-3 border-t border-line pt-3" : ""
                  } flex items-center justify-between`}
                >
                  <span className="text-[11px] text-muted-ink">
                    Need sizing help?
                  </span>
                  <Link
                    href="/funnel"
                    onClick={() => setBagOpen(false)}
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-rust transition-colors hover:text-rust-hover"
                  >
                    VIP Styling Concierge
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </PremiumShell>
  );
}
