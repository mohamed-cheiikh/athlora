import { requireAdmin } from "@/lib/auth/require-admin";
import { getPropositionsForExport } from "@/lib/queries/admin/propositions";
import { csvResponse, toCsv, todayStamp, type CsvColumn } from "@/lib/csv";

type Row = Awaited<ReturnType<typeof getPropositionsForExport>>[number];
type Statut = "en_attente" | "approuve" | "refuse";

function pickString(data: Record<string, unknown>, key: string): string {
  const v = data[key];
  return typeof v === "string" ? v : v === undefined || v === null ? "" : String(v);
}

const COLUMNS: readonly CsvColumn<Row>[] = [
  { header: "id", value: (r) => r.id },
  { header: "created_at", value: (r) => r.createdAt },
  { header: "statut", value: (r) => r.statut },
  { header: "type", value: (r) => r.type },
  { header: "proposer_nom", value: (r) => r.proposerNom },
  { header: "proposer_email", value: (r) => r.proposerEmail },
  { header: "proposer_tel", value: (r) => r.proposerTel },
  { header: "data_titre", value: (r) => pickString(r.data, "titre") },
  { header: "data_ville", value: (r) => pickString(r.data, "ville") },
  { header: "data_description", value: (r) => pickString(r.data, "description") },
  { header: "data_telephone", value: (r) => pickString(r.data, "telephone") },
  { header: "data_prix", value: (r) => pickString(r.data, "prix") },
  { header: "motif_refus", value: (r) => r.motifRefus },
  { header: "reviewed_at", value: (r) => r.reviewedAt },
  { header: "locale", value: (r) => r.locale },
  { header: "data_json", value: (r) => JSON.stringify(r.data) },
];

export async function GET(req: Request) {
  await requireAdmin();
  const url = new URL(req.url);
  const raw = url.searchParams.get("statut");
  const statut: Statut | undefined =
    raw === "en_attente" || raw === "approuve" || raw === "refuse" ? raw : undefined;
  const rows = await getPropositionsForExport(statut);
  const csv = toCsv(rows, COLUMNS);
  return csvResponse(csv, `propositions-${todayStamp()}.csv`);
}
