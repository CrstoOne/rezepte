// Sicherung: die ganze Sammlung als eine Datei speichern und wieder einlesen.
const BACKUP_APP = "signature-dish";
function makeBackup(state, now = new Date()) {
  const { recipes, items, mealsOnly, current, collectionRevision } = state;
  return JSON.stringify({
    app: BACKUP_APP,
    format: 1,
    savedAt: now.toISOString(),
    data: {
      version: 2,
      recipes,
      items,
      mealsOnly,
      current,
      collectionRevision,
    },
  });
}
// Liest eine Sicherung und übernimmt nur bekannte Felder mit passendem Typ.
// Eine beschädigte oder fremde Datei führt zu einem Fehler, nie zu halben Daten.
function parseBackup(text) {
  const file = JSON.parse(text);
  if (file?.app !== BACKUP_APP || file.format !== 1)
    throw new Error("Keine Sicherung dieser App");
  const check = (ok, what) => {
    if (!ok) throw new Error("Beschädigte Sicherung: " + what);
  };
  const isText = (value, max = 20000) =>
    typeof value === "string" && value.length <= max;
  const texts = (value) =>
    Array.isArray(value) && value.every((t) => isText(t));
  const isCount = (value, max) =>
    Number.isInteger(value) && value >= 0 && value <= max;
  const optional = (value, ok) => value == null || ok(value);
  const ids = new Set();
  const cleanRecipe = (r) => {
    check(
      isText(r?.id) &&
        /^[\w-]{1,64}$/.test(r.id) &&
        // „constructor“ und Ähnliches träfe eingebaute Eigenschaften.
        !(r.id in {}) &&
        !ids.has(r.id),
      "Kennung",
    );
    ids.add(r.id);
    check(isText(r.title, 500) && r.title, "Titel");
    check(
      r.category !== "Alle" && Object.hasOwn(categories, r.category),
      "Kategorie",
    );
    check(levels.includes(r.level), "Schwierigkeit");
    check(isCount(r.minutes, 99999) && r.minutes, "Zeit");
    check(isCount(r.portions, 999) && r.portions, "Portionen");
    check(texts(r.ingredients) && r.ingredients.length, "Zutaten");
    check(texts(r.steps) && r.steps.length, "Zubereitung");
    check(
      optional(r.tile, (t) => isCount(t, 35)),
      "Bild",
    );
    check(
      optional(
        r.photo,
        (p) =>
          /^assets\/[\w-]+\.(?:jpg|png|webp)$/.test(p) ||
          /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(p),
      ),
      "Foto",
    );
    const recipe = {
      id: r.id,
      title: r.title,
      category: r.category,
      level: r.level,
      minutes: r.minutes,
      portions: r.portions,
      ingredients: r.ingredients,
      steps: r.steps,
      favorite: r.favorite === true,
    };
    if (r.addedIn != null) {
      check(isCount(r.addedIn, 99999), "Rezeptversion");
      recipe.addedIn = r.addedIn;
    }
    if (r.tile != null) recipe.tile = r.tile;
    if (r.photo) recipe.photo = r.photo;
    for (const key of ["unit", "short", "timeLabel", "notes"]) {
      check(
        optional(r[key], (t) => isText(t)),
        key,
      );
      if (r[key]) recipe[key] = r[key];
    }
    if (r.groups) {
      const groups = Object.entries(r.groups);
      check(
        groups.every(([i, name]) => /^\d+$/.test(i) && isText(name, 500)),
        "Zwischentitel",
      );
      recipe.groups = Object.fromEntries(groups);
    }
    if (r.stations) {
      check(Array.isArray(r.stations) && r.stations.length, "Kochphasen");
      recipe.stations = r.stations.map((s) => {
        check(
          isText(s?.name, 200) &&
            optional(s.tip, (t) => isText(t)) &&
            Array.isArray(s.tasks) &&
            s.tasks.length,
          "Kochphasen",
        );
        const tasks = s.tasks.map((t) => {
          check(
            isText(t?.title, 500) &&
              optional(t.seconds, (n) => isCount(n, 604800)) &&
              optional(t.step, (n) => isCount(n, r.steps.length - 1)) &&
              (isText(t.text) || t.step != null),
            "Kochschritte",
          );
          const task = { title: t.title };
          if (t.text != null) task.text = t.text;
          if (t.step != null) task.step = t.step;
          if (t.seconds) task.seconds = t.seconds;
          return task;
        });
        return { name: s.name, tip: s.tip || "", tasks };
      });
    }
    return recipe;
  };
  const source = file.data;
  check(
    Array.isArray(source?.recipes) && Array.isArray(source.items),
    "Inhalt",
  );
  check(
    optional(source.collectionRevision, (n) => isCount(n, 99999)),
    "Sammlungsversion",
  );
  const recipes = source.recipes.map(cleanRecipe);
  const items = source.items.map((item) => {
    check(isText(item?.text), "Einkaufsliste");
    return { text: item.text, done: item.done === true };
  });
  const savedAt = new Date(file.savedAt);
  check(!Number.isNaN(savedAt.getTime()), "Datum");
  return {
    savedAt,
    data: {
      version: 2,
      collectionRevision: source.collectionRevision ?? 1,
      recipes,
      items,
      mealsOnly: source.mealsOnly !== false,
      current: ids.has(source.current) ? source.current : recipes[0]?.id,
      sessions: {},
      timers: [],
      cooking: false,
    },
  };
}

const BEFORE_RESTORE = "vor-sicherung";
const dayText = (date) =>
  new Date(date).toLocaleDateString("de-DE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
async function backupDialog() {
  const previous = db && (await load(BEFORE_RESTORE).catch(() => null));
  openModal(
    "backup",
    `<h2 id="modalTitle">Sammlung sichern</h2>
    <p>Rezepte mit Fotos, Favoriten und Einkaufsliste liegen nur in diesem Browser. Eine Sicherung packt alles in eine Datei, zum Beispiel für iCloud Drive.</p>
    <p class="backup-date">${data.backupAt ? "Zuletzt gesichert am " + dayText(data.backupAt) : "Noch nie gesichert"}</p>
    <div class="draw-options">
      <button class="primary" data-action="backupSave">${icon("download")}Sicherung speichern</button>
      <label class="outline file-button">${icon("upload")}Sicherung einlesen<input class="sr" type="file" id="backupFile" accept=".json,application/json"></label>
      ${previous ? '<button class="backup-undo" data-action="backupUndo">Letztes Einlesen rückgängig machen</button>' : ""}
    </div>
    <p class="danger" role="alert" id="backupError" hidden></p>`,
  );
  $("#backupFile").onchange = readBackup;
}
async function saveBackup() {
  if (unreadable) {
    const error = $("#backupError");
    error.textContent =
      "Die App kann deine Sammlung gerade nicht lesen und deshalb nicht sichern. Schließe die App ganz und öffne sie neu.";
    error.hidden = false;
    return;
  }
  const name =
    "signature-dish-" + new Date().toLocaleDateString("sv-SE") + ".json";
  const file = new File([makeBackup(data)], name, { type: "application/json" });
  // Auf Handys führt das Teilen-Menü zu „In Dateien sichern“.
  if (
    matchMedia("(pointer: coarse)").matches &&
    navigator.canShare?.({ files: [file] })
  ) {
    try {
      await navigator.share({ files: [file] });
      return backupDone();
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 60000);
  return backupDone();
}
async function backupDone() {
  data.backupAt = new Date().toISOString();
  await save();
  if (modal.open && modal.className === "backup") modal.close();
  render();
  notify("Sicherung erstellt");
}
async function readBackup(e) {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file) return;
  const error = $("#backupError");
  error.hidden = true;
  let backup;
  try {
    backup = parseBackup(await file.text());
  } catch {
    error.textContent =
      "Diese Datei ist keine lesbare Sicherung. Deine Sammlung bleibt unverändert.";
    error.hidden = false;
    return;
  }
  const n = backup.data.recipes.length;
  confirmAction(
    `Deine jetzige Sammlung durch die Sicherung vom ${dayText(backup.savedAt)} mit ${n === 1 ? "1 Rezept" : n + " Rezepten"} ersetzen?`,
    "Ersetzen",
    () =>
      replaceCollection(
        { ...backup.data, backupAt: backup.savedAt.toISOString() },
        data,
        "Sicherung eingelesen",
      ),
  );
}
async function undoRestore() {
  const previous = await load(BEFORE_RESTORE).catch(() => null);
  if (previous)
    await replaceCollection(previous, null, "Vorherige Sammlung ist zurück");
}
// Tauscht Sammlung und Rückgängig-Stand in einem Schritt: entweder beides oder nichts.
async function replaceCollection(next, previous, message) {
  const connected = db;
  let ready;
  try {
    // Zuerst umstellen: Scheitert das, ist noch nichts gespeichert.
    ready = migrate(structuredClone(next), collection);
    await saving;
    await inStore("readwrite", (store) => {
      if (previous && unreadable) {
        // Den gespeicherten Stand aufheben, nicht die angezeigte Startsammlung.
        const stored = store.get("state");
        stored.onsuccess = () => store.put(stored.result, BEFORE_RESTORE);
      } else if (previous) store.put(previous, BEFORE_RESTORE);
      else store.delete(BEFORE_RESTORE);
      store.put(ready, "state");
    });
  } catch {
    // War das Speichern gesperrt, bleibt es gesperrt.
    db = connected && db;
    notify("Das hat nicht geklappt. Deine Sammlung ist unverändert.");
    return;
  }
  data = ready;
  unreadable = false;
  $("#storageError").hidden = true;
  selected = undefined;
  tabs?.postMessage("saved");
  modal.close();
  render();
  notify(message);
}

if (typeof module !== "undefined") module.exports = { makeBackup, parseBackup };
