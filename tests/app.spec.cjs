const { readFile } = require("node:fs/promises");
const { test, expect } = require("@playwright/test");
const button = (page, name) => page.getByRole("button", { name, exact: true });
test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#start h1")).toHaveText("Signature Dishes");
  await button(page, "Los, wir kochen").click();
  await expect(page.locator(".hero-name")).toBeVisible();
});
test("Startseite führt zu Bereichen und zurück", async ({ page }, info) => {
  await button(page, "Zur Startseite").click();
  await expect(page.locator("#start")).toBeVisible();
  await page.screenshot({ path: info.outputPath("landing.png") });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    page.viewportSize().width,
  );
  await page.locator(".start-cats button", { hasText: "Salate" }).click();
  await expect(page.locator("article")).toHaveCount(5);
  await page.locator(".brand").click();
  await expect(page.locator("#start")).toBeVisible();
  await page
    .locator(".start-tiles button", { hasText: "Meine Rezepte" })
    .click();
  await expect(page.locator("article")).toHaveCount(38);
});
test("Auswahl speichern und die Ofentemperatur während des Backens sehen", async ({
  page,
}) => {
  await button(page, "Zufallsauswahl filtern").click();
  await button(page, "Alle meine Rezepte").click();
  await expect(button(page, "Zufallsauswahl filtern")).toHaveAttribute(
    "aria-pressed",
    "false",
  );
  await page.reload();
  await button(page, "Los, wir kochen").click();
  await expect(button(page, "Zufallsauswahl filtern")).toHaveAttribute(
    "aria-pressed",
    "false",
  );
  await page.locator(".library").click();
  await page.locator(".card").filter({ hasText: "Donauwellen" }).click();
  await button(page.locator("#modal"), "Kochen starten").click();
  await page.getByRole("checkbox", { name: /Ofen vorheizen/ }).click();
  await expect(page.locator(".heat")).toContainText("175 °C");
  await expect(page.locator(".hint").nth(1)).toContainText("Pudding");
  await button(page, "Ofen ist heiß").click();
  await expect(page.locator(".heat")).toHaveCount(0);
});
test("Kategorien, Suche, Filter und Sortierung", async ({ page }, info) => {
  await page.evaluate(async () => {
    const image = new Image();
    image.src = "assets/teller-0.webp";
    await image.decode();
    await document.fonts.ready;
  });
  await page.screenshot({ path: info.outputPath("start.png") });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    page.viewportSize().width,
  );
  await page.locator(".library").click();
  await expect(page.locator("article")).toHaveCount(38);
  await page.screenshot({ path: info.outputPath("sammlung.png") });
  await button(page, "Salate").click();
  await expect(page.locator("article")).toHaveCount(5);
  await button(page, "Alle").click();
  await page.getByRole("searchbox").fill("mango avocado");
  await expect(page.locator("article")).toHaveCount(1);
  await page.getByRole("searchbox").fill("");
  await button(page, "Filter").click();
  await page.getByLabel("Gesamtzeit").selectOption("15");
  await button(page, "Anwenden").click();
  await expect(page.locator("article")).toHaveCount(5);
  await page.getByLabel("Sortieren").selectOption("time");
  await expect(page.locator("article").first()).toContainText(
    "Basic-Salatdressing",
  );
});
test("Portionen ändern, einkaufen und abhaken", async ({ page }, info) => {
  await button(page, "Rezept ansehen").click();
  await button(page, "Mehr Portionen").click();
  await expect(
    page.getByText("500 g Spaghetti", { exact: true }),
  ).toBeVisible();
  await page.screenshot({ path: info.outputPath("details.png") });
  await button(page, "Auf die Einkaufsliste").click();
  await expect(page.locator("body")).not.toHaveAttribute("aria-busy", "true");
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Einkaufsliste 11 offen" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Einkaufsliste 11 offen" }).click();
  await page
    .getByRole("checkbox", { name: "500 g Spaghetti", exact: true })
    .check();
  await expect(button(page, "Erledigte löschen")).toBeEnabled();
  await button(page, "Erledigte löschen").click();
  await button(page, "Löschen").click();
  await expect(page.locator(".item")).toHaveCount(10);
  await page.getByLabel("Artikel", { exact: true }).fill("Essig");
  await button(page, "Hinzufügen").click();
  await expect(page.getByLabel("Essig", { exact: true })).toBeVisible();
});
test("Rezept mit Foto anlegen, favorisieren, bearbeiten und löschen", async ({
  page,
}) => {
  await button(page, "Neues Rezept").click();
  const dialog = page.locator("#modal");
  await dialog.getByLabel("Rezeptname").fill("Test <Kuchen>");
  await dialog.getByLabel(/Zutaten/).fill("2 Äpfel\n1 EL Zimt");
  await dialog
    .getByLabel(/Zubereitung/)
    .fill("Äpfel schneiden.\nMit Zimt bestreuen.");
  await dialog
    .locator("input[type=file]")
    .setInputFiles("assets/teller-0.webp");
  await button(page, "Rezept speichern").click();
  await button(dialog, "Favorit – Test <Kuchen>").click();
  await expect(page.locator("body")).not.toHaveAttribute("aria-busy", "true");
  await page.reload();
  await page
    .locator(".start-tiles button", { hasText: "Meine Rezepte" })
    .click();
  await expect(page.locator("article")).toHaveCount(39);
  await button(page, "Favoriten").click();
  await page.locator(".card").filter({ hasText: "Test <Kuchen>" }).click();
  await expect(dialog.locator("img")).toBeVisible();
  await button(page, "Bearbeiten").click();
  await dialog.getByLabel("Rezeptname").fill("Apfel mit Zimt");
  await button(page, "Rezept speichern").click();
  await expect(
    dialog.getByRole("heading", { name: "Apfel mit Zimt" }),
  ).toBeVisible();
  await button(dialog, "Löschen").click();
  await button(page.locator("#confirm"), "Löschen").click();
  await expect(page.locator("body")).not.toHaveAttribute("aria-busy", "true");
  await page.reload();
  await expect(page.locator("#start h1")).toBeVisible();
});
test("Kochen, fortsetzen und mehrere Timer steuern", async ({ page }, info) => {
  await button(page, "Kochen starten").click();
  await expect(page.locator(".instruction").first()).toContainText("Wasser");
  await page.screenshot({ path: info.outputPath("kochen.png") });
  await page.getByRole("checkbox", { name: /Nudelwasser/ }).click();
  await expect(page.locator(".counter")).toHaveText("1 von 9");
  await page.reload();
  await expect(page.locator(".counter")).toHaveText("1 von 9");
  await button(page, "03:00 starten").click();
  await expect(page.locator(".timerRow")).toHaveCount(1);
  await button(page, "15:00 starten").click();
  await expect(page.locator(".timerRow")).toHaveCount(2);
  await button(page, "Pausieren").first().click();
  await expect(button(page, "Fortsetzen")).toBeVisible();
  await page.reload();
  await expect(button(page, "Fortsetzen")).toBeVisible();
  await button(page, "Fortsetzen").click();
  await expect(button(page, "Pausieren")).toHaveCount(2);
  await button(page, "Timer entfernen").first().click();
  await expect(page.locator(".timerRow")).toHaveCount(1);
  await button(page, "Fortschritt zurücksetzen").click();
  await button(page, "Zurücksetzen").click();
  await expect(page.locator(".hero-name")).toBeVisible();
  await expect(page.locator(".timerRow")).toHaveCount(0);
  await button(page, "Anderes Rezept auslosen").click();
  await expect(page.locator(".hero-name")).not.toHaveText(
    "Spaghetti alla Puttanesca",
  );
});
test("Alle Schritte stehen ausgeschrieben da, Abhaken ist freiwillig", async ({
  page,
}) => {
  await page.locator(".library").click();
  await page.locator(".card").filter({ hasText: "Aioli" }).click();
  const written = await page.locator(".steps li").allTextContents();
  await button(page.locator("#modal"), "Kochen starten").click();
  await expect(page.locator("#guide .instruction")).toHaveText(written);
  await expect(page.locator("#guide h3")).toHaveText([
    "Vorbereiten",
    "Mixen",
    "Kühlen",
  ]);
  await page.getByRole("checkbox").first().click();
  await expect(page.getByRole("checkbox").first()).toBeChecked();
  await expect(page.locator("#guide .instruction")).toHaveText(written);
  await page.getByRole("checkbox").first().click();
  await expect(page.getByRole("checkbox").first()).not.toBeChecked();
  await button(page, "Kochen abschließen").click();
  await expect(page.getByText(/Guten Appetit/)).toBeVisible();
  await expect(button(page, "Kochen starten")).toBeVisible();
});
test("Kochen abschließen fragt nach, solange ein Timer läuft", async ({
  page,
}) => {
  await button(page, "Kochen starten").click();
  await button(page, "03:00 starten").click();
  await button(page, "Kochen abschließen").click();
  await button(page.locator("#confirm"), "Abbrechen").click();
  await expect(page.locator(".timerRow")).toHaveCount(1);
  await button(page, "Kochen abschließen").click();
  await button(page.locator("#confirm"), "Abschließen").click();
  await expect(page.locator(".timerRow")).toHaveCount(0);
  await expect(button(page, "Kochen starten")).toBeVisible();
});
test("Zurück schließt erst das Fenster und wechselt dann die Seite", async ({
  page,
}) => {
  await page.locator(".library").click();
  await page.locator(".card").first().click();
  await expect(page.locator("#modal")).toBeVisible();
  await page.goBack();
  await expect(page.locator("#modal")).toBeHidden();
  await expect(page.locator("#collection")).toBeVisible();
  await page.goBack();
  await expect(page.locator("#kitchen")).toBeVisible();
  await page.goBack();
  await expect(page.locator("#start")).toBeVisible();
});
test("Zurück verwirft keine Eingaben ohne Nachfrage", async ({ page }) => {
  await button(page, "Neues Rezept").click();
  await page.getByLabel("Rezeptname").fill("Halb fertig");
  await page.goBack();
  await expect(page.locator("#confirm")).toBeVisible();
  await button(page, "Abbrechen").last().click();
  await expect(page.getByLabel("Rezeptname")).toHaveValue("Halb fertig");
});
test("Herz im Finale der Startseite zählt sofort als Favorit", async ({
  page,
}) => {
  await button(page, "Zur Startseite").click();
  await page.locator(".finale-name").click();
  await page.locator("#modal .heart").click();
  await expect(page.locator("#modal .heart")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await button(page, "Schließen").click();
  await expect(
    page.locator(".start-tiles button", { hasText: "Favoriten" }),
  ).toContainText("1 Lieblingsgericht");
});
test("Zwei offene Tabs überschreiben sich nicht", async ({ page, context }) => {
  const other = await context.newPage();
  await other.goto("/");
  await other
    .locator(".start-tiles button", { hasText: "Einkaufsliste" })
    .click();
  await page.locator("#kitchen .shortcuts [data-page=shopping]").click();
  await page.getByLabel("Artikel", { exact: true }).fill("Essig");
  await button(page, "Hinzufügen").click();
  await expect(other.getByLabel("Essig", { exact: true })).toBeVisible();
  await other.getByLabel("Artikel", { exact: true }).fill("Öl");
  await button(other, "Hinzufügen").click();
  await expect(page.locator(".item")).toHaveCount(2);
});
test("Startet auch ohne Netz", async ({ page, context }) => {
  await page.evaluate(() => navigator.serviceWorker.ready);
  await expect
    .poll(() => page.evaluate(() => !!navigator.serviceWorker.controller))
    .toBe(true);
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator("#start h1")).toHaveText("Signature Dishes");
  await page
    .locator(".start-tiles button", { hasText: "Meine Rezepte" })
    .click();
  await expect(page.locator("article")).toHaveCount(38);
  await page.getByRole("searchbox").fill("Cheeseburger");
  await page
    .locator('article img[src="assets/cheeseburger.webp"]')
    .evaluate((el) => el.decode());
  await page.getByRole("searchbox").fill("Bolognese");
  await page
    .locator('article img[src="assets/bolognese.webp"]')
    .evaluate((el) => el.decode());
  await page.getByRole("searchbox").fill("Schnitzel");
  await page
    .locator('article img[src="assets/wiener-schnitzel.webp"]')
    .evaluate((el) => el.decode());
  for (const title of [
    "Himmel und Erde",
    "Kalbsleber Berliner Art",
    "Basic-Salatdressing",
  ]) {
    await page.getByRole("searchbox").fill(title);
    await page.locator("article img.photo").evaluate((img) => img.decode());
  }
});

test("Sammlung sichern, auf neuem Gerät einlesen und rückgängig machen", async ({
  page,
  browser,
}, info) => {
  await button(page, "Rezept ansehen").click();
  await page.locator("#modal .heart").click();
  await button(page, "Auf die Einkaufsliste").click();
  await expect(page.locator("#modal")).toBeHidden();
  await button(page, "Zur Startseite").click();
  await page.locator(".backup-link").click();
  const waiting = page.waitForEvent("download");
  await button(page, "Sicherung speichern").click();
  const path = info.outputPath("sicherung.json");
  await (await waiting).saveAs(path);
  await expect(page.locator(".backup-link")).toContainText("Zuletzt am");

  const fresh = await browser.newContext({ locale: "de-DE" });
  const other = await fresh.newPage();
  await other.goto("/");
  const favorites = other.locator(".start-tiles button", {
    hasText: "Favoriten",
  });
  await expect(favorites).toContainText("Noch keine");
  await other.locator(".backup-link").click();
  await other.locator("#backupFile").setInputFiles({
    name: "kaputt.json",
    mimeType: "application/json",
    buffer: Buffer.from('{"app":"signature-dish","format":1}'),
  });
  await expect(other.locator("#backupError")).toContainText("unverändert");
  // Als Inhalt übergeben: Chromium liest Pfade mit Umlauten nicht überall.
  await other.locator("#backupFile").setInputFiles({
    name: "sicherung.json",
    mimeType: "application/json",
    buffer: await readFile(path),
  });
  await expect(other.locator("#confirmTitle")).toContainText("38 Rezepten");
  await button(other, "Ersetzen").click();
  await expect(favorites).toContainText("1 Lieblingsgericht");
  await other.reload();
  await expect(favorites).toContainText("1 Lieblingsgericht");
  await other.locator(".backup-link").click();
  await button(other, "Letztes Einlesen rückgängig machen").click();
  await expect(favorites).toContainText("Noch keine");
  await other.reload();
  await expect(favorites).toContainText("Noch keine");
  await fresh.close();
});

test("Der Pulpo-Salat landet Teil für Teil auf dem Teller", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".piece").first()).toBeAttached();
  // Wie viele Teile liegen schon, und wie sichtbar ist das fertige Bild?
  const state = async (share) => {
    await page.evaluate((share) => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const room =
        document.querySelector(".finale-track").offsetHeight -
        document.querySelector(".finale").offsetHeight;
      scrollTo(0, max - room * (1 - share));
      fly();
    }, share);
    return page.evaluate(() => ({
      total: document.querySelectorAll(".piece").length,
      landed: [...document.querySelectorAll(".piece")].filter(
        // Der Schatten verschwindet, wenn das Teil aufliegt.
        (el) => el.querySelector(".piece-shadow").style.opacity === "0",
      ).length,
      dish: Number(
        getComputedStyle(document.querySelector(".place-dish")).opacity,
      ),
      plate: Math.round(
        document.querySelector(".place").getBoundingClientRect().top,
      ),
    }));
  };
  const early = await state(0.1);
  const middle = await state(0.5);
  const end = await state(1);
  expect(early.landed).toBe(0);
  expect(middle.landed).toBeGreaterThan(0);
  expect(middle.landed).toBeLessThan(middle.total);
  expect(middle.dish).toBe(0);
  expect(middle.plate).toBe(end.plate);
  expect(end.landed).toBe(end.total);
  expect(end.dish).toBe(1);
});

test("Der Pulpo-Salat zeigt überall den Teller der Startseite", async ({
  page,
}, info) => {
  await button(page, "Zur Startseite").click();
  const dish = await page.locator(".place-dish").getAttribute("src");
  await page.locator(".start-cats button", { hasText: "Zwischengang" }).click();
  const card = page.locator(".card", { hasText: "Pulpo-Salat" });
  await expect(card.locator("img")).toHaveAttribute("src", dish);
  await card.locator("img").evaluate((img) => img.decode());
  await page.screenshot({ path: info.outputPath("pulpo.png") });
  await card.click();
  await expect(page.locator(".detailHero img")).toHaveAttribute("src", dish);
  await page.screenshot({ path: info.outputPath("pulpo-detail.png") });
  await button(page.locator("#modal"), "Kochen starten").click();
  await expect(page.locator(".cooking-hero img")).toHaveAttribute("src", dish);
});

test("Basic-Salatdressing zeigt die Glasflasche in Übersicht, Rezept und Kochmodus", async ({
  page,
}, info) => {
  const bottle = "assets/basic-salatdressing.webp";
  await page.locator(".library").click();
  await button(page, "Dips").click();
  const card = page.locator(".card", { hasText: "Basic-Salatdressing" });
  await expect(card.locator("img")).toHaveAttribute("src", bottle);
  await card.locator("img").evaluate((img) => img.decode());
  await card.screenshot({ path: info.outputPath("dressing-card.png") });
  await card.click();
  await expect(page.locator(".detailHero img")).toHaveAttribute("src", bottle);
  await page.screenshot({ path: info.outputPath("dressing.png") });
  await button(page.locator("#modal"), "Kochen starten").click();
  await expect(page.locator(".cooking-hero img")).toHaveAttribute(
    "src",
    bottle,
  );
});

test("Cheeseburger mit Foto, Portionswahl und Timer", async ({
  page,
}, info) => {
  const photo = "assets/cheeseburger.webp";
  await page.locator(".library").click();
  await page.getByRole("searchbox").fill("Cheeseburger");
  const cards = page.locator("article");
  await expect(cards).toHaveCount(1);
  for (const img of await cards.locator("img.photo").all())
    await img.evaluate((el) => el.decode());
  await expect(cards.locator("img.photo")).toHaveAttribute("src", photo);
  await page.screenshot({ path: info.outputPath("cheeseburger.png") });
  await page.locator(".card").filter({ hasText: "Cheeseburger" }).click();
  await expect(page.locator(".detailHero img")).toHaveAttribute("src", photo);
  await button(page, "Weniger Portionen").click();
  await expect(page.locator("#ingredients")).toContainText(
    "450 g frisches, grob gewolftes Rinderhack",
  );
  await button(page.locator("#modal"), "Kochen starten").click();
  await expect(page.locator(".cooking-hero img")).toHaveAttribute("src", photo);
  await expect(page.locator("#guide")).toContainText("20 Sekunden");
  await expect(button(page, "00:20 starten")).toBeVisible();
});

test("Bestehende Sammlung bekommt den Cheeseburger genau einmal", async ({
  page,
}) => {
  // Im temporären Testprofil einen älteren Datenstand mit eigenem Favoriten speichern.
  await page.evaluate(async () => {
    data.recipes = data.recipes.filter((r) => !r.addedIn);
    delete data.collectionRevision;
    data.recipes[0].title = "Meine Lieblingspasta";
    data.recipes[0].favorite = true;
    data.recipes.pop();
    data.items.push({ text: "Senf", done: false });
    await save();
  });
  await page.reload();
  await expect(button(page, "Einkaufsliste 1 offen")).toBeVisible();
  await page
    .locator(".start-tiles button", { hasText: "Meine Rezepte" })
    .click();
  await expect(page.locator("article")).toHaveCount(37);
  await expect(
    page.locator("article", { hasText: "Cheeseburger" }),
  ).toHaveCount(1);
  await page.locator(".card").filter({ hasText: "Cheeseburger" }).click();
  await button(page.locator("#modal"), "Löschen").click();
  await button(page.locator("#confirm"), "Löschen").click();
  await expect(page.locator("body")).not.toHaveAttribute("aria-busy", "true");
  await page.reload();
  await page
    .locator(".start-tiles button", { hasText: "Meine Rezepte" })
    .click();
  await expect(
    page.locator("article", { hasText: "Cheeseburger" }),
  ).toHaveCount(0);
  await button(page, "Favoriten").click();
  await expect(page.locator("article")).toContainText("Meine Lieblingspasta");
});

for (const [title, file, half, phase, timer] of [
  [
    "Himmel und Erde",
    "himmel-und-erde",
    "300 g schnittfeste Blutwurst",
    "Kompott und Püree",
    "08:00",
  ],
  [
    "Kalbsleber Berliner Art",
    "kalbsleber-berliner-art",
    "300 g frische Kalbsleber",
    "Apfelringe",
    "02:00",
  ],
]) {
  test(
    title + " mit Bild, Portionswahl und Kochphasen",
    async ({ page }, info) => {
      await page.locator(".library").click();
      await button(page, "Hauptgerichte").click();
      await page.getByRole("searchbox").fill(title);
      const card = page.locator("article");
      await expect(card).toHaveCount(1);
      await card.locator("img.photo").evaluate((img) => img.decode());
      await card.locator(".card").click();
      await expect(page.locator(".detailHero img")).toHaveAttribute(
        "src",
        "assets/" + file + ".webp",
      );
      await expect(page.locator("#modalTitle")).toHaveText(title);
      await page.screenshot({ path: info.outputPath(file + ".png") });
      await button(page, "Weniger Portionen").click();
      await button(page, "Weniger Portionen").click();
      await expect(page.locator("#ingredients")).toContainText(half);
      await button(page.locator("#modal"), "Kochen starten").click();
      const guide = page.locator("#guide");
      await expect(guide).toContainText("20:00");
      await expect(guide.locator("h3", { hasText: phase })).toBeVisible();
      await expect(guide).toContainText(timer);
    },
  );
}

test("Wiener Schnitzel mit Kartoffelsalat, Preiselbeeren und beiden Salat-Timern", async ({
  page,
}, info) => {
  await page.locator(".library").click();
  await button(page, "Hauptgerichte").click();
  await page.getByRole("searchbox").fill("Schnitzel");
  const card = page.locator("article");
  await expect(card).toHaveCount(1);
  await expect(card).toContainText(
    "Klassisches Wiener Schnitzel mit Kartoffelsalat",
  );
  await card.locator("img.photo").evaluate((img) => img.decode());
  await card.locator(".card").click();
  await expect(page.locator(".detailHero img")).toHaveAttribute(
    "src",
    "assets/wiener-schnitzel.webp",
  );
  const list = page.locator("#ingredients");
  for (const item of [
    "Kalbsnuss",
    "Estragonsenf",
    "Kürbiskernöl",
    "Feldsalat",
    "Wildpreiselbeermarmelade",
  ])
    await expect(list).toContainText(item);
  await page.screenshot({ path: info.outputPath("schnitzel.png") });
  await button(page, "Weniger Portionen").click();
  await button(page, "Weniger Portionen").click();
  await expect(list).toContainText(
    "2 Kalbsschnitzel aus der Kalbsnuss à 220 g",
  );
  await expect(list).toContainText("250 g festkochende Kartoffeln");
  await button(page.locator("#modal"), "Kochen starten").click();
  const guide = page.locator("#guide");
  await expect(guide).toContainText("25:00");
  await expect(guide).toContainText("30:00");
  await expect(guide.locator("h3")).toHaveText([
    "Kartoffelsalat und Vorbereitung",
    "Schnitzel",
    "Anrichten",
  ]);
  await expect(guide.locator(".task")).toHaveCount(13);
});

test("Spaghetti Bolognese mit Rotwein, Sahne und Schmortimer", async ({
  page,
}, info) => {
  await page.locator(".library").click();
  await button(page, "Pasta").click();
  await page.getByRole("searchbox").fill("Bolognese");
  const card = page.locator("article");
  await expect(card).toHaveCount(1);
  await card.locator("img.photo").evaluate((img) => img.decode());
  await card.locator(".card").click();
  await expect(page.locator(".detailHero img")).toHaveAttribute(
    "src",
    "assets/bolognese.webp",
  );
  const list = page.locator("#ingredients");
  for (const item of [
    "300 g grob gewolftes Rindfleisch",
    "200 g Schweinehackfleisch",
    "150 ml trockener Rotwein",
    "50 ml Sahne",
    "Salz",
    "Pfeffer",
  ])
    await expect(list).toContainText(item);
  await expect(page.locator("#modal")).not.toContainText(
    /Weißwein|Zwerchfell|rote Zwiebel|Limette/i,
  );
  await page.screenshot({ path: info.outputPath("bolognese.png") });
  await button(page, "Weniger Portionen").click();
  await button(page, "Weniger Portionen").click();
  await expect(list).toContainText("25 ml Sahne");
  await expect(list).toContainText("75 ml trockener Rotwein");
  await button(page.locator("#modal"), "Kochen starten").click();
  await expect(page.locator("#guide")).toContainText("04:00:00");
});

test("Schweinebauch mit Dashi, Reduktion und Sous-vide-Timern", async ({
  page,
}, info) => {
  await page.locator(".library").click();
  await button(page, "Zwischengang").click();
  await page.getByRole("searchbox").fill("Schweinebauch");
  const card = page.locator("article");
  await expect(card).toHaveCount(1);
  await card.locator("img.photo").evaluate((el) => el.decode());
  await card.locator(".card").click();
  await expect(page.locator("#modal .notes")).toHaveCount(0);
  await expect(page.locator("#ingredients")).toContainText(
    "16 g getrockneter Kombu",
  );
  await expect(page.locator("#ingredients")).toContainText("Weißweinreduktion");
  await expect(page.locator(".steps")).toContainText("Genau 30 ml");
  await page.getByText("Zeitplan berechnen").click();
  const serving = page.getByLabel("Wann möchtest du servieren?");
  await serving.fill("2027-01-09T19:00");
  const times = page.locator(".meal-plan dt");
  await expect(times).toHaveCount(11);
  await expect(times.first()).toContainText("00:20 · nachts");
  await expect(times.nth(6)).toContainText("06:50");
  await serving.fill("2027-01-09T20:00");
  await expect(times.nth(6)).toContainText("07:50");
  await expect(times.last()).toContainText("20:00");
  await expect(page.locator("#modal")).toBeVisible();
  expect(
    await page
      .locator("#modal")
      .evaluate((el) => el.scrollWidth <= el.clientWidth),
  ).toBe(true);
  await page.screenshot({ path: info.outputPath("schweinebauch.png") });
  await button(page.locator("#modal"), "Kochen starten").click();
  await expect(page.locator(".instruction").first()).toContainText("Kombu");
  await expect(page.locator("#guide")).toContainText("48:00:00");
  await expect(page.locator("#guide")).toContainText("12:00:00");
});

test("Zwischengang zeigt Pulpo und Schweinebauch im Inhaltsverzeichnis und Filter", async ({
  page,
}) => {
  await button(page, "Zur Startseite").click();
  await page.locator(".start-cats button", { hasText: "Zwischengang" }).click();
  await expect(button(page, "Zwischengang")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  const cards = page.locator("article");
  await expect(cards).toHaveCount(2);
  await expect(cards).toContainText([
    "Schweinebauch à la Chinoise",
    "Lauwarmer Pulpo-Salat",
  ]);
  await button(page, "Hauptgerichte").click();
  await expect(cards).toHaveCount(10);
  await expect(cards.filter({ hasText: "Schweinebauch" })).toHaveCount(0);
  await button(page, "Salate").click();
  await expect(cards.filter({ hasText: "Pulpo-Salat" })).toHaveCount(0);
});

test("Schnelles Abhaken verliert keinen Tipper", async ({ page }) => {
  await button(page, "Kochen starten").click();
  await expect(page.locator(".tick").first()).toBeVisible();
  await page.evaluate(() => {
    for (let i = 0; i < 4; i++) document.querySelectorAll(".tick")[i].click();
  });
  await expect(page.locator(".counter")).toHaveText(/^4 von/);
  await expect(page.locator("body")).not.toHaveAttribute("aria-busy", "true");
  await page.reload();
  await expect(page.locator(".counter")).toHaveText(/^4 von/);
});
test("Speichert weiter, wenn das System die Datenbank trennt", async ({
  page,
}) => {
  await page.evaluate(() => db.close());
  await page.locator("#kitchen .shortcuts [data-page=shopping]").click();
  await page.getByLabel("Artikel", { exact: true }).fill("Essig");
  await button(page, "Hinzufügen").click();
  await expect(page.locator("#storageError")).toBeHidden();
  await expect(page.locator("body")).not.toHaveAttribute("aria-busy", "true");
  await page.reload();
  await page
    .locator(".start-tiles button", { hasText: "Einkaufsliste" })
    .click();
  await expect(page.getByLabel("Essig", { exact: true })).toBeVisible();
});
test("Unlesbare Daten werden nicht überschrieben", async ({ page }) => {
  const broken = { version: 2, recipes: null, items: [{ text: "Wichtig" }] };
  await page.evaluate(
    (state) => inStore("readwrite", (store) => store.put(state, "state")),
    broken,
  );
  await page.reload();
  await expect(page.locator("#storageError")).toBeVisible();
  await page
    .locator(".start-tiles button", { hasText: "Meine Rezepte" })
    .click();
  await page.locator("article .heart").first().click();
  const kept = await page.evaluate(
    () =>
      new Promise((resolve) => {
        const open = indexedDB.open("kochbuch", 1);
        open.onsuccess = () => {
          const get = open.result
            .transaction("collection")
            .objectStore("collection")
            .get("state");
          get.onsuccess = () => resolve(get.result);
        };
      }),
  );
  expect(kept).toEqual(broken);
});
test("Geänderte Portionszahl gilt sofort", async ({ page }) => {
  await button(page, "Rezept ansehen").click();
  await button(page, "Bearbeiten").click();
  await page.getByLabel("Portionen").fill("6");
  await button(page, "Rezept speichern").click();
  await expect(page.locator("#count")).toHaveText("6 Portionen");
});
test("Eine manipulierte Sicherung wird abgelehnt und legt nichts lahm", async ({
  page,
}) => {
  const result = await page.evaluate(async () => {
    const state = structuredClone(data);
    state.recipes[0].id = "constructor";
    let rejected = false;
    try {
      parseBackup(makeBackup(state));
    } catch {
      rejected = true;
    }
    // Auch wenn die Umstellung scheitert, bleibt die Sammlung unverändert.
    await replaceCollection({ ...state, version: 2 }, data, "Eingelesen").catch(
      () => {},
    );
    return { rejected, stored: await load() };
  });
  expect(result.rejected).toBe(true);
  expect(result.stored?.recipes?.[0].id).not.toBe("constructor");
  await page.reload();
  await expect(page.locator("#storageError")).toBeHidden();
});
test("Unlesbare Daten: keine falsche Sicherung, Einlesen hebt sie auf", async ({
  page,
}) => {
  const backup = await page.evaluate(() => makeBackup(data));
  await page.evaluate(() =>
    inStore("readwrite", (store) =>
      store.put(
        { version: 2, recipes: null, items: [{ text: "Wichtig" }] },
        "state",
      ),
    ),
  );
  await page.reload();
  await expect(page.locator("#storageError")).toBeVisible();
  await button(page, "Sammlung sichern Noch nie gesichert").click();
  await button(page, "Sicherung speichern").click();
  await expect(page.locator("#backupError")).toContainText("nicht lesen");
  await page.locator("#backupFile").setInputFiles({
    name: "sicherung.json",
    mimeType: "application/json",
    buffer: Buffer.from(backup),
  });
  await button(page, "Ersetzen").click();
  await expect(page.locator("#toast")).toHaveText("Sicherung eingelesen");
  await expect(page.locator("#storageError")).toBeHidden();
  const kept = await page.evaluate(() => load("vor-sicherung"));
  expect(kept.items[0].text).toBe("Wichtig");
});
test("Ablaufender Timer meldet sich auch über einem offenen Fenster", async ({
  page,
}) => {
  await button(page, "Rezept ansehen").click();
  const onTop = await page.evaluate(() => {
    data.timers = [
      {
        id: "t1",
        recipe: data.current,
        key: "0-0",
        label: "Nudeln",
        end: Date.now() - 1,
      },
    ];
    renderTimers();
    tickTimers();
    const toast = $("#toast");
    const visible = getComputedStyle(toast).display !== "none";
    return { visible, layer: toast.matches(":popover-open") };
  });
  expect(onTop).toEqual({ visible: true, layer: true });
  await expect(page.locator("#toast")).toHaveText("Nudeln · Timer abgelaufen");
  await expect(page.locator("#toast")).toBeHidden({ timeout: 4000 });
});
test("Esc verwirft Eingaben nie ohne Rückfrage", async ({ page }) => {
  await page.evaluate(() => editor());
  await page.keyboard.type("Mein Rezept");
  for (let i = 0; i < 6; i++) {
    await page.keyboard.press("Escape");
    await expect(page.locator("#modal")).toBeVisible();
    await expect(page.locator("#confirm")).toBeVisible({
      visible: i % 2 === 0,
    });
  }
  await expect(page.getByLabel("Rezeptname")).toHaveValue("Mein Rezept");
});
test("Eingaben im Editor bleiben so lang, wie eine Sicherung sie einliest", async ({
  page,
}) => {
  await page.evaluate(() => editor());
  for (const name of ["ingredients", "steps"])
    await expect(page.locator(`[name=${name}]`)).toHaveAttribute(
      "maxlength",
      "20000",
    );
});
test("Transparente Fotos bekommen einen weißen Hintergrund", async ({
  page,
}) => {
  const pixel = await page.evaluate(async () => {
    const canvas = new OffscreenCanvas(20, 20);
    canvas.getContext("2d");
    const png = await canvas.convertToBlob({ type: "image/png" });
    const image = new Image();
    image.src = await photoData(png);
    await image.decode();
    const context = document.createElement("canvas").getContext("2d");
    context.drawImage(image, 0, 0);
    return [...context.getImageData(5, 5, 1, 1).data];
  });
  expect(pixel).toEqual([255, 255, 255, 255]);
});
test("Der Tastaturfokus bleibt nach einer Aktion an seinem Platz", async ({
  page,
}) => {
  const focused = () =>
    page.evaluate(() => ({ ...document.activeElement.dataset }));
  await page.locator(".random").focus();
  await page.keyboard.press("Enter");
  expect((await focused()).action).toBe("shuffle");
  await page.evaluate(() => {
    data.timers = [
      {
        id: "t1",
        recipe: data.current,
        key: "0-0",
        label: "Nudeln",
        end: Date.now() + 1e6,
      },
    ];
    render();
  });
  await button(page, "Pausieren").focus();
  await page.keyboard.press("Enter");
  expect((await focused()).action).toBe("timerToggle");
  await page.evaluate(() => {
    addItems(["Salz", "Öl", "Mehl"]);
    navigate("shopping");
  });
  await button(page, "Entfernen – Salz").focus();
  await page.keyboard.press("Enter");
  await expect(button(page, "Entfernen – Öl")).toBeFocused();
});
test("Beim Abhaken bleibt das Rezept fest, auch wenn ein neues dazukommt", async ({
  page,
}) => {
  const active = await page.evaluate(() => {
    const recipe = (id) => ({
      ...data.recipes[0],
      id,
      title: id,
      stations: null,
    });
    data.recipes = [recipe("erstes")];
    data.current = undefined;
    render();
    $(".tick").click();
    data.recipes.unshift(recipe("zweites"));
    return activeRecipe().id;
  });
  expect(active).toBe("erstes");
});
test("Auf sehr schmalen Geräten ragt nichts über den Rand", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.evaluate(() => addItems(Array(12).fill("Salz")));
  for (const target of ["start", "kitchen", "recipes", "shopping"]) {
    const width = await page.evaluate((target) => {
      navigate(target);
      return document.documentElement.scrollWidth;
    }, target);
    expect(width, target).toBe(320);
  }
});
test("Die Zutatenspalte beim Kochen ist per Tastatur erreichbar", async ({
  page,
}) => {
  await button(page, "Kochen starten").click();
  await expect(page.locator("#home .ingredient-list")).toHaveAttribute(
    "tabindex",
    "0",
  );
});
test("Löschen und Zurücksetzen haben genug Tippfläche", async ({ page }) => {
  const size = async (locator) => {
    const box = await locator.boundingBox();
    return Math.min(box.width, box.height);
  };
  await button(page, "Rezept ansehen").click();
  expect(await size(button(page, "Löschen"))).toBeGreaterThanOrEqual(40);
  await button(page.locator("#modal"), "Kochen starten").click();
  expect(
    await size(button(page, "Fortschritt zurücksetzen")),
  ).toBeGreaterThanOrEqual(36);
  await page.evaluate(() => {
    addItems(["Salz"]);
    navigate("shopping");
  });
  expect(await size(button(page, "Erledigte löschen"))).toBeGreaterThanOrEqual(
    40,
  );
});
test("Die leere Küche hat eine Überschrift und einen Weg zur Startseite", async ({
  page,
}) => {
  await page.evaluate(() => {
    data.recipes = [];
    data.current = undefined;
    render();
  });
  await expect(
    page.getByRole("heading", { level: 1, name: "Heute kochen" }),
  ).toBeVisible();
  await button(page, "Zur Startseite").click();
  await expect(page.locator("#start")).toBeVisible();
});
