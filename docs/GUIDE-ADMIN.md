# Athlora — Guide de l'administrateur

Ce guide explique comment utiliser l'espace admin d'Athlora. Il est destiné à la personne qui gérera le contenu du site au quotidien.

**Adresse admin :** `https://votre-domaine.com/admin/login`

---

## 1. Connexion

1. Ouvrez l'URL d'administration dans votre navigateur
2. Saisissez votre **email** et votre **mot de passe**
3. Cliquez sur « Se connecter »

Votre session dure **7 jours**. Si vous changez d'ordinateur ou de navigateur, vous devrez vous reconnecter.

> ⚠️ **Mot de passe oublié ?** Il n'y a pas de bouton « mot de passe oublié » pour l'instant. Contactez le développeur qui pourra en recréer un pour vous.

---

## 2. Tableau de bord

C'est la page qui s'affiche après connexion. Elle vous donne une vue d'ensemble :

- **Bannière orange "Action requise"** — apparaît en haut quand il y a des demandes, propositions ou messages qui attendent votre action. Cliquez sur une pastille pour y aller directement.
- **6 cartes de statistiques** — nombre d'évènements, activités, hébergements, demandes, messages, propositions
- **Demandes récentes** — les 6 dernières réservations reçues
- **Propositions récentes** — contenus proposés par le public via `/proposer`
- **Messages récents** — contact direct du formulaire public

### Pastilles orange dans la sidebar

Chaque fois qu'il y a une **action en attente**, une pastille orange avec un chiffre apparaît sur l'entrée concernée :

| Entrée | Signification |
|--------|---------------|
| **Propositions** | Nombre de propositions publiques à examiner |
| **Demandes** | Nombre de demandes de réservation en attente |
| **Messages** | Nombre de messages non lus |

---

## 3. Gérer les évènements

### Créer un évènement

1. Menu gauche → **Évènements** → bouton « + Nouveau »
2. Remplissez les champs. Les champs marqués `*` sont obligatoires :
   - **Identification** — slug URL (laissez vide pour qu'il se génère automatiquement), type de sport, niveau
   - **Contenu FR** — titre, description, programme, conditions (en français)
   - **Contenu AR** — mêmes champs en arabe (facultatif mais fortement recommandé)
   - **Contenu EN** — titre en anglais (facultatif)
   - **Dates & Places** — date de début et fin, prix, places max
   - **Localisation** — ville, lieu, coordonnées GPS (optionnel), lien Google Maps
   - **Image principale** — photo qui s'affiche en grand sur la fiche
   - **Galerie** — jusqu'à **4 photos supplémentaires** affichées sous la photo principale
3. Cochez les options :
   - **À la une** — l'évènement apparaîtra sur la page d'accueil
   - **Publié** — l'évènement sera visible du public. Laissez décoché pour préparer sans publier.
4. Cliquez sur **Enregistrer**

### Modifier, publier, supprimer

Depuis la liste **Évènements** :
- **Modifier** → clic sur le titre
- **Publier / Masquer** → bouton bascule sur chaque ligne
- **Supprimer** → bouton rouge (irréversible)

### Astuce : remplir une adresse avec Google Maps

Dans Google Maps, cliquez droit sur un lieu → « coordonnées ». Copiez-les et collez dans les champs **Latitude** et **Longitude**. Les visiteurs auront alors un bouton « Itinéraire » qui ouvre directement Google Maps.

---

## 4. Gérer les activités

Même logique que les évènements, avec en plus :

- **Catégorie principale** — Sport ou Tourisme
- **Sous-catégorie** — texte libre (ex: `rando`, `plongée`, `visite_guidee`)
- **Durée** — texte libre en FR et AR (ex: « 3 heures », « ساعتان »)
- **Contact organisateur** — nom, téléphone, email de la personne à joindre

---

## 5. Gérer les hébergements

En plus des champs standards :

- **Type** — Hôtel, Auberge, Motel
- **Commodités** — cases à cocher : wifi, parking, piscine, restaurant, climatisation, petit déjeuner, salle de sport, spa
- **Tarif indicatif** — prix moyen par nuit (optionnel)
- **Téléphone, email, site web** — infos de contact du lieu

---

## 6. Traiter les demandes de réservation

Menu → **Demandes**

Chaque demande affiche :
- Le nom du client, son téléphone (cliquable pour appeler directement)
- Le type (évènement, activité, hébergement) et le titre concerné
- Date souhaitée, nombre de personnes, remarques du client
- Statut actuel et bouton pour le changer

### Changer un statut

Cliquez simplement sur **En attente / Confirmé / Annulé** sous la demande. Le changement est immédiat.

### Filtrer

Au-dessus de la liste, boutons : **Toutes** · **En attente** · **Confirmé** · **Annulé**

### Exporter en CSV

Bouton **« Exporter CSV »** en haut à droite. Ouvre un fichier Excel-compatible avec toutes les demandes affichées (filtre respecté). Utile pour traiter hors-ligne ou archiver.

---

## 7. Modérer les propositions publiques

Menu → **Propositions**

Le public peut suggérer un évènement, une activité ou un hébergement via la page `/proposer`. Vous recevez la proposition ici. Pour chaque proposition :

- **Approuver** ✓ — l'idée est intéressante, vous la créerez vous-même ensuite (il faut aller dans Évènements/Activités/Hébergements et la créer officiellement avec les bons champs)
- **Refuser** ✗ — vous pouvez laisser un motif
- **Exporter CSV** — même principe que les demandes

> 💡 Approuver ≠ publier. La proposition reste un brouillon dans la table `propositions`. Vous devez créer la fiche officielle après avoir validé.

---

## 8. Lire les messages de contact

Menu → **Messages**

Affiche les messages envoyés depuis `/contact`. Chaque message :
- Nom, email, téléphone du contact
- Sujet et texte du message
- Date d'envoi

### Boutons

- **Marquer comme lu** → sur chaque message
- **Tout marquer comme lu** → bouton en haut si vous avez beaucoup de non-lus
- **Exporter CSV** → pour archive
- **Filtrer** → Tous / Non lus / Lus

---

## 9. Paramètres du site

Menu → **Paramètres**. 3 onglets :

### Accueil

- **Titres hero FR / AR** — grand slogan de la page d'accueil
- Preview en direct dans la carte navy à droite

### Contact

- **Email public** — adresse affichée sur la page contact et dans le footer
- **Téléphone, WhatsApp** — numéros affichés
- **Adresse complète**
- **Coordonnées GPS** — vous pouvez coller une URL Google Maps, les coordonnées seront extraites automatiquement

### Réseaux sociaux

- **Facebook, Instagram, TikTok, YouTube** — URLs complètes (https://…)
- Les icônes correspondantes apparaîtront dans le footer

Après modification, cliquez **Enregistrer**. Un petit toast vert confirme la sauvegarde.

---

## 10. Trois langues : FR · AR · EN

Le site public est disponible en **français** (par défaut), **arabe** (RTL) et **anglais**.

### Badge "AR manquant" / "EN manquant"

Sur la liste des évènements/activités/hébergements, si vous avez créé une fiche en français mais pas rempli la version arabe (ou anglaise), un badge jaune apparaît. C'est un rappel visuel : la fiche est quand même publiée, elle affiche le FR aux visiteurs qui choisissent AR ou EN.

### Bonnes pratiques

- Remplissez au minimum **FR** (obligatoire) et **AR** (c'est votre public cible en Algérie)
- **EN** est un bonus pour les touristes internationaux
- Les noms propres (villes, marathons, etc.) peuvent rester identiques dans les 3 langues

---

## 11. Gérer les images

### Photo principale
Format **JPG / PNG / WEBP**, poids max **5 MB** par photo. Format conseillé : **16:9**, minimum **1200×675 px** pour rester net sur grand écran.

### Galerie (max 4 photos)
Sous la photo principale dans le formulaire. Cliquez sur « Ajouter », vous pouvez sélectionner **plusieurs photos d'un coup**. Attendez que toutes soient uploadées avant de sauvegarder.

Pour **retirer une photo**, cliquez sur le petit **X** rouge en haut à droite du thumbnail.

### Sur le site public
- La **photo principale** apparaît en hero sur la fiche détail
- Les **photos de la galerie** apparaissent sous le hero, en row de 4 thumbs
- Clic sur une thumb → **lightbox plein écran** avec navigation flèches ←/→ (ou clavier), fermeture avec **Échap**

---

## 12. Que faire en cas de problème

### Une page du site public affiche une erreur
Dites-le au développeur avec :
- L'**URL** de la page (copiez-la)
- Un **screenshot** de l'erreur
- Depuis quel **navigateur** (Chrome, Firefox, Safari…)

### Je ne peux pas me connecter
- Vérifiez que vous êtes bien sur `votre-domaine.com/admin/login` (pas `.com/admin`)
- Vérifiez que votre mot de passe n'a pas d'espace copié accidentellement
- Si bloqué : contactez le développeur, il peut recréer un mot de passe

### J'ai supprimé par erreur
La suppression est **irréversible**. Le développeur peut peut-être récupérer depuis une sauvegarde BDD, mais ce n'est pas garanti. **Préférez décocher « Publié »** plutôt que supprimer.

### Je veux donner l'accès admin à quelqu'un d'autre
Demandez au développeur de créer un nouveau compte admin. Il peut le faire via la commande `npm run admin:create <nom> <email> <motdepasse>`.

---

## 13. Astuces diverses

- **Recherche sur le site public** : sur `/evenements`, `/activites`, `/hebergements`, une barre de recherche cherche dans les titres et descriptions (FR + AR + EN)
- **Bouton "Voir le site public"** en bas à gauche de la sidebar admin
- **Déconnexion** → icône de porte en bas à gauche de la sidebar
- Les changements effectués dans l'admin apparaissent immédiatement sur le site public (revalidation automatique)

---

## Contact développeur

- **Développeur :** Mohamed Tahar Cheikh
- **Email :** mohamed.cheikh@tassili.ai
- **Repo :** https://github.com/mohamed-cheiikh/athlora

En cas de problème urgent (site HS, erreur bloquante), envoyez un email avec le détail du problème.
