"use client";

import { CrmShell } from "@/components/crm/crm-shell";
import { day } from "@/components/crm/store";
import type { CrmConfig, CrmProps } from "@/components/crm/types";
import {
  CRM_SIMULATED_LEADS,
  CRM_STAGES,
  type CrmLead,
} from "@/lib/kaeva-data";

const ODDS = [0.1, 0.35, 0.65, 0.85];

const CONFIG: CrmConfig<CrmLead> = {
  brand: "Kaeva",
  greetingName: "Freja",
  person: "shopper",
  people: "shoppers",
  valueLabel: "Bag value",
  monthly: [
    21000, 24500, 27800, 31200, 29400, 26100, 28800, 33500, 38200, 44100, 52600,
    39800,
  ],
  monthlyTarget: 32000,
  stages: CRM_STAGES.map((s, i) => ({
    id: s.id,
    label: s.label,
    odds: ODDS[i],
  })),
  theme: {
    bg: "#ece5db",
    card: "#fbf9f6",
    ink: "#171411",
    muted: "#635b53",
    line: "#ddd5c8",
    a: ["#7a2e14", "#ffffff"],
    b: ["#d08a68", "#15120f"],
    dark: ["#15120f", "#f3efe9"],
    hi: ["#e8dccd", "#171411"],
    chart: "#7a2e14",
    radius: 18,
    pill: 999,
    headingFont: "var(--font-sans)",
  },
  steps: [
    {
      title: "A bag is left or the quiz is finished",
      detail: "The pieces, size and contact details are captured.",
    },
    {
      title: "The shopper gets a score",
      detail: "Bag value and style answers decide who gets a personal note.",
    },
    {
      title: "A contact and a deal are created",
      detail: "Size, pieces and stylist stay on one card.",
    },
    {
      title: "A text goes out",
      detail: "It says the pieces are on hold and offers sizing help.",
    },
    {
      title: "A follow-up is set",
      detail: "After the order, a care note and a restyle idea are planned.",
    },
  ],
  asks: [
    {
      text: "Does the coat run true to size?",
      reply: (d) =>
        "It has a roomy cut, so your usual size leaves space for a knit. Size down for a closer fit.",
    },
    {
      text: "Can you hold my size?",
      reply: (d) => `Yes. ${d.title} is on hold for you for 24 hours.`,
    },
    {
      text: "Can I return it?",
      reply: (d) => "Yes. Unworn pieces can come back within 30 days.",
    },
  ],
  fields: [
    {
      id: "size",
      label: "Size",
      type: "choice",
      options: ["XS", "S", "M", "L", "XL"],
    },
    { id: "city", label: "City", type: "text" },
    {
      id: "fit",
      label: "Fit",
      type: "choice",
      options: ["Close", "Regular", "Relaxed"],
    },
    { id: "colors", label: "Favorite colors", type: "text" },
    { id: "birthday", label: "Birthday", type: "date" },
    { id: "texts", label: "Wants drop alerts", type: "yesno" },
  ],
  objects: [
    {
      id: "orders",
      label: "Orders",
      single: "Order",
      fields: [
        { id: "name", label: "Order", type: "text" },
        {
          id: "status",
          label: "Status",
          type: "choice",
          options: ["Paid", "Packing", "Shipped", "Delivered", "Returned"],
        },
        { id: "items", label: "Items", type: "text" },
        { id: "total", label: "Total", type: "money" },
        { id: "tracking", label: "Tracking number", type: "text" },
        { id: "date", label: "Ordered on", type: "date" },
      ],
    },
    {
      id: "waitlist",
      label: "Waitlist",
      single: "Waitlist item",
      fields: [
        { id: "name", label: "Piece", type: "text" },
        {
          id: "status",
          label: "Status",
          type: "choice",
          options: ["Waiting", "Back in stock", "Bought"],
        },
        {
          id: "size",
          label: "Size",
          type: "choice",
          options: ["XS", "S", "M", "L", "XL"],
        },
        { id: "price", label: "Price", type: "money" },
        { id: "restock", label: "Restock date", type: "date" },
      ],
    },
  ],
  records: () => [
    {
      object: "orders",
      person: "Julian Park",
      values: {
        name: "KV-1042",
        status: "Packing",
        items: "Wool coat, merino knit, oversized shirt",
        total: 840,
        date: day(0),
      },
    },
    {
      object: "orders",
      person: "Ingrid Nissen",
      values: {
        name: "KV-1031",
        status: "Shipped",
        items: "Full tailoring set",
        total: 1380,
        tracking: "1Z 88 204",
        date: day(-3),
      },
    },
    {
      object: "orders",
      person: "Amara Osei",
      values: {
        name: "KV-1018",
        status: "Delivered",
        items: "Sand blazer, silk midi, ribbed tank",
        total: 965,
        date: day(-9),
      },
    },
    {
      object: "waitlist",
      person: "Maya Lindqvist",
      values: {
        name: "Wool Atelier Coat, black",
        status: "Waiting",
        size: "S",
        price: 420,
        restock: day(12),
      },
    },
    {
      object: "waitlist",
      person: "Chloe Bernard",
      values: {
        name: "Double-Breasted Sand Blazer",
        status: "Back in stock",
        size: "S",
        price: 380,
        restock: day(-1),
      },
    },
    {
      object: "waitlist",
      person: "Elena Morales",
      values: {
        name: "Pleated Linen Trouser",
        status: "Waiting",
        size: "M",
        price: 190,
        restock: day(16),
      },
    },
  ],
  companies: {
    fields: [
      { id: "terms", label: "Payment terms", type: "text" },
      { id: "order", label: "Smallest order", type: "money" },
    ],
    records: () => [
      {
        name: "Lindqvist Interiors",
        people: ["Maya Lindqvist"],
        values: {
          status: "Partner",
          industry: "Interior design",
          terms: "30 days",
          order: 800,
        },
      },
      {
        name: "Hotel Solen",
        people: ["Julian Park"],
        values: {
          status: "Active",
          industry: "Hotel",
          terms: "30 days",
          order: 1500,
        },
      },
      {
        name: "Common Thread Store",
        people: ["Ingrid Nissen", "Amara Osei"],
        values: {
          status: "Active",
          industry: "Stockist",
          terms: "50% up front",
          order: 1200,
        },
      },
      {
        name: "Plum Street Gifts",
        values: { status: "Prospect", industry: "Stockist" },
      },
    ],
  },
  rules: [
    {
      when: { type: "created" },
      if: { field: "value", op: "more", value: "500" },
      steps: [{ type: "task", title: "Send {name} a styled look", days: 0 }],
    },
    {
      when: { type: "stage", stage: "order-placed" },
      steps: [{ type: "task", title: "Pack the order for {name}", days: 1 }],
    },
    {
      when: { type: "stage", stage: "repeat-collector" },
      steps: [
        {
          type: "message",
          text: "Thank you, {name}. You now see new drops a day before everyone else.",
        },
        { type: "wait", amount: 2, unit: "days" },
        {
          type: "check",
          filter: { field: "stage", op: "is", value: "repeat-collector" },
        },
        { type: "task", title: "Pick a new drop to show {name}", days: 0 },
      ],
    },
  ],
  toDeal: (lead) => ({
    id: lead.id,
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    title: lead.itemsSummary,
    value: lead.cartValueUsd,
    score: lead.score,
    stage: lead.stage,
    owner: lead.assignedStylist,
    source: lead.source,
    age: lead.lastTouch,
    slot: lead.fittingSlot,
    live: lead.isLiveSubmission,
    // The form never asks for a city, so its leads carry a label there instead
    values: {
      size: lead.size,
      city: lead.isLiveSubmission ? undefined : lead.city,
    },
    messages: lead.messages.map((m) => ({
      id: m.id,
      role:
        m.sender === "shopper"
          ? "in"
          : m.sender === "system"
            ? "system"
            : m.id.endsWith("-auto")
              ? "auto"
              : "out",
      text: m.text,
      time: m.time,
    })),
  }),
  sample: (n, id) => ({
    ...CRM_SIMULATED_LEADS[n % CRM_SIMULATED_LEADS.length],
    id,
    stage: "cart-quiz",
    lastTouch: "Just now",
    isLiveSubmission: true,
    messages: [
      {
        id: `${id}-in`,
        sender: "system",
        text: "New lead received",
        time: "Just now",
      },
    ],
  }),
};

export function CrmDashboard(props: CrmProps<CrmLead>) {
  return <CrmShell config={CONFIG} {...props} />;
}

/** Shared with the form, so both sides show the same steps and colours */
export const CRM_LOOK = { steps: CONFIG.steps, theme: CONFIG.theme };
