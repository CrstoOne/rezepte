const { test, expect } = require("@playwright/test");
const button = (page, name) => page.getByRole("button", { name, exact: true });
test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("article")).toHaveCount(9);
});
test("Kategorien, Suche, Filter und Sortierung", async ({ page }, info) => {
  await page.evaluate(async () => {
    const image = new Image();
    image.src = "assets/rezepte.jpg";
    await image.decode();
    await document.fonts.ready;
  });
  await page.screenshot({ path: info.outputPath("start.png") });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    page.viewportSize().width,
  );
  await button(page, "Salate").click();
  await expect(page.locator("article")).toHaveCount(1);
  await button(page, "Alle").click();
  await page.getByRole("searchbox").fill("avocado feta");
  await expect(page.locator("article")).toHaveCount(1);
  await page.getByRole("searchbox").fill("");
  await button(page, "Filter").click();
  await page.getByLabel("Gesamtzeit").selectOption("15");
  await button(page, "Anwenden").click();
  await expect(page.locator("article")).toHaveCount(2);
  await page.getByLabel("Sortieren").selectOption("time");
  await expect(page.locator("article").first()).toContainText("Avocadobrot");
});
test("Portionen ändern, einkaufen und abhaken", async ({ page }, info) => {
  await page.locator(".card").first().click();
  await button(page, "Mehr Portionen").click();
  await expect(page.getByText("300 g Spaghetti")).toBeVisible();
  await page.screenshot({ path: info.outputPath("details.png") });
  await button(page, "Auf die Einkaufsliste").click();
  await expect(page.locator("body")).not.toHaveAttribute("aria-busy", "true");
  await page.reload();
  await expect(page.locator("article")).toHaveCount(9);
  await page.getByRole("button", { name: /^Einkaufsliste/ }).click();
  await page
    .getByRole("checkbox", { name: "300 g Spaghetti", exact: true })
    .check();
  await expect(button(page, "Erledigte löschen")).toBeEnabled();
  await button(page, "Erledigte löschen").click();
  await button(page, "Löschen").click();
  await expect(page.locator(".item")).toHaveCount(6);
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
  await dialog.locator("input[type=file]").setInputFiles("assets/rezepte.jpg");
  await button(page, "Rezept speichern").click();
  await button(dialog, "Favorit – Test <Kuchen>").click();
  await expect(page.locator("body")).not.toHaveAttribute("aria-busy", "true");
  await page.reload();
  await expect(page.locator("article")).toHaveCount(10);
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
  await expect(page.locator("article")).toHaveCount(9);
});
