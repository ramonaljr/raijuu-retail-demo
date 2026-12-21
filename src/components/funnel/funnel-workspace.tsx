"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import { LayoutDashboard, Sparkles } from "lucide-react";
import { CRM_INITIAL_LEADS, type CrmLead } from "@/lib/kaeva-data";
import { FunnelFlow } from "@/components/funnel/funnel-flow";
import { CrmDashboard } from "@/components/funnel/crm-dashboard";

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
              lastTouch: `Fitting: ${slot}`,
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

  function handleSimulatedAdded() {
    setNewBadgeCount((n) => n + 1);
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-8 sm:pt-10 lg:px-10">
        {/* Perspective Switcher Row */}
        <div className="mb-8 flex flex-col gap-5 border-b border-linen/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-linen/14 bg-noir-elevated px-3 py-1">
              <span
                className="h-1.5 w-1.5 rounded-full bg-rust-light"
                aria-hidden="true"
              />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-linen/80">
                Interactive Retail Conversion Architecture
              </span>
            </div>
            <h1 className="mt-3 font-serif text-4xl leading-[1.04] tracking-[-0.015em] text-linen sm:text-5xl">
              VIP Capsule Quiz{" "}
              <span className="italic text-rust-light">+</span> Retail GHL CRM
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-inverse sm:text-[15px]">
              Complete the shopper styling quiz in Tab 1, then switch to Tab 2 to
              inspect the live pipeline card, abandoned-cart SMS recovery, and
              automated 5-node workflow.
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
              className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors sm:px-5 sm:text-sm ${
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
              <Sparkles className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
              <span className="relative z-10">VIP Style Quiz Funnel</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={view === "crm"}
              onClick={() => setView("crm")}
              className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors sm:px-5 sm:text-sm ${
                view === "crm"
                  ? "text-linen"
                  : "text-linen/75 hover:text-linen"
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
                className="relative z-10 h-3.5 w-3.5"
                aria-hidden="true"
              />
              <span className="relative z-10">Retail GHL CRM</span>
              {newBadgeCount > 0 ? (
                <span
                  className={`relative z-10 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums ${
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
        {view === "funnel" ? (
          <FunnelFlow
            onLeadCreated={handleLeadCreated}
            onSlotBooked={handleSlotBooked}
            onInspectInCrm={handleInspectInCrm}
          />
        ) : (
          <CrmDashboard
            leads={leads}
            setLeads={setLeads}
            focusedLeadId={focusedLeadId}
            onSimulatedAdded={handleSimulatedAdded}
          />
        )}
      </div>
    </MotionConfig>
  );
}
