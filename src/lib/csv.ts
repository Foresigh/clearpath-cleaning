/**
 * CSV helpers. Every cell is quoted, and any value a spreadsheet would treat as
 * a formula (leading = + - @, tab or carriage return) is prefixed with a single
 * quote so applicant-supplied text cannot execute in Excel or Sheets.
 */
export function csvCell(value: unknown): string {
  let s =
    value === null || value === undefined
      ? ""
      : value instanceof Date
        ? value.toISOString()
        : Array.isArray(value)
          ? value.join("; ")
          : String(value);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

export function csvRow(values: unknown[]): string {
  return values.map(csvCell).join(",");
}
