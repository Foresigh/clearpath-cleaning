"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  availabilityOptions,
  desiredHoursOptions,
  referralOptions,
  RESUME_ACCEPT,
  RESUME_EXTENSIONS,
  RESUME_MAX_BYTES,
} from "@/lib/applications";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import { Icon } from "./Icons";

/**
 * Careers application. Posts multipart/form-data to /api/applications, which
 * re-validates everything with the same zod schema (src/lib/applications.ts).
 *
 * Accessibility: every control has a real <label>; radio and checkbox groups are
 * fieldsets with legends; errors are linked with aria-describedby, and on a
 * failed submit focus moves to an error summary that links to each field.
 */

const fieldClass = (error?: string) =>
  cn(
    "mt-2 w-full rounded-xl border-[1.5px] bg-ground-deep px-4 py-3 text-body text-ink transition-colors duration-300",
    error ? "border-danger" : "border-warm-rule focus:border-accent-deep",
  );

const ERROR_ORDER = [
  "firstName",
  "lastName",
  "email",
  "phone",
  "city",
  "availability",
  "desiredHours",
  "startDate",
  "yearsExperience",
  "hasTransportation",
  "authorizedToWork",
  "backgroundCheckOk",
  "experienceSummary",
  "referralSource",
  "coverNote",
  "resume",
  "consent",
];

export function ApplicationForm({ job }: { job?: { id: string; title: string } }) {
  const id = useId();
  const fid = (name: string) => `${id}-${name}`;
  const summaryRef = useRef<HTMLDivElement>(null);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const sentRef = useRef<HTMLDivElement>(null);

  // Bring the confirmation into view (below the sticky header) and announce it.
  useEffect(() => {
    if (state !== "sent") return;
    sentRef.current?.scrollIntoView({ block: "start" });
    sentRef.current?.focus({ preventScroll: true });
  }, [state]);
  const [firstName, setFirstName] = useState("");

  function clientChecks(form: HTMLFormElement): Record<string, string> {
    const next: Record<string, string> = {};
    const fd = new FormData(form);
    const required: [string, string][] = [
      ["firstName", "Please enter your first name."],
      ["lastName", "Please enter your last name."],
      ["email", "Please enter a valid email address."],
      ["phone", "Please enter a phone number we can reach you on."],
      ["city", "Please enter the city you live in."],
      ["desiredHours", "Choose the hours you are looking for."],
      ["hasTransportation", "Please let us know whether you have reliable transportation."],
      ["authorizedToWork", "Please let us know whether you are authorized to work in the U.S."],
      ["backgroundCheckOk", "Please let us know whether you consent to a background check."],
    ];
    for (const [name, msg] of required) {
      const v = fd.get(name);
      if (typeof v !== "string" || v.trim() === "") next[name] = msg;
    }
    const email = String(fd.get("email") ?? "");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Please enter a valid email address.";
    const phone = String(fd.get("phone") ?? "");
    if (phone && !/^[\d\s().+-]{10,}$/.test(phone))
      next.phone = "Please enter a phone number we can reach you on.";
    if (fd.getAll("availability").length === 0)
      next.availability = "Choose at least one time you are available.";
    if (fd.get("consent") !== "yes")
      next.consent = "Please confirm the information you provided is accurate.";

    const file = fd.get("resume");
    if (file instanceof File && file.size > 0) {
      const lower = file.name.toLowerCase();
      if (!RESUME_EXTENSIONS.some((ext) => lower.endsWith(ext)))
        next.resume = "Please upload your resume as a PDF or Word document (.pdf, .doc or .docx).";
      else if (file.size > RESUME_MAX_BYTES) next.resume = "Your resume must be 5 MB or smaller.";
    }
    return next;
  }

  function showErrors(next: Record<string, string>, msg: string) {
    setErrors(next);
    setMessage(msg);
    // Wait for the summary to render, then move focus to it.
    requestAnimationFrame(() => summaryRef.current?.focus());
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    const local = clientChecks(form);
    if (Object.keys(local).length > 0) {
      showErrors(local, "Some details need another look.");
      return;
    }

    setState("sending");
    setErrors({});
    setMessage(null);
    try {
      const fd = new FormData(form);
      // Drop an empty file input so the server does not see a zero-byte upload.
      const file = fd.get("resume");
      if (file instanceof File && file.size === 0) fd.delete("resume");

      const res = await fetch("/api/applications", { method: "POST", body: fd });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        setState("idle");
        showErrors(
          body.fieldErrors ?? {},
          body.message ?? "Something went wrong. Please try again, or call us.",
        );
        return;
      }
      setFirstName(String(fd.get("firstName") ?? ""));
      setState("sent");
    } catch {
      setState("idle");
      showErrors({}, "We could not reach the server. Please check your connection and try again.");
    }
  }

  if (state === "sent") {
    return (
      <div ref={sentRef} tabIndex={-1} className="scroll-mt-28 rounded-(--radius-card) border border-[#abefc6] bg-success-bg p-6 outline-none md:p-10" role="status">
        <p className="flex items-center gap-4 font-medium text-success">
          <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-success text-white">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
        </span>
          Submitted successfully. Application received.
        </p>
        <h2 className="mt-6 font-display text-display-m">
          Thank you{firstName ? `, ${firstName}` : ""}. Your application is with us.
        </h2>
        <p className="mt-6 max-w-[52ch] text-body text-warm-grey">
          Thank you for your interest in joining {site.shortName}. Questions? Call{" "}
          <a href={site.phoneHref} className="link-underline font-medium text-ink">
            {site.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  const errorList = ERROR_ORDER.filter((k) => errors[k]);

  const err = (name: string) =>
    errors[name] ? (
      <p id={`${fid(name)}-error`} className="field-error mt-2 text-small font-medium">
        <span aria-hidden="true" className="mr-1.5 inline-flex h-4 w-4 -translate-y-px items-center justify-center rounded-full bg-danger align-middle font-mono text-[0.6875rem] font-semibold leading-none text-white">!</span>
        {errors[name]}
      </p>
    ) : null;

  const described = (name: string, hint?: boolean) =>
    [hint ? `${fid(name)}-hint` : null, errors[name] ? `${fid(name)}-error` : null]
      .filter(Boolean)
      .join(" ") || undefined;

  const text = (
    name: string,
    label: string,
    opts: {
      type?: string;
      autoComplete?: string;
      inputMode?: "email" | "tel" | "text" | "numeric";
      optional?: boolean;
      hint?: string;
      min?: number;
      max?: number;
      maxLength?: number;
    } = {},
  ) => (
    <div>
      <label htmlFor={fid(name)} className="block text-small font-medium">
        {label}
        {opts.optional && <span className="ml-2 font-normal text-warm-grey">Optional</span>}
      </label>
      {opts.hint && (
        <p id={`${fid(name)}-hint`} className="mt-1 text-small text-warm-grey">
          {opts.hint}
        </p>
      )}
      <input
        id={fid(name)}
        name={name}
        type={opts.type ?? "text"}
        autoComplete={opts.autoComplete}
        inputMode={opts.inputMode}
        min={opts.min}
        max={opts.max}
        maxLength={opts.maxLength}
        required={!opts.optional}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={described(name, Boolean(opts.hint))}
        className={fieldClass(errors[name])}
      />
      {err(name)}
    </div>
  );

  const yesNo = (name: string, question: string) => (
    <fieldset aria-describedby={described(name)} className="min-w-0">
      <legend className="text-small font-medium">{question}</legend>
      <div className="mt-3 flex gap-2.5 rounded-[0.875rem]" data-invalid={errors[name] ? "" : undefined}>
        {[
          ["yes", "Yes"],
          ["no", "No"],
        ].map(([value, label]) => (
          <label
            key={value}
            className="flex flex-1 cursor-pointer items-center gap-3 rounded-[0.875rem] border-[1.5px] border-line bg-white p-4 hover:border-accent has-[:checked]:border-accent has-[:checked]:bg-mint"
          >
            <input
              type="radio"
              name={name}
              value={value}
              required
              className="h-4 w-4 shrink-0 accent-accent"
            />
            <span className="text-body">{label}</span>
          </label>
        ))}
      </div>
      {err(name)}
    </fieldset>
  );

  const textarea = (name: string, label: string, hint?: string) => (
    <div>
      <label htmlFor={fid(name)} className="block text-small font-medium">
        {label}
        <span className="ml-2 font-normal text-warm-grey">Optional</span>
      </label>
      {hint && (
        <p id={`${fid(name)}-hint`} className="mt-1 text-small text-warm-grey">
          {hint}
        </p>
      )}
      <textarea
        id={fid(name)}
        name={name}
        rows={4}
        maxLength={3000}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={described(name, Boolean(hint))}
        className={fieldClass(errors[name])}
      />
      {err(name)}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate encType="multipart/form-data">
      {job && <input type="hidden" name="jobId" value={job.id} />}

      {/* Honeypot — visually and programmatically hidden from people. */}
      <div className="absolute h-px w-px overflow-hidden opacity-0" aria-hidden="true">
        <label htmlFor={fid("website")}>Website (leave blank)</label>
        <input id={fid("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {message && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="mb-10 rounded-[0.875rem] border border-[#f4c7c3] bg-danger-bg p-4 outline-none"
        >
          <p className="text-body font-medium text-ink">{message}</p>
          {errorList.length > 0 && (
            <ul className="mt-3 flex flex-col gap-1 text-small">
              {errorList.map((k) => (
                <li key={k}>
                  <a href={`#${fid(k)}`} className="link-underline text-ink">
                    {errors[k]}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="flex flex-col gap-12">
        {/* ── About you ─────────────────────────────────────────────────── */}
        <fieldset className="min-w-0">
          <legend className="font-display text-display-s">About you</legend>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {text("firstName", "First name", { autoComplete: "given-name", maxLength: 100 })}
            {text("lastName", "Last name", { autoComplete: "family-name", maxLength: 100 })}
            {text("email", "Email", {
              type: "email",
              autoComplete: "email",
              inputMode: "email",
              maxLength: 320,
            })}
            {text("phone", "Phone", {
              type: "tel",
              autoComplete: "tel",
              inputMode: "tel",
              maxLength: 40,
            })}
            {text("city", "City you live in", { autoComplete: "address-level2", maxLength: 100 })}
          </div>
        </fieldset>

        {/* ── Availability ──────────────────────────────────────────────── */}
        <fieldset className="min-w-0">
          <legend className="font-display text-display-s">Availability</legend>
          <div className="mt-8 flex flex-col gap-8">
            <fieldset id={fid("availability")} tabIndex={-1} aria-describedby={described("availability")} className="min-w-0 outline-none">
              <legend className="text-small font-medium">When are you available to work?</legend>
              <p className="mt-1 text-small text-warm-grey">Choose all that apply.</p>
              <div className="mt-3 grid gap-2.5 rounded-[0.875rem] sm:grid-cols-2" data-invalid={errors.availability ? "" : undefined}>
                {availabilityOptions.map((o) => (
                  <label
                    key={o.value}
                    className="flex cursor-pointer items-center gap-3 rounded-[0.875rem] border-[1.5px] border-line bg-white p-4 hover:border-accent has-[:checked]:border-accent has-[:checked]:bg-mint"
                  >
                    <input
                      type="checkbox"
                      name="availability"
                      value={o.value}
                      className="h-4 w-4 shrink-0 accent-accent"
                    />
                    <span className="text-body">{o.label}</span>
                  </label>
                ))}
              </div>
              {err("availability")}
            </fieldset>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor={fid("desiredHours")} className="block text-small font-medium">
                  Hours you are looking for
                </label>
                <select
                  id={fid("desiredHours")}
                  name="desiredHours"
                  required
                  defaultValue=""
                  aria-invalid={errors.desiredHours ? true : undefined}
                  aria-describedby={described("desiredHours")}
                  className={fieldClass(errors.desiredHours)}
                >
                  <option value="" disabled>
                    Choose one
                  </option>
                  {desiredHoursOptions.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                {err("desiredHours")}
              </div>
              {text("startDate", "Earliest start date", { type: "date", optional: true })}
            </div>
          </div>
        </fieldset>

        {/* ── Eligibility ───────────────────────────────────────────────── */}
        <fieldset className="min-w-0">
          <legend className="font-display text-display-s">Eligibility</legend>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            <div id={fid("hasTransportation")} tabIndex={-1} className="outline-none">
              {yesNo("hasTransportation", "Do you have reliable transportation?")}
            </div>
            <div id={fid("authorizedToWork")} tabIndex={-1} className="outline-none">
              {yesNo("authorizedToWork", "Are you authorized to work in the U.S.?")}
            </div>
            <div id={fid("backgroundCheckOk")} tabIndex={-1} className="outline-none">
              {yesNo("backgroundCheckOk", "Do you consent to a background check?")}
            </div>
          </div>
        </fieldset>

        {/* ── Experience ────────────────────────────────────────────────── */}
        <fieldset className="min-w-0">
          <legend className="font-display text-display-s">Experience</legend>
          <div className="mt-8 flex flex-col gap-6">
            <div className="grid gap-6 sm:grid-cols-2">
              {text("yearsExperience", "Years of cleaning experience", {
                type: "number",
                inputMode: "numeric",
                min: 0,
                max: 60,
                optional: true,
                hint: "Enter 0 if you are new to cleaning work.",
              })}
              <div>
                <label htmlFor={fid("referralSource")} className="block text-small font-medium">
                  How did you hear about us?
                  <span className="ml-2 font-normal text-warm-grey">Optional</span>
                </label>
                <select
                  id={fid("referralSource")}
                  name="referralSource"
                  defaultValue=""
                  aria-describedby={described("referralSource")}
                  className={fieldClass(errors.referralSource)}
                >
                  <option value="">Choose one</option>
                  {referralOptions.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                {err("referralSource")}
              </div>
            </div>
            {textarea(
              "experienceSummary",
              "Relevant experience",
              "Previous cleaning, janitorial or customer-service work.",
            )}
            {textarea("coverNote", "Anything else you would like us to know")}
          </div>
        </fieldset>

        {/* ── Resume ────────────────────────────────────────────────────── */}
        <fieldset className="min-w-0">
          <legend className="font-display text-display-s">Resume</legend>
          <div className="mt-8">
            <label htmlFor={fid("resume")} className="block text-small font-medium">
              Upload your resume
              <span className="ml-2 font-normal text-warm-grey">Optional, but encouraged</span>
            </label>
            <p id={`${fid("resume")}-hint`} className="mt-1 text-small text-warm-grey">
              PDF or Word document (.pdf, .doc, .docx), up to 5 MB.
            </p>
            <input
              id={fid("resume")}
              name="resume"
              type="file"
              accept={RESUME_ACCEPT}
              aria-invalid={errors.resume ? true : undefined}
              aria-describedby={described("resume", true)}
              className={cn(
                fieldClass(errors.resume),
                "file:mr-4 file:border-0 file:bg-brand file:px-4 file:py-2 file:text-small file:text-ground",
              )}
            />
            {err("resume")}
          </div>
        </fieldset>

        {/* ── Consent ───────────────────────────────────────────────────── */}
        <div>
          <label className="flex cursor-pointer items-start gap-4">
            <input
              id={fid("consent")}
              type="checkbox"
              name="consent"
              value="yes"
              required
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={described("consent")}
              className="mt-1 h-4 w-4 shrink-0 accent-accent"
            />
            <span className="text-body">
              I confirm the information in this application is accurate, and I agree that{" "}
              {site.shortName} may store it and contact me about employment opportunities.
            </span>
          </label>
          {err("consent")}
        </div>
      </div>

      <div className="mt-12 border-t border-warm-rule pt-8">
        <button
          type="submit"
          disabled={state === "sending"}
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-(--radius-control) bg-accent px-8 py-4 text-small font-semibold text-white transition-colors duration-300 hover:bg-accent-deep disabled:opacity-45 sm:w-auto"
        >
          {state === "sending" ? "Sending…" : job ? `Apply for ${job.title}` : "Submit application"}
          <Icon name="arrow" className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
