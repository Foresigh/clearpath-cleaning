/** Tiny class-name joiner. No runtime dependency, no bundle cost. */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
