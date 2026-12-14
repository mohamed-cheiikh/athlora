# QA Soutenance — Checklist Athlora

> À dérouler **la veille** de la soutenance PFE. Durée totale ~30-45 min.
> Tout doit être ✅ avant de monter sur scène.

---

## A. Vérifications techniques locales (5 min)

```bash
cd C:\Users\cheik\Desktop\athlora
git status                              # doit être clean
git log --oneline -5                    # confirme le dernier commit
npm run typecheck                       # 0 erreur attendu
npm run lint                            # 0 erreur, warnings OK
npm run build                           # 0 erreur attendu
```

- [ ] `git status` = clean
- [ ] typecheck 0 erreur
- [ ] lint 0 erreur (warnings préexistants OK)
- [ ] build réussit

---

## B. Tests E2E Playwright (3 min)

```bash
npm test
```

- [ ] 10/10 tests verts
- [ ] Si un test rouge → inspecter `playwright-report/index.html`

---

## C. Smoke prod — 20 URLs clés (10 min)

Ouvrir chaque URL, **vérifier visuellement** que ça charge correctement.

### Public — accueil (3 langues)
- [ ] https://athlora-livid.vercel.app → redirige `/fr`
- [ ] https://athlora-livid.vercel.app/fr
- [ ] https://athlora-livid.vercel.app/ar (direction RTL, police arabe OK)
- [ ] https://athlora-livid.vercel.app/en

### Catalogues
- [ ] /fr/evenements (filtres zone/sport, recherche `?q=trail`)
- [ ] /fr/activites
- [ ] /fr/hebergements
- [ ] /ar/evenements (RTL complet)
- [ ] /en/activites

### Détail (prendre une fiche existante)
- [ ] /fr/evenements/[slug] (image hero, badge places, galerie, share, tags, Google Maps)
- [ ] /fr/activites/[slug]
- [ ] /fr/hebergements/[slug]

### Pages spéciales
- [ ] /fr/proposer (switcher 3 types fonctionne, champ places visible)
- [ ] /fr/contact

### Admin
- [ ] /admin/login (connexion fonctionne)
- [ ] Dashboard (6 KPI, bannière "Action requise" si items)
- [ ] /admin/evenements → une liste de cartes orange
- [ ] /admin/activites → cartes bleues
- [ ] /admin/hebergements → cartes navy
- [ ] /admin/demandes (filtre statut)
- [ ] /admin/propositions
- [ ] /admin/messages
- [ ] /admin/settings (preview hero bilingue live)

### Infra
- [ ] /robots.txt
- [ ] /sitemap.xml (contient fiches FR + AR + EN)

---

## D. Features à démontrer en live durant la soutenance (10 min)

### Scénario 1 — Parcours visiteur FR
1. Ouvrir `/fr`
2. Montrer le hero, la carte Leaflet avec les 3 pins → cliquer sur Alger
3. Aller sur une fiche événement
4. Montrer galerie + lightbox + partage WhatsApp + tags cliquables
5. Remplir le formulaire de réservation jusqu'à "success"

### Scénario 2 — RTL arabe
1. Changer la langue en haut → AR
2. Vérifier que le texte s'inverse correctement
3. Montrer qu'un numéro de téléphone reste LTR dans un bloc RTL

### Scénario 3 — Proposition publique
1. Aller sur `/fr/proposer`
2. Switcher entre évènement/activité/hébergement
3. Remplir un faux événement, uploader une image, soumettre

### Scénario 4 — Admin complet
1. Se connecter sur `/admin/login`
2. Montrer le dashboard avec KPI et bannière
3. Aller sur Propositions, approuver la proposition de scénario 3 → ça crée un évènement masqué
4. Éditer cet événement, remplir titre AR/EN, publier
5. Retourner sur `/fr/evenements` → le nouvel événement apparaît
6. Montrer `/admin/demandes` → trouver la réservation du scénario 1
7. Changer son statut à "confirmé" → badge "Places" du public se met à jour
8. Exporter CSV → ouvrir dans Excel pour montrer le format

### Scénario 5 — Settings
1. `/admin/settings`
2. Modifier le hero FR, montrer la preview live bilingue
3. Coller une URL Google Maps, montrer l'extraction auto lat/lng

---

## E. Documents à avoir sous la main (physique ou tablette)

- [ ] `docs/RAPPORT.md` imprimé (ou ouvert) — phases 0 → 19
- [ ] `docs/GUIDE-CLIENT-AR.pdf` — à donner à la cliente
- [ ] `docs/MEMO-TECHNIQUE.md` — pour les questions techniques du jury
- [ ] `docs/GUIDE-ADMIN.md` — si le jury demande la doc utilisateur
- [ ] README GitHub ouvert sur le dépôt

---

## F. Préparation PPT / présentation orale (en amont)

Suggestions de slides si pas encore prêt :

1. **Titre** — Athlora, plateforme de tourisme sportif en Algérie
2. **Problématique** — le gap entre sport local et tourisme digital
3. **Solution** — V1 : 3 villes, 3 types d'offres, workflow complet
4. **Démo live** (scénarios 1-5 ci-dessus)
5. **Stack technique** — Next.js 16 + Neon + Vercel (justifier chaque choix)
6. **Architecture** — Server/Client Components, Server Actions, i18n
7. **Sécurité** — bcrypt, httpOnly, rate limit, whitelist images
8. **Chiffres** — 19 phases, X lignes de code, 10 tables BDD, 3 langues
9. **Évolutions V2** — MFA, CSP, notifications email, mobile app
10. **Remerciements**

---

## G. Pièges classiques à anticiper

### Technique
- **"Pourquoi Next.js 16 ?"** → App Router stable, Server Components natifs, i18n natif via next-intl, Server Actions pour sécurité, intégration Vercel optimale, React 19 avec `useActionState`.
- **"Pourquoi Neon et pas MySQL/MongoDB ?"** → Postgres serverless, branches dev/prod séparées, connexion HTTP sans pooler, parfait pour Vercel.
- **"Pourquoi pas une app mobile ?"** → V1 = web PWA-ready, V2 envisagée en React Native pour partage du code TS.
- **"Comment vous gérez les 3 langues ?"** → next-intl v4, fichiers JSON par locale, champs BDD titre_fr/ar/en, helper `pick()` avec fallback FR, clés toujours identiques entre fichiers.
- **"RTL ?"** → `dir` dynamique sur `<html>`, classes Tailwind logiques (`ms-`, `me-`, `ps-`, `pe-`) jamais physiques (`ml-`, `mr-`).
- **"Comment vous bloquez les bots ?"** → honeypot + rate limit 3 req / 10 min / IP, Zod côté serveur, aucune confiance côté client.

### Fonctionnel
- **"Pourquoi pas de paiement en ligne ?"** → V1 : les organisateurs gèrent eux-mêmes le paiement après contact. V2 prévue avec Stripe/CIB.
- **"Pourquoi 3 villes seulement ?"** → données seed ciblées pour la démo PFE, mais toute l'architecture supporte N villes (l'admin peut ajouter sans limite).
- **"Carte sans Google Maps ?"** → OpenStreetMap + Leaflet, zéro coût, zéro clé API, données publiques. Google Maps utilisé seulement comme lien externe.

### Questions piège
- **"Si Vercel ferme ?"** → Next.js est open-source, déploiement possible sur Netlify / self-host Docker. Neon idem (ou export SQL vers Supabase/RDS).
- **"Votre code est propre ?"** → TypeScript strict, ESLint 0 erreur, Playwright 10/10, Server Components par défaut, Server Actions pour les mutations, pas de `any`.
- **"Vous testez quoi ?"** → smoke tests sur les parcours critiques (login admin, soumission form, affichage catalogue FR/AR/EN).

---

## H. Backup plan si le Wifi coupe

- [ ] Ouvrir l'app en local via `npm run dev` **avant** la soutenance (http://localhost:3000)
- [ ] Captures d'écran des parcours clés dans `docs/screenshots/` (prendre maintenant si pas encore fait)
- [ ] PDF client arabe sur USB
- [ ] Code sur disque dur local (pas uniquement GitHub)

---

## État attendu après ce checklist : tout coché ✅ → prêt pour soutenance.
