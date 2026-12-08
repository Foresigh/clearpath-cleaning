/**
 * Admin session tokens. Web Crypto only, so this file runs in both the edge
 * middleware and Node server code.
 *
 * Token: "v1.<expiry-unix-seconds>.<base64url HMAC-SHA256>"
 * The HMAC key is ADMIN_SESSION_SECRET plus ADMIN_PASSWORD, so rotating either
 * one signs every existing session out.
 */

export const SESSION_COOKIE = "cp_admin_session";
export const SESSION_TTL_SECONDS = 12 * 60 * 60; // 12 hours

const encoder = new TextEncoder();

type AuthConfig = { secret: string; password: string };

/** Null when the admin is not configured (missing password or a short secret). */
export function getAuthConfig(): AuthConfig | null {
  const secret = process.env.ADMIN_SESSION_SECRET ?? "";
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (secret.length < 32 || password.length < 8) return null;
  return { secret, password };
}

function toBase64Url(bytes: ArrayBuffer): string {
  let binary = "";
  for (const b of new Uint8Array(bytes)) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function hmac(config: AuthConfig, data: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(`${config.secret}\u0000${config.password}`),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return toBase64Url(await crypto.subtle.sign("HMAC", key, encoder.encode(data)));
}

/** Compares two strings without short-circuiting on the first difference. */
export function constantTimeEqual(a: string, b: string): boolean {
  const len = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < len; i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

/**
 * Constant-time password check. Both values are hashed first so the comparison
 * runs over equal-length digests regardless of the input length.
 */
export async function passwordMatches(input: string, config: AuthConfig): Promise<boolean> {
  const [a, b] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(input)),
    crypto.subtle.digest("SHA-256", encoder.encode(config.password)),
  ]);
  return constantTimeEqual(toBase64Url(a), toBase64Url(b));
}

export async function createSessionToken(config: AuthConfig, nowMs = Date.now()): Promise<string> {
  const exp = Math.floor(nowMs / 1000) + SESSION_TTL_SECONDS;
  const payload = `v1.${exp}`;
  return `${payload}.${await hmac(config, payload)}`;
}

export async function verifySessionToken(
  token: string | undefined | null,
  config: AuthConfig | null,
  nowMs = Date.now(),
): Promise<boolean> {
  if (!token || !config) return false;
  const parts = token.split(".");
  if (parts.length !== 3 || parts[0] !== "v1") return false;
  const exp = Number(parts[1]);
  if (!Number.isInteger(exp) || exp * 1000 <= nowMs) return false;
  const expected = await hmac(config, `${parts[0]}.${parts[1]}`);
  return constantTimeEqual(parts[2]!, expected);
}
