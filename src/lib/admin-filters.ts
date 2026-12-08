import { applicationStatuses } from "./applications";
import type { ApplicationFilters } from "./data/applications";
import { isUuid } from "./db";

type Params = Record<string, string | string[] | undefined> | URLSearchParams;

function get(params: Params, key: string): string | undefined {
  const v = params instanceof URLSearchParams ? params.get(key) : params[key];
  const s = Array.isArray(v) ? v[0] : v;
  return s?.trim() || undefined;
}

/** Validates the applications list/export filters from the query string. */
export function applicationFiltersFrom(params: Params): ApplicationFilters & { page: number } {
  const job = get(params, "job");
  const status = get(params, "status");
  const q = get(params, "q")?.slice(0, 100);
  const page = Math.max(1, Math.min(10_000, Number.parseInt(get(params, "page") ?? "1", 10) || 1));
  return {
    job: job === "general" || isUuid(job) ? job : undefined,
    status: applicationStatuses.some((s) => s.value === status) ? status : undefined,
    q,
    page,
  };
}
