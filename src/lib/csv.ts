import "server-only";

export type CsvColumn<T> = {
  header: string;
  value: (row: T) => string | number | boolean | Date | null | undefined;
};

const BOM = "﻿";
const SEP = ";";

function escapeCell(raw: string | number | boolean | Date | null | undefined): string {
  if (raw === null || raw === undefined) return "";
  let s: string;
  if (raw instanceof Date) s = raw.toISOString();
  else s = String(raw);
  if (s.includes(SEP) || s.includes("\"") || s.includes("\n") || s.includes("\r")) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function toCsv<T>(rows: readonly T[], columns: readonly CsvColumn<T>[]): string {
  const header = columns.map((c) => escapeCell(c.header)).join(SEP);
  const body = rows.map((row) => columns.map((c) => escapeCell(c.value(row))).join(SEP)).join("\n");
  return BOM + header + "\n" + body + (body ? "\n" : "");
}

export function csvResponse(csv: string, filename: string): Response {
  return new Response(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}

export function todayStamp(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
