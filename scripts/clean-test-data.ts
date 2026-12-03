import { db } from "@/db";
import {
  evenements,
  activites,
  demandesReservations,
  propositions,
  parametresSite,
} from "@/db/schema";
import { eq, ilike, or, sql } from "drizzle-orm";

async function main() {
  console.log("\n🧹  Nettoyage des données de test\n");

  // ── Evénements : "Smoke Test" dans le titre OU slug commençant par "smoke-test"
  const evDeleted = await db
    .delete(evenements)
    .where(
      or(
        ilike(evenements.titreFr, "%smoke test%"),
        ilike(evenements.slug, "smoke-test-%"),
      ),
    )
    .returning({ id: evenements.id, titre: evenements.titreFr });
  console.log(`✓ Événements supprimés : ${evDeleted.length}`);
  evDeleted.forEach((e) => console.log(`    – [${e.id}] ${e.titre}`));

  // ── Activités : sousCategorie = "test" OU titre contenant "test playwright"
  const acDeleted = await db
    .delete(activites)
    .where(
      or(
        eq(activites.sousCategorie, "test"),
        ilike(activites.titreFr, "%test playwright%"),
        eq(activites.titreFr, "test"),
      ),
    )
    .returning({ id: activites.id, titre: activites.titreFr });
  console.log(`\n✓ Activités supprimées : ${acDeleted.length}`);
  acDeleted.forEach((a) => console.log(`    – [${a.id}] ${a.titre}`));

  // ── Demandes de réservation : nom "Test Playwright" OU remarques e2e
  const deDeleted = await db
    .delete(demandesReservations)
    .where(
      or(
        ilike(demandesReservations.nomClient, "%test playwright%"),
        ilike(demandesReservations.remarques, "%smoke test%"),
      ),
    )
    .returning({ id: demandesReservations.id, nom: demandesReservations.nomClient });
  console.log(`\n✓ Demandes supprimées : ${deDeleted.length}`);
  deDeleted.forEach((d) => console.log(`    – [${d.id}] ${d.nom}`));

  // ── Propositions : proposer nom "Test" OU email de test
  const propDeleted = await db
    .delete(propositions)
    .where(
      or(
        ilike(propositions.proposerNom, "%test playwright%"),
        ilike(propositions.proposerEmail, "%@test.dz"),
      ),
    )
    .returning({ id: propositions.id, nom: propositions.proposerNom });
  console.log(`\n✓ Propositions supprimées : ${propDeleted.length}`);
  propDeleted.forEach((p) => console.log(`    – [${p.id}] ${p.nom}`));

  // ── Paramètre accueil : si titre contient "khadidja" ou valeur test, remet le slogan
  const [accueilRow] = await db
    .select()
    .from(parametresSite)
    .where(eq(parametresSite.cle, "accueil"));

  if (accueilRow) {
    const data = accueilRow.valeur as Record<string, string>;
    const titreFr = data.heroTitreFr ?? "";
    const looksLikeTest =
      /khadidja|test|azerty|^.{0,3}$/i.test(titreFr) ||
      !data.heroTitreAr;

    if (looksLikeTest) {
      const fixed = {
        heroTitreFr: "L'Algérie se vit en mouvement",
        heroTitreAr: "الجزائر تنبض بالحركة",
        heroSousTitreFr: "Tourisme sportif · Alger · Oran · Mostaganem",
        heroSousTitreAr: "السياحة الرياضية · الجزائر العاصمة · وهران · مستغانم",
        presentationFr:
          "Athlora est la première plateforme algérienne dédiée au tourisme sportif. Nous rassemblons événements, activités outdoor et hébergements pour vous faire vivre l'Algérie en mouvement.",
        presentationAr:
          "أثلورا هي أول منصة جزائرية مخصصة للسياحة الرياضية. نجمع لكم الفعاليات والأنشطة في الهواء الطلق وأماكن الإقامة لنمنحكم الجزائر بكل حركتها.",
      };
      await db
        .update(parametresSite)
        .set({ valeur: fixed, updatedAt: new Date() })
        .where(eq(parametresSite.cle, "accueil"));
      console.log(`\n✓ Paramètre « accueil » rétabli (titre FR était : "${titreFr}")`);
    } else {
      console.log(`\n– Paramètre « accueil » conservé (titre : "${titreFr}")`);
    }
  }

  // ── Compteurs finaux
  const [evCount] = await db.select({ c: sql<number>`cast(count(*) as int)` }).from(evenements);
  const [acCount] = await db.select({ c: sql<number>`cast(count(*) as int)` }).from(activites);
  const [deCount] = await db.select({ c: sql<number>`cast(count(*) as int)` }).from(demandesReservations);
  const [propCount] = await db.select({ c: sql<number>`cast(count(*) as int)` }).from(propositions);

  console.log("\n📊  État après nettoyage :");
  console.log(`    – Événements   : ${evCount.c}`);
  console.log(`    – Activités    : ${acCount.c}`);
  console.log(`    – Demandes     : ${deCount.c}`);
  console.log(`    – Propositions : ${propCount.c}`);

  console.log("\n✨  Terminé.\n");
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("\n❌ Erreur :", err);
    process.exit(1);
  });
