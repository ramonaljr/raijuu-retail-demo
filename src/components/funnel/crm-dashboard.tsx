"use client";

import { CrmShell } from "@/components/crm/crm-shell";
import type { CrmConfig, CrmProps, MessageRole } from "@/components/crm/types";
import {
  CRM_SIMULATED_LEADS,
  CRM_STAGES,
  type CrmLead,
  type CrmStageId,
} from "@/lib/kaeva-data";

const newId = (id: string) =>
  `${id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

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
    fields: [
      { label: "Size", value: lead.size },
      { label: "City", value: lead.city },
    ],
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
  move: (lead, stage) => ({ ...lead, stage: stage as CrmStageId }),
  addMessage: (lead, role: MessageRole, text) => ({
    ...lead,
    messages: [
      ...lead.messages,
      {
        id: `${newId(lead.id)}${role === "auto" ? "-auto" : ""}`,
        sender:
          role === "in" ? "shopper" : role === "system" ? "system" : "atelier",
        text,
        time: "Just now",
      },
    ],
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
