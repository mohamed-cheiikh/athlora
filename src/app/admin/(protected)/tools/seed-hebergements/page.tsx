import { requireAdmin } from "@/lib/auth/require-admin";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { hebergements, type HebergementInsert } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";

const ENTRIES: HebergementInsert[] = [
  // ALGER
  {
    slug: "hotel-el-djazair-alger",
    type: "hotel",
    nomFr: "Hôtel El Djazaïr",
    nomAr: "فندق الجزائر",
    descriptionFr:
      "Palace historique au cœur d'Alger, l'ancien Saint-George combine charme colonial et confort moderne. Jardins luxuriants, piscine, restaurants gastronomiques et vue imprenable sur la baie d'Alger.",
    descriptionAr:
      "فندق فاخر تاريخي في قلب الجزائر العاصمة، يجمع بين السحر الكولونيالي والراحة العصرية. حدائق خضراء، مسبح، مطاعم راقية، وإطلالة بديعة على خليج الجزائر.",
    adresse: "24 Avenue Souidani Boudjemâa, El Mouradia, Alger",
    telephone: "+213 23 50 90 00",
    email: "contact@hotel-eldjazair.dz",
    siteWeb: "https://www.hoteleldjazair.dz",
    tarifIndicatif: 18000,
    commodites: ["wifi", "parking", "piscine", "restaurant", "clim", "petit_dejeuner", "spa", "salle_sport"],
    zone: "Alger",
    lieuFr: "El Mouradia",
    lieuAr: "المرادية",
    latitude: 36.7538,
    longitude: 3.0588,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=36.7538,3.0588",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    galerie: [],
    publie: true,
    tags: ["palace", "historique", "vue-mer"],
  },
  {
    slug: "sheraton-club-des-pins-alger",
    type: "hotel",
    nomFr: "Sheraton Club des Pins Resort",
    nomAr: "فندق شيراتون نادي الصنوبر",
    descriptionFr:
      "Resort 5 étoiles en bord de mer à l'ouest d'Alger. Plage privée, trois piscines, centre de conférences, 420 chambres avec vue sur la Méditerranée. Idéal pour les séjours d'affaires et les évènements sportifs.",
    descriptionAr:
      "منتجع خمس نجوم على شاطئ البحر غرب الجزائر العاصمة. شاطئ خاص، ثلاث مسابح، مركز للمؤتمرات، 420 غرفة مع إطلالة على البحر المتوسط. مثالي للإقامات التجارية والفعاليات الرياضية.",
    adresse: "Route des Deux Frères Bouaddou, Staouéli, Alger",
    telephone: "+213 21 37 77 77",
    email: "reservations.alger@sheraton.com",
    siteWeb: "https://www.marriott.com/sheraton-club-des-pins",
    tarifIndicatif: 22000,
    commodites: ["wifi", "parking", "piscine", "restaurant", "clim", "petit_dejeuner", "spa", "salle_sport"],
    zone: "Alger",
    lieuFr: "Staouéli",
    lieuAr: "سطاوالي",
    latitude: 36.7557,
    longitude: 2.8847,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=36.7557,2.8847",
    image: "https://images.unsplash.com/photo-1455587734955-081b22074882?auto=format&fit=crop&w=1200&q=80",
    galerie: [],
    publie: true,
    tags: ["resort", "plage", "5-etoiles"],
  },
  {
    slug: "ibis-alger-aeroport",
    type: "hotel",
    nomFr: "Ibis Alger Aéroport",
    nomAr: "إيبيس مطار الجزائر",
    descriptionFr:
      "Hôtel économique moderne à proximité immédiate de l'aéroport Houari Boumediene. 198 chambres climatisées, restaurant, bar 24h/24, navette aéroport gratuite. Idéal pour les escales et les voyageurs d'affaires.",
    descriptionAr:
      "فندق اقتصادي عصري بالقرب المباشر من مطار هواري بومدين. 198 غرفة مكيفة، مطعم، بار على مدار الساعة، نقل مجاني من وإلى المطار. مثالي للعابرين والمسافرين التجاريين.",
    adresse: "Zone aéroportuaire, Dar El Beïda, Alger",
    telephone: "+213 21 50 71 71",
    email: "h7375@accor.com",
    siteWeb: "https://all.accor.com/hotel/7375",
    tarifIndicatif: 9500,
    commodites: ["wifi", "parking", "restaurant", "clim", "petit_dejeuner"],
    zone: "Alger",
    lieuFr: "Dar El Beïda",
    lieuAr: "الدار البيضاء",
    latitude: 36.7214,
    longitude: 3.2167,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=36.7214,3.2167",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80",
    galerie: [],
    publie: true,
    tags: ["aeroport", "business"],
  },
  {
    slug: "hilton-alger",
    type: "hotel",
    nomFr: "Hilton Alger",
    nomAr: "فندق هيلتون الجزائر",
    descriptionFr:
      "Hôtel 5 étoiles face à la mer, à proximité de la Pêcherie et du centre d'affaires. 410 chambres, 6 restaurants, centre de conférences, salle de fitness et spa. Référence pour les grands évènements à Alger.",
    descriptionAr:
      "فندق خمس نجوم مطل على البحر، بالقرب من حي الصيادين ومركز الأعمال. 410 غرفة، 6 مطاعم، مركز للمؤتمرات، قاعة لياقة بدنية ومنتجع صحي. مرجع للفعاليات الكبرى في الجزائر.",
    adresse: "Pins Maritimes, Mohammadia, Alger",
    telephone: "+213 21 21 96 96",
    email: "alghitw.sales@hilton.com",
    siteWeb: "https://www.hilton.com/alger",
    tarifIndicatif: 20000,
    commodites: ["wifi", "parking", "piscine", "restaurant", "clim", "petit_dejeuner", "spa", "salle_sport"],
    zone: "Alger",
    lieuFr: "Mohammadia",
    lieuAr: "المحمدية",
    latitude: 36.7368,
    longitude: 3.1666,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=36.7368,3.1666",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=80",
    galerie: [],
    publie: true,
    tags: ["5-etoiles", "business", "centre-ville"],
  },
  // ORAN
  {
    slug: "royal-hotel-oran",
    type: "hotel",
    nomFr: "Royal Hôtel Oran MGallery",
    nomAr: "فندق رويال وهران",
    descriptionFr:
      "Hôtel de charme historique au centre d'Oran, inauguré en 1933. Architecture Art Déco restaurée, 136 chambres élégantes, restaurant panoramique et vue sur la Place du 1er Novembre et le Théâtre.",
    descriptionAr:
      "فندق تاريخي ساحر في وسط وهران، افتُتح سنة 1933. هندسة آر ديكو مُرممة، 136 غرفة أنيقة، مطعم بانورامي وإطلالة على ساحة أول نوفمبر والمسرح.",
    adresse: "Boulevard de la Soummam, Oran",
    telephone: "+213 41 29 17 17",
    email: "h7420@accor.com",
    siteWeb: "https://all.accor.com/hotel/royal-oran",
    tarifIndicatif: 15500,
    commodites: ["wifi", "parking", "restaurant", "clim", "petit_dejeuner", "spa"],
    zone: "Oran",
    lieuFr: "Centre-ville",
    lieuAr: "وسط المدينة",
    latitude: 35.6976,
    longitude: -0.6337,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=35.6976,-0.6337",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80",
    galerie: [],
    publie: true,
    tags: ["patrimoine", "art-deco", "centre-ville"],
  },
  {
    slug: "ibis-oran-les-falaises",
    type: "hotel",
    nomFr: "Ibis Oran Les Falaises",
    nomAr: "إيبيس وهران الفالاز",
    descriptionFr:
      "Hôtel moderne sur les hauteurs d'Oran, avec vue mer. 203 chambres climatisées, bar 24h/24, restaurant, piscine extérieure et parking gratuit. Accès rapide à l'autoroute et au stade Miloud Hadefi.",
    descriptionAr:
      "فندق عصري على مرتفعات وهران، مع إطلالة على البحر. 203 غرفة مكيفة، بار على مدار الساعة، مطعم، مسبح خارجي وموقف مجاني. وصول سريع للطريق السيار وملعب ميلود هادفي.",
    adresse: "Route des Falaises, Oran",
    telephone: "+213 41 57 68 00",
    email: "h3155@accor.com",
    siteWeb: "https://all.accor.com/hotel/3155",
    tarifIndicatif: 9800,
    commodites: ["wifi", "parking", "piscine", "restaurant", "clim", "petit_dejeuner"],
    zone: "Oran",
    lieuFr: "Les Falaises",
    lieuAr: "الفالاز",
    latitude: 35.7098,
    longitude: -0.6421,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=35.7098,-0.6421",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80",
    galerie: [],
    publie: true,
    tags: ["business", "vue-mer"],
  },
  {
    slug: "hotel-liberte-oran",
    type: "hotel",
    nomFr: "Hôtel Liberté",
    nomAr: "فندق الحرية",
    descriptionFr:
      "Hôtel 4 étoiles dans le quartier résidentiel de Haï El Bahia. 82 chambres confortables, restaurant marocain et français, salle de conférences. Bon rapport qualité/prix pour un séjour affaires ou loisirs.",
    descriptionAr:
      "فندق أربع نجوم في حي حي البهية السكني. 82 غرفة مريحة، مطعم مغربي وفرنسي، قاعة للمؤتمرات. جودة/سعر جيدة للإقامات التجارية والترفيهية.",
    adresse: "Rue Larbi Ben M'Hidi, Oran",
    telephone: "+213 41 40 31 63",
    email: "contact@hotelliberte-oran.dz",
    siteWeb: null,
    tarifIndicatif: 7500,
    commodites: ["wifi", "parking", "restaurant", "clim", "petit_dejeuner"],
    zone: "Oran",
    lieuFr: "Haï El Bahia",
    lieuAr: "حي البهية",
    latitude: 35.6997,
    longitude: -0.6314,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=35.6997,-0.6314",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
    galerie: [],
    publie: true,
    tags: ["centre-ville", "confort"],
  },
  {
    slug: "az-hotel-oran",
    type: "hotel",
    nomFr: "AZ Hôtel Oran",
    nomAr: "فندق AZ وهران",
    descriptionFr:
      "Hôtel 4 étoiles urbain à proximité du front de mer. 86 chambres contemporaines, restaurant panoramique au 10e étage, spa, salle de fitness. Service soigné et design moderne.",
    descriptionAr:
      "فندق أربع نجوم حضري بالقرب من الواجهة البحرية. 86 غرفة عصرية، مطعم بانورامي في الطابق 10، منتجع صحي، قاعة لياقة بدنية. خدمة متميزة وتصميم حديث.",
    adresse: "Boulevard Mohamed Khemisti, Oran",
    telephone: "+213 41 23 45 67",
    email: "oran@azhotels.dz",
    siteWeb: "https://www.azhotels.dz/oran",
    tarifIndicatif: 11500,
    commodites: ["wifi", "parking", "restaurant", "clim", "petit_dejeuner", "spa", "salle_sport"],
    zone: "Oran",
    lieuFr: "Front de Mer",
    lieuAr: "الواجهة البحرية",
    latitude: 35.7065,
    longitude: -0.6498,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=35.7065,-0.6498",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
    galerie: [],
    publie: true,
    tags: ["design", "vue-mer", "4-etoiles"],
  },
  // MOSTAGANEM
  {
    slug: "hotel-es-salam-mostaganem",
    type: "hotel",
    nomFr: "Hôtel Es-Salam",
    nomAr: "فندق السلام",
    descriptionFr:
      "Hôtel 3 étoiles au cœur de Mostaganem, à quelques pas du Théâtre régional. 64 chambres rénovées, restaurant de cuisine algérienne et méditerranéenne, terrasse ombragée. Accueil familial et ambiance chaleureuse.",
    descriptionAr:
      "فندق ثلاث نجوم في قلب مستغانم، على بعد خطوات من المسرح الجهوي. 64 غرفة مُجددة، مطعم للمأكولات الجزائرية والمتوسطية، شرفة مظللة. استقبال عائلي وأجواء دافئة.",
    adresse: "Rue Mostefa Ben Brahim, Mostaganem",
    telephone: "+213 45 21 30 40",
    email: "contact@hotel-essalam.dz",
    siteWeb: null,
    tarifIndicatif: 5500,
    commodites: ["wifi", "parking", "restaurant", "clim", "petit_dejeuner"],
    zone: "Mostaganem",
    lieuFr: "Centre-ville",
    lieuAr: "وسط المدينة",
    latitude: 35.9315,
    longitude: 0.0892,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=35.9315,0.0892",
    image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80",
    galerie: [],
    publie: true,
    tags: ["centre-ville", "familial"],
  },
  {
    slug: "hotel-mazagran-mostaganem",
    type: "hotel",
    nomFr: "Hôtel Mazagran Beach",
    nomAr: "فندق مزغران",
    descriptionFr:
      "Hôtel balnéaire à Mazagran, plage de sable fin, vue sur la Méditerranée. 48 bungalows et chambres, piscine, restaurant de poissons grillés et fruits de mer. Idéal pour familles et séjours sportifs nautiques.",
    descriptionAr:
      "فندق شاطئي في مزغران، شاطئ رملي ناعم، إطلالة على البحر المتوسط. 48 كوخًا وغرفة، مسبح، مطعم للأسماك المشوية والمأكولات البحرية. مثالي للعائلات والإقامات الرياضية البحرية.",
    adresse: "Plage de Mazagran, Mostaganem",
    telephone: "+213 45 26 10 20",
    email: "contact@hotel-mazagran.dz",
    siteWeb: null,
    tarifIndicatif: 7800,
    commodites: ["wifi", "parking", "piscine", "restaurant", "clim", "petit_dejeuner"],
    zone: "Mostaganem",
    lieuFr: "Mazagran",
    lieuAr: "مزغران",
    latitude: 35.9009,
    longitude: 0.0583,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=35.9009,0.0583",
    image: "https://images.unsplash.com/photo-1587874522487-fcc1a51c13aa?auto=format&fit=crop&w=1200&q=80",
    galerie: [],
    publie: true,
    tags: ["plage", "famille"],
  },
  {
    slug: "motel-sidi-lakhdar-mostaganem",
    type: "motel",
    nomFr: "Motel Sidi Lakhdar",
    nomAr: "موتيل سيدي لخضر",
    descriptionFr:
      "Motel balnéaire à Sidi Lakhdar, 30 km à l'est de Mostaganem. Bungalows en bord de plage, cadre naturel préservé, restaurant de cuisine locale. Base idéale pour les randonnées côtières et les sports nautiques.",
    descriptionAr:
      "موتيل شاطئي في سيدي لخضر، 30 كم شرق مستغانم. أكواخ على ضفاف الشاطئ، إطار طبيعي محفوظ، مطعم للمأكولات المحلية. قاعدة مثالية للرحلات الساحلية والرياضات البحرية.",
    adresse: "Plage de Sidi Lakhdar, Mostaganem",
    telephone: "+213 45 33 22 11",
    email: null,
    siteWeb: null,
    tarifIndicatif: 4200,
    commodites: ["parking", "restaurant", "petit_dejeuner"],
    zone: "Mostaganem",
    lieuFr: "Sidi Lakhdar",
    lieuAr: "سيدي لخضر",
    latitude: 36.0164,
    longitude: 0.3708,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=36.0164,0.3708",
    image: "https://images.unsplash.com/photo-1560200353-ce0a76b1d438?auto=format&fit=crop&w=1200&q=80",
    galerie: [],
    publie: true,
    tags: ["plage", "nature"],
  },
  {
    slug: "auberge-les-pins-mostaganem",
    type: "auberge",
    nomFr: "Auberge Les Pins",
    nomAr: "نزل الصنوبر",
    descriptionFr:
      "Auberge écologique sous les pins de la forêt de Mostaganem. 22 chambres simples et chaleureuses, restaurant bio, randonnées guidées dans la forêt et vers les plages. Formule idéale pour sportifs et amoureux de la nature.",
    descriptionAr:
      "نزل بيئي تحت أشجار الصنوبر في غابة مستغانم. 22 غرفة بسيطة ودافئة، مطعم عضوي، رحلات مع مرشدين في الغابة ونحو الشواطئ. صيغة مثالية للرياضيين ومحبي الطبيعة.",
    adresse: "Forêt de Mostaganem, Route de Hadjadj",
    telephone: "+213 45 44 55 66",
    email: "contact@aubergelespins.dz",
    siteWeb: null,
    tarifIndicatif: 3800,
    commodites: ["parking", "restaurant", "petit_dejeuner"],
    zone: "Mostaganem",
    lieuFr: "Hadjadj",
    lieuAr: "حجاج",
    latitude: 35.8889,
    longitude: 0.2105,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=35.8889,0.2105",
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80",
    galerie: [],
    publie: true,
    tags: ["nature", "ecologique", "randonnee"],
  },
];

export const dynamic = "force-dynamic";

async function authorize(searchParams: Promise<{ token?: string }>) {
  const { token } = await searchParams;
  const expected = process.env.SEED_TOKEN;
  if (expected && token && token === expected) return;
  await requireAdmin();
}

export default async function SeedHebergementsPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  try {
    await authorize(searchParams);
  } catch {
    notFound();
  }

  const results: { slug: string; status: "added" | "skipped"; nom: string }[] = [];
  for (const entry of ENTRIES) {
    const existing = await db
      .select({ id: hebergements.id })
      .from(hebergements)
      .where(eq(hebergements.slug, entry.slug));
    if (existing.length > 0) {
      results.push({ slug: entry.slug, status: "skipped", nom: entry.nomFr ?? "" });
      continue;
    }
    await db.insert(hebergements).values(entry);
    results.push({ slug: entry.slug, status: "added", nom: entry.nomFr ?? "" });
  }

  revalidatePath("/", "layout");

  const added = results.filter((r) => r.status === "added").length;
  const skipped = results.filter((r) => r.status === "skipped").length;

  return (
    <div className="p-6 md:p-8 max-w-3xl">
      <h1 className="text-2xl font-extrabold text-[#0A1B3A] mb-4">Seed hébergements réels</h1>
      <p className="mb-6 text-sm text-slate-600">
        {added} ajoutés · {skipped} déjà présents (ignorés).
      </p>
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-xs font-extrabold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="text-start px-4 py-2">Statut</th>
              <th className="text-start px-4 py-2">Nom</th>
              <th className="text-start px-4 py-2">Slug</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr key={r.slug} className="border-t border-slate-100">
                <td className="px-4 py-2">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                      r.status === "added" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {r.status === "added" ? "ajouté" : "ignoré"}
                  </span>
                </td>
                <td className="px-4 py-2 font-medium text-slate-800">{r.nom}</td>
                <td className="px-4 py-2 text-slate-500 font-mono text-xs">{r.slug}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-6 text-xs text-slate-500">
        Visite <code>/hebergements</code> pour vérifier le résultat côté public. Cette page sera supprimée après usage.
      </p>
    </div>
  );
}
