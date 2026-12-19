const { test } = require("node:test");
const assert = require("node:assert/strict");
const { scaleIngredient, selectRecipes, duration } = require("../model.js");
test("Skaliert Dezimalzahlen, Brüche und Mengen ohne Leerzeichen", () => {
  for (const [source, expected] of [
    ["200 g Mehl", "300 g Mehl"],
    ["1,5 EL Zucker", "2,25 EL Zucker"],
    ["2.5 TL Öl", "3,75 TL Öl"],
    ["1/2 Zitrone", "0,75 Zitrone"],
    ["1 1/2 TL", "2,25 TL"],
    ["½ Bund Petersilie", "0,75 Bund Petersilie"],
    ["100ml Wasser", "150ml Wasser"],
    ["Salz", "Salz"],
    ["2–3 Äpfel", "2–3 Äpfel"],
    ["1 bis 2 Eier", "1 bis 2 Eier"],
  ])
    assert.equal(scaleIngredient(source, 2, 3), expected);
});
test("Kombiniert Suchwörter, Kategorien, Favoriten, Zeit und Schwierigkeit", () => {
  const dishes = [
    {
      title: "Kürbissuppe",
      category: "Suppen",
      level: "Einfach",
      ingredients: ["Ingwer"],
      minutes: 35,
      favorite: true,
    },
    {
      title: "Curry",
      category: "Hauptgerichte",
      level: "Mittel",
      ingredients: ["Kürbis", "Ingwer"],
      minutes: 20,
      favorite: false,
    },
  ];
  const options = { category: "Alle", query: "kurbi ingwer", sort: "time" };
  assert.deepEqual(selectRecipes(dishes, options), [dishes[1], dishes[0]]);
  for (const filter of [
    { favorites: true },
    { category: "Suppen" },
    { level: "Einfach" },
  ])
    assert.deepEqual(selectRecipes(dishes, { ...options, ...filter }), [
      dishes[0],
    ]);
  assert.deepEqual(selectRecipes(dishes, { ...options, maxMinutes: 25 }), [
    dishes[1],
  ]);
  assert.equal(duration(90), "1 Std. 30 Min.");
});
