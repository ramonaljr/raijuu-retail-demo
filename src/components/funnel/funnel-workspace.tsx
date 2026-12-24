"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react";
import { LayoutDashboard, Sparkles } from "lucide-react";
import { CRM_INITIAL_LEADS, type CrmLead } from "@/lib/kaeva-data";
import { FunnelFlow } from "@/components/funnel/funnel-flow";
import { CrmDashboard } from "@/components/funnel/crm-dashboard";
import { ingestLiveLead } from "@/components/crm/adapters";

type WorkspaceView = "funnel" | "crm";

export function FunnelWorkspace() {
  const searchParams = useSearchParams();
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const reduced = mounted ? Boolean(prefersReduced) : true;

  const initialView: WorkspaceView =
    searchParams.get("view") === "crm" ? "crm" : "funnel";

  const [view, setView] = useState<WorkspaceView>(initialView);
  const [leads, setLeads] = useState<CrmLead[]>(CRM_INITIAL_LEADS);
  const [newBadgeCount, setNewBadgeCount] = useState<number>(0);
  const [focusedLeadId, setFocusedLeadId] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (searchParams.get("view") === "crm") {
      setView("crm");
    }
  }, [searchParams]);

  function handleLeadCreated(lead: CrmLead) {
    setLeads((prev) => [lead, ...prev]);
    setFocusedLeadId(lead.id);
    setNewBadgeCount((n) => n + 1);
    void ingestLiveLead(
      {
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
        ...(lead.fittingSlot ? { slot: lead.fittingSlot } : {}),
        live: true,
      },
      "/retail-demo",
    );
  }

  function handleSlotBooked(leadId: string, slot: string) {
    const timeLabel = new Date().toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === leadId
          ? {
              ...lead,
              fittingSlot: slot,
              lastTouch: "Just now",
              messages: [
                ...lead.messages,
                {
                  id: `slot-${Date.now()}`,
                  sender: "system",
                  text: `1:1 Virtual Styling fitting reserved for ${slot}`,
                  time: timeLabel,
                },
              ],
            }
          : lead,
      ),
    );
  }

  function handleInspectInCrm(leadId: string) {
    setFocusedLeadId(leadId);
    setView("crm");
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-8 sm:pt-10 lg:px-10">
        {/* Perspective Switcher Row */}
        <div className="mb-8 flex flex-col gap-5 border-b border-linen/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div data-hide-in-crm className="max-w-2xl">
            <h1 className="mt-3 font-medium tracking-[-0.035em] text-4xl leading-[1.04] text-linen sm:text-5xl">
              Take the style quiz, then see it in the CRM.
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-inverse sm:text-[15px]">
              Answer as a shopper. Your picks show up in the Retail CRM tab.
            </p>
          </div>

          {/* Spring layoutId Perspective Switcher */}
          <div
            role="tablist"
            aria-label="Workspace perspective"
            className="inline-flex self-start rounded-full border border-linen/14 bg-noir-card p-1.5 shadow-[0_14px_40px_-20px_rgba(0,0,0,0.65)] lg:self-end"
          >
            <button
              type="button"
              role="tab"
              aria-selected={view === "funnel"}
              onClick={() => setView("funnel")}
              className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors max-sm:px-3 sm:px-5 sm:text-sm ${
                view === "funnel"
                  ? "text-noir"
                  : "text-linen/75 hover:text-linen"
              }`}
            >
              {view === "funnel" ? (
                <motion.span
                  layoutId="kaeva-workspace-tab"
                  transition={
                    reduced
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 400, damping: 30 }
                  }
                  className="absolute inset-0 rounded-full bg-linen"
                />
              ) : null}
              <Sparkles
                className="relative z-10 h-3.5 w-3.5 max-sm:hidden"
                aria-hidden="true"
              />
              <span className="relative z-10">VIP Style Quiz Funnel</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={view === "crm"}
              onClick={() => setView("crm")}
              className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors max-sm:px-3 sm:px-5 sm:text-sm ${
                view === "crm" ? "text-linen" : "text-linen/75 hover:text-linen"
              }`}
            >
              {view === "crm" ? (
                <motion.span
                  layoutId="kaeva-workspace-tab"
                  transition={
                    reduced
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 400, damping: 30 }
                  }
                  className="absolute inset-0 rounded-full bg-rust"
                />
              ) : null}
              <LayoutDashboard
                className="relative z-10 h-3.5 w-3.5 max-sm:hidden"
                aria-hidden="true"
              />
              <span className="relative z-10">Retail CRM</span>
              {newBadgeCount > 0 ? (
                <span
                  className={`relative z-10 rounded-full px-2 py-0.5 font-mono text-[12px] font-semibold tabular-nums ${
                    view === "crm"
                      ? "bg-noir/40 text-linen"
                      : "bg-rust text-linen"
                  }`}
                >
                  +{newBadgeCount} New
                </span>
              ) : null}
            </button>
          </div>
        </div>

        {/* Active Perspective View */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.4 } }}
            exit={{ opacity: 0, y: -14, transition: { duration: 0.2 } }}
          >
            {view === "funnel" ? (
              <FunnelFlow
                onLeadCreated={handleLeadCreated}
                onSlotBooked={handleSlotBooked}
                onInspectInCrm={handleInspectInCrm}
              />
            ) : (
              <CrmDashboard
                leads={leads}
                focusedLeadId={focusedLeadId}
                onOpenFunnel={() => setView("funnel")}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
