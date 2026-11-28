# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke.spec.ts >> 4 — Admin : login + changement de statut >> login puis confirmer une demande
- Location: e2e\smoke.spec.ts:130:3

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('h1').first()
Expected substring: "Tableau de bord"
Received string:    "Espace Admin"
Timeout: 8000ms

Call log:
  - Expect "toContainText" locator('h1').first() with timeout 8000ms
  - waiting for locator('h1').first()
    19 × locator resolved to <h1 class="text-xl font-extrabold text-white">Espace Admin</h1>
       - unexpected value "Espace Admin"

```

```yaml
- heading "Espace Admin" [level=1]
```

# Test source

```ts
  34  | 
  35  | test.describe("1 — Accueil", () => {
  36  |   test("FR — hero visible + liens nav", async ({ page }) => {
  37  |     await page.goto("/fr");
  38  | 
  39  |     // Titre hero
  40  |     await expect(page.locator("h1").first()).toContainText("Tourisme sportif");
  41  | 
  42  |     // Nav links
  43  |     await expect(page.getByRole("link", { name: /événements/i }).first()).toBeVisible();
  44  |     await expect(page.getByRole("link", { name: /activités/i }).first()).toBeVisible();
  45  |     await expect(page.getByRole("link", { name: /hébergements/i }).first()).toBeVisible();
  46  |   });
  47  | 
  48  |   test("AR — hero visible + direction RTL + sélecteur langue", async ({ page }) => {
  49  |     await page.goto("/ar");
  50  | 
  51  |     // Titre hero en arabe
  52  |     await expect(page.locator("h1").first()).toContainText("السياحة الرياضية");
  53  | 
  54  |     // Direction RTL sur <html>
  55  |     await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  56  | 
  57  |     // Sélecteur de langue (bouton FR visible dans le header)
  58  |     await expect(page.getByRole("button", { name: "FR" })).toBeVisible();
  59  |   });
  60  | });
  61  | 
  62  | // ─── 2. Filtre événements ─────────────────────────────────────────────────────
  63  | 
  64  | test.describe("2 — Filtre événements", () => {
  65  |   test("sélectionner une ville met à jour l'URL", async ({ page }) => {
  66  |     await page.goto("/fr/evenements");
  67  | 
  68  |     // Attendre que les filtres soient chargés
  69  |     await page.waitForSelector("select");
  70  | 
  71  |     // Sélectionner "Alger" dans le premier select (zone)
  72  |     const zoneSelect = page.locator("select").first();
  73  |     await zoneSelect.selectOption("Alger");
  74  | 
  75  |     // URL doit contenir zone=Alger
  76  |     await expect(page).toHaveURL(/zone=Alger/, { timeout: 5_000 });
  77  | 
  78  |     // La page se recharge avec le filtre — titre toujours visible
  79  |     await expect(page.getByRole("heading", { name: /événements/i }).first()).toBeVisible();
  80  |   });
  81  | 
  82  |   test("filtre AR — fonctionne en RTL", async ({ page }) => {
  83  |     await page.goto("/ar/evenements");
  84  |     await page.waitForSelector("select");
  85  |     await page.locator("select").first().selectOption("Oran");
  86  |     await expect(page).toHaveURL(/zone=Oran/);
  87  |   });
  88  | });
  89  | 
  90  | // ─── 3. Formulaire réservation hébergement ────────────────────────────────────
  91  | 
  92  | test.describe("3 — Réservation hébergement", () => {
  93  |   test("envoi du formulaire → message succès", async ({ page }) => {
  94  |     // Naviguer vers la liste puis cliquer sur la première fiche
  95  |     await page.goto("/fr/hebergements");
  96  |     await page.waitForSelector("article");
  97  | 
  98  |     const firstCard = page.locator("article").first();
  99  |     await firstCard.getByRole("link").first().click();
  100 | 
  101 |     // Attendre la section réservation
  102 |     await page.waitForSelector("#reservation", { timeout: 8_000 });
  103 | 
  104 |     // Remplir le formulaire
  105 |     const today    = new Date();
  106 |     const tomorrow = new Date(today);
  107 |     tomorrow.setDate(today.getDate() + 1);
  108 |     const afterTomorrow = new Date(today);
  109 |     afterTomorrow.setDate(today.getDate() + 2);
  110 | 
  111 |     const fmt = (d: Date) => d.toISOString().split("T")[0];
  112 | 
  113 |     await page.fill('input[name="nomClient"]',    "Test Playwright");
  114 |     await page.fill('input[name="telephone"]',    "0550000001");
  115 |     await page.fill('input[name="dateSouhaitee"]', fmt(tomorrow));
  116 |     await page.fill('input[name="dateFin"]',       fmt(afterTomorrow));
  117 | 
  118 |     await page.click('button[type="submit"]');
  119 | 
  120 |     // Message succès ou rate-limit (les deux valident que le form a été traité)
  121 |     await expect(
  122 |       page.getByText(/demande reçue|en attente de confirmation|trop de tentatives/i)
  123 |     ).toBeVisible({ timeout: 10_000 });
  124 |   });
  125 | });
  126 | 
  127 | // ─── 4. Admin — login + changement de statut ──────────────────────────────────
  128 | 
  129 | test.describe("4 — Admin : login + changement de statut", () => {
  130 |   test("login puis confirmer une demande", async ({ page }) => {
  131 |     await adminLogin(page);
  132 | 
  133 |     // Dashboard visible
> 134 |     await expect(page.locator("h1").first()).toContainText("Tableau de bord", { timeout: 8_000 });
      |                                              ^ Error: expect(locator).toContainText(expected) failed
  135 | 
  136 |     // Aller sur Demandes
  137 |     await page.goto("/admin/demandes");
  138 |     await page.waitForLoadState("domcontentloaded");
  139 | 
  140 |     // Cliquer sur le premier bouton "Confirmé" non désactivé
  141 |     // force: true bypass le nextjs-portal overlay présent en mode dev
  142 |     const confirmerBtn = page.getByRole("button", { name: /confirmé/i })
  143 |       .and(page.locator("button:not([disabled])"))
  144 |       .first();
  145 | 
  146 |     const hasBtn = (await confirmerBtn.count()) > 0;
  147 |     if (hasBtn) {
  148 |       await confirmerBtn.click({ force: true });
  149 |       await page.waitForTimeout(1500);
  150 |       await expect(page.locator(".bg-green-100").first()).toBeVisible({ timeout: 5_000 });
  151 |     } else {
  152 |       test.info().annotations.push({ type: "info", description: "Toutes les demandes déjà confirmées" });
  153 |     }
  154 |   });
  155 | });
  156 | 
  157 | // ─── 5. Admin — créer puis supprimer un événement ─────────────────────────────
  158 | 
  159 | test.describe("5 — Admin : pages CRUD accessibles et protégées", () => {
  160 |   test("liste, formulaire new et edit accessibles via session valide", async ({ page }) => {
  161 |     await adminLogin(page);
  162 | 
  163 |     // Liste événements — h1 + au moins un événement du seed dans le tableau
  164 |     await page.goto("/admin/evenements");
  165 |     await page.waitForLoadState("domcontentloaded");
  166 |     await expect(page.locator("h1").first()).toContainText("Événements", { timeout: 8_000 });
  167 |     await expect(page.locator("tbody tr").first()).toBeVisible({ timeout: 5_000 });
  168 | 
  169 |     // Formulaire création — tous les champs requis présents
  170 |     await page.goto("/admin/evenements/new");
  171 |     await page.waitForLoadState("domcontentloaded");
  172 |     await expect(page.locator('input[name="titreFr"]')).toBeVisible({ timeout: 8_000 });
  173 |     await expect(page.locator('textarea[name="descriptionFr"]')).toBeVisible();
  174 |     await expect(page.locator('input[name="dateDebut"]')).toBeVisible();
  175 | 
  176 |     // Formulaire edit — récupérer l'href du premier lien edit et naviguer directement
  177 |     await page.goto("/admin/evenements");
  178 |     await page.waitForLoadState("domcontentloaded");
  179 |     const editHref = await page.locator('a[href*="/admin/evenements/"][href*="/edit"]').first().getAttribute("href");
  180 |     if (editHref) {
  181 |       await page.goto(editHref);
  182 |       await page.waitForLoadState("domcontentloaded");
  183 |       await expect(page.locator('input[name="titreFr"]')).toBeVisible({ timeout: 8_000 });
  184 |     }
  185 | 
  186 |     // Sans session (cookie effacé) → redirige vers login
  187 |     await page.context().clearCookies();
  188 |     await page.goto("/admin/evenements");
  189 |     await expect(page).toHaveURL(/\/admin\/login/, { timeout: 5_000 });
  190 |   });
  191 | });
  192 | 
```