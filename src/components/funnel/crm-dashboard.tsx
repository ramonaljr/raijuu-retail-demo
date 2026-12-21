"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Clock3,
  Kanban,
  MessageSquare,
  Plus,
  Repeat,
  Send,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Webhook,
  Workflow,
} from "lucide-react";
import {
  CRM_SIMULATED_LEADS,
  CRM_STAGES,
  formatUsd,
  type CrmLead,
  type CrmStageId,
} from "@/lib/kaeva-data";
import { AutomationTrace } from "@/components/funnel/automation-trace";

interface CrmDashboardProps {
  leads: CrmLead[];
  setLeads: React.Dispatch<React.SetStateAction<CrmLead[]>>;
  focusedLeadId: string | null;
  onSimulatedAdded: () => void;
}

type CrmSubTab = "opportunities" | "conversations" | "automations";

const QUICK_REPLY_CHIPS = [
  {
    text: "Does the wool coat run true to size?",
    reply:
      "It's cut with a generous double-faced column fit so thick merino knits layer comfortably beneath. Take your usual size for the editorial drape, or size down one step for a closer shoulder.",
  },
  {
    text: "Send my 10% VIP early-access code",
    reply:
      "Your private code is KAEVA-VIP10 — valid for 10% off plus complimentary express shipping over $250. Applied automatically if you checkout from this SMS link.",
  },
  {
    text: "Hold Medium in Sand Blazer",
    reply:
      "Done! One Double-Breasted Sand Blazer (M) is now reserved at our SoHo studio for 24 hours. Reply BOOK if you'd like to pair it with a 20-min virtual fitting.",
  },
] as const;

const WORKFLOW_NODES = [
  {
    index: "01",
    title: "Shopify / Quiz Webhook",
    meta: "checkout.abandoned · quiz.completed",
    stat: "1.2k events / mo",
    icon: Webhook,
    description:
      "Captures email, phone, garment size, and abandoned cart line items within 120ms.",
  },
  {
    index: "02",
    title: "AI Style & AOV Score",
    meta: "Tiering · 42–99 pts",
    stat: "98% enriched",
    icon: Sparkles,
    description:
      "Ranks fabric preference and cart value to assign VIP Priority vs. Standard Edit routing.",
  },
  {
    index: "03",
    title: "GHL VIP Pipeline",
    meta: "4-Stage Retail Kanban",
    stat: "0 dropped carts",
    icon: Workflow,
    description:
      "Creates opportunity card, tags size & stylist owner, and tracks stage velocity live.",
  },
  {
    index: "04",
    title: "Abandoned-Cart SMS Trigger",
    meta: "44s Avg. First Touch",
    stat: "41% reply rate",
    icon: MessageSquare,
    description:
      "Sends personalized garment hold note, sizing reassurance, and 10% VIP incentive code.",
  },
  {
    index: "05",
    title: "Post-Purchase Repeat Drip",
    meta: "Day 7 / 30 / 60",
    stat: "34% repeat rate",
    icon: Repeat,
    description:
      "Delivers linen & wool care notes plus 48h early access to complementary seasonal drops.",
  },
] as const;

function currentTimeLabel(): string {
  return new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

function nextStage(stage: CrmStageId): CrmStageId | null {
  const idx = CRM_STAGES.findIndex((s) => s.id === stage);
  if (idx === -1 || idx >= CRM_STAGES.length - 1) return null;
  return CRM_STAGES[idx + 1].id;
}

export function CrmDashboard({
  leads,
  setLeads,
  focusedLeadId,
  onSimulatedAdded,
}: CrmDashboardProps) {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const reduced = mounted ? Boolean(prefersReduced) : true;

  const [subTab, setSubTab] = useState<CrmSubTab>("opportunities");
  const [selectedLeadId, setSelectedLeadId] = useState<string>(
    focusedLeadId ?? leads[0]?.id ?? "",
  );
  const [simIndex, setSimIndex] = useState(0);
  const [composerText, setComposerText] = useState("");
  const [aiTyping, setAiTyping] = useState(false);
  const [bannerNotice, setBannerNotice] = useState<string | null>(null);
  const pendingTimersRef = useRef<number[]>([]);

  useEffect(() => {
    setMounted(true);
    return () => {
      pendingTimersRef.current.forEach((id) => window.clearTimeout(id));
      pendingTimersRef.current = [];
    };
  }, []);

  useEffect(() => {
    if (focusedLeadId) {
      setSelectedLeadId(focusedLeadId);
    }
  }, [focusedLeadId]);

  const selectedLead =
    leads.find((lead) => lead.id === selectedLeadId) ?? leads[0] ?? null;

  // Live KPI metrics derived from current pipeline state
  const kpis = useMemo(() => {
    const pipelineValue = leads.reduce((sum, l) => sum + l.cartValueUsd, 0);
    const recoveredOrAdvanced = leads.filter(
      (l) => l.stage !== "cart-quiz",
    ).length;
    const conversionPct = leads.length
      ? Math.round((recoveredOrAdvanced / leads.length) * 100)
      : 0;
    const repeatCount = leads.filter(
      (l) => l.stage === "repeat-collector",
    ).length;
    return {
      pipelineValue,
      conversionPct,
      repeatCount,
    };
  }, [leads]);

  function handleSimulateAbandonedCart() {
    const template = CRM_SIMULATED_LEADS[simIndex % CRM_SIMULATED_LEADS.length];
    setSimIndex((i) => i + 1);

    const newId = `sim-${Date.now()}`;
    const timeLabel = currentTimeLabel();
    const firstName = template.name.split(" ")[0];

    const simulatedLead: CrmLead = {
      ...template,
      id: newId,
      stage: "cart-quiz",
      lastTouch: "Just now",
      isLiveSubmission: true,
      messages: [
        {
          id: `${newId}-m1`,
          sender: "system",
          text: `Abandoned cart webhook fired · ${formatUsd(template.cartValueUsd)} (${template.itemsSummary})`,
          time: timeLabel,
        },
        {
          id: `${newId}-m2`,
          sender: "atelier",
          text: `Hi ${firstName} — we noticed you left ${template.itemsSummary} in your bag. Holding size ${template.size} for 12h with code KAEVA-VIP10 (10% off + free express shipping).`,
          time: timeLabel,
        },
      ],
    };

    setLeads((prev) => [simulatedLead, ...prev]);
    setSelectedLeadId(newId);
    onSimulatedAdded();
    setBannerNotice(
      `Captured ${template.name} (${formatUsd(template.cartValueUsd)}) — auto-promoting to VIP Styled with recovery SMS…`,
    );

    // Auto-promote cart-quiz -> vip-styled after brief pause to demonstrate workflow automation
    const promoteTimer = window.setTimeout(() => {
      setLeads((prev) =>
        prev.map((lead) =>
          lead.id === newId
            ? {
                ...lead,
                stage: "vip-styled",
                lastTouch: "SMS sent · 44s",
                messages: [
                  ...lead.messages,
                  {
                    id: `${newId}-m3`,
                    sender: "system",
                    text: "Auto-promoted: Cart / Quiz Lead → VIP Styled · Recovery SMS delivered",
                    time: currentTimeLabel(),
                  },
                ],
              }
            : lead,
        ),
      );
      setBannerNotice(
        `${template.name} auto-promoted to VIP Styled with personalized recovery SMS.`,
      );
    }, 550);

    pendingTimersRef.current.push(promoteTimer);
  }

  function handleAdvanceStage(leadId: string) {
    setLeads((prev) =>
      prev.map((lead) => {
        if (lead.id !== leadId) return lead;
        const target = nextStage(lead.stage);
        if (!target) return lead;
        const targetLabel =
          CRM_STAGES.find((s) => s.id === target)?.label ?? target;
        return {
          ...lead,
          stage: target,
          lastTouch: "Just now",
          messages: [
            ...lead.messages,
            {
              id: `adv-${Date.now()}`,
              sender: "system",
              text: `Pipeline updated → ${targetLabel}`,
              time: currentTimeLabel(),
            },
          ],
        };
      }),
    );
  }

  function sendShopperMessage(text: string, customAiReply?: string) {
    if (!selectedLead || !text.trim()) return;
    const leadId = selectedLead.id;
    const msgId = `shop-${Date.now()}`;
    const timeLabel = currentTimeLabel();

    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === leadId
          ? {
              ...lead,
              lastTouch: "Just now",
              messages: [
                ...lead.messages,
                {
                  id: msgId,
                  sender: "shopper",
                  text: text.trim(),
                  time: timeLabel,
                },
              ],
            }
          : lead,
      ),
    );
    setComposerText("");
    setAiTyping(true);

    const aiReplyText =
      customAiReply ??
      `Thanks for checking in! Our SoHo stylist team confirmed size ${selectedLead.size} is in stock for ${selectedLead.itemsSummary}. Reply with any fit questions or use KAEVA-VIP10 for 10% off.`;

    const replyTimer = window.setTimeout(() => {
      setLeads((prev) =>
        prev.map((lead) =>
          lead.id === leadId
            ? {
                ...lead,
                lastTouch: "AI replied",
                stage:
                  lead.stage === "cart-quiz" ? "vip-styled" : lead.stage,
                messages: [
                  ...lead.messages,
                  {
                    id: `ai-${Date.now()}`,
                    sender: "atelier",
                    text: aiReplyText,
                    time: currentTimeLabel(),
                  },
                ],
              }
            : lead,
        ),
      );
      setAiTyping(false);
    }, 750);

    pendingTimersRef.current.push(replyTimer);
  }

  const automationSampleLead = selectedLead ?? leads[0];
  const automationPayload = useMemo(
    () => ({
      event: "shopify.checkout.abandoned",
      store: "kaeva-atelier.myshopify.com",
      leadId: automationSampleLead?.id ?? "lead-maya",
      customer: {
        name: automationSampleLead?.name ?? "Maya Lindqvist",
        email: automationSampleLead?.email ?? "maya.lindqvist@demo.example",
        size: automationSampleLead?.size ?? "S",
      },
      cart: {
        valueUsd: automationSampleLead?.cartValueUsd ?? 535,
        summary:
          automationSampleLead?.itemsSummary ??
          "Structured Wool Atelier Coat + Essential Shirt",
        freeShippingQualified: (automationSampleLead?.cartValueUsd ?? 535) >= 250,
      },
      ghlAction: {
        pipeline: "Kaeva VIP Retail",
        movedToStage: "vip-styled",
        smsDelaySeconds: 44,
        incentiveCode: "KAEVA-VIP10",
      },
    }),
    [automationSampleLead],
  );

  return (
    <div className="space-y-6">
      {/* Command Center Top Toolbar */}
      <div className="flex flex-col gap-4 rounded-[24px] border border-linen/12 bg-noir-card p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-rust-light" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-rust-light">
              GoHighLevel · Retail Ecommerce Command Center
            </span>
          </div>
          <h2 className="mt-1 font-serif text-2xl text-linen sm:text-3xl">
            Cart Recovery &amp;{" "}
            <span className="italic text-rust-light">VIP</span> Clienteling
          </h2>
        </div>

        <button
          type="button"
          onClick={handleSimulateAbandonedCart}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-rust px-5 py-2.5 text-sm font-semibold text-linen shadow-sm transition-colors hover:bg-rust-hover"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Simulate Abandoned Cart
        </button>
      </div>

      {bannerNotice ? (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-2xl border border-rust/40 bg-rust/14 px-4 py-3 text-xs text-linen"
        >
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 shrink-0 text-rust-light" aria-hidden="true" />
            <span>{bannerNotice}</span>
          </div>
          <button
            type="button"
            onClick={() => setBannerNotice(null)}
            className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse hover:text-linen"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      {/* 4-Card Live KPI Strip */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-[20px] border border-linen/12 bg-noir-card p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-inverse">
              Recovered &amp; VIP Pipeline
            </span>
            <TrendingUp className="h-4 w-4 text-rust-light" aria-hidden="true" />
          </div>
          <p className="mt-2 font-serif text-4xl leading-none text-linen tabular-nums">
            {formatUsd(kpis.pipelineValue)}
          </p>
          <p className="mt-2 font-mono text-[11px] text-rust-light">
            {leads.length} active shoppers synced
          </p>
        </div>

        <div className="rounded-[20px] border border-linen/12 bg-noir-card p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-inverse">
              Avg. Cart SMS Recovery
            </span>
            <Clock3 className="h-4 w-4 text-rust-light" aria-hidden="true" />
          </div>
          <p className="mt-2 font-serif text-4xl leading-none text-linen tabular-nums">
            44 sec
          </p>
          <p className="mt-2 font-mono text-[11px] text-muted-inverse">
            From webhook to first SMS
          </p>
        </div>

        <div className="rounded-[20px] border border-linen/12 bg-noir-card p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-inverse">
              Recovery Conversion
            </span>
            <Sparkles className="h-4 w-4 text-rust-light" aria-hidden="true" />
          </div>
          <p className="mt-2 font-serif text-4xl leading-none text-linen tabular-nums">
            {kpis.conversionPct}%
          </p>
          <p className="mt-2 font-mono text-[11px] text-muted-inverse">
            Advanced past Cart / Quiz
          </p>
        </div>

        <div className="rounded-[20px] border border-linen/12 bg-noir-card p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-inverse">
              Repeat Collectors
            </span>
            <Repeat className="h-4 w-4 text-rust-light" aria-hidden="true" />
          </div>
          <p className="mt-2 font-serif text-4xl leading-none text-linen tabular-nums">
            {kpis.repeatCount}
          </p>
          <p className="mt-2 font-mono text-[11px] text-muted-inverse">
            Multi-season early access
          </p>
        </div>
      </div>

      {/* Sub-Tab Switcher (Opportunities / Conversations / Automations) */}
      <div className="flex flex-wrap items-center gap-2 border-b border-linen/10 pb-3">
        {(
          [
            { id: "opportunities", label: "Opportunities", icon: Kanban },
            { id: "conversations", label: "Conversations", icon: MessageSquare },
            { id: "automations", label: "Automations", icon: Workflow },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                active ? "text-linen" : "text-muted-inverse hover:text-linen"
              }`}
            >
              {active ? (
                <motion.span
                  layoutId="kaeva-crm-subtab"
                  transition={
                    reduced
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 32 }
                  }
                  className="absolute inset-0 rounded-full bg-rust"
                />
              ) : null}
              <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Sub-Tab 1: Opportunities Kanban + Inspector */}
      {subTab === "opportunities" ? (
        <div className="grid gap-5 xl:grid-cols-12">
          <div className="grid gap-3 md:grid-cols-2 xl:col-span-9 xl:grid-cols-4">
            {CRM_STAGES.map((stage) => {
              const stageLeads = leads.filter((l) => l.stage === stage.id);
              const stageSum = stageLeads.reduce(
                (acc, l) => acc + l.cartValueUsd,
                0,
              );
              return (
                <div
                  key={stage.id}
                  data-stage-col={stage.id}
                  className="flex flex-col rounded-[20px] border border-linen/10 bg-noir-card/80 p-3.5"
                >
                  <div className="flex items-start justify-between gap-2 border-b border-linen/10 pb-3">
                    <div>
                      <h3 className="text-xs font-semibold text-linen">
                        {stage.label}
                      </h3>
                      <p className="mt-0.5 font-mono text-[10px] tabular-nums text-muted-inverse">
                        {formatUsd(stageSum)}
                      </p>
                    </div>
                    <span className="inline-flex h-5 min-w-[22px] items-center justify-center rounded-full bg-linen/10 px-1.5 font-mono text-[10px] font-semibold text-linen">
                      {stageLeads.length}
                    </span>
                  </div>

                  <div className="mt-3 space-y-2.5">
                    {stageLeads.length === 0 ? (
                      <p className="rounded-xl border border-dashed border-linen/10 px-3 py-5 text-center text-[11px] text-muted-inverse">
                        No shoppers in stage
                      </p>
                    ) : (
                      stageLeads.map((lead) => {
                        const isSelected = selectedLead?.id === lead.id;
                        return (
                          <button
                            key={lead.id}
                            type="button"
                            onClick={() => setSelectedLeadId(lead.id)}
                            className={`w-full rounded-2xl border p-3 text-left transition-all ${
                              isSelected
                                ? "border-rust bg-rust/16 shadow-[0_0_0_1px_rgba(185,74,34,0.35)]"
                                : "border-linen/10 bg-noir-elevated hover:border-linen/28"
                            }`}
                          >
                            {lead.isLiveSubmission ? (
                              <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-rust px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-linen">
                                <span
                                  className="h-1.5 w-1.5 rounded-full bg-linen"
                                  aria-hidden="true"
                                />
                                LIVE SUBMISSION
                              </span>
                            ) : null}
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-xs font-semibold text-linen">
                                {lead.name}
                              </p>
                              <span className="font-mono text-[11px] font-semibold tabular-nums text-rust-light">
                                {formatUsd(lead.cartValueUsd)}
                              </span>
                            </div>
                            <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-muted-inverse">
                              {lead.itemsSummary}
                            </p>
                            <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-linen/8 pt-2 font-mono text-[9px] uppercase tracking-[0.08em] text-muted-inverse">
                              <span className="truncate">{lead.source}</span>
                              <span className="shrink-0 tabular-nums">Score {lead.score}</span>
                            </div>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Shopper Inspector */}
          <aside className="xl:col-span-3">
            {selectedLead ? (
              <div className="sticky top-24 rounded-[22px] border border-linen/14 bg-noir-card p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-rust-light">
                    Shopper Inspector
                  </span>
                  <span className="rounded-full bg-linen/10 px-2 py-0.5 font-mono text-[10px] text-linen">
                    Size {selectedLead.size}
                  </span>
                </div>

                {selectedLead.isLiveSubmission ? (
                  <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-rust/25 px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-rust-light">
                    LIVE SUBMISSION
                  </span>
                ) : null}

                <h3 className="mt-3 font-serif text-3xl leading-tight text-linen">
                  {selectedLead.name}
                </h3>
                <p className="mt-1 text-xs text-muted-inverse">
                  {selectedLead.city} · {selectedLead.phone}
                </p>

                <div className="mt-4 space-y-2.5 rounded-2xl border border-linen/10 bg-noir-elevated p-3.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-inverse">Cart / Edit Value</span>
                    <span className="font-mono font-semibold tabular-nums text-rust-light">
                      {formatUsd(selectedLead.cartValueUsd)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-inverse">Lead Score</span>
                    <span className="font-mono font-semibold text-linen">
                      {selectedLead.score} / 100
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-inverse">Stylist</span>
                    <span className="text-linen">{selectedLead.assignedStylist}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-inverse">Last Touch</span>
                    <span className="font-mono text-[11px] text-linen/80">
                      {selectedLead.lastTouch}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-linen/80">
                  {selectedLead.itemsSummary}
                </p>

                <div className="mt-5 space-y-2">
                  <button
                    type="button"
                    disabled={!nextStage(selectedLead.stage)}
                    onClick={() => handleAdvanceStage(selectedLead.id)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-rust px-4 py-2.5 text-xs font-semibold text-linen transition-colors hover:bg-rust-hover disabled:cursor-not-allowed disabled:bg-linen/12 disabled:text-muted-inverse"
                  >
                    {nextStage(selectedLead.stage)
                      ? "Advance Stage →"
                      : "Max Stage (Collector)"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubTab("conversations")}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-linen/16 bg-noir-elevated px-4 py-2.5 text-xs font-medium text-linen transition-colors hover:border-rust-light/60"
                  >
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    Open SMS Thread
                  </button>
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      ) : null}

      {/* Sub-Tab 2: 2-Way VIP Shopper SMS Inbox */}
      {subTab === "conversations" ? (
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Thread List */}
          <div className="rounded-[22px] border border-linen/12 bg-noir-card p-3 lg:col-span-4">
            <p className="px-2 pb-2 pt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-inverse">
              VIP SMS Threads ({leads.length})
            </p>
            <div className="space-y-1.5">
              {leads.map((lead) => {
                const active = selectedLead?.id === lead.id;
                const lastMsg = lead.messages[lead.messages.length - 1];
                return (
                  <button
                    key={lead.id}
                    type="button"
                    onClick={() => setSelectedLeadId(lead.id)}
                    className={`w-full rounded-2xl border p-3 text-left transition-colors ${
                      active
                        ? "border-rust bg-rust/18"
                        : "border-transparent bg-noir-elevated/60 hover:border-linen/14"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-linen">
                        {lead.name}
                      </span>
                      <span className="font-mono text-[10px] text-muted-inverse">
                        {lead.lastTouch}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-1 text-[11px] text-muted-inverse">
                      {lastMsg?.text ?? lead.itemsSummary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Conversation Pane */}
          <div className="flex flex-col rounded-[22px] border border-linen/12 bg-noir-card lg:col-span-8">
            {selectedLead ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-linen/10 px-5 py-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-linen">
                        {selectedLead.name}
                      </h3>
                      {selectedLead.isLiveSubmission ? (
                        <span className="rounded-full bg-rust px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-linen">
                          LIVE
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-0.5 font-mono text-[11px] text-muted-inverse">
                      {selectedLead.phone} · {selectedLead.itemsSummary}
                    </p>
                  </div>
                  <span className="rounded-full border border-linen/14 bg-noir-elevated px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-rust-light">
                    {CRM_STAGES.find((s) => s.id === selectedLead.stage)?.shortLabel}
                  </span>
                </div>

                {/* Messages */}
                <div className="flex-1 space-y-3 p-5">
                  {selectedLead.messages.map((msg) => {
                    if (msg.sender === "system") {
                      return (
                        <div key={msg.id} className="flex justify-center">
                          <span className="rounded-full border border-linen/10 bg-noir px-3.5 py-1 font-mono text-[10px] text-muted-inverse">
                            {msg.text} · {msg.time}
                          </span>
                        </div>
                      );
                    }
                    const isAtelier = msg.sender === "atelier";
                    return (
                      <div
                        key={msg.id}
                        className={`flex ${isAtelier ? "justify-start" : "justify-end"}`}
                      >
                        <div
                          className={`max-w-[82%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                            isAtelier
                              ? "rounded-bl-sm border border-rust/30 bg-noir-elevated text-linen"
                              : "rounded-br-sm bg-rust text-linen"
                          }`}
                        >
                          <p>{msg.text}</p>
                          <p
                            className={`mt-1.5 font-mono text-[9px] uppercase tracking-[0.1em] ${
                              isAtelier ? "text-muted-inverse" : "text-linen/75"
                            }`}
                          >
                            {isAtelier ? "Kaeva Atelier AI" : selectedLead.name} ·{" "}
                            {msg.time}
                          </p>
                        </div>
                      </div>
                    );
                  })}

                  {aiTyping ? (
                    <div className="flex justify-start">
                      <div className="rounded-2xl rounded-bl-sm border border-rust/30 bg-noir-elevated px-4 py-2.5 font-mono text-[11px] text-rust-light">
                        Kaeva AI drafting reply…
                      </div>
                    </div>
                  ) : null}
                </div>

                {/* Interactive Quick-Reply Chips */}
                <div className="border-t border-linen/10 p-4">
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-inverse">
                    Simulate Shopper SMS (triggers 750ms AI auto-response)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_REPLY_CHIPS.map((chip) => (
                      <button
                        key={chip.text}
                        type="button"
                        onClick={() => sendShopperMessage(chip.text, chip.reply)}
                        className="rounded-full border border-linen/16 bg-noir-elevated px-3.5 py-1.5 text-xs text-linen/90 transition-colors hover:border-rust-light hover:bg-rust/20 hover:text-linen"
                      >
                        {chip.text}
                      </button>
                    ))}
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      sendShopperMessage(composerText);
                    }}
                    className="mt-3 flex gap-2"
                  >
                    <label htmlFor="crm-sms-input" className="sr-only">
                      Send simulated shopper message
                    </label>
                    <input
                      id="crm-sms-input"
                      type="text"
                      value={composerText}
                      onChange={(e) => setComposerText(e.target.value)}
                      placeholder="Type a simulated shopper reply..."
                      className="min-w-0 flex-1 rounded-full border border-linen/14 bg-noir px-4 py-2.5 text-xs text-linen placeholder:text-muted-inverse/55 outline-none focus:border-rust-light"
                    />
                    <button
                      type="submit"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-rust px-4 py-2.5 text-xs font-semibold text-linen transition-colors hover:bg-rust-hover"
                    >
                      Send
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </form>
                </div>
              </>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* Sub-Tab 3: 5-Node Retail Workflow Graph + Trace */}
      {subTab === "automations" ? (
        <div className="space-y-6">
          <div className="rounded-[24px] border border-linen/12 bg-noir-card p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-rust-light">
                  Workflow Architecture · 5 Active Nodes
                </p>
                <h3 className="mt-1 font-serif text-2xl text-linen sm:text-3xl">
                  Retail Cart Recovery &amp;{" "}
                  <span className="italic text-rust-light">Repeat</span> Engine
                </h3>
              </div>
              <span className="rounded-full border border-rust/40 bg-rust/16 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-rust-light">
                Active · Demo Mode
              </span>
            </div>

            <div className="grid gap-3 md:grid-cols-5">
              {WORKFLOW_NODES.map((node, index) => {
                const Icon = node.icon;
                return (
                  <div
                    key={node.index}
                    data-workflow-node={node.index}
                    className="relative flex flex-col rounded-2xl border border-linen/12 bg-noir-elevated p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-rust/20 text-rust-light">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[10px] text-muted-inverse">
                        {node.index}
                      </span>
                    </div>
                    <h4 className="mt-3 text-sm font-semibold leading-snug text-linen">
                      {node.title}
                    </h4>
                    <p className="mt-1 font-mono text-[10px] text-rust-light">
                      {node.meta}
                    </p>
                    <p className="mt-2 flex-1 text-[11px] leading-relaxed text-muted-inverse">
                      {node.description}
                    </p>
                    <p className="mt-3 border-t border-linen/10 pt-2 font-mono text-[10px] font-medium text-linen/80">
                      {node.stat}
                    </p>
                    {index < WORKFLOW_NODES.length - 1 ? (
                      <ArrowRight
                        className="pointer-events-none absolute -right-2.5 top-10 hidden h-4 w-4 text-rust-light/70 md:block"
                        aria-hidden="true"
                      />
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>

          <AutomationTrace
            payload={automationPayload}
            smsText={`Hi ${(automationSampleLead?.name ?? "Maya").split(" ")[0]} — we held ${automationSampleLead?.itemsSummary ?? "your Wool Coat"} in size ${automationSampleLead?.size ?? "S"}. Use KAEVA-VIP10 for 10% off + free express shipping over $250.`}
            contactName={automationSampleLead?.name}
            contactPhone={automationSampleLead?.phone}
            autoPlay
          />
        </div>
      ) : null}
    </div>
  );
}
