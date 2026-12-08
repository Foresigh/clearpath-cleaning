import { query, queryOne } from "@/lib/db";
import { type Job, type JobFormInput, type JobStatus, slugify } from "@/lib/jobs";

/** Job queries. Parameterized only. */

const COLUMNS = `id, slug, title, location, employment_type, schedule, pay_range, summary,
  description, responsibilities, requirements, status, created_at, updated_at, published_at`;

export async function listOpenJobs(): Promise<Job[]> {
  return query<Job>(
    `SELECT ${COLUMNS} FROM jobs WHERE status = 'open'
     ORDER BY published_at DESC NULLS LAST, created_at DESC`,
  );
}

export async function getOpenJobBySlug(slug: string): Promise<Job | null> {
  return queryOne<Job>(`SELECT ${COLUMNS} FROM jobs WHERE slug = $1 AND status = 'open'`, [slug]);
}

export async function getOpenJobById(id: string): Promise<Job | null> {
  return queryOne<Job>(`SELECT ${COLUMNS} FROM jobs WHERE id = $1 AND status = 'open'`, [id]);
}

export type JobWithCounts = Job & { application_count: number; new_count: number };

export async function listAllJobs(): Promise<JobWithCounts[]> {
  return query<JobWithCounts>(
    `SELECT ${COLUMNS.split(",")
      .map((c) => `j.${c.trim()}`)
      .join(", ")},
       COUNT(a.id)::int AS application_count,
       COUNT(a.id) FILTER (WHERE a.status = 'new')::int AS new_count
     FROM jobs j
     LEFT JOIN applications a ON a.job_id = j.id
     GROUP BY j.id
     ORDER BY CASE j.status WHEN 'open' THEN 0 WHEN 'draft' THEN 1 ELSE 2 END, j.created_at DESC`,
  );
}

export async function getJob(id: string): Promise<Job | null> {
  return queryOne<Job>(`SELECT ${COLUMNS} FROM jobs WHERE id = $1`, [id]);
}

export async function listJobOptions(): Promise<{ id: string; title: string; status: JobStatus }[]> {
  return query(`SELECT id, title, status FROM jobs ORDER BY title`);
}

/** Finds a slug not yet used: "cleaner", "cleaner-2", "cleaner-3", … */
async function uniqueSlug(title: string): Promise<string> {
  const base = slugify(title);
  const rows = await query<{ slug: string }>(
    `SELECT slug FROM jobs WHERE slug = $1 OR slug LIKE $2`,
    [base, `${base.replace(/[\\%_]/g, "\\$&")}-%`],
  );
  const taken = new Set(rows.map((r) => r.slug));
  if (!taken.has(base)) return base;
  for (let n = 2; ; n++) {
    const candidate = `${base}-${n}`;
    if (!taken.has(candidate)) return candidate;
  }
}

export async function createJob(input: JobFormInput): Promise<Job> {
  // Retry once on a unique-violation race between two simultaneous creates.
  for (let attempt = 0; ; attempt++) {
    const slug = await uniqueSlug(input.title);
    try {
      const row = await queryOne<Job>(
        `INSERT INTO jobs (slug, title, location, employment_type, schedule, pay_range, summary,
           description, responsibilities, requirements, status, published_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11,
           CASE WHEN $11 = 'open' THEN now() END)
         RETURNING ${COLUMNS}`,
        [
          slug,
          input.title,
          input.location,
          input.employmentType,
          input.schedule,
          input.payRange || null,
          input.summary,
          input.description,
          input.responsibilities,
          input.requirements,
          input.status,
        ],
      );
      return row!;
    } catch (err) {
      if (attempt < 2 && (err as { code?: string }).code === "23505") continue;
      throw err;
    }
  }
}

/** Slugs stay stable on edit so shared links keep working. */
export async function updateJob(id: string, input: JobFormInput): Promise<Job | null> {
  return queryOne<Job>(
    `UPDATE jobs SET title = $2, location = $3, employment_type = $4, schedule = $5,
       pay_range = $6, summary = $7, description = $8, responsibilities = $9,
       requirements = $10, status = $11,
       published_at = CASE WHEN $11 = 'open' THEN COALESCE(published_at, now()) ELSE published_at END,
       updated_at = now()
     WHERE id = $1
     RETURNING ${COLUMNS}`,
    [
      id,
      input.title,
      input.location,
      input.employmentType,
      input.schedule,
      input.payRange || null,
      input.summary,
      input.description,
      input.responsibilities,
      input.requirements,
      input.status,
    ],
  );
}

export async function setJobStatus(id: string, status: JobStatus): Promise<void> {
  await query(
    `UPDATE jobs SET status = $2,
       published_at = CASE WHEN $2 = 'open' THEN COALESCE(published_at, now()) ELSE published_at END,
       updated_at = now()
     WHERE id = $1`,
    [id, status],
  );
}

/** Applications for a deleted job are kept and become general applications. */
export async function deleteJob(id: string): Promise<void> {
  await query(`DELETE FROM jobs WHERE id = $1`, [id]);
}
