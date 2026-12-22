"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { estimate, processSteps } from "@/config/copy";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import { frequencies, propertyTypes, quoteSchema, serviceOptions, sizeRanges } from "@/lib/quote";
import { Icon } from "../Icons";

/**
 * The homepage's three-step estimate request: Property → Details → Contact.
 * It posts to /api/quote and validates with the same schema as the full form
 * on /contact, so every request lands in /admin/estimates either way.
 * Incomplete steps get a red box and a message; a sent request shows success.
 */

export type Kind = "com" | "res";
const commercialTypes = propertyTypes.filter((p) => p.value !== "home");
const servicesFor: Record<Kind, readonly string[]> = {
  com: ["janitorial", "deep", "carpet", "windows", "floor-care", "move", "post-construction", "supply", "unsure"],
  res: ["standard-home", "deep", "recurring", "move", "unsure"],
};
const STEPS = ["Property", "Details", "Contact"] as const;
const fields = ["name", "phone", "email", "address", "notes"] as const;
type Field = (typeof fields)[number];

function Chip({
  on,
  onClick,
  children,
}: {
  on: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        "rounded-xl border-[1.5px] px-3.5 py-2.5 text-left text-[0.875rem] font-semibold transition-colors duration-200 hover:border-accent",
        on ? "border-accent bg-mint text-ink" : "border-line bg-white text-ink",
      )}
    >
      {children}
    </button>
  );
}

function ChipGroup({
  legend,
  error,
  children,
}: {
  legend: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <fieldset className="mt-5">
      <legend className="mb-2.5 text-[0.875rem] font-semibold">{legend}</legend>
      <div data-invalid={error ? "" : undefined} className="flex flex-wrap gap-2 rounded-[0.875rem]">
        {children}
      </div>
      {error && <p className="field-error mt-2 text-[0.8125rem] font-medium">{error}</p>}
    </fieldset>
  );
}

export function EstimateBuilder({ initialKind }: { initialKind?: Kind }) {
  const [step, setStep] = useState(1);
  const [kind, setKind] = useState<Kind | "">(initialKind ?? "");
  const [propertyType, setPropertyType] = useState(initialKind === "res" ? "home" : "");
  const [size, setSize] = useState("");
  const [frequency, setFrequency] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [values, setValues] = useState<Record<Field, string>>({
    name: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  });
  const [company, setCompany] = useState(""); // honeypot
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formErr, setFormErr] = useState("");
  const [sending, setSending] = useState(false);
  const [sentName, setSentName] = useState<string | null>(null);

  const headingRef = useRef<HTMLParagraphElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step, sentName]);

  const clear = (...keys: string[]) => {
    setErrors((e) => {
      const next = { ...e };
      keys.forEach((k) => delete next[k]);
      return next;
    });
    setFormErr("");
  };

  const chooseKind = (k: Kind) => {
    setKind(k);
    setPropertyType(k === "res" ? "home" : "");
    setServices((s) => s.filter((v) => servicesFor[k].includes(v)));
    clear("kind", "propertyType");
  };

  const toggleService = (v: string) => {
    setServices((s) => (s.includes(v) ? s.filter((x) => x !== v) : [...s, v]));
    clear("services");
  };

  const next = async () => {
    if (step === 1) {
      const e: Record<string, string> = {};
      if (!kind) e.kind = "Choose Commercial or Residential.";
      else if (!propertyType) e.propertyType = "Choose the type of property.";
      if (Object.keys(e).length) {
        setErrors(e);
        return setFormErr("Choose a property to continue.");
      }
      setErrors({});
      setFormErr("");
      return setStep(2);
    }
    if (step === 2) {
      const e: Record<string, string> = {};
      if (!size) e.size = "Choose a size.";
      if (!frequency) e.frequency = "Choose how often.";
      if (!services.length) e.services = "Choose at least one service.";
      if (Object.keys(e).length) {
        setErrors(e);
        return setFormErr(
          `${Object.keys(e).length === 1 ? "1 question needs" : `${Object.keys(e).length} questions need`} an answer before you continue.`,
        );
      }
      setErrors({});
      setFormErr("");
      return setStep(3);
    }

    // Step 3: validate everything with the shared schema, then send.
    const payload = { propertyType, size, frequency, services, ...values, company };
    const parsed = quoteSchema.safeParse(payload);
    if (!parsed.success) {
      const e: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const k = String(issue.path[0]);
        if (!e[k]) e[k] = issue.message;
      }
      setErrors(e);
      const n = Object.keys(e).length;
      return setFormErr(`${n === 1 ? "1 field needs" : `${n} fields need`} attention before we can send this.`);
    }

    setSending(true);
    setFormErr("");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrors(body.fieldErrors ?? {});
        setFormErr(body.message ?? `We could not send your request. Please call ${site.phone}.`);
        return;
      }
      setSentName(values.name.trim().split(/\s+/)[0] ?? "");
      setStep(4);
    } catch {
      setFormErr(`We could not send your request. Please check your connection or call ${site.phone}.`);
    } finally {
      setSending(false);
    }
  };

  const input = (name: Field, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <label className="flex flex-col gap-1.5 text-[0.84375rem] font-semibold">
      {label}
      <input
        name={name}
        value={values[name]}
        onChange={(e) => {
          setValues((v) => ({ ...v, [name]: e.target.value }));
          clear(name);
        }}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `est-${name}-err` : undefined}
        className="rounded-[0.6875rem] border-[1.5px] border-[#c9d3dc] bg-[#f8fafb] px-3.5 py-3 text-[0.9375rem] font-normal text-ink"
        {...props}
      />
      {errors[name] && (
        <span id={`est-${name}-err`} className="field-error text-[0.8125rem] font-medium">
          {errors[name]}
        </span>
      )}
    </label>
  );

  const kindTile = (k: Kind, title: string, sub: string, icon: "building" | "home") => {
    const on = kind === k;
    return (
      <button
        type="button"
        onClick={() => chooseKind(k)}
        aria-pressed={on}
        className={cn(
          "flex flex-col items-start gap-3 rounded-[1.125rem] border-2 p-5 text-left transition-colors duration-200 hover:border-accent",
          on ? "border-accent bg-[#e8f5f3]" : "border-warm-rule bg-white",
        )}
      >
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#d5e2e8] bg-white">
          <Icon name={icon} className="h-[1.375rem] w-[1.375rem] text-accent" />
        </span>
        <span>
          <span className="block font-display text-[1.1875rem] font-bold">{title}</span>
          <span className="mt-0.5 block text-[0.84375rem] text-warm-grey">{sub}</span>
        </span>
      </button>
    );
  };

  const done = step === 4;

  return (
    <div className="min-w-0 flex-[1_1_30rem] overflow-hidden rounded-(--radius-panel) border border-[#dbe5ea] bg-white shadow-[0_40px_80px_-48px_rgb(11_31_51/0.45)]">
      <div className="px-5 pt-6 sm:px-8">
        <ol aria-label="Estimate steps" className="grid grid-cols-3 gap-2.5">
          {STEPS.map((label, i) => {
            const n = i + 1;
            return (
              <li key={label} aria-current={step === n ? "step" : undefined} className="flex flex-col gap-2">
                <span
                  className={cn(
                    "h-1 rounded",
                    step > n ? "bg-accent" : step === n ? "bg-accent-bright" : "bg-[#e1e8ed]",
                  )}
                />
                <span className={cn("text-[0.78125rem] font-semibold", step >= n ? "text-ink" : "text-[#5f7184]")}>
                  {label}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      <form
        noValidate
        aria-labelledby="estimate-form-title"
        onSubmit={(e) => {
          e.preventDefault();
          if (!sending && !done) void next();
        }}
        className="px-5 pb-7 pt-5 sm:px-8 sm:pb-8"
      >
        <h3 id="estimate-form-title" className="font-display text-[1.625rem] font-bold tracking-[-0.02em]">
          {estimate.heading}
        </h3>
        {!done && (
          <p ref={headingRef} tabIndex={-1} className="mt-2 text-[0.9375rem] text-warm-grey outline-none">
            Step {step} of 3 ·{" "}
            {step === 1 ? "What kind of property is it?" : step === 2 ? "Tell us about the space." : "How can we reach you?"}
          </p>
        )}

        {formErr && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#f4c7c3] bg-danger-bg px-3.5 py-3 text-[0.875rem] font-medium text-danger"
          >
            <Icon name="alert" className="mt-px h-[1.125rem] w-[1.125rem] shrink-0" />
            {formErr}
          </div>
        )}

        {step === 1 && (
          <>
            <div
              data-invalid={errors.kind ? "" : undefined}
              className="mt-4 grid gap-3 rounded-[1.125rem] sm:grid-cols-2"
              role="group"
              aria-label="Property"
            >
              {kindTile("com", "Commercial", "Offices, retail, facilities", "building")}
              {kindTile("res", "Residential", "Homes and apartments", "home")}
            </div>
            {kind === "com" && (
              <ChipGroup legend="What type of property?" error={errors.propertyType}>
                {commercialTypes.map((p) => (
                  <Chip
                    key={p.value}
                    on={propertyType === p.value}
                    onClick={() => {
                      setPropertyType(p.value);
                      clear("propertyType");
                    }}
                  >
                    {p.label}
                  </Chip>
                ))}
              </ChipGroup>
            )}
          </>
        )}

        {step === 2 && (
          <>
            <ChipGroup legend="How big is the space?" error={errors.size}>
              {sizeRanges.map((o) => (
                <Chip
                  key={o.value}
                  on={size === o.value}
                  onClick={() => {
                    setSize(o.value);
                    clear("size");
                  }}
                >
                  {o.label}
                </Chip>
              ))}
            </ChipGroup>
            <ChipGroup legend="How often?" error={errors.frequency}>
              {frequencies.map((o) => (
                <Chip
                  key={o.value}
                  on={frequency === o.value}
                  onClick={() => {
                    setFrequency(o.value);
                    clear("frequency");
                  }}
                >
                  {o.label}
                </Chip>
              ))}
            </ChipGroup>
            <ChipGroup legend="Which services? Choose any that apply." error={errors.services}>
              {serviceOptions
                .filter((o) => kind && servicesFor[kind].includes(o.value))
                .map((o) => (
                  <Chip key={o.value} on={services.includes(o.value)} onClick={() => toggleService(o.value)}>
                    {o.label}
                  </Chip>
                ))}
            </ChipGroup>
          </>
        )}

        {step === 3 && (
          <>
            <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
              {input("name", "Full name", { type: "text", autoComplete: "name" })}
              {input("phone", "Phone", { type: "tel", autoComplete: "tel", inputMode: "tel" })}
              {input("email", "Email", { type: "email", autoComplete: "email" })}
              {input("address", "Property address", { type: "text", autoComplete: "street-address" })}
            </div>
            <label className="mt-3.5 flex flex-col gap-1.5 text-[0.84375rem] font-semibold">
              <span>
                Anything we should know <span className="font-normal text-warm-grey">(optional)</span>
              </span>
              <textarea
                name="notes"
                rows={3}
                value={values.notes}
                onChange={(e) => setValues((v) => ({ ...v, notes: e.target.value }))}
                className="resize-y rounded-[0.6875rem] border-[1.5px] border-[#c9d3dc] bg-[#f8fafb] px-3.5 py-3 text-[0.9375rem] font-normal text-ink"
              />
            </label>
            {/* Honeypot: hidden from people and assistive tech. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Company
                <input
                  tabIndex={-1}
                  autoComplete="off"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </label>
            </div>
          </>
        )}

        {done && (
          <div role="status" className="mt-4 rounded-[1.125rem] border border-[#abefc6] bg-success-bg p-6">
            <span className="inline-flex h-[2.875rem] w-[2.875rem] items-center justify-center rounded-full bg-success">
              <Icon name="check" strokeWidth={2.5} className="h-[1.375rem] w-[1.375rem] text-white" />
            </span>
            <p
              ref={headingRef}
              tabIndex={-1}
              className="mt-3.5 font-display text-[1.375rem] font-bold text-[#054f31] outline-none"
            >
              Submitted successfully
            </p>
            <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-[#1d4e3a]">
              Thank you{sentName ? `, ${sentName}` : ""}. Your request for a{" "}
              {kind === "res" ? "residential" : "commercial"} estimate is in. Next comes the{" "}
              {processSteps[1].name}: {processSteps[1].body.charAt(0).toLowerCase() + processSteps[1].body.slice(1)}
            </p>
          </div>
        )}

        {!done && (
          <div className="mt-6 flex items-center gap-2.5">
            {step > 1 && (
              <button
                type="button"
                onClick={() => {
                  setStep((s) => s - 1);
                  setErrors({});
                  setFormErr("");
                }}
                className="rounded-(--radius-control) border-[1.5px] border-[#c9d3dc] bg-white px-5 py-4 text-[0.9375rem] font-semibold text-ink hover:border-accent"
              >
                Back
              </button>
            )}
            <button
              type="submit"
              disabled={sending}
              className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-(--radius-control) bg-accent px-5 py-4 font-semibold text-white transition-colors hover:bg-accent-deep disabled:opacity-60"
            >
              {step < 3 ? "Continue" : sending ? "Sending…" : "Send my request"}
              <Icon name="arrow" className="h-[1.125rem] w-[1.125rem]" />
            </button>
          </div>
        )}
        <p className="mt-3.5 text-center text-[0.8125rem] text-warm-grey">
          {done ? (
            <>
              Questions in the meantime? Call{" "}
              <a href={site.phoneHref} className="font-semibold text-ink">
                {site.phone}
              </a>
              .
            </>
          ) : (
            "A customized, no-obligation service proposal."
          )}
        </p>
      </form>
    </div>
  );
}
