"use client";

import { useActionState } from "react";
import { employmentTypes, type Job, jobStatuses } from "@/lib/jobs";
import { saveJob, type JobFormState } from "../actions";
import { SubmitButton } from "./ConfirmButton";
import { btn, input, Notice } from "./ui";

export function JobForm({ job }: { job?: Job }) {
  const [state, action] = useActionState<JobFormState, FormData>(saveJob, {});
  const e = state.errors ?? {};

  const field = (
    name: string,
    label: string,
    props: { defaultValue?: string; hint?: string; required?: boolean; maxLength?: number } = {},
  ) => (
    <div>
      <label htmlFor={`job-${name}`} className="block text-small font-medium">
        {label}
        {!props.required && <span className="ml-2 font-normal text-warm-grey">Optional</span>}
      </label>
      {props.hint && <p className="mt-1 text-[0.8125rem] text-warm-grey">{props.hint}</p>}
      <input
        id={`job-${name}`}
        name={name}
        defaultValue={props.defaultValue}
        required={props.required}
        maxLength={props.maxLength}
        aria-invalid={e[name] ? true : undefined}
        aria-describedby={e[name] ? `job-${name}-error` : undefined}
        className={`mt-2 ${input}`}
      />
      {e[name] && (
        <p id={`job-${name}-error`} className="mt-1 text-small text-red-800">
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
      <label htmlFor={`job-${name}`} className="block text-small font-medium">
        {label}
        <span className="ml-2 font-normal text-warm-grey">Optional</span>
      </label>
      {props.hint && <p className="mt-1 text-[0.8125rem] text-warm-grey">{props.hint}</p>}
      <textarea
        id={`job-${name}`}
        name={name}
        rows={props.rows ?? 6}
        defaultValue={props.defaultValue}
        aria-invalid={e[name] ? true : undefined}
        aria-describedby={e[name] ? `job-${name}-error` : undefined}
        className={`mt-2 ${input}`}
      />
      {e[name] && (
        <p id={`job-${name}-error`} className="mt-1 text-small text-red-800">
          {e[name]}
        </p>
      )}
    </div>
  );

  return (
    <form action={action} className="flex flex-col gap-6">
      {state.message && <Notice tone="error">{state.message}</Notice>}
      {job && <input type="hidden" name="id" value={job.id} />}

      <div className="grid gap-6 md:grid-cols-2">
        {field("title", "Job title", { defaultValue: job?.title, required: true, maxLength: 150 })}
        {field("location", "Location", {
          defaultValue: job?.location,
          hint: "e.g. Boise, ID or Treasure Valley (various sites)",
          maxLength: 150,
        })}
        <div>
          <label htmlFor="job-employmentType" className="block text-small font-medium">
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
          <label htmlFor="job-status" className="block text-small font-medium">
            Status
          </label>
          <p className="mt-1 text-[0.8125rem] text-warm-grey">Only open jobs appear on /careers.</p>
          <select
            id="job-status"
            name="status"
            defaultValue={job?.status ?? "draft"}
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
        <SubmitButton className={btn.primary}>{job ? "Save changes" : "Create job"}</SubmitButton>
      </div>
    </form>
  );
}
