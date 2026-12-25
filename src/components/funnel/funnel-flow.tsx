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
  scoreRetailLead,
  type CrmLead,
  type GarmentSize,
  type RetailLeadInput,
  type ScoredRetailLead,
} from "@/lib/kaeva-data";
import {
  StepHeading,
  StepPrompt,
  focusFirstInvalid,
  useStepGuide,
} from "@/components/funnel/step-guide";
import { NextSteps } from "@/components/crm/next-steps";
import { CRM_LOOK } from "@/components/funnel/crm-dashboard";
import {
  HoneypotField,
  clearFunnelDraft,
  fetchLiveBusyEvents,
  generateUpcomingSlots,
  isHoneypotTripped,
  loadFunnelDraft,
  readBusyEvents,
  saveFunnelDraft,
  subscribeBusyEvents,
  useFunnelCurrency,
  type SlotOption,
} from "@/components/crm/funnel";

const DRAFT_KEY = `${CRM_LOOK.storageKey}:funnel-draft`;

interface RetailDraft {
  step: number;
  input: RetailLeadInput;
}

interface BookedSlotPayload {
  label: string;
  start: string;
  end: string;
  resource?: string;
}

interface FunnelFlowProps {
  onLeadCreated: (lead: CrmLead) => void;
  onSlotBooked: (leadId: string, slot: string | BookedSlotPayload) => void;
  onInspectInCrm: (leadId: string) => void;
}

const STEPS = [
  { id: 0, label: "Silhouette" },
  { id: 1, label: "Fabrics" },
  { id: 2, label: "Budget" },
  { id: 3, label: "Contact" },
] as const;

/** What each step needs before the shopper can move on */
const STEP_QUESTIONS: Record<string, string>[] = [
  { style: "a style" },
  { fabric: "a fabric" },
  { budget: "a budget", fit: "a fit" },
  { size: "your size" },
];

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
  const { formatMoney } = useFunnelCurrency(CRM_LOOK.storageKey);

  const guide = useStepGuide();
  const [step, setStep] = useState<number>(0);
  const [input, setInput] = useState<RetailLeadInput>(DEFAULT_INPUT);
  const [honeypot, setHoneypot] = useState("");
  const [draftRestored, setDraftRestored] = useState(false);
  const [draftChecked, setDraftChecked] = useState(false);
  const [error, setError] = useState<string>("");
  const [result, setResult] = useState<{
    leadId: string;
    input: RetailLeadInput;
    scored: ScoredRetailLead;
  } | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string>("");
  const [selectedSlotObj, setSelectedSlotObj] = useState<SlotOption | null>(null);
  const [dynamicSlots, setDynamicSlots] = useState<SlotOption[]>([]);

  useEffect(() => {
    setMounted(true);
    const saved = loadFunnelDraft<RetailDraft>(DRAFT_KEY);
    if (saved && saved.input) {
      setInput({ ...DEFAULT_INPUT, ...saved.input });
      if (typeof saved.step === "number" && saved.step >= 0 && saved.step < STEPS.length) {
        setStep(saved.step);
      }
      setDraftRestored(true);
    }
    setDraftChecked(true);
  }, []);

  useEffect(() => {
    if (!draftChecked || result) return;
    if (step > 0 || input.name || input.email || input.phone) {
      saveFunnelDraft<RetailDraft>(DRAFT_KEY, { step, input });
    }
  }, [draftChecked, result, step, input]);

  useEffect(() => {
    if (!mounted) return;
    let active = true;
    const build = (events: ReturnType<typeof readBusyEvents>) => {
      const groups = generateUpcomingSlots({
        days: 2,
        includeWeekends: false,
        times: ["10:30 AM", "1:00 PM", "3:30 PM"],
        durationMinutes: 20,
        busyEvents: events,
      });
      if (active) {
        setDynamicSlots(groups.flatMap((g) => g.slots).slice(0, 4));
      }
    };
    const refresh = () => {
      const localBusy = readBusyEvents(CRM_LOOK.storageKey);
      build(localBusy);
      void fetchLiveBusyEvents(CRM_LOOK.basePath).then((live) => {
        if (active && live.length > 0) build([...localBusy, ...live]);
      });
    };
    refresh();
    const unsubscribe = subscribeBusyEvents(CRM_LOOK.storageKey, refresh);
    return () => {
      active = false;
      unsubscribe();
    };
  }, [mounted]);

  const liveScore = useMemo(() => scoreRetailLead(input), [input]);
  const progressPct = result ? 100 : ((step + 1) / STEPS.length) * 100;

  function handlePrefill() {
    setInput((prev) => ({
      ...prev,
      ...SAMPLE_SHOPPER,
    }));
    guide.pick("size");
    setError("");
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!input.name.trim() || !input.email.trim() || !input.phone.trim()) {
      setError(
        "Please enter name, email, and phone, or tap Prefill sample shopper.",
      );
      focusFirstInvalid(event.currentTarget);
      return;
    }

    setError("");
    if (!guide.check(STEP_QUESTIONS[3])) return;

    const scored = scoreRetailLead(input);
    const edit =
      LOOKBOOK_EDITS.find((e) => e.id === scored.recommendedEditId) ??
      LOOKBOOK_EDITS[0];
    const leadId = `live-${Date.now()}`;

    if (isHoneypotTripped(honeypot)) {
      clearFunnelDraft(DRAFT_KEY);
      setResult({ leadId, input: { ...input }, scored });
      setSelectedSlot("");
      return;
    }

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
      assignedStylist:
        scored.tier === "VIP Priority" ? "Freja Holm" : "Sora Takahashi",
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

    clearFunnelDraft(DRAFT_KEY);
    setDraftRestored(false);
    onLeadCreated(newLead);
    setResult({ leadId, input: { ...input }, scored });
    setSelectedSlot("");
    setSelectedSlotObj(null);
  }

  function handleBookSlot(slot: string | SlotOption) {
    const label = typeof slot === "string" ? slot : slot.label;
    setSelectedSlot(label);
    setSelectedSlotObj(typeof slot === "string" ? null : slot);
    if (!result) return;
    const updatedInput = { ...result.input, slot: label };
    setResult({ ...result, input: updatedInput });
    onSlotBooked(
      result.leadId,
      typeof slot === "string"
        ? label
        : { label: slot.label, start: slot.start, end: slot.end, resource: slot.resource },
    );
  }

  function handleRestart() {
    clearFunnelDraft(DRAFT_KEY);
    setDraftRestored(false);
    setHoneypot("");
    setInput(DEFAULT_INPUT);
    setResult(null);
    setStep(0);
    setSelectedSlot("");
    setSelectedSlotObj(null);
    setError("");
    guide.reset();
  }

  if (result) {
    const matchedEdit =
      LOOKBOOK_EDITS.find((e) => e.id === result.scored.recommendedEditId) ??
      LOOKBOOK_EDITS[0];
    const smsPreview = buildSmsPreview(result.input, result.scored);

    return (
      <div className="space-y-6">
        {/* Result Banner */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="overflow-hidden rounded-[28px] border border-line bg-pure shadow-[0_32px_80px_-32px_rgba(0,0,0,0.72)]"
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
                className="absolute inset-0 bg-gradient-to-t from-noir/85 via-noir/10 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-line bg-pure/90 px-3.5 py-1.5 backdrop-blur-md">
                <span
                  className="h-2 w-2 rounded-full bg-rust-light"
                  aria-hidden="true"
                />
                <span className="text-[12px] text-noir">
                  Instant Capsule Match
                </span>
              </div>
              <div className="absolute bottom-5 left-5 right-5 lg:right-10">
                <p className="text-[12px] text-linen">{matchedEdit.season}</p>
                <p className="mt-1 font-medium tracking-[-0.035em] text-3xl text-linen sm:text-4xl">
                  {matchedEdit.title}
                </p>
                <p className="mt-1 text-xs text-linen">{matchedEdit.subtitle}</p>
              </div>
            </div>

            {/* Scoring, Match & 1:1 Virtual Slot Picker */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-rust-soft px-3.5 py-1 text-xs font-semibold text-rust">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Your capsule match
                  </div>
                  <span className="text-xs text-muted-ink">
                    VIP Code:{" "}
                    <strong className="text-noir">
                      {result.scored.vipCode}
                    </strong>
                  </span>
                </div>

                <StepHeading ready={guide.ready} className="mt-4 font-medium tracking-[-0.035em] text-3xl leading-[1.08] text-noir sm:text-[40px]">
                  Curated for{" "}
                  <span className="text-rust">
                    {result.input.name.split(" ")[0]}
                  </span>
                  .
                </StepHeading>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-ink">
                  We paired these pieces from your answers. You can also see your
                  card in the Retail CRM tab.
                </p>

                {/* Metrics Row */}
                <div className="mt-5 grid grid-cols-3 gap-3">
                  <div className="rounded-2xl border border-line bg-canvas p-3.5">
                    <p className="text-[12px] text-muted-ink">Bag value</p>
                    <p className="mt-1 text-lg font-semibold tabular-nums text-noir">
                      {formatMoney(result.scored.estimatedAovUsd)}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-line bg-canvas p-3.5">
                    <p className="text-[12px] text-muted-ink">Size</p>
                    <p className="mt-1 text-lg font-semibold text-noir">
                      {result.input.size}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-line bg-canvas p-3.5">
                    <p className="text-[12px] text-muted-ink">Edit Total</p>
                    <p className="mt-1 text-lg font-semibold tabular-nums text-rust">
                      {formatMoney(matchedEdit.totalUsd)}
                    </p>
                  </div>
                </div>

                {/* Curated Pieces */}
                <div className="mt-5 rounded-2xl border border-line bg-canvas p-4">
                  <p className="text-[12px] text-muted-ink">
                    Paired Pieces Reserved (24h Hold)
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {matchedEdit.pieces.map((piece) => (
                      <li
                        key={piece}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-3 py-1 text-xs text-noir"
                      >
                        <Check
                          className="h-3.5 w-3.5 text-rust"
                          aria-hidden="true"
                        />
                        {piece}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 1:1 Virtual Styling Slot Picker */}
                <div className="mt-5">
                  <div className="flex items-center gap-2 text-xs font-medium text-noir">
                    <Calendar
                      className="h-3.5 w-3.5 text-rust"
                      aria-hidden="true"
                    />
                    Optional: Reserve a 20-min 1:1 Virtual Styling Fitting
                  </div>
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    {dynamicSlots.length > 0
                      ? dynamicSlots.map((slot) => {
                          const active = selectedSlot === slot.label;
                          return (
                            <button
                              key={slot.id}
                              type="button"
                              aria-pressed={active}
                              disabled={slot.busy}
                              onClick={() => handleBookSlot(slot)}
                              className={`rounded-xl border px-3 py-2.5 text-left text-[12px] transition-colors ${
                                slot.busy
                                  ? "cursor-not-allowed border-line/60 bg-sand/50 text-muted-ink line-through opacity-60"
                                  : active
                                    ? "border-rust bg-rust text-linen font-semibold"
                                    : "border-line bg-canvas text-noir hover:border-rust-light/60 hover:text-noir"
                              }`}
                            >
                              {slot.busy
                                ? `Booked: ${slot.label}`
                                : active
                                  ? `✓ Held: ${slot.label}`
                                  : slot.label}
                            </button>
                          );
                        })
                      : FUNNEL_TIME_SLOTS.map((slot) => {
                          const active = selectedSlot === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              aria-pressed={active}
                              onClick={() => handleBookSlot(slot)}
                              className={`rounded-xl border px-3 py-2.5 text-left text-[12px] transition-colors ${
                                active
                                  ? "border-rust bg-rust text-linen font-semibold"
                                  : "border-line bg-canvas text-noir hover:border-rust-light/60 hover:text-noir"
                              }`}
                            >
                              {active ? "✓ Held: " : ""}
                              {slot}
                            </button>
                          );
                        })}
                  </div>
                  {selectedSlot ? (
                    <p className="mt-2 text-xs text-rust">
                      Virtual fitting booked for {selectedSlot}.
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-7 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="text-xs font-medium text-muted-ink underline underline-offset-4 transition-colors hover:text-noir"
                >
                  Retake styling quiz
                </button>
                <button
                  type="button"
                  onClick={() => onInspectInCrm(result.leadId)}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-noir px-6 py-3 text-sm font-semibold text-linen transition-colors hover:bg-noir-elevated"
                >
                  See it in the CRM →
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-rust"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        <NextSteps
          {...CRM_LOOK}
          basePath={CRM_LOOK.basePath}
          name={result.input.name.split(" ")[0]}
          message={smsPreview}
          recipientEmail={result.input.email}
          recipientPhone={result.input.phone}
          calendarInvite={
            selectedSlotObj
              ? {
                  title: `Kaeva 1:1 Virtual Styling — ${result.input.name}`,
                  start: selectedSlotObj.start,
                  end: selectedSlotObj.end,
                  description: `VIP Code: ${result.scored.vipCode}\nMatched Edit: ${matchedEdit.title} (${matchedEdit.pieces.join(", ")})`,
                  location: "Kaeva Virtual Atelier",
                  attendeeName: result.input.name,
                  attendeeEmail: result.input.email,
                }
              : null
          }
          receipt={{
            title: "Kaeva Capsule Match",
            referenceId: result.scored.vipCode,
            summaryLines: [
              { label: "Shopper", value: result.input.name },
              { label: "Matched Edit", value: matchedEdit.title },
              { label: "Size", value: result.input.size },
              { label: "Estimated Bag", value: formatMoney(result.scored.estimatedAovUsd) },
              ...(selectedSlot ? [{ label: "Virtual Fitting", value: selectedSlot }] : []),
            ],
            footer: "Pieces held for 24 hours at Kaeva Atelier.",
          }}
        />
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Main 4-Step Qualifier Card */}
      <div className="lg:col-span-8">
        <div className="rounded-[28px] border border-line bg-pure p-6 shadow-[0_32px_80px_-36px_rgba(0,0,0,0.75)] sm:p-8">
          {/* Progress Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {STEPS.map((s, idx) => {
                const isDone = idx < step;
                const isActive = idx === step;
                return (
                  <button
                    key={s.id}
                    type="button" aria-current={isActive ? "step" : undefined}
                    onClick={() => idx <= step && setStep(idx)}
                    disabled={idx > step}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] transition-colors ${
                      isActive
                        ? "bg-rust text-linen"
                        : isDone
                          ? "bg-sand text-noir hover:bg-sand"
                          : "bg-sand text-muted-ink"
                    }`}
                  >
                    <span>0{idx + 1}</span>
                    <span className="hidden sm:inline">{s.label}</span>
                  </button>
                );
              })}
            </div>
            <span className="text-[12px] text-muted-ink">
              Step {step + 1} of {STEPS.length}
            </span>
          </div>

          <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-sand">
            <motion.div
              className="h-full rounded-full bg-rust"
              initial={false}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: reduced ? 0 : 0.35 }}
            />
          </div>

          <form onSubmit={handleSubmit} className="mt-7">
            <HoneypotField value={honeypot} onChange={setHoneypot} />
            {draftRestored ? (
              <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-line bg-canvas px-3.5 py-2 text-xs text-muted-ink">
                <span>Draft restored</span>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="font-semibold text-rust underline underline-offset-4 hover:text-rust-hover"
                >
                  Start over
                </button>
              </div>
            ) : null}
            <AnimatePresence mode="wait">
              {step === 0 ? (
                <motion.div
                  key="step-0"
                  initial={reduced ? false : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduced ? undefined : { opacity: 0, x: -12 }}
                  transition={{ duration: 0.24 }}
                >
                  <p className="text-[12px] text-rust">
                    01 · Silhouette Preference
                  </p>
                  <StepHeading ready={guide.ready} className="mt-2 font-medium tracking-[-0.035em] text-3xl leading-tight text-noir sm:text-4xl">
                    Which direction fits your{" "}
                    <span className="text-rust">daily</span> wardrobe?
                  </StepHeading>
                  <p className="mt-2 text-sm text-muted-ink">
                    Select the capsule anchor you reach for most across the
                    season.
                  </p>

                  <div role="group" aria-label="Style" className="mt-6 grid gap-3 sm:grid-cols-2">
                    {FUNNEL_STYLE_OPTIONS.map((option) => {
                      const active = guide.picked("style") && input.styleId === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button" aria-pressed={active}
                          onClick={() => {
                            setInput((prev) => ({ ...prev, styleId: option.id }));
                            guide.pick("style");
                          }}
                          className={`group rounded-2xl border p-4 text-left transition-all ${
                            active
                              ? "border-rust bg-rust-soft shadow-[0_0_0_1px_rgba(185,74,34,0.4)]"
                              : "border-line bg-canvas hover:border-line"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-sm font-semibold text-noir">
                              {option.label}
                            </span>
                            {option.tag ? (
                              <span
                                className={`shrink-0 rounded-full px-2 py-0.5 text-[12px] ${
                                  active
                                    ? "bg-rust text-linen"
                                    : "bg-sand text-muted-ink"
                                }`}
                              >
                                {option.tag}
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted-ink">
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
                  <p className="text-[12px] text-rust">
                    02 · Fabrics &amp; Palette
                  </p>
                  <StepHeading ready={guide.ready} className="mt-2 font-medium tracking-[-0.035em] text-3xl leading-tight text-noir sm:text-4xl">
                    Which textures speak{" "}
                    <span className="text-rust">quietly</span> to you?
                  </StepHeading>
                  <p className="mt-2 text-sm text-muted-ink">
                    Our European mills weave in small numbered runs by seasonal
                    tone.
                  </p>

                  <div role="group" aria-label="Fabric" className="mt-6 grid gap-3 sm:grid-cols-2">
                    {FUNNEL_FABRIC_OPTIONS.map((option) => {
                      const active = guide.picked("fabric") && input.fabricId === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button" aria-pressed={active}
                          onClick={() => {
                            setInput((prev) => ({ ...prev, fabricId: option.id }));
                            guide.pick("fabric");
                          }}
                          className={`rounded-2xl border p-4 text-left transition-all ${
                            active
                              ? "border-rust bg-rust-soft shadow-[0_0_0_1px_rgba(185,74,34,0.4)]"
                              : "border-line bg-canvas hover:border-line"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-sm font-semibold text-noir">
                              {option.label}
                            </span>
                            {option.tag ? (
                              <span
                                className={`shrink-0 rounded-full px-2 py-0.5 text-[12px] ${
                                  active
                                    ? "bg-rust text-linen"
                                    : "bg-sand text-muted-ink"
                                }`}
                              >
                                {option.tag}
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted-ink">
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
                  <p className="text-[12px] text-rust">
                    03 · Wardrobe Budget
                  </p>
                  <StepHeading ready={guide.ready} className="mt-2 font-medium tracking-[-0.035em] text-3xl leading-tight text-noir sm:text-4xl">
                    Plan your seasonal{" "}
                    <span className="text-rust">investment</span>.
                  </StepHeading>
                  <p className="mt-2 text-sm text-muted-ink">
                    This sets the pieces and the early-access code we suggest.
                  </p>

                  <div role="group" aria-label="Budget" className="mt-6 space-y-3">
                    {FUNNEL_BUDGET_OPTIONS.map((option) => {
                      const active = guide.picked("budget") && input.budgetId === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button" aria-pressed={active}
                          onClick={() => {
                            setInput((prev) => ({ ...prev, budgetId: option.id }));
                            guide.pick("budget");
                          }}
                          className={`flex w-full items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all ${
                            active
                              ? "border-rust bg-rust-soft shadow-[0_0_0_1px_rgba(185,74,34,0.4)]"
                              : "border-line bg-canvas hover:border-line"
                          }`}
                        >
                          <div>
                            <span className="text-base font-semibold text-noir">
                              {option.label}
                            </span>
                            <p className="mt-1 text-xs text-muted-ink">
                              {option.sublabel}
                            </p>
                          </div>
                          {option.tag ? (
                            <span
                              className={`shrink-0 rounded-full px-2.5 py-1 text-[12px] ${
                                active
                                  ? "bg-rust text-linen"
                                  : "bg-sand text-muted-ink"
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
                    <p className="text-[12px] text-muted-ink">
                      Preferred Shoulder &amp; Drape
                    </p>
                    <div role="group" aria-label="Shoulder and drape" className="mt-2.5 grid gap-2 sm:grid-cols-3">
                      {FUNNEL_FIT_OPTIONS.map((fit) => {
                        const active = guide.picked("fit") && input.fitId === fit.id;
                        return (
                          <button
                            key={fit.id}
                            type="button" aria-pressed={active}
                            onClick={() => {
                              setInput((prev) => ({ ...prev, fitId: fit.id }));
                              guide.pick("fit");
                            }}
                            className={`rounded-xl border px-3 py-2.5 text-left transition-colors ${
                              active
                                ? "border-rust bg-rust-soft text-noir"
                                : "border-line bg-canvas text-muted-ink hover:border-line hover:text-noir"
                            }`}
                          >
                            <p className="text-xs font-semibold">{fit.label}</p>
                            <p className="mt-0.5 text-[12px] leading-snug">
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
                      <p className="text-[12px] text-rust">
                        04 · Contact &amp; Size
                      </p>
                      <StepHeading ready={guide.ready} className="mt-2 font-medium tracking-[-0.035em] text-3xl leading-tight text-noir sm:text-4xl">
                        Where should we send your{" "}
                        <span className="text-rust">capsule</span>?
                      </StepHeading>
                    </div>

                    <button
                      type="button"
                      onClick={handlePrefill}
                      className="inline-flex items-center gap-1.5 rounded-full border border-rust-light/50 bg-rust-soft px-3.5 py-2 text-xs font-semibold text-rust transition-colors hover:bg-rust hover:text-linen"
                    >
                      <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      Prefill sample shopper
                    </button>
                  </div>

                  <p className="mt-2 text-sm text-muted-ink">
                    This is a demo. Sending it adds a sample lead to the Retail
                    CRM tab.
                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="quiz-name"
                        className="mb-1.5 block text-[12px] text-muted-ink"
                      >
                        Full Name
                      </label>
                      <input
                        id="quiz-name"
 aria-invalid={Boolean(error) && !input.name.trim()}
 aria-describedby={Boolean(error) && !input.name.trim() ? "quiz-error" : undefined}
                        type="text"
                        value={input.name}
                        onChange={(e) =>
                          setInput((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        }
                        placeholder="Sophia Lindstrom"
                        className="w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-noir placeholder:text-muted-ink outline-none transition-colors focus:border-rust-light"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="quiz-phone"
                        className="mb-1.5 block text-[12px] text-muted-ink"
                      >
                        Mobile (for VIP SMS)
                      </label>
                      <input
                        id="quiz-phone"
 aria-invalid={Boolean(error) && !input.phone.trim()}
 aria-describedby={Boolean(error) && !input.phone.trim() ? "quiz-error" : undefined}
                        type="tel"
                        value={input.phone}
                        onChange={(e) =>
                          setInput((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                        placeholder="(212) 555-0192"
                        className="w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-noir placeholder:text-muted-ink outline-none transition-colors focus:border-rust-light"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="quiz-email"
                        className="mb-1.5 block text-[12px] text-muted-ink"
                      >
                        Email Address
                      </label>
                      <input
                        id="quiz-email"
 aria-invalid={Boolean(error) && !input.email.trim()}
 aria-describedby={Boolean(error) && !input.email.trim() ? "quiz-error" : undefined}
                        type="email"
                        value={input.email}
                        onChange={(e) =>
                          setInput((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        placeholder="sophia@example.com"
                        className="w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-noir placeholder:text-muted-ink outline-none transition-colors focus:border-rust-light"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <span className="mb-2 block text-[12px] text-muted-ink">
                        Usual Garment Size
                      </span>
                      <div role="group" aria-label="Usual garment size" className="flex flex-wrap gap-2">
                        {SIZES.map((sz) => {
                          const active = guide.picked("size") && input.size === sz;
                          return (
                            <button
                              key={sz}
                              type="button" aria-pressed={active}
                              onClick={() => {
                                setInput((prev) => ({ ...prev, size: sz }));
                                guide.pick("size");
                              }}
                              className={`min-w-[52px] rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                                active
                                  ? "border-rust bg-rust text-linen"
                                  : "border-line bg-canvas text-noir hover:border-line"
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
                      id="quiz-error"
                      role="alert"
                      className="mt-4 rounded-xl border border-rust/50 bg-rust-soft px-3.5 py-2.5 text-xs text-rust"
                    >
                      {error}
                    </p>
                  ) : null}
                </motion.div>
              ) : null}
            </AnimatePresence>

            <StepPrompt className="mt-5 text-rust">{guide.prompt}</StepPrompt>

            {/* Footer Navigation */}
            <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-5">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2.5 text-xs font-medium text-noir transition-colors hover:border-line hover:text-noir disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Back
              </button>

              {step < STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    if (guide.check(STEP_QUESTIONS[step]))
                      setStep((s) => Math.min(STEPS.length - 1, s + 1));
                  }}
                  className="inline-flex items-center gap-2.5 rounded-full bg-noir px-6 py-2.5 text-sm font-semibold text-linen transition-colors hover:bg-noir-elevated"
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
          <div className="rounded-[24px] border border-line bg-pure p-5">
            <p className="text-[12px] text-rust">Your match so far</p>

            <div className="mt-4">
              <p className="text-[12px] text-muted-ink">Bag value</p>
              <p className="mt-1 text-2xl font-semibold tabular-nums text-noir">
                {guide.picked("budget")
                  ? formatMoney(liveScore.estimatedAovUsd)
                  : "Set in step 3"}
              </p>
            </div>

            <div className="mt-5 border-t border-line pt-4">
              <p className="text-[12px] text-muted-ink">Suggested pieces</p>
              {guide.picked("style", "fabric") ? (
                <ul className="mt-2.5 space-y-1.5">
                  {liveScore.recommendedPieces.map((piece) => (
                    <li
                      key={piece}
                      className="flex items-center gap-2 text-xs text-noir"
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-rust-light"
                        aria-hidden="true"
                      />
                      {piece}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-xs leading-relaxed text-noir">
                  Choose a style and a fabric to see your pieces.
                </p>
              )}
            </div>
          </div>

          <div className="rounded-[24px] border border-line bg-canvas p-5 text-xs leading-relaxed text-muted-ink">
            <p className="text-[12px] text-noir">Why ask these questions</p>
            <p className="mt-2">
              Your answers decide the pieces, the size and the early-access code
              we send you.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
