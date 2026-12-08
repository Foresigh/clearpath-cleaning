import { NextResponse } from "next/server";
import { isAdminSession } from "@/lib/admin-session";
import { getResume } from "@/lib/data/applications";
import { isUuid } from "@/lib/db";
import { RESUME_MIME_TYPES } from "@/lib/resume";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/admin/resumes/:id — always downloaded as an attachment, never rendered inline. */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdminSession())) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  const { id } = await params;
  if (!isUuid(id)) return NextResponse.json({ message: "Not found." }, { status: 404 });

  const resume = await getResume(id);
  if (!resume) return NextResponse.json({ message: "Not found." }, { status: 404 });

  const contentType = RESUME_MIME_TYPES.includes(resume.mime_type)
    ? resume.mime_type
    : "application/octet-stream";
  const ascii = resume.filename.replace(/[^\x20-\x7e]/g, "_").replace(/["\\]/g, "_");

  return new Response(new Uint8Array(resume.data), {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Content-Length": String(resume.data.byteLength),
      "Content-Disposition": `attachment; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(resume.filename)}`,
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
