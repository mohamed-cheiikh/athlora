# Athlora — Mémo technique

> Pour un développeur qui reprend le projet. Pour l'utilisation admin, voir `GUIDE-ADMIN.md`.

---

## 1. Stack

| Couche | Techno | Détail |
|--------|--------|--------|
| Framework | **Next.js 16.4.6** | App Router, TypeScript strict, Turbopack |
| CSS | Tailwind CSS v4 | Tokens `@theme` dans `src/app/globals.css`. **Classes logiques obligatoires** (`ms/me/ps/pe/start/end`) — jamais `ml/mr/pl/pr/left/right` |
| i18n | next-intl v4 | `localePrefix: "as-needed"` → FR `/evenements`, AR `/ar/evenements`, EN `/en/evenements` |
| Base de données | Neon Postgres | Driver `neon-http` (pas de transaction interactive — utiliser `db.batch([])`) |
| ORM | Drizzle | `casing: "snake_case"`. Schéma : `src/db/schema.ts` |
| Auth admin | Maison | `bcryptjs` (cost 12) + `jose` HS256 7 jours · cookie `athlora_session` httpOnly |
| Images | Vercel Blob | `@vercel/blob` · OIDC auto-détecté en prod |
| Formulaires | Server Actions + Zod | Validation server + client via `useActionState` React 19 |
| Anti-spam | Honeypot + rate-limit | Honeypot `_hp: z.literal("")` · 3 hits/10 min via table `rate_limits` |
| Maps | **Lien direct Google Maps** | Pas d'embed, pas d'API key : `https://www.google.com/maps/search/?api=1&query=lat,lng` |
| IA hero images | Vercel AI Gateway | `npm run gen:hero` → Flux 3 Image, ~0,21 $ par génération |
| Tests | Playwright | `e2e/smoke.spec.ts` · `npm run db:clean-test` pour purger |
| Node | 26.x LTS | |

---

## 2. Arborescence clé

```
src/
├── app/
│   ├── [locale]/                    # Site public (FR/AR/EN)
│   │   ├── evenements/              # + [slug] détail
│   │   ├── activites/               # + [slug] détail
│   │   ├── hebergements/            # + [slug] détail
│   │   ├── proposer/                # Propositions publiques
│   │   └── contact/
│   ├── admin/
│   │   ├── login/page.tsx
│   │   ├── (protected)/             # Routes avec requireAdmin()
│   │   │   ├── layout.tsx           # Sidebar + protection
│   │   │   ├── evenements/          # CRUD
│   │   │   ├── activites/           # CRUD
│   │   │   ├── hebergements/        # CRUD
│   │   │   ├── demandes/
│   │   │   ├── propositions/
│   │   │   ├── messages/
│   │   │   └── settings/
│   │   └── api/
│   │       └── export/
│   │           ├── demandes/route.ts
│   │           ├── propositions/route.ts
│   │           └── messages/route.ts
│   ├── sitemap.ts
│   ├── robots.ts
│   └── layout.tsx                   # Root layout
├── components/
│   ├── admin/                       # Forms CRUD, DashboardOverview, SettingsLayout, GalerieInput, AdminNav
│   ├── cards/                       # EventCard, ActivityCard, StayCard
│   ├── common/
│   │   └── Gallery.tsx              # Lightbox public
│   ├── filters/                     # EventFilters, ActivityFilters, StayFilters (recherche + filtres)
│   ├── forms/                       # EventRegistrationForm, BookingActivityForm, BookingStayForm, ContactForm
│   ├── home/                        # Hero, QuickSearchBar, AboutSection, HeroCarousel
│   ├── layout/                      # Header, Footer
│   └── propose/
├── db/
│   └── schema.ts                    # 11 tables + 8 enums
├── i18n/                            # routing.ts, navigation.ts, request.ts
├── lib/
│   ├── actions/
│   │   ├── admin/                   # evenements, activites, hebergements, demandes, messages, propositions, settings, logout, upload-image
│   │   └── public/                  # register-event, book-activity, book-stay, send-message, propose-*
│   ├── auth/                        # session.ts, require-admin.ts
│   ├── queries/
│   │   ├── admin/                   # dashboard, evenements, activites, hebergements, demandes, messages, propositions
│   │   └── (public queries à la racine)
│   ├── validation/                  # Schémas Zod partagés
│   ├── i18n/pick.ts                 # Helper pickLocalized(locale, fr, ar, en)
│   ├── csv.ts                       # Helper export
│   └── rate-limit.ts
├── proxy.ts                         # ⚠️ PAS middleware.ts (Next.js 16)
└── db/index.ts                      # Drizzle client singleton

docs/
├── CLAUDE.md                        # Instructions pour l'IA
├── PLAN.md                          # Spec initiale
├── GUIDE-ADMIN.md                   # Guide utilisateur final
├── MEMO-TECHNIQUE.md                # Ce document
├── HANDOVER.md                      # Passation session Claude → session Claude
├── LOG.md                           # Journal d'avancement
└── RAPPORT.md                       # État par phases
```

---

## 3. Variables d'environnement

Référence : `.env.example`. Variables **requises** en prod :

| Variable | Rôle | Où la récupérer |
|----------|------|-----------------|
| `DATABASE_URL` | Connexion runtime Neon (poolée) | Neon dashboard → branche prod → Connection string pooled |
| `DATABASE_URL_UNPOOLED` | Connexion migration Drizzle | Neon dashboard → branche prod → direct connection |
| `SESSION_SECRET` | Signature cookies JWT admin | `openssl rand -base64 32` — **32+ chars obligatoire** |
| `BLOB_READ_WRITE_TOKEN` | Upload images | Vercel Dashboard → Storage → Blob → Token. En prod Vercel, OIDC auto-détecté — la var n'est plus nécessaire |
| `NEXT_PUBLIC_SITE_URL` | URL canonique pour SEO/sitemap | Ex: `https://athlora.com` |

**Optionnelles** :
| Variable | Rôle |
|----------|------|
| `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY` | Si un jour on ajoute un embed Maps (actuellement non utilisé) |
| `RESEND_API_KEY` + `ADMIN_NOTIFY_EMAIL` | Si on active les notifications email admin (feature non livrée) |
| `AI_GATEWAY_API_KEY` | Pour le script `npm run gen:hero` uniquement |
| `ADMIN_NOM`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Script `npm run admin:create` uniquement — **jamais sur Vercel** |

### Sync Vercel ↔ local

```bash
vercel env pull --yes              # récupère toutes les env vars prod dans .env.local
vercel env add <NAME> production   # ajoute une var (interactif)
vercel env ls                      # liste (ne montre jamais les valeurs)
```

---

## 4. Commandes utiles

### Développement
```bash
npm run dev                 # Dev server Turbopack sur :3000
npm run typecheck           # tsc --noEmit
npm run lint                # ESLint
npm run build               # Build de prod local
```

### Base de données
```bash
npm run db:generate         # Crée une migration SQL depuis le schéma
npm run db:migrate          # Applique les migrations sur la BDD pointée par DATABASE_URL
npm run db:studio           # Drizzle Studio sur http://localhost:4983
npm run db:seed             # Remplit la BDD avec les données de démo
npm run db:clean-test       # Purge les entrées de test Playwright
```

⚠️ **Ne jamais utiliser `drizzle-kit push`** — toujours generate + migrate après validation humaine du SQL.

### Admin
```bash
npm run admin:create <nom> <email> <mdp>
# Ex: npm run admin:create "Khadidja" admin@athlora.com motDePasseFort123
```

### Tests
```bash
npm run test:e2e            # Playwright headless
PLAYWRIGHT_BASE_URL=http://localhost:3000 npx playwright test --project=chromium
```

### Déploiement
```bash
vercel                      # Preview deployment
vercel --prod               # Production deployment
bash scripts/deploy-prod.sh # Script dédié (voir scripts/)
```

---

## 5. Procédure de déploiement production

1. **Branche prod propre**
   ```bash
   git checkout master && git pull
   npm run typecheck && npm run lint && npm run build
   ```

2. **Migration BDD si schéma modifié**
   ```bash
   npm run db:generate                          # Vérifier le SQL généré
   DATABASE_URL="<prod url>" npm run db:migrate # Après validation humaine
   ```

3. **Deploy**
   ```bash
   vercel --prod
   # OU via Git push : Vercel déploie auto depuis master
   ```

4. **Vérifications post-deploy**
   - `curl -I https://athlora.com/` → 200
   - Smoke manual : `/evenements`, `/ar/evenements`, `/en/evenements`
   - Admin login + créer un évènement test (puis supprimer)

5. **Rollback si pépin**
   ```bash
   vercel ls                    # Liste les deployments
   vercel promote <url> --prod  # Promeut un ancien deployment
   ```

---

## 6. Architecture — règles qui ont été prises

### Server/Client
- **Server Components par défaut**, `"use client"` uniquement si interactivité
- **Toutes les écritures BDD** → `src/lib/actions/*` avec `"use server"` et `import "server-only"` dans les queries sensibles
- **Toute Server Action admin commence par `await requireAdmin()`** — le proxy est une redirection optimiste seulement

### Next.js 16 spécifique
- Fichier proxy = `src/proxy.ts` (**pas** `middleware.ts`)
- `params`, `searchParams`, `cookies()`, `headers()` → **toujours `await`**
- **Pas de `cacheComponents` en V1** — on utilise `revalidatePath('/', 'layout')` après chaque mutation admin
- `setRequestLocale(locale)` dans **chaque layout/page** du site public

### i18n
- Clés identiques dans `messages/fr.json` / `ar.json` / `en.json` (actuellement 0 manquant)
- Helper `pickLocalized(locale, fr, ar, en)` avec fallback FR
- Navigation via `@/i18n/navigation`, **jamais** `next/navigation` dans le site public
- `<bdi dir="ltr">` autour des numéros/emails/URLs/dates

### Images
- `next/image` toujours (sauf cards actuelles avec warnings ESLint tolérés)
- Vercel Blob : OIDC auto en prod (`VERCEL_OIDC_TOKEN`) + fallback token local
- `serverActions.bodySizeLimit = 5mb` dans `next.config.ts` (pour les uploads admin)

### Formulaires publics
- Honeypot `_hp` = champ caché vide, si rempli = bot = 400
- Rate limit : table `rate_limits`, 3 hits par IP par fenêtre de 10 min
- Zod côté serveur sur 100% des Server Actions

---

## 7. Services externes

| Service | Compte | Rôle |
|---------|--------|------|
| **GitHub** | github.com/mohamed-cheiikh/athlora | Repo master = prod |
| **Vercel** | `cheikhmohamedtahar-1471s-projects` | Hosting + Blob + Env vars |
| **Neon** | Dashboard Neon | Postgres dev (branch `dev`) + prod (branch `main`) |
| **Vercel AI Gateway** | Via Vercel | Génération hero images (optionnel) |

### Comptes admin actuels
Lister avec :
```bash
npm run db:studio
# → table users_admin
```

---

## 8. Dépannage express

### Build échoue avec "module not found"
```bash
rm -rf .next node_modules
npm install
npm run build
```

### `requireAdmin()` redirige en boucle vers `/admin/login`
- Vérifier que `SESSION_SECRET` **est le même** en prod et local (sinon les cookies signés ne matchent pas)
- Vérifier `document.cookie` dans le navigateur — le cookie doit être présent après login

### Upload image échoue avec `BLOB_READ_WRITE_TOKEN` manquant
- En local : définir `BLOB_READ_WRITE_TOKEN` dans `.env.local`
- En prod Vercel : normalement OIDC prend le relais, sinon ajouter la var manuellement

### Playwright : échecs "test user already exists"
```bash
npm run db:clean-test
```

### Erreur SSL Neon
Vérifier `?sslmode=require` à la fin de la chaîne de connexion.

---

## 9. Évolutions non livrées (pour V2)

| Idée | Pourquoi reportée |
|------|-------------------|
| **Notifications email admin** (Resend) | Nécessite un domaine vérifiable, pas disponible en V1 |
| **Newsletter publique** | Skippée sur décision du client |
| **Compte utilisateur public** (favoris) | Scope V2 |
| **Réservation + paiement** (Stripe / CIB Algérie) | Grosse feature V2, change le modèle de la plateforme |
| **Avis & notes (★)** sur fiches | Scope V2 |
| **Recherche globale cross-catégories** | V2 — la V1 a une recherche par page |
| **Multi-langues BDD complet pour EN** | Actuellement `descriptionEn` manque (uniquement `titreEn/nomEn`) |

---

## 10. Contacts

- **Développeur principal :** Mohamed Tahar Cheikh — mohamed.cheikh@tassili.ai
- **Repo :** github.com/mohamed-cheiikh/athlora
- **Documentation IA :** `CLAUDE.md` + `docs/HANDOVER.md`
