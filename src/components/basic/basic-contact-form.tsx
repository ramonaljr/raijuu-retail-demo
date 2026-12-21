"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function BasicContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("Private Wardrobe Styling");
  const [showroom, setShowroom] = useState("SoHo, New York");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-[20px] border border-line bg-canvas p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-noir text-linen">
          <CheckCircle2 className="h-6 w-6 text-rust-light" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-xl font-semibold tracking-tight text-noir">
          Inquiry received (Demo Mode)
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-ink">
          Thank you, {name}. In a live retail build, our {showroom} atelier
          concierge would respond to {email} regarding {interest} within one
          business day. No real email was sent.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setNotes("");
          }}
          className="mt-6 rounded-full border border-line-strong bg-pure px-5 py-2.5 text-sm font-medium text-noir transition-colors hover:bg-noir hover:text-linen"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-[20px] border border-line bg-canvas p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="basic-kaeva-name"
            className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-noir"
          >
            Full name
          </label>
          <input
            id="basic-kaeva-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Clara Lindholm"
            className="w-full rounded-[10px] border border-line bg-pure px-4 py-3 text-sm text-ink placeholder:text-muted-ink/60 outline-none transition-colors focus:border-rust"
          />
        </div>
        <div>
          <label
            htmlFor="basic-kaeva-email"
            className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-noir"
          >
            Email address
          </label>
          <input
            id="basic-kaeva-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="clara@example.com"
            className="w-full rounded-[10px] border border-line bg-pure px-4 py-3 text-sm text-ink placeholder:text-muted-ink/60 outline-none transition-colors focus:border-rust"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="basic-kaeva-interest"
            className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-noir"
          >
            Inquiry type
          </label>
          <select
            id="basic-kaeva-interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="w-full rounded-[10px] border border-line bg-pure px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-rust"
          >
            <option>Private Wardrobe Styling</option>
            <option>Wholesale &amp; Stockist Request</option>
            <option>Made-to-Order Sizing Note</option>
            <option>Press &amp; Lookbook Pulls</option>
          </select>
        </div>
        <div>
          <label
            htmlFor="basic-kaeva-showroom"
            className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-noir"
          >
            Preferred showroom
          </label>
          <select
            id="basic-kaeva-showroom"
            value={showroom}
            onChange={(e) => setShowroom(e.target.value)}
            className="w-full rounded-[10px] border border-line bg-pure px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-rust"
          >
            <option>SoHo, New York</option>
            <option>Bredgade, Copenhagen</option>
            <option>Virtual Appointment</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="basic-kaeva-notes"
          className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-noir"
        >
          Message (optional)
        </label>
        <textarea
          id="basic-kaeva-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Tell us the silhouettes, sizes, or seasonal pieces you are interested in."
          className="w-full resize-none rounded-[10px] border border-line bg-pure px-4 py-3 text-sm text-ink placeholder:text-muted-ink/60 outline-none transition-colors focus:border-rust"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-noir px-6 py-3.5 text-sm font-semibold text-linen transition-colors hover:bg-noir-elevated sm:w-auto"
      >
        Submit inquiry
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-linen">
          <span className="h-2 w-2 rounded-full bg-rust" aria-hidden="true" />
        </span>
        <ArrowRight className="sr-only" aria-hidden="true" />
      </button>

      <p className="font-mono text-[11px] text-muted-ink">
        Static brochure demo form · No real inquiry is transmitted.
      </p>
    </form>
  );
}
