# Athlora — Journal de bord

> Chaque action importante est enregistrée ici dans l'ordre chronologique.

---

## PHASE 0 — Préparation ✅ [25/11/2026 — Session 1]

- Environnement vérifié : Node.js v26.7.0, npm 11.6.2, git 2.51.2
- Stitch screens détectés dans `stitch_athlora_sports_tourism_platform/`
- Structure dossiers créée : `docs/`, `.claude/skills/`, `.claude/agents/`
- Fichiers config : `CLAUDE.md`, `.claude/settings.json`, skills (stitch-convert, admin-crud, i18n-rtl-audit), agents (security-reviewer, rtl-reviewer)
- Projet Next.js 16.4.6 initialisé + Tailwind v4 + TypeScript strict
- Scripts ajoutés : `typecheck`, `db:generate`, `db:migrate`, `db:studio`, `db:seed`, `admin:create`
- Commits : `4a3e34b` + `bdf159f`

---

## PHASE 1 — Fondations ✅ [25/11/2026 — Session 1]

- Dépendances installées : next-intl v4, drizzle-orm, jose, bcryptjs, @vercel/blob, zod, lucide-react
- next-intl configuré : `routing.ts`, `navigation.ts`, `request.ts`, `proxy.ts`, `next.config.ts`
- Layout `[locale]` : lang/dir dynamiques, polices AR (Noto Naskh Arabic via next/font/google)
- `messages/fr.json` + `messages/ar.json` : tous namespaces (nav, footer, seo, home, events, activities, stays, contact, forms, filters, enums, errors, admin)
- `Header.tsx` + `Footer.tsx` bilingues RTL depuis maquettes Stitch
- Design system Tailwind v4 : tokens `--color-primary` (#0A1B3A) + `--color-secondary` (#FF5E00)
- `src/lib/auth/session.ts` + `src/lib/auth/require-admin.ts`
- Build 0 erreur ✅ — Commits : `790d8cf` + `a01a99c`

---

## PHASE 2 — Base de données ✅ [25/11/2026 — Session 2]

- Schéma Drizzle : 10 tables, 8 enums, `src/db/schema.ts`
- Migration `drizzle/0000_wild_inhumans.sql` appliquée sur Neon dev branch
- Seed exécuté : 6 événements + 8 activités + 6 hébergements + paramètres + 5 demandes + 3 messages
  - Correction : types exportés `DemandeReservationInsert` + `MessageContactInsert`
  - Correction : dates ISO string pour colonnes `date` Drizzle
- Layer requêtes public : evenements, activites, hebergements, parametres, zones
- Layer requêtes admin : dashboard, evenements, activites, hebergements, demandes, messages
- Script `create-admin.ts` : `npm run admin:create <nom> <email> <mdp>`
- Build 0 erreur ✅

---

## PHASE 3 — Pages publiques ✅ [25/11/2026 — Session 2]

- Composants cartes : `EventCard`, `ActivityCard`, `StayCard` (Server Components)
- Composants filtres : `EventFilters`, `ActivityFilters`, `StayFilters` (Client Components, useSearchParams)
- 8 pages créées : accueil, événements (liste+détail), activités (liste+détail), hébergements (liste+détail), contact
- `generateMetadata` sur chaque page (SEO)
- Google Maps : lien direct, pas d'embed ni d'API key
- HTTP 200 sur toutes routes FR + AR ✅ — Commit : `fccece5`

---

## PHASE 4 — Formulaires ✅ [25/11/2026 — Session 2]

- `src/lib/validation/forms.ts` : 4 schémas Zod (registerEvent, bookActivity, bookStay, contact)
- `src/lib/rate-limit.ts` : sliding window 10 min, 3 hits max
- 4 Server Actions publiques : `register-event`, `book-activity`, `book-stay`, `send-message`
- 4 composants formulaire Client : `EventRegistrationForm`, `BookingActivityForm`, `BookingStayForm`, `ContactForm`
  - Honeypot `_hp`, champs cachés `cibleId`/`cibleTitre`/`locale`
  - `useActionState` React 19, success/error states
- Build 0 erreur ✅ — Commit : `87162c8`

---

## PHASE 5a — Admin Auth + Dashboard + CRUD Événements ✅ [25/11/2026 — Session 2]

- `src/app/admin/login/page.tsx` + `loginAction` / `logoutAction`
- `src/app/admin/(protected)/layout.tsx` : sidebar avec 7 entrées, `requireAdmin()` guard
- `src/app/admin/(protected)/page.tsx` : dashboard (5 stats cards + table demandes récentes)
- `src/app/admin/(protected)/evenements/` : liste + new + edit
- `src/components/admin/EvenementForm.tsx` : sections FR/AR, dates, localisation, image upload
- `src/lib/actions/admin/evenements.ts` : slugify, formToInsert, CRUD + togglePublish + uploadImage

---

## PHASE 5b — Admin CRUD complet ✅ [25/11/2026 — Session 3]

- `ActiviteForm.tsx` + pages new/edit activités
- `HebergementForm.tsx` (commodités checkboxes) + pages new/edit hébergements
- `src/app/admin/(protected)/demandes/page.tsx` : filtre statut, 3 boutons inline, `updateStatutAction`
- `src/app/admin/(protected)/messages/page.tsx` : mark-lu, mark-all-lu, badge "Nouveau"
- `src/app/admin/(protected)/settings/page.tsx` + `SettingsForms.tsx` : 3 sections upsert
- `src/lib/actions/admin/settings.ts` + `upsertParametre` dans `parametres.ts`
- Correction : `demandes/page.tsx` destructure `color` non utilisé (TS error)
- typecheck 0 erreur ✅ — build ✅ — Commit : `6274323`

---

## PHASE 6 — QA (en cours) 🔄 [25/11/2026 — Session 3]

### Audit RTL / i18n ✅
- Clés FR/AR : identiques des deux côtés, 0 manquant
- Corrections physiques : `file:mr-4` → `file:me-4` (EvenementForm, ActiviteForm, HebergementForm)
- Corrections physiques : `text-right` → `text-end` (demandes/page.tsx)
- `src/app/page.tsx` : nettoyé (boilerplate Next.js → `redirect("/fr")`)
- `useSearchParams` dans les filtres : importé de `next/navigation` (correct — pas de routing locale)

### Sécurité ✅
- En-têtes HTTP dans `next.config.ts` (déjà présents depuis Phase 1)
- 0 `dangerouslySetInnerHTML` sur contenu utilisateur
- JSON-LD échappé : `<` → `<`

### SEO ✅
- `src/app/robots.ts` → `/robots.txt` ✅
- `src/app/sitemap.ts` → `/sitemap.xml` dynamique FR+AR ✅
- Hreflang `fr/ar/x-default` sur toutes les pages (`alternates.languages`)
- OG metadata + image sur fiches détail
- JSON-LD `Event` sur `/evenements/[slug]`
- JSON-LD `LodgingBusiness` sur `/hebergements/[slug]`

### ⏳ Tests Playwright (à faire)
- `@playwright/test` installé + Chromium
- `playwright.config.ts` créé
- **TODO : `e2e/smoke.spec.ts`** — 5 parcours smoke

### Non commité encore
- typecheck 0 erreur ✅ — build ✅

---

## PHASE 7 — Production push + HANDOVER ✅ [25/11/2026 — Session 4]

- Mise à jour Next.js vers dernière stable
- Script `deploy-prod.sh` + migration appliquée sur Neon prod
- Dépôt poussé sur GitHub + `docs/HANDOVER.md` généré
- Admin : layout mobile responsive + remplacement émojis par icônes lucide-react
- Commits : `7c34e77`, `b9df30c`, `4fd2c3a`

---

## PHASE 8 — Polish & stabilité technique ✅ [26-28/11/2026]

- `next/font` auto-hébergé + favicon SVG Athlora (`a6af39f`)
- Carousel photo hero + scroll reveal (Framer Motion) (`986dbb0`)
- Vercel Blob : fix OIDC + try/catch gracieux pour upload (`72fc17a`)
- `postcss.config.js` + `@tailwindcss/postcss` pour build Webpack prod (`0673a84`)
- `next.config.ts` : `serverActions.bodySizeLimit = 5mb` (upload images > 1MB) (`6cff854`)
- Admin/fallback root layouts + pipeline Tailwind v4 PostCSS unifié (`d718661`)
- Debug logs auth + createEvenementAction, puis cleanup (`fe8d0e8`, `7051493`, `34d08e6`)

---

## PHASE 9 — Rebrand Athletic Velocity (v2 Pro) ✅ [29/11/2026]

- FigCraft : règles UI/UX + MCP server configuré (`e15fa9e`)
- Fichiers de design FigCraft : outdoor experience, v2 Pro desktop/mobile, Full UI Kit (`17dbd4e`, `bd88713`, `9a0d1a5`)
- Logo officiel Athlora intégré : header, footer, admin sidebar, login, favicon (`beebe84`)
- Admin dashboard : redesign Athletic Velocity theme + animations Framer Motion (`38935ea`)
- Site public : v2 Pro Header, Split Hero + QuickSearchBar, cards redesignées (`b4d1e35`)
- Cleanup badges "Mostaganem" (header, hero featured card, footer) (`e1d01dd`, `9a78271`, `fa27713`)

---

## PHASE 10 — Fondations fonctionnelles supplémentaires ✅ [03/12/2026 — Session 5]

### Sécurité auth
- Normalisation email (trim + lowercase), timing attack fermée (bcrypt dummy), rate limit login (`8c7562e`)

### Charte + génération d'images
- `.agents/rules/figcraft-ui.md` lié depuis CLAUDE.md (`f9effe7`)
- Pipeline Vercel AI Gateway : génération hero images (`5a9aa5a`)

### Accueil rebrand
- Nouveau tagline + fullscreen hero + section "value" (`b9223bd`)

### Système Propositions (contributions publiques)
- Table `propositions` + validation Zod (`0d88654`)
- Page publique `/proposer` : switcher animé 3 types (événement/activité/hébergement) (`d9840cb`)
- Upload image optionnel sur `/proposer` (`f036494`)
- Admin : dashboard de revue + badge compteur (`c7c1196`)

### Trilingue FR · AR · EN
- Locale English ajoutée au site public et à l'admin (`ab1a90a`)
- Tests E2E : smoke aligné sur nouveau slogan + couverture `/proposer` (`a4508c8`)

---

## PHASE 11 — Admin Pro Refactor ✅ [03/12/2026]

### Dashboard refonte (`d2eb697`)
- `src/lib/queries/admin/dashboard.ts` : +`pendingPropositions`, +`totalPropositions`, +`getRecentPropositions()`
- `src/components/admin/DashboardOverview.tsx` : 6 KPI (ajout Propositions), 3e carte droite "Propositions récentes"
- Textes Mostaganem-only remplacés par "Alger · Oran · Mostaganem" (V1)
- Retrait de "Vercel Edge" (mention technique inappropriée)
- Grid KPI : 1 → 2 → 3 → 6 colonnes (sm/lg/xl)

### Settings refonte pro (`bea4d5c`)
- Nouveau `src/components/admin/SettingsLayout.tsx` : tabs sidebar (Accueil · Contact · Réseaux)
- Suppression `SettingsForms.tsx`
- `src/lib/actions/admin/settings.ts` : Zod validation + état retourné (`SettingsState`)
- Validation serveur : email, URL http/https, WA chiffres, lat ±90, lng ±180
- Validation client : format URL live, champs obligatoires avec *
- Preview hero bilingue (FR + AR) live sur la carte navy
- Helper géoloc : coller URL Google Maps → extraction auto lat/lng + lien "Prévisualiser"
- Icônes brand SVG inline (Facebook, Instagram, TikTok, YouTube)
- Toast succès/erreur (bottom-end, auto-dismiss 3.5s)
- `src/app/admin/layout.tsx` : chargement de `Noto_Naskh_Arabic` pour previews AR
- `src/app/globals.css` : règle `[dir="rtl"]:is(...)` pour font arabe auto
- Breadcrumb + bouton "Voir le site public"

### Polish & fixes post-refacto
- Sidebar label FR·AR·EN (plus "Mostaganem") (`33ad725`)
- Catalogue activités : fix crash `MISSING_MESSAGE` sur filtre et carte (`c7e73c6`)
- Footer : pill de couverture localisée (sans suffixe Mostaganem) (`1a3b6b3`)
- Footer : contact et réseaux chargés depuis `parametres` (4 brands dynamiques) (`6477a6f`)
- Hero SVG : suppression des overlays texte FR hardcodés (`3b8f42d`)
- Script `db:clean-test` : purge données test Playwright (`8c711c0`)
- i18n EN : `titreEn`/`nomEn` lus sur pages publiques (`f56806f`)
- Admin : input titre EN + badge "EN manquant" (`cc8ebac`)

### Vérifications
- typecheck 0 erreur ✅
- lint 0 erreur, 13 warnings préexistants ✅
- build 0 erreur ✅

---

## PHASE 12 — Recherche texte sur les 3 catalogues ✅ [04/12/2026 — Session 6]

- Nouveau param URL `?q=…` sur `/evenements`, `/activites`, `/hebergements`
- ILIKE insensible à la casse sur 4 colonnes : titre FR/AR/EN + description FR (nom FR/AR/EN pour hébergements)
- Combinable avec filtres existants (zone, sport, catégorie, type, période)
- Reset `page=1` automatique à chaque modification de la recherche
- Input : icône loupe (lucide-react) + bouton X clear, `dir="auto"` pour RTL automatique
- Debounce 350ms avant `router.push` (évite une requête par frappe)
- Empty state localisé FR/AR/EN : `filters.noResultsFor` avec placeholder `{query}`
- Bouton "Réinitialiser" vide aussi la recherche

### Fichiers touchés (13)
- `src/lib/queries/{evenements,activites,hebergements}.ts` : `q?: string` + `or(ilike(...))` × 4
- `src/app/[locale]/{evenements,activites,hebergements}/page.tsx` : lecture `sp.q` + empty state
- `src/components/filters/{Event,Activity,Stay}Filters.tsx` : input + debounce
- `messages/{fr,ar,en}.json` : clé `filters.noResultsFor`

### Vérifications
- typecheck 0 erreur ✅
- lint 0 erreur ✅
- build 0 erreur ✅
- Smoke test : `/evenements?q=trail` → 2 résultats ; `/hebergements?q=Alger` → 2 (match description) ; `/ar/evenements?q=trail` → 2 (RTL ok) ; `/en/activites?q=hike` → "No results for « hike »"
- Commit : `07c8543`

---

## PHASE 13 — Export CSV admin ✅ [04/12/2026 — Session 6]

- Bouton "Exporter CSV" ajouté sur `/admin/demandes`, `/admin/propositions`, `/admin/messages`
- Respecte le filtre actif de l'URL (statut / lu)
- Format Excel FR-friendly : UTF-8 BOM (`﻿`) + séparateur `;` + dates ISO
- Escape RFC 4180 : `"` doublé, cellule entre guillemets si contient `; " \n \r`
- Nom de fichier horodaté : `demandes-2026-12-04.csv`
- Propositions : 11 colonnes "plates" (dont `data_titre`, `data_ville`, `data_description`, `data_telephone`, `data_prix`) + colonne finale `data_json` avec le JSON brut
- Route handlers `GET /admin/api/export/{entity}` protégés par le proxy (redirect login) **et** `requireAdmin()` dans le handler
- Queries dédiées sans pagination : `getDemandesForExport`, `getPropositionsForExport`, `getMessagesForExport`

### Fichiers touchés (10)
- `src/lib/csv.ts` — helper `toCsv`, `csvResponse`, `todayStamp`, type `CsvColumn<T>`
- `src/app/admin/api/export/{demandes,propositions,messages}/route.ts` — handlers GET
- `src/lib/queries/admin/{demandes,propositions,messages}.ts` — queries unpaginated
- `src/app/admin/(protected)/{demandes,propositions,messages}/page.tsx` — bouton + icône Download

### Vérifications
- typecheck 0 erreur ✅
- lint 0 erreur ✅
- build 0 erreur ✅ — 3 route handlers listés : `ƒ /admin/api/export/*`
- Les 3 routes retournent `307 → /admin/login` quand non-authentifié (proxy + handler)
- Commit : `cfd0fc8`

---

## PHASE 14 — Notifications dashboard admin ✅ [04/12/2026 — Session 6]

Alternative in-app à la feature email (abandonnée faute de domaine vérifiable pour Resend).

- **Sidebar** : badges orange étendus à Demandes (statut `en_attente`) et Messages (`non lus`), en plus de Propositions existant
- **Dashboard** : nouvelle bannière "Action requise" entre le hero et les KPI
  - Masquée quand les 3 compteurs sont à 0
  - Icône cloche + total "X éléments à traiter"
  - 1 pill cliquable par type (demandes · propositions · messages) avec badge compteur orange + chevron → lien direct
  - Design cohérent avec la charte Athletic Velocity (amber/orange gradient)
- Nouveau helper `getSidebarCounters()` : 3 counts en 1 call parallèle, try/catch pour gracieusement renvoyer 0 si BDD indispo

### Fichiers touchés (4 code + 2 config)
- `src/lib/queries/admin/dashboard.ts` — `getSidebarCounters()`
- `src/app/admin/(protected)/layout.tsx` — remplace `countPendingPropositions` par le nouveau helper
- `src/components/admin/AdminNav.tsx` — 2 nouvelles props, `badgeFor()` étendu via switch
- `src/components/admin/DashboardOverview.tsx` — composant local `ActionRequiredBanner`
- `.gitignore` — dédup `.vercel` + `.env*` ajouté par `vercel link`

### Note sur l'email admin (abandonné)
- Resend était la top reco Marketplace mais l'intégration Vercel exige `-m domain=<owned>`, l'utilisateur n'a pas de domaine vérifié
- Décision : skip email en V1, les notifications in-app couvrent l'intention
- Si besoin plus tard : option Marketplace reste ouverte avec un domaine, ou compte Resend direct sans intégration

### Vérifications
- typecheck 0 erreur ✅
- lint 0 erreur ✅
- Commit : `bfab3d0`

---

## PHASE 15 — Galerie photos ✅ [04/12/2026 — Session 6]

- Max **4 photos** supplémentaires par fiche (évènement, activité, hébergement), en plus de l'image principale
- Section "Galerie" ajoutée dans les 3 forms admin sous l'image principale
- Upload multi-fichiers via `Promise.all` sur `uploadImageAction` existante (1 POST par photo → contourne limite 4.5 MB body Server Action)
- UI admin : thumbs 16:9 avec bouton X par image, tuile "+Ajouter" dashed, compteur `X/4`, état loading, message d'erreur
- Public : composant `Gallery` avec row de thumbs 4:3 sous le hero, clic → lightbox fullscreen custom
- Lightbox : fond noir 90% + blur, nav flèches ←/→ + clavier, Escape pour fermer, compteur `index/total`, body scroll lock
- **Pas de migration BDD** : le champ `medias.galerie: string[]` existait depuis le début (défaut `[]`)
- Validation serveur : `parseGalerie()` dans chaque action parse le JSON, filtre strings, limite à 4

### Fichiers touchés (11)
- NEW : `src/components/common/Gallery.tsx`, `src/components/admin/GalerieInput.tsx`
- MOD : `src/components/admin/{Evenement,Activite,Hebergement}Form.tsx`
- MOD : `src/lib/actions/admin/{evenements,activites,hebergements}.ts` — `parseGalerie()` + lecture du champ
- MOD : `src/app/[locale]/{evenements,activites,hebergements}/[slug]/page.tsx` — `<Gallery>` sous le hero

### Vérifications
- typecheck 0 erreur ✅
- lint 0 erreur ✅
- build 0 erreur ✅
- Commit : `03b6c83`

---

## LIVRAISON — Guide admin + Mémo technique ✅ [04/12/2026 — Session 6]

Clôture du MVP Athlora V1. Deux documents destinés aux humains (pas aux IA) :

### `docs/GUIDE-ADMIN.md`
Manuel utilisateur destiné au client final / jury PFE. Ton accessible, pas de jargon technique.
- 13 sections : connexion, dashboard, CRUD des 3 types, demandes, propositions, messages, paramètres, langues, images, dépannage, astuces
- Explique les pastilles orange, l'export CSV, la bannière "Action requise"
- Bonnes pratiques i18n (FR obligatoire, AR fortement conseillé, EN bonus)
- Contact développeur en pied de doc

### `docs/MEMO-TECHNIQUE.md`
Référence rapide pour un développeur qui reprend le projet.
- Stack détaillée + versions
- Arborescence complète commentée (src/, docs/)
- 10 variables env listées (requises/optionnelles) + comment les récupérer
- Commandes utiles (dev, DB, admin:create, tests, deploy)
- Procédure déploiement production en 5 étapes + rollback
- Règles d'architecture Next.js 16 (proxy.ts, await params, pas de cacheComponents en V1)
- Troubleshooting courant (build échoue, auth loop, upload blob)
- Évolutions V2 non livrées avec motif

### Statut final
Phases 0 → 15 toutes ✅ · Livraison ✅ · Site en production sur Vercel
