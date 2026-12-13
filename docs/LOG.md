# Athlora — Journal de bord

> Chaque action importante est enregistrée ici dans l'ordre chronologique.

---

## PHASE 20 — Admin monolingue + i18n dashboard ✅ [13/12/2026]

- Rate-limit anti-spam relevé de 3 à 20 requêtes / 10 min (plus de blocage après 6 propositions/réservations).
- Migration DB `0006_solid_skaar.sql` : colonnes FR (`titreFr`, `descriptionFr`, `nomFr`, `lieuFr`) passées à nullable sur `evenements`, `activites`, `hebergements`. Données bilingues existantes intactes.
- `pickLocalized` : fallback bidirectionnel (FR ↔ AR ↔ EN) + nouveau helper `resolveTextLocale` pour calculer la langue réelle du texte affiché.
- Dashboard admin : cookie `admin_locale` (FR/AR/EN), `getAdminLocale()` serveur, `setAdminLocaleAction`, sélecteur `LocaleSwitcher` dans le sidebar. Layout admin wrappé en `<div lang dir>`.
- Formulaires admin monolingues (Evenement / Activite / Hebergement) : plus de blocs FR+AR+EN, un seul set de champs (`titre`, `description`, `lieu`, `nom`, `duree`, `equipement`) + `<ContentLocalePicker>` FR/AR. Confirmation avant switch si saisie en cours.
- Server actions correspondantes écrivent dans `_fr` ou `_ar` selon `contentLocale`. `titreEn`/`nomEn` passent à `null` systématiquement (EN n'est que UI).
- Listes admin : nouveau badge `FR`/`AR` par ligne + titre avec `lang`/`dir` correct.
- Pages publiques détail (évènements, activités, hébergements) : `lang`/`dir` corrects sur titre + description quand le contenu vient d'une langue différente de la locale demandée.
- Fix d'un bug : `approvePropositionAction` écrivait toutes les propositions dans `_fr`. Il respecte désormais `proposition.locale`.
- Commits : `12a1091`, `4ea85f3`, `108c629`, `db1c93a`, `7e6bd14`, `20240a4`, `674fecb`, `844eac3`.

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

---

## PHASE 16 — Sécurité hardening ✅ [05/12/2026 — Session 7]

Audit sécurité pré-soutenance par `security-reviewer` + Playwright 10/10. Deux findings critiques + deux moyens corrigés le même jour.

### CRITIQUE — SESSION_SECRET fallback (`cdcfff6`)
- `src/lib/auth/session.ts` throw maintenant si `SESSION_SECRET` absent ou < 32 chars
- Supprime le fallback `"dev-secret-change-in-production"` qui, en cas d'oubli de la var env en prod, aurait signé tous les JWT avec un secret public → forge de cookies admin possible
- Vérif Vercel prod : `SESSION_SECRET` (44 chars, Secret) présent sur les 3 envs

### CRITIQUE — imageUrlOpt sans whitelist (`cdcfff6`)
- `src/lib/validation/forms.ts` : nouveau `isTrustedBlobUrl` qui exige hostname `*.public.blob.vercel-storage.com` + protocole `https:`
- Empêche qu'une proposition publique embarque une URL image d'un domaine arbitraire, approuvée ensuite par l'admin → image endorsée Athlora depuis site tiers

### MOYEN — uploadImageAction admin
- Validation MIME (`image/jpeg|png|webp`), taille 5 MB, extension whitelist
- Empêche un admin compromis d'uploader `.html` ou `.svg` malveillant sur le Blob public

### MOYEN — safeHttpUrl pour siteWeb/mapsUrl
- Nouveau helper `src/lib/safe-url.ts` : refuse `javascript:`, `data:`, `mailto:`
- Appliqué sur `siteWeb` (hébergements) et `mapsUrl` (3 entités)
- Protège les `<a href={…}>` publics contre une saisie admin accidentelle ou malveillante

### Findings reportés en V2 (acceptables pour soutenance)
- Rate-limit login en mémoire (bypass via x-forwarded-for forgé)
- CSP header absent
- JWT sans audience/issuer, sans révocation
- Rolling session, MFA admin

### Vérifications
- typecheck ✅ · lint ✅ · Playwright 10/10 ✅ · build ✅
- Prod smoke test 5/5 URLs 200 ✅

---

## PHASE 17 — Places disponibles sur Évènements & Activités ✅ [05/12/2026 — Session 7]

### Migration BDD (`0003_fat_maginty.sql`)
- Nouvelle colonne `places_max integer` sur `activites` (nullable)
- Évènements : `placesMax` existait déjà
- Appliquée sur Neon dev + Neon prod

### Helper centralisé `src/lib/places.ts`
- `attachPlaces(items, typeCible)` agrège les demandes `statut = 'confirme'` par `cibleId`, somme `nbPersonnes`
- Retourne `WithPlaces<T>` avec `placesPrises`, `placesRestantes`, `complet`, `dernieresPlaces` (seuil < 5)
- `attachPlacesOne()` variante single

### UI public — composant `PlacesBadge`
- 3 états visuels :
  - 🟢 **Places restantes** : vert émeraude avec dot
  - 🟠 **Dernières places !** : orange avec pulse + emoji flamme (< 5 places)
  - 🔴 **Complet** : rouge rose avec dot
- 3 tailles (sm/md/lg), i18n FR/AR/EN (6 nouvelles clés)
- Affiché sur `EventCard`, `ActivityCard`, pages détail

### Désactivation inscription si complet
- `EventRegistrationForm` et `BookingActivityForm` remplacés par bannière "Complet" si plus de places
- Message localisé `events.completMessage` / `activities.completMessage`

### Champ "Places disponibles" dans `/proposer`
- Form événement + activité : nouveau input `placesMax` (facultatif, int > 0, max 100000)
- Schema Zod `placesMaxOpt`
- Valeur stockée dans `data.placesMax` de la proposition

### Bonus D — Widget dashboard "Évènements bientôt complets"
- Query `getEvenementsBientotComplets()` filtre publié + à venir + `placesMax` défini + ratio ≥ 80%
- Composant `BientotCompletsWidget` avec barre de progression par évènement
- Lien direct vers édition admin, grid 2 colonnes
- Masqué si vide

### Vérifications
- typecheck ✅ · build ✅ · Playwright 10/10 ✅
- Prod smoke test : badges `places restantes` / `Dernières places` / `Complet` détectés ✅
- Commit : `ee0c391`

---

## PHASE 18 — Refonte UI admin — 6 listes ✅ [05/12/2026 — Session 7]

Refonte visuelle complète pour un design "pro" cohérent sur toutes les listes admin.

### Composants partagés (3 nouveaux)
- `AdminListHeader` : breadcrumb + titre + sous-titre + grille KPI + filter pills avec compteurs
- `AdminEmptyState` : icône grande + ring + titre + description, 3 tones (emerald/slate/amber)
- `StatusBadge` : pill avec dot coloré, option `pulse: true` pour "En attente"

### Listes statut refaites (`e4712a7`) — propositions / demandes / messages
- Cartes teintées selon statut (amber/emerald/rose) avec ring coloré
- Avatar coloré (initiales) à côté du nom proposer/client
- Dates relatives ("Hier", "Il y a 3 jours")
- Boutons action hiérarchisés : Approuver = gradient émeraude cinétique, Refuser = outline rose
- Empty states contextuels selon filtre actif ("Tu es à jour !")

### Listes CRUD refaites (`fc52391`) — évènements / activités / hébergements
- Abandon des tableaux → grid 3 colonnes de cards avec image hero 16:9
- Badges type/catégorie en top-start, statut (Publié/Masqué) en top-end
- Couleur par entité :
  - Évènements → gradient orange `#FF5E00` → `#E65500`
  - Activités → gradient bleu `#2563EB` → `#1D4ED8`
  - Hébergements → gradient navy `#0A1B3A` → `#1E3A6F`
- Opacité 80% sur cards masquées
- Footer : bouton Modifier primaire + toggle publish + delete icon
- Barre recherche avec icône loupe
- Empty states avec icône Trophy/Compass/Building2

### Nouvelles queries de comptage par statut
- `getPropositionsCounts` / `getDemandesCounts` / `getMessagesCounts` (par statut)
- `getEvenementsCounts` / `getActivitesCounts` / `getHebergementsCounts` (publié/masqué)

### Tests E2E mis à jour
- `tbody tr` → `article` (passage tableau → grid)
- `bg-green-100` → `bg-emerald-100, bg-green-100` (nouveau design)
- 10/10 verts ✅

### Vérifications
- typecheck ✅ · build ✅ · Playwright 10/10 ✅
- Commits : `e4712a7` (statuts) + `fc52391` (CRUD)

---

## PROD — Déploiement & données réelles [05/12/2026]

Phase opérationnelle : la BDD prod était vide, la plateforme n'avait aucun contenu à démontrer.

### Rotation credentials Neon prod
- Ancien password `neondb_owner` révoqué via Neon dashboard
- Nouveau password généré + vérifié
- `DATABASE_URL` + `DATABASE_URL_UNPOOLED` mises à jour sur Vercel (Secret, production)
- Commit vide `06ed1a8` pour trigger redeploy prod

### Création compte admin prod
- Script `npm run admin:create` lancé avec URL prod inline
- Compte : **Khadidja** (`khadidjazaraa2730@gmail.com`)

### Seed prod
- `.env.prod.temp` créé temporairement (supprimé après usage)
- Seed exécuté : 6 évènements · 8 activités · 6 hébergements · 3 paramètres · 5 demandes · 3 messages
- Vérif post-seed : counts BDD prod OK

### Auto-deploy GitHub → Vercel
- Précédemment : Vercel pas branché sur GitHub, il fallait `vercel --prod` à chaque fois
- Installé GitHub App Vercel sur le repo `mohamed-cheiikh/athlora`
- Testé par commit vide : build auto déclenché en 20s, Ready en 30s
- **Désormais** : `git push origin master` déploie automatiquement

### Smoke test prod complet (15 URLs)
- `/`, `/fr`, `/ar`, `/en` · catalogues 3 types · recherche `?q=` · `/proposer` · `/contact` · `/admin/login` · `/robots.txt` · `/sitemap.xml`
- Tous 200 ou 307 ✅
- Features vérifiées en live : barre recherche, badges places, filtre période, champ places sur `/proposer`, trilingue FR/AR/EN

---

## PHASE 19 — Partage social + Carte interactive + Tags + README ✅ [05-06/12/2026 — Session 8]

Trois features visuelles majeures + README professionnel pour la soutenance.

### Feature B — Partage social (`fa977fa`)
- Nouveau composant `src/components/common/ShareButtons.tsx`
- 4 cibles : WhatsApp, Facebook, X/Twitter, copie de lien
- Icônes SVG inline, animations hover, retour visuel sur copie (2s)
- Intégré sur les 3 pages détail (`/evenements/[slug]`, `/activites/[slug]`, `/hebergements/[slug]`)
- i18n FR/AR/EN avec 7 nouvelles clés (share.title, share.whatsapp, share.facebook, share.twitter, share.copyLink, share.copied, share.description)

### Feature C — Carte interactive 3 villes (`fa977fa` → refonte Leaflet `4602da1`)
- Nouveau composant `src/components/home/CityMap.tsx` entre Hero et About sur l'accueil
- V1 : carte SVG stylisée Algérie avec 3 pins (Alger, Oran, Mostaganem)
- **V2 (`4602da1`) : vraie carte Leaflet + tiles OpenStreetMap**
  - Leaflet 1.9.4, zéro clé API, 100% gratuit
  - Dynamic import pour éviter `window undefined` au SSR
  - 3 pins personnalisés SVG inline (goutte orange + compteur)
  - Animation pulse `ping` autour du pin
  - Popup Leaflet au clic : 3 mini-cards cliquables (Évé/Act/Héb → catalogue filtré)
  - Zoom désactivé au scroll (évite de bloquer la page)
  - Attribution OSM visible
- Panneau droit avec 3 cartes de ville + mini-cards par entité
- Nouvelle query `getCountsByZone` dans `src/lib/queries/zones-counts.ts`
  - Évènements à venir + activités publiées + hébergements publiés par zone
- Framer Motion pour animations panneau droit

### Feature H — Tags sur les 3 entités (`fa977fa`)
- Migration `0004_short_darkhawk.sql` : colonnes `tags jsonb` sur `evenements`, `activites`, `hebergements`
- Appliquée sur Neon dev + Neon prod ✅
- `src/db/schema.ts` : `tags: jsonb().$type<string[]>().default([])` × 3
- Nouveau composant admin `TagsInput.tsx` :
  - Pills editable, validation slug (`a-z0-9_-`, max 10 tags, max 40 chars/tag)
  - Enter / virgule pour ajouter, X pour retirer
- Intégré dans les 3 forms admin à côté de Galerie
- Helper `parseTags` dans les 3 actions admin (whitelist regex serveur)
- Nouveau composant public `TagsList.tsx` : pills cliquables → filtre catalogue
- Intégré sur les 3 pages détail à côté de ShareButtons
- Filtre URL `?tag=X` ajouté aux 3 queries catalogue via `sql @> jsonb`
- Pages catalogue lisent `sp.tag` et passent aux filtres

### README refondu (`9cb72e6`)
- Refonte complète `README.md` (266 lignes) : présentation projet, stack, features, structure, screenshots
- Ton pro, destiné GitHub + soutenance PFE

### Fichiers touchés (29 — hors README)
- NEW : `src/components/common/ShareButtons.tsx`, `src/components/common/TagsList.tsx`
- NEW : `src/components/home/CityMap.tsx`
- NEW : `src/components/admin/TagsInput.tsx`
- NEW : `src/lib/queries/zones-counts.ts`
- NEW : `drizzle/0004_short_darkhawk.sql` + snapshot
- MOD : `src/db/schema.ts` (3 colonnes tags)
- MOD : les 3 forms admin (`Evenement|Activite|Hebergement Form.tsx`)
- MOD : les 3 actions admin (`parseTags`)
- MOD : les 3 queries catalogue (`?tag=`)
- MOD : les 3 pages détail (ShareButtons + TagsList)
- MOD : les 3 pages catalogue (lecture `sp.tag`)
- MOD : `src/app/[locale]/page.tsx` (CityMap intégré)
- MOD : `messages/{fr,ar,en}.json` (clés share.*)

### Vérifications
- typecheck 0 erreur ✅
- lint 0 erreur, 16 warnings préexistants ✅
- build 0 erreur ✅
- Commits : `fa977fa` (B+C+H) · `4602da1` (Leaflet) · `9cb72e6` (README)

---

## HOTFIX — Migration 0005 appliquée sur prod [07/12/2026]

### Symptôme
Page `/admin` et `/evenements` en erreur 500 sur prod (digest `3983633765`). Message runtime Vercel : "This page couldn't load — A server error occurred."

### Diagnostic
Logs Vercel : `NeonDbError: column "date_naissance" does not exist` sur `demandes_reservations`, et `column "date_inscription_debut" does not exist` sur `evenements`.

Le commit `2098603` a ajouté la migration `drizzle/0005_broad_turbo.sql` (colonnes dates inscription, réseaux sociaux, date/lieu naissance), mais la migration n'avait été appliquée sur aucune branche Neon avant le déploiement.

### Résolution
- `npm run db:migrate` sur Neon dev (via `.env.local`) → 0005 appliquée.
- `DATABASE_URL_UNPOOLED=<direct prod URL> npx drizzle-kit migrate` sur Neon prod → 0005 appliquée.
- Smoke test : `/admin` 307 ✅ · `/admin/login` 200 ✅ · `/evenements` 200 ✅ · `/fr`, `/fr/activites`, `/fr/hebergements` 200 ✅.
- Logs runtime post-migration : plus aucune erreur BDD.

### Fichiers
- NEW : `drizzle/meta/0005_snapshot.json` (manquait au commit `2098603`, indispensable pour `db:generate` futur).

### Leçon
Toujours exécuter `npm run db:migrate` sur **les deux branches Neon** (dev puis prod) avant de pousser un commit contenant une migration.

---

## État final [07/12/2026]

| Zone | Statut |
|------|--------|
| **Code** | Phases 0 → 19 ✅ + Livraison ✅ |
| **Prod** | https://athlora-livid.vercel.app · 15 URLs testées 200 ✅ |
| **BDD prod** | 6 évé + 8 activités + 6 héb + 1 admin + 3 paramètres + migrations 0000→0005 appliquées |
| **Auto-deploy** | GitHub → Vercel branché, push = deploy |
| **Sécurité** | 2 findings critiques + 2 moyens corrigés |
| **Tests** | Playwright 10/10 ✅ · typecheck ✅ · build ✅ |
| **Docs** | CLAUDE.md · PLAN.md · GUIDE-ADMIN.md · MEMO-TECHNIQUE.md · HANDOVER.md · LOG.md · RAPPORT.md · README.md · GUIDE-CLIENT-AR.pdf |
