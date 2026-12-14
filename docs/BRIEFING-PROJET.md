# Briefing projet Athlora — contexte complet

> Ce document contient **tous les détails techniques et fonctionnels** du projet Athlora. Il est conçu pour être copié-collé comme contexte au début d'une conversation avec Claude afin de travailler sur la mémoire de PFE, la présentation, un one-pager, ou toute question qui touche le "quoi" et le "comment" du produit.

---

## 1. Identité du projet

| Élément | Valeur |
|---|---|
| **Nom** | Athlora |
| **Tagline** | Plateforme trilingue de tourisme sportif en Algérie |
| **URL production** | https://athlora-livid.vercel.app |
| **URL admin** | https://athlora-livid.vercel.app/admin/login |
| **Repo GitHub** | mohamed-cheiikh/athlora |
| **Cliente / opérations** | Khadidja Zaraa |
| **Développeur** | Mohamed Tahar Cheikh — cheikhmohamedtahar@gmail.com |
| **Cadre** | PFE (Projet de Fin d'Études) → startup |
| **Date de livraison V1** | Décembre 2026 |
| **Statut actuel** | ✅ En production, données réelles, auto-deploy GitHub → Vercel |

---

## 2. Vision & objectif V1

### Objectif V1
Livrer un **MVP fonctionnel en production** couvrant 3 villes algériennes (Alger · Oran · Mostaganem) qui démontre :
- La centralisation d'événements sportifs, activités et hébergements.
- Un back-office complet pour que la cliente puisse opérer **sans intervention du développeur**.
- Un support natif trilingue FR · AR · EN avec RTL complet pour l'arabe.
- Une architecture qui peut passer à l'échelle (N villes, N utilisateurs) sans refonte.

### Positionnement produit
- **Trois pôles complémentaires** : événements · activités · hébergements.
- Modèle **hybride** : contenu modéré par l'admin + contributions publiques via `/proposer`.
- Expérience **mobile-first**, mais responsive desktop/tablette/mobile.

### Pourquoi 3 villes au lancement ?
- Permet de **démontrer la fonctionnalité** avec des données réelles.
- Structure technique prête pour **N villes** (l'admin peut ajouter sans intervention dev).
- Alger (capitale) + Oran (2ᵉ ville) + Mostaganem (ancrage local, proche de la cliente).

---

## 3. Stack technique détaillée

### Frontend
| Technologie | Version | Rôle |
|---|---|---|
| **Next.js** | 16.4.6 | Framework React, App Router, Server Components |
| **React** | 19.3.0 | UI + Server Actions + `useActionState` |
| **TypeScript** | 5 (strict mode) | Type safety 100% |
| **Tailwind CSS** | v4 | Styling utility-first + tokens de design |
| **next-intl** | v4 | i18n trilingue FR/AR/EN avec routing |
| **Framer Motion** | 14 | Animations (hero, dashboard, panneaux) |
| **Lucide React** | 1.80 | Icônes cohérentes |
| **shadcn/ui** | (admin) | Composants admin stylés |
| **Leaflet** | 1.9.4 | Carte interactive OpenStreetMap |

### Backend & données
| Technologie | Rôle |
|---|---|
| **Neon Postgres** | BDD serverless, branches dev/prod séparées |
| **Drizzle ORM** | Schéma TypeScript, migrations, requêtes typées |
| **driver neon-http** | Connexion HTTP sans pooler (idéal Vercel) |
| **jose** | JWT signing (session admin) |
| **bcryptjs** | Hash mots de passe |
| **Zod** v4 | Validation côté serveur sur 100% des mutations |
| **Vercel Blob** | Stockage images (OIDC, 5 MB max) |
| **Vercel AI Gateway** | Génération hero images (optionnel) |

### Infrastructure
| Service | Rôle |
|---|---|
| **Vercel** | Hosting, auto-deploy GitHub, variables env, OIDC |
| **GitHub** | Dépôt source, auto-trigger Vercel |
| **Neon** | 2 branches : `dev` (développement) + `main` (prod) |
| **OpenStreetMap** | Tiles carte (zéro coût, zéro clé API) |
| **Google Maps** | Lien externe sur fiches détail (pas d'embed, pas de clé) |

### Tests & qualité
| Outil | Usage |
|---|---|
| **Playwright** 1.65 | Tests E2E (10 scénarios smoke) |
| **ESLint** v9 | 0 erreur, warnings préexistants OK |
| **tsc --noEmit** | Typecheck 0 erreur |

### Pourquoi ces choix ?
- **Next.js 16** : App Router stable, Server Components natifs, Server Actions pour sécurité, intégration Vercel optimale.
- **Neon** : Postgres serverless avec branches git-like, parfait pour dev/prod isolés.
- **next-intl** : solution i18n la plus mature pour App Router, support RTL natif.
- **Auth maison** (pas Clerk/Auth0) : pas de dépendance externe, un seul admin V1, pas d'overkill, apprentissage côté PFE.
- **Vercel Blob** : OIDC natif, pas de clés API à gérer.
- **Leaflet + OSM** : zéro coût, pas de clé API Google Maps, souverain.

---

## 4. Architecture logicielle

### Couches
```
src/
├── app/                  # Routes Next.js (App Router)
│   ├── [locale]/         # Site public (fr/ar/en)
│   └── admin/            # Back-office
├── components/           # Composants UI
│   ├── admin/            # Spécifiques admin
│   ├── common/           # Partagés (Gallery, ShareButtons, TagsList...)
│   ├── filters/          # Filtres clients catalogues
│   └── home/             # Hero, CityMap...
├── db/
│   └── schema.ts         # Schéma Drizzle (10 tables)
├── i18n/                 # next-intl config
├── lib/
│   ├── actions/          # Server Actions (écritures)
│   │   ├── admin/        # Toutes exigent requireAdmin()
│   │   └── public/       # Rate-limited
│   ├── auth/             # session.ts + require-admin.ts
│   ├── queries/          # Lectures BDD (séparées des écritures)
│   ├── validation/       # Schémas Zod (partagés client/serveur)
│   ├── places.ts         # Helper places restantes
│   ├── csv.ts            # Export CSV (UTF-8 BOM)
│   └── safe-url.ts       # Whitelist URLs
├── messages/             # fr.json, ar.json, en.json
└── proxy.ts              # Middleware Next.js 16 (i18n + guard admin)
```

### Principes
1. **Server Components par défaut**. `"use client"` seulement si interactivité (formulaires, filtres, animations).
2. **Server Actions** pour toutes les mutations. Cookie httpOnly + `await requireAdmin()` au début de chaque action admin.
3. **`import "server-only"`** dans `lib/queries/` et `lib/actions/` pour empêcher toute fuite côté client.
4. **Zod** sur tous les inputs (formulaires publics + admin + propositions).
5. **Classes Tailwind logiques uniquement** (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start/end`) — jamais `ml-`, `mr-`, etc. — pour que l'arabe RTL fonctionne sans effort.
6. **Pas de `dangerouslySetInnerHTML`** sur contenu utilisateur.
7. **Cache & revalidation** : ISR + `revalidatePath('/', 'layout')` après chaque mutation admin.

---

## 5. Modèle de données

### 10 tables + 8 enums

| Table | Rôle |
|---|---|
| `admins` | Comptes administrateurs (bcrypt) |
| `evenements` | Fiches événements |
| `activites` | Fiches activités (sport + tourisme) |
| `hebergements` | Fiches hébergements |
| `demandes_reservations` | Requêtes de réservation (visiteurs) |
| `messages_contact` | Messages du formulaire contact |
| `propositions` | Contributions publiques via `/proposer` |
| `parametres` | Paramètres site (hero, contact, réseaux) |
| `rate_limits` | Rate limiting (IP + action + timestamp) |
| `activites_hebergements_proches` | Associations (jointures many-to-many) |

### Champs trilingues
Chaque fiche a 3 variantes pour le titre et la description :
- `titre_fr` (ou `nom_fr`) **obligatoire**
- `titre_ar` **recommandé** (bonne pratique)
- `titre_en` **optionnel** (fallback FR si vide)

### Champs communs
- `slug` : généré automatiquement depuis le titre FR
- `image` : URL Vercel Blob
- `galerie: string[]` : max 4 photos additionnelles (JSONB)
- `tags: string[]` : max 10 tags slug-validated (JSONB, ajouté en Phase 19)
- `zone` : ville (string libre, mais V1 restreint à Alger/Oran/Mostaganem via seed)
- `publie: boolean`
- `created_at`, `updated_at`

### Champs spécifiques
- **Événements** : `date`, `places_max`, `sport`, `maps_url`
- **Activités** : `categorie` (sport | tourisme), `sous_categorie`, `places_max`, `prix`
- **Hébergements** : `type` (hotel | gite | appart...), `commodites: string[]`, `prix_nuit`

### Migrations
- `0000_wild_inhumans.sql` — schéma initial
- `0001` — ajout `admins` (si séparée)
- `0002` — propositions
- `0003_fat_maginty.sql` — `places_max` sur activités
- `0004_short_darkhawk.sql` — colonnes `tags` × 3 entités

---

## 6. Features livrées — site public

### Accueil (`/[locale]`)
- Header responsive (logo + nav + sélecteur langue)
- Hero carousel photo + scroll reveal (Framer Motion)
- **Carte Leaflet interactive** avec 3 pins (Alger/Oran/Mostaganem) + compteur par ville + popup cliquable
- Section "Événements à la une" (3 prochains évènements)
- Section "Activités à la une"
- Section "Hébergements à la une"
- Section "Valeurs"
- Footer dynamique (contact + réseaux depuis `parametres`)

### Catalogue événements (`/[locale]/evenements`)
- Grille de cards (responsive)
- **Filtres URL** : `?zone=`, `?sport=`, `?periode=`, `?tag=`, `?q=`
- **Barre de recherche texte** avec debounce 350 ms, icône loupe, bouton clear
- **Pagination server-side**
- Empty state localisé

### Catalogue activités
Idem + onglet sport / tourisme.

### Catalogue hébergements
Idem + filtre type.

### Page détail (3 types)
- Hero image + galerie 4 photos (lightbox fullscreen custom, nav flèches + clavier)
- **Badge "Places restantes"** (3 états : vert / orange pulse / rouge "complet")
- Vue trilingue avec fallback FR
- Prix, dates, horaires, commodités
- **Boutons partage** (WhatsApp, Facebook, X, copie lien)
- **Pills tags** cliquables → filtrent le catalogue
- Formulaire de réservation (désactivé si complet)
- Lien Google Maps
- Section "Hébergements proches" (si événement/activité) via `activites_hebergements_proches`
- JSON-LD `Event` ou `LodgingBusiness` pour SEO

### Page `/proposer`
Contribution publique anonyme en 3 types (switcher animé) :
- Événement / Activité / Hébergement
- Upload image Vercel Blob (optionnel)
- Validation Zod serveur
- Honeypot + rate limit anti-spam
- Enregistrement en `propositions` → revue admin

### Page `/contact`
Formulaire simple → `messages_contact`

### Métadonnées SEO
- `generateMetadata` par page
- `/robots.txt` (exclut `/admin`, `/api`)
- `/sitemap.xml` dynamique (pages × 3 locales)
- `alternates.languages` (hreflang fr/ar/en/x-default)
- OG images sur fiches détail
- JSON-LD Event + LodgingBusiness

---

## 7. Features livrées — back-office admin

### Login (`/admin/login`)
- Email + mot de passe
- JWT signé (jose) → cookie httpOnly
- **Rate limit** (DB) + protection timing attack (bcrypt dummy hash)
- **SESSION_SECRET** obligatoire (throw si < 32 chars)

### Dashboard (`/admin`)
- **6 KPI cards** : événements, activités, hébergements, demandes, messages, propositions
- **Bannière "Action requise"** (masquée si tout à 0) avec 3 pills cliquables
- **Panneau droit** : dernières demandes + dernières propositions
- **Widget "Événements bientôt complets"** (ratio ≥ 80%, barre de progression)
- Animations Framer Motion

### CRUD × 3 (événements / activités / hébergements)
- **Liste** : grille 3 colonnes de cards, image hero 16:9, badges top-start/end, couleur par entité :
  - Événements → gradient orange `#FF5E00`
  - Activités → gradient bleu `#2563EB`
  - Hébergements → gradient navy `#0A1B3A`
- Recherche + filtre publié/masqué + compteurs par statut
- Opacité 80% sur cards masquées
- **Formulaire** :
  - Sections FR / AR / EN avec badge "EN manquant"
  - Upload image principale (5 MB max, MIME check)
  - **Galerie** (max 4) : composant `GalerieInput` (thumbs + bouton X + tuile +)
  - **Tags** : composant `TagsInput` (pills editable, slug validation `a-z0-9_-`)
  - Localisation (lat/lng + helper "coller URL Google Maps → extraction auto")
  - Zod validation + état retourné
- Toggle publish + delete inline

### Demandes (`/admin/demandes`)
- Cards teintées amber/emerald/rose selon statut
- Avatar initiales, dates relatives
- Filtre statut (en_attente / confirmé / refusé)
- 3 boutons action inline (gradient émeraude cinétique sur confirmer)
- **Export CSV** (UTF-8 BOM, Excel FR)

### Propositions (`/admin/propositions`)
- Même design que demandes
- Bouton **"Approuver"** : copie la proposition dans l'entité correspondante en masqué
- Bouton **"Refuser"** : archive
- Export CSV avec colonnes aplaties + colonne `data_json` brute

### Messages (`/admin/messages`)
- Badge "Nouveau" sur non lus
- Mark-lu individuel + mark-all-lu
- Export CSV

### Settings (`/admin/settings`)
- Sidebar tabs : Accueil / Contact / Réseaux
- **Preview hero bilingue (FR + AR) live** sur carte navy
- Helper géoloc : coller URL Google Maps → extraction auto lat/lng + lien "Prévisualiser"
- Icônes brand SVG inline (Facebook, Instagram, TikTok, YouTube)
- Toast succès/erreur auto-dismiss 3.5s
- Validation serveur Zod + client live

### Transverses
- Sidebar avec **badges orange** sur demandes/propositions/messages (compteurs live)
- Breadcrumb + bouton "Voir le site public"
- Layout mobile responsive
- Charte Athletic Velocity partout

---

## 8. Features transverses

### Trilingue FR · AR · EN
- Fichiers `messages/fr.json`, `messages/ar.json`, `messages/en.json` (mêmes clés)
- Fallback FR si champ EN/AR vide (helper `pick(locale, fr, ar, en)`)
- URLs : `/fr/...` sans préfixe (ou `/`) · `/ar/...` · `/en/...`
- `<html lang>` et `<dir>` dynamiques
- Polices : Plus Jakarta Sans (latin) + Noto Naskh Arabic (arabe)

### RTL pour l'arabe
- Classes Tailwind **logiques uniquement** (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`)
- Audits réguliers via agent `rtl-reviewer` (tool interne)
- Numéros, dates, URLs : `<bdi dir="ltr">` pour éviter les problèmes de bidi

### Anti-spam
- **Honeypot** `_hp: z.literal("")` invisible sur tous les formulaires publics
- **Rate limit** 3 requêtes / 10 min par IP (table `rate_limits`)

### Images
- Upload Vercel Blob (OIDC, pas de clés)
- Validation MIME + extension whitelist + taille max 5 MB
- Hostname whitelist pour URLs externes (`*.public.blob.vercel-storage.com`)
- `next/image` partout pour optimization

### Places disponibles
- Helper `attachPlaces()` agrège `demandes.statut='confirme'` par cible
- Calcule `placesPrises`, `placesRestantes`, `complet`, `dernieresPlaces` (seuil < 5)
- Badge coloré sur cards + pages détail
- Formulaire désactivé automatiquement si complet
- Widget admin "Bientôt complets" (≥ 80%)

### Partage social
- 4 cibles : WhatsApp, Facebook, X/Twitter, copie de lien
- Icônes SVG inline, animations hover, retour visuel sur copie (2s)
- Sur les 3 pages détail

### Vercel AI Gateway
- Script `npm run gen:hero` pour générer les images hero via AI
- Modèles accessibles sans clés API par provider

---

## 9. Sécurité

### Mesures livrées
| Zone | Protection |
|---|---|
| **Auth** | bcrypt + JWT jose + cookie httpOnly + `SESSION_SECRET` ≥ 32 chars enforced |
| **Login** | rate limit DB + bcrypt dummy (timing attack) + email normalisé |
| **Sessions** | httpOnly, SameSite, Secure en prod |
| **Server Actions admin** | `await requireAdmin()` au début (proxy = redirection optimiste seulement) |
| **Formulaires publics** | honeypot + rate limit IP + Zod serveur |
| **Upload images admin** | MIME whitelist + extension + taille max 5 MB |
| **URLs utilisateur** | `safeHttpUrl()` refuse `javascript:`, `data:`, `mailto:` |
| **URLs images propositions** | hostname whitelist (`*.public.blob.vercel-storage.com`) |
| **XSS** | pas de `dangerouslySetInnerHTML` sur contenu utilisateur, JSON-LD échappé |
| **HTTP headers** | `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` |
| **BDD** | TLS, branches isolées, pas de `drizzle-kit push` en prod |

### V2 — findings reportés (acceptables en V1)
- Rate-limit login en BDD (bypass possible via `x-forwarded-for` forgé)
- CSP header absent
- JWT sans `aud`/`iss`, sans révocation
- Rolling session (prolonger auto)
- MFA admin

---

## 10. Métriques & chiffres

| Mesure | Valeur |
|---|---|
| **Phases livrées** | 19 (0 → 18 + livraison + prod) |
| **Nombre de commits** | ~50+ (voir `git log`) |
| **Tables BDD** | 10 |
| **Migrations SQL** | 5 (0000 → 0004) |
| **Enums** | 8 |
| **Locales** | 3 (fr, ar, en) |
| **Pages publiques** | 9 types × 3 langues = 27 routes virtuelles |
| **Routes admin** | 18 |
| **Composants React** | ~40+ (admin + public + commons) |
| **Server Actions** | ~25+ |
| **Queries BDD** | ~30+ |
| **Schémas Zod** | ~15 |
| **Tests Playwright** | 10/10 ✅ |
| **Dépendances prod** | 16 |
| **URL prod** | athlora-livid.vercel.app |
| **Déploiement** | auto GitHub → Vercel (~20-30s) |

---

## 11. Chronologie complète

### Phase 0 — Préparation
Structure dossiers, Claude settings, skills, agents, Next.js initialisé.

### Phase 1 — Fondations
next-intl v4 configuré, layout `[locale]` lang/dir dynamique, polices arabe, Header/Footer bilingues, tokens Tailwind v4, auth helpers.

### Phase 2 — Base de données
Schéma Drizzle 10 tables + 8 enums, migration Neon dev, seed 6 événements + 8 activités + 6 hébergements, admin:create script.

### Phase 3 — Pages publiques
Composants cartes, filtres clients, 8 pages (accueil + catalogues + détails + contact), `generateMetadata` partout.

### Phase 4 — Formulaires
4 schémas Zod, rate limit sliding window, 4 Server Actions, 4 composants formulaire client avec `useActionState`.

### Phase 5a — Admin auth + dashboard + CRUD événements
Login, sidebar 7 entrées, dashboard 5 stats, formulaire événements avec upload Blob.

### Phase 5b — Admin CRUD complet
Activités + hébergements + demandes + messages + settings. typecheck 0 erreur.

### Phase 6 — QA
Audit RTL (0 classe physique), sécurité (headers, pas de dangerouslySetInnerHTML), SEO (robots, sitemap, hreflang, JSON-LD).

### Phase 7 — Production push + HANDOVER
Next.js maj, deploy-prod.sh, migration Neon prod, GitHub push, HANDOVER.md, admin mobile responsive.

### Phase 8 — Polish & stabilité
`next/font` auto-hébergé, favicon SVG, carousel hero + scroll reveal, fix Vercel Blob OIDC, PostCSS unifié, `serverActions.bodySizeLimit = 5mb`.

### Phase 9 — Rebrand Athletic Velocity
FigCraft MCP + règles UI, logo officiel intégré partout, dashboard redesigned, v2 Pro Header + Split Hero + QuickSearchBar.

### Phase 10 — Propositions + locale EN + AI Gateway
Table propositions, page `/proposer` switcher 3 types, admin dashboard de revue, locale EN sur site + admin, Vercel AI Gateway pour hero images.

### Phase 11 — Admin Pro Refactor
Dashboard 6 KPI + propositions, settings refonte complète (tabs sidebar, preview hero bilingue, helper géoloc, icônes brand), i18n EN sur toutes les fiches.

### Phase 12 — Recherche texte
Param `?q=` sur 3 catalogues, ILIKE sur 4 colonnes, debounce 350 ms, empty state localisé.

### Phase 13 — Export CSV admin
UTF-8 BOM, séparateur `;`, 3 route handlers protégés, propositions avec colonnes aplaties.

### Phase 14 — Notifications dashboard
Badges orange sidebar (demandes + messages), bannière "Action requise" sur dashboard, helper `getSidebarCounters()`.

### Phase 15 — Galerie photos
Max 4 photos par fiche, composant `GalerieInput` admin, composant `Gallery` + lightbox public, pas de migration BDD.

### Phase 16 — Sécurité hardening
SESSION_SECRET enforced, imageUrl whitelist, MIME upload admin, `safeHttpUrl()` helper.

### Phase 17 — Places disponibles
Migration 0003 (`places_max` activités), helper `attachPlaces()`, badge 3 états, formulaire désactivé si complet, champ `/proposer`, widget admin.

### Phase 18 — Refonte UI admin 6 listes
`AdminListHeader`, `AdminEmptyState`, `StatusBadge`, cartes teintées, grids 3 colonnes avec couleurs par entité, dates relatives.

### Phase 19 — Social share + Carte Leaflet + Tags + README
`ShareButtons`, `CityMap` Leaflet + OSM (zéro clé API), migration 0004 (`tags` × 3), `TagsInput` + `TagsList`, filtre URL `?tag=`, README professionnel.

### Livraison
Guide admin + Mémo technique + Guide client AR (PDF).

### Prod
Rotation credentials Neon, admin créée (Khadidja), seed prod, auto-deploy GitHub branché, 15 URLs smoke testées 200.

---

## 12. Déploiement & environnements

### Variables environnement
| Variable | Rôle | Type |
|---|---|---|
| `DATABASE_URL` | Neon pool URL | Secret |
| `DATABASE_URL_UNPOOLED` | Neon direct URL (migrations) | Secret |
| `SESSION_SECRET` | ≥ 32 chars JWT signing | Secret |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob OIDC | Secret (auto) |
| `AI_GATEWAY_API_KEY` | Vercel AI Gateway (optionnel) | Secret |
| `NEXT_PUBLIC_SITE_URL` | URL canonical | Public |

### Branches
- `master` — branche principale (= prod)
- Pas de branches feature long-terme (petits commits directs sur master)

### Pipeline
1. `git push origin master`
2. Vercel détecte via GitHub App → build auto
3. Prebuild : `npm ci`
4. Build : `next build` (~20-30s)
5. Deploy : routes servies via Fluid Compute Node.js

### Rollback
`vercel rollback` ou re-pousser un commit précédent.

---

## 13. État prod actuel

- **URL** : https://athlora-livid.vercel.app
- **BDD prod** : 6 événements · 8 activités · 6 hébergements · 1 admin (Khadidja) · 3 paramètres
- **Credentials Neon** : rotés après seed, sur Vercel comme Secret
- **Auto-deploy** : GitHub → Vercel branché
- **Smoke tests** : 15 URLs testées, toutes 200/307 ✅

---

## 14. Évolutions V2 — non livrées

### Techniques
- MFA admin (TOTP)
- CSP header strict
- JWT avec `aud`/`iss` + révocation
- Rolling session
- Rate-limit login hors BDD (Redis/KV)
- Notifications email (Resend — manquait un domaine vérifié)

### Fonctionnelles
- Paiement intégré (Stripe + CIB/EDHAHABIA Algérie)
- Avis & notes utilisateurs
- Système de favoris (compte visiteur)
- Newsletter (double opt-in)
- Calendrier événements (vue mois)
- Filtres avancés (prix range, rating)
- App mobile React Native (partage TypeScript)
- Chat visiteur ↔ organisateur
- Multi-admin avec rôles (super-admin / modérateur)
- Dashboard analytics (visites, conversions)

### Business
- Commission sur réservations
- Featured listings payants
- Abonnement premium organisateurs/hébergeurs
- Expansion géographique (Tunisie, Maroc)

---

## 15. Comment utiliser ce document avec Claude

**Collage initial** : copie l'intégralité de ce doc dans ta première requête à Claude, suivi d'une consigne :

> "Voici le contexte complet du projet Athlora. Je travaille sur [mémoire de PFE / présentation / one-pager / X]. [Ta demande précise]. Base-toi strictement sur les faits ci-dessus — n'invente rien, demande si une info manque."

**Pour la mémoire PFE** : utilise les sections 3 à 11 pour la partie technique et architecture.
**Pour la présentation** : utilise la section 1 (identité), 2 (vision), 6-8 (features phares), 9-10 (sécurité + chiffres), 11 (chronologie en bullets).
**Pour un one-pager** : condense les sections 1, 2, 6-8, 10.
