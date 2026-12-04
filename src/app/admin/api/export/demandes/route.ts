import { requireAdmin } from "@/lib/auth/require-admin";
import { getDemandesForExport } from "@/lib/queries/admin/demandes";
import { csvResponse, toCsv, todayStamp, type CsvColumn } from "@/lib/csv";

type Row = Awaited<ReturnType<typeof getDemandesForExport>>[number];

const COLUMNS: readonly CsvColumn<Row>[] = [
  { header: "id", value: (r) => r.id },
  { header: "created_at", value: (r) => r.createdAt },
  { header: "statut", value: (r) => r.statut },
  { header: "type_cible", value: (r) => r.typeCible },
  { header: "cible_id", value: (r) => r.cibleId },
  { header: "cible_titre", value: (r) => r.cibleTitre },
  { header: "nom_client", value: (r) => r.nomClient },
  { header: "telephone", value: (r) => r.telephone },
  { header: "email", value: (r) => r.email },
  { header: "date_souhaitee", value: (r) => r.dateSouhaitee },
  { header: "date_fin", value: (r) => r.dateFin },
  { header: "nb_personnes", value: (r) => r.nbPersonnes },
  { header: "remarques", value: (r) => r.remarques },
  { header: "note_admin", value: (r) => r.noteAdmin },
  { header: "locale", value: (r) => r.locale },
];

export async function GET(req: Request) {
  await requireAdmin();
  const url = new URL(req.url);
  const statut = url.searchParams.get("statut") ?? undefined;
  const rows = await getDemandesForExport(statut);
  const csv = toCsv(rows, COLUMNS);
  return csvResponse(csv, `demandes-${todayStamp()}.csv`);
}
