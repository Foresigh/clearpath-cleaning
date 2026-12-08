import { RESUME_MAX_BYTES } from "./applications";

/**
 * Server-side resume checks. The browser-supplied MIME type and extension are
 * never trusted on their own: the file's leading bytes must match the format
 * its extension claims, and only PDF, DOC and DOCX are accepted.
 */

export type ResumeKind = {
  ext: ".pdf" | ".doc" | ".docx";
  mime: string;
};

const PDF: ResumeKind = { ext: ".pdf", mime: "application/pdf" };
const DOC: ResumeKind = { ext: ".doc", mime: "application/msword" };
const DOCX: ResumeKind = {
  ext: ".docx",
  mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

export const RESUME_MIME_TYPES = [PDF.mime, DOC.mime, DOCX.mime];

const startsWith = (buf: Uint8Array, sig: number[]) =>
  buf.length >= sig.length && sig.every((b, i) => buf[i] === b);

function contains(buf: Uint8Array, needle: string): boolean {
  const n = Buffer.from(needle, "latin1");
  return Buffer.from(buf.buffer, buf.byteOffset, buf.byteLength).indexOf(n) !== -1;
}

/** Returns the detected kind, or null if the bytes are not an allowed document. */
export function detectResume(bytes: Uint8Array, filename: string): ResumeKind | null {
  const lower = filename.toLowerCase();

  // %PDF-
  if (lower.endsWith(".pdf") && startsWith(bytes, [0x25, 0x50, 0x44, 0x46, 0x2d])) return PDF;

  // OLE2 compound document (legacy Word .doc)
  if (
    lower.endsWith(".doc") &&
    startsWith(bytes, [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1])
  )
    return DOC;

  // ZIP container holding a Word document part (.docx)
  if (
    lower.endsWith(".docx") &&
    startsWith(bytes, [0x50, 0x4b, 0x03, 0x04]) &&
    contains(bytes, "[Content_Types].xml") &&
    contains(bytes, "word/")
  )
    return DOCX;

  return null;
}

/** Strips paths and unsafe characters; forces the detected extension. */
export function safeResumeFilename(original: string, kind: ResumeKind): string {
  const base = original.split(/[\\/]/).pop() ?? "resume";
  const stem = base
    .replace(/\.[^.]*$/, "")
    .replace(/[^\p{L}\p{N}\s()._-]+/gu, "_")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 120);
  return `${stem || "resume"}${kind.ext}`;
}

export type ResumeCheck =
  | { ok: true; bytes: Buffer; kind: ResumeKind; filename: string }
  | { ok: false; error: string }
  | { ok: "none" };

export async function checkResume(file: FormDataEntryValue | null): Promise<ResumeCheck> {
  if (!file || typeof file === "string" || file.size === 0) return { ok: "none" };
  if (file.size > RESUME_MAX_BYTES)
    return { ok: false, error: "Your resume must be 5 MB or smaller." };

  const bytes = Buffer.from(await file.arrayBuffer());
  if (bytes.byteLength > RESUME_MAX_BYTES)
    return { ok: false, error: "Your resume must be 5 MB or smaller." };

  const kind = detectResume(bytes, file.name);
  if (!kind)
    return {
      ok: false,
      error: "Please upload your resume as a PDF or Word document (.pdf, .doc or .docx).",
    };
  return { ok: true, bytes, kind, filename: safeResumeFilename(file.name, kind) };
}
