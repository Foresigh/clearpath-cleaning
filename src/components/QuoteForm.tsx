"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import {
  frequencies,
  propertyTypes,
  serviceOptions,
  sizeRanges,
  type QuoteInput,
} from "@/lib/quote";
import { Icon } from "./Icons";

/**
 * Multi-step quote request. One question per screen with a progress indicator —
 * it converts better than one long form and it reads as considered rather than
 * transactional.
 *
 * Accessibility notes:
 *  - Each step is a <fieldset> with a <legend>; the legend is the question.
 *  - Step changes are announced through an aria-live region.
 *  - Focus moves to the new step heading on every advance, so keyboard and
 *    screen-reader users are never stranded at the bottom of the page.
 *  - No placeholder-as-label anywhere. Every input has a real <label>.
 */

type Draft = Partial<QuoteInput> & { services: string[] };

const STEPS = ["Property", "Size", "Frequency", "Services", "Your details"] as const;

export function QuoteForm() {
  const params = useSearchParams();
  const audience = params.get("path"); // "residential" | "commercial", from the split paths

  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>({
    services: [],
    propertyType: audience === "commercial" ? "corporate-office" : audience === "residential" ? "home" : undefined,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const headingRef = useRef<HTMLLegendElement>(null);
  const firstRender = useRef(true);
  const formId = useId();

  // Move focus to the question on each step change — but not on first paint,
  // which would yank the page down before the visitor has read anything.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => {
    setDraft((d) => ({ ...d, [key]: value }));
    setErrors((e) => {
      const { [key as string]: _removed, ...rest } = e;
      return rest;
    });
  };

  const toggleService = (value: string) => {
    setDraft((d) => ({
      ...d,
      services: d.services.includes(value)
        ? d.services.filter((s) => s !== value)
        : [...d.services, value],
    }));
    setErrors((e) => {
      const { services: _removed, ...rest } = e;
      return rest;
    });
  };

  function validateStep(index: number): boolean {
    const next: Record<string, string> = {};
    if (index === 0 && !draft.propertyType) next.propertyType = "Choose a property type.";
    if (index === 1 && !draft.size) next.size = "Choose an approximate size.";
    if (index === 2 && !draft.frequency) next.frequency = "Choose how often we should visit.";
    if (index === 3 && draft.services.length === 0)
      next.services = "Choose at least one service, or select “Not sure — advise us.”";
    if (index === 4) {
      if (!draft.name || draft.name.trim().length < 2) next.name = "Please enter your name.";
      if (!draft.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email))
        next.email = "Please enter a valid email address.";
      if (!draft.phone || !/^[\d\s().+-]{10,}$/.test(draft.phone))
        next.phone = "Please enter a phone number we can reach you on.";
      if (!draft.address || draft.address.trim().length < 5)
        next.address = "Please enter the property address.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function advance() {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (step < STEPS.length - 1) {
      advance();
      return;
    }
    if (!validateStep(step)) return;

    setState("sending");
    setServerError(null);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      const body = await res.json();
      if (!res.ok) {
        setErrors(body.fieldErrors ?? {});
        setServerError(body.message ?? "Something went wrong. Please call us instead.");
        setState("error");
        return;
      }
      setState("sent");
    } catch {
      setServerError("We could not reach the server. Please call us instead.");
      setState("error");
    }
  }

  if (state === "sent") {
    return <SentPanel name={draft.name} />;
  }

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div>
      {/* ── Progress ─────────────────────────────────────────────────────── */}
      <div className="mb-10 md:mb-14">
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-eyebrow uppercase text-warm-grey">
            Step {step + 1} of {STEPS.length}
          </p>
          <p className="text-eyebrow uppercase text-warm-grey">{STEPS[step]}</p>
        </div>
        <div
          role="progressbar"
          aria-label="Estimate request progress"
          aria-valuemin={1}
          aria-valuemax={STEPS.length}
          aria-valuenow={step + 1}
          aria-valuetext={`Step ${step + 1} of ${STEPS.length}: ${STEPS[step]}`}
          className="mt-3 h-px w-full bg-warm-rule"
        >
          <div
            className="h-px bg-accent transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Announce step changes to assistive tech. */}
      <p aria-live="polite" className="sr-only">
        Step {step + 1} of {STEPS.length}: {STEPS[step]}
      </p>

      <form onSubmit={handleSubmit} noValidate>
        {/* Honeypot — visually and programmatically hidden from people. */}
        <div className="absolute h-px w-px overflow-hidden opacity-0" aria-hidden="true">
          <label htmlFor={`${formId}-company`}>Company (leave blank)</label>
          <input
            id={`${formId}-company`}
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            onChange={(e) => set("company", e.target.value)}
          />
        </div>

        {step === 0 && (
          <ChoiceStep
            legendRef={headingRef}
            question="What kind of property is it?"
            help="Choose the closest match."
            name="propertyType"
            options={propertyTypes}
            value={draft.propertyType}
            onChange={(v) => set("propertyType", v as QuoteInput["propertyType"])}
            error={errors.propertyType}
          />
        )}

        {step === 1 && (
          <ChoiceStep
            legendRef={headingRef}
            question="Roughly how large is it?"
            help="An estimate is fine. We confirm it during the property assessment."
            name="size"
            options={sizeRanges}
            value={draft.size}
            onChange={(v) => set("size", v as QuoteInput["size"])}
            error={errors.size}
          />
        )}

        {step === 2 && (
          <ChoiceStep
            legendRef={headingRef}
            question="How often should we come?"
            help="Choose the closest option. Your proposal will set out the schedule."
            name="frequency"
            options={frequencies}
            value={draft.frequency}
            onChange={(v) => set("frequency", v as QuoteInput["frequency"])}
            error={errors.frequency}
          />
        )}

        {step === 3 && (
          <fieldset>
            <legend
              ref={headingRef}
              tabIndex={-1}
              className="font-display text-display-m outline-none"
            >
              What do you need handled?
            </legend>
            <p className="mt-4 text-body text-warm-grey">Choose as many as apply.</p>
            {errors.services && <FieldError id="services-error">{errors.services}</FieldError>}
            <div
              className="mt-10 grid gap-2.5 sm:grid-cols-2"
              aria-describedby={errors.services ? "services-error" : undefined}
              data-invalid={errors.services ? "" : undefined}
            >
              {serviceOptions.map((option) => {
                const checked = draft.services.includes(option.value);
                return (
                  <label
                    key={option.value}
                    className={cn(
                      "flex cursor-pointer items-center gap-4 rounded-[0.875rem] border-[1.5px] border-line bg-white p-5 transition-colors duration-300 hover:border-accent",
                      checked && "border-accent bg-mint",
                    )}
                  >
                    <input
                      type="checkbox"
                      name="services"
                      value={option.value}
                      checked={checked}
                      onChange={() => toggleService(option.value)}
                      className="h-4 w-4 shrink-0 accent-accent"
                    />
                    <span className="text-body">{option.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        {step === 4 && (
          <fieldset>
            <legend
              ref={headingRef}
              tabIndex={-1}
              className="font-display text-display-m outline-none"
            >
              Where should we send your proposal?
            </legend>
            <p className="mt-4 text-body text-warm-grey">
              We will be in touch to arrange a property assessment.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <TextField
                id={`${formId}-name`}
                label="Full name"
                autoComplete="name"
                value={draft.name ?? ""}
                onChange={(v) => set("name", v)}
                error={errors.name}
              />
              <TextField
                id={`${formId}-email`}
                label="Email"
                type="email"
                autoComplete="email"
                inputMode="email"
                value={draft.email ?? ""}
                onChange={(v) => set("email", v)}
                error={errors.email}
              />
              <TextField
                id={`${formId}-phone`}
                label="Phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                value={draft.phone ?? ""}
                onChange={(v) => set("phone", v)}
                error={errors.phone}
              />
              <TextField
                id={`${formId}-address`}
                label="Property address"
                autoComplete="street-address"
                value={draft.address ?? ""}
                onChange={(v) => set("address", v)}
                error={errors.address}
              />
              <div className="sm:col-span-2">
                <label htmlFor={`${formId}-notes`} className="block text-small font-medium">
                  Anything we should know
                  <span className="ml-2 font-normal text-warm-grey">Optional</span>
                </label>
                <textarea
                  id={`${formId}-notes`}
                  rows={4}
                  value={draft.notes ?? ""}
                  onChange={(e) => set("notes", e.target.value)}
                  className="mt-2 w-full rounded-xl border-[1.5px] border-line bg-ground-deep px-4 py-3 text-body text-ink transition-colors duration-300 focus:border-accent-deep"
                />
              </div>
            </div>

            {serverError && (
              <p role="alert" className="mt-8 rounded-[0.875rem] border border-[#f4c7c3] bg-danger-bg p-4 text-small text-ink">
                {serverError} You can always reach us at{" "}
                <a href={site.phoneHref} className="link-underline font-medium">
                  {site.phone}
                </a>
                .
              </p>
            )}
          </fieldset>
        )}

        {/* ── Controls ───────────────────────────────────────────────────── */}
        <div className="mt-12 flex flex-col-reverse gap-4 border-t border-warm-rule pt-8 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="inline-flex items-center gap-2 self-start text-small font-medium text-warm-grey transition-colors duration-300 hover:text-ink disabled:pointer-events-none disabled:opacity-0 pointer-coarse:min-h-11"
          >
            <Icon name="arrow" className="h-4 w-4 rotate-180" />
            Back
          </button>

          <button
            type="submit"
            disabled={state === "sending"}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-(--radius-control) bg-accent px-8 py-4 text-small font-semibold text-white transition-colors duration-300 hover:bg-accent-deep disabled:opacity-45 sm:w-auto"
          >
            {step < STEPS.length - 1
              ? "Continue"
              : state === "sending"
                ? "Sending…"
                : "Send my request"}
            <Icon name="arrow" className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */

function ChoiceStep({
  question,
  help,
  name,
  options,
  value,
  onChange,
  error,
  legendRef,
}: {
  question: string;
  help: string;
  name: string;
  options: readonly { value: string; label: string; hint?: string }[];
  value?: string;
  onChange: (value: string) => void;
  error?: string;
  legendRef: React.RefObject<HTMLLegendElement | null>;
}) {
  const errorId = `${name}-error`;
  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <legend ref={legendRef} tabIndex={-1} className="font-display text-display-m outline-none">
        {question}
      </legend>
      <p className="mt-4 text-body text-warm-grey">{help}</p>
      {error && <FieldError id={errorId}>{error}</FieldError>}

      <div className="mt-10 grid gap-2.5 rounded-[0.875rem] sm:grid-cols-2" data-invalid={error ? "" : undefined}>
        {options.map((option) => {
          const checked = value === option.value;
          return (
            <label
              key={option.value}
              className={cn(
                "flex cursor-pointer items-start gap-4 rounded-[0.875rem] border-[1.5px] border-line bg-white p-5 transition-colors duration-300 hover:border-accent",
                checked && "border-accent bg-mint",
              )}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={checked}
                onChange={() => onChange(option.value)}
                className="mt-1 h-4 w-4 shrink-0 accent-accent"
              />
              <span>
                <span className="block text-body">{option.label}</span>
                {option.hint && (
                  <span className="mt-1 block text-small text-warm-grey">{option.hint}</span>
                )}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function TextField({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  inputMode,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  inputMode?: "email" | "tel" | "text";
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="block text-small font-medium">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "mt-2 w-full rounded-xl border-[1.5px] bg-ground-deep px-4 py-3 text-body text-ink transition-colors duration-300",
          error ? "border-danger" : "border-warm-rule focus:border-accent-deep",
        )}
      />
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </div>
  );
}

function FieldError({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} role="alert" className="field-error mt-2 text-small font-medium">
      <span aria-hidden="true" className="mr-1.5 inline-flex h-4 w-4 -translate-y-px items-center justify-center rounded-full bg-danger align-middle font-mono text-[0.6875rem] font-semibold leading-none text-white">!</span>
      {children}
    </p>
  );
}

function SentPanel({ name }: { name?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  // Bring the confirmation into view (below the sticky header) and announce it.
  useEffect(() => {
    ref.current?.scrollIntoView({ block: "start" });
    ref.current?.focus({ preventScroll: true });
  }, []);
  return (
    <div ref={ref} tabIndex={-1} className="scroll-mt-28 rounded-(--radius-card) border border-[#abefc6] bg-success-bg p-6 outline-none md:p-10" role="status">
      <p className="flex items-center gap-4 font-medium text-success">
        <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-success text-white">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
        </span>
        Submitted successfully. Request received.
      </p>
      <h2 className="mt-6 font-display text-display-m">
        Thank you{name ? `, ${name.split(" ")[0]}` : ""}. It is with us.
      </h2>
      <p className="mt-6 max-w-[52ch] text-body text-warm-grey">
        We will be in touch to arrange a property assessment and prepare your customized,
        no-obligation service proposal. If it is urgent, call{" "}
        <a href={site.phoneHref} className="link-underline font-medium text-ink">
          {site.phone}
        </a>
        .
      </p>
    </div>
  );
}
