import { Pool, type PoolClient, type QueryResultRow, types } from "pg";

/**
 * Postgres access. One pooled client per server process, kept on globalThis so
 * Next's dev hot-reload does not open a fresh pool on every edit.
 *
 * Nothing here connects at import time: the pool is created on first query, so
 * `next build` never needs a database.
 */

// DATE columns (e.g. applications.start_date) stay "YYYY-MM-DD" strings rather
// than becoming JS Dates at local midnight, which shifts them across timezones.
types.setTypeParser(1082, (value: string) => value);

declare global {
  // eslint-disable-next-line no-var
  var __clearPathPgPool: Pool | undefined;
}

export class DatabaseNotConfiguredError extends Error {
  constructor() {
    super("DATABASE_URL is not set.");
    this.name = "DatabaseNotConfiguredError";
  }
}

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

/**
 * Railway's private network (*.railway.internal) and local databases need no
 * TLS. Railway's public TCP proxy requires it, with a certificate Node does not
 * trust by default. DATABASE_SSL=disable|require overrides the guess.
 * Keep in sync with scripts/db-ssl.mjs (used by the migration script).
 */
export function sslFor(connectionString: string): false | { rejectUnauthorized: false } {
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

export function getPool(): Pool {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new DatabaseNotConfiguredError();

  if (!globalThis.__clearPathPgPool) {
    const pool = new Pool({
      connectionString,
      ssl: sslFor(connectionString),
      max: Number(process.env.DATABASE_POOL_MAX || 10),
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
    });
    // An idle client erroring (e.g. the DB restarting) must not crash the process.
    pool.on("error", (err) => console.error("[db] idle client error:", err.message));
    globalThis.__clearPathPgPool = pool;
  }
  return globalThis.__clearPathPgPool;
}

/** Parameterized query. Never interpolate values into `text`. */
export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  const result = await getPool().query<T>(text, params);
  return result.rows;
}

export async function queryOne<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params: unknown[] = [],
): Promise<T | null> {
  const rows = await query<T>(text, params);
  return rows[0] ?? null;
}

/** Runs `fn` inside BEGIN/COMMIT, rolling back on any thrown error. */
export async function withTransaction<T>(fn: (client: PoolClient) => Promise<T>): Promise<T> {
  const client = await getPool().connect();
  try {
    await client.query("BEGIN");
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (err) {
    await client.query("ROLLBACK").catch(() => {});
    throw err;
  } finally {
    client.release();
  }
}

/** True for a well-formed UUID — check before using a URL param in a uuid column. */
export function isUuid(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)
  );
}
