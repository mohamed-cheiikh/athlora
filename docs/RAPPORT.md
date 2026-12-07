# Athlora — Rapport d'avancement

**Projet :** Plateforme trilingue FR/AR/EN — Tourisme sportif Algérie (Alger · Oran · Mostaganem)
**Stack :** Next.js 16.4.6 · Neon Postgres · Drizzle ORM · next-intl v4 · Tailwind v4 · Framer Motion · Vercel AI Gateway
**Dernière mise à jour :** 06/12/2026 (prod en live avec données réelles + Phase 19)

---

## Statut global

| Phase | Nom | Statut | % |
|-------|-----|--------|---|
| **0** | Préparation | ✅ Complété | 100% |
| **1** | Fondations (Next.js + FR/AR + Header/Footer) | ✅ Complété | 100% |
| **2** | Base de données (schéma + migration + seed + requêtes) | ✅ Complété | 100% |
| **3** | Pages publiques (toutes les pages + composants) | ✅ Complété | 100% |
| **4** | Formulaires (4 formulaires → DB + anti-spam) | ✅ Complété | 100% |
| **5a** | Admin — Auth + Dashboard + CRUD Événements | ✅ Complété | 100% |
| **5b** | Admin — CRUD Activités/Hébergements + Demandes + Paramètres | ✅ Complété | 100% |
| **6** | QA — Sécurité + RTL + SEO + Tests | ✅ Complété | 100% |
| **7** | Production push + HANDOVER (GitHub, deploy-prod, Neon prod) | ✅ Complété | 100% |
| **8** | Polish & stabilité technique (Blob, PostCSS, animations) | ✅ Complété | 100% |
| **9** | Rebrand Athletic Velocity (v2 Pro, logo, FigCraft) | ✅ Complété | 100% |
| **10** | Propositions publiques + locale EN + AI Gateway | ✅ Complété | 100% |
| **11** | Admin Pro Refactor (dashboard + settings + polish) | ✅ Complété | 100% |
| **12** | Recherche texte sur les 3 catalogues (`?q=…` + ILIKE) | ✅ Complété | 100% |
| **13** | Export CSV admin (demandes · propositions · messages) | ✅ Complété | 100% |
| **14** | Notifications dashboard (badges sidebar + bannière action requise) | ✅ Complété | 100% |
| **15** | Galerie photos (max 4 par fiche + lightbox) | ✅ Complété | 100% |
| **16** | Sécurité hardening (SESSION_SECRET, URL whitelist, MIME, safeHttpUrl) | ✅ Complété | 100% |
| **17** | Places disponibles (migration BDD, badges 3 états, widget admin) | ✅ Complété | 100% |
| **18** | Refonte UI admin — 6 listes (statuts + CRUD) | ✅ Complété | 100% |
| **19** | Partage social + Carte Leaflet 3 villes + Tags + README pro | ✅ Complété | 100% |
| **Livraison** | Guide admin + Mémo technique + Guide client AR (PDF) | ✅ Complété | 100% |
| **Prod** | Déploiement + seed + admin + auto-deploy GitHub | ✅ Live | 100% |

---

## Phase 2 — Base de données ✅

- **Schéma Drizzle** : 10 tables + 8 enums (voir `src/db/schema.ts`)
- **Migration** : `drizzle/0000_wild_inhumans.sql` appliquée sur Neon dev branch ✅
- **Seed** : 6 événements + 8 activités + 6 hébergements + associations + paramètres + 5 demandes + 3 messages
- **Layer requêtes public** : evenements, activites, hebergements, parametres, zones
- **Layer requêtes admin** : dashboard, evenements, activites, hebergements, demandes, messages
- Build sans erreurs TypeScript ✅

---

## Phase 3 — Pages publiques ✅

| Route | Type | Description |
|-------|------|-------------|
| `/` | Static | redirect → `/fr` |
| `/[locale]` | SSG | Accueil : hero + événements à la une + activités sport/tourisme + hébergements + valeurs |
| `/[locale]/evenements` | Dynamic | Catalogue avec filtres URL (zone · sport · période) |
| `/[locale]/evenements/[slug]` | Dynamic | Détail + hébergements proches + Maps link + JSON-LD Event |
| `/[locale]/activites` | Dynamic | Catalogue avec onglets sport/tourisme |
| `/[locale]/activites/[slug]` | Dynamic | Détail + organisateur + hébergements proches |
| `/[locale]/hebergements` | Dynamic | Catalogue avec filtres |
| `/[locale]/hebergements/[slug]` | Dynamic | Détail + commodités + Maps link + JSON-LD LodgingBusiness |
| `/[locale]/contact` | SSG | Infos contact + formulaire |

---

## Phase 4 — Formulaires ✅

| Formulaire | Action | Anti-spam |
|-----------|--------|-----------|
| `EventRegistrationForm` | `registerEventAction` | Honeypot + rate limit |
| `BookingActivityForm` | `bookActivityAction` | Honeypot + rate limit |
| `BookingStayForm` | `bookStayAction` | Honeypot + rate limit |
| `ContactForm` | `sendMessageAction` | Honeypot + rate limit |

- Zod validation côté serveur sur 100% des Server Actions ✅
- Rate limit : 3 requêtes / 10 min par IP (table `rate_limits`) ✅
- Honeypot : champ `_hp: z.literal("")` invisible ✅
- Insert dans `demandes_reservations` ou `messages_contact` ✅

---

## Phase 5 — Admin ✅

### Routes admin créées

| Route | Description |
|-------|-------------|
| `/admin/login` | Login page (JWT httpOnly cookie) |
| `/admin` | Dashboard : stats (5 compteurs) + demandes récentes |
| `/admin/evenements` | Liste + publish/unpublish + delete |
| `/admin/evenements/new` | Formulaire création bilingue FR/AR + upload image |
| `/admin/evenements/[id]/edit` | Formulaire modification |
| `/admin/activites` | Liste + publish/unpublish + delete |
| `/admin/activites/new` | Formulaire (catégorie, sous-catégorie, contact organisateur) |
| `/admin/activites/[id]/edit` | Formulaire modification |
| `/admin/hebergements` | Liste + publish/unpublish + delete |
| `/admin/hebergements/new` | Formulaire (type, commodités checkboxes, contact) |
| `/admin/hebergements/[id]/edit` | Formulaire modification |
| `/admin/demandes` | Cards + filtre statut + 3 boutons mise à jour inline |
| `/admin/messages` | Messages + mark-lu / mark-all-lu |
| `/admin/settings` | Textes hero + infos contact + réseaux sociaux |

---

## Phase 6 — QA (en cours) 🔄

### ✅ RTL / i18n audit
- Clés FR/AR identiques (0 manquant)
- `setRequestLocale()` présent dans les 9 pages `[locale]`
- `<bdi dir="ltr">` sur tous numéros/e-mails/dates
- Corrections : `file:mr-4` → `file:me-4` (3 formulaires admin), `text-right` → `text-end`
- Corrections : `src/app/page.tsx` nettoyé (boilerplate Next.js → redirect)

### ✅ Sécurité
- En-têtes HTTP : `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`
- `requireAdmin()` dans layout protégé + chaque Server Action admin
- Pas de `dangerouslySetInnerHTML` sur contenu utilisateur

### ✅ SEO
- `/robots.txt` (interdit `/admin`, `/api`)
- `/sitemap.xml` dynamique (pages statiques + fiches publiées × 2 langues)
- Hreflang `fr/ar/x-default` sur toutes les pages
- OG image sur les fiches détail
- JSON-LD `Event` sur fiches événements, `LodgingBusiness` sur hébergements

### ⏳ Tests Playwright
- Playwright installé + `playwright.config.ts` créé
- **Reste à créer : `e2e/smoke.spec.ts`** (5 parcours smoke)

---

## Phase 7 — Production push ✅

- Next.js mis à jour, `deploy-prod.sh`, migration appliquée sur Neon prod
- Dépôt GitHub poussé, `docs/HANDOVER.md` généré
- Admin responsive mobile + icônes lucide-react

---

## Phase 8 — Polish & stabilité ✅

- `next/font` auto-hébergé + favicon SVG Athlora
- Hero : carousel photo + scroll reveal (Framer Motion)
- Vercel Blob : fix OIDC + try/catch gracieux
- `postcss.config.js` + Tailwind v4 PostCSS unifié (admin & public)
- `serverActions.bodySizeLimit = 5mb` (upload images)

---

## Phase 9 — Rebrand Athletic Velocity ✅

- Charte FigCraft (`.agents/rules/figcraft-ui.md`) + MCP server configuré
- Fichiers de design FigCraft : outdoor, v2 Pro desktop/mobile, Full UI Kit
- Logo officiel Athlora (header, footer, admin sidebar, login, favicon)
- Admin dashboard : theme Athletic Velocity + animations Framer Motion
- Site public : v2 Pro Header, Split Hero + QuickSearchBar, cards redesignées

---

## Phase 10 — Propositions + EN + AI Gateway ✅

### Sécurité auth
- Email normalisé, timing attack fermée (bcrypt dummy), rate limit login

### Nouveau système : Propositions publiques
- Table `propositions` + validation Zod
- Page publique `/proposer` : switcher animé 3 types (événement/activité/hébergement) + upload image
- Admin : dashboard de revue + badge compteur dans la sidebar

### Trilingue FR · AR · EN
- Locale **English** ajoutée (site public + admin)
- Champs BDD `titreEn`/`nomEn` lus sur fiches publiques
- Admin : input titre EN + badge "EN manquant"

### IA
- Pipeline Vercel AI Gateway pour génération hero images

### Rebrand accueil
- Nouveau tagline, fullscreen hero, section "value"

### Tests
- E2E smoke mis à jour (nouveau slogan) + couverture `/proposer`

---

## Phase 11 — Admin Pro Refactor ✅

### Dashboard
- 6 KPI (dont Propositions), 3e carte droite "Propositions récentes"
- Textes recalés "Alger · Oran · Mostaganem" (V1)

### Settings
- `SettingsLayout` avec tabs sidebar (Accueil · Contact · Réseaux)
- Validation Zod serveur + client live, preview hero bilingue
- Helper géoloc : URL Google Maps → lat/lng auto
- Toast succès/erreur + breadcrumb + icônes brand SVG inline

### Polish & fixes
- Sidebar label FR·AR·EN
- Footer : contact + réseaux chargés depuis `parametres`, pill de couverture localisée
- Hero SVG : suppression overlays texte FR hardcodés
- Catalogue activités : fix crash `MISSING_MESSAGE`
- Script `db:clean-test` pour purger les données Playwright

---

## Phase 12 — Recherche texte sur les catalogues ✅

- Input `?q=…` ajouté sur `/evenements`, `/activites`, `/hebergements` (pas sur l'accueil)
- ILIKE sur 4 colonnes : titre FR/AR/EN + description FR (nom FR/AR/EN pour hébergements)
- Combinable avec filtres existants, debounce 350ms, icône loupe + bouton clear
- RTL automatique (`dir="auto"`), empty state localisé FR/AR/EN
- Pagination server-side conservée

---

## Phase 13 — Export CSV admin ✅

- Bouton "Exporter CSV" sur `/admin/demandes`, `/admin/propositions`, `/admin/messages`
- UTF-8 BOM + séparateur `;` + dates ISO → ouverture directe dans Excel FR
- Respecte le filtre actif de l'URL (statut / lu)
- Propositions : colonnes aplaties (`data_titre`, `data_ville`, …) + colonne `data_json` brute
- Route handlers protégés par proxy + `requireAdmin()` (double sécurité)

---

## Phase 14 — Notifications dashboard admin ✅

Alternative in-app à l'email admin (abandonné faute de domaine vérifiable Resend).

- Badges orange sidebar étendus à **Demandes** (en_attente) et **Messages** (non lus), en plus de Propositions
- Bannière **"Action requise"** sur `/admin` : masquée si tout est à 0, sinon affiche un total + 3 pills cliquables vers les pages concernées
- Helper `getSidebarCounters()` : 3 compteurs en 1 call parallèle avec try/catch

---

## Phase 15 — Galerie photos ✅

- Section "Galerie (max 4)" sur les 3 forms admin
- Upload multi-fichiers via `Promise.all` sur l'action existante (contourne limite 4.5 MB body)
- Composant public `Gallery` avec thumbs 4:3 + lightbox fullscreen
- Navigation lightbox : flèches, clavier ←/→/Esc, compteur, scroll lock
- Pas de migration BDD : le champ `galerie: string[]` existait depuis le début

---

## Livraison — docs utilisateur et technique ✅

- **`docs/GUIDE-ADMIN.md`** : manuel destiné au client/jury
  - Connexion, tableau de bord, CRUD des 3 types, demandes, propositions, messages, paramètres
  - Astuces i18n, gestion images, troubleshooting courant
- **`docs/MEMO-TECHNIQUE.md`** : mémo pour développeur reprenant le projet
  - Stack détaillée, arborescence commentée, variables env, procédure déploiement
  - Règles d'architecture (Next.js 16, Server/Client, i18n), services externes, évolutions V2
- **`docs/HANDOVER.md`** reste pour la passation session Claude → session Claude

---

## Phase 16 — Sécurité hardening ✅

Audit sécurité pré-soutenance par agent dédié. 2 findings critiques + 2 moyens corrigés le même jour.

- `SESSION_SECRET` : throw si absent ou < 32 chars (plus de fallback public)
- `imageUrlOpt` : whitelist hostname `*.public.blob.vercel-storage.com`
- `uploadImageAction` admin : validation MIME + taille 5 MB + extension whitelist
- `safeHttpUrl` helper : refuse `javascript:` / `data:` / `mailto:` sur `siteWeb` et `mapsUrl`

Vérifs : SESSION_SECRET présent sur Vercel prod (44 chars, Secret, 3 envs) ✅
Findings reportés en V2 (acceptables) : rate-limit login en BDD, CSP, JWT aud/iss, rolling session, MFA.

---

## Phase 17 — Places disponibles ✅

Système complet de gestion des places sur évènements et activités.

- **Migration BDD** : colonne `places_max integer` ajoutée sur `activites` (dev + prod)
- **Helper centralisé** : `attachPlaces()` agrège `statut='confirme'` par cible, calcule `placesRestantes`
- **Badges publics** : 3 états (restantes vert · dernières places orange + pulse · complet rouge) sur cartes et pages détail
- **Form inscription désactivé** si `complet === true`, bannière de remplacement localisée
- **Champ places dans `/proposer`** : évènement + activité, Zod `placesMaxOpt`
- **Widget admin** "Évènements bientôt complets" (ratio ≥ 80%) sur dashboard

---

## Phase 18 — Refonte UI admin — 6 listes ✅

Design "pro" cohérent sur toutes les listes admin, abandon des tableaux pour des grilles de cartes.

### Composants partagés (3 nouveaux)
- `AdminListHeader` : breadcrumb + titre + sous-titre + KPI grid + filter pills avec compteurs
- `AdminEmptyState` : icône grande + ring + message contextuel, 3 tones
- `StatusBadge` : pill avec dot coloré, option `pulse: true`

### Listes statut (propositions / demandes / messages)
- Cartes teintées selon statut (amber/emerald/rose) + ring
- Avatar initiales, dates relatives ("Hier", "Il y a 3 jours")
- Boutons action hiérarchisés (gradient émeraude cinétique sur Approuver)
- Empty states contextuels selon filtre actif

### Listes CRUD (évènements / activités / hébergements)
- Grid 3 colonnes de cards, image hero 16:9, badges top-start/top-end
- Couleur dédiée par entité :
  - Évènements → gradient orange `#FF5E00` → `#E65500`
  - Activités → gradient bleu `#2563EB` → `#1D4ED8`
  - Hébergements → gradient navy `#0A1B3A` → `#1E3A6F`
- Opacité 80% sur cards masquées
- Footer : Modifier primaire + toggle publish + delete

---

## Phase 19 — Partage social + Carte interactive + Tags + README ✅

### Feature B — Partage social
- `ShareButtons` : WhatsApp, Facebook, X/Twitter, copie de lien (icônes SVG inline)
- Intégré sur les 3 pages détail, i18n FR/AR/EN (7 clés)

### Feature C — Carte interactive 3 villes
- V1 SVG stylisée, V2 refaite avec **Leaflet 1.9.4 + tiles OpenStreetMap** (zéro clé API)
- Pins personnalisés orange + compteur, animation pulse, popup au clic
- Query `getCountsByZone` : compte évènements/activités/hébergements par ville
- Dynamic import pour éviter SSR `window undefined`

### Feature H — Tags
- Migration `0004` : `tags jsonb` sur les 3 entités (dev + prod)
- Composant admin `TagsInput` (slug validation, max 10 tags)
- Composant public `TagsList` → pills cliquables filtrant le catalogue
- Filtre URL `?tag=X` ajouté aux 3 queries (`sql @> jsonb`)

### README refondu
- Présentation pro, stack, features, structure — destiné GitHub + soutenance PFE

---

## Prod — État live au 07/12/2026 ✅

- **URL** : https://athlora-livid.vercel.app
- **BDD prod** : 6 évènements · 8 activités · 6 hébergements · 1 compte admin (Khadidja) · 3 paramètres
- **Migrations appliquées** : 0000 → 0005 sur les deux branches Neon (dev + prod) ✅
- **Rotation credentials Neon** : ancien password révoqué, nouveau sur Vercel (Secret, 3 envs)
- **Auto-deploy branché** : GitHub App installée, `git push origin master` déploie automatiquement (build ~20-30s)
- **Smoke test** : 15 URLs testées (homepage FR/AR/EN, 3 catalogues, recherche, `/proposer`, contact, admin, robots, sitemap) → toutes 200/307 ✅

### Hotfix 07/12/2026 — migration 0005 oubliée sur prod
Le commit `2098603` avait ajouté la migration 0005 (dates inscription, réseaux sociaux, DDN/lieu naissance) sans l'appliquer sur Neon prod. Résultat : 500 sur `/admin` et `/evenements` dès que les nouvelles colonnes étaient lues. Résolu en appliquant 0005 sur dev puis prod. Snapshot `drizzle/meta/0005_snapshot.json` committé (était untracked). Voir LOG.md pour le détail.

---

## Décisions confirmées

| # | Décision | Valeur |
|---|----------|--------|
| Zone géographique | Algérie entière — V1 couvre : Alger, Oran, Mostaganem | ✅ |
| Langues | FR · AR · EN (trilingue depuis Phase 10) | ✅ |
| Auth | Maison (jose + bcryptjs) + rate limit login | ✅ |
| Stockage images | Vercel Blob (OIDC, 5mb max) | ✅ |
| ORM | Drizzle + neon-http driver | ✅ |
| Formulaires publics | Téléphone obligatoire, email facultatif (sauf Contact) | ✅ |
| URLs FR | Sans préfixe (`/evenements`) — AR/EN avec préfixe | ✅ |
| Google Maps | Lien direct ouverture Google Maps, pas d'API ni d'embed | ✅ |
| Filtrage | Par "ville" (zone) : Alger, Oran, Mostaganem | ✅ |
| Propositions | Table publique `/proposer` → revue admin | ✅ |
| IA hero images | Vercel AI Gateway | ✅ |
