"use client";

import { CrmShell } from "@/components/crm/crm-shell";
import { addTask, day, say, setRecord } from "@/components/crm/store";
import {
  formatMoney,
  type CrmConfig,
  type CrmProps,
} from "@/components/crm/types";
import {
  CRM_SIMULATED_LEADS,
  CRM_STAGES,
  type CrmLead,
} from "@/lib/kaeva-data";

const ODDS = [0.1, 0.35, 0.65, 0.85];

const CONFIG: CrmConfig<CrmLead> = {
  basePath: "/retail-demo",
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
  stages: [
    ...CRM_STAGES.map((s, i) => ({
      id: s.id,
      label: s.label,
      odds: ODDS[i],
      kind: "open" as const,
    })),
    { id: "delivered", label: "Delivered", odds: 1, kind: "won" as const },
    {
      id: "abandoned-lost",
      label: "Abandoned / Lost",
      odds: 0,
      kind: "lost" as const,
    },
  ],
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
    {
      id: "ltv",
      label: "Client LTV",
      type: "formula",
      computed: true,
      formula: (_row, state, deal) => {
        if (!deal) return formatMoney(0, state.settings?.currency ?? "USD");
        const ordersTotal = state.records
          .filter((r) => r.object === "orders" && r.dealId === deal.id)
          .reduce((sum, r) => sum + Number(r.values.total ?? 0), 0);
        return formatMoney(
          ordersTotal + Number(deal.value ?? 0),
          state.settings?.currency ?? "USD",
        );
      },
    },
    {
      id: "orderCount",
      label: "Order count",
      type: "formula",
      computed: true,
      formula: (_row, state, deal) =>
        deal
          ? state.records.filter(
              (r) => r.object === "orders" && r.dealId === deal.id,
            ).length
          : 0,
    },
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
    {
      id: "returns",
      label: "Returns & Alterations",
      single: "Return / Alteration",
      fields: [
        { id: "name", label: "Request", type: "text" },
        {
          id: "status",
          label: "Status",
          type: "choice",
          options: [
            "Requested",
            "In Studio",
            "Refunded",
            "Exchanged",
            "Completed",
          ],
        },
        {
          id: "kind",
          label: "Kind",
          type: "choice",
          options: ["Return", "Exchange", "Alteration"],
        },
        {
          id: "order",
          label: "Order",
          type: "relation",
          targetObject: "orders",
        },
        {
          id: "size",
          label: "Size",
          type: "choice",
          options: ["XS", "S", "M", "L", "XL"],
        },
        { id: "amount", label: "Amount", type: "money" },
        { id: "due", label: "Due", type: "date" },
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
    {
      object: "returns",
      person: "Julian Park",
      values: {
        name: "Sleeve hem adjustment — Wool coat",
        status: "In Studio",
        kind: "Alteration",
        order: "rec-0",
        size: "L",
        amount: 0,
        due: day(4),
      },
    },
    {
      object: "returns",
      person: "Ingrid Nissen",
      values: {
        name: "Trouser waist exchange (S → XS)",
        status: "Requested",
        kind: "Exchange",
        order: "rec-1",
        size: "XS",
        amount: 245,
        due: day(6),
      },
    },
    {
      object: "returns",
      person: "Amara Osei",
      values: {
        name: "Ribbed tank return",
        status: "Completed",
        kind: "Return",
        order: "rec-2",
        size: "M",
        amount: 78,
        due: day(-2),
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
    {
      when: {
        type: "objectUpdated",
        object: "waitlist",
        field: "status",
        value: "Back in stock",
      },
      steps: [
        {
          type: "message",
          channel: "sms",
          text: "Good news, {name} — your waitlisted Kaeva piece is back in stock! We have placed a 24-hour VIP hold for you. Reply HOLD to confirm.",
        },
        {
          type: "task",
          title: "Confirm 24h VIP hold for {name}",
          days: 1,
        },
      ],
    },
    {
      when: { type: "stage", stage: "cart-quiz" },
      steps: [
        {
          type: "message",
          channel: "sms",
          text: "Hi {name}, we saved your Kaeva bag for 24 hours. Reply with any sizing questions or use KAEVA-FIRST for 10% off your edit.",
        },
        { type: "wait", amount: 1, unit: "days" },
        {
          type: "check",
          filter: { field: "stage", op: "is", value: "cart-quiz" },
        },
        {
          type: "message",
          channel: "email",
          text: "Still thinking over your edit, {name}? Complimentary express shipping applies over $250 and our stylists can hold your size.",
        },
        {
          type: "task",
          title: "Personal abandoned-cart follow-up for {name}",
          days: 0,
        },
      ],
    },
  ],
  templates: [
    {
      name: "Size Hold",
      channel: "sms",
      body: "Hi {name}, we placed {title} on a complimentary 24-hour hold at our SoHo studio. Reply HOLD if you'd like us to keep it ready for pickup or express shipping.",
    },
    {
      name: "Styling Note",
      channel: "email",
      body: "Hi {name}, based on your sizing and fit preferences, I pulled a few layering pieces to pair with {title}. Let me know if you'd like a quick 20-minute virtual fitting.",
    },
    {
      name: "Back-in-Stock Alert",
      channel: "sms",
      body: "Hi {name} — your waitlisted Kaeva piece is back in stock! We reserved one under your name for 24 hours. Reply YES for your checkout link.",
    },
    {
      name: "Care & Restyle",
      channel: "email",
      body: "Hi {name}, hope you're loving your {title}. Steam lightly between wears and bring it in anytime for complimentary mending. Ready for next season's styling ideas?",
    },
  ],
  savedViews: [
    {
      scope: "deals",
      name: "VIP Collectors",
      mode: "table",
      filters: [{ field: "stage", op: "is", value: "repeat-collector" }],
      sort: { field: "value", desc: true },
      hidden: [],
    },
    {
      scope: "waitlist",
      name: "Back in Stock",
      mode: "table",
      filters: [{ field: "status", op: "is", value: "Back in stock" }],
      sort: { field: "restock", desc: false },
      hidden: [],
    },
    {
      scope: "returns",
      name: "Open Returns",
      mode: "table",
      filters: [
        { field: "status", op: "isNot", value: "Completed" },
        { field: "status", op: "isNot", value: "Refunded" },
      ],
      filterLogic: "and",
      sort: { field: "due", desc: false },
      hidden: [],
    },
  ],
  events: [
    {
      title: "Chloe Bernard — SoHo Trench & Blazer Fitting",
      start: `${day(1)}T11:00`,
      end: `${day(1)}T12:00`,
      dealId: "lead-chloe",
      status: "confirmed",
      notes: "Compare Poplin Trench (S) and Sand Blazer (S) shoulder drape.",
    },
    {
      title: "AW26 Burnt Sienna Silk Bias — VIP Early Access Drop",
      start: `${day(2)}T09:00`,
      end: `${day(2)}T10:00`,
      dealId: "lead-ingrid",
      status: "confirmed",
      notes: "48-hour collector preview opens before public release.",
    },
    {
      title: "Maya Lindqvist — Virtual Capsule Sizing Call",
      start: `${day(3)}T14:30`,
      end: `${day(3)}T15:00`,
      dealId: "lead-maya",
      status: "tentative",
      notes: "Walk through Camel Wool Coat (S) layering over chunky knits.",
    },
    {
      title: "Julian Park — Coat Sleeve Alteration Fitting",
      start: `${day(4)}T16:00`,
      end: `${day(4)}T16:45`,
      dealId: "lead-julian",
      status: "confirmed",
      notes: "Studio tailor pinning completed sleeve hem for KV-1042.",
    },
  ],
  recordActions: [
    {
      id: "mark-back-in-stock",
      label: "Mark Back in Stock & Notify Shopper",
      objectId: "waitlist",
      run: (record, state) => {
        const piece = String(record.values.name ?? "your waitlisted piece");
        const size = record.values.size ? ` (${record.values.size})` : "";
        let next = setRecord(
          state,
          record.id,
          (r) => ({ ...r, values: { ...r.values, status: "Back in stock" } }),
          { rules: false },
        );
        const linkedDeal = record.dealId
          ? next.deals.find((d) => d.id === record.dealId)
          : undefined;
        if (linkedDeal) {
          const first = linkedDeal.name.split(" ")[0] || linkedDeal.name;
          next = say(
            next,
            linkedDeal.id,
            "auto",
            `Good news, ${first} — ${piece}${size} is back in stock! We placed a 24-hour VIP hold for you. Reply HOLD to keep it reserved.`,
            { channel: "sms" },
          );
          next = addTask(next, {
            title: `24h VIP hold: ${linkedDeal.name} — ${piece}${size}`,
            due: day(1),
            dealId: linkedDeal.id,
          });
        } else {
          next = addTask(next, {
            title: `24h VIP hold: ${piece}${size} back in stock`,
            due: day(1),
          });
        }
        return next;
      },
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
    ...((lead as CrmLead & { tags?: string[] }).tags?.length
      ? { tags: [...(lead as CrmLead & { tags?: string[] }).tags!] }
      : {}),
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
  onFunnelLead: (lead, deal) => {
    const ext = lead as CrmLead & {
      bookedSlotStart?: string;
      bookedSlotEnd?: string;
      bookedResource?: string;
    };
    const slotStart = ext.bookedSlotStart || `${day(1)}T11:00:00.000Z`;
    const slotEnd = ext.bookedSlotEnd || `${day(1)}T11:20:00.000Z`;
    const hasSlot = Boolean(lead.fittingSlot || ext.bookedSlotStart);
    return {
      values: {
        ...(deal.values ?? {}),
        size: lead.size,
      },
      ...(hasSlot
        ? {
            event: {
              id: `evt-${lead.id}`,
              title: `${lead.name} — 1:1 Virtual Styling Fitting`,
              start: slotStart,
              end: slotEnd,
              dealId: lead.id,
              resource: ext.bookedResource || lead.assignedStylist,
              status: "confirmed" as const,
              notes: `${lead.itemsSummary}${lead.fittingSlot ? ` · ${lead.fittingSlot}` : ""}`,
            },
          }
        : {}),
      records: [
        {
          id: `ord-${lead.id}`,
          object: "orders",
          values: {
            name: `HOLD-${lead.id.replace(/[^a-zA-Z0-9]/g, "").slice(-6).toUpperCase()}`,
            status: "Packing",
            items: lead.itemsSummary,
            total: lead.cartValueUsd,
            date: day(0),
          },
        },
      ],
    };
  },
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
export const CRM_LOOK = {
  steps: CONFIG.steps,
  theme: CONFIG.theme,
  storageKey: "crm:Kaeva",
  basePath: CONFIG.basePath,
};
