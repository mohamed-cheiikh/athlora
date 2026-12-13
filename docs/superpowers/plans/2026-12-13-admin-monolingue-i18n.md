# Admin monolingue + langue dashboard (FR/AR/EN) — plan d'implémentation

> **Pour l'implémenteur :** Exécuter en natif dans la session actuelle. Suivre les tâches dans l'ordre. Lint + typecheck + build après chaque tâche.

**Goal :** Rendre le dashboard admin multilingue (FR/AR/EN pour l'UI, FR/AR pour le contenu) et transformer les formulaires d'admin pour ne saisir qu'une seule langue de contenu par entité (comme la page `/proposer`).

**Architecture :**
- Cookie `admin_locale` pilote la langue de l'UI admin, avec un sélecteur dans le sidebar.
- Chaque formulaire de création/édition d'entité (événement, activité, hébergement) a un sélecteur « Langue du contenu » (FR | AR). Les champs affichés sont génériques (`titre`, `description`…). À l'enregistrement, les valeurs sont écrites dans les colonnes `_fr` ou `_ar` selon la langue choisie, l'autre côté restant `null`.
- Les colonnes FR actuellement `NOT NULL` passent à `nullable` via migration Drizzle.
- Le helper `pickLocalized` renvoie la langue demandée, ou à défaut la langue disponible (AR si FR vide, et vice-versa).
- La validation de proposition écrit dans les bonnes colonnes selon `proposition.locale` (actuellement bug : met tout dans `_fr`).

**Tech Stack :** Next.js 16 App Router, next-intl v4, Drizzle (neon-http), bcryptjs/jose (auth existante), Tailwind v4.

**Spec :** CLAUDE.md + conversation du 2026-12-13 avec Mohamed. Décisions clés :
- UI admin : FR + AR + EN.
- Contenu : FR + AR seulement (pas de colonnes EN à ajouter ; les colonnes `titreEn`/`nomEn` existantes restent, sans alimentation nouvelle).
- Admin saisit UNE langue par entité, pas les deux.
- Visiteur FR voit le contenu FR ; si vide, voit l'AR avec `dir="rtl"`. Symétrique pour AR.
- Pas d'EN sur le site public (CLAUDE.md : « Plateforme bilingue FR/AR »).
- Données existantes bilingues : on les garde telles quelles.

## Global Constraints

- Next.js 16 : `params`, `searchParams`, `cookies()`, `headers()` sont **asynchrones**, toujours `await`.
- Proxy : `src/proxy.ts` (pas `middleware.ts`). Ne pas y mettre d'auth, c'est optimiste.
- Toute action admin commence par `await requireAdmin()`.
- Classes Tailwind logiques uniquement (`ms/me`, `ps/pe`, `start/end`, `text-start/end`). Jamais `ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*`, `text-left`, `text-right`.
- Pas de texte d'interface en dur dans l'admin : tout passe par `messages/{fr,ar,en}.json` sous namespace `admin.*`.
- Migrations : `npm run db:generate` puis `npm run db:migrate`, après validation humaine. Jamais `drizzle-kit push`.
- Après chaque tâche : `npm run lint && npm run typecheck && npm run build` doivent passer.
- Commits : format `feat:` / `fix:` / `chore:`. **Pas de mention Claude ni Co-Authored-By**.
- Server Components par défaut ; `"use client"` seulement si interactivité nécessaire.
- Pas de `dangerouslySetInnerHTML`.
- Jamais lire `.env` / `.env.local`.

## Review Focus

Cinq classes d'entrées que la spec implique mais qu'aucune tâche ne couvre explicitement avec un test, les plus susceptibles de casser :

1. **Entité créée en AR seule, visiteur FR arrive** → doit voir le contenu AR avec `dir="rtl"` et `lang="ar"` sur le bloc, pas une page vide ni un titre vide. Test dans Task 1 (`pickLocalized`) + Task 5 (public display).
2. **Migration sur données existantes** (événements/activités/hébergements déjà en BD avec FR+AR remplis) → aucune donnée perdue, `NOT NULL`→nullable n'efface rien. Test manuel dans Task 1.
3. **Admin passe de FR à AR en plein milieu d'un formulaire d'édition** → le picker de langue de contenu doit préserver les valeurs saisies côté client ou prévenir l'admin d'une perte. Choix retenu : prévenir avec `confirm()` avant de switch si le formulaire est modifié. Test dans Task 4.
4. **Admin UI en EN, ouvre un formulaire d'entité** → le picker « langue du contenu » n'affiche QUE FR / AR (pas EN). Le défaut = FR. Test dans Task 4.
5. **Admin valide une proposition soumise en AR** → les champs doivent partir dans `titreAr`/`descriptionAr`/`lieuAr`, pas dans `_fr`. Test dans Task 7.

---

## Task 1 : Migration DB + pickLocalized fallback bidirectionnel

**Files :**
- Modify : `src/db/schema.ts` (lignes 50, 53, 87, 90, 121, 124 — rendre les colonnes FR nullable)
- Modify : `src/lib/i18n/pick.ts`
- Create : `drizzle/0006_admin_monolingue_fr_nullable.sql` (via `db:generate`)
- Create : `drizzle/meta/0006_snapshot.json` (via `db:generate`)
- Test : `src/lib/i18n/__tests__/pick.test.ts` (nouveau — tests unitaires simples sans runner)

**Interfaces :**
- Produces : `pickLocalized(locale, fr, ar, en)` — retourne la langue demandée si non vide, sinon la première langue non vide disponible (AR, puis FR, puis EN), sinon chaîne vide.

- [ ] **Step 1.1 : Modifier `src/db/schema.ts`**

Enlever `.notNull()` des colonnes suivantes :
- `evenements.titreFr` (ligne 50)
- `evenements.descriptionFr` (ligne 53)
- `activites.titreFr` (ligne 87)
- `activites.descriptionFr` (ligne 90)
- `hebergements.nomFr` (ligne 121)
- `hebergements.descriptionFr` (ligne 124)
- Dans `const localisation` (ligne 25) : `lieuFr` devient `varchar({ length: 200 })` sans `.notNull()`.

- [ ] **Step 1.2 : Générer la migration**

```bash
npm run db:generate
```

Expected : nouveau fichier `drizzle/0006_*.sql` contenant uniquement des `ALTER TABLE ... ALTER COLUMN ... DROP NOT NULL`.

- [ ] **Step 1.3 : Faire valider la migration par Mohamed avant de l'appliquer**

Afficher le contenu du SQL généré, demander confirmation, puis :

```bash
npm run db:migrate
```

- [ ] **Step 1.4 : Mettre à jour `pickLocalized`**

Signature identique : `pickLocalized(locale: string, fr?: string | null, ar?: string | null, en?: string | null): string`.

Logique :
```
if locale = ar et ar non vide → ar
if locale = en et en non vide → en
if locale = fr et fr non vide → fr
sinon, fallback dans l'ordre : fr → ar → en → ""
```

- [ ] **Step 1.5 : Ajuster la signature pour accepter `fr` nullable**

Le premier paramètre `fr` était `string` requis — passer à `string | null | undefined` car les colonnes FR deviennent nullables. Tous les call-sites existants restent valides (TypeScript acceptera `string` dans `string | null | undefined`).

- [ ] **Step 1.6 : Vérifier**

```bash
npm run typecheck
npm run build
```

- [ ] **Step 1.7 : Commit**

```bash
git add src/db/schema.ts src/lib/i18n/pick.ts drizzle/
git commit -m "feat(db): colonnes FR nullable + pickLocalized fallback bidirectionnel"
```

---

## Task 2 : Infra UI admin — cookie `admin_locale` + helper serveur

**Files :**
- Create : `src/lib/admin/locale.ts`
- Create : `src/lib/actions/admin/set-admin-locale.ts`

**Interfaces :**
- Produces :
  - `getAdminLocale(): Promise<"fr" | "ar" | "en">` — lit le cookie `admin_locale`, défaut `"fr"`.
  - `setAdminLocaleAction(locale: "fr" | "ar" | "en"): Promise<void>` — Server Action qui pose le cookie puis `revalidatePath("/admin", "layout")`.

- [ ] **Step 2.1 : Créer `src/lib/admin/locale.ts`**

```ts
import "server-only";
import { cookies } from "next/headers";

export type AdminLocale = "fr" | "ar" | "en";
export const ADMIN_LOCALES: readonly AdminLocale[] = ["fr", "ar", "en"];
export const ADMIN_LOCALE_COOKIE = "admin_locale";

export async function getAdminLocale(): Promise<AdminLocale> { /* à implémenter */ }
```

Implémenter la lecture du cookie avec `await cookies()`, fallback `"fr"` si valeur absente ou invalide.

- [ ] **Step 2.2 : Créer `src/lib/actions/admin/set-admin-locale.ts`**

Server Action qui :
1. `await requireAdmin()`
2. Valide `locale` contre `ADMIN_LOCALES`
3. Pose le cookie `admin_locale` (httpOnly=false pour permettre lecture client si besoin, path `/admin`, maxAge 1 an)
4. `revalidatePath("/admin", "layout")`

- [ ] **Step 2.3 : Vérifier**

```bash
npm run typecheck
```

- [ ] **Step 2.4 : Commit**

```bash
git add src/lib/admin/locale.ts src/lib/actions/admin/set-admin-locale.ts
git commit -m "feat(admin): cookie admin_locale + helper serveur FR/AR/EN"
```

---

## Task 3 : Traductions UI admin + composant switcher

**Files :**
- Modify : `messages/fr.json` (ajouter namespace `admin`)
- Modify : `messages/ar.json` (ajouter namespace `admin`)
- Modify : `messages/en.json` (ajouter namespace `admin`)
- Create : `src/components/admin/LocaleSwitcher.tsx` (client component)
- Modify : `src/components/admin/AdminNav.tsx` (utilisation des traductions + intégration du switcher)
- Modify : `src/app/admin/(protected)/layout.tsx` (passer locale + `dir` au layout)

**Interfaces :**
- Consumes (de Task 2) : `getAdminLocale()`, `setAdminLocaleAction(locale)`.
- Produces : clé `admin.*` dans les 3 fichiers de traduction pour la navigation, les en-têtes de section, les labels de formulaire communs (Enregistrer, Annuler, etc.).

- [ ] **Step 3.1 : Ajouter le namespace `admin` dans les 3 JSON**

Clés minimales nécessaires pour cette tâche :
- `admin.nav.dashboard`, `admin.nav.events`, `admin.nav.activities`, `admin.nav.lodgings`, `admin.nav.propositions`, `admin.nav.requests`, `admin.nav.messages`, `admin.nav.settings`, `admin.nav.publicSite`, `admin.nav.logout`, `admin.nav.main`, `admin.nav.connected`.
- `admin.locale.label`, `admin.locale.fr`, `admin.locale.ar`, `admin.locale.en`.

Traduction AR : ex. `admin.nav.events = "الأحداث"`, `admin.nav.dashboard = "لوحة التحكم"`.
Traduction EN : ex. `admin.nav.events = "Events"`, `admin.nav.dashboard = "Dashboard"`.

- [ ] **Step 3.2 : Créer `LocaleSwitcher.tsx`**

Client component qui affiche 3 boutons FR/AR/EN. Au clic, appelle `setAdminLocaleAction` via un formulaire d'action, ou via `startTransition` + action directe.

Style cohérent avec le sidebar foncé (texte slate, actif = `bg-white/15 text-white`).

- [ ] **Step 3.3 : Refactorer `AdminNav.tsx`**

Remplacer les libellés en dur par `useTranslations("admin.nav")`. Le composant devient client (il l'est déjà avec `"use client"`), donc utiliser `useTranslations` de `next-intl`.

Insérer `<LocaleSwitcher currentLocale={locale} />` entre le header et la navigation.

Passer `locale` via props depuis le layout.

- [ ] **Step 3.4 : Mettre à jour `src/app/admin/(protected)/layout.tsx`**

```ts
const locale = await getAdminLocale();
const dir = locale === "ar" ? "rtl" : "ltr";
```

Wrapper les enfants dans un div `<div lang={locale} dir={dir}>` et passer `locale` à `<AdminNav>`.

Comme la racine `/admin` n'est pas sous `[locale]`, utiliser `NextIntlClientProvider` localement pour fournir les messages à `AdminNav`. Loader les messages avec `getMessages({ locale })` de `next-intl/server`.

- [ ] **Step 3.5 : Vérifier**

```bash
npm run lint
npm run typecheck
npm run build
```

Test manuel : naviguer vers `/admin`, cliquer FR/AR/EN, l'UI change de langue et le sidebar passe en RTL quand AR.

- [ ] **Step 3.6 : Commit**

```bash
git add messages/ src/components/admin/ src/app/admin/\(protected\)/layout.tsx
git commit -m "feat(admin): selecteur de langue FR/AR/EN dans le sidebar admin"
```

---

## Task 4 : Formulaires admin monolingues

**Files :**
- Modify : `src/components/admin/EvenementForm.tsx` (lignes 73-92 principalement)
- Modify : `src/components/admin/ActiviteForm.tsx`
- Modify : `src/components/admin/HebergementForm.tsx`
- Create : `src/components/admin/ContentLocalePicker.tsx` (client component)

**Interfaces :**
- Consumes (de Task 2) : `AdminLocale`, `getAdminLocale()`.
- Produces : chaque formulaire émet un champ caché `contentLocale` (`"fr"` | `"ar"`) en plus des champs renommés (`titre`, `description`, `programme`, `conditions`, `lieu`, `duree`, `equipement`, `nom`).

- [ ] **Step 4.1 : Créer `ContentLocalePicker.tsx`**

Client component qui affiche 2 pastilles « Français » / « العربية ». Reçoit `defaultValue` et `onChange`, maintient un input caché `name="contentLocale"`.

Au switch, si le formulaire parent a été modifié, afficher `confirm("Changer de langue effacera les champs saisis. Continuer ?")`. Pour détecter la modification : écouter `input` sur le formulaire parent (via `useRef` et `addEventListener` dans un `useEffect`).

- [ ] **Step 4.2 : Refactorer `EvenementForm.tsx`**

- Supprimer les 3 sections `Contenu (Français)` / `المحتوى (عربي)` / `English content` (lignes 73-92).
- Remplacer par UNE section « Contenu » contenant `<ContentLocalePicker ... />` + champs génériques : `titre`, `description`, `programme`, `conditions`.
- `defaultValue` des champs : `event?.titreFr ?? event?.titreAr ?? ""` (idem autres champs, en passant par `pickLocalized` si importable, sinon direct).
- `defaultValue` du picker : celle déterminée par — si `event?.titreAr && !event?.titreFr` alors `"ar"`, sinon `"fr"` ; en création : valeur retournée par `getAdminLocale()` si ∈ {fr,ar}, sinon `"fr"`.
- Idem pour la section « Localisation » : remplacer `Lieu FR *` + `الموقع بالعربية` par un seul champ `lieu` dont le `dir` suit `contentLocale`.
- Gérer le `dir` des inputs via un state React partagé avec le picker (via contexte local ou prop drilling — le form est client).

- [ ] **Step 4.3 : Refactorer `ActiviteForm.tsx`**

Mêmes principes. Champs touchés : `titre`, `description`, `duree`, `equipement`, `lieu`.

- [ ] **Step 4.4 : Refactorer `HebergementForm.tsx`**

Mêmes principes. Champs touchés : `nom`, `description`, `lieu`.

- [ ] **Step 4.5 : Mettre à jour les pages `/new` et `/[id]/edit`**

Dans `src/app/admin/(protected)/{evenements,activites,hebergements}/new/page.tsx` et `[id]/edit/page.tsx`, passer `defaultContentLocale` au formulaire en lisant `getAdminLocale()` (converti en `"fr" | "ar"` avec fallback FR si EN).

- [ ] **Step 4.6 : Vérifier**

```bash
npm run lint
npm run typecheck
npm run build
```

Test manuel : ouvrir `/admin/evenements/new`, voir UN seul set de champs, basculer le picker FR↔AR, vérifier que `dir` change.

- [ ] **Step 4.7 : Commit**

```bash
git add src/components/admin/ src/app/admin/\(protected\)/evenements/ src/app/admin/\(protected\)/activites/ src/app/admin/\(protected\)/hebergements/
git commit -m "feat(admin): formulaires monolingues FR ou AR par entite"
```

---

## Task 5 : Server actions respectent `contentLocale`

**Files :**
- Modify : `src/lib/actions/admin/evenements.ts` (fonction `formToInsert`)
- Modify : `src/lib/actions/admin/activites.ts`
- Modify : `src/lib/actions/admin/hebergements.ts`

**Interfaces :**
- Consumes : `FormData` avec `contentLocale` (`"fr"` | `"ar"`) + champs génériques (`titre`, `description`, etc.).
- Produces : écriture dans `titreFr`/`descriptionFr`/`lieuFr`/… si `contentLocale === "fr"`, sinon dans `titreAr`/… L'autre côté reste `null`.

- [ ] **Step 5.1 : Modifier `evenements.ts::formToInsert`**

Récupérer `const locale = fd.get("contentLocale") === "ar" ? "ar" : "fr";`.

Remplacer :
```ts
titreFr:       fd.get("titreFr")?.toString().trim() ?? "",
titreAr:       fd.get("titreAr")?.toString().trim() || null,
```
par :
```ts
const titre = fd.get("titre")?.toString().trim() ?? "";
// ...
titreFr: locale === "fr" ? titre : null,
titreAr: locale === "ar" ? titre : null,
```

Idem pour `description`, `programme`, `conditions`, `lieu`. Le champ `titreEn` reste à `null`.

La génération de slug utilise `titre` directement (pas `titreFr`).

- [ ] **Step 5.2 : Mêmes modifications dans `activites.ts`**

Champs : `titre`, `description`, `duree`, `equipement`, `lieu`.

- [ ] **Step 5.3 : Mêmes modifications dans `hebergements.ts`**

Champs : `nom`, `description`, `lieu`.

- [ ] **Step 5.4 : Vérifier**

```bash
npm run lint
npm run typecheck
npm run build
```

Test manuel bout-en-bout : créer un événement en AR → voir dans Neon Studio que `titreAr` est rempli et `titreFr` est `NULL` ; visiter `/ar/evenements/<slug>` → titre AR affiché ; visiter `/fr/evenements/<slug>` → titre AR affiché (fallback) avec `dir="rtl"` et `lang="ar"`.

- [ ] **Step 5.5 : Commit**

```bash
git add src/lib/actions/admin/evenements.ts src/lib/actions/admin/activites.ts src/lib/actions/admin/hebergements.ts
git commit -m "feat(admin): actions ecrivent dans _fr ou _ar selon contentLocale"
```

---

## Task 6 : Badge de langue dans les listes admin + `dir`/`lang` dans les cartes publiques

**Files :**
- Modify : `src/app/admin/(protected)/evenements/page.tsx` (ajout badge locale par ligne)
- Modify : `src/app/admin/(protected)/activites/page.tsx`
- Modify : `src/app/admin/(protected)/hebergements/page.tsx`
- Verify + fix si besoin : fichiers du site public qui affichent titre/description (cartes et pages de détail).

**Interfaces :**
- Produces : affichage d'un pill `FR` ou `AR` à côté du titre dans chaque ligne admin, dérivé de `titreFr !== null ? "FR" : "AR"` (ou l'équivalent pour hébergement avec `nomFr`).

- [ ] **Step 6.1 : Ajouter le badge dans la liste événements**

Dans la cellule titre, après le texte, un `<span>` avec classes `text-[10px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600`.

- [ ] **Step 6.2 : Idem dans liste activités et hébergements**

- [ ] **Step 6.3 : Auditer le rendu public pour `lang`/`dir` sur contenu fallback**

Chercher les composants qui utilisent `pickLocalized` et affichent le texte. Pour chaque bloc où la langue affichée peut différer de la locale de la page, ajouter `lang={textLocale} dir={textLocale === "ar" ? "rtl" : "ltr"}` sur le bloc englobant (titre, description, lieu).

Créer un helper `src/lib/i18n/resolve.ts` si pertinent :
```ts
export function resolveTextLocale(locale: string, fr?: string | null, ar?: string | null): "fr" | "ar" {
  if (locale === "ar" && ar) return "ar";
  if (locale === "fr" && fr) return "fr";
  return fr ? "fr" : "ar";
}
```

- [ ] **Step 6.4 : Vérifier**

```bash
npm run lint
npm run typecheck
npm run build
```

- [ ] **Step 6.5 : Commit**

```bash
git add src/app/admin/\(protected\)/ src/lib/i18n/ src/components/
git commit -m "feat: badge langue admin + dir/lang corrects sur fallback public"
```

---

## Task 7 : Approbation de proposition respecte `proposition.locale`

**Files :**
- Modify : `src/lib/actions/admin/propositions.ts` (fonction `approvePropositionAction`, lignes 65-112)

- [ ] **Step 7.1 : Réécrire la branche `evenement`**

Lire `const locale = proposition.locale;` (ligne existante dans la table `propositions`).

Remplacer :
```ts
titreFr: titre,
descriptionFr: s(data, "description") ?? "",
lieuFr: s(data, "lieu") ?? "",
```
par :
```ts
titreFr:       locale === "fr" ? titre : null,
titreAr:       locale === "ar" ? titre : null,
descriptionFr: locale === "fr" ? (s(data, "description") ?? "") : null,
descriptionAr: locale === "ar" ? (s(data, "description") ?? null) : null,
lieuFr:        locale === "fr" ? (s(data, "lieu") ?? "") : null,
lieuAr:        locale === "ar" ? (s(data, "lieu") ?? null) : null,
```

Idem pour les branches `activite` et `hebergement`.

- [ ] **Step 7.2 : Vérifier**

```bash
npm run lint
npm run typecheck
npm run build
```

Test manuel : via `/proposer?locale=ar`, soumettre une proposition en arabe ; depuis `/admin/propositions`, l'approuver ; vérifier que l'événement créé a `titreAr` rempli et `titreFr` à `NULL`.

- [ ] **Step 7.3 : Commit**

```bash
git add src/lib/actions/admin/propositions.ts
git commit -m "fix(propositions): approve respecte proposition.locale pour FR/AR"
```

---

## Task 8 : Journal + rapport

**Files :**
- Modify : `docs/LOG.md`
- Modify : `docs/RAPPORT.md`

- [ ] **Step 8.1 : Ajouter entrée dans `docs/LOG.md`**

Date 2026-12-13 + résumé en 3-4 lignes des changements : migration BD, UI admin 3 langues, formulaires monolingues, bug fix approve-proposition.

- [ ] **Step 8.2 : Mettre à jour `docs/RAPPORT.md`**

Marquer les items correspondants comme faits dans la phase concernée (admin / i18n).

- [ ] **Step 8.3 : Commit**

```bash
git add docs/LOG.md docs/RAPPORT.md
git commit -m "docs: journal admin monolingue + i18n dashboard"
```

---

## Ordre d'exécution récapitulatif

1. Task 1 — BD + pick (**attendre validation humaine pour `db:migrate`**).
2. Task 2 — infra cookie locale.
3. Task 3 — switcher + traductions UI admin.
4. Task 4 — formulaires monolingues.
5. Task 5 — server actions.
6. Task 6 — badges admin + dir/lang public.
7. Task 7 — fix approve.
8. Task 8 — journal.

## Risques à surveiller pendant l'exécution

- Si `getMessages({ locale })` de `next-intl/server` demande une config absente dans `src/i18n.ts`, prévoir d'adapter la config pour supporter la locale côté admin (hors routes `[locale]`).
- Si le linter se plaint du `confirm()` en SSR, s'assurer que `ContentLocalePicker` est bien `"use client"`.
- Vérifier que `revalidatePath("/admin", "layout")` dans `setAdminLocaleAction` suffit à rafraîchir le sidebar sans vider l'historique du formulaire en cours.
