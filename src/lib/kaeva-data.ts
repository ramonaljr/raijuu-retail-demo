export const BASE_PATH = "/retail-demo";

export const BRAND = {
  name: "Kaeva Atelier",
  wordmark: "KAEVA",
  tagline: "Contemporary Wardrobe & Considered Essentials",
  description:
    "Quiet architectural silhouettes cut from Belgian flax linen, virgin merino, and unbleached cotton poplin, designed in small seasonal runs across SoHo & Copenhagen.",
  city: "SoHo NY & Copenhagen",
  address: "118 Mercer St, SoHo, New York · Bredgade 42, Copenhagen",
  phone: "(212) 555-0149",
  phoneHref: "tel:+12125550149",
  email: "concierge@kaeva-demo.example",
  hours: "Mon–Sat · 10:00 AM–7:00 PM EST",
  shippingNote: "Free express shipping over $250",
  freeShippingThreshold: 250,
  rating: "4.9",
  reviewCount: "640",
  availability: "Autumn–Winter 2026 Capsule",
  disclosureShort: "Concept Demo",
} as const;

export const MEDIA = {
  heroEditorial: `${BASE_PATH}/media/hero-editorial.jpg`,
  prodShirt: `${BASE_PATH}/media/prod-shirt.jpg`,
  prodTailored: `${BASE_PATH}/media/prod-tailored.jpg`,
  prodKnit: `${BASE_PATH}/media/prod-knit.jpg`,
  prodCoat: `${BASE_PATH}/media/prod-coat.jpg`,
  fabricRolls: `${BASE_PATH}/media/fabric-rolls.jpg`,
  lookbook1: `${BASE_PATH}/media/lookbook-1.jpg`,
  lookbook2: `${BASE_PATH}/media/lookbook-2.jpg`,
} as const;

export type CollectionSlug = "everyday" | "tailoring" | "basics";

export interface CollectionItem {
  id: CollectionSlug;
  slug: CollectionSlug;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  itemCount: number;
}

export const COLLECTIONS: CollectionItem[] = [
  {
    id: "everyday",
    slug: "everyday",
    index: "01",
    title: "Everyday Essentials",
    subtitle: "SHIRTS, KNITWEAR & BASICS",
    description:
      "Relaxed organic poplin and sandwashed silk cut to go from morning coffee to a gallery evening.",
    image: MEDIA.prodKnit,
    itemCount: 3,
  },
  {
    id: "tailoring",
    slug: "tailoring",
    index: "02",
    title: "Modern Tailoring",
    subtitle: "TROUSERS, JACKETS & COATS",
    description:
      "Soft-shouldered coats, double-breasted blazers, and fluid linen trousers patterned for effortless layering.",
    image: MEDIA.prodCoat,
    itemCount: 3,
  },
  {
    id: "basics",
    slug: "basics",
    index: "03",
    title: "Elevated Basics",
    subtitle: "TEES, KNITS & LAYERS",
    description:
      "Breathable natural-fiber foundation pieces knitted on low-tension looms to hold their shape season after season.",
    image: MEDIA.prodShirt,
    itemCount: 2,
  },
];

export type GarmentSize = "XS" | "S" | "M" | "L" | "XL";

export interface GarmentColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  title: string;
  collection: CollectionSlug;
  collectionLabel: string;
  priceUsd: number;
  isNew: boolean;
  colors: GarmentColor[];
  sizes: GarmentSize[];
  fabric: string;
  fitNote: string;
  image: string;
  description: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "essential-oversized-shirt",
    title: "The Essential Oversized Shirt",
    collection: "everyday",
    collectionLabel: "Everyday Essentials",
    priceUsd: 95,
    isNew: true,
    colors: [
      { name: "Chalk Ivory", hex: "#F5F1EA" },
      { name: "Oatmeal Sand", hex: "#D6CBB8" },
      { name: "Espresso Noir", hex: "#15120F" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    fabric: "100% Organic Cotton Poplin · 140gsm",
    fitNote: "Relaxed drop-shoulder silhouette; take your usual size for intended drape.",
    image: MEDIA.prodShirt,
    description:
      "A relaxed silhouette with a clean finish. An everyday essential, reimagined.",
  },
  {
    id: "pleated-linen-trouser",
    title: "The Modern Tailored Trouser",
    collection: "tailoring",
    collectionLabel: "Modern Tailoring",
    priceUsd: 135,
    isNew: true,
    colors: [
      { name: "Espresso Noir", hex: "#15120F" },
      { name: "Raw Linen", hex: "#CFC4B3" },
      { name: "Deep Cognac", hex: "#7A2E14" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    fabric: "100% Belgian Flax Linen · Enzyme-washed",
    fitNote: "High-waisted wide leg with subtle front pleats; true to waist size.",
    image: MEDIA.prodTailored,
    description:
      "Refined proportions and effortless comfort for a polished everyday look.",
  },
  {
    id: "ribbed-organic-tank",
    title: "The Sculpted Knit Top",
    collection: "basics",
    collectionLabel: "Elevated Basics",
    priceUsd: 78,
    isNew: true,
    colors: [
      { name: "Alabaster", hex: "#FAF8F4" },
      { name: "Warm Sand", hex: "#D9CFC1" },
      { name: "Charcoal", hex: "#2A2520" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    fabric: "96% GOTS Organic Cotton, 4% Elastane",
    fitNote: "Close-fitting rib knit with clean bound neckline; true to size.",
    image: MEDIA.prodKnit,
    description:
      "A soft, structured knit designed to bring quiet elegance to your wardrobe.",
  },
  {
    id: "structured-wool-coat",
    title: "The Everyday Structured Jacket",
    collection: "tailoring",
    collectionLabel: "Modern Tailoring",
    priceUsd: 210,
    isNew: true,
    colors: [
      { name: "Warm Camel", hex: "#B08963" },
      { name: "Espresso Noir", hex: "#15120F" },
      { name: "Stone Taupe", hex: "#8B8176" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    fabric: "90% Virgin Wool, 10% Cashmere · Double-faced",
    fitNote: "Generous belted column fit engineered to layer smoothly over chunky knits.",
    image: MEDIA.prodCoat,
    description:
      "A contemporary layer with understated details and timeless appeal.",
  },
  {
    id: "double-breasted-sand-blazer",
    title: "Double-Breasted Sand Blazer",
    collection: "tailoring",
    collectionLabel: "Modern Tailoring",
    priceUsd: 340,
    isNew: true,
    colors: [
      { name: "Oatmeal Sand", hex: "#D1C4B0" },
      { name: "Espresso Noir", hex: "#171411" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    fabric: "72% Virgin Wool, 28% Linen · Half-canvassed",
    fitNote: "Elongated unisex tailoring with soft natural shoulder line.",
    image: MEDIA.lookbook2,
    description:
      "Sharp peak-lapel blazer constructed with a breathable Bemberg lining, internal welt pockets, and subtle corozo buttons.",
  },
  {
    id: "merino-crewneck-knit",
    title: "Merino Crewneck Knit",
    collection: "basics",
    collectionLabel: "Elevated Basics",
    priceUsd: 195,
    isNew: true,
    colors: [
      { name: "Oatmeal Cream", hex: "#E4D9C8" },
      { name: "Walnut Bark", hex: "#5C4738" },
      { name: "Rust Ochre", hex: "#9D3C19" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    fabric: "100% Extrafine Merino Wool · 7-gauge",
    fitNote: "Relaxed boxy torso with lightly tapered rib cuffs.",
    image: MEDIA.heroEditorial,
    description:
      "Spun in Biella from traceable non-mulesed merino yarn with saddle-shoulder seams and a lofty matte handfeel.",
  },
  {
    id: "relaxed-poplin-trench",
    title: "Relaxed Poplin Trench",
    collection: "tailoring",
    collectionLabel: "Modern Tailoring",
    priceUsd: 365,
    isNew: false,
    colors: [
      { name: "Driftwood Beige", hex: "#C2B19B" },
      { name: "Deep Slate", hex: "#35312D" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    fabric: "100% Water-Repellent Organic Cotton Gabardine",
    fitNote: "Fluid ankle-skimming silhouette designed for transitional layering.",
    image: MEDIA.lookbook1,
    description:
      "Minimalist raglan-sleeve trench stripped of excess hardware, finished with a storm flap, horn buttons, and deep welt pockets.",
  },
  {
    id: "silk-bias-midi-skirt",
    title: "Silk Bias Midi Skirt",
    collection: "everyday",
    collectionLabel: "Everyday Essentials",
    priceUsd: 230,
    isNew: true,
    colors: [
      { name: "Warm Linen", hex: "#DFD5C6" },
      { name: "Burnt Sienna", hex: "#B94A22" },
      { name: "Noir", hex: "#171411" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    fabric: "100% Mulberry Silk Charmeuse · 22mm",
    fitNote: "Bias-cut skims the hip smoothly; concealed elastic waistband.",
    image: MEDIA.fabricRolls,
    description:
      "Matte-lustre heavyweight silk skirt engineered on the true 45-degree bias for quiet movement paired with knitwear or crisp shirting.",
  },
];

export interface LookbookEdit {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  season: string;
  pieces: string[];
  productIds: string[];
  totalUsd: number;
  image: string;
  note: string;
}

export const LOOKBOOK_EDITS: LookbookEdit[] = [
  {
    id: "edit-architect",
    index: "01",
    title: "The Warm Architect",
    subtitle: "Oatmeal knitwear meets fluid suiting",
    season: "AW26 · Look 04",
    pieces: ["Merino Crewneck Knit", "Pleated Linen Trouser"],
    productIds: ["merino-crewneck-knit", "pleated-linen-trouser"],
    totalUsd: 405,
    image: MEDIA.heroEditorial,
    note: "Tonal layering built around unbleached merino and wide linen movement.",
  },
  {
    id: "edit-morning-poplin",
    index: "02",
    title: "Studio Morning",
    subtitle: "Crisp ivory cotton & everyday calm",
    season: "AW26 · Look 09",
    pieces: ["The Essential Oversized Shirt", "Ribbed Organic Tank"],
    productIds: ["essential-oversized-shirt", "ribbed-organic-tank"],
    totalUsd: 230,
    image: MEDIA.prodShirt,
    note: "Effortless desk-to-dinner foundation grounded in breathable Italian poplin.",
  },
  {
    id: "edit-commuter-coat",
    index: "03",
    title: "City Transit Coat",
    subtitle: "Double-faced wool & structured lines",
    season: "AW26 · Look 12",
    pieces: ["Structured Wool Atelier Coat", "Pleated Linen Trouser"],
    productIds: ["structured-wool-coat", "pleated-linen-trouser"],
    totalUsd: 600,
    image: MEDIA.prodCoat,
    note: "Warm architectural drape sculpted to hold its line against autumn wind.",
  },
  {
    id: "edit-duet-trench",
    index: "04",
    title: "Transitional Uniform",
    subtitle: "Gabardine trench paired with sand tailoring",
    season: "AW26 · Look 15",
    pieces: ["Relaxed Poplin Trench", "Double-Breasted Sand Blazer"],
    productIds: ["relaxed-poplin-trench", "double-breasted-sand-blazer"],
    totalUsd: 705,
    image: MEDIA.lookbook2,
    note: "Two quiet outerwear icons designed to travel lightly across climates.",
  },
];

export interface CraftStandard {
  id: string;
  number: string;
  title: string;
  metric: string;
  description: string;
}

export const CRAFT_STANDARDS: CraftStandard[] = [
  {
    id: "traceable-mills",
    number: "01",
    title: "Traceable European Mills",
    metric: "100% Certified",
    description:
      "Belgian flax linen, Biella merino, and GOTS-certified organic cotton sourced directly from family-run mills with zero synthetic blends.",
  },
  {
    id: "small-batch",
    number: "02",
    title: "Small-Batch Atelier Runs",
    metric: "180–240 pcs",
    description:
      "Every garment is cut in numbered seasonal drops to eliminate overproduction and ensure exact seam inspection prior to dispatch.",
  },
  {
    id: "lifetime-mending",
    number: "03",
    title: "Complimentary Repairs",
    metric: "Lifetime Care",
    description:
      "Return any Kaeva piece to our SoHo or Copenhagen showroom for free button replacement, seam reinforcement, and steam pressing.",
  },
  {
    id: "carbon-neutral",
    number: "04",
    title: "Plastic-Free Packaging",
    metric: "48h Dispatch",
    description:
      "Shipped in FSC-certified linen-wrapped garment boxes with express climate-neutral couriers and 30-day complimentary returns.",
  },
];

export interface CustomerReview {
  id: string;
  name: string;
  initials: string;
  location: string;
  item: string;
  rating: number;
  quote: string;
}

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: "rev-1",
    name: "Clara Lindholm",
    initials: "CL",
    location: "Copenhagen",
    item: "Structured Wool Atelier Coat",
    rating: 5,
    quote:
      "The double-faced wool hangs like a bespoke coat twice its price. I wore it across three rainy weeks in October and barely touched my other outerwear.",
  },
  {
    id: "rev-2",
    name: "Hannah Sato",
    initials: "HS",
    location: "Brooklyn, NY",
    item: "The Essential Oversized Shirt",
    rating: 5,
    quote:
      "Crisp without feeling stiff. The collar holds its shape cleanly under a blazer, and the mother-of-pearl buttons give it quiet precision.",
  },
  {
    id: "rev-3",
    name: "Naomi Mercer",
    initials: "NM",
    location: "San Francisco, CA",
    item: "Merino Crewneck Knit",
    rating: 5,
    quote:
      "No itch, zero pilling after a full winter rotation, and the oatmeal tone pairs seamlessly with both espresso wool trousers and raw denim.",
  },
  {
    id: "rev-4",
    name: "David Okafor",
    initials: "DO",
    location: "London, UK",
    item: "Double-Breasted Sand Blazer",
    rating: 5,
    quote:
      "Their VIP styling quiz nailed my exact shoulder fit in one message. The packaging and handwritten sizing card felt deeply thoughtful.",
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: "faq-sizing",
    question: "How does Kaeva sizing run?",
    answer:
      "Most pieces are cut with a relaxed, architectural drape. Take your usual size for the intended editorial silhouette, or size down one step in shirting and outerwear for a closer shoulder fit.",
  },
  {
    id: "faq-shipping",
    question: "When does my order ship and is express shipping free?",
    answer:
      "Orders placed before 2:00 PM EST ship the same business day from our New York or Copenhagen warehouse. Express shipping is complimentary on all orders over $250.",
  },
  {
    id: "faq-returns",
    question: "What is your return and exchange policy?",
    answer:
      "Unworn garments with original atelier tags may be returned or exchanged within 30 days using the prepaid courier label included inside every parcel.",
  },
  {
    id: "faq-care",
    question: "How should I care for Belgian linen and double-faced wool?",
    answer:
      "Air wool outerwear on a wide wooden hanger between wears and steam lightly rather than dry-cleaning frequently. Linen shirts wash cold on gentle and soften naturally with every hang-dry.",
  },
  {
    id: "faq-styling",
    question: "How does the 1:1 Virtual Capsule Styling session work?",
    answer:
      "Complete the 60-second Style Quiz in our Funnel view to match your silhouette, fabrics, and wardrobe budget. Our stylists text you a curated 3-piece edit and reserve a complimentary 20-minute fitting call.",
  },
  {
    id: "faq-demo",
    question: "Is this a live ecommerce store?",
    answer:
      "No, Kaeva Atelier is a concept demonstration storefront illustrating catalog UX, slide-over shopping bag flows, abandoned-cart SMS recovery, and GoHighLevel retail CRM automation. No real charges or messages occur.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Funnel: 4-Step VIP Capsule Styling & Drop Qualifier                        */
/* -------------------------------------------------------------------------- */

export interface FunnelOption {
  id: string;
  label: string;
  sublabel: string;
  scoreBonus: number;
  tag?: string;
}

export const FUNNEL_STYLE_OPTIONS: FunnelOption[] = [
  {
    id: "architectural-tailoring",
    label: "Modern Tailoring",
    sublabel: "Structured coats, double-breasted blazers & pleated trousers",
    scoreBonus: 28,
    tag: "Popular",
  },
  {
    id: "relaxed-minimalism",
    label: "Everyday Minimalism",
    sublabel: "Oversized poplin shirting, fluid silk skirts & soft neutrals",
    scoreBonus: 22,
  },
  {
    id: "foundation-capsule",
    label: "Foundation Basics",
    sublabel: "Fine-gauge merino knits, ribbed cotton tanks & layering staples",
    scoreBonus: 18,
  },
  {
    id: "full-season-edit",
    label: "Complete 4-Piece Capsule",
    sublabel: "Head-to-toe curated seasonal wardrobe styled 1:1",
    scoreBonus: 34,
    tag: "VIP Priority",
  },
];

export const FUNNEL_FABRIC_OPTIONS: FunnelOption[] = [
  {
    id: "linen-poplin",
    label: "Linen & Organic Poplin",
    sublabel: "Chalk ivory, sand & driftwood breathable weaves",
    scoreBonus: 18,
  },
  {
    id: "wool-cashmere",
    label: "Double-Faced Wool & Cashmere",
    sublabel: "Warm camel, walnut & espresso structured drape",
    scoreBonus: 26,
    tag: "Signature",
  },
  {
    id: "merino-silk",
    label: "Merino Knit & Mulberry Silk",
    sublabel: "Low-tension tonal knitwear paired with matte bias silk",
    scoreBonus: 22,
  },
  {
    id: "monochrome-noir",
    label: "Espresso Noir Monochrome",
    sublabel: "Sharp dark tailoring accented with terracotta clay",
    scoreBonus: 20,
  },
];

export const FUNNEL_BUDGET_OPTIONS: FunnelOption[] = [
  {
    id: "starter-edit",
    label: "$250 – $450",
    sublabel: "1–2 anchor garments (qualifies for free express shipping)",
    scoreBonus: 14,
  },
  {
    id: "seasonal-edit",
    label: "$450 – $850",
    sublabel: "3-piece modular edit with early-access drop code",
    scoreBonus: 24,
    tag: "Most Popular",
  },
  {
    id: "atelier-capsule",
    label: "$850 – $1,500+",
    sublabel: "Full seasonal capsule + private SoHo/virtual styling",
    scoreBonus: 32,
    tag: "VIP Tier",
  },
];

export const FUNNEL_FIT_OPTIONS: FunnelOption[] = [
  {
    id: "relaxed-oversized",
    label: "Relaxed & Oversized",
    sublabel: "Editorial drop shoulder with generous layering room",
    scoreBonus: 10,
  },
  {
    id: "true-tailored",
    label: "True Tailored Line",
    sublabel: "Clean shoulder frame with balanced straight drape",
    scoreBonus: 12,
  },
  {
    id: "petite-cropped",
    label: "Balanced / Shorter Hem",
    sublabel: "Proportion-checked sleeves and high-waisted rises",
    scoreBonus: 10,
  },
];

export const FUNNEL_TIME_SLOTS = [
  "Thu · 11:00 AM EST",
  "Thu · 3:30 PM EST",
  "Fri · 10:30 AM EST",
  "Sat · 1:00 PM EST",
] as const;

export interface RetailLeadInput {
  styleId: string;
  fabricId: string;
  budgetId: string;
  fitId: string;
  name: string;
  email: string;
  phone: string;
  size: GarmentSize;
  slot?: string;
}

export interface ScoredRetailLead {
  score: number;
  tier: "VIP Priority" | "Qualified Edit" | "Nurture List";
  estimatedAovUsd: number;
  recommendedEditId: string;
  recommendedPieces: string[];
  vipCode: string;
  routeAction: string;
}

export function scoreRetailLead(input: Pick<RetailLeadInput, "styleId" | "fabricId" | "budgetId" | "fitId">): ScoredRetailLead {
  const style = FUNNEL_STYLE_OPTIONS.find((o) => o.id === input.styleId) ?? FUNNEL_STYLE_OPTIONS[0];
  const fabric = FUNNEL_FABRIC_OPTIONS.find((o) => o.id === input.fabricId) ?? FUNNEL_FABRIC_OPTIONS[0];
  const budget = FUNNEL_BUDGET_OPTIONS.find((o) => o.id === input.budgetId) ?? FUNNEL_BUDGET_OPTIONS[1];
  const fit = FUNNEL_FIT_OPTIONS.find((o) => o.id === input.fitId) ?? FUNNEL_FIT_OPTIONS[0];

  const rawScore = 18 + style.scoreBonus + fabric.scoreBonus + budget.scoreBonus + fit.scoreBonus;
  const score = Math.min(99, Math.max(42, rawScore));

  const tier: ScoredRetailLead["tier"] =
    score >= 82 ? "VIP Priority" : score >= 66 ? "Qualified Edit" : "Nurture List";

  const estimatedAovUsd =
    input.budgetId === "atelier-capsule"
      ? 1120
      : input.budgetId === "seasonal-edit"
        ? 645
        : 355;

  const recommendedEditId =
    input.styleId === "architectural-tailoring" || input.fabricId === "wool-cashmere"
      ? "edit-commuter-coat"
      : input.styleId === "relaxed-minimalism"
        ? "edit-morning-poplin"
        : input.styleId === "full-season-edit"
          ? "edit-duet-trench"
          : "edit-architect";

  const edit = LOOKBOOK_EDITS.find((e) => e.id === recommendedEditId) ?? LOOKBOOK_EDITS[0];

  const vipCode = tier === "VIP Priority" ? "KAEVA-VIP10" : "KAEVA-FIRST";
  const routeAction =
    tier === "VIP Priority"
      ? "Assign SoHo Senior Stylist + reserve early-access pieces for 24h"
      : tier === "Qualified Edit"
        ? "Send curated SMS lookbook + 10% first-capsule link"
        : "Enroll in seasonal linen drop & editorial journal drip";

  return {
    score,
    tier,
    estimatedAovUsd,
    recommendedEditId: edit.id,
    recommendedPieces: edit.pieces,
    vipCode,
    routeAction,
  };
}

export function buildWebhookPayload(input: RetailLeadInput, scored: ScoredRetailLead) {
  return {
    event: "kaeva.vip_quiz_completed",
    source: "retail-demo-funnel",
    timestamp: "2026-12-21T20:15:00Z",
    contact: {
      name: input.name,
      email: input.email,
      phone: input.phone,
      size: input.size,
      preferredSlot: input.slot ?? null,
    },
    profile: {
      style: input.styleId,
      fabric: input.fabricId,
      budget: input.budgetId,
      fit: input.fitId,
    },
    scoring: {
      score: scored.score,
      tier: scored.tier,
      estimatedAovUsd: scored.estimatedAovUsd,
      vipCode: scored.vipCode,
      pipelineStage: "cart-quiz",
    },
    automation: {
      routeAction: scored.routeAction,
      smsTemplate: "vip_capsule_match_v2",
      shopifyDraftOrder: true,
    },
  };
}

export function buildSmsPreview(input: RetailLeadInput, scored: ScoredRetailLead): string {
  const firstName = input.name.trim().split(" ")[0] || "there";
  const pieceList = scored.recommendedPieces.join(" + ");
  const slotLine = input.slot
    ? ` Your 20-min virtual fitting is held for ${input.slot}.`
    : " Reply 1 to hold a 20-min virtual fitting this week.";

  return `Hi ${firstName} — this is Kaeva Atelier. Based on your quiz (size ${input.size}), our stylists paired ${pieceList}. Use ${scored.vipCode} for 10% off + free express shipping over $250.${slotLine}`;
}

/* -------------------------------------------------------------------------- */
/*  CRM Dashboard Seed Data (Ecommerce / Retail GHL Pipeline)                 */
/* -------------------------------------------------------------------------- */

export type CrmStageId =
  | "cart-quiz"
  | "vip-styled"
  | "order-placed"
  | "repeat-collector";

export interface CrmStage {
  id: CrmStageId;
  label: string;
  shortLabel: string;
  description: string;
}

export const CRM_STAGES: CrmStage[] = [
  {
    id: "cart-quiz",
    label: "Cart / Quiz Lead",
    shortLabel: "Cart / Quiz",
    description: "Abandoned bag or completed VIP styling quiz awaiting reply",
  },
  {
    id: "vip-styled",
    label: "VIP Styled",
    shortLabel: "VIP Styled",
    description: "Curated edit sent via SMS with sizing check & reserved stock",
  },
  {
    id: "order-placed",
    label: "Order Placed",
    shortLabel: "Ordered",
    description: "Converted capsule checkout dispatched from SoHo or Copenhagen",
  },
  {
    id: "repeat-collector",
    label: "Repeat Collector",
    shortLabel: "Collector",
    description: "Multi-season VIP client enrolled in early drop previews",
  },
];

export interface CrmMessage {
  id: string;
  sender: "shopper" | "atelier" | "system";
  text: string;
  time: string;
}

export interface CrmLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  source: "Abandoned Cart" | "VIP Style Quiz" | "Instagram Drop" | "Showroom Waitlist";
  stage: CrmStageId;
  score: number;
  cartValueUsd: number;
  itemsSummary: string;
  size: GarmentSize;
  assignedStylist: string;
  lastTouch: string;
  fittingSlot?: string;
  isLiveSubmission?: boolean;
  messages: CrmMessage[];
}

export const CRM_INITIAL_LEADS: CrmLead[] = [
  {
    id: "lead-maya",
    name: "Maya Lindqvist",
    email: "maya.lindqvist@demo.example",
    phone: "(212) 555-0182",
    city: "Tribeca, NY",
    source: "Abandoned Cart",
    stage: "cart-quiz",
    score: 88,
    cartValueUsd: 535,
    itemsSummary: "Structured Wool Atelier Coat + Essential Shirt (S)",
    size: "S",
    assignedStylist: "Freja Holm",
    lastTouch: "2m ago",
    messages: [
      {
        id: "m1",
        sender: "system",
        text: "Abandoned cart webhook fired · $535 left at shipping step",
        time: "10:14 AM",
      },
      {
        id: "m2",
        sender: "atelier",
        text: "Hi Maya, we held your Camel Wool Coat (S) for 12 hours. Would you like our sizing note or a 10% VIP code (KAEVA-VIP10) to complete express checkout?",
        time: "10:15 AM",
      },
    ],
  },
  {
    id: "lead-elena",
    name: "Elena Morales",
    email: "elena.morales@demo.example",
    phone: "(310) 555-0136",
    city: "Santa Monica, CA",
    source: "VIP Style Quiz",
    stage: "cart-quiz",
    score: 79,
    cartValueUsd: 405,
    itemsSummary: "Merino Crewneck Knit + Pleated Linen Trouser (M)",
    size: "M",
    assignedStylist: "Sora Takahashi",
    lastTouch: "18m ago",
    messages: [
      {
        id: "m3",
        sender: "system",
        text: "VIP Capsule Quiz completed · Modern Tailoring + Linen/Merino",
        time: "9:58 AM",
      },
      {
        id: "m4",
        sender: "shopper",
        text: "Are the Pleated Linen Trousers lined or semi-sheer in Raw Linen?",
        time: "10:02 AM",
      },
    ],
  },
  {
    id: "lead-chloe",
    name: "Chloe Bernard",
    email: "chloe.bernard@demo.example",
    phone: "(917) 555-0194",
    city: "West Village, NY",
    source: "VIP Style Quiz",
    stage: "vip-styled",
    score: 92,
    cartValueUsd: 705,
    itemsSummary: "Relaxed Poplin Trench + Double-Breasted Sand Blazer (S)",
    size: "S",
    assignedStylist: "Freja Holm",
    lastTouch: "42m ago",
    messages: [
      {
        id: "m5",
        sender: "atelier",
        text: "Hi Chloe! Both the Poplin Trench and Sand Blazer (S) are reserved in SoHo. Reply HOLD to keep them for your Saturday fitting.",
        time: "9:30 AM",
      },
      {
        id: "m6",
        sender: "shopper",
        text: "HOLD please, excited to compare the shoulder drape in person.",
        time: "9:34 AM",
      },
    ],
  },
  {
    id: "lead-julian",
    name: "Julian Park",
    email: "julian.park@demo.example",
    phone: "(415) 555-0161",
    city: "Pacific Heights, SF",
    source: "Instagram Drop",
    stage: "order-placed",
    score: 94,
    cartValueUsd: 840,
    itemsSummary: "Wool Coat (L) + Merino Knit (L) + Oversized Shirt (L)",
    size: "L",
    assignedStylist: "Sora Takahashi",
    lastTouch: "3h ago",
    messages: [
      {
        id: "m7",
        sender: "system",
        text: "Shopify Order #KV-4819 paid · $840 · Free Express Shipping",
        time: "7:12 AM",
      },
      {
        id: "m8",
        sender: "atelier",
        text: "Thank you, Julian. Your autumn capsule is hand-packed in SoHo and ships via climate-neutral express today.",
        time: "7:14 AM",
      },
    ],
  },
  {
    id: "lead-ingrid",
    name: "Ingrid Nissen",
    email: "ingrid.nissen@demo.example",
    phone: "(646) 555-0128",
    city: "Copenhagen / NYC",
    source: "Showroom Waitlist",
    stage: "repeat-collector",
    score: 97,
    cartValueUsd: 1380,
    itemsSummary: "3-Season Collector · Full Tailoring + Silk Bias Edits",
    size: "S",
    assignedStylist: "Freja Holm",
    lastTouch: "1d ago",
    messages: [
      {
        id: "m9",
        sender: "atelier",
        text: "Early access unlocked for Ingrid, the Burnt Sienna Silk Bias Skirt arrives 48h ahead of public release.",
        time: "Yesterday",
      },
      {
        id: "m10",
        sender: "shopper",
        text: "Just added size S to my account! Thank you as always.",
        time: "Yesterday",
      },
    ],
  },
  {
    id: "lead-amara",
    name: "Amara Osei",
    email: "amara.osei@demo.example",
    phone: "(312) 555-0177",
    city: "Gold Coast, IL",
    source: "Abandoned Cart",
    stage: "repeat-collector",
    score: 91,
    cartValueUsd: 965,
    itemsSummary: "2nd Capsule · Sand Blazer (M) + Silk Midi + Ribbed Tank",
    size: "M",
    assignedStylist: "Sora Takahashi",
    lastTouch: "2d ago",
    messages: [
      {
        id: "m11",
        sender: "system",
        text: "Post-purchase repeat drip triggered · Day 30 fabric care note",
        time: "2 days ago",
      },
      {
        id: "m12",
        sender: "shopper",
        text: "Love the blazer! Let me know as soon as the espresso trouser restocks in M.",
        time: "2 days ago",
      },
    ],
  },
];

export const CRM_SIMULATED_LEADS: Array<Omit<CrmLead, "id" | "lastTouch" | "messages">> = [
  {
    name: "Camille Laurent",
    email: "camille.laurent@demo.example",
    phone: "(212) 555-0153",
    city: "SoHo, NY",
    source: "Abandoned Cart",
    stage: "cart-quiz",
    score: 91,
    cartValueUsd: 535,
    itemsSummary: "Structured Wool Atelier Coat (S) + Ribbed Organic Tank",
    size: "S",
    assignedStylist: "Freja Holm",
  },
  {
    name: "Tessa Lind",
    email: "tessa.lind@demo.example",
    phone: "(206) 555-0142",
    city: "Capitol Hill, WA",
    source: "Instagram Drop",
    stage: "cart-quiz",
    score: 86,
    cartValueUsd: 570,
    itemsSummary: "Double-Breasted Sand Blazer (M) + Silk Bias Midi Skirt",
    size: "M",
    assignedStylist: "Sora Takahashi",
  },
  {
    name: "Noah Bergman",
    email: "noah.bergman@demo.example",
    phone: "(617) 555-0189",
    city: "Back Bay, MA",
    source: "VIP Style Quiz",
    stage: "cart-quiz",
    score: 89,
    cartValueUsd: 705,
    itemsSummary: "Relaxed Poplin Trench (L) + Merino Crewneck Knit (L)",
    size: "L",
    assignedStylist: "Freja Holm",
  },
];

export interface EditorialEditRow {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  caption: string;
}

export const KAEVA_EDIT_ROWS: EditorialEditRow[] = [
  {
    id: "versatile-pieces",
    number: "01",
    title: "Versatile pieces",
    description:
      "Designed to work together, so every outfit feels effortless.",
    image: MEDIA.lookbook2,
    imageAlt: "Two models wearing tonal sand trenches in sunlit minimalist architecture",
    caption: "AW26 · Modular Layering",
  },
  {
    id: "thoughtful-details",
    number: "02",
    title: "Thoughtful details",
    description:
      "Clean finishes, refined cuffs and considered proportions.",
    image: MEDIA.lookbook1,
    imageAlt: "Woman in warm stone trench coat at coastal golden hour",
    caption: "AW26 · Tailored Precision",
  },
  {
    id: "timeless-design",
    number: "03",
    title: "Timeless design",
    description:
      "Silhouettes made to stay relevant beyond the season.",
    image: MEDIA.prodCoat,
    imageAlt: "Belted double-faced camel wool coat against stone wall",
    caption: "AW26 · Quiet Permanence",
  },
  {
    id: "built-with-intention",
    number: "04",
    title: "Built with intention",
    description:
      "Fewer, better pieces that become part of your everyday.",
    image: MEDIA.heroEditorial,
    imageAlt: "Model in oatmeal merino crewneck knit against warm walnut paneling",
    caption: "AW26 · Natural Fibers",
  },
];

export const KAEVA_STANDARDS = [
  {
    id: "thoughtful-design",
    number: "01",
    title: "Thoughtful Design",
    description: "Every detail is considered, from silhouette to finishing.",
  },
  {
    id: "everyday-versatility",
    number: "02",
    title: "Everyday Versatility",
    description:
      "Designed to work effortlessly across different moments and occasions.",
  },
  {
    id: "selected-materials",
    number: "03",
    title: "Carefully Selected Materials",
    description:
      "A considered approach to fabrics, texture, and lasting comfort.",
  },
  {
    id: "refined-experience",
    number: "04",
    title: "A Refined Experience",
    description:
      "From discovery to delivery, every interaction reflects our commitment to simplicity.",
  },
] as const;

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
