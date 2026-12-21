"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Check,
  Code2,
  Copy,
  MessageSquare,
  RotateCcw,
  Sparkles,
  Webhook,
  Workflow,
  Repeat,
  ArrowRight,
} from "lucide-react";

interface AutomationTraceProps {
  payload: Record<string, unknown>;
  smsText: string;
  contactName?: string;
  contactPhone?: string;
  compact?: boolean;
  title?: string;
  subtitle?: string;
  autoPlay?: boolean;
}

const TRACE_NODES = [
  {
    id: "webhook",
    label: "Shopify / Quiz Webhook",
    detail: "JSON event ingested & verified",
    ms: 120,
    icon: Webhook,
  },
  {
    id: "score",
    label: "AI Style & AOV Score",
    detail: "Fit, fabric & cart tier ranked",
    ms: 680,
    icon: Sparkles,
  },
  {
    id: "pipeline",
    label: "GHL VIP Pipeline",
    detail: "Opportunity card synced & tagged",
    ms: 1450,
    icon: Workflow,
  },
  {
    id: "sms",
    label: "Abandoned-Cart SMS",
    detail: "Personalized edit + VIP code sent",
    ms: 2350,
    icon: MessageSquare,
  },
  {
    id: "drip",
    label: "Post-Purchase Repeat Drip",
    detail: "30-day care & restock queued",
    ms: 3350,
    icon: Repeat,
  },
] as const;

export function AutomationTrace({
  payload,
  smsText,
  contactName = "Kaeva Shopper",
  contactPhone = "(212) 555-0149",
  compact = false,
  title = "Live Retail Automation Trace",
  subtitle = "4-second replay of the exact webhook payload, scoring logic, and SMS dispatch behind this flow.",
  autoPlay = true,
}: AutomationTraceProps) {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const reduced = mounted ? Boolean(prefersReduced) : true;

  const [activeIndex, setActiveIndex] = useState<number>(
    autoPlay ? 0 : TRACE_NODES.length - 1,
  );
  const [elapsedMs, setElapsedMs] = useState<number>(0);
  const [copied, setCopied] = useState(false);
  const [runKey, setRunKey] = useState(0);
  const [panelTab, setPanelTab] = useState<"sms" | "json">("sms");
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    if (!autoPlay || reduced) {
      setActiveIndex(TRACE_NODES.length - 1);
      setElapsedMs(4000);
      return;
    }

    setActiveIndex(0);
    setElapsedMs(TRACE_NODES[0].ms);

    TRACE_NODES.forEach((node, index) => {
      if (index === 0) return;
      const timer = window.setTimeout(() => {
        setActiveIndex(index);
        setElapsedMs(node.ms);
      }, node.ms);
      timersRef.current.push(timer);
    });

    const finalTimer = window.setTimeout(() => {
      setElapsedMs(4000);
    }, 4000);
    timersRef.current.push(finalTimer);

    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, [runKey, autoPlay, reduced]);

  const jsonString = JSON.stringify(payload, null, 2);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(jsonString);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  function handleReplay() {
    if (reduced) {
      setActiveIndex(TRACE_NODES.length - 1);
      setElapsedMs(4000);
      return;
    }
    setRunKey((k) => k + 1);
  }

  return (
    <div className="rounded-[24px] border border-linen/12 bg-noir-card p-5 text-linen shadow-[0_24px_60px_-28px_rgba(0,0,0,0.65)] sm:p-6">
      <div className="flex flex-col gap-3 border-b border-linen/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full bg-rust-light"
              aria-hidden="true"
            />
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-rust-light">
              Automation Trace · Simulated
            </span>
          </div>
          <h3 className="mt-1.5 text-base font-semibold tracking-[-0.015em] text-linen sm:text-lg">
            {title}
          </h3>
          {!compact ? (
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted-inverse sm:text-sm">
              {subtitle}
            </p>
          ) : null}
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center">
          <span className="rounded-full border border-linen/12 bg-noir-elevated px-3 py-1 font-mono text-[11px] tabular-nums text-muted-inverse">
            {(elapsedMs / 1000).toFixed(1)}s / 4.0s
          </span>
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1.5 rounded-full border border-linen/18 bg-noir-elevated px-3.5 py-1.5 text-xs font-medium text-linen transition-colors hover:border-rust-light/60 hover:bg-rust/20"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Replay 4s Trace
          </button>
        </div>
      </div>

      {/* Horizontal progress line */}
      <div className="mt-5 grid gap-2.5 sm:grid-cols-5">
        {TRACE_NODES.map((node, index) => {
          const Icon = node.icon;
          const isComplete = index < activeIndex || elapsedMs >= 4000;
          const isCurrent = index === activeIndex && elapsedMs < 4000;
          return (
            <motion.div
              key={`${node.id}-${runKey}`}
              initial={reduced ? false : { opacity: 0.45, y: 6 }}
              animate={{
                opacity: isComplete || isCurrent ? 1 : 0.45,
                y: 0,
              }}
              transition={{ duration: 0.32 }}
              className={`relative rounded-2xl border p-3.5 transition-colors ${
                isCurrent
                  ? "border-rust-light/70 bg-rust/18"
                  : isComplete
                    ? "border-linen/16 bg-noir-elevated"
                    : "border-linen/8 bg-noir/40"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${
                    isCurrent
                      ? "bg-rust text-linen"
                      : isComplete
                        ? "bg-linen/12 text-rust-light"
                        : "bg-linen/6 text-muted-inverse"
                  }`}
                >
                  {isComplete && !isCurrent ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </span>
                <span className="font-mono text-[10px] tabular-nums text-muted-inverse">
                  {node.ms}ms
                </span>
              </div>
              <p className="mt-2.5 text-xs font-semibold leading-snug text-linen">
                {node.label}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-muted-inverse">
                {node.detail}
              </p>
              {index < TRACE_NODES.length - 1 ? (
                <ArrowRight
                  className="pointer-events-none absolute -right-2 top-1/2 hidden h-3.5 w-3.5 -translate-y-1/2 text-rust-light/60 sm:block"
                  aria-hidden="true"
                />
              ) : null}
            </motion.div>
          );
        })}
      </div>

      {/* SMS Mockup + Copyable Webhook JSON */}
      <div className="mt-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-full border border-linen/12 bg-noir p-1">
            <button
              type="button"
              onClick={() => setPanelTab("sms")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                panelTab === "sms"
                  ? "bg-rust text-linen"
                  : "text-muted-inverse hover:text-linen"
              }`}
            >
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              SMS Preview
            </button>
            <button
              type="button"
              onClick={() => setPanelTab("json")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                panelTab === "json"
                  ? "bg-rust text-linen"
                  : "text-muted-inverse hover:text-linen"
              }`}
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              Webhook JSON
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-full border border-linen/14 bg-noir-elevated px-3 py-1.5 font-mono text-[11px] text-linen/85 transition-colors hover:border-linen/30 hover:text-linen"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-rust-light" aria-hidden="true" />
                Copied JSON
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy JSON
              </>
            )}
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Noir / Terracotta SMS Phone Mockup */}
          <div
            className={`lg:col-span-5 ${panelTab === "json" ? "hidden lg:block" : "block"}`}
          >
            <div className="rounded-[20px] border border-linen/14 bg-noir p-4">
              <div className="flex items-center justify-between border-b border-linen/10 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-rust text-xs font-semibold text-linen">
                    K
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-linen">
                      KAEVA Atelier SMS
                    </p>
                    <p className="font-mono text-[10px] text-muted-inverse">
                      To: {contactName} · {contactPhone}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-rust/20 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-rust-light">
                  Sent
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                <div className="rounded-2xl rounded-bl-sm border border-rust/35 bg-gradient-to-br from-rust/28 via-noir-elevated to-noir-elevated px-3.5 py-3 text-xs leading-relaxed text-linen/95">
                  {smsText}
                </div>
                <div className="flex items-center justify-between px-1 font-mono text-[10px] text-muted-inverse">
                  <span>Delivered via GHL Workflow</span>
                  <span>~44s recovery window</span>
                </div>
              </div>
            </div>
          </div>

          {/* Copyable JSON Payload */}
          <div
            className={`lg:col-span-7 ${panelTab === "sms" ? "hidden lg:block" : "block"}`}
          >
            <div className="h-full overflow-hidden rounded-[20px] border border-linen/12 bg-[#120f0d]">
              <div className="flex items-center justify-between border-b border-linen/10 px-4 py-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-inverse">
                  POST /webhooks/ghl/kaeva-retail
                </span>
                <span className="font-mono text-[10px] text-rust-light">
                  200 OK
                </span>
              </div>
              <pre className="no-scrollbar max-h-52 overflow-auto p-4 font-mono text-[11px] leading-relaxed text-linen/82">
                <code>{jsonString}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
