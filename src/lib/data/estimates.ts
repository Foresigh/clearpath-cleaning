import { query, queryOne } from "@/lib/db";
import type { QuoteInput } from "@/lib/quote";

export const estimateStatuses = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "closed", label: "Closed" },
] as const;

export type EstimateStatus = (typeof estimateStatuses)[number]["value"];

export type EstimateRow = {
  id: string;
  property_type: string;
  size: string;
  frequency: string;
  services: string[];
  name: string;
  email: string;
  phone: string;
  address: string;
  notes: string;
  status: EstimateStatus;
  admin_notes: string;
  created_at: Date;
  updated_at: Date;
};

export async function insertEstimate(data: QuoteInput): Promise<string> {
  const row = await queryOne<{ id: string }>(
    `INSERT INTO estimate_requests (property_type, size, frequency, services, name, email, phone,
       address, notes)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     RETURNING id`,
    [
      data.propertyType,
      data.size,
      data.frequency,
      [...new Set(data.services)],
      data.name,
      data.email,
      data.phone,
      data.address,
      data.notes ?? "",
    ],
  );
  return row!.id;
}

export async function listEstimates(
  status: string | undefined,
  page: number,
  pageSize: number,
): Promise<{ rows: EstimateRow[]; total: number }> {
  const params: unknown[] = [];
  let where = "";
  if (status) {
    params.push(status);
    where = "WHERE status = $1";
  }
  const [rows, count] = await Promise.all([
    query<EstimateRow>(
      `SELECT * FROM estimate_requests ${where} ORDER BY created_at DESC
       LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
      [...params, pageSize, (page - 1) * pageSize],
    ),
    queryOne<{ total: number }>(
      `SELECT COUNT(*)::int AS total FROM estimate_requests ${where}`,
      params,
    ),
  ]);
  return { rows, total: count?.total ?? 0 };
}

export async function updateEstimate(
  id: string,
  status: EstimateStatus,
  adminNotes: string,
): Promise<void> {
  await query(
    `UPDATE estimate_requests SET status = $2, admin_notes = $3, updated_at = now() WHERE id = $1`,
    [id, status, adminNotes],
  );
}
