# Briefing startup Athlora — BMC, mémoire startup, pitch

> Ce document est le **compagnon business** du briefing technique. Il contient toutes les réflexions stratégiques, le Business Model Canvas, l'analyse marché, les personas, les concurrents, le modèle de revenus, la roadmap. À copier en contexte Claude quand tu travailles sur la mémoire startup, le BMC détaillé, un pitch deck, un dossier de financement ou un one-pager business.
>
> **⚠️ Note importante** : les chiffres marché précis (taille marché, PIB tourisme) sont marqués `[TODO: rechercher source officielle]`. Remplace-les par des données vérifiables avant usage dans un document final (ONS Algérie, ministère du Tourisme, BIT, Banque mondiale, Statista).

---

## 1. Identité startup

| Élément | Valeur |
|---|---|
| **Nom** | Athlora |
| **Slogan** | Centraliser le tourisme sportif en Algérie |
| **Catégorie** | Marketplace trilingue — Tourisme sportif |
| **Modèle** | B2C + B2B2C (visiteurs + organisateurs/hébergeurs) |
| **Statut juridique cible** | SARL / EURL algérienne (V2) |
| **Site** | https://athlora-livid.vercel.app |
| **Stade** | MVP en production — V1 commerciale non lancée |
| **Fondateur CTO** | Mohamed Tahar Cheikh |
| **Co-fondatrice Opérations** | Khadidja Zaraa |

---

## 2. Problème

### Constat
Le **tourisme sportif** (trail, marathon, randonnée, sports nautiques, trekking, escalade, cyclisme) est **en forte croissance mondiale** (CAGR estimé ~17% selon le secteur marathon/trail — `[TODO: chiffre source]`), mais **l'offre algérienne reste invisible numériquement**.

### Les 5 problèmes identifiés
1. **Fragmentation extrême** : chaque organisateur a sa propre page Facebook/Instagram, aucune centralisation.
2. **Barrière linguistique** : la diaspora et les touristes étrangers (francophones, anglophones) ne trouvent pas de source trilingue fiable.
3. **Opacité de l'information** : prix, dates, places restantes, niveau de difficulté souvent absents ou flous sur les posts sociaux.
4. **Pas de lien événement ↔ hébergement** : un trail à Mostaganem ne propose pas d'hébergements à proximité.
5. **Faible visibilité SEO** : les posts sociaux n'apparaissent pas dans les recherches Google ("trail Oran 2026", "escalade Chréa").

### Qui souffre de ces problèmes ?
- **Les touristes locaux** (jeunes urbains algérois, oranais…) qui veulent des weekends actifs mais ne savent pas où chercher.
- **La diaspora algérienne** (France ~2 M, Canada, Moyen-Orient) qui veut organiser un retour-découverte sportif avec la famille.
- **Les touristes étrangers** (francophones européens, voyageurs arabophones) qui cherchent des activités hors des sentiers battus.
- **Les organisateurs** de courses/activités qui ont une bonne offre mais zéro visibilité numérique organique.
- **Les hébergeurs locaux** (gîtes ruraux, auberges, maisons d'hôtes) qui dépendent uniquement de Booking et Airbnb (commissions 15-20%).

---

## 3. Solution

### Athlora en une phrase
*La plateforme trilingue (FR/AR/EN) qui centralise les événements sportifs, activités et hébergements en Algérie, avec une modération humaine et une architecture mobile-first.*

### Les 3 piliers
1. **Centralisation** — un seul site pour trouver un événement, l'activité qui va avec, et où dormir.
2. **Confiance** — contenu modéré par l'équipe, pas de spam, infos complètes (prix, dates, places).
3. **Accessibilité culturelle** — trilingue natif avec RTL propre pour l'arabe, zéro friction linguistique.

### Ce qui est déjà construit (MVP en prod)
- 3 catalogues complets (événements, activités, hébergements)
- Système de places disponibles en temps réel
- Formulaires de réservation anti-spam
- Back-office opérable sans compétence technique
- Système de contribution publique (`/proposer`) pour grossir le catalogue
- Partage WhatsApp/Facebook/X pour effet viral
- Carte interactive OpenStreetMap
- Export CSV pour compta externe
- 100% responsive mobile

### Ce qu'Athlora **ne fait pas** (volontairement)
- Pas de paiement intégré en V1 (le paiement se fait avec l'organisateur, confiance humaine)
- Pas d'avis utilisateurs en V1 (évite la modération complexe)
- Pas d'app mobile dédiée (web mobile-first suffit en V1)
- Pas de recommandation IA (overkill en V1)

---

## 4. Marché

### Taille du marché algérien
| Indicateur | Valeur | Source |
|---|---|---|
| Population Algérie | ~45 M | ONS |
| Jeunes < 30 ans | ~55% | ONS |
| Pénétration internet | ~70% | Digital 2024 Report |
| Utilisateurs réseaux sociaux | ~26 M | Digital 2024 |
| Touristes internationaux/an | `[TODO: chiffre ministère]` | Ministère Tourisme |
| Marché tourisme intérieur | `[TODO: chiffre ONS]` | ONS |
| Croissance tourisme sportif mondial | ~17% CAGR | Global Market Insights `[TODO: vérifier]` |

### Tendances favorables
- **Conscience santé/fitness** chez les jeunes algériens (explosion des salles de sport).
- **Diaspora en recherche de racines** (voyages de retour pays, découverte régions).
- **Ouverture visa sans visa** pour certains pays (Russie, Chine, etc.) → tourisme étranger en hausse.
- **Politique nationale pro-tourisme** (relance du tourisme intérieur depuis 2020).
- **Essor des trails en Algérie** (Trail de Djurdjura, Ultra-Marathon du Sahara, etc.).
- **Smartphones omniprésents** : 95%+ des utilisateurs internet via mobile.

### Freins / risques marché
- Faible culture du paiement en ligne (CIB, EDHAHABIA en progression mais pas dominantes).
- Chaîne logistique tourisme encore immature (pas d'écosystème type Booking en Algérie).
- Confiance limitée dans les transactions anonymes en ligne.
- Infrastructure internet variable hors grandes villes.

---

## 5. Segments clients (B2C + B2B)

### B2C — Visiteurs
#### Segment 1 — Jeunes urbains actifs
- **Qui ?** 22-35 ans, cadres ou étudiants, Alger/Oran/Constantine.
- **Problème** : "Je veux un weekend actif mais je ne sais pas ce qui se fait ce mois-ci."
- **Canaux** : Instagram, TikTok, Google.
- **Budget** : 5 000 – 30 000 DA par activité.
- **Langue** : FR + AR mélangés.

#### Segment 2 — Diaspora (France, Canada)
- **Qui ?** 30-50 ans, enfants, vivent à l'étranger, retour pays 1-2 fois/an.
- **Problème** : "Je veux faire découvrir l'Algérie à ma famille, avec des activités fiables."
- **Canaux** : recherche Google en français, groupes Facebook diaspora.
- **Budget** : 20 000 – 100 000 DA par séjour.
- **Langue** : FR principalement.

#### Segment 3 — Touristes étrangers (francophones, arabophones)
- **Qui ?** Européens aventure, Moyen-Orient famille, Asiatiques curieux.
- **Problème** : "L'Algérie m'attire mais je ne trouve pas d'info structurée sur quoi faire."
- **Canaux** : Google recherche en EN/FR, guides en ligne.
- **Budget** : 50-200 € par activité.
- **Langue** : EN ou FR.

### B2B — Organisateurs et hébergeurs
#### Segment 4 — Organisateurs d'événements sportifs
- **Qui ?** Associations, clubs, PME événementielles, 100-5000 participants/an.
- **Problème** : "Mes courses se remplissent grâce au bouche à oreille mais je plafonne."
- **Besoin** : visibilité, pré-inscriptions centralisées.
- **Prêts à payer** : commission 5-10% sur inscriptions ou listing featured.

#### Segment 5 — Hébergeurs indépendants
- **Qui ?** Gîtes ruraux, auberges, maisons d'hôtes, pas de chaîne.
- **Problème** : "Je suis sur Booking mais la commission 15% me tue. Et personne ne sait que j'existe pour les sportifs."
- **Besoin** : audience ciblée (pas de touristes "resort"), commission raisonnable.
- **Prêts à payer** : commission 8-10% ou abonnement mensuel 2 000-5 000 DA.

---

## 6. Personas détaillés

### Yasmine — "L'urbaine active"
- 28 ans, ingénieure, Alger-Centre
- Pratique le yoga, veut essayer le trail
- Suit des pages Instagram sport algérien mais trouve l'info fragmentée
- Cherche des weekends sportifs "faciles" (Mostaganem, Chréa, Tipasa)
- Budget : 10 000-25 000 DA
- Canal préféré : Instagram + Google
- **Besoin Athlora** : découvrir des événements à 2-3h de route avec hébergement.

### Karim — "Le diasporien nostalgique"
- 42 ans, ingénieur Paris, 2 enfants, vient 1 fois/an
- Veut que ses enfants connaissent l'Algérie autrement que "vacances chez mamie"
- Cherche des activités famille (randonnée douce, balade chameau, découverte berbère)
- Budget : 80 000-150 000 DA pour le séjour
- Canal préféré : Google FR + recommandations famille
- **Besoin Athlora** : plateforme en français, descriptions complètes, interlocuteur fiable.

### Ahmed — "L'organisateur local"
- 45 ans, prof d'EPS, Mostaganem
- Organise un trail côtier 2 fois/an (~300 participants, bouche à oreille)
- Veut passer à 1000 participants
- Pas de site web, juste une page Facebook
- **Besoin Athlora** : visibilité gratuite d'abord, pré-inscription centralisée, option featured plus tard.

### Fatima — "L'hébergeuse" (futur usage B2B)
- 55 ans, gère un gîte 6 chambres à Tikjda
- 70% Booking, 30% bouche à oreille
- Cherche à toucher la clientèle sport (trailers, skieurs)
- **Besoin Athlora** : visibilité auprès des visiteurs des événements proches, commission raisonnable, pas de surbooking.

---

## 7. Proposition de valeur (UVP)

### Pour les visiteurs
> **"Trouvez, comparez et réservez toutes vos expériences sportives en Algérie, dans votre langue, sans quitter une seule plateforme."**

Bénéfices concrets :
- Gagner du temps (plus besoin de chercher sur 10 pages Facebook).
- Décider en confiance (infos complètes, modérées).
- Associer événement + hébergement en un clic.
- Interface dans leur langue natale (FR/AR/EN).

### Pour les organisateurs
> **"Remplissez vos événements en touchant une audience sportive qualifiée, sans refaire de site, sans dépendre uniquement du bouche à oreille."**

Bénéfices concrets :
- Visibilité SEO que leur page Facebook ne leur donne pas.
- Pré-inscriptions centralisées (CSV export).
- Audience trilingue qui démultiplie le reach.

### Pour les hébergeurs
> **"Attirez une clientèle sportive déjà qualifiée, sans entrer en concurrence avec les grosses OTA, avec une commission raisonnable."**

Bénéfices concrets :
- Clients déjà en recherche (visiteurs d'un événement proche).
- Commission plus basse que Booking (8-10% vs 15-20%).
- Pas de guerre de prix avec les resorts.

---

## 8. Business Model Canvas détaillé

### 1. Segments clients
- **Visiteurs** : jeunes urbains locaux · diaspora · touristes étrangers.
- **Organisateurs** : clubs, associations, PME événementielles.
- **Hébergeurs** : gîtes, auberges, maisons d'hôtes.

### 2. Proposition de valeur
- **Pour visiteurs** : centralisation trilingue + confiance + expérience multi-services (événement + logement).
- **Pour organisateurs** : visibilité SEO + audience qualifiée + pré-inscriptions centralisées.
- **Pour hébergeurs** : clientèle sportive déjà qualifiée + commission raisonnable.

### 3. Canaux
#### Acquisition visiteurs
- SEO (référencement naturel FR/AR/EN).
- Social organique (Instagram, TikTok) — content marketing axé "découvertes".
- Social paid (campagnes ciblées diaspora France/Canada).
- Partenariats médias sportifs (DZTrail, sites tourisme algériens).
- RP / presse (Dzair News, El Khabar, Le Soir).

#### Acquisition B2B (organisateurs/hébergeurs)
- Démarchage direct (téléphone, WhatsApp).
- Bouche à oreille entre organisateurs.
- Présence physique sur les événements (visibilité croisée).
- Partenariats offices du tourisme (Alger, Oran, Mostaganem).

#### Distribution
- Plateforme web responsive (= V1).
- App mobile (V2+).
- Widget intégrable pour sites d'organisateurs (V3).

### 4. Relations clients
- **Self-service** sur la plateforme (navigation, filtres, recherche).
- **Support WhatsApp** 1-to-1 pour visiteurs (quick wins en démarrage).
- **Modération active** des propositions (`/proposer`) — vrai contact humain.
- **Contact direct organisateur ↔ visiteur** via le formulaire (V1).
- **Community management** réseaux sociaux (V2).
- **Chat intégré** visiteur ↔ organisateur (V2+).

### 5. Flux de revenus
#### V1 (actuel — gratuit)
- **Aucune monétisation** → phase acquisition pure (atteindre 1000 inscriptions, 50 organisateurs, 200 visiteurs/semaine).

#### V2 (6-12 mois après lancement commercial)
- **Commission sur réservation** événements/activités : 8-10% TTC.
- **Featured listings** : organisateurs payent pour apparaître en premier (3 000-10 000 DA/mois).
- **Partenariats hébergeurs** : commission 8-10% sur réservations issues du site.

#### V3 (18-24 mois)
- **Abonnement premium organisateurs** (dashboard analytics, outils billetterie) : 5 000-15 000 DA/mois.
- **Sponsorisation d'articles** (content marketing sponsorisé par marques sport).
- **Marketplace equipment** (commission sur ventes de matériel partenaires).
- **Package tourisme complet** (visa + vol + activité + logement) via partenariats agences.

### 6. Ressources clés
#### Techniques
- Plateforme web (déjà construite, Next.js + Vercel + Neon).
- Base de données événements/organisateurs/hébergeurs.
- Compte Vercel Pro (à prévoir à scale).
- Compte Neon Scale (à prévoir à scale).
- Nom de domaine propre (`athlora.dz` à acquérir).

#### Humaines
- 1 fondateur tech (CTO) → 1 CTO + 1 dev à scale.
- 1 cofondatrice ops (CPO Khadidja) → ops + modération.
- 1 community manager (6-12 mois après lancement).
- 1 commercial B2B (12-18 mois).

#### Immatérielles
- Base de contacts organisateurs (relationnel Khadidja/Mohamed).
- Image de marque "trusted" dans le secteur.
- Contenus (descriptions optimisées SEO).

### 7. Activités clés
- **Modération** des propositions publiques (quotidien).
- **Outreach B2B** : signer des organisateurs et hébergeurs (hebdomadaire).
- **Content marketing** : Instagram, TikTok, blog (bi-hebdo).
- **SEO** : optimisation continue des fiches et contenus.
- **Partenariats** : offices du tourisme, médias, clubs.
- **Développement produit** continu (features V2+).
- **Analytics & reporting** (hebdo pour fondateurs).

### 8. Partenaires clés
- **Organisateurs d'événements** (clubs trail, associations marathon, salles de sport).
- **Hébergeurs** (maisons d'hôtes, gîtes ruraux, petits hôtels).
- **Offices du tourisme régionaux** (Alger, Oran, Mostaganem, puis Tlemcen, Constantine).
- **Médias sport/tourisme** algériens.
- **Plateformes de paiement** (CIB, EDHAHABIA, Stripe en V2).
- **Agences de voyage réceptives** (B2B2C vers diaspora/étrangers).
- **Vercel + Neon** (infra).
- **Incubateurs/accélérateurs** (Algeria Startup Week, Casbah Tech Hub, StartupBRICS).

### 9. Structure de coûts
#### Coûts fixes mensuels V1 → V2
| Poste | V1 (MVP) | V2 (traction) |
|---|---|---|
| Hosting Vercel | 0 € (Hobby) ou 20 €/mois (Pro) | 100-300 €/mois |
| Neon Postgres | 0 € (free tier) | 70-200 €/mois |
| Domaine `.dz` | ~5 000 DA/an | — |
| Email pro | 5 €/mois | 15 €/mois |
| Outils marketing (Canva, Mailchimp) | 15 €/mois | 100 €/mois |
| **Total infra/outils** | **~40 €/mois** | **~500 €/mois** |

#### Coûts humains (hypothèse V2)
| Poste | Coût mensuel |
|---|---|
| Community manager temps partiel | 25 000 DA |
| Modération (Khadidja) | — (fondatrice) |
| Dev complémentaire | 50 000-80 000 DA |
| **Total RH V2** | **~80 000-100 000 DA** |

#### Coûts variables
- Marketing paid (social ads, SEA) : 10 000-50 000 DA/mois selon campagnes.
- Frais transaction paiement (V2) : 1-3% du GMV.
- Commissions reverses vers partenaires affiliation : 1-2% du GMV.

---

## 9. Modèle de revenus — projection

### Hypothèses de base (V2, année 1 commerciale)
- 500 réservations/mois en moyenne (grimpant de 100 à 1000)
- Panier moyen 15 000 DA
- Commission 10%
- 30 organisateurs featured × 5 000 DA/mois

### Calcul mensuel moyen
| Revenu | Calcul | DA/mois |
|---|---|---|
| Commission réservations | 500 × 15 000 × 10% | 750 000 |
| Featured listings | 30 × 5 000 | 150 000 |
| **Total brut** | | **900 000** |
| Charges (RH + infra) | | 150 000 |
| **Marge** | | **750 000 DA (~5 000 €/mois)** |

### À 2 ans (hypothèse optimiste)
2 000 réservations/mois × 20 000 DA × 10% = **4 M DA/mois** (~27 000 €/mois) hors featured et abonnements.

---

## 10. Concurrents

### Concurrents directs (Algérie)
Aucun acteur centralisé identifié. Fragmentation totale sur Facebook.

### Concurrents indirects
| Acteur | Zone | Différentiation Athlora |
|---|---|---|
| **Booking.com** | Hébergements globaux | Focus niche sport + Algérie + trilingue natif |
| **Viator / GetYourGuide** | Activités mondiales | Pas présents en Algérie, pas de trilingue AR |
| **Airbnb Experiences** | Activités | Pas de focus sportif, peu d'offres Algérie |
| **Pages Facebook organisateurs** | Événements locaux | Pas centralisées, non SEO, pas trilingues |
| **DZ Trail / Algérie Sport** | Média niche | Pas de réservation, juste infos |

### Concurrents potentiels (Maghreb)
- **Visit Tunisia / Visit Morocco** : plateformes institutionnelles, pas B2C marketplace.
- **Experience Al Ula** (Arabie) : modèle luxueux, pas adaptable Algérie.

### Avantages compétitifs Athlora
1. **First mover** en Algérie sur ce créneau.
2. **Trilingue natif** (pas juste traduit).
3. **Modération humaine** (pas de spam).
4. **Modèle hybride** (contenu seedé + contributions publiques).
5. **Mobile-first + RTL propre**.
6. **Architecture scalable** (N villes sans refonte).
7. **Lien natif événement ↔ hébergement proche**.

---

## 11. Go-to-market

### Phase 1 — Launch (0-3 mois)
**Objectif** : atteindre 500 visites/semaine, 20 organisateurs signés, 100 réservations/mois.

Actions :
- **Soft launch** sur Instagram et TikTok (Khadidja + Mohamed personal networks).
- **Seed 3 villes** avec 20 événements/activités/hébergements chacune.
- **Démarchage direct** : 50 organisateurs contactés en WhatsApp/visite.
- **SEO** : articles de blog "Top 10 trails Algérie", "Weekend sportif Mostaganem", etc.
- **Presse** : 2-3 articles dans médias algériens.
- **Event sponsoring** : présence physique sur 2-3 trails majeurs.

Budget estimé : **200 000-500 000 DA** (hors temps fondateurs).

### Phase 2 — Traction (3-12 mois)
**Objectif** : 5 villes couvertes, 100 organisateurs, 500 réservations/mois, lancement monétisation.

Actions :
- Expansion géographique (+Constantine, Tlemcen, Tipasa).
- Lancement commission réservations.
- Campagnes paid Meta/TikTok ciblées diaspora.
- Partenariats offices du tourisme (Alger, Oran).
- Build community manager + commercial B2B.
- Première levée de fonds possible (seed).

### Phase 3 — Scale (12-24 mois)
**Objectif** : 10+ villes, 500 organisateurs, 2000 réservations/mois, break-even opérationnel.

Actions :
- App mobile iOS/Android.
- Intégration paiement intégré (CIB, EDHAHABIA, Stripe).
- Système avis/notes utilisateurs.
- Expansion Tunisie (études préalables).
- Levée série A éventuelle.

### Phase 4 — Expansion régionale (24-36 mois)
- Tunisie, Maroc.
- Partenariats tour-opérateurs internationaux.
- Produits packagés (vol + logement + activité).

---

## 12. Métriques business (KPI)

### Métriques produit (= traction)
- **DAU / MAU** (daily/monthly active users)
- **Taux de conversion** visiteur → réservation
- **Pages vues par session**
- **Taux de bounce**
- **Taux de retour** (visiteurs revenants dans 30j)

### Métriques revenus
- **GMV** (Gross Merchandise Value) : volume total transactions
- **Revenu commission mensuel**
- **Revenu featured mensuel**
- **ARPU** (Average Revenue Per User, côté organisateurs)
- **MRR** (Monthly Recurring Revenue, abonnements V3)

### Métriques B2B
- **Nombre d'organisateurs actifs** (ont publié au moins 1 événement dans 90j)
- **Nombre d'hébergeurs actifs**
- **Churn B2B**
- **NPS organisateurs**

### Métriques satisfaction
- **NPS visiteurs**
- **Rating moyen expériences** (V2)
- **Taux de litiges / annulations**

---

## 13. Équipe

### Actuel
- **Mohamed Tahar Cheikh** — Fondateur / CTO
  - Formation : PFE en cours
  - Stack : Next.js, TypeScript, Postgres, Vercel
  - Rôle : vision tech, dev, infrastructure, sécurité.

- **Khadidja Zaraa** — Co-fondatrice / Head of Ops
  - Rôle : stratégie business, modération contenu, relation organisateurs, community.

### À recruter (dès première traction)
1. **Community Manager** (0-6 mois après launch) — mi-temps, 25 000 DA/mois.
2. **Commercial B2B** (6-12 mois) — plein temps, 60 000-80 000 DA/mois.
3. **Dev full-stack** (12-18 mois) — plein temps, 80 000-120 000 DA/mois.
4. **Customer Success** (18-24 mois) — mi-temps puis plein.

### Advisors ciblés
- Expert tourisme algérien (ex-ministère, OPT, directeur d'office régional).
- Entrepreneur tech algérien établi (ex : Yassir, Yalidine, Ouedkniss).
- Expert marketing digital diaspora.

---

## 14. Risques & mitigation

| Risque | Probabilité | Impact | Mitigation |
|---|---|---|---|
| **Chicken & egg** (visiteurs ↔ offres) | Haute | Haut | Seed 60 fiches au lancement + outreach B2B agressif |
| **Faible adoption paiement en ligne Algérie** | Haute | Moyen | V1 sans paiement intégré, V2 commission sur paiement hors ligne possible |
| **Concurrence d'un gros acteur (Yassir, Yalidine…)** | Moyenne | Haut | First mover, trilingue, niche sportive défendable |
| **Qualité variable des organisateurs** | Haute | Moyen | Modération, charte partenaires, système d'alerte |
| **Dépendance à Vercel/Neon** | Faible | Moyen | Open source, migration possible (Netlify + Supabase/RDS) |
| **Fraude / fausses réservations** | Moyenne | Moyen | Rate limit, email/téléphone validé, modération |
| **Pression réglementaire tourisme** | Faible | Moyen | Statut partenariat avec office du tourisme en V2 |
| **Burn-out fondateurs (early stage)** | Haute | Haut | Discipline, tâches priorisées, outsourcing dès que possible |

---

## 15. Financement

### État actuel
- **Bootstrap** total (financement personnel + temps fondateurs).
- Pas de dette, pas d'investisseurs.
- MVP construit sans coût externe.

### Options de financement Algérie
1. **ANADE / ANSEJ** (ex-ANSEJ) — prêt bonifié jeunes entrepreneurs, jusqu'à 10 M DA.
2. **CNAC** — dispositif similaire pour 30+ ans.
3. **FGAR** — garantie des crédits PME.
4. **Fonds Souverain FSC** — pour startups scalables.
5. **Casbah Tech Hub / Algeria Venture** — incubation + soft funding.

### Options de financement international
- **Business angels francophones** (focus Maghreb/MENA).
- **Afrique Innovation Fund**.
- **Y Combinator / Techstars** (compétitif, mais possible depuis Algérie).
- **Programme LABEL JEU** (Qatar/Émirats pour MENA startups).

### Besoins en financement estimés
| Phase | Besoin | Usage principal |
|---|---|---|
| Amorçage | 50 000-100 000 € | 12 mois runway + CM + marketing initial |
| Seed | 200 000-500 000 € | Scale 5 villes + app mobile + commercial B2B |
| Série A | 1-3 M € | Expansion Maghreb + équipe 10-15 pers |

---

## 16. Roadmap 3 ans

### Année 1 — Lancement & traction
- T1 : Soft launch 3 villes, seed 60 fiches, Instagram/TikTok actifs.
- T2 : Premier organisateur signé, 100 premières réservations.
- T3 : Expansion à 5 villes, lancement commission réservations.
- T4 : 500 réservations/mois, 50 organisateurs actifs.

### Année 2 — Monétisation & app mobile
- T1 : Levée seed + équipe de 5.
- T2 : Lancement featured listings + abonnement organisateurs.
- T3 : App mobile iOS/Android.
- T4 : Système avis/notes, intégration paiement.

### Année 3 — Expansion régionale
- T1 : 10 villes Algérie, break-even opérationnel.
- T2 : Étude Tunisie, partenariats agences réceptives.
- T3 : Lancement Tunisie.
- T4 : Préparation Série A, étude Maroc.

---

## 17. Vision long-terme

**"Devenir le portail de référence du tourisme sportif au Maghreb d'ici 2030."**

### Éléments de la vision
- **Une seule marque** pour trouver tous les événements sportifs/activités/hébergements du Maghreb.
- **Un écosystème complet** : marketplace + paiement + assurance voyage + partenariat vols.
- **Un outil pour les organisateurs** : au-delà de la visibilité, outils billetterie + gestion inscription + analytics.
- **Une communauté active** : avis, groupes thématiques (trail, escalade, surf), événements communautaires Athlora-branded.
- **Un acteur culturel** : programme "Athlora découvre" (contenus éducatifs tourisme responsable, rencontres locales, immersion culturelle).

---

## 18. Comment utiliser ce document avec Claude

### Pour le BMC
> "Voici le briefing startup complet Athlora. Génère-moi un Business Model Canvas visuel structuré en 9 blocs, prêt pour un support de présentation. Utilise la section 8 comme base mais condense chaque bloc à 3-5 bullets."

### Pour la mémoire startup
> "Voici le briefing startup Athlora. Rédige la section Marché (2 pages) de ma mémoire PFE startup. Base-toi strictement sur les sections 2, 4, 5, 6, 10. Remplace les `[TODO]` par des placeholders que je compléterai."

### Pour le pitch deck
> "Voici le briefing startup Athlora. Génère un pitch deck en 12 slides : problème, solution, marché, produit, traction, business model, go-to-market, concurrence, équipe, roadmap, financement, demande. Format : titre + 3 bullets + 1 visual suggestion par slide."

### Pour un one-pager investisseur
> "Voici le briefing startup Athlora. Crée un one-pager A4 structuré : logo + tagline en haut, 4 colonnes (problème/solution/marché/business model), bottom row (équipe + chiffres clés + ask). Ton pro, concis, orienté investisseur."

### Pour la section Business de la mémoire
> "Voici le briefing startup Athlora. Rédige les sections 1 à 5 du Chapitre 'Modèle économique' de ma mémoire PFE : vision, marché, segments, proposition de valeur, BMC. Longueur : 10-15 pages. Style : académique mais clair, cite les sources `[TODO]` comme à compléter."

---

## 19. Checklist avant diffusion

Avant d'envoyer un document final généré avec Claude (mémoire, pitch, BMC) :

- [ ] Toutes les occurrences de `[TODO: ...]` ont été remplacées par des chiffres vérifiés.
- [ ] Les sources ont été citées (ONS, ministère, Statista, etc.).
- [ ] Les noms propres sont corrects (Khadidja Zaraa, Mohamed Tahar Cheikh).
- [ ] L'URL athlora-livid.vercel.app est à jour (ou remplacée par le domaine custom si acquis).
- [ ] Les chiffres financiers sont cohérents entre les sections (BMC, projection, besoins).
- [ ] Le tone est adapté au destinataire (académique vs investisseur vs cliente).
- [ ] Pas de mention "Claude" ou "IA générée" dans le document final.
