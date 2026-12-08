import type { PoolClient } from "pg";
import type { ApplicationInput, ApplicationStatus } from "@/lib/applications";
import { query, queryOne, withTransaction } from "@/lib/db";

export type ApplicationRow = {
  id: string;
  job_id: string | null;
  job_title: string | null;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  city: string;
  availability: string[];
  desired_hours: string;
  start_date: string | null;
  has_transportation: boolean;
  authorized_to_work: boolean;
  background_check_ok: boolean;
  years_experience: number;
  experience_summary: string;
  referral_source: string;
  cover_note: string;
  status: ApplicationStatus;
  admin_notes: string;
  created_at: Date;
  updated_at: Date;
  resume_count: number;
};

export type ResumeMeta = {
  id: string;
  filename: string;
  mime_type: string;
  size_bytes: number;
  created_at: Date;
};

export async function insertApplication(
  input: ApplicationInput,
  jobId: string | null,
  resume: { filename: string; mime: string; bytes: Buffer } | null,
): Promise<string> {
  return withTransaction(async (client: PoolClient) => {
    const { rows } = await client.query<{ id: string }>(
      `INSERT INTO applications (job_id, first_name, last_name, email, phone, city, availability,
         desired_hours, start_date, has_transportation, authorized_to_work, background_check_ok,
         years_experience, experience_summary, referral_source, cover_note)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
       RETURNING id`,
      [
        jobId,
        input.firstName,
        input.lastName,
        input.email,
        input.phone,
        input.city,
        input.availability,
        input.desiredHours,
        input.startDate || null,
        input.hasTransportation,
        input.authorizedToWork,
        input.backgroundCheckOk,
        input.yearsExperience,
        input.experienceSummary ?? "",
        input.referralSource ?? "",
        input.coverNote ?? "",
      ],
    );
    const id = rows[0]!.id;
    if (resume) {
      await client.query(
        `INSERT INTO resumes (application_id, filename, mime_type, size_bytes, data)
         VALUES ($1, $2, $3, $4, $5)`,
        [id, resume.filename, resume.mime, resume.bytes.byteLength, resume.bytes],
      );
    }
    return id;
  });
}

export type ApplicationFilters = {
  /** A job uuid, "general" for applications with no job, or undefined for all. */
  job?: string;
  status?: string;
  q?: string;
};

function whereFor(filters: ApplicationFilters): { sql: string; params: unknown[] } {
  const clauses: string[] = [];
  const params: unknown[] = [];
  if (filters.job === "general") {
    clauses.push("a.job_id IS NULL");
  } else if (filters.job) {
    params.push(filters.job);
    clauses.push(`a.job_id = $${params.length}`);
  }
  if (filters.status) {
    params.push(filters.status);
    clauses.push(`a.status = $${params.length}`);
  }
  if (filters.q) {
    params.push(`%${filters.q.replace(/[\\%_]/g, "\\$&")}%`);
    const p = `$${params.length}`;
    clauses.push(
      `(a.first_name || ' ' || a.last_name ILIKE ${p} OR a.email ILIKE ${p} OR a.phone ILIKE ${p})`,
    );
  }
  return { sql: clauses.length ? `WHERE ${clauses.join(" AND ")}` : "", params };
}

const LIST_COLUMNS = `a.*, j.title AS job_title,
  (SELECT COUNT(*)::int FROM resumes r WHERE r.application_id = a.id) AS resume_count`;

export async function listApplications(
  filters: ApplicationFilters,
  page: number,
  pageSize: number,
): Promise<{ rows: ApplicationRow[]; total: number }> {
  const { sql, params } = whereFor(filters);
  const [rows, count] = await Promise.all([
    query<ApplicationRow>(
      `SELECT ${LIST_COLUMNS} FROM applications a LEFT JOIN jobs j ON j.id = a.job_id
       ${sql} ORDER BY a.created_at DESC
       LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
      [...params, pageSize, (page - 1) * pageSize],
    ),
    queryOne<{ total: number }>(
      `SELECT COUNT(*)::int AS total FROM applications a ${sql}`,
      params,
    ),
  ]);
  return { rows, total: count?.total ?? 0 };
}

/** For CSV export. Capped so a runaway export cannot exhaust memory. */
export async function exportApplications(filters: ApplicationFilters): Promise<ApplicationRow[]> {
  const { sql, params } = whereFor(filters);
  return query<ApplicationRow>(
    `SELECT ${LIST_COLUMNS} FROM applications a LEFT JOIN jobs j ON j.id = a.job_id
     ${sql} ORDER BY a.created_at DESC LIMIT 10000`,
    params,
  );
}

export async function getApplication(id: string): Promise<ApplicationRow | null> {
  return queryOne<ApplicationRow>(
    `SELECT ${LIST_COLUMNS} FROM applications a LEFT JOIN jobs j ON j.id = a.job_id
     WHERE a.id = $1`,
    [id],
  );
}

export async function listResumes(applicationId: string): Promise<ResumeMeta[]> {
  return query<ResumeMeta>(
    `SELECT id, filename, mime_type, size_bytes, created_at FROM resumes
     WHERE application_id = $1 ORDER BY created_at`,
    [applicationId],
  );
}

export async function getResume(
  id: string,
): Promise<{ filename: string; mime_type: string; data: Buffer } | null> {
  return queryOne(`SELECT filename, mime_type, data FROM resumes WHERE id = $1`, [id]);
}

export async function updateApplication(
  id: string,
  status: ApplicationStatus,
  adminNotes: string,
): Promise<void> {
  await query(
    `UPDATE applications SET status = $2, admin_notes = $3, updated_at = now() WHERE id = $1`,
    [id, status, adminNotes],
  );
}

export async function deleteApplication(id: string): Promise<void> {
  await query(`DELETE FROM applications WHERE id = $1`, [id]);
}

export async function dashboardCounts(): Promise<{
  open_jobs: number;
  new_applications: number;
  total_applications: number;
  new_estimates: number;
}> {
  const row = await queryOne<{
    open_jobs: number;
    new_applications: number;
    total_applications: number;
    new_estimates: number;
  }>(
    `SELECT
       (SELECT COUNT(*)::int FROM jobs WHERE status = 'open') AS open_jobs,
       (SELECT COUNT(*)::int FROM applications WHERE status = 'new') AS new_applications,
       (SELECT COUNT(*)::int FROM applications) AS total_applications,
       (SELECT COUNT(*)::int FROM estimate_requests WHERE status = 'new') AS new_estimates`,
  );
  return row!;
}
