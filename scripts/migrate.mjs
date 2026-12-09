#!/usr/bin/env node
/**
 * Applies db/schema.sql to DATABASE_URL. Idempotent (CREATE … IF NOT EXISTS),
 * so it runs on every Railway deploy before `next start` — see railway.json.
 * With --optional (as on deploy) a missing DATABASE_URL skips instead of failing.
 *
 *   npm run db:migrate
 *   node scripts/migrate.mjs            # same thing, without npm
 */
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

/** Keep in sync with sslFor() in src/lib/db.ts. */
function sslFor(connectionString) {
  const override = (process.env.DATABASE_SSL || "").toLowerCase();
  if (override === "disable" || override === "false") return false;
  if (override === "require" || override === "true") return { rejectUnauthorized: false };
  let host = "";
  try {
    host = new URL(connectionString).hostname.toLowerCase();
  } catch {
    return false;
  }
  const local =
    host === "" ||
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "::1" ||
    host === "[::1]" ||
    host.endsWith(".railway.internal");
  return local ? false : { rejectUnauthorized: false };
}

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// Load .env.local / .env for local runs (Railway injects real env vars).
for (const file of [".env.local", ".env"]) {
  try {
    process.loadEnvFile?.(join(root, file));
  } catch {
    /* file absent — fine */
  }
}

const url = process.env.DATABASE_URL;
if (!url) {
  // On deploy (`--optional`) a missing database must not stop the site from
  // starting: the marketing pages work without one, and the forms and /admin
  // answer "unavailable" until DATABASE_URL is set. Run by hand, it is an error.
  if (process.argv.includes("--optional")) {
    console.warn("[migrate] DATABASE_URL is not set. Skipping migration; starting without a database.");
    process.exit(0);
  }
  console.error("[migrate] DATABASE_URL is not set. Nothing to migrate.");
  process.exit(1);
}

const sql = await readFile(join(root, "db", "schema.sql"), "utf8");
const client = new pg.Client({ connectionString: url, ssl: sslFor(url) });

try {
  await client.connect();
  // Serialise concurrent deploys/replicas on an arbitrary fixed lock key.
  await client.query("SELECT pg_advisory_lock(727274)");
  await client.query("BEGIN");
  await client.query(sql);
  await client.query("COMMIT");
  console.log("[migrate] schema is up to date.");
} catch (err) {
  await client.query("ROLLBACK").catch(() => {});
  console.error("[migrate] failed:", err instanceof Error ? err.message : err);
  process.exitCode = 1;
} finally {
  await client.query("SELECT pg_advisory_unlock(727274)").catch(() => {});
  await client.end().catch(() => {});
}
