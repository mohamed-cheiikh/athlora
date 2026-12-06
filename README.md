<div align="center">
  <img src="public/images/logo-horizontal.png" alt="Athlora" width="320" />

  <h1>Athlora — L'Algérie se vit en mouvement</h1>

  <p><strong>Plateforme trilingue de tourisme sportif pour l'Algérie.</strong><br/>
  Évènements sportifs, expériences outdoor et hébergements partenaires, en FR · AR · EN.</p>

  <p>
    <a href="https://athlora-livid.vercel.app">🌐 Démo en ligne</a> ·
    <a href="docs/GUIDE-ADMIN.md">📘 Guide admin</a> ·
    <a href="docs/MEMO-TECHNIQUE.md">⚙️ Mémo technique</a>
  </p>
</div>

---

## À propos

**Athlora** est une plateforme qui rassemble en un seul endroit les évènements sportifs,
les activités & expériences et les hébergements sélectionnés à travers l'Algérie.
Le projet réunit les personnes, les expériences et les lieux pour permettre à chacun
de découvrir, d'explorer et de profiter pleinement de tout ce que le pays a à offrir —
bien au-delà de l'ordinaire.

**V1 — 3 villes** : Alger · Oran · Mostaganem.
L'espace admin permet d'étendre à n'importe quelle ville ensuite.

**Statut** : Production · [athlora-livid.vercel.app](https://athlora-livid.vercel.app)

---

## Fonctionnalités principales

### Côté public
- 🏃 **Catalogue d'évènements sportifs** (trails, marathons, courses, compétitions) avec filtres ville · sport · période · recherche texte
- 🧭 **Activités sport & tourisme** (randonnée, kayak, visites guidées) avec onglets sport/tourisme
- 🏨 **Hébergements partenaires** (hôtels, auberges, motels) avec commodités et tarifs
- 📝 **Formulaires de demande** (inscription évènement, réservation activité/hébergement, contact)
- 💡 **Page `/proposer`** : les visiteurs peuvent suggérer un évènement, une activité ou un hébergement
- 🎯 **Places disponibles** en temps réel avec 3 états : places restantes · dernières places · complet
- 🖼️ **Galerie photos** (jusqu'à 4 par fiche) avec lightbox plein écran
- 🗺️ **Lien Google Maps direct** sur chaque fiche (pas d'API key requise)
- 🌍 **Trilingue FR · AR · EN** avec support RTL pour l'arabe

### Côté admin
- 🔐 **Authentification maison** (bcryptjs + JWT via jose, cookie httpOnly 7 jours, rate-limit login)
- 📊 **Dashboard** avec 6 KPI, bannière "Action requise", widget "Évènements bientôt complets"
- 🔔 **Notifications in-app** : badges colorés sur Propositions / Demandes / Messages
- ✏️ **CRUD complet** pour évènements, activités, hébergements (formulaires bilingues FR/AR/EN)
- 📥 **Modération des propositions publiques** (approuver / refuser avec motif)
- 📋 **Gestion des demandes** et messages avec filtres statut
- 📤 **Export CSV** sur les 3 listes admin (demandes, propositions, messages)
- ⚙️ **Paramètres du site** (hero bilingue, contact, réseaux sociaux) avec validation live

---

## Stack technique

| Couche | Techno |
|--------|--------|
| **Framework** | [Next.js 16.4](https://nextjs.org/) · App Router · TypeScript strict · Turbopack |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) · tokens `@theme` · classes logiques (ms/me/ps/pe) |
| **UI Admin** | [shadcn/ui](https://ui.shadcn.com/) · [Framer Motion](https://www.framer.com/motion/) · [lucide-react](https://lucide.dev/) |
| **Base de données** | [Neon Postgres](https://neon.tech/) · [Drizzle ORM](https://orm.drizzle.team/) |
| **Auth** | Maison · bcryptjs (cost 12) · [jose](https://github.com/panva/jose) HS256 |
| **i18n** | [next-intl v4](https://next-intl-docs.vercel.app/) · `localePrefix: "as-needed"` |
| **Images** | [Vercel Blob](https://vercel.com/storage/blob) · OIDC auto-détecté |
| **Formulaires** | Server Actions · [Zod](https://zod.dev/) · React 19 `useActionState` |
| **Anti-spam** | Honeypot invisible + rate-limit 3 hits/10 min par IP |
| **Tests E2E** | [Playwright](https://playwright.dev/) |
| **IA** | [Vercel AI Gateway](https://vercel.com/ai-gateway) pour la génération des images hero |
| **Hébergement** | [Vercel](https://vercel.com/) · auto-deploy depuis GitHub |

---

## Démarrage rapide

### Prérequis

- **Node.js 26 LTS** (ou ≥ 22)
- Un compte **Neon** (branche dev provisionnée)
- Un compte **Vercel** (pour Blob + hébergement)

### Installation

```bash
git clone https://github.com/mohamed-cheiikh/athlora.git
cd athlora
npm install
```

### Variables d'environnement

Copier `.env.example` vers `.env.local` et remplir :

```env
DATABASE_URL="postgresql://…-pooler…/neondb?sslmode=require"
DATABASE_URL_UNPOOLED="postgresql://…/neondb?sslmode=require"
SESSION_SECRET="…"                 # openssl rand -base64 32
BLOB_READ_WRITE_TOKEN="vercelblob_…"
NEXT_PUBLIC_SITE_URL="https://athlora.com"
```

### Base de données

```bash
npm run db:migrate        # Applique les migrations Drizzle
npm run db:seed           # Peuple la BDD avec les données de démo (20+ fiches)
npm run admin:create "Nom" "email@athlora.com" "motDePasseFort"
```

### Dev server

```bash
npm run dev               # http://localhost:3000 (Turbopack)
```

---

## Commandes utiles

| Commande | Rôle |
|----------|------|
| `npm run dev` | Dev server avec Turbopack |
| `npm run build` | Build de production |
| `npm run typecheck` | Vérification TypeScript (sans émission) |
| `npm run lint` | ESLint |
| `npm run db:generate` | Génère une migration SQL depuis le schéma Drizzle |
| `npm run db:migrate` | Applique les migrations en attente |
| `npm run db:studio` | Drizzle Studio sur http://localhost:4983 |
| `npm run db:seed` | Peuple la BDD avec les données de démo |
| `npm run db:clean-test` | Purge les entrées de test Playwright |
| `npm run admin:create` | Crée un compte admin (bcrypt cost 12) |
| `npm run test:e2e` | Lance Playwright en headless |

---

## Architecture

```
src/
├── app/
│   ├── [locale]/              # Site public (FR/AR/EN)
│   │   ├── evenements/        # + [slug] détail
│   │   ├── activites/         # + [slug] détail
│   │   ├── hebergements/      # + [slug] détail
│   │   ├── proposer/          # Propositions publiques
│   │   └── contact/
│   ├── admin/
│   │   ├── login/             # Auth
│   │   ├── (protected)/       # requireAdmin() sur toutes les routes
│   │   │   ├── evenements/    # CRUD avec grid de cartes
│   │   │   ├── activites/     # CRUD
│   │   │   ├── hebergements/  # CRUD
│   │   │   ├── demandes/      # Gestion des réservations
│   │   │   ├── propositions/  # Modération publique
│   │   │   ├── messages/      # Boîte de contact
│   │   │   └── settings/      # Paramètres site
│   │   └── api/export/        # Route handlers CSV
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── admin/                 # AdminListHeader, StatusBadge, forms
│   ├── cards/                 # EventCard, ActivityCard, StayCard
│   ├── common/                # Gallery, PlacesBadge
│   ├── filters/               # Barres de recherche + filtres
│   ├── forms/                 # Formulaires publics
│   ├── home/                  # Hero, QuickSearchBar, carousel
│   └── layout/                # Header, Footer
├── db/
│   └── schema.ts              # 11 tables + 8 enums
├── i18n/                      # routing, navigation, request
├── lib/
│   ├── actions/               # Server Actions (admin + public)
│   ├── auth/                  # Session JWT + requireAdmin
│   ├── queries/               # Lecture BDD
│   ├── validation/            # Schémas Zod
│   ├── csv.ts                 # Helper export
│   ├── places.ts              # Calcul places restantes
│   └── safe-url.ts            # Validation URL
└── proxy.ts                   # ⚠️ PAS middleware.ts (Next.js 16)

docs/
├── GUIDE-ADMIN.md             # Manuel utilisateur final
├── MEMO-TECHNIQUE.md          # Référence développeur
├── LOG.md                     # Journal des 18 phases
├── RAPPORT.md                 # État par phases
├── PLAN.md                    # Spec initiale
└── HANDOVER.md                # Passation session Claude
```

---

## Sécurité

- 🔒 **Toutes les Server Actions admin** commencent par `requireAdmin()` (proxy = redirect optimiste seulement)
- 🔐 **SESSION_SECRET** validé au boot (throw si absent ou < 32 chars)
- 🛡️ **Honeypot + rate-limit** sur les 4 formulaires publics (3 hits / 10 min par IP)
- 📝 **Validation Zod** côté serveur sur 100% des Server Actions publiques
- 🧼 **Pas de `dangerouslySetInnerHTML`** sur contenu utilisateur · descriptions en `whitespace-pre-line`
- 🔑 **URLs** validées : `imageUrl` restreint au domaine Vercel Blob · `siteWeb` / `mapsUrl` refusent `javascript:` / `data:`
- 📷 **Upload images** : MIME + extension whitelist + 5 MB max · path aléatoire
- 🛑 **Pas de SQL concaténé** · tout via Drizzle paramétré
- 🍪 **Cookie session** : httpOnly + Secure (prod) + SameSite=Lax + 7 jours
- 🚫 **Timing attack fermée** sur login (bcrypt dummy pour emails inexistants)

Audit sécurité pré-production réalisé par agent dédié → 2 findings critiques + 2 moyens corrigés avant mise en production.

---

## Déploiement

Le repo est branché sur Vercel avec auto-deploy depuis GitHub.
**`git push origin master` déploie automatiquement en production** (build ~20-30s).

Procédure détaillée dans [`docs/MEMO-TECHNIQUE.md`](docs/MEMO-TECHNIQUE.md#5-procédure-de-déploiement-production).

---

## Captures d'écran

<div align="center">

### Site public — Accueil
![Accueil](public/images/logo-horizontal.png)

### Dashboard admin
Voir sur [athlora-livid.vercel.app/admin](https://athlora-livid.vercel.app/admin/login)

</div>

---

## Statut du projet

Développé comme **projet de fin d'études startup** (livraison décembre 2026).

- ✅ **18 phases** de développement complétées
- ✅ **Site en production** avec données réelles
- ✅ **Documentation complète** (guide admin + mémo technique)
- ✅ **Tests E2E** Playwright 10/10 verts
- ✅ **Sécurité auditée** avant mise en production

Feuille de route V2 disponible dans [`docs/MEMO-TECHNIQUE.md`](docs/MEMO-TECHNIQUE.md#9-évolutions-non-livrées-pour-v2).

---

## Auteur

**Mohamed Tahar Cheikh**
- GitHub : [@mohamed-cheiikh](https://github.com/mohamed-cheiikh)
- Email : mohamed.cheikh@tassili.ai

---

## Licence

Projet propriétaire — tous droits réservés.
Ce code est fourni dans le cadre du livrable de fin d'études.
Pour toute utilisation ou partenariat, contacter l'auteur.
