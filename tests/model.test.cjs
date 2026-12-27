const { test } = require("node:test");
const assert = require("node:assert/strict");
const {
  scaleIngredient,
  selectRecipes,
  duration,
  highlightIngredients,
} = require("../model.js");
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
    ["2–3 Äpfel", "3–4,5 Äpfel"],
    ["2-3 Äpfel", "3–4,5 Äpfel"],
    ["2 – 4 Eier", "3–6 Eier"],
    ["1/2–1 TL Salz", "0,75–1,5 TL Salz"],
    ["1.000 g Mehl", "1500 g Mehl"],
    ["1.250 kg Mehl", "1,88 kg Mehl"],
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
const recipes = require("../recipes.js");
const {
  stationRows,
  drawRecipe,
  remaining,
  migrate,
  clockText,
  secondsIn,
} = require("../kitchen.js");
test("Jedes der 38 Rezepte hat genau drei Stationen und enthält alle Originalschritte", () => {
  assert.equal(new Set(recipes.map((r) => r.id)).size, recipes.length);
  assert.equal(recipes.length, 38);
  for (const recipe of recipes) {
    const stations = stationRows(recipe);
    assert.equal(stations.length, 3);
    assert.ok(stations.every((s) => s.tasks.length > 0 && s.name && s.tip));
    const tasks = stations.flatMap((s) => s.tasks);
    assert.ok(tasks.every((t) => t.title && t.body));
    assert.deepEqual(
      tasks
        .filter((t) => t.step != null)
        .map((t) => t.step)
        .sort((a, b) => a - b),
      recipe.steps.map((_, i) => i),
      recipe.title,
    );
    assert.ok(
      recipe.ingredients.length && recipe.minutes > 0 && recipe.portions > 0,
    );
    assert.ok(recipe.id.startsWith("kueche-"));
  }
});
test("Cheeseburger einmal ergänzen, Bearbeitungen und Löschungen behalten", () => {
  const saved = {
    version: 2,
    collectionRevision: 6,
    recipes: [{ id: "kueche-34", title: "Mein Burger", favorite: true }],
    items: [{ text: "Butter" }],
  };
  migrate(saved, recipes);
  assert.deepEqual(
    saved.recipes.map((r) => r.id),
    ["kueche-34"],
  );
  assert.equal(saved.recipes[0].title, "Mein Burger");
  assert.equal(saved.recipes[0].favorite, true);
  assert.equal(saved.items[0].text, "Butter");
  assert.equal(migrate(saved, recipes).recipes.length, 1);
  const fresh = migrate(null, recipes);
  fresh.recipes = fresh.recipes.filter((r) => r.id !== "kueche-34");
  const restored = parseBackup(makeBackup(fresh)).data;
  assert.equal(migrate(restored, recipes).recipes.length, recipes.length - 1);
  assert.ok(!restored.recipes.some((r) => r.id === "kueche-34"));
});
test("Alte Demos ausblenden, eigene Einträge und Einkäufe behalten", () => {
  const custom = { id: "persoenlich" };
  const result = migrate(
    { recipes: [{ id: "demo-0" }, custom], items: [{ text: "Öl" }] },
    recipes,
  );
  assert.deepEqual(result.recipes[0], custom);
  assert.equal(result.recipes.length, recipes.length + 1);
  assert.equal(result.items[0].text, "Öl");
  assert.equal(migrate(result, recipes), result);
});
test("Gespeicherte Rezepte bekommen korrigierte Schritte, eigene Änderungen bleiben", () => {
  const korma = recipes.find((r) => r.id === "kueche-9");
  const old = korma.steps[1].replace(/^Die /, "Das ");
  const saved = {
    version: 2,
    recipes: [
      { ...korma, steps: [korma.steps[0], old] },
      { ...korma, id: "kueche-9", steps: ["Eigener Text"] },
    ],
  };
  const result = migrate(saved, recipes);
  assert.match(result.recipes[0].steps[1], /^Die 800 g Hähnchen/);
  assert.deepEqual(result.recipes[1].steps, ["Eigener Text"]);
});
test("Zufallsauswahl überspringt das zuletzt gezeigte Gericht", () => {
  for (const r of recipes) {
    assert.notEqual(drawRecipe(recipes, r.id, () => 0).id, r.id);
    assert.notEqual(drawRecipe(recipes, r.id, () => 0.99999).id, r.id);
    assert.equal(drawRecipe([r], r.id), r);
  }
});
test("Timer berücksichtigen abgelaufene Zeit, Pausen und Stunden", () => {
  assert.equal(remaining({ end: 12000 }, 1000), 11);
  assert.equal(remaining({ end: 12000 }, 16000), 0);
  assert.equal(remaining({ end: null, left: 127 }, 21000), 127);
  assert.equal(clockText(3605), "01:00:05");
  assert.equal(clockText(30), "00:30");
});
test("Gespeicherte Korma-Rezepte bekommen die neuen Titel, eigene Titel bleiben", () => {
  const saved = {
    version: 2,
    recipes: [
      { id: "kueche-3", title: "Chicken Korma mit Kokoscreme" },
      { id: "kueche-9", title: "Mein Kurma" },
    ],
  };
  const result = migrate(saved, recipes);
  assert.equal(result.recipes[0].title, "Nordindisches Chicken Korma");
  assert.equal(result.recipes[1].title, "Mein Kurma");
});

test("Hebt Zutaten mit Menge in der Zubereitung fett hervor", () => {
  const bold = (step, ingredients) =>
    highlightIngredients(step, ingredients, (t) => t)
      .replaceAll("<strong>", "[")
      .replaceAll("</strong>", "]");
  assert.equal(
    bold("3 Knoblauchzehen und 20 g frischen Ingwer fein hacken.", [
      "3 Knoblauchzehen",
      "20 g frischer Ingwer, geschält",
    ]),
    "[3 Knoblauchzehen] und [20 g frischen Ingwer] fein hacken.",
  );
  assert.equal(
    bold("Den Knoblauch 3–5 Minuten anschwitzen, 2 EL Crème fraîche dazu.", [
      "2 Knoblauchzehen",
      "2 EL Crème fraîche",
    ]),
    "Den [Knoblauch] 3–5 Minuten anschwitzen, [2 EL Crème fraîche] dazu.",
  );
  assert.equal(
    bold("10 g Hefe oder 3,5 g Trockenhefe im Wasserbad", [
      "10 g Hefe oder 3,5 g Trockenhefe",
      "Wasser",
    ]),
    "[10 g Hefe] oder [3,5 g Trockenhefe] im Wasserbad",
  );
  assert.equal(
    bold("Für die Ingwer-Knoblauch-Paste 3 Knoblauchzehen schälen.", [
      "3 Knoblauchzehen",
      "1 TL Ingwer-Knoblauch-Paste",
    ]),
    "Für die [Ingwer-Knoblauch-Paste] [3 Knoblauchzehen] schälen.",
  );
  assert.equal(
    highlightIngredients("<b>Salz</b>", ["Salz"], (t) =>
      t.replaceAll("<", "&lt;"),
    ),
    "&lt;b><strong>Salz</strong>&lt;/b>",
  );
});

test("Liest Zeiten eigener Schritte, bei Spannen den kleineren Wert", () => {
  for (const [text, seconds] of [
    ["Bei 180 °C 20 Minuten backen.", 1200],
    ["15–20 Min. köcheln", 900],
    ["15 bis 20 Minuten köcheln", 900],
    ["1,5 Stunden ruhen lassen", 5400],
    ["1 ½ Stunden ruhen lassen", 5400],
    ["½ Std. kühlen", 1800],
    ["1 Stunde 30 Minuten garen", 5400],
    ["2 Std. und 15 Min. backen", 8100],
    ["1 Stunde ruhen, dann 20 Minuten backen", 3600],
    ["30 Sekunden mixen", 30],
    ["2 Minzblätter hacken", 0],
    ["Umrühren", 0],
  ])
    assert.equal(secondsIn(text), seconds, text);
});

const { categories, levels } = require("../model.js");
Object.assign(globalThis, { categories, levels });
const { makeBackup, parseBackup } = require("../backup.js");
test("Sicherung gibt die ganze Sammlung unverändert zurück", () => {
  const state = {
    recipes: recipes.map((r, i) => ({ ...r, favorite: i === 2 })),
    items: [{ text: "Öl", done: true }],
    mealsOnly: false,
    current: "kueche-9",
  };
  state.recipes.unshift({
    ...recipes[0],
    id: "eigenes-1",
    photo: "data:image/jpeg;base64,AAAA",
  });
  const { data } = parseBackup(makeBackup(state));
  const plain = (list) =>
    list.map((r) => ({
      ...r,
      favorite: !!r.favorite,
      notes: r.notes || undefined,
    }));
  assert.deepEqual(
    JSON.parse(JSON.stringify(plain(data.recipes))),
    JSON.parse(JSON.stringify(plain(state.recipes))),
  );
  assert.deepEqual(data.items, state.items);
  assert.equal(data.current, "kueche-9");
  assert.equal(data.mealsOnly, false);
});
test("Beschädigte oder manipulierte Sicherungen werden abgelehnt", () => {
  const good = JSON.parse(makeBackup({ recipes: [recipes[0]], items: [] }));
  const broken = (change) => {
    const file = structuredClone(good);
    change(file, file.data.recipes[0]);
    return JSON.stringify(file);
  };
  assert.doesNotThrow(() => parseBackup(broken(() => {})));
  for (const text of [
    "kein json",
    "null",
    "{}",
    broken((f) => (f.app = "andere")),
    broken((f) => (f.data = null)),
    broken((f) => (f.savedAt = "gestern")),
    broken((f, r) => f.data.recipes.push(r)),
    broken((f, r) => (r.id = '"><img src=x>')),
    broken((f, r) => (r.photo = "https://example.com/a.png")),
    broken((f, r) => (r.category = "constructor")),
    broken((f, r) => (r.steps = "Text")),
    broken((f, r) => (r.tile = 99)),
    broken((f, r) => (r.stations[0].tasks[1].step = 99)),
    broken((f) => (f.data.items = [{}])),
  ])
    assert.throws(() => parseBackup(text), undefined, text.slice(0, 60));
});

test("Die bisherige Sammlung enthält nur einen Cheeseburger und behält den Favoriten", () => {
  const current = recipes.find((r) => r.id === "kueche-34");
  const previous = { ...current, photo: "assets/blumenburger.jpg" };
  const old = {
    ...previous,
    id: "kueche-35",
    title: "Blumenburger nach Heston Blumenthal",
    level: "Anspruchsvoll",
    minutes: 1800,
    favorite: true,
  };
  const saved = {
    version: 2,
    collectionRevision: 6,
    current: old.id,
    recipes: [
      {
        ...previous,
        title: "Blumenburger für jeden Tag",
        notes: "Alltagsvariante nach dem Blumenburger von Heston Blumenthal.",
      },
      old,
    ],
  };
  for (const edit of [
    { groups: {} },
    { stations: null },
    { title: "Mein Burger" },
  ]) {
    const custom = structuredClone(saved);
    Object.assign(custom.recipes[1], edit);
    assert.equal(migrate(custom, recipes).recipes.length, 2);
  }
  migrate(saved, recipes);
  assert.equal(saved.current, current.id);
  assert.deepEqual(saved.recipes, [{ ...current, favorite: true }]);
  assert.doesNotMatch(current.notes, /Blumenburger|Blumenthal|Variante/);
});

test("Cheeseburger aktualisiert nur das Standardfoto, auch bei alten Sicherungen", () => {
  const saved = migrate(null, recipes);
  const burger = (state) => state.recipes.find((r) => r.id === "kueche-34");
  const photo = "assets/cheeseburger.webp";
  assert.equal(burger(saved).photo, photo);
  for (const source of [
    "assets/blumenburger.jpg",
    "assets/cheeseburger.png",
    photo,
    "data:image/png;base64,AAAA",
  ]) {
    burger(saved).photo = source;
    const restored = migrate(parseBackup(makeBackup(saved)).data, recipes);
    assert.equal(
      burger(restored).photo,
      source.startsWith("data:") ? source : photo,
    );
  }
});

test("Schweinebauch ergänzt bestehende Kochbücher einmal und bleibt nach Löschung entfernt", () => {
  const saved = migrate(
    null,
    recipes.filter((r) => r.addedIn !== 3),
  );
  saved.collectionRevision = 2; // Stand vor Aufnahme des Schweinebauchs
  saved.recipes[0].favorite = true;
  const pork = migrate(saved, recipes).recipes.at(-1);
  assert.equal(pork.id, "kueche-36");
  assert.equal(pork.category, "Zwischengang");
  assert.equal(saved.recipes[0].favorite, true);
  assert.equal(migrate(saved, recipes).recipes.length, recipes.length);
  const stations = stationRows(pork);
  assert.equal(stations[0].tasks.filter((t) => t.seconds === 21600).length, 3);
  assert.deepEqual(
    stations[1].tasks.map((t) => t.seconds),
    [21600, 172800, 43200],
  );
  assert.equal(clockText(stations[1].tasks[1].seconds), "48:00:00");
  assert.equal(
    scaleIngredient(pork.ingredients[0], 4, 2),
    "800 ml kaltes Wasser",
  );
  const restored = parseBackup(makeBackup(saved)).data;
  assert.equal(restored.recipes.pop().photo, "assets/schweinebauch.webp");
  assert.ok(!migrate(restored, recipes).recipes.some((r) => r.id === pork.id));
});

test("Bolognese bleibt ein Rezept und schützt eigene Änderungen und laufende Timer", () => {
  const saved = migrate(null, recipes);
  const find = (state) => state.recipes.find((r) => r.id === "kueche-26");
  const old = find(saved);
  Object.assign(old, {
    tile: 25,
    minutes: 120,
    favorite: true,
    groups: { 19: "Für die Pasta" },
    ingredients: ["500 g gemischtes Hackfleisch", "Saft von 1 Limette"],
  });
  delete old.photo;
  for (const edit of [{ groups: {} }, { stations: null }, { portions: 6 }]) {
    const copy = structuredClone(saved);
    Object.assign(find(copy), edit);
    assert.equal(find(migrate(copy, recipes)).tile, 25);
  }
  const restored = parseBackup(makeBackup(saved)).data;
  saved.timers.push({ recipe: old.id });
  assert.equal(find(migrate(saved, recipes)).tile, 25);
  saved.timers = [];
  saved.sessions[old.id] = { started: true };
  assert.equal(find(migrate(saved, recipes)).tile, 25);
  delete saved.sessions[old.id];
  for (const state of [saved, restored]) {
    const r = find(migrate(state, recipes));
    assert.equal(r.photo, "assets/bolognese.webp");
    assert.equal(r.favorite, true);
    assert.equal(r.minutes, 330);
    assert.equal(r.tile, undefined);
    assert.ok(r.ingredients.includes("150 ml trockener Rotwein"));
    r.ingredients = ["Eigene Zutaten"];
    assert.deepEqual(find(migrate(state, recipes)).ingredients, [
      "Eigene Zutaten",
    ]);
    assert.equal(state.recipes.filter((x) => x.id === r.id).length, 1);
  }
});

test("Schnitzel wird einmal ergänzt, bleibt nach Löschen entfernt und ist in Sicherungen enthalten", () => {
  const saved = migrate(
    null,
    recipes.filter((r) => (r.addedIn ?? 1) < 5),
  );
  saved.recipes[0].favorite = true;
  saved.items.push({ text: "Milch", done: false });
  const restored = parseBackup(makeBackup(saved)).data;
  for (const state of [saved, restored]) {
    const list = migrate(state, recipes).recipes;
    const schnitzel = list.filter((r) => r.id === "kueche-37");
    assert.equal(schnitzel.length, 1);
    assert.equal(schnitzel[0].category, "Hauptgerichte");
    assert.equal(list[0].favorite, true);
    assert.equal(state.items[0].text, "Milch");
    const again = parseBackup(makeBackup(state)).data;
    assert.equal(
      again.recipes.find((r) => r.id === "kueche-37").photo,
      "assets/wiener-schnitzel.webp",
    );
    again.recipes = again.recipes.filter((r) => r.id !== "kueche-37");
    assert.ok(
      !migrate(again, recipes).recipes.some((r) => r.id === "kueche-37"),
    );
    assert.equal(migrate(state, recipes).recipes.length, recipes.length);
  }
});

test("Himmel und Erde und Kalbsleber ergänzen bestehende Sammlungen und Sicherungen genau einmal", () => {
  const saved = migrate(
    null,
    recipes.filter((r) => r.addedIn !== 6),
  );
  saved.recipes[0].favorite = true;
  saved.items.push({ text: "Zwiebeln", done: false });
  for (const state of [saved, parseBackup(makeBackup(saved)).data]) {
    migrate(state, recipes);
    const list = migrate(state, recipes).recipes;
    assert.equal(list.length, recipes.length);
    assert.equal(list[0].favorite, true);
    assert.equal(state.items[0].text, "Zwiebeln");
    for (const id of ["kueche-38", "kueche-39"]) {
      const entries = list.filter((r) => r.id === id);
      assert.equal(entries.length, 1);
      assert.equal(entries[0].category, "Hauptgerichte");
      assert.doesNotMatch(entries[0].ingredients.join(" "), /Zucker/i);
    }
    state.recipes = list.filter((r) => r.id !== "kueche-38");
    const restored = parseBackup(makeBackup(state)).data;
    assert.ok(
      !migrate(restored, recipes).recipes.some((r) => r.id === "kueche-38"),
    );
    assert.equal(
      restored.recipes.find((r) => r.id === "kueche-39").photo,
      "assets/kalbsleber-berliner-art.webp",
    );
  }
});

test("Zwischengang aktualisiert alte Sammlungen und Sicherungen genau einmal", () => {
  const saved = migrate(null, recipes);
  saved.collectionRevision = 3;
  const pulpo = saved.recipes.find((r) => r.id === "kueche-17");
  const pork = saved.recipes.find((r) => r.id === "kueche-36");
  pulpo.category = "Salate";
  pulpo.favorite = true;
  pork.category = "Hauptgerichte";
  pork.notes =
    "Vier kleine Zwischengänge à 60 g nach Jan Hartwig. Die Bouillon braucht drei Ansätze von je 6 Stunden.";
  const restored = parseBackup(makeBackup(saved)).data;
  for (const state of [saved, restored]) {
    const list = migrate(state, recipes).recipes;
    const courses = list.filter((r) => r.category === "Zwischengang");
    assert.deepEqual(
      courses.map((r) => r.id),
      ["kueche-17", "kueche-36"],
    );
    assert.equal(courses[0].favorite, true);
    assert.equal(courses[1].notes, "");
    courses[0].category = "Salate";
    assert.equal(
      migrate(state, recipes).recipes.find((r) => r.id === "kueche-17")
        .category,
      "Salate",
    );
  }
});

test("Neuer Kochablauf erreicht gespeicherte Rezepte, aber keine eigenen Schritte oder laufenden Kochvorgänge", () => {
  const saved = migrate(null, recipes);
  const find = (state) => state.recipes.find((r) => r.id === "kueche-38");
  const base = recipes.find((r) => r.id === "kueche-38").stations;
  const old = [{ name: "Alt", tip: "", tasks: [{ title: "Alt", step: 0 }] }];
  const load = (change) => {
    const copy = structuredClone(saved);
    find(copy).stations = structuredClone(old);
    change?.(copy);
    return find(migrate(copy, recipes)).stations;
  };
  assert.deepEqual(load(), base);
  assert.deepEqual(
    load((s) => (find(s).steps[0] = "Mein Schritt")),
    old,
  );
  assert.equal(
    load((s) => (find(s).stations = null)),
    null,
  );
  assert.deepEqual(
    load((s) => (s.sessions["kueche-38"] = { started: true })),
    old,
  );
  assert.deepEqual(
    load((s) => s.timers.push({ recipe: "kueche-38" })),
    old,
  );
});

test("Bilder heißen auch in gespeicherten Sammlungen und alten Sicherungen .webp", () => {
  const saved = migrate(null, recipes);
  for (const r of saved.recipes)
    if (r.photo) r.photo = r.photo.replace("webp", "jpg");
  const own = "data:image/jpeg;base64,AAAA";
  saved.recipes[0].photo = own;
  const restored = migrate(parseBackup(makeBackup(saved)).data, recipes);
  assert.equal(restored.recipes[0].photo, own);
  for (const r of restored.recipes.slice(1))
    if (r.photo) assert.match(r.photo, /^assets\/[\w-]+\.webp$/);
});
test("Jede Datei der App ist lokal, offline und in der Veröffentlichung eingetragen", () => {
  const { readdirSync, readFileSync } = require("node:fs");
  const { join } = require("node:path");
  const root = join(__dirname, "..");
  const read = (file) => readFileSync(join(root, file), "utf8");
  const worker = read("sw.js"),
    server = read("server.mjs"),
    workflow = read(".github/workflows/pages.yml"),
    html = read("index.html");
  // Icons braucht nur der Browser selbst, nicht die laufende App.
  const icons = /favicon|icon-\d|apple-touch|webmanifest/;
  const files = readdirSync(join(root, "assets"), { recursive: true })
    .map((f) => f.replaceAll("\\", "/"))
    .filter((f) => /\.\w+$/.test(f) && !/\.(?:md|txt)$/.test(f));
  assert.ok(files.length > 20);
  for (const file of files) {
    assert.ok(server.includes(`"/assets/${file}"`), "server.mjs: " + file);
    if (!icons.test(file))
      assert.ok(worker.includes(`"${file}"`), "sw.js: " + file);
  }
  for (const [, name] of worker.matchAll(/^ {2}"([\w/.-]+)",$/gm))
    if (!/\.(?:js|css)$/.test(name))
      assert.ok(files.includes(name), "sw.js nennt fehlende Datei: " + name);
  for (const [, name] of html.matchAll(
    /(?:src|href)="([\w-]+\.(?:js|css))\?v=dev"/g,
  ))
    for (const [where, text] of Object.entries({ worker, server, workflow }))
      assert.ok(text.includes(name), where + ": " + name);
  for (const r of recipes)
    if (r.photo) assert.ok(files.includes(r.photo.slice(7)), r.photo);
});
test("Neueste zuerst zeigt eigene Rezepte und dann die jüngsten Ergänzungen", () => {
  const list = [
    { id: "eigen", ingredients: [] },
    { id: "kueche-1", ingredients: [] },
    { id: "kueche-2", ingredients: [] },
    { id: "kueche-37", addedIn: 5, ingredients: [] },
  ].map((r) => ({ title: "", category: "Pasta", ...r }));
  assert.deepEqual(
    selectRecipes(list, { category: "Alle", query: "", sort: "new" }).map(
      (r) => r.id,
    ),
    ["eigen", "kueche-37", "kueche-1", "kueche-2"],
  );
});
