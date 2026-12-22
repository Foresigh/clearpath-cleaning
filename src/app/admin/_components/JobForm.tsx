"use client";

import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { employmentTypes, type Job, jobStatuses, missingToPublish, requiredToPublish } from "@/lib/jobs";
import { saveJob, type JobFormState } from "../actions";
import { SubmitButton } from "./ConfirmButton";
import { btn, input, Notice } from "./ui";

const LABELS: Record<string, string> = {
  title: "Job title",
  location: "Location",
  schedule: "Schedule",
  summary: "Summary",
  description: "Description",
};
const ORDER = ["title", "location", "schedule", "summary", "description"];

const text = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();

/**
 * Checks the form in the browser before sending, so incomplete fields are
 * boxed in red at once. The server runs the same rules (lib/jobs.ts) and its
 * answer replaces these if it differs.
 */
function check(fd: FormData): Record<string, string> {
  const errors: Record<string, string> = {};
  if (text(fd, "title").length < 3) errors.title = "Enter a job title.";
  if (text(fd, "status") === "open") {
    Object.assign(
      errors,
      missingToPublish({
        location: text(fd, "location"),
        schedule: text(fd, "schedule"),
        summary: text(fd, "summary"),
        description: text(fd, "description"),
      }),
    );
  }
  return errors;
}

export function JobForm({ job, highlightMissing = false }: { job?: Job; highlightMissing?: boolean }) {
  const [state, action] = useActionState<JobFormState, FormData>(saveJob, {});
  const [clientErrors, setClientErrors] = useState<Record<string, string> | null>(() =>
    highlightMissing && job ? missingToPublish(job) : null,
  );
  const [status, setStatus] = useState<string>(job?.status ?? "draft");
  const summaryRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // A fresh server answer replaces the browser's check.
  useEffect(() => {
    if (state.errors || state.message) setClientErrors(null);
  }, [state]);

  const e: Record<string, string> = clientErrors ?? state.errors ?? {};
  const listed = ORDER.filter((k) => e[k]);
  const message = clientErrors
    ? Object.keys(clientErrors).length > 0
      ? "This job is not complete. Fill in the fields marked in red."
      : undefined
    : state.message;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const errors = check(new FormData(event.currentTarget));
    if (Object.keys(errors).length > 0) {
      event.preventDefault();
      setClientErrors(errors);
      requestAnimationFrame(() => {
        const first = ORDER.find((k) => errors[k]);
        formRef.current?.querySelector<HTMLElement>(`#job-${first}`)?.focus();
      });
    } else {
      setClientErrors(null);
    }
  }

  /** Clear a field's error as soon as it has content. */
  function onInput(event: FormEvent<HTMLFormElement>) {
    const target = event.target as HTMLInputElement;
    if (!target.name || !e[target.name] || !target.value.trim()) return;
    if (target.name === "title" && target.value.trim().length < 3) return;
    setClientErrors((prev) => {
      const next = { ...(prev ?? state.errors ?? {}) };
      delete next[target.name];
      return next;
    });
  }

  const publishNeeds = (name: string) => status === "open" && name in requiredToPublish;

  const field = (
    name: string,
    label: string,
    props: { defaultValue?: string; hint?: string; required?: boolean; maxLength?: number } = {},
  ) => (
    <div>
      <label htmlFor={`job-${name}`} className="block text-[0.8125rem] font-semibold">
        {label}
        {props.required || publishNeeds(name) ? (
          <span className="ml-2 font-normal text-danger" aria-hidden="true">*</span>
        ) : (
          <span className="ml-2 font-normal text-warm-grey">Optional</span>
        )}
      </label>
      {props.hint && <p className="mt-1 text-[0.8125rem] text-warm-grey">{props.hint}</p>}
      <input
        id={`job-${name}`}
        name={name}
        defaultValue={props.defaultValue}
        required={props.required || publishNeeds(name)}
        maxLength={props.maxLength}
        aria-invalid={e[name] ? true : undefined}
        aria-describedby={e[name] ? `job-${name}-error` : undefined}
        className={`mt-2 ${input}`}
      />
      {e[name] && (
        <p id={`job-${name}-error`} className="field-error mt-1.5 text-small font-medium">
          {e[name]}
        </p>
      )}
    </div>
  );

  const area = (
    name: string,
    label: string,
    props: { defaultValue?: string; hint?: string; rows?: number } = {},
  ) => (
    <div>
      <label htmlFor={`job-${name}`} className="block text-[0.8125rem] font-semibold">
        {label}
        {publishNeeds(name) ? (
          <span className="ml-2 font-normal text-danger" aria-hidden="true">*</span>
        ) : (
          <span className="ml-2 font-normal text-warm-grey">Optional</span>
        )}
      </label>
      {props.hint && <p className="mt-1 text-[0.8125rem] text-warm-grey">{props.hint}</p>}
      <textarea
        id={`job-${name}`}
        name={name}
        rows={props.rows ?? 6}
        defaultValue={props.defaultValue}
        required={publishNeeds(name)}
        aria-invalid={e[name] ? true : undefined}
        aria-describedby={e[name] ? `job-${name}-error` : undefined}
        className={`mt-2 ${input}`}
      />
      {e[name] && (
        <p id={`job-${name}-error`} className="field-error mt-1.5 text-small font-medium">
          {e[name]}
        </p>
      )}
    </div>
  );

  return (
    <form ref={formRef} action={action} onSubmit={onSubmit} onInput={onInput} noValidate className="flex flex-col gap-6">
      {message && (
        <div ref={summaryRef}>
          <Notice tone="error">
            <p className="font-medium">{message}</p>
            {listed.length > 0 && (
              <ul className="mt-2 flex flex-col gap-1">
                {listed.map((k) => (
                  <li key={k}>
                    <a href={`#job-${k}`} className="underline underline-offset-4">
                      {LABELS[k]}: {e[k]}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </Notice>
        </div>
      )}
      <p className="text-small text-warm-grey">
        <span className="text-danger" aria-hidden="true">*</span> Required
        {status === "open" ? " to publish." : ". A draft can be saved with just a title; more is required to publish."}
      </p>
      {job && <input type="hidden" name="id" value={job.id} />}

      <div className="grid gap-6 md:grid-cols-2">
        {field("title", "Job title", { defaultValue: job?.title, required: true, maxLength: 150 })}
        {field("location", "Location", {
          defaultValue: job?.location,
          hint: "e.g. Boise, ID or Treasure Valley (various sites)",
          maxLength: 150,
        })}
        <div>
          <label htmlFor="job-employmentType" className="block text-[0.8125rem] font-semibold">
            Employment type
          </label>
          <select
            id="job-employmentType"
            name="employmentType"
            defaultValue={job?.employment_type ?? "part-time"}
            className={`mt-2 ${input}`}
          >
            {employmentTypes.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
        {field("schedule", "Schedule", {
          defaultValue: job?.schedule,
          hint: "e.g. Evenings, Mon–Fri",
          maxLength: 150,
        })}
        {field("payRange", "Pay range", {
          defaultValue: job?.pay_range ?? "",
          hint: "e.g. $17–$19/hour. Leave blank to hide.",
          maxLength: 100,
        })}
        <div>
          <label htmlFor="job-status" className="block text-[0.8125rem] font-semibold">
            Status
          </label>
          <p className="mt-1 text-[0.8125rem] text-warm-grey">Only open jobs appear on /careers, and they need every field marked *.</p>
          <select
            id="job-status"
            name="status"
            defaultValue={job?.status ?? "draft"}
            onChange={(ev) => setStatus(ev.target.value)}
            className={`mt-2 ${input}`}
          >
            {jobStatuses.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {area("summary", "Summary", {
        defaultValue: job?.summary,
        hint: "One or two sentences shown in the job list.",
        rows: 2,
      })}
      {area("description", "Description", {
        defaultValue: job?.description,
        hint: "Plain text. Leave a blank line between paragraphs.",
        rows: 8,
      })}
      <div className="grid gap-6 md:grid-cols-2">
        {area("responsibilities", "Responsibilities", {
          defaultValue: job?.responsibilities.join("\n"),
          hint: "One per line.",
          rows: 8,
        })}
        {area("requirements", "Requirements", {
          defaultValue: job?.requirements.join("\n"),
          hint: "One per line.",
          rows: 8,
        })}
      </div>

      <div className="flex gap-3">
        <SubmitButton className={btn.primary} pendingLabel={job ? "Saving…" : "Posting…"}>
          {job ? "Save changes" : status === "open" ? "Post job" : "Save draft"}
        </SubmitButton>
      </div>
    </form>
  );
}
