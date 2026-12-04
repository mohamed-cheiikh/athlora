import { requireAdmin } from "@/lib/auth/require-admin";
import { getMessagesForExport } from "@/lib/queries/admin/messages";
import { csvResponse, toCsv, todayStamp, type CsvColumn } from "@/lib/csv";

type Row = Awaited<ReturnType<typeof getMessagesForExport>>[number];

const COLUMNS: readonly CsvColumn<Row>[] = [
  { header: "id", value: (r) => r.id },
  { header: "created_at", value: (r) => r.createdAt },
  { header: "lu", value: (r) => (r.lu ? "oui" : "non") },
  { header: "sujet", value: (r) => r.sujet },
  { header: "nom", value: (r) => r.nom },
  { header: "email", value: (r) => r.email },
  { header: "telephone", value: (r) => r.telephone },
  { header: "message", value: (r) => r.message },
  { header: "locale", value: (r) => r.locale },
];

export async function GET(req: Request) {
  await requireAdmin();
  const url = new URL(req.url);
  const raw = url.searchParams.get("lu");
  const lu = raw === "true" ? true : raw === "false" ? false : undefined;
  const rows = await getMessagesForExport(lu);
  const csv = toCsv(rows, COLUMNS);
  return csvResponse(csv, `messages-${todayStamp()}.csv`);
}
