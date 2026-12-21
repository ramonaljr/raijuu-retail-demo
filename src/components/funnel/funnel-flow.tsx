"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Sparkles,
  UserCheck,
} from "lucide-react";
import {
  FUNNEL_BUDGET_OPTIONS,
  FUNNEL_FABRIC_OPTIONS,
  FUNNEL_FIT_OPTIONS,
  FUNNEL_STYLE_OPTIONS,
  FUNNEL_TIME_SLOTS,
  LOOKBOOK_EDITS,
  buildSmsPreview,
  buildWebhookPayload,
  formatUsd,
  scoreRetailLead,
  type CrmLead,
  type GarmentSize,
  type RetailLeadInput,
  type ScoredRetailLead,
} from "@/lib/kaeva-data";
import { AutomationTrace } from "@/components/funnel/automation-trace";

interface FunnelFlowProps {
  onLeadCreated: (lead: CrmLead) => void;
  onSlotBooked: (leadId: string, slot: string) => void;
  onInspectInCrm: (leadId: string) => void;
}

const STEPS = [
  { id: 0, label: "Silhouette" },
  { id: 1, label: "Fabrics" },
  { id: 2, label: "Budget" },
  { id: 3, label: "Contact" },
] as const;

const SIZES: GarmentSize[] = ["XS", "S", "M", "L", "XL"];

const DEFAULT_INPUT: RetailLeadInput = {
  styleId: "architectural-tailoring",
  fabricId: "wool-cashmere",
  budgetId: "seasonal-edit",
  fitId: "relaxed-oversized",
  name: "",
  email: "",
  phone: "",
  size: "M",
};

const SAMPLE_SHOPPER = {
  name: "Sophia Lindstrom",
  email: "sophia.lindstrom@demo.example",
  phone: "(212) 555-0192",
  size: "S" as GarmentSize,
};

function currentTimeLabel(): string {
  return new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export function FunnelFlow({
  onLeadCreated,
  onSlotBooked,
  onInspectInCrm,
}: FunnelFlowProps) {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const reduced = mounted ? Boolean(prefersReduced) : true;

  const [step, setStep] = useState<number>(0);
  const [input, setInput] = useState<RetailLeadInput>(DEFAULT_INPUT);
  const [error, setError] = useState<string>("");
  const [result, setResult] = useState<{
    leadId: string;
    input: RetailLeadInput;
    scored: ScoredRetailLead;
  } | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string>("");

  useEffect(() => {
    setMounted(true);
  }, []);

  const liveScore = useMemo(() => scoreRetailLead(input), [input]);
  const progressPct = result ? 100 : ((step + 1) / STEPS.length) * 100;

  function handlePrefill() {
    setInput((prev) => ({
      ...prev,
      ...SAMPLE_SHOPPER,
    }));
    setError("");
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!input.name.trim() || !input.email.trim() || !input.phone.trim()) {
      setError("Please enter name, email, and phone — or tap Prefill sample shopper.");
      return;
    }

    setError("");
    const scored = scoreRetailLead(input);
    const edit =
      LOOKBOOK_EDITS.find((e) => e.id === scored.recommendedEditId) ??
      LOOKBOOK_EDITS[0];
    const leadId = `live-${Date.now()}`;
    const timeLabel = currentTimeLabel();
    const smsText = buildSmsPreview(input, scored);

    const newLead: CrmLead = {
      id: leadId,
      name: input.name.trim(),
      email: input.email.trim(),
      phone: input.phone.trim(),
      city: "VIP Quiz Submission",
      source: "VIP Style Quiz",
      stage: "cart-quiz",
      score: scored.score,
      cartValueUsd: scored.estimatedAovUsd,
      itemsSummary: `${edit.pieces.join(" + ")} (${input.size})`,
      size: input.size,
      assignedStylist: scored.tier === "VIP Priority" ? "Freja Holm" : "Sora Takahashi",
      lastTouch: "Just now",
      isLiveSubmission: true,
      messages: [
        {
          id: `${leadId}-sys`,
          sender: "system",
          text: `VIP Style Quiz completed · ${scored.tier} (${scored.score}/100) · Code ${scored.vipCode}`,
          time: timeLabel,
        },
        {
          id: `${leadId}-sms`,
          sender: "atelier",
          text: smsText,
          time: timeLabel,
        },
      ],
    };

    onLeadCreated(newLead);
    setResult({ leadId, input: { ...input }, scored });
    setSelectedSlot("");
  }

  function handleBookSlot(slot: string) {
    setSelectedSlot(slot);
    if (!result) return;
    const updatedInput = { ...result.input, slot };
    setResult({ ...result, input: updatedInput });
    onSlotBooked(result.leadId, slot);
  }

  function handleRestart() {
    setResult(null);
    setStep(0);
    setSelectedSlot("");
    setError("");
  }

  if (result) {
    const matchedEdit =
      LOOKBOOK_EDITS.find((e) => e.id === result.scored.recommendedEditId) ??
      LOOKBOOK_EDITS[0];
    const webhookPayload = buildWebhookPayload(result.input, result.scored);
    const smsPreview = buildSmsPreview(result.input, result.scored);

    return (
      <div className="space-y-6">
        {/* Result Banner */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="overflow-hidden rounded-[28px] border border-linen/12 bg-noir-card shadow-[0_32px_80px_-32px_rgba(0,0,0,0.72)]"
        >
          <div className="grid lg:grid-cols-12">
            {/* Editorial Capsule Photo */}
            <div className="relative min-h-[260px] lg:col-span-5 lg:min-h-full">
              <Image
                src={matchedEdit.image}
                alt={matchedEdit.title}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-noir via-noir/25 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-noir/10 lg:to-noir-card"
                aria-hidden="true"
              />
              <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-linen/20 bg-noir/75 px-3.5 py-1.5 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-rust-light" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-linen">
                  Instant Capsule Match
                </span>
              </div>
              <div className="absolute bottom-5 left-5 right-5 lg:right-10">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-rust-light">
                  {matchedEdit.season}
                </p>
                <p className="mt-1 font-serif text-3xl text-linen sm:text-4xl">
                  {matchedEdit.title}
                </p>
                <p className="mt-1 text-xs text-linen/80">{matchedEdit.subtitle}</p>
              </div>
            </div>

            {/* Scoring, Match & 1:1 Virtual Slot Picker */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-rust/20 px-3.5 py-1 text-xs font-semibold text-rust-light">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    {result.scored.tier} · Lead Score {result.scored.score}/100
                  </div>
                  <span className="font-mono text-xs text-muted-inverse">
                    VIP Code:{" "}
                    <strong className="text-linen">{result.scored.vipCode}</strong>
                  </span>
                </div>

                <h2 className="mt-4 font-serif text-3xl leading-[1.08] tracking-[-0.015em] text-linen sm:text-[40px]">
                  Curated for{" "}
                  <span className="italic text-rust-light">
                    {result.input.name.split(" ")[0]}
                  </span>
                  .
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-inverse">
                  {result.scored.routeAction}. Your contact card is now live inside
                  the Retail GHL CRM pipeline with an automated recovery SMS queued.
                </p>

                {/* Metrics Row */}
                <div className="mt-5 grid grid-cols-3 gap-3">
                  <div className="rounded-2xl border border-linen/10 bg-noir-elevated p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                      Est. AOV
                    </p>
                    <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-linen">
                      {formatUsd(result.scored.estimatedAovUsd)}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-linen/10 bg-noir-elevated p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                      Size
                    </p>
                    <p className="mt-1 font-mono text-lg font-semibold text-linen">
                      {result.input.size}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-linen/10 bg-noir-elevated p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                      Edit Total
                    </p>
                    <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-rust-light">
                      {formatUsd(matchedEdit.totalUsd)}
                    </p>
                  </div>
                </div>

                {/* Curated Pieces */}
                <div className="mt-5 rounded-2xl border border-linen/10 bg-noir/60 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-inverse">
                    Paired Pieces Reserved (24h Hold)
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {matchedEdit.pieces.map((piece) => (
                      <li
                        key={piece}
                        className="inline-flex items-center gap-1.5 rounded-full border border-linen/14 bg-noir-elevated px-3 py-1 text-xs text-linen"
                      >
                        <Check className="h-3.5 w-3.5 text-rust-light" aria-hidden="true" />
                        {piece}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 1:1 Virtual Styling Slot Picker */}
                <div className="mt-5">
                  <div className="flex items-center gap-2 text-xs font-medium text-linen">
                    <Calendar className="h-3.5 w-3.5 text-rust-light" aria-hidden="true" />
                    Optional: Reserve a 20-min 1:1 Virtual Styling Fitting
                  </div>
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    {FUNNEL_TIME_SLOTS.map((slot) => {
                      const active = selectedSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => handleBookSlot(slot)}
                          className={`rounded-xl border px-3 py-2.5 text-left font-mono text-[11px] transition-colors ${
                            active
                              ? "border-rust bg-rust text-linen font-semibold"
                              : "border-linen/14 bg-noir-elevated text-linen/80 hover:border-rust-light/60 hover:text-linen"
                          }`}
                        >
                          {active ? "✓ Held: " : ""}
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                  {selectedSlot ? (
                    <p className="mt-2 text-xs text-rust-light">
                      Virtual fitting synced live to {result.input.name}&apos;s CRM thread ({selectedSlot}).
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-7 flex flex-col gap-3 border-t border-linen/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="text-xs font-medium text-muted-inverse underline underline-offset-4 transition-colors hover:text-linen"
                >
                  Retake styling quiz
                </button>
                <button
                  type="button"
                  onClick={() => onInspectInCrm(result.leadId)}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-linen px-6 py-3 text-sm font-semibold text-noir transition-colors hover:bg-sand"
                >
                  Inspect in GHL CRM →
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-rust"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        <AutomationTrace
          payload={webhookPayload}
          smsText={smsPreview}
          contactName={result.input.name}
          contactPhone={result.input.phone}
        />
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Main 4-Step Qualifier Card */}
      <div className="lg:col-span-8">
        <div className="rounded-[28px] border border-linen/12 bg-noir-card p-6 shadow-[0_32px_80px_-36px_rgba(0,0,0,0.75)] sm:p-8">
          {/* Progress Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {STEPS.map((s, idx) => {
                const isDone = idx < step;
                const isActive = idx === step;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => idx <= step && setStep(idx)}
                    disabled={idx > step}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                      isActive
                        ? "bg-rust text-linen"
                        : isDone
                          ? "bg-linen/12 text-linen hover:bg-linen/20"
                          : "bg-linen/5 text-muted-inverse/60"
                    }`}
                  >
                    <span>0{idx + 1}</span>
                    <span className="hidden sm:inline">{s.label}</span>
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[11px] text-muted-inverse">
              Step {step + 1} of {STEPS.length}
            </span>
          </div>

          <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-linen/10">
            <motion.div
              className="h-full rounded-full bg-rust"
              initial={false}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: reduced ? 0 : 0.35 }}
            />
          </div>

          <form onSubmit={handleSubmit} className="mt-7">
            <AnimatePresence mode="wait">
              {step === 0 ? (
                <motion.div
                  key="step-0"
                  initial={reduced ? false : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduced ? undefined : { opacity: 0, x: -12 }}
                  transition={{ duration: 0.24 }}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-rust-light">
                    01 · Silhouette Preference
                  </p>
                  <h2 className="mt-2 font-serif text-3xl leading-tight text-linen sm:text-4xl">
                    Which direction fits your{" "}
                    <span className="italic text-rust-light">daily</span> wardrobe?
                  </h2>
                  <p className="mt-2 text-sm text-muted-inverse">
                    Select the capsule anchor you reach for most across the season.
                  </p>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {FUNNEL_STYLE_OPTIONS.map((option) => {
                      const active = input.styleId === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() =>
                            setInput((prev) => ({ ...prev, styleId: option.id }))
                          }
                          className={`group rounded-2xl border p-4 text-left transition-all ${
                            active
                              ? "border-rust bg-rust/18 shadow-[0_0_0_1px_rgba(185,74,34,0.4)]"
                              : "border-linen/12 bg-noir-elevated hover:border-linen/30"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-sm font-semibold text-linen">
                              {option.label}
                            </span>
                            {option.tag ? (
                              <span
                                className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] ${
                                  active
                                    ? "bg-rust text-linen"
                                    : "bg-linen/10 text-muted-inverse"
                                }`}
                              >
                                {option.tag}
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted-inverse">
                            {option.sublabel}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              ) : null}

              {step === 1 ? (
                <motion.div
                  key="step-1"
                  initial={reduced ? false : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduced ? undefined : { opacity: 0, x: -12 }}
                  transition={{ duration: 0.24 }}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-rust-light">
                    02 · Fabrics &amp; Palette
                  </p>
                  <h2 className="mt-2 font-serif text-3xl leading-tight text-linen sm:text-4xl">
                    Which textures speak{" "}
                    <span className="italic text-rust-light">quietly</span> to you?
                  </h2>
                  <p className="mt-2 text-sm text-muted-inverse">
                    Our European mills weave in small numbered runs by seasonal tone.
                  </p>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {FUNNEL_FABRIC_OPTIONS.map((option) => {
                      const active = input.fabricId === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() =>
                            setInput((prev) => ({ ...prev, fabricId: option.id }))
                          }
                          className={`rounded-2xl border p-4 text-left transition-all ${
                            active
                              ? "border-rust bg-rust/18 shadow-[0_0_0_1px_rgba(185,74,34,0.4)]"
                              : "border-linen/12 bg-noir-elevated hover:border-linen/30"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-sm font-semibold text-linen">
                              {option.label}
                            </span>
                            {option.tag ? (
                              <span
                                className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] ${
                                  active
                                    ? "bg-rust text-linen"
                                    : "bg-linen/10 text-muted-inverse"
                                }`}
                              >
                                {option.tag}
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted-inverse">
                            {option.sublabel}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              ) : null}

              {step === 2 ? (
                <motion.div
                  key="step-2"
                  initial={reduced ? false : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduced ? undefined : { opacity: 0, x: -12 }}
                  transition={{ duration: 0.24 }}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-rust-light">
                    03 · Wardrobe Budget Tier
                  </p>
                  <h2 className="mt-2 font-serif text-3xl leading-tight text-linen sm:text-4xl">
                    Plan your seasonal{" "}
                    <span className="italic text-rust-light">investment</span>.
                  </h2>
                  <p className="mt-2 text-sm text-muted-inverse">
                    Unlocks matching early-access codes and stylist assignment inside GHL.
                  </p>

                  <div className="mt-6 space-y-3">
                    {FUNNEL_BUDGET_OPTIONS.map((option) => {
                      const active = input.budgetId === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() =>
                            setInput((prev) => ({ ...prev, budgetId: option.id }))
                          }
                          className={`flex w-full items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all ${
                            active
                              ? "border-rust bg-rust/18 shadow-[0_0_0_1px_rgba(185,74,34,0.4)]"
                              : "border-linen/12 bg-noir-elevated hover:border-linen/30"
                          }`}
                        >
                          <div>
                            <span className="font-mono text-base font-semibold text-linen">
                              {option.label}
                            </span>
                            <p className="mt-1 text-xs text-muted-inverse">
                              {option.sublabel}
                            </p>
                          </div>
                          {option.tag ? (
                            <span
                              className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] ${
                                active
                                  ? "bg-rust text-linen"
                                  : "bg-linen/10 text-muted-inverse"
                              }`}
                            >
                              {option.tag}
                            </span>
                          ) : null}
                        </button>
                      );
                    })}
                  </div>

                  {/* Optional fit nuance */}
                  <div className="mt-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-inverse">
                      Preferred Shoulder &amp; Drape
                    </p>
                    <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                      {FUNNEL_FIT_OPTIONS.map((fit) => {
                        const active = input.fitId === fit.id;
                        return (
                          <button
                            key={fit.id}
                            type="button"
                            onClick={() =>
                              setInput((prev) => ({ ...prev, fitId: fit.id }))
                            }
                            className={`rounded-xl border px-3 py-2.5 text-left transition-colors ${
                              active
                                ? "border-rust bg-rust/18 text-linen"
                                : "border-linen/12 bg-noir/50 text-muted-inverse hover:border-linen/28 hover:text-linen"
                            }`}
                          >
                            <p className="text-xs font-semibold">{fit.label}</p>
                            <p className="mt-0.5 text-[11px] leading-snug opacity-80">
                              {fit.sublabel}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              ) : null}

              {step === 3 ? (
                <motion.div
                  key="step-3"
                  initial={reduced ? false : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduced ? undefined : { opacity: 0, x: -12 }}
                  transition={{ duration: 0.24 }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-rust-light">
                        04 · Contact &amp; Size
                      </p>
                      <h2 className="mt-2 font-serif text-3xl leading-tight text-linen sm:text-4xl">
                        Where should we send your{" "}
                        <span className="italic text-rust-light">capsule</span>?
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={handlePrefill}
                      className="inline-flex items-center gap-1.5 rounded-full border border-rust-light/50 bg-rust/18 px-3.5 py-2 text-xs font-semibold text-rust-light transition-colors hover:bg-rust hover:text-linen"
                    >
                      <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      Prefill sample shopper
                    </button>
                  </div>

                  <p className="mt-2 text-sm text-muted-inverse">
                    Instant demo submission — pushes a live lead card to the Retail GHL CRM tab.
                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="quiz-name"
                        className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-inverse"
                      >
                        Full Name
                      </label>
                      <input
                        id="quiz-name"
                        type="text"
                        value={input.name}
                        onChange={(e) =>
                          setInput((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Sophia Lindstrom"
                        className="w-full rounded-xl border border-linen/15 bg-noir-elevated px-4 py-3 text-sm text-linen placeholder:text-muted-inverse/50 outline-none transition-colors focus:border-rust-light"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="quiz-phone"
                        className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-inverse"
                      >
                        Mobile (for VIP SMS)
                      </label>
                      <input
                        id="quiz-phone"
                        type="tel"
                        value={input.phone}
                        onChange={(e) =>
                          setInput((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        placeholder="(212) 555-0192"
                        className="w-full rounded-xl border border-linen/15 bg-noir-elevated px-4 py-3 text-sm text-linen placeholder:text-muted-inverse/50 outline-none transition-colors focus:border-rust-light"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="quiz-email"
                        className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-inverse"
                      >
                        Email Address
                      </label>
                      <input
                        id="quiz-email"
                        type="email"
                        value={input.email}
                        onChange={(e) =>
                          setInput((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder="sophia@example.com"
                        className="w-full rounded-xl border border-linen/15 bg-noir-elevated px-4 py-3 text-sm text-linen placeholder:text-muted-inverse/50 outline-none transition-colors focus:border-rust-light"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-inverse">
                        Usual Garment Size
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {SIZES.map((sz) => {
                          const active = input.size === sz;
                          return (
                            <button
                              key={sz}
                              type="button"
                              onClick={() =>
                                setInput((prev) => ({ ...prev, size: sz }))
                              }
                              className={`min-w-[52px] rounded-full border px-4 py-2 font-mono text-xs font-semibold transition-colors ${
                                active
                                  ? "border-rust bg-rust text-linen"
                                  : "border-linen/14 bg-noir-elevated text-linen/80 hover:border-linen/35"
                              }`}
                            >
                              {sz}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {error ? (
                    <p
                      role="alert"
                      className="mt-4 rounded-xl border border-rust/50 bg-rust/15 px-3.5 py-2.5 text-xs text-rust-light"
                    >
                      {error}
                    </p>
                  ) : null}
                </motion.div>
              ) : null}
            </AnimatePresence>

            {/* Footer Navigation */}
            <div className="mt-8 flex items-center justify-between gap-3 border-t border-linen/10 pt-5">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
                className="inline-flex items-center gap-1.5 rounded-full border border-linen/14 px-4 py-2.5 text-xs font-medium text-linen/80 transition-colors hover:border-linen/35 hover:text-linen disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Back
              </button>

              {step < STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
                  className="inline-flex items-center gap-2.5 rounded-full bg-linen px-6 py-2.5 text-sm font-semibold text-noir transition-colors hover:bg-sand"
                >
                  Continue
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 rounded-full bg-rust px-6 py-2.5 text-sm font-semibold text-linen transition-colors hover:bg-rust-hover"
                >
                  Unlock My Capsule Match
                  <span
                    className="h-2 w-2 rounded-full bg-linen"
                    aria-hidden="true"
                  />
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Live Preview Sidebar */}
      <aside className="lg:col-span-4">
        <div className="sticky top-24 space-y-4">
          <div className="rounded-[24px] border border-linen/12 bg-noir-card p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-rust-light">
                Live Scoring Engine
              </span>
              <span className="rounded-full bg-rust/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-rust-light">
                {liveScore.tier}
              </span>
            </div>

            <div className="mt-4 flex items-end justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                  Predicted VIP Score
                </p>
                <p className="mt-1 font-serif text-5xl leading-none text-linen tabular-nums">
                  {liveScore.score}
                  <span className="ml-1 font-mono text-sm text-muted-inverse">
                    /100
                  </span>
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                  Est. AOV
                </p>
                <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-rust-light">
                  {formatUsd(liveScore.estimatedAovUsd)}
                </p>
              </div>
            </div>

            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-linen/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-rust to-rust-light transition-all duration-300"
                style={{ width: `${liveScore.score}%` }}
              />
            </div>

            <div className="mt-5 border-t border-linen/10 pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-inverse">
                Matched Capsule Preview
              </p>
              <ul className="mt-2.5 space-y-1.5">
                {liveScore.recommendedPieces.map((piece) => (
                  <li
                    key={piece}
                    className="flex items-center gap-2 text-xs text-linen/90"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-rust-light"
                      aria-hidden="true"
                    />
                    {piece}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 rounded-xl border border-linen/10 bg-noir-elevated p-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                Auto-Route Action
              </p>
              <p className="mt-1 text-xs leading-relaxed text-linen/85">
                {liveScore.routeAction}
              </p>
            </div>
          </div>

          <div className="rounded-[24px] border border-linen/10 bg-noir/70 p-5 text-xs leading-relaxed text-muted-inverse">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-linen">
              Why quizzes convert 2.8× faster
            </p>
            <p className="mt-2">
              Every answer enriches the GoHighLevel contact record so abandoned-cart
              SMS messages reference the shopper&apos;s exact size, wool vs. linen
              preference, and reserved early-access code.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
